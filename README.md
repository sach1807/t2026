# Simple StackBlitz Preview Demo

This is a minimal static site (HTML + CSS + JS) that you can view and edit in StackBlitz.

Files:
- index.html — main page
- style.css — styles
- script.js — small interactivity

How to use

1) Add files to your GitHub repo
- If you prefer GitHub web UI:
  - Go to your repo (e.g. https://github.com/your-username/your-repo).
  - Click "Add file" → "Create new file".
  - Create `index.html` and paste the content (save to main).
  - Repeat for `style.css`, `script.js`, and `README.md`.
  - To create a `dev` branch: go to the branch selector (top-left), type `dev`, and click "Create branch: dev".

- If you prefer Git (command line):
  - git clone https://github.com/your-username/your-repo.git
  - cd your-repo
  - Create files (paste content) or copy them into the folder.
  - git add .
  - git commit -m "Add simple StackBlitz demo"
  - git push origin main
  - Create dev branch:
    - git checkout -b dev
    - git push -u origin dev

2) Open in StackBlitz
- To preview the repo on the default branch in StackBlitz:
  - Visit: https://stackblitz.com/github/your-username/your-repo
- To open a specific branch (for example `dev`):
  - Visit: https://stackblitz.com/github/your-username/your-repo?branch=dev

StackBlitz will detect the static site and show a preview (live reload when you edit files).

3) Edit online
- In StackBlitz you can edit files directly and see the preview update immediately.
- When ready to save changes back to GitHub:
  - Use the StackBlitz "GitHub" integration (there is a Commit/Push button).
  - Or download the files and push locally via Git.