# Monorepo Template: Electron + Express + SQLite

A modern monorepo with an Electron React frontend, Express backend, and SQLite database using Drizzle ORM.

## 🏗️ Project Structure

```
monorepo/
├── apps/
│   ├── frontend/          # Electron React app
│   └── backend/           # Express API server
├── packages/
│   └── db/               # SQLite schema & Drizzle ORM
├── package.json
├── turbo.json
├── pnpm-workspace.yaml
└── docker-compose.yml
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm 9+
- (Optional) Docker

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

### Development
Run all apps:
```bash
pnpm dev
```

### Database Management
Generate migrations:
```bash
pnpm db:generate
```

Apply schema changes:
```bash
pnpm db:push
```

## 📦 Applications

### Frontend (@repo/frontend)
- Electron + Vite + React
- shadcn/ui + Tailwind CSS
- TypeScript

### Backend (@repo/backend)
- Express.js API
- TypeScript
- Docker-ready

### Database (@repo/db)
- SQLite with Drizzle ORM
- Shared schema and client

## 🐳 Docker Deployment

Development:
```bash
docker compose build
docker up
```
