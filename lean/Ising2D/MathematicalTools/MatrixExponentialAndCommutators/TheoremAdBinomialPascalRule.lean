/-
# 二項係数の Pascal の法則（`ad_binomial` の証明の準備、具体版）

対応する人手証明: `structured-latex/content/005_exp_conjugation_proof.ts` の
`exp_conjugation_proof_004_theorem_ad_binomial`（ラベル `ad_binomial`）の証明の Step 1（準備（Pascal の法則））。
本文 `theorem_exp_product` の Step 2（二項定理）は、二項係数と Pascal の関係式をこの準備から引く。

| 人手の段 | Lean |
| --- | --- |
| Step 1 の `1 ≤ k ≤ m+1` の場合（`k → k+1` と書いた） `C(m,k) + C(m,k+1) = C(m+1,k+1)` | `ad_binomial_pascal` |
| Step 1 の `k = 0` の場合 `C(m,-1) + C(m,0) = C(m,0) = 1 = C(m+1,0)` | `ad_binomial_pascal_zero` |

- 人手の `C(m,k) := m!/(k!(m-k)!)`（`0 ≤ k ≤ m`）と `k > m` での `C(m,k) := 0` は mathlib の `Nat.choose` で、
  `k < 0` の約束は自然数の添字では現れない（`k = 0` の場合の `C(m,-1) = 0` の項を落とした形が `ad_binomial_pascal_zero`）。
- `1 ≤ k ≤ m` の階乗の鎖と `k = m+1` の場合は、mathlib の `Nat.choose_succ_succ`（`Nat.choose` の再帰の定義の式）で受ける。
- 主張そのもの（`ad_X^m(Y)` の展開）は `ClaimExpConjugation.lean` の `adPow_eq_sum_choose` である。
-/
import Mathlib.Data.Nat.Choose.Basic

namespace Ising2D

/-- **`ad_binomial`** の Step 1（Pascal の法則）: `m, k ∈ ℤ_{≥0}` について `C(m,k) + C(m,k+1) = C(m+1,k+1)`。 -/
theorem ad_binomial_pascal (m k : ℕ) : m.choose k + m.choose (k + 1) = (m + 1).choose (k + 1) :=
  (Nat.choose_succ_succ m k).symm

/-- **`ad_binomial`** の Step 1（Pascal の法則）の `k = 0` の場合: `C(m,0) = 1 = C(m+1,0)`。 -/
theorem ad_binomial_pascal_zero (m : ℕ) : m.choose 0 = (m + 1).choose 0 := by
  rw [Nat.choose_zero_right, Nat.choose_zero_right]

end Ising2D
