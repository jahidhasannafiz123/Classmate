# ClassMate setup guide

You need a computer, Node.js 20 or newer (nodejs.org) and a free GitHub account.

## 1. Run it on your computer
Open a terminal in this folder:

    npm install
    npm run dev

Open the address it prints. To check the production build: `npm run build`, then `npm run preview`.

## 2. Put it online (free)
1. Create a **public** repository on GitHub.
2. Upload the *contents* of this folder (not the folder itself), including the hidden `.github` folder. GitHub Desktop (desktop.github.com) does this reliably.
3. In the repository: Settings > Pages > Source: **GitHub Actions**.
4. Push to the `main` branch. Watch the Actions tab; the green run shows your link.

## 3. Install on phones
- iPhone: open the link in Safari > Share > Add to Home Screen.
- Android: open in Chrome > menu > Install app.

## 4. Add editors
Settings > Collaborators > Add people. Only they can publish a routine.

## 5. Publish a routine
Routine > Edit > fill classes > Done > **Copy to publish**. On GitHub open `public/routine.json`, replace everything, commit.
The app keeps the current routine and one previous one. Older ones are hidden in the app, but remain in GitHub's file history.

## 6. Attendance
Mark each class on Home. Pick an earlier date to correct it. Tap a chosen mark again to clear it (use this for cancelled classes and holidays). Back up from Profile. Records stay on your device.

## Problems
- Old version showing: close every ClassMate tab or the app, then reopen.
- Deploy failed: open the red run in Actions and read the first error.
- Never put personal data in the repository.
