# Zoom Marketplace Setup Guide

## Step-by-Step Instructions

### Step 1: Create Zoom Developer Account
1. Go to https://marketplace.zoom.us/
2. Click **"Sign In"** (top right) or **"Develop"** → **"Build App"**
3. Sign in with your Zoom account (create one if needed)

### Step 2: Create New App
1. In Zoom Marketplace, click **"Develop"** → **"Build App"**
2. Click **"Create"** button
3. Select **"Zoom Apps SDK"** as the app type
4. Enter your app name (e.g., "Wise AI Test App")
5. Click **"Create"**

### Step 3: Configure Basic Information
1. In **"Basic Information"** section:
   - **App Name**: Your app name
   - **Short Description**: Brief description of your app
   - **Developer Contact**: Your email address
   - **Support URL**: (Optional for testing)
   - **Privacy Policy URL**: (Optional for testing - can use placeholder)

### Step 4: Set App URL (CRITICAL STEP)

**Option A: Using localhost (Same Machine Only)**
- Go to **"Feature"** → **"Zoom App SDK"**
- Find **"App URL"** or **"Development URL"** field
- Enter: `http://localhost:5173`
- ⚠️ **Note**: This only works if Zoom Desktop Client is on the same machine

**Option B: Using ngrok (Recommended)**
1. Install ngrok: https://ngrok.com/download
2. Start your dev server: `npm run dev` (in zoom-app folder)
3. In a new terminal, run: `ngrok http 5173`
4. Copy the HTTPS URL shown (e.g., `https://abc123.ngrok.io`)
5. In Zoom Marketplace, paste this URL in the **"App URL"** field

### Step 5: Enable Required Capabilities
1. Go to **"Feature"** → **"Zoom App SDK"**
2. In **"Capabilities"** or **"APIs"** section, enable:
   - ✅ `getUserContext`
   - ✅ `getMeetingContext`
   - ✅ `getMeetingParticipants`
3. Click **"Save"** or **"Update"**

### Step 6: Configure App Settings
1. In **"App Settings"** or **"Configuration"**:
   - Ensure **App Type** is set to **"Zoom Apps SDK"**
   - Make sure the app is **enabled/activated**

### Step 7: Install the App
1. Go to **"Installation"** tab or click **"Install App"** button
2. Click **"Install"** or **"Add to Zoom"**
3. Authorize the app when prompted
4. The app will now appear in your Zoom client

### Step 8: Test in Zoom Meeting
1. Open **Zoom Desktop Client**
2. Start or join a test meeting
3. Click **"Apps"** icon in the meeting toolbar (bottom)
4. Find your app in the list
5. Click to launch it
6. The app should load and display user information

## Quick Checklist

- [ ] Zoom Developer account created
- [ ] App created in Marketplace
- [ ] App URL configured (localhost:5173 or ngrok URL)
- [ ] Capabilities enabled: getUserContext, getMeetingContext, getMeetingParticipants
- [ ] App installed in your Zoom account
- [ ] Dev server running (`npm run dev`)
- [ ] Test meeting created/joined
- [ ] App launched from meeting

## Troubleshooting

### App doesn't load
- ✅ Verify dev server is running (`npm run dev`)
- ✅ Check that URL in Marketplace matches your server URL
- ✅ Try using ngrok instead of localhost

### SDK initialization fails
- ✅ Ensure all required capabilities are enabled in Marketplace
- ✅ Make sure you're testing inside a Zoom meeting (not just browser)
- ✅ Check browser console for error messages

### App doesn't appear in Zoom
- ✅ Verify app is installed in your Zoom account
- ✅ Check that app is enabled in Marketplace
- ✅ Try restarting Zoom Desktop Client

### CORS or network errors
- ✅ Use ngrok HTTPS URL instead of localhost
- ✅ Ensure ngrok tunnel is active while testing

## Using ngrok (Recommended)

1. **Download ngrok**: https://ngrok.com/download
2. **Extract and add to PATH** (or use full path)
3. **Start your dev server**: 
   ```bash
   cd zoom-app
   npm run dev
   ```
4. **In a new terminal, start ngrok**:
   ```bash
   ngrok http 5173
   ```
5. **Copy the HTTPS URL** (e.g., `https://abc123.ngrok.io`)
6. **Use this URL in Zoom Marketplace** as your App URL

**Note**: Keep both terminals running while testing!

