using System;
using System.Net;
using MaxMind.GeoIP2;
using MaxMind.GeoIP2.Responses;

namespace MeUi.Infrastructure.Services.Crawling;

public class GeoIpService : IDisposable
{
    private readonly DatabaseReader _reader;

    public GeoIpService(string dbPath)
    {
        _reader = new DatabaseReader(dbPath);
    }

    public string? LookupCountryCode(string ip)
    {
        if (!IPAddress.TryParse(ip, out IPAddress? parsed))
        {
            return null;
        }


        try
        {
            CountryResponse? r = _reader.Country(parsed);
            return r?.Country?.IsoCode;
        }
        catch
        {
            return null;
        }
    }

    public void Dispose()
    {
        _reader?.Dispose();
    }
}
