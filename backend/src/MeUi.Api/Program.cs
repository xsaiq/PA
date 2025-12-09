using FastEndpoints;
using FastEndpoints.Security;
using FastEndpoints.Swagger;
using FluentValidation;
using MeUi.Api.Endpoints.Tenants;
using MeUi.Api.Middlewares;
using MeUi.Application;
using MeUi.Application.Features.Tenants.Commands.CreateTenant;
using MeUi.Infrastructure;
using MeUi.Infrastructure.Data.Seeders;
using Serilog;
using MeUi.Api.Extensions;
using Microsoft.OpenApi.Writers;
using System.IO;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

try
{
    Log.Logger = new LoggerConfiguration()
        .ReadFrom.Configuration(builder.Configuration)
        .CreateLogger();

    builder.Host.UseSerilog();
    builder.ConfigureServices();

    Log.Information("Starting MeUi API application");

    WebApplication app = builder.Build();

    app.ConfigureMiddleware();

    await app.SeedDatabaseAsync();

    Log.Information("MeUi API application configured successfully");

    await app.RunAsync();
}
catch (Exception ex)
{
    Log.Fatal(ex, "Application terminated unexpectedly");
}
finally
{
    Log.CloseAndFlush();
}