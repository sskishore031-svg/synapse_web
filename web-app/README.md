# SYNAPSE AI — Web Application

A React + Vite + TypeScript web client for **SYNAPSE AI**, an AI-powered computer science & campus placement preparation platform. The web application shares the exact same PHP backend (`C:\xampp\htdocs\Synapse_backend`), MySQL database (`synapse_ai`), and local Python TF-IDF RAG engine (`http://127.0.0.1:5005/rag_query`) as the SYNAPSE Android application.

---

## 1. Project Overview

SYNAPSE AI helps students prepare for technical placements and core computer science exams through structured learning tracks, chapter lessons, 10-minute timed MCQ quizzes, a Mistake Vault for targeted revision, study notes, flashcards, a knowledge BrainMap, progress analytics, achievements, and a local RAG-backed AI Tutor.

---

## 2. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Web Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router DOM v7, Axios, Lucide React |
| **Android Client** | Kotlin, Jetpack Compose, Retrofit, Room (existing sibling app in `SYNAPSE`) |
| **Backend API** | PHP 8 (XAMPP Apache), PDO MySQL |
| **Database** | MySQL (`synapse_ai` on `localhost`) |
| **AI & RAG Engine** | Python Flask (`rag_server.py`) with `scikit-learn` TF-IDF + Cosine Similarity (pure-Python TF-IDF fallback) + PHP Hybrid SLM router (`auth/ai_tutor.php`) |
| **Tooling** | `oxlint`, `tsc -b`, `vite build` |

---

## 3. System Architecture

```text
+-----------------------+       +-------------------------------+
|  SYNAPSE React Web    |       |  SYNAPSE Android App (Kotlin) |
|  http://localhost:5173|       |  Retrofit -> /Synapse_backend |
+-----------+-----------+       +---------------+---------------+
            | /api/* (Vite Proxy)               | HTTPS / LAN HTTP
            +-----------------+-----------------+
                              v
             +--------------------------------+
             |  PHP Backend (XAMPP Apache)    |
             |  /Synapse_backend/auth/*.php   |
             +-------+----------------+-------+
                     |                |
        PDO MySQL    v                v  HTTP POST (127.0.0.1:5005/rag_query)
         +---------------+    +---------------------------+
         | MySQL         |    | Local Python RAG Server   |
         | (`synapse_ai`)|    | TF-IDF + Cosine Similarity|
         +---------------+    | (`knowledge_base.json`)   |
                              +---------------------------+
```

---

## 4. Folder Structure (`web-app/`)

```text
web-app/
├── .env                        # Local environment variables (proxied /api & backend origin)
├── .env.example                # Sample environment variable template
├── index.html
├── package.json
├── vite.config.ts              # Vite dev server & /api -> http://localhost/Synapse_backend proxy
└── src/
    ├── components/
    │   ├── ai/                 # AiMessageRenderer.tsx (Markdown & code block formatter)
    │   ├── navigation/         # Sidebar, TopNavbar, MobileBottomNav, navConfig
    │   └── ui/                 # Badge, Button, Card, ConfirmDialog, Dialog, EmptyState, Input, Skeleton, Table, Toast
    ├── data/
    │   └── quizQuestionBank.ts # Placement MCQ question banks (101..108 & MIXED)
    ├── hooks/                  # useAuth, useDebounce, useSessionExpiry, useToast
    ├── layouts/                # AppShell, AuthLayout, MainLayout
    ├── pages/
    │   ├── auth/               # Welcome, Login, SignUp, ForgotPassword, ResetPassword, ProfileSetup
    │   ├── learn/              # LearnPage, SubjectDetailPage, LessonReaderPage
    │   ├── notes/              # NotesPage (CRUD, search, bookmark, .md export)
    │   ├── profile/            # ProfilePage, AnalyticsPage, AchievementsPage, NotificationsPage, SettingsPage
    │   ├── quiz/               # QuizHubPage, QuizAttemptPage (10:00 timer), MistakeVaultPage
    │   ├── tools/              # FlashcardsPage, BrainMapPage
    │   ├── tutor/              # AiTutorPage (RAG + SLM chat, history, retry)
    │   ├── DashboardPage.tsx   # Student home dashboard
    │   └── DesignSystemPage.tsx
    ├── routes/                 # AppRoutes.tsx (React.lazy code splitting), ProtectedRoute.tsx
    ├── services/               # apiClient.ts, authService, homeService, learnService, quizService, notesService, aiTutorService, toolsService, profileService
    ├── store/                  # AuthContext, ThemeContext, ToastContext
    ├── types/                  # api.ts
    └── utils/                  # media.ts, storage.ts
```

