# Login Credentials

## Demo Login Credentials

Use these credentials to test different user roles in the system:

### 🔐 Admin Login
- **Login ID**: `admin@school.com`
- **Password**: `admin123`
- **Role**: Admin
- **Access**: Full system management, dashboard, all CRUD operations

### 👨‍🎓 Student Login
- **Login ID**: `ABHA05A007`
- **Password**: `abha@123`
- **Role**: Student
- **Access**: Personal profile, view own data, fee payments

### 👨‍🏫 Teacher Login
- **Login ID**: `ABHA05A001`
- **Password**: `abha@123`
- **Role**: Employee/Teacher
- **Access**: Personal profile, view own teaching data

## How to Login

1. Go to the login page
2. Select the appropriate **Role** from the dropdown
3. Enter the **Login ID** (enrollment number or email)
4. Enter the **Password**
5. Click **Sign in**

## User Roles & Permissions

### Admin
- Full access to dashboard and all management features
- Can add/edit/delete students, teachers, classes, subjects
- Can manage fees, attendance, timetables, exams
- Access to reports, accounts, and settings
- Complete system control

### Student
- Personal dashboard with academic overview
- View own profile information
- View enrolled classes and subjects
- View and pay own fees
- View personal timetable and exam results
- Read-only access to own data

### Teacher/Employee
- Personal profile dashboard
- View own teaching information
- View classes and subjects they teach
- View own attendance and teaching schedule
- Read-only access to teaching-related data

## Auto-Creation

The admin account will be automatically created when the server starts for the first time. You'll see a confirmation message in the server console with the admin credentials.

## Security Notes

- All passwords are securely hashed using bcrypt
- Each role has specific access permissions
- Unauthorized access attempts are properly handled
- Session management with JWT tokens