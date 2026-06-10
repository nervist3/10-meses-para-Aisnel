#!/usr/bin/env bash
# Prepara y publica el juego en GitHub Pages (un solo link para Aisnel).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "→ Empaquetando regalo…"
python3 scripts/build-regalo.py

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "→ Inicializando git…"
  git init -b main
fi

git add -A
if git diff --cached --quiet; then
  echo "Sin cambios nuevos para commitear."
else
  git -c user.name="Nervis" -c user.email="nervis@users.noreply.github.com" \
    commit -m "Publicar juego 10 meses para Aisnel"
fi

if git remote get-url origin >/dev/null 2>&1; then
  echo "→ Subiendo a GitHub…"
  git push -u origin main
  echo ""
  echo "Listo. En 1–2 minutos estará en:"
  echo "  https://$(git remote get-url origin | sed -E 's#.*github.com[:/]([^/]+)/([^/.]+).*#\1.github.io/\2#')/"
else
  echo ""
  echo "Siguiente paso (solo una vez):"
  echo "  1. Crea un repo PÚBLICO en https://github.com/new"
  echo "     Nombre sugerido: 10-meses-para-Aisnel"
  echo "  2. En GitHub → Settings → Pages → Source: GitHub Actions"
  echo "  3. Conecta el repo:"
  echo "     git remote add origin https://github.com/TU_USUARIO/10-meses-para-Aisnel.git"
  echo "     git push -u origin main"
  echo ""
  echo "El link para Aisnel será:"
  echo "  https://TU_USUARIO.github.io/10-meses-para-Aisnel/"
fi
