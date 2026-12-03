# Project memory

## Product intent & audience

- Vite + React project; exact product purpose not yet evident from conversation.
- User communicates in Japanese; responses should be in Japanese.

## Brand personality & voice

- User benefits from clear, plain-language explanations of technical errors (causes + resolution), avoiding jargon-heavy replies.

## Visual design & UX direction

- No design, styling, or UI patterns established yet.

## Decisions, constraints & rationale

- A production build previously failed because Vite and its React plugin were missing/incompletely installed (folder present but contents partially missing).
- Resolution: reinstalled dependencies and reran the build successfully. No code changes were needed.
- Treat dependency installation issues as a known recurring risk for this project; verify package integrity if similar build errors reappear.

## Open questions & assumptions

- Product features, target audience, and app scope are still unknown.
- No `.bolt/prompt` instructions provided yet.
- Assumption: project is standard Vite + React scaffolding until more context is gathered.