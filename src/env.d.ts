import type Lenis from 'lenis';

declare global {
  interface Window {
    /**
     * The page's smooth scroll, set by Base.astro unless the visitor asks for reduced motion. Not
     * `window.lenis`: Lenis keeps that name for its own details (version, orientation).
     */
    smoothScroll?: Lenis;
  }
}

export {};
