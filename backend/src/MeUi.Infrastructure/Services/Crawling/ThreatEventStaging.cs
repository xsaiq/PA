using System;
using MeUi.Domain.Entities;

namespace MeUi.Infrastructure.Services.Crawling;

public class ThreatEventStaging
{
    public ThreatEvent Event { get; set; } = null!;
    public string AsnNumber { get; set; } = null!;
    public string? AsnInfo { get; set; }
    public string? SourceCountryCode { get; set; }
    public string? DestinationCountryCode { get; set; }
    public string? ProtocolName { get; set; }
    public string? MalwareFamilyName { get; set; }
}
