/-
# 非負実数の指数級数の収束（具体版）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_000a_claim_real_exp_series_converges`、ラベル **`real_exp_series_converges`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `E_N(a) := ∑_{m=0}^{N} a^m/m!` | `nonnegRealExpPartialSum`（和は `Finset.range (N + 1)`、`m!` は `def_factorial` の `Nat.factorial`） |
| (1) の極限 `E(a) := lim_{N→∞} E_N(a)` | `nonnegRealExpSeriesSum`（`limUnder atTop`。収束する列での値が人手の `lim` に当たることは `def_matrix_norm` の `limUnder_matrix_eq_of_tendsto` と同じ読み方） |
| `R_N(a) := E(a)-E_N(a)` | `nonnegRealExpRemainder` |
| Step 1 `E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)! ≥ 0` | `realExpPartialSum_succ_sub`・`realExpPartialSum_monotone` |
| Step 2 の比の評価 `a^{m+1}/(m+1)! = (a/(m+1))·a^m/m! ≤ ½·a^m/m!`（`m ≥ m_0 ≥ 2a`） | `real_exp_term_succ_le_half` の 2 段 |
| Step 2 の帰納法 `a^{m_0+k}/(m_0+k)! ≤ (½)^k a^{m_0}/m_0!` | `real_exp_term_le_geometric` |
| Step 2 の等比数列の和の公式 `∑_{k=0}^{n}(½)^k = 2 − (½)^n` | `geometric_sum_half` |
| Step 2 の 3 行の鎖 `∑_{m=m_0}^{N} a^m/m! ≤ ⋯ ≤ 2a^{m_0}/m_0!` と「`E_N(a) ≤ C`」 | `realExpPartialSum_bddAbove` |
| Step 3〜5 と主張 (1)(2)(3) | `real_exp_series_converges` |

- Step 2 の Archimedes の原理は `exists_nat_ge`、Step 3 の「単調非減少かつ上に有界な実数列は収束する（`ℝ` の連続性）」は
  `real_sequence_limit_properties`（`set_and_algebra_notation`）、Step 4 の「単調非減少な収束列の極限はその上限」は `Monotone.ge_of_tendsto` である。
  ここが `ℝ` の完備性を使う段で、人手の主張もここで `ℝ` を使う。
- 人手の (3) の `∑_{m=p}^{q}` は `Finset.Icc p q` の上の和で書く。

必要十分版は置かない。主張は `ℝ` の順序と完備性（上限の存在）についてのもので、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionFactorial
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Mathlib.Order.Filter.AtTopBot.Basic
import Mathlib.Topology.Order.MonotoneConvergence
import Mathlib.Analysis.SpecificLimits.Basic

namespace Ising2D

open Filter Topology

/-- 人手 `real_exp_series_converges` の部分和 `E_N(a) := ∑_{m=0}^{N} a^m/m!`。 -/
noncomputable def realExpPartialSum (a : ℝ) (N : ℕ) : ℝ :=
  ∑ m ∈ Finset.range (N + 1), a ^ m / (Nat.factorial m : ℝ)

/-- 人手 `real_exp_series_converges` (1) の極限 `E(a) := lim_{N→∞} E_N(a)`（Lean の `lim` は `limUnder atTop`）。 -/
noncomputable def realExpSeriesSum (a : ℝ) : ℝ :=
  limUnder atTop (realExpPartialSum a)

/-- **`def_real_exp_series`**: `a ≥ 0` における部分和 `E_N(a)`。 -/
noncomputable def nonnegRealExpPartialSum (a : ℝ) (_ha : 0 ≤ a) (N : ℕ) : ℝ :=
  ∑ m ∈ Finset.range (N + 1), a ^ m / (Nat.factorial m : ℝ)

/-- **`def_real_exp_series`**: `a ≥ 0` における極限 `E(a)`。 -/
noncomputable def nonnegRealExpSeriesSum (a : ℝ) (ha : 0 ≤ a) : ℝ :=
  limUnder atTop (nonnegRealExpPartialSum a ha)

/-- **`def_real_exp_series`**: `a ≥ 0` における剰余 `R_N(a)`。 -/
noncomputable def nonnegRealExpRemainder (a : ℝ) (ha : 0 ≤ a) (N : ℕ) : ℝ :=
  nonnegRealExpSeriesSum a ha - nonnegRealExpPartialSum a ha N

/-- 各項 `a^m/m!` は `a ≥ 0` なら非負。 -/
theorem real_exp_term_nonneg {a : ℝ} (ha : 0 ≤ a) (m : ℕ) : 0 ≤ a ^ m / (Nat.factorial m : ℝ) :=
  div_nonneg (pow_nonneg ha m) (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 _ (Nat.zero_le _)))

