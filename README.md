# CoreComponents

A React Native learning project built with **Expo** that demonstrates the fundamental core components and APIs of React Native. This project serves as a hands-on reference for understanding how React Native's built-in components work across iOS and Android.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Components](#components)
  - [App.js](#appjs)
  - [Greet](#greet)
  - [Box](#box)
  - [CustomButton (Platform-Specific)](#custombutton-platform-specific)
- [Concepts Covered](#concepts-covered)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Scripts](#scripts)
- [Dependencies](#dependencies)

---

## Overview

CoreComponents is a step-by-step exploration of React Native's core building blocks. The `App.js` file contains a progressive history of examples (kept as comments) covering `View`, `Text`, `Image`, `ScrollView`, `Button`, `Pressable`, `Modal`, `StatusBar`, `StyleSheet`, `Dimensions`, `useWindowDimensions`, `SafeAreaView`, and `Platform` — all building up to the final active implementation that uses a platform-specific `CustomButton`.

---

## Tech Stack

| Technology     | Version  |
|----------------|----------|
| React Native   | 0.81.5   |
| React          | 19.1.0   |
| Expo           | ~54.0.33 |
| expo-status-bar| ~3.0.9   |

---

## Project Structure

```
CoreComponents/
│
├── assets/                         # Static image assets
│   ├── adaptive-icon.png           # Android adaptive launcher icon
│   ├── favicon.png                 # Web favicon
│   ├── icon.png                    # App icon (iOS & Android)
│   └── splash-icon.png             # Splash screen image
│
├── components/                     # Reusable UI components
│   ├── Box.js                      # Labeled colored box component
│   ├── Greet.js                    # Simple greeting component (props demo)
│   └── CustomButton/               # Platform-specific button
│       ├── CustomButton.android.js # Android variant (square, blue text)
│       └── CustomButton.ios.js     # iOS variant (rounded, purple text)
│
├── App.js                          # Root component (contains all learning examples)
├── app.json                        # Expo app configuration
├── index.js                        # Entry point — registers root component via Expo
├── package.json                    # Project metadata and dependencies
├── package-lock.json               # Dependency lock file
└── .gitignore                      # Files excluded from version control
```

---

## Components

### App.js

The root component and the main learning file. It contains a full history of commented-out examples showing the evolution of concepts, ending with the active implementation:

**Active implementation:**
- Uses `SafeAreaView` to avoid OS notches and status bars
- Uses `Platform.OS` to add Android-specific top padding
- Uses `Platform.select()` to apply different text styles per platform (blue/20px on iOS, red/50px on Android)
- Renders a `CustomButton` with an `alert` on press

**Commented examples included (in order):**
1. Basic `View` layout with colored child views
2. `Text` with nested inline styles, `Image` (local + URI), and `ImageBackground`
3. `ScrollView` with long text content and images
4. `Button` and `Pressable` with press handlers
5. `Modal` with `useState` toggle, `animationType`, and `presentationStyle`
6. `StatusBar` with `backgroundColor`, `barStyle`, and `translucent` props
7. `StyleSheet.create()` API for clean style definitions
8. Box layout with shared + individual styles using array syntax
9. `Dimensions` API (static + event listener for orientation changes)
10. `useWindowDimensions` hook for reactive responsive sizing

---

### Greet

**File:** [components/Greet.js](components/Greet.js)

A minimal functional component demonstrating **props**.

```jsx
<Greet name="dhruva" />
// Renders: "hello, dhruva"
```

| Prop   | Type   | Description              |
|--------|--------|--------------------------|
| `name` | string | Name to display in greeting |

---

### Box

**File:** [components/Box.js](components/Box.js)

A reusable labeled box component demonstrating `StyleSheet`, layout sizing, `borderRadius`, and `justifyContent`/`alignItems` for centering.

```jsx
<Box label="Item" color="lightblue" />
```

| Prop    | Type   | Description                  |
|---------|--------|------------------------------|
| `label` | string | Text displayed inside the box |
| `color` | string | Background color (reserved for extension) |

Styles: 100×100 box, 10px margin, 10px border radius, centered white bold text.

---

### CustomButton (Platform-Specific)

**Files:**
- [components/CustomButton/CustomButton.android.js](components/CustomButton/CustomButton.android.js)
- [components/CustomButton/CustomButton.ios.js](components/CustomButton/CustomButton.ios.js)

Demonstrates React Native's **platform-specific file extension** pattern. React Native automatically picks `.android.js` or `.ios.js` at bundle time — no conditional logic needed in consuming code.

```jsx
import CustomButton from "./components/CustomButton/CustomButton";
<CustomButton title="Press me" onPress={() => alert("Pressed")} />
```

| Prop      | Type     | Description                     |
|-----------|----------|---------------------------------|
| `title`   | string   | Button label text               |
| `onPress` | function | Callback fired on press         |

**Platform differences:**

| Property        | Android              | iOS                  |
|-----------------|----------------------|----------------------|
| `borderRadius`  | 5px (square-ish)     | 20px (pill-shaped)   |
| Text color      | Blue                 | Purple               |
| Background      | Light blue           | Light blue           |

Both variants use `Pressable` (recommended over `TouchableOpacity`) as the touch handler.

---

## Concepts Covered

| Concept                        | Where                              |
|--------------------------------|------------------------------------|
| `View` layout & flexbox        | App.js (example 1)                 |
| `Text` with nested styles      | App.js (example 2)                 |
| `Image` — local & remote URI   | App.js (example 2)                 |
| `ImageBackground`              | App.js (example 2)                 |
| `ScrollView`                   | App.js (example 3)                 |
| `Button` component             | App.js (example 4)                 |
| `Pressable` touch handler      | App.js (example 4), CustomButton   |
| `Modal`                        | App.js (example 5)                 |
| `StatusBar`                    | App.js (example 6)                 |
| `StyleSheet.create()`          | App.js (example 7), Box, CustomButton |
| Box model: padding, margin     | App.js (example 8), Box            |
| `Dimensions` API               | App.js (example 9)                 |
| `useWindowDimensions` hook     | App.js (example 10)                |
| `SafeAreaView`                 | App.js (active)                    |
| `Platform.OS` & `Platform.select()` | App.js (active)             |
| Platform-specific file extensions | CustomButton (.android / .ios) |
| Props                          | Greet, Box, CustomButton           |
| `useState` + `useEffect`       | App.js (example 5, 9)              |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/go) app on your iOS or Android device, **or** an emulator/simulator

```bash
npm install -g expo-cli
```

### Installation

```bash
git clone https://github.com/dhruvasingh06/CoreComponents.git
cd CoreComponents
npm install
```

### Running the App

```bash
# Start the Expo dev server
npm start

# Or target a specific platform directly
npm run android   # Opens Android emulator
npm run ios       # Opens iOS simulator (macOS only)
npm run web       # Opens in browser
```

After running `npm start`, scan the QR code in your terminal using the **Expo Go** app on your phone.

---

## Scripts

| Script          | Command              | Description                          |
|-----------------|----------------------|--------------------------------------|
| `start`         | `expo start`         | Start the Expo development server    |
| `android`       | `expo start --android` | Launch on Android emulator/device  |
| `ios`           | `expo start --ios`   | Launch on iOS simulator/device       |
| `web`           | `expo start --web`   | Launch in web browser                |

---

## Dependencies

| Package          | Version    | Purpose                              |
|------------------|------------|--------------------------------------|
| `expo`           | ~54.0.33   | Expo SDK and tooling                 |
| `expo-status-bar`| ~3.0.9     | Cross-platform status bar control    |
| `react`          | 19.1.0     | React core library                   |
| `react-native`   | 0.81.5     | React Native framework               |
