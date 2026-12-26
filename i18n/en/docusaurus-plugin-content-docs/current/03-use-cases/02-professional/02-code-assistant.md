---
title: Code Assistant
description: Use the Code Assistant agent for requirements clarification, architecture design, code implementation, testing, and iterative modifications.
keywords: [Code Assistant, Project Development, Full-Stack Development, Code Generation, Architecture Design]
image: /img/use-cases/covers/cover-code-assistant.jpg
---

# Code Assistant

## Change a feature in an existing project

In DesireCore v10.0.228, first choose the project directory and execution environment for the Code Assistant, then describe the expected behavior, relevant files, and acceptance criteria. Ask it to check project conventions before proposing changes. File access and command execution depend on the Agent’s available tools, workspace permissions, and approval settings; ask it to list anything it could not access or did not actually run.

| Step | Details |
|-----------|----------------|
| When to use it | New business modules, bug fixes, test coverage, migration scripts, internal tool development |
| What to prepare | Requirements spec, accessible existing code, team standards, API contracts, database schema, and test commands (no production secrets or unnecessary real data) |
| Common difficulties | Code must follow existing architecture, edge cases need tests, changes must not break existing logic |
| What to delegate | Code Assistant reads context and standards first, then proposes design, writes code, adds tests, and runs verification |
| What to review | Engineer checks actual file diffs, executed test results, tests not run, and design decisions needing confirmation |

## Recommended Agent

**Code Assistant** — Suited for architecture design, code implementation, refactoring, test coverage, debugging, and deployment scripts.

## Teaching First: Teaching the Agent Your Tech Stack and Standards

> Start by teaching your tech stack, directory structure, code style, and test requirements. The next two conversations are fictional examples, not actual cards or saved memory records.

### Teach Rules

```
You: Let me teach you our team's tech stack and development standards:
     [Upload team-dev-guide.md]
     Key points:
     1. Backend: Python + FastAPI, database: PostgreSQL + SQLAlchemy (mandatory)
     2. Frontend: React + TypeScript + TailwindCSS (mandatory)
     3. Project structure: organize by feature module, not by technical layer
        e.g., modules/user/, modules/order/, each module has its own router, service, model (mandatory)
     4. Unified API response format: {"code": 0, "data": {}, "message": "ok"} (mandatory)
     5. All functions must have type annotations — Python type hints, frontend TypeScript strict mode (preference)

Code Assistant: I have drafted these team conventions for saving:
                Source: team-dev-guide.md + supplementary notes
                Type: Rule (Tech stack and development standards)
                Your requirements: 4 mandatory, 1 preference

                My understanding:
                Backend: FastAPI + PostgreSQL + SQLAlchemy. Frontend: React + TS +
                Tailwind. Project organized by feature modules (modules/xxx/), each
                containing router, service, model. Unified API response format
                {"code", "data", "message"}. Full type annotations throughout.

You: Confirmed. Please save these in the Agent’s applicable working conventions, with their source.
```

### Provide Examples

```
You: Here's our existing user module code structure. Follow this pattern for new features.
     [Paste modules/user/ directory: router.py, service.py, model.py examples]

Code Assistant: I have drafted a module structure example for saving:
                Router layer handles routing and parameter validation only. All business
                logic lives in the Service layer. Model layer uses SQLAlchemy declarative
                base. Services call each other through dependency injection.

You: Confirmed. Please save this example.
```

Confirmation in a conversation does not mean long-term memory was written. For future reuse, explicitly request saving and check the actual memory-write result, content, and scope. On the next task, ask which conventions were used and check whether they were actually referenced. If saved conventions conflict with the code, confirm the current project requirements first.

## Complete Conversation Example

This coupon system is fictional: files, code, test numbers, and the receipt are examples, not evidence of DesireCore running or verifying your repository. For a real project, choose a test environment, confirm the change scope, then check actual files and execution results.

