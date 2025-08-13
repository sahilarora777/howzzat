# SayHowzzat Cricket Academy Platform

## Overview

SayHowzzat is a premium cricket academy booking platform that provides indoor cricket training facilities. The application allows customers to book cricket sessions (single, group, or membership plans), view facility information, and contact the academy. The platform features a modern web interface with cricket-themed design elements and comprehensive booking management functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom cricket-themed color scheme and glassmorphism effects
- **State Management**: React Query (TanStack Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Type Safety**: Full TypeScript implementation across the stack
- **API Design**: RESTful API with structured route handlers
- **Development**: Hot module replacement with Vite integration for development workflow

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for testing and development

### Database Schema
- **Users**: Authentication and user management (username/password)
- **Bookings**: Customer booking records with session details, pricing, and status tracking
- **Time Slots**: Available booking slots with date, time, and availability status

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store
- **Security**: Environment-based configuration for database connections
- **Validation**: Zod schema validation for all data inputs and API requests

## External Dependencies

### Third-Party Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Unsplash Images**: Cricket-themed stock photography for facility showcase
- **Google Fonts**: Poppins and Inter font families for typography

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives including dialogs, forms, navigation menus
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component for image galleries

### Development Tools
- **Replit Integration**: Development environment optimization with runtime error overlays and code mapping
- **Font Awesome**: Additional icon support for cricket-specific icons
- **Date-fns**: Date manipulation and formatting utilities

### Design System
- **Custom Color Palette**: Cricket-themed colors (green, orange, yellow) with dark navy background
- **Glassmorphism Effects**: Modern UI aesthetic with transparent overlays and backdrop blur
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints