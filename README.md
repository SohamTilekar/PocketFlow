# Khata (Tauri 2.0 + React + TypeScript + Rust)

**Khata** is a cross-platform accounting and ledger web/desktop/mobile application built using **Tauri v2**, **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS / Lucide / Recharts**.

It allows tracking expenses, daily ledgers, and transactions with native performance across Desktop (Linux, macOS, Windows) and Mobile (Android, iOS).

---

## 🚀 Features & Stack

- **Frontend**: React 19, TypeScript, Vite, Recharts, Lucide Icons
- **Backend Core**: Rust (Tauri v2 framework)
- **Supported Platforms**: Linux, Android (ARM64 / x86_64), Windows, macOS

---

## 🛠️ Prerequisites

Before building, ensure you have installed:

1. **Node.js**: `v18+` or `v20+` (`npm`)
2. **Rust Toolchain**: `rustup` with target support (`aarch64-linux-android` for Android ARM64)
3. **Android Development Tools** *(for Android builds)*:
   - Android SDK (`ANDROID_HOME=/home/<user>/Android/Sdk`)
   - Android NDK r26+ or r29 (`NDK_HOME=$ANDROID_HOME/ndk/29.0.13846066`)
   - `adb` command-line tool

---

## 💻 Building & Running

### 1. Install Dependencies
```bash
npm install
```

---

### 2. Desktop Development & Building

#### Run Web Dev Server in Browser:
```bash
npm run dev
```

#### Run Desktop App (Tauri Dev Mode):
```bash
npm run tauri dev
```

#### Build Production Desktop Package:
```bash
npm run tauri build
```

---

### 3. Android Mobile Development & Building

#### Initialize Android Project (One-Time Setup):
```bash
export ANDROID_HOME=$HOME/Android/Sdk
npx tauri android init
```

#### Build & Run Directly on USB Connected Android Phone:
Ensure USB debugging is enabled on your phone and run:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export NDK_HOME=$ANDROID_HOME/ndk/29.0.13846066

npx tauri android run -- --target aarch64-linux-android
```

#### Build Production Android APK:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export NDK_HOME=$ANDROID_HOME/ndk/29.0.13846066

npx tauri android build --apk
```

Output APK will be located at:
`src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-unsigned.apk`

---

## 📁 Project Structure

```
khata/
├── src/                  # React + TypeScript Frontend
│   ├── App.tsx           # Main UI Components & Dashboards
│   ├── main.tsx          # React Entry Point
│   └── index.css         # Styling Tokens & Styles
├── src-tauri/            # Rust Backend & Native Configs
│   ├── src/main.rs       # Rust Entry Point
│   ├── tauri.conf.json   # Tauri v2 App Configuration
│   └── gen/android/      # Generated Android Gradle Project
├── public/               # Static Web Assets
├── package.json          # Node Dependencies & Scripts
└── README.md             # Documentation
```
