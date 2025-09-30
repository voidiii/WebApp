# How to Install as App on Your Phone

## Step 1: Create App Icons

1. Open `frontend/public/create_icons.html` in your browser
2. It will automatically download two icon files: `icon-192.png` and `icon-512.png`
3. Move both files to the `frontend/public/` folder

## Step 2: Restart Frontend

Restart your React app so the new files are loaded:
```bash
cd social-app/frontend
npm start
```

## Step 3: Add to Home Screen

### On iPhone (iOS):
1. Open Safari browser (must use Safari, not Chrome)
2. Navigate to `http://YOUR_IP:3000`
3. Tap the **Share** button (box with arrow pointing up)
4. Scroll down and tap **"Add to Home Screen"**
5. Name it "Social App" and tap **Add**
6. The app icon will appear on your home screen!

### On Android:
1. Open Chrome browser
2. Navigate to `http://YOUR_IP:3000`
3. Tap the **three dots menu** (⋮) in the top right
4. Tap **"Add to Home screen"** or **"Install app"**
5. Name it "Social App" and tap **Add**
6. The app icon will appear on your home screen!

## What You Get:
- ✅ App icon on home screen
- ✅ Opens in full-screen (no browser bars)
- ✅ Looks like a native app
- ✅ Works offline once loaded (for basic functionality)
- ✅ No App Store needed!

## Notes:
- Your phone must be on the **same WiFi** as your computer
- The app will only work when your backend server is running
- To make it work everywhere, you'd need to deploy to a web hosting service