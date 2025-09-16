# Reverse Proxy Logger

A full-stack application for monitoring and logging HTTP requests through a reverse proxy, with authentication and configurable logging rules.

## Repository Setup

```bash
# Clone the repository
git clone https://github.com/jiaabid/Reverse-Proxy-Logger.git
cd reverse-proxy-logger

# Install dependencies for both backend and frontend
npm run setup     # This will run npm install in both directories
```

## Requirements

- Node.js 16.x or higher
- MongoDB 4.4 or higher
- Git

## Features

- **Authentication System**
  - User registration and login
  - Secure session management with httpOnly JWT cookies
  - Protected routes and API endpoints

- **Reverse Proxy**
  - Proxies requests to configurable target (default: JSONPlaceholder API)
  - Path rewriting (/api/* → /*)
  - Request/response logging with configurable rules

- **Request Logging**
  - Captures method, path, status, headers, timing
  - Configurable header redaction
  - Path whitelist support
  - Search and filtering capabilities

- **Modern Stack**
  - Backend: Node.js, Express, TypeScript, MongoDB
  - Frontend: React, Vite, TypeScript, TailwindCSS
  - Clean UI with shadcn-inspired components
## Quick Start

### Backend Setup

```bash
cd backend
cp .env.example .env    # Configure MongoDB URI and other settings
npm install
npm run dev
```

Server runs on http://localhost:4000

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs on http://localhost:5173

### Default Credentials
- Email: admin@example.com
- Password: admin123

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Notes
- Auth uses httpOnly cookie; SameSite=Lax. 
- Proxy target = jsonplaceholder; paths under /api/* are forwarded after stripping /api.
- Settings endpoints exist to toggle logging rules.
