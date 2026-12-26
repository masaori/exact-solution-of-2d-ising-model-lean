/-
# `ϰ̂` から零モードの因子 `2 sinh(e(0)/2)` を分ける（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_hat_varkappa_factorizes_through_zero_mode`、
ラベル **`hat_varkappa_factorizes_through_zero_mode`**）

`ϰ̂` は `def_hat_varkappa` の具体版 `HatFermiSetup.hatTraceFactor`、`ε̂_μ` は `hatEpsilon F.P M μ`、
`e(0)` は `zeroModeEnergy F.P`、`γ(θ_μ)` は `gammaFn F.P (thetaInteger M μ)` である。人手の `M_col` は Lean の `r + 2` で、
人手の `μ ∈ 𝓜̂° = {1,…,M_col−1}` は写像の像 `finIndexToZZ (M_col − 1) j`（`j : Fin (M_col − 1)`。`ϰ̂` の積の側では
`hatIdxOfFin (Fin.castSucc j)` と同じ整数）、零モード `μ = M_col` は `hatIdxOfFin (Fin.last _)` である。
必要十分版は置かない（(+) の側の `trace_of_epsilon_V_plus_via_check_eigenvalues` の Step 6 と同じく、効くのは引いた主張と
ℝ の計算規則だけで、鎖に固有の取り払える構造が無い）。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 主張の `ϰ̂°` の置き方 | `HatFermiSetup.hatTraceFactorNonzero` |
| `def_hat_epsilon` の二つの場合を `ϰ̂` の積の添字で読む段（`μ ∈ 𝓜̂°` と `μ = M_col`） | `HatFermiSetup.hatIdxOfFin_castSucc_val`・`HatFermiSetup.nonzeroIndex_of_castSucc`・`HatFermiSetup.hatIdxOfFin_last_val`（運ぶ段） |
| (1) の 6 行の鎖 | `HatFermiSetup.hatTraceFactor_eq_mul_zero_mode_step1` |
| (2) の 5 本の鎖 | `HatFermiSetup.gammaFn_thetaInteger_half_pos`・`sinh_gammaFn_thetaInteger_half_pos`・`two_sinh_gammaFn_thetaInteger_half_pos`・`prod_two_sinh_gammaFn_thetaInteger_half_pos`・`hatTraceFactorNonzero_pos_step2` |
| 主張の全部（`M_col` を一般に取る形） | `HatFermiSetup.hat_varkappa_factorizes_through_zero_mode`（主の宣言） |
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimTraceOfEpsilonVMinusViaHatEigenvalues

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ}

/-- **本文 `def_hat_varkappa_circ`** の
`ϰ̂° := (2 sinh 2K_2)^{M_col/2} Π_{μ=1}^{M_col−1} 2 sinh(γ(θ_μ)/2) ∈ ℝ`（`μ` は写像の像 `finIndexToZZ (M_col − 1) j`）。 -/
noncomputable def hatTraceFactorNonzero (F : HatFermiSetup M) : ℝ :=
  (2 * Real.sinh (2 * F.P.K2)) ^ ((M : ℝ) / 2)
    * ∏ j : Fin (M - 1), 2 * Real.sinh (gammaFn F.P (thetaInteger M (finIndexToZZ (M - 1) j)) / 2)

