# SymmetriX — Facial Symmetry Analyzer

Real-time facial symmetry analysis powered by **MediaPipe FaceMesh**, built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- Live webcam feed with FaceMesh landmark detection
- Image upload mode with instant analysis
- 468-point landmark overlay
- Real symmetry metrics from landmark geometry:
  - Symmetry score (bilateral pairs vs midline)
  - Eye alignment
  - Nose centering
  - Jaw balance
  - Facial thirds balance

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), allow webcam access, or switch to **Upload** mode to analyze a photo.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- MediaPipe FaceMesh
- Framer Motion

## Project Structure

```
src/
├── app/           # Next.js pages & global styles
├── components/    # UI components
├── hooks/         # Face analysis hook
└── lib/           # Symmetry math, FaceMesh, drawing
```
