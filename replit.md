# TechVision Solutions - IT Services Landing Page

## Overview

TechVision Solutions is a modern, conversion-optimized landing page for an IT services company. Built with React, Express, and PostgreSQL, the application features a clean, enterprise-grade UI with AI-powered customer support. The site showcases six core services: Web Development, Mobile Apps, E-commerce Solutions, Cloud Solutions, AI & Data Analytics, and PLM Services.

The application follows a full-stack architecture with a React frontend using shadcn/ui components, an Express backend for API handling, and PostgreSQL database for storing contact submissions and chat interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast hot module replacement
- **Wouter** for lightweight client-side routing (instead of React Router)
- **TailwindCSS** for utility-first styling with custom design system

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- Component path aliases configured via `tsconfig.json` (`@/components`, `@/lib`, `@/hooks`)
- Design system follows "New York" style variant with neutral base color
- Custom CSS variables for theming with dark mode support
- Glass-morphism effects and gradient treatments for modern aesthetic

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management
- **React Hook Form** with Zod validation for form handling
- Custom hooks in `client/src/hooks/` for reusable logic (mobile detection, toast notifications)

**Design System Philosophy**
- Enterprise-inspired UI drawing from Linear, Stripe, and Vercel design patterns
- Trust-first approach with clean layouts and clear visual hierarchy
- Conversion-optimized with strategic CTA placement
- Responsive-first design with mobile breakpoint at 768px
- Typography: Inter/Plus Jakarta Sans for headings and body text, JetBrains Mono for technical elements

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for API server
- Dual-mode operation: development (with Vite middleware) and production (serving static files)
- Separation of concerns with `index-dev.ts` and `index-prod.ts` entry points

**Development vs Production**
- Development: Vite middleware handles HMR and on-demand transpilation
- Production: Pre-built static assets served from `dist/public` directory
- Build process uses esbuild for server bundling (ESM format)

**API Design**
- RESTful endpoints under `/api` prefix
- Contact form submission: `POST /api/contact`
- AI chat assistant: `POST /api/chat`
- Contact retrieval: `GET /api/contact` (admin functionality)

**Request Processing**
- Raw body capture for webhook support (configured in express.json middleware)
- Request logging with timestamps and duration tracking
- Zod schema validation for all incoming data

**Storage Layer**
- Abstract `IStorage` interface for data persistence operations
- `MemStorage` in-memory implementation for development/testing
- Designed for easy swap to database-backed storage (Drizzle ORM ready)

### Database Architecture

**ORM & Schema**
- **Drizzle ORM** configured for PostgreSQL dialect
- Schema definition in `shared/schema.ts` for type sharing between client and server
- **Drizzle Kit** for schema migrations (output to `./migrations`)

**Data Models**

1. **Contact Submissions** (`contact_submissions` table)
   - Fields: id (varchar PK), name, email, service, message, createdAt
   - Zod validation schema for runtime type checking
   - TypeScript types inferred from Drizzle schema

2. **Chat Messages** (`chat_messages` table)
   - Fields: id (varchar PK), role, content, sessionId, createdAt
   - Stores conversation history for AI assistant
   - Session-based grouping for conversation threading

**Type Safety Strategy**
- `createInsertSchema` from drizzle-zod generates Zod schemas from database schema
- Shared types exported from `shared/schema.ts` used in both frontend and backend
- Runtime validation at API boundaries, compile-time validation in TypeScript

### AI Integration

**OpenAI Chat Assistant**
- GPT-5 model integration for customer support
- System prompt defines scope: answers only service-related questions
- Fallback behavior: redirects unclear queries to contact form
- Behavioral constraints: no assumptions, no fabricated information
- Tone: professional, friendly, human-like
- Session-based conversation tracking via `sessionId`
- Graceful degradation when API key not configured

**Chat Flow**
1. User sends message with session ID
2. Backend validates message format and session
3. OpenAI API called with conversation history
4. Response stored in database and returned to client
5. Client displays in chat interface

### Build & Deployment

**Development Workflow**
- `npm run dev`: Starts development server with Vite HMR
- `npm run check`: TypeScript type checking without emission
- `npm run db:push`: Push Drizzle schema changes to database

**Production Build**
- `npm run build`: Two-step process
  1. Vite builds client assets to `dist/public`
  2. esbuild bundles server to `dist/index.js`
- `npm start`: Runs production server from built artifacts

**Deployment Considerations**
- Designed for Hostinger hosting compatibility
- Environment variable required: `DATABASE_URL` for PostgreSQL connection
- Optional: `OPENAI_API_KEY` for AI assistant functionality
- Static asset serving from Express in production
- SPA fallback: all routes serve `index.html` for client-side routing

## External Dependencies

### Third-Party Services

1. **Neon Database** (`@neondatabase/serverless`)
   - Serverless PostgreSQL provider
   - Connection pooling and edge-compatible driver
   - Configured via `DATABASE_URL` environment variable

2. **OpenAI API**
   - GPT-5 chat completions for customer support assistant
   - Requires `OPENAI_API_KEY` environment variable
   - Graceful fallback when not configured

### UI Component Libraries

- **Radix UI**: Unstyled, accessible component primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui**: Pre-styled components built on Radix, configured in `components.json`
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command palette component
- **Embla Carousel**: Touch-friendly carousel implementation
- **Vaul**: Drawer component for mobile interactions

### Form & Validation

- **React Hook Form**: Form state management with minimal re-renders
- **Zod**: Schema validation library
- **@hookform/resolvers**: Bridges React Hook Form with Zod validation

### Styling & Design

- **TailwindCSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant generation for components
- **clsx** & **tailwind-merge**: Conditional class name utilities
- **PostCSS**: CSS processing with Autoprefixer

### Development Tools

- **Replit Plugins**: Runtime error modal, cartographer (dependency mapping), dev banner
- **TypeScript**: Strict mode enabled with ESNext module resolution
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast bundler for production server build

### Session Management

- **connect-pg-simple**: PostgreSQL session store for Express sessions (configured but not actively used in current implementation)

### Date Handling

- **date-fns**: Modern date utility library for formatting and manipulation