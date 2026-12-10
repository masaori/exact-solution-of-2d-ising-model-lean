/-
本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の具体版。

対応する人手証明（正本は `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`minus_sector_claim_gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy`。

* 零モードの角は、既にある具体版（`integerMomentum_theta_zero_mode` など）と同じく `θ_{M_col}` を
  `thetaInteger M (inclusionNNtoZZ M)` で書く。
* 本文の準備は、位相の二つの鎖・実数の鎖・`cos θ_{M_col} = 1`・`sin θ_{M_col} = 0` をそれぞれ定理に立てる。
* (2) の最後の行「(1) の鎖の第 4 式から最後の式までの等号」は、(1) の鎖の第 4 式から最後までを
  定理 `gamma2_zero_mode_tail_eq_I_sinh_zeroModeEnergy` に立て、(1) と (2) の両方がそれを使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimIntegerMomentumSpecialValues
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimCosSinAndITimesAtNegatedReal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の準備: `cos θ_{M_col} = 1`。
本文は `integer_momentum_special_values` (1) の `θ_{M_col} = 2π` と、全実数上の `cos 2π = 1` から得る。 -/
theorem cos_thetaInteger_zero_mode (M : ℕ) (hM : 2 ≤ M) :
    Real.cos (thetaInteger M (inclusionNNtoZZ M)) = 1 :=
  calc Real.cos (thetaInteger M (inclusionNNtoZZ M))
      = Real.cos (2 * Real.pi) := by
        rw [integerMomentum_theta_zero_mode M hM]  -- `integer_momentum_special_values` (1)
    _ = 1 := Real.cos_two_pi                        -- 全実数上の `cos(2π n_ℝ) = 1`（`n = 1`）

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の準備: `sin θ_{M_col} = 0`。 -/
theorem sin_thetaInteger_zero_mode (M : ℕ) (hM : 2 ≤ M) :
    Real.sin (thetaInteger M (inclusionNNtoZZ M)) = 0 :=
  calc Real.sin (thetaInteger M (inclusionNNtoZZ M))
      = Real.sin (2 * Real.pi) := by
        rw [integerMomentum_theta_zero_mode M hM]  -- `integer_momentum_special_values` (1)
    _ = 0 := Real.sin_two_pi                        -- 全実数上の `sin(2π n_ℝ) = 0`（`n = 1`）

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の準備の位相の第一の鎖:
`exp(i(θ_{M_col})_ℂ) = 1_ℂ`（本文の 2 行）。 -/
theorem exp_I_thetaInteger_zero_mode (M : ℕ) (hM : 2 ≤ M) :
    Complex.exp (Complex.I * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ)) = 1 :=
  calc Complex.exp (Complex.I * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ))
      = Complex.exp (Complex.I *
          (((((1 : ℤ) : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)) := by
        rw [inclusion_zz_to_rr_of_one_intCast, one_mul]
        -- ℝ の乗法の単位元を右辺から左辺へ（`set_and_algebra_notation`。`1_ℝ = ι(1_ℤ)` は `inclusion_zz_to_rr_of_one`）
    _ = 1 := integerMomentum_zero_mode_positive_phase M hM 1
        -- `integer_momentum_special_values` (3) の第二の式を `j = 1` で

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の準備の位相の第二の鎖:
`exp(-i(θ_{M_col})_ℂ) = 1_ℂ`（本文の 2 行）。 -/
theorem exp_neg_I_thetaInteger_zero_mode (M : ℕ) (hM : 2 ≤ M) :
    Complex.exp ((-Complex.I) * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ)) = 1 :=
  calc Complex.exp ((-Complex.I) * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ))
      = Complex.exp ((-Complex.I) *
          (((((1 : ℤ) : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)) := by
        rw [inclusion_zz_to_rr_of_one_intCast, one_mul]
        -- ℝ の乗法の単位元を右辺から左辺へ（`set_and_algebra_notation`。`1_ℝ = ι(1_ℤ)` は `inclusion_zz_to_rr_of_one`）
    _ = 1 := integerMomentum_zero_mode_negative_phase M hM 1
        -- `integer_momentum_special_values` (3) の第一の式を `j = 1` で

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の準備の実数の鎖:
`s_2^*(c_1 - s_1c_2) = sinh e(0)`（本文の 8 行）。 -/
theorem s2star_mul_c1_sub_s1_mul_c2_eq_sinh_zeroModeEnergy (P : IsingParam) :
    P.const.s2star * (P.const.c1 - P.const.s1 * P.const.c2) = Real.sinh (zeroModeEnergy P) :=
  calc P.const.s2star * (P.const.c1 - P.const.s1 * P.const.c2)
      = P.const.s2star * P.const.c1 - P.const.s2star * (P.const.s1 * P.const.c2) :=
        mul_sub _ _ _
        -- 1 行目: ℝ の分配法則（`set_and_algebra_notation`）
    _ = P.const.s2star * P.const.c1 - P.const.s1 * (P.const.s2star * P.const.c2) := by
        rw [mul_left_comm]
        -- 2 行目: ℝ の積の結合律と交換律（`set_and_algebra_notation`）
    _ = P.const.s2star * P.const.c1 - P.const.s1 * P.const.c2star := by
        rw [mul_comm P.const.s2star P.const.c2, IsingParam.c2_mul_s2star_eq_c2star]
        -- 3 行目: `duality_c2_star_eq_s2_star_c2` の `c_2^* = s_2^* c_2` を右辺から左辺へ
        -- （Lean の具体版は `c_2 s_2^* = c_2^*` の向きに積を書くので、積の交換律で並べを合わせて当てる）
    _ = P.const.s2star * P.const.c1 - P.const.c2star * P.const.s1 := by
        rw [mul_comm P.const.s1 P.const.c2star]
        -- 4 行目: ℝ の積の交換律（`set_and_algebra_notation`）
    _ = Real.sinh (2 * P.K2star) * Real.cosh (2 * P.K1)
          - Real.cosh (2 * P.K2star) * Real.sinh (2 * P.K1) := rfl
        -- 5 行目: `def_indexed_hyperbolic_abbreviations`
    _ = Real.sinh (2 * P.K2star - 2 * P.K1) := (sinh_sub_formula _ _).symm
        -- 6 行目: `sinh_addition_formula` の複号 `−` を `x = 2K_2^*`, `y = 2K_1` で右辺から左辺へ
    _ = Real.sinh (2 * (P.K2star - P.K1)) := by
        rw [mul_sub]
        -- 7 行目: ℝ の分配法則（`set_and_algebra_notation`）
    _ = Real.sinh (zeroModeEnergy P) := rfl
        -- 8 行目: `def_zero_mode_energy`

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` (1) の鎖の第 4 式から最後の式までの等号
（本文の 8 行。(2) の最後の行もこれを引く）。 -/
theorem gamma2_zero_mode_tail_eq_I_sinh_zeroModeEnergy (P : IsingParam) :
    Complex.I * 1 * (P.const.s2star : ℂ) *
        ((P.const.c1 : ℂ) * 1 - Complex.I * 0 - (P.const.s1 : ℂ) * (P.const.c2 : ℂ))
      = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) :=
  calc Complex.I * 1 * (P.const.s2star : ℂ) *
        ((P.const.c1 : ℂ) * 1 - Complex.I * 0 - (P.const.s1 : ℂ) * (P.const.c2 : ℂ))
      = Complex.I * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) - Complex.I * 0 - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [mul_one Complex.I, mul_one (P.const.c1 : ℂ)]
        -- 5 行目: `1_ℂ` は積の単位元を 2 か所へ同時適用（`complex_numbers_form_a_field`）
    _ = Complex.I * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) - 0 - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_times_zero_is_zero Complex.I]
        -- 6 行目: `complex_times_zero_is_zero`（`z → i`）
    _ = Complex.I * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_minus_zero_is_self (P.const.c1 : ℂ)]
        -- 7 行目: `complex_minus_zero_is_self`（`z → c_1`）。8 行目「省いた像の記号を書き出す」は Lean では既に書き出してある
    _ = Complex.I * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) - ((P.const.s1 * P.const.c2 : ℝ) : ℂ)) := by
        rw [real_inclusion_mul P.const.s1 P.const.c2]
        -- 9 行目: `real_inclusion_preserves_product`（`s_1, c_2`）
    _ = Complex.I * (P.const.s2star : ℂ) *
          ((P.const.c1 - P.const.s1 * P.const.c2 : ℝ) : ℂ) := by
        rw [real_inclusion_sub P.const.c1 (P.const.s1 * P.const.c2)]
        -- 10 行目: `real_inclusion_preserves_difference`（`y → c_1`, `z → s_1c_2`）
    _ = Complex.I * ((P.const.s2star * (P.const.c1 - P.const.s1 * P.const.c2) : ℝ) : ℂ) := by
        rw [mul_assoc, real_inclusion_mul]
        -- 11 行目: `real_inclusion_preserves_product`（`s_2^*, c_1 - s_1c_2`）
    _ = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) := by
        rw [s2star_mul_c1_sub_s1_mul_c2_eq_sinh_zeroModeEnergy P]
        -- 12 行目: 準備の実数の鎖

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` (1): `γ_2(θ_{M_col}) = i (sinh e(0))_ℂ`。 -/
theorem gamma2_integer_zero_mode_eq_I_sinh (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    gamma2 P.const (thetaInteger M (inclusionNNtoZZ M))
      = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) :=
  calc gamma2 P.const (thetaInteger M (inclusionNNtoZZ M))
      = Complex.I * Complex.exp (Complex.I * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ))
          * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := rfl
        -- 1 行目: `def_gamma1_gamma2_of_theta`（`θ → θ_{M_col}`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [exp_I_thetaInteger_zero_mode M hM]
        -- 2 行目: 準備の `exp(i(θ_{M_col})_ℂ) = 1_ℂ`
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * 1
            - Complex.I * ((Real.sin (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [cos_thetaInteger_zero_mode M hM, ← complex_one_eq_ofReal_one]
        -- 3 行目: 準備の `cos θ_{M_col} = 1` と `1_ℂ = (1)_ℂ`（`inclusion_rr_to_cc`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * 1 - Complex.I * 0 - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [sin_thetaInteger_zero_mode M hM, ← complex_zero_eq_ofReal_zero]
        -- 4 行目: 準備の `sin θ_{M_col} = 0` と `0_ℂ = (0)_ℂ`（`inclusion_rr_to_cc`）
    _ = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) :=
        gamma2_zero_mode_tail_eq_I_sinh_zeroModeEnergy P
        -- 5〜12 行目: 第 4 式から最後の式までの等号

/-- 本文 `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` (2): `γ_2(-θ_{M_col}) = i (sinh e(0))_ℂ`。 -/
theorem gamma2_neg_integer_zero_mode_eq_I_sinh (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    gamma2 P.const (-thetaInteger M (inclusionNNtoZZ M))
      = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) :=
  calc gamma2 P.const (-thetaInteger M (inclusionNNtoZZ M))
      = Complex.I * Complex.exp (Complex.I * ((-thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ))
          * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := rfl
        -- 1 行目: `def_gamma1_gamma2_of_theta`（`θ → -θ_{M_col}`）
    _ = Complex.I * Complex.exp (-(Complex.I * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ)))
          * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [I_mul_real_neg_eq_neg_I_mul (thetaInteger M (inclusionNNtoZZ M))]
        -- 2 行目: `i_times_negated_real_is_negation_of_i_times`（`θ → θ_{M_col}`）
    _ = Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ))
          * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [neg_I_mul_eq_neg_of_I_mul ((thetaInteger M (inclusionNNtoZZ M) : ℝ) : ℂ)]
        -- 3 行目: `negative_i_times_complex_is_negation_of_i_times`（`z → (θ_{M_col})_ℂ`）を右辺から左辺へ
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [exp_neg_I_thetaInteger_zero_mode M hM]
        -- 4 行目: 準備の `exp(-i(θ_{M_col})_ℂ) = 1_ℂ`
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * ((Real.sin (-thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [real_inclusion_cos_neg (thetaInteger M (inclusionNNtoZZ M))]
        -- 5 行目: `cos_of_negated_real`（`θ → θ_{M_col}`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * (-((Real.sin (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ))
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [real_inclusion_sin_neg (thetaInteger M (inclusionNNtoZZ M))]
        -- 6 行目: `sin_of_negated_real`（`θ → θ_{M_col}`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * (-0)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [sin_thetaInteger_zero_mode M hM, ← complex_zero_eq_ofReal_zero]
        -- 7 行目: 準備の `sin θ_{M_col} = 0` と `0_ℂ = (0)_ℂ`（`inclusion_rr_to_cc`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * (((-1 : ℝ) : ℂ) * 0)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_neg_eq_ofReal_neg_one_mul (0 : ℂ)]
        -- 8 行目: `multiply_by_minus_one`（`z → 0_ℂ`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * ((Real.cos (thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)
            - Complex.I * 0
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_times_zero_is_zero ((-1 : ℝ) : ℂ)]
        -- 9 行目: `complex_times_zero_is_zero`（`z → -1_ℂ`）
    _ = Complex.I * 1 * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * 1 - Complex.I * 0 - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [cos_thetaInteger_zero_mode M hM, ← complex_one_eq_ofReal_one]
        -- 10 行目: 準備の `cos θ_{M_col} = 1` と `1_ℂ = (1)_ℂ`（`inclusion_rr_to_cc`）
    _ = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) :=
        gamma2_zero_mode_tail_eq_I_sinh_zeroModeEnergy P
        -- 11 行目: (1) の鎖の第 4 式から最後の式までの等号

end Ising2D
