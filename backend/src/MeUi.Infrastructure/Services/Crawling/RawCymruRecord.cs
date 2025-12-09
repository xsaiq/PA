using System;

namespace MeUi.Infrastructure.Services.Crawling;

public record RawCymruRecord(
    string Category,
    string SourceAddress,
    string Asn,
    string Timestamp,
    string OptionalInformation,
    string AsnInfo,
    string FileName);
