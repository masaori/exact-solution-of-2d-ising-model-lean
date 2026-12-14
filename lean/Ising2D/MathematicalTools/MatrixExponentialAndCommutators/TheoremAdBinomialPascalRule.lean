/-
# 二項係数の Pascal の法則（`ad_binomial` の証明の準備、具体版）

対応する人手証明: `structured-latex/content/005_exp_conjugation_proof.ts` の
`exp_conjugation_proof_004_theorem_ad_binomial`（ラベル `ad_binomial`）の主張の二項係数の定義と、証明の Step 1（準備（Pascal の法則））。
本文 `theorem_exp_product` の Step 2（二項定理）と Step 3（`C(k,j)/k! = 1/(j!(k-j)!)`）は、二項係数とその定義と Pascal の関係式をここから引く。

| 人手の段 | Lean |
| --- | --- |
| 主張の `C(m,k) := m!/(k!(m-k)!)`（`0 ≤ k ≤ m`） | `ad_binomial_choose_eq_factorial_div` |
| 主張の `k > m` のとき `C(m,k) := 0` | `ad_binomial_choose_eq_zero_of_lt` |
| Step 1 の `1 ≤ k ≤ m` の場合の 6 行の鎖、`k = m+1` の場合の 4 行、`k > m+1` の場合（`k → k+1` と書いた） | `ad_binomial_pascal` |
| Step 1 の `k = 0` の場合の 4 行 | `ad_binomial_pascal_zero` |

- 人手の二項係数は Lean では mathlib の `Nat.choose` である。人手の定義の式（`ℚ` の中の割り算）との一致は
  `ad_binomial_choose_eq_factorial_div`（`0 ≤ k ≤ m`）と `ad_binomial_choose_eq_zero_of_lt`（`k > m`）で述べ、
  Pascal の法則はこの二つの上で人手の階乗の鎖をたどる。階乗の `k! = k·(k-1)!` は `def_factorial` の具体版
  `nat_factorial_zero_and_succ` の二つ目の式である。
- `k < 0` の約束は自然数の添字では現れない（`k = 0` の場合の `C(m,-1) = 0` の項を落とした形が `ad_binomial_pascal_zero`）。
- 主張そのもの（`ad_X^m(Y)` の展開）は `ClaimExpConjugation.lean` の `adPow_eq_sum_choose` である。
-/
import Mathlib.Data.Nat.Choose.Basic
import Mathlib.Algebra.Field.Rat
import Mathlib.Data.Rat.Cast.CharZero
import Mathlib.Algebra.Order.Field.Basic
import Mathlib.Tactic.FieldSimp
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionFactorial

namespace Ising2D

open scoped Nat

