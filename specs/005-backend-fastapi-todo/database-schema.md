# Database Schema: Task Management System

## Overview
This document specifies the database schema for the task management system using SQLModel. The schema connects to the Neon Serverless PostgreSQL database and integrates with the existing Better Auth user system.

## Database Configuration
- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel (SQLAlchemy + Pydantic)
- **Environment Variable**: DATABASE_URL

## Tables

### Users Table (Reference Only)
This table is managed by Better Auth and referenced for foreign key constraints. The schema should match what Better Auth creates.

**Table Name**: `user` or `users` (depending on Better Auth configuration)

**Columns**:
- `id` (VARCHAR/STRING, Primary Key) - Unique identifier for the user
- `email` (VARCHAR) - User's email address
- `name` (VARCHAR) - User's display name
- `created_at` (TIMESTAMP) - Account creation timestamp
- `updated_at` (TIMESTAMP) - Last account update timestamp

### Tasks Table
This table stores the tasks for users.

**Table Name**: `tasks`

**Columns**:
- `id` (INTEGER, Primary Key, Auto-increment) - Unique identifier for the task
- `title` (VARCHAR, NOT NULL) - Title of the task (max 255 characters)
- `description` (TEXT, NULLABLE) - Detailed description of the task
- `completed` (BOOLEAN, DEFAULT FALSE) - Whether the task is completed
- `user_id` (VARCHAR, NOT NULL, Foreign Key) - ID of the user who owns this task (references user.id)
- `created_at` (TIMESTAMP, DEFAULT NOW) - Task creation timestamp
- `updated_at` (TIMESTAMP, DEFAULT NOW) - Last task update timestamp

**Indexes**:
- Index on `user_id` for efficient user-based queries
- Index on `completed` for filtering completed/incomplete tasks
- Composite index on `(user_id, completed)` for common user + status queries

**Foreign Key Constraints**:
- `user_id` references `user.id` (ON DELETE CASCADE - though this behavior should be carefully considered)

## SQLModel Definitions

### User Model (Read-Only Reference)
```python
from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime

class UserBase(SQLModel):
    email: str
    name: str

class User(UserBase, table=True):
    __tablename__ = "user"  # or "users" depending on Better Auth
    
    id: str = Field(primary_key=True)
    created_at: datetime
    updated_at: datetime
```

### Task Model
```python
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional
from datetime import datetime

class TaskBase(SQLModel):
    title: str
    description: Optional[str] = None
    completed: bool = False

class Task(TaskBase, table=True):
    __tablename__ = "tasks"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(foreign_key="user.id")  # or "users.id" depending on Better Auth
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Relationship to user (optional, for convenience)
    user: Optional["User"] = Relationship()
```

## Database Connection
The application connects to the database using the DATABASE_URL environment variable with the following format:
```
postgresql://username:password@host:port/database_name
```

## Migration Strategy
1. Initial schema creation using SQLModel's autogenerate feature
2. Version-controlled migration files using Alembic
3. Zero-downtime deployments with proper migration planning

## Security Considerations
- All user data access is restricted by user_id foreign key relationships
- No direct access to other users' tasks is possible through the schema
- Proper indexing ensures efficient authorization checks

## Performance Considerations
- Proper indexing on user_id for efficient filtering
- Timestamps allow for time-based queries and analytics
- Efficient relationship handling between users and tasks