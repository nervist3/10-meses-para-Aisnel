#!/usr/bin/env python3
"""Genera carpeta regalo/ lista para abrir index.html sin servidor."""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'regalo'
JS_DIR = ROOT / 'js'

JS_ORDER = [
    'config.js',
    'storage.js',
    'sprites.js',
    'audio.js',
    'effects.js',
    'dialogue.js',
    'battle.js',
    'levels.js',
    'main.js',
]

CLASS_EXPORTS = {
    'dialogue.js': ['DialogueBox'],
    'battle.js': ['BattleSystem', 'RewardScreen'],
}


def strip_imports(text: str) -> str:
    return re.sub(
        r"import\s+(?:\{[\s\S]*?\}|[\w$]+)\s+from\s+['\"][^'\"]+['\"]\s*;\s*",
        '',
        text,
    )


def transform_exports(text: str, filename: str) -> str:
    text = re.sub(r'^export const ', 'Justy10.', text, flags=re.MULTILINE)
    text = re.sub(r'^export async function (\w+)', r'Justy10.\1 = async function \1', text, flags=re.MULTILINE)
    text = re.sub(r'^export function (\w+)', r'Justy10.\1 = function \1', text, flags=re.MULTILINE)
    text = re.sub(r'^export class (\w+)', r'class \1', text, flags=re.MULTILINE)
    for cls in CLASS_EXPORTS.get(filename, []):
        text += f'\nJusty10.{cls} = {cls};\n'
    if filename not in ('config.js', 'main.js'):
        text = re.sub(r'\bCONFIG\.', 'Justy10.CONFIG.', text)
    return text


def patch_main(text: str) -> str:
    text = re.sub(r'\bCONFIG\.', 'Justy10.CONFIG.', text)
    replacements = [
        (r'loadProgress\(', 'Justy10.loadProgress('),
        (r'saveProgress\(', 'Justy10.saveProgress('),
        (r'completeLevel\(', 'Justy10.completeLevel('),
        (r'markIntroSeen\(', 'Justy10.markIntroSeen('),
        (r'resetProgress\(', 'Justy10.resetProgress('),
        (r'isLevelUnlocked\(', 'Justy10.isLevelUnlocked('),
        (r'isLevelCompleted\(', 'Justy10.isLevelCompleted('),
        (r'initMuteButton\(', 'Justy10.initMuteButton('),
        (r'unlockAudio\(', 'Justy10.unlockAudio('),
        (r'startMusic\(', 'Justy10.startMusic('),
        (r'setScene\(', 'Justy10.setScene('),
        (r'setLevelVolume\(', 'Justy10.setLevelVolume('),
        (r'new DialogueBox\(', 'new Justy10.DialogueBox('),
        (r'new BattleSystem\(', 'new Justy10.BattleSystem('),
        (r'new RewardScreen\(', 'new Justy10.RewardScreen('),
        (r'typewriter\(', 'Justy10.typewriter('),
        (r'getLevel\(', 'Justy10.getLevel('),
        (r'INTRO_LYRICS', 'Justy10.INTRO_LYRICS'),
        (r'FINALE_LYRICS', 'Justy10.FINALE_LYRICS'),
        (r'FINALE_LETTER', 'Justy10.FINALE_LETTER'),
        (r'applyPortrait\(', 'Justy10.applyPortrait('),
        (r'assetUrl\(', 'Justy10.assetUrl('),
        (r'spawnConfettiIn\(', 'Justy10.spawnConfettiIn('),
    ]
    for pattern, repl in replacements:
        text = re.sub(pattern, repl, text)
    return text


JUSTY10_CALLS = [
    'assetUrl', 'resumeSfxContext', 'unlockAudio', 'startMusic', 'setScene', 'setLevelVolume',
    'toggleMute', 'initMuteButton', 'playSfx', 'typewriter', 'skipTypewriter',
    'applyPortrait', 'applyEnemySprite', 'getEnemyName', 'spawnConfettiIn',
    'loadProgress', 'saveProgress', 'completeLevel', 'markIntroSeen', 'resetProgress',
    'isLevelUnlocked', 'isLevelCompleted', 'getLevel',
]


