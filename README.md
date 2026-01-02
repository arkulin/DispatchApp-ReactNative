# DispatchApp - React Native Version

Flight Dispatcher Quiz Application built with React Native and Expo.

## Features

- ✅ Modern, professional UI with Material Design
- ✅ Hybrid sync (auto + manual refresh)
- ✅ Connects to PythonAnywhere API
- ✅ Offline support with local caching
- ✅ Real-time progress tracking
- ✅ Color-coded answer feedback
- ✅ Performance ratings and motivational messages

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Expo Go app on your phone (for testing)

## Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

## Running on Your Phone

### Option 1: Expo Go (Fastest for Testing)

1. Install "Expo Go" app from Play Store or App Store
2. Run `npm start` on your computer
3. Scan the QR code with Expo Go app
4. App will load on your phone instantly!

### Option 2: Build APK

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK
eas build --platform android --profile preview

# Download and install the APK
```

## Configuration

The app connects to: `http://drazengros.pythonanywhere.com/api/v1`

To change the API endpoint, edit `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://your-server.com/api/v1';
```

## Project Structure

```
├── App.js                 # Main app component
├── src/
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.js
│   │   ├── QuizScreen.js
│   │   └── ResultScreen.js
│   └── services/         # API and data services
│       └── api.js
├── package.json
└── app.json
```

## Development

- **Hot Reload**: Changes appear instantly on your phone
- **Debug**: Shake your phone to open developer menu
- **Console**: View logs in terminal where you ran `npm start`

## Building for Production

```bash
# Build production APK
eas build --platform android --profile production

# Build for iOS
eas build --platform ios --profile production
```

## Advantages Over Kivy

- ⚡ **Fast builds**: 2-5 minutes vs 15-20 minutes
- 📱 **Native performance**: Smooth animations and interactions
- 🔄 **Hot reload**: See changes instantly without rebuilding
- 📦 **Smaller APK**: ~25 MB vs ~60 MB
- 🎨 **Better UI**: Native components look professional
- 🐛 **Easier debugging**: Better error messages and tools

## License

MIT
