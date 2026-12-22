# Member Portal

An Angular member self-service application for managing coverage information,
claims, benefits, secure messages, and account activity.

This is an independent clean-room project. It contains no proprietary code,
branding, credentials, internal endpoints, production data, or protected
information.

## Current capabilities

- responsive member dashboard and route-based navigation
- household coverage workspace with member selection
- front/back digital ID card with copy and print actions
- persisted coverage preferences using safe browser storage
- prior-authorization workspace with status filters and attention states
- authorization detail timelines, decision targets, and next-step guidance
- provider directory with network, specialty, availability, telehealth, and language filters
- provider profiles with office, accessibility, and network information
- saved providers persisted locally across sessions
- appointment workspace with member, status, and keyword filters
- appointment detail workflow with visit confirmation and persisted preparation checklist
- support for office, video, and lab visit experiences
- medication workspace with household, status, and keyword filters
- refill timing, renewal warnings, browser-persisted reminders, and refill requests
- appeals and grievances workspace with search, status filters, and attention states
- support-case detail timelines, resolution targets, and related-document navigation
- validated three-step case submission with autosaved browser drafts and confirmation receipts
- document center with category, household, unread, saved, and keyword filters
- locally persisted document read and saved states
- claims, messages, and benefits overview
- claims workspace with status filters and financial summaries
- claim search and individual claim cost details
- benefits workspace with deductible and out-of-pocket tracking
- typed shared data service for member, coverage, claim, and benefit information
- secure inbox with unread tracking, search, and folder filters
- message details with mark-as-read behavior
- local compose and sent-message workflow using synthetic data
- recent account activity
- expandable member information
- component tests for dashboard content and interactions

## Architecture

- Angular 20 with TypeScript
- traditional `NgModule` application structure
- SCSS component styling
- Angular Router with dashboard, coverage, claims, authorizations, provider directory, appointments, medications, support cases, documents, benefits, and secure-message routes
- feature modules for prior authorizations, provider directory, appointments, medications, appeals and grievances, and documents
- route-level lazy loading for support cases and document-center workflows
- reusable status badges with semantic visual states
- centralized typed feature models and data access service
- Jasmine and Karma component tests

## Requirements

- Node.js 20.9 or later within the Node 20 release line
- npm 10+

The repository includes `.nvmrc` with Node `20.20.2`, which is compatible with
Angular 20.3.

## Run locally

```powershell
npm ci
npm start
```

Open `http://localhost:4200`.

## Build and test

```powershell
npm run build
npm run test:ci
```

## License

MIT
