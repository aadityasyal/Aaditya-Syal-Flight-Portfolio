# Aaditya Syal — Flight engineering portfolio

**Public site only.** Flight layout with orange glider, interactive concept 3D models, six engineering cases, experience, education and skills.

## Open locally

Open `index.html` in Chrome or Edge. No Node or npm is required for this public website. For local changes you can optionally open the directory in VS Code and use Live Server.

## Publish with GitHub + Vercel

1. Extract this ZIP into a folder, open that folder in VS Code (the one containing `index.html`).
2. Create an empty GitHub repository and run in VS Code PowerShell:

   ```powershell
   git init
   git add .
   git commit -m "Initial Flight portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   If already connected, **do not add origin again**. Use `git remote -v` to check and `git push` after updates.
3. Import the repository at https://vercel.com/new. Choose **Framework Preset: Other** (no Astro or npm build); Root Directory `./`; leave Build Command empty and Output Directory `.`. Deploy only after reviewing the public material.
4. For updates, run `git add .`, `git commit -m "Update portfolio"`, `git push` from the repository folder.

## How to edit

- `index.html`: homepage, career experience, education modules, About, and project card copy.
- `portfolio.js`: case-study stories and engineering calculators.
- `style.css`: Flight and shared layout, mobile layout, career sections.
- `editions.js` / `editions.css`: alternate edition behaviour and styling (do not delete).
- `assets/`: illustration renders, schematic artwork and viewer runtime.
- To change edition, edit `<html data-edition="flight">` in `index.html` to `hangar`, `folio` or `atlas` (Flight is the recommended default).

## Review before publication

- New imagery and 3D models are **illustrations, not original project CAD or test evidence**.
- Verify Seveco employment start month (prior records conflict: October vs November 2025), job titles, project figures and ownership against original documents.
- The two PDFs in this public package are **from the source kit and were NOT regenerated** to match the expanded website. Review or replace them before publication. The CV includes contact details; inspect it for privacy.
- Remove or redact all unapproved employer/client information. Do not upload confidential CAD, internal reports, immigration documents, private career notes or the separate private source kit.
- Test project links and model controls on actual phone and desktop browsers before sharing.

## Source architecture

This public bundle is extracted from the separately supplied editable source kit. To regenerate the four **standalone** HTML editions, work on the matching `website/` files in the private source kit and run `python studio/pack.py` at its root. The private kit should **never** be uploaded to your public repository.
