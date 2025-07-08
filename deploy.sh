set -e  # Exit on any error

# Go to staging project folder
cd /home/ubuntu/stage/Bigebrains-final


docker-compose -f docker-compose.stage.yml -p stage down

# Build and start the staging stack
docker-compose -f docker-compose.stage.yml -p stage up -d --build

# Make sure SSL certificates exist at /etc/letsencrypt/live/stage.bigebrains.com/
# If not, obtain them using certbot:
# sudo certbot certonly --nginx -d stage.bigebrains.com

# Test and restart Nginx
sudo nginx -t
sudo systemctl reload nginx