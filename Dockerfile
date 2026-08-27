# Stage 1: Build Frontend React App
FROM node:20-alpine AS frontend-builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Python Backend Runtime & Unified Production Server
FROM python:3.13-slim
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy backend requirements and install dependencies
COPY backend/requirements.txt ./backend/
RUN pip install --no-cache-dir -r backend/requirements.txt

# Copy backend source files
COPY backend ./backend/

# Copy built frontend assets from builder stage
COPY --from=frontend-builder /app/dist ./dist

# Create persistent data directory for SQLite / local uploads
RUN mkdir -p /data

# Set environment variables
ENV PORT=8000
ENV PYTHONPATH=/app/backend
ENV DATA_DIR=/data
EXPOSE 8000

# Run production server using gunicorn worker
CMD ["gunicorn", "backend.main:app", "-w", "2", "-k", "uvicorn.workers.UvicornWorker", "--bind", "0.0.0.0:8000"]
