/** localStorage key for the visitor's explicit theme choice. */
export const THEME_STORAGE_KEY = 'theme';

/**
 * Inlined into <head> so the correct theme class is on <html> before the first
 * paint — no flash of the wrong theme. A stored choice wins; otherwise the OS
 * preference is used. Kept free of client-only imports so the server layout
 * can include it.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';}catch(_){}})();`;

/**
 * Plays the short intro once per browser session, never for reduced-motion
 * users. Adds `intro` to <html>; the overlay and hero delays are pure CSS.
 */
export const introInitScript = `(function(){try{if(sessionStorage.getItem('intro-seen')||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;sessionStorage.setItem('intro-seen','1');document.documentElement.classList.add('intro');}catch(_){}})();`;
