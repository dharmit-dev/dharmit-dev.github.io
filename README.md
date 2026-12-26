# Dharmit Monani — 3D Portfolio

An interactive, hand-drawn 3D sketchbook portfolio by **Dharmit Monani** (Monani Dharmit Rajeshbhai), a B.Tech 6th Semester Computer Engineering student at **DEPSTAR, CHARUSAT** focusing on Full-Stack Web, Java (DSA & backend), Python / AI applications, and Mobile development.

**Live Site:** [https://dharmit.me](https://dharmit.me)

![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.185-000000?style=flat-square&logo=three.js&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/React%20Three%20Fiber-9-000000?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-dharmit.me-222222?style=flat-square&logo=githubpages&logoColor=white)

---

## Features & 3D Rooms

- **Entrance (`/`)**: Clean sketchbook doors with brush-stroke reveal shaders and a paper-tear preloader.
- **Infinite Corridor**: Scrollable 3D hallway with interactive doors, spatial audio, and a quick-teleport map.
- **The Gallery (`/gallery`)**: Dynamic clothesline displaying hanging project cards generated from `src/data/projects.js`, with flip-to-inspect details, centered tech stack badges, and `← BACK TO GALLERY` / `Escape` navigation.
- **The Studio (`/studio`)**: Rotating monitor tower showcasing featured projects, internships, learning path, and tech wall (`src/components/canvas/rooms/Studio/contentData.js`).
- **About (`/about`)**: Paper-airplane flight experience covering education, skills, and milestones.
- **Contact (`/contact`)**: Interactive 3D desk form powered by Web3Forms (`VITE_WEB3FORMS_KEY`) with a pre-filled `mailto:` fallback to `dharmit9626@gmail.com` so no visitor message is lost.
- **UX & Accessibility**: Fast entrance-first preloading with a safety timeout, layered `Escape` / back-button priority (closing open cards/overlays before exiting a room), responsive mobile handling, and screen-reader overlay support.

---

## Featured Projects & Experience

### Projects
- **Smart Document AI (`smart-document-ai`)**: Light Mode RAG document Q&A workspace (Python, FastAPI, Streamlit, Gemini `gemini-3.5-flash-lite` & `gemini-embedding-001`, ChromaDB) with PDF/DOCX/TXT/MD ingestion, hybrid BM25 + cosine vector search (RRF), Hinglish query rewriting, and a Retrieval Debugger.
- **SafeRoute (`SafeRoute-Full-Project`)**: Expo React Native mobile app + web live location tracker with real-time map tracking, destination markers, and device battery reporting.
- **DocuFlow**: Document conversion & scanning app with aligned upload file-size limits and long-press image/PDF preview.
- **Campus Remote**: Android IR blaster remote app tested on a physical Daikin AC with Chill/Comfort/Night presets, sleep timer, and haptic feedback.
- **Additional Featured Work**: CyberSentinel, AI Study Planner, Smart Food Donation & Distribution System, and Contrack CRM.

### Internships & Education
- **DZ Infotech (July 2026)** — Mobile App Developer Intern contributing to *Contrack* (construction management platform).
- **Oasis Infobyte (OIB-SIP)** — Web Development & Design Intern.
- **Alfido Tech** — MERN Stack Developer Intern (project-based).
- **Education**: B.Tech (6th Semester) in Computer Engineering at **DEPSTAR, CHARUSAT**; previously Diploma in Computer Engineering from **GTU**.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **UI & Framework** | React 19 (`react`, `react-dom`), React Router 7 (`react-router-dom`), Sass, Lucide React |
| **3D & Shaders** | Three.js (`three`), React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), `@react-three/postprocessing` |
| **Animation & Audio** | GSAP (`gsap`, `@gsap/react`), Vara (`vara`), Web Audio / Positional Audio |
| **Build & Lint** | Vite 8 (`vite`, `@vitejs/plugin-react`), Oxlint (`oxlint`) |
| **Contact & Hosting** | Web3Forms API + `mailto:` fallback, GitHub Actions, GitHub Pages (`dharmit.me`) |

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/dharmit-dev/dharmit-dev.github.io.git
cd dharmit-dev.github.io

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional for Web3Forms; falls back to mailto: if omitted)
echo "VITE_WEB3FORMS_KEY=your_web3forms_access_key" > .env

# 4. Start the local dev server
npm run dev

# 5. Build for production
npm run build
```

---

## Deployment

Automated deployment to GitHub Pages is configured in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
- Triggers on pushes to `main` (and `workflow_dispatch`).
- Builds with Node 20 (`npm ci` + `npm run build`) using the `VITE_WEB3FORMS_KEY` repository secret.
- Publishes `./dist` to the `github-pages` environment with custom domain `dharmit.me` (`public/CNAME`) and SPA deep-link support (`public/404.html`).

---

## Credits & License

The base 3D sketchbook portfolio template was originally created by **Mariya Ansari** (`mariyadeveloper`).  
Customized and maintained by **Dharmit Monani** with personal projects, internships, custom assets, Gallery/Studio fixes, Web3Forms + `mailto:` contact integration, and automated GitHub Pages deployment.

---

## Contact

- **Email:** [dharmit9626@gmail.com](mailto:dharmit9626@gmail.com)
- **GitHub:** [https://github.com/dharmit-dev](https://github.com/dharmit-dev)
- **Live Portfolio:** [https://dharmit.me](https://dharmit.me)
