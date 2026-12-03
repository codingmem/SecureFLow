# Use official Node.js runtime
FROM node:22-alpine

# Update Alpine operating system packages
RUN apk update && apk upgrade --no-cache

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Upgrade npm and install production dependencies
RUN npm install -g npm@12.2.3 && \
    npm ci --omit=dev

# Remove npm and npx from the final runtime image
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/bin/npm \
    /usr/local/bin/npx

# Copy application source code
COPY src/ ./src/

# Expose application port
EXPOSE 3000

# Start application
CMD ["node", "src/server.js"]
