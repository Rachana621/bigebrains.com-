set -e  # Exit on any error

# Go to staging project folder
cd /home/ubuntu/prod/Bigebrains-final


docker-compose -f docker-compose.prod.yml -p prod down

# Build and start the staging stack
docker-compose -f docker-compose.prod.yml -p prod up -d --build

# Make sure SSL certificates exist at /etc/letsencrypt/live/prod.bigebrains.com/
# If not, obtain them using certbot:
# sudo certbot certonly --nginx -d prod.bigebrains.com

# Test and restart Nginx
sudo nginx -t
sudo systemctl reload nginx