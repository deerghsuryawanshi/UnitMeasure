# Unit Converter Application

## Overview

This is a comprehensive unit conversion web application built with React and Express. The application provides fast, accurate conversions between different measurement units including length, area, volume, weight, temperature, time, energy, and currency. It features a modern, responsive design using shadcn/ui components and Tailwind CSS for styling.

The application serves as a free-to-use conversion tool with no registration requirements, offering both common unit conversions and live currency exchange rates.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints for unit conversions and currency exchange
- **Request Validation**: Zod schemas for type-safe request/response handling
- **Development Setup**: Vite middleware integration for hot module replacement
- **Error Handling**: Centralized error middleware with proper status codes

### Data Storage Solutions
- **Primary Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle with type-safe schema definitions
- **Caching**: In-memory storage implementation for exchange rates with 1-hour TTL
- **Session Storage**: PostgreSQL session store using connect-pg-simple

### Database Schema
- **Exchange Rates Table**: Stores currency conversion rates with base/target currency pairs, rates, and last updated timestamps
- **Schema Management**: Drizzle Kit for migrations and schema synchronization

### Authentication and Authorization
- No authentication system implemented - the application is designed as a free, open-access tool
- Session management infrastructure is present but not actively used for user authentication

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL provider via @neondatabase/serverless
- **Alternative**: Any PostgreSQL-compatible database via DATABASE_URL environment variable

### Third-Party APIs
- **Currency Exchange**: exchangerate-api.com for live currency conversion rates
- **API Key**: Optional EXCHANGE_API_KEY environment variable (free tier available)

### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit environment (@replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer)
- **Build Tools**: esbuild for server-side bundling, Vite for client-side building

### UI Component Libraries
- **Radix UI**: Comprehensive collection of unstyled, accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel component for potential future features

### Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Class Management**: clsx and class-variance-authority for conditional styling
- **Command Palette**: cmdk for search and command interfaces

### Type Safety and Validation
- **Runtime Validation**: Zod for schema validation and type inference
- **ORM Integration**: drizzle-zod for automatic schema-to-Zod conversion
- **Form Validation**: @hookform/resolvers for React Hook Form integration