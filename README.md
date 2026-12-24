# EWU Innovators — Backend API

A modular, production-grade RESTful backend for the **EWU Innovators Digital Platform**, built with **NestJS (ESM)**, **Prisma 7**, **PostgreSQL**, **Better Auth**, and **Cloudinary**.

## About & Purpose

**EWU Innovators** is the official digital hub for the East West University innovation and engineering community. This backend powers the platform's core operations with the following goals:

- **Member Portfolios & Showcase:** Enable members to maintain public/private developer profiles and showcase their personal software or hardware projects.
- **Team & Collaboration Management:** Organize specialized technical squads (e.g., Web Development, Robotics, Cyber Security) with scoped leadership (`LEAD` / `MEMBER`) permissions.
- **Content & Achievements Hub:** Provide a moderated publishing pipeline for club announcements, technical articles, competition awards, and flagship team projects.
- **Security-First Operations:** Enforce live database role verification and strict ownership boundaries across all administrative and member actions.

> **Documentation:**
> - [Module & Logic Documentation (PDF)](./docs/project-documentation.pdf)

---

## Key Features & Architecture

- **Modular Monolith (NestJS + Strict ESM):** Clean separation of concerns across `User`, `Profile`, `Team`, `Project`, `Post`, `Achievement`, `Cloudinary`, and `Upload` modules.
- **Authentication (Better Auth):** Session-based authentication with `prismaAdapter`, custom database hooks for default role assignment and automatic profile creation, and configurable cookie attributes (`sameSite`, `httpOnly`, `secure`).
- **Live-Database RBAC (`RolesGuard`):** Verifies user roles directly against PostgreSQL on every protected request to prevent stale session cookie privilege escalation.
- **Team-Scoped Authorization (`TeamLeadOrAdminGuard`):** Grants global access to `SUPER_ADMIN` / `ADMIN` while scoping `TeamPosition.LEAD` permissions strictly to their assigned team.
- **Content Moderation Workflow:** Multi-stage `PENDING` → `PUBLISHED` / `REJECTED` (with `reasonForRejection`) workflow for `Post` and `Achievement` modules, plus creator-only edit protection.
- **Type-Safe Validation:** Strict `Zod` schemas (`StandardSchemaValidationPipe`) across all incoming DTOs and query parameters.
- **Media Streaming Pipeline:** Native Node.js `node:stream` (`Readable.from`) piped directly to **Cloudinary** with domain-partitioned folders (`users`, `posts`, `banners`, `projects`, `achievements`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | NestJS (TypeScript, ESM) |
| **ORM & Database** | Prisma 7 + PostgreSQL (Supabase) |
| **Authentication** | Better Auth (`@thallesp/nestjs-better-auth`) |
| **Validation** | Zod |
| **Media Storage** | Cloudinary + Multer |
| **Linter & Testing** | Oxlint (`--type-aware`), Vitest / Supertest, Postman |

---

## Architecture & Diagrams

### System Design
![EWU Innovators System Design](./docs/system-design.svg)

### Database ERD
![EWU Innovators Database ERD](./docs/erd.svg)

### RBAC Flow
![EWU Innovators RBAC Flow](./docs/rbac.svg)

### Invite-Only Sign-Up Flow
![EWU Innovators Sign-Up Flow](./docs/sign-up-flow.svg)

---

## Project Structure

```text
src/
├── common/
│   ├── decorators/
│   │   └── roles/                 # @Roles() decorator
│   ├── guards/
│   │   ├── roles/                 # RolesGuard (live DB verification)
│   │   └── team-lead-or-admin/    # TeamLeadOrAdminGuard (team-scoped RBAC)
│   └── interceptors/
│       └── response/              # Global ResponseInterceptor
├── generated/
│   └── prisma/                    # Prisma 7 generated client & enums
├── lib/
│   ├── auth.ts                    # Better Auth configuration & DB hooks
│   └── prisma.ts                  # Prisma Client instance
├── modules/
│   ├── achievement/               # Club/team achievements & flagship projects
│   ├── cloudinary/                # Global Cloudinary provider & stream service
│   ├── post/                      # News, articles & moderation workflow
│   ├── prisma/                    # Global PrismaModule & PrismaService
│   ├── profile/                   # Member public/private portfolios
│   ├── project/                   # Personal member projects
│   ├── role/                      # Role lookup service
│   ├── team/                      # Teams & TeamMembership management
│   ├── upload/                    # Image upload endpoints
│   └── user/                      # User management & defensive admin actions
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts
```

---

## Getting Started

### 1. Clone & Install
```bash
git clone <repository-url>
cd ewu-innovators-server
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory:

```env
# Database (Prisma 7)
DATABASE_URL="postgresql://user:password@host:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://user:password@host:5432/postgres"

# Better Auth
BETTER_AUTH_SECRET="your_secure_random_secret"
BETTER_AUTH_URL="http://localhost:5000"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

### 3. Database Setup & Seeding
```bash
npx prisma migrate deploy
npx prisma generate
npx tsx prisma/seed.ts
```

### 4. Run the Application
```bash
# Development
npm run start:dev

# Production build & run
npm run build
npm run start:prod
```

---

## API Overview (Prefix: `/api/v1`)

| Module | Base Route | Highlights |
| :--- | :--- | :--- |
| **Auth** | `/api/v1/auth/*` | Sign-up, sign-in, sign-out, session management (Better Auth) |
| **Users** | `/api/v1/users` | Admin user listing, role/status updates, self-action protections |
| **Profiles** | `/api/v1/profiles` | Public portfolio by `:username`, authenticated `/me` updates |
| **Teams** | `/api/v1/teams` | Team CRUD, member assignment, position updates (`LEAD` / `MEMBER`) |
| **Projects** | `/api/v1/projects` | Personal member projects, featured toggle, soft-guarded viewing |
| **Posts** | `/api/v1/posts` | Published feed, creator-only edit, admin approve/reject/delete |
| **Achievements** | `/api/v1/achievements` | `?type=ACHIEVEMENT\|PROJECT` filtering, moderation & team showcase |
| **Upload** | `/api/v1/upload` | Role-protected endpoints for `user-image`, `post-image`, `banner-image`, `project-image`, `achievement-image` |

---

## Scripts

```bash
npm run build       # Compile NestJS project
npm run lint        # Run Oxlint with type-aware rules
npm run test        # Run unit tests
npm run test:e2e    # Run end-to-end tests
```
