# Spark Finder

A 3D Singapore career exploration game for primary-school children. Create an explorer, land on the planet, discover landmarks, and try different jobs.

**Play:** https://spark-finder-chi.vercel.app

## Explore

- Seven career industries, learning cards, quizzes, and practical activities.
- Singapore landmarks, outdoor mini-games, people to meet, and points to collect.
- A Raffles Hospital learning wing with six healthcare roles and thirteen tasks.
- Skill progress and career cards connecting hospital jobs with school subjects and further study.
- A customizable explorer, animated landing, and 360-degree mouse controls.

## Run locally

The game uses plain HTML, CSS, JavaScript, and a bundled copy of Three.js. There is no build or dependency-installation step.

From this repository, run:

```sh
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173 in a browser with WebGL support.

## Controls

- **WASD / arrow keys:** walk. Hold **Shift** to run.
- **Click a path:** walk there.
- **E:** enter a nearby building or activity.
- **T:** talk to a nearby person.
- **Drag the mouse:** rotate the camera. Scroll to zoom.
- **360° look:** enable free mouse look; **Escape** releases the cursor.

## Deployment

`vercel.json` serves the authored files in `dist/` without a build command. The current Vercel project is `spark-finder`.

The `.openai/hosting.json` file records the original Sites project. It is excluded from Vercel uploads.

## Progress and assets

Progress and character choices are saved in browser storage. Each website address has its own saved progress.

Three.js is bundled in `dist/vendor/`; its license is included there. Login credentials, environment files, local deployment settings, and development scratch files are excluded from Git.
