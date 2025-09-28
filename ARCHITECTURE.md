# Voho SaaS Application Architecture

## Overview

This document provides a detailed overview of the architecture and implementation of the Voho multi-tenant SaaS application.

## System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Gateway    │    │   Database      │
│   (Browser)     │◄──►│   (Express.js)   │◄──►│   (PostgreSQL)  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │   Microservices  │
                    │   (Vapi Mock)    │
                    └──────────────────┘
```

### Technology Stack

- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **Testing**: Jest and Supertest
- **Deployment**: Docker and Docker Compose
- **Frontend**: Vanilla JavaScript with HTML/CSS

## Multi-Tenant Implementation

### Tenant Identification

Tenants are identified by subdomains:

- `acme.example.com` → Tenant "Acme"
- `beta.example.com` → Tenant "Beta"

The middleware extracts the subdomain from the request and associates it with the appropriate tenant data.

### Data Isolation

Data isolation is implemented at multiple levels:

1. **Database Level**: All queries include tenant ID filtering
2. **Application Level**: Middleware validates tenant access
3. **API Level**: Routes are protected and scoped to tenants

### Tenant Model

```javascript
const Tenant = sequelize.define("Tenant", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  subdomain: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  logoUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  primaryColor: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: "#000000",
  },
  secondaryColor: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: "#ffffff",
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});
```

## Security Implementation

### Authentication Flow

1. User registers with email/password and tenant subdomain
2. Password is hashed using bcrypt
3. JWT token is generated with user and tenant information
4. Token is used for subsequent authenticated requests

### Authorization

Role-based access control:

- **Admin**: Full access to tenant data and settings
- **User**: Limited access to their own data

### Data Protection

- All passwords hashed with bcrypt (cost factor 10)
- JWT tokens with 24-hour expiration
- HTTP headers secured with Helmet.js
- CORS configured to prevent unauthorized access

## API Design

### RESTful Endpoints

All API endpoints follow REST conventions and are organized by resource:

#### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

#### Tenants

- `POST /api/tenants` - Create new tenant
- `GET /api/tenants/:subdomain` - Get tenant by subdomain
- `PUT /api/tenants/:tenantId/branding` - Update tenant branding

#### Vapi Integration

- `POST /api/vapi/call` - Make test call
- `GET /api/vapi/stats` - Get call statistics

#### Dashboard

- `GET /api/dashboard/admin` - Admin dashboard
- `GET /api/dashboard/user` - User dashboard

#### Audit Logs

- `GET /api/audit/tenant` - Get tenant audit logs (admin only)
- `GET /api/audit/user` - Get user audit logs

## Mock Vapi Service

### Implementation

The Vapi service is implemented as a mock to simulate integration with an external voice/AI API:

```javascript
class VapiService {
  async makeCall(userId, tenantId, phoneNumber) {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Create mock call record
    const call = {
      id: `call_${Date.now()}`,
      userId,
      tenantId,
      phoneNumber,
      status: "completed",
      duration: Math.floor(Math.random() * 600) + 60,
      timestamp: new Date(),
      transcript: "This is a mock transcript of the conversation.",
      recordingUrl: `https://mock-vapi.com/recording/${Date.now()}`,
    };

    return call;
  }
}
```

### Features

- Simulates realistic API delays
- Generates mock call data
- Tracks call statistics
- Provides audit logging

## Audit Logging

### Implementation

Audit logs capture important events in the system:

```javascript
class AuditService {
  logEvent(eventType, userId, tenantId, details = {}) {
    const logEntry = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      eventType,
      userId: userId || null,
      tenantId: tenantId || null,
      details,
      timestamp: new Date(),
    };

    this.logs.push(logEntry);
    console.log(`AUDIT: ${JSON.stringify(logEntry)}`);

    return logEntry;
  }
}
```

### Logged Events

- User registration
- User login
- API calls
- Tenant creation
- Branding updates

## Testing Strategy

### Unit Tests

- Model validation
- Service layer logic
- Utility functions

### Integration Tests

- API endpoint testing
- Authentication flows
- Tenant isolation verification
- Vapi integration

### Test Coverage

- Authentication (register/login)
- Tenant management
- Vapi API integration
- Dashboard functionality

## Scalability Considerations

### Database Scaling

1. **Current Implementation**: Shared database with shared schema
2. **Future Scaling**:
   - Database sharding by tenant
   - Read replicas for reporting queries
   - Connection pooling for better performance

### Caching Strategy

1. **Session Storage**: Redis for JWT session storage
2. **Configuration Caching**: Frequently accessed tenant configurations
3. **API Response Caching**: Cache expensive API responses

### Microservices

High-traffic features can be separated into dedicated services:

- Vapi integration service
- Analytics service
- Notification service

### Load Balancing

The stateless nature of the application allows for horizontal scaling behind a load balancer.

## Deployment

### Docker Deployment

The application can be deployed using Docker Compose:

- App container (Node.js)
- Database container (PostgreSQL)

### Environment Configuration

All configuration is managed through environment variables:

- Database connection details
- JWT secret
- Port configuration
- Environment-specific settings

## Future Enhancements

### Real-time Features

- WebSocket integration for real-time dashboard updates
- Socket.IO for live call status updates

### Advanced Analytics

- Integration with analytics platforms
- Custom reporting dashboards
- Export functionality

### Enhanced Security

- Two-factor authentication
- IP whitelisting
- Rate limiting
- Advanced audit logging

### Performance Improvements

- Database query optimization
- Caching layer implementation
- CDN for static assets
- Database indexing

## Conclusion

This implementation demonstrates a production-ready approach to building a multi-tenant SaaS application with proper security, scalability, and maintainability considerations. The modular architecture allows for easy extension and enhancement as requirements evolve.
