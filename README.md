# Sakhi Services — Dual-Role Home Services Mobile App

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-54-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/React_Navigation-7-6B52AE?style=for-the-badge" alt="React Navigation"/>
  <img src="https://img.shields.io/badge/Reanimated-4-0F172A?style=for-the-badge" alt="Reanimated"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
</p>

<p align="center">
  <strong>Cross-platform mobile UI prototype connecting customers with verified local home-service workers ("Sakhis") through dedicated Customer and Worker workflows.</strong>
</p>

---

## 📱 Implemented Screens & User Flows

### Entry (`RoleSelectionScreen`)
- Interactive mode selector allowing navigation into either **Customer** or **Worker** app flows.

### Customer Flow
1. **Home Discovery (`CustomerHomeScreen`):** Category grid (Cooking, Cleaning, etc.), dark-styled `react-native-maps` interactive map preview, skeleton loading states, and gradient action CTAs.
2. **Booking Confirmation (`CustomerBookingScreen`):** Service summary glass card and booking confirmation screen.
3. **Live ETA Tracking (`CustomerLiveTrackingScreen`):** Real-time countdown ETA map preview tracking worker arrival.
4. **Job Completion (`CustomerJobDoneScreen`):** Service completion summary screen.

### Worker Flow
1. **Worker Dashboard (`WorkerHomeScreen`):** Online/Offline availability toggle switch with skeleton loading transitions.
2. **Timed Job Alert (`WorkerJobAlertScreen`):** Interactive incoming job alert with a 30-second countdown timer and animated progress bar powered by `react-native-reanimated`.
3. **Route Navigation (`WorkerNavigationScreen`):** Dark-themed map view rendering polyline routing toward the customer pin.

> **Prototype Note:** Map coordinates, countdown timers, and worker routes currently use client-side demo state designed for fast UI/UX validation prior to wiring a live geolocation backend.

---

## 🛠️ Tech Stack

* **Framework:** Expo SDK `~54.0.33` + React Native `0.81.5` (React `19.1.0`)
* **Navigation:** `@react-navigation/native` v7 + `@react-navigation/stack`
* **Maps & Animations:** `react-native-maps`, `react-native-reanimated`, `react-native-gesture-handler`, `expo-linear-gradient`
* **Typography & Components:** `@expo-google-fonts/poppins`, custom reusable `GlassCard`, `GradientButton`, and `SkeletonLoader` UI components

---

## 💻 Local Setup & Running on Expo

### Prerequisites
- Node.js (v18+ recommended)
- Expo Go app on Android/iOS (or Android Studio / Xcode emulator)

### Installation
```bash
git clone https://github.com/Manikanta321114/saki-service.git
cd saki-service
npm install
npx expo start
```

Available scripts in `package.json`:
* `npm start` — Launch Expo Dev Tools / Metro bundler
* `npm run android` — Launch on Android device or emulator
* `npm run ios` — Launch on iOS simulator
* `npm run web` — Preview in web browser

---

## 📁 Project Structure

```text
saki-service/
├── App.js
├── app.json
├── package.json
└── src/
    ├── theme.js                      # Midnight dark palette (#0F0A1E), spacing, Poppins tokens
    ├── components/
    │   ├── GlassCard.js
    │   ├── GradientButton.js
    │   └── SkeletonLoader.js
    └── screens/
        ├── RoleSelectionScreen.js
        ├── Customer/                 # Home, Booking, LiveTracking, JobDone
        └── Worker/                   # Home, JobAlert, Navigation
```
