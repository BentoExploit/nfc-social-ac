# CAR #00 — NFC Social Card

Hardened, offline-capable NFC digital business card & social hub for **Herc Ceejay Ang**.

🔗 **Live:** https://bentoexploit.github.io/nfc-social-ac/

## Features

- **4 Switchable Liveries** — Zenin, Circuit, Titanium, and Phantom Stealth (obsidian × silver), persisted locally in `localStorage`
- **Curated Projects Showcase (Garage)** — Direct links to featured repositories (`Bento-Porfolio`, `nfc-social-ac`, `ANG-Own-Accessible-Photo-Gal`, `ANG_Responsive_Stylsheet`) plus socials grid and runtime-assembled email contact
- **Interactive 3D NFC Wallet Pass & Offline QR** — Flippable metallic NFC driver pass paired with a self-contained offline QR code generator (zero external JS)
- **One-Tap `.vcf` & Native Web Share** — Instant vCard download plus native `navigator.share` with smooth clipboard fallback
- **Swipe, Keyboard Shortcuts & Haptics** — Horizontal touch swipe between tabs, keyboard shortcuts (`1`/`2`/`3` for tabs, `q` for QR Pass, `f` to flip the wallet pass, `w` for DRS Warp), and subtle reduced-motion-aware haptics
- **Offline-Capable PWA** — Installable Web App Manifest (`manifest.webmanifest` + maskable icon) and same-origin Service Worker (`sw.js`) precaching all local assets and self-hosted `.woff2` fonts
- **Hardened Security Architecture** — Strict CSP (`worker-src 'self'`, `connect-src 'self'`), Trusted Types enforcement, clickjacking frame guard, zero dependencies, and zero third-party network requests — plain HTML/CSS/JS served by GitHub Pages from `main`

> Program your NFC tag with the live URL above.
