# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build argument for API base URL (can be overridden during docker build)
ARG VITE_API_BASE_URL=https://cymru-dashboard.mataelang.net/api/v1

# Set environment variable for build (Vite will use this)
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# Build the application (generates static files in build/client)
RUN npm run build

# Production stage - use nginx to serve static files
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static files from builder stage
COPY --from=builder /app/build/client /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
