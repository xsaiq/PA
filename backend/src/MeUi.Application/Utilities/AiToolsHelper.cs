using Microsoft.Extensions.DependencyInjection;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetExecutiveSummary;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetHighRiskSourceIps;
using ThreatOverviewProtocolQuery = MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetProtocolDistribution;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetThreatActivityTimeline;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetThreatCategoryAnalysis;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetTopSourceCountries;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetTopTargetedPorts;
using MeUi.Application.Features.ThreatIntelligentOverview.Queries.GetTopThreatCategories;
using MeUi.Application.Features.ThreatActors.Queries.GetActorProfiles;
using MeUi.Application.Features.ThreatActors.Queries.GetActorEvolution;
using MeUi.Application.Features.ThreatActors.Queries.GetActorDistributionByCountry;
using MeUi.Application.Features.ThreatActors.Queries.GetTopActorsActivityTimeline;
using MeUi.Application.Features.ThreatActors.Queries.GetActorTtp;
using MeUi.Application.Features.ThreatActors.Queries.GetActorAsn;
using MeUi.Application.Features.ThreatActors.Queries.GetActorPersistence;
using MeUi.Application.Features.ThreatActors.Queries.GetActorSimilarity;
using MeUi.Application.Features.ThreatGeographic.Queries.GetCountryRankings;
using MeUi.Application.Features.ThreatGeographic.Queries.GetCountryAttackTrends;
using MeUi.Application.Features.ThreatGeographic.Queries.GetCrossBorderFlows;
using MeUi.Application.Features.ThreatGeographic.Queries.GetRegionalTimeActivity;
using MeUi.Application.Features.ThreatGeographic.Queries.GetCountryAsnCorrelation;
using MeUi.Application.Features.ThreatGeographic.Queries.GetCategoryCountryTrend;
using MeUi.Application.Features.ThreatIncident.Queries.GetSeverityDistribution;
using MeUi.Application.Features.ThreatIncident.Queries.GetResponseTimeMetrics;
using MeUi.Application.Features.ThreatIncident.Queries.GetActiveIncidents;
using MeUi.Application.Features.ThreatMalware.Queries.GetMalwareFamilyDistribution;
using MeUi.Application.Features.ThreatMalware.Queries.GetMalwareFamilyEvolution;
using MeUi.Application.Features.ThreatMalware.Queries.GetMalwareGeographic;
using MeUi.Application.Features.ThreatMalware.Queries.GetIocTracking;
using MeUi.Application.Features.ThreatMalware.Queries.GetMalwareCommunication;
using MeUi.Application.Features.ThreatMalware.Queries.GetMalwareCampaignAnalysis;
using MeUi.Application.Features.ThreatMalware.Queries.GetPortTargeting;
using MeUi.Application.Features.ThreatMalware.Queries.GetZeroDayVsKnown;
using MeUi.Application.Features.ThreatNetwork.Queries.GetHighRiskIps;
using MeUi.Application.Features.ThreatNetwork.Queries.GetMostTargetedPorts;
using ThreatNetworkProtocolQuery = MeUi.Application.Features.ThreatNetwork.Queries.GetProtocolDistribution;
using MeUi.Application.Features.ThreatNetwork.Queries.GetAsnNetwork;
using MeUi.Application.Features.ThreatNetwork.Queries.GetCriticalPortTimeline;
using MeUi.Application.Features.ThreatNetwork.Queries.GetProtocolTrends;
using MeUi.Application.Features.ThreatNetwork.Queries.GetTargetedInfrastructure;
using MeUi.Application.Features.ThreatTemporal.Queries.Get24HourAttackPattern;
using MeUi.Application.Features.ThreatTemporal.Queries.GetCampaignDuration;
using MeUi.Application.Features.ThreatTemporal.Queries.GetHourDayHeatmap;
using MeUi.Application.Features.ThreatTemporal.Queries.GetMonthlyGrowth;
using MeUi.Application.Features.ThreatTemporal.Queries.GetPeakActivity;
using MeUi.Application.Features.ThreatTemporal.Queries.GetTimeOfDayPatterns;
using MeUi.Application.Features.ThreatTemporal.Queries.GetWeekdayWeekend;
using MeUi.Application.Features.ThreatTemporal.Queries.GetWeeklyAttackDistribution;
using MeUi.Application.Models.ThreatIntelligentOverview;
using MeUi.Application.Models.ThreatActors;
using MeUi.Application.Models.ThreatGeographic;
using MeUi.Application.Models.ThreatIncident;
using MeUi.Application.Models.ThreatMalware;
using MeUi.Application.Models.ThreatNetwork;
using MeUi.Application.Models.ThreatTemporal;
using Microsoft.Extensions.AI;
using System.Collections.Generic;

