# Monsters API

A RESTful API for managing monsters, habitats, and their relationships, built with Express.js and PostgreSQL.

## Structure

This project follows the same architecture pattern as `me-health-dashboard-api`:

- **src/api/v1/** - API routes organized by resource
- **src/service/** - Business logic layer
- **src/repository/** - Data access layer
- **src/core/** - Core utilities, config, middleware, and helpers
- **Swagger Documentation** - Available at `/api-docs`

## Installation

```bash
npm install
```

## Configuration

Create a `config.json` file in the root directory (optional - defaults will be used):

```json
{
  "port": 3000,
  "env": "development",
  "db": {
    "host": "localhost",
    "port": 5434,
    "database": "demo",
    "user": "postgres",
    "password": "your_password"
  }
}
```

## Running

```bash
# Development mode
npm run start:dev

# Production mode
npm start
```

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:3000/api-docs`
- Swagger JSON: `http://localhost:3000/swagger.json`

## API Endpoints

### Monsters
- `GET /v1/monsters` - Get all monsters
- `GET /v1/monsters/:id` - Get monster by ID
- `POST /v1/monsters` - Create a new monster
- `PUT /v1/monsters/:id` - Update a monster
- `DELETE /v1/monsters/:id` - Delete a monster

### Habitats
- `GET /v1/habitats` - Get all habitats
- `GET /v1/habitats/:id` - Get habitat by ID
- `POST /v1/habitats` - Create a new habitat
- `PUT /v1/habitats/:id` - Update a habitat
- `DELETE /v1/habitats/:id` - Delete a habitat

### Lives
- `GET /v1/lives` - Get all monster-habitat relationships
- `GET /v1/lives/conditions` - Get lives with habitat conditions
- `POST /v1/lives` - Create a new monster-habitat relationship

## Architecture

- **Controllers** (`BaseController`) - Handle HTTP requests/responses
- **Services** (`BaseService`) - Business logic
- **Repositories** (`BaseRepository`) - Database queries
- **Middleware** - Request validation, error handling
- **Swagger** - API documentation and validation


