# ⚡ Shrey Gupta — Interactive Resume App

A full-stack interactive resume viewer with:
- **React** frontend (Vite + Framer Motion)
- **FastAPI** backend (Python)
- **SQLite** database (auto-created on first run)
- PDF resume upload + parsing
- Interactive experience timeline
- Skills visualizer with category filtering
- Section analytics tracking

---

## 📁 Project Structure

```
shrey-resume/
├── backend/
│   ├── main.py              ← FastAPI app + all endpoints
│   ├── requirements.txt     ← Python dependencies
│   └── resume.db            ← SQLite DB (auto-created)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.jsx/css
│   │   │   ├── Hero.jsx/css
│   │   │   ├── Experience.jsx/css
│   │   │   ├── Skills.jsx/css
│   │   │   ├── Education.jsx/css
│   │   │   └── UploadResume.jsx/css
│   │   ├── App.jsx/css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── setup.sh      ← Mac/Linux setup
├── setup.bat     ← Windows setup
├── start.sh      ← Mac/Linux start
├── start.bat     ← Windows start
└── README.md
```

---

## ✅ Prerequisites

Install these first if you don't have them:

| Tool | Version | Download |
|------|---------|----------|
| **Python** | 3.9+ | https://python.org |
| **Node.js** | 18+ | https://nodejs.org |
| **npm** | 9+ | Included with Node |

Verify your installs:
```bash
python3 --version   # Should show 3.9+
node --version      # Should show 18+
npm --version       # Should show 9+
```

---

## 🚀 Quick Start (Mac / Linux)

### Step 1 — Open Terminal and navigate to the project folder
```bash
cd path/to/shrey-resume
```

### Step 2 — Make scripts executable
```bash
chmod +x setup.sh start.sh
```

### Step 3 — Run setup (one time only)
```bash
./setup.sh
```
This will:
- Create a Python virtual environment in `backend/venv/`
- Install FastAPI, uvicorn, PyPDF2
- Install all React/Node dependencies

### Step 4 — Start the app
```bash
./start.sh
```

### Step 5 — Open in browser
- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs
- **Raw API**: http://localhost:8000/api/resume

---

## 🪟 Quick Start (Windows)

### Step 1 — Open Command Prompt and navigate to project
```cmd
cd C:\path\to\shrey-resume
```

### Step 2 — Run setup (one time only)
```cmd
setup.bat
```

### Step 3 — Start the app
```cmd
start.bat
```
This opens two separate terminal windows — one for backend, one for frontend.

### Step 4 — Open in browser
- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

---

## 🔧 Manual Start (if scripts don't work)

Open **two separate terminal windows**:

**Terminal 1 — Backend:**
```bash
cd backend
python3 -m venv venv

# Mac/Linux:
source venv/bin/activate

# Windows:
venv\Scripts\activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/resume` | Full resume JSON |
| GET | `/api/resume/{section}` | Single section (profile, experience, skills, etc.) |
| POST | `/api/upload-resume` | Upload & parse PDF |
| POST | `/api/track` | Track section views |
| GET | `/api/analytics` | View section analytics |
| GET | `/docs` | Swagger UI (auto-generated) |

### Example API calls:
```bash
# Get full resume
curl http://localhost:8000/api/resume

# Get just skills
curl http://localhost:8000/api/resume/skills

# Get analytics
curl http://localhost:8000/api/analytics
```

---

## 🗄️ Database

SQLite database (`backend/resume.db`) is **auto-created** on first run with Shrey's resume data pre-seeded.

**Tables:**
- `resume_data` — stores all resume sections as JSON
- `visitor_interactions` — tracks which sections are viewed

To reset to defaults:
```bash
rm backend/resume.db
# Restart backend — it will reseed automatically
```

---

## 📄 PDF Upload Feature

1. Click the **Upload** section in the nav
2. Drag & drop a PDF or click to browse
3. The backend parses it with PyPDF2
4. Text preview appears in the UI

---

## 🎨 Features Overview

| Feature | Description |
|---------|-------------|
| **Animated Hero** | Canvas particle network, floating skill pills, stats card |
| **Interactive Timeline** | Click companies and positions to explore experience |
| **Skills Visualizer** | Filter by category, see distribution bar chart |
| **Certifications** | Visual cert list with in-progress indicators |
| **Education Cards** | Hover effects with progress bars |
| **PDF Upload** | Drag & drop PDF parsing via FastAPI |
| **Analytics** | Backend tracks which sections are most viewed |
| **Dark Theme** | Premium dark aesthetic with noise texture + grid |
| **Responsive** | Works on mobile, tablet, and desktop |

---

## 🐛 Troubleshooting

**"Port 8000 already in use"**
```bash
lsof -i :8000   # Find what's using it
kill -9 <PID>   # Kill it
```

**"Port 3000 already in use"**
```bash
lsof -i :3000
kill -9 <PID>
```

**"Module not found" errors in Python**
```bash
cd backend
source venv/bin/activate   # Make sure venv is active
pip install -r requirements.txt
```

**"Cannot connect to API" in browser**
- Make sure the backend terminal shows: `Uvicorn running on http://127.0.0.1:8000`
- Check http://localhost:8000 in your browser directly

**npm install fails**
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

---

## 🔄 Making Changes

**To update resume data:** Edit the `seed_resume_data()` function in `backend/main.py`, delete `backend/resume.db`, and restart.

**To add a new section:** Add to the seed data dict → add a new React component → add it to `App.jsx`.

**To change the styling:** Edit the `.css` files — each component has its own stylesheet. Global variables are in `src/index.css`.
