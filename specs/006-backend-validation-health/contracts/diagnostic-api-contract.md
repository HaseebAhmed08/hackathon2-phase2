# API Contract: Backend Diagnostic Endpoints

## Overview
This document defines the API contracts for the backend diagnostic and validation endpoints that can be used to check the health and functionality of the backend.

## Base URL
```
http://localhost:8000/api  # Development
https://api.yourdomain.com/api  # Production
```

## Diagnostic Endpoints

### Health Check
#### GET /health
Check if the API is running and all dependencies are accessible.

**Response (200 OK):**
```json
{
  "status": "healthy",
  "timestamp": "2023-01-01T10:00:00Z",
  "checks": {
    "database": "connected",
    "auth_service": "reachable",
    "disk_space": "ok",
    "memory_usage": "normal"
  }
}
```

**Error Response (503 Service Unavailable):**
```json
{
  "status": "unhealthy",
  "timestamp": "2023-01-01T10:00:00Z",
  "checks": {
    "database": "disconnected",
    "auth_service": "unreachable",
    "disk_space": "critical",
    "memory_usage": "high"
  }
}
```

### Diagnostic Runner
#### GET /diagnostics/run
Execute a comprehensive diagnostic check on the backend.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "timestamp": "2023-01-01T10:00:00Z",
  "results": {
    "environment_audit": {
      "status": "passed",
      "details": {
        "env_vars_set": true,
        "dependencies_installed": true
      }
    },
    "database_connection": {
      "status": "passed",
      "details": {
        "connection_successful": true,
        "response_time_ms": 15
      }
    },
    "startup_logs": {
      "status": "passed",
      "details": {
        "no_critical_errors": true,
        "warnings_count": 2
      }
    },
    "endpoint_tests": {
      "status": "passed",
      "details": {
        "get_tasks": "200 OK",
        "post_tasks": "201 Created",
        "patch_tasks": "200 OK",
        "auth_required": "401 Unauthorized"
      }
    },
    "user_relationships": {
      "status": "passed",
      "details": {
        "user_isolation_valid": true,
        "foreign_keys_intact": true
      }
    }
  }
}
```

### Database Integrity Check
#### GET /diagnostics/database
Check the integrity of the database connections and schema.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "timestamp": "2023-01-01T10:00:00Z",
  "checks": {
    "connection": {
      "status": "connected",
      "response_time_ms": 12
    },
    "tables_exist": {
      "status": "passed",
      "details": {
        "user_table": true,
        "task_table": true
      }
    },
    "schema_valid": {
      "status": "passed",
      "details": {
        "user_schema_correct": true,
        "task_schema_correct": true,
        "relationships_valid": true
      }
    }
  }
}
```

### Authentication Security Check
#### GET /diagnostics/auth
Test the JWT authentication middleware.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "timestamp": "2023-01-01T10:00:00Z",
  "checks": {
    "no_token_response": 401,
    "invalid_token_response": 401,
    "valid_token_response": 200,
    "token_verification": {
      "algorithm": "HS256",
      "secret_configured": true,
      "payload_extraction": "successful"
    }
  }
}
```

### Data Isolation Check
#### GET /diagnostics/isolation
Verify that users can only access their own data.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "timestamp": "2023-01-01T10:00:00Z",
  "checks": {
    "user_a_cannot_access_user_b_data": true,
    "task_filtering_by_user_id": true,
    "cross_user_access_attempts_blocked": true
  }
}
```

### Error Handling Check
#### GET /diagnostics/errors
Verify proper error responses.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "timestamp": "2023-01-01T10:00:00Z",
  "checks": {
    "404_responses": {
      "status": "correct",
      "format": "json"
    },
    "422_responses": {
      "status": "correct", 
      "format": "json"
    },
    "error_message_format": "consistent_json"
  }
}
```

## Error Response Format
All error responses follow this format:
```json
{
  "detail": "Human-readable error message"
}
```

## Authorization
The diagnostic endpoints require administrative privileges and should only be accessible in development or with special admin tokens in production.