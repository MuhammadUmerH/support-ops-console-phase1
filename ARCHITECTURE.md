# Support Operations Console Architecture

Full Stack Engineer (AI-First) Assessment

Author: Muhammad Umer

## System Overview

The Support Operations Console is a full-stack application designed to assist customer support teams handling e-commerce requests.

The system combines an AI agent with a human review workflow.

Instead of allowing the AI to perform every action autonomously, the application enforces business rules in backend code and routes risky operations through a reviewer approval process.

The application consists of:

- React + TypeScript frontend
- Express + TypeScript backend
- PostgreSQL database using Prisma ORM
- AI agent using OpenRouter (OpenAI-compatible API)
- Tool-calling architecture
- Human review workflow

## Agent Boundary

The AI agent is responsible for understanding customer requests and selecting the appropriate backend tool.

The agent may:

- Read customer conversations
- Retrieve order information
- Retrieve customer information
- Suggest refunds
- Suggest cancellations
- Create escalations

The AI agent is **not allowed** to perform irreversible business operations directly.

Operations requiring human approval include:

- Refund approval
- Order cancellation approval
- Escalation approval

These restrictions are enforced in backend application code rather than relying solely on prompts.

This ensures that even if the language model produces an unsafe response, protected actions cannot bypass the business rules.

## Tool Design

The AI agent does not communicate directly with the database.

Instead, it interacts with the application through a controlled set of backend tools.

Each tool exposes a single business capability.

Examples include:

- Find Order
- Find Customer
- Request Refund
- Cancel Order
- Create Escalation

The tools are registered in a centralized Tool Registry.

When the LLM receives a customer request, it decides whether a tool should be called.

If a tool is selected:

1. The backend locates the tool from the registry.
2. The tool validates its input.
3. The tool performs the business operation.
4. The tool returns structured JSON.
5. The JSON result is provided back to the LLM.
6. The LLM generates the final response.

This design keeps the language model separate from the application's business logic.

The LLM determines **what** should happen, while the backend determines **whether** the action is actually allowed.

## Guardrails

Business rules are enforced in backend application code rather than through prompt engineering.

Examples include:

- Prevent duplicate refunds.
- Prevent duplicate escalation approval.
- Prevent cancellation of shipped orders.
- Prevent invalid refund amounts.
- Reject operations on missing resources.

These rules execute before any database modification.

Even if the LLM attempts an invalid operation, the backend rejects the request.

This approach ensures that the AI cannot bypass business constraints.

## Concurrency Safety

The application protects approval workflows using database transactions.

When a reviewer approves an escalation, the backend performs an atomic update inside a Prisma transaction.

The update succeeds only if the escalation status is still PENDING.

If another reviewer approves the same escalation simultaneously, the second transaction updates zero rows and safely returns an error.

This guarantees that an escalation can only be approved once.

The same architectural approach can be extended to refunds and other financial operations.

## Failure Handling

The application validates requests before performing business operations.

Examples include:

- Missing conversations
- Missing orders
- Missing escalations
- Already approved escalations
- Invalid tool selection
- Unknown customer requests

Application errors are converted into structured HTTP responses using centralized error handling.

This keeps the frontend consistent while providing meaningful feedback to reviewers.

## Build vs Buy

For this assessment, the application was intentionally implemented using a lightweight architecture to keep the project focused and understandable.

### Current Implementation

- Express for the REST API
- Prisma ORM for database access
- PostgreSQL as the primary database
- React + React Query for the frontend
- OpenRouter (OpenAI-compatible API) for the AI agent
- Prisma transactions for concurrency protection

### Production Improvements

For a production-scale system, I would replace or extend several components:

- **Queues:** BullMQ or RabbitMQ to process AI jobs and long-running operations asynchronously.
- **Observability:** OpenTelemetry, Sentry, and structured logging with request tracing.
- **Caching:** Redis for frequently accessed customer and order information.
- **Authentication:** JWT or OAuth with role-based authorization.
- **Monitoring:** Prometheus and Grafana for metrics and dashboards.
- **Containerization:** Docker with Kubernetes for scalable deployments.
- **CI/CD:** GitHub Actions for automated testing and deployments.

The architecture intentionally separates business logic from the AI layer so these production services can be introduced without major architectural changes.

## Design Decisions

### 1. Tool-Calling Architecture

Alternative Considered:
Embedding all business logic directly inside prompts.

Reason Rejected:
Prompt-only systems cannot reliably enforce business rules or guarantee safe execution.

Chosen Approach:
The LLM selects backend tools while all business logic remains inside the application.

---

### 2. Human Approval Workflow

Alternative Considered:
Allowing the AI to automatically approve refunds and cancellations.

Reason Rejected:
The assessment prioritizes safety over automation.

Chosen Approach:
High-risk actions require reviewer approval before execution.

---

### 3. Transaction-Based Concurrency

Alternative Considered:
Checking the escalation status before updating it.

Reason Rejected:
Two concurrent requests could both pass the check.

Chosen Approach:
Atomic database updates inside Prisma transactions ensure only one approval succeeds.

## Traceability

The application records enough information to reconstruct important support actions.

Stored information includes:

- Customer conversations
- Messages
- Escalations
- Reviewer decisions
- Audit logs
- Tool execution outcomes

This allows reviewers to inspect the database and understand how a request progressed through the system.

## Future Improvements

Possible enhancements include:

- Multi-step agent loops supporting multiple tool calls within a single request.
- Streaming AI responses to the frontend.
- AI-generated reviewer summaries.
- Automatic fraud detection before approving refunds.
- Real-time dashboard updates using WebSockets.
- Full event sourcing for complete audit history.
- Distributed task processing using background workers.

These improvements can be added without major architectural changes because the current design separates the AI layer, business logic, and data access.

## Conclusion

The project was designed around a safety-first architecture.

The AI agent assists customer support by understanding requests and selecting backend tools, while critical business decisions remain protected by backend guardrails and human approval workflows.

This approach satisfies the assessment's primary goals:

- AI-assisted automation
- Safe business rule enforcement
- Concurrency protection
- Human-in-the-loop review
- Clear traceability
