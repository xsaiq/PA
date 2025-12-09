using System;
using System.Net;
using System.Threading.Tasks;
using System.Threading;
using MeUi.Domain.Entities;
using MeUi.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace MeUi.Infrastructure.Services.Crawling;

public class CymruEnricher
{
    private readonly ApplicationDbContext _db;
    private readonly GeoIpService? _geo;
    private static readonly IDictionary<string, string> ProtocolNames = new Dictionary<string, string>
    {
        // Internet Protocol Suite
        { "1", "ICMP" }, { "2", "IGMP" }, { "4", "IP-in-IP" }, { "6", "TCP" },
        { "17", "UDP" }, { "41", "IPv6" }, { "47", "GRE" }, { "50", "ESP" },
        { "51", "AH" }, { "58", "ICMPv6" }, { "89", "OSPF" }, { "94", "IPIP" },
        { "97", "ETHERIP" }, { "98", "ENCAP" }, { "103", "PIM" }, { "108", "IPCOMP" },
        { "132", "SCTP" }, { "135", "MFTP" }, { "136", "UDPLITE" }, { "137", "MPLS-in-IP" },
        // Common protocols found in Cymru data
        { "22", "XNS-IDP" }, { "27", "RDP" }, { "33", "DCCP" }, { "46", "RSVP" },
        { "80", "ISO-IP" }, { "81", "VMTP" }, { "82", "SECURE-VMTP" }, { "83", "VINES" },
        { "84", "TTP" }, { "85", "NSFNET-IGP" }, { "86", "DGP" }, { "87", "TCF" },
        { "88", "EIGRP" }, { "90", "Sprite-RPC" }, { "91", "LARP" }, { "92", "MTP" },
        { "93", "AX.25" }, { "95", "MICP" }, { "96", "SCC-SP" }, { "99", "GMTP" },
        { "100", "IFMP" }, { "101", "PNNI" }, { "102", "PIM" }, { "104", "SCPS" },
        { "105", "QNX" }, { "106", "A/N" }, { "107", "IPComp" }, { "109", "Compaq-Peer" },
        { "110", "IPX-in-IP" }, { "111", "VRRP" }, { "112", "PGM" }, { "113", "L2TP" },
        { "114", "DDX" }, { "115", "IATP" }, { "116", "STP" }, { "117", "SRP" },
        { "118", "UTI" }, { "119", "SMP" }, { "120", "SM" }, { "121", "PTP" },
        { "122", "ISIS" }, { "123", "FIRE" }, { "124", "CRTP" }, { "125", "CRUDP" },
        { "126", "SSCOPMCE" }, { "127", "IPLT" }, { "128", "SPS" }, { "129", "PIPE" },
        { "130", "SCTP" }, { "131", "FC" }, { "133", "Mobility-Header" },
        { "134", "UDPLite" }, { "138", "Shim6" }, { "139", "WESP" },
        { "140", "ROHC" }, { "141", "Ethernet" }, { "142", "AGGFRAG" }, { "143", "NSH" }
    };

    public CymruEnricher(ApplicationDbContext db, GeoIpService? geo = null)
    {
        _db = db;
        _geo = geo;
    }

