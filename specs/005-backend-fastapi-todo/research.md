# Research: FastAPI Backend for Todo Application

## Overview
This document captures research findings for the FastAPI backend implementation, resolving all "NEEDS CLARIFICATION" items from the technical context.

## Technology Decisions

### FastAPI Framework
- **Decision**: Use FastAPI as the web framework
- **Rationale**: 
  - High-performance ASGI framework with automatic API documentation
  - Built-in support for Pydantic models and dependency injection
  - Excellent async support
  - Automatic OpenAPI and Swagger UI generation
- **Alternatives considered**: 
  - Flask: More mature but less performant and lacks automatic documentation
  - Django: Overkill for API-only application
  - Starlette: Lower-level, would require more boilerplate

### SQLModel for Database Operations
- **Decision**: Use SQLModel as the ORM/ODM
- **Rationale**:
  - Created by the same author as FastAPI (Sebastián Ramírez)
  - Combines SQLAlchemy and Pydantic in a single library
  - Type hints work seamlessly with FastAPI
  - Supports async operations
- **Alternatives considered**:
  - Pure SQLAlchemy: More complex setup, no Pydantic integration
  - Tortoise ORM: Good async support but less mature
  - Databases + SQLAlchemy Core: More control but more manual work

### Neon Serverless PostgreSQL
- **Decision**: Use Neon as the PostgreSQL provider
- **Rationale**:
  - Serverless PostgreSQL with auto-scaling
  - Branching feature for development environments
  - Compatible with standard PostgreSQL drivers
  - Good performance characteristics
- **Alternatives considered**:
  - Standard PostgreSQL: Requires more infrastructure management
  - Supabase: More features but potentially more complexity
  - AWS RDS: More traditional but requires more setup

### JWT Token Verification
- **Decision**: Use python-jose for JWT verification
- **Rationale**:
  - Lightweight library for JWT operations
  - Supports the HS256 algorithm required
  - Well maintained and documented
  - Integrates well with Python applications
- **Alternatives considered**:
  - PyJWT: Similar functionality, but python-jose has more features
  - cryptography library: More complex, lower-level
  - Authlib: More comprehensive but potentially overkill

## Best Practices Researched

### FastAPI Dependency Injection
- Use FastAPI's dependency injection system for authentication
- Create a dependency to verify JWT tokens and extract user_id
- Use Depends() to inject authentication into route handlers

### Database Session Management
- Use SQLModel's session management with proper async support
- Implement session dependency for database operations
- Handle transaction management properly

### Security Patterns
- Validate JWT tokens using the shared BETTER_AUTH_SECRET
- Extract user_id from token payload (sub field)
- Never trust user_id from URL parameters or request body
- Implement proper error responses for authentication failures

### CORS Configuration
- Configure CORS middleware to allow requests from localhost:3000
- Limit allowed methods to only what's necessary
- Consider security implications of wildcard origins

## API Design Patterns

### Route Organization
- Organize routes by resource (tasks)
- Use consistent naming conventions
- Implement proper HTTP status codes
- Follow RESTful principles

### Error Handling
- Use HTTPException for standard error responses
- Implement custom exception handlers if needed
- Provide meaningful error messages to clients
- Log errors appropriately for debugging

### Request/Response Models
- Use Pydantic models for request validation
- Separate input and output models when needed
- Implement proper serialization/deserialization
- Handle optional and required fields appropriately

## Testing Approach (Addressing NEEDS CLARIFICATION)

### Testing Framework
- **Decision**: Use pytest with testcontainers
- **Rationale**:
  - pytest is the de facto standard for Python testing
  - testcontainers allows spinning up real database containers for integration tests
  - Good async support for FastAPI applications
  - Extensive plugin ecosystem
- **Implementation**:
  - Unit tests for individual functions
  - Integration tests for API endpoints with real database
  - Fixture setup for database and application contexts

## Deployment Considerations
- Use environment variables for configuration
- Implement health check endpoints
- Consider containerization with Docker
- Plan for scaling and monitoring
- Implement proper logging