```
You: I need to build a "coupon system" — create coupons, let users claim them,
     and redeem at checkout. Start with the architecture design.

Code Assistant: Got it. Let me design the architecture for the coupon system.

        Module Structure (following your project conventions)
        modules/coupon/
        ├── router.py      # API routes: create, claim, redeem, query
        ├── service.py     # Business logic: inventory control, rule validation
        ├── model.py       # Data models: Coupon, UserCoupon
        ├── schema.py      # Pydantic request/response models
        └── tests/
            ├── test_service.py
            └── test_router.py

        Database Design
        coupons table: id, name, type (fixed_amount/percentage/flat_off),
                       threshold, discount, total_qty, used_qty,
                       start_time, end_time, status
        user_coupons table: id, user_id, coupon_id, status (unused/
                           used/expired), received_at, used_at

        Core APIs
        POST   /api/coupons             Create coupon (admin)
        GET    /api/coupons             List coupons
        POST   /api/coupons/{id}/claim  User claims coupon
        POST   /api/coupons/verify      Redeem at checkout
        GET    /api/users/me/coupons    View my coupons

        Key Design Considerations
        1. Claim needs concurrency control; this example uses a database transaction and row lock, then tests for over-issuing
        2. Keep redemption consistent with order state; define compensation and idempotency after payment failure
        3. Expired coupons handled by scheduled batch job

        Shall I proceed with the code?

You: Design looks good. Start with the backend model and service.

Code Assistant: Generated the following files:

        modules/coupon/model.py (Data Models)
        - Coupon model: type enum, inventory fields, time range
        - UserCoupon model: links users to coupons, tracks status changes

        modules/coupon/service.py (Core Business Logic)
        - create_coupon(): create coupon with parameter validation
        - claim_coupon(): claim with SELECT FOR UPDATE to prevent over-issuing
        - verify_coupon(): redeem with rule checks (minimum spend threshold,
          validity period, already-used check)
        - expire_coupons(): batch expiration processing

        modules/coupon/schema.py (Request/Response Models)
        - CouponCreate, CouponResponse, ClaimResponse, VerifyRequest

        The example implementation uses these conventions (check the actual diff):
        ✓ FastAPI + SQLAlchemy
        ✓ Modular structure
        ✓ Full type annotations
        ✓ Unified response format {"code", "data", "message"}

        Want me to continue with the router and tests?

You: Yes, write the router and tests together.

Code Assistant: Generated:

        modules/coupon/router.py
        - 5 API endpoints with Pydantic parameter validation
        - CouponService injected via dependency injection
        - Unified exception handling

        modules/coupon/tests/test_service.py
        - test_create_coupon_success
        - test_claim_coupon_stock_limit (inventory boundary test)
        - test_verify_coupon_expired (expired coupon redemption test)
        - test_verify_coupon_threshold (minimum spend threshold test)
        Suppose there are 8 test cases (measure actual coverage separately with a coverage tool)

        modules/coupon/tests/test_router.py
        - API integration tests using TestClient
        Suppose there are 5 test cases

        Example output if the test command actually runs: 13 passed, 0 failed
        For real acceptance, check the command, directory, exit status, failures and skips.
        List tests not run or timed out separately; do not count them as passed.

        Example report (not an actual product receipt)
        Intended rules: FastAPI tech stack · Modular structure · Unified response format · Type annotations
        Intended example: User module code structure
        For a real report, include actual file diffs, test output, limitations, and open decisions.
```

## Key Steps

1. **Lock Down Requirement Boundaries** — Clarify user stories, API scope, data model, permission rules, and what NOT to do
2. **Read Existing Context** — Have the Code Assistant review the authorized directory structure, adjacent modules, test patterns, and team standards first; list inaccessible material
3. **Design Before Coding** — Confirm database tables, API contracts, service boundaries, error handling, and compatibility plans before writing code
4. **Implement in Small Steps** — Split into model, service, router, tests as reviewable small changes
5. **Run tests and fix failures** — Run agreed tests, lint, builds, or local startup in a test environment; check the command, directory, and exit status, and retain failures, skips, timeouts, and items not run

## Final Deliverable

Deliver reviewable actual file diffs, dependency and migration notes, test commands and results, and known limitations, typically covering data models, business logic, API routes, and test cases. Writing test files does not mean tests passed; one passing test run does not prove every environment works. Complete the project’s required reviews, tests, and security checks separately before merging or deploying.

## DesireCore Capabilities Used

- **Local File System Read/Write**: Read project structure and modify files in authorized workspaces; check actual file diffs with the project’s Git when needed
- **Command Execution & Test Verification**: Run tests, builds, and lint according to available command tools and approval settings; check actual output and completion status
- **AgentFS Memory**: Explicitly save and check reusable team tech stack, directory structure, code style, and test commands; confirm durable writes and actual later retrieval separately

:::tip Best Practices
- Teach the Code Assistant your tech stack and project structure first; check saved content and its use in real tasks
- When developing new features, have it do architecture design first, confirm, then write code — avoids costly rework from going in the wrong direction
- For unfamiliar tech (e.g., WebSocket, message queues), describe the business requirement and ask the Code Assistant to compare approaches, risks, and dependencies; confirm a choice before implementation
- When multiple features are developed in parallel, first clarify priorities, dependencies, and each task’s allowed changes to avoid overwriting one another; review changes separately
- Don't ask it to "build the entire project at once." Real development works better with small commits, test verification, and code review
:::
