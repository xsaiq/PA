using FastEndpoints;
using MeUi.Api.Endpoints;
using MeUi.Api.Models;

namespace MeUi.Api.Endpoints.System;

public class HealthCheckEndpoint : BaseEndpointWithoutRequest<HealthCheckResponse>
{
    public override void ConfigureEndpoint()
    {
        Get("/health");
        AllowAnonymous();
        Description(b => b
            .WithName("HealthCheck")
            .WithSummary("Health check endpoint")
            .WithDescription("Returns the health status of the API and its dependencies")
            .Produces<ApiResponse<HealthCheckResponse>>(200)
            .WithTags("System"));
    }

    public override async Task HandleAsync(CancellationToken ct)
    {
        var healthCheck = new HealthCheckResponse
        {
            Status = "Healthy",
            Timestamp = DateTime.UtcNow,
            Version = GetType().Assembly.GetName().Version?.ToString() ?? "1.0.0",
            Environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Development",
            Services = new Dictionary<string, string>
            {
                ["API"] = "Healthy"
            }
        };

        await SendSuccessAsync(healthCheck, "Service is healthy", ct);
    }
}

public class HealthCheckResponse
{
    public string Status { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; }
    public string Version { get; set; } = string.Empty;
    public string Environment { get; set; } = string.Empty;
    public Dictionary<string, string> Services { get; set; } = new();
}