    // Return a staging object containing a ThreatEvent and the lookup keys (ASN, protocol name, country codes, family)
    // Caller may call this many times; this method no longer saves lookup entities into the database.
    public Task<ThreatEventStaging?> EnrichAsync(RawCymruRecord raw, CancellationToken ct = default)
    {
        // Basic parsing and validation
        if (!IPAddress.TryParse(raw.SourceAddress, out IPAddress? srcIp))
        {
            System.Diagnostics.Debug.WriteLine($"Invalid source IP address: {raw.SourceAddress}");
            return Task.FromResult<ThreatEventStaging?>(null);
        }

        // Enhanced timestamp parsing with multiple format support
        if (!DateTime.TryParse(raw.Timestamp, out DateTime ts))
        {
            // Try alternative formats that might appear in Cymru data
            string[] formats = {
                "yyyy-MM-dd HH:mm:ss",
                "yyyy-MM-ddTHH:mm:ss",
                "yyyy-MM-ddTHH:mm:ssZ",
                "yyyy-MM-ddTHH:mm:ss.fff",
                "yyyy-MM-ddTHH:mm:ss.fffZ",
                "yyyy/MM/dd HH:mm:ss",
                "yyyy/MM/ddTHH:mm:ss"
            };

            bool parsed = false;
            foreach (string format in formats)
            {
                if (DateTime.TryParseExact(raw.Timestamp, format, System.Globalization.CultureInfo.InvariantCulture,
                    System.Globalization.DateTimeStyles.None, out ts))
                {
                    parsed = true;
                    break;
                }
            }

            if (!parsed)
            {
                System.Diagnostics.Debug.WriteLine($"Invalid timestamp format: {raw.Timestamp}");
                return Task.FromResult<ThreatEventStaging?>(null);
            }
        }

        // ASN normalization and validation
        string asnNumber = raw.Asn.Trim();
        if (asnNumber.StartsWith("AS", StringComparison.OrdinalIgnoreCase))
        {
            asnNumber = asnNumber.Substring(2);
        }

        // Validate ASN is numeric
        if (!long.TryParse(asnNumber, out _))
        {
            System.Diagnostics.Debug.WriteLine($"Invalid ASN format: {raw.Asn}");
            return Task.FromResult<ThreatEventStaging?>(null);
        }

        // Country resolution: prefer GeoIP if available, else try ASN info suffix
        string? sourceCountryCode = null;
        try
        {
            string? code = null;
            if (_geo != null)
            {
                code = _geo.LookupCountryCode(raw.SourceAddress);
            }
            if (string.IsNullOrEmpty(code))
            {
                // Try to extract country from ASN info (format: "AS Name, COUNTRY")
                int idx = raw.AsnInfo.LastIndexOf(',');
                if (idx >= 0 && raw.AsnInfo.Length - idx - 1 >= 2)
                {
                    string c = raw.AsnInfo.Substring(idx + 1).Trim();
                    if (c.Length == 2 && c.All(char.IsLetter))
                    {
                        code = c.ToUpper();
                    }
                }
            }

            if (!string.IsNullOrEmpty(code))
            {
                sourceCountryCode = code;
            }
        }
        catch (Exception ex)
        {
            System.Diagnostics.Debug.WriteLine($"Error resolving source country for {raw.SourceAddress}: {ex.Message}");
        }

        // Enhanced optional information parsing with better error handling
        IPAddress? destIp = null;
        int? srcPort = null;
        int? dstPort = null;
        string? protocolName = null;
        string? malwareFamilyName = null;
        string? url = null;
        string? username = null;
        string? service = null;

        if (!string.IsNullOrWhiteSpace(raw.OptionalInformation))
        {
            string[] tokens = raw.OptionalInformation.Split(';', StringSplitOptions.RemoveEmptyEntries);
            var destPortsList = new List<string>();

            foreach (string tok in tokens)
            {
                if (string.IsNullOrWhiteSpace(tok))
                {
                    continue;
                }

                string[] kv = tok.Split(':', 2);
                if (kv.Length != 2)
                {
                    System.Diagnostics.Debug.WriteLine($"Malformed optional info token: {tok}");
                    continue;
                }

                string k = kv[0].Trim().ToLowerInvariant();
                string v = kv[1].Trim();

                if (string.IsNullOrEmpty(v))
                {
                    continue;
                }

                try
                {
                    switch (k)
                    {
                        case "dest_addr":
                        case "destination_address":
                            if (IPAddress.TryParse(v, out IPAddress? dip))
                            {
                                destIp = dip;
                            }
                            else
                            {
                                System.Diagnostics.Debug.WriteLine($"Invalid destination IP: {v}");
                            }
                            break;

                        case "port":
                        case "src_port":
                        case "source_port":
                            if (int.TryParse(v, out int srcPortVal) && srcPortVal > 0 && srcPortVal <= 65535)
                            {
                                srcPort = srcPortVal;
                            }
                            else
                            {
                                System.Diagnostics.Debug.WriteLine($"Invalid source port: {v}");
                            }
                            break;

                        case "dest_port":
                        case "destination_port":
                        case "destination_port_numbers":
                            // Handle multiple ports: "22,23,80" or "(22,23)" or "22"
                            string cleaned = v.Replace("(", "").Replace(")", "").Replace(" ", "");
                            string[] parts = cleaned.Split(',', StringSplitOptions.RemoveEmptyEntries);
                            foreach (string p in parts)
                            {
                                if (int.TryParse(p.Trim(), out int portVal) && portVal > 0 && portVal <= 65535)
                                {
                                    destPortsList.Add(p.Trim());
                                }
                                else
                                {
                                    System.Diagnostics.Debug.WriteLine($"Invalid destination port: {p}");
                                }
                            }
                            break;

                        case "protocol":
                            if (int.TryParse(v, out int pn))
                            {
                                protocolName = ProtocolNames.TryGetValue(pn.ToString(), out string? protoName)
                                    ? protoName
                                    : $"PROTOCOL_{pn}";
                            }
                            else
                            {
                                // Protocol specified by name
                                protocolName = v.ToUpper();
                            }
                            break;

                        case "family":
                        case "malware_family":
                            malwareFamilyName = v;
                            break;

                        case "url":
                        case "phishing_url":
                            url = v;
                            break;

                        case "username":
                        case "user":
                            username = v;
                            break;

                        case "service":
                        case "service_type":
                            service = v;
                            break;

                        case "type":
                        case "scan_type":
                            // Store as additional context if needed
                            break;

                        default:
                            // Log unknown optional fields for debugging
                            System.Diagnostics.Debug.WriteLine($"Unknown optional field: {k}={v}");
                            break;
                    }
                }
                catch (Exception ex)
                {
                    System.Diagnostics.Debug.WriteLine($"Error parsing optional field {k}={v}: {ex.Message}");
                }
            }

            // Set destination port from the first valid port found
            if (destPortsList.Count > 0)
            {
                if (int.TryParse(destPortsList[0], out int p0))
                {
                    dstPort = p0;
                }
            }
        }

        // Attempt to resolve destination country via GeoIP if we have a destination IP
        string? destinationCountryCode = null;
        try
        {
            if (_geo != null && destIp != null)
            {
                string? destCode = _geo.LookupCountryCode(destIp.ToString());
                if (!string.IsNullOrEmpty(destCode))
                {
                    destinationCountryCode = destCode;
                }
            }
        }
        catch (Exception ex)
        {
            System.Diagnostics.Debug.WriteLine($"Error resolving destination country for {destIp}: {ex.Message}");
        }

        // Ensure timestamp is treated as UTC for PostgreSQL timestamptz
        var tsUtc = DateTime.SpecifyKind(ts, DateTimeKind.Utc);

        var threat = new ThreatEvent
        {
            Id = Guid.NewGuid(),
            Timestamp = tsUtc,
            AsnRegistryId = Guid.Empty,
            SourceAddress = srcIp,
            SourceCountryId = null,
            DestinationAddress = destIp,
            DestinationCountryId = null,
            SourcePort = srcPort,
            DestinationPort = dstPort,
            ProtocolId = null,
            Category = raw.Category,
            MalwareFamilyId = null,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        var staging = new ThreatEventStaging
        {
            Event = threat,
            AsnNumber = asnNumber,
            AsnInfo = raw.AsnInfo,
            SourceCountryCode = sourceCountryCode,
            DestinationCountryCode = destinationCountryCode,
            ProtocolName = protocolName,
            MalwareFamilyName = malwareFamilyName
        };

        return Task.FromResult<ThreatEventStaging?>(staging);
    }

    // Helper to expand raw record into multiple variant raw records, one per destination port when present
    public static IEnumerable<RawCymruRecord> ExpandByDestinationPorts(RawCymruRecord raw)
    {
        if (string.IsNullOrWhiteSpace(raw.OptionalInformation))
        {
            yield return raw;
            yield break;
        }

        string[] tokens = raw.OptionalInformation.Split(';', StringSplitOptions.RemoveEmptyEntries);
        var destPortsList = new List<string>();

        foreach (string tok in tokens)
        {
            if (string.IsNullOrWhiteSpace(tok))
            {
                continue;
            }

            string[] kv = tok.Split(':', 2);
            if (kv.Length != 2)
            {
                continue;
            }

            string k = kv[0].Trim().ToLowerInvariant();
            string v = kv[1].Trim();

            if ((k == "dest_port" || k == "destination_port" || k == "destination_port_numbers") && !string.IsNullOrEmpty(v))
            {
                // Handle multiple ports: "22,23,80" or "(22,23)" or "22"
                string cleaned = v.Replace("(", "").Replace(")", "").Replace(" ", "");
                string[] parts = cleaned.Split(',', StringSplitOptions.RemoveEmptyEntries);
                foreach (string p in parts)
                {
                    string portStr = p.Trim();
                    if (!string.IsNullOrEmpty(portStr) && int.TryParse(portStr, out int portNum) && portNum > 0 && portNum <= 65535)
                    {
                        destPortsList.Add(portStr);
                    }
                }
            }
        }

        if (destPortsList.Count == 0)
        {
            yield return raw;
        }
        else
        {
            // Create a variant for each unique destination port
            foreach (string port in destPortsList.Distinct())
            {
                string newOptional = raw.OptionalInformation;
                bool hasError = false;

                try
                {
                    // Replace the destination port field with the single port
                    newOptional = System.Text.RegularExpressions.Regex.Replace(
                        raw.OptionalInformation,
                        @"destination_port_numbers:\s*[^;]*",
                        $"destination_port_numbers:{port}",
                        System.Text.RegularExpressions.RegexOptions.IgnoreCase
                    );

                    // If no replacement was made, try the singular form
                    if (newOptional == raw.OptionalInformation)
                    {
                        newOptional = System.Text.RegularExpressions.Regex.Replace(
                            raw.OptionalInformation,
                            @"dest_port:\s*[^;]*",
                            $"dest_port:{port}",
                            System.Text.RegularExpressions.RegexOptions.IgnoreCase
                        );
                    }
                }
                catch (Exception ex)
                {
                    System.Diagnostics.Debug.WriteLine($"Error creating port variant for port {port}: {ex.Message}");
                    hasError = true;
                }

                // Yield the result outside the try-catch
                if (hasError)
                {
                    yield return raw;
                }
                else
                {
                    yield return raw with { OptionalInformation = newOptional };
                }
            }
        }
    }

    private async Task<Protocol> GetOrCreateProtocolAsync(string name, CancellationToken ct)
    {
        Protocol? existing = await _db.Protocols.FirstOrDefaultAsync(p => p.Name == name, ct);
        if (existing != null)
        {
            return existing;
        }


        var proto = new Protocol { Name = name };
        _db.Protocols.Add(proto);
        await _db.SaveChangesAsync(ct);
        return proto;
    }

    private async Task<MalwareFamily> GetOrCreateMalwareFamilyAsync(string name, CancellationToken ct)
    {
        MalwareFamily? existing = await _db.MalwareFamilies.FirstOrDefaultAsync(m => m.Name == name, ct);
        if (existing != null)
        {
            return existing;
        }


        var fam = new MalwareFamily { Name = name };
        _db.MalwareFamilies.Add(fam);
        await _db.SaveChangesAsync(ct);
        return fam;
    }
}
