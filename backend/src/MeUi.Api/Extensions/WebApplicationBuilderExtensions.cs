using FastEndpoints;
using FastEndpoints.Security;
using FastEndpoints.Swagger;
using MeUi.Api.Middlewares;
using MeUi.Application;
using MeUi.Infrastructure;
using MeUi.Api.Extensions;

namespace MeUi.Api.Extensions;

public static class WebApplicationBuilderExtensions
{
    public static WebApplicationBuilder ConfigureServices(this WebApplicationBuilder builder)
    {
        builder.Services
            .AddApplication()
            .AddInfrastructure(builder.Configuration)
            .AddFastEndpoints()
            .AddAuthenticationJwtBearer(s => s.SigningKey = builder.Configuration["Jwt:Key"] ?? "The secret used to sign tokens")
            .AddAuthorization()
            .SwaggerDocument();

        builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
        builder.Services.AddProblemDetails();

        builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
            {
                string[] allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
                policy.WithOrigins(allowedOrigins)
                      .AllowAnyMethod()
                      .AllowAnyHeader()
                      .AllowCredentials();
            }));

        return builder;
    }
}
