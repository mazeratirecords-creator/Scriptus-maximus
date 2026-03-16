#!/bin/zsh

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "Installing dependencies for Scriptus Maximus..."
npm install

echo
echo "Building Scriptus Maximus DMG (drag app into Applications to install)..."
npm run build:dmg

echo
echo "Done. DMG is in:"
echo "  $SCRIPT_DIR/dist/Scriptus-Maximus.dmg"
echo
read "?Press Enter to close."

