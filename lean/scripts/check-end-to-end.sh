#!/usr/bin/env bash
# 厳密解と臨界点の主張が、具体的な分配関数から閉形式と K_c・F'' の評価まで仮定なしで通しに証明されていることを確かめる。
#
# 使い方:
#   cd lean && lake build && ./scripts/check-end-to-end.sh
#
# 主張の形はこのスクリプトが固定する。Lean 側の定理 `Ising2D.onsager_exact_solution_end_to_end` が
# 下の型をそのまま持ち、結合定数の正値性以外の仮定を取らず、sorryAx に依存しないときだけ exit 0。
# 主張を弱めて通すことを防ぐため、型は Ising2D の定義（分配関数 `partitionFunction`、双対結合定数 `Kstar`）を
# 全て展開し、mathlib の関数だけで書く。
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v lake >/dev/null 2>&1; then
  if [ -x "$HOME/.elan/bin/lake" ]; then
    PATH="$HOME/.elan/bin:$PATH"
    export PATH
  else
    echo "NG: lake が見つからない（elan を導入し PATH を通すこと）" >&2
    exit 1
  fi
fi

out=$(lake env lean --stdin 2>&1 <<'EOF'
import Ising2D

open Filter
open scoped Topology

/-- 2 次元 Ising 模型の厳密解（Onsager の自由エネルギー）と臨界点。
対数の中の和は周期境界条件をもつ N 行 M 列の格子の分配関数。
一つ目の成分は 2 重極限が閉形式に等しいこと、二つ目は臨界点 K_c = (1/2)log(1+√2) が sinh 2K = 1 の正の解でただ一つであること、
三つ目は閉形式を K_1 = K_2 = K で取った F が 0 < |K - K_c| ≤ 1/10 で 2 回微分可能で |F''(K) - (8/π)log(1/|K-K_c|)| ≤ 49 であること。 -/
example :
    (∀ K1 K2 : ℝ, 0 < K1 → 0 < K2 →
      ∃ f : ℕ → ℝ,
        (∀ M : ℕ, 2 ≤ M →
          Tendsto (fun N : ℕ => 1 / ((M : ℝ) * N) * Real.log
            (∑ s : Fin N × Fin M → {r : ℝ // r = 1 ∨ r = -1}, Real.exp (∑ p : Fin N × Fin M,
            (K1 * (s p : ℝ) * (s (p.1, ⟨(p.2 + 1) % M, Nat.mod_lt _ p.2.pos⟩) : ℝ)
              + K2 * (s p : ℝ) * (s (⟨(p.1 + 1) % N, Nat.mod_lt _ p.1.pos⟩, p.2) : ℝ)))))
            atTop (𝓝 (f M)))
        ∧ Tendsto f atTop
            (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * K2))
              + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi),
                  Real.arcosh (Real.cosh (2 * K1) * Real.cosh (2 * (-(1 / 2) * Real.log (Real.tanh K2)))
                    - Real.sinh (2 * K1) * Real.sinh (2 * (-(1 / 2) * Real.log (Real.tanh K2))) * Real.cos θ))))
    ∧ (0 < Real.log (1 + Real.sqrt 2) / 2
        ∧ Real.sinh (2 * (Real.log (1 + Real.sqrt 2) / 2)) = 1
        ∧ ∀ K : ℝ, 0 < K → Real.sinh (2 * K) = 1 → K = Real.log (1 + Real.sqrt 2) / 2)
    ∧ (let F : ℝ → ℝ := fun K =>
          1 / 2 * Real.log (2 * Real.sinh (2 * K))
            + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi),
                Real.arcosh (Real.cosh (2 * K) * Real.cosh (2 * (-(1 / 2) * Real.log (Real.tanh K)))
                  - Real.sinh (2 * K) * Real.sinh (2 * (-(1 / 2) * Real.log (Real.tanh K))) * Real.cos θ)
        ∀ K : ℝ, 0 < K → 0 < |K - Real.log (1 + Real.sqrt 2) / 2|
          → |K - Real.log (1 + Real.sqrt 2) / 2| ≤ 1 / 10 →
          (∃ ε : ℝ, 0 < ε ∧ ∀ y : ℝ, |y - K| < ε → HasDerivAt F (deriv F y) y)
          ∧ HasDerivAt (deriv F) (deriv (deriv F) K) K
          ∧ |deriv (deriv F) K - (8 / Real.pi) * Real.log (1 / |K - Real.log (1 + Real.sqrt 2) / 2|)|
              ≤ 49) :=
  Ising2D.onsager_exact_solution_end_to_end

#print axioms Ising2D.onsager_exact_solution_end_to_end
EOF
) || { echo "$out"; echo "NG: 通しの定理が無いか、主張の型が一致しない" >&2; exit 1; }

echo "$out"
if echo "$out" | grep -q "error"; then
  echo "NG: 通しの定理が無いか、主張の型が一致しない" >&2
  exit 1
fi
if echo "$out" | grep -q "sorryAx"; then
  echo "NG: 通しの定理が sorry に依存している" >&2
  exit 1
fi
# 最終定理が使ってよい公理は、Lean の標準の三つだけである。
if echo "$out" | tr '\n' ' ' | grep -o 'depends on axioms: \[[^]]*\]' \
    | sed 's/.*\[//; s/\]//' | tr ',' '\n' | tr -d ' ' \
    | grep -v '^$' | grep -vxE 'propext|Classical\.choice|Quot\.sound'; then
  echo "NG: 最終定理が標準の三つ以外の公理に依存している" >&2
  exit 1
fi
if [ "$(echo "$out" | grep -c 'depends on axioms')" -ne 1 ]; then
  echo "NG: 公理の一覧が 1 件出ていない" >&2
  exit 1
fi
echo "OK: 分配関数から閉形式と臨界点の主張までが仮定なしで通しに証明されている"
