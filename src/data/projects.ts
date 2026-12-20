export type ProjectStatus =
  | "active"
  | "completed"
  | "production-ready"
  | "coming-soon"
  | "demo";

export interface ProjectCaseStudy {
  context?: string;
  workflow?: string[];
  highlights?: string[];

  formArchitecture?: {
    summary?: string;

    layers: {
      title: string;
      description: string;
    }[];

    capabilities: string[];
  };
}

export interface Project {
  slug: string;
  title: string;
  thumbnail?: string;
  category: string;
  tagline: string;
  description: string;

  role?: string;
  scope?: string;
  problem?: string;
  solution?: string;

  caseStudy?: ProjectCaseStudy;

  technologies: string[];
  features: string[];
  architecture: string[];
  engineeringDecisions: string[];
  challenges: string[];

  screenshots: {
    src: string;
    title: string;
    description?: string;
  }[];

  gifs: string[];

  github?: string;

  repositories?: {
    label: string;
    url: string;
  }[];

  liveDemo?: string;

  status: ProjectStatus;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "neco",
    title: "Neco Management Platform",
    thumbnail: "/projects/neco/thumbnail.webp",
    category: "Enterprise Project & Process Management",
    tagline: "Client application for complex industrial project workflows",

    description:
      "The enterprise platform industrial organizations use to run complex projects day to day — hierarchical programs, tasks, approvals, dynamic forms, meetings, and every operational workflow in between.",

    role: "I'm the frontend developer on the Neco Client: I build it, evolve it, keep it maintainable, and deploy it to production.",

    scope:
      "The Client application is where the work actually happens: designing programs, managing tasks and issues, filling dynamic forms, running workflow-driven reviews, meetings and letters, working Kanban boards, digging through data, and lately using AI-assisted features.",

    problem:
      "Industrial projects here are complex in a very structured way: weighted program trees, multi-step approvals, forms whose fields differ from project to project, and datasets large enough to bring a naive table to its knees. The client app had to make all of this usable for real people.",

    solution:
      "A structured React frontend built for reuse: a metadata-driven form engine, a repository layer that keeps API communication in one place, server-side grids for the heavy data, UI state that follows the backend's workflow instead of fighting it, and integrated AI interactions.",

    caseStudy: {
      context:
        "Neco follows an industrial project from the day it's defined — planning, program structure, execution, approvals, day-to-day operations — until the work is done.",

      workflow: [
        "Define projects and programs",
        "Design hierarchical program structures and assign weights",
        "Move plans into the execution phase",
        "Create issues, tasks, meetings, letters, and forms",
        "Assign workflow and responsible participants",
        "Fill and validate dynamic forms",
        "Review, approve, reject, or request correction",
        "Forward, reassign, or create follow-ups",
        "Track execution through tables, Kanban views, calendars, and other operational interfaces",
      ],

      highlights: [
        "Client application frontend development and production delivery",
        "Vue.js to React migration with Vite",
        "Metadata-driven enterprise Form Generator",
        "Repository-based API communication layer",
        "AG Grid with server-side operations",
        "Advanced Search & Filter experience",
        "Program Designer",
        "Workflow-aware task and form interfaces",
        "Business-aware Kanban",
        "AI-assisted form actions",
      ],

      formArchitecture: {
        summary:
          "A metadata-driven form infrastructure used across the Client application to render dynamic enterprise forms and keep field definition, entity state, validation, and UI behavior consistent across the form lifecycle.",

        layers: [
          {
            title: "Form Definition",
            description:
              "Defines the structure and metadata of the form and its fields.",
          },
          {
            title: "EntityField",
            description:
              "Represents field-level metadata used by the client to determine rendering and behavior.",
          },
          {
            title: "EntityValue",
            description:
              "Connects field definitions to the actual value associated with the current entity or form instance.",
          },
          {
            title: "Dynamic Rendering",
            description:
              "The frontend selects the appropriate control and configuration based on field metadata and the current entity context.",
          },
          {
            title: "Validation & State",
            description:
              "Field rules such as required, read-only, and other validation or state constraints are enforced consistently in the UI.",
          },
          {
            title: "Submit & API Integration",
            description:
              "Form state is validated and submitted through the repository and service layers to the backend APIs.",
          },
        ],

        capabilities: [
          "Metadata-driven field rendering",
          "Required field enforcement",
          "Read-only state enforcement",
          "Context-aware validation",
          "Dynamic control selection",
          "Entity-based field/value handling",
          "Reusable form infrastructure",
          "Repository-based API integration",
        ],
      },
    },

    technologies: [
      "React",
      "Vue.js",
      "TypeScript",
      "Vite",
      "Mantine",
      "AG Grid",
      "REST API",
      "AI Integration",
      "Localization",
    ],

