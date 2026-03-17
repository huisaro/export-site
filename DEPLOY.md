# Docker Deployment Guide

This guide explains how to deploy the Wheel Elite multi-language website using Docker.

## Prerequisites

- Docker Engine 20.10+
- Docker Compose 2.0+
- Git

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/huisaro/export-site.git
cd export-site
```

### 2. Configure Environment Variables

```bash
# Copy production environment file
cp .env.production .env

# Edit .env and update the secrets
nano .env
```

### 3. Deploy

```bash
# Start all services
./deploy.sh start
```

The application will be available at:
- Website: http://localhost
- Admin Panel: http://localhost/admin

## Deployment Commands

### Start Services
```bash
./deploy.sh start
```

### Stop Services
```bash
./deploy.sh stop
```

### Restart Services
```bash
./deploy.sh restart
```

### Check Status
```bash
./deploy.sh status
```

### View Logs
```bash
# All services
./deploy.sh logs

# Specific service
./deploy.sh logs app
./deploy.sh logs nginx
```

### Database Backup
```bash
./deploy.sh backup
```
Backups are saved to `./backup/` directory.

### Database Restore
```bash
./deploy.sh restore backup/dev.db.backup.YYYYMMDD_HHMMSS
```

### Update Application
```bash
./deploy.sh update
```

### Setup SSL (HTTPS)
```bash
./deploy.sh ssl your-domain.com
```

### Clean Up
```bash
./deploy.sh cleanup
```
⚠️ This removes all containers, volumes, and images!

## Architecture

```
┌─────────────────┐
│     Nginx       │  ← Reverse Proxy (Port 80/443)
│   (nginx:alpine)│
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐  ┌──▼────┐
│  App  │  │Uploads│  ← Next.js App (Port 3000)
│(Next.js│  │Volume │
└───┬───┘  └───────┘
    │
┌───▼───────────┐
│  SQLite DB    │  ← Database Volume
│  (/app/data)  │
└───────────────┘
```

## Services

### 1. App (Next.js)
- **Image**: Custom build from Dockerfile
- **Port**: 3000
- **Volumes**:
  - `app-data`: Database storage
  - `uploads-data`: Product images
- **Environment**: Production

### 2. Nginx
- **Image**: nginx:alpine
- **Ports**: 80 (HTTP), 443 (HTTPS)
- **Features**:
  - Reverse proxy to Next.js app
  - Static file serving (images)
  - Gzip compression
  - Rate limiting
  - SSL/TLS support

### 3. Certbot (Optional)
- **Image**: certbot/certbot
- **Purpose**: Automatic SSL certificate renewal

### 4. Backup
- **Image**: alpine
- **Purpose**: Daily database backups
- **Retention**: 7 days

## Volumes

| Volume | Purpose | Location |
|--------|---------|----------|
| app-data | SQLite database | `./data` |
| uploads-data | Product images | `./uploads` |
| nginx-logs | Access/error logs | `./nginx/logs` |
| certbot-data | SSL certificates | Let's Encrypt |
| backup-data | Database backups | `./backup` |

## Configuration

### Nginx Configuration

Main config: `nginx/nginx.conf`
Server blocks: `nginx/conf.d/`

#### Enable HTTPS

1. Update domain in `nginx/conf.d/default.conf`:
```nginx
server_name your-domain.com;
```

2. Run SSL setup:
```bash
./deploy.sh ssl your-domain.com
```

3. Uncomment HTTPS server block in `nginx/conf.d/default.conf`

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | production |
| `DATABASE_URL` | SQLite database path | file:./data/dev.db |
| `NEXTAUTH_URL` | App URL | http://localhost |
| `NEXTAUTH_SECRET` | JWT secret | (required) |

## Troubleshooting

### Container won't start

```bash
# Check logs
./deploy.sh logs app

# Check disk space
docker system df

# Clean up unused resources
docker system prune
```

### Database issues

```bash
# Reset database (WARNING: data loss)
./deploy.sh stop
docker volume rm export-site_app-data
./deploy.sh start

# Restore from backup
./deploy.sh restore backup/dev.db.backup.YYYYMMDD_HHMMSS
```

### Permission issues

```bash
# Fix upload directory permissions
sudo chown -R 1001:1001 ./uploads
```

### Port already in use

```bash
# Find process using port 80
sudo lsof -i :80

# Kill process or change port in docker-compose.yml
```

## Security Recommendations

1. **Change default secrets**:
   ```bash
   # Generate random secret
   openssl rand -base64 32
   ```

2. **Enable HTTPS** in production

3. **Restrict admin access** by IP in `nginx/conf.d/app.conf`:
   ```nginx
   location /admin {
       allow 192.168.1.0/24;
       deny all;
       # ...
   }
   ```

4. **Regular backups**:
   ```bash
   # Add to crontab for daily backups
   0 2 * * * cd /path/to/export-site && ./deploy.sh backup
   ```

## Performance Tuning

### Nginx

Edit `nginx/nginx.conf`:
```nginx
worker_processes auto;
worker_connections 2048;
```

### Database

For high traffic, consider migrating to PostgreSQL:
1. Update `prisma/schema.prisma`
2. Change `DATABASE_URL` in `.env`
3. Run migration: `npx prisma migrate deploy`

## Monitoring

### Health Check
```bash
curl http://localhost/health
```

### Docker Stats
```bash
docker stats
```

### Logs
```bash
# Real-time logs
./deploy.sh logs

# Search for errors
./deploy.sh logs | grep ERROR
```

## Backup Strategy

### Automated Daily Backups
The backup service automatically creates daily backups and keeps them for 7 days.

### Manual Backup
```bash
./deploy.sh backup
```

### Off-site Backup
```bash
# Sync to S3 (requires AWS CLI configured)
aws s3 sync ./backup s3://your-backup-bucket/wheel-elite/
```

## Updates

### Application Update
```bash
./deploy.sh update
```

### Docker Image Update
```bash
./deploy.sh stop
docker-compose pull
./deploy.sh start
```

## Support

For issues and questions:
- Check logs: `./deploy.sh logs`
- Review configuration files
- Consult the main README.md
