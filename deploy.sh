set -e  # Exit on any error

# Go to staging project folder
cd /home/ubuntu/stage/Bigebrains-final


docker-compose -f docker-compose.stage.yml -p stage down

# Build and start the staging stack
docker-compose -f docker-compose.stage.yml -p stage up -d --build

# Test and restart Nginx
sudo nginx -t
sudo systemctl restart nginx