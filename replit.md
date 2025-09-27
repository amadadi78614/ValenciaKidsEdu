# Valencia Primary School Learning Hub

## Overview

Valencia Primary School Learning Hub is a comprehensive educational web application designed for Grade R through Grade 3 students. The platform provides interactive learning experiences aligned with the CAPS curriculum, featuring educational games, worksheets, multimedia content, and administrative tools. The application serves students, parents, teachers, and administrators with tailored experiences for each user type.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with React 18 using TypeScript and modern web technologies:

- **Framework**: React with Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui design system
- **Styling**: Tailwind CSS with custom grade-specific color themes and CSS variables
- **Form Handling**: React Hook Form with Zod validation resolvers
- **Typography**: Custom font stack featuring Nunito, DM Sans, Fira Code, and Geist Mono

The application follows a component-based architecture with clear separation between pages, reusable UI components, games, and multimedia elements. Grade-specific theming provides visual consistency while maintaining distinct identities for each grade level.

### Backend Architecture
The server-side implements a REST API using Node.js and Express:

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js with TypeScript for type safety
- **API Design**: RESTful endpoints organized by resource type (content, students, users, announcements)
- **Middleware**: Custom logging, error handling, and authentication middleware
- **Development**: Vite integration for seamless full-stack development experience

The backend follows a layered architecture with route handlers, storage abstraction layer, and middleware for cross-cutting concerns like authentication and logging.

### Database and ORM
Data persistence is handled through a PostgreSQL database with Drizzle ORM:

- **Database**: PostgreSQL with full schema definition in TypeScript
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Comprehensive schema covering users, students, content, progress tracking, announcements, and messaging
- **Validation**: Drizzle-Zod integration for runtime schema validation
- **Storage Layer**: Abstract storage interface allowing for different implementations (in-memory for development, PostgreSQL for production)

### Authentication and Authorization
The application implements role-based access control with simplified authentication:

- **User Roles**: Parent, teacher, and admin roles with different permission levels
- **Session Management**: Express sessions with PostgreSQL session store using connect-pg-simple
- **Route Protection**: Middleware-based authentication for protected API endpoints
- **Frontend Auth**: Query-based authentication state management with unauthorized behavior handling

### Content Management
The system provides comprehensive content management capabilities:

- **Content Types**: Support for worksheets, videos, audio files, and interactive games
- **Grade Organization**: Content categorized by grade levels (R, 1, 2, 3) and subjects (literacy, numeracy, life-skills)
- **Progress Tracking**: Student progress monitoring with completion rates and time tracking
- **Announcement System**: School-wide and grade-specific announcements with read/unread status

## External Dependencies

### Frontend Dependencies
- **Radix UI**: Complete set of accessible UI primitives for dialog, dropdown, form controls, and navigation components
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **React Hook Form**: Form management with validation and performance optimization
- **Class Variance Authority**: Type-safe component variants for consistent styling
- **date-fns**: Date manipulation and formatting utilities
- **Wouter**: Lightweight routing library for single-page application navigation

### Backend Dependencies
- **Drizzle ORM**: Modern TypeScript ORM with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider (@neondatabase/serverless)
- **Zod**: Schema validation library for runtime type checking
- **Connect PG Simple**: PostgreSQL session store for Express sessions
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution environment for development

### Development Tools
- **Vite**: Build tool with hot module replacement and optimized production builds
- **Replit Plugins**: Development environment integration with cartographer and dev banner
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **TypeScript**: Static type checking across the entire codebase

### Potential Integrations
- **Notion API**: Content management integration (@notionhq/client) for educational content creation and organization
- **Speech Synthesis**: Browser-based text-to-speech for phonics and reading activities
- **File Upload**: Support for multimedia content upload and management

The architecture prioritizes type safety, developer experience, and scalable content management while maintaining simplicity for educational use cases.