    features: [
      "Program Designer",
      "Task & Follow-up Management",
      "Issue Management",
      "Workflow-driven Forms",
      "Custom Form Generator",
      "Dynamic Forms",
      "Form Actions",
      "Calendar",
      "Letters",
      "Meetings",
      "Kanban",
      "Advanced Search & Filtering",
      "AI-assisted Actions",
      "Localization",
    ],

    architecture: [
      "React + Vite Client Application",
      "Repository Pattern",
      "Service Layer",
      "Metadata-driven Form Architecture",
      "Reusable Component Architecture",
      "Server-side Data Operations",
      "Workflow-aware UI State",
    ],

    engineeringDecisions: [
      "Proposed and drove the migration from Vue.js to React",
      "Adopted Vite as the frontend build and development toolchain",
      "Designed a reusable metadata-driven Form Generator",
      "Implemented a repository-based API communication layer",
      "Implemented server-side AG Grid operations",
      "Built reusable abstractions for repeated frontend controls",
      "Implemented workflow-aware rendering based on backend task metadata",
      "Integrated AI interactions into form actions",
    ],

    challenges: [
      "Representing complex business workflows in the client application",
      "Keeping dynamic forms reusable while supporting different field states and validations",
      "Handling large and data-intensive enterprise tables",
      "Maintaining consistency across many business modules",
      "Managing UI state based on backend-driven workflow metadata",
    ],

    screenshots: [
      {
        src: "/projects/neco/dashboard.png",
        title: "Enterprise Dashboard",
        description:
          "Operational dashboard for monitoring tasks, projects, alerts, meetings, issues, and follow-ups.",
      },
      // {
      //   src: "/projects/neco/program-designer.png",
      //   title: "Program Designer",
      //   description:
      //     "Hierarchical program design with structured flows, weighting, and editable program items.",
      // },
      {
        src: "/projects/neco/advanced-search.png",
        title: "Advanced Search & Filtering",
        description:
          "Rule-based search and filtering interface for complex enterprise datasets.",
      },
      {
        src: "/projects/neco/data-grid.png",
        title: "Enterprise Data Grid",
        description:
          "Data-intensive AG Grid interface with server-side operations, dynamic columns, selection, and export.",
      },
      {
        src: "/projects/neco/kanban.png",
        title: "Task Kanban",
        description:
          "Business-aware Kanban interface integrated with task operations and workflow actions.",
      },
      {
        src: "/projects/neco/workflow-action.png",
        title: "Workflow Action",
        description:
          "Task action interface for progress, workflow operations, and form submission.",
      },
      {
        src: "/projects/neco/dynamic-form.png",
        title: "Dynamic Form",
        description:
          "Metadata-driven enterprise form with dynamic controls, actions, and field-level behavior.",
      },
    ],
    gifs: [],

    github: undefined,
    liveDemo: undefined,

