/-
# `ψ̂` の反交換関係（整数運動量。**具体版**）

対応する人手証明のラベル: `anticommutator_of_hat_psi`
（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts` の
`minus_sector_claim_anticommutator_of_hat_psi`）

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備（記号 `t`・`ρ_λ`・`b_λ`・`d_λ = t b_λ`・`u^∓_λ`・`h`） | `hatPsiCarT`・`hatPsiCarRho`・`hatPsiCarB`・`hatPsiCarUMinus`・`hatPsiCarUPlus`・`hatPsiCarH` |
| 準備（`t ≠ 0_ℂ`。`diagonalization_of_A_theta_zero_mode_signed` の証明の準備の `t`） | `hatPsiCar_t_ne_zero` |
| 準備（`ψ̂_λ^† = u^-_λ Ẑ_λ + h Ŷ_λ`、`ψ̂_λ = u^+_λ Ẑ_λ + h Ŷ_λ`） | `hatPsiCar_hatPsiDag_eq`・`hatPsiCar_hatPsi_eq` |
| 準備 1（`[Ŷ_μ, Ẑ_ν]₊ = O`） | `hatPsiCar_acomm_Y_Z` |
| 準備 2（係数を残した展開） | `hatPsiCar_acomm_lincomb` |
| 準備 3（`ν ≠ μ̄` の場合） | `hatPsiCar_prep3` |
| 準備 4（`ℂ` の符号と逆元の規則） | 演算律の章の内容なので、各行で mathlib の同じ内容の補題（`mul_neg`・`neg_mul`・`neg_neg`・`mul_inv`・`inv_neg` など）を引く |
| 準備 5 場合 (a)（`μ ∈ 𝓜̂°`） | `hatPsiCar_prep5_nonzero`（`r_ν = r_μ`・`b_μ b_ν = -(ρρ)` は `hatPsiCar_r_conj`・`hatPsiCar_b_mul_b_conj`） |
| 準備 5 の `t t = 4_ℂ (M_col)_ℂ`・`h h = (t t)^{-1}` | `hatPsiCar_t_mul_t`・`hatPsiCar_h_mul_h` |
| 準備 5 場合 (b)（`μ = M_col`） | `hatPsiCar_prep5_zero_mode` |
| 準備 5 の最後の三つの等式 | `hatPsiCar_prep5_sums` |
| 第 1 式・第 3 式・第 2 式 | `anticommutator_of_hat_psi` の三つの成分 |

## 記号の読み

* `δ_{ν, μ̄}` は `if ν = integerMomentumConjugateIndex M μ then 1 else 0`、`ω := (2_ℂ (M_col)_ℂ) δ` は
  `2 * (M : ℂ) * δ`（`anticommutator_of_hat_Z_Y` の具体版 `acomm_integerHatZ_integerHatZ_of_mem` の右辺の係数と同じ形）。
* `s = √(M_col)_ℝ` は `Real.sqrt (M : ℝ)`、`σ = s_ℂ`、`t = 2_ℂ σ`。商 `z/w` は `z w^{-1}`（`def_complex_quotient`）なので、
  `def_hat_fermi` の具体版の分数の係数を `div_eq_mul_inv` で積の形 `u^∓_λ`・`h` に読む。
* `r_λ > 0` と分母が `ℂ^×` に属することは、本文どおり `def_hat_fermi` の具体版（`hatFermi_r_pos` など）から取る。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatFermi
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimAnticommutatorOfHatZY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimPeriodicityOfHatFermi
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorViaAnticommutators
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct

namespace Ising2D

/-! ## 準備（記号と読み方） -/

/-- 本文の準備の `t := 2_ℂ σ`（`σ := s_ℂ`、`s := √(M_col)_ℝ`）。 -/
noncomputable def hatPsiCarT (M : ℕ) : ℂ := (2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)

/-- 本文の準備の `ρ_λ := (r_λ)_ℂ`（`r_λ := |a_λ|`、`a_λ := γ_2(θ_λ)`）。 -/
noncomputable def hatPsiCarRho (K : IsingConst) (M : ℕ) (lam : ℤ) : ℂ :=
  ((absGamma2 K (thetaInteger M lam) : ℝ) : ℂ)

/-- 本文の準備の `b_λ := γ_2(-θ_λ)`。 -/
noncomputable def hatPsiCarB (K : IsingConst) (M : ℕ) (lam : ℤ) : ℂ :=
  gamma2 K (-thetaInteger M lam)

/-- 本文の準備の `u^-_λ`: `λ ∈ 𝓜̂°` で `(-ρ_λ) d_λ^{-1}`（`d_λ := t b_λ`）、`λ = M_col` で `i t^{-1}`。 -/
noncomputable def hatPsiCarUMinus (K : IsingConst) (M : ℕ) (lam : ℤ) : ℂ :=
  if lam = (M : ℤ) then Complex.I * (hatPsiCarT M)⁻¹
  else (-hatPsiCarRho K M lam) * (hatPsiCarT M * hatPsiCarB K M lam)⁻¹

/-- 本文の準備の `u^+_λ`: `λ ∈ 𝓜̂°` で `ρ_λ d_λ^{-1}`、`λ = M_col` で `(-i) t^{-1}`。 -/
noncomputable def hatPsiCarUPlus (K : IsingConst) (M : ℕ) (lam : ℤ) : ℂ :=
  if lam = (M : ℤ) then (-Complex.I) * (hatPsiCarT M)⁻¹
  else hatPsiCarRho K M lam * (hatPsiCarT M * hatPsiCarB K M lam)⁻¹

/-- 本文の準備の `h := 1_ℂ t^{-1}`。 -/
noncomputable def hatPsiCarH (M : ℕ) : ℂ := 1 * (hatPsiCarT M)⁻¹

/-- 本文の準備の `t ≠ 0_ℂ`（`diagonalization_of_A_theta_zero_mode_signed` の証明の準備の `t` と同じ元）。
その主張の `P_0 R_0 = I_2` の `(2,2)` 成分 `t^{-1} σ + t^{-1} σ = 1_ℂ` から、`t = 0_ℂ` なら `0_ℂ = 1_ℂ` となる。 -/
theorem hatPsiCar_t_ne_zero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) : hatPsiCarT M ≠ 0 := by
  have hPR := (diagonalization_A_zero_mode_signed P M hM).1   -- (∵ diagonalization_of_A_theta_zero_mode_signed の P_0 R_0 = I_2)
  have hR : zeroModeSignedR M =
      !![-Complex.I * ((Real.sqrt (M : ℝ) : ℝ) : ℂ), ((Real.sqrt (M : ℝ) : ℝ) : ℂ);
         Complex.I * ((Real.sqrt (M : ℝ) : ℝ) : ℂ), ((Real.sqrt (M : ℝ) : ℝ) : ℂ)] := rfl
  rw [hatPmat_zero_mode_entries, hR] at hPR
  have h11 := congrFun (congrFun hPR 1) 1
  simp only [Matrix.mul_apply, Fin.sum_univ_two, Matrix.of_apply, Matrix.cons_val_one,
    Matrix.cons_val_zero, Matrix.one_apply_eq] at h11
  intro ht
  rw [hatPsiCarT] at ht
  simp only [ht, inv_zero, zero_mul, add_zero] at h11
  exact zero_ne_one h11

/-- 本文の準備: `λ ∈ 𝓜̂` について `ψ̂_λ^† = u^-_λ Ẑ_λ + h Ŷ_λ`（∵ `def_hat_fermi`）。 -/
theorem hatPsiCar_hatPsiDag_eq (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {lam : ℤ}
    (hlam : IntegerMomentumIndex M lam) :
    hatPsiDag P.const M lam
      = hatPsiCarUMinus P.const M lam • integerHatZ M lam + hatPsiCarH M • integerHatY M lam := by
  by_cases h : lam = (M : ℤ)
  · subst h
    rw [hatPsiDag_zero_mode, hatPsiCarUMinus, if_pos rfl, hatPsiCarH, div_eq_mul_inv, div_eq_mul_inv]
    rfl
  · have hlam' : IntegerMomentumNonzeroIndex M lam := ⟨hlam.1, by have := hlam.2; omega⟩
    rw [hatPsiDag_of_nonzero P hM hlam', hatPsiCarUMinus, if_neg h, hatPsiCarH,
      div_eq_mul_inv, div_eq_mul_inv]
    rfl

/-- 本文の準備: `λ ∈ 𝓜̂` について `ψ̂_λ = u^+_λ Ẑ_λ + h Ŷ_λ`（∵ `def_hat_fermi`）。 -/
theorem hatPsiCar_hatPsi_eq (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {lam : ℤ}
    (hlam : IntegerMomentumIndex M lam) :
    hatPsi P.const M lam
      = hatPsiCarUPlus P.const M lam • integerHatZ M lam + hatPsiCarH M • integerHatY M lam := by
  by_cases h : lam = (M : ℤ)
  · subst h
    rw [hatPsi_zero_mode, hatPsiCarUPlus, if_pos rfl, hatPsiCarH, div_eq_mul_inv, div_eq_mul_inv]
    rfl
  · have hlam' : IntegerMomentumNonzeroIndex M lam := ⟨hlam.1, by have := hlam.2; omega⟩
    rw [hatPsi_of_nonzero P hM hlam', hatPsiCarUPlus, if_neg h, hatPsiCarH,
      div_eq_mul_inv, div_eq_mul_inv]
    rfl

/-! ## 準備 1・準備 2 -/

/-- 本文の準備 1: `[Ŷ_μ, Ẑ_ν]₊ = O`。 -/
theorem hatPsiCar_acomm_Y_Z {M : ℕ} (μ ν : ℤ) :
    acomm (integerHatY M μ) (integerHatZ M ν) = 0 :=
  calc acomm (integerHatY M μ) (integerHatZ M ν)
      = integerHatY M μ * integerHatZ M ν + integerHatZ M ν * integerHatY M μ := acomm_def _ _
                                                      -- (∵ def_matrix_anticommutator)
    _ = integerHatZ M ν * integerHatY M μ + integerHatY M μ * integerHatZ M ν := add_comm_tensorPow _ _
                                                      -- (∵ matrix_sum_is_commutative)
    _ = acomm (integerHatZ M ν) (integerHatY M μ) := (acomm_def _ _).symm
                                                      -- (∵ def_matrix_anticommutator)
    _ = 0 := acomm_integerHatZ_integerHatY ν μ        -- (∵ anticommutator_of_hat_Z_Y の第 2 式を添字の組 (ν, μ) で)

/-- 本文の準備 2: `μ, ν ∈ 𝓜̂`、`u, u' ∈ ℂ` について
`[u Ẑ_μ + h Ŷ_μ, u' Ẑ_ν + h Ŷ_ν]₊ = ((u u' + h h) ω) I`（`ω = 2_ℂ (M_col)_ℂ δ_{ν, μ̄}`）。 -/
theorem hatPsiCar_acomm_lincomb {M : ℕ} (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) (u u' h : ℂ) :
    acomm (u • integerHatZ M μ + h • integerHatY M μ) (u' • integerHatZ M ν + h • integerHatY M ν)
      = ((u * u' + h * h)
          * (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)))
          • (1 : TensorPow M) := by
  set ω : ℂ := 2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0) with hω
  calc acomm (u • integerHatZ M μ + h • integerHatY M μ) (u' • integerHatZ M ν + h • integerHatY M ν)
      = acomm (∑ j : Fin 2, ![u, h] j • ![integerHatZ M μ, integerHatY M μ] j)
          (∑ k : Fin 2, ![u', h] k • ![integerHatZ M ν, integerHatY M ν] k) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- (∵ def_finite_sum_of_matrices を 2 箇所へ同時適用)
    _ = ∑ j : Fin 2, ∑ k : Fin 2, (![u, h] j * ![u', h] k)
          • acomm (![integerHatZ M μ, integerHatY M μ] j) (![integerHatZ M ν, integerHatY M ν] k) :=
        acomm_sum_smul _ _ _ _        -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = 2))
    _ = ((u * u') • acomm (integerHatZ M μ) (integerHatZ M ν)
            + (u * h) • acomm (integerHatZ M μ) (integerHatY M ν))
          + ((h * u') • acomm (integerHatY M μ) (integerHatZ M ν)
            + (h * h) • acomm (integerHatY M μ) (integerHatY M ν)) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- (∵ def_finite_sum_of_matrices を内側の 2 つと外側の 1 つへ同時適用)
    _ = ((u * u') • (ω • (1 : TensorPow M)) + (u * h) • (0 : TensorPow M))
          + ((h * u') • acomm (integerHatY M μ) (integerHatZ M ν)
            + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [acomm_integerHatZ_integerHatZ_of_mem hM hμ hν, acomm_integerHatZ_integerHatY μ ν,
          acomm_integerHatY_integerHatY_of_mem hM hμ hν]
                                      -- (∵ anticommutator_of_hat_Z_Y を 3 箇所へ同時適用)
    _ = ((u * u') • (ω • (1 : TensorPow M)) + (u * h) • (0 : TensorPow M))
          + ((h * u') • (0 : TensorPow M) + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [hatPsiCar_acomm_Y_Z μ ν]  -- (∵ 準備 1)
    _ = ((u * u') • (ω • (1 : TensorPow M)) + 0) + (0 + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [smul_zero, smul_zero]     -- (∵ scalar_multiple_of_zero_matrix を 2 箇所へ同時適用)
    _ = (u * u') • (ω • (1 : TensorPow M)) + (0 + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [matrix_add_zero_matrix_tensorPow]        -- (∵ matrix_plus_zero_matrix)
    _ = (u * u') • (ω • (1 : TensorPow M)) + (h * h) • (ω • (1 : TensorPow M)) := by
        rw [zero_matrix_plus_matrix_tensorPow]       -- (∵ zero_matrix_plus_matrix)
    _ = ((u * u') * ω) • (1 : TensorPow M) + ((h * h) * ω) • (1 : TensorPow M) := by
        rw [scalar_multiple_is_associative_tensorPow, scalar_multiple_is_associative_tensorPow]
                                      -- (∵ scalar_multiple_is_associative を 2 箇所へ同時適用)
    _ = (∑ j : Fin 2, ![(u * u') * ω, (h * h) * ω] j • (1 : TensorPow M)) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- (∵ def_finite_sum_of_matrices (r = 2))
    _ = (∑ j : Fin 2, ![(u * u') * ω, (h * h) * ω] j) • (1 : TensorPow M) :=
        finite_sum_smul_one_tensorPow 1 _ _
                                      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix (r = 2))
    _ = ((u * u') * ω + (h * h) * ω) • (1 : TensorPow M) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- (∵ def_finite_sum_of_complex_numbers)
    _ = ((u * u' + h * h) * ω) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_add_mul]                  -- (∵ ℂ の分配法則。complex_numbers_form_a_field)

/-! ## 準備 3 -/

/-- 本文の準備 3: `ν ≠ μ̄` なら `δ = 0_ℂ` で、`w ∈ ℂ` について `(w ω) I = O`、`δ I = O`。 -/
theorem hatPsiCar_prep3 {M : ℕ} {μ ν : ℤ} (h : ¬ ν = integerMomentumConjugateIndex M μ) (w : ℂ) :
    (w * (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)))
        • (1 : TensorPow M) = 0
      ∧ (if ν = integerMomentumConjugateIndex M μ then (1 : ℂ) else 0) • (1 : TensorPow M) = 0 := by
  rw [if_neg h]                       -- (∵ def_kronecker_delta: δ = 0_ℂ)
  constructor
  · calc (w * (2 * (M : ℂ) * 0)) • (1 : TensorPow M)
        = (w * 0) • (1 : TensorPow M) := by rw [complex_times_zero_is_zero]   -- (∵ complex_times_zero_is_zero)
      _ = (0 : ℂ) • (1 : TensorPow M) := by rw [complex_times_zero_is_zero]   -- (∵ complex_times_zero_is_zero)
      _ = 0 := zero_smul_tensorPow _                        -- (∵ zero_scalar_multiple_is_zero_matrix)
  · exact zero_smul_tensorPow _                             -- (∵ zero_scalar_multiple_is_zero_matrix)

/-! ## 準備 5 -/

/-- 本文の準備 5 の `t t = 4_ℂ (M_col)_ℂ`（場合 (a) の仮定を使わない）。 -/
theorem hatPsiCar_t_mul_t (M : ℕ) : hatPsiCarT M * hatPsiCarT M = 4 * (M : ℂ) := by
  have hss : ((Real.sqrt (M : ℝ) : ℝ) : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ) = (M : ℂ) := by
    rw [real_inclusion_mul, Real.mul_self_sqrt (Nat.cast_nonneg M)]   -- (∵ definition_of_sqrt_r_positive の y² = x)
    push_cast; rfl
  calc hatPsiCarT M * hatPsiCarT M
      = ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) * ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) := rfl
                                                      -- (∵ t の定義)
    _ = ((2 : ℂ) * 2) * (((Real.sqrt (M : ℝ) : ℝ) : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) := by ring
                                                      -- (∵ ℂ の積の結合律と交換律)
    _ = ((2 : ℂ) * 2) * (M : ℂ) := by rw [hss]        -- (∵ s s = s² = (M_col)_ℝ と real_inclusion_preserves_product)
    _ = 4 * (M : ℂ) := by norm_num                    -- (∵ ℝ で 2·2 = 4)

/-- 本文の準備 5 の `h h = (t t)^{-1}`（場合 (a) の仮定を使わない）。 -/
theorem hatPsiCar_h_mul_h (M : ℕ) : hatPsiCarH M * hatPsiCarH M = (hatPsiCarT M * hatPsiCarT M)⁻¹ :=
  calc hatPsiCarH M * hatPsiCarH M
      = (1 * (hatPsiCarT M)⁻¹) * (1 * (hatPsiCarT M)⁻¹) := rfl   -- (∵ h の定義)
    _ = (hatPsiCarT M)⁻¹ * (hatPsiCarT M)⁻¹ := by rw [one_mul]   -- (∵ 1_ℂ は積の単位元を 2 箇所へ同時適用)
    _ = (hatPsiCarT M * hatPsiCarT M)⁻¹ := (mul_inv _ _).symm      -- (∵ 準備 4 (vii) を右辺から左辺へ)

/-- 本文の準備 5 場合 (a): `μ ∈ 𝓜̂°`、`ν = μ̄` で `r_ν = r_μ`（すなわち `ρ_ν = ρ_μ`）。 -/
theorem hatPsiCar_r_conj (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumIndex M μ) :
    absGamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
      = absGamma2 P.const (thetaInteger M μ) := by
  have haν := (periodicity_of_hat_fermi P M hM hμ).1  -- a_ν = b_μ (∵ periodicity_of_hat_fermi)
  have hb := (relation_of_gamma_2_general_theta P (thetaInteger M μ)).1
                                                      -- b_μ = -conj(a_μ) (∵ relation_of_gamma_2_general_theta (1))
  calc absGamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
      = Real.sqrt (Complex.normSq (gamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M μ)))) := rfl
                                                      -- (∵ r_ν の定義)
    _ = Real.sqrt (Complex.normSq (gamma2 P.const (-thetaInteger M μ))) := by rw [haν]
                                                      -- (∵ 上の a_ν = b_μ)
    _ = Real.sqrt (Complex.normSq (-star (gamma2 P.const (thetaInteger M μ)))) := by rw [hb]
                                                      -- (∵ relation_of_gamma_2_general_theta (1))
    _ = Real.sqrt (Complex.normSq (gamma2 P.const (thetaInteger M μ))) := by
        rw [Complex.normSq_neg]; exact congrArg Real.sqrt (Complex.normSq_conj _)
                                                      -- (∵ |(-1)(x, -y)| = |(-x, y)| = √((-x)²+y²) = √(x²+y²)。
                                                      --    def_complex_conjugate・definition_of_cc・abs_basic_properties (1)・
                                                      --    square_of_real_number_is_product)
    _ = absGamma2 P.const (thetaInteger M μ) := rfl   -- (∵ r_μ の定義)

/-- 本文の準備 5 場合 (a): `μ ∈ 𝓜̂°`、`ν = μ̄` で `b_μ b_ν = -(ρρ)`。 -/
theorem hatPsiCar_b_mul_b_conj (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumIndex M μ) :
    hatPsiCarB P.const M μ * hatPsiCarB P.const M (integerMomentumConjugateIndex M μ)
      = -(hatPsiCarRho P.const M μ * hatPsiCarRho P.const M μ) := by
  have hbν := (periodicity_of_hat_fermi P M hM hμ).2.1  -- b_ν = a_μ (∵ periodicity_of_hat_fermi)
  have hab := (relation_of_gamma_2_general_theta P (thetaInteger M μ)).2
                                                      -- a_μ b_μ = (-|a_μ|²)_ℂ (∵ relation_of_gamma_2_general_theta (2))
  calc hatPsiCarB P.const M μ * hatPsiCarB P.const M (integerMomentumConjugateIndex M μ)
      = gamma2 P.const (-thetaInteger M μ) * gamma2 P.const (thetaInteger M μ) := by
        rw [hatPsiCarB, hatPsiCarB, hbν]               -- (∵ 上の b_ν = a_μ)
    _ = gamma2 P.const (thetaInteger M μ) * gamma2 P.const (-thetaInteger M μ) := mul_comm _ _
                                                      -- (∵ ℂ の積の交換律)
    _ = ((-(absGamma2 P.const (thetaInteger M μ) ^ 2) : ℝ) : ℂ) := hab
                                                      -- (∵ relation_of_gamma_2_general_theta (2))
    _ = ((-(absGamma2 P.const (thetaInteger M μ) * absGamma2 P.const (thetaInteger M μ)) : ℝ) : ℂ) := by
        rw [square_of_real_number_is_product]                                       -- (∵ square_of_real_number_is_product)
    _ = -(hatPsiCarRho P.const M μ * hatPsiCarRho P.const M μ) := by
        rw [hatPsiCarRho]; push_cast; rfl             -- (∵ inclusion_rr_to_cc・multiply_by_minus_one・
                                                      --    real_inclusion_preserves_product)

/-- 本文の準備 5 場合 (a): `μ ∈ 𝓜̂°`、`ν = μ̄` で
`u^-_μ u^-_ν = u^+_μ u^+_ν = -((t t)^{-1})`、`u^-_μ u^+_ν = (t t)^{-1}`。 -/
theorem hatPsiCar_prep5_nonzero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M (integerMomentumConjugateIndex M μ)
        = -((hatPsiCarT M * hatPsiCarT M)⁻¹)
      ∧ hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
        = -((hatPsiCarT M * hatPsiCarT M)⁻¹)
      ∧ hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
        = (hatPsiCarT M * hatPsiCarT M)⁻¹ := by
  have hμI : IntegerMomentumIndex M μ := integerMomentumNonzeroIndex_subset hμ
  have hν : IntegerMomentumNonzeroIndex M (integerMomentumConjugateIndex M μ) :=
    integerMomentumConjugateIndex_nonzero hμ          -- (∵ def_hat_index_set の共役添字の閉性)
  have hμne : μ ≠ (M : ℤ) := by have := hμ.2; omega
  have hνne : integerMomentumConjugateIndex M μ ≠ (M : ℤ) := by have := hν.2; omega
  set ν := integerMomentumConjugateIndex M μ with hνdef
  set t := hatPsiCarT M with htdef
  set ρ := hatPsiCarRho P.const M μ with hρdef
  have ht : t ≠ 0 := hatPsiCar_t_ne_zero P hM         -- 準備: t ≠ 0_ℂ
  have hρ : ρ ≠ 0 := Complex.ofReal_ne_zero.mpr (hatFermi_r_pos P hM hμ).ne'
                                                      -- r ≠ 0_ℝ より ρ = (r, 0_ℝ) ≠ 0_ℂ（inclusion_rr_to_cc。r > 0 は def_hat_fermi）
  have hρν : hatPsiCarRho P.const M ν = ρ := by
    rw [hρdef, hatPsiCarRho, hatPsiCarRho, hatPsiCar_r_conj P hM hμI]   -- r_ν = r_μ
  -- d_μ d_ν = -((t t)(ρρ))
  have hdd : (t * hatPsiCarB P.const M μ) * (t * hatPsiCarB P.const M ν) = -((t * t) * (ρ * ρ)) :=
    calc (t * hatPsiCarB P.const M μ) * (t * hatPsiCarB P.const M ν)
        = (t * t) * (hatPsiCarB P.const M μ * hatPsiCarB P.const M ν) := by ring
                                                      -- (∵ ℂ の積の結合律と交換律)
      _ = (t * t) * (-(ρ * ρ)) := by rw [hatPsiCar_b_mul_b_conj P hM hμI]
                                                      -- (∵ 上の b_μ b_ν = -(ρρ))
      _ = -((t * t) * (ρ * ρ)) := mul_neg_eq_neg_mul_complex _ _         -- (∵ 準備 4 (i))
  -- d_μ^{-1} d_ν^{-1} = -((t t)^{-1} (ρρ)^{-1})
  have hdinv : (t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹
      = -((t * t)⁻¹ * (ρ * ρ)⁻¹) :=
    calc (t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹
        = ((t * hatPsiCarB P.const M μ) * (t * hatPsiCarB P.const M ν))⁻¹ := (mul_inv _ _).symm
                                                      -- (∵ 準備 4 (vii) を右辺から左辺へ)
      _ = (-((t * t) * (ρ * ρ)))⁻¹ := by rw [hdd]     -- (∵ 上の d_μ d_ν = -((tt)(ρρ)))
      _ = -(((t * t) * (ρ * ρ))⁻¹) := inv_neg         -- (∵ 準備 4 (viii))
      _ = -((t * t)⁻¹ * (ρ * ρ)⁻¹) := by rw [mul_inv] -- (∵ 準備 4 (vii))
  -- (ρρ)(d_μ^{-1} d_ν^{-1}) = -((t t)^{-1})（u^+_μ u^+_ν の鎖の第 2 行から最後の行まで）
  have hρd : (ρ * ρ) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹)
      = -((t * t)⁻¹) :=
    calc (ρ * ρ) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹)
        = (ρ * ρ) * (-((t * t)⁻¹ * (ρ * ρ)⁻¹)) := by rw [hdinv]
                                                      -- (∵ 上の d_μ^{-1} d_ν^{-1} の鎖)
      _ = -((ρ * ρ) * ((t * t)⁻¹ * (ρ * ρ)⁻¹)) := mul_neg_eq_neg_mul_complex _ _
                                                      -- (∵ 準備 4 (i))
      _ = -((t * t)⁻¹ * ((ρ * ρ) * (ρ * ρ)⁻¹)) := by ring
                                                      -- (∵ ℂ の積の結合律と交換律)
      _ = -((t * t)⁻¹ * 1) := by
        rw [mul_inv_cancel₀ (multiplicative_group_of_cc_chain_mul_ne_zero ρ ρ hρ hρ)]
                                                      -- (∵ 逆元。complex_numbers_form_a_field)
      _ = -((t * t)⁻¹) := by rw [mul_one]             -- (∵ 1_ℂ は積の単位元)
  have hUm : ∀ lam, lam ≠ (M : ℤ) → hatPsiCarUMinus P.const M lam
      = (-hatPsiCarRho P.const M lam) * (t * hatPsiCarB P.const M lam)⁻¹ := fun lam h => by
    rw [hatPsiCarUMinus, if_neg h]
  have hUp : ∀ lam, lam ≠ (M : ℤ) → hatPsiCarUPlus P.const M lam
      = hatPsiCarRho P.const M lam * (t * hatPsiCarB P.const M lam)⁻¹ := fun lam h => by
    rw [hatPsiCarUPlus, if_neg h]
  refine ⟨?_, ?_, ?_⟩
  · calc hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M ν
        = ((-ρ) * (t * hatPsiCarB P.const M μ)⁻¹) * ((-ρ) * (t * hatPsiCarB P.const M ν)⁻¹) := by
          rw [hUm μ hμne, hUm ν hνne, hρν]           -- (∵ u^-_λ の定義と ρ_μ = ρ_ν = ρ)
      _ = ((-ρ) * (-ρ)) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹) := by ring
                                                      -- (∵ ℂ の積の結合律と交換律)
      _ = (ρ * ρ) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹) := by
          rw [neg_mul_neg]                            -- (∵ 準備 4 (iv))
      _ = -((t * t)⁻¹) := hρd                         -- (∵ 上の d_μ^{-1}d_ν^{-1} の鎖・準備 4 (i)・逆元)
  · calc hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M ν
        = (ρ * (t * hatPsiCarB P.const M μ)⁻¹) * (ρ * (t * hatPsiCarB P.const M ν)⁻¹) := by
          rw [hUp μ hμne, hUp ν hνne, hρν]           -- (∵ u^+_λ の定義と ρ_μ = ρ_ν = ρ)
      _ = (ρ * ρ) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹) := by ring
                                                      -- (∵ ℂ の積の結合律と交換律)
      _ = -((t * t)⁻¹) := hρd                         -- (∵ 上の d_μ^{-1}d_ν^{-1} の鎖・準備 4 (i)・逆元・単位元)
  · calc hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M ν
        = ((-ρ) * (t * hatPsiCarB P.const M μ)⁻¹) * (ρ * (t * hatPsiCarB P.const M ν)⁻¹) := by
          rw [hUm μ hμne, hUp ν hνne, hρν]           -- (∵ u^∓_λ の定義と ρ_μ = ρ_ν = ρ)
      _ = ((-ρ) * ρ) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹) := by ring
                                                      -- (∵ ℂ の積の結合律と交換律)
      _ = (-(ρ * ρ)) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹) := by
          rw [neg_mul_eq_neg_mul_complex]                                -- (∵ 準備 4 (ii))
      _ = -((ρ * ρ) * ((t * hatPsiCarB P.const M μ)⁻¹ * (t * hatPsiCarB P.const M ν)⁻¹)) := neg_mul_eq_neg_mul_complex _ _
                                                      -- (∵ 準備 4 (ii))
      _ = -(-((t * t)⁻¹)) := by rw [hρd]              -- (∵ u^+_μ u^+_ν の鎖の第 2 行から最後の行までの等号)
      _ = (t * t)⁻¹ := complex_double_negation _                      -- (∵ 準備 4 (iii))

/-- 本文の準備 5 場合 (b): `μ = ν = M_col` で
`u^-_μ u^-_ν = u^+_μ u^+_ν = -((t t)^{-1})`、`u^-_μ u^+_ν = (t t)^{-1}`。 -/
theorem hatPsiCar_prep5_zero_mode (K : IsingConst) (M : ℕ) :
    hatPsiCarUMinus K M (M : ℤ) * hatPsiCarUMinus K M (M : ℤ) = -((hatPsiCarT M * hatPsiCarT M)⁻¹)
      ∧ hatPsiCarUPlus K M (M : ℤ) * hatPsiCarUPlus K M (M : ℤ) = -((hatPsiCarT M * hatPsiCarT M)⁻¹)
      ∧ hatPsiCarUMinus K M (M : ℤ) * hatPsiCarUPlus K M (M : ℤ) = (hatPsiCarT M * hatPsiCarT M)⁻¹ := by
  set t := hatPsiCarT M with htdef
  have hm : hatPsiCarUMinus K M (M : ℤ) = Complex.I * t⁻¹ := by rw [hatPsiCarUMinus, if_pos rfl]
  have hp : hatPsiCarUPlus K M (M : ℤ) = (-Complex.I) * t⁻¹ := by rw [hatPsiCarUPlus, if_pos rfl]
  have hmm : hatPsiCarUMinus K M (M : ℤ) * hatPsiCarUMinus K M (M : ℤ) = -((t * t)⁻¹) :=
    calc hatPsiCarUMinus K M (M : ℤ) * hatPsiCarUMinus K M (M : ℤ)
        = (Complex.I * t⁻¹) * (Complex.I * t⁻¹) := by rw [hm]   -- (∵ u^-_{M_col} の定義)
      _ = (Complex.I * Complex.I) * (t⁻¹ * t⁻¹) := by ring       -- (∵ ℂ の積の結合律と交換律)
      _ = (-1) * (t⁻¹ * t⁻¹) := by rw [complex_I_mul_I]; norm_num        -- (∵ i_times_i_is_minus_one_in_cc)
      _ = (-1) * (t * t)⁻¹ := by rw [mul_inv]                    -- (∵ 準備 4 (vii) を右辺から左辺へ)
      _ = -((t * t)⁻¹) := neg_one_mul _                          -- (∵ multiply_by_minus_one を右辺から左辺へ)
  refine ⟨hmm, ?_, ?_⟩
  · calc hatPsiCarUPlus K M (M : ℤ) * hatPsiCarUPlus K M (M : ℤ)
        = ((-Complex.I) * t⁻¹) * ((-Complex.I) * t⁻¹) := by rw [hp]   -- (∵ u^+_{M_col} の定義)
      _ = ((-Complex.I) * (-Complex.I)) * (t⁻¹ * t⁻¹) := by ring       -- (∵ ℂ の積の結合律と交換律)
      _ = (Complex.I * Complex.I) * (t⁻¹ * t⁻¹) := by rw [neg_mul_neg] -- (∵ 準備 4 (iv) を z, w → i で)
      _ = -((t * t)⁻¹) := by
          rw [← hmm, hm]; ring                        -- (∵ u^-_μ u^-_ν の鎖の第 2 式から最後の式までの等号)
  · calc hatPsiCarUMinus K M (M : ℤ) * hatPsiCarUPlus K M (M : ℤ)
        = (Complex.I * t⁻¹) * ((-Complex.I) * t⁻¹) := by rw [hm, hp]  -- (∵ u^∓_{M_col} の定義)
      _ = (Complex.I * (-Complex.I)) * (t⁻¹ * t⁻¹) := by ring          -- (∵ ℂ の積の結合律と交換律)
      _ = (-(Complex.I * Complex.I)) * (t⁻¹ * t⁻¹) := by
        rw [mul_neg_eq_neg_mul_complex]  -- (∵ 準備 4 (i) を z, w → i で)
      _ = (-(-1)) * (t⁻¹ * t⁻¹) := by rw [complex_I_mul_I]; norm_num           -- (∵ i_times_i_is_minus_one_in_cc)
      _ = 1 * (t⁻¹ * t⁻¹) := by rw [complex_double_negation]                         -- (∵ 準備 4 (iii) を z → 1_ℂ で)
      _ = t⁻¹ * t⁻¹ := one_mul _                                     -- (∵ 1_ℂ は積の単位元)
      _ = (t * t)⁻¹ := (mul_inv _ _).symm                            -- (∵ 準備 4 (vii) を右辺から左辺へ)

/-- 本文の準備 5 の最後の三つの等式: `μ ∈ 𝓜̂`、`ν = μ̄`（`δ = 1_ℂ`）で
`u^-_μ u^-_ν + h h = 0_ℂ`、`u^+_μ u^+_ν + h h = 0_ℂ`、`(u^-_μ u^+_ν + h h) ω = 1_ℂ`。 -/
theorem hatPsiCar_prep5_sums (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumIndex M μ) :
    hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M (integerMomentumConjugateIndex M μ)
        + hatPsiCarH M * hatPsiCarH M = 0
      ∧ hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
        + hatPsiCarH M * hatPsiCarH M = 0
      ∧ (hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
        + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * 1) = 1 := by
  set t := hatPsiCarT M with htdef
  have ht : t ≠ 0 := hatPsiCar_t_ne_zero P hM
  -- どちらの場合も u^-_μ u^-_ν = u^+_μ u^+_ν = -((tt)^{-1})、u^-_μ u^+_ν = (tt)^{-1}
  have hcoef :
      hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M (integerMomentumConjugateIndex M μ)
          = -((t * t)⁻¹)
        ∧ hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
          = -((t * t)⁻¹)
        ∧ hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
          = (t * t)⁻¹ := by
    by_cases hzero : μ = (M : ℤ)
    · subst hzero                                     -- 場合 (b): μ = M_col、ν = μ̄ = M_col
      rw [integerMomentumConjugateIndex_zero]
      exact hatPsiCar_prep5_zero_mode P.const M
    · exact hatPsiCar_prep5_nonzero P hM ⟨hμ.1, by have := hμ.2; omega⟩   -- 場合 (a): μ ∈ 𝓜̂°
  obtain ⟨hmm, hpp, hmp⟩ := hcoef
  have hhh : hatPsiCarH M * hatPsiCarH M = (t * t)⁻¹ := hatPsiCar_h_mul_h M
  have htt : t * t = 4 * (M : ℂ) := hatPsiCar_t_mul_t M
  refine ⟨?_, ?_, ?_⟩
  · calc hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M (integerMomentumConjugateIndex M μ)
          + hatPsiCarH M * hatPsiCarH M
        = -((t * t)⁻¹) + (t * t)⁻¹ := by rw [hmm, hhh]   -- (∵ 上の段落でまとめた等式)
      _ = 0 := neg_add_self_complex _                          -- (∵ negation_plus_self_is_zero_in_cc (x → (tt)^{-1}))
  · calc hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
          + hatPsiCarH M * hatPsiCarH M
        = -((t * t)⁻¹) + (t * t)⁻¹ := by rw [hpp, hhh]   -- (∵ 上の段落でまとめた等式)
      _ = 0 := neg_add_self_complex _                          -- (∵ negation_plus_self_is_zero_in_cc (x → (tt)^{-1}))
  · calc (hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ)
          + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * 1)
        = ((t * t)⁻¹ + (t * t)⁻¹) * (2 * (M : ℂ) * 1) := by rw [hmp, hhh]
                                                      -- (∵ 上の段落でまとめた等式。ω の定義と δ = 1_ℂ)
      _ = ((1 + 1) * (t * t)⁻¹) * (2 * (M : ℂ) * 1) := by ring
                                                      -- (∵ 1_ℂ は積の単位元・ℂ の分配法則)
      _ = (2 * (t * t)⁻¹) * (2 * (M : ℂ)) := by norm_num
                                                      -- (∵ 1_ℂ + 1_ℂ = 2_ℂ（definition_of_cc の和）・1_ℂ は積の単位元)
      _ = ((2 * 2) * (M : ℂ)) * (t * t)⁻¹ := by ring  -- (∵ ℂ の積の結合律と交換律)
      _ = (4 * (M : ℂ)) * (t * t)⁻¹ := by norm_num    -- (∵ real_inclusion_preserves_product・ℝ で 2·2 = 4)
      _ = (t * t) * (t * t)⁻¹ := by rw [htt]          -- (∵ 上の t t = 4_ℂ (M_col)_ℂ)
      _ = 1 := mul_inv_cancel₀ (mul_ne_zero ht ht)    -- (∵ 逆元。complex_numbers_form_a_field)

/-! ## 主張 -/

/-- **本文 `anticommutator_of_hat_psi`**: `μ, ν ∈ 𝓜̂` について
`[ψ̂_μ^†, ψ̂_ν^†]_+ = O`、`[ψ̂_μ^†, ψ̂_ν]_+ = δ_{ν, μ̄} I`、`[ψ̂_μ, ψ̂_ν]_+ = O`。 -/
theorem anticommutator_of_hat_psi (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (hatPsiDag P.const M μ) (hatPsiDag P.const M ν) = 0
      ∧ acomm (hatPsiDag P.const M μ) (hatPsi P.const M ν)
          = (if ν = integerMomentumConjugateIndex M μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (hatPsi P.const M μ) (hatPsi P.const M ν) = 0 := by
  set δ : ℂ := if ν = integerMomentumConjugateIndex M μ then (1 : ℂ) else 0 with hδ
  refine ⟨?_, ?_, ?_⟩
  · -- 第 1 式
    calc acomm (hatPsiDag P.const M μ) (hatPsiDag P.const M ν)
        = acomm (hatPsiCarUMinus P.const M μ • integerHatZ M μ + hatPsiCarH M • integerHatY M μ) (hatPsiCarUMinus P.const M ν • integerHatZ M ν + hatPsiCarH M • integerHatY M ν) := by
          rw [hatPsiCar_hatPsiDag_eq P hM hμ, hatPsiCar_hatPsiDag_eq P hM hν]
                                                      -- (∵ def_hat_fermi を 2 箇所へ同時適用)
      _ = ((hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M ν + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M) :=
          hatPsiCar_acomm_lincomb hM hμ hν _ _ _      -- (∵ 準備 2 を u = u^-_μ, u' = u^-_ν で)
      _ = 0 := by
          by_cases hc : ν = integerMomentumConjugateIndex M μ
          · subst hc                                  -- ν = μ̄ のとき
            calc ((hatPsiCarUMinus P.const M μ * hatPsiCarUMinus P.const M (integerMomentumConjugateIndex M μ) + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M)
                = ((0 : ℂ) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M) := by
                  rw [(hatPsiCar_prep5_sums P hM hμ).1]   -- (∵ 準備 5 の u^-_μ u^-_ν + hh = 0_ℂ)
              _ = (0 : ℂ) • (1 : TensorPow M) := by rw [complex_zero_times_is_zero]   -- (∵ complex_zero_times_is_zero)
              _ = 0 := zero_smul_tensorPow _          -- (∵ zero_scalar_multiple_is_zero_matrix)
          · exact (hatPsiCar_prep3 hc _).1            -- ν ≠ μ̄ のとき (∵ 準備 3 を w = u^-_μ u^-_ν + hh で)
  · -- 第 2 式
    calc acomm (hatPsiDag P.const M μ) (hatPsi P.const M ν)
        = acomm (hatPsiCarUMinus P.const M μ • integerHatZ M μ + hatPsiCarH M • integerHatY M μ) (hatPsiCarUPlus P.const M ν • integerHatZ M ν + hatPsiCarH M • integerHatY M ν) := by
          rw [hatPsiCar_hatPsiDag_eq P hM hμ, hatPsiCar_hatPsi_eq P hM hν]
                                                      -- (∵ def_hat_fermi を 2 箇所へ同時適用)
      _ = ((hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M ν + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M) :=
          hatPsiCar_acomm_lincomb hM hμ hν _ _ _      -- (∵ 準備 2 を u = u^-_μ, u' = u^+_ν で)
      _ = δ • (1 : TensorPow M) := by
          by_cases hc : ν = integerMomentumConjugateIndex M μ
          · subst hc                                  -- ν = μ̄ のとき
            have hδ1 : δ = 1 := by rw [hδ, if_pos rfl]
            calc ((hatPsiCarUMinus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ) + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M)
                = (1 : ℂ) • (1 : TensorPow M) := by
                  rw [hδ1, (hatPsiCar_prep5_sums P hM hμ).2.2]
                                                      -- (∵ 準備 5 の (u^-_μ u^+_ν + hh) ω = 1_ℂ)
              _ = δ • (1 : TensorPow M) := by rw [hδ1] -- (∵ δ = 1_ℂ)
          · rw [(hatPsiCar_prep3 hc _).1, (hatPsiCar_prep3 hc 0).2]
                                                      -- ν ≠ μ̄ のとき (∵ 準備 3 を w = u^-_μ u^+_ν + hh で、
                                                      --    準備 3 の δ I = O を右辺から左辺へ)
  · -- 第 3 式
    calc acomm (hatPsi P.const M μ) (hatPsi P.const M ν)
        = acomm (hatPsiCarUPlus P.const M μ • integerHatZ M μ + hatPsiCarH M • integerHatY M μ) (hatPsiCarUPlus P.const M ν • integerHatZ M ν + hatPsiCarH M • integerHatY M ν) := by
          rw [hatPsiCar_hatPsi_eq P hM hμ, hatPsiCar_hatPsi_eq P hM hν]
                                                      -- (∵ def_hat_fermi を 2 箇所へ同時適用)
      _ = ((hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M ν + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M) :=
          hatPsiCar_acomm_lincomb hM hμ hν _ _ _      -- (∵ 準備 2 を u = u^+_μ, u' = u^+_ν で)
      _ = 0 := by
          by_cases hc : ν = integerMomentumConjugateIndex M μ
          · subst hc                                  -- ν = μ̄ のとき
            calc ((hatPsiCarUPlus P.const M μ * hatPsiCarUPlus P.const M (integerMomentumConjugateIndex M μ) + hatPsiCarH M * hatPsiCarH M) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M)
                = ((0 : ℂ) * (2 * (M : ℂ) * δ)) • (1 : TensorPow M) := by
                  rw [(hatPsiCar_prep5_sums P hM hμ).2.1]   -- (∵ 準備 5 の u^+_μ u^+_ν + hh = 0_ℂ)
              _ = (0 : ℂ) • (1 : TensorPow M) := by rw [complex_zero_times_is_zero]   -- (∵ complex_zero_times_is_zero)
              _ = 0 := zero_smul_tensorPow _          -- (∵ zero_scalar_multiple_is_zero_matrix)
          · exact (hatPsiCar_prep3 hc _).1            -- ν ≠ μ̄ のとき (∵ 準備 3 を w = u^+_μ u^+_ν + hh で)

end Ising2D
