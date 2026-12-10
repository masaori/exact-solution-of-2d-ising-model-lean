/-
# `e(0) ≠ 0` での (−) の側の選択則（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_theorem_selection_rule_of_V_minus_off_critical_point`、
ラベル **`selection_rule_of_V_minus_off_critical_point`**）

人手の `ϵ ∈ {0,1}^{𝓜̂}` は Lean では `T : Finset (HatIdx M)`（`ϵ_μ = 1` の `μ` の集合）で、`|ϵ|` は `T.card`、
`(1,…,1)` は `Finset.univ` である。`η̂_ϵ` は `F.eta T`、`Q̂_ϵ` は `F.Qproj T`、`im Q̂_ϵ` は `{y | ∃ x, y = Q̂_ϵ x}`、
`𝓕^{(−)}`・`𝓕^{(+)}` は `oddEigenvectors`・`evenEigenvectors` である。`K_1, K_2 > 0` は `IsingParam` が、`M_col ≥ 2` は
`HatFermiSetup` が持つ。`ϰ̂`・`ϰ̂°` は `HatFermiSetup.hatTraceFactor`・`hatTraceFactorNonzero`、`ĥ` は
`trace_of_epsilon_V_minus_via_hat_eigenvalues` の具体版の `HatFermiSetup.hatH`（取り方 `ĥ_ℂ = η̂_{(1,…,1)}` と `ĥ ∈ {1,−1}` も
同じ具体版の `hatH_ofReal`・`hatH_mem`）である。人手の `M_col` は Step 1〜4 では Lean の `r + 2` である
（`difference_of_real_powers_factors_through_difference` の `m → M_col` は Lean の `m → r + 1`）。
必要十分版は置かない（効くのは引いた主張と ℝ・ℂ の計算規則だけで、鎖に固有の取り払える構造が無い）。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| Step 1 の 3 行の鎖と、三分律で `s ≠ 0` を出す段 | `zeroModeEnergy_half_ne_zero`・`sinh_zeroModeEnergy_half_ne_zero` |
| 準備の `A > 0`・`B > 0` | `traceBaseCosh_pos`・`traceBaseSinh_pos` |
| 準備の `q > 0` | `traceDifferenceFactor_pos` |
| Step 2 の 5 行の鎖 | `trace_bases_power_difference_eq_mul_sinh` |
| Step 3 の 10 行の鎖 | `HatFermiSetup.traceDifferenceFactor_mul_sinh_ofReal_eq` |
| Step 3 の「両端に単射」と 7 行の鎖 | `HatFermiSetup.traceDifferenceFactor_eq_two_hatH_mul` |
| Step 4 の 5 行の鎖と 2 行の鎖、`ĥ = 1` と `η̂_{(1,…,1)} = 1_ℂ` | `HatFermiSetup.eta_univ_eq_one_of_zeroModeEnergy_ne_zero` |
| Step 5 の 3 行の鎖 | `HatFermiSetup.eta_eq_neg_one_pow_of_eta_univ` |
| Step 6 | `HatFermiSetup.image_sector_iff_neg_one_pow_of_eta_univ` |
| 主張 (1)〜(3)（`M_col` を一般に取る形） | `HatFermiSetup.selection_rule_of_V_minus_off_critical_point`（主の宣言） |
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatVarkappaFactorizesThroughZeroMode

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## Step 1 -/

/-- 原文 Step 1 の 3 行の鎖（背理）: `e(0) ≠ 0` なら `e(0)/2 ≠ 0`。 -/
theorem zeroModeEnergy_half_ne_zero (P : IsingParam) (h0 : zeroModeEnergy P ≠ 0) :
    zeroModeEnergy P / 2 ≠ 0 := by
  intro hhalf                                           -- `e(0)/2 = 0` と仮定する
  apply h0
  calc zeroModeEnergy P
      = 2 * (zeroModeEnergy P / 2) := (real_twice_quotient_by_two_is_original _).symm
                                                        -- `real_twice_quotient_by_two_is_original`（`b → e(0)`）を右辺から左辺へ
    _ = 2 * 0 := by rw [hhalf]                          -- 仮定 `e(0)/2 = 0`
    _ = 0 := real_times_zero_is_zero 2                  -- `real_times_zero_is_zero`（`x → 2`）

/-- 原文 Step 1: `s := sinh(e(0)/2) ≠ 0`（三分律で `e(0)/2 > 0` か `e(0)/2 < 0` に分ける）。 -/
theorem sinh_zeroModeEnergy_half_ne_zero (P : IsingParam) (h0 : zeroModeEnergy P ≠ 0) :
    Real.sinh (zeroModeEnergy P / 2) ≠ 0 := by
  rcases lt_trichotomy (zeroModeEnergy P / 2) 0 with hneg | hzero | hpos
                                                        -- 順序体 ℝ の三分律（`set_and_algebra_notation`）
  · -- 後者: `sinh_strictly_increasing`（`x → e(0)/2, y → 0`）と `sinh_zero` で `s < sinh 0 = 0`
    have h : Real.sinh (zeroModeEnergy P / 2) < 0 := by
      have h1 := sinh_strictly_increasing hneg
      rw [real_sinh_zero] at h1
      exact h1
    exact h.ne
  · exact absurd hzero (zeroModeEnergy_half_ne_zero P h0)  -- 上の鎖の `e(0)/2 ≠ 0`
  · -- 前者: `sinh_strictly_increasing`（`x → 0, y → e(0)/2`）と `sinh_zero` で `0 = sinh 0 < s`
    have h : 0 < Real.sinh (zeroModeEnergy P / 2) := by
      have h1 := sinh_strictly_increasing hpos
      rw [real_sinh_zero] at h1
      exact h1
    exact h.ne'

/-! ## 準備 -/

/-- 準備の `A := 2exp(−K_2)cosh K_1 > 0`（`real_exp_positive`、`cosh_sinh_basic_properties` (1)（`x → K_1`）、
`real_zero_less_than_two` と、ℝ で正の数どうしの積は正（`set_and_algebra_notation`））。 -/
theorem traceBaseCosh_pos (P : IsingParam) : 0 < 2 * Real.exp (-P.K2) * Real.cosh P.K1 :=
  real_product_of_positives_is_positive _ _
    (real_product_of_positives_is_positive _ _ real_zero_less_than_two (real_exp_positive (-P.K2)))
    (cosh_sinh_basic_properties_1 P.K1).2.2.1

/-- 準備の `B := 2exp(K_2)sinh K_1 > 0`（`real_exp_positive`、`cosh_sinh_basic_properties` (3)（`x → K_1`）に `K_1 > 0` を当てる、
`real_zero_less_than_two` と、ℝ で正の数どうしの積は正（`set_and_algebra_notation`））。 -/
theorem traceBaseSinh_pos (P : IsingParam) : 0 < 2 * Real.exp P.K2 * Real.sinh P.K1 :=
  real_product_of_positives_is_positive _ _
    (real_product_of_positives_is_positive _ _ real_zero_less_than_two (real_exp_positive P.K2))
    (cosh_sinh_basic_properties_3 P.K1_pos).2

/-- 準備の `q := 4cosh K_2 exp(−K_2^*) S > 0`（`4 = 2·2 > 0`、`cosh K_2 > 0` は `cosh_sinh_basic_properties` (1)、
`exp(−K_2^*) > 0` は `real_exp_positive`、`S > 0`、ℝ で正の数どうしの積は正（`set_and_algebra_notation`））。 -/
theorem traceDifferenceFactor_pos (P : IsingParam) {S : ℝ} (hS : 0 < S) :
    0 < 4 * Real.cosh P.K2 * Real.exp (-P.K2star) * S :=
  have h4 : (0 : ℝ) < 4 :=
    calc (0 : ℝ) < 2 * 2 := real_product_of_positives_is_positive _ _ real_zero_less_than_two real_zero_less_than_two
      _ = 4 := by norm_num                              -- `4 = 2·2`
  real_product_of_positives_is_positive _ _
    (real_product_of_positives_is_positive _ _
      (real_product_of_positives_is_positive _ _ h4 (cosh_sinh_basic_properties_1 P.K2).2.2.1)
      (real_exp_positive (-P.K2star)))
    hS

/-! ## Step 2 -/

