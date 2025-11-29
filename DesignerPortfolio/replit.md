# Prime Visuals Portfolio

## Overview

Prime Visuals is a premium graphic design portfolio website showcasing professional design services. The site features a modern, minimalist aesthetic with a focus on making design work the hero. Built as a single-page application with smooth scrolling navigation, it presents services, portfolio pieces, and contact information in an elegant, mobile-responsive layout.

The application uses a full-stack architecture with React on the frontend and Express on the backend, designed to capture leads through a contact form while showcasing graphic design expertise in logos, branding, social media content, and print materials.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite as the build tool and development server.

**UI Component System**: shadcn/ui component library built on Radix UI primitives, providing accessible, customizable components with consistent styling through Tailwind CSS and CSS variables.

**Design System**: 
- Premium minimalist aesthetic with dark theme (black backgrounds)
- Gold accent color (HSL 45, 93%, 47%) for highlights and CTAs
- Typography: Poppins for headings, Inter for body text
- Consistent spacing using Tailwind's 4px-based scale
- Framer Motion for smooth animations and transitions

**State Management**: TanStack Query (React Query) for server state management with client-side caching.

**Routing**: Wouter for lightweight client-side routing (currently single-page application).

**Key Features**:
- Professional loader with animated logo reveal (500ms)
- Fixed navigation with scroll-based backdrop blur
- Full-screen hero section with featured portfolio gallery
- Category-filtered portfolio with lightbox modal view
- Three-tier service packages presentation
- Contact form with validation and submission
- Fully responsive design (mobile-first approach)

### Backend Architecture

**Runtime**: Node.js with Express server framework.

**API Design**: RESTful endpoints for contact form submission and retrieval.

**Data Storage Strategy**: 
- In-memory storage implementation (`MemStorage`) for development
- Database schema defined using Drizzle ORM with PostgreSQL dialect
- Prepared for migration to Neon serverless PostgreSQL database

**Key Endpoints**:
- `POST /api/contact` - Submit contact form messages
- `GET /api/contact` - Retrieve all contact messages (admin use)

**Data Validation**: Zod schemas integrated with Drizzle for runtime type safety and validation.

**Development Mode**: Vite middleware integration for HMR (Hot Module Replacement) during development.

**Production Build**: 
- Client built to static files in `dist/public`
- Server bundled with esbuild for optimized cold starts
- Static file serving with SPA fallback routing

### Core Design Patterns

**Component Architecture**: Atomic design with reusable UI components, page-level components, and feature-specific sections (Hero, Portfolio, Services, About, Contact, Footer).

**Form Handling**: React Hook Form with Zod resolver for type-safe validation, integrated with TanStack Query for async submission.

**Animation Strategy**: Framer Motion for entrance animations, scroll-triggered reveals, and interactive transitions (hover states, modal transitions).

**Responsive Strategy**: Mobile-first CSS with Tailwind breakpoints, hamburger menu for mobile navigation, adaptive grid layouts (1-2-3 columns based on viewport).

**Asset Management**: Local image imports from `attached_assets/generated_images` folder, optimized through Vite's asset pipeline.

### External Dependencies

**UI Component Libraries**:
- Radix UI: Accessible component primitives (dialogs, dropdowns, navigation, etc.)
- shadcn/ui: Pre-built styled components on top of Radix UI
- Framer Motion: Animation and gesture library
- React Icons: Icon library (specifically Simple Icons for social media)

**Database & ORM**:
- Drizzle ORM: Type-safe SQL query builder
- @neondatabase/serverless: Neon PostgreSQL serverless driver
- drizzle-kit: Database migration and schema management tool
- connect-pg-simple: PostgreSQL session store (configured but not actively used)

**Styling & CSS**:
- Tailwind CSS: Utility-first CSS framework
- PostCSS with Autoprefixer: CSS processing
- class-variance-authority: Type-safe variant management for components
- clsx & tailwind-merge: Conditional class name utilities

**Form & Validation**:
- React Hook Form: Performant form state management
- Zod: TypeScript-first schema validation
- @hookform/resolvers: Integration between React Hook Form and Zod

**Development Tools**:
- TypeScript: Type safety across the stack
- Vite: Fast build tool with HMR
- esbuild: Fast JavaScript bundler for production server
- @replit/vite-plugin-*: Replit-specific development enhancements

**Utilities**:
- date-fns: Date manipulation and formatting
- nanoid: Unique ID generation
- wouter: Lightweight routing library

**Third-Party Services** (Configured but not implemented):
- SEO optimization with meta tags and Schema.org structured data
- Google Fonts (Poppins and Inter)
- Planned integrations for WhatsApp contact and email

**Database Configuration**:
- PostgreSQL database via `DATABASE_URL` environment variable
- Migration files stored in `./migrations`
- Schema definitions in `./shared/schema.ts`