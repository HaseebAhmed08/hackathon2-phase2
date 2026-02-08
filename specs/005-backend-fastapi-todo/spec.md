# Feature Specification: FastAPI Backend for Todo Application

**Feature Branch**: `005-backend-fastapi-todo`
**Created**: 2026-02-08
**Status**: Draft
**Input**: SP.SPECIFY – PHASE 2 BACKEND (CORRECTED) Mission: Implement the FastAPI backend for the Hackathon II Todo Full-Stack Application. The frontend (Next.js) uses Better Auth for user management. The backend must connect to the same Neon Database and verify JWT tokens issued by the frontend. Stack: Framework: FastAPI ORM: SQLModel Database: Neon Serverless PostgreSQL Auth: JWT Verification (using Better Auth Secret) Environment Variables (To be set in .env): DATABASE_URL: (Connection string provided in context) BETTER_AUTH_SECRET: (Secret provided in context) Core Architecture Constraints: No Auth Endpoints: Do NOT implement /login or /signup in FastAPI. These are handled by the Next.js Frontend. Shared Database: The backend connects to the same Neon database as the frontend. User Schema Matching: The User model in FastAPI must match the schema created by Better Auth (table name: user or users) to ensure Foreign Keys work. Security: All Task endpoints must be protected. Extract user_id from the JWT Authorization header. Do not trust user_id from URL params. Tasks to Specify: Database Connection & Models Use SQLModel to connect to Neon DB. Model: Task id (int, primary key, auto-increment) title (str) description (str, nullable) completed (bool, default=False) user_id (str, Foreign Key to User table) created_at (datetime) Model: User (Read-Only Reference) Define a User model strictly to reference the existing Better Auth user table for Foreign Key constraints. Authentication Middleware Create a dependency get_current_user. It should read the Authorization: Bearer <token> header. Decode the token using HS256 and the BETTER_AUTH_SECRET. Return the user_id (sub) from the token payload. Raise 401 Unauthorized if token is invalid or missing. Task CRUD Endpoints (Protected) Note: Derives user_id from the token, not the URL. GET /api/tasks – List all tasks belonging to the current user. POST /api/tasks – Create a task (assign user_id from token). GET /api/tasks/{task_id} – Get details (ensure task belongs to user). PUT /api/tasks/{task_id} – Update task (ensure task belongs to user). DELETE /api/tasks/{task_id} – Delete task (ensure task belongs to user). PATCH /api/tasks/{task_id}/complete – Toggle status. CORS Configuration Allow requests from http://localhost:3000 (Frontend). Output: Generate the full content for @specs/api/rest-endpoints.md and @specs/database/schema.md based on these corrected requirements.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Secure Task Management (Priority: P1)

As an authenticated user, I want to manage my tasks through the API so that I can create, read, update, and delete my personal tasks securely.

**Why this priority**: Core functionality of the todo app - without secure task management, the app has no value.

**Independent Test**: Can be fully tested by authenticating with a JWT token and performing CRUD operations on tasks, verifying that only the authenticated user's tasks are accessible.

**Acceptance Scenarios**:

1. **Given** I am an authenticated user with a valid JWT token, **When** I make a GET request to `/api/tasks` with the Authorization header, **Then** I receive only tasks that belong to my user account
2. **Given** I am an authenticated user with a valid JWT token, **When** I make a POST request to `/api/tasks` with task data, **Then** a new task is created with my user_id associated with it
3. **Given** I am an authenticated user with a valid JWT token, **When** I make a DELETE request to `/api/tasks/{task_id}` for a task that belongs to me, **Then** the task is deleted successfully
4. **Given** I am an authenticated user with a valid JWT token, **When** I make a DELETE request to `/api/tasks/{task_id}` for a task that does not belong to me, **Then** I receive a 404 Not Found response

---

### User Story 2 - JWT Token Verification (Priority: P1)

As a system administrator, I want the backend to verify JWT tokens issued by the frontend so that unauthorized access to task data is prevented.

