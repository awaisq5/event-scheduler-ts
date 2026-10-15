# Event Scheduler

**Live demo:** https://awaisq5.github.io/event-scheduler-ts/

A small event planner written in TypeScript: sign up, then create, view, edit and delete events. Built as an exercise in my software development training to practise React with TypeScript, routing, protected pages and runtime validation with Zod.

## What it does

- **Accounts:** sign up and log in; the events pages are protected and redirect to the login page when nobody is signed in.
- **Events:** create an event with title, date, time, location and description; list them newest first; open one to edit or delete it.
- **Validation:** every event and user read from storage or entered in a form is checked with a Zod schema, so a malformed or tampered record is skipped instead of crashing the page.

## Running it

```bash
npm ci
npm run dev     # http://localhost:5173
npm test        # storage and validation tests
npm run lint
npm run build
```

## Project structure

```
src/schema/              Zod schemas and the types inferred from them
src/services/            localStorage persistence for users, sessions and events
src/api/eventApi.ts      the interface the pages use, so storage can be swapped for an HTTP API
src/pages/               home, sign-up, login, event list, event detail
src/components/          navbar, protected route, event form and card
```

## Limits

This is a front-end exercise. Everything, including accounts, lives in the browser's local storage, and passwords are stored there as typed. A real version would keep users and events on a server, hash passwords and use proper sessions; `eventApi.ts` is the seam where an HTTP client would go.
