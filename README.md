# RBLUX — editor de arte para ropa clásica de Roblox

RBLUX is a mobile-responsive, browser-based art editor prototype for Roblox classic clothing. It includes a large transparent 585×559 atlas canvas, raster tools, multiple editable layers, image import, move/scale/rotate, crop, layer opacity/visibility/reorder, undo/redo, local save and PNG/project export. The UV guide is optional and hidden by default. This public demo stores work only in the current browser; it has no account, cloud sync, payments or server-backed quota.

## Run locally

Serve the folder over HTTP (do not open `index.html` using `file://`):

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Three.js is loaded from jsDelivr and fonts from Google Fonts, so internet and WebGL are required.

## Current functionality

- 585 × 559 px canvas editor with brush, line, panel fill, text, undo, clear, color selection, PNG/JPG atlas import, RBLUX JSON import/export, and PNG export.
- Canvas panel rectangles follow the Roblox Classic Clothing guide atlas: torso top/front/right/left/back/bottom and the four arm/leg face regions plus end caps. Source guide templates are in `assets/templates/`.
- **Panel-mapped preview:** uses the exact atlas rectangle for each corresponding cube face (torso, arms for shirts; torso, legs for pants), sampling the live canvas. The independent block avatar is deliberately approximate and is not an exact R6/R15 rig or body-proportion fit. Transparent clothing pixels reveal a neutral base body.
- **FBX base mode:** loads the four provided R6/R15 male/female FBXs without clothing. These files have no classic-clothing materials and their UVs are not the Roblox clothing atlas. No shirt/pants texture is projected onto them.
- Local browser storage for the current project and a local-only wardrobe. Responsive desktop/mobile layout.
- Free tier indicator: maximum intended 3 PNG download attempts per local browser week. Counter is client-side `localStorage`, bypassable by clearing browser data or using another device. It is not server-enforced and cannot verify that a file completed downloading. The `US$5.99/month` Premium price is a nonfunctional display concept only; no checkout, PayPal, payment, subscription or premium unlock exists.

## Limits — not a true try-on or Roblox Studio validation

The preview uses a separate cuboid avatar and maps texture regions by atlas coordinates; it does **not** dress the supplied FBX files, replicate Roblox's avatar/body scaling, joints, seams, wrap behavior, or guarantee fit on actual R6/R15 characters. Use it only to inspect panel artwork and its rough face orientation. The FBX button is a base-model viewer, not a clothing preview. Validate exported clothing in Roblox Studio before upload. This app does not publish assets to Roblox.

The guide PNGs are labeled reference images, not blank production textures. Do not import a guide image as finished artwork. RBLUX does not provide public community upload/gallery/search, cloud storage, protected quota, or reliable screenshot/copy prevention. Sharing exports a local PNG via the device share sheet when available. Project, quota and wardrobe data are local to one browser.

## Sources and assets

- Roblox Creator Hub Classic Clothing documentation: https://create.roblox.com/docs/avatar/classic-clothing
- Four supplied FBX reference rigs in `assets/models/` (unchanged; base-only).
- Supplied RBLUX logos in `assets/`.
