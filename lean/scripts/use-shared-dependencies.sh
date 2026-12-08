#!/usr/bin/env bash
# Lean の依存（mathlib を含む .lake/packages）を、作業ツリーの外に 1 つだけ置いた共有の
# ディレクトリから使う。lake build の前に毎回打つ。
#
# 使い方:
#   cd lean && bash scripts/use-shared-dependencies.sh
#   以後は通常どおり lake build する。lake update は打たない。
#
# 作業ツリーの .lake/packages を、共有のディレクトリへの symlink にする。共有のディレクトリは
# lean-toolchain と lake-manifest.json の中身のハッシュで分けるので、どちらかが変われば別の
# ディレクトリを一から作り、古い依存のままビルドすることはない。作業ツリーがいくつあっても、
# 依存とそのビルド済みの出力（mathlib は約 7G）は鍵ごとに 1 つだけである。
#
# 作り終えた共有のディレクトリは書き込み禁止にする。依存が揃っていれば lake build は依存へ
# 書き込まないので、同時に動く作業ツリーどうしが壊し合わない。依存を書き換える lake update は
# 権限で失敗する（lake exe cache get は、揃っている依存に対しては何も書かずに終わる）。
# mathlib の版を上げるときは、.lake/packages の symlink を消してから lake update し、
# lake-manifest.json をコミットしたあとでこのスクリプトを打ち直す（新しい鍵の共有のディレクトリが
# 作られる）。
#
# 新しい鍵を作るときは、手元に同じ版の git のクローン（ほかの鍵の共有のディレクトリか、メインの
# 作業ツリーの .lake/packages）があれば、ネットワークから clone せずに git clone --local で用意する
# （ネットワークからの mathlib の clone は約 23 分、手元からは約 15 秒だった。2026-11-29）。
#
# 終了コード 0 = .lake/packages が共有のディレクトリを指している。それ以外 = 失敗。
set -euo pipefail

cd "$(dirname "$0")/.."

# lake は elan 経由で入るため、非対話シェルの PATH に無いことがある。
if ! command -v lake >/dev/null 2>&1; then
  if [ -x "$HOME/.elan/bin/lake" ]; then
    PATH="$HOME/.elan/bin:$PATH"
    export PATH
  else
    echo "NG: lake が見つからない（elan を導入し PATH を通すこと）" >&2
    exit 1
  fi
fi

store="${XDG_CACHE_HOME:-$HOME/.cache}/exact-solution-of-2d-ising-model-lean/lake-packages"
key="$(cat lean-toolchain lake-manifest.json | sha256sum | cut -c1-16)"
shared="$store/$key"
packages="$shared/packages"
mkdir -p "$store" .lake

# 書き込み禁止のディレクトリを消せるように、ディレクトリだけに書き込みを許す。ファイルの権限は
# 変えない。ファイルは別の鍵や作業ツリーとハードリンクで同じ実体を共有していることがあり、
# 権限を変えると共有している側の書き込み禁止まで外れるからである。
remove_tree() {
  find "$1" -type d ! -perm -u+w -exec chmod u+w {} +
  rm -rf "${1:?}"
}

point_packages_to_shared() {
  if [ -L .lake/packages ] && [ "$(readlink .lake/packages)" = "$packages" ]; then
    return
  fi
  if [ -L .lake/packages ]; then
    rm .lake/packages
  elif [ -e .lake/packages ]; then
    # この作業ツリーだけが持っていた依存。共有のディレクトリへ切り替えるので要らない。
    echo "この作業ツリーの .lake/packages（共有でない依存）を消して、共有のディレクトリへ切り替える" >&2
    remove_tree .lake/packages
  fi
  ln -s "$packages" .lake/packages
}

# manifest の各パッケージを、手元に在る同じ版のクローンから git clone --local で用意する。
# 手元に無いパッケージは用意せず、lake exe cache get が取る。
seed_packages_from_local_clones() {
  local main_worktree rel candidates name url rev src dest
  main_worktree=$(git worktree list --porcelain | awk '/^worktree / && !found {print substr($0, 10); found=1}')
  rel=$(git rev-parse --show-prefix)
  candidates=()
  for other in "$store"/*/; do
    other="${other%/}"
    [ "$other" = "$shared" ] && continue
    [ -e "$other/ready" ] && candidates+=("$other/packages")
  done
  if [ -d "$main_worktree/$rel.lake/packages" ] && [ ! -L "$main_worktree/$rel.lake/packages" ]; then
    candidates+=("$main_worktree/$rel.lake/packages")
  fi
  while IFS=$'\t' read -r name url rev; do
    dest="$packages/$name"
    for candidate in "${candidates[@]}"; do
      src="$candidate/$name"
      git -C "$src" cat-file -e "$rev^{commit}" 2>/dev/null || continue
      git clone -q --local --no-checkout "$src" "$dest"
      git -C "$dest" remote set-url origin "$url"
      git -C "$dest" checkout -q --detach "$rev"
      echo "手元のクローンから用意した: $name ($rev)" >&2
      break
    done
  done < <(python3 -I - lake-manifest.json <<'EOF'
import json, sys
for p in json.load(open(sys.argv[1]))["packages"]:
    if p.get("type") == "git":
        print(f'{p["name"]}\t{p["url"]}\t{p["rev"]}')
EOF
  )
}

shopt -s nullglob

# 同じ鍵を作っている作業ツリーが他に居れば、作り終えるまで待つ。
exec 9>"$shared.lock"
flock 9

if [ ! -e "$shared/ready" ]; then
  # 作りかけ（前回が途中で止まった）が残っていれば消してから作り直す。
  if [ -e "$shared" ]; then
    remove_tree "$shared"
  fi
  mkdir -p "$packages"
  touch "$shared/last-used"
  echo "共有のディレクトリ $shared を作る（依存の取得と mathlib のビルド済み olean の展開）" >&2
  seed_packages_from_local_clones
  point_packages_to_shared
  lake exe cache get
  # lake build が依存の側で行う処理（ビルド済みでない対象の生成、配布物の取得）を、書き込める
  # いまのうちに済ませる。書き込み禁止にしたあとに必要になると、lake build が権限で落ちる。
  lake build Mathlib
  chmod -R a-w "$packages"
  touch "$shared/ready"
fi

touch "$shared/last-used"
point_packages_to_shared
flock -u 9

# 24 時間使われていない鍵の共有のディレクトリを消す（mathlib の版を上げると古い鍵が残るため）。
# 使い始めに last-used を更新するので、24 時間より短く走るビルドが使っている最中の鍵は消えない。
# 作っている最中の鍵はロックが取れないので消さない。
# 使い始めの更新とすれ違わないよう、使われた時刻はロックを取ってから見る。
for other in "$store"/*/; do
  other="${other%/}"
  [ "$other" = "$shared" ] && continue
  exec 8>"$other.lock"
  if flock -n 8; then
    if [ ! -e "$other/last-used" ] || [ -n "$(find "$other/last-used" -mmin +1440)" ]; then
      echo "24 時間使われていない共有のディレクトリ $other を消す" >&2
      remove_tree "$other"
    fi
    flock -u 8
  fi
  exec 8>&-
done

echo "OK: .lake/packages -> $packages"