/-- 運ぶ段: `ϰ̂` の積の添字 `hatIdxOfFin (Fin.castSucc j)` の整数は、`ϰ̂°` の積の添字 `finIndexToZZ (M_col − 1) j` と同じ
（どちらも `j + 1`）。人手の行は無い。 -/
theorem hatIdxOfFin_castSucc_val {r : ℕ} (j : Fin (r + 1)) :
    (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1 = finIndexToZZ (r + 1) j := rfl

/-- 運ぶ段: `finIndexToZZ (M_col − 1) j ∈ 𝓜̂° = {1,…,M_col−1}`（`def_index_set_from_one_to_n` の値の範囲）。人手の行は無い。 -/
theorem nonzeroIndex_of_castSucc {r : ℕ} (j : Fin (r + 1)) :
    IntegerMomentumNonzeroIndex (r + 2) (finIndexToZZ (r + 1) j) := by
  have h := (finIndexToZZ_bijective_onto_index_set (r + 1)).2.1 j
  rw [inclusionNNtoZZ_eq_natCast] at h
  refine ⟨h.1, ?_⟩
  have h2 := h.2
  push_cast at h2 ⊢
  omega

/-- 運ぶ段: 零モードの添字 `hatIdxOfFin (Fin.last _)` の整数は `M_col`（`def_index_set_from_one_to_n`）。人手の行は無い。 -/
theorem hatIdxOfFin_last_val (r : ℕ) :
    (hatIdxOfFin (Fin.last (r + 1)) : HatIdx (r + 2)).1 = ((r + 2 : ℕ) : ℤ) := by
  change finIndexToZZ (r + 2) (Fin.last (r + 1)) = ((r + 2 : ℕ) : ℤ)
  unfold finIndexToZZ
  rw [inclusionNNtoZZ_eq_natCast, Fin.val_last]
  push_cast
  ring

/-! ## (1) -/

/-- 原文 (1) の 6 行の鎖:
`ϰ̂ = PΠ_{μ=1}^{M_col}2sinh(ε̂_μ/2) = P((Π_{μ=1}^{M_col−1}2sinh(ε̂_μ/2))·2sinh(ε̂_{M_col}/2))
= P((Π_{μ=1}^{M_col−1}2sinh(γ(θ_μ)/2))·2sinh(ε̂_{M_col}/2)) = P((Π_{μ=1}^{M_col−1}2sinh(γ(θ_μ)/2))·2sinh(e(0)/2))
= (PΠ_{μ=1}^{M_col−1}2sinh(γ(θ_μ)/2))·2sinh(e(0)/2) = ϰ̂°·2sinh(e(0)/2)`
（`P = (2 sinh 2K_2)^{M_col/2}`。人手の `M_col` が Lean の `r + 2`）。 -/
theorem hatTraceFactor_eq_mul_zero_mode_step1 {r : ℕ} (F : HatFermiSetup (r + 2)) :
    F.hatTraceFactor = F.hatTraceFactorNonzero * (2 * Real.sinh (zeroModeEnergy F.P / 2)) :=
  calc F.hatTraceFactor
      = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ∏ j : Fin (r + 2), 2 * Real.sinh (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2) :=
        rfl                                                     -- `def_hat_varkappa` の `ϰ̂` と `P` の置き方
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ((∏ j : Fin (r + 1), 2 * Real.sinh (hatEpsilon F.P (r + 2) (hatIdxOfFin (Fin.castSucc j)).1 / 2))
            * (2 * Real.sinh (hatEpsilon F.P (r + 2) (hatIdxOfFin (Fin.last (r + 1))).1 / 2))) := by
        rw [Fin.prod_univ_castSucc]                     -- `def_finite_product_of_real_numbers` の帰納の段（`m → M_col − 1`）
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ((∏ j : Fin (r + 1), 2 * Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2))
            * (2 * Real.sinh (hatEpsilon F.P (r + 2) (hatIdxOfFin (Fin.last (r + 1))).1 / 2))) := by
        congr 2
        refine Finset.prod_congr rfl fun j _ => ?_
        rw [hatIdxOfFin_castSucc_val, hatEpsilon_of_nonzero F.P (nonzeroIndex_of_castSucc j)]
                                                        -- `def_hat_epsilon` の `μ ∈ 𝓜̂°` の場合を各因子へ同時に
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ((∏ j : Fin (r + 1), 2 * Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2))
            * (2 * Real.sinh (zeroModeEnergy F.P / 2))) := by
        rw [hatIdxOfFin_last_val, hatEpsilon_zero_mode]  -- `def_hat_epsilon` の `μ = M_col` の場合
    _ = ((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ∏ j : Fin (r + 1), 2 * Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2))
            * (2 * Real.sinh (zeroModeEnergy F.P / 2)) :=
        (mul_assoc _ _ _).symm                          -- ℝ の乗法の結合律（`set_and_algebra_notation`）
    _ = F.hatTraceFactorNonzero * (2 * Real.sinh (zeroModeEnergy F.P / 2)) := rfl
                                                        -- `ϰ̂°` と `P` の置き方

/-! ## (2) -/

/-- 原文 (2) の 1 本目の鎖: `γ(θ_μ)/2 = γ(θ_μ)·2^{−1} > 0`（`μ ∈ 𝓜̂°` は写像の像 `finIndexToZZ (M_col − 1) j`。
`γ(θ_μ) > 0` は `gamma_theta_integer_momentum_positive`。`2 ≠ 0` は `real_two_is_nonzero`、`0 < 2^{−1}` は
`real_inverse_of_positive_is_positive`（`a → 2`）に `real_zero_less_than_two` を当てたもの）。 -/
theorem gammaFn_thetaInteger_half_pos {r : ℕ} (F : HatFermiSetup (r + 2)) (j : Fin (r + 1)) :
    gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2 > 0 :=
  have hγ : 0 < gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) :=
    gammaFn_thetaInteger_pos F.P (r + 2) F.hM _ (nonzeroIndex_of_castSucc j)
                                                        -- 準備: `gamma_theta_integer_momentum_positive`
  have h2 : (2 : ℝ) ≠ 0 := real_two_is_nonzero         -- 準備: `real_two_is_nonzero`
  have h2inv : (0 : ℝ) < 2⁻¹ :=
    real_inverse_of_positive_is_positive 2 real_zero_less_than_two
                                                        -- 準備: `real_inverse_of_positive_is_positive`（`a → 2`）
  calc gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2
      = gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) * 2⁻¹ := real_div_eq_mul_inv _ _ h2
                                                        -- `def_real_quotient`（`y → γ(θ_μ)`、`z → 2`）
    _ > 0 := real_product_of_positives_is_positive _ _ hγ h2inv
                                                        -- ℝ で正の数どうしの積は正（`set_and_algebra_notation`）に、
                                                        -- `γ(θ_μ) > 0` と `0 < 2^{−1}` を当てる

