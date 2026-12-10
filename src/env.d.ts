/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

/** Set in vite.config.ts: true when public/Meron-Teshome-Tadesse-CV.pdf exists. */
declare const __CV_AVAILABLE__: boolean
