# Full Stack MERN Authentication App

A complete authentication system built with the MERN stack (MongoDB, Express, React, Node.js) featuring JWT-based authentication, email verification, and password reset functionality.

## Features

- User registration with email verification
- Secure login/logout with JWT HTTP-only cookies
- Email OTP verification for account verification
- Password reset via email OTP
- Protected routes with authentication middleware
- Responsive UI with TailwindCSS
- Toast notifications for user feedback
- Environment-based configuration

## Tech Stack

### Frontend
- React 19 with Vite
- React Router DOM for client-side routing
- Axios for HTTP requests
- React Toastify for notifications
- TailwindCSS for styling

### Backend
- Node.js with Express 5
- MongoDB with Mongoose ODM
- bcryptjs for password hashing
- jsonwebtoken for authentication
- cookie-parser for cookie handling
- cors for cross-origin requests
- dotenv for environment variables
- nodemailer for email service
- nodemon for development

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or cloud)
- Email service credentials (for nodemailer)

## Quick Start

### 1. Clone the repository
```bash
git clone <repository-url>
cd E:\Portfolio Projects\Full Stack\auth
```

### 2. Install dependencies
#### Backend
```bash
cd server
npm install
```

#### Frontend
```bash
cd ../client
npm install
```

### 3. Configure environment variables
Create `.env` files in both `server/` and `client/` directories:

**server/.env**
```env
PORT=4000
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
SENDER_EMAIL=your_email@gmail.com
EMAIL_PASSWORD=your_email_app_password
MONGODB_URI=mongodb://localhost:27017/authdb
```

**client/.env**
```env
VITE_API_URL=http://localhost:4000/api
```

### 4. Start the development servers
#### Backend
```bash
# From server directory
npm run server  # Uses nodemon
# or
npm start       # Uses node
```

#### Frontend
```bash
# From client directory
npm run dev
```

### 5. Access the application
- Frontend: http://localhost:5173
- Backend API: http://localhost:4000

## Environment Variables

### Backend (`server/.env`)
| Variable | Description | Default/Example |
|----------|-------------|-----------------|
| `PORT` | Server port | `4000` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `JWT_SECRET` | Secret for signing JWT tokens | `your_strong_secret` |
| `NODE_ENV` | Environment mode | `development` |
| `SENDER_EMAIL` | Email address for sending OTPs | `your_email@gmail.com` |
| `EMAIL_PASSWORD` | Email password or app password | `your_app_password` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/authdb` |

### Frontend (`client/.env`)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Base URL for API calls | `http://localhost:4000/api` |

## API Endpoints

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | Login user | No |
| POST | `/logout` | Logout user (clear cookie) | No |
| POST | `/send-verify-otp` | Send verification OTP | Yes |
| POST | `/verify-account` | Verify account with OTP | Yes |
| POST | `/is-auth` | Check authentication status | Yes |
| POST | `/send-reset-otp` | Send password reset OTP | No |
| POST | `/reset-password` | Reset password with OTP | No |

### User Routes (`/api/user`)
*(Currently placeholder - extend as needed)*

## Project Structure
```
auth/
├── client/                  # Frontend React application
│   ├── public/              # Static assets
│   └── src/
│       ├── assets/          # Images, icons
│       ├── components/      # Reusable UI components
│       ├── context/         # React Context (auth state)
│       ├── pages/           # Page components
│       ├── App.jsx          # Routing
│       ├── main.jsx         # Entry point
│       └── index.css        # Tailwind CSS
├── server/                  # Backend Express application
│   ├── config/              # Configuration (DB, email)
│   ├── controllers/         # Request handlers
│   ├── middleware/          # Custom middleware (auth)
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API route definitions
│   ├── server.js            # Express app entry
│   └── package.json
├── client/package.json      # Frontend dependencies
├── server/package.json      # Backend dependencies
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with Vite, React, Express, and MongoDB
- Inspired by modern authentication best practices
- Utilizes industry-standard packages for security and reliability