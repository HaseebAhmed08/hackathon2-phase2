# API Specification: Task Management Endpoints

## Overview
This document specifies the REST API endpoints for the task management functionality. All endpoints require JWT authentication via the Authorization header.

## Authentication
All endpoints (except health check) require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

The token is issued by the frontend's Better Auth system and must be verified using the BETTER_AUTH_SECRET.

## Base URL
```
http://localhost:8000/api  # Development
https://api.yourdomain.com/api  # Production
```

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

## Testing & Validation

This section outlines the validation tests that should be performed to ensure the API functions correctly and securely.

### Database Integrity Tests
- Verify stable connection to Neon DB
- Confirm existence of User and Task tables with correct schema
- Validate foreign key relationships between tables
- Test database connection under load conditions

### Authentication Security Tests
- Verify that requests without Authorization header return 401 Unauthorized
- Confirm that requests with invalid JWT tokens return 401 Unauthorized
- Test that malformed JWT tokens are properly rejected
- Validate that valid JWT tokens grant access to protected endpoints

### Data Isolation Tests
- Verify that User A cannot access User B's tasks by manipulating task_id
- Confirm that User A cannot modify User B's tasks by manipulating task_id
- Test that User A cannot delete User B's tasks by manipulating task_id
- Validate that users can only see their own tasks in list endpoints

### CORS Validation Tests
- Verify that requests from http://localhost:3000 are accepted
- Confirm that requests from unauthorized origins are rejected
- Test that appropriate CORS headers are returned with responses
- Validate that preflight requests (OPTIONS) are handled correctly

### Error Robustness Tests
- Trigger 404 errors by requesting non-existent resources and verify JSON error response
- Send invalid data to test 422 validation errors and verify JSON error response
- Test malformed requests and verify appropriate error responses
- Verify consistent JSON error message format across all endpoints
- Test error responses under various failure conditions (database unavailable, etc.)

### Functional Tests
- Test complete CRUD operations for tasks
- Verify JWT token extraction and user_id validation
- Confirm proper task filtering by user_id
- Validate all endpoint responses match the documented format
- Test edge cases such as empty task lists, maximum field lengths, etc.