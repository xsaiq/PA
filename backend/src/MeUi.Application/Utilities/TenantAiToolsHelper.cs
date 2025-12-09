using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;
using System.Collections.Generic;

// Tenant Threat Intelligence Overview
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetExecutiveSummary;
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetHighRiskSourceIps;
using ThreatOverviewProtocolQuery = MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetProtocolDistribution;
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetThreatActivityTimeline;
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetThreatCategoryAnalysis;
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetTopSourceCountries;
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetTopTargetedPorts;
using MeUi.Application.Features.TenantThreatIntelligentOverview.Queries.GetTopThreatCategories;

// Tenant Threat Actors
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorProfiles;
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorEvolution;
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorDistributionByCountry;
using MeUi.Application.Features.TenantThreatActors.Queries.GetTopActorsActivityTimeline;
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorTtp;
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorAsn;
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorPersistence;
using MeUi.Application.Features.TenantThreatActors.Queries.GetActorSimilarity;

// Tenant Threat Geographic
using MeUi.Application.Features.TenantThreatGeographic.Queries.GetCountryRankings;
using MeUi.Application.Features.TenantThreatGeographic.Queries.GetGeographicTrends;
using MeUi.Application.Features.TenantThreatGeographic.Queries.GetCrossBorderAttackFlows;
using MeUi.Application.Features.TenantThreatGeographic.Queries.GetRegionalTimeZoneActivity;
using MeUi.Application.Features.TenantThreatGeographic.Queries.GetCountryAsnCorrelation;
using MeUi.Application.Features.TenantThreatGeographic.Queries.GetCountryCategoryTimeline;

// Tenant Threat Incident
using MeUi.Application.Features.TenantThreatIncident.Queries.GetIncidentSeverityDistribution;
using MeUi.Application.Features.TenantThreatIncident.Queries.GetResponseTimeMetrics;
using MeUi.Application.Features.TenantThreatIncident.Queries.GetActiveIncidentStatus;

// Tenant Threat Malware
using MeUi.Application.Features.TenantThreatMalware.Queries.GetMalwareFamilyDistribution;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetMalwareFamilyEvolution;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetMalwareGeographicDistribution;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetIocTracking;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetMalwareCommunicationPatterns;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetMalwareCampaignAnalysis;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetMalwarePortTargeting;
using MeUi.Application.Features.TenantThreatMalware.Queries.GetZeroDayVsKnownDetection;

// Tenant Threat Network
using MeUi.Application.Features.TenantThreatNetwork.Queries.GetHighRiskIpReputation;
using MeUi.Application.Features.TenantThreatNetwork.Queries.GetMostTargetedPorts;
using ThreatNetworkProtocolQuery = MeUi.Application.Features.TenantThreatNetwork.Queries.GetProtocolDistribution;
using MeUi.Application.Features.TenantThreatNetwork.Queries.GetAsnNetworkAnalysis;
using MeUi.Application.Features.TenantThreatNetwork.Queries.GetCriticalPortTimeline;
using MeUi.Application.Features.TenantThreatNetwork.Queries.GetProtocolTrends;
using MeUi.Application.Features.TenantThreatNetwork.Queries.GetMostTargetedInfrastructure;

// Tenant Threat Temporal
using MeUi.Application.Features.TenantThreatTemporal.Queries.Get24HourAttackPattern;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetCampaignDurationAnalysis;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetHourDayHeatmap;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetMonthlyGrowthAnalysis;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetPeakActivityHours;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetTimeOfDayPatterns;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetWeekdayWeekendTrends;
using MeUi.Application.Features.TenantThreatTemporal.Queries.GetWeeklyAttackDistribution;

using MeUi.Application.Models.ThreatIntelligentOverview;
using MeUi.Application.Models.ThreatActors;
using MeUi.Application.Models.ThreatGeographic;
using MeUi.Application.Models.ThreatIncident;
using MeUi.Application.Models.ThreatMalware;
using MeUi.Application.Models.ThreatNetwork;
using MeUi.Application.Models.ThreatTemporal;

namespace MeUi.Application.Utilities;

public static class TenantAiToolsHelper
{
    // Permissions per category (tenant-scoped)
    private const string PERM_TENANT_INTELLIGENCE = "READ:THREAT_INTELLIGENT_OVERVIEW";
    private const string PERM_TENANT_ACTORS = "READ:THREAT_ACTORS";
    private const string PERM_TENANT_GEOGRAPHIC = "READ:THREAT_GEOGRAPHIC";
    private const string PERM_TENANT_INCIDENT = "READ:THREAT_INCIDENT";
    private const string PERM_TENANT_MALWARE = "READ:THREAT_MALWARE";
    private const string PERM_TENANT_NETWORK = "READ:THREAT_NETWORK";
    private const string PERM_TENANT_TEMPORAL = "READ:THREAT_TEMPORAL";

