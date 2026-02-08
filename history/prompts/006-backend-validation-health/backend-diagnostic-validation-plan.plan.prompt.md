---
id: 1
title: backend-diag-validation-plan
stage: plan
date: 2026-02-08
surface: agent
model: Qwen
feature: backend-validation-health
branch: 006-backend-validation-health
user: WELCOME DEKVER WORLD
command: /sp.plan
labels: ["plan", "backend", "diagnostic", "validation", "health"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - C:\\Users\\WELCOME DEKVER WORLD\\OneDrive\\Desktop\\mytodoweb\\specs\\006-backend-validation-health\\plan.md
  - C:\\Users\\WELCOME DEKVER WORLD\\OneDrive\\Desktop\\mytodoweb\\specs\\006-backend-validation-health\\research.md
  - C:\\Users\\WELCOME DEKVER WORLD\\OneDrive\\Desktop\\mytodoweb\\specs\\006-backend-validation-health\\data-model.md
  - C:\\Users\\WELCOME DEKVER WORLD\\OneDrive\\Desktop\\mytodoweb\\specs\\006-backend-validation-health\\quickstart.md
  - C:\\Users\\WELCOME DEKVER WORLD\\OneDrive\\Desktop\\mytodoweb\\specs\\006-backend-validation-health\\contracts\\diagnostic-api-contract.md
tests:
  - specs\\006-backend-validation-health\\research.md
  - specs\\006-backend-validation-health\\data-model.md
---

## Prompt

```
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

1. **Setup**: Run `.specify/scripts/powershell/setup-plan.ps1 -Json` from repo root and parse FEATURE_DIR and AVAILABLE_DOCS list. All paths must be absolute. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load context**: Read FEATURE_DIR and extract:
   - **Required**: plan.md (tech stack, libraries, structure), spec.md (user stories with priorities)
   - **Optional**: data-model.md (entities), contracts/ (API endpoints), research.md (decisions), quickstart.md (test scenarios)
   - Note: Not all projects have all documents. Generate tasks based on what's available.

3. **Execute plan workflow**: Follow the structure in plan.md template to:
   - Fill Technical Context (mark unknowns as "NEEDS CLARIFICATION")
   - Fill Constitution Check section from constitution
   - Evaluate gates (ERROR if violations unjustified)
   - Phase 0: Generate research.md (resolve all NEEDS CLARIFICATION)
   - Phase 1: Generate data-model.md, contracts/, quickstart.md
   - Phase 1: Update agent context by running the agent script
   - Re-evaluate Constitution Check post-design

4. **Stop and report**: Command ends after Phase 2 planning. Report branch, plan path, and generated artifacts.

Context for plan generation: 

The plan.md should be immediately actionable - each phase and task should be specific enough that an LLM can implement it without additional context.

## Research Summary

I've successfully completed the planning phase for the Backend Diagnostic and Validation feature. Here's what was accomplished:

1. Created a comprehensive implementation plan (plan.md) outlining the approach for diagnosing and validating the backend
2. Researched and documented the current state of the backend, resolving all "NEEDS CLARIFICATION" items
3. Defined the data model for diagnostic results and validation checks
4. Created a quickstart guide for running the diagnostic tools
5. Specified API contracts for the diagnostic endpoints

The plan focuses on:
- Environment audit to verify configuration
- Dry run to check for startup errors
- Manual endpoint testing to validate functionality
- Relationship verification to ensure data isolation
- Log analysis to identify hidden issues

All required documents have been created and the implementation is ready to move to the task breakdown phase.