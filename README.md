# Web-Based Interactive 3D Architectural Viewer

A scalable web application for interactive 3D architectural visualization, built with **React**, **TypeScript**, and **Three.js**.
This project starts with basic orbit / pan / zoom navigation and is intentionally architected to support advanced interactions without painful rewrites later.

If you’re looking for a quick demo hack, you’re in the wrong repo.

---

## 🎯 Project Goal

Build a maintainable, extensible 3D viewer that renders architectural models in the browser and supports progressive feature expansion such as object selection, metadata display, time-of-day simulation, and first-person walkthroughs.

Phase 1 focuses **only** on orbit-based navigation—but the architecture must already be ready for what comes next.

---

## 🧱 Tech Stack

- **React**
- **TypeScript**
- **Three.js**
- **@react-three/fiber**
- **@react-three/drei**
- **Vite** (build tool)
- **Zustand** (state management, later phases)

No SSR. No raw WebGL. No unnecessary frameworks trying to be clever.

---

## ✅ Phase 1 Features (Implemented)

- Load a 3D architectural model in **GLB (glTF)** format
- Render the model inside a WebGL canvas
- Enable:
  - Orbit
  - Pan
  - Zoom

- Camera behavior:
  - Smooth damping
  - Distance limits
  - Prevents viewing from below ground

- Basic lighting setup:
  - Ambient light
  - Directional “sun” light

- Clean, modular scene architecture

If your orbit feels janky, that’s a bug—not a “stylistic choice”.

---

## 🧠 Architectural Principles

These are **not suggestions**.

- Camera logic is independent from control logic
- Control modes are swappable (Orbit now, FPS later)
- Scene composition is declarative and modular
- Interaction logic lives separately from rendering logic
- No monolithic files
- No hardcoded “temporary” hacks that mysteriously become permanent

If you violate these, future features will punish you.

---

## 🗂️ Recommended Project Structure

```txt
src/
 ├─ canvas/
 │   ├─ Scene.tsx
 │   ├─ Camera.tsx
 │   ├─ Lights.tsx
 │   └─ controls/
 │       ├─ OrbitControls.tsx
 │       └─ FPSControls.tsx
 ├─ models/
 │   └─ Building.tsx
 ├─ interaction/
 │   ├─ raycast.ts
 │   └─ selectable.ts
 ├─ store/
 │   └─ viewerStore.ts
 └─ ui/
     └─ HUD.tsx
```

Yes, this looks “big” for Phase 1.
No, you’re not smarter than future complexity.

---

## 🏗️ Model Requirements

The 3D model **must** be prepared correctly before being loaded:

- Exported as `.glb`
- Centered at world origin `(0, 0, 0)`
- Ground plane aligned to `y = 0`
- Meshes separated and **semantically named**, e.g.:
  - `Floor_01`
  - `Wall_Exterior`
  - `Room_Living`
  - `Furniture_Sofa`

A single merged mesh named `Cube.001` is unacceptable. Fix your model.

---

## 🔮 Planned Future Features (Not Implemented Yet)

The architecture must support the following without major refactors:

- Toggle visibility of:
  - Floors
  - Walls
  - Furniture

- Raycasting-based object selection
- Metadata display (room size, material, cost)
- Time-of-day simulation via sun rotation
- First-person walkthrough (FPS controls)
- UI overlays and control panels

**Important:**
These features should **not** be implemented yet—but the current design must not block them.

---

## 🚫 Explicit Anti-Goals

This project intentionally avoids:

- Server-side rendering (e.g. Next.js)
- Raw WebGL
- Photorealism-first rendering
- SEO optimization
- One-file “just for now” implementations
- Mixing DOM UI logic inside the 3D scene

If you want SEO, go build a blog.

---

## 🧪 Success Criteria

Phase 1 is considered successful when:

- The building renders correctly in modern desktop browsers
- Orbit / pan / zoom feels smooth and constrained
- Codebase is readable, modular, and TypeScript-safe
- Adding future interaction layers will not require rewriting core systems

---

## 📦 Getting Started

```bash
npm install
npm run dev
```

Make sure your model is placed at:

```txt
public/models/building.glb
```

If the app freezes while loading, your model is probably too big. That’s not “high fidelity”, that’s poor optimization.

---

## 📌 Notes

This project prioritizes **architecture over spectacle**.
Pretty screenshots are meaningless if the code collapses the moment you add a feature.

Build it slow. Build it clean.
Your future self is already judging you.
