# Drop-In Assets Guide

Run locally:
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

All blueprint placeholder slots automatically switch to your real images once added:

- **Profile Photo**: `public/images/profile-placeholder.jpg`
- **Project Screenshots** (optional): `public/images/<project-id>.png` (e.g. `media-forensics.png`, `ech-c2-detection.png`, `ai-log-investigator.png`)
- **Certificates**: `public/certificates/cert-1.png` … `cert-4.png` (update categories/labels in `src/data/portfolioData.ts`)
- **Resume PDF**: `public/resume.pdf`
- **Optional 3D Avatar**: `public/models/character.glb` (mount hook prepared in `src/components/3d/DomainOrbitalRig.tsx`; falls back to the procedural GLSL shader core)
- **Contact & Project Links**: Replace placeholder `email`, `github`, `linkedin`, and optional `repoUrl` / `liveUrl` fields in `src/data/portfolioData.ts`.
