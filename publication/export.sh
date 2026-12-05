#!/usr/bin/env bash
# 公開する GitHub リポジトリの中身を、このリポジトリの HEAD から組み立てる。
#
# 使い方（リポジトリ直下で）:
#   bash publication/export.sh <出力先のディレクトリ> [--draft]
#
# 写すのは publication/public-files.txt に挙げた、git が追跡しているファイルと、
# publication/overlay/ の中身（公開用の README・LICENSE・CITATION.cff・CI）だけである。
# このリポジトリの履歴は写さない。履歴には作業の記録が入っているためである。
# 出力に publication/forbidden-patterns.txt の語が1件でもあれば失敗する。
# 著者などの未確定の欄（TODO(publication)）が残っていれば失敗する。--draft を付けると、
# 未確定の欄が残っていても組み立てる（中身の確認用。公開には使わない）。
set -euo pipefail

out=${1:?出力先のディレクトリを渡す}
draft=${2:-}
root=$(git rev-parse --show-toplevel)
here="$root/publication"

if [ -e "$out" ] && [ -n "$(ls -A "$out")" ]; then
  echo "NG: 出力先が空でない: $out" >&2
  exit 1
fi
mkdir -p "$out"

mapfile -t paths < <(grep -v -E '^\s*(#|$)' "$here/public-files.txt")
git -C "$root" archive HEAD -- "${paths[@]}" | tar -x -C "$out"
cp -a "$here/overlay/." "$out/"

status=0
patterns=$(mktemp)
grep -v -E '^\s*(#|$)' "$here/forbidden-patterns.txt" > "$patterns"
if grep -r -I -n -i -E -f "$patterns" "$out"; then
  echo "NG: 公開してはならない語が出力に在る（上の行）" >&2
  status=1
fi
rm -f "$patterns"

if grep -r -I -n -F 'TODO(publication)' "$out"; then
  if [ "$draft" = "--draft" ]; then
    echo "注意: 未確定の欄が残っている（--draft なので続ける）"
  else
    echo "NG: 未確定の欄が残っている（上の行）" >&2
    status=1
  fi
fi

[ "$status" -eq 0 ] || exit "$status"
echo "OK: $(find "$out" -type f | wc -l) 個のファイルを $out に組み立てた"