/-- 人手 Step 1 の等式: `E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)!`。 -/
theorem realExpPartialSum_succ_sub (a : ℝ) (N : ℕ) :
    realExpPartialSum a (N + 1) - realExpPartialSum a N = a ^ (N + 1) / (Nat.factorial (N + 1) : ℝ) := by
  rw [realExpPartialSum, realExpPartialSum, Finset.sum_range_succ _ (N + 1)]
  ring

/-- 人手 Step 1（単調非減少性）。 -/
theorem realExpPartialSum_monotone {a : ℝ} (ha : 0 ≤ a) : Monotone (realExpPartialSum a) := by
  refine monotone_nat_of_le_succ fun N => ?_
  have h := realExpPartialSum_succ_sub a N
  have h0 := real_exp_term_nonneg ha (N + 1)                -- `a ≥ 0` より各項は非負
  linarith

/-- 人手 Step 2 の比の評価（2 行）: `m + 1 > m_0 ≥ 2a` なら `a^{m+1}/(m+1)! ≤ ½·a^m/m!`。 -/
theorem real_exp_term_succ_le_half {a : ℝ} (ha : 0 ≤ a) {m : ℕ} (hm : 2 * a ≤ (m : ℝ) + 1) :
    a ^ (m + 1) / (Nat.factorial (m + 1) : ℝ) ≤ 1 / 2 * (a ^ m / (Nat.factorial m : ℝ)) := by
  have hfac : (0 : ℝ) < Nat.factorial m := Nat.cast_pos.mpr (Nat.factorial_pos m)
  have hm1 : (0 : ℝ) < (m : ℝ) + 1 := by
    rw [← inclusion_zz_to_rr_succ]
    exact Nat.cast_pos.mpr (Nat.succ_pos m)
  have hratio : a / ((m : ℝ) + 1) ≤ 1 / 2 := by
    rw [div_le_iff₀ hm1]; linarith
  calc a ^ (m + 1) / (Nat.factorial (m + 1) : ℝ)
      = a / ((m : ℝ) + 1) * (a ^ m / (Nat.factorial m : ℝ)) := by
        rw [nat_factorial_zero_and_succ.2 m, inclusion_zz_to_rr_preserves_product_natCast, inclusion_zz_to_rr_succ, pow_succ]  -- `(m+1)! = (m+1)·m!`（`def_factorial`）
        field_simp
    _ ≤ 1 / 2 * (a ^ m / (Nat.factorial m : ℝ)) :=
        mul_le_mul_of_nonneg_right hratio (real_exp_term_nonneg ha m)  -- `a/(m+1) ≤ 1/2` と `a^m/m! ≥ 0`

/-- 人手 Step 2 の帰納法: `m_0 ≥ 2a` なら `a^{m_0+k}/(m_0+k)! ≤ (½)^k a^{m_0}/m_0!`。 -/
theorem real_exp_term_le_geometric {a : ℝ} (ha : 0 ≤ a) {m₀ : ℕ} (hm₀ : 2 * a ≤ (m₀ : ℝ)) :
    ∀ k : ℕ, a ^ (m₀ + k) / (Nat.factorial (m₀ + k) : ℝ)
      ≤ (1 / 2) ^ k * (a ^ m₀ / (Nat.factorial m₀ : ℝ))
  | 0 => by simp                                            -- `k = 0` は等号
  | k + 1 => by
    have hm : 2 * a ≤ ((m₀ + k : ℕ) : ℝ) + 1 := by
      rw [inclusion_zz_to_rr_preserves_sum_of_nonnegatives]
      have hk : (0 : ℝ) ≤ (k : ℝ) :=
        inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 k (Nat.zero_le _))
      generalize (k : ℝ) = y at hk ⊢
      generalize (m₀ : ℝ) = z at hm₀ ⊢
      linarith
    calc a ^ (m₀ + (k + 1)) / (Nat.factorial (m₀ + (k + 1)) : ℝ)
        = a ^ ((m₀ + k) + 1) / (Nat.factorial ((m₀ + k) + 1) : ℝ) := by rw [Nat.add_assoc]
      _ ≤ 1 / 2 * (a ^ (m₀ + k) / (Nat.factorial (m₀ + k) : ℝ)) :=
          real_exp_term_succ_le_half ha hm                  -- 比の評価を `m = m_0 + k (≥ m_0)` に
      _ ≤ 1 / 2 * ((1 / 2) ^ k * (a ^ m₀ / (Nat.factorial m₀ : ℝ))) :=
          mul_le_mul_of_nonneg_left (real_exp_term_le_geometric ha hm₀ k) (by norm_num)  -- 帰納法の仮定
      _ = (1 / 2) ^ (k + 1) * (a ^ m₀ / (Nat.factorial m₀ : ℝ)) := by ring

