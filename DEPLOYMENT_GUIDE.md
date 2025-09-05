# Unit Converter - Hostinger VPS Deployment Guide

This guide will help you deploy your Unit Converter web app on Hostinger VPS using Docker. Follow each step carefully.

## Prerequisites
- Hostinger VPS account
- Domain name (optional, but recommended)
- SSH access to your VPS

## Step 1: Prepare Your VPS

### 1.1 Connect to Your VPS
```bash
ssh root@your-vps-ip-address
```
Enter your password when prompted.

### 1.2 Update Your System
```bash
apt update && apt upgrade -y
```

### 1.3 Install Docker and Docker Compose
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Start Docker service
systemctl start docker
systemctl enable docker

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version
```

## Step 2: Prepare Your Application Files

### 2.1 Create Project Directory
```bash
mkdir /var/www/unit-converter
cd /var/www/unit-converter
```

### 2.2 Upload Your Files
You have several options to upload your files:

**Option A: Using SCP (from your local computer)**
```bash
# From your local computer, run:
scp -r /path/to/your/project/* root@your-vps-ip:/var/www/unit-converter/
```

**Option B: Using Git (recommended)**
```bash
# If your code is on GitHub:
git clone https://github.com/yourusername/unit-converter.git .

# Or if you don't have git, install it:
apt install git -y
```

**Option C: Manual File Transfer**
- Use FileZilla or your hosting panel's file manager
- Upload all your project files to `/var/www/unit-converter/`

## Step 3: Configure Your Environment

### 3.1 Set File Permissions
```bash
chown -R www-data:www-data /var/www/unit-converter
chmod -R 755 /var/www/unit-converter
```

### 3.2 Create Logs Directory
```bash
mkdir -p /var/www/unit-converter/logs
```

## Step 4: Configure Domain (Optional but Recommended)

### 4.1 Update Nginx Configuration
Edit the nginx.conf file:
```bash
nano nginx.conf
```

Replace `server_name _;` with `server_name your-domain.com www.your-domain.com;`

### 4.2 Configure DNS
In your domain provider's control panel:
- Create an A record pointing to your VPS IP address
- Create a CNAME record for www pointing to your domain

## Step 5: Build and Deploy

### 5.1 Build the Docker Image
```bash
cd /var/www/unit-converter
docker-compose build
```

This will take a few minutes as it downloads dependencies and builds your app.

### 5.2 Start the Application
```bash
docker-compose up -d
```

The `-d` flag runs containers in the background (detached mode).

### 5.3 Verify Deployment
Check if containers are running:
```bash
docker-compose ps
```

You should see both `unit-converter-app` and `unit-converter-nginx` running.

## Step 6: Configure Firewall

### 6.1 Allow HTTP and HTTPS Traffic
```bash
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 22/tcp  # SSH (don't forget this!)
ufw --force enable
```

## Step 7: Test Your Application

### 7.1 Check Application Status
```bash
curl http://localhost
```

### 7.2 Access Your App
Open your browser and visit:
- `http://your-vps-ip` or
- `http://your-domain.com` (if you configured a domain)

## Step 8: Setup SSL Certificate (Recommended)

### 8.1 Install Certbot
```bash
apt install certbot python3-certbot-nginx -y
```

### 8.2 Generate SSL Certificate
```bash
certbot --nginx -d your-domain.com -d www.your-domain.com
```

Follow the prompts to complete SSL setup.

## Useful Management Commands

### View Application Logs
```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs unit-converter
docker-compose logs nginx

# Follow logs in real-time
docker-compose logs -f
```

### Restart Application
```bash
docker-compose restart
```

### Update Application
```bash
# Pull latest changes (if using git)
git pull

# Rebuild and restart
docker-compose down
docker-compose build
docker-compose up -d
```

### Stop Application
```bash
docker-compose down
```

### Check Docker System Status
```bash
docker system df  # Check disk usage
docker system prune  # Clean up unused containers/images
```

## Troubleshooting

### Common Issues:

1. **Port already in use**
   ```bash
   # Check what's using port 80
   netstat -tulpn | grep :80
   
   # Stop the service if needed
   systemctl stop apache2  # if Apache is running
   ```

2. **Permission denied**
   ```bash
   # Fix permissions
   chown -R www-data:www-data /var/www/unit-converter
   ```

3. **Container won't start**
   ```bash
   # Check logs for errors
   docker-compose logs unit-converter
   ```

4. **Can't access from outside**
   - Check firewall settings
   - Verify port forwarding in VPS control panel
   - Check if domain DNS is properly configured

### Performance Optimization (Optional)

1. **Enable Gzip in Nginx** - Already configured in nginx.conf
2. **Setup monitoring**:
   ```bash
   # Install htop for system monitoring
   apt install htop -y
   ```

## Backup Strategy

### Create Backup Script
```bash
nano /root/backup-unit-converter.sh
```

Add this content:
```bash
#!/bin/bash
BACKUP_DIR="/root/backups"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR
cd /var/www/unit-converter

# Create backup
tar -czf $BACKUP_DIR/unit-converter-$DATE.tar.gz .

# Keep only last 7 backups
find $BACKUP_DIR -name "unit-converter-*.tar.gz" -type f -mtime +7 -delete

echo "Backup created: unit-converter-$DATE.tar.gz"
```

Make it executable and run:
```bash
chmod +x /root/backup-unit-converter.sh
/root/backup-unit-converter.sh
```

## Security Best Practices

1. **Change default SSH port** (optional):
   ```bash
   nano /etc/ssh/sshd_config
   # Change Port 22 to Port 2222
   systemctl restart sshd
   ```

2. **Setup fail2ban**:
   ```bash
   apt install fail2ban -y
   systemctl enable fail2ban
   ```

3. **Regular updates**:
   ```bash
   # Create auto-update script
   echo "apt update && apt upgrade -y" > /root/update.sh
   chmod +x /root/update.sh
   ```

Your Unit Converter is now successfully deployed on Hostinger VPS! 🎉

## Support
If you encounter any issues, check the troubleshooting section or review the container logs for specific error messages.