---

## 5. Android & Web Feature Comparison

| Feature / Module | Android App | React Web App | Notes |
| :--- | :--- | :--- | :--- |
| **Authentication** (Login, Sign Up, Forgot/Reset Password, Profile Setup) | Supported | Supported | Uses `auth/login.php`, `signup.php`, `forgot_password.php`, `reset_password.php`, `profile_setup.php` |
| **Dashboard** (Greeting, streak, stats, daily tasks, recent activity) | Supported | Supported | Uses `auth/home.php`, `analytics.php`, `learning_plan.php`, `sync_progress.php` |
| **Learn & Subjects** (Tracks, custom subjects, roadmap, lesson reader) | Supported | Supported | Uses `auth/subjects.php`, `chapters.php`, `lesson.php` |
| **Timed Quizzes & Scorecard** (10:00 timer, submit, sync) | Supported | Supported | Uses `auth/quiz.php`, `sync_progress.php` |
| **Mistake Vault** (Review & retest missed questions) | Supported (Room DB) | Supported (`localStorage`) | Browser-local storage on Web |
| **Study Notes** (Create, edit, delete, filter, bookmark, export) | Supported (3D Viewer) | Supported (Web Cards + `.md` download) | Uses `auth/notes.php` |
| **AI Tutor** (Local RAG + Hybrid SLM, code formatting, history, retry) | Supported + On-device SLM & Voice | Supported (Web UI + Local History) | Voice/on-device GGUF SLM are Android-native; Web uses `auth/ai_tutor.php` + Python RAG |
| **Flashcards & BrainMap** | Supported | Supported | Uses `auth/flashcards.php`, `auth/brainmap.php` |
| **Analytics, Achievements, Notifications** | Supported | Supported | Web Analytics supports Print/Export PDF (`window.print()`) |
| **Profile & Settings** (Avatar upload/remove, Dark/Light theme, sync) | Supported | Supported | Uses `auth/profile.php`, `upload_profile.php`, `update_settings.php` |

---

## 6. API Integration Documentation

All requests go through `src/services/apiClient.ts` (`VITE_API_BASE_URL=/api`), which injects `Authorization: Bearer <token>`, `X-User-Id`, and `X-User-Email` headers and normalizes errors into `ApiError`.

| Service | Endpoints Used |
| :--- | :--- |
| `authService.ts` | `POST auth/login.php`, `signup.php`, `forgot_password.php`, `reset_password.php` |
| `homeService.ts` | `GET auth/home.php`, `GET/POST auth/learning_plan.php` |
| `learnService.ts` | `GET/POST auth/subjects.php`, `GET/POST auth/chapters.php`, `GET/POST auth/lesson.php` |
| `quizService.ts` | `GET/POST auth/quiz.php`, `POST auth/sync_progress.php` |
| `notesService.ts` | `GET/POST auth/notes.php` (`home_summary`, `list`, `create`, `save`, `update`, `delete`, `toggle_save`, `toggle_download`) |
| `aiTutorService.ts` | `GET auth/ai_tutor.php`, `POST auth/ai_tutor.php?action=chat`, `GET auth/ai_tutor.php?action=history` |
| `toolsService.ts` | `GET/POST auth/flashcards.php`, `GET auth/brainmap.php`, `GET auth/analytics.php`, `GET auth/achievements.php`, `GET auth/notifications.php`, `POST auth/update_settings.php`, `GET auth/sync_progress.php?action=pull` |
| `profileService.ts` | `GET/POST auth/profile.php`, `POST auth/profile_setup.php`, `POST auth/upload_profile.php` (multipart `FormData`) |

---

## 7. Database Integration Overview

The PHP backend connects via PDO (`C:\xampp\htdocs\Synapse_backend\config\db.php`) to the `synapse_ai` MySQL database on `localhost`. Core tables include `users`, `user_profiles`, `user_sessions`, `study_notes`, and learning/quiz/progress tables managed by the PHP endpoints. The React frontend never connects directly to MySQL and stores no database credentials.

---

## 8. AI, SLM & RAG Integration Details

- **Local Python RAG (`C:\xampp\htdocs\Synapse_backend\python_rag\rag_server.py`):**
  - Runs on `http://127.0.0.1:5005/rag_query`.
  - Loads `knowledge_base.json` and ranks top-3 documents using `TfidfVectorizer(stop_words="english", ngram_range=(1, 2))` + `cosine_similarity` (with a pure-Python TF-IDF fallback).
