# Office Management System

A comprehensive office management system built with Angular, Node.js/Express.js, and Supabase (PostgreSQL).

## Features

### Admin Features
- View all employees
- Add new employees
- Edit employee details (name, phone, department, position, role)
- Delete employees
- View all attendance records
- Monitor employee clock in/out activities
- View individual employee details and attendance history

### Employee Features
- View personal profile information
- Clock in/Clock out functionality
- View personal attendance history
- Real-time clock display
- Duration calculation for work hours

## Tech Stack

### Frontend
- **Angular 21** - Modern TypeScript framework
- **Bootstrap 5** - Responsive UI framework
- **RxJS** - Reactive programming
- **Supabase JS Client** - Database and authentication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Supabase** - PostgreSQL database with authentication

### Database
- **PostgreSQL** (via Supabase)
- Row Level Security (RLS) for data protection
- Automated timestamps and UUID generation

## Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── login.component.ts
│   │   ├── admin-dashboard.component.ts
│   │   └── employee-dashboard.component.ts
│   ├── services/
│   │   ├── supabase.service.ts
│   │   ├── auth.service.ts
│   │   ├── employee.service.ts
│   │   └── clock.service.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── global_styles.css
│   ├── index.html
│   └── main.ts
├── server/
│   ├── config/
│   │   └── supabase.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── employees.js
│   │   └── clockRecords.js
│   ├── server.js
│   └── package.json
└── package.json
```

## Database Schema

### Employees Table
- `id` - UUID (references auth.users)
- `email` - Text (unique)
- `full_name` - Text
- `role` - Text (admin/employee)
- `phone` - Text (optional)
- `department` - Text (optional)
- `position` - Text (optional)
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Clock Records Table
- `id` - UUID
- `employee_id` - UUID (references employees)
- `clock_in` - Timestamp
- `clock_out` - Timestamp (nullable)
- `created_at` - Timestamp

## Installation

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server (runs automatically):
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

## Usage

### First Time Setup

1. Create an admin account by registering through Supabase dashboard or using the register endpoint
2. Set the user role to 'admin' in the employees table
3. Login with admin credentials
4. Start adding employees through the admin dashboard

### Admin Login
- Navigate to the login page
- Enter admin credentials
- Access admin dashboard to manage employees and view attendance

### Employee Login
- Navigate to the login page
- Enter employee credentials
- Access employee dashboard to clock in/out and view personal records

## Security Features

- **Row Level Security (RLS)** - Database-level security
- **Authentication Guards** - Route protection
- **Role-based Access Control** - Admin and employee roles
- **Supabase Auth** - Secure authentication system
- **JWT Tokens** - Session management

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - New user registration
- `POST /api/auth/logout` - User logout

### Employees
- `GET /api/employees` - Get all employees (admin only)
- `GET /api/employees/me` - Get current user profile
- `GET /api/employees/:id` - Get employee by ID (admin only)
- `PUT /api/employees/:id` - Update employee (admin only)
- `DELETE /api/employees/:id` - Delete employee (admin only)

### Clock Records
- `GET /api/clock-records/my-records` - Get user's clock records
- `GET /api/clock-records/active` - Get active clock session
- `POST /api/clock-records/clock-in` - Clock in
- `POST /api/clock-records/clock-out` - Clock out
- `GET /api/clock-records/all` - Get all records (admin only)
- `GET /api/clock-records/employee/:employeeId` - Get employee records (admin only)

## UI Features

### Animations
- Fade-in animations for cards and pages
- Slide-in animations for alerts
- Smooth hover effects on buttons and cards
- Loading spinners for async operations

### Alerts & Notifications
- Success alerts for completed actions
- Error alerts for failed operations
- Dismissible alert messages
- Real-time feedback

### Responsive Design
- Mobile-friendly interface
- Bootstrap 5 responsive grid
- Adaptive navigation
- Touch-friendly buttons

## Development Notes

- The application uses Angular standalone components
- All services use dependency injection
- Route guards protect authenticated routes
- Real-time clock updates every second
- Duration calculations for attendance records
- Modal dialogs for CRUD operations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational and commercial use.
