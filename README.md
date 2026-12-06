# ZeraOS 60-second product launch

A Remotion composition built with React, TypeScript, Tailwind CSS and Inter.

## Specs
- 1920 × 1080 Full HD
- 60 FPS
- 3,600 frames / 60 seconds
- Composition ID: `ZeraOSLaunch`
- Eight sequential `<Sequence>` scenes at the requested timecodes
- Your supplied ZeraOS logo is in `public/zeraos-logo.png`

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run start
```

## Render MP4
```bash
npm run build
```
The render is written to `out/zeraos-launch.mp4`.

## Notes
- Scene 5's `0% Hallucination` and `3.8ms` wording is rendered exactly as requested promotional copy; validate the underlying product claim before publishing.
- Google Fonts is imported for Inter. For fully offline rendering, download Inter font files and load them locally in `src/style.css`.
