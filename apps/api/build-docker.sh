#!/bin/bash

# Build Docker image for Brew Bean Coffee API
# Usage: ./build-docker.sh [tag]

set -e

# Default tag
TAG=${1:-latest}
IMAGE_NAME="brew-bean-api"

echo "🏗️  Building Docker image for Brew Bean Coffee API..."
echo "📦 Image: $IMAGE_NAME:$TAG"

# Build the Docker image
docker build -t "$IMAGE_NAME:$TAG" .

echo "✅ Docker image built successfully!"
echo "🔍 Image details:"
docker images "$IMAGE_NAME:$TAG"

echo ""
echo "🚀 To run the container:"
echo "   docker run -p 8080:8080 $IMAGE_NAME:$TAG"
echo ""
echo "🐳 To run with docker-compose:"
echo "   docker-compose up -d"
echo ""
echo "🏭 To run production setup:"
echo "   docker-compose -f docker-compose.prod.yml up -d"