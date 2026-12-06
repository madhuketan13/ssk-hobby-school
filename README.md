# Sri Sai Krupa Music Dance and Hobby School

Full-stack web application for managing music and dance school operations.

## 🎵 About

Sri Sai Krupa School offers comprehensive training in:

**Music Courses:**
- Veena
- Guitar (Trinity London Certification)
- Keyboard (Trinity London Certification)

**Dance Courses:**
- Bharatanatyam
- Kuchipudi
- Western Dance

**All ages are welcome - Age should not stop passion!**

We perform across Hyderabad and beyond, giving students valuable stage experience.

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite (build tool)
- Material UI (light theme)
- React Router
- Axios with interceptors
- React Hook Form + Zod validation

**Backend:**
- Spring Boot 3.2.0 (Java 17)
- Spring Security with JWT
- Spring Data JPA
- MySQL (production) / SQLite (development)
- Lombok

**Deployment:**
- Frontend: AWS S3 + CloudFront
- Backend: AWS EC2/ECS
- Database: AWS RDS (MySQL)

### Project Structure

```
ssk/
├── frontend/           # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── theme/
│   │   └── config/
│   └── package.json
│
├── backend/            # Spring Boot application
│   ├── src/main/java/com/ssk/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/
│   │   ├── security/
│   │   └── exception/
│   └── pom.xml
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Java 17+
- Maven 3.6+
- MySQL 8.0+ (for production)

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Frontend runs on: http://localhost:3000

### Backend Setup

```bash
cd backend

# Build project
mvn clean install

# Run with development profile (SQLite)
# Set JWT_SECRET first (see SETUP.md, Step 2).
mvn spring-boot:run

# Run with production profile (MySQL)
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

Backend runs on: http://localhost:8080

### Optional Admin Account

- **Email**: admin@ssk.com
- Set `ADMIN_PASSWORD` before first startup to create this account. No admin is created by default.

## 📱 Features

### User Features
- ✅ User registration with course enrollment
- ✅ Login/Logout with JWT authentication
- ✅ View available courses
- ✅ Browse performances and events
- ✅ Profile management
- ✅ Course enrollment tracking

### Admin Features
- ✅ Admin dashboard
- ✅ Manage courses
- ✅ View enrollments
- ✅ Track payments
- ✅ Manage performances

## 🔒 Security

- JWT-based authentication
- BCrypt password hashing
- Role-based access control (USER, ADMIN)
- CORS configuration
- Input validation
- SQL injection prevention

## 🎨 Design

- Light theme with traditional colors
- Gold (#D4AF37) and Brown (#8B4513) palette
- Responsive design
- Material UI components
- Optimized for all devices

## 📊 Database Schema

- **Users** - User accounts and authentication
- **Students** - Student profiles and details
- **Courses** - Music and dance courses
- **Enrollments** - Student-course relationships
- **Payments** - Fee payment tracking
- **Performances** - School events

## 🚢 Deployment

### Frontend (AWS S3)

```bash
cd frontend
npm run build
aws s3 sync dist/ s3://your-bucket-name --delete
```

Configure S3 bucket for static website hosting.

### Backend (AWS EC2)

```bash
cd backend
mvn clean package -DskipTests
# Upload JAR to EC2 and run with production profile
```

## 📖 API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/{id}` - Get course details
- `GET /api/courses/type/{type}` - Get courses by type

See backend README for complete API documentation.

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm run test

# Backend tests
cd backend
mvn test
```

## 📝 License

Proprietary - Sri Sai Krupa School

## 👥 Team

Built with ❤️ by the SSK Development Team

## 📞 Contact

For inquiries, please contact:
- Email: info@srisaikrupa.com
- Phone: +91 XXXXX-XXXXX
- Location: Hyderabad, India

---

**Remember: Age should not stop passion! 🎵💃**
