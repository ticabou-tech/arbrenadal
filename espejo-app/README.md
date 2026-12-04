# Espejo Mágico Navideño — app de escritorio para Ubuntu

App de escritorio (Electron) del espejo navideño. Funciona **sin internet**:
three.js, el detector de pose de MediaPipe y su modelo van dentro de la app.

## Versión portable (sin instalar nada)

1. Descomprime `EspejoNavideno-portable.tar.gz` (clic derecho → Extraer aquí).
2. Dentro de la carpeta `EspejoNavideno`, haz doble clic en **Espejo-Navideno**.

Si no se abre: clic derecho → Propiedades → activa «Ejecutable como programa».
El lanzador arranca la app con `--no-sandbox`, porque Ubuntu 23.10 y posteriores
bloquean el sandbox de Chromium en las apps que no están instaladas como root.
Se genera con `npm run portable`.

## Instalar (Ubuntu)

```bash
sudo apt install ./espejo-navideno-1.1.0-amd64.deb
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
npm run dist      # crea dist/*.deb
npm run portable  # crea dist/EspejoNavideno-portable.tar.gz
```

- `app/index.html`: el espejo (la versión optimizada, con las rutas apuntando a archivos locales).
- `app/lib/`: three.js r128 y MediaPipe tasks-vision 0.10.14.
- `app/models/`: modelo `pose_landmarker_lite`.
- `main.js`: ventana, permiso de cámara automático y servidor interno `espejo://`.

## Rendimiento (versión 1.1)

- El detector de pose funciona en un hilo aparte (Web Worker), así que ya no frena la animación.
- El escenario 3D estático (árbol, regalos, tió y sombras) solo se vuelve a pintar al mover la cámara.
  Cada frame solo se pintan las luces que parpadean y la estrella.
- Gorros, barbas, cuernos, coronas, bolas de pelo, cascabeles y botones se dibujan una sola vez y luego solo se colocan.
- Todo se compone en un único lienzo, y las sombras y difuminados se calculan a baja resolución.
