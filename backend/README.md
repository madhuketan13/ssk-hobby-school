# Sri Sai Krupa School - Backend

Enterprise-grade Spring Boot backend for Sri Sai Krupa Music Dance and Hobby School.

## Tech Stack

- **Spring Boot 3.2.0** with Java 17
- **Spring Security** with JWT authentication
- **Spring Data JPA** with Hibernate
- **MySQL** (production) / **SQLite** (development)
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management

## Project Structure

```
src/main/java/com/ssk/
├── config/           # Configuration classes (Security, CORS, Data Init)
├── controller/       # REST API controllers
├── dto/             # Data Transfer Objects
├── exception/       # Exception handling
├── model/           # JPA entities
├── repository/      # Data access layer
├── security/        # JWT and security components
└── service/         # Business logic layer
```

## Architecture Highlights

### Layered Architecture
```
Controller → Service → Repository → Database
     ↓
   DTO ← Entity Mapping
```

### Security
- JWT-based stateless authentication
- BCrypt password hashing
- Role-based access control (USER, ADMIN)
- CORS configuration for frontend integration

### Database Schema
- **Users** - Authentication and user data
- **Students** - Student profiles
- **Courses** - Music and dance courses
- **Enrollments** - Student-course relationships
- **Payments** - Fee payment tracking
- **Performances** - School events and performances

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ (for production) or SQLite (for development)

### Installation

```bash
# Navigate to backend directory
cd backend

# Build the project
mvn clean install

# Run with development profile (SQLite)
# Set JWT_SECRET first (see ../SETUP.md, Step 2).
mvn spring-boot:run

# Run with production profile (MySQL)
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

## Configuration

### Development (application-dev.yml)
- Uses SQLite database (file: `ssk-dev.db`)
- Database recreated on each startup
- Debug logging enabled

### Production (application-prod.yml)
- Uses MySQL database
- Update schema only (preserves data)
- Environment variables for credentials:
  - `DB_USERNAME` - Database username
  - `DB_URL` - Production MySQL JDBC URL (alternatively set `SPRING_DATASOURCE_URL`)
  - `CLOUD_SQL_INSTANCE` / `DB_NAME` - On Cloud Run, the Cloud SQL connection name and database; the URL is built from these when `DB_URL` is unset
  - `DB_PASSWORD` - Database password

### JWT Configuration
- Set `JWT_SECRET` in every environment to a Base64-encoded key of at least 32 random bytes.
- Default expiration: 24 hours

## API Endpoints

### Public Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - Logout (client-side token removal)

#### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/{id}` - Get course by ID
- `GET /api/courses/type/{type}` - Get courses by type (MUSIC/DANCE)

### Protected Endpoints (Require Authentication)
- `GET /api/auth/me` - Get current user details

### Admin Endpoints (Require ADMIN role)
- `/api/admin/**` - Admin dashboard and management

## Initial Data

The application seeds the database with:

### Admin User
- **Email**: admin@ssk.com
- **Password**: supplied via `ADMIN_PASSWORD` at first startup; no admin is created by default.
- **Role**: ADMIN

### Courses
1. **Veena** - ₹2,000/month (Music)
2. **Guitar** - ₹2,500/month (Music, Trinity Certification)
3. **Keyboard** - ₹2,500/month (Music, Trinity Certification)
4. **Bharatanatyam** - ₹3,000/month (Dance)
5. **Kuchipudi** - ₹3,000/month (Dance)
6. **Western Dance** - ₹2,500/month (Dance)

## Testing

```bash
# Run tests
mvn test

# Run with coverage
mvn test jacoco:report
```

## Building for Production

```bash
# Build JAR file
mvn clean package -DskipTests

# Run JAR
java -jar target/ssk-backend-1.0.0.jar --spring.profiles.active=prod
```

## Deployment

### Docker (Coming Soon)
```bash
docker build -t ssk-backend .
docker run -p 8080:8080 -e SPRING_PROFILES_ACTIVE=prod ssk-backend
```

### AWS EC2 / ECS
1. Build JAR file
2. Upload to EC2 instance
3. Configure MySQL RDS
4. Set environment variables
5. Run with systemd service

## API Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "data": {
    "field": "error message"
  }
}
```

## Security Best Practices

✅ Passwords hashed with BCrypt  
✅ JWT tokens for stateless authentication  
✅ CORS properly configured  
✅ SQL injection prevention (JPA/Hibernate)  
✅ Input validation with Bean Validation  
✅ Global exception handling  
✅ Role-based access control

## Performance Optimizations

- Connection pooling (HikariCP)
- JPA entity relationships optimized (Lazy loading)
- Query optimization with custom JPQL
- Transaction management

## Logging

- Development: DEBUG level
- Production: INFO level
- All authentication attempts logged
- Business operations logged with context

## License

Proprietary - Sri Sai Krupa School

## Contact

For issues or questions, contact the development team.
