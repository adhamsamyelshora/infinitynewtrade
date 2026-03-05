# Infinity Box Infrastructure

This repository contains the infrastructure configuration for the Infinity Box messenger platform.

## Prerequisites
- Docker
- Docker Compose

## Setup
1. Copy `.env.example` to `.env` and fill in the required values.
2. Run the infrastructure:
   ```bash
   cd infra
   docker-compose up -d
   ```

## Services
- **PostgreSQL:** `localhost:5432`
- **Redis:** `localhost:6379`
- **MinIO Console:** `localhost:9001`
- **LiveKit Server:** `localhost:7880`
