# 🎓 CampusHub - Academic Management System

A modern, real-time academic management platform for colleges and universities. Track attendance, manage test results, and provide analytics with secure role-based access control.

## ✨ Features

- 🎯 **Real-Time Dashboard** - Auto-refreshing attendance & test analytics
- 👥 **Role-Based Access** - Student, Staff, Admin roles with custom permissions
- 📊 **Student Analytics** - Performance tracking, attendance percentage, test scores
- 📝 **Attendance Management** - Mark, track, and export attendance records
- 🧪 **Test Management** - Upload, manage, and analyze test results
- 🔐 **Secure Authentication** - Password management with admin recovery
- 📱 **Mobile-Friendly** - Works perfectly on all devices
- 🚀 **Production-Ready** - Deploy to Vercel, Netlify, Railway, or your own server

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ ([Download](https://nodejs.org))
- npm or bun package manager

### Installation

**Option 1: Using Start Script (Easiest)**
```bash
# Windows
double-click start.bat

# Mac/Linux
./start.sh
```

**Option 2: Manual Setup**
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

The server will start on **http://localhost:8082** (or next available port)

## 🔐 Test Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Student** | student@example.com | Student@123 |
| **Staff** | staff@example.com | Staff@123 |
| **Admin** | admin@example.com | Admin@123 |

## 📚 Documentation

- **[USER_GUIDE.md](USER_GUIDE.md)** - Complete user guide with features & troubleshooting
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - How to deploy to production
- **[ACCOUNT_RECOVERY.md](ACCOUNT_RECOVERY.md)** - Password recovery procedures
- **[SECURITY.md](SECURITY.md)** - Security policies & best practices

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **UI Components**: shadcn/ui + Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth with JWT
- **Real-Time**: React Query + Polling
- **Deployment**: Vercel/Netlify ready

### Project Structure
```
src/
├── pages/              # Page components
├── components/         # Reusable UI components
├── hooks/              # Custom React hooks
├── contexts/           # Auth context
├── integrations/       # Supabase setup
└── lib/                # Utilities
```

## 📖 How to Use

### For Students
1. **Login** with your email and password
2. **View Dashboard** - See your attendance % and test scores
3. **Check Attendance** - View all marked attendance
4. **See Results** - Check all test scores
5. **Change Password** - Profile → Security → Change Password

### For Staff
1. **Login** with your credentials
2. **Manage Students** - Add, edit, or reset student passwords
3. **Mark Attendance** - Record daily attendance
4. **Upload Tests** - Add test results for students
5. **View Analytics** - See department-wide statistics

### For Admin
1. **Access All Features** - Full system access
2. **Manage Users** - Add, edit, delete users
3. **Reset Passwords** - Help users regain access
4. **Generate Reports** - View comprehensive analytics

## 🔑 Password Reset (Account Recovery)

**If user forgot password:**
1. Admin opens **Students** page
2. Clicks **Reset ↻** button next to student
3. User receives temporary password: `Temp@1234`
4. User logs in and changes password in **Profile → Security**

## 🛠️ Development

### Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Run linter
npm run lint
```

### Environment Variables

Create a `.env` file (see `.env.example`):
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_key
```

## 📤 Deployment

### Deploy to Vercel (Recommended)
```bash
# 1. Push code to GitHub
git push origin main

# 2. Go to vercel.com
# 3. Import your repository
# 4. Vercel auto-detects Vite config
# 5. Deploy with one click
```

[Full Deployment Guide →](DEPLOYMENT.md)

## 🔒 Security Features

✅ **Authentication**
- Secure JWT-based authentication
- Password hashing with bcrypt
- Session management with 24-hour expiry

✅ **Data Protection**
- Row-Level Security (RLS) on all tables
- HTTPS in production
- SQL injection prevention

✅ **Access Control**
- Role-based permissions
- Admin-only password resets
- Audit trail for sensitive operations

[Full Security Policy →](SECURITY.md)

## 📊 Performance

- ⚡ Auto-refresh every 3-5 seconds (configurable)
- 🎨 Smooth animations & transitions
- 📱 Mobile-optimized interface
- 🔄 Efficient data caching with React Query

## 🐛 Troubleshooting

### Website Won't Open
```bash
# Make sure server is running
npm run dev

# Check if port 8082 is available
# Server will use next available port if busy
```

### Can't Login
- Check email address (case-insensitive)
- Check password (case-sensitive)
- Contact admin to reset if forgotten

### Data Not Updating
- Page auto-refreshes every 3-5 seconds
- Try F5 to refresh manually
- Check internet connection

[More troubleshooting →](USER_GUIDE.md#troubleshooting)

## 📞 Support

For issues or questions:
1. Check [USER_GUIDE.md](USER_GUIDE.md)
2. See [ACCOUNT_RECOVERY.md](ACCOUNT_RECOVERY.md)
3. Review [SECURITY.md](SECURITY.md)
4. Contact your system administrator

## 📝 License

This project is licensed for use by authorized educational institutions.

## 🎉 Status

✅ **Production Ready** - Fully functional and tested  
✅ **Mobile Friendly** - Works on all devices  
✅ **Secure** - Enterprise-grade security  
✅ **Scalable** - Ready for thousands of users  

---

**Version**: 1.0.0  
**Last Updated**: April 4, 2026  
**Status**: ✅ Active Development

- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
