
# Zurvan: Master Infinite Progress

> Infinite time. Finite focus. One dashboard.

A sophisticated personal learning command center that transforms how you track, manage, and optimize your learning journey across multiple streams. Zurvan combines beautiful design with powerful analytics to help you master your educational pursuits.

![Dashboard Screenshot](https://storage.googleapis.com/aifire.appspot.com/screenshots/zurvan-dashboard-v2.png)

## 🎯 Why Zurvan?
Traditional learning trackers are either too simplistic or overly complex. Zurvan strikes the perfect balance with:

*   **Unified Dashboard** - See all your learning streams in one glance.
*   **Intelligent Prioritization** - High-level overview of daily tasks to guide your focus.
*   **Visual Progress Tracking** - Animated metrics that motivate and inform.
*   **Real-time & Persistent** - All data is securely stored and synchronized with Firestore.
*   **Time-Aware Analytics** - Understand your learning patterns at a glance.

## ✨ Features Implemented

#### 🎨 Core Experience
*   ✅ **Beautiful Floating Stream Cards** - Interactive cards for your learning streams, pulling live data from Firestore.
*   ✅ **Today's Focus Priorities** - Smart daily task prioritization with progress tracking, based on live data.
*   ✅ **Animated Progress Metrics** - Live charts and visual progress indicators for streams and weekly activity.
*   ✅ **Responsive Design** - Flawless experience across all devices.
*   ✅ **Modern UI/UX** - Clean, professional interface with smooth animations via Framer Motion.

#### 🔐 Authentication & Data
*   ✅ **Anonymous User Authentication** - A secure, automatic, non-blocking anonymous sign-in flow is implemented.
*   ✅ **Live Firestore Integration** - The dashboard is fully connected to a Firestore database for real-time data persistence.
*   ✅ **Secure Data Access** - Firestore Security Rules are configured to ensure that only the authenticated user can access their data.
*   ✅ **Detailed Stream Views** - Individual pages for each learning stream that show related topics and progress.

#### 🤖 AI Integration
*   ✅ **AI Insights Ready** - Genkit integration is in place, ready for building personalized learning recommendations.
*   ✅ **Foundation for Smart Analytics** - The structure is set for future AI-powered pattern recognition and progress analysis.

## 🛠 Tech Stack
*   **Frontend**
    *   Next.js 14 - React framework with App Router
    *   TypeScript - Type-safe development
    *   Tailwind CSS - Utility-first styling
    *   Framer Motion - Smooth animations and interactions
*   **Backend & Services**
    *   Firebase Authentication - Secure anonymous user management
    *   Firestore Database - Real-time data persistence
*   **AI & Analytics**
    *   Genkit - AI integration framework
    *   Google Gemini - For future AI insights and recommendations

## 🚀 Getting Started
#### Prerequisites
*   Node.js 18+
*   A Firebase project with **Authentication (Anonymous provider enabled)** and **Firestore** enabled.

#### Installation
1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/zurvan-tracker.git
    cd zurvan-tracker
    ```
2.  **Install dependencies**
    ```bash
    npm install
    ```
3.  **Environment setup**
    *   Update the `firebaseConfig` object in `src/firebase/config.ts` with your own Firebase project credentials.
4.  **Run development server**
    ```bash
    npm run dev
    ```
5.  **Open your browser** to `http://localhost:3000` (or the specified port).

## 🏗 Project Structure
```text
zurvan-tracker/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── page.tsx           # Main dashboard
│   │   └── streams/[id]/      # Stream detail pages
│   ├── components/            # React components
│   │   ├── floating-stream-cards.tsx
│   │   ├── today-focus.tsx
│   │   ├── animated-metrics.tsx
│   │   └── ui/                # Reusable ShadCN UI components
│   ├── firebase/              # Firebase configuration and hooks
│   ├── lib/                   # Utilities and type definitions
│   └── ai/                    # Genkit flows for AI features
└── public/                    # Static assets
```

---

***Zurvan - Transforming learning tracking from chore to command center. Because your education deserves more than a spreadsheet.***