    // =========== Intelligence ===========
    public static List<AITool> GetTenantThreatIntelligenceTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
            // Executive Summary
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, CancellationToken ct) =>
                {
                    var request = new GetTenantExecutiveSummaryQuery(tenantId, startTime, endTime);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantExecutiveSummaryQuery, List<ExecutiveSummaryMetricDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantExecutiveSummary", Description = "Retrieves executive summary metrics scoped to the tenant." }
            ),
            // High Risk Source IPs
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantHighRiskSourceIpsQuery(tenantId, startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantHighRiskSourceIpsQuery, List<HighRiskSourceIpDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantHighRiskSourceIps", Description = "Retrieves high-risk source IPs for the tenant." }
            ),
            // Protocol Distribution
        AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, CancellationToken ct) =>
                {
            var request = new ThreatOverviewProtocolQuery.GetTenantProtocolDistributionQuery(tenantId, startTime, endTime);
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<ThreatOverviewProtocolQuery.GetTenantProtocolDistributionQuery, List<MeUi.Application.Models.ThreatIntelligentOverview.ProtocolDistributionDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantProtocolDistribution", Description = "Retrieves protocol distribution for the tenant." }
            ),
            // Threat Activity Timeline
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int intervalMinutes, CancellationToken ct) =>
                {
                    var request = new GetTenantThreatActivityTimelineQuery(tenantId, startTime, endTime, TimeSpan.FromMinutes(intervalMinutes));
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantThreatActivityTimelineQuery, List<TimelineDataPointDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantThreatActivityTimeline", Description = "Retrieves tenant threat activity timeline." }
            ),
            // Threat Category Analysis
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, CancellationToken ct) =>
                {
                    var request = new GetTenantThreatCategoryAnalysisQuery(tenantId, startTime, endTime);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantThreatCategoryAnalysisQuery, List<ThreatCategoryAnalysisDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantThreatCategoryAnalysis", Description = "Retrieves tenant threat category analysis." }
            ),
            // Top Source Countries
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantTopSourceCountriesQuery(tenantId, startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantTopSourceCountriesQuery, List<TopCountryDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantTopSourceCountries", Description = "Retrieves top source countries for the tenant." }
            ),
            // Top Targeted Ports
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantTopTargetedPortsQuery(tenantId, startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantTopTargetedPortsQuery, List<MeUi.Application.Models.ThreatIntelligentOverview.TargetedPortDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantTopTargetedPorts", Description = "Retrieves top targeted ports for the tenant." }
            ),
            // Top Threat Categories
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantTopThreatCategoriesQuery(tenantId, startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantTopThreatCategoriesQuery, List<TopCategoryDto>>(
                        request, userId, tenantId, PERM_TENANT_INTELLIGENCE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantTopThreatCategories", Description = "Retrieves top threat categories for the tenant." }
            )
        };
    }

    // =========== Actors ===========
    public static List<AITool> GetTenantThreatActorsTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActorProfilesQuery(tenantId, start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorProfilesQuery, List<ActorProfileDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorProfiles", Description = "Retrieves tenant threat actor profiles." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActorEvolutionQuery(tenantId, start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorEvolutionQuery, List<ActorEvolutionDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorEvolution", Description = "Retrieves tenant actor evolution metrics." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActorDistributionByCountryQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorDistributionByCountryQuery, List<ActorCountryDistributionDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorDistributionByCountry", Description = "Retrieves tenant actor distribution by country." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int intervalMinutes, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantTopActorsActivityTimelineQuery(tenantId, start, end, TimeSpan.FromMinutes(intervalMinutes), limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantTopActorsActivityTimelineQuery, List<ActorActivityTimelineDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantTopActorsActivityTimeline", Description = "Retrieves tenant top actor activity timeline." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActorTtpQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorTtpQuery, List<ActorTtpDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorTtpProfiles", Description = "Retrieves tenant actor TTP profiles." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActorAsnQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorAsnQuery, List<ActorAsnDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorAsns", Description = "Retrieves tenant actor ASN distribution." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantActorPersistenceQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorPersistenceQuery, List<ActorPersistenceDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorPersistence", Description = "Retrieves tenant actor persistence patterns." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActorSimilarityQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActorSimilarityQuery, List<ActorSimilarityDto>>(
                        request, userId, tenantId, PERM_TENANT_ACTORS, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActorSimilarity", Description = "Retrieves tenant actor similarity clusters." }
            )
        };
    }

    // =========== Geographic ===========
    public static List<AITool> GetTenantThreatGeographicTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
        AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
            var request = new GetTenantCountryRankingsQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantCountryRankingsQuery, List<CountryRankingDto>>(
                        request, userId, tenantId, PERM_TENANT_GEOGRAPHIC, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCountryRankings", Description = "Retrieves tenant country attack rankings." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
            var request = new GetTenantGeographicTrendsQuery { TenantId = tenantId, Start = start, End = end };
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantGeographicTrendsQuery, List<GeographicTrendDto>>(
                        request, userId, tenantId, PERM_TENANT_GEOGRAPHIC, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCountryAttackTrends", Description = "Retrieves tenant country attack trends." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
            var request = new GetTenantCrossBorderAttackFlowsQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantCrossBorderAttackFlowsQuery, List<CrossBorderAttackFlowDto>>(
                        request, userId, tenantId, PERM_TENANT_GEOGRAPHIC, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCrossBorderFlows", Description = "Retrieves tenant cross-border attack flows." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
            var request = new GetTenantRegionalTimeZoneActivityQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantRegionalTimeZoneActivityQuery, List<RegionalTimeZoneActivityDto>>(
                        request, userId, tenantId, PERM_TENANT_GEOGRAPHIC, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantRegionalTimeZoneActivity", Description = "Retrieves tenant regional time zone activity patterns." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantCountryAsnCorrelationQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantCountryAsnCorrelationQuery, List<CountryAsnCorrelationDto>>(
                        request, userId, tenantId, PERM_TENANT_GEOGRAPHIC, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCountryAsnCorrelation", Description = "Retrieves tenant country-ASN correlations." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
            var request = new GetTenantCountryCategoryTimelineQuery { TenantId = tenantId, Start = start, End = end };
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantCountryCategoryTimelineQuery, List<CountryCategoryTimelineDto>>(
                        request, userId, tenantId, PERM_TENANT_GEOGRAPHIC, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCategoryCountryTrend", Description = "Retrieves tenant category-country timeline analysis." }
            )
        };
    }

    // =========== Incident ===========
    public static List<AITool> GetTenantThreatIncidentTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantIncidentSeverityDistributionQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantIncidentSeverityDistributionQuery, List<IncidentSeverityDistributionDto>>(
                        request, userId, tenantId, PERM_TENANT_INCIDENT, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantSeverityDistribution", Description = "Retrieves tenant incident severity distribution." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantResponseTimeMetricsQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantResponseTimeMetricsQuery, List<ResponseTimeMetricDto>>(
                        request, userId, tenantId, PERM_TENANT_INCIDENT, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantResponseTimeMetrics", Description = "Retrieves tenant response time metrics." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantActiveIncidentStatusQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantActiveIncidentStatusQuery, List<IncidentStatusDto>>(
                        request, userId, tenantId, PERM_TENANT_INCIDENT, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantActiveIncidents", Description = "Retrieves tenant active incident summaries." }
            )
        };
    }

    // =========== Malware ===========
    public static List<AITool> GetTenantThreatMalwareTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantMalwareFamilyDistributionQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMalwareFamilyDistributionQuery, List<MalwareFamilyCountDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMalwareFamilyDistribution", Description = "Retrieves tenant malware family distribution." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantMalwareFamilyEvolutionQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMalwareFamilyEvolutionQuery, List<MalwareFamilyTimePointDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMalwareFamilyEvolution", Description = "Retrieves tenant malware family evolution timeline." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMalwareGeographicDistributionQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMalwareGeographicDistributionQuery, List<MalwareGeographicDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMalwareGeographic", Description = "Retrieves tenant malware geographic distribution." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantIocTrackingQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantIocTrackingQuery, List<IOCTrackingDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantIocTracking", Description = "Retrieves tenant IOC tracking data." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMalwareCommunicationPatternsQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMalwareCommunicationPatternsQuery, List<MalwareCommunicationDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMalwareCommunication", Description = "Retrieves tenant malware communication patterns." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMalwareCampaignAnalysisQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMalwareCampaignAnalysisQuery, List<MalwareCampaignDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMalwareCampaignAnalysis", Description = "Retrieves tenant malware campaign analysis." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMalwarePortTargetingQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMalwarePortTargetingQuery, List<MalwarePortTargetDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantPortTargeting", Description = "Retrieves tenant port targeting patterns." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantZeroDayVsKnownDetectionQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantZeroDayVsKnownDetectionQuery, List<DetectionTypeTimePointDto>>(
                        request, userId, tenantId, PERM_TENANT_MALWARE, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantZeroDayVsKnown", Description = "Retrieves tenant zero-day vs known malware trends." }
            )
        };
    }

    // =========== Network ===========
    public static List<AITool> GetTenantThreatNetworkTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantHighRiskIpReputationQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantHighRiskIpReputationQuery, List<HighRiskIpDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantHighRiskIps", Description = "Retrieves tenant high-risk IPs." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMostTargetedPortsQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMostTargetedPortsQuery, List<MeUi.Application.Models.ThreatNetwork.TargetedPortDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMostTargetedPorts", Description = "Retrieves tenant most targeted ports." }
            ),
        AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
            var request = new ThreatNetworkProtocolQuery.GetTenantProtocolDistributionQuery { TenantId = tenantId, Start = start, End = end };
            return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<ThreatNetworkProtocolQuery.GetTenantProtocolDistributionQuery, List<MeUi.Application.Models.ThreatNetwork.ProtocolDistributionDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantNetworkProtocolDistribution", Description = "Retrieves tenant network protocol distribution." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantAsnNetworkAnalysisQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantAsnNetworkAnalysisQuery, List<AsnNetworkDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantAsnNetwork", Description = "Retrieves tenant ASN network analysis." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantCriticalPortTimelineQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantCriticalPortTimelineQuery, List<CriticalPortTimePointDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCriticalPortTimeline", Description = "Retrieves tenant critical port activity timeline." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantProtocolTrendsQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantProtocolTrendsQuery, List<ProtocolTrendDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantProtocolTrends", Description = "Retrieves tenant protocol usage trends." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMostTargetedInfrastructureQuery { TenantId = tenantId, Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMostTargetedInfrastructureQuery, List<TargetedInfrastructureDto>>(
                        request, userId, tenantId, PERM_TENANT_NETWORK, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantTargetedInfrastructure", Description = "Retrieves tenant targeted infrastructure." }
            )
        };
    }

    // =========== Temporal ===========
    public static List<AITool> GetTenantThreatTemporalTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenant24HourAttackPatternQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenant24HourAttackPatternQuery, List<TimeSeriesPointDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenant24HourAttackPattern", Description = "Retrieves tenant 24-hour attack pattern." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantCampaignDurationAnalysisQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantCampaignDurationAnalysisQuery, List<CampaignDurationDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantCampaignDuration", Description = "Retrieves tenant campaign duration metrics." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantHourDayHeatmapQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantHourDayHeatmapQuery, List<HourDayHeatmapDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantHourDayHeatmap", Description = "Retrieves tenant hour/day heatmap." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (int limit, CancellationToken ct) =>
                {
                    var request = new GetTenantMonthlyGrowthAnalysisQuery { TenantId = tenantId, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantMonthlyGrowthAnalysisQuery, List<MonthlyGrowthDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantMonthlyGrowth", Description = "Retrieves tenant monthly growth trends (limit in months)." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantPeakActivityHoursQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantPeakActivityHoursQuery, List<PeakActivityDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantPeakActivity", Description = "Retrieves tenant peak activity data." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantTimeOfDayPatternsQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantTimeOfDayPatternsQuery, List<TimePeriodSeriesDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantTimeOfDayPatterns", Description = "Retrieves tenant time-of-day patterns." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantWeekdayWeekendTrendsQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantWeekdayWeekendTrendsQuery, List<TimeSeriesPointDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantWeekdayWeekend", Description = "Retrieves tenant weekday vs weekend trends." }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTenantWeeklyAttackDistributionQuery { TenantId = tenantId, Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithTenantPermission<GetTenantWeeklyAttackDistributionQuery, List<DayOfWeekDto>>(
                        request, userId, tenantId, PERM_TENANT_TEMPORAL, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions { Name = "GetTenantWeeklyAttackDistribution", Description = "Retrieves tenant weekly attack distribution." }
            )
        };
    }

    // =========== Aggregate ===========
    public static List<AITool> GetAllTenantTools(IServiceProvider serviceProvider, Guid userId, Guid tenantId)
    {
        var all = new List<AITool>();
        all.AddRange(GetTenantThreatIntelligenceTools(serviceProvider, userId, tenantId));
        all.AddRange(GetTenantThreatActorsTools(serviceProvider, userId, tenantId));
        all.AddRange(GetTenantThreatGeographicTools(serviceProvider, userId, tenantId));
        all.AddRange(GetTenantThreatIncidentTools(serviceProvider, userId, tenantId));
        all.AddRange(GetTenantThreatMalwareTools(serviceProvider, userId, tenantId));
        all.AddRange(GetTenantThreatNetworkTools(serviceProvider, userId, tenantId));
        all.AddRange(GetTenantThreatTemporalTools(serviceProvider, userId, tenantId));
        return all;
    }
}
