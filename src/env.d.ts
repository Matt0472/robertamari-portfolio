import type Lenis from 'lenis';

declare global {
  /** The part of Cloudflare's Turnstile API the contact form uses (Contact.astro). */
  interface TurnstileOptions {
    sitekey: string;
    size: 'flexible' | 'compact';
    language: string;
    theme: 'light';
  }
  interface Turnstile {
    render(container: HTMLElement, options: TurnstileOptions): string | null | undefined;
    remove(widgetId: string): void;
    reset(widgetId: string): void;
    getResponse(widgetId: string): string | undefined;
  }

  interface Window {
    /**
     * The page's smooth scroll, set by Base.astro unless the visitor asks for reduced motion. Not
     * `window.lenis`: Lenis keeps that name for its own details (version, orientation).
     */
    smoothScroll?: Lenis;
    /** Defined by Turnstile's script, loaded by the contact form when it comes near. */
    turnstile?: Turnstile;
    /** Called by Turnstile's script once it has loaded (`onload=` in its address). */
    onContactTurnstileLoad?: () => void;
  }
}

export {};