namespace MeUi.Application.Utilities;

public static class AiToolsHelper
{
    public static List<AITool> GetThreatIntelligenceTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_INTELLIGENT_OVERVIEW";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, CancellationToken ct) =>
                {
                    var request = new GetExecutiveSummaryQuery(startTime, endTime);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetExecutiveSummaryQuery, List<ExecutiveSummaryMetricDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetExecutiveSummary",
                    Description = "Retrieves high-level executive summary metrics for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetHighRiskSourceIpsQuery(startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetHighRiskSourceIpsQuery, List<HighRiskSourceIpDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetHighRiskSourceIps",
                    Description = "Retrieves high-risk source IPs for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, CancellationToken ct) =>
                {
                    var request = new ThreatOverviewProtocolQuery.GetProtocolDistributionQuery(startTime, endTime);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<ThreatOverviewProtocolQuery.GetProtocolDistributionQuery, List<MeUi.Application.Models.ThreatIntelligentOverview.ProtocolDistributionDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetProtocolDistribution",
                    Description = "Retrieves protocol distribution for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int intervalMinutes, CancellationToken ct) =>
                {
                    var request = new GetThreatActivityTimelineQuery(startTime, endTime, TimeSpan.FromMinutes(intervalMinutes));
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetThreatActivityTimelineQuery, List<TimelineDataPointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetThreatActivityTimeline",
                    Description = "Retrieves threat activity timeline data points for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, CancellationToken ct) =>
                {
                    var request = new GetThreatCategoryAnalysisQuery(startTime, endTime);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetThreatCategoryAnalysisQuery, List<ThreatCategoryAnalysisDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetThreatCategoryAnalysis",
                    Description = "Retrieves threat category analysis for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTopSourceCountriesQuery(startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetTopSourceCountriesQuery, List<TopCountryDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetTopSourceCountries",
                    Description = "Retrieves top source countries for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTopTargetedPortsQuery(startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetTopTargetedPortsQuery, List<MeUi.Application.Models.ThreatIntelligentOverview.TargetedPortDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetTopTargetedPorts",
                    Description = "Retrieves top targeted ports for threat intelligence overview."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime startTime, DateTime endTime, int limit, CancellationToken ct) =>
                {
                    var request = new GetTopThreatCategoriesQuery(startTime, endTime, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetTopThreatCategoriesQuery, List<TopCategoryDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetTopThreatCategories",
                    Description = "Retrieves top threat categories for threat intelligence overview."
                }
            )
        };
    }

    public static List<AITool> GetThreatActorsTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_ACTORS";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActorProfilesQuery(start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorProfilesQuery, List<ActorProfileDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorProfiles",
                    Description = "Retrieves threat actor profiles for the specified time period."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActorEvolutionQuery(start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorEvolutionQuery, List<ActorEvolutionDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorEvolution",
                    Description = "Retrieves actor evolution metrics showing how threat actors change over time."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActorDistributionByCountryQuery(start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorDistributionByCountryQuery, List<ActorCountryDistributionDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorDistributionByCountry",
                    Description = "Retrieves threat actor distribution by country."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int intervalMinutes, int limit, CancellationToken ct) =>
                {
                    var request = new GetTopActorsActivityTimelineQuery(start, end, TimeSpan.FromMinutes(intervalMinutes), limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetTopActorsActivityTimelineQuery, List<ActorActivityTimelineDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetTopActorsActivityTimeline",
                    Description = "Retrieves top threat actors activity timeline showing activity patterns over time."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActorTtpQuery(start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorTtpQuery, List<ActorTtpDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorTtpProfiles",
                    Description = "Retrieves threat actor TTP (Tactics, Techniques, and Procedures) profiles."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActorAsnQuery(start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorAsnQuery, List<ActorAsnDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorAsns",
                    Description = "Retrieves most active ASNs (Autonomous System Numbers) associated with threat actors."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetActorPersistenceQuery(start, end);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorPersistenceQuery, List<ActorPersistenceDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorPersistence",
                    Description = "Retrieves threat actor persistence patterns showing how actors maintain access."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActorSimilarityQuery(start, end, limit);
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActorSimilarityQuery, List<ActorSimilarityDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActorSimilarity",
                    Description = "Retrieves threat actor similarity clusters showing relationships between actors."
                }
            )
        };
    }

    public static List<AITool> GetThreatGeographicTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_GEOGRAPHIC";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetCountryRankingsQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCountryRankingsQuery, List<CountryAttackRankingDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCountryRankings",
                    Description = "Retrieves top countries by attack events, ranked by frequency."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetCountryAttackTrendsQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCountryAttackTrendsQuery, List<CountryAttackTrendPointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCountryAttackTrends",
                    Description = "Retrieves time series of attack counts per country over time."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetCrossBorderFlowsQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCrossBorderFlowsQuery, List<CrossBorderFlowDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCrossBorderFlows",
                    Description = "Retrieves source-destination country attack flows showing international threat patterns."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetRegionalTimeActivityQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetRegionalTimeActivityQuery, List<RegionalTimeBucketDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetRegionalTimeActivity",
                    Description = "Retrieves event counts by regional time buckets showing time zone activity patterns."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetCountryAsnCorrelationQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCountryAsnCorrelationQuery, List<CountryAsnCorrelationDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCountryAsnCorrelation",
                    Description = "Retrieves country-ASN event correlations showing network infrastructure relationships."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetCategoryCountryTrendQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCategoryCountryTrendQuery, List<CategoryCountryTrendPointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCategoryCountryTrend",
                    Description = "Retrieves category timeline analysis for top countries showing threat category evolution."
                }
            )
        };
    }

    public static List<AITool> GetThreatIncidentTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_INCIDENT";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetSeverityDistributionQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetSeverityDistributionQuery, List<SeverityDistributionDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetSeverityDistribution",
                    Description = "Retrieves incident severity distribution showing how incidents are categorized by severity levels."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetResponseTimeMetricsQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetResponseTimeMetricsQuery, List<ResponseTimeMetricDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetResponseTimeMetrics",
                    Description = "Retrieves response time metrics showing how quickly incidents are being handled and resolved."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetActiveIncidentsQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetActiveIncidentsQuery, List<IncidentSummaryDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetActiveIncidents",
                    Description = "Retrieves active incident status board showing current ongoing security incidents."
                }
            )
        };
    }

    public static List<AITool> GetThreatMalwareTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_MALWARE";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetMalwareFamilyDistributionQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMalwareFamilyDistributionQuery, List<MalwareFamilyCountDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMalwareFamilyDistribution",
                    Description = "Retrieves malware family distribution showing counts and prevalence of different malware families."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetMalwareFamilyEvolutionQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMalwareFamilyEvolutionQuery, List<MalwareFamilyTimePointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMalwareFamilyEvolution",
                    Description = "Retrieves malware family evolution timeline showing how different malware families develop over time."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetMalwareGeographicQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMalwareGeographicQuery, List<MalwareGeographicDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMalwareGeographic",
                    Description = "Retrieves malware geographic distribution showing malware events grouped by country."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetIocTrackingQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetIocTrackingQuery, List<IOCTrackingDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetIocTracking",
                    Description = "Retrieves IOC (Indicators of Compromise) tracking data for malware analysis and threat hunting."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetMalwareCommunicationQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMalwareCommunicationQuery, List<MalwareCommunicationDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMalwareCommunication",
                    Description = "Retrieves malware communication patterns showing C&C (Command and Control) communication behaviors."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetMalwareCampaignAnalysisQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMalwareCampaignAnalysisQuery, List<MalwareCampaignDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMalwareCampaignAnalysis",
                    Description = "Retrieves malware campaign analysis showing aggregated campaign metrics and coordinated attack patterns."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetPortTargetingQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetPortTargetingQuery, List<MalwarePortTargetDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetPortTargeting",
                    Description = "Retrieves port targeting patterns showing which network ports are most commonly targeted by malware."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetZeroDayVsKnownQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetZeroDayVsKnownQuery, List<DetectionTypeTimePointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetZeroDayVsKnown",
                    Description = "Retrieves zero-day vs known malware timeline showing detection type trends and new threat emergence."
                }
            )
        };
    }

    public static List<AITool> GetThreatNetworkTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_NETWORK";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetHighRiskIpsQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetHighRiskIpsQuery, List<MeUi.Application.Models.ThreatNetwork.HighRiskIpDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetHighRiskIps",
                    Description = "Retrieves top high-risk IP addresses ranked by attack score and threat level."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetMostTargetedPortsQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMostTargetedPortsQuery, List<MeUi.Application.Models.ThreatNetwork.TargetedPortDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMostTargetedPorts",
                    Description = "Retrieves most commonly targeted network ports showing attack patterns by destination port."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new ThreatNetworkProtocolQuery.GetProtocolDistributionQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<ThreatNetworkProtocolQuery.GetProtocolDistributionQuery, List<MeUi.Application.Models.ThreatNetwork.ProtocolDistributionDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetNetworkProtocolDistribution",
                    Description = "Retrieves network protocol usage distribution showing protocol usage patterns in network threats."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetAsnNetworkQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetAsnNetworkQuery, List<AsnNetworkDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetAsnNetwork",
                    Description = "Retrieves ASN (Autonomous System Number) network analysis showing network infrastructure threats."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetCriticalPortTimelineQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCriticalPortTimelineQuery, List<CriticalPortTimePointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCriticalPortTimeline",
                    Description = "Retrieves critical port activity timeline showing time series data for high-risk network ports."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetProtocolTrendsQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetProtocolTrendsQuery, List<ProtocolTrendDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetProtocolTrends",
                    Description = "Retrieves protocol usage trends over time showing how network protocol threats evolve."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, int limit, CancellationToken ct) =>
                {
                    var request = new GetTargetedInfrastructureQuery { Start = start, End = end, Limit = limit };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetTargetedInfrastructureQuery, List<TargetedInfrastructureDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetTargetedInfrastructure",
                    Description = "Retrieves most targeted network infrastructure showing which destination IPs are under attack."
                }
            )
        };
    }

    public static List<AITool> GetThreatTemporalTools(IServiceProvider serviceProvider, Guid userId)
    {
        const string permission = "READ:THREAT_TEMPORAL";

        return new List<AITool>
        {
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new Get24HourAttackPatternQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<Get24HourAttackPatternQuery, List<TimeSeriesPointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "Get24HourAttackPattern",
                    Description = "Retrieves 24-hour attack pattern data showing events grouped by hour throughout the day."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetCampaignDurationQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetCampaignDurationQuery, List<CampaignDurationDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetCampaignDuration",
                    Description = "Retrieves attack campaign duration metrics showing how long threat campaigns persist."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetHourDayHeatmapQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetHourDayHeatmapQuery, List<HourDayHeatmapDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetHourDayHeatmap",
                    Description = "Retrieves hour vs day heatmap data showing attack intensity patterns across hours and days."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetMonthlyGrowthQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetMonthlyGrowthQuery, List<MonthlyGrowthDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetMonthlyGrowth",
                    Description = "Retrieves monthly growth rate data showing threat activity trends by category over months."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetPeakActivityQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetPeakActivityQuery, List<PeakActivityDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetPeakActivity",
                    Description = "Retrieves peak activity data showing top activity hours broken down by threat category."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetTimeOfDayPatternsQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetTimeOfDayPatternsQuery, List<TimePeriodSeriesDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetTimeOfDayPatterns",
                    Description = "Retrieves attack patterns by time of day showing series grouped by morning/afternoon/evening/night periods."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetWeekdayWeekendQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetWeekdayWeekendQuery, List<TimeSeriesPointDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetWeekdayWeekend",
                    Description = "Retrieves weekday vs weekend trends showing daily time-series data grouped by weekday/weekend patterns."
                }
            ),
            AuthorizedAIFunctionFactory.CreateFlattenedTool(
                userId,
                async (DateTime start, DateTime end, CancellationToken ct) =>
                {
                    var request = new GetWeeklyAttackDistributionQuery { Start = start, End = end };
                    return await AuthorizedAIFunctionFactory.ExecuteWithPermission<GetWeeklyAttackDistributionQuery, List<DayOfWeekDto>>(
                        request, userId, permission, serviceProvider, ct);
                },
                new AIFunctionFactoryOptions
                {
                    Name = "GetWeeklyAttackDistribution",
                    Description = "Retrieves weekly attack distribution data showing events per weekday throughout the week."
                }
            )
        };
    }

    public static List<AITool> GetAllTools(IServiceProvider serviceProvider, Guid userId)
    {
        var allTools = new List<AITool>();
        allTools.AddRange(GetThreatIntelligenceTools(serviceProvider, userId));
        allTools.AddRange(GetThreatActorsTools(serviceProvider, userId));
        allTools.AddRange(GetThreatGeographicTools(serviceProvider, userId));
        allTools.AddRange(GetThreatIncidentTools(serviceProvider, userId));
        allTools.AddRange(GetThreatMalwareTools(serviceProvider, userId));
        allTools.AddRange(GetThreatNetworkTools(serviceProvider, userId));
        allTools.AddRange(GetThreatTemporalTools(serviceProvider, userId));
        return allTools;
    }
}
