#!/usr/bin/env bash
# Garante que todos os HTML gerados incluem os assets da edição de Natal.
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ ! -d _site ]]; then
  echo "FAIL: rode bundle exec jekyll build antes de tests/natal-pages.sh"
  exit 1
fi

shopt -s globstar nullglob
html_files=(_site/**/*.html _site/*.html)
if [[ ${#html_files[@]} -eq 0 ]]; then
  echo "FAIL: nenhum HTML em _site"
  exit 1
fi

missing=0
for f in "${html_files[@]}"; do
  case "$f" in
    */feed.xml | */redirect.html | */node_modules/*) continue ;;
  esac
  if ! grep -q 'assets/js/natal-config.js' "$f"; then
    echo "FAIL: sem natal-config.js em $f"
    missing=$((missing + 1))
  fi
  if ! grep -q 'assets/js/natal-boot.js' "$f"; then
    echo "FAIL: sem natal-boot.js em $f"
    missing=$((missing + 1))
  fi
  if ! grep -q 'assets/css/natal.css' "$f"; then
    echo "FAIL: sem natal.css em $f"
    missing=$((missing + 1))
  fi
  if ! grep -q 'natal-snow-canvas' "$f"; then
    echo "FAIL: sem camada de neve em $f"
    missing=$((missing + 1))
  fi
done

if [[ "$missing" -gt 0 ]]; then
  echo "FAIL: $missing verificação(ões) falharam em ${#html_files[@]} arquivo(s)"
  exit 1
fi

echo "OK: ${#html_files[@]} página(s) HTML com assets de Natal"