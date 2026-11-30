// písma uložená v appce (OFL), jen latin + latin-ext kvůli češtině
import '@fontsource/grenze-gotisch/latin-ext-600.css';
import '@fontsource/grenze-gotisch/latin-600.css';
import '@fontsource/grenze-gotisch/latin-ext-800.css';
import '@fontsource/grenze-gotisch/latin-800.css';
import '@fontsource/cinzel/latin-ext-600.css';
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-ext-800.css';
import '@fontsource/cinzel/latin-800.css';
import '@fontsource/crimson-pro/latin-ext-400.css';
import '@fontsource/crimson-pro/latin-400.css';
import '@fontsource/crimson-pro/latin-ext-600.css';
import '@fontsource/crimson-pro/latin-600.css';
import './style.css';
import { startShell } from './ui/shell.js';

startShell(document.getElementById('app'));

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js');
}
