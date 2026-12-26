/-
# 非負整数倍の複素指数（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts`
（ラベル **`complex_exp_of_natural_number_multiple_is_power`**）。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- **人手 `complex_exp_of_natural_number_multiple_is_power`**: 非負整数倍の指数は冪。 -/
theorem complex_exp_of_natural_number_multiple_is_power (n : ℕ) (z : ℂ) :
    Complex.exp (((((n : ℤ) : ℝ) : ℂ) * z)) = Complex.exp z ^ n := by
  induction n with
  | zero =>
      calc
        Complex.exp (((((0 : ℕ) : ℤ) : ℝ) : ℂ) * z)
            = Complex.exp ((((0 : ℤ) : ℝ) : ℂ) * z) := rfl
        _ = Complex.exp (((0 : ℝ) : ℂ) * z) := by rw [inclusion_zz_to_rr_zero_intCast]
        _ = Complex.exp ((0 : ℂ) * z) := by rw [complex_zero_eq_ofReal_zero]
        _ = Complex.exp 0 := by rw [complex_zero_times_is_zero]
        _ = 1 := complex_scalar_exp_zero
        _ = Complex.exp z ^ 0 := ((complex_pow_zero_and_succ _).1).symm
  | succ n ih =>
      have hnat : ((((n + 1 : ℕ) : ℤ) : ℝ) : ℂ) = (((((n : ℤ) + 1 : ℤ) : ℝ) : ℂ)) :=
        congrArg (fun k : ℤ => ((k : ℝ) : ℂ)) (Int.natCast_succ n)
      calc
        Complex.exp (((((n + 1 : ℕ) : ℤ) : ℝ) : ℂ) * z)
            = Complex.exp (((((n : ℤ) + 1 : ℤ) : ℝ) : ℂ) * z) := by rw [hnat]
        _ = Complex.exp (((((n : ℤ) : ℝ) + 1 : ℝ) : ℂ) * z) := by
              rw [inclusion_zz_to_rr_of_successor]
        _ = Complex.exp (((((n : ℤ) : ℝ) : ℂ) + 1) * z) := by
              rw [← real_inclusion_add, complex_one_eq_ofReal_one]
        _ = Complex.exp (((((n : ℤ) : ℝ) : ℂ) * z) + 1 * z) := by
              rw [complex_numbers_form_a_field_add_mul]
        _ = Complex.exp (((((n : ℤ) : ℝ) : ℂ) * z) + z) := by
              rw [complex_numbers_form_a_field_one_mul]
        _ = Complex.exp (((((n : ℤ) : ℝ) : ℂ) * z)) * Complex.exp z :=
              (complex_scalar_exp_product _ _).symm
        _ = Complex.exp z ^ n * Complex.exp z := by rw [ih]
        _ = Complex.exp z ^ (n + 1) := ((complex_pow_zero_and_succ _).2 n).symm

end Ising2D
