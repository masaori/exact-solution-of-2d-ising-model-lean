/- 本文 `diagonalization_P_D_general_theta` の具体版。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvectorAGeneralTheta
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionEigenvectorEigenvalueDetTwoByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfPositiveRealIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D
open Matrix

noncomputable def sqrtMInt (M : ℤ) : ℂ := ((Real.sqrt (M : ℝ) : ℝ) : ℂ)

/-- 人手: `M_col ≥ 2 ≥ 1` より `ι(M_col) ≥ 1 > 0`。 -/
private theorem intCast_pos_of_two_le {M : ℤ} (hM : 2 ≤ M) : (0 : ℝ) < (M : ℝ) := by
  have hMn : 1 ≤ M.toNat := by omega
  have hcast : ((M.toNat : ℕ) : ℝ) = (M : ℝ) := by
    exact_mod_cast Int.toNat_of_nonneg (by omega : 0 ≤ M)
  rw [← hcast]
  exact lt_of_lt_of_le real_zero_less_than_one
    (inclusion_zz_to_rr_of_positive_is_at_least_one M.toNat hMn)

private theorem sqrtMInt_ne_zero {M : ℤ} (hM : 2 ≤ M) : sqrtMInt M ≠ 0 := fun h =>
    (sqrt_of_positive_real_is_positive _ (intCast_pos_of_two_le hM)).ne' (congrArg Complex.re h)

noncomputable def aGeneralC (K : IsingConst) (M : ℤ) (θ : ℝ) : ℂ :=
  1 / (2 * sqrtMInt M * gamma2 K (-θ))

noncomputable def aGeneralCols (K : IsingConst) (M : ℤ) (θ : ℝ) : Fin 2 → Fin 2 → ℂ :=
  ![aGeneralC K M θ • ![-((absGamma2 K θ : ℝ) : ℂ), gamma2 K (-θ)],
    aGeneralC K M θ • ![((absGamma2 K θ : ℝ) : ℂ), gamma2 K (-θ)]]

noncomputable def aGeneralPmat (K : IsingConst) (M : ℤ) (θ : ℝ) : Matrix (Fin 2) (Fin 2) ℂ :=
  Matrix.of (fun j k => aGeneralCols K M θ k j)

/-- 本文 `def_P_A_general_theta` の行列。本文の格子幅と非零係数の前提を持つ。 -/
noncomputable def pAGeneral (P : IsingParam) {M : ℤ} (_hM : 2 ≤ M)
    (θ : ℝ) (_hγ : gamma2 P.const θ ≠ 0) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![-((absGamma2 P.const θ : ℝ) : ℂ) /
        (2 * sqrtMInt M * gamma2 P.const (-θ)),
      ((absGamma2 P.const θ : ℝ) : ℂ) /
        (2 * sqrtMInt M * gamma2 P.const (-θ));
     1 / (2 * sqrtMInt M), 1 / (2 * sqrtMInt M)]

noncomputable def aGeneralDmat (K : IsingConst) (θ : ℝ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((lambdaPlusR K θ : ℝ) : ℂ), 0; 0, ((lambdaMinusR K θ : ℝ) : ℂ)]

/-- 本文 `def_D_A_general_theta` の固有値を並べた対角行列。 -/
noncomputable def dAGeneral (P : IsingParam) (θ : ℝ)
    (_hγ : gamma2 P.const θ ≠ 0) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((lambdaPlusR P.const θ : ℝ) : ℂ), 0;
     0, ((lambdaMinusR P.const θ : ℝ) : ℂ)]