- **PHP Hybrid SLM Router (`auth/ai_tutor.php`):**
  - Normalizes typos, checks fast-path handlers (greetings, empathy, study plan), forwards study/concept/interview queries to the Python RAG server, and falls back to PHP weighted RAG + math evaluation when needed.
- **Web UI (`AiTutorPage.tsx` & `AiMessageRenderer.tsx`):**
  - Displays live engine status, preference toggles (`Formulas`, `Examples`, `Emojis`), formatted Markdown & code blocks with copy buttons, RAG source chips with match scores, per-user local conversation history, and in-place retry on failed requests.

---

## 9. Installation & Execution Instructions

### Prerequisites
- **XAMPP** (Apache & MySQL running, serving `C:\xampp\htdocs\Synapse_backend`)
- **Python 3.x** (`flask`, `scikit-learn` optional — pure-Python fallback included)
- **Node.js & npm**

### 1. Start Backend & Local Python RAG
1. Start **Apache** and **MySQL** in XAMPP Control Panel.
2. Start the Python RAG server:
   ```bat
   C:\xampp\htdocs\Synapse_backend\python_rag\start_rag.bat
   ```

### 2. Start React Web App
```powershell
cd "C:\Users\SCAD LAB\OneDrive\Desktop\Synapse web\web-app"
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 10. Environment Variable Configuration

Configured in `.env` (see `.env.example`):

```env
VITE_API_BASE_URL=/api
VITE_BACKEND_ORIGIN=http://localhost/Synapse_backend
```

- `VITE_API_BASE_URL`: Axios base URL (`/api` uses Vite's dev proxy to `http://localhost/Synapse_backend` to avoid CORS issues during local development).
- `VITE_BACKEND_ORIGIN`: Used by `src/utils/media.ts` (`resolveMediaUrl`) to resolve relative avatar/upload paths into full URLs.

---

## 11. Production Deployment Instructions

1. Build the optimized production bundle:
   ```powershell
   npm run build
   ```
   Output is generated in `dist/` with route-based code splitting.
2. Serve `dist/` behind the same web server (e.g., Apache/Nginx) or configure a reverse proxy mapping `/api/*` to the PHP `Synapse_backend/` directory, and ensure `VITE_API_BASE_URL` and `VITE_BACKEND_ORIGIN` match your production domain.
3. Configure SPA fallback routing so all client routes (`/home`, `/learn`, `/quiz`, `/ai-tutor`, etc.) serve `dist/index.html`.

---

## 12. Testing & Verification Report

The following checks were executed and directly observed during verification:

- **TypeScript & Production Build (`npm run build` / `tsc -b && vite build`):** Passed with `0` errors (`2,337` modules transformed in `548ms`; split route chunks verified in `dist/assets/`).
- **Linter (`npm run lint` / `oxlint`):** Passed with `0` errors (`24` non-blocking warnings across `70` files).
- **Cross-Platform Integration (via Vite `/api` proxy & `http://localhost/Synapse_backend` using test account `crossplatform.test.20261203135157@gmail.com`):**
  - Web Signup (`auth/signup.php`) & Android Login (`auth/login.php`) matched `user_id=100007`.
  - Web Note Create (`auth/notes.php?action=create`, `id=262`) verified readable via Android endpoint (`auth/notes.php?action=list`).
  - Android Note Update (`auth/notes.php?action=save`) verified readable via Web endpoint, then deleted (`action=delete`).
  - Android Profile Update (`auth/profile.php`) verified reflected on Web (`bio`, `study_goal`).
  - Multipart Avatar Upload (`auth/upload_profile.php`) returned `HTTP 200` on the shared backend URL, followed by `remove_photo=1` cleanup.
  - AI Tutor (`auth/ai_tutor.php?action=chat`) verified returning identical Python RAG responses and `sources` across Web and Android endpoints (`"what is polymorphism in python"`, `"give me sql interview questions"`, `"what to learn today"`).

---

## 13. Known Limitations

- **Client-Side AI Chat History & Mistake Vault:** `auth/ai_tutor.php?action=history` returns an empty list on the PHP server, and Mistake Vault has no dedicated MySQL table in the backend, so both persist per browser in `localStorage` on Web.
- **Android Native Features:** On-device GGUF inference (`SlmInferenceEngine`) and live microphone voice conversation (`VoiceAssistantManager`) are Android-native; the Web app uses the shared PHP + Python RAG pipeline.
- **Physical Android Device UI Testing:** `adb` was not available on PATH during this session, so Android cross-platform integration was verified against Android's exact `/Synapse_backend/auth/*.php` HTTP endpoints rather than tapping through a physical Android device UI.