**Why this priority**: Critical security requirement - without proper authentication, user data would be compromised.

**Independent Test**: Can be fully tested by making API requests with valid tokens, invalid tokens, and no tokens, verifying appropriate responses.

**Acceptance Scenarios**:

1. **Given** I have a valid JWT token from the frontend, **When** I make any request to a protected endpoint, **Then** the request is processed successfully
2. **Given** I have an invalid or expired JWT token, **When** I make a request to a protected endpoint, **Then** I receive a 401 Unauthorized response
3. **Given** I make a request without any Authorization header, **When** I access a protected endpoint, **Then** I receive a 401 Unauthorized response

---

### User Story 3 - Task Completion Toggle (Priority: P2)

As an authenticated user, I want to be able to mark my tasks as complete or incomplete so that I can track my progress.

**Why this priority**: Enhances user experience by allowing task status management.

**Independent Test**: Can be fully tested by authenticating and making PATCH requests to toggle task completion status.

**Acceptance Scenarios**:

1. **Given** I am an authenticated user with a valid JWT token, **When** I make a PATCH request to `/api/tasks/{task_id}/complete` with `completed: true`, **Then** the task's completion status is updated to true
2. **Given** I am an authenticated user with a valid JWT token, **When** I make a PATCH request to `/api/tasks/{task_id}/complete` with `completed: false`, **Then** the task's completion status is updated to false

---

### Edge Cases

- What happens when a user tries to access a task that doesn't exist?
- How does the system handle JWT tokens with invalid signatures?
- What occurs when the database is temporarily unavailable?
- How does the system behave when a user tries to modify another user's task?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST connect to Neon Serverless PostgreSQL database using SQLModel
- **FR-002**: System MUST verify JWT tokens using HS256 algorithm and BETTER_AUTH_SECRET
- **FR-003**: System MUST extract user_id from JWT token payload (sub field) for authorization
- **FR-004**: System MUST return 401 Unauthorized for invalid or missing JWT tokens
- **FR-005**: Users MUST be able to retrieve all their tasks via GET /api/tasks
- **FR-006**: Users MUST be able to create new tasks via POST /api/tasks (with user_id from token)
- **FR-007**: Users MUST be able to retrieve a specific task via GET /api/tasks/{task_id}
- **FR-008**: Users MUST be able to update a specific task via PUT /api/tasks/{task_id}
- **FR-009**: Users MUST be able to delete a specific task via DELETE /api/tasks/{task_id}
- **FR-010**: Users MUST be able to toggle task completion via PATCH /api/tasks/{task_id}/complete
- **FR-011**: System MUST ensure users can only access their own tasks (based on user_id)
- **FR-012**: System MUST allow requests from http://localhost:3000 (Frontend) via CORS
- **FR-013**: Task model MUST have id (int, primary key, auto-increment), title (str), description (str, nullable), completed (bool, default=False), user_id (str, Foreign Key), created_at (datetime)
- **FR-014**: User model MUST reference the existing Better Auth user table for Foreign Key constraints

### Key Entities

- **Task**: Represents a todo item with properties like title, description, completion status, creation date, and associated user
- **User**: Represents a registered user from the frontend authentication system (referenced via foreign key)
- **JWT Token**: Represents the authentication token issued by the frontend for API access

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can perform all CRUD operations on their tasks with a success rate of 99%
- **SC-002**: JWT token verification completes in under 50ms for 95% of requests
- **SC-003**: The system correctly restricts users from accessing other users' tasks with 100% accuracy
- **SC-004**: API endpoints respond within 500ms for 95% of requests under normal load
- **SC-005**: The system handles database connection failures gracefully with appropriate error responses
- **SC-006**: CORS configuration allows frontend requests from http://localhost:3000 with 100% success rate
- **SC-007**: All API endpoints require valid authentication with 100% enforcement
- **SC-008**: Task completion toggle operations succeed with 99% success rate