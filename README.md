# personal-website-v2

Rui Weng's personal site: a 3D clay-style bedroom you can click around in.

## Stack

Vite + React + TypeScript, React Three Fiber + drei, zustand. Deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Layout

- `src/content/` — all site text (about, projects, experience, contact)
- `src/scene/` — the 3D room (`Room.tsx`), camera (`CameraRig.tsx`), hover/click wrapper (`Hotspot.tsx`), palette
- `src/ui/` — HTML overlay: nav, section panel, loader, no-WebGL fallback

The room is currently a blockout made of rounded primitives; each object gets replaced by a Blender GLB later.
