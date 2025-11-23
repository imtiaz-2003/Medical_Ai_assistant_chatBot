# MediPro AI - Advanced Medical Assistant

## Overview

MediPro AI is a medical assistant chatbot web application that provides AI-powered health information and guidance. The application features a modern, premium UI with glassmorphism effects, dark/light mode support, and interactive health category selection. Built as a full-stack TypeScript application, it uses a free LLM approach with rule-based responses for medical queries across various health categories including fever, skin issues, diet, stress, body pains, sleep, and medication information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and API caching

**UI Component System**
- Radix UI primitives for accessible, unstyled components (dialogs, accordions, dropdowns, etc.)
- shadcn/ui component library following the "New York" style variant
- Tailwind CSS for utility-first styling with custom design tokens
- Custom CSS variables for theme support (light/dark modes)
- Glassmorphism effects using backdrop-blur and transparency

**Design System**
- Typography: Poppins (headings/UI), Inter (body text)
- Color scheme: Blue gradient primary (#4DA8FF → #0A75E8), neutral base colors
- Spacing: Tailwind spacing units (2, 4, 6, 8, 12, 16, 20)
- Container: 950px max-width, center-aligned
- Responsive: Single column mobile, optimized desktop layout

**State Management**
- React Query for async state and API calls
- Local component state with React hooks (useState, useRef, useEffect)
- LocalStorage for chat history persistence (key: "medipro-chat-history")
- Theme state managed via Context API (ThemeProvider)

**Key Features**
- Real-time chat interface with typing indicators
- Health category quick-selection chips
- Message actions (copy, download as PDF using html2canvas + jsPDF)
- Custom toast notification system
- About modal with medical disclaimer
- Auto-scroll to latest message
- Chat history cleared on user action

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Dual entry points: development (index-dev.ts) and production (index-prod.ts)
- CORS enabled for cross-origin requests

**Development vs Production**
- Development: Vite middleware integration for HMR and asset serving
- Production: Static file serving from pre-built dist/public directory
- Both modes serve the SPA with fallback to index.html for client-side routing

**API Design**
- RESTful endpoint: POST /api/chat
- Request: `{ message: string, category?: string }`
- Response: `{ reply: string }`
- Rule-based response system using keyword matching (no external AI APIs)

**Response Logic**
- Pattern matching on lowercase message content
- Predefined responses for health categories: fever, diet, stress, pain, sleep, medicine
- Fallback response for unmatched queries with medical disclaimer

**Data Storage**
- In-memory storage implementation (MemStorage class)
- User schema defined but not actively used in chat flow
- Chat messages stored client-side only (LocalStorage)

### External Dependencies

**Third-Party UI Libraries**
- Radix UI suite (~25 component primitives): accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, hover-card, label, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip, toggle, navigation-menu, menubar, context-menu, collapsible, aspect-ratio
- class-variance-authority (CVA) for component variant styling
- clsx + tailwind-merge for className composition
- cmdk for command palette/search functionality
- lucide-react for icon components
- vaul for drawer component
- embla-carousel-react for carousel functionality
- react-day-picker for calendar/date picking
- recharts for chart components
- input-otp for OTP input fields

**PDF Generation**
- html2canvas: Captures chat container as canvas
- jsPDF: Converts canvas to downloadable PDF document

**Database & ORM**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless driver (@neondatabase/serverless)
- Schema defined in shared/schema.ts but not actively used for chat functionality
- Migration support via drizzle-kit

**Session Management**
- connect-pg-simple for PostgreSQL session store (configured but chat doesn't require sessions)

**Development Tools**
- tsx for TypeScript execution in development
- esbuild for production server bundling
- Replit-specific plugins: runtime error modal, cartographer, dev banner

**Validation & Forms**
- Zod for schema validation
- drizzle-zod for database schema validation
- @hookform/resolvers for form validation integration with react-hook-form

**Utilities**
- date-fns for date manipulation
- nanoid for unique ID generation (used in dev server)
- @jridgewell/trace-mapping for source map support

**Note**: The application is designed to work without paid external APIs. The database configuration exists but is not essential for core chat functionality, which relies on client-side storage and rule-based responses.