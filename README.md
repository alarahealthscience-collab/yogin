# Festival Decorator (Shopify Theme App Extension MVP)

Production-ready MVP for a lightweight Shopify **Festival Decorator** app that applies seasonal visual decor through a **Theme App Embed**.

## Why this architecture
- Uses Theme App Extension + App Embed, so there are no direct edits to merchant theme code.
- Settings are managed from the Shopify Theme Editor.
- Decor is reversible by turning the embed off.
- Minimal JS/CSS payload with low-performance fallback.

## Features
- Festival presets:
  - Valentine
  - Holi
  - Diwali
  - Christmas
  - New Year
  - Independence Day India
- Global enable/disable toggle.
- Scheduling by `start` and `end` datetime text fields.
- Low Performance Mode (no particle animation).
- Optional festival announcement bar.
- Optional accent color override using CSS variables/common selectors.

## File structure
```text
.
├── README.md
├── package.json
├── shopify.app.toml
└── extensions/
    └── festival-decorator/
        ├── shopify.extension.toml
        ├── assets/
        │   ├── decorator.css
        │   └── decorator.js
        ├── blocks/
        │   └── festival-decorator-embed.liquid
        └── locales/
            └── en.default.schema.json
```

## Prerequisites
- Node.js 18+
- Shopify CLI 3+
- Shopify Partner account
- Development store

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Log in to Shopify CLI:
   ```bash
   npm run shopify:login
   ```
3. (If creating app from scratch) Create app and extension:
   ```bash
   shopify app init
   shopify app generate extension --template theme_app_extension --name festival-decorator
   ```
4. Run in development:
   ```bash
   npm run dev
   ```
5. Open the preview URL and install the app to a dev store.

## Add the app embed in Theme Editor
1. In Shopify Admin, open **Online Store → Themes → Customize**.
2. Open **App embeds**.
3. Enable **Festival Decorator Embed**.
4. Configure:
   - `Enable decorator`
   - `Festival theme`
   - `Low performance mode`
   - `Announcement text`
   - `Accent color`
   - `Schedule start (ISO)` and `Schedule end (ISO)`
5. Save.

## Scheduling behavior
- The embed renders schedule values to `data-*` attributes.
- Front-end JS checks current browser time against start/end values.
- If outside schedule, decor is not applied.

### Timezone note
- MVP uses browser time for date checks (no backend).
- To align with store timezone, use ISO timestamps with explicit offset (e.g. `2026-11-10T09:00:00+05:30`).

## Run and deploy commands
- Local development:
  ```bash
  npm run dev
  ```
- Lint JS/CSS:
  ```bash
  npm run check
  ```
- Deploy extension/app:
  ```bash
  npm run deploy
  ```

## Verification checklist (Shopify admin/storefront)
- Enable + in schedule: decor appears.
- Disable: no banner/overlay/accent classes.
- Outside schedule: decor not activated.
- Low performance mode: banner + accent only, no floating particles.
- Theme changes in editor reflect immediately in preview.
- Browser console shows no runtime errors.

## Troubleshooting
- **Decor not showing**: Ensure app embed is enabled and theme settings are saved.
- **Accent color not visible**: Some themes ignore common selectors; keep using CSS variable and test with theme button classes.
- **Animation too strong**: Enable low performance mode.
- **Overlay blocks clicks**: Overlay uses `pointer-events: none`; if issue persists, check theme custom CSS for overrides.
- **Schedule mismatch**: Use ISO timestamps with timezone offset.
- **Stale assets**: Re-save app embed/theme or hard-refresh browser to bypass cache.
