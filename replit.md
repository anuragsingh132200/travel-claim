# Travel Claim Submission Application

## Overview

This is a full-stack web application for submitting employee travel expense claims. Built with React (Vite), Express.js, and configured to submit form data to Google Apps Script for processing. The application uses a modern component-based architecture with shadcn/ui components and Tailwind CSS for styling.

The primary purpose is to provide employees with a professional, form-heavy interface to submit travel reimbursement claims including personal information, travel details, and banking information for payment processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- **React 18** with TypeScript for type safety and component-based UI
- **Vite** as the build tool and development server for fast HMR and optimized production builds
- **Wouter** for client-side routing (lightweight alternative to React Router)

**UI Component System**
- **shadcn/ui** components built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with Material Design 3 principles
- Custom design system following the "new-york" style variant with neutral base colors
- Responsive design with mobile-first approach

**Form Management**
- **React Hook Form** for form state management and validation
- **Zod** schema validation integrated via @hookform/resolvers
- Shared validation schemas between frontend and backend

**State Management**
- **TanStack Query (React Query)** for server state management
- Custom query client configuration with credential-based requests
- Toast notifications for user feedback via Radix UI Toast

**Design Principles**
- Material Design 3 approach for enterprise application clarity
- Professional blue color scheme (220 85% 50%) for trust and corporate identity
- Inter font family for clean, readable forms
- Dark mode support with HSL-based color system

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for the REST API server
- **ESM modules** (type: "module") for modern JavaScript syntax
- Custom middleware for request logging and JSON body parsing with raw body preservation

**Development Setup**
- **tsx** for TypeScript execution in development
- **esbuild** for production builds with tree-shaking
- Vite middleware integration for serving frontend in development

**API Design**
- API routes prefixed with `/api`
- Currently minimal backend - routes.ts is a template for future API endpoints
- Storage abstraction layer with interface-based design for future database integration

**Storage Layer**
- **IStorage interface** defining CRUD operations
- **MemStorage** in-memory implementation as default
- Prepared for database migration with Drizzle ORM configuration

### External Dependencies

**Form Submission**
- **Google Apps Script Web App** - Primary data destination for form submissions
- Endpoint: `https://script.google.com/macros/s/AKfycbzqXQoDMfwQsG137zP5HdsxgrABkh9e0tvskte3UjZz0bU9DJWvUy6CnltzQYoLw9Vr_Q/exec`
- Accepts POST requests with travel claim data including an "action" field

**Database (Configured but Not Active)**
- **Drizzle ORM** with PostgreSQL dialect configured
- **Neon Database** (@neondatabase/serverless) as the PostgreSQL provider
- Schema defined in `shared/schema.ts` with User model
- Migration files configured to output to `./migrations`
- Database URL expected via `DATABASE_URL` environment variable
- Note: Database integration is prepared but not currently utilized; the app uses in-memory storage

**Session Management (Configured)**
- **connect-pg-simple** for PostgreSQL session storage (prepared for future use)

**UI Component Dependencies**
- **Radix UI** primitives for accessible, unstyled components
- **Lucide React** for icon system
- **date-fns** for date manipulation
- **class-variance-authority** and **clsx** for conditional className management
- **cmdk** for command palette functionality
- **embla-carousel-react** for carousel components

**Development Tools**
- **Replit plugins** for development banner, cartographer, and runtime error overlay
- **PostCSS** with Autoprefixer for CSS processing

### Data Flow

1. User fills out travel claim form with validation
2. Form data validated against Zod schema on client-side
3. On submit, data sent to Google Apps Script endpoint
4. Success/error feedback displayed via toast notifications
5. Backend storage layer (currently in-memory) ready for future claim tracking

### Security Considerations

- Form validation on both client and server (via shared schema)
- Sensitive banking information (account number, IFSC code) collected
- HTTPS required for production deployment
- Session management prepared for authentication layer