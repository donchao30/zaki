#!/bin/bash
# Fabrique un skin (models/<clé>.glb) et ses 4 vues.  ./mk.sh <clé> [dossier_vues]
cd "$(dirname "$0")"
K=$1; V=${2:-/tmp/zaki_vues}; mkdir -p "$V"
python3 skins/$K.py --key $K 2>&1 | grep -E "HAUTEUR|Error|rror|line [0-9]" 
python3 render_views.py ../../models/$K.glb "$V/$K" 300 2>&1 | grep -E "BBOX|rror"
