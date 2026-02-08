# Tasks: FastAPI Backend for Todo Application

**Input**: Design documents from `/specs/[###-feature-name]/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create backend directory structure per implementation plan
- [x] T002 [P] Install and configure Python virtual environment
- [x] T003 [P] Create requirements.txt with FastAPI dependencies
- [x] T004 [P] Create requirements-dev.txt with development dependencies
- [x] T005 Create .env.example file with required environment variables

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [x] T006 [P] Create database connection module in backend/app/core/database.py
- [x] T007 [P] Create security module for JWT handling in backend/app/core/security.py
- [x] T008 Create configuration module in backend/app/core/config.py
- [x] T009 Create main application module in backend/app/main.py
- [x] T010 [P] Create Task model in backend/app/models/task.py
- [x] T011 [P] Create User reference model in backend/app/models/task.py
- [x] T012 [P] Create Task schemas in backend/app/schemas/task.py
- [x] T013 Configure CORS middleware in backend/app/main.py

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Secure Task Management (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to manage their tasks through the API, creating, reading, updating, and deleting personal tasks securely.

**Independent Test**: Authenticate with a JWT token and perform CRUD operations on tasks, verifying that only the authenticated user's tasks are accessible.

### Implementation for User Story 1

- [x] T014 [P] [US1] Create tasks API endpoints module in backend/app/api/v1/endpoints/tasks.py
- [x] T015 [US1] Implement GET /api/tasks endpoint to list user's tasks
- [x] T016 [US1] Implement POST /api/tasks endpoint to create new tasks
- [x] T017 [US1] Implement GET /api/tasks/{task_id} endpoint to retrieve specific task
- [x] T018 [US1] Implement PUT /api/tasks/{task_id} endpoint to update tasks
- [x] T019 [US1] Implement DELETE /api/tasks/{task_id} endpoint to delete tasks
- [x] T020 [US1] Implement PATCH /api/tasks/{task_id}/complete endpoint to toggle completion
- [x] T021 [US1] Add user_id extraction from JWT token to all task endpoints
- [x] T022 [US1] Add user isolation logic to ensure users can only access their own tasks
- [ ] T023 [US1] Test complete task management flow end-to-end

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - JWT Token Verification (Priority: P1)

**Goal**: Verify JWT tokens issued by the frontend to prevent unauthorized access to task data.

**Independent Test**: Make API requests with valid tokens, invalid tokens, and no tokens, verifying appropriate responses.

### Implementation for User Story 2

- [x] T024 [P] [US2] Create get_current_user dependency in backend/app/core/security.py
- [x] T025 [US2] Implement JWT token verification using BETTER_AUTH_SECRET
- [x] T026 [US2] Extract user_id from JWT token payload (sub field)
- [x] T027 [US2] Return 401 Unauthorized for invalid or missing JWT tokens
- [x] T028 [US2] Add authentication dependency to all task endpoints
- [ ] T029 [US2] Test authentication flow with valid and invalid tokens

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Task Completion Toggle (Priority: P2)

**Goal**: Allow authenticated users to mark tasks as complete or incomplete to track progress.

**Independent Test**: Authenticate and make PATCH requests to toggle task completion status.

### Implementation for User Story 3

- [x] T030 [P] [US3] Enhance PATCH /api/tasks/{task_id}/complete endpoint
- [x] T031 [US3] Add validation for completion status updates
- [x] T032 [US3] Ensure proper response format for completion toggling
- [ ] T033 [US3] Test task completion toggle functionality end-to-end

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T034 [P] Add proper error handling and HTTPException responses
- [ ] T035 [P] Add logging for API requests and database operations
- [ ] T036 [P] Add request/response validation with Pydantic models
- [ ] T037 [P] Add database session management and transaction handling
- [ ] T038 [P] Add health check endpoint in backend/app/main.py
- [ ] T039 [P] Add comprehensive API documentation
- [ ] T040 [P] Add input validation for all API endpoints
- [ ] T041 [P] Add rate limiting if needed
- [ ] T042 [P] Add database migration scripts using Alembic
- [ ] T043 Run quickstart.md validation and update documentation as needed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Required by US1 for authentication
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Builds on US1 functionality

### Within Each User Story

- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all parallelizable tasks for User Story 1 together:
Task: "Create tasks API endpoints module in backend/app/api/v1/endpoints/tasks.py"
Task: "Implement GET /api/tasks endpoint to list user's tasks"
Task: "Implement POST /api/tasks endpoint to create new tasks"
Task: "Implement GET /api/tasks/{task_id} endpoint to retrieve specific task"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence