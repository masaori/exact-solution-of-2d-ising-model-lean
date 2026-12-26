/-
# `γ(θ_μ) > |e(0)| ≥ e(0)`（`μ ∈ 𝓜̂°`）（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`、
ラベル **`gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備（`K_2^* > 0`、`s_1 > 0`、`s_2^* > 0`、`s_1s_2^* > 0`、`γ_1(0) ≥ 1`、`γ_1(θ_μ) ≥ 1`） | `cosh_abs_zeroModeEnergy_lt_cosh_gammaFn_thetaInteger` の冒頭の `have` |
| Step 1（`cos θ_μ < 1`）: `θ_μ = 2πk_ℝ` から `μ_ℝ = (kM_col)_ℝ` までの 4 行、`k ≤ 0` の 3 行、`k ≥ 1` の 5 行 | `cos_thetaInteger_lt_one` |
| Step 2（`cosh|e(0)| < cosh γ(θ_μ)`）: 含意の鎖 3 行と、`cosh|e(0)|` から `cosh γ(θ_μ)` までの 9 行 | `cosh_abs_zeroModeEnergy_lt_cosh_gammaFn_thetaInteger` |
| Step 3（`γ(θ_μ) > |e(0)| ≥ e(0)`） | `gammaFn_thetaInteger_gt_abs_zeroModeEnergy` |

- Step 1 の `cos θ_μ ≤ 1` と `θ_μ = 2πk_ℝ`、Step 2 の `cos 0 = 1` は、本文 `real_cos_sin_and_pi_used_without_proof` の
  上界・余弦が 1 になる点・0 と π での値で、その具体版 `imported_real_cos_le_one`・`imported_real_cos_eq_one`・
  `imported_real_cos_zero` を使う。
- 本文の整数 `M_col` は、Lean の `M : ℕ` の像 `ι_{ℕ→ℤ}(M)`（`inclusionNNtoZZ M`）である（`thetaInteger` の分母と同じ）。
  本文の `μ ∈ ℤ_{≥1}` に `inclusion_zz_to_rr_of_positive_is_at_least_one`（Lean では `ℕ` の元について述べてある）を当てる段は、
  `μ` を `ℕ` の元の像として書き直し（`inclusionNNtoZZ_exists_preimage_of_nonneg`）、`inclusion_zz_to_rr_of_natCast` で移す（Lean だけの段）。
- Step 1 の矛盾は、本文どおり `ℤ` から `ℝ` への包含の単射性を使わず、`ι` が積・差・順序を保つことだけで `ℝ` の中の
  `0_ℝ < 1_ℝ` に反する不等式を出す。

必要十分版は置かない。証明が使うのは実数の順序体の演算と、`cos`・`cosh`・`arccosh` の個別の性質と、`ι_{ℤ→ℝ}` が積・差・順序を
保つことだけで、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfPositiveIsNegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshMonotoneOnNonnegative
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimRealAbsoluteValueBoundsTriangleAndProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

/-- **人手 `gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy` の Step 1**: `μ ∈ 𝓜̂°` なら `cos θ_μ < 1`。
`cos θ_μ = 1` を仮定して `θ_μ = 2πk_ℝ` から `μ_ℝ = (kM_col)_ℝ` を出し、`k ≤ 0` と `k ≥ 1` のどちらでも
`0_ℝ < 1_ℝ` に反することを、`ι_{ℤ→ℝ}` が積・差・順序を保つことで示す（単射性は使わない）。 -/
theorem cos_thetaInteger_lt_one (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumNonzeroIndex M μ) : Real.cos (thetaInteger M μ) < 1 := by
  -- 本文の整数 `M_col` は Lean の `ι_{ℕ→ℤ}(M)`
  set Mz : ℤ := inclusionNNtoZZ M with hMzdef
  have hMz : Mz = (M : ℤ) := inclusionNNtoZZ_eq_natCast M
  -- `(M_col)_ℝ ≠ 0_ℝ`（`def_theta_tilde` の前置き）
  have hMR : ((Mz : ℤ) : ℝ) ≠ 0 := by
    rw [hMz]
    exact_mod_cast (show M ≠ 0 by omega)
  -- `2π > 0`（`pi_is_positive` と `real_zero_less_than_two`）
  have h2pi : (0 : ℝ) < 2 * Real.pi := real_product_of_positives_is_positive _ _ real_zero_less_than_two pi_is_positive
  -- `real_cos_sin_and_pi_used_without_proof` の上界より `cos θ_μ ≤ 1`
  have hle : Real.cos (thetaInteger M μ) ≤ 1 := imported_real_cos_le_one _
  have hne : Real.cos (thetaInteger M μ) ≠ 1 := by
    intro h1
    -- `real_cos_sin_and_pi_used_without_proof` の余弦が 1 になる点より `θ_μ = 2πk_ℝ` を満たす `k ∈ ℤ` がある
    obtain ⟨k, hk⟩ := imported_real_cos_eq_one (thetaInteger M μ) h1
    -- `2πμ_ℝ/(M_col)_ℝ = 2πk_ℝ`（`def_theta_integer_momentum` と `θ_μ = 2πk_ℝ`）
    have l1 : 2 * Real.pi * (μ : ℝ) / ((Mz : ℤ) : ℝ) = 2 * Real.pi * (k : ℝ) :=
      calc 2 * Real.pi * (μ : ℝ) / ((Mz : ℤ) : ℝ)
          = thetaInteger M μ := rfl
        _ = 2 * Real.pi * (k : ℝ) := hk
    -- `μ_ℝ/(M_col)_ℝ = k_ℝ`（両辺に `(2π)^{-1}` を掛ける）
    have l2 : (μ : ℝ) / ((Mz : ℤ) : ℝ) = (k : ℝ) :=
      calc (μ : ℝ) / ((Mz : ℤ) : ℝ)
          = (2 * Real.pi)⁻¹ * (2 * Real.pi * (μ : ℝ) / ((Mz : ℤ) : ℝ)) := by
            rw [mul_div_assoc, ← mul_assoc, inv_mul_cancel₀ h2pi.ne', one_mul]
        _ = (2 * Real.pi)⁻¹ * (2 * Real.pi * (k : ℝ)) := by rw [l1]
        _ = (k : ℝ) := by rw [← mul_assoc, inv_mul_cancel₀ h2pi.ne', one_mul]
    -- `μ_ℝ = k_ℝ(M_col)_ℝ`（両辺に `(M_col)_ℝ ≠ 0_ℝ` を掛ける）
    have l3 : (μ : ℝ) = (k : ℝ) * ((Mz : ℤ) : ℝ) := (div_eq_iff hMR).1 l2
    -- `μ_ℝ = (kM_col)_ℝ`（`inclusion_zz_to_rr_preserves_product`）
    have l4 : (μ : ℝ) = ((k * Mz : ℤ) : ℝ) := by
      rw [inclusion_zz_to_rr_preserves_product k Mz]
      exact l3
    -- `μ ∈ 𝓜̂° = {1, …, M_col − 1}` より `1 ≤ μ ≤ M_col − 1`（`def_hat_index_set`）
    have hμ1 : 1 ≤ μ := hμ.1
    have hμM : μ ≤ Mz - 1 := by rw [hMz]; exact hμ.2
    have hMz0 : 0 ≤ Mz := by rw [hMz]; omega
    rcases le_or_gt k 0 with hk0 | hk1
    · -- `k ≤ 0` なら、`M_col > 0` より `kM_col ≤ 0`
      have hkM : k * Mz ≤ 0 := mul_nonpos_of_nonpos_of_nonneg hk0 hMz0
      -- `μ ∈ ℤ_{≥1}` を `ℕ` の元 `p` の像で書く（Lean だけの段）
      obtain ⟨p, hp⟩ := inclusionNNtoZZ_exists_preimage_of_nonneg μ (by omega)
      rw [inclusionNNtoZZ_eq_natCast] at hp
      have hp1 : 1 ≤ p := by omega
      have hμR : ((μ : ℤ) : ℝ) = (p : ℝ) := by
        rw [← hp]
        exact inclusion_zz_to_rr_of_natCast p
      have hcontra : (1 : ℝ) ≤ 0 :=
        calc (1 : ℝ)
            ≤ (p : ℝ) := inclusion_zz_to_rr_of_positive_is_at_least_one p hp1
                                                    -- `inclusion_zz_to_rr_of_positive_is_at_least_one`（`n → μ`）
          _ = (μ : ℝ) := hμR.symm
          _ = ((k * Mz : ℤ) : ℝ) := l4              -- 上の式
          _ ≤ 0 := inclusion_zz_to_rr_of_nonpositive_is_nonpositive (k * Mz) hkM
                                                    -- `inclusion_zz_to_rr_of_nonpositive_is_nonpositive`（`n → kM_col`）
      -- `0_ℝ < 1_ℝ` に反する
      exact absurd hcontra (not_le.mpr real_zero_less_than_one)
    · -- `k ≥ 1` なら、`0 ≤ M_col ≤ kM_col` と `0 ≤ μ ≤ M_col − 1`
      have hk1' : 1 ≤ k := hk1
      have hMkM : Mz ≤ k * Mz := le_mul_of_one_le_left hMz0 hk1'
      have hchain : ((Mz : ℤ) : ℝ) ≤ ((Mz : ℤ) : ℝ) - 1 :=
        calc ((Mz : ℤ) : ℝ)
            ≤ ((k * Mz : ℤ) : ℝ) :=
              inclusion_zz_to_rr_is_monotone_on_nonnegatives Mz (k * Mz) hMz0 (le_trans hMz0 hMkM) hMkM
                                                    -- `inclusion_zz_to_rr_is_monotone_on_nonnegatives`（`a → M_col`、`b → kM_col`）
          _ = (μ : ℝ) := l4.symm                    -- 上の式
          _ ≤ ((Mz - 1 : ℤ) : ℝ) :=
              inclusion_zz_to_rr_is_monotone_on_nonnegatives μ (Mz - 1) (by omega) (by omega) hμM
                                                    -- `inclusion_zz_to_rr_is_monotone_on_nonnegatives`（`a → μ`、`b → M_col − 1`）
          _ = ((Mz : ℤ) : ℝ) - ((1 : ℤ) : ℝ) := inclusion_zz_to_rr_preserves_difference Mz 1
                                                    -- `inclusion_zz_to_rr_preserves_difference`
          _ = ((Mz : ℤ) : ℝ) - 1 := by rw [inclusion_zz_to_rr_of_one_intCast]
                                                    -- `inclusion_zz_to_rr_of_one`
      -- 両辺から `(M_col)_ℝ` を引くと `0_ℝ ≤ −1_ℝ`
      have hcontra : (0 : ℝ) ≤ -1 :=
        calc (0 : ℝ)
            = ((Mz : ℤ) : ℝ) - ((Mz : ℤ) : ℝ) := (sub_self _).symm
          _ ≤ (((Mz : ℤ) : ℝ) - 1) - ((Mz : ℤ) : ℝ) := sub_le_sub_right hchain _
          _ = -1 := sub_sub_cancel_left _ _
      -- `0_ℝ < 1_ℝ` に反する
      exact absurd hcontra (not_le.mpr (real_negation_of_positive_is_negative _ real_zero_less_than_one))
  -- `cos θ_μ ≠ 1` と `cos θ_μ ≤ 1` から `cos θ_μ < 1`
  exact lt_of_le_of_ne hle hne

/-- **人手 `gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy` の準備と Step 2**: `μ ∈ 𝓜̂°` なら
`cosh|e(0)| < cosh γ(θ_μ)`。準備の `s_1s_2^* > 0` と `γ_1(0), γ_1(θ_μ) ≥ 1`、Step 1 の `cos θ_μ < 1` からの含意の鎖 3 行、
`cosh|e(0)|` から `cosh γ(θ_μ)` までの 9 行の鎖に 1 対 1 に対応する。 -/
theorem cosh_abs_zeroModeEnergy_lt_cosh_gammaFn_thetaInteger (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    Real.cosh |zeroModeEnergy P| < Real.cosh (gammaFn P (thetaInteger M μ)) := by
  -- 準備: `def_second_dual_coupling_constant` と `K_2 > 0` より `K_2^* > 0`
  have hK2star : 0 < P.K2star := P.K2star_pos
  -- 準備: `indexed_hyperbolic_abbreviations_positive`（`i → 1`、`i → 2`）より `s_1 > 0`、`s_2^* > 0`
  have hpos := indexedHyperbolicAbbreviations_pos P.K1_pos P.K2_pos
    (first_dual_coupling_constant_pos P.K1_pos) hK2star
  have hs1 : 0 < P.const.s1 := hpos.2.1
  have hs2 : 0 < P.const.s2star := hpos.2.2.2.2.2.2.2
  -- 準備: 正の数どうしの積は正（`ℝ` は順序体 `set_and_algebra_notation`）なので `s_1s_2^* > 0`
  have hs : 0 < P.const.s1 * P.const.s2star := real_product_of_positives_is_positive _ _ hs1 hs2
  -- 準備: `gamma1_lower_bound_all_theta`（`θ → 0`、`θ → θ_μ`）より `γ_1(0) ≥ 1`、`γ_1(θ_μ) ≥ 1`
  have h0 : 1 ≤ gamma1R P.const 0 := one_le_gamma1R P 0
  have hθ : 1 ≤ gamma1R P.const (thetaInteger M μ) := one_le_gamma1R P (thetaInteger M μ)
  -- Step 1 の `cos θ_μ < 1`
  have hcos : Real.cos (thetaInteger M μ) < 1 := cos_thetaInteger_lt_one M hM μ hμ
  -- 含意の鎖の 1 行目: 両辺に `s_1s_2^* > 0` を掛ける
  have i1 : P.const.s1 * P.const.s2star * Real.cos (thetaInteger M μ) < P.const.s1 * P.const.s2star * 1 :=
    mul_lt_mul_of_pos_left hcos hs
  -- 2 行目: 両辺に `−1 < 0` を掛ける（向きが変わる）
  have i2 : -(P.const.s1 * P.const.s2star * 1) < -(P.const.s1 * P.const.s2star * Real.cos (thetaInteger M μ)) :=
    neg_lt_neg i1
  -- 3 行目: 両辺に `c_1c_2^*` を加える（`def_real_difference`）
  have i3 : P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * 1
      < P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * Real.cos (thetaInteger M μ) := by
    rw [real_sub_eq_add_neg, real_sub_eq_add_neg]
    exact (add_lt_add_iff_left (P.const.c1 * P.const.c2star)).mpr i2
  calc Real.cosh |zeroModeEnergy P|
      = Real.cosh (gammaFn P 0) := by rw [gammaFn_zero_eq_abs_zeroModeEnergy]
                                          -- `gamma_at_zero_is_abs_zero_mode_energy` の `γ(0) = |e(0)|` を右辺から左辺へ
    _ = Real.cosh (Real.arcosh (gamma1R P.const 0)) := rfl
                                          -- `def_gamma_theta`（`θ → 0`）
    _ = gamma1R P.const 0 := arccosh_properties_2 h0
                                          -- `arccosh_properties` (2)（`y → γ_1(0)`）
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * Real.cos 0 := rfl
                                          -- `def_gamma1_gamma2_of_theta`（`θ → 0`）
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * 1 := by rw [imported_real_cos_zero]
                                          -- `real_cos_sin_and_pi_used_without_proof` の 0 と π での値
    _ < P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * Real.cos (thetaInteger M μ) := i3
                                          -- 上の含意の鎖
    _ = gamma1R P.const (thetaInteger M μ) := rfl
                                          -- `def_gamma1_gamma2_of_theta`（`θ → θ_μ`）を右辺から左辺へ
    _ = Real.cosh (Real.arcosh (gamma1R P.const (thetaInteger M μ))) := (arccosh_properties_2 hθ).symm
                                          -- `arccosh_properties` (2)（`y → γ_1(θ_μ)`）を右辺から左辺へ
    _ = Real.cosh (gammaFn P (thetaInteger M μ)) := rfl
                                          -- `def_gamma_theta`（`θ → θ_μ`）を右辺から左辺へ

/-- **人手 `gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`**: `K_1, K_2 > 0`、`M_col ≥ 2`、
`μ ∈ 𝓜̂° = {1, …, M_col − 1}` なら `γ(θ_μ) > |e(0)| ≥ e(0)`。Step 3 を書き、Step 1・2 は
`cos_thetaInteger_lt_one`・`cosh_abs_zeroModeEnergy_lt_cosh_gammaFn_thetaInteger` を通す。 -/
theorem gammaFn_thetaInteger_gt_abs_zeroModeEnergy (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    |zeroModeEnergy P| < gammaFn P (thetaInteger M μ) ∧ zeroModeEnergy P ≤ |zeroModeEnergy P| := by
  -- Step 3: `def_gamma_theta` より `γ(θ_μ) ∈ ℝ_{≥0}`
  -- （`|e(0)| ∈ ℝ_{≥0}`（`def_real_absolute_value`）は、下の `cosh_monotone_on_nonnegative` の仮定に要らないので Lean では置かない）
  have hγ0 : 0 ≤ gammaFn P (thetaInteger M μ) := gammaFn_nonneg P (thetaInteger M μ)
  -- Step 2 の `cosh|e(0)| < cosh γ(θ_μ)`
  have hstep2 : Real.cosh |zeroModeEnergy P| < Real.cosh (gammaFn P (thetaInteger M μ)) :=
    cosh_abs_zeroModeEnergy_lt_cosh_gammaFn_thetaInteger P M hM μ hμ
  have hgt : |zeroModeEnergy P| < gammaFn P (thetaInteger M μ) := by
    -- `γ(θ_μ) ≤ |e(0)|` と仮定する
    by_contra hcon
    have hle : gammaFn P (thetaInteger M μ) ≤ |zeroModeEnergy P| := not_lt.mp hcon
    -- `cosh_monotone_on_nonnegative`（`u → γ(θ_μ)`、`t → |e(0)|`）
    have hc : Real.cosh (gammaFn P (thetaInteger M μ)) ≤ Real.cosh |zeroModeEnergy P| :=
      cosh_monotone_on_nonnegative hγ0 hle
    -- Step 2 と合わせて推移律から `cosh|e(0)| < cosh|e(0)|`
    have hself : Real.cosh |zeroModeEnergy P| < Real.cosh |zeroModeEnergy P| := lt_of_lt_of_le hstep2 hc
    exact lt_irrefl _ hself
  -- `real_number_is_at_most_its_absolute_value`（`q → e(0)`）
  exact ⟨hgt, real_number_is_at_most_its_absolute_value (zeroModeEnergy P)⟩

end Ising2D
