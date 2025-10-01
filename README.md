# Voho Senior Software Engineer – Technical Test

## Objective

Build a mini multi-tenant SaaS module that demonstrates ability to design secure, scalable, and maintainable software.

## 🚀 Features Implemented

1. **Multi-Tenant SaaS Basics**

   - Tenant Auth: User signup/login works and ties to a tenant
   - Subdomain/Tenant Routing: Each tenant resolves by subdomain
   - Tenant Isolation: Data from one tenant cannot be accessed by another
   - Configurable Branding: Allow tenant owners to set logo/name/color

2. **Integration (Mock External API)**

   - Added a simple integration with a voice/AI API (mocked Vapi)
   - Call the mock API when a user action happens ("make test call" button)

3. **Dashboard**

   - Role-based Access: Admin vs. normal user dashboards
   - Metrics Displayed: Show analytics (number of calls, active users)
   - Real-Time / Near Real-Time: Dashboard updates when new activity happens

4. **Security**

   - Password Hashing: No plain-text storage
   - JWT or Secure Sessions: Tokens must not be easily forgeable
   - Tenant Data Isolation: Prove it works (attempt cross-tenant data access)
   - Audit Logging: Basic logs for auth and usage events

5. **Code Quality & Architecture**
   - Clean Code Structure: Logical modules/components
   - ENV Config: No hardcoded secrets or API keys
   - Testing: Unit/integration tests for key flows
   - Scalability: Brief notes on how it would scale

## 📋 Requirements

- Node.js >= 14.x
- MongoDB >= 4.x

## 🛠️ Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd VohoTest
   ```

2. **Install dependencies**

   ```bash
   npm run setup
   ```

   Or install manually:

   ```bash
   # Install backend dependencies
   npm install

   # Install frontend dependencies
   cd src/client
   npm install
   cd ../..
   ```

3. **Set up the database**

   - Make sure MongoDB is running on your system
   - Update the `.env` file with your MongoDB connection string

4. **Configure environment variables**

   - Copy `.env.example` to `.env` and update values as needed
   - Make sure to change the `JWT_SECRET` in production

5. **Development Workflow**

   Start both frontend and backend in development mode:

   ```bash
   npm run dev:all
   ```

   Or start them separately:

   ```bash
   # In one terminal, start the backend
   npm run dev

   # In another terminal, start the frontend
   npm run dev-client
   ```

6. **Build the frontend**

   ```bash
   npm run build-client
   ```

7. **Run the application**

   ```bash
   npm start
   ```

8. **Run tests**
   ```bash
   npm test
   ```

## 🐳 Docker Setup (Alternative)

You can also run the application using Docker:

1. **Build and start the services**

   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3000/api

## 🏗️ Architecture Notes

### Multi-Tenant Architecture

The application uses a shared database with shared schema approach. Each tenant is identified by a unique subdomain, and all data is scoped to the tenant through the tenant ID. This approach allows for efficient resource utilization while maintaining data isolation.

### Project Structure

The application follows a modern full-stack architecture with clearly separated frontend and backend directories:

```
src/
├── client/          # Frontend (React application)
└── server/          # Backend (Node.js + Express)
```

### Frontend Architecture

The frontend is built with Create React App and includes:

- Responsive design that works on mobile and desktop
- Beautiful UI with gradient backgrounds and smooth animations
- Tab-based navigation between registration, login, and call functionality
- Real-time feedback for user actions

### Security Implementation

- Passwords are hashed using bcrypt with a cost factor of 10
- JWT tokens are used for authentication with a 24-hour expiration
- All HTTP headers are secured using Helmet.js
- CORS is configured to prevent unauthorized cross-origin requests
- Audit logging captures all authentication and API events

### Scalability Considerations

- Database: The current implementation uses a shared database approach which works well for small to medium applications. For larger scale, we could implement:
  - Database sharding by tenant
  - Read replicas for reporting queries
  - Connection pooling for better performance
- Caching: Redis could be implemented for:
  - Session storage
  - Frequently accessed tenant configurations
  - API response caching
- Load Balancing: The stateless nature of the application allows for horizontal scaling behind a load balancer
- Microservices: High-traffic features like the Vapi integration could be separated into dedicated services

### Data Isolation

Tenant data isolation is enforced at multiple levels:

1. Database level: All queries include tenant ID filtering
2. Application level: Middleware validates tenant access
3. API level: Routes are protected and scoped to tenants

## 🧪 Testing

The application includes unit and integration tests for critical functionality:

- Authentication flows (signup, login)
- Tenant routing and isolation
- Vapi API integration
- Dashboard data retrieval

Run tests with:

```bash
npm test
```

## 📚 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tenants

- `POST /api/tenants` - Create a new tenant
- `GET /api/tenants/:subdomain` - Get tenant by subdomain
- `PUT /api/tenants/:tenantId/branding` - Update tenant branding

### Vapi Integration

- `POST /api/vapi/call` - Make a test call
- `GET /api/vapi/stats` - Get call statistics

### Dashboard

- `GET /api/dashboard/admin` - Admin dashboard
- `GET /api/dashboard/user` - User dashboard

### Audit Logs

- `GET /api/audit/tenant` - Get tenant audit logs (admin only)
- `GET /api/audit/user` - Get user audit logs

## 🎯 Example Usage

1. Create a tenant:

   ```bash
   curl -X POST http://localhost:3000/api/tenants \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Acme Corp",
       "subdomain": "acme",
       "primaryColor": "#FF0000",
       "secondaryColor": "#00FF00"
     }'
   ```

2. Register a user for the tenant:

   ```bash
   curl -X POST http://acme.localhost:3000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "email": "admin@acme.com",
       "password": "password123",
       "firstName": "Admin",
       "lastName": "User",
       "subdomain": "acme"
     }'
   ```

3. Login:

   ```bash
   curl -X POST http://acme.localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{
       "email": "admin@acme.com",
       "password": "password123"
     }'
   ```

4. Make a test call:
   ```bash
   curl -X POST http://acme.localhost:3000/api/vapi/call \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -d '{
       "phoneNumber": "+1234567890"
     }'
   ```

## 🔒 Security Considerations

1. All passwords are hashed using bcrypt
2. JWT tokens are used for authentication with proper expiration
3. Tenant isolation is enforced at the database level
4. Audit logs capture all important events
5. Helmet.js is used to secure HTTP headers
6. CORS is properly configured

## 🌐 Frontend Interface

The application includes a modern React frontend interface accessible at:

- http://localhost:3000

The frontend demonstrates:

- Tenant identification based on subdomain
- User registration and login
- Making test calls through the Vapi integration
- Beautiful, responsive design with tab-based navigation

To test with different tenants, you can:

1. Add entries to your `/etc/hosts` file:
   ```
   127.0.0.1 acme.localhost
   127.0.0.1 beta.localhost
   ```
2. Access the application through these subdomains:
   - http://acme.localhost:3000
   - http://beta.localhost:3000
