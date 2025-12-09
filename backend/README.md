# MeUi - Threat Intelligence Platform Backend

A comprehensive multi-tenant threat intelligence platform built with .NET 9, designed to collect, analyze, and provide actionable insights from cybersecurity threat data. The platform integrates with Team Cymru's CSIRT ID service and leverages AI for advanced threat analysis.

## 🏗️ Architecture

This solution follows Clean Architecture principles with four main layers:

- **MeUi.Api**: REST API layer using FastEndpoints
- **MeUi.Application**: Application logic with CQRS pattern using MediatR
- **MeUi.Domain**: Domain entities and business rules
- **MeUi.Infrastructure**: Data access, external services, and infrastructure concerns

## 🚀 Key Features

### Threat Intelligence Collection

- Automated crawling of Team Cymru CSIRT ID data
- Real-time threat event ingestion and processing
- Support for high-volume time-series data with TimescaleDB

### Multi-Tenant Architecture

- Isolated tenant data and configurations
- Role-based access control (RBAC)
- Tenant-specific ASN registry management
- Secure API endpoints with JWT authentication

### AI-Powered Analysis

- Integration with multiple AI providers (OpenAI, Anthropic, Google Gemini, Ollama)
- Intelligent threat analysis and summarization
- AI agent sessions for interactive threat investigation
- Executive summaries and threat intelligence overviews

### Comprehensive Analytics

- **Geographic Analysis**: Threat distribution by country and region
- **Temporal Analysis**: Time-based threat patterns and trends
- **Network Analysis**: IP address, port, and protocol analysis
- **Malware Analysis**: Malware family tracking and classification
- **Compliance Reporting**: Regulatory compliance dashboards
- **Incident Management**: Threat incident tracking and response

### Data Sources

- Team Cymru CSIRT ID threat feeds
- MaxMind GeoLite2 for IP geolocation
- Custom ASN registry management
- MongoDB for unstructured threat data

## 🛠️ Technology Stack

### Backend

- **Framework**: .NET 9.0
- **API**: FastEndpoints with Swagger/OpenAPI
- **Architecture**: CQRS with MediatR
- **Validation**: FluentValidation
- **Mapping**: Mapster
- **Logging**: Serilog with file and console sinks

### Databases

- **Primary**: PostgreSQL with TimescaleDB extension
- **Secondary**: MongoDB for flexible data storage
- **ORM**: Entity Framework Core

### AI & ML

- Microsoft.Extensions.AI
- OpenAI GPT integration
- Anthropic Claude integration
- Google Gemini integration
- Ollama for local AI models

### Security & Authentication

- JWT token-based authentication
- BCrypt password hashing
- CORS configuration
- Role-based permissions system

### External Services

- Team Cymru CSIRT ID API
- MaxMind GeoIP database
- Configurable AI provider endpoints

## 📋 Prerequisites

- .NET 9.0 SDK
- PostgreSQL 15+ with TimescaleDB extension
- MongoDB 6.0+
- Access to Team Cymru CSIRT ID service (credentials required)

## ⚙️ Configuration

### Database Setup

1. **PostgreSQL with TimescaleDB**:

   ```sql
   CREATE DATABASE csrit-2;
   CREATE EXTENSION IF NOT EXISTS timescaledb;
   ```

2. **MongoDB**:
   ```javascript
   use meui_threat_db
   ```

### Environment Variables

```bash
# Database
POSTGRES_USER=meui_prod_user
POSTGRES_PASSWORD=your_secure_password
POSTGRES_HOST=postgres
POSTGRES_DB=csrit-2

# MongoDB
MONGODB_CONNECTION_STRING=mongodb://prod-mongodb:27017
MONGODB_DATABASE=meui_threat_db

# Security
JWT_KEY=your_64_char_secure_random_jwt_key
CRAWLING_USERNAME=your_team_cymru_username
CRAWLING_PASSWORD=your_team_cymru_password

# AI Providers (choose one)
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
GEMINI_API_KEY=your_google_gemini_api_key

# Application
ASPNETCORE_ENVIRONMENT=Production
ASPNETCORE_URLS=http://+:8080
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://app.yourdomain.com
```

### AI Provider Configuration

Configure your preferred AI providers in the configuration:

```json
{
  "AI": {
    "Provider": "OpenAI", // or "Anthropic", "Gemini", "Ollama"
    "OpenAI": {
      "ApiKey": "your-openai-key",
      "Model": "gpt-4"
    },
    "Anthropic": {
      "ApiKey": "your-anthropic-key",
      "Model": "claude-3-sonnet"
    }
  }
}
```

## 🚀 Getting Started

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd cymru-backend
   ```

2. **Restore dependencies**:

   ```bash
   dotnet restore
   ```

3. **Update database**:

   ```bash
   cd src/MeUi.Api
   dotnet ef database update
   ```

4. **Run the application**:
   ```bash
   dotnet run
   ```

The API will be available at `https://localhost:7239` with Swagger UI at `https://localhost:7239/swagger`.

## 📊 API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token

### Tenants

- `GET /api/tenants` - List tenants
- `POST /api/tenants` - Create tenant
- `GET /api/tenants/{id}` - Get tenant details

### Threat Intelligence

- `GET /api/threat-events` - Query threat events
- `GET /api/threat-geographic` - Geographic threat analysis
- `GET /api/threat-temporal` - Temporal threat analysis
- `GET /api/threat-network` - Network threat analysis

