# API Contract: Task Management Endpoints

## Overview
This document defines the API contracts for the task management endpoints in the FastAPI backend for the Todo application.

## Base URL
```
http://localhost:8000/api  # Development
https://api.yourdomain.com/api  # Production
```

## Authentication
All endpoints (except health check) require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

The token is issued by the frontend's Better Auth system and must be verified using the BETTER_AUTH_SECRET.

## Endpoints

### Health Check
#### GET /health
Check if the API is running.

**Response (200 OK):**
```json
{
  "status": "healthy",
  "timestamp": "2023-01-01T10:00:00Z"
}
```

### Task Management

#### GET /tasks
Retrieve all tasks belonging to the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Complete project proposal",
      "description": "Finish the proposal document and send to stakeholders",
      "completed": false,
      "user_id": "user_abc123",
      "created_at": "2023-01-01T10:00:00Z"
    }
  ]
}
```

**Error Responses:**
- 401: Unauthorized (invalid or missing token)
- 500: Internal server error

#### POST /tasks
Create a new task for the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project proposal",
  "description": "Finish the proposal document and send to stakeholders",
  "completed": false
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "Complete project proposal",
  "description": "Finish the proposal document and send to stakeholders",
  "completed": false,
  "user_id": "user_abc123",
  "created_at": "2023-01-01T10:00:00Z"
}
```

**Error Responses:**
- 400: Bad request (invalid input data)
- 401: Unauthorized (invalid or missing token)
- 500: Internal server error

#### GET /tasks/{task_id}
Retrieve a specific task.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Parameters:**
- `task_id`: Integer ID of the task to retrieve

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Complete project proposal",
  "description": "Finish the proposal document and send to stakeholders",
  "completed": false,
  "user_id": "user_abc123",
  "created_at": "2023-01-01T10:00:00Z"
}
```

**Error Responses:**
- 401: Unauthorized (invalid or missing token)
- 404: Task not found (either doesn't exist or doesn't belong to user)
- 500: Internal server error

#### PUT /tasks/{task_id}
Update a specific task.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Parameters:**
- `task_id`: Integer ID of the task to update

**Request Body:**
```json
{
  "title": "Updated project proposal",
  "description": "Revised proposal document",
  "completed": true
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Updated project proposal",
  "description": "Revised proposal document",
  "completed": true,
  "user_id": "user_abc123",
  "created_at": "2023-01-01T10:00:00Z",
  "updated_at": "2023-01-02T10:00:00Z"
}
```

**Error Responses:**
- 400: Bad request (invalid input data)
- 401: Unauthorized (invalid or missing token)
- 404: Task not found (either doesn't exist or doesn't belong to user)
- 500: Internal server error

#### DELETE /tasks/{task_id}
Delete a specific task.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Parameters:**
- `task_id`: Integer ID of the task to delete

**Response (204 No Content):**
```
(no body)
```

**Error Responses:**
- 401: Unauthorized (invalid or missing token)
- 404: Task not found (either doesn't exist or doesn't belong to user)
- 500: Internal server error

#### PATCH /tasks/{task_id}/complete
Toggle the completion status of a specific task.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Parameters:**
- `task_id`: Integer ID of the task to update

**Request Body:**
```json
{
  "completed": true
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Complete project proposal",
  "description": "Finish the proposal document and send to stakeholders",
  "completed": true,
  "user_id": "user_abc123",
  "created_at": "2023-01-01T10:00:00Z",
  "updated_at": "2023-01-02T10:00:00Z"
}
```

**Error Responses:**
- 400: Bad request (invalid input data)
- 401: Unauthorized (invalid or missing token)
- 404: Task not found (either doesn't exist or doesn't belong to user)
- 500: Internal server error

## Error Response Format
All error responses follow this format:
```json
{
  "detail": "Human-readable error message"
}
```

## CORS Policy
The API allows requests from:
- Origin: http://localhost:3000 (development frontend)
- Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
- Headers: Authorization, Content-Type