/-- 原文 Step 2 の 5 行の鎖: `Π_{j=1}^{M_col}A − Π_{j=1}^{M_col}B = q s`（`S` は準備で
`difference_of_real_powers_factors_through_difference` から取ったもの。人手の `M_col` が Lean の `r + 2`）。 -/
theorem trace_bases_power_difference_eq_mul_sinh (P : IsingParam) {r : ℕ} {S : ℝ}
    (hS : ∏ _j : Fin (r + 2), 2 * Real.exp (-P.K2) * Real.cosh P.K1
        - ∏ _j : Fin (r + 2), 2 * Real.exp P.K2 * Real.sinh P.K1
      = (2 * Real.exp (-P.K2) * Real.cosh P.K1 - 2 * Real.exp P.K2 * Real.sinh P.K1) * S) :
    ∏ _j : Fin (r + 2), 2 * Real.exp (-P.K2) * Real.cosh P.K1
        - ∏ _j : Fin (r + 2), 2 * Real.exp P.K2 * Real.sinh P.K1
      = (4 * Real.cosh P.K2 * Real.exp (-P.K2star) * S) * Real.sinh (zeroModeEnergy P / 2) :=
  calc ∏ _j : Fin (r + 2), 2 * Real.exp (-P.K2) * Real.cosh P.K1
        - ∏ _j : Fin (r + 2), 2 * Real.exp P.K2 * Real.sinh P.K1
      = (2 * Real.exp (-P.K2) * Real.cosh P.K1 - 2 * Real.exp P.K2 * Real.sinh P.K1) * S := hS
                                                        -- `S` の取り方（`A, B` の置き方も同じ式）
    _ = (4 * Real.cosh P.K2 * Real.exp (-P.K2star) * Real.sinh (zeroModeEnergy P / 2)) * S := by
        rw [difference_of_trace_bases_via_zero_mode_energy P]
                                                        -- `difference_of_trace_bases_via_zero_mode_energy`
    _ = (4 * Real.cosh P.K2 * Real.exp (-P.K2star) * S) * Real.sinh (zeroModeEnergy P / 2) := by
        ring                                            -- ℝ の乗法の交換律・結合律（`set_and_algebra_notation`）

/-! ## Step 3 -/

namespace HatFermiSetup

