# Data Model: FastAPI Backend for Todo Application

## Overview
This document defines the data structures and entities for the backend implementation of the Todo application, based on the feature specification.

## Key Entities

### User (Reference Only)
Represents a registered user from the frontend authentication system (referenced via foreign key)
Note: This model is read-only and references the existing Better Auth user table.

**Fields:**
- `id`: str - Unique identifier for the user (primary key)
- `email`: str - User's email address
- `name`: str - User's display name
- `created_at`: datetime - Account creation timestamp
- `updated_at`: datetime - Last account update timestamp

**Relationships:**
- One-to-many relationship with Task entity

### Task
Represents a todo item with properties like title, description, completion status, creation date, and associated user

**Fields:**
- `id`: int - Unique identifier for the task (primary key, auto-increment)
- `title`: str - Title of the task (max 255 characters, required)
- `description`: str (optional) - Detailed description of the task
- `completed`: bool - Whether the task is completed (default: False)
- `user_id`: str - ID of the user who owns this task (foreign key to user.id)
- `created_at`: datetime - Task creation timestamp (default: now)
- `updated_at`: datetime - Last task update timestamp (default: now)

**Validation Rules:**
- Title must be 1-255 characters
- Description must be 0-10000 characters if provided
- Completed must be a boolean value

## State Transitions

### Task State Transitions
- **Incomplete → Complete**: When user toggles task completion status to true
- **Complete → Incomplete**: When user toggles task completion status to false
- **Created → Updated**: When user modifies task details
- **Any State → Deleted**: When user deletes the task

## Relationships

### User → Task
- One-to-many relationship
- A user can have multiple tasks
- Tasks are isolated per user (user can only access their own tasks via user_id)

## Database Schema

### Tasks Table
```
Table: tasks
- id (INTEGER, Primary Key, Auto-increment)
- title (VARCHAR(255), NOT NULL)
- description (TEXT, NULLABLE)
- completed (BOOLEAN, DEFAULT FALSE)
- user_id (VARCHAR, NOT NULL, Foreign Key)
- created_at (TIMESTAMP, DEFAULT NOW)
- updated_at (TIMESTAMP, DEFAULT NOW)
```

### Indexes
- Index on `user_id` for efficient user-based queries
- Index on `completed` for filtering completed/incomplete tasks
- Composite index on `(user_id, completed)` for common user + status queries

## API Payload Structures

### Request Bodies

#### Create Task
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "completed": "boolean (optional, default: false)"
}
```

#### Update Task
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "completed": "boolean (optional)"
}
```

#### Toggle Complete
```json
{
  "completed": "boolean (required)"
}
```

### Response Bodies

#### Task Object
```json
{
  "id": "integer",
  "title": "string",
  "description": "string or null",
  "completed": "boolean",
  "user_id": "string",
  "created_at": "ISO datetime string",
  "updated_at": "ISO datetime string"
}
```

#### Task List Response
```json
{
  "tasks": [
    {
      "id": "integer",
      "title": "string",
      "description": "string or null",
      "completed": "boolean",
      "user_id": "string",
      "created_at": "ISO datetime string",
      "updated_at": "ISO datetime string"
    }
  ]
}
```

## FastAPI-Specific Types

### Request/Response Models
```python
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: Optional[bool] = False

class TaskCreate(TaskBase):
    pass

class TaskUpdate(TaskBase):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

class Task(TaskBase):
    id: int
    user_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
```

### Authentication Token Model
```python
from pydantic import BaseModel

class TokenData(BaseModel):
    user_id: str
```