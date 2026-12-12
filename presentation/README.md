# HackNova 2026 presentation

`HackNova-2026.pptx` — 18-slide kickoff and participant briefing deck.

> The `.pptx` is **not committed** (see `.gitignore`). It is generated locally with the script below.

## Contents

| Slides | Section |
|--------|---------|
| 1–5 | Opening: what the event is, facts, organisers, three tracks |
| 6–11 | The three tracks: problems, what to build, demo scenarios |
| 12–14 | Participation: choosing a track, five steps, repo and team folder |
| 15–17 | Judging weights, must-show checklist, submission README |
| 18 | Closing call to action |

Every slide has speaker notes. The deck uses 16:9, a Cambria/Calibri theme and a custom mint/blue/amber palette defined in `theme.json`.

## Rebuild

```bash
npm install pptxgenjs
node build_deck.js
# Apply theme colors (pptxgenjs writes Office's stock palette):
NODE_PATH="$(pwd)/node_modules" node <pptx-skill>/scripts/apply_theme.js HackNova-2026.pptx theme.json
```

`render_slides.ps1` exports each slide to PNG via PowerPoint COM for visual checks.
