import { defineConfig } from 'vite';
// base './' so the built files also work inside a Capacitor app later.
export default defineConfig({ base: './', build: { assetsInlineLimit: 100000 } });   // inline small assets (fonts, sprites) so the app and the single-file page need no extra requests
