# PixelForge Nexus — Enterprise Dashboard

> A secure, role-based enterprise dashboard built for **Creative SkillZ LLC**, a game development studio. Developed as part of a Secure Development Lifecycle (SDL) Full-Stack Assignment.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
  - [Building for Production](#building-for-production)
- [Test Credentials](#test-credentials)
- [Role-Based Access Control (RBAC)](#role-based-access-control-rbac)
- [Pages & Routes](#pages--routes)
  - [Core Application Pages](#core-application-pages)
  - [Academic / SDL Pages](#academic--sdl-pages)
- [Security Features](#security-features)
- [Document Management](#document-management)
- [Cross-Tab Synchronization](#cross-tab-synchronization)
- [Components](#components)
- [Mock Data](#mock-data)
- [Scripts](#scripts)
- [Configuration Files](#configuration-files)
- [License](#license)

---

## Overview

**PixelForge Nexus** is a single-page application (SPA) that serves as an internal operations console for a game development studio. It provides project management, user administration, audit logging, document management, and comprehensive academic pages covering the Secure Development Lifecycle (SDL).

The application enforces strict **Role-Based Access Control (RBAC)** with three roles — Administrator, Project Lead, and Developer — each with distinct permissions governing what data they can view and what actions they can perform.

---

## Features

- **Authentication & Login** — Credential-based login with simulated bcrypt password hashing and MFA (TOTP) support.
- **Role-Based Access Control** — Three distinct roles (Admin, Lead, Developer) with granular permission enforcement.
- **Dashboard** — Overview of projects, statistics cards, and quick navigation; content filtered by role.
- **Project Management** — View, create, and manage projects; role-based visibility (admin sees all, lead/developer see only assigned projects).
- **User Management** — Admin-only page for viewing, editing roles, and managing team members.
- **Document Upload & Download** — Leads can upload documents to projects; all authorized users can download; documents persist across sessions via localStorage.
- **Document Deletion** — Users with edit permissions can delete documents (with confirmation dialog and audit logging).
- **Audit Logging** — Comprehensive audit trail tracking all sensitive operations (logins, role changes, document actions, unauthorized attempts).
- **Settings Page** — User profile, notification preferences, and security settings.
- **Cross-Tab Sync** — Documents and auth state persist and synchronize across multiple browser tabs in real time.
- **Logout** — Visible logout button in the navbar with session cleanup.
- **Academic SDL Pages** — Four dedicated pages covering System Modelling, Security Testing, Threat Modelling, and Legal & Ethical considerations.
- **Responsive UI** — Built with Tailwind CSS for a clean, modern, responsive interface.
- **Protected Routes** — All routes (except login) require authentication; unauthenticated users are redirected to the login page.

---

## Tech Stack

| Technology       | Purpose                          | Version  |
| ---------------- | -------------------------------- | -------- |
| React            | UI library                       | ^18.3.1  |
| TypeScript       | Type-safe JavaScript             | ^5.5.4   |
| Vite             | Build tool & dev server          | ^5.4.1   |
| React Router DOM | Client-side routing              | ^6.26.2  |
| Tailwind CSS     | Utility-first CSS framework      | ^3.4.10  |
| PostCSS          | CSS processing                   | ^8.4.41  |
| Autoprefixer     | CSS vendor prefixing             | ^10.4.20 |

---

## Project Structure

```
FullStack_Assignment/
├── index.html                  # HTML entry point
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript config (root)
├── tsconfig.app.json           # TypeScript config (app)
├── tsconfig.node.json          # TypeScript config (node/vite)
├── vite.config.ts              # Vite configuration
├── tailwind.config.cjs         # Tailwind CSS configuration
├── postcss.config.cjs          # PostCSS configuration
├── dist/                       # Production build output
├── src/
│   ├── main.tsx                # React root & BrowserRouter setup
│   ├── App.tsx                 # Main application file (~4700 lines)
│   │                             Contains all pages, context provider,
│   │                             routing, and business logic
│   ├── index.css               # Global styles & Tailwind directives
│   ├── vite-env.d.ts           # Vite type declarations
│   ├── data/
│   │   └── mock.ts             # Mock data (projects, users, roles)
│   └── components/
│       ├── ConfirmationBody.tsx # Confirmation dialog body
│       ├── DashboardLayout.tsx  # Dashboard page layout wrapper
│       ├── Modal.tsx            # Reusable modal component
│       ├── Navbar.tsx           # Top navigation bar
│       ├── ProjectCard.tsx      # Project card component
│       ├── ProjectTable.tsx     # Project table component
│       ├── RoleGuard.tsx        # Role-based UI guard component
│       ├── SectionHeader.tsx    # Page section header
│       ├── Sidebar.tsx          # Side navigation bar
│       ├── StatusBadge.tsx      # Project status badge
│       ├── Tooltip.tsx          # Tooltip component
│       ├── UserTable.tsx        # User management table
│       └── WarningBanner.tsx    # Warning/error banner component
└── README.md                   # This file
```

---

## Getting Started

### Prerequisites

- **Node.js** — v18 or later recommended
- **npm** — v9 or later (comes with Node.js)

### Installation

1. **Clone the repository** (or navigate to the project folder):

   ```bash
   cd FullStack_Assignment
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm run dev
```

The app will be available at **http://localhost:5173** (default Vite port).

### Building for Production

Generate an optimized production build:

```bash
npm run build
```

The output will be placed in the `dist/` directory. You can preview the production build locally:

```bash
npm run preview
```

---

## Test Credentials

Use these accounts to log in and explore different role perspectives:

| Role        | Email              | Password    |
| ----------- | ------------------ | ----------- |
| **Admin**   | avery@company.io   | Admin123!   |
| **Lead**    | rohit@company.io   | Lead123!    |
| **Developer** | priya@company.io | Dev123!     |

> Additional accounts: `liam@company.io` (Developer, `Dev123!`), `nina@company.io` (Lead, `Lead123!`)

---

## Role-Based Access Control (RBAC)

The application implements three roles with distinct permissions:

### Administrator (`admin`)

- **Projects**: Can view **all** projects regardless of assignment.
- **Users**: Full access to user management (view, edit roles, manage team).
- **Documents**: Can view and download documents but **cannot upload**.
- **Audit Logs**: Full access to the audit trail.
- **Settings**: Full access to application settings.
- **Restrictions**: Cannot change their own role (self-role-change prevention).

### Project Lead (`lead`)

- **Projects**: Can view only projects where they are assigned as the lead (`leadId`).
- **Users**: Cannot access the Users management page.
- **Documents**: Can **upload**, download, and delete documents for their projects.
- **Audit Logs**: Can view the audit trail.
- **Settings**: Access to personal settings.

### Developer (`developer`)

- **Projects**: Can view only projects where they are listed in `developerIds`.
- **Users**: Cannot access the Users management page.
- **Documents**: Can view and download documents but **cannot upload**.
- **Audit Logs**: Can view the audit trail.
- **Settings**: Access to personal settings.

### Permission Summary

| Action               | Admin | Lead | Developer |
| -------------------- | :---: | :--: | :-------: |
| View all projects    |  ✅   |  ❌  |    ❌     |
| View assigned projects | ✅  |  ✅  |    ✅     |
| Create projects      |  ✅   |  ❌  |    ❌     |
| Upload documents     |  ❌   |  ✅  |    ❌     |
| Download documents   |  ✅   |  ✅  |    ✅     |
| Delete documents     |  ✅   |  ✅  |    ❌     |
| Manage users         |  ✅   |  ❌  |    ❌     |
| View audit logs      |  ✅   |  ✅  |    ✅     |
| Change user roles    |  ✅   |  ❌  |    ❌     |

---

## Pages & Routes

### Core Application Pages

| Route              | Page                | Description                                              |
| ------------------- | ------------------- | -------------------------------------------------------- |
| `/login`            | LoginPage           | Authentication page with email/password login            |
| `/dashboard`        | DashboardPage       | Overview with stats, project list, and quick actions      |
| `/projects`         | ProjectsPage        | List of projects (filtered by role)                      |
| `/projects/:id`     | ProjectDetailsPage  | Project details, documents, team info, upload/download    |
| `/users`            | UsersPage           | User management table (admin only)                       |
| `/audit`            | AuditPage           | Audit log viewer with filtering                          |
| `/settings`         | SettingsPage        | User profile & application settings                      |
| `/`                 | —                   | Redirects to `/dashboard`                                |
| `*`                 | —                   | Catch-all, redirects to `/dashboard`                     |

### Academic / SDL Pages

These pages contain detailed academic content for the Secure Development Lifecycle assignment:

| Route               | Page                | Topics Covered                                            |
| -------------------- | ------------------- | --------------------------------------------------------- |
| `/system-model`      | SystemModelPage     | System architecture, DFDs, trust boundaries, security controls, LTL properties |
| `/security-testing`  | SecurityTestingPage | OWASP Top 10 mapping, test cases, SAST/DAST, penetration testing, security metrics |
| `/threat-model`      | ThreatModelPage     | STRIDE analysis, attack trees, DREAD scoring, risk matrix, mitigations |
| `/legal-ethical`     | LegalEthicalPage    | UK legislation (DPA 2018, GDPR, Computer Misuse Act), BCS/ACM codes, ethical analysis |

---

## Security Features

1. **Simulated Password Hashing** — Passwords are stored with bcrypt-style hash prefixes (simulated for the frontend demo).
2. **Session Management** — Auth state is persisted in `localStorage` with session timeout support.
3. **MFA Support** — TOTP-based multi-factor authentication simulation.
4. **Audit Logging** — Every sensitive action (login, role change, document upload/delete, unauthorized attempts) is logged with timestamps, user info, and severity levels.
5. **Disabled Buttons with Tooltips** — Restricted actions show disabled buttons with explanatory tooltips (not hidden, per security best practices).
6. **Confirmation Modals** — Destructive/irreversible actions require confirmation via modal dialogs.
7. **Protected Routes** — `ProtectedRoute` wrapper redirects unauthenticated users to `/login`.
8. **Self-Role-Change Prevention** — Admins cannot modify their own role.
9. **Project Access Guards** — Direct URL access to projects is blocked for unauthorized users with a warning banner.
10. **Upload Validation** — Users must select a file before uploading; the upload button is disabled until a file is chosen.

---

## Document Management

- **Upload**: Only users with the **Lead** role can upload documents to projects they manage. A file must be selected before the upload button becomes active.
- **Download**: All authorized users can download documents. Downloads are triggered as browser file downloads via Blob/URL generation.
- **Delete**: Users with edit permissions can delete documents. A `window.confirm` dialog prevents accidental deletion, and the action is recorded in the audit log.
- **Persistence**: Documents are stored in `localStorage` and survive page reloads.
- **Cross-Tab Sync**: Document changes propagate to all open tabs via the `StorageEvent` API.

---

## Cross-Tab Synchronization

The application uses the browser's `StorageEvent` API to keep data synchronized across multiple open tabs:

- When documents are uploaded, downloaded, or deleted in one tab, the changes are reflected in all other open tabs automatically.
- Auth state (login/logout) is synchronized across tabs — logging out in one tab logs out all tabs.

---

## Components

| Component             | File                      | Description                                   |
| --------------------- | ------------------------- | --------------------------------------------- |
| `ConfirmationBody`    | `components/ConfirmationBody.tsx` | Body content for confirmation dialogs     |
| `DashboardLayout`     | `components/DashboardLayout.tsx`  | Layout wrapper with sidebar + navbar      |
| `Modal`               | `components/Modal.tsx`            | Reusable modal/dialog component           |
| `Navbar`              | `components/Navbar.tsx`           | Top navigation with user menu & logout    |
| `ProjectCard`         | `components/ProjectCard.tsx`      | Card view for individual projects         |
| `ProjectTable`        | `components/ProjectTable.tsx`     | Table view for project listings           |
| `RoleGuard`           | `components/RoleGuard.tsx`        | Conditionally renders children by role    |
| `SectionHeader`       | `components/SectionHeader.tsx`    | Styled page section headers               |
| `Sidebar`             | `components/Sidebar.tsx`          | Side navigation with route links          |
| `StatusBadge`         | `components/StatusBadge.tsx`      | Color-coded project status indicator      |
| `Tooltip`             | `components/Tooltip.tsx`          | Hover tooltip for disabled actions        |
| `UserTable`           | `components/UserTable.tsx`        | User list table for admin management      |
| `WarningBanner`       | `components/WarningBanner.tsx`    | Warning/error alert banner                |

---

## Mock Data

The application uses mock data defined in `src/data/mock.ts` and inline in `src/App.tsx`:

### Projects

| ID   | Name                    | Status     | Lead       | Developers          |
| ---- | ----------------------- | ---------- | ---------- | ------------------- |
| p1   | Onyx Renderer Upgrade   | Active     | Rohit Das  | Priya Shah, Liam Chen |
| p2   | Neon Shader Pipeline    | Restricted | Rohit Das  | Priya Shah          |
| p3   | Atlas Asset Sync        | Completed  | Nina Lopez | Liam Chen           |

### Users

| ID   | Name        | Role      | Email              |
| ---- | ----------- | --------- | ------------------ |
| u1   | Avery Quinn | Admin     | avery@company.io   |
| u2   | Rohit Das   | Lead      | rohit@company.io   |
| u3   | Priya Shah  | Developer | priya@company.io   |
| u4   | Liam Chen   | Developer | liam@company.io    |
| u5   | Nina Lopez  | Lead      | nina@company.io    |

---

## Scripts

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start Vite development server            |
| `npm run build`    | Type-check with TypeScript & build for production |
| `npm run preview`  | Preview the production build locally     |

---

## Configuration Files

| File                  | Purpose                                        |
| --------------------- | ---------------------------------------------- |
| `vite.config.ts`      | Vite build tool configuration (React plugin)   |
| `tsconfig.json`       | Root TypeScript configuration (project refs)   |
| `tsconfig.app.json`   | TypeScript config for the application source   |
| `tsconfig.node.json`  | TypeScript config for Node/Vite tooling        |
| `tailwind.config.cjs` | Tailwind CSS theme & content configuration     |
| `postcss.config.cjs`  | PostCSS plugins (Tailwind + Autoprefixer)      |

---

## License

This project is developed as an academic assignment and is private. All rights reserved.
