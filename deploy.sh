#!/bin/bash

# Wheel Elite - Docker Deployment Script
# Usage: ./deploy.sh [command]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="wheel-elite"
COMPOSE_FILE="docker-compose.yml"

# Helper functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed. Please install Docker first."
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi

    log_success "Docker and Docker Compose are installed"
}

# Build and start services
start() {
    log_info "Starting ${PROJECT_NAME} services..."
    
    # Create necessary directories
    mkdir -p data uploads nginx/logs certbot/www
    
    # Build and start services
    docker-compose -f ${COMPOSE_FILE} up -d --build
    
    log_success "Services started successfully!"
    log_info "Application is available at: http://localhost"
    log_info "Admin panel: http://localhost/admin"
}

# Stop services
stop() {
    log_info "Stopping ${PROJECT_NAME} services..."
    docker-compose -f ${COMPOSE_FILE} down
    log_success "Services stopped"
}

# Restart services
restart() {
    log_info "Restarting ${PROJECT_NAME} services..."
    stop
    start
}

# View logs
logs() {
    local service=${1:-}
    if [ -z "$service" ]; then
        docker-compose -f ${COMPOSE_FILE} logs -f
    else
        docker-compose -f ${COMPOSE_FILE} logs -f $service
    fi
}

# Check service status
status() {
    log_info "Service status:"
    docker-compose -f ${COMPOSE_FILE} ps
}

# Database backup
backup() {
    log_info "Creating database backup..."
    docker-compose -f ${COMPOSE_FILE} exec -T app sh -c "sqlite3 /app/data/dev.db '.backup /app/data/backup.db'"
    docker-compose -f ${COMPOSE_FILE} cp app:/app/data/backup.db ./backup/dev.db.backup.$(date +%Y%m%d_%H%M%S)
    log_success "Backup created successfully"
}

# Database restore
restore() {
    local backup_file=$1
    if [ -z "$backup_file" ]; then
        log_error "Please specify a backup file"
        log_info "Usage: ./deploy.sh restore <backup_file>"
        exit 1
    fi

    if [ ! -f "$backup_file" ]; then
        log_error "Backup file not found: $backup_file"
        exit 1
    fi

    log_warning "This will replace the current database. Are you sure? (y/N)"
    read -r confirm
    if [[ ! $confirm =~ ^[Yy]$ ]]; then
        log_info "Restore cancelled"
        exit 0
    fi

    log_info "Restoring database from $backup_file..."
    docker-compose -f ${COMPOSE_FILE} stop app
    docker cp "$backup_file" "$(docker-compose -f ${COMPOSE_FILE} ps -q app):/app/data/dev.db"
    docker-compose -f ${COMPOSE_FILE} start app
    log_success "Database restored successfully"
}

# Clean up (remove containers, volumes, images)
cleanup() {
    log_warning "This will remove all containers, volumes, and images. Are you sure? (y/N)"
    read -r confirm
    if [[ ! $confirm =~ ^[Yy]$ ]]; then
        log_info "Cleanup cancelled"
        exit 0
    fi

    log_info "Cleaning up..."
    docker-compose -f ${COMPOSE_FILE} down -v --rmi all
    docker system prune -f
    log_success "Cleanup completed"
}

# Update application
update() {
    log_info "Updating application..."
    
    # Backup database before update
    backup
    
    # Pull latest changes
    git pull origin main
    
    # Rebuild and restart
    docker-compose -f ${COMPOSE_FILE} up -d --build
    
    log_success "Application updated successfully"
}

# Setup SSL with Let's Encrypt
setup_ssl() {
    local domain=$1
    if [ -z "$domain" ]; then
        log_error "Please specify a domain"
        log_info "Usage: ./deploy.sh ssl <domain>"
        exit 1
    fi

    log_info "Setting up SSL for $domain..."
    
    # Update nginx configuration with domain
    sed -i "s/your-domain.com/$domain/g" nginx/conf.d/default.conf
    
    # Request certificate
    docker-compose -f ${COMPOSE_FILE} run --rm certbot certonly \
        --webroot \
        --webroot-path=/var/www/certbot \
        --email admin@$domain \
        --agree-tos \
        --no-eff-email \
        -d $domain
    
    # Enable HTTPS in nginx
    sed -i 's/# listen 443/listen 443/g' nginx/conf.d/default.conf
    sed -i 's/# ssl_certificate/ssl_certificate/g' nginx/conf.d/default.conf
    
    # Reload nginx
    docker-compose -f ${COMPOSE_FILE} exec nginx nginx -s reload
    
    log_success "SSL setup completed for $domain"
}

# Show help
help() {
    echo "Wheel Elite - Docker Deployment Script"
    echo ""
    echo "Usage: ./deploy.sh [command]"
    echo ""
    echo "Commands:"
    echo "  start      - Build and start all services"
    echo "  stop       - Stop all services"
    echo "  restart    - Restart all services"
    echo "  status     - Show service status"
    echo "  logs       - View logs (optional: specify service name)"
    echo "  backup     - Create database backup"
    echo "  restore    - Restore database from backup file"
    echo "  update     - Update application to latest version"
    echo "  ssl        - Setup SSL certificate for domain"
    echo "  cleanup    - Remove all containers, volumes, and images"
    echo "  help       - Show this help message"
    echo ""
    echo "Examples:"
    echo "  ./deploy.sh start"
    echo "  ./deploy.sh logs app"
    echo "  ./deploy.sh ssl example.com"
    echo "  ./deploy.sh restore backup/dev.db.backup.20240101_120000"
}

# Main command handler
case "${1:-help}" in
    start)
        check_docker
        start
        ;;
    stop)
        stop
        ;;
    restart)
        restart
        ;;
    status)
        status
        ;;
    logs)
        logs $2
        ;;
    backup)
        backup
        ;;
    restore)
        restore $2
        ;;
    update)
        update
        ;;
    ssl)
        setup_ssl $2
        ;;
    cleanup)
        cleanup
        ;;
    help|--help|-h)
        help
        ;;
    *)
        log_error "Unknown command: $1"
        help
        exit 1
        ;;
esac
