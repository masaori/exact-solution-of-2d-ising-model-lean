/-
本文 `conjugate_index_of_hat_Z_Y` の具体版。
角度の計算、実数の指数、複素数の指数を本文の順に分ける。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimIntegerMomentumSpecialValues
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- 本文 (1): `θ_{M-μ}=2π-θ_μ`。 -/
theorem thetaInteger_conjugate (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    thetaInteger M ((M : ℤ) - μ) = 2 * Real.pi - thetaInteger M μ := by
  have hMR : (((inclusionNNtoZZ M : ℤ) : ℝ)) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Nat.cast_ne_zero.mpr (by omega)
  calc
    thetaInteger M ((M : ℤ) - μ)
        = 2 * Real.pi * (((((M : ℤ) - μ : ℤ) : ℝ))) /
            (((inclusionNNtoZZ M : ℤ) : ℝ)) := rfl
    _ = 2 * Real.pi * ((((M : ℤ) : ℝ) + (-(μ : ℝ)))) /
            (((inclusionNNtoZZ M : ℤ) : ℝ)) := by push_cast; ring
    _ = (2 * Real.pi * (((M : ℤ) : ℝ) + (-(μ : ℝ)))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [div_eq_mul_inv]
    _ = (2 * Real.pi * ((M : ℤ) : ℝ) + 2 * Real.pi * (-(μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [mul_add]
    _ = (2 * Real.pi * ((M : ℤ) : ℝ)) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ +
          (2 * Real.pi * (-(μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [add_mul]
    _ = 2 * Real.pi *
          (((M : ℤ) : ℝ) * (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹) +
          (-(2 * Real.pi * (μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by
          rw [mul_assoc, real_times_negation_is_negation_of_product]
    _ = 2 * Real.pi * 1 +
          (-(2 * Real.pi * (μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by
          have hnat : (M : ℝ) ≠ 0 := Nat.cast_ne_zero.mpr (by omega)
          simp only [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]
          rw [mul_inv_cancel₀ hnat]
    _ = 2 * Real.pi +
          -((2 * Real.pi * (μ : ℝ)) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹) := by ring
    _ = 2 * Real.pi + -(2 * Real.pi * (μ : ℝ) /
            (((inclusionNNtoZZ M : ℤ) : ℝ))) := by rw [div_eq_mul_inv]
    _ = 2 * Real.pi + -thetaInteger M μ := rfl
    _ = 2 * Real.pi - thetaInteger M μ := by rw [sub_eq_add_neg]

/-- 本文 (2) の第一の準備: 実数の指数を分配する。 -/
theorem integer_conjugate_exponent_real (M : ℕ) (hM : 2 ≤ M) (j μ : ℤ) :
    (j : ℝ) * thetaInteger M ((M : ℤ) - μ) =
      2 * Real.pi * (j : ℝ) + -((j : ℝ) * thetaInteger M μ) := by
  calc
    (j : ℝ) * thetaInteger M ((M : ℤ) - μ)
        = (j : ℝ) * (2 * Real.pi - thetaInteger M μ) := by rw [thetaInteger_conjugate M hM]
    _ = (j : ℝ) * (2 * Real.pi) - (j : ℝ) * thetaInteger M μ := mul_sub _ _ _
    _ = 2 * Real.pi * (j : ℝ) - (j : ℝ) * thetaInteger M μ := by rw [mul_comm (j : ℝ)]
    _ = 2 * Real.pi * (j : ℝ) + -((j : ℝ) * thetaInteger M μ) := sub_eq_add_neg _ _

/-- 本文 (2) の第二の準備: `(-i)(-x)_ℂ=i x_ℂ`。 -/
theorem integer_conjugate_neg_I_neg (x : ℝ) :
    (-Complex.I) * ((-x : ℝ) : ℂ) = Complex.I * (x : ℂ) := by
  calc
    (-Complex.I) * ((-x : ℝ) : ℂ)
        = (-Complex.I) * (((-1 : ℝ) * x : ℝ) : ℂ) := by rw [neg_one_mul]
    _ = (-Complex.I) * (((-1 : ℝ) : ℂ) * (x : ℂ)) := by rw [real_inclusion_mul]
    _ = ((-1 : ℂ) * Complex.I) * ((-1 : ℂ) * (x : ℂ)) := by norm_num
    _ = ((-1 : ℂ) * (-1 : ℂ)) * (Complex.I * (x : ℂ)) := by ring
    _ = 1 * (Complex.I * (x : ℂ)) := by norm_num
    _ = Complex.I * (x : ℂ) := one_mul _

/-- 本文 (2): 零モードを含む共役添字の位相。 -/
theorem integer_conjugate_phase (M : ℕ) (hM : 2 ≤ M) (μ j : ℤ)
    (hμ : IntegerMomentumIndex M μ) :
    Complex.exp ((-Complex.I) *
      ((((j : ℝ) * thetaInteger M (integerMomentumConjugateIndex M μ) : ℝ) : ℂ))) =
    Complex.exp (Complex.I * ((((j : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
  by_cases hzero : μ = (M : ℤ)
  · subst μ
    rw [integerMomentumConjugateIndex_zero]
    rw [show (M : ℤ) = inclusionNNtoZZ M by rw [inclusionNNtoZZ_eq_natCast]]
    rw [integerMomentum_zero_mode_negative_phase M hM j,
      integerMomentum_zero_mode_positive_phase M hM j]
  · have hconj : integerMomentumConjugateIndex M μ = (M : ℤ) - μ := by
      simp [integerMomentumConjugateIndex, hzero]
    rw [hconj]
    calc
      Complex.exp ((-Complex.I) *
          ((((j : ℝ) * thetaInteger M ((M : ℤ) - μ) : ℝ) : ℂ)))
          = Complex.exp ((-Complex.I) *
              (((2 * Real.pi * (j : ℝ) + -((j : ℝ) * thetaInteger M μ) : ℝ) : ℂ))) := by
                rw [integer_conjugate_exponent_real M hM]
      _ = Complex.exp ((-Complex.I) *
            (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ) +
             ((-((j : ℝ) * thetaInteger M μ) : ℝ) : ℂ))) := by rw [real_inclusion_add]
      _ = Complex.exp ((-Complex.I) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ)) +
            (-Complex.I) * ((-((j : ℝ) * thetaInteger M μ) : ℝ) : ℂ)) := by rw [mul_add]
      _ = Complex.exp ((-Complex.I) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ)) +
            Complex.I * ((((j : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
              rw [integer_conjugate_neg_I_neg]
      _ = Complex.exp ((-Complex.I) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) *
            Complex.exp (Complex.I * ((((j : ℝ) * thetaInteger M μ : ℝ) : ℂ))) :=
              (complex_scalar_exp_product _ _).symm
      _ = 1 * Complex.exp (Complex.I * ((((j : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
            rw [exp_neg_I_two_pi_integer_eq_one j]
      _ = Complex.exp (Complex.I * ((((j : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := one_mul _

end Ising2D