/-- 原文 Step 3 の 10 行の鎖: `(qs)_ℂ = ((2ĥϰ̂°)s)_ℂ`（人手の `M_col` が Lean の `r + 2`）。 -/
theorem traceDifferenceFactor_mul_sinh_ofReal_eq {r : ℕ} (F : HatFermiSetup (r + 2)) {S : ℝ}
    (hS : ∏ _j : Fin (r + 2), 2 * Real.exp (-F.P.K2) * Real.cosh F.P.K1
        - ∏ _j : Fin (r + 2), 2 * Real.exp F.P.K2 * Real.sinh F.P.K1
      = (2 * Real.exp (-F.P.K2) * Real.cosh F.P.K1 - 2 * Real.exp F.P.K2 * Real.sinh F.P.K1) * S) :
    (((4 * Real.cosh F.P.K2 * Real.exp (-F.P.K2star) * S) * Real.sinh (zeroModeEnergy F.P / 2) : ℝ) : ℂ)
      = (((2 * F.hatH * F.hatTraceFactorNonzero) * Real.sinh (zeroModeEnergy F.P / 2) : ℝ) : ℂ) :=
  calc (((4 * Real.cosh F.P.K2 * Real.exp (-F.P.K2star) * S) * Real.sinh (zeroModeEnergy F.P / 2) : ℝ) : ℂ)
      = ((∏ _j : Fin (r + 2), 2 * Real.exp (-F.P.K2) * Real.cosh F.P.K1
          - ∏ _j : Fin (r + 2), 2 * Real.exp F.P.K2 * Real.sinh F.P.K1 : ℝ) : ℂ) := by
        rw [trace_bases_power_difference_eq_mul_sinh F.P hS]
                                                        -- Step 2 を右辺から左辺へ
    _ = (((2 * Real.exp (-F.P.K2) * Real.cosh F.P.K1) ^ (r + 2)
          - (2 * Real.exp F.P.K2 * Real.sinh F.P.K1) ^ (r + 2) : ℝ) : ℂ) := by
        rw [Fin.prod_const, Fin.prod_const]             -- `trace_of_epsilon_V_minus` の記法 `x^n = Π_{j=1}^{n} x` を右辺から左辺へ、
                                                        -- 2 か所へ同時に（`A, B` の置き方の行も同じ式）
    _ = (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace :=
        (trace_of_epsilon_V_minus F.hM F.P.K1 F.P.K2).symm
                                                        -- `trace_of_epsilon_V_minus` を右辺から左辺へ
    _ = F.eta Finset.univ * ((F.hatTraceFactor : ℝ) : ℂ) :=
        F.trace_of_epsilon_V_minus_via_hat_eigenvalues  -- `trace_of_epsilon_V_minus_via_hat_eigenvalues`
    _ = ((F.hatH : ℝ) : ℂ) * ((F.hatTraceFactor : ℝ) : ℂ) := by
        rw [F.hatH_ofReal]                              -- `ĥ` の取り方 `ĥ_ℂ = η̂_{(1,…,1)}`
    _ = ((F.hatH * F.hatTraceFactor : ℝ) : ℂ) :=
        real_inclusion_mul _ _                          -- `real_inclusion_preserves_product`（`a → ĥ`、`b → ϰ̂`）
    _ = ((F.hatH * (F.hatTraceFactorNonzero * (2 * Real.sinh (zeroModeEnergy F.P / 2))) : ℝ) : ℂ) := by
        rw [(F.hat_varkappa_factorizes_through_zero_mode).1]
                                                        -- `hat_varkappa_factorizes_through_zero_mode` (1)
                                                        -- （`s` の置き方の行も同じ式）
    _ = (((2 * F.hatH * F.hatTraceFactorNonzero) * Real.sinh (zeroModeEnergy F.P / 2) : ℝ) : ℂ) := by
        congr 1; ring                                   -- ℝ の乗法の交換律・結合律（`set_and_algebra_notation`）

/-- 原文 Step 3 の残り: 鎖の両端に `inclusion_rr_to_cc_is_injective`（`a → qs`、`b → (2ĥϰ̂°)s`）を当てて
`qs = (2ĥϰ̂°)s`、Step 1 の `s ≠ 0` から 7 行の鎖で `q = 2ĥϰ̂°`。 -/
theorem traceDifferenceFactor_eq_two_hatH_mul {r : ℕ} (F : HatFermiSetup (r + 2))
    (h0 : zeroModeEnergy F.P ≠ 0) {S : ℝ}
    (hS : ∏ _j : Fin (r + 2), 2 * Real.exp (-F.P.K2) * Real.cosh F.P.K1
        - ∏ _j : Fin (r + 2), 2 * Real.exp F.P.K2 * Real.sinh F.P.K1
      = (2 * Real.exp (-F.P.K2) * Real.cosh F.P.K1 - 2 * Real.exp F.P.K2 * Real.sinh F.P.K1) * S) :
    4 * Real.cosh F.P.K2 * Real.exp (-F.P.K2star) * S = 2 * F.hatH * F.hatTraceFactorNonzero := by
  obtain ⟨q, hq⟩ : ∃ q : ℝ, q = 4 * Real.cosh F.P.K2 * Real.exp (-F.P.K2star) * S := ⟨_, rfl⟩
                                                        -- 準備の `q` の置き方
  obtain ⟨s, hs⟩ : ∃ s : ℝ, s = Real.sinh (zeroModeEnergy F.P / 2) := ⟨_, rfl⟩
                                                        -- 準備の `s` の置き方
  have hqs : q * s = (2 * F.hatH * F.hatTraceFactorNonzero) * s := by
    rw [hq, hs]
    exact inclusion_rr_to_cc_is_injective (F.traceDifferenceFactor_mul_sinh_ofReal_eq hS)
                                                        -- 鎖の両端に `inclusion_rr_to_cc_is_injective`
  have hs0 : s ≠ 0 := by rw [hs]; exact sinh_zeroModeEnergy_half_ne_zero F.P h0
                                                        -- Step 1 の `s ≠ 0`
  rw [← hq]
  calc q
      = q * 1 := (mul_one q).symm                       -- `1` は ℝ の乗法の単位元（`set_and_algebra_notation`）を右辺から左辺へ
    _ = q * (s * s⁻¹) := by rw [real_mul_inv_cancel s hs0]
                                                        -- `s` の乗法の逆元 `ss^{−1} = 1` を右辺から左辺へ
    _ = (q * s) * s⁻¹ := (mul_assoc _ _ _).symm         -- ℝ の乗法の結合律（`set_and_algebra_notation`）
    _ = ((2 * F.hatH * F.hatTraceFactorNonzero) * s) * s⁻¹ := by rw [hqs]
                                                        -- 直前の `qs = (2ĥϰ̂°)s`
    _ = (2 * F.hatH * F.hatTraceFactorNonzero) * (s * s⁻¹) := mul_assoc _ _ _
                                                        -- ℝ の乗法の結合律（`set_and_algebra_notation`）
    _ = (2 * F.hatH * F.hatTraceFactorNonzero) * 1 := by rw [real_mul_inv_cancel s hs0]
                                                        -- `s` の乗法の逆元 `ss^{−1} = 1`
    _ = 2 * F.hatH * F.hatTraceFactorNonzero := mul_one _
                                                        -- `1` は ℝ の乗法の単位元（`set_and_algebra_notation`）

/-! ## Step 4 -/

/-- 原文 Step 4（主張 (1)）: `e(0) ≠ 0` なら `η̂_{(1,…,1)} = 1_ℂ`（人手の `M_col` が Lean の `r + 2`）。 -/
theorem eta_univ_eq_one_of_zeroModeEnergy_ne_zero {r : ℕ} (F : HatFermiSetup (r + 2))
    (h0 : zeroModeEnergy F.P ≠ 0) : F.eta Finset.univ = 1 := by
  -- 準備の `A > 0`・`B > 0` と、`difference_of_real_powers_factors_through_difference`（`a → A, b → B, m → M_col`）で `S > 0` を取る
  obtain ⟨S, hSpos, hS⟩ :=
    difference_of_real_powers_factors_through_difference _ _ (traceBaseCosh_pos F.P) (traceBaseSinh_pos F.P) (r + 1)
  -- 準備の `q > 0`
  have hqpos := traceDifferenceFactor_pos F.P hSpos
  -- Step 3 の `q = 2ĥϰ̂°`
  have hq := F.traceDifferenceFactor_eq_two_hatH_mul h0 hS
  -- 準備の `ϰ̂° > 0`（`hat_varkappa_factorizes_through_zero_mode` (2)）
  have hk : F.hatTraceFactorNonzero > 0 := (F.hat_varkappa_factorizes_through_zero_mode).2
  rcases F.hatH_mem with h1 | hm1                       -- 準備の `ĥ ∈ {1,−1}`
  · -- `ĥ = 1` なら `η̂_{(1,…,1)} = ĥ_ℂ = 1_ℂ`
    rw [← F.hatH_ofReal, h1, Complex.ofReal_one]
  · -- `ĥ = −1` と仮定すると `q < 0` となって `q > 0` に反する
    exfalso
    have h2k : 2 * F.hatTraceFactorNonzero > 0 :=
      real_product_of_positives_is_positive _ _ real_zero_less_than_two hk
                                                        -- 2 本目の鎖: `0 < 2`（`real_zero_less_than_two`）と `ϰ̂° > 0` に、
                                                        -- ℝ で正の数どうしの積は正（`set_and_algebra_notation`）を当てる
    have hneg : 4 * Real.cosh F.P.K2 * Real.exp (-F.P.K2star) * S < 0 :=
      calc 4 * Real.cosh F.P.K2 * Real.exp (-F.P.K2star) * S
          = 2 * F.hatH * F.hatTraceFactorNonzero := hq   -- Step 3
        _ = 2 * (-1) * F.hatTraceFactorNonzero := by rw [hm1]  -- 仮定 `ĥ = −1`
        _ = (-1) * (2 * F.hatTraceFactorNonzero) := by ring
                                                        -- ℝ の乗法の交換律・結合律（`set_and_algebra_notation`）
        _ = -(2 * F.hatTraceFactorNonzero) := real_minus_one_times_is_negation _
                                                        -- `real_minus_one_times_is_negation`（`a → 2ϰ̂°`）
        _ < 0 := real_negation_of_positive_is_negative _ h2k
                                                        -- `real_negation_of_positive_is_negative`（`a → 2ϰ̂°`）に `2ϰ̂° > 0` を当てる
    exact real_less_than_is_asymmetric 0 _ hqpos hneg   -- `real_less_than_is_asymmetric`（`a → 0, b → q`）の「`q < 0` は成り立たない」に反する

/-! ## Step 5・Step 6（(1) の結論 `η̂_{(1,…,1)} = 1` を仮定 `heta` で受け取る） -/

/-- 原文 Step 5 の 3 行の鎖（主張 (2)）: `η̂_ϵ = (−1)^{M_col−|ϵ|}`。 -/
theorem eta_eq_neg_one_pow_of_eta_univ (F : HatFermiSetup M) (heta : F.eta Finset.univ = 1)
    (T : Finset (HatIdx M)) : F.eta T = (-1 : ℂ) ^ (M - T.card) :=
  calc F.eta T
      = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) := F.eta_eq_eta_univ_mul T
                                                        -- `epsilon_eigenvalue_on_hat_Q` (3)
    _ = 1 * (-1 : ℂ) ^ (M - T.card) := by rw [heta]      -- (1)
    _ = (-1 : ℂ) ^ (M - T.card) := complex_numbers_form_a_field_one_mul _
                                                        -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）

