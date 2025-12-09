using Microsoft.AspNetCore.Http;

namespace MeUi.Api.Middlewares;

public class EventStreamMiddleware
{
    private readonly RequestDelegate _next;

    public EventStreamMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        context.Response.Headers["Content-Type"] = "text/event-stream";
        context.Response.Headers["Cache-Control"] = "no-cache";
        context.Response.Headers["X-Accel-Buffering"] = "no";
        context.Response.Headers["Connection"] = "keep-alive";
        context.Response.Headers["Alt-Svc"] = "clear";

        await _next(context);
    }
}