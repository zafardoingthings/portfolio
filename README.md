# Zafar Ali Portfolio + MindCare AI (one terminal)

The portfolio retains its premium purple-gradient design. The **original MindCare AI GitHub project** is downloaded, built, and placed inside `public/mindcare`. Clicking its title or **Open MindCare AI** opens the full app at `/mindcare/index.html` under the same Next.js server. No second terminal is needed.

## Windows setup

1. Extract this ZIP into a directory, then open that directory in VS Code.
2. Make sure Node.js (20.9 or newer) and npm are installed.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`, visit Projects, and select **Open MindCare AI**.

**First run:** `npm run dev` automatically fetches `https://github.com/zafardoingthings/Mindcare_AI` (master branch), installs the project's dependencies and builds its Vite app under `public/mindcare/`. Internet access is required on first run. Later starts reuse the output. This project does *not* need Git installed.

**To refresh MindCare** after pushing changes to GitHub: run `node scripts/prepare-mindcare.mjs --force`, then `npm run dev`.

**Important:** MindCare's React Router routes have not been tested in this environment. The embedded entry point is `/mindcare/index.html`; if routes assume a root `/` basename, adjust the original MindCare Router to use `/mindcare` and rebuild. The embedded build uses Vite `--base=/mindcare/` for static assets.

Avoid putting real OpenAI API keys in `VITE_*` variables. The current in-browser AI service may require a secure backend before a public deployment; otherwise AI features may not function. No secret is included here.

## Files
- `components/Portfolio.tsx`: all portfolio sections and the local MindCare link.
- `scripts/prepare-mindcare.mjs`: source download and local build.
- `public/mindcare/`: generated after first run, served directly by Next.js.
- `app/globals.css`: Tailwind styles.
- `public/hero-workspace.png`: concept artwork.
- `public/zafar-ali-resume.pdf`: resume.

Visual in this file was generated with Microsoft Copilot.
