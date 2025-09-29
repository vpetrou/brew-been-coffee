# Docker Deployment Guide - Brew Bean Coffee API

This guide covers containerized deployment of the Brew Bean Coffee API using Docker and Docker Compose.

## 🐳 Quick Start

### Development Setup

```bash
# Build and run with docker-compose
docker-compose up -d

# View logs
docker-compose logs -f brew-bean-api

# Stop services
docker-compose down
```

### Production Setup

```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
nano .env

# Deploy production stack
docker-compose -f docker-compose.prod.yml up -d
```

## 📦 Building the Image

### Manual Build

```bash
# Build the Docker image
./build-docker.sh

# Or with custom tag
./build-docker.sh v1.0.0
```

### Using Docker Directly

```bash
# Build image
docker build -t brew-bean-api:latest .

# Run container
docker run -p 8080:8080 brew-bean-api:latest
```

## 🏗️ Architecture

### Multi-Stage Build

The Dockerfile uses a multi-stage build approach:

1. **Build Stage**: Uses `maven:3.9.6-eclipse-temurin-17` to compile the application
2. **Runtime Stage**: Uses `eclipse-temurin:17-jre-alpine` for minimal runtime footprint

### Security Features

- **Non-root user**: Application runs as `brewbean` user (UID 1001)
- **Alpine Linux**: Minimal attack surface with Alpine-based runtime
- **Health checks**: Built-in health monitoring
- **Resource limits**: Configurable memory and CPU constraints

## 🌍 Environment Configurations

### Development (docker-compose.yml)

- **Database**: H2 in-memory database
- **Profile**: `dev`
- **Console Access**: H2 console available at `http://localhost:8082`
- **Hot Reload**: Volume mapping for development

### Production (docker-compose.prod.yml)

- **Database**: PostgreSQL 15 with persistent storage
- **Caching**: Redis for session management and caching
- **Reverse Proxy**: Nginx with SSL termination
- **Profile**: `prod`
- **Monitoring**: Health checks and resource limits
- **Scaling**: Ready for horizontal scaling

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `SPRING_PROFILES_ACTIVE` | Spring profile to activate | `dev` | No |
| `POSTGRES_PASSWORD` | PostgreSQL password | - | Yes (prod) |
| `DATABASE_URL` | Database connection URL | - | Yes (prod) |
| `REDIS_PASSWORD` | Redis password | - | Yes (prod) |
| `JWT_SECRET` | JWT signing secret | - | Yes (prod) |
| `CORS_ALLOWED_ORIGINS` | Allowed CORS origins | `*` | No |

### JVM Options

Default JVM settings optimized for containers:

```bash
JAVA_OPTS="-Xmx512m -Xms256m -XX:+UseG1GC -XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0"
```

## 📊 Monitoring

### Health Checks

- **Endpoint**: `http://localhost:8080/api/health`
- **Interval**: 30 seconds
- **Timeout**: 10 seconds
- **Retries**: 3

### Logs

```bash
# View application logs
docker-compose logs -f brew-bean-api

# View all service logs
docker-compose logs -f

# Follow logs with timestamps
docker-compose logs -f --timestamps
```

### Container Stats

```bash
# View resource usage
docker stats

# View specific container stats
docker stats brew-bean-api
```

## 🚀 Deployment Commands

### Development

```bash
# Start development environment
docker-compose up -d

# Rebuild and restart after code changes
docker-compose up -d --build

# Scale the API service
docker-compose up -d --scale brew-bean-api=3
```

### Production

```bash
# Deploy production stack
docker-compose -f docker-compose.prod.yml up -d

# Update application (rolling update)
docker-compose -f docker-compose.prod.yml up -d --no-deps brew-bean-api

# Backup database
docker exec brew-bean-postgres pg_dump -U brewbean_user brewbean > backup.sql
```

## 🔒 Security Best Practices

### Image Security

- **Base image**: Official Eclipse Temurin images
- **Non-root execution**: Application runs as non-privileged user
- **Minimal dependencies**: Alpine-based runtime reduces attack surface
- **Regular updates**: Base images should be updated regularly

### Network Security

- **Internal networking**: Services communicate via Docker networks
- **Port exposure**: Only necessary ports are exposed
- **SSL/TLS**: Production setup includes SSL termination

### Data Security

- **Environment variables**: Sensitive data stored in environment variables
- **Volume permissions**: Proper file permissions on mounted volumes
- **Secrets management**: Use Docker secrets or external secret managers in production

## 🐛 Troubleshooting

### Common Issues

#### Container won't start
```bash
# Check logs
docker-compose logs brew-bean-api

# Check container status
docker-compose ps
```

#### Database connection issues
```bash
# Check database container
docker-compose logs postgres

# Test database connectivity
docker exec brew-bean-api wget -qO- http://localhost:8080/api/health
```

#### Memory issues
```bash
# Check memory usage
docker stats

# Adjust JVM heap size
export JAVA_OPTS="-Xmx1g -Xms512m"
```

### Useful Commands

```bash
# Enter container shell
docker exec -it brew-bean-api sh

# View container configuration
docker inspect brew-bean-api

# Clean up unused resources
docker system prune -f

# Remove all containers and volumes
docker-compose down -v --remove-orphans
```

## 📈 Performance Tuning

### JVM Tuning

For production workloads, consider adjusting JVM parameters:

```yaml
environment:
  - JAVA_OPTS=-Xmx2g -Xms1g -XX:+UseG1GC -XX:MaxGCPauseMillis=200 -XX:+UseContainerSupport
```

### Container Resources

```yaml
deploy:
  resources:
    limits:
      memory: 2G
      cpus: '1.0'
    reservations:
      memory: 1G
      cpus: '0.5'
```

## 🏷️ Versioning

### Tagging Strategy

```bash
# Build with version tag
docker build -t brew-bean-api:1.0.0 .

# Tag for registry
docker tag brew-bean-api:1.0.0 your-registry.com/brew-bean-api:1.0.0

# Push to registry
docker push your-registry.com/brew-bean-api:1.0.0
```

---

For more information, see the main project documentation or contact the development team.