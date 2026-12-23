import { DEFAULT_THEME, THEME_STORAGE_KEY } from './theme.js';

export const THEME_BOOT_SCRIPT = `(function(){try{var stored=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var theme=stored==='dark'||stored==='light'?stored:${JSON.stringify(DEFAULT_THEME)};document.documentElement.classList.toggle('dark',theme==='dark');}catch(e){}})();`;
