#!/bin/bash
# Enlace para lanzar la app desde terminal
ln -sf '/opt/Espejo Navideno/espejo-navideno' '/usr/bin/espejo-navideno'
# Ubuntu 23.10+ restringe los espacios de nombres de usuario (AppArmor):
# usamos el helper SUID del sandbox de Chromium para que la app arranque siempre.
chown root:root '/opt/Espejo Navideno/chrome-sandbox' || true
chmod 4755 '/opt/Espejo Navideno/chrome-sandbox' || true
if hash update-desktop-database 2>/dev/null; then
    update-desktop-database /usr/share/applications || true
fi
