# GST Studio by Suraj — Full Windows PC App (.exe)

Build a **complete, standalone Windows desktop application** (`.exe` Installer + Portable `.exe`) using GitHub Actions — **no Python, no Node.js, and no internet required** on your PC or on any other PC you share it with.

## What GitHub Builds for You
1. **`GST Studio Setup 1.0.0.exe`** — Standard Windows Installer (creates Desktop & Start Menu shortcuts + Windows Uninstall entry).
2. **`GST-Studio-Portable-1.0.0.exe`** — Single-file portable `.exe` (put it on a pen drive or share via WhatsApp/Drive and double-click on any Windows 10/11 PC without installing anything).

## How to Build on GitHub (2–3 Minutes, Free)
1. Create a new repository on GitHub (e.g., `GST-Studio-PC`).
2. Extract this ZIP and upload all files/folders to the root of your repository:
   - `package.json`
   - `main.js`
   - `preload.js`
   - `app/index.html`
   - `assets/icon.ico`
   - `.github/workflows/build-windows-exe.yml`
   - `README.md`
3. Open the **Actions** tab → click **Build GST Studio Windows App (.exe)** (runs automatically on push, or click **Run workflow**).
4. When the build turns green, scroll down to **Artifacts** and download **`GST-Studio-Windows-App`**.
5. Unzip it to get both the **Setup Installer `.exe`** and the **Portable `.exe`**, ready to install or share to any Windows PC!