/-- 原文 (2) の 2 本目の鎖: `sinh(γ(θ_μ)/2) > 0`。 -/
theorem sinh_gammaFn_thetaInteger_half_pos {r : ℕ} (F : HatFermiSetup (r + 2)) (j : Fin (r + 1)) :
    Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2) > 0 :=
  (cosh_sinh_basic_properties_3 (F.gammaFn_thetaInteger_half_pos j)).2
                                                        -- `cosh_sinh_basic_properties` (3) の `sinh x > 0`（`x → γ(θ_μ)/2`）に上の鎖を当てる

/-- 原文 (2) の 3 本目の鎖: `2 sinh(γ(θ_μ)/2) > 0`。 -/
theorem two_sinh_gammaFn_thetaInteger_half_pos {r : ℕ} (F : HatFermiSetup (r + 2)) (j : Fin (r + 1)) :
    2 * Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2) > 0 :=
  real_product_of_positives_is_positive _ _ real_zero_less_than_two (F.sinh_gammaFn_thetaInteger_half_pos j)
                                                        -- ℝ で正の数どうしの積は正（`set_and_algebra_notation`）に、
                                                        -- `real_zero_less_than_two` の `0 < 2` と直前の鎖を当てる

/-- 原文 (2) の 4 本目の鎖: `Π_{μ=1}^{M_col−1} 2 sinh(γ(θ_μ)/2) > 0`（人手の `M_col − 1` が Lean の `r + 1`）。 -/
theorem prod_two_sinh_gammaFn_thetaInteger_half_pos {r : ℕ} (F : HatFermiSetup (r + 2)) :
    ∏ j : Fin (r + 1), 2 * Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2) > 0 :=
  finite_product_of_positive_reals_is_positive r _ (fun j => F.two_sinh_gammaFn_thetaInteger_half_pos j)
                                                        -- `finite_product_of_positive_reals_is_positive`
                                                        -- （`m → M_col − 1`、`j → μ`、`r_μ → 2sinh(γ(θ_μ)/2)`）に、直前の各 `μ` の鎖を当てる

/-- 原文 (2) の 5 本目の鎖: `ϰ̂° = (2 sinh 2K_2)^{M_col/2} Π_{μ=1}^{M_col−1} 2 sinh(γ(θ_μ)/2) > 0`
（`def_second_transfer_matrix_prefactor` の `(2 sinh 2K_2)^{M_col/2} ∈ ℝ_{>0}` は、底の正値性
`secondTransferPrefactor_base_pos` と実数の冪の正値性 `Real.rpow_pos_of_pos`）。 -/
theorem hatTraceFactorNonzero_pos_step2 {r : ℕ} (F : HatFermiSetup (r + 2)) :
    F.hatTraceFactorNonzero > 0 :=
  have hP : 0 < (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) :=
    Real.rpow_pos_of_pos (secondTransferPrefactor_base_pos F.P.K2_pos) _
                                                        -- `def_second_transfer_matrix_prefactor` の `(2 sinh 2K_2)^{M_col/2} ∈ ℝ_{>0}`
  calc F.hatTraceFactorNonzero
      = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ∏ j : Fin (r + 1), 2 * Real.sinh (gammaFn F.P (thetaInteger (r + 2) (finIndexToZZ (r + 1) j)) / 2) := rfl
                                                        -- `ϰ̂°` の置き方
    _ > 0 := real_product_of_positives_is_positive _ _ hP F.prod_two_sinh_gammaFn_thetaInteger_half_pos
                                                        -- ℝ で正の数どうしの積は正（`set_and_algebra_notation`）に、
                                                        -- `(2 sinh 2K_2)^{M_col/2} > 0` と直前の鎖を当てる

/-- **本文 `hat_varkappa_factorizes_through_zero_mode`**: (1) `ϰ̂ = ϰ̂°·2 sinh(e(0)/2)`、(2) `ϰ̂° > 0`（`M_col ≥ 2`。
`M_col` を一般に取る形）。`M_col = r + 2` は (1) の鎖 `hatTraceFactor_eq_mul_zero_mode_step1` と (2) の鎖
`hatTraceFactorNonzero_pos_step2` で、`M_col = 0, 1` は `HatFermiSetup` の `M_col ≥ 2`（`F.hM`）に反する。 -/
theorem hat_varkappa_factorizes_through_zero_mode (F : HatFermiSetup M) :
    F.hatTraceFactor = F.hatTraceFactorNonzero * (2 * Real.sinh (zeroModeEnergy F.P / 2))
      ∧ F.hatTraceFactorNonzero > 0 := by
  match M, F with
  | 0, F => exact absurd F.hM (by omega)
  | 1, F => exact absurd F.hM (by omega)
  | r + 2, F => exact ⟨F.hatTraceFactor_eq_mul_zero_mode_step1, F.hatTraceFactorNonzero_pos_step2⟩

end HatFermiSetup

end Ising2D
