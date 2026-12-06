# 🚀 Quick Start Guide - Sri Sai Krupa School Application

Complete setup instructions to get the application running on your machine.

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Dependencies

#### Frontend
```powershell
cd frontend
npm install
```

#### Backend
```powershell
cd backend
mvn clean install
```

### Step 2: Start Backend (Terminal 1)

For local development, generate a signing key in this terminal. For production, generate it once and keep it in your secret manager; changing it invalidates existing sessions.

```powershell
cd backend
$key = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($key)
$rng.Dispose()
$env:JWT_SECRET = [Convert]::ToBase64String($key)
mvn spring-boot:run
```

✅ Backend will start on http://localhost:8080
✅ Database will auto-create with sample data
No admin account is created by default. To bootstrap one, supply `ADMIN_PASSWORD` (at least 12 characters) in the backend environment before startup. This does not reset an existing admin's password; rotate any previously seeded password separately.

### Step 3: Start Frontend (Terminal 2)

```powershell
cd frontend
npm run dev
```

✅ Frontend will start on http://localhost:3000
✅ Open browser to http://localhost:3000

### Step 4: Test the Application

1. **Visit Homepage**: http://localhost:3000
   - See all courses
   - View Trinity certification info
   - Browse performance information

2. **Register a New User**:
   - Click "Register" button
   - Fill in your details
   - Select courses (Veena, Guitar, etc.)
   - Submit registration

3. **Login as Admin**:
   - Email: admin@ssk.com
   - Use the password you supplied via `ADMIN_PASSWORD`.
   - Access admin dashboard

## 🔧 Detailed Setup

### Prerequisites Checklist

- [ ] Node.js 18+ installed ([Download](https://nodejs.org))
- [ ] Java 17+ installed ([Download](https://adoptium.net))
- [ ] Maven 3.6+ installed ([Download](https://maven.apache.org))
- [ ] Git installed (optional)

### Verify Installations

```powershell
node --version    # Should be v18.x or higher
npm --version     # Should be 9.x or higher
java --version    # Should be 17 or higher
mvn --version     # Should be 3.6 or higher
```

## 📁 Project Structure Overview

```
c:\Users\Madhu.K.Palakurthy\project\ssk\
├── frontend\              # React application
│   ├── src\
│   ├── package.json
│   └── vite.config.ts
│
├── backend\               # Spring Boot application
│   ├── src\main\java\
│   ├── pom.xml
│   └── application.yml
│
└── README.md
```

## 🎯 Development Workflow

### Making Changes to Frontend

1. **Edit Files**: Make changes in `frontend/src/`
2. **Hot Reload**: Changes appear automatically in browser
3. **Check Console**: Watch for any errors

### Making Changes to Backend

1. **Edit Files**: Make changes in `backend/src/main/java/`
2. **Restart Server**: Stop (Ctrl+C) and restart `mvn spring-boot:run`
3. **Check Logs**: Watch console output for errors

## 🗄️ Database

### Development (Default)
- **Type**: SQLite (file-based)
- **Location**: `backend/ssk-dev.db`
- **Auto-created**: Yes
- **Sample Data**: Automatically loaded

### Switching to MySQL (Production)

1. **Install MySQL**: [Download MySQL](https://dev.mysql.com/downloads/)

2. **Create Database**:
```sql
CREATE DATABASE ssk_school;
CREATE USER 'ssk_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON ssk_school.* TO 'ssk_user'@'localhost';
FLUSH PRIVILEGES;
```

3. **Configure the backend environment**: set `DB_USERNAME`, `DB_PASSWORD`, and `JWT_SECRET` via your deployment's secret manager. Do not put passwords or signing keys in source control.

4. **Run with production profile**:
```powershell
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

## 🔑 Default Accounts

### Admin Account
- **Email**: admin@ssk.com
- **Password**: your bootstrap password (only if `ADMIN_PASSWORD` was supplied)
- **Role**: ADMIN
- **Access**: Full system access

### Test User (Create via Registration)
- Register through the UI
- **Role**: USER
- **Access**: Student features

## 🌐 API Endpoints

### Public Endpoints (No Authentication)
- `GET http://localhost:8080/api/courses` - Get all courses
- `POST http://localhost:8080/api/auth/login` - User login
- `POST http://localhost:8080/api/auth/register` - User registration

### Protected Endpoints (Requires Authentication)
- `GET http://localhost:8080/api/auth/me` - Get current user
- Add `Authorization: Bearer <token>` header

## 🧪 Testing the API

### Using Browser (Simple Test)
1. Open: http://localhost:8080/api/courses
2. Should see JSON list of courses

### Using Postman/Thunder Client

#### 1. Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@ssk.com",
  "password": "<your configured password>"
}
```

Response will include `token` - copy this!

#### 2. Get Current User (with token)
```
GET http://localhost:8080/api/auth/me
Authorization: Bearer <paste-token-here>
```

## 🚨 Troubleshooting

### Port Already in Use

**Frontend (Port 3000):**
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

**Backend (Port 8080):**
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill process
taskkill /PID <PID> /F
```

### Maven Build Fails

```powershell
# Clean and rebuild
cd backend
mvn clean install -U

# Skip tests if needed
mvn clean install -DskipTests
```

### npm Install Fails

```powershell
# Clear cache and reinstall
cd frontend
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors in Browser

✅ Backend CORS is configured for `http://localhost:3000`
✅ Check backend console for CORS logs
✅ Verify frontend is running on port 3000

### Database Lock Error (SQLite)

```powershell
# Delete database file and restart
cd backend
rm ssk-dev.db
mvn spring-boot:run
```

## 📊 Monitoring & Logs

### Backend Logs
- Watch terminal running `mvn spring-boot:run`
- Key events logged: Authentication, API calls, Database operations

### Frontend Logs
- Open Browser DevTools (F12)
- Check Console tab for errors
- Network tab shows API calls

## 🎓 Next Steps

### For Development
1. ✅ Add new pages in `frontend/src/pages/`
2. ✅ Add new API endpoints in `backend/src/main/java/com/ssk/controller/`
3. ✅ Add new database entities in `backend/src/main/java/com/ssk/model/`

### For Production
1. 📖 Read backend/README.md for deployment
2. 🚀 Build production bundles
3. ☁️ Deploy to AWS (S3 + EC2)

## 📞 Getting Help

### Check These First
1. ✅ Are both frontend and backend running?
2. ✅ Any errors in console/terminal?
3. ✅ Is the database created?
4. ✅ Are ports 3000 and 8080 available?

### Common Issues
- **Page not loading**: Check if frontend is running
- **API not responding**: Check if backend is running
- **Login fails**: Check backend logs for errors
- **Courses not showing**: Database might not be initialized

## 🎉 Success Indicators

You'll know everything is working when:
- ✅ Homepage loads with all 6 courses
- ✅ You can register a new user
- ✅ You can login with admin credentials
- ✅ No errors in browser console
- ✅ No errors in backend terminal

---

**Happy Coding! 🚀**

*Built with ❤️ for Sri Sai Krupa School*
