FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Install nodemon globally (optional, but recommended for dev)
RUN npm install -g nodemon

# Use npx nodemon to start the server
CMD ["npx", "nodemon", "index.js"]