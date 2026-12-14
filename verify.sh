#!/bin/sh
set -e
cd "$(dirname "$0")"
rm -rf /tmp/makefun-fortune-cookie-out
MAKEFUN_OUTPUT_DIR=/tmp/makefun-fortune-cookie-out node main.ts
cat /tmp/makefun-fortune-cookie-out/entry.txt
