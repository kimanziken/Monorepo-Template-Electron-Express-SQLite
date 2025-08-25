# Use Node.js LTS Alpine for smaller image size
FROM node:22-alpine

# Install pnpm globally
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy package files for dependency installation
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./

# Copy drizzle config and environment files
COPY drizzle.config.ts ./
COPY .env.production ./.env

# Copy the entire packages directory (needed for workspace dependencies)
COPY packages/ ./packages/

# Copy the backend app
COPY apps/backend/ ./apps/backend/

# Install all dependencies (this respects the workspace structure)
RUN pnpm install --frozen-lockfile

# Build the shared db package first
RUN pnpm --filter @repo/db build

# Create data directory for database
RUN mkdir -p /app/data

# Set environment variables
ENV NODE_ENV=production
ENV DB_FILE_NAME=/app/data/database.db

# Expose the port your app runs on
EXPOSE 3000

# Change to backend directory and start the app with pnpm tsx
WORKDIR /app/apps/backend
CMD ["pnpm", "start:tsx"]