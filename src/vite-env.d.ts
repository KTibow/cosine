/// <reference types="svelte" />
/// <reference types="vite/client" />

/** Where sigmoid lives, from the build env; empty when unset */
declare const SIGMOID_URL: string;

declare module 'virtual:cod-js' {
  /** The full source of the cod script, bundled at build time from the gadidae package. */
  const codJs: string;
  export default codJs;
}
