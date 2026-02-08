# Todo Application Backend

This is the backend for the Todo Full-Stack Web Application, built with FastAPI and SQLModel.

## Features

- User authentication via JWT tokens (verified from frontend)
- Task management (create, read, update, delete)
- Task completion toggling
- User isolation (users can only access their own tasks)
- RESTful API design
- Async database operations with Neon PostgreSQL

## Tech Stack

- FastAPI
- SQLModel
- Neon Serverless PostgreSQL
- JWT Authentication
- Python 3.11+

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-root>/backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Environment Configuration:
   Create a `.env` file in the backend directory with the following variables:
   ```env
   DATABASE_URL=postgresql+asyncpg://username:password@host:port/database_name
   BETTER_AUTH_SECRET=your-better-auth-secret-key
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```

5. Run the development server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

The application will be available at `http://localhost:8000`.

## API Endpoints

### Authentication
All endpoints (except health check) require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

### Task Management
- `GET /api/tasks` - Retrieve all tasks belonging to the authenticated user
- `POST /api/tasks` - Create a new task for the authenticated user
- `GET /api/tasks/{task_id}` - Retrieve a specific task
- `PUT /api/tasks/{task_id}` - Update a specific task
- `DELETE /api/tasks/{task_id}` - Delete a specific task
- `PATCH /api/tasks/{task_id}/complete` - Toggle the completion status of a task

### Health Check
- `GET /health` - Check if the API is running

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── security.py
│   │   └── database.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── task.py
│   ├── api/
│   │   ├── __init__.py
│   │   └── v1/
│   │       ├── __init__.py
│   │       └── endpoints/
│   │           ├── __init__.py
│   │           └── tasks.py
│   └── schemas/
│       ├── __init__.py
│       └── task.py
├── requirements.txt
├── requirements-dev.txt
├── .env.example
├── .gitignore
└── README.md
```

## Security

- JWT token verification using BETTER_AUTH_SECRET
- User isolation via user_id extracted from token
- All endpoints protected
- CORS configured for localhost:3000 frontend access

## Development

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

## Deployment

For production deployment:
1. Set up a production database (Neon or other PostgreSQL provider)
2. Configure environment variables for production
3. Run with a production ASGI server (e.g., uvicorn with gunicorn)
4. Set up SSL certificates for HTTPS
5. Implement proper logging and monitoring