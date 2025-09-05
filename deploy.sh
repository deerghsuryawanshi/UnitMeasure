#!/bin/bash

# Unit Converter - Quick Deployment Script
# Run this script on your VPS to deploy the application

set -e  # Exit on any error

echo "🚀 Starting Unit Converter deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if we're in the correct directory
if [ ! -f "docker-compose.yml" ]; then
    print_error "docker-compose.yml not found. Please run this script from the project root directory."
    exit 1
fi

print_status "Checking Docker service..."
if ! systemctl is-active --quiet docker; then
    print_warning "Docker service is not running. Starting Docker..."
    sudo systemctl start docker
fi

print_status "Creating logs directory..."
mkdir -p ./logs

print_status "Setting proper permissions..."
sudo chown -R www-data:www-data . 2>/dev/null || true
chmod -R 755 . 2>/dev/null || true

print_status "Stopping existing containers (if any)..."
docker-compose down 2>/dev/null || true

print_status "Building Docker images..."
docker-compose build

print_status "Starting services..."
docker-compose up -d

print_status "Waiting for services to start..."
sleep 10

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    print_status "✅ Deployment successful!"
    echo ""
    echo "Your Unit Converter is now running!"
    echo ""
    echo "🌐 Access your application at:"
    echo "   • http://localhost (if running locally)"
    echo "   • http://your-vps-ip (replace with your actual VPS IP)"
    echo "   • http://your-domain.com (if you configured a domain)"
    echo ""
    echo "📊 Check service status: docker-compose ps"
    echo "📋 View logs: docker-compose logs -f"
    echo "🛑 Stop services: docker-compose down"
    echo ""
else
    print_error "❌ Deployment failed. Check logs with: docker-compose logs"
    exit 1
fi

print_status "Checking application health..."
sleep 5

# Simple health check
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    print_status "✅ Application is responding correctly!"
elif curl -s http://localhost > /dev/null 2>&1; then
    print_status "✅ Nginx is responding correctly!"
else
    print_warning "Application might not be fully ready yet. Check logs: docker-compose logs"
fi

echo ""
print_status "🎉 Deployment completed successfully!"
echo ""
echo "Next steps:"
echo "1. Configure your domain DNS to point to this server's IP"
echo "2. Setup SSL certificate for HTTPS (see deployment guide)"
echo "3. Configure firewall rules (ports 80, 443, and SSH)"
echo ""
echo "For detailed instructions, see DEPLOYMENT_GUIDE.md"