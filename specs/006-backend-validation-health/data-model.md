# Data Model: Backend Diagnostic and Validation

## Overview
This document defines the data structures and entities for the backend diagnostic and validation process, based on the feature specification.

## Key Entities

### DiagnosticResult
Represents the result of a diagnostic check

**Fields:**
- `id`: string - Unique identifier for the diagnostic result
- `check_name`: string - Name of the diagnostic check performed
- `status`: enum (pass, fail, warning) - Result of the check
- `details`: object - Additional information about the check
- `timestamp`: datetime - When the check was performed
- `duration_ms`: integer - How long the check took in milliseconds

**Validation Rules:**
- All fields are required
- Status must be one of the allowed values
- Duration must be non-negative

### EnvironmentVariable
Represents an environment variable that needs to be validated

**Fields:**
- `name`: string - Name of the environment variable
- `required`: boolean - Whether the variable is required
- `current_value_exists`: boolean - Whether the variable is currently set
- `valid_format`: boolean - Whether the value matches expected format
- `validation_error`: string (optional) - Error message if validation failed

**Validation Rules:**
- Name must be a valid environment variable name
- Required variables must be set
- Value must match expected format if specified

### DatabaseConnection
Represents the connection to the Neon database using SQLModel

**Fields:**
- `connection_string`: string - The database connection string
- `connection_status`: enum (connected, disconnected, error) - Current status of the connection
- `last_connected`: datetime - Timestamp of last successful connection
- `connection_errors`: integer - Count of connection errors

**Validation Rules:**
- Connection string must be a valid PostgreSQL URL
- Connection status must be one of the allowed values

### Task
Represents a todo item with properties like title, description, completion status, creation date, and associated user

**Fields:**
- `id`: integer - Unique identifier for the task (primary key, auto-increment)
- `title`: string - Title of the task (max 255 characters, required)
- `description`: string (optional) - Detailed description of the task
- `completed`: boolean - Whether the task is completed (default: False)
- `user_id`: string - ID of the user who owns this task (foreign key to user.id)
- `created_at`: datetime - Task creation timestamp (default: now)
- `updated_at`: datetime - Last task update timestamp (default: now)

**Validation Rules:**
- Title must be 1-255 characters
- Description must be 0-10000 characters if provided
- Completed must be a boolean value
- User_id must correspond to an existing user

### User
Represents a registered user from the frontend authentication system (referenced via foreign key)

**Fields:**
- `id`: string - Unique identifier for the user (primary key)
- `email`: string - User's email address
- `name`: string - User's display name
- `created_at`: datetime - Account creation timestamp
- `updated_at`: datetime - Last account update timestamp

**Validation Rules:**
- Email must be a valid email format
- Name must be 1-50 characters
- Email must be unique

### JWT Token
Represents the authentication token issued by the frontend for API access

**Fields:**
- `token`: string - The JWT token string
- `user_id`: string - The user ID extracted from the token payload
- `expiration_time`: datetime - When the token expires
- `valid`: boolean - Whether the token is currently valid

**Validation Rules:**
- Token must be a properly formatted JWT
- User_id must correspond to an existing user
- Token must not be expired

## State Transitions

### Diagnostic Result Transitions
- **Pending → Pass**: When diagnostic check completes successfully
- **Pending → Fail**: When diagnostic check encounters an error
- **Pending → Warning**: When diagnostic check has non-critical issues

### Task State Transitions
- **Incomplete → Complete**: When user toggles task completion status to true
- **Complete → Incomplete**: When user toggles task completion status to false
- **Created → Updated**: When user modifies task details
- **Any State → Deleted**: When user deletes the task

### JWT Token State Transitions
- **Valid → Invalid**: When token expires or is revoked
- **Invalid → Valid**: When user obtains a new token

## Relationships

### User → Task
- One-to-many relationship
- A user can have multiple tasks
- Tasks are isolated per user (user can only access their own tasks via user_id)

### JWT Token → User
- Many-to-one relationship
- A token corresponds to a single user
- Token validation ensures user identity

### DiagnosticResult → Check Type
- One-to-many relationship
- Each diagnostic result corresponds to a specific type of check
- Different check types (environment, database, endpoint, etc.)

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

#### Diagnostic Result Response
```json
{
  "id": "string",
  "check_name": "string",
  "status": "string (pass|fail|warning)",
  "details": {
    "message": "string",
    "errors": ["string"]
  },
  "timestamp": "ISO datetime string",
  "duration_ms": "integer"
}
```

#### Error Response
```json
{
  "detail": "string (error message)"
}
```

## Validation Requirements

### Database Integrity Requirements
- Connection to Neon DB must be stable
- User and Task tables must exist with correct schema
- Foreign key relationships must be properly configured
- All required indexes must be present

### Authentication Security Requirements
- Requests without valid JWT tokens must return 401 Unauthorized
- Requests with invalid JWT tokens must return 401 Unauthorized
- User_id must be extracted from JWT token payload (sub field)
- All protected endpoints must validate JWT tokens

### Data Isolation Requirements
- Users must only access their own tasks
- Task manipulation by task_id must verify user ownership
- Cross-user data access must be prevented

### Error Handling Requirements
- 404 errors must return clear JSON error messages
- 422 errors must return clear JSON error messages
- All error responses must follow consistent JSON format
- Error messages must be informative but not expose internal details