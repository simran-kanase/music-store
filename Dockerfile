# Use a lightweight Node.js image
FROM node:18-alpine

# Set working directory in container
WORKDIR /app

# Copy all project files into the container
COPY . .

# Expose port 3000
EXPOSE 3000

# Install a simple HTTP server
RUN npm install -g http-server

# Start the server
CMD ["http-server", "-p", "3000", "-c-1"]