/-- 人手 `ad_binomial` の主張の二項係数の定義 `C(m,k) := m!/(k!(m-k)!)`（`0 ≤ k ≤ m`）: mathlib の `Nat.choose` は、
`ℚ` の中でこの式に等しい。 -/
theorem ad_binomial_choose_eq_factorial_div {m k : ℕ} (h : k ≤ m) :
    (m.choose k : ℚ) = (m ! : ℚ) / ((k ! : ℚ) * ((m - k) ! : ℚ)) := by
  have hk : (k ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero k
  have hmk : ((m - k) ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero (m - k)
  rw [eq_div_iff (mul_ne_zero hk hmk), ← mul_assoc]
  exact_mod_cast Nat.choose_mul_factorial_mul_factorial h   -- `Nat.choose` と階乗の関係（mathlib）

/-- 人手 `ad_binomial` の主張の二項係数の約束 `k > m` のとき `C(m,k) := 0`: mathlib の `Nat.choose` もそうである。 -/
theorem ad_binomial_choose_eq_zero_of_lt {m k : ℕ} (h : m < k) : m.choose k = 0 :=
  Nat.choose_eq_zero_of_lt h

/-- 人手の Step 1 の `C(m,0) = 1`（二項係数の定義と `0! = 1`）。 -/
theorem ad_binomial_choose_zero_eq_one (m : ℕ) : m.choose 0 = 1 := by
  have hm : (m ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero m
  apply Nat.cast_injective (R := ℚ)
  calc ((m.choose 0 : ℕ) : ℚ)
      = (m ! : ℚ) / ((0 ! : ℚ) * ((m - 0) ! : ℚ)) :=
        ad_binomial_choose_eq_factorial_div (Nat.zero_le m)   -- 二項係数の定義
    _ = (m ! : ℚ) / (1 * (m ! : ℚ)) := by
        rw [nat_factorial_zero_and_succ.1, Nat.sub_zero]; norm_num  -- `0! = 1`（`def_factorial`）
    _ = ((1 : ℕ) : ℚ) := by rw [one_mul, div_self hm, Nat.cast_one]

/-- 人手の Step 1 の `C(m,m) = 1`（二項係数の定義と `0! = 1`）。 -/
theorem ad_binomial_choose_self_eq_one (m : ℕ) : m.choose m = 1 := by
  have hm : (m ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero m
  apply Nat.cast_injective (R := ℚ)
  calc ((m.choose m : ℕ) : ℚ)
      = (m ! : ℚ) / ((m ! : ℚ) * ((m - m) ! : ℚ)) :=
        ad_binomial_choose_eq_factorial_div (le_refl m)        -- 二項係数の定義
    _ = (m ! : ℚ) / ((m ! : ℚ) * 1) := by
        rw [Nat.sub_self, nat_factorial_zero_and_succ.1]; norm_num  -- `0! = 1`（`def_factorial`）
    _ = ((1 : ℕ) : ℚ) := by rw [mul_one, div_self hm, Nat.cast_one]

/-- **`binomial_coefficient_pascal_rule`** の Step 1（Pascal の法則）: `m, k ∈ ℤ_{≥0}` について `C(m,k) + C(m,k+1) = C(m+1,k+1)`
（人手の `k` を `k+1` と書いた。人手の `1 ≤ k ≤ m` の場合は `k < m`、`k = m+1` の場合は `k = m`、`k > m+1` の場合は `k > m`）。 -/
theorem ad_binomial_pascal (m k : ℕ) : m.choose k + m.choose (k + 1) = (m + 1).choose (k + 1) := by
  rcases lt_trichotomy k m with hkm | rfl | hkm
  · -- 人手の `1 ≤ k ≤ m` の場合の 6 行の鎖（`ℚ` の中で計算する）
    apply Nat.cast_injective (R := ℚ)
    have hfk : ((k + 1) ! : ℚ) = ((k + 1 : ℕ) : ℚ) * (k ! : ℚ) := by
      exact_mod_cast nat_factorial_zero_and_succ.2 k            -- `(k+1)! = (k+1)·k!`（`def_factorial`）
    have hmk : m - k = (m - (k + 1)) + 1 := by omega
    have hfmk : ((m - k) ! : ℚ) = ((m - k : ℕ) : ℚ) * ((m - (k + 1)) ! : ℚ) := by
      rw [hmk]
      exact_mod_cast nat_factorial_zero_and_succ.2 (m - (k + 1))  -- `(m-k)! = (m-k)·(m-k-1)!`（`def_factorial`）
    have hfm : ((m + 1) ! : ℚ) = ((m + 1 : ℕ) : ℚ) * (m ! : ℚ) := by
      exact_mod_cast nat_factorial_zero_and_succ.2 m            -- `(m+1)! = (m+1)·m!`（`def_factorial`）
    have h0 : (k ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero k
    have h1 : ((m - (k + 1)) ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero (m - (k + 1))
    have h2 : ((k + 1 : ℕ) : ℚ) ≠ 0 := by exact_mod_cast Nat.succ_ne_zero k
    have h3 : ((m - k : ℕ) : ℚ) ≠ 0 := by exact_mod_cast (show m - k ≠ 0 by omega)
    have hsum : ((k + 1 : ℕ) : ℚ) + ((m - k : ℕ) : ℚ) = ((m + 1 : ℕ) : ℚ) := by
      rw [← Nat.cast_add]; congr 1; omega
    push_cast only [Nat.cast_add]
    calc (m.choose k : ℚ) + (m.choose (k + 1) : ℚ)
        = (m ! : ℚ) / ((k ! : ℚ) * ((m - k) ! : ℚ))
          + (m ! : ℚ) / (((k + 1) ! : ℚ) * ((m - (k + 1)) ! : ℚ)) := by
          rw [ad_binomial_choose_eq_factorial_div hkm.le,
            ad_binomial_choose_eq_factorial_div (Nat.succ_le_of_lt hkm)]  -- 二項係数の定義
      _ = (m ! : ℚ) * ((k + 1 : ℕ) : ℚ) / (((k + 1) ! : ℚ) * ((m - k) ! : ℚ))
          + (m ! : ℚ) * ((m - k : ℕ) : ℚ) / (((k + 1) ! : ℚ) * ((m - k) ! : ℚ)) := by
          -- `(k+1)! = (k+1)·k!`、`(m-k)! = (m-k)·(m-k-1)!`
          rw [hfk, hfmk]
          field_simp
      _ = (m ! : ℚ) * (((k + 1 : ℕ) : ℚ) + ((m - k : ℕ) : ℚ)) / (((k + 1) ! : ℚ) * ((m - k) ! : ℚ)) := by
          rw [mul_add, add_div]                                -- 分配律
      _ = (m ! : ℚ) * ((m + 1 : ℕ) : ℚ) / (((k + 1) ! : ℚ) * ((m - k) ! : ℚ)) := by
          rw [hsum]                                            -- `(k+1) + (m-k) = m+1`
      _ = ((m + 1) ! : ℚ) / (((k + 1) ! : ℚ) * ((m - k) ! : ℚ)) := by
          rw [hfm, mul_comm]                                   -- `(m+1)! = (m+1)·m!`
      _ = (((m + 1).choose (k + 1) : ℕ) : ℚ) := by
          rw [ad_binomial_choose_eq_factorial_div (show k + 1 ≤ m + 1 by omega), Nat.add_sub_add_right]
          -- 二項係数の定義
  · -- 人手の `k = m+1` の場合の 4 行
    calc k.choose k + k.choose (k + 1)
        = k.choose k + 0 := by rw [ad_binomial_choose_eq_zero_of_lt (Nat.lt_succ_self k)]  -- `k > m` の約束
      _ = k.choose k := Nat.add_zero _                         -- 零元との和
      _ = 1 := ad_binomial_choose_self_eq_one k               -- 二項係数の定義と `0! = 1`
      _ = (k + 1).choose (k + 1) := (ad_binomial_choose_self_eq_one (k + 1)).symm  -- 二項係数の定義と `0! = 1`
  · -- 人手の `k > m+1` の場合: 三つとも約束により `0`
    rw [ad_binomial_choose_eq_zero_of_lt hkm, ad_binomial_choose_eq_zero_of_lt (Nat.lt_succ_of_lt hkm),
      ad_binomial_choose_eq_zero_of_lt (Nat.succ_lt_succ hkm)]

/-- **`binomial_coefficient_pascal_rule`** の Step 1（Pascal の法則）の `k = 0` の場合: `C(m,0) = 1 = C(m+1,0)`。 -/
theorem ad_binomial_pascal_zero (m : ℕ) : m.choose 0 = (m + 1).choose 0 := by
  calc m.choose 0
      = 1 := ad_binomial_choose_zero_eq_one m                  -- 二項係数の定義と `0! = 1`
    _ = (m + 1).choose 0 := (ad_binomial_choose_zero_eq_one (m + 1)).symm  -- 二項係数の定義と `0! = 1`

end Ising2D
