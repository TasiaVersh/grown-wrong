# GROWN WRONG — TOO MUCH FOR THIS WORLD

Conceptual fashion campaign by TASIA VERSH. GROWN WRONG is a fictional label.

## Local development

Use Node.js 24 and run `npm ci`, then `npm run dev`. Run `npm run build` for type checks and the production bundle. Use `npm run preview` to view the build at the path printed by Vite.

## Master case template

- `src/Template.tsx` contains language, navigation, typography, metadata, photographic spreads and gallery controls.
- `src/Movie.tsx` manages video playback, visibility and reduced motion.
- `src/Campaign.tsx` arranges the seven chapters.
- `src/content.ts` holds the bilingual copy, photo IDs, alt text and optional contacts.
- `src/theme.css` sets the palette, type, motion and responsive layouts.
- `public/media` contains WebP photos in two sizes and H.264 video. Keep raw production files outside the repository.

## Publishing

GitHub Pages uses GitHub Actions and the main branch. The workflow builds and uploads only dist. For another project, change the base path in vite.config.ts and the social metadata in index.html. Check the mobile and desktop compositions before publishing.
