#!/bin/bash

# Brew Bean Coffee - Stop Development Services Script

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[DEV]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

echo "🛑 Stopping Brew Bean Coffee Development Environment..."
echo "========================================"

# Kill processes by PID files
if [ -f .api.pid ]; then
    API_PID=$(cat .api.pid)
    print_warning "Stopping API server (PID: $API_PID)..."
    kill $API_PID 2>/dev/null || true
    rm .api.pid
fi

if [ -f .web.pid ]; then
    WEB_PID=$(cat .web.pid)
    print_warning "Stopping web app (PID: $WEB_PID)..."
    kill $WEB_PID 2>/dev/null || true
    rm .web.pid
fi

if [ -f .mobile.pid ]; then
    MOBILE_PID=$(cat .mobile.pid)
    print_warning "Stopping mobile app (PID: $MOBILE_PID)..."
    kill $MOBILE_PID 2>/dev/null || true
    rm .mobile.pid
fi

# Kill any remaining processes on the ports
print_warning "Cleaning up any remaining processes..."

# Kill processes on port 8080 (API)
lsof -ti:8080 | xargs kill -9 2>/dev/null || true

# Kill processes on port 4200 (Web)
lsof -ti:4200 | xargs kill -9 2>/dev/null || true

# Kill processes on port 8100 (Mobile)
lsof -ti:8100 | xargs kill -9 2>/dev/null || true

print_status "All development services stopped ✅"