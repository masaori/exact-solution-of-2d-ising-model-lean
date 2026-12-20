#!/usr/bin/env bash
# 本文の証明付き主張を全て査定し、同じ内容の mathlib 補題を具体版が補助宣言を介しても使わないことを確かめる。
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
  .lake/text-and-concrete-one-to-one/bypass-generic-projections.tsv
