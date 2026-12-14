/- 本文から参照用ノートへ移した共役添字の位相の具体版。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConjugateIndexOfHatZY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimIntegerMomentumSpecialValues
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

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
