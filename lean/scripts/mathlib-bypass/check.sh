#!/usr/bin/env bash
# 本文に証明がある主張を、具体版が同じ内容の mathlib 補題で代用していないことを調べる。
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here/../.."
work=.lake/mathlib-bypass
mkdir -p "$work"
rm -f "$work/dependencies.tsv" "$work/violations.tsv"
lake env lean "$here/Dependencies.lean"
[ -s "$work/dependencies.tsv" ] || { echo 'NG: Lean の依存を書き出せなかった' >&2; exit 1; }
node "$here/check.ts" mathlib-bypass-pairs.tsv mathlib-bypass-reviewed.tsv "$work/dependencies.tsv" ../structured-latex/content > "$work/violations.tsv" || {
  cat "$work/violations.tsv"
  exit 1
}
echo 'OK: 表にある mathlib 補題による迂回はない'
