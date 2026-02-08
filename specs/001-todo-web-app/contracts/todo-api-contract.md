# API Contract: Todo Application Backend Endpoints

## Overview
This document defines the expected API contracts for the Todo application backend that the frontend will consume.

## Base URL
```
https://api.todoapp.com/v1  # Production
http://localhost:8000/v1    # Development
```

## Authentication
All endpoints (except login/signup) require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Endpoints

### User Authentication

#### POST /auth/signup
Register a new user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response (201 Created):**
```json
{
  "user": {
    "id": "user_12345",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2023-01-01T00:00:00Z"
  },
  "token": "jwt_token_here"
}
```

**Error Responses:**
- 400: Invalid input data
- 409: User already exists

#### POST /auth/signin
Authenticate an existing user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "user_12345",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2023-01-01T00:00:00Z"
  },
  "token": "jwt_token_here"
}
```

**Error Responses:**
- 400: Invalid input data
- 401: Invalid credentials

#### POST /auth/logout
Logout the current user

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "success": true
}
```

### Task Management

#### GET /users/{userId}/tasks
Retrieve all tasks for a specific user

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `filter` (optional): "all", "pending", "completed" (default: "all")
- `sort` (optional): "date-created-asc", "date-created-desc", "due-date-asc", "due-date-desc", "priority" (default: "date-created-desc")
- `limit` (optional): Number of tasks to return (default: 50)
- `offset` (optional): Number of tasks to skip (default: 0)

**Response (200 OK):**
```json
{
  "tasks": [
    {
      "id": "task_12345",
      "userId": "user_12345",
      "title": "Complete project proposal",
      "description": "Finish the proposal document and send to stakeholders",
      "completed": false,
      "dueDate": "2023-12-31T23:59:59Z",
      "priority": "high",
      "createdAt": "2023-01-01T00:00:00Z",
      "updatedAt": "2023-01-01T00:00:00Z"
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0
}
```

**Error Responses:**
- 401: Unauthorized
- 403: User does not have access to these tasks

#### POST /users/{userId}/tasks
Create a new task for a user

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Complete project proposal",
  "description": "Finish the proposal document and send to stakeholders",
  "dueDate": "2023-12-31T23:59:59Z",
  "priority": "high"
}
```

**Response (201 Created):**
```json
{
  "task": {
    "id": "task_12345",
    "userId": "user_12345",
    "title": "Complete project proposal",
    "description": "Finish the proposal document and send to stakeholders",
    "completed": false,
    "dueDate": "2023-12-31T23:59:59Z",
    "priority": "high",
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2023-01-01T00:00:00Z"
  }
}
```

**Error Responses:**
- 400: Invalid input data
- 401: Unauthorized

#### GET /users/{userId}/tasks/{taskId}
Retrieve a specific task

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "task": {
    "id": "task_12345",
    "userId": "user_12345",
    "title": "Complete project proposal",
    "description": "Finish the proposal document and send to stakeholders",
    "completed": false,
    "dueDate": "2023-12-31T23:59:59Z",
    "priority": "high",
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2023-01-01T00:00:00Z"
  }
}
```

**Error Responses:**
- 401: Unauthorized
- 403: User does not have access to this task
- 404: Task not found

#### PUT /users/{userId}/tasks/{taskId}
Update a specific task

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Updated project proposal",
  "description": "Revised proposal document",
  "dueDate": "2024-01-15T23:59:59Z",
  "priority": "medium",
  "completed": true
}
```

**Response (200 OK):**
```json
{
  "task": {
    "id": "task_12345",
    "userId": "user_12345",
    "title": "Updated project proposal",
    "description": "Revised proposal document",
    "completed": true,
    "dueDate": "2024-01-15T23:59:59Z",
    "priority": "medium",
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2023-01-02T10:30:00Z"
  }
}
```

**Error Responses:**
- 400: Invalid input data
- 401: Unauthorized
- 403: User does not have access to this task
- 404: Task not found

#### PATCH /users/{userId}/tasks/{taskId}/complete
Toggle the completion status of a task

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "completed": true
}
```

**Response (200 OK):**
```json
{
  "task": {
    "id": "task_12345",
    "userId": "user_12345",
    "title": "Complete project proposal",
    "description": "Finish the proposal document and send to stakeholders",
    "completed": true,
    "dueDate": "2023-12-31T23:59:59Z",
    "priority": "high",
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2023-01-02T10:30:00Z"
  }
}
```

**Error Responses:**
- 400: Invalid input data
- 401: Unauthorized
- 403: User does not have access to this task
- 404: Task not found

#### DELETE /users/{userId}/tasks/{taskId}
Delete a specific task

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (204 No Content):**
```
(no body)
```

**Error Responses:**
- 401: Unauthorized
- 403: User does not have access to this task
- 404: Task not found