# YouTube Gaming T6V App

## Overview

A YouTube gaming content hub designed specifically for Android TV with a 10-foot UI experience. The application provides users with a way to browse gaming videos, live streams, and game categories through a TV-optimized interface with remote control navigation. Built as a full-stack web application using React for the frontend and Express for the backend, with Capacitor packaging for native Android TV APK deployment.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**UI Framework**: React with TypeScript, utilizing Vite as the build tool and development server.

**Component Library**: shadcn/ui components built on Radix UI primitives, providing accessible and customizable UI elements. The design system is specifically tailored for Android TV's 10-foot UI requirements with:
- Large touch targets and focus indicators
- Horizontal scrolling carousels for content browsing
- Remote control spatial navigation support
- Dark mode optimized color palette with gaming aesthetics

**Styling**: Tailwind CSS with custom design tokens defined for TV viewing distances. The color system uses HSL values with CSS variables for theming, featuring a dark charcoal background with vibrant accent colors (red-pink primary, electric purple secondary).

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router.

**State Management**: TanStack Query (React Query) for server state management and data fetching, with custom query client configuration.

**Navigation System**: Custom TV navigation implementation (`tvNavigation.ts`) that handles D-pad/arrow key navigation using spatial awareness to move focus between interactive elements on screen.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript support via tsx for development.

**API Design**: RESTful API architecture with `/api` prefix for all application routes. The backend uses a storage abstraction pattern with an `IStorage` interface to allow switching between different storage implementations.

**Session Management**: connect-pg-simple for PostgreSQL-backed session storage (indicated by dependencies).

**Development Setup**: Vite middleware integration for hot module replacement during development, with custom error overlay handling via Replit plugins.

### Database Architecture

**ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations.

**Database Provider**: Neon Database serverless PostgreSQL (indicated by `@neondatabase/serverless` dependency).

**Schema Design**: Three main tables defined in `shared/schema.ts`:
- `users`: Authentication with username/password
- `favorites`: User's saved videos and channels with metadata
- `preferences`: User settings including favorite game genres and notification preferences

**Validation**: Zod schemas integrated with Drizzle for runtime type validation using `drizzle-zod`.

**Migrations**: Schema migrations managed through `drizzle-kit` with migration files stored in `/migrations` directory.

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives for accessible, unstyled components
- Embla Carousel for carousel/slider functionality
- cmdk for command palette interfaces
- Lucide React for icon components

**Styling & Design**:
- Tailwind CSS for utility-first styling
- class-variance-authority for variant-based component styling
- Google Fonts (Inter, Roboto) for typography optimized for TV displays

**Development Tools**:
- Replit-specific plugins for development experience (cartographer, dev-banner, runtime error modal)
- TypeScript for type safety across client and server
- ESBuild for production server bundling

**Form Handling**:
- React Hook Form for form state management
- Hookform resolvers for validation integration

**Date Utilities**: date-fns for date formatting and manipulation

### Design Decisions

**10-Foot UI Optimization**: The entire interface is designed for viewing from 10 feet away, requiring:
- Larger text sizes (minimum text-lg for body, up to text-6xl for hero titles)
- Generous spacing (minimum p-4, up to p-12 for sections)
- High contrast colors for readability
- Clear focus indicators (4px borders with scale transforms)

**Spatial Navigation**: Custom implementation over library solutions to provide precise control over TV remote navigation behavior, with directional finding based on geometric positioning of elements.

**Component Architecture**: Separation of UI components into reusable pieces (VideoCard, GameCategoryCard, TVCarousel) that can be composed into pages, with consistent focus states and keyboard navigation support.

**Shared Code**: TypeScript paths configured to share code between client and server via `@shared` alias, particularly for database schemas and validation.

**Storage Abstraction**: Initial implementation uses in-memory storage (`MemStorage`) to allow development without database setup, with interface designed to swap in database-backed implementation.

### Android TV Deployment

**Platform**: Capacitor-based native Android TV application

**Build System**: 
- Web assets built with Vite and bundled into Capacitor Android project
- AndroidManifest.xml configured for Android TV with leanback launcher support
- Landscape orientation enforced for TV viewing
- TV banner image (320x180) included for app launcher

**Package Details**:
- Package ID: `com.t6vgaming.androidtv`
- App Name: T6V Gaming
- Minimum SDK: 23 (Android 6.0)

**Build Process**: APK builds require Android Studio and Java JDK on local machine or CI/CD pipeline. See `BUILD_APK_INSTRUCTIONS.md` for detailed build instructions.

**Recent Changes** (October 2025):
- Converted web application to native Android TV APK using Capacitor
- Configured AndroidManifest.xml with leanback launcher and TV-specific features
- Added TV banner image and landscape orientation
- Implemented spatial navigation for remote control (D-pad) support
- Optimized UI for 10-foot viewing distance with larger text and focus indicators