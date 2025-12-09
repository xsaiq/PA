using System;
using System.IO;
using System.Net;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace MeUi.Infrastructure.Services.Crawling;

public static class CymruParser
{
    // Read lines from stream and yield RawCymruRecord instances
    public static async IAsyncEnumerable<RawCymruRecord> ParseStreamAsync(Stream stream, string fileName, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct = default)
    {
        using var reader = new StreamReader(stream);
        string? line;
        int lineNumber = 0;
        int validRecords = 0;
        int malformedRecords = 0;

        while ((line = await reader.ReadLineAsync().ConfigureAwait(false)) != null)
        {
            lineNumber++;
            ct.ThrowIfCancellationRequested();

            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            if (line.StartsWith("#"))
            {
                continue; // header/comments
            }

            string[] parts = line.Split('|');
            if (parts.Length < 6)
            {
                System.Diagnostics.Debug.WriteLine($"Malformed line {lineNumber} in {fileName}: insufficient fields ({parts.Length}/6). Line: {line}");
                malformedRecords++;
                continue;
            }

            // Basic validation of required fields
            string category = parts[0].Trim();
            string sourceAddress = parts[1].Trim();
            string asn = parts[2].Trim();
            string timestamp = parts[3].Trim();
            string optionalInfo = parts[4].Trim();
            string asnInfo = parts[5].Trim();

            // Validate essential fields
            if (string.IsNullOrEmpty(category) || string.IsNullOrEmpty(sourceAddress) || string.IsNullOrEmpty(asn))
            {
                System.Diagnostics.Debug.WriteLine($"Malformed line {lineNumber} in {fileName}: missing required fields. Line: {line}");
                malformedRecords++;
                continue;
            }

            // Validate IP address format
            if (!System.Net.IPAddress.TryParse(sourceAddress, out _))
            {
                System.Diagnostics.Debug.WriteLine($"Malformed line {lineNumber} in {fileName}: invalid source IP '{sourceAddress}'. Line: {line}");
                malformedRecords++;
                continue;
            }

            // Validate ASN format (should be numeric or start with AS)
            string asnNormalized = asn.Trim();
            if (asnNormalized.StartsWith("AS", StringComparison.OrdinalIgnoreCase))
            {
                asnNormalized = asnNormalized.Substring(2);
            }
            if (!long.TryParse(asnNormalized, out _))
            {
                System.Diagnostics.Debug.WriteLine($"Malformed line {lineNumber} in {fileName}: invalid ASN '{asn}'. Line: {line}");
                malformedRecords++;
                continue;
            }

            validRecords++;
            yield return new RawCymruRecord(
                category,
                sourceAddress,
                asn,
                timestamp,
                optionalInfo,
                asnInfo,
                fileName
            );
        }

        // Log parsing statistics for monitoring
        if (malformedRecords > 0)
        {
            System.Diagnostics.Debug.WriteLine($"Cymru parsing completed for {fileName}: {validRecords} valid records, {malformedRecords} malformed records");
        }
    }
}
