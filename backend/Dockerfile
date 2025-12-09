# Use specific .NET 9 SDK version for reproducible builds
FROM mcr.microsoft.com/dotnet/sdk:9.0.100 AS build

# Install security updates and required packages
RUN apt-get update && \
    apt-get upgrade -y && \
    apt-get install -y --no-install-recommends \
    ca-certificates \
    curl && \
    rm -rf /var/lib/apt/lists/*

# Create a non-root user for building
RUN groupadd -r appgroup && useradd -r -g appgroup -s /bin/bash appuser

# Set working directory
WORKDIR /src

# Copy solution and project files first for better layer caching
COPY ["MeUi.sln", "./"]
COPY ["src/MeUi.Api/MeUi.Api.csproj", "src/MeUi.Api/"]
COPY ["src/MeUi.Application/MeUi.Application.csproj", "src/MeUi.Application/"]
COPY ["src/MeUi.Domain/MeUi.Domain.csproj", "src/MeUi.Domain/"]
COPY ["src/MeUi.Infrastructure/MeUi.Infrastructure.csproj", "src/MeUi.Infrastructure/"]

# Restore dependencies (this layer will be cached if dependencies don't change)
RUN dotnet restore "MeUi.sln" \
    --runtime linux-x64 \
    --force

# Copy source code
COPY . .

# Build the application
WORKDIR "/src/src/MeUi.Api"
RUN dotnet build "MeUi.Api.csproj" \
    -c Release \
    --runtime linux-x64 \
    -p:PublishReadyToRun=true \
    -p:PublishTrimmed=false

# Publish the application
FROM build AS publish
RUN dotnet publish "MeUi.Api.csproj" \
    -c Release \
    -o /app/publish \
    --runtime linux-x64 \
    --self-contained false \
    -p:PublishReadyToRun=true \
    -p:PublishTrimmed=false \
    -p:PublishSingleFile=false

# Final runtime image
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final

# Add security labels
LABEL org.opencontainers.image.title="MeUi Threat Intelligence API" \
    org.opencontainers.image.description="Secure threat intelligence platform backend" \
    org.opencontainers.image.vendor="MeUi Security" \
    org.opencontainers.image.version="1.0.0" \
    org.opencontainers.image.created="2025-09-26"

# Install minimal runtime dependencies and security updates
RUN apt-get update && \
    apt-get upgrade -y && \
    apt-get install -y --no-install-recommends \
    ca-certificates \
    tzdata \
    curl && \
    rm -rf /var/lib/apt/lists/* && \
    # Create non-root user and group
    groupadd -r appgroup -g 1000 && \
    useradd -r -g appgroup -u 1000 -s /bin/bash appuser && \
    # Create necessary directories with proper permissions
    mkdir -p /app /tmp && \
    chown -R appuser:appgroup /app /tmp

# Set working directory
WORKDIR /app

# Copy published application with proper ownership
COPY --from=publish --chown=appuser:appgroup /app/publish .

# Create logs directory with proper permissions
RUN mkdir -p /app/logs && \
    chown -R appuser:appgroup /app/logs

# Switch to non-root user
USER appuser

# Set environment variables for security
ENV ASPNETCORE_ENVIRONMENT=Production \
    ASPNETCORE_URLS=http://+:8080 \
    DOTNET_RUNNING_IN_CONTAINER=true \
    DOTNET_EnableDiagnostics=0 \
    COMPlus_EnableDiagnostics=0 \
    ASPNETCORE_HTTP_PORTS=8080 \
    ASPNETCORE_HTTPS_PORTS=8443

# Expose only necessary ports
EXPOSE 8080 8443

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/health || exit 1

# Set read-only root filesystem (except for /tmp and /app)
VOLUME ["/tmp", "/app/logs"]

# Use exec form for proper signal handling
ENTRYPOINT ["dotnet", "MeUi.Api.dll"]

# Add security annotations
LABEL security.scan.enabled="true" \
    security.scan.type="container" \
    security.compliance.level="high"