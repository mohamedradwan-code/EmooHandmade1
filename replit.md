# Overview

EmooHandmade is a full-stack e-commerce website for an Egyptian embroidery business specializing in handcrafted wedding handkerchiefs, baby clothes, embroidery frames, custom caps, and printing services. The project implements a complete showcase website with product galleries, contact forms, WhatsApp integration for orders, and a sophisticated design system based on Egyptian royal aesthetics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom Egyptian color palette and design tokens
- **Component Library**: Radix UI primitives with shadcn/ui components for consistent, accessible UI
- **Internationalization**: Custom language context system supporting Arabic (RTL) and English (LTR)
- **State Management**: React Query (TanStack Query) for server state and React Context for global state
- **Forms**: React Hook Form with Zod validation for robust form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API
- **Language**: TypeScript for full-stack type safety
- **Development**: Vite for fast development server and hot module replacement
- **Production Build**: ESBuild for optimized production bundles

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle for type-safe database operations with schema definitions
- **Migrations**: Drizzle Kit for database schema management
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user model with username/password authentication
- **Security**: Prepared for secure authentication implementation

## Design System and Theming
- **Color Palette**: Custom Egyptian-inspired colors (Ivory, Blush, Nile Blue, Royal Gold, etc.)
- **Typography**: Multi-font system supporting Arabic (Amiri, Cairo, Tajawal) and English (Poppins, Playfair Display)
- **Components**: Comprehensive UI component library with consistent theming
- **Responsive Design**: Mobile-first approach with RTL/LTR layout support

## Performance Optimizations
- **Bundle Optimization**: Vite for efficient bundling and tree-shaking
- **Image Handling**: Lazy loading and responsive image support
- **Development Tools**: Hot module replacement and error overlay for development
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

# External Dependencies

## Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Form validation resolvers

## UI Component Libraries
- **Radix UI**: Headless UI component primitives for accessibility
- **shadcn/ui**: Pre-built component system based on Radix UI
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for styling
- **clsx**: Conditional className utility

## Database and ORM
- **Drizzle ORM**: Type-safe SQL ORM for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-zod**: Zod schema integration for type validation

## Development and Build Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast JavaScript bundler for production
- **TypeScript**: Type checking and compilation
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay

## External Services Integration
- **WhatsApp Business API**: Customer communication and order management
- **Font Services**: Google Fonts for typography (Poppins, Playfair Display, Amiri)
- **Image CDN**: Unsplash for product and category imagery
- **Audio Services**: Background ambient audio for user experience

## Session and Storage
- **connect-pg-simple**: PostgreSQL session store for Express
- **express-session**: Server-side session management
- **PostgreSQL**: Primary database for production data storage

## Validation and Utilities
- **Zod**: Runtime type validation and schema definitions
- **date-fns**: Date manipulation and formatting utilities
- **nanoid**: Unique ID generation for entities