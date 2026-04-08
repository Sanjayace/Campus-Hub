# 🎓 CampusHub - Complete Setup & User Guide

## ⚡ Quick Start (First Time Setup)

### **Step 1: Prerequisites**
- Node.js v18+ installed
- Git installed
- A modern web browser

### **Step 2: Install & Run**
```bash
# 1. Navigate to project
cd edu-stream-link-main

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The server will start on **http://localhost:8082** (or next available port)

---

## 🔐 Default Login Credentials

### **Test Admin Account**
- **Email:** staff@example.com
- **Password:** Staff@123

### **Test Student Account**
- **Email:** student@example.com  
- **Password:** Student@123

### **Test User with Different Department**
- **Email:** harini@example.com
- **Password:** Harini@123

---

## 📱 Main Features & How to Use

### **1. Dashboard**
- **For Students:** See your attendance %, test scores, recent results
- **For Staff:** View college-wide analytics, attendance by department/semester
- **Auto-refreshes every 5 seconds** - always up to date

### **2. Attendance**
- **For Students:** View attendance record
- **For Staff:** Mark attendance, export data
- **Auto-refresh every 3 seconds**

### **3. Test Results**
- **For Students:** See all your test scores and analysis
- **For Staff:** Upload test results, manage exams

### **4. Students Management** (Staff Only)
- **Add Student:** Click "Add" button
- **Edit Student:** Click edit icon
- **Reset Password:** Click refresh icon ↻ (if student forgot password)
- **Delete Student:** Click trash icon

### **5. Profile & Security**
- **View Profile:** See your details
- **Change Password:** Security tab → Change Password
- **Logout:** Profile menu → Logout

---

## 🔑 Password Management

### **If User Forgot Password:**
1. User contacts their Admin/Staff member
2. Admin goes to **Students** page
3. Finds the student and clicks **Reset ↻** button
4. Temporary password: `Temp@1234`
5. User logs in and changes password in **Profile → Security**

### **How to Change Password:**
1. Go to **Profile**
2. Click **Security** tab
3. Click **Change Password**
4. Enter current password (to verify identity)
5. Enter new password (min 6 characters)
6. Confirm new password
7. Click **Update**

---

## 🌐 Accessing the Website

### **Development (Local)**
```
http://localhost:8082
```

### **Production (After Deployment)**
Deploy to: Vercel, Netlify, Railway, or your server
See `DEPLOYMENT.md` for instructions

---

## 🔧 Troubleshooting

### **Website Not Opening**
**Solution:**
```bash
# 1. Make sure server is running:
npm run dev

# 2. Check available ports:
netstat -ano | findstr :8082

# 3. If port in use, Vite auto-selects next port
# Check terminal output for actual URL
```

### **Can't Login**
1. Check email address is correct (case-insensitive)
2. Check password (case-sensitive)
3. If password forgotten, contact admin to reset
4. Temporary password: `Temp@1234`

### **Attendance Not Showing**
1. Make sure you're logged in as student
2. Server auto-refreshes every 3 seconds
3. Try refreshing the page (F5)

### **Test Scores Not Visible**
1. Make sure test results exist in database
2. Staff must upload test data first
3. Page auto-refreshes every 5 seconds

---

## 📊 Role-Based Access

| Feature | Student | Staff | Admin |
|---------|---------|-------|-------|
| View Dashboard | ✅ Personal | ✅ Analytics | ✅ Full |
| View Attendance | ✅ Own | ✅ All | ✅ All |
| Mark Attendance | ❌ | ✅ | ✅ |
| View Test Results | ✅ Own | ✅ All | ✅ All |
| Upload Tests | ❌ | ✅ | ✅ |
| Manage Students | ❌ | ✅ | ✅ |
| Change Password | ✅ | ✅ | ✅ |
| View Analytics | ❌ | ✅ | ✅ |

---

## 🔒 Security Best Practices

✅ **Passwords:**
- Minimum 6 characters
- Should be unique per user
- Change regularly (monthly recommended)
- Never share with anyone

✅ **Sessions:**
- Sessions expire after 24 hours
- Auto-logout on page close
- Click Logout to end session immediately

✅ **Data:**
- All data encrypted in transit (HTTPS)
- Row-Level Security on database
- Only admins can reset passwords

---

## 📂 Project Structure

```
edu-stream-link-main/
├── src/
│   ├── pages/          # All page components
│   ├── components/     # Reusable UI components
│   ├── hooks/          # Custom React hooks
│   ├── contexts/       # Auth context
│   └── integrations/   # Supabase setup
├── public/             # Static files
├── supabase/           # Edge functions & migrations
├── README.md           # Project overview
├── SECURITY.md         # Security policy
├── DEPLOYMENT.md       # How to deploy
└── ACCOUNT_RECOVERY.md # Password reset guide
```

---

## 🚀 Next Steps

1. **Test the Website:**
   - Login with test credentials
   - Try all features
   - Check student/staff views

2. **Add Real Data:**
   - Add students via Students page
   - Upload attendance data
   - Import test results

3. **Customize:**
   - Change college name in header
   - Update color scheme in tailwind.config.ts
   - Add your logo

4. **Deploy:**
   - Follow `DEPLOYMENT.md`
   - Choose hosting: Vercel, Netlify, Railway
   - Configure custom domain

---

## 📞 Support

For issues or questions:
1. Check this guide first
2. See `ACCOUNT_RECOVERY.md` for password issues
3. See `SECURITY.md` for security questions
4. See `DEPLOYMENT.md` for deployment help

---

## ✨ Features Overview

✅ Real-time attendance tracking
✅ Student performance analytics  
✅ Test score management
✅ Role-based access control
✅ Secure password management
✅ Mobile-friendly interface
✅ Dark/Light mode support
✅ Auto-refresh data
✅ Export functionality
✅ Professional UI/UX

---

**Version:** 1.0.0  
**Last Updated:** April 4, 2026  
**Status:** ✅ Production Ready
