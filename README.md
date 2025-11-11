# MedLink Monorepo

## Setup

1. Install dependencies:
   ```sh
   pnpm i
   ```
2. Run Prisma migrations:
   ```sh
   pnpm -C packages/db prisma migrate dev
   ```
3. Start API server:
   ```sh
   pnpm -C packages/api start:dev
   ```
4. Start web app:
   ```sh
   pnpm -C apps/web dev
   ```
5. Start mobile app:
   ```sh
   pnpm -C apps/mobile start
   ```
6. Start admin console:
   ```sh
   pnpm -C apps/admin dev
   ```

## Structure

- `apps/web`: Next.js web app
- `apps/mobile`: React Native mobile app
- `apps/admin`: Next.js admin console
- `packages/api`: NestJS backend API
- `packages/db`: Prisma schema and migrations
- `packages/ui`: Shared UI components
- `packages/config`: Shared config (ESLint, TS, Prettier)

## Tech Stack
- **Web**: Next.js + React Query
- **Mobile**: React Native (Expo) (skeleton included)
- **API**: NestJS (Node.js) + Prisma + PostgreSQL
- **DB**: PostgreSQL (Prisma ORM)
- **Auth**: JWT (access+refresh), OTP-ready endpoints
- **Storage**: S3-ready (stubs)
- **Search**: Elasticsearch/OpenSearch (stubbed)
- **Messaging**: Socket.IO (scaffold)

> This repo contains working endpoints for: auth, users, posts, comments, jobs, CME, verifications.
> Use this as your foundation and extend.

## Quick Start

### 1) Prereqs
- Node 18+ and pnpm
- PostgreSQL 13+

### 2) Install deps
```bash
pnpm i
```

### 3) Environment
Copy `.env.example` to `.env` files (root and api). Adjust DB URL.

### 4) DB & Prisma
```bash
pnpm -C packages/db prisma migrate dev
```

### 5) Start services
```bash
# API
pnpm -C packages/api start:dev

# Web
pnpm -C apps/web dev
```

Optional:
```bash
# Mobile
pnpm -C apps/mobile start
```
# medlink_starter
