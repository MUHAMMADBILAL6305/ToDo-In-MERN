# ⚡ NeonTodo — Premium Full-Stack To-Do Application

A full-stack, production-ready to-do application with a stunning dark neon aesthetic, glassmorphism cards, guest mode, complete authentication system, and an **Admin Dashboard** for live app customization.

Built with **Next.js 14+ (App Router)**, **TypeScript**, **MongoDB (Mongoose)**, **NextAuth.js**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Core Features

### 1. 🔐 Authentication System
- Secure login and registration with **bcrypt** password hashing.
- **NextAuth.js** session management (JWT strategy).
- Role-based access control (`user` vs `admin`).
- Protected server routes and middleware guards.

### 2. 👤 Guest Mode
- Unauthenticated users can continue as a Guest.
- Guest tasks are stored purely in **Local Storage** (never sent to MongoDB).
- Full CRUD capabilities for guest users.

### 3. ⚡ Task Management (Authenticated Users)
- **Full CRUD**: Create, view, edit, complete, and delete tasks.
- **Priority levels**: Low (Emerald), Medium (Amber), High (Rose) with neon glow badges.
- **Due dates & Overdue warnings**.
- **Categories & Tags**.
- **Search & Filter**: Real-time filtering by status, priority, category, and text search.
- **Sorting**: Sort by creation date, due date, priority level, or title.
- **Optimistic UI updates** via Zustand.

### 4. 🛡️ Admin Dashboard (Dedicated Admin Portal)
Accessible only to users with `role = "admin"` at `/admin`:
- **Overview & Analytics**: Total users, total todos, active users, activity growth charts (Recharts), and priority distribution.
- **User Management**: View all users, search & filter, promote/demote roles (`user` ↔ `admin`), ban/activate users, delete accounts with cascading task cleanup.
- **Customization Panel**: Live app customization stored in MongoDB (`Settings` collection):
  - Primary neon accent color picker.
  - Glow intensity slider (low, medium, high).
  - Glassmorphism backdrop filter toggle.
  - Custom app branding name & tagline.
  - Category manager.
  - Guest mode toggle.
  - Maintenance mode toggle.
- **System Settings & Export**: Export entire database (Users / Todos) as **JSON** or **CSV**.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router) + React 18+ (TypeScript)
- **Database**: MongoDB with Mongoose ODM
- **Auth**: NextAuth.js (Credentials Provider) + bcryptjs
- **Styling**: Tailwind CSS + Framer Motion
- **State**: Zustand (with `persist` middleware for guest mode)
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Fonts**: Montserrat (Headings) & Poppins (Body text)
- **Analytics Charts**: Recharts
- **Notifications**: react-hot-toast

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18+ installed
- **MongoDB**: Local MongoDB instance running at `mongodb://localhost:27017` or a MongoDB Atlas URI.

### 2. Environment Variables Setup
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Ensure `.env.local` has your MongoDB connection string and NextAuth secret:
```env
MONGODB_URI=mongodb://localhost:27017/neon-todo
NEXTAUTH_SECRET=neon-todo-super-secret-key-2024
NEXTAUTH_URL=http://localhost:3000
```

### 3. Install Dependencies & Seed Database
```bash
npm install
npm run seed
```

The seed script initializes the MongoDB database with:
- **Admin Account**: `admin@neon.todo` / `Admin123!`
- **Test User Account**: `user@neon.todo` / `User123!`
- Initial app settings and sample tasks.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Default Login Credentials

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@neon.todo` | `Admin123!` |
| **User** | `user@neon.todo` | `User123!` |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login & Signup pages
│   ├── (main)/          # User Dashboard & Settings layout
│   ├── admin/           # Admin Portal (Overview, Users, Customize, System)
│   ├── api/             # App Router API routes (todos, users, settings, export)
│   └── guest/           # Local storage Guest mode
├── components/
│   ├── admin/           # Admin Analytics, UserTable, Customize & System panels
│   ├── auth/            # Auth forms & Animated neon background
│   ├── layout/          # Sidebar, Header, AdminSidebar, MobileNav
│   ├── providers/       # AuthProvider & SettingsProvider (Live theme applier)
│   └── todos/           # TodoList, TodoItem, TodoForm modal, TodoFilters, EmptyState
├── lib/                 # DB connection, NextAuth config, Utils
├── models/              # Mongoose Schemas (User, Todo, Settings)
├── schemas/             # Zod validation schemas
├── stores/              # Zustand stores (todoStore, guestStore, settingsStore)
└── types/               # TypeScript interfaces
```