/-- 人手 Step 2 の等比数列の和の公式: `∑_{k=0}^{n} (½)^k = 2 − (½)^n`。 -/
theorem geometric_sum_half : ∀ n : ℕ, ∑ k ∈ Finset.range (n + 1), (1 / 2 : ℝ) ^ k = 2 - (1 / 2) ^ n
  | 0 => by norm_num
  | n + 1 => by
    rw [Finset.sum_range_succ, geometric_sum_half n, pow_succ]
    ring

/-- 人手 Step 2（上に有界であること）: `C := E_{m_0−1}(a) + 2a^{m_0}/m_0!` がすべての `E_N(a)` を上から抑える。 -/
theorem realExpPartialSum_bddAbove {a : ℝ} (ha : 0 ≤ a) : BddAbove (Set.range (realExpPartialSum a)) := by
  -- Archimedes の原理: `m_0 ∈ ℤ_{≥1}` で `m_0 ≥ 2a` を満たすもの
  obtain ⟨k₀, hk₀⟩ := exists_nat_ge (2 * a)
  set m₀ : ℕ := k₀ + 1 with hm₀def
  have hm₀ : 2 * a ≤ (m₀ : ℝ) := by rw [hm₀def, inclusion_zz_to_rr_succ]; linarith
  set t₀ : ℝ := a ^ m₀ / (Nat.factorial m₀ : ℝ)
  have ht₀ : 0 ≤ t₀ := real_exp_term_nonneg ha m₀
  refine ⟨realExpPartialSum a k₀ + 2 * t₀, ?_⟩
  rintro _ ⟨N, rfl⟩
  by_cases hN : m₀ ≤ N
  · -- `N ≥ m_0`: `E_N(a) = E_{m_0−1}(a) + ∑_{m=m_0}^{N} a^m/m!` と 3 行の鎖
    obtain ⟨j, rfl⟩ : ∃ j, N = m₀ + j := ⟨N - m₀, by omega⟩
    have hsplit : realExpPartialSum a (m₀ + j)
        = realExpPartialSum a k₀ + ∑ k ∈ Finset.range (j + 1), a ^ (m₀ + k) / (Nat.factorial (m₀ + k) : ℝ) := by
      rw [realExpPartialSum, realExpPartialSum, ← Finset.sum_range_add_sum_Ico _ (show k₀ + 1 ≤ m₀ + j + 1 by omega),
        Finset.sum_Ico_eq_sum_range]
      congr 1
      refine Finset.sum_congr (by congr 1; omega) fun k _ => ?_
      rw [hm₀def]
    have hchain : ∑ k ∈ Finset.range (j + 1), a ^ (m₀ + k) / (Nat.factorial (m₀ + k) : ℝ) ≤ 2 * t₀ :=
      calc ∑ k ∈ Finset.range (j + 1), a ^ (m₀ + k) / (Nat.factorial (m₀ + k) : ℝ)
          ≤ ∑ k ∈ Finset.range (j + 1), t₀ * (1 / 2 : ℝ) ^ k := by
            rw [Finset.sum_range, Finset.sum_range]
            exact finite_sum_of_real_numbers_is_monotone _ _ _ fun k =>
              (real_exp_term_le_geometric ha hm₀ k).trans_eq (mul_comm _ _)   -- 各項へ直前の評価
        _ = t₀ * (2 - (1 / 2) ^ j) := by
            rw [← geometric_sum_half j, Finset.sum_range, Finset.sum_range]
            exact finite_sum_of_real_scalar_multiples_succ j t₀ _          -- 等比数列の和の公式
        _ ≤ 2 * t₀ := by
            have : (0 : ℝ) ≤ (1 / 2) ^ j := pow_nonneg (one_div_real_pos real_zero_less_than_two).le j              -- `(1/2)^{N−m_0} ≥ 0`
            nlinarith
    rw [hsplit]
    linarith
  · -- `N < m_0`: Step 1 より `E_N(a) ≤ E_{m_0−1}(a) ≤ C`
    have hle : realExpPartialSum a N ≤ realExpPartialSum a k₀ :=
      realExpPartialSum_monotone ha (by omega)
    linarith

