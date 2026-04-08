# 🚀 CampusHub - 5 Minute Quick Start

## ⏱️ Get Running in 5 Minutes

### Step 1: Extract & Open (1 min)
1. Extract the project folder to your computer
2. Open **Windows PowerShell** or **Command Prompt** in the folder
3. Or right-click → "Open PowerShell here"

### Step 2: Double-Click Start (2 min)
**Windows Users:** Double-click `start.bat` file

**Mac/Linux Users:** Run:
```bash
chmod +x start.sh
./start.sh
```

### Step 3: Wait for Server (1 min)
You'll see in terminal:
```
VITE v5.4.19  ready in 2506 ms
Local: http://localhost:8082/
```

### Step 4: Click & Login (1 min)
1. Open browser to: **http://localhost:8082**
2. Use test credentials:
   - **Email:** student@example.com
   - **Password:** Student@123

---

## 📝 What You'll See

### Student View
- Dashboard with your attendance %
- Your test scores
- Recent results
- Personal academic info

### Staff View  
- College-wide analytics
- Department statistics
- Semester breakdown
- Can manage students & marks attendance

---

## 🎯 Common Tasks

### Add a Student
1. **Staff Only** - Go to Students
2. Click **Add** button
3. Fill in student details
4. Click **Save**

### Mark Attendance  
1. Go to **Attendance**
2. Select date
3. Mark present (✓) or absent
4. Click **Save**

### Reset Student Password
1. Go to **Students**
2. Find student
3. Click **Reset ↻** icon
4. Share temp password: `Temp@1234`
5. Student changes it in Profile

### Change My Password
1. Go to **Profile**
2. Click **Security** tab
3. Click **Change Password**
4. Enter old & new password
5. Click **Update**

---

## 🔧 If It Doesn't Work

### Problem: Website Not Opening
**Solution:**
```bash
# 1. Make sure npm is installed:
node --version

# 2. Restart the server:
npm run dev

# 3. Check if port 8082 is available
# Try: http://localhost:8082
#      http://localhost:8083
#      http://localhost:8084
```

### Problem: Can't Login
- Check email spelling
- Check password is correct
- Try with staff account first

### Problem: Stuck on Blank Page
```bash
# Clear browser cache:
Press: Ctrl + Shift + Delete
# Select "All time" and delete
# Refresh: Ctrl + R
```

---

## 📚 Learn More

- **[USER_GUIDE.md](USER_GUIDE.md)** - Full features & how to use
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to the web
- **[README.md](README.md)** - Technical details

---

## 🔐 Default Test Accounts

```
Student Account:
  Email: student@example.com
  Password: Student@123

Staff Account:
  Email: staff@example.com
  Password: Staff@123

Admin Account:
  Email: admin@example.com
  Password: Admin@123
```

---

## ✨ Features at a Glance

✅ Student Dashboard - See your grades & attendance
✅ Attendance Tracking - Real-time updates
✅ Test Management - Upload and view results
✅ Staff Analytics - Department & semester insights
✅ Secure Login - Password-protected access
✅ Mobile Support - Works on phones & tablets
✅ Auto-Refresh - Data updates automatically

---

## 🎓 You're Ready!

Your academic management system is running. Start exploring and managing your college's data! 🎉

**Need help?** See USER_GUIDE.md or contact your admin.

---

**Pro Tips:**
- 📱 Open on your phone too: `http://YOUR_IP:8082`
- 🔄 Data refreshes automatically every 3-5 seconds
- 💾 Export attendance/results for records
- 🔐 Always log out when done
