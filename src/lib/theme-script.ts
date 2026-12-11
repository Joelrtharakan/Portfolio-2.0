/** localStorage key for the visitor's explicit theme choice. */
export const THEME_STORAGE_KEY = 'theme';

/**
 * Inlined into <head> so the correct theme class is on <html> before the first
 * paint — no flash of the wrong theme. Dark mode is the default; a stored
 * explicit choice ('light' or 'dark') wins.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s?s==='dark':true;var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';}catch(_){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

/**
 * Plays the short intro once per browser session, never for reduced-motion
 * users. Adds `intro` to <html>; the overlay and hero delays are pure CSS.
 */
export const introInitScript = `(function(){try{if(sessionStorage.getItem('intro-seen')||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;sessionStorage.setItem('intro-seen','1');document.documentElement.classList.add('intro');}catch(_){}})();`;

/**
 * Disables browser scroll restoration before first paint so opening / or /#top
 * never flashes a previously scrolled bottom position before hydration.
 */
export const scrollInitScript = `(function(){try{if('scrollRestoration'in history)history.scrollRestoration='manual';if(!location.hash||location.hash==='#top')window.scrollTo(0,0);}catch(_){}})();`;
