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

# 人手証明の PDF は git が追跡しない組み上がりなので、structured-latex/build/ から写す。
# 書き出す HEAD と同じ中身から、npm run build:pdf と npm run build:pdf:en で組んでおくこと。
# 組んだ後に本文を変えた、またはコミットしていない本文から組んだ PDF は写さない。
pdf_problem() {
  if [ "$draft" = "--draft" ]; then
    echo "注意: $1（--draft なので続ける）"
  else
    echo "NG: $1。structured-latex で npm run build:pdf と npm run build:pdf:en を打ってから書き出す" >&2
    status=1
  fi
}
if [ -n "$(git -C "$root" status --porcelain -- structured-latex structured-latex-system)" ]; then
  pdf_problem "structured-latex にコミットしていない変更があり、PDF が HEAD の本文から組まれたと言えない"
fi
source_time=$(git -C "$root" log -1 --format=%ct -- structured-latex structured-latex-system)
mkdir -p "$out/paper"
for pair in document.pdf:human-written-proof-ja.pdf document-en.pdf:human-written-proof-en.pdf; do
  src="$root/structured-latex/build/${pair%%:*}"
  if [ ! -f "$src" ]; then
    pdf_problem "$src が無い"
    continue
  fi
  if [ "$(stat -c %Y "$src")" -lt "$source_time" ]; then
    pdf_problem "$src が、structured-latex の最後のコミットより古い"
  fi
  cp "$src" "$out/paper/${pair#*:}"
done
patterns=$(mktemp)
grep -v -E '^\s*(#|$)' "$here/forbidden-patterns.txt" > "$patterns"
if grep -r -I -n -i -E -f "$patterns" "$out"; then
  echo "NG: 公開してはならない語が出力に在る（上の行）" >&2
  status=1
fi
# PDF の文字は圧縮されていて grep では読めないので、文字を取り出して同じ語を探す。
for pdf in "$out"/paper/*.pdf; do
  [ -f "$pdf" ] || continue
  if ! command -v pdftotext > /dev/null; then
    echo "NG: pdftotext が無く、$pdf の中身を検査できない" >&2
    status=1
  elif pdftotext "$pdf" - | grep -n -i -E -f "$patterns"; then
    echo "NG: 公開してはならない語が $pdf に在る（上の行）" >&2
    status=1
  fi
done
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
