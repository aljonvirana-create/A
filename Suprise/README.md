# Christmas Surprise Website

A responsive, interactive Christmas surprise website crafted with pure HTML, CSS, and JavaScript—structured for instant, zero-build deployment on Vercel.

## Features

- **Winter Botanical Heirloom UI**: Deep evergreen, velvet crimson, champagne gold, and warm ivory typography (*Cormorant Garamond*, *Great Vibes*, and *Plus Jakarta Sans*).
- **Animated Falling Flower Petals**: Smooth 60fps Canvas 2D petal animation with depth parallax, 3D-like tumbling rotation, golden dust motes, and subtle pointer/touch breeze interaction.
- **Interactive 3D Gift Box**: Single tap/click triggers a choreographed wobble, flying lid, golden interior bloom, chime arpeggio, and transition to the greeting card.
- **Celebratory Particle Burst**: Multi-wave burst of stars, flower petals, ribbon confetti, sparkles, and expanding gold shockwave rings upon revealing the main greeting (plus mini bursts on keepsakes and a grand finale when all 5 notes are opened).
- **Hidden Sweet Messages**: Five sealed ornament keepsakes hiding heartfelt notes; opening all five unlocks a secret bonus New Year blessing.
- **Built-in Holiday Music Box**: Synthesized Web Audio API music box with three classics (*We Wish You a Merry Christmas*, *Silent Night*, and *Jingle Bells*), track switching, equalizer indicator, and `M` keyboard shortcut. Supports dropping in your own MP3 too.
- **Release a Holiday Wish**: Interactive wish composer that floats glowing golden wish lanterns skyward and saves recent wishes in `localStorage`.
- **Secret Wishing Star Easter Egg**: A tiny twinkling star in the upper-left corner whispers bonus holiday notes when clicked.
- **Shareable Personalization**: Customize names in code or via URL parameters (`?to=Maya&from=Alex`) or directly using the in-app **Personalize Link** modal.
- **Accessible & Responsive**: Keyboard navigable, ARIA modal labels, `prefers-reduced-motion` support, safe-area insets, and crisp rendering on mobile, tablet, and desktop.

## Project Structure

```text
├── index.html      # Markup for all scenes, modals, and controls
├── styles.css      # Design system, 3D gift box, animations, responsive styles
├── script.js       # Config, falling petals canvas, bursts, music box, interactions
├── favicon.svg     # Festive gold star SVG icon
├── vercel.json     # Clean URLs, caching, and security headers for Vercel
└── README.md       # Deployment and customization guide
```

## Deploy to Vercel

### Option 1: Vercel CLI (Fastest)

```bash
npm install -g vercel
vercel
```

When prompted:
- Set up and deploy? **Yes**
- Framework preset: **Other** (no build step needed)
- Build command: leave empty
- Output directory: `.` (root)

For production:

```bash
vercel --prod
```

### Option 2: GitHub / Git Import

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default **Other** preset with no build command and click **Deploy**.

## Quick Customization

Open `script.js` and edit the `SURPRISE_CONFIG` object at the very top:

- `recipientName` & `senderName`: Default names shown when no URL query params are passed.
- `heading`, `eyebrow`, `signoffLead`, and `paragraphs`: Main Christmas greeting letter.
- `hiddenMessages`: Edit the 5 sealed ornament notes (icon, label, title, message, footer).
- `bonusBlessing`: The secret note unlocked after all 5 keepsakes are opened.
- `customMusicUrl`: Optional path (e.g. `'./assets/music.mp3'`) to use your own audio track instead of the built-in Web Audio music box.

### Dynamic Share Links (No Code Needed)

Append `?to=FriendName&from=YourName` to your deployed URL, for example:

```text
https://your-site.vercel.app/?to=Maya&from=Alex
```

You can also click **Personalize Link** in the footer of the site to generate and copy a link interactively.

## Local Preview

Since this project uses pure static files, you can simply open `index.html` in a browser or serve it locally:

```bash
npx serve .
```