### AI Agents

- `POST /api/ai-agent/sessions` - Create AI analysis session
- `GET /api/ai-agent/sessions/{id}/chat` - Get AI chat history
- `POST /api/ai-agent/analyze` - Request AI threat analysis

## 🔧 Development

### Running Tests

```bash
dotnet test
```

### Code Generation

```bash
# Generate EF Core migrations
dotnet ef migrations add <MigrationName>

# Update database
dotnet ef database update
```

### Building for Production

```bash
dotnet publish -c Release -o ./publish
```

## 🏭 Deployment

### Docker Deployment

```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY ["MeUi.sln", "."]
COPY ["src/MeUi.Api/MeUi.Api.csproj", "src/MeUi.Api/"]
COPY ["src/MeUi.Application/MeUi.Application.csproj", "src/MeUi.Application/"]
COPY ["src/MeUi.Domain/MeUi.Domain.csproj", "src/MeUi.Domain/"]
COPY ["src/MeUi.Infrastructure/MeUi.Infrastructure.csproj", "src/MeUi.Infrastructure/"]
RUN dotnet restore
COPY . .
WORKDIR "/src/src/MeUi.Api"
RUN dotnet build -c Release -o /app/build

FROM build AS publish
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "MeUi.Api.dll"]
```

#### Quick Start with Docker Compose

1. **Navigate to the project root**:

   ```bash
   cd cymru-backend
   ```

2. **Copy environment template**:

   ```bash
   cp src/MeUi.Api/.env.production.example .env.production
   ```

3. **Edit environment variables**:

   ```bash
   nano .env.production  # Update all CHANGE_THIS_* values
   ```

4. **Build and run**:
   ```bash
   docker-compose up -d
   ```

### Manual Docker Build

```bash
# Build the image
docker build -t meui-api:latest .

# Run with security options
docker run -d \
  --name meui-api \
  --user 1000:1000 \
  --read-only \
  --tmpfs /tmp:noexec,nosuid,size=100m \
  --cap-drop ALL \
  --cap-add NET_BIND_SERVICE \
  --security-opt no-new-privileges:true \
  -p 8080:8080 \
  -v ./logs:/app/logs:rw \
  --env-file .env.production \
  meui-api:latest
```

### Environment Variables for Development

```bash
# Database
POSTGRES_USER=meui_dev_user
POSTGRES_PASSWORD=your_dev_password
POSTGRES_HOST=localhost
POSTGRES_DB=csrit-2

# MongoDB
MONGODB_CONNECTION_STRING=mongodb://localhost:27017
MONGODB_DATABASE=meui_threat_db

# Security
JWT_KEY=your_64_char_secure_random_jwt_key
CRAWLING_USERNAME=your_team_cymru_username
CRAWLING_PASSWORD=your_team_cymru_password

# AI Providers (choose one)
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
GEMINI_API_KEY=your_google_gemini_api_key

# Application
ASPNETCORE_ENVIRONMENT=Development
ASPNETCORE_URLS=http://+:7239
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Team Cymru](https://www.cymru.com/) for providing CSIRT ID threat intelligence data
- [MaxMind](https://www.maxmind.com/) for GeoLite2 geolocation database
- [TimescaleDB](https://www.timescale.com/) for time-series database capabilities

## 📞 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

### GitLab CI/CD Pipeline

The project includes a comprehensive GitLab CI/CD pipeline (`.gitlab-ci.yml`) that:

- **Builds** the Docker image with multi-stage caching
- **Tests** the application with unit and integration tests
- **Scans** for security vulnerabilities using Trivy and Dockle
- **Deploys** to staging and production environments
- **Cleans up** old container images

#### Pipeline Stages

1. **Build**: Creates optimized Docker images with build caching and pushes to GitLab Container Registry

#### Pipeline Flow

- **All Branches/Tags**: Build and push image with SHA, latest, and branch/tag-specific tags
- **Git Tags**: Additional version tag (e.g., `v1.0.0`)

#### Container Registry

Images are automatically pushed to GitLab Container Registry:

```
registry.gitlab.com/your-project/meui-api:latest          # Always pushed
registry.gitlab.com/your-project/meui-api:abc123def       # Commit SHA always
registry.gitlab.com/your-project/meui-api:v1.0.0          # Git tags only
```

#### Required GitLab Variables

**No custom environment variables are required!**

The pipeline uses only built-in GitLab CI/CD variables that are automatically populated:

- `CI_REGISTRY_IMAGE` - Container registry path
- `CI_REGISTRY_USER` - Registry authentication
- `CI_REGISTRY_PASSWORD` - Registry authentication
- `CI_COMMIT_SHA` - Commit hash for tagging
- `CI_COMMIT_REF_NAME` - Branch/tag name
- `CI_COMMIT_TAG` - Tag name (for version releases)

The pipeline is completely self-contained and will work out-of-the-box without any manual configuration.

### Security Considerations

- **Container Security**: Images are built with security hardening (non-root user, read-only filesystem, dropped capabilities)
- **Secrets Management**: Never store secrets in environment files or code
- **Network Security**: Run containers on internal networks only, expose only necessary ports (8080 for HTTP)
- **SSL/TLS**: For production, consider using a reverse proxy (nginx, traefik) with SSL termination
- **Updates**: Regularly update base images and dependencies
- **Scanning**: Use security scanners like Trivy, Clair, or Snyk on container images
