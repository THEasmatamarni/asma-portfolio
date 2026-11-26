# Put the site on the internet (step by step)

The site is a static Vite + React app: building it creates a `dist` folder that any static host can serve.

## 1. Check it locally
1. Install Node.js LTS (nodejs.org).
2. In the project folder: `npm install`, then `npm run build` (this also type-checks the code), then `npm run preview` and open the address it prints.
3. If `npm run build` shows errors, fix them (or send them to Claude) BEFORE deploying: the host runs the same command.

## 2. Before you make it public
- Keep `.env.local` private (it is in `.gitignore`).
- Only the redacted DevOps PDF is in `public/reports/`. Keep the original private.
- Friends' and family photos: make sure they are fine with it.
- Chatbox: it only sends messages if Supabase is configured (see CHAT-SETUP.md). Otherwise visitors cannot send you messages.

## 3. Push to GitHub
1. Create a repository on github.com (for example `asma-portfolio`, public or private).
2. In the project folder:
   ```
   git init
   git add .
   git commit -m "Portfolio v1"
   git branch -M main
   git remote add origin https://github.com/THEasmatamarni/asma-portfolio.git
   git push -u origin main
   ```

## 4. Deploy on Vercel (free)
1. vercel.com → Sign up with GitHub → Add New → Project → import `asma-portfolio`.
2. Framework preset: Vite (detected). Build command `npm run build`, output directory `dist`.
3. Environment Variables (only if you set up the chat): `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Click Deploy. You get an address like `asma-portfolio.vercel.app`. Rename it under Project Settings → Domains.
Netlify and Cloudflare Pages work the same way (build `npm run build`, publish `dist`).
Do not use a GitHub Pages "project site" (it lives under /repo-name/ and breaks the absolute image paths).

## 5. Test the live site
Open it on your phone and your laptop: every icon, the PDFs, the TV video, the Spotify players, LinkedIn/mail links, and a Chatbox message.

## 6. Link previews (WhatsApp, LinkedIn)
In `index.html` replace both `YOUR-SITE-URL` with your real address, commit and push. Preview caches can take a while to refresh.

## 7. Optional: your own domain
Buy a domain, then Vercel → Project → Settings → Domains → Add and follow the DNS instructions.

## 8. Update later
Edit files, then `git add . && git commit -m "update" && git push`. Vercel redeploys automatically in about a minute.

## 9. Share it
Add the link to your CV header, LinkedIn (Featured + Contact info), GitHub profile, email signature and applications.
