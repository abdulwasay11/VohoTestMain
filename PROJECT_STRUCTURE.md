# Project Structure

```
VohoTest/
├── ARCHITECTURE.md                 # Detailed architecture documentation
├── README.md                       # Project overview and setup instructions
├── PROJECT_STRUCTURE.md            # This file
├── package.json                    # Node.js dependencies and scripts
├── package-lock.json               # Locked dependency versions
├── .env.example                    # Example environment variables
├── .env                            # Environment variables (gitignored)
├── .gitignore                      # Git ignored files
├── Dockerfile                      # Docker configuration
├── docker-compose.yml             # Docker Compose configuration
├── jest.config.js                 # Jest testing configuration
├── src/
│   ├── server.js                  # Main application entry point
│   ├── config/
│   │   └── database.js            # Database configuration
│   ├── models/
│   │   ├── index.js               # Model associations
│   │   ├── Tenant.js              # Tenant model
│   │   └── User.js                # User model
│   ├── controllers/
│   │   ├── authController.js      # Authentication controller
│   │   ├── tenantController.js    # Tenant controller
│   │   ├── vapiController.js      # Vapi integration controller
│   │   ├── dashboardController.js # Dashboard controller
│   │   └── auditController.js     # Audit logging controller
│   ├── services/
│   │   ├── authService.js         # Authentication service
│   │   ├── tenantService.js       # Tenant service
│   │   ├── vapiService.js         # Vapi mock service
│   │   └── auditService.js        # Audit logging service
│   ├── routes/
│   │   ├── authRoutes.js          # Authentication routes
│   │   ├── tenantRoutes.js        # Tenant routes
│   │   ├── vapiRoutes.js          # Vapi integration routes
│   │   ├── dashboardRoutes.js     # Dashboard routes
│   │   └── auditRoutes.js         # Audit logging routes
│   ├── middleware/
│   │   ├── tenantMiddleware.js    # Tenant identification middleware
│   │   └── authMiddleware.js      # Authentication middleware
│   └── utils/
├── public/
│   └── index.html                 # Simple frontend interface
├── tests/
│   ├── auth.test.js               # Authentication tests
│   ├── tenant.test.js             # Tenant tests
│   ├── vapi.test.js               # Vapi integration tests
│   ├── dashboard.test.js          # Dashboard tests
│   └── manualTest.js              # Manual test script
├── scripts/
│   └── init-db.js                 # Database initialization script
└── docs/
```

## Key Components

### Backend (src/)
- **server.js**: Main Express.js application
- **config/**: Configuration files (database)
- **models/**: Sequelize models for database entities
- **controllers/**: Request handlers for API endpoints
- **services/**: Business logic implementation
- **routes/**: API route definitions
- **middleware/**: Custom middleware functions
- **utils/**: Utility functions

### Frontend (public/)
- **index.html**: Simple frontend interface demonstrating the functionality

### Testing (tests/)
- **Unit/Integration tests**: Automated tests for all major components
- **manualTest.js**: Script for manual testing

### Documentation
- **README.md**: Project overview and setup instructions
- **ARCHITECTURE.md**: Detailed architecture documentation
- **PROJECT_STRUCTURE.md**: This file

### Deployment
- **Dockerfile**: Container configuration
- **docker-compose.yml**: Multi-container setup
- **.env**: Environment variables
- **.gitignore**: Git ignored files

## Design Patterns Used

### MVC Architecture
- **Models**: Data structure and database interactions
- **Views**: Frontend interface (simple HTML)
- **Controllers**: Request handling and response generation

### Service Layer
Business logic is separated into service classes to maintain clean controllers and enable reusability.

### Middleware Pattern
Custom middleware for tenant identification and authentication to ensure proper request handling.

### Singleton Pattern
Services like audit logging and Vapi integration are implemented as singletons for consistent state management.

## File Naming Conventions

- **PascalCase** for class names and constructors
- **camelCase** for variables and functions
- **kebab-case** for file names
- **UPPERCASE** for constants

## Code Organization Principles

1. **Separation of Concerns**: Each module has a single responsibility
2. **Modularity**: Components are loosely coupled and highly cohesive
3. **Scalability**: Structure allows for easy extension
4. **Maintainability**: Clear organization makes code easy to understand and modify
5. **Testability**: Modular structure facilitates unit testing