def patch_bundle(js: str) -> str:
    """Las funciones exportadas quedan en Justy10.*; las llamadas sueltas rompen el bundle."""
    for fn in JUSTY10_CALLS:
        js = re.sub(
            rf'(?<!Justy10\.)(?<!function ){fn}\(',
            f'Justy10.{fn}(',
            js,
        )
    js = re.sub(r'(?<!Justy10\.)\bSCENES\b', 'Justy10.SCENES', js)
    js = re.sub(r'(?<!Justy10\.)\bLEVELS(?=[.\[])', 'Justy10.LEVELS', js)
    js = re.sub(r'(?<!Justy10\.)\bENEMIES\b(?=[.\[])', 'Justy10.ENEMIES', js)
    js = re.sub(r'(?<!Justy10\.)\bPLAYER_PORTRAITS\b', 'Justy10.PLAYER_PORTRAITS', js)
    js = re.sub(r'(?<!Justy10\.)\bGF_PORTRAITS\b', 'Justy10.GF_PORTRAITS', js)
    js = js.replace('Justy10.Justy10.', 'Justy10.')
    return js


def bundle_js() -> str:
    parts = ['(function () {', 'const Justy10 = window.Justy10 = {};', '']
    for name in JS_ORDER:
        raw = (JS_DIR / name).read_text(encoding='utf-8')
        raw = strip_imports(raw)
        raw = transform_exports(raw, name)
        if name == 'main.js':
            raw = patch_main(raw)
        parts.append(f'/* --- {name} --- */')
        parts.append(raw)
        parts.append('')
    parts.append('})();')
    return patch_bundle('\n'.join(parts))


def copy_assets():
    assets_out = OUT / 'assets'
    if assets_out.exists():
        shutil.rmtree(assets_out)

    def copy_tree(src_rel: str, filter_fn=None):
        src = ROOT / src_rel
        dst = OUT / src_rel
        if not src.exists():
            return
        if src.is_file():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
            return
        shutil.copytree(src, dst, ignore=filter_fn)

    def ignore_non_png_and_sheets(_d, files):
        return [
            f for f in files
            if not f.endswith('.png') or f.startswith('Gemini_')
        ]

    copy_tree('assets/girlfriend', ignore_non_png_and_sheets)
    copy_tree('assets/players', ignore_non_png_and_sheets)
    copy_tree('assets/photos')
    copy_tree('assets/music')

    enemies_out = assets_out / 'enemies'
    enemies_out.mkdir(parents=True, exist_ok=True)
    for png in (ROOT / 'assets/enemies').glob('*.png'):
        if png.name.startswith('Gemini_'):
            continue
        shutil.copy2(png, enemies_out / png.name)


def build_html(css: str, js: str) -> str:
    template = (ROOT / 'index.html').read_text(encoding='utf-8')
    if '<base ' not in template:
        template = template.replace('<head>', '<head>\n  <base href="./" />', 1)
    template = re.sub(r'<link rel="stylesheet" href="css/style.css" />', '', template)
    template = re.sub(
        r'<script type="module" src="js/main.js"></script>',
        f'<style>\n{css}\n</style>\n  <script>\n{js}\n  </script>',
        template,
    )
    return template


def write_readme():
    (OUT / 'LEEME.txt').write_text(
        """10 meses (y una tapa de Justy) — regalo portable
===============================================

OPCIÓN RECOMENDADA — un solo link (sin zip):
  Pide a Nervis el enlace web del juego y ábrelo en Chrome.
  Ejemplo: https://TU_USUARIO.github.io/10-meses-para-Aisnel/

Si usas el zip en el celular:
1. Descomprime la carpeta completa.
2. Abre index.html con Chrome (junto a la carpeta assets/).
3. Toca "Empezar nuestra historia" para activar la música.

Tu progreso se guarda solo en este navegador.

Hecho con amor — Nervis ♥
""",
        encoding='utf-8',
    )


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()

    css = (ROOT / 'css/style.css').read_text(encoding='utf-8')
    js = bundle_js()
    html = build_html(css, js)
    (OUT / 'index.html').write_text(html, encoding='utf-8')

    copy_assets()
    write_readme()
    print(f'OK: {OUT}')
    print(f'  index.html: {(OUT / "index.html").stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
