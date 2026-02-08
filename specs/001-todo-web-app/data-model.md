# Data Model: Todo Full-Stack Web Application - Frontend Implementation

## Overview
This document defines the data structures and entities for the frontend implementation of the Todo application, based on the feature specification.

## Key Entities

### User
Represents a registered user with authentication credentials and profile information

**Fields:**
- `id`: string - Unique identifier for the user
- `email`: string - User's email address (used for login)
- `name`: string - User's display name
- `createdAt`: Date - Account creation timestamp
- `updatedAt`: Date - Last account update timestamp

**Validation Rules:**
- Email must be a valid email format
- Name must be 1-50 characters
- Email must be unique

### Task
Represents a todo item with properties like title, description, completion status, creation date, and due date

**Fields:**
- `id`: string - Unique identifier for the task
- `userId`: string - ID of the user who owns this task
- `title`: string - Task title/name
- `description`: string - Detailed description of the task (optional)
- `completed`: boolean - Whether the task is completed
- `dueDate`: Date - Deadline for the task (optional)
- `priority`: 'low' | 'medium' | 'high' - Priority level (optional, default: 'medium')
- `createdAt`: Date - Task creation timestamp
- `updatedAt`: Date - Last task update timestamp

**Validation Rules:**
- Title must be 1-100 characters
- Description must be 0-1000 characters if provided
- Due date must be in the future if provided
- Priority must be one of the allowed values

### Authentication Session
Represents the current user's authenticated state with JWT token management

**Fields:**
- `user`: User - The authenticated user object
- `accessToken`: string - JWT access token
- `refreshToken`: string - JWT refresh token (if applicable)
- `expiresAt`: Date - Token expiration timestamp
- `isLoggedIn`: boolean - Current authentication status

## State Transitions

### Task State Transitions
- **Incomplete → Complete**: When user toggles task completion status
- **Complete → Incomplete**: When user toggles task completion status back
- **Created → Updated**: When user modifies task details
- **Any State → Deleted**: When user deletes the task

### Authentication State Transitions
- **Logged Out → Logging In**: When user submits login credentials
- **Logging In → Logged In**: When login is successful
- **Logging In → Login Failed**: When login credentials are invalid
- **Logged In → Logging Out**: When user initiates logout
- **Logged In → Session Expired**: When JWT token expires
- **Logged Out → Logging Up**: When user submits signup credentials
- **Logging Up → Logged In**: When signup is successful

## Relationships

### User → Task
- One-to-many relationship
- A user can have multiple tasks
- Tasks are isolated per user (user can only see their own tasks)

## API Payload Structures

### Request Bodies

#### Create Task
```typescript
{
  title: string,
  description?: string,
  dueDate?: string, // ISO date string
  priority?: 'low' | 'medium' | 'high'
}
```

#### Update Task
```typescript
{
  title?: string,
  description?: string,
  dueDate?: string, // ISO date string
  priority?: 'low' | 'medium' | 'high',
  completed?: boolean
}
```

#### Toggle Complete
```typescript
{
  completed: boolean
}
```

### Response Bodies

#### User Profile
```typescript
{
  id: string,
  email: string,
  name: string,
  createdAt: string, // ISO date string
  updatedAt: string  // ISO date string
}
```

#### Task Object
```typescript
{
  id: string,
  userId: string,
  title: string,
  description: string,
  completed: boolean,
  dueDate?: string, // ISO date string
  priority: 'low' | 'medium' | 'high',
  createdAt: string, // ISO date string
  updatedAt: string  // ISO date string
}
```

#### Task List Response
```typescript
{
  tasks: Task[]
}
```

## Frontend-Specific Types

### Filter Options
```typescript
type FilterOption = 'all' | 'pending' | 'completed';
```

### Sort Options
```typescript
type SortOption = 'date-created-asc' | 'date-created-desc' | 'due-date-asc' | 'due-date-desc' | 'priority';
```

### UI State Management
```typescript
type TaskFormState = {
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
};

type TaskListState = {
  tasks: Task[];
  filteredTasks: Task[];
  filter: FilterOption;
  sort: SortOption;
  loading: boolean;
  error: string | null;
};
```