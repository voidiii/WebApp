# Mobile Testing Setup

## Steps to test on your phone:

### 1. Find your computer's IP address
Run this command:
```bash
ipconfig
```
Look for "IPv4 Address" under your active network adapter (e.g., `192.168.1.100`)

### 2. Update the frontend configuration
Edit `frontend/.env` and replace `YOUR_LOCAL_IP` with your actual IP address:
```
REACT_APP_API_URL=http://192.168.1.100:5000/api
HOST=0.0.0.0
```

### 3. Restart both servers
Stop and restart both backend and frontend:

**Backend:**
```bash
cd social-app/backend
python app.py
```

**Frontend:**
```bash
cd social-app/frontend
npm start
```

### 4. Check firewall settings
Make sure Windows Firewall allows connections on ports 3000 and 5000:
- Open Windows Firewall settings
- Allow incoming connections for ports 3000 and 5000

### 5. Connect from your phone
- Make sure your phone is on the **same WiFi network** as your computer
- Open your phone's browser
- Navigate to: `http://YOUR_IP:3000` (e.g., `http://192.168.1.100:3000`)

## Mobile Features
- Responsive layout that adapts to phone screens
- Touch-optimized interface
- Sidebar stacks on top for easy user browsing
- Larger touch targets for buttons
- Optimized text sizes for readability