# Zoom App - Simple Zoom Apps SDK Integration

A minimal Zoom App built with React and the Zoom Apps SDK that demonstrates SDK functionality including user information display, meeting context fetching, and automatic notifications.

## Features

- ✅ **Zoom Apps SDK Initialization** - Properly initializes and configures the Zoom Apps SDK
- ✅ **User Information Display** - Shows the user's Zoom name and meeting ID
- ✅ **Interactive Meeting Context** - Fetches and displays detailed meeting context including participants and meeting details
- ✅ **Automatic Notifications** - Smart notifications that trigger automatically:
  - **Host Entry Notification**: "You are the meeting host — advanced controls unlocked!" (sent when host enters)
  - **Break Reminder**: "You've been in this meeting for 2 minutes. Consider a 2-minute break" (sent after 2 minutes)
- ✅ **Custom Reminders** - Set personalized reminders with custom time and message
- ✅ **Modern UI** - Clean, responsive interface with loading states and error handling
- ✅ **React + Vite** - Fast development experience with hot module replacement

## Quick Start

### Prerequisites

1. **Zoom Desktop Client** - Required for testing
   - Download from: https://zoom.us/download
2. **Node.js** - Version 16 or higher
3. **Zoom Developer Account** - Sign up at: https://marketplace.zoom.us/

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Setup in Zoom Marketplace

1. Go to [Zoom Marketplace](https://marketplace.zoom.us/) → Develop → Build App
2. Create a "General App" (Zoom Apps SDK)
3. In **Surface** section:
   - Set **Home URL** to your ngrok URL (e.g., `https://your-ngrok-url.ngrok-free.dev`)
   - Enable **Zoom App SDK**
   - Add APIs: `getUserContext`, `getMeetingContext`, `getMeetingParticipants`, `showNotification`
4. Click "Add app now" to install

### Using ngrok (for HTTPS)

```bash
# Start ngrok tunnel
ngrok http 5173

# Use the HTTPS URL in Zoom Marketplace
```

## Project Structure

```
zoom-app/
├── src/
│   ├── components/
│   │   ├── UserInfo.jsx          # Displays user name and meeting ID
│   │   ├── MeetingContext.jsx    # Interactive meeting context fetcher
│   │   ├── NotificationDemo.jsx # Automatic and custom notifications
│   │   └── LoadingSpinner.jsx    # Loading indicator
│   ├── hooks/
│   │   └── useZoomSDK.js         # SDK initialization hook
│   ├── App.jsx                   # Main application component
│   └── main.jsx                  # Application entry point
└── package.json
```

## Key Features Explained

### Automatic Notifications

- **Host Notification**: Automatically detects if user is host and sends welcome notification
- **Break Reminder**: Sends a reminder after 2 minutes of meeting time
- **Custom Reminders**: Users can set personalized reminders with custom time and message

### Meeting Context

- Fetch detailed meeting information on demand
- View meeting topic, ID, and participant count
- See list of all participants

### User Information

- Automatically displays user's Zoom name
- Shows current meeting ID

## Testing

1. Make sure dev server is running: `npm run dev`
2. Keep ngrok running: `ngrok http 5173`
3. Open Zoom Desktop Client
4. Join or create a meeting
5. Click "Apps" → Launch your app
6. Test all features:
   - View user information
   - Fetch meeting context
   - Wait for automatic notifications
   - Set a custom reminder

## Building for Production

```bash
npm run build
```

## Technologies Used

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **@zoom/appssdk** - Zoom Apps SDK for integration
- **CSS3** - Styling

## Submission

This project fulfills the requirements for **Option 3** of the Wise AI Founding Engineer assignment:

- ✅ Initializes the Zoom Apps SDK
- ✅ Displays the user's Zoom name or meeting ID
- ✅ Includes interactive SDK actions (meeting context, notifications)
- ✅ Built with React
- ✅ Includes comprehensive documentation

## License

This project is created for the Wise AI Founding Engineer assignment.

## Contact

For questions or issues, please contact: founders@wiseai.care
