# Publicar el juego en la web (un solo link)

Así Aisnel solo abre un enlace en Chrome — sin zip, sin carpeta `assets/`, sin depender del WiFi.

## Pasos (una sola vez)

1. Crea un repositorio **público** en GitHub:  
   https://github.com/new  
   Nombre sugerido: `10-meses-para-Aisnel`

2. En el repo → **Settings** → **Pages** → **Build and deployment** → Source: **GitHub Actions**

3. En la carpeta del proyecto, ejecuta:

```bash
cd "/home/nervist/Projects/juego 10-meses"
bash scripts/deploy-hub.sh
git remote add origin https://github.com/TU_USUARIO/10-meses-para-Aisnel.git
git push -u origin main
```

4. Espera 1–2 minutos. El juego quedará en:

```
https://TU_USUARIO.github.io/10-meses-para-Aisnel/
```

Ese es el link que le mandas por WhatsApp. Puede guardarlo en inicio o favoritos.

## Actualizar después de cambios

```bash
bash scripts/deploy-hub.sh
git push
```

## Alternativa rápida (Surge.sh)

Si no quieres GitHub:

```bash
python3 scripts/build-regalo.py
cd regalo
npx surge .
```

Te pedirá email/contraseña la primera vez y te dará un link tipo `https://algo.surge.sh`.
