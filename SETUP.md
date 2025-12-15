# Quick Setup Guide

## Initial Setup

### 1. Create First Admin User

You need to create the first admin user manually. You can do this in two ways:

#### Option A: Using Backend API

Start the backend server:
```bash
cd server
npm install
npm start
```

Then use curl or Postman to register the first admin:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "full_name": "System Administrator",
    "role": "admin",
    "department": "IT",
    "position": "Administrator"
  }'
```

#### Option B: Using Supabase Dashboard

1. Go to your Supabase dashboard
2. Navigate to Authentication → Users
3. Create a new user with email and password
4. Copy the user's UUID
5. Go to Table Editor → employees
6. Insert a new row with:
   - `id`: The UUID from step 4
   - `email`: The email you used
   - `full_name`: Administrator name
   - `role`: 'admin'
   - Fill in other optional fields

### 2. Start the Application

#### Frontend (Angular):
```bash
npm install
npm start
```
The app will be available at http://localhost:4200

#### Backend (Node.js/Express):
```bash
cd server
npm install
npm start
```
The API will be available at http://localhost:3000

### 3. Login and Start Using

1. Navigate to http://localhost:4200
2. Login with your admin credentials
3. Start adding employees!

## Default Test Credentials (After Setup)

**Admin:**
- Email: admin@example.com
- Password: admin123

## Common Tasks

### Adding a New Employee (Admin)
1. Login as admin
2. Click "Add Employee" button
3. Fill in the employee details
4. Select role (admin or employee)
5. Click "Save"

### Clock In/Out (Employee)
1. Login as employee
2. Click "Clock In" button when starting work
3. Click "Clock Out" button when finishing work
4. View your attendance history in the table below

### Viewing Attendance Records (Admin)
1. Login as admin
2. Click "Attendance" button in the navigation
3. View all employee clock records
4. See active sessions and completed sessions

### Viewing Employee Details (Admin)
1. Login as admin
2. Click "View" button next to any employee
3. See employee information and attendance history

## Troubleshooting

### Cannot login
- Ensure the backend server is running
- Check that the employee record exists in the database
- Verify the email and password are correct

### Cannot clock in/out
- Make sure you're logged in as an employee (not admin)
- Check that you don't already have an active clock-in session
- Verify the backend server is running

### Database connection issues
- Ensure Supabase credentials in `.env` files are correct
- Check that your internet connection is stable
- Verify Supabase project is active

## Environment Variables

The application uses these environment variables (already configured):

### Frontend (.env)
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Backend (server/.env)
```
PORT=3000
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Support

For issues or questions, please check:
1. README.md for detailed documentation
2. The database schema in the migration file
3. API endpoints documentation in README.md
