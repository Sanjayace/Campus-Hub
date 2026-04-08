# 🚀 Professional Backend Server Setup

## Quick Start

### **For Windows (Easy Way)**
Simply double-click:
```
start-server.bat
```

This will:
1. Install all dependencies
2. Build the project
3. Start the production server
4. Serve on: `http://192.168.89.210:8081`

---

## Manual Setup

### **Option 1: Production Server** (Recommended)

```bash
# Build the project
npm run build

# Start server
npm start
```

Server runs at:
- **Local**: `http://localhost:8081`
- **Network**: `http://192.168.89.210:8081`

### **Option 2: Development Server** (With Hot Reload)

```bash
npm run dev
```

Access at:
- **Local**: `http://localhost:8081`
- **Network**: `http://192.168.89.210:8081`

---

## NPM Scripts Available

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run server` | Build + Start production server |
| `npm run server:dev` | Build dev mode + Start server |
| `npm start` | Start pre-built server |

---

## Network Access

Once running, access from any device on your WiFi network:

```
http://192.168.89.210:8081
```

**Note:** All devices must be on the same WiFi network as your computer.

---

## Health Check API

Check if server is running:

```bash
curl http://192.168.89.210:8081/health
```

Response:
```json
{
  "status": "healthy",
  "timestamp": "2026-04-05T...",
  "uptime": 123.45,
  "environment": "production"
}
```

---

## Stopping the Server

- **Windows**: Press `Ctrl + C` in the terminal
- **Mac/Linux**: Press `Ctrl + C` in the terminal

---

## Troubleshooting

### Port Already in Use
If port 8081 is already in use, set a different port:

**Windows (PowerShell):**
```powershell
$env:PORT=8082; npm start
```

**Mac/Linux:**
```bash
PORT=8082 npm start
```

### Dependencies Missing

```bash
npm install
npm install --save express helmet compression
```

### Build Issues

```bash
# Clear cache and rebuild
rm -r dist node_modules/.vite
npm run build
```

---

## Environment Configuration

The server automatically loads from `.env`:
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- Twilio API keys

All configured and ready to use!

---

## Deployment Checklist

- ✅ Environment variables configured
- ✅ Port configured to 8081
- ✅ Network access enabled
- ✅ Production build configured
- ✅ Security headers enabled
- ✅ Compression enabled
- ✅ Health check endpoint available

**Your professional backend server is ready!** 🎉
