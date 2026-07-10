# Support Operations Console

Full Stack Engineer (AI-First) Assessment

A full-stack AI-powered customer support platform built with React, Express, PostgreSQL, Prisma, and an OpenAI-compatible tool-calling agent.

The system combines an AI assistant with a human review workflow to safely process customer support requests such as refunds, cancellations, and delivery inquiries.

## Features

### AI Agent

- AI-powered support assistant
- Tool-calling architecture
- OpenRouter (OpenAI-compatible API)
- Backend guardrails
- Human approval workflow

### Customer Support Dashboard

- Dashboard overview
- Conversations
- Conversation details
- Customer profiles
- Orders
- Escalation queue
- Escalation review
- Approve / Reject actions

### Backend

- Express + TypeScript
- Prisma ORM
- PostgreSQL
- REST API
- Transaction-based concurrency protection
- Audit logging

### Frontend

- React
- TypeScript
- React Query
- React Router
- Tailwind CSS

## Tech Stack

### Frontend

- React
- TypeScript
- React Router
- React Query
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM

### Database

- PostgreSQL

### AI

- OpenRouter
- OpenAI Compatible SDK
- Tool Calling

## Project Structure

```text
support-ops-console-phase1/

├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   └── api/
│
├── backend/
│   ├── src/
│   ├── ai/
│   ├── modules/
│   ├── middleware/
│   ├── prisma/
│   └── config/
│
├── README.md
└── ARCHITECTURE.md
```

## Installation

Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY>
```

Install backend dependencies

```bash
cd backend

npm install
```

Install frontend dependencies

```bash
cd ../frontend

npm install
```

## Environment Variables

Backend `.env`

```env
DATABASE_URL=

OPENAI_API_KEY=
```

## Database Setup

Generate Prisma Client

```bash
npx prisma generate
```

Run migrations

```bash
npx prisma migrate dev
```

Seed the database

```bash
npm run seed
```

## Running the Application

Backend

```bash
cd backend

npm run dev
```

Frontend

```bash
cd frontend

npm run dev
```

## AI Workflow

```text
Customer Request

↓

OpenRouter LLM

↓

Function Call Decision

↓

Backend Tool

↓

Database

↓

Tool Result

↓

LLM Response

↓

Support Dashboard
```

## Concurrency Protection

The application prevents duplicate approval of escalations using atomic database updates inside Prisma transactions.

If two reviewers approve the same escalation simultaneously:

- One approval succeeds.
- The second request safely fails.
- The UI remains consistent.

This satisfies the concurrency requirement of the assessment.

## Guardrails

Business rules are enforced in backend code.

Examples include:

- Prevent duplicate approvals
- Prevent duplicate refunds
- Prevent cancellation of shipped orders
- Validate requested operations
- Reject invalid resources

These checks execute independently of the AI model.

## API Overview

### Conversations

```http
GET /api/conversations

GET /api/conversations/:id
```

### Messages

```http
GET /api/messages/:conversationId

POST /api/messages
```

### Escalations

```http
GET /api/escalations

GET /api/escalations/pending

GET /api/escalations/:id

POST /api/escalations

POST /api/escalations/:id/approve

POST /api/escalations/:id/reject
```

### AI

```http
POST /api/ai/chat
```

## Future Improvements

- Multi-step tool-calling loops
- Streaming AI responses
- WebSocket updates
- Background job queues
- Redis caching
- Authentication
- Role-based authorization
- Metrics and observability

## License

This project was created as part of a Full Stack Engineer (AI-First) technical assessment.
