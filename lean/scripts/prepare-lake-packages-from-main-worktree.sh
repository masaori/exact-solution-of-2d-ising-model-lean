#!/usr/bin/env bash
# lean/.lake/packages が無い作業ツリーで、lake-manifest.json の各パッケージを、
# 同じリポジトリのメインの作業ツリー（git worktree list の先頭）の lean/.lake/packages から
# git clone --local で用意する。ネットワークからの clone（mathlib は数十分）を省くためである。
# メインの作業ツリーのパッケージが manifest の rev を持たないものは用意せず、lake に任せる。
# 同じ rev のパッケージのビルド出力（.lake/build。mathlib は約 7G）を持つ別の作業ツリーがあれば、
# それをハードリンクで写す。`lake exe cache get` は作業ツリーごとに出力を展開するので、
# 写さないと作業ツリーの数だけディスクを使う。写した出力は読むだけにし、手で書き換えない。
# 用意した後は、いつもどおり `lake exe cache get` と `lake build` を行う。
# 既に .lake/packages が在る作業ツリーでも、ビルド出力の無いパッケージには写す。
#
# 使い方: lean/ で bash scripts/prepare-lake-packages-from-main-worktree.sh
set -euo pipefail

lean_dir=$(pwd)
[ -f "$lean_dir/lake-manifest.json" ] || { echo "lean/ で実行する" >&2; exit 1; }
rel=$(git rev-parse --show-prefix)
main_worktree=$(git worktree list --porcelain | awk '/^worktree / && !found {print substr($0, 10); found=1}')
source_packages="$main_worktree/$rel.lake/packages"
if [ "$main_worktree/$rel" = "$lean_dir/" ] || [ ! -d "$source_packages" ]; then
  echo "メインの作業ツリーにパッケージが無いので何もしない: $source_packages"
  exit 0
fi

mkdir -p .lake/packages
python3 - lake-manifest.json <<'EOF' | while IFS=$'\t' read -r name url rev; do
import json, sys
for p in json.load(open(sys.argv[1]))["packages"]:
    if p.get("type") == "git":
        print(f'{p["name"]}\t{p["url"]}\t{p["rev"]}')
EOF
  dest=".lake/packages/$name"
  if [ -e "$dest" ]; then
    echo "在るので触らない: $name"
    continue
  fi
  src="$source_packages/$name"
  if ! git -C "$src" cat-file -e "$rev^{commit}" 2>/dev/null; then
    echo "メインの作業ツリーに rev が無いので lake に任せる: $name"
    continue
  fi
  git clone -q --local --no-checkout "$src" "$dest"
  git -C "$dest" remote set-url origin "$url"
  git -C "$dest" checkout -q --detach "$rev"
  echo "用意した: $name ($rev)"
done

# ビルド出力をハードリンクで写す。写し元は、同じ rev を checkout していて .lake/build/lib を持つ作業ツリーである。
python3 - lake-manifest.json <<'EOF' | while IFS=$'\t' read -r name rev; do
import json, sys
for p in json.load(open(sys.argv[1]))["packages"]:
    if p.get("type") == "git":
        print(f'{p["name"]}\t{p["rev"]}')
EOF
  dest=".lake/packages/$name"
  [ -d "$dest" ] || continue
  [ -e "$dest/.lake/build" ] && continue
  [ "$(git -C "$dest" rev-parse HEAD 2>/dev/null)" = "$rev" ] || continue
  while read -r worktree; do
    src="$worktree/$rel.lake/packages/$name"
    [ "$src" = "$lean_dir/$dest" ] && continue
    [ -d "$src/.lake/build/lib" ] || continue
    [ "$(git -C "$src" rev-parse HEAD 2>/dev/null)" = "$rev" ] || continue
    mkdir -p "$dest/.lake"
    if cp -al "$src/.lake/build" "$dest/.lake/build.tmp" 2>/dev/null; then
      mv "$dest/.lake/build.tmp" "$dest/.lake/build"
      echo "ビルド出力をハードリンクで写した: $name（$src）"
      break
    fi
    rm -rf "$dest/.lake/build.tmp"
  done < <(git worktree list --porcelain | awk '/^worktree / {print substr($0, 10)}')
done
