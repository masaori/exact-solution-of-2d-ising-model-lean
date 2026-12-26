#!/usr/bin/env bash
# 本文の証明付き主張を全て査定し、同じ内容の mathlib 補題を具体版が補助宣言を介しても使わないことを確かめる。
# 既知の迂回は台帳 lean/mathlib-bypass-ledger.txt に載せる。行は減らすだけにする。台帳に無い迂回も、直したのに残した行も落ちる。
# 続けて、具体版が使う Ising2D の外の補題の全てが、使ってよい理由の表 assessed-mathlib-lemmas.tsv に載っていることを確かめる。
# 使い方（lean/ で lake build の後）: bash scripts/no-mathlib-bypass/check.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here/../.."
mkdir -p .lake/text-and-concrete-one-to-one
lake env lean "$here/ValidateNames.lean"
node "$here/ValidateCatalog.ts"
lake env lean "$here/../text-and-concrete-one-to-one/Dependencies.lean"
lake env lean "$here/CheckComplexFieldProjections.lean"
node "$here/negative-test.ts"
node "$here/check.ts" "$here/proved-claim-mathlib-lemmas.tsv" "$here/no-mathlib-equivalent.tsv" \
  .lake/text-and-concrete-one-to-one/bypass-lean.tsv \
  .lake/text-and-concrete-one-to-one/bypass-external.tsv ../structured-latex/content \
  .lake/text-and-concrete-one-to-one/bypass-type-flow.tsv \
  .lake/text-and-concrete-one-to-one/bypass-generic-projections.tsv mathlib-bypass-ledger.txt

# 具体版が使う Ising2D の外の補題の全てを、使ってよい理由の表 assessed-mathlib-lemmas.tsv と突き合わせる。
node "$here/negative-test-assessed-lemmas.ts"
uses=.lake/text-and-concrete-one-to-one/mathlib-lemma-uses
rm -f "$uses"-*.tsv
shards=2
running=()
for ((i = 0; i < shards; i++)); do
  SHARD="$i/$shards" lake env lean "$here/MathlibLemmaUses.lean" &
  running+=("$!")
done
for p in "${running[@]}"; do wait "$p"; done
files=()
for ((i = 0; i < shards; i++)); do files+=("$uses-$i.tsv"); done
node "$here/check-assessed-lemmas.ts" "$here/assessed-mathlib-lemmas.tsv" ../structured-latex/content "${files[@]}"
