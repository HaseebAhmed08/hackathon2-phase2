# Tasks: Backend Diagnostic and Validation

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

- [x] T001 Create diagnostic tools directory structure per implementation plan
- [x] T002 [P] Install and configure diagnostic dependencies from requirements.txt
- [x] T003 Create .env validation script in backend/scripts/validate_env.py
- [x] T004 Create diagnostic runner script in backend/scripts/diagnostic_runner.py
- [x] T005 Set up diagnostic configuration in backend/app/core/diagnostics.py

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [x] T006 [P] Create environment audit module in backend/scripts/env_audit.py
- [x] T007 [P] Create database connection test module in backend/scripts/db_test.py
- [x] T008 Create startup log monitoring module in backend/scripts/log_monitor.py
- [x] T009 Create endpoint testing framework in backend/tests/endpoint_tests.py
- [x] T010 [P] Create user relationship verification module in backend/scripts/user_relation_check.py
- [x] T011 [P] Create log analysis module in backend/scripts/log_analysis.py
- [x] T012 Create diagnostic reporting module in backend/scripts/reporting.py

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Environment Audit (Priority: P1) 🎯 MVP

**Goal**: Verify that all required environment variables and dependencies are properly configured for the backend to function correctly.

**Independent Test**: Can run the environment audit script and verify that all required environment variables are set and all dependencies are installed correctly.

### Implementation for User Story 1

- [x] T013 [P] [US1] Create .env file validator in backend/scripts/env_validator.py
- [x] T014 [US1] Implement dependency checker in backend/scripts/dependency_checker.py
- [x] T015 [US1] Create environment audit runner in backend/scripts/env_audit_runner.py
- [x] T016 [US1] Add validation for DATABASE_URL in environment
- [x] T017 [US1] Add validation for BETTER_AUTH_SECRET in environment
- [x] T018 [US1] Test environment audit functionality end-to-end

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Database Connection Test (Priority: P1)

**Goal**: Verify that the backend can successfully connect to the Neon database and that all required tables exist with correct relationships.

**Independent Test**: Can run the database connection test and verify that the connection is stable and all required tables exist with correct schema.

### Implementation for User Story 2

- [x] T019 [P] [US2] Create database connectivity checker in backend/scripts/db_connectivity.py
- [x] T020 [US2] Implement table existence verification in backend/scripts/table_checker.py
- [x] T021 [US2] Add schema validation for User and Task tables
- [x] T022 [US2] Test database connection under various conditions
- [x] T023 [US2] Create database integrity report generator
- [x] T024 [US2] Test database connection functionality end-to-end

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Startup and Log Monitoring (Priority: P2)

**Goal**: Execute the backend server and monitor startup logs for any SQLModel or Connection errors.

**Independent Test**: Can start the backend server and monitor logs to ensure no errors occur during startup.

### Implementation for User Story 3

- [x] T025 [P] [US3] Create startup log monitoring tool in backend/scripts/startup_monitor.py
- [x] T026 [US3] Implement SQLModel error detection in logs
- [x] T027 [US3] Implement Connection error detection in logs
- [x] T028 [US3] Add log parsing and analysis functionality
- [x] T029 [US3] Create startup error reporting mechanism
- [x] T030 [US3] Test startup monitoring functionality end-to-end

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: User Story 4 - Manual Endpoint Testing (Priority: P2)

**Goal**: Use diagnostic tools to hit each endpoint and verify functionality: GET /api/tasks (with and without JWT), POST /api/tasks (to check data persistence), PATCH /api/tasks/{id}/complete (to check logic).

**Independent Test**: Can run endpoint tests and verify that all endpoints respond correctly with appropriate status codes.

### Implementation for User Story 4

- [x] T031 [P] [US4] Create endpoint testing framework in backend/tests/api_endpoint_tests.py
- [x] T032 [US4] Implement GET /api/tasks test with valid JWT
- [x] T033 [US4] Implement GET /api/tasks test without JWT (should return 401)
- [x] T034 [US4] Implement POST /api/tasks test for data persistence
- [x] T035 [US4] Implement PATCH /api/tasks/{id}/complete test for logic
- [x] T036 [US4] Test all endpoint functionality end-to-end

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: User Story 5 - Relationship Verification (Priority: P2)

**Goal**: Verify that tasks are correctly linked to the user_id from the Better Auth token, ensuring proper user isolation.

**Independent Test**: Can verify that tasks are properly associated with the correct user_id from JWT tokens and that users cannot access other users' tasks.

### Implementation for User Story 5

- [x] T037 [P] [US5] Create user-task relationship verifier in backend/scripts/relation_verifier.py
- [x] T038 [US5] Implement JWT token user_id extraction verification
- [x] T039 [US5] Add user isolation validation tests
- [x] T040 [US5] Create cross-user access prevention verification
- [x] T041 [US5] Test relationship verification functionality end-to-end

**Checkpoint**: All user stories should now be independently functional

---

## Phase 8: User Story 6 - Log Analysis (Priority: P3)

**Goal**: Analyze application logs to identify hidden tracebacks, performance bottlenecks, and other potential issues.

**Independent Test**: Can run log analysis tools and identify any hidden errors or performance issues in the application logs.

### Implementation for User Story 6

- [x] T042 [P] [US6] Create log analysis tool in backend/scripts/advanced_log_analyzer.py
- [x] T043 [US6] Implement traceback detection in logs
- [x] T044 [US6] Add performance bottleneck identification
- [x] T045 [US6] Create log pattern recognition for common issues
- [x] T046 [US6] Test log analysis functionality end-to-end

**Checkpoint**: All user stories should now be independently functional

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T047 [P] Create comprehensive diagnostic report generator
- [x] T048 [P] Add automated scheduling for diagnostic runs
- [x] T049 [P] Create dashboard for diagnostic results visualization
- [x] T050 [P] Add alerting for critical diagnostic failures
- [x] T051 [P] Create diagnostic result archival system
- [x] T052 [P] Add performance metrics collection
- [x] T053 [P] Create diagnostic configuration management
- [x] T054 Run quickstart.md validation and update documentation as needed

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
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - May depend on US1 for environment validation
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Builds on US2 for database functionality
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - Builds on US2 for database functionality
- **User Story 5 (P2)**: Can start after Foundational (Phase 2) - Builds on US2 and US4 for data validation
- **User Story 6 (P3)**: Can start after Foundational (Phase 2) - May analyze logs from other stories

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
Task: "Create .env file validator in backend/scripts/env_validator.py"
Task: "Implement dependency checker in backend/scripts/dependency_checker.py"
Task: "Create environment audit runner in backend/scripts/env_audit_runner.py"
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
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Add User Story 6 → Test independently → Deploy/Demo
8. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
   - Developer E: User Story 5
   - Developer F: User Story 6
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