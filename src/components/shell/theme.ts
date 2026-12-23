export type ThemePref = "system" | "light" | "dark";
export const THEME_KEY = "theme";

/**
 * Runs in <head> before first paint: applies a saved light/dark choice.
 * "system" (or nothing saved) leaves the attribute off so CSS follows the OS.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
