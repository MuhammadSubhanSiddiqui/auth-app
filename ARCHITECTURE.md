# Architecture Overview

## System Overview
This is a full-stack MERN authentication application with:
- **Frontend**: React (Vite) with TailwindCSS
- **Backend**: Express.js with MongoDB (Mongoose)
- **Authentication**: JWT-based with HTTP-only cookies
- **Email Verification**: Nodemailer for OTP delivery
- **State Management**: React Context API

## Tech Stack
- **Frontend**: React 19, Vite, React Router DOM, Axios, React Toastify, TailwindCSS
- **Backend**: Node.js, Express 5, MongoDB, Mongoose, bcryptjs, jsonwebtoken, cookie-parser, cors, dotenv, nodemailer, nodemon
- **Dev Tools**: ESLint, Globals

## Core Design Patterns
1. **Middleware Pattern**: Express middleware for authentication (`userAuth`), CORS, JSON parsing
2. **Controller Pattern**: Separation of route handlers (`authController.js`) from route definitions
3. **Service Layer**: Database operations encapsulated in Mongoose models (`userModel.js`)
4. **Context API**: Global state management for user authentication state (`appcontext.jsx`)
5. **Environment Configuration**: Environment-specific settings via `dotenv`

## Data Flow
```mermaid
sequenceDiagram
    participant Client as React Frontend
    participant API as Express API
    participant DB as MongoDB
    participant Email as Email Service

    Client->>API: HTTP Request (e.g., /api/auth/register)
    API->>DB: Find user by email
    alt User exists
        API-->>Client: 400 Error (User exists)
    else User new
        API->>DB: Save new user
        API->>Email: Send welcome email
        API-->>Client: 200 Success + Set JWT cookie
    end

    Client->>API: HTTP Request with cookie (e.g., /api/auth/is-auth)
    API->>API: Verify JWT via middleware
    API-->>Client: 200 Success (authenticated)

    Client->>API: POST /api/auth/send-verify-otp
    API->>DB: Find user by ID from middleware
    API->>Email: Send OTP
    API-->>Client: 200 Success

    Client->>API: POST /api/auth/verify-account with OTP
    API->>DB: Validate OTP and expiry
    alt Valid
        API->>DB: Update user verification status
        API-->>Client: 200 Success
    else Invalid
        API-->>Client: 400 Error (Invalid/Expired OTP)
    end
```

## Component Interaction
```mermaid
graph TD
    A[React App] --> B[BrowserRouter]
    B --> C[Routes]
    C --> D[Home Page]
    C --> E[Login Page]
    C --> F[Email Verify Page]
    C --> G[Reset Password Page]
    E --> H[Auth Context]
    F --> H
    G --> H
    H --> I[Axios API Calls]
    I --> J[Express API]
    J --> K[Auth Controller]
    K --> L[User Model]
    K --> M[Nodemailer Service]
    L --> N[(MongoDB)]
```

## Directory Structure
```
auth/
├── client/                  # Frontend React application
│   ├── public/              # Static assets
│   └── src/
│       ├── assets/          # Images, icons, SVGs
│       ├── components/      # Reusable components (Header, Navbar)
│       ├── context/         # React Context (appcontext.jsx)
│       ├── pages/           # Page components (Home, Login, etc.)
│       ├── App.jsx          # Root component with routing
│       ├── main.jsx         # Entry point
│       └── index.css        # Global styles (Tailwind)
├── server/                  # Backend Express application
│   ├── config/              # Configuration files
│   │   ├── mongodb.js       # Database connection
│   │   └── nodemailer.js    # Email service setup
│   ├── controllers/         # Request handlers
│   │   └── authController.js
│   ├── middleware/          # Custom middleware
│   │   └── userauth.js      # JWT verification middleware
│   ├── models/              # Database models
│   │   └── userModel.js     # Mongoose schema for users
│   ├── routes/              # API route definitions
│   │   ├── authRoutes.js    # Authentication endpoints
│   │   └── userRoutes.js    # User-related endpoints (placeholder)
│   ├── server.js            # Express app entry point
│   └── package.json         # Backend dependencies
├── client/package.json      # Frontend dependencies
└── README.md                # Project documentation
```

## Key Design Decisions & Trade-offs
1. **JWT in HTTP-only Cookies**: 
   - *Decision*: Store JWT in HTTP-only, secure cookies instead of localStorage
   - *Trade-off*: Prevents XSS attacks but requires CSRF protection (mitigated by SameSite attributes)
   - *Alternative*: localStorage with refresh tokens (more complex, vulnerable to XSS)

2. **Context API vs Redux/Zustand**:
   - *Decision*: Use React Context for global auth state
   - *Trade-off*: Simpler for small apps; avoids extra bundle size
   - *Limitation*: May cause re-renders in large apps (mitigated by splitting context)

3. **Express.js vs Other Frameworks**:
   - *Decision*: Express for minimalism and familiarity
   - *Trade-off*: Less built-in features than NestJS but more lightweight

4. **MongoDB vs SQL**:
   - *Decision*: MongoDB for flexible schema and ease with JavaScript
   - *Trade-off*: No ACID transactions by default (acceptable for auth)

5. **Vite vs Create React App**:
   - *Decision*: Vite for faster development experience
   - *Trade-off*: Smaller ecosystem but superior performance

## State/Data Management
- **Frontend**: 
  - Auth state (user, token) managed via React Context
  - Form state handled locally with React useState
  - API caching: None (requests made on demand)
- **Backend**:
  - Stateless authentication via JWT
  - Session data stored in JWT claims (user ID)
  - Database: User schema includes verification status, OTP fields, timestamps

## Security Considerations
- Passwords hashed with bcrypt (salt rounds: 10)
- JWT signed with strong secret (7-day expiry)
- HTTP-only, Secure, SameSite cookies for token storage
- CORS restricted to frontend origin
- Environment variables for secrets (via .env)
- Input validation in controllers (basic presence checks)
- Rate limiting: Not implemented (would add for production)

## Scalability & Performance
- Horizontal scaling: Stateless backend allows multiple instances
- Database: MongoDB sharding possible for user collection
- Caching: Redis could be added for OTP storage (current: in-memory user model)
- Bundle splitting: Vite provides code splitting by default
- Image optimization: Assets served as static files