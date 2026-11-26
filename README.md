# ASMA.exe — Interactive Portfolio Desktop (Phase 1)

A React + TypeScript + Vite starter for a cute, dark, pixel-inspired portfolio desktop.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Phase 1 features

- Pixel-inspired night-sky desktop wallpaper
- Clickable desktop application icons
- Draggable desktop windows (desktop pointer interaction)
- Resize, minimize, maximize and close controls
- Start menu and taskbar with running-app buttons
- Optional synthesized click sound, disabled by default
- Responsive mobile app-sheet experience
- Starter content for About, Projects, Terminal, Gallery, Experience, Skills, Resume and Contact

## Personalize before publishing

Search in `src/App.tsx` for `YOUR PHOTO`, `YOUR.EMAIL`, `add-your-linkedin-url`, and `ADD YOUR PDF`. Replace placeholders with your own portrait, activity photos, CV and profile links. Verify all project descriptions and links before deployment.

This is a frontend-only prototype. Contact links, resume download, project repositories and live demos need your real URLs before launch.


## Latest update: custom wallpaper + Chatbox

- Your custom desktop artwork is loaded from `public/wallpaper.png`.
- A new **The Chatbox** desktop application contains clearly fictional sample group conversations and a visitor private-message form.
- To enable private submissions, follow `CHAT-SETUP.md` and configure Supabase. Until configured, the form explains that the inbox is not connected.
- Never place a Supabase service-role key in frontend code.

Use `npm.cmd install` and `npm.cmd run dev` in PowerShell if the `npm` command is blocked by PowerShell's script execution policy.


## Latest update: wallpaper, welcome, academic path, project reports

- `src/projects.ts` — the 6 projects and their reports/slides (PDFs live in `public/reports/`).
- `src/academics.ts` — the academic path and "what I learned" cards shown in about.exe.
- The DevOps PDF is a **redacted copy**: the SonarQube token (slide 8) and the AWS credentials (slide 15) were blacked out and those two slides flattened to images. Keep the original private, and revoke/rotate any key that was ever shown.
- Before deploying, run `npm run build` once: it type-checks everything.


## v4: interactive desktop

- `src/gallery.ts` — photos/videos (files in `public/gallery/`, EXIF/location data stripped).
- `src/experience.ts` — Activities (AIESEC, hackathons, GDSC, clean-ups, speaking) and Professional (Learnify, 2 internships).
- `src/skills.ts` — Toolbox: click a skill to see the projects that used it.
- `src/contact.ts` — email, phone, GitHub, optional LinkedIn.
- `public/resume/Asma_Tamarni_CV.pdf` — shown in Resume.pdf. Replace the file to update it.
- Terminal: Tab completes, arrow keys browse history, try `sudo hire asma`.
- Run `npm install && npm run build` once before deploying: it type-checks everything.

## v5

- Bigger default windows and larger fonts; layout re-tuned for phones (bottom sheets, 4-column icon grid, larger tap targets).
- `src/favorites.ts` — paste your Spotify/YouTube playlist link and add your books.
- `src/contact.ts` — add `instagram`, `facebook` and `linkedin` URLs; their desktop icons then open the profiles (until then they open Contact.exe).
- Night-sky wallpaper now twinkles and drifts slightly with the mouse; click the availability banner or the HELLO! sticker for confetti.

## v6

- Playlist + Books are now one optional icon: `Favorites` (last icon). Edit `src/favorites.ts`.
- LinkedIn lives only in Contact.exe. Instagram/Facebook removed.
- See DEPLOY.md to publish the site.
