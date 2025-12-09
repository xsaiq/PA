using MeUi.Api.Middlewares;
using MeUi.Infrastructure.Data.Seeders;
using MeUi.Api.Extensions;
using FastEndpoints;
using FastEndpoints.Swagger;

namespace MeUi.Api.Extensions;

public static class WebApplicationExtensions
{
    public static WebApplication ConfigureMiddleware(this WebApplication app)
    {
        app.UseExceptionHandler()
           .UseCors()
           .UseAuthentication()
           .UseAuthorization()
           .UseMiddleware<EventStreamMiddleware>()
           .UseFastEndpoints()
           .UseSwaggerGen();

        return app;
    }

    public static async Task SeedDatabaseAsync(this WebApplication app)
    {
        using IServiceScope scope = app.Services.CreateScope();
        DatabaseSeeder seeder = scope.ServiceProvider.GetRequiredService<DatabaseSeeder>();
        await seeder.SeedAsync();
    }
}