/-- 原文 Step 6（主張 (3)）: `im Q̂_ϵ ⊆ 𝓕^{(−)} ⟺ (−1)^{M_col−|ϵ|} = −1`、`im Q̂_ϵ ⊆ 𝓕^{(+)} ⟺ (−1)^{M_col−|ϵ|} = +1`。 -/
theorem image_sector_iff_neg_one_pow_of_eta_univ (F : HatFermiSetup M) (heta : F.eta Finset.univ = 1)
    (T : Finset (HatIdx M)) :
    ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le ↔ (-1 : ℂ) ^ (M - T.card) = -1) ∧
    ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ evenEigenvectors M F.one_le ↔ (-1 : ℂ) ^ (M - T.card) = 1) := by
  rw [← F.eta_eq_neg_one_pow_of_eta_univ heta T]        -- (2) で右辺を `η̂_ϵ` に戻す
  exact F.hat_Q_image_sector_by_eta T                   -- `hat_Q_image_sector_by_eta` (1)(2)

/-! ## 主張 -/

/-- **本文 `selection_rule_of_V_minus_off_critical_point`**（`K_1, K_2 > 0` は `IsingParam`、`M_col ≥ 2` は `HatFermiSetup` が持つ。
`e(0) ≠ 0`）: (1) `η̂_{(1,…,1)} = +1`、(2) `η̂_ϵ = (−1)^{M_col−|ϵ|}`、
(3) `im Q̂_ϵ ⊆ 𝓕^{(−)} ⟺ (−1)^{M_col−|ϵ|} = −1`、`im Q̂_ϵ ⊆ 𝓕^{(+)} ⟺ (−1)^{M_col−|ϵ|} = +1`。
`M_col = r + 2` の (1) は Step 1〜4（`eta_univ_eq_one_of_zeroModeEnergy_ne_zero`）、`M_col = 0, 1` は `HatFermiSetup` の
`M_col ≥ 2`（`F.hM`）に反する。 -/
theorem selection_rule_of_V_minus_off_critical_point (F : HatFermiSetup M)
    (h0 : zeroModeEnergy F.P ≠ 0) :
    F.eta Finset.univ = 1
    ∧ (∀ T : Finset (HatIdx M), F.eta T = (-1 : ℂ) ^ (M - T.card))
    ∧ (∀ T : Finset (HatIdx M),
        ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le
          ↔ (-1 : ℂ) ^ (M - T.card) = -1) ∧
        ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ evenEigenvectors M F.one_le
          ↔ (-1 : ℂ) ^ (M - T.card) = 1)) := by
  have heta : F.eta Finset.univ = 1 := by
    match M, F with
    | 0, F => exact absurd F.hM (by omega)
    | 1, F => exact absurd F.hM (by omega)
    | r + 2, F => exact F.eta_univ_eq_one_of_zeroModeEnergy_ne_zero h0
  exact ⟨heta, fun T => F.eta_eq_neg_one_pow_of_eta_univ heta T,
    fun T => F.image_sector_iff_neg_one_pow_of_eta_univ heta T⟩

end HatFermiSetup

end Ising2D
