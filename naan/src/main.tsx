import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {MEHILLANA_WS_KEY} from './utils/liveClient';

// Si el servidor de /mehillana està encès, el xat en directe hi va (i no pels servidors públics d'altres).
// servidor.json diu on és: {"api": "https://...ts.net"} o {"api": null} si està apagat.
async function llegeixServidor(): Promise<void> {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 1500);
    const r = await fetch('https://mehillana.github.io/servidor.json', {cache: 'no-store', signal: ctl.signal});
    clearTimeout(t);
    const j = await r.json();
    const api = typeof j?.api === 'string' ? j.api.trim().replace(/\/+$/, '') : '';
    if (api.startsWith('https://')) localStorage.setItem(MEHILLANA_WS_KEY, `wss://${api.slice(8)}/naan/ws`);
    else localStorage.removeItem(MEHILLANA_WS_KEY);
  } catch {
    // Sense xarxa o servidor.json inaccessible: es fa servir el que hi hagués desat
  }
}

llegeixServidor().finally(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});
