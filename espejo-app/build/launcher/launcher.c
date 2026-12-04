/* Lanzador portable: ejecuta datos/espejo-navideno con --no-sandbox
   (Ubuntu 23.10+ bloquea el sandbox de Chromium si la app no está instalada como root). */
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
int main(int argc, char **argv) {
  char p[PATH_MAX];
  ssize_t n = readlink("/proc/self/exe", p, sizeof p - 64);
  if (n < 0) { perror("readlink"); return 1; }
  p[n] = 0;
  char *s = strrchr(p, '/');
  strcpy(s + 1, "datos/espejo-navideno");
  char **a = calloc(argc + 2, sizeof *a);
  a[0] = p; a[1] = "--no-sandbox";
  for (int i = 1; i < argc; i++) a[i + 1] = argv[i];
  execv(p, a);
  perror(p);
  return 1;
}
