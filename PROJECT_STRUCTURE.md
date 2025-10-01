# Project Structure

This project follows a modern full-stack architecture with clearly separated frontend and backend directories.

## Directory Structure

```
.
├── src/
│   ├── client/                 # Frontend (React application)
│   │   ├── public/             # Public assets
│   │   ├── src/                # React source code
│   │   │   ├── components/     # Reusable UI components
│   │   │   ├── pages/          # Page components
│   │   │   ├── hooks/          # Custom React hooks
│   │   │   ├── contexts/       # React context providers
│   │   │   ├── styles/         # CSS/SCSS styles
│   │   │   ├── utils/          # Utility functions
│   │   │   ├── App.js          # Main App component
│   │   │   ├── index.js        # Entry point
│   │   │   └── ...
│   │   ├── package.json        # Frontend dependencies
│   │   └── ...
│   │
│   └── server/                 # Backend (Node.js + Express)
│       ├── controllers/        # Request handlers
│       ├── models/             # Database models (Mongoose)
│       ├── routes/             # API routes
│       ├── services/           # Business logic
│       ├── middleware/         # Custom middleware
│       ├── config/             # Configuration files
│       ├── utils/              # Utility functions
│       └── server.js           # Server entry point
│
├── package.json                # Root package.json (backend dependencies)
├── README.md
└── ...
```

## Frontend (React)

The frontend is built with Create React App and follows a component-based architecture:

- **Framework**: React with Create React App
- **State Management**: Built-in React state and Context API
- **Styling**: CSS Modules / Styled Components (depending on preference)
- **Routing**: React Router (if implemented)
- **Build Tool**: Webpack (via react-scripts)

To run the frontend:

```bash
cd src/client
npm start
```

## Backend (Node.js + Express)

The backend is built with Node.js and Express, using MongoDB as the database:

- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication
- **Structure**: MVC-like architecture with controllers, models, and services
- **Middleware**: Custom middleware for authentication, error handling, etc.

To run the backend:

```bash
npm start
```

## Development Workflow

1. **Install dependencies**:

   ```bash
   # Install backend dependencies
   npm install

   # Install frontend dependencies
   cd src/client
   npm install
   cd ../..
   ```

2. **Run in development mode**:

   ```bash
   # Run backend server
   npm run dev

   # In a separate terminal, run frontend
   cd src/client
   npm start
   ```

3. **Build for production**:

   ```bash
   # Build frontend
   npm run build-client

   # Run production server
   npm start
   ```

## Environment Variables

The application uses environment variables for configuration:

- **Backend**: Variables in root `.env` file
- **Frontend**: Variables in `src/client/.env` file (if needed)

## Data Flow

1. Frontend makes API requests to backend
2. Backend routes direct requests to appropriate controllers
3. Controllers use services for business logic
4. Services interact with MongoDB through Mongoose models
5. Backend returns JSON responses to frontend
6. Frontend updates UI based on responses

This separation allows for independent development of frontend and backend, easier testing, and better scalability.
