# RJ Master Plumbing & Renovators

## Overview

This is a frontend-only marketing website for RJ Master Plumbing & Renovators, a plumbing and renovation service company targeting the Western Cape, South Africa. The project is designed as a static site with no backend API requirements, database connections, or authentication systems. It focuses heavily on SEO optimization and professional presentation of services.

The site includes pages for Home, Services, Areas (service locations), Reviews (with localStorage persistence), and Contact forms. All data operations are client-side only.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for async state, React hooks for local state
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Component Library**: shadcn/ui (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and entry effects
- **Forms**: React Hook Form with Zod validation

### Build System
- **Bundler**: Vite for development and client builds
- **Server Bundler**: esbuild for production server bundle
- **TypeScript**: Strict mode enabled with path aliases (@/ for client, @shared/ for shared code)

### Project Structure
- `client/` - React frontend application
- `client/src/components/ui/` - shadcn/ui component library
- `client/src/pages/` - Page components (Home, Services, Areas, Reviews, Contact)
- `client/src/hooks/` - Custom React hooks
- `server/` - Express server for serving static files (minimal, no API routes)
- `shared/` - Shared schemas and types between client/server

### Data Persistence
- **Reviews**: Stored in browser localStorage under key 'rj-plumbing-reviews'
- **Contact Forms**: Simulated submission (console logging only in current implementation)
- **No Database Required**: The drizzle.config.ts exists for template compatibility but is not actively used

### SEO Implementation
- React Helmet for dynamic meta tags and page titles
- JSON-LD structured data for LocalBusiness schema
- Semantic HTML structure with proper heading hierarchy

### Design Decisions
- Mobile-first responsive design
- Premium slate and blue color palette with construction gold accent
- Montserrat font for display headings, Inter for body text
- 6-star rating system (non-standard, per project requirements)

## External Dependencies

### UI Libraries
- Radix UI primitives (dialogs, dropdowns, forms, etc.)
- Lucide React icons
- Embla Carousel for carousels
- Vaul for drawer components
- CMDK for command palette

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for Zod integration

### Utilities
- date-fns for date formatting
- class-variance-authority for component variants
- clsx and tailwind-merge for className utilities

### Development
- Vite with React plugin
- Replit-specific plugins (runtime error overlay, cartographer, dev banner)
- PostCSS with Tailwind and Autoprefixer