    status: "active",
    featured: true,
  },
  {
    slug: "pomodoro",

    title: "Pomodoro Focus Workspace",
    thumbnail: "/projects/pomodoro/landing.png",

    category: "Full-Stack Product",

    tagline:
      "A full-stack productivity workspace built around focused work sessions",

    description:
      "A productivity app built end-to-end around one simple idea: focused work sessions. Pick a task, start the timer, actually focus — and watch your streaks and stats grow.",

    role: "Designed and built the whole thing myself — Next.js frontend, NestJS backend, database, auth, and deployment.",

    scope:
      "Everything a focus session needs: tasks, configurable focus profiles, a timer that survives page refreshes, daily and weekly stats, and a secure account behind all of it.",

    problem:
      "I wanted a Pomodoro tool that fits how I actually work — and a serious full-stack playground to do authentication, security, persistence, and state management the right way, not the tutorial way.",

    solution:
      "A Next.js frontend talking to a NestJS REST API over PostgreSQL. The timer survives page refreshes, tasks and sessions belong to you alone, auth runs on httpOnly cookies with Google and GitHub login, and 2FA works with any authenticator app.",

    caseStudy: {
      context:
        "It starts with a Pomodoro timer done properly, and grows into a workspace for focused work and productivity tracking.",

      workflow: [
        "Create an account or sign in with email/password, Google, or GitHub",
        "Configure or select a focus profile",
        "Create and select a task for the focus session",
        "Start a persistent Pomodoro focus session",
        "Pause, resume, reset, or recover the session after a page refresh",
        "Persist completed focus sessions against the authenticated user and task",
        "Track daily and weekly focus statistics and streaks",
        "Review profile-based productivity insights",
      ],

      highlights: [
        "End-to-end full-stack implementation",
        "Next.js frontend with React and TypeScript",
        "NestJS REST API",
        "PostgreSQL persistence with TypeORM",
        "Email/password authentication",
        "Google and GitHub OAuth",
        "JWT sessions stored in httpOnly cookies",
        "TOTP-based two-factor authentication",
        "Persistent refresh-safe Pomodoro timer",
        "Idempotent focus-session persistence",
        "Configurable focus profiles",
        "Daily and weekly productivity analytics",
        "Automated backend testing",
      ],
    },

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Zustand",
      "JWT",
      "OAuth",
      "TOTP / 2FA",
      "Jest",
      "Supertest",
      "Docker",
    ],

    features: [
      "Pomodoro Focus Timer",
      "Task Management",
      "Focus Profiles",
      "Classic / Quick Focus / Deep Work Presets",
      "Custom Focus Profiles",
      "Daily Statistics",
      "Weekly Statistics",
      "Focus Streaks",
      "Best Focus Hour",
      "Profile-based Analytics",
      "Email / Password Authentication",
      "Google OAuth",
      "GitHub OAuth",
      "Two-Factor Authentication",
      "Authenticator App Support",
      "Persistent Session Recovery",
      "Bilingual English / Persian UI",
      "RTL / LTR Support",
      "Light / Dark Theme",
    ],

    architecture: [
      "Dedicated Next.js Frontend",
      "Dedicated NestJS Backend",
      "REST API Architecture",
      "PostgreSQL + TypeORM",
      "Modular NestJS Feature Structure",
      "Cookie-based JWT Authentication",
      "Google / GitHub OAuth Strategies",
      "TOTP Two-Factor Authentication",
      "Persistent Client-side Timer State Machine",
      "Versioned Database Migrations",
      "Dockerized PostgreSQL Development Environment",
    ],

    engineeringDecisions: [
      "Separated frontend and backend into dedicated repositories",
      "Used secure httpOnly cookies for authenticated access tokens",
      "Kept JWT handling outside frontend application state",
      "Implemented a short-lived 2FA challenge before issuing the final authenticated session",
      "Persisted an absolute timer end timestamp to make the focus session resilient to page refreshes",
      "Used stable client-generated session identifiers to make session completion idempotent",
      "Captured immutable focus-profile snapshots when sessions are persisted",
      "Scoped tasks, sessions, and profiles to the authenticated user",
      "Disabled TypeORM schema synchronization and used versioned database migrations",
      "Added automated backend verification with Jest and Supertest",
    ],

    challenges: [
      "Keeping the timer accurate and recoverable across page refreshes and interrupted browser sessions",
      "Designing a secure authentication flow supporting password, OAuth, and two-factor authentication",
      "Preventing duplicate persistence when focus-session completion requests are retried",
      "Maintaining user-level ownership boundaries for tasks, profiles, and sessions",
      "Supporting configurable focus rhythms without allowing profile changes during active sessions",
    ],

    screenshots: [
      {
        src: "/projects/pomodoro/landing.png",
        title: "Product Landing Page",
        description:
          "Calm, focused landing experience introducing the Pomodoro workspace and its core focus workflow.",
      },
      {
        src: "/projects/pomodoro/dashboard.png",
        title: "Focus Workspace",
        description:
          "Authenticated workspace combining the persistent focus timer, task selection, weekly progress, and productivity statistics.",
      },
      {
        src: "/projects/pomodoro/two-factor-auth.png",
        title: "Two-Factor Authentication",
        description:
          "Authenticator-based 2FA enrollment with QR provisioning, backup secret, verification code, and account security controls.",
      },
      {
        src: "/projects/pomodoro/login-register.png",
        title: "Login and Registration",
        description:
          "Secure login and registration flow with email verification and password reset functionality.",
      },
    ],

    gifs: [],

    repositories: [
      {
        label: "Frontend",
        url: "https://github.com/arayina/pomodoro-next-app",
      },
      {
        label: "Backend",
        url: "https://github.com/arayina/pomodoro-nest",
      },
    ],

    liveDemo: undefined,

    status: "demo",
    featured: true,
  },

  {
    slug: "ketabdaneh",
    title: "Ketabdaneh",
    thumbnail: "/projects/ketabdaneh/thumbnail.webp",
    category: "Full-Stack / Systems",
    tagline: "Branch operations management system",

    description:
      "A system I'm building for a real branch of a real organization: people, events, assignments, and scheduling — everything the manager needs to know at a glance.",

    role:
      "I design and build every part of it myself: the Next.js frontend, the FastAPI backend, the database, background services, and the deployment stack that keeps it running.",

    scope:
      "The current core: people, events, assignments, weekly scheduling, authentication and role-based access, and a consolidated view for the manager. More operational modules are on the way.",

    problem:
      "Running a branch is mostly follow-up: who is responsible for what, whether the event is covered, who did what. I'm building this so the manager can open one dashboard and see the real state of operations — even when they're not physically there.",

    solution:
      "A modular monolith that keeps people, events, assignments, and scheduling in one place behind a Next.js frontend and a FastAPI API — with PostgreSQL underneath, background notifications, health checks, backups, and a deployment setup that keeps the public surface small and the internals private.",

    caseStudy: {
      context:
        "Ketabdaneh manages the daily operations of a single branch. The current MVP is simple on purpose: create events, assign people to responsibilities, show the week in a calendar, and give the manager one consolidated view.",

      workflow: [
        "Create an event",
        "Schedule the event",
        "Assign one or more people to event responsibilities",
        "Keep assignments in a pending approval state",
        "Display planned events in the weekly calendar",
        "Give the manager a consolidated dashboard view of people, events, and assignments",
      ],

      highlights: [
        "End-to-end full-stack implementation",
        "Next.js + TypeScript frontend",
        "FastAPI + Python backend",
        "Modular Monolith architecture",
        "PostgreSQL persistence with SQLAlchemy",
        "Alembic database migrations",
        "JWT authentication with server-side RBAC",
        "Typed frontend API integration layer",
        "Event and assignment workflows",
        "Weekly calendar scheduling",
        "Redis-backed background notification delivery",
        "Telegram and Bale notification providers",
        "Health checks and Prometheus-compatible metrics",
        "Docker + Caddy deployment architecture",
        "Backup and restore tooling",
        "CI/CD and security automation",
        "Bilingual English / Persian UI with RTL/LTR support",
      ],
    },

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Redis",
      "ARQ",
      "Docker",
      "Docker Compose",
      "Caddy",
      "JWT",
      "RBAC",
      "Prometheus",
      "GitHub Actions",
    ],

    features: [
      "Authentication",
      "Role-Based Access Control",
      "People Management",
      "People Roles",
      "Event Management",
      "Event Assignments",
      "Assignment Approval State",
      "Weekly Calendar",
      "Manager Dashboard",
      "Notification Infrastructure",
      "Telegram Provider",
      "Bale Provider",
      "Background Job Worker",
      "Health Checks",
      "Metrics",
      "Backup & Restore",
      "Bilingual English / Persian UI",
      "RTL / LTR Support",
      "Light / Dark Theme",
    ],

    architecture: [
      "Next.js + TypeScript Frontend",
      "FastAPI + Python Backend",
      "Modular Monolith",
      "REST / HTTP JSON Boundary",
      "PostgreSQL + SQLAlchemy",
      "Alembic Versioned Migrations",
      "Redis + ARQ Background Worker",
      "Provider-agnostic Notification Layer",
      "Caddy Reverse Proxy",
      "Dockerized Deployment Stack",
      "Internal-only Database, Redis, API, and Metrics Surfaces",
    ],

    engineeringDecisions: [
      "Chose a Modular Monolith instead of microservices to keep cross-domain transactions and operational complexity appropriate for a single-branch system",
      "Kept business rules, authorization, and state transitions in the backend as the source of truth",
      "Separated the frontend from the backend through a single typed HTTP/JSON API boundary",
      "Centralized frontend API communication in a shared fetch-based client and domain-specific API modules",
      "Used JWT Bearer authentication with server-side RBAC rather than trusting client-side role state",
      "Designed notification delivery behind a provider abstraction so Telegram and Bale remain replaceable integrations",
      "Moved notification delivery to a Redis-backed worker with bounded retries and exponential backoff",
      "Added readiness and liveness checks so infrastructure health is independent from application authentication",
      "Kept Prometheus metrics internal to the Docker network instead of exposing them publicly",
      "Designed the deployment stack so Caddy is the only public-facing service while application and data services remain internal",
      "Added explicit database backup and restore tooling with restore rehearsal against a throwaway database",
      "Added CI checks for backend, frontend, Docker, and security concerns",
      "Applied production fail-closed configuration rules for secrets, CORS, database, and Redis settings",
    ],

    challenges: [
      "Modeling an operational domain while several business rules are still being discovered",
      "Keeping authorization and business state transitions centralized in the backend",
      "Designing event assignments as a domain concept distinct from a person's permanent organizational role",
      "Building background notification infrastructure without coupling business requests to provider network calls",
      "Creating a deployment architecture that keeps public and internal surfaces clearly separated",
      "Supporting bilingual Persian / English UI and RTL / LTR behavior",
    ],

    screenshots: [
      {
        src: "/projects/ketabdaneh/dashboard.png",
        title: "Operations Dashboard",
        description:
          "Manager-oriented operational overview showing people, upcoming events, assignments, event status, and events requiring attention.",
      },
      {
        src: "/projects/ketabdaneh/calendar.png",
        title: "Weekly Calendar",
        description:
          "Weekly branch schedule showing planned events across days and time slots.",
      },
      {
        src: "/projects/ketabdaneh/event-detail.png",
        title: "Event Assignments",
        description:
          "Event detail view showing assigned people, event responsibilities, and pending assignment approval state.",
      },
      {
        src: "/projects/ketabdaneh/events.png",
        title: "Events",
        description:
          "Branch event list with event type, planned time, status, and access to event details.",
      },
      {
        src: "/projects/ketabdaneh/people.png",
        title: "People & Roles",
        description:
          "Branch member directory showing people, their organizational roles, and active/inactive status.",
      },
    ],

    gifs: [],

    github: undefined,

    liveDemo: undefined,

    status: "active",
    featured: true,
  },
  {
    slug: "ketabdaneh-form",
    title: "Ketabdaneh Contact App",
    category: "Full-Stack / Desktop (Offline-First)",
    tagline:
      "Offline-first Persian RTL contact registration app for web and Windows desktop with Google Sheets sync",

    description:
      "An offline-first contact registration and management application built for Ketabdaneh as both a web app and a packaged Windows desktop app (Tauri 2). Staff can create, edit, search, export, and manage contacts reliably without internet, then synchronize queued records to Google Sheets through a bundled FastAPI sidecar secured with Google OAuth 2.0.",

    role:
      "Designed and built the entire application end-to-end: the React 19 + Tauri 2 desktop and web frontend, the offline-first IndexedDB sync engine, the PyInstaller-packaged FastAPI backend sidecar, Google OAuth 2.0 / Sheets integration, and Windows NSIS/MSI installer packaging.",

    scope:
      "Full contact CRUD with search and filtering, Dexie-backed offline storage and sync queue, remote-presence conflict detection and explicit resolution, RTL Excel (.xlsx) export preserving string phone numbers, Google account connection settings, and automated desktop sidecar lifecycle management.",

    problem:
      "Staff needed a reliable Persian RTL tool to capture and manage contacts on Windows machines even with intermittent or no internet connectivity — without losing local entries, corrupting leading zeroes in phone numbers, or embedding shared Google credentials inside the desktop executable.",

    solution:
      "An offline-first React 19 + TypeScript + Mantine frontend packaged with Tauri 2 that persists contacts, a durable sync queue, and remote-presence snapshots in IndexedDB (Dexie), paired with a bundled local FastAPI sidecar that mediates Google OAuth 2.0 and idempotent Google Sheets synchronization.",

    caseStudy: {
      context:
        "Ketabdaneh Contact App separates local-first business state from remote synchronization metadata so staff can keep working offline while every queued create, update, or delete syncs safely once connectivity returns.",

      workflow: [
        "Register, edit, search, or delete contacts in the Persian RTL interface with Zod + React Hook Form validation",
        "Persist contact records immediately in IndexedDB (Dexie) as strings to preserve leading zeroes, independently of network status",
        "Enqueue mutations into a local sync queue that coalesces superseded operations and supports manual or optional automatic sync",
        "Export selected or filtered contacts offline to an RTL Excel (.xlsx) worksheet with text-formatted phone numbers",
        "Connect a Google account via OAuth 2.0 handled inside the bundled local FastAPI sidecar (with offline-safe status checks)",
        "Synchronize records to Google Sheets using stable IDs, detecting remote deletions via presence snapshots and guiding explicit conflict resolution",
      ],

      highlights: [
        "Web + Windows desktop targets via Tauri 2 (NSIS & MSI installers) with custom Ketabdaneh branding",
        "Offline-first IndexedDB (Dexie v3) separating business records, sync queue, and remote-presence metadata",
        "Manual & optional automatic sync engine with operation coalescing, queue rebuild, retry, and conflict resolution",
        "PyInstaller-bundled FastAPI sidecar managed by Tauri (AppData dir, port cleanup, process-tree shutdown, /health cold-start polling)",
        "Hardened Google OAuth 2.0 flow with concurrency lock, timeout handling, and zero credentials in the frontend bundle",
        "Offline-first RTL Excel (.xlsx) export keeping phone numbers as strings, plus locally bundled Vazirmatn font",
      ],
    },

    technologies: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "Tauri 2",
      "Rust",
      "FastAPI",
      "Python",
      "Dexie / IndexedDB",
      "TanStack Query",
      "Mantine",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "Google Sheets API",
      "OAuth 2.0",
      "PyInstaller",
    ],

    features: [
      "Create, View, Edit & Delete Contacts (with Confirmation)",
      "Search, Filter & Multi-Row Selection",
      "Offline-First Persistence (IndexedDB / Dexie v3)",
      "Local Sync Queue with Coalescing & Rebuild",
      "Manual & Optional Automatic Synchronization",
      "Per-Record Sync Status (Synced / Local Only / Pending / Conflict / Error)",
      "Explicit Conflict Resolution (Resend Local or Accept Remote Deletion)",
      "Offline-First RTL Excel (.xlsx) Export",
      "String-Preserved Phone Validation (Leading Zeroes Kept)",
      "Google OAuth 2.0 Account Connection & Status",
      "Bundled FastAPI Desktop Sidecar (PyInstaller)",
      "Cold-Start /health Polling & Automatic Retry",
      "RTL Persian UI with Locally Bundled Vazirmatn Font",
      "Mantine Toast Notifications for Sync Operations",
      "Windows Desktop Packaging (MSI & NSIS Installers)",
    ],

    architecture: [
      "React 19 + TypeScript + Vite 8 (React Compiler)",
      "Tauri 2 Desktop Shell (Rust + tauri-plugin-shell)",
      "Dexie v3 / IndexedDB (Contacts, Sync Queue, Remote-Presence Tables)",
      "TanStack Query Offline-Enabled Reads & Mutations",
      "Bundled FastAPI Sidecar Packaged via PyInstaller",
      "Google OAuth 2.0 & Google Sheets API Backend Layer",
      "Explicit CORS Allowlist for Tauri Desktop Origins",
      "OS AppData Storage & Release Logging (tauri-plugin-log)",
    ],

    engineeringDecisions: [
      "Kept local CRUD strictly independent from remote connectivity so failed syncs never block or lose user data",
      "Stored phone numbers as strings across Zod schemas, IndexedDB, backend payloads, and Excel exports to preserve leading zeroes",
      "Separated remote-presence snapshots from contact data in Dexie v3 so failed checks never overwrite confirmed sync state",
      "Used stable record IDs with idempotent Sheet writes and explicit user-confirmed conflict resolution (resend local vs. accept remote deletion)",
      "Mediated Google OAuth 2.0 and Sheets writes exclusively through the FastAPI sidecar instead of embedding secrets in frontend code",
      "Managed sidecar lifecycle in Rust (cleanup stale port 8000 processes on startup, terminate full process tree with taskkill /T /F on exit)",
      "Added /health cold-start polling with retry in the API client so early requests wait cleanly for the PyInstaller backend to boot",
      "Hardened Google OAuth with a concurrency lock, 180s local-server timeout, and offline-safe /api/google/status handling",
    ],

    challenges: [
      "Keeping local mutations fast and consistent while coalescing superseded queued operations during offline-to-online transitions",
      "Detecting remote row deletions in Google Sheets reliably without corrupting local state on transient network failures",
      "Preventing orphaned PyInstaller backend processes on Windows crashes or exits and avoiding cold-start race conditions",
      "Aligning Tauri custom desktop origins, CORS rules, icon embedding (cargo:rerun-if-changed), and locally bundled Persian typography",
    ],

    screenshots: [],
    gifs: [],

    github: undefined,
    liveDemo: undefined,

    status: "active",
    featured: false,
  },
  {
    slug: "ai-chat",
    title: "AI Chat",
    category: "AI / LLM",
    tagline: "A streaming AI chat interface powered by OpenRouter",

    description:
      "A clean AI chat app: streamed answers from Gemini 2.5 Flash through OpenRouter, multiple local conversations, editable messages, and full control over generation.",

    role:
      "Designed and built it end-to-end: the UI, the conversation state, the streaming handling, and the server-side LLM integration.",

    scope:
      "Everything a real chat needs: several conversations kept locally, multi-turn context, streamed Markdown answers, editing and regenerating messages, and a sidebar to manage it all.",

    problem:
      "Talking to a model should feel instant. Under the hood that means API credentials never touch the browser, context stays coherent across turns, and users can stop, edit, and regenerate without breaking the conversation.",

    solution:
      "A Next.js app with a persisted Zustand store for conversations, a server route that streams responses through the Vercel AI SDK and OpenRouter, Markdown rendering, and client controls for renaming, deleting, editing, regenerating, and stopping generation mid-stream.",

    caseStudy: {
      context:
        "The project is about the core loop of talking to an AI — and the state and UX problems that only show up once you have history, multiple conversations, streaming, editing, and regeneration to juggle.",

      workflow: [
        "Create a new chat or continue an existing local conversation",
        "Enter a prompt in the chat input",
        "Send the prompt and conversation history to the Next.js API route",
        "Forward the request to OpenRouter using the configured model",
        "Stream the generated response back to the browser",
        "Update the assistant message incrementally as chunks arrive",
        "Stop generation when needed while preserving the partial response",
        "Render the assistant response as Markdown",
        "Rename or delete conversations from the sidebar",
        "Edit a previous user message and regenerate the conversation from that point",
        "Regenerate the latest assistant response when needed",
      ],

      highlights: [
        "Next.js App Router application",
        "React + TypeScript",
        "Vercel AI SDK streaming",
        "OpenRouter model gateway",
        "Gemini 2.5 Flash integration",
        "Zustand conversation state",
        "Persistent local chat history",
        "Multi-turn conversation context",
        "Multiple local chat sessions",
        "Edit message and regenerate flow",
        "Regenerate response",
        "Stop generation with AbortController",
        "Markdown assistant rendering",
        "Responsive collapsible chat sidebar",
        "Modal-based chat rename and deletion",
      ],
    },

    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Vercel AI SDK",
      "OpenRouter",
      "Gemini 2.5 Flash",
      "Zustand",
      "React Markdown",
      "Tailwind CSS",
      "shadcn/ui",
    ],

    features: [
      "AI Chat",
      "Streaming Responses",
      "Multi-turn Conversation Context",
      "Persistent Chat History",
      "Multiple Conversations",
      "Conversation Sidebar",
      "New Chat",
      "Rename Chat",
      "Delete Chat",
      "Edit User Message",
      "Save & Regenerate",
      "Regenerate Response",
      "Stop Generation",
      "Markdown Rendering",
      "Incremental Assistant Updates",
      "Responsive Sidebar",
      "Server-side API Route",
    ],

    architecture: [
      "Next.js App Router",
      "Client-side Zustand Store",
      "Persisted Local Conversation State",
      "Next.js Route Handler",
      "Vercel AI SDK",
      "OpenRouter API Gateway",
      "Gemini 2.5 Flash Model",
      "Streaming Text Response",
      "AbortController-based Generation Cancellation",
    ],

    engineeringDecisions: [
      "Kept the OpenRouter API key on the server by integrating the model through a Next.js route handler",
      "Used the Vercel AI SDK streamText API to expose model output as a text stream",
      "Sent prior conversation messages with each request so the model can maintain multi-turn context",
      "Updated the assistant message incrementally as response chunks arrived instead of waiting for the complete response",
      "Used an AbortController to stop an active generation without discarding the partial assistant response",
      "Separated conversation state from UI components with a persisted Zustand store",
      "Persisted chats and the active conversation in local storage for continuity across page refreshes",
      "Allowed user messages to be edited and regenerated while truncating the conversation after the edited point",
      "Used explicit TypeScript types for chats, messages, and message roles",
      "Used Markdown rendering for assistant responses to preserve formatted AI output",
      "Replaced browser prompt/confirm flows with application modals for chat rename and deletion",
      "Used a dedicated OpenRouter gateway so the application does not couple its UI directly to a model provider SDK endpoint",
    ],

    challenges: [
      "Delivering a responsive streaming interaction instead of waiting for a complete model response",
      "Keeping model credentials outside the browser",
      "Maintaining coherent multi-turn context across multiple local conversations",
      "Synchronizing streamed assistant content with the active persisted conversation",
      "Stopping generation while preserving the response already received",
      "Editing an earlier user message while keeping the resulting conversation history consistent",
      "Managing multiple chat sessions without making the interface cumbersome",
    ],

    screenshots: [
      {
        src: "/projects/ai-chat/main-chat.png",
        title: "AI Chat & Markdown Response",
        description:
          "Main conversational interface showing streamed assistant output rendered as formatted Markdown with conversation controls.",
      },
      {
        src: "/projects/ai-chat/conversation-context.png",
        title: "Multi-turn Conversation Context",
        description:
          "Conversation flow demonstrating that the assistant can use information from an earlier message when responding to a later prompt.",
      },
      {
        src: "/projects/ai-chat/chat-management.png",
        title: "Chat Management",
        description:
          "Application-level rename and delete modals for managing persisted conversations without relying on browser prompts.",
      },
      {
        src: "/projects/ai-chat/streaming-stop.png",
        title: "Streaming & Stop Generation",
        description:
          "Active response generation with a Stop control for cancelling the stream while keeping the received partial response.",
      },
    ],
    gifs: [],

    github: "https://github.com/arayina/Free-AI-Chatbot",

    status: "completed",
    featured: true,
  },
  {
    slug: "reqsender",
    title: "Request Sender",
    category: "Full-Stack / Automation",
    tagline: "Request automation dashboard with proxy rotation, SSE streaming, and execution analytics",

    description:
      "A full-stack request automation platform built with Next.js and FastAPI for running batched requests against target URLs — over async HTTPX or a managed Playwright browser pool — with SOCKS/HTTP proxy rotation, real-time SSE progress streaming, PostgreSQL persistence, and execution analytics.",

    role:
      "Designed and built the entire full-stack system end-to-end: the Next.js + TypeScript dashboard frontend and the FastAPI + PostgreSQL backend service.",

    scope:
      "Target URL management, persistent per-URL execution and proxy settings, SOCKS/HTTP proxy management with health checks, real-time streamed batch execution up to 20,000 requests with bounded concurrency, and execution analytics.",

    problem:
      "Sending repeated HTTP or real-browser requests across rotating proxies reliably — with live progress, bounded browser resources, persisted per-target configuration, and queryable analytics — quickly outgrows ad-hoc scripts and needs a dedicated full-stack architecture.",

    solution:
      "A Next.js 16 dashboard backed by a layered FastAPI + PostgreSQL service: manage targets and proxies, choose HTTPX or Playwright browser mode with per-URL settings, stream live batch progress and throughput over Server-Sent Events, and inspect per-proxy breakdowns, execution history, and timezone-aware daily charts.",

    caseStudy: {
      context:
        "Request Sender separates a reactive Next.js control plane from an async FastAPI execution engine backed by PostgreSQL and Alembic migrations, supporting both lightweight HTTPX requests and persistent Chromium browser contexts under configurable proxy strategies.",

      workflow: [
        "Register target URLs and HTTP/HTTPS/SOCKS proxies (with optional authentication) and run latency health checks",
        "Persist per-URL execution settings, proxy assignments, rotation strategy (fixed, round-robin, or random), and browser automation parameters",
        "Trigger a single or batched execution (up to 20,000 requests with bounded concurrency) from the dashboard",
        "Stream real-time started, progress, and completed events over Server-Sent Events (SSE) with live throughput and cancellation via AbortController",
        "Route each request through async HTTPX or a bounded Playwright persistent BrowserContext pool with LRU eviction",
        "Persist execution outcomes in PostgreSQL and review summary metrics, per-proxy breakdowns, recent history, and timezone-aware daily analytics",
      ],

      highlights: [
        "End-to-end Next.js 16 + FastAPI + PostgreSQL 16 full-stack architecture",
        "Real-time SSE batch execution streaming with bounded asyncio sliding-window concurrency",
        "Bounded Playwright persistent BrowserContext pool with target leases, LRU eviction, and disconnect recovery",
        "Async HTTPX executor and proxy health checks with HTTP/HTTPS/SOCKS proxy auth support",
        "Layered FastAPI backend (routers, schemas, services, repositories, executors) with Alembic migrations",
        "Persistent per-URL settings, proxy rotation strategies, and timezone-aware daily analytics",
      ],
    },

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Playwright",
      "HTTPX",
      "SSE Streaming",
      "Tailwind CSS",
      "shadcn/ui",
      "Docker",
    ],

    features: [
      "Target URL Management",
      "Persistent Per-URL Execution Settings",
      "HTTP / Browser / Random Execution Modes",
      "Playwright Browser Mode (Scroll, Delays, Timeouts, Headless/Visible)",
      "Real-Time SSE Batch Streaming (up to 20,000 requests)",
      "Bounded Concurrency & AbortController Cancellation",
      "HTTP / HTTPS / SOCKS Proxy Management",
      "Proxy Health Checks (Status & Latency)",
      "Fixed / Round Robin / Random Proxy Strategies",
      "Direct or Proxy Connection Modes",
      "Execution Summary & Success Rate",
      "Per-Proxy & Per-Mode Execution Breakdown",
      "Daily Analytics (IANA Timezone-aware)",
      "Execution History Log",
    ],

    architecture: [
      "Next.js 16 + React 19 + TypeScript Dashboard",
      "FastAPI (Python 3.12+) REST & SSE API (/api/v1)",
      "PostgreSQL 16 + SQLAlchemy + Alembic Migrations",
      "Repository & Service Layered Backend",
      "Server-Sent Events (SSE) Batch Streaming",
      "Bounded Playwright Persistent BrowserContext Pool",
      "Async HTTPX Client with SOCKS/HTTP Proxy Support",
      "Docker Compose PostgreSQL Environment",
    ],

    engineeringDecisions: [
      "Used a bounded sliding window of asyncio tasks with a semaphore instead of allocating up to 20,000 tasks upfront, streaming progress over SSE",
      "Built a BrowserManager owning persistent Playwright contexts keyed by (target_url_id, proxy_id) with target leases, MAX_BROWSER_CONTEXTS LRU eviction, and driver-disconnect recovery",
      "Structured the FastAPI backend into clean API, schema, service, repository, model, and executor layers with versioned Alembic migrations",
      "Persisted per-URL execution configurations and proxy assignments in PostgreSQL so each target keeps its own mode, strategy, concurrency, and browser timings",
      "Implemented timezone-aware daily analytics using Python ZoneInfo so daily rollups align with local calendar boundaries",
      "Consumed SSE streams in the typed Next.js API client with ReadableStream + AbortSignal for live progress updates and clean cancellation",
      "Supported HTTP, HTTPS, and SOCKS proxy authentication consistently across both HTTPX and Playwright executors",
    ],

    challenges: [
      "Bounding memory and Chrome processes during high-count concurrent browser batches via target leases and LRU context eviction",
      "Recovering cleanly when a Playwright driver or browser context disconnects mid-batch without poisoning subsequent runs",
      "Streaming real-time per-request outcomes and aggregate throughput (req/s, average latency, success rate) over SSE with client-side cancellation",
      "Coordinating persistent per-URL settings, proxy rotation strategies, and per-proxy/daily analytics across frontend and backend",
    ],

    screenshots: [],
    gifs: [],

    github: "https://github.com/arayina/reqsender-frontend",

    repositories: [
      {
        label: "Frontend",
        url: "https://github.com/arayina/reqsender-frontend",
      },
      {
        label: "Backend",
        url: "https://github.com/arayina/reqsender-backend",
      },
    ],

    status: "active",
    featured: false,
  },
  {
    slug: "rag",
    title: "RAG / AI Engineering",
    category: "AI Engineering",
    tagline: "Exploring retrieval-augmented generation systems",
    description:
      "An ongoing exploration of document ingestion, chunking, embeddings, vector search, and LLM-powered applications.",

    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Embeddings",
      "RAG",
    ],

    features: [],
    architecture: [],

    engineeringDecisions: [],
    challenges: [],

    screenshots: [],
    gifs: [],

    status: "coming-soon",
    featured: false,
  },
];
