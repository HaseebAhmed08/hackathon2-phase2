# Quickstart Guide: Backend Diagnostic and Validation

## Overview
This guide provides instructions for running the backend diagnostic and validation tools to check for issues in the application.

## Prerequisites
- Python 3.11 or higher
- pip package manager
- Git for version control
- Access to the Neon database (for database checks)
- Better Auth secret key for JWT verification (for authentication checks)

## Setup Instructions

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd <repository-root>
cd backend  # Navigate to the backend directory
```

### 2. Environment Configuration
Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=postgresql+asyncpg://username:password@host:port/database_name
BETTER_AUTH_SECRET=your-better-auth-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
# For development:
pip install -r requirements-dev.txt
```

## Running Diagnostics

### 1. Environment Audit
Check that all required environment variables and dependencies are properly configured:

```bash
python -m scripts.diagnostic_runner --env-check
```

This will verify:
- All required environment variables are set
- Dependencies are installed correctly
- Database connection string is properly formatted

### 2. Database Connection Test
Verify that the backend can connect to the Neon database:

```bash
python -m scripts.diagnostic_runner --db-check
```

This will test:
- Connection to the Neon database
- Existence of required tables (User, Task)
- Proper schema and relationships

### 3. Startup Dry Run
Execute the backend server and monitor startup logs:

```bash
python -m scripts.diagnostic_runner --startup-check
```

This will:
- Start the server in a test mode
- Monitor logs for any SQLModel or Connection errors
- Report any startup issues

### 4. Manual Endpoint Testing
Test each endpoint manually to verify functionality:

```bash
python -m scripts.diagnostic_runner --endpoint-check
```

This will:
- Test GET /api/tasks with valid JWT
- Test GET /api/tasks without JWT (should return 401)
- Test POST /api/tasks for data persistence
- Test PATCH /api/tasks/{id}/complete for logic

### 5. Relationship Verification
Verify that tasks are correctly linked to user_id from Better Auth token:

```bash
python -m scripts.diagnostic_runner --relationship-check
```

This will:
- Verify user_id is extracted correctly from JWT tokens
- Confirm tasks are properly associated with users
- Check that users cannot access other users' tasks

### 6. Log Analysis
Analyze application logs for hidden issues:

```bash
python -m scripts.diagnostic_runner --log-analysis
```

This will:
- Scan logs for hidden tracebacks
- Identify performance bottlenecks
- Report any potential issues

## Running All Diagnostics
To run all diagnostic checks at once:

```bash
python -m scripts.diagnostic_runner --all
```

## Interpreting Results
The diagnostic tool will output results in the following format:
- Green checkmarks (✓) indicate successful checks
- Red X marks (✗) indicate failed checks
- Yellow warning signs (⚠) indicate potential issues

Pay special attention to any failed checks and address them before proceeding with development or deployment.

## Troubleshooting
- If environment variables are missing, ensure your `.env` file is properly configured
- If database connection fails, verify your connection string and credentials
- If authentication checks fail, ensure your BETTER_AUTH_SECRET matches the frontend
- If endpoint tests fail, check that the server is running and properly configured