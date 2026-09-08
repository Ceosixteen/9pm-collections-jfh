/// <reference types="vite/client" />

// Build-time configuration exposed to the browser bundle. Only VITE_-prefixed
// variables are inlined by Vite, and everything here is public once shipped —
// never put a secret in this file's variables.
interface ImportMetaEnv {
  /**
   * Meta (Facebook) Pixel id, from Events Manager. When unset the pixel is not
   * loaded at all and every tracking call is a silent no-op, so the storefront
   * runs identically without it.
   */
  readonly VITE_META_PIXEL_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
