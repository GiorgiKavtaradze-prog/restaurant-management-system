<div align="center">

# 🍽️ DineFlow

### Real-Time Restaurant Management System — POS · Booking · AI

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io/)
[![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh/)

<br />

**A production-grade, full-stack restaurant management platform** built with modern technologies.  
Manage menus, process orders, handle reservations, and run a POS — all in **real time**.

[Get Started](#-getting-started) · [Features](#-features) · [Tech Stack](#-tech-stack) · [Architecture](#-architecture) · [Patreon](#-free-vs-patreon)

</div>

<br />

---

## ⚡ Highlights

<table>
<tr>
<td width="50%">

🔄 **Real-Time Everything**  
Socket.io-powered live updates across all connected devices — orders, tables, and reservations sync instantly.

🤖 **AI-Powered Menu Intelligence**  
Gemini AI generates menu items, suggests improvements, and creates spin-off dishes via background jobs.

</td>
<td width="50%">

💳 **Stripe-Integrated Payments**  
Full checkout flow with webhook-based order confirmation, supporting online, card, and cash payments.

🖥️ **Complete POS System**  
Interactive floor plan, drag-and-drop table management, order processing, and receipt printing.

</td>
</tr>
</table>

---

## 🆓 Free vs Patreon

> The **core system is fully open source**. Patreon supporters get access to premium modules.

| Feature | Free | Patreon |
| :--- | :---: | :---: |
| Full core system (POS, Menu, Orders, Reservations) | ✅ | ✅ |
| Stripe payment integration | ✅ | ✅ |
| AI menu generation (Gemini + Inngest) | ✅ | ✅ |
| Smart Menu AI (Spinoff, Improve, Ignore) | ✅ | ✅ |
| Real-time updates (Socket.io) | ✅ | ✅ |
| Role-based auth & permission system | ✅ | ✅ |
| 📧 Email system + professional templates | — | ✅ |
| 🔔 Browser push notifications (PushForge) | — | ✅ |
| 🤖 AI Briefings — Executive & Demand Forecast | — | ✅ |

---

## ✨ Features

<details>
<summary><strong>🔐 Authentication & Authorization</strong></summary>

- Role-based auth via **Better Auth** — Admin, Manager, Staff, Kitchen, Customer
- Permission-protected Express routes per role
- Google OAuth integration
- Two-factor authentication (2FA) support
- User ban/unban & bulk management actions

</details>

<details>
<summary><strong>🖥️ Point of Sale (POS)</strong></summary>

- Interactive floor plan with table layout
- Table management — square, circle, rectangle shapes
- Section-based organization (Main Dining, Outdoor, Terrace)
- Real-time order processing
- Receipt printing via `react-to-print`

</details>

<details>
<summary><strong>📋 Menu Management</strong></summary>

- Rich-text menu editor via **PortableText**
- Category-based organization with slug routing
- Image uploads via **EdgeStore**
- Price & discount management
- Availability toggle per item
- Customer feedback & star ratings per dish

</details>

<details>
<summary><strong>🤖 AI Intelligence</strong></summary>

- **AI Menu Generation** — Gemini creates new menu items with name, description, price & recipe
- **Smart Menu AI** — Spinoff (create variations), Improve (AI suggestions), or Ignore any dish
- **AI Suggestions** — Automatic feedback analysis & improvement recommendations
- Background processing via **Inngest** — non-blocking, reliable job execution

</details>

<details>
<summary><strong>📡 Real-Time Engine</strong></summary>

- Socket.io integration across the full stack
- Live order status updates (Pending → Preparing → Ready → Served)
- Real-time table availability
- Instant reservation status changes
- Multi-device synchronization

</details>

<details>
<summary><strong>📊 Admin Dashboard</strong></summary>

- Revenue & order analytics via **Recharts**
- Activity logs with user attribution
- User management panel with role assignment
- Reservation overview & management

</details>

<details>
<summary><strong>💳 Payments</strong></summary>

- Stripe Checkout integration
- Webhook-based order confirmation via Better Auth
- Support for Online, Card & Cash payment methods
- Payment status tracking (Pending, Paid, Failed)

</details>

<details>
<summary><strong>📋 Reservations</strong></summary>

- Customer & guest booking support
- Table-linked reservations with capacity validation
- Status workflow — Pending → Confirmed → Completed / Cancelled
- Real-time status updates

</details>

---

## 🧰 Tech Stack

<table>
<tr><td><strong>Layer</strong></td><td><strong>Technologies</strong></td></tr>
<tr><td>⚛️ Frontend</td><td>React 19 · React Router 7 · TanStack Query · Tailwind CSS 4 · Shadcn UI · Recharts · Motion</td></tr>
<tr><td>🔧 Backend</td><td>Node.js · Express 5 · Bun Runtime · Helmet · Morgan · Zod</td></tr>
<tr><td>🗄️ Database</td><td>MongoDB · Prisma ORM (with Prisma Client)</td></tr>
<tr><td>🔐 Auth</td><td>Better Auth · Google OAuth · 2FA</td></tr>
<tr><td>💳 Payments</td><td>Stripe (Checkout + Webhooks)</td></tr>
<tr><td>🤖 AI</td><td>Google Gemini AI (@google/genai)</td></tr>
<tr><td>⚙️ Background Jobs</td><td>Inngest (event-driven, durable functions)</td></tr>
<tr><td>📡 Real-Time</td><td>Socket.io (bidirectional WebSocket)</td></tr>
<tr><td>📁 File Storage</td><td>EdgeStore (client + server SDK)</td></tr>
<tr><td>📝 Rich Text</td><td>PortableText (editor + renderer + toolbar)</td></tr>
<tr><td>🎨 UI Extras</td><td>Lucide Icons · Radix UI · cmdk · Vaul · Sonner · Valtio</td></tr>
<tr><td>🛠️ Language</td><td>TypeScript (full-stack, end-to-end type safety)</td></tr>
</table>

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (React 19)                       │
│  React Router 7 · TanStack Query · Tailwind CSS · Shadcn UI    │
│  Socket.io Client · Valtio (State) · Motion (Animations)       │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP / WebSocket
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVER (Express 5 + Bun)                   │
│                                                                 │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌───────────────┐  │
│  │  Routes   │  │Middleware │  │Controllers│  │  Socket.io    │  │
│  │          │  │(Auth,CORS)│  │          │  │  (Real-time)  │  │
│  └────┬─────┘  └─────┬─────┘  └────┬─────┘  └───────┬───────┘  │
│       │              │              │                │          │
│  ┌────▼──────────────▼──────────────▼────────────────▼───────┐  │
│  │                     Service Layer                          │  │
│  │  Better Auth · Stripe · EdgeStore · Gemini AI · Inngest   │  │
│  └────────────────────────────┬───────────────────────────────┘  │
│                               │                                 │
└───────────────────────────────┼─────────────────────────────────┘
                                │ Prisma ORM
                                ▼
                    ┌───────────────────────┐
                    │   MongoDB Database    │
                    │                       │
                    │  Users · Sessions     │
                    │  Menu Items · Orders  │
                    │  Tables · Reservations│
                    │  Categories · Feedback│
                    └───────────────────────┘
```

---

## 📁 Project Structure

```
dineflow/
├── frontend/                    # React 19 SPA
│   ├── app/
│   │   ├── components/
│   │   │   ├── auth/            # Login, signup, OAuth flows
│   │   │   ├── dashboard/       # Charts, analytics, activity logs
│   │   │   ├── menu/            # Menu editor, AI generation UI
│   │   │   ├── pos/             # POS terminal, floor plan, receipts
│   │   │   ├── tables/          # Table management & layout
│   │   │   ├── sidebar/         # Navigation sidebar
│   │   │   ├── category/        # Category CRUD
│   │   │   ├── profile/         # User profile settings
│   │   │   ├── user/            # User management (admin)
│   │   │   ├── home/            # Landing page components
│   │   │   ├── provider/        # Context providers (auth, theme, socket)
│   │   │   ├── global/          # Shared/global components
│   │   │   └── ui/              # Shadcn UI primitives
│   │   ├── hooks/               # Custom React hooks
│   │   ├── lib/                 # Utilities & API client
│   │   ├── store/               # Valtio state management
│   │   ├── routes/              # React Router route modules
│   │   │   ├── auth/            # Auth pages
│   │   │   ├── customer/        # Customer-facing pages
│   │   │   └── protected/       # Role-gated pages (admin, POS)
│   │   ├── root.tsx             # App root layout
│   │   ├── routes.ts            # Route definitions
│   │   └── type.ts              # Shared TypeScript types
│   ├── public/                  # Static assets
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                     # Express 5 API Server
│   ├── src/
│   │   ├── routes/              # API route handlers
│   │   │   ├── menu.ts          # Menu CRUD + AI endpoints
│   │   │   ├── order.ts         # Order processing
│   │   │   ├── table.ts         # Table management
│   │   │   ├── reservation.ts   # Booking management
│   │   │   ├── category.ts      # Category operations
│   │   │   ├── dashboard.ts     # Analytics data
│   │   │   └── activities-log.ts# Activity tracking
│   │   ├── controllers/         # Business logic
│   │   ├── middleware/          # Auth, role guards, validation
│   │   ├── inngest/             # Background job definitions
│   │   ├── lib/                 # Prisma client, helpers, config
│   │   └── server.ts            # App entrypoint
│   ├── prisma/
│   │   └── schema.prisma        # Database schema (13 models)
│   ├── generated/               # Prisma generated client
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Link |
| :--- | :--- | :--- |
| **Bun** | ≥ 1.0 | [bun.sh](https://bun.sh) |
| **Node.js** | ≥ 18 | [nodejs.org](https://nodejs.org) |
| **MongoDB** | Any (local or Atlas) | [mongodb.com](https://mongodb.com) |
| **Git** | Latest | [git-scm.com](https://git-scm.com) |

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/GiorgiKavtaradze-prog/realtime-restaurant-management-system-pos-booking.git
cd realtime-restaurant-management-system-pos-booking
```

### 2️⃣ Install Dependencies

```bash
# Backend
cd backend && bun install

# Frontend
cd ../frontend && bun install
```

### 3️⃣ Configure Environment Variables

```bash
# Copy example env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

<details>
<summary><strong>📋 Backend — <code>backend/.env</code></strong></summary>

```env
# ── App ──────────────────────────────────────────────
PORT=5000
CLIENT_URL=http://localhost:5173

# ── Database ─────────────────────────────────────────
# MongoDB Atlas → https://cloud.mongodb.com
# Create a free cluster → Connect → Drivers → copy the URI
DATABASE_URL=mongodb+srv://<user>:<password>@cluster.mongodb.net/dineflow

# ── Better Auth ──────────────────────────────────────
# Generate secret: openssl rand -base64 32
BETTER_AUTH_SECRET=your_secret_here
BETTER_AUTH_URL=http://localhost:5000

# ── Google OAuth ─────────────────────────────────────
# Console: https://console.cloud.google.com
# Create project → APIs & Services → Credentials → OAuth 2.0 Client
# Redirect URI: http://localhost:5000/api/auth/callback/google
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# ── Stripe ───────────────────────────────────────────
# Dashboard: https://dashboard.stripe.com
# Developers → API Keys → Secret Key
# Webhooks → Add endpoint: http://localhost:5000/api/webhooks/stripe
# Events: checkout.session.completed
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# ── Gemini AI ────────────────────────────────────────
# Get key: https://aistudio.google.com → Get API Key
GEMINI_API_KEY=your_gemini_api_key

# ── Inngest ──────────────────────────────────────────
# https://inngest.com → Sign up → Create app → copy keys
# For local dev, defaults below work with Inngest Dev Server
INNGEST_EVENT_KEY=local
INNGEST_SIGNING_KEY=local

# ── EdgeStore ────────────────────────────────────────
# https://edgestore.dev → Sign up → Create project → copy keys
EDGE_STORE_ACCESS_KEY=your_access_key
EDGE_STORE_SECRET_KEY=your_secret_key
```

</details>

<details>
<summary><strong>📋 Frontend — <code>frontend/.env</code></strong></summary>

```env
VITE_VAPID_PUBLIC_KEY=""

# EdgeStore public access key (same project as backend)
VITE_EDGE_STORE_ACCESS_KEY=your_access_key
```

</details>

### 4️⃣ Set Up the Database

```bash
cd backend

# Push schema to MongoDB
bun prisma db push

# (Optional) Inspect data with Prisma Studio
bun prisma studio
```

### 5️⃣ Start Development Servers

Open **three** terminal windows:

```bash
# Terminal 1 — Backend API
cd backend && bun dev

# Terminal 2 — Frontend Dev Server
cd frontend && bun dev

# Terminal 3 — Inngest Dev Server (AI & background jobs)
npx inngest-cli@latest dev -u http://localhost:5000/api/inngest
```

| Service | URL |
| :--- | :--- |
| 🖥️ Frontend | [http://localhost:5173](http://localhost:5173) |
| 🔧 Backend API | [http://localhost:5000](http://localhost:5000) |
| ⚙️ Inngest Dashboard | [http://localhost:8288](http://localhost:8288) |

---

## 🎭 Role-Based Access Control

> Seed an initial admin user via Prisma Studio, then use the admin dashboard to assign roles.

| Role | Access Level | Permissions |
| :--- | :--- | :--- |
| `ADMIN` | 🔴 Full Access | Everything — users, settings, analytics, menu, POS |
| `MANAGER` | 🟠 Management | Dashboard, menu editor, reservations, orders |
| `STAFF` | 🟡 Operations | POS terminal, order management |
| `KITCHEN` | 🟢 Kitchen Display | POS view only (incoming orders) |
| `CUSTOMER` | 🔵 Public | Browse menu, place orders, make reservations |

---

## 📊 Database Schema

The system uses **13 Prisma models** organized into two domains:

```
┌─ User Domain ──────────────────────┐    ┌─ Business Domain ────────────────┐
│                                    │    │                                  │
│  User ◄──── Session                │    │  Category ◄──── MenuItem         │
│   │ ◄────── Account                │    │                  │ ◄── Feedback  │
│   │ ◄────── TwoFactor              │    │                  │ ◄── OrderItem │
│   │ ◄────── ActivityLog            │    │                                  │
│   │                                │    │  Table ◄──── Reservation         │
│   ├──────► Reservation             │    │    │ ◄─────── Order              │
│   ├──────► Order ◄─── OrderItem    │    │                                  │
│   └──────► Feedback                │    │  Verification (auth tokens)      │
│                                    │    │                                  │
└────────────────────────────────────┘    └──────────────────────────────────┘
```

---

## 🤝 Contributing & Contact

If this project helped you, feel free to ⭐ the repo and connect!

<div align="center">

| | |
| :--- | :--- |
| 📧 **Email** | [giorgi.kavtaradze2000@mail.ru](mailto:giorgi.kavtaradze2000@mail.ru) |
| 💻 **GitHub** | [@GiorgiKavtaradze-prog](https://github.com/GiorgiKavtaradze-prog) |

</div>

---

## 📄 License

This project is provided for **educational purposes only**.  
Please do not republish or resell the source code.

---

<div align="center">

**Built with ❤️ by [Giorgi Kavtaradze](https://github.com/GiorgiKavtaradze-prog)**

</div>
