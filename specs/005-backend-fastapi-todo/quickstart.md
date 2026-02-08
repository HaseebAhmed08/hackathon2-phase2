# Quickstart Guide: FastAPI Backend for Todo Application

## Overview
This guide provides instructions for setting up, developing, and running the FastAPI backend for the Todo application.

## Prerequisites
- Python 3.11 or higher
- pip package manager
- Git for version control
- Access to Neon Serverless PostgreSQL database
- Better Auth secret key for JWT verification

## Setup Instructions

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd <repository-root>
cd backend  # Navigate to the backend directory
```

### 2. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
# For development:
pip install -r requirements-dev.txt
```

### 4. Environment Configuration
Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=postgresql+asyncpg://username:password@host:port/database_name
BETTER_AUTH_SECRET=your-better-auth-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 5. Run the Development Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The application will be available at `http://localhost:8000`

## Project Structure
```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # Main application entry point
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py           # Configuration settings
│   │   ├── security.py         # Authentication and security utilities
│   │   └── database.py         # Database connection and session management
│   ├── models/
│   │   ├── __init__.py
│   │   └── task.py             # SQLModel definitions
│   ├── api/
│   │   ├── __init__.py
│   │   └── v1/
│   │       ├── __init__.py
│   │       └── endpoints/
│   │           ├── __init__.py
│   │           └── tasks.py    # Task-related API endpoints
│   └── schemas/
│       ├── __init__.py
│       └── task.py             # Pydantic request/response models
├── requirements.txt            # Production dependencies
├── requirements-dev.txt        # Development dependencies
├── .env.example               # Example environment variables
├── .gitignore                 # Git ignore patterns
└── README.md                  # Project documentation
```

## Key Features Implementation

### Authentication
The application verifies JWT tokens issued by the frontend's Better Auth system:
- All endpoints require a valid JWT token in the Authorization header
- The `get_current_user` dependency extracts user_id from the token
- Invalid or missing tokens result in 401 Unauthorized responses

### Task Management
- Create new tasks via POST /api/tasks
- Retrieve all user tasks via GET /api/tasks
- Get specific task via GET /api/tasks/{task_id}
- Update task via PUT /api/tasks/{task_id}
- Delete task via DELETE /api/tasks/{task_id}
- Toggle completion via PATCH /api/tasks/{task_id}/complete

### Database Integration
- Uses SQLModel with Neon Serverless PostgreSQL
- Automatic connection pooling
- Async database operations
- Proper foreign key relationships

## API Integration
All API endpoints follow the specifications in the feature requirements:
- JWT token verification using BETTER_AUTH_SECRET
- User isolation via user_id extracted from token
- Proper error handling and response formatting
- CORS configured for localhost:3000 access

## Development Commands

### Running the Application
```bash
# Development server with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Alternative: Using the run script if available
python -m uvicorn app.main:app --reload
```

### Running Migrations
```bash
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

### Running Tests
```bash
pytest
# Or with coverage:
pytest --cov=app
```

### Linting and Formatting
```bash
# Linting with flake8
flake8 app/

# Formatting with black
black app/

# Type checking with mypy
mypy app/
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| DATABASE_URL | Neon PostgreSQL connection string | postgresql+asyncpg://user:pass@host:port/db |
| BETTER_AUTH_SECRET | Secret key for JWT verification | your-secret-key |
| ALGORITHM | JWT algorithm | HS256 |
| ACCESS_TOKEN_EXPIRE_MINUTES | Token expiration time | 30 |

## Troubleshooting

### Common Issues

1. **Database connection errors**
   - Verify that the DATABASE_URL is correctly formatted
   - Check that the Neon database is accessible
   - Ensure the required PostgreSQL driver is installed

2. **JWT verification failures**
   - Confirm that the BETTER_AUTH_SECRET matches the frontend
   - Verify that the token is properly formatted as "Bearer <token>"
   - Check that the token hasn't expired

3. **CORS errors**
   - Ensure that the frontend URL is properly configured in CORS settings
   - Check that the origin header matches the allowed origins

4. **Migration issues**
   - Run `alembic upgrade head` to apply pending migrations
   - Check that the database connection is working

## Next Steps
1. Implement additional API endpoints as needed
2. Add more comprehensive error handling
3. Implement rate limiting if needed
4. Add caching for improved performance
5. Set up monitoring and logging infrastructure