using MeUi.Application.Features.Authorization.Queries.CheckTenantPermission;
using MeUi.Application.Models;
using Microsoft.Extensions.DependencyInjection;
using System.Linq.Expressions;
using System.Reflection;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.AI;
using MediatR;
using MeUi.Application.Features.Authorization.Queries.CheckPermission;
using MeUi.Application.Exceptions;
using FluentValidation;
using Newtonsoft.Json;

namespace MeUi.Application.Utilities;

public class AiToolResponse<T>
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public IDictionary<string, string[]>? Errors { get; set; }
    public T? Data { get; set; }
}

public static class AuthorizedAIFunctionFactory
{
    private static AiToolResponse<TResponse> HandleAiToolException<TResponse>(Exception ex)
    {
        return ex switch
        {
            FluentValidation.ValidationException vex => new AiToolResponse<TResponse>
            {
                Success = false,
                Message = "One or more validation errors occurred.",
                Errors = vex.Errors
                            .GroupBy(e => e.PropertyName)
                            .ToDictionary(
                                g => g.Key,
                                g => g.Select(e => e.ErrorMessage).ToArray()),
                Data = default
            },
            System.Text.Json.JsonException => new AiToolResponse<TResponse>
            {
                Success = false,
                Message = "Invalid JSON format.",
                Data = default
            },
            JsonReaderException => new AiToolResponse<TResponse>
            {
                Success = false,
                Message = "Invalid JSON format.",
                Data = default
            },
            Exceptions.ApplicationException appEx => new AiToolResponse<TResponse>
            {
                Success = false,
                Message = appEx.Message,
                Data = default
            },
            _ => new AiToolResponse<TResponse>
            {
                Success = false,
                Message = "internal server error",
                Data = default
            }
        };
    }

    public static AIFunction CreateAuthorizedMediatRWithTenantPermission<TRequest, TResponse>(IServiceProvider serviceProvider, string permission, AIFunctionFactoryOptions? options = null)
        where TRequest : notnull, ITenantRequest, IRequest<TResponse>
    {
        return AIFunctionFactory.Create(
            async (Guid userId, Guid tenantId, TRequest request, CancellationToken ct) =>
            {
                using IServiceScope scope = serviceProvider.CreateScope();
                IMediator mediator = scope.ServiceProvider.GetRequiredService<IMediator>();
                try
                {
                    bool allowed = await mediator.Send(new CheckTenantPermissionQuery(userId, permission, tenantId), ct);
                    if (!allowed)
                    {
                        return new AiToolResponse<TResponse>
                        {
                            Success = false,
                            Message = $"Missing tenant permission: {permission}",
                            Data = default
                        };
                    }

                    TResponse result = await mediator.Send(request, ct);
                    return new AiToolResponse<TResponse>
                    {
                        Success = true,
                        Message = "Success",
                        Data = result
                    };
                }
                catch (Exception ex)
                {
                    return HandleAiToolException<TResponse>(ex);
                }
            },
            options
        );
    }

    public static AIFunction CreateAuthorizedMediatR<TRequest, TResponse>(IServiceProvider serviceProvider, string permission, AIFunctionFactoryOptions? options = null)
        where TRequest : notnull, IRequest<TResponse>
    {
        return AIFunctionFactory.Create(
            async (Guid userId, TRequest request, CancellationToken ct) =>
            {
                using IServiceScope scope = serviceProvider.CreateScope();
                IMediator mediator = scope.ServiceProvider.GetRequiredService<IMediator>();
                try
                {
                    bool allowed = await mediator.Send(new CheckPermissionQuery(userId, permission), ct);
                    if (!allowed)
                    {
                        return new AiToolResponse<TResponse>
                        {
                            Success = false,
                            Message = $"Missing permission: {permission}",
                            Data = default
                        };
                    }

                    TResponse result = await mediator.Send(request, ct);
                    return new AiToolResponse<TResponse>
                    {
                        Success = true,
                        Message = "Success",
                        Data = result
                    };
                }
                catch (Exception ex)
                {
                    return HandleAiToolException<TResponse>(ex);
                }
            },
            options
        );
    }

    /// <summary>
    /// Helper method to create manually flattened AI tools with pre-filled userId.
    /// Use this when you need LLM-friendly simple parameters instead of complex MediatR request objects.
    /// The userId is captured at creation time, not passed by the AI.
    /// </summary>
    /// <example>
    /// // Instead of a complex request object, use individual parameters:
    /// var tool = CreateFlattenedTool(
    ///     currentUserId,
    ///     async (string searchTerm, DateTime startDate, DateTime endDate, CancellationToken ct) =>
    ///     {
    ///         var request = new SearchCommand 
    ///         { 
    ///             SearchTerm = searchTerm, 
    ///             DateRange = new() { Start = startDate, End = endDate } 
    ///         };
    ///         return await ExecuteWithPermission(request, currentUserId, "search", serviceProvider, ct);
    ///     });
    /// </example>
    public static AIFunction CreateFlattenedTool<TDelegate>(Guid userId, TDelegate handler, AIFunctionFactoryOptions? options = null)
        where TDelegate : Delegate
    {
        return AIFunctionFactory.Create(handler, options);
    }

    /// <summary>
    /// Helper to execute MediatR requests with permission checking inside flattened tools
    /// </summary>
    public static async Task<AiToolResponse<TResponse>> ExecuteWithPermission<TRequest, TResponse>(
        TRequest request,
        Guid userId,
        string permission,
        IServiceProvider serviceProvider,
        CancellationToken ct = default)
        where TRequest : IRequest<TResponse>
    {
        using IServiceScope scope = serviceProvider.CreateScope();
        IMediator mediator = scope.ServiceProvider.GetRequiredService<IMediator>();
        try
        {
            bool allowed = await mediator.Send(new CheckPermissionQuery(userId, permission), ct);
            if (!allowed)
            {
                return new AiToolResponse<TResponse>
                {
                    Success = false,
                    Message = $"Missing permission: {permission}",
                    Data = default
                };
            }

            TResponse result = await mediator.Send(request, ct);
            return new AiToolResponse<TResponse>
            {
                Success = true,
                Message = "Success",
                Data = result
            };
        }
        catch (Exception ex)
        {
            return HandleAiToolException<TResponse>(ex);
        }
    }

    /// <summary>
    /// Helper to execute MediatR requests with tenant permission checking inside flattened tools
    /// </summary>
    public static async Task<AiToolResponse<TResponse>> ExecuteWithTenantPermission<TRequest, TResponse>(
        TRequest request,
        Guid userId,
        Guid tenantId,
        string permission,
        IServiceProvider serviceProvider,
        CancellationToken ct = default)
        where TRequest : ITenantRequest, IRequest<TResponse>
    {
        using IServiceScope scope = serviceProvider.CreateScope();
        IMediator mediator = scope.ServiceProvider.GetRequiredService<IMediator>();
        try
        {
            bool allowed = await mediator.Send(new CheckTenantPermissionQuery(userId, permission, tenantId), ct);
            if (!allowed)
            {
                return new AiToolResponse<TResponse>
                {
                    Success = false,
                    Message = $"Missing tenant permission: {permission}",
                    Data = default
                };
            }

            TResponse result = await mediator.Send(request, ct);
            return new AiToolResponse<TResponse>
            {
                Success = true,
                Message = "Success",
                Data = result
            };
        }
        catch (Exception ex)
        {
            return HandleAiToolException<TResponse>(ex);
        }
    }
}
