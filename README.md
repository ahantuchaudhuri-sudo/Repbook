<img width="2130" height="934" alt="repbook-test" src="https://github.com/user-attachments/assets/fbc168c3-f545-42eb-9555-547a5cefa14c" />


<h1 align="center">🏋️ Repbook</h1>

<p align="center"><em>A colorful workout tracker that turns every set into progress.</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native 0.88">
  <img src="https://img.shields.io/badge/Expo-58-000020?style=for-the-badge&logo=expo" alt="Expo 58">
  <img src="https://img.shields.io/badge/SQLite-local-003B57?style=for-the-badge&logo=sqlite" alt="SQLite">
</p>

---

## 🎯 What is Repbook?

**Repbook** is a mobile workout tracker built around a **5-day training week**. Open it, see what today's session is, log your sets and watch your history build up. Everything is stored on your phone, so no account is needed.

> *Write it down. Lift it again. Do a little better.*

---

## ✨ Features

### 🏠 Home Dashboard
- Today's workout in its own color
- Workout streak, last workout and a tip for the day
- Weekly workouts, total weight lifted and best lift

### 💪 Workout Logging
- Tap an exercise to add reps and weight
- Delete a set if you make a mistake
- Switch to another day's workout at any time

### 📊 Progress History
- Past workouts grouped by date
- Tap an exercise to see every set

### 👤 Profile
- Save your name, goal and body weight
- See total sets, training days and exercises

### 🎨 Design
- Light and dark mode that follows your phone
- One color for each training day
- Barlow typeface and smooth transitions

---

## 🏋️ Workout Split

| Day | Focus | Exercises |
|---|---|---|
| Monday | 😴 Rest | Recovery |
| Tuesday | 🔴 Push | Bench press, Overhead press, Incline dumbbell press, Triceps pushdown |
| Wednesday | 🔵 Pull | Lat pulldown, Barbell row, Face pull, Biceps curl |
| Thursday | 🟡 Legs | Squat, Leg press, Leg extension, Calf raise |
| Friday | 😴 Rest | Recovery |
| Saturday | 🟢 Upper | Incline press, Seated row, Lateral raise, Hammer curl |
| Sunday | 🟣 Lower | Romanian deadlift, Leg press, Leg curl, Calf raise |

Every training day ends with **abs crunches** and **cardio**.

---

## 🛠️ Tech Stack

| Part | Tool |
|---|---|
| Framework | React Native with Expo |
| Languages | JavaScript and TypeScript |
| Storage | SQLite (`expo-sqlite`) |
| Fonts | Barlow and Barlow Condensed |
| Animation | React Native `Animated` and `LayoutAnimation` |

---

## 🚀 Getting Started

### Prerequisites
- A current [Node.js](https://nodejs.org) LTS release
- The Expo Go app on your phone

### Installation

```bash
git clone https://github.com/ahantuchaudhuri-sudo/Repbook.git
cd Repbook
npm install
npx expo start
```

Scan the QR code with Expo Go.

---

## 📁 Project Structure

```
Repbook/
├── App.js              # App entry and tabs
├── index.js            # Registers the app
├── assets/             # Icons
├── components/         # Button, Card, Field, Stat
├── constants/          # Workout split and theme
├── database/           # SQLite storage
├── hooks/              # Theme hook
├── screens/            # Home, Log, Progress, Profile
└── utils/              # Helper functions
```

---

## 📄 License

This project is for personal use.

---
                  ** Built with 💚 by Ahantu
