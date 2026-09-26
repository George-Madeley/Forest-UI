#!/usr/bin/env bash
set -euo pipefail

find . -type f | grep '/_examples/' | while IFS= read -r file; do
  first_line="$(head -n 1 "$file" 2>/dev/null || true)"

  if [[ "$first_line" != '"use client";' ]]; then
    tmp="$(mktemp)"
    {
      echo '"use client";'
      cat "$file"
    } > "$tmp"
    mv "$tmp" "$file"
    echo "Updated: $file"
  fi
done