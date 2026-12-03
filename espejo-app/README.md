# Espejo Mágico Navideño — app de escritorio para Ubuntu

App de escritorio (Electron) del espejo navideño. Funciona **sin internet**:
three.js, el detector de pose de MediaPipe y su modelo van dentro de la app.

## Instalar (Ubuntu)

```bash
sudo apt install ./espejo-navideno-1.0.0-amd64.deb
```

Después búscala como **Espejo Navideno** en el menú de aplicaciones, o ejecútala desde una terminal:

```bash
espejo-navideno
```

Para que arranque directamente a pantalla completa:

```bash
espejo-navideno --fullscreen
```

Dentro de la app, un clic alterna la pantalla completa y `Esc` la quita.

Para desinstalarla:

```bash
sudo apt remove espejo-navideno
```

## Generar la app desde el código

Requiere Node.js 18 o superior.

```bash
npm install
npm start       # abrir la app sin empaquetar
npm run dist    # crea dist/*.deb y dist/*.AppImage
```

- `app/index.html`: el espejo (la versión optimizada, con las rutas apuntando a archivos locales).
- `app/lib/`: three.js r128 y MediaPipe tasks-vision 0.10.14.
- `app/models/`: modelo `pose_landmarker_lite`.
- `main.js`: ventana, permiso de cámara automático y servidor interno `espejo://`.
