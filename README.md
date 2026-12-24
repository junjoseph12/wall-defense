# 🧱 Wall Defense

A pixel-art zombie siege game built with **React Native** and **Expo**. Command your squad from the top of the wall, hold back the undead before they reach the building, and spend your coins on upgrades as the stages get harder.

---

## ✨ Features

- **Auto-Combat:** Soldiers aim and shoot on their own, with bullet trails, muzzle flashes, and blood effects.
- **Squad:**
  - **Rifleman:** Your starting soldier.
  - **Gunner:** Very fast fire rate.
  - **Bomber:** Huge area damage. Unlocks at stage 50 for 50,000 coins and fires for 2 minutes.
- **3 Zombie Types:**
  - **Walker:** Balanced speed and health.
  - **Runner** (stage 3+): Fast but weak.
  - **Tank** (stage 5+): Slow, very tough, and hits 3x harder.
- **Wall Upgrades:** A taller wall with full repair, at a steep price.
- **Stages:** 25 kills clear a stage and restore 5 health. Zombies grow tougher and faster.
- **Settings:** Sound, music, and vibration toggles, saved on your phone.
- **Pixel UI:** Loading screen, menu, how-to-play modal, and about screen.

---

## 🛠️ Tech Stack

- **React Native** & **Expo**
- **React Navigation** (native stack)
- **Expo Audio**, **Expo Asset**, **Expo Font**, **Expo Splash Screen**
- **AsyncStorage**
- **EAS Build**

---

## 📂 Project Structure

```text
wall-defense/
├── assets
│   ├── background
│   ├── sounds
│   ├── sprites
│   ├── ui
│   ├── adaptive-icon.png
│   ├── icon.png
│   ├── profile.jpg
│   └── splash-empty.png
├── src
│   ├── components
│   │   ├── effects.js
│   │   ├── HowToPlay.js
│   │   ├── Soldier.js
│   │   └── ui.js
│   ├── context
│   │   └── settings.js
│   ├── game
│   │   └── engine.js
│   └── screens
│       ├── AboutScreen.js
│       ├── GameScreen.js
│       ├── gameStyles.js
│       ├── LoadingScreen.js
│       ├── MenuScreen.js
│       └── SettingsScreen.js
├── App.js
├── app.json
├── eas.json
├── index.js
├── package-lock.json
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (LTS version recommended): [Download Node.js](https://nodejs.org/)
- **Git**: [Download Git](https://git-scm.com/)
- **Expo Go** on your phone, **or** an Android Emulator (via Android Studio)
- **Expo Account & EAS CLI** *(only for building the app)*

### 1. Clone the Repository

```bash
git clone https://github.com/junjoseph12/wall-defense.git
cd wall-defense
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npx expo start
```

> If your phone and PC cannot connect over the same Wi-Fi, run `npx expo start --tunnel` instead.

### 4. Run the Game

- **Physical device:** Open **Expo Go** and scan the QR code in your terminal.
- **Android emulator:** Press **`a`** in the terminal while your emulator is running.
- **Reload after edits:** Press **`r`** in the terminal.

---

## 📦 Building the Android App (EAS Build)

### 1. Install EAS CLI and Log In

```bash
npm install -g eas-cli
eas login
```

### 2. Link to Your Own Expo Account *(if cloning or forking)*

Remove `extra.eas.projectId` from `app.json` if it is there, then run:

```bash
eas init
```

### 3. Build

```bash
# Installable APK
eas build --platform android --profile preview

# AAB for Google Play
eas build --platform android --profile production
```

---

## 🕹️ Controls

| Control | Action |
| --- | --- |
| **Shop cards** | Upgrade the wall and soldiers, or hire new ones |
| **MENU** | Return to the main menu |
| **?** | Open How to Play (pauses the game) |

> Game progress is kept only while the app is open.

---

## 👤 Developer

- **GitHub:** [@junjoseph12](https://github.com/junjoseph12)
