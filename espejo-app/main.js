// Espejo Mágico Navideño — app de escritorio (funciona sin internet)
const { app, BrowserWindow, protocol, net, session } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

// Esquema propio "espejo://" para servir los archivos locales como si fueran una web segura
// (necesario para la cámara, los módulos JS y cargar el .wasm del detector).
protocol.registerSchemesAsPrivileged([
  { scheme: 'espejo', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }
]);

// Usar la GPU aunque el driver esté en la lista negra de Chromium (más fluido en Linux)
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');

const ROOT = path.join(__dirname, 'app');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 720, backgroundColor: '#0b0705', autoHideMenuBar: true,
    title: 'Espejo Mágico Navideño',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { backgroundThrottling: false }
  });
  win.loadURL('espejo://app/index.html');
  if (process.argv.includes('--fullscreen')) win.setFullScreen(true);
}

app.whenReady().then(() => {
  protocol.handle('espejo', async req => {
    const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url).pathname)));
    if (!p.startsWith(ROOT)) return new Response('No encontrado', { status: 404 });
    const types = { '.js': 'text/javascript', '.cjs': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.html': 'text/html; charset=utf-8', '.task': 'application/octet-stream' };
    const r = await net.fetch(pathToFileURL(p).toString());
    const t = types[path.extname(p).toLowerCase()];
    if (!t || !r.ok) return r;
    return new Response(r.body, { status: 200, headers: { 'content-type': t } });
  });
  // Permitir la cámara sin preguntar
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(perm === 'media' || perm === 'fullscreen'));
  session.defaultSession.setPermissionCheckHandler((_wc, perm) => perm === 'media' || perm === 'fullscreen');
  createWindow();
});
app.on('window-all-closed', () => app.quit());
