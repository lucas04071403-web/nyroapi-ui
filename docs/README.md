# Embedded Documentation

This directory contains the VitePress documentation site embedded into the frontend at `/docs`.

## Commands

```bash
npm install
npm run docs:dev
npm run docs:build
npm run docs:preview
```

The production build writes to `../frontend/public/demo-docs`, so the frontend can ship the documentation as part of the same app.

Reference notes inherited from the backend project live in `site/docs/references/backend`.
