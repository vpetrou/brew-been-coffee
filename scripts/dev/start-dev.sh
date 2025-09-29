#!/bin/bash

# Brew Bean Coffee - Development Environment Startup Script
# This script starts all development services concurrently

set -e

echo "🚀 Starting Brew Bean Coffee Development Environment..."
echo "=================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[DEV]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

# Check if required commands exist
check_dependencies() {
    print_status "Checking dependencies..."

    if ! command -v npm &> /dev/null; then
        print_error "npm is required but not installed"
        exit 1
    fi

    if [ ! -f apps/api/mvnw ]; then
        print_error "Maven wrapper (mvnw) not found in apps/api/"
        exit 1
    fi

    print_status "Dependencies check passed ✅"
}

# Build shared packages
build_shared_packages() {
    print_status "Building shared packages..."

    cd packages/shared && npm run build
    cd ../ui && npm run build
    cd ../config && npm run build
    cd ../..

    print_status "Shared packages built ✅"
}

# Start development servers
start_services() {
    print_status "Starting development services..."

    # Create log directory
    mkdir -p logs

    # Start API server
    print_info "Starting Spring Boot API on port 8080..."
    cd apps/api
    ./mvnw spring-boot:run > ../../logs/api.log 2>&1 &
    API_PID=$!
    cd ../..

    # Start web application
    print_info "Starting Angular web app on port 4200..."
    cd apps/web
    npm start > ../../logs/web.log 2>&1 &
    WEB_PID=$!
    cd ../..

    # Start mobile application
    print_info "Starting Ionic mobile app on port 8100..."
    cd apps/mobile
    npm start > ../../logs/mobile.log 2>&1 &
    MOBILE_PID=$!
    cd ../..

    # Save PIDs for cleanup
    echo $API_PID > .api.pid
    echo $WEB_PID > .web.pid
    echo $MOBILE_PID > .mobile.pid

    print_status "All services started! 🎉"
    echo ""
    echo "Services running:"
    echo "  📱 Mobile App:  http://localhost:8100"
    echo "  🌐 Web App:     http://localhost:4200"
    echo "  🔧 API:         http://localhost:8080/api"
    echo "  📊 H2 Console:  http://localhost:8080/api/h2-console"
    echo ""
    echo "Logs are available in the 'logs' directory"
    echo "Use Ctrl+C to stop all services"
}

# Cleanup function
cleanup() {
    print_warning "Shutting down services..."

    if [ -f .api.pid ]; then
        kill $(cat .api.pid) 2>/dev/null || true
        rm .api.pid
    fi

    if [ -f .web.pid ]; then
        kill $(cat .web.pid) 2>/dev/null || true
        rm .web.pid
    fi

    if [ -f .mobile.pid ]; then
        kill $(cat .mobile.pid) 2>/dev/null || true
        rm .mobile.pid
    fi

    print_status "All services stopped ✅"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Main execution
main() {
    check_dependencies
    build_shared_packages
    start_services

    # Wait for user interrupt
    print_info "Press Ctrl+C to stop all services"
    while true; do
        sleep 1
    done
}

# Run main function
main