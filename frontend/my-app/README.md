# SHEFA

SHEFA is a mobile hair and beauty app built with Expo, React Native, and Expo Router. It currently includes a home screen with services, search, and a responsive layout.

## Requirements

- Node.js and npm
- Expo Go on a smartphone (optional)

## Install and run

Install the dependencies from the project directory:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

Scan the displayed QR code with Expo Go. The smartphone and computer should be connected to the same network.

Other start options:

```bash
npm run web
npm run android
npm run ios
npx expo start
```

The iOS simulator requires macOS. For Android, set up an emulator or connect an Android device.

## Project structure

- `app/` – Expo Router routes and app layout
- `features/` – screens and feature-specific functionality
- `utilitys/` – shared UI components, including service cards and search
- `themes/` – colors and theme configuration
- `assets/` – app and image assets

## Current status

The services on the home screen come from a local sample data list. Search filters these entries and is not yet connected to a backend. Discover, Bookings, and Shop do not have their own screens yet.