/-- **`real_exp_series_converges`**: `a ∈ ℝ_{≥0}` について
(1) `(E_N(a))` は単調非減少かつ上に有界で、`E(a)` に収束する。
(2) すべての `N` で `E_N(a) ≤ E(a)`。
(3) `R_N(a) := E(a) − E_N(a) ≥ 0`、`R_N(a) → 0`、`1 ≤ p ≤ q` なら `∑_{m=p}^{q} a^m/m! ≤ R_{p−1}(a)`。 -/
theorem real_exp_series_converges {a : ℝ} (ha : 0 ≤ a) :
    (Monotone (realExpPartialSum a) ∧ BddAbove (Set.range (realExpPartialSum a)) ∧
        Tendsto (realExpPartialSum a) atTop (𝓝 (realExpSeriesSum a))) ∧
      (∀ N, realExpPartialSum a N ≤ realExpSeriesSum a) ∧
      ((∀ N, 0 ≤ realExpSeriesSum a - realExpPartialSum a N) ∧
        Tendsto (fun N => realExpSeriesSum a - realExpPartialSum a N) atTop (𝓝 0) ∧
        ∀ p q : ℕ, 1 ≤ p → p ≤ q →
          ∑ m ∈ Finset.Icc p q, a ^ m / (Nat.factorial m : ℝ)
            ≤ realExpSeriesSum a - realExpPartialSum a (p - 1)) := by
  change (Monotone (nonnegRealExpPartialSum a ha) ∧
      BddAbove (Set.range (nonnegRealExpPartialSum a ha)) ∧
      Tendsto (nonnegRealExpPartialSum a ha) atTop (𝓝 (nonnegRealExpSeriesSum a ha))) ∧
    (∀ N, nonnegRealExpPartialSum a ha N ≤ nonnegRealExpSeriesSum a ha) ∧
    ((∀ N, 0 ≤ nonnegRealExpRemainder a ha N) ∧
      Tendsto (nonnegRealExpRemainder a ha) atTop (𝓝 0) ∧
      ∀ p q : ℕ, 1 ≤ p → p ≤ q →
        ∑ m ∈ Finset.Icc p q, a ^ m / (Nat.factorial m : ℝ)
          ≤ nonnegRealExpRemainder a ha (p - 1))
  have hmono : Monotone (nonnegRealExpPartialSum a ha) :=
    realExpPartialSum_monotone ha                             -- Step 1
  have hbdd : BddAbove (Set.range (nonnegRealExpPartialSum a ha)) :=
    realExpPartialSum_bddAbove ha                              -- Step 2
  -- Step 3: 単調非減少かつ上に有界な実数列は収束する（`ℝ` の連続性）
  have hsup := real_sequence_limit_properties.2.2.2.2.2.1 _ hmono hbdd   -- `set_and_algebra_notation`
  have hlim : Tendsto (nonnegRealExpPartialSum a ha) atTop
      (𝓝 (nonnegRealExpSeriesSum a ha)) :=
    tendsto_nhds_limUnder ⟨_, hsup⟩
  -- Step 4: 単調非減少な収束列の極限はその上限
  have hle : ∀ N, nonnegRealExpPartialSum a ha N ≤ nonnegRealExpSeriesSum a ha :=
    hmono.ge_of_tendsto hlim
  refine ⟨⟨hmono, hbdd, hlim⟩, hle, fun N => sub_nonneg.mpr (hle N), ?_, ?_⟩
  · -- Step 5: `E_N(a) → E(a)` より `R_N(a) → 0`
    change Tendsto (fun N => nonnegRealExpSeriesSum a ha - nonnegRealExpPartialSum a ha N)
      atTop (𝓝 0)
    simpa using (tendsto_const_nhds (x := nonnegRealExpSeriesSum a ha)).sub hlim
  · -- Step 5 の 3 行の鎖
    intro p q hp hpq
    obtain ⟨p', rfl⟩ : ∃ p', p = p' + 1 := ⟨p - 1, by omega⟩
    calc ∑ m ∈ Finset.Icc (p' + 1) q, a ^ m / (Nat.factorial m : ℝ)
        = nonnegRealExpPartialSum a ha q - nonnegRealExpPartialSum a ha p' := by
          have hIcc : Finset.Icc (p' + 1) q = Finset.Ico (p' + 1) (q + 1) := by
            ext m; simp only [Finset.mem_Icc, Finset.mem_Ico]; omega
          rw [nonnegRealExpPartialSum, nonnegRealExpPartialSum,
            ← Finset.sum_range_add_sum_Ico _ (show p' + 1 ≤ q + 1 by omega), hIcc]
          ring                                              -- `E_N(a) = ∑_{m=0}^{N} a^m/m!` の差
      _ ≤ nonnegRealExpSeriesSum a ha - nonnegRealExpPartialSum a ha p' := by
          linarith [hle q]                                  -- (2)
      _ = nonnegRealExpRemainder a ha (p' + 1 - 1) := by
          rw [Nat.add_sub_cancel]
          rfl

end Ising2D
