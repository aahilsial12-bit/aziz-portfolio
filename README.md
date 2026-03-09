# Azizullah Sial — Immersive Portfolio v2.0

A **cyberpunk sci-fi** immersive portfolio where a glowing **astronaut character** navigates through all sections as you scroll, with a full **admin panel** for managing projects.

## 🚀 Quick Start

### Backend (Port 5000)
```bash
cd backend
npm install
cp .env.example .env     # edit with your credentials
npm run dev
```

### Frontend (Port 3000)
```bash
cd frontend
npm install
npm start
```

---

## 🎮 Immersive Features

- **Astronaut Character** — A glowing sci-fi astronaut floats across the page as you scroll through sections, with a light trail, orbit ring, and zone labels that update per section
- **Custom Cursor** — Cyan glowing cursor with a lagging outer ring and hover effects
- **Starfield Background** — Procedurally generated twinkling stars
- **Boot Loader** — Matrix-style boot sequence with progress bar
- **HUD Design Language** — Clipped polygon cards, corner brackets, scan lines, and mono fonts throughout
- **Nebula Blobs** — Animated background blobs that shift per section
- **Section Zones** — Each section has a different radial gradient atmosphere:
  - 🟣 Home: Violet nebula
  - 🔵 About: Cyan data vault  
  - 🔴 Skills: Magenta tech core
  - 🟣 Projects: Purple mission hub
  - 🔵 Experience: Cyan timeline
  - 🟡 Services: Gold service bay
  - 🔴 Contact: Magenta comms link

---

## 🔐 Admin Panel

**URL:** `http://localhost:3000/admin/login`

**Default credentials** (change in .env):
- Username: `azizullah`
- Password: `Admin@2025!`

### Admin Features
- ✅ View all projects in a sortable table
- ✅ Add new projects with full details
- ✅ Edit any project
- ✅ Delete projects
- ✅ Toggle featured/hidden on homepage
- ✅ Upload thumbnail images
- ✅ Set video, demo, and code links
- ✅ Custom accent color per project
- ✅ Tech stack chips with live preview
- ✅ JWT authentication with 24h session
- ✅ Rate limiting on login (prevents brute force)

---

## 📡 API Routes

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | Featured projects |
| GET | `/api/skills` | Skills by category |
| GET | `/api/experience` | Experience & education |
| POST | `/api/contact` | Contact form |

### Admin (requires JWT Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Get JWT token |
| GET | `/api/admin/verify` | Verify token |
| GET | `/api/admin/projects` | All projects |
| POST | `/api/admin/projects` | Create project |
| PUT | `/api/admin/projects/:id` | Update project |
| DELETE | `/api/admin/projects/:id` | Delete project |
| PATCH | `/api/admin/projects/:id/featured` | Toggle featured |

---

## 🖼️ Profile Images

Place your images in `frontend/public/assets/images/`:
- `profile.png` — Hero section (circular crop)
- `profile2.png` — About section

---

## 🎨 Design System

**Fonts:** Rajdhani (HUD/display) · Exo 2 (body) · Share Tech Mono (code)

**Colors:**
- Cyan `#00f5ff` — Primary accent
- Violet `#7c3aed` — Secondary  
- Magenta `#f0047f` — Danger/accent
- Gold `#fbbf24` — Featured/warning
- Green `#10b981` — Success

---

## 📦 Production Build

```bash
cd frontend && npm run build
# Serve build/ with Firebase, Vercel, Netlify, etc.
```

Update backend `FRONTEND_URL` in `.env` to your production domain.