theorem dAGeneral_eq_aGeneralDmat (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    dAGeneral P θ hγ = aGeneralDmat P.const θ := rfl

/-- 本文 `def_P_A_general_theta`: 分母 `2_ℂ (√M_col)_ℂ` は `ℂˣ` に属する。 -/
theorem aGeneralU_ne_zero {M : ℤ} (hM : 2 ≤ M) : (2 : ℂ) * sqrtMInt M ≠ 0 :=
  multiplicative_group_of_cc_chain_mul_ne_zero _ _
    complex_two_ne_zero_by_re (sqrtMInt_ne_zero hM)

private theorem aGeneralD_ne_zero (P : IsingParam) {M : ℤ} (hM : 2 ≤ M) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    (2 : ℂ) * sqrtMInt M * gamma2 P.const (-θ) ≠ 0 :=
  multiplicative_group_of_cc_chain_mul_ne_zero _ _ (aGeneralU_ne_zero hM)
    (relation_of_gamma_2_nonzero_general_theta P θ hγ).2

private theorem aGeneralC_mul (K : IsingConst) (M : ℤ) (θ : ℝ) (x : ℂ)
    (hd : 2 * sqrtMInt M * gamma2 K (-θ) ≠ 0) :
    aGeneralC K M θ * x = x / (2 * sqrtMInt M * gamma2 K (-θ)) := by
  set d : ℂ := 2 * sqrtMInt M * gamma2 K (-θ)
  calc aGeneralC K M θ * x
      = 1 / d * x := rfl
    _ = (1 * d⁻¹) * x := by rw [complex_div_eq_mul_inv 1 d hd]
    _ = d⁻¹ * x := by rw [complex_numbers_form_a_field_one_mul]
    _ = x * d⁻¹ := by rw [complex_numbers_form_a_field_mul_comm]
    _ = x / d := by rw [← complex_div_eq_mul_inv x d hd]

private theorem aGeneralC_mul_b (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    aGeneralC P.const M θ * gamma2 P.const (-θ) = 1 / (2 * sqrtMInt M) := by
  set b : ℂ := gamma2 P.const (-θ)
  set u : ℂ := 2 * sqrtMInt M
  set d : ℂ := u * b
  have hu : u ≠ 0 := aGeneralU_ne_zero hM
  have hd : d ≠ 0 := aGeneralD_ne_zero P hM θ hγ
  calc aGeneralC P.const M θ * b
      = 1 / d * b := rfl
    _ = (1 * d⁻¹) * b := by rw [complex_div_eq_mul_inv 1 d hd]
    _ = d⁻¹ * b := by rw [complex_numbers_form_a_field_one_mul]
    _ = 1 * (d⁻¹ * b) := by rw [complex_numbers_form_a_field_one_mul]
    _ = (u⁻¹ * u) * (d⁻¹ * b) := by rw [complex_inv_mul_cancel u hu]
    _ = u⁻¹ * (u * (d⁻¹ * b)) := by
        rw [complex_numbers_form_a_field_mul_assoc u⁻¹ u]
    _ = u⁻¹ * ((u * d⁻¹) * b) := by
        rw [← complex_numbers_form_a_field_mul_assoc u d⁻¹ b]
    _ = u⁻¹ * ((d⁻¹ * u) * b) := by
        rw [complex_numbers_form_a_field_mul_comm u d⁻¹]
    _ = u⁻¹ * (d⁻¹ * (u * b)) := by
        rw [complex_numbers_form_a_field_mul_assoc d⁻¹ u b]
    _ = u⁻¹ * (d⁻¹ * d) := rfl
    _ = u⁻¹ * 1 := by rw [complex_inv_mul_cancel d hd]
    _ = 1 * u⁻¹ := by rw [complex_numbers_form_a_field_mul_comm]
    _ = 1 / u := by rw [← complex_div_eq_mul_inv 1 u hu]

private theorem aGeneralPmat_entries (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    aGeneralPmat P.const M θ =
      !![-((absGamma2 P.const θ : ℝ) : ℂ) /
            (2 * sqrtMInt M * gamma2 P.const (-θ)),
          ((absGamma2 P.const θ : ℝ) : ℂ) /
            (2 * sqrtMInt M * gamma2 P.const (-θ));
         1 / (2 * sqrtMInt M), 1 / (2 * sqrtMInt M)] := by
  have hd := aGeneralD_ne_zero P hM θ hγ
  ext i j
  fin_cases i <;> fin_cases j
  · exact aGeneralC_mul P.const M θ _ hd
  · exact aGeneralC_mul P.const M θ _ hd
  · exact aGeneralC_mul_b P hM θ hγ
  · exact aGeneralC_mul_b P hM θ hγ

theorem pAGeneral_eq_aGeneralPmat (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    pAGeneral P hM θ hγ = aGeneralPmat P.const M θ :=
  (aGeneralPmat_entries P hM θ hγ).symm

private theorem aGeneralDmat_offdiag (K : IsingConst) (θ : ℝ) :
    ∀ k l, k ≠ l → aGeneralDmat K θ k l = 0 := by
  intro k l hkl
  fin_cases k <;> fin_cases l
  · exact absurd rfl hkl
  · rfl
  · rfl
  · exact absurd rfl hkl

/-- 分子と分母が `0_ℂ` でない商は `0_ℂ` でない（商は逆数との積で、逆数は `0_ℂ` でない）。 -/
private theorem complex_div_ne_zero_of_ne_zero {z w : ℂ} (hz : z ≠ 0) (hw : w ≠ 0) : z / w ≠ 0 := by
  have hinv : w⁻¹ ≠ 0 := by
    intro h
    have h1 := complex_mul_inv_cancel w hw
    rw [h, show w * 0 = 0 by complex_by_components] at h1
    exact zero_ne_one (α := ℝ) (congrArg Complex.re h1)
  rw [div_eq_mul_inv]
  exact fun h => (complex_eq_zero_or_eq_zero_of_mul_eq_zero _ _ h).elim hz hinv

private theorem aGeneralPmat_mul (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    AMat P.const θ * aGeneralPmat P.const M θ =
      aGeneralPmat P.const M θ * aGeneralDmat P.const θ := by
  have hc : aGeneralC P.const M θ ≠ 0 := by
    unfold aGeneralC
    exact complex_div_ne_zero_of_ne_zero complex_numbers_form_a_field_chain_one_ne_zero (aGeneralD_ne_zero P hM θ hγ)
  have heig := eigenvector_of_A_general_theta P θ hγ hc
  calc AMat P.const θ * aGeneralPmat P.const M θ
      = AMat P.const θ * Matrix.of (fun j k => aGeneralCols P.const M θ k j) := rfl
    _ = Matrix.of (fun i k => (AMat P.const θ *ᵥ aGeneralCols P.const M θ k) i) :=
      matrix_mul_columns _ _
    _ = Matrix.of (fun i k => (aGeneralDmat P.const θ k k • aGeneralCols P.const M θ k) i) := by
      ext i k
      fin_cases k
      · exact congrFun heig.1.2 i
      · exact congrFun heig.2.2 i
    _ = Matrix.of (fun j k => aGeneralCols P.const M θ k j) * aGeneralDmat P.const θ :=
      (cols_mul_diagonal_matrix _ _ (aGeneralDmat_offdiag P.const θ)).symm
    _ = aGeneralPmat P.const M θ * aGeneralDmat P.const θ := rfl

private theorem sqrtMInt_mul_sqrtMInt (M : ℤ) (hM : 2 ≤ M) :
    sqrtMInt M * sqrtMInt M = (M : ℂ) := by
  have hnonneg : (0 : ℝ) ≤ (M : ℝ) := (intCast_pos_of_two_le hM).le
  calc sqrtMInt M * sqrtMInt M
      = ((Real.sqrt (M : ℝ) : ℝ) : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ) := rfl
    _ = ((Real.sqrt (M : ℝ) * Real.sqrt (M : ℝ) : ℝ) : ℂ) :=
        real_inclusion_mul _ _
    _ = ((Real.sqrt (M : ℝ) ^ 2 : ℝ) : ℂ) := by rw [square_of_real_number_is_product]
    _ = (((M : ℝ)) : ℂ) := by rw [(real_sqrt_nonneg_and_sq _ hnonneg).2]
    _ = (M : ℂ) := by norm_num

private theorem aGeneralW_ne_zero (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    2 * (M : ℂ) * gamma2 P.const (-θ) ≠ 0 := by
  have hm : (M : ℂ) ≠ 0 := by
    rw [← sqrtMInt_mul_sqrtMInt M hM]
    exact multiplicative_group_of_cc_chain_mul_ne_zero _ _
      (sqrtMInt_ne_zero hM) (sqrtMInt_ne_zero hM)
  exact multiplicative_group_of_cc_chain_mul_ne_zero _ _
    (multiplicative_group_of_cc_chain_mul_ne_zero _ _ complex_two_ne_zero_by_re hm)
    (relation_of_gamma_2_nonzero_general_theta P θ hγ).2

private theorem aGeneral_one_add_one_eq_two_complex : (1 : ℂ) + 1 = 2 := by
  calc (1 : ℂ) + 1
      = ((1 : ℝ) : ℂ) + ((1 : ℝ) : ℂ) := by rw [Complex.ofReal_one]
    _ = ((1 + 1 : ℝ) : ℂ) := real_inclusion_add 1 1
    _ = ((2 : ℝ) : ℂ) := by rw [← real_two_eq_one_add_one]
    _ = 2 := complex_two_eq_ofReal_two.symm


private theorem aGeneralD_mul_aGeneralU (K : IsingConst) (M : ℤ) (hM : 2 ≤ M) (θ : ℝ) :
    (2 * sqrtMInt M * gamma2 K (-θ)) * (2 * sqrtMInt M)
      = 2 * (2 * (M : ℂ) * gamma2 K (-θ)) := by
  set s : ℂ := sqrtMInt M with hs
  set b : ℂ := gamma2 K (-θ) with hb
  set u : ℂ := 2 * s with hu
  set d : ℂ := u * b with hd
  set q : ℂ := 2 * (M : ℂ) * b with hq
  calc d * u
      = (u * b) * u := by rw [hd]               -- 1 行目: `d` の定義
    _ = u * (b * u) := complex_numbers_form_a_field_mul_assoc _ _ _          -- 2 行目: 積の結合律
    _ = u * (u * b) := by rw [complex_numbers_form_a_field_mul_comm b u]     -- 3 行目: 積の可換律
    _ = (u * u) * b := (complex_numbers_form_a_field_mul_assoc _ _ _).symm   -- 4 行目: 積の結合律を右辺から左辺へ
    _ = ((2 * s) * (2 * s)) * b := by rw [hu]   -- 5 行目: `u` の定義を 2 か所へ
    _ = (2 * (s * (2 * s))) * b := by rw [complex_numbers_form_a_field_mul_assoc (2 : ℂ) s (2 * s)]
                                                -- 6 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (2 * ((s * 2) * s)) * b := by rw [← complex_numbers_form_a_field_mul_assoc s (2 : ℂ) s]
                                                -- 7 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = (2 * ((2 * s) * s)) * b := by rw [complex_numbers_form_a_field_mul_comm s (2 : ℂ)]
                                                -- 8 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (2 * (2 * (s * s))) * b := by rw [complex_numbers_form_a_field_mul_assoc (2 : ℂ) s s]
                                                -- 9 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (2 * (2 * (M : ℂ))) * b := by rw [hs, sqrtMInt_mul_sqrtMInt M hM]
                                                -- 10 行目: 前置き (a)
    _ = 2 * ((2 * (M : ℂ)) * b) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                -- 11 行目: `complex_numbers_form_a_field` の積の結合律
    _ = 2 * q := by rw [hq]                     -- 12 行目: `q` の定義を右辺から左辺へ


private theorem aGeneralPmat_det_formula (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    (aGeneralPmat P.const M θ).det
      = -((absGamma2 P.const (θ) : ℝ) : ℂ) /
          (2 * (M : ℂ) * gamma2 P.const (-θ)) := by
  have hdu := aGeneralD_mul_aGeneralU P.const M hM θ
  have hu0 : (2 : ℂ) * sqrtMInt M ≠ 0 := aGeneralU_ne_zero hM
  have hd0 := aGeneralD_ne_zero P hM θ hγ
  have hq0 := aGeneralW_ne_zero P hM θ hγ
  set ρ : ℂ := ((absGamma2 P.const (θ) : ℝ) : ℂ) with hρ
  set u : ℂ := 2 * sqrtMInt M with hu
  set d : ℂ := u * gamma2 P.const (-θ) with hd
  set q : ℂ := 2 * (M : ℂ) * gamma2 P.const (-θ) with hq
  calc (aGeneralPmat P.const M θ).det
      = (-ρ / d) * (1 / u) - (ρ / d) * (1 / u) :=
        by
          rw [det_two_by_two_def, aGeneralPmat_entries P hM θ hγ]
          rfl
                                        -- 1 行目: `def_det_two_by_two`（`B → P̌_μ`）
    _ = ((-ρ) * d⁻¹) * (1 * u⁻¹) - (ρ * d⁻¹) * (1 * u⁻¹) := by
        rw [complex_div_eq_mul_inv (-ρ) d hd0, complex_div_eq_mul_inv ρ d hd0,
          complex_div_eq_mul_inv 1 u hu0] -- 2 行目: `def_complex_quotient` を 4 か所へ
    _ = ((-ρ) * d⁻¹) * u⁻¹ - (ρ * d⁻¹) * u⁻¹ := by
        simp only [complex_numbers_form_a_field_one_mul]             -- 3 行目: 積の単位元を 2 か所へ
    _ = (-ρ) * (d⁻¹ * u⁻¹) - ρ * (d⁻¹ * u⁻¹) := by
        rw [complex_numbers_form_a_field_mul_assoc (-ρ), complex_numbers_form_a_field_mul_assoc ρ]
                                        -- 4 行目: `complex_numbers_form_a_field` の積の結合律を 2 か所へ
    _ = (-ρ) * (d⁻¹ * u⁻¹) + -(ρ * (d⁻¹ * u⁻¹)) := sub_eq_add_neg _ _
                                        -- 5 行目: `def_complex_difference`
    _ = (-ρ) * (d⁻¹ * u⁻¹) + (-1) * (ρ * (d⁻¹ * u⁻¹)) := by
        rw [complex_neg_eq_ofReal_neg_one_mul (ρ * (d⁻¹ * u⁻¹)), Complex.ofReal_neg,
          Complex.ofReal_one]           -- 6 行目: `multiply_by_minus_one`
    _ = (-ρ) * (d⁻¹ * u⁻¹) + ((-1) * ρ) * (d⁻¹ * u⁻¹) := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ρ]       -- 7 行目: 積の結合律を右辺から左辺へ
    _ = (-ρ) * (d⁻¹ * u⁻¹) + (-ρ) * (d⁻¹ * u⁻¹) := by
        rw [complex_neg_eq_ofReal_neg_one_mul ρ, Complex.ofReal_neg,
          Complex.ofReal_one]           -- 8 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = 1 * ((-ρ) * (d⁻¹ * u⁻¹)) + 1 * ((-ρ) * (d⁻¹ * u⁻¹)) := by
        rw [complex_numbers_form_a_field_one_mul]                    -- 9 行目: 積の単位元を右辺から左辺へ 2 か所へ
    _ = (1 + 1) * ((-ρ) * (d⁻¹ * u⁻¹)) := (complex_numbers_form_a_field_add_mul _ _ _).symm
                                        -- 10 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = 2 * ((-ρ) * (d⁻¹ * u⁻¹)) := by
        rw [aGeneral_one_add_one_eq_two_complex] -- 11 行目: 前置き (c)
    _ = (2 * (-ρ)) * (d⁻¹ * u⁻¹) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                        -- 12 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = ((-ρ) * 2) * (d⁻¹ * u⁻¹) := by
        rw [complex_numbers_form_a_field_mul_comm (2 : ℂ) (-ρ)]      -- 13 行目: 積の可換律
    _ = (-ρ) * (2 * (d⁻¹ * u⁻¹)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                        -- 14 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (-ρ) * (1 * (2 * (d⁻¹ * u⁻¹))) := by
        rw [complex_numbers_form_a_field_one_mul]                    -- 15 行目: 積の単位元を右辺から左辺へ
    _ = (-ρ) * ((q⁻¹ * q) * (2 * (d⁻¹ * u⁻¹))) := by
        rw [complex_inv_mul_cancel q hq0]        -- 16 行目: `multiplicative_group_of_cc` の逆元（`q ∈ ℂ^×`）を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * (q * (2 * (d⁻¹ * u⁻¹)))) := by
        rw [complex_numbers_form_a_field_mul_assoc q⁻¹ q]            -- 17 行目: 積の結合律
    _ = (-ρ) * (q⁻¹ * ((q * 2) * (d⁻¹ * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_assoc q (2 : ℂ)]        -- 18 行目: 積の結合律を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * ((2 * q) * (d⁻¹ * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_comm q (2 : ℂ)]         -- 19 行目: 積の可換律
    _ = (-ρ) * (q⁻¹ * ((d * u) * (d⁻¹ * u⁻¹))) := by
        rw [hdu]                        -- 20 行目: 前置き (d) を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * (d * (u * (d⁻¹ * u⁻¹)))) := by
        rw [complex_numbers_form_a_field_mul_assoc d u]              -- 21 行目: 積の結合律
    _ = (-ρ) * (q⁻¹ * (d * ((u * d⁻¹) * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_assoc u d⁻¹]            -- 22 行目: 積の結合律を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * (d * ((d⁻¹ * u) * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_comm u d⁻¹]             -- 23 行目: 積の可換律
    _ = (-ρ) * (q⁻¹ * (d * (d⁻¹ * (u * u⁻¹)))) := by
        rw [complex_numbers_form_a_field_mul_assoc d⁻¹ u]            -- 24 行目: 積の結合律
    _ = (-ρ) * (q⁻¹ * (d * (d⁻¹ * 1))) := by
        rw [complex_mul_inv_cancel u hu0]        -- 25 行目: `multiplicative_group_of_cc` の逆元（`u ∈ ℂ^×`）
    _ = (-ρ) * (q⁻¹ * (d * d⁻¹)) := by
        rw [complex_numbers_form_a_field_mul_one]                    -- 26 行目: 積の単位元
    _ = (-ρ) * (q⁻¹ * 1) := by
        rw [complex_mul_inv_cancel d hd0]        -- 27 行目: `multiplicative_group_of_cc` の逆元（`d ∈ ℂ^×`）
    _ = (-ρ) * q⁻¹ := by
        rw [complex_numbers_form_a_field_mul_one]                    -- 28 行目: 積の単位元
    _ = (-ρ) / q := (complex_div_eq_mul_inv _ _ hq0).symm
                                                -- 29 行目: `def_complex_quotient` を右辺から左辺へ


private theorem aGeneralPmat_det_ne_zero (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    (aGeneralPmat P.const M θ).det ≠ 0 := by
  have hr := (relation_of_gamma_2_nonzero_general_theta P θ hγ).1
  have hρ : ((absGamma2 P.const θ : ℝ) : ℂ) ≠ 0 := by
    intro h
    have hre := congrArg Complex.re h
    rw [Complex.ofReal_re, Complex.zero_re] at hre
    exact ne_of_gt hr hre
  have hm1 : (-1 : ℂ) ≠ 0 := by
    intro h
    have hre := congrArg Complex.re h
    norm_num at hre
  have hnegρ : -((absGamma2 P.const θ : ℝ) : ℂ) ≠ 0 := by
    rw [← neg_one_mul]
    exact fun h => (complex_eq_zero_or_eq_zero_of_mul_eq_zero _ _ h).elim hm1 hρ
  rw [aGeneralPmat_det_formula P hM θ hγ]
  exact complex_div_ne_zero_of_ne_zero hnegρ (aGeneralW_ne_zero P hM θ hγ)

/-- 本文の正規化した二列による対角化。 -/
theorem diagonalization_P_D_general_theta (P : IsingParam) {M : ℤ} (hM : 2 ≤ M)
    (θ : ℝ) (hγ : gamma2 P.const θ ≠ 0) :
    (pAGeneral P hM θ hγ).det =
      -((absGamma2 P.const θ : ℝ) : ℂ) /
        (2 * (M : ℂ) * gamma2 P.const (-θ)) ∧
    (pAGeneral P hM θ hγ).det ≠ 0 ∧
    AMat P.const θ = pAGeneral P hM θ hγ * dAGeneral P θ hγ *
      (pAGeneral P hM θ hγ)⁻¹ := by
  rw [pAGeneral_eq_aGeneralPmat, dAGeneral_eq_aGeneralDmat]
  have hdetFormula := aGeneralPmat_det_formula P hM θ hγ
  have hdet := aGeneralPmat_det_ne_zero P hM θ hγ
  refine ⟨hdetFormula, hdet, ?_⟩
  calc AMat P.const θ
      = AMat P.const θ * 1 := (mul_identity_matrix _).symm
    _ = AMat P.const θ * (aGeneralPmat P.const M θ *
          (aGeneralPmat P.const M θ)⁻¹) := by
          rw [inv_eq_detInv_smul_adjTwo _ hdet,
            mul_detInv_smul_adjTwo _ hdet]
    _ = (AMat P.const θ * aGeneralPmat P.const M θ) *
          (aGeneralPmat P.const M θ)⁻¹ :=
          (mat_mult_associative _ _ _).symm
    _ = (aGeneralPmat P.const M θ * aGeneralDmat P.const θ) *
          (aGeneralPmat P.const M θ)⁻¹ := by
          rw [aGeneralPmat_mul P hM θ hγ]

theorem diagonalization_P_D_general_theta_in_existing_coordinates
    (P : IsingParam) {M : ℤ} (hM : 2 ≤ M) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    (aGeneralPmat P.const M θ).det =
      -((absGamma2 P.const θ : ℝ) : ℂ) /
        (2 * (M : ℂ) * gamma2 P.const (-θ)) ∧
    (aGeneralPmat P.const M θ).det ≠ 0 ∧
    AMat P.const θ = aGeneralPmat P.const M θ * aGeneralDmat P.const θ *
      (aGeneralPmat P.const M θ)⁻¹ := by
  simpa only [pAGeneral_eq_aGeneralPmat, dAGeneral_eq_aGeneralDmat] using
    diagonalization_P_D_general_theta P hM θ hγ

end Ising2D
