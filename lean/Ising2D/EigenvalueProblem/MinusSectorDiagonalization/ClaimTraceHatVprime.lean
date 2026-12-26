/-
本文 `trace_of_hat_Vprime` の具体版。
`𝓜̂ = {1,…,M_col}` には符号つきの零モードも含める。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesHatVprime
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimRealInclusionPreservesSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimExpansionOfFiniteProductOfTwoTermSumsOfRealNumbers
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpOfFiniteSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealOneMinusHalfIsHalf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesHalfIsQuotientByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwiceQuotientByTwoIsOriginal
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesIsNegationOfProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfPositiveRealsIsPositive
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAtLeastOne
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshIsEven
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文 Step 1 のトレースの等号の鎖。 -/
theorem trace_Vprime_step1 {r : ℕ} (F : HatFermiSetup (r + 1)) :
    F.Vprime.trace = binaryWordComplexSum r
      (fun ε => ((Real.exp (F.gval (finsetOfBinWord ε)) : ℝ) : ℂ)) :=
  calc F.Vprime.trace
      = (F.Vprime * 1).trace := by rw [mul_identity_matrix_tensorPow]
    _ = (F.Vprime * binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε))).trace := by
          rw [← F.sum_Qproj_eq_binWordSum, F.sum_Qproj]
    _ = (binaryWordMatrixSum_tensorPow r (fun ε => F.Vprime * F.Qproj (finsetOfBinWord ε))).trace := by
          rw [mul_binaryWordMatrixSum_tensorPow]
    _ = binaryWordComplexSum r (fun ε => (F.Vprime * F.Qproj (finsetOfBinWord ε)).trace) :=
          trace_binaryWordMatrixSum_tensorPow (card_conf_is_at_least_one (r + 1)) r _
    _ = binaryWordComplexSum r
          (fun ε => (((Real.exp (F.gval (finsetOfBinWord ε)) : ℝ) : ℂ) • F.Qproj (finsetOfBinWord ε)).trace) := by
          congr 1; funext ε; rw [F.Vprime_mul_Qproj]
    _ = binaryWordComplexSum r
          (fun ε => ((Real.exp (F.gval (finsetOfBinWord ε)) : ℝ) : ℂ) * (F.Qproj (finsetOfBinWord ε)).trace) := by
          congr 1; funext ε; exact trace_smul_tensorPow (card_conf_is_at_least_one (r + 1)) _ _
    _ = binaryWordComplexSum r (fun ε => ((Real.exp (F.gval (finsetOfBinWord ε)) : ℝ) : ℂ) * 1) := by
          congr 1; funext ε; rw [F.trace_Qproj]
    _ = binaryWordComplexSum r (fun ε => ((Real.exp (F.gval (finsetOfBinWord ε)) : ℝ) : ℂ)) := by
          congr 1; funext ε; exact complex_numbers_form_a_field_mul_one _

/-- 本文 Step 2 の各語の指数を有限積へ変える鎖。 -/
theorem exp_gval_step2_product {r : ℕ} (F : HatFermiSetup (r + 1))
    (ε : Fin (r + 1) → Fin 2) :
    Real.exp (F.gval (finsetOfBinWord ε)) =
      ∏ j : Fin (r + 1), Real.exp
        (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2)) := by
  have hterm : ∀ j : Fin (r + 1),
      hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2)
        = hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 *
          ((if hatIdxOfFin j ∈ finsetOfBinWord ε then (1 : ℝ) else 0) - 1 / 2) := by
    intro j
    have hmem := hatIdxOfFin_mem_finsetOfBinWord ε j
    have heq : (((ε j : ℕ) : ℝ)) =
        (if hatIdxOfFin j ∈ finsetOfBinWord ε then (1 : ℝ) else 0) := by
      generalize ε j = e at hmem ⊢
      fin_cases e <;> simp_all
    exact congrArg (fun a : ℝ =>
      hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (a - 1 / 2)) heq
  calc Real.exp (F.gval (finsetOfBinWord ε))
      = Real.exp (∑ i : HatIdx (r + 1), hatEpsilon F.P (r + 1) i.1 *
          ((if i ∈ finsetOfBinWord ε then (1 : ℝ) else 0) - 1 / 2)) := by rw [gval]
    _ = Real.exp (∑ j : Fin (r + 1),
          hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2)) :=
          congrArg Real.exp
            ((finset_sum_real_eq_finite_sum_over_numbering hatIdxOfFin ⟨hatIdxOfFin_injective, hatIdxOfFin_surjective⟩ _).trans
              (Finset.sum_congr rfl fun j _ => (hterm j).symm))
    _ = ∏ j : Fin (r + 1), Real.exp
          (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2)) :=
          real_exp_of_finite_sum r _

/-- 本文 Step 2 の二進語の和を積へ展開する二つの等号。 -/
theorem sum_exp_gval_step2_expansion {r : ℕ} (F : HatFermiSetup (r + 1)) :
    binaryWordRealSum r (fun ε => Real.exp (F.gval (finsetOfBinWord ε))) =
      ∏ j : Fin (r + 1),
        (Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((1 : ℝ) - 1 / 2)) +
         Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((0 : ℝ) - 1 / 2))) :=
  calc binaryWordRealSum r (fun ε => Real.exp (F.gval (finsetOfBinWord ε)))
      = binaryWordRealSum r (fun ε => ∏ j : Fin (r + 1), Real.exp
          (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2))) := by
          congr 1; funext ε; exact F.exp_gval_step2_product ε
    _ = ∏ j : Fin (r + 1),
          (Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((1 : ℝ) - 1 / 2)) +
           Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((0 : ℝ) - 1 / 2))) :=
          by simpa only [Fin.val_one, Fin.val_zero, inclusion_zz_to_rr_of_one, inclusion_zz_to_rr_zero] using (expansion_of_finite_product_of_two_term_sums_of_real r
            (fun j e => Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((e : ℕ) : ℝ) - 1 / 2)))).symm

/-- 本文 Step 2 の積の各因子を `2 cosh(ε̂_μ/2)` にする鎖。 -/
theorem prod_step2_cosh_general {r : ℕ} (g : Fin (r + 1) → ℝ) :
    (∏ j : Fin (r + 1),
        (Real.exp (g j * ((1 : ℝ) - 1 / 2)) +
         Real.exp (g j * ((0 : ℝ) - 1 / 2)))) =
      ∏ j : Fin (r + 1), 2 * Real.cosh (g j / 2) := by
  calc (∏ j : Fin (r + 1), (Real.exp (g j * ((1 : ℝ) - 1 / 2)) + Real.exp (g j * ((0 : ℝ) - 1 / 2))))
      = ∏ j : Fin (r + 1), (Real.exp (g j * (1 / 2)) + Real.exp (g j * ((0 : ℝ) - 1 / 2))) := by
          rw [real_one_minus_half_is_half]
    _ = ∏ j : Fin (r + 1), (Real.exp (g j * (1 / 2)) + Real.exp (g j * (-(1 / 2)))) := by
          simp only [zero_sub]
    _ = ∏ j : Fin (r + 1), (Real.exp (g j * (1 / 2)) + Real.exp (-(g j * (1 / 2)))) := by
          refine Finset.prod_congr rfl fun j _ => ?_
          rw [real_times_negation_is_negation_of_product (g j) (1 / 2)]
    _ = ∏ j : Fin (r + 1), (Real.exp (g j / 2) + Real.exp (-(g j / 2))) := by
          refine Finset.prod_congr rfl fun j _ => ?_
          rw [real_times_half_is_quotient_by_two (g j)]
    _ = ∏ j : Fin (r + 1), 2 * ((Real.exp (g j / 2) + Real.exp (-(g j / 2))) / 2) := by
          refine Finset.prod_congr rfl fun j _ => ?_
          rw [real_twice_quotient_by_two_is_original]
    _ = ∏ j : Fin (r + 1), 2 * Real.cosh (g j / 2) := by
          refine Finset.prod_congr rfl fun j _ => ?_
          rw [← (real_cosh_sinh_eq (g j / 2)).1]

theorem prod_step2_cosh {r : ℕ} (F : HatFermiSetup (r + 1)) :
    (∏ j : Fin (r + 1),
        (Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((1 : ℝ) - 1 / 2)) +
         Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((0 : ℝ) - 1 / 2)))) =
      ∏ j : Fin (r + 1), 2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) :=
  prod_step2_cosh_general _

/-- 本文 Step 5 のトレースの等号の鎖。 -/
theorem trace_Vprime_step5 {r : ℕ} (F : HatFermiSetup (r + 1)) :
    F.Vprime.trace =
      ((∏ j : Fin (r + 1), 2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) : ℝ) : ℂ) :=
  calc F.Vprime.trace
      = binaryWordComplexSum r (fun ε => ((Real.exp (F.gval (finsetOfBinWord ε)) : ℝ) : ℂ)) :=
          F.trace_Vprime_step1
    _ = ((binaryWordRealSum r (fun ε => Real.exp (F.gval (finsetOfBinWord ε))) : ℝ) : ℂ) :=
          binaryWordComplexSum_ofReal r _
    _ = ((∏ j : Fin (r + 1),
          (Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((1 : ℝ) - 1 / 2)) +
           Real.exp (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * ((0 : ℝ) - 1 / 2))) : ℝ) : ℂ) := by
          rw [F.sum_exp_gval_step2_expansion]
    _ = ((∏ j : Fin (r + 1), 2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) : ℝ) : ℂ) := by
          rw [F.prod_step2_cosh]

/-- 本文 Step 3 の逆元が射影へ作用する等号の鎖。 -/
theorem Vprime_inv_mul_Qproj (T : Finset (HatIdx M)) :
    (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) * F.Qproj T =
      ((Real.exp (-(F.gval T)) : ℝ) : ℂ) • F.Qproj T :=
  calc (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) * F.Qproj T
      = (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((1 : ℂ) • F.Qproj T) := by
          rw [one_smul_tensorPow]
    _ = (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          (((Real.exp 0 : ℝ) : ℂ) • F.Qproj T) := by
          rw [real_scalar_exp_zero, Complex.ofReal_one]
    _ = (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          (((Real.exp (-(F.gval T) + F.gval T) : ℝ) : ℂ) • F.Qproj T) := by
          rw [neg_add_cancel]
    _ = (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          (((Real.exp (-(F.gval T)) * Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T) := by
          rw [← real_scalar_exp_product]
    _ = (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          ((((Real.exp (-(F.gval T)) : ℝ) : ℂ) * ((Real.exp (F.gval T) : ℝ) : ℂ)) • F.Qproj T) := by
          rw [real_inclusion_mul]
    _ = (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          (((Real.exp (-(F.gval T)) : ℝ) : ℂ) • (((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T)) := by
          rw [scalar_multiple_is_associative_tensorPow]
    _ = ((Real.exp (-(F.gval T)) : ℝ) : ℂ) •
          ((((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
            (((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T)) := mul_smul_matrix_tensorPow _ _ _
    _ = ((Real.exp (-(F.gval T)) : ℝ) : ℂ) •
          ((((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (F.Vprime * F.Qproj T)) := by
          rw [F.Vprime_mul_Qproj T]
    _ = ((Real.exp (-(F.gval T)) : ℝ) : ℂ) •
          (((((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) * F.Vprime) * F.Qproj T) := by
          rw [mat_mult_associative_tensorPow]
    _ = ((Real.exp (-(F.gval T)) : ℝ) : ℂ) • ((1 : TensorPow M) * F.Qproj T) := by
          rw [← F.VprimeUnits_val, F.VprimeUnits.inv_mul]
    _ = ((Real.exp (-(F.gval T)) : ℝ) : ℂ) • F.Qproj T := by
          rw [identity_matrix_mul_tensorPow]

/-- 本文 `eigenvalues_of_inverse_of_hat_Vprime`。 -/
theorem eigenvalues_of_inverse_of_hat_Vprime (T : Finset (HatIdx M)) :
    (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) * F.Qproj T =
      ((Real.exp (-(F.gval T)) : ℝ) : ℂ) • F.Qproj T :=
  F.Vprime_inv_mul_Qproj T

/-- 本文 Step 3 の逆元のトレースの等号の鎖。 -/
theorem trace_Vprime_inv_step3 {r : ℕ} (F : HatFermiSetup (r + 1)) :
    ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1))).trace =
      ((binaryWordRealSum r (fun ε => Real.exp (-(F.gval (finsetOfBinWord ε)))) : ℝ) : ℂ) :=
  calc ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1))).trace
      = ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1)) * 1).trace := by
          rw [mul_identity_matrix_tensorPow]
    _ = ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1)) *
          binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε))).trace := by
          rw [← F.sum_Qproj_eq_binWordSum, F.sum_Qproj]
    _ = (binaryWordMatrixSum_tensorPow r (fun ε =>
          (((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1)) *
            F.Qproj (finsetOfBinWord ε))).trace := by
          rw [mul_binaryWordMatrixSum_tensorPow]
    _ = binaryWordComplexSum r (fun ε =>
          ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1)) *
            F.Qproj (finsetOfBinWord ε)).trace) := trace_binaryWordMatrixSum_tensorPow (card_conf_is_at_least_one (r + 1)) r _
    _ = binaryWordComplexSum r (fun ε =>
          (((Real.exp (-(F.gval (finsetOfBinWord ε))) : ℝ) : ℂ) •
            F.Qproj (finsetOfBinWord ε)).trace) := by
          congr 1; funext ε; rw [F.eigenvalues_of_inverse_of_hat_Vprime]
    _ = binaryWordComplexSum r (fun ε =>
          ((Real.exp (-(F.gval (finsetOfBinWord ε))) : ℝ) : ℂ) *
            (F.Qproj (finsetOfBinWord ε)).trace) := by
          congr 1; funext ε; exact trace_smul_tensorPow (card_conf_is_at_least_one (r + 1)) _ _
    _ = binaryWordComplexSum r (fun ε =>
          ((Real.exp (-(F.gval (finsetOfBinWord ε))) : ℝ) : ℂ) * 1) := by
          congr 1; funext ε; rw [F.trace_Qproj]
    _ = binaryWordComplexSum r (fun ε =>
          ((Real.exp (-(F.gval (finsetOfBinWord ε))) : ℝ) : ℂ)) := by
          congr 1; funext ε; exact complex_numbers_form_a_field_mul_one _
    _ = ((binaryWordRealSum r (fun ε => Real.exp (-(F.gval (finsetOfBinWord ε)))) : ℝ) : ℂ) :=
          binaryWordComplexSum_ofReal r _

/-- 本文 Step 3 の `exp(-ĝ(ε))` を有限積へ変える鎖。 -/
theorem exp_neg_gval_step3_product {r : ℕ} (F : HatFermiSetup (r + 1))
    (ε : Fin (r + 1) → Fin 2) :
    Real.exp (-(F.gval (finsetOfBinWord ε))) =
      ∏ j : Fin (r + 1), Real.exp
        ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * (((ε j : ℕ) : ℝ) - 1 / 2)) := by
  have hterm : ∀ j : Fin (r + 1),
      hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2) =
      hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 *
        ((if hatIdxOfFin j ∈ finsetOfBinWord ε then (1 : ℝ) else 0) - 1 / 2) := by
    intro j
    have hmem := hatIdxOfFin_mem_finsetOfBinWord ε j
    have heq : (((ε j : ℕ) : ℝ)) =
        (if hatIdxOfFin j ∈ finsetOfBinWord ε then (1 : ℝ) else 0) := by
      generalize ε j = e at hmem ⊢
      fin_cases e <;> simp_all
    exact congrArg (fun a : ℝ =>
      hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (a - 1 / 2)) heq
  calc Real.exp (-(F.gval (finsetOfBinWord ε)))
      = Real.exp (-(∑ i : HatIdx (r + 1), hatEpsilon F.P (r + 1) i.1 *
          ((if i ∈ finsetOfBinWord ε then (1 : ℝ) else 0) - 1 / 2))) := by rw [gval]
    _ = Real.exp (-(∑ j : Fin (r + 1), hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 *
          (((ε j : ℕ) : ℝ) - 1 / 2))) :=
          congrArg (fun s : ℝ => Real.exp (-s))
            ((finset_sum_real_eq_finite_sum_over_numbering hatIdxOfFin ⟨hatIdxOfFin_injective, hatIdxOfFin_surjective⟩ _).trans
              (Finset.sum_congr rfl fun j _ => (hterm j).symm))
    _ = Real.exp (∑ j : Fin (r + 1),
          -(hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 * (((ε j : ℕ) : ℝ) - 1 / 2))) := by
          rw [finite_sum_of_negated_real_numbers (r + 1)]
    _ = Real.exp (∑ j : Fin (r + 1),
          (-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * (((ε j : ℕ) : ℝ) - 1 / 2)) := by
          refine congrArg Real.exp (Finset.sum_congr rfl fun j _ => ?_)
          exact (real_negation_times_is_negation_of_product _ _).symm
    _ = ∏ j : Fin (r + 1), Real.exp
          ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * (((ε j : ℕ) : ℝ) - 1 / 2)) :=
          real_exp_of_finite_sum r _

theorem sum_exp_neg_gval_step3_expansion {r : ℕ} (F : HatFermiSetup (r + 1)) :
    binaryWordRealSum r (fun ε => Real.exp (-(F.gval (finsetOfBinWord ε)))) =
      ∏ j : Fin (r + 1),
        (Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * ((1 : ℝ) - 1 / 2)) +
         Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * ((0 : ℝ) - 1 / 2))) :=
  calc binaryWordRealSum r (fun ε => Real.exp (-(F.gval (finsetOfBinWord ε))))
      = binaryWordRealSum r (fun ε => ∏ j : Fin (r + 1), Real.exp
          ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * (((ε j : ℕ) : ℝ) - 1 / 2))) := by
          congr 1; funext ε; exact F.exp_neg_gval_step3_product ε
    _ = ∏ j : Fin (r + 1),
        (Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * ((1 : ℝ) - 1 / 2)) +
         Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * ((0 : ℝ) - 1 / 2))) := by
          simpa only [Fin.val_one, Fin.val_zero, inclusion_zz_to_rr_of_one, inclusion_zz_to_rr_zero] using (expansion_of_finite_product_of_two_term_sums_of_real r
            (fun j e => Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) *
              (((e : ℕ) : ℝ) - 1 / 2)))).symm

/-- 本文 Step 3 の `tr((V̂′)⁻¹)=tr(V̂′)`。 -/
theorem trace_Vprime_inv {r : ℕ} (F : HatFermiSetup (r + 1)) :
    ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1))).trace =
      F.Vprime.trace :=
  calc ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1))).trace
      = ((binaryWordRealSum r (fun ε => Real.exp (-(F.gval (finsetOfBinWord ε)))) : ℝ) : ℂ) :=
          F.trace_Vprime_inv_step3
    _ = ((∏ j : Fin (r + 1),
          (Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * ((1 : ℝ) - 1 / 2)) +
           Real.exp ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) * ((0 : ℝ) - 1 / 2))) : ℝ) : ℂ) := by
          rw [F.sum_exp_neg_gval_step3_expansion]
    _ = ((∏ j : Fin (r + 1), 2 * Real.cosh
          ((-hatEpsilon F.P (r + 1) (hatIdxOfFin j).1) / 2) : ℝ) : ℂ) := by
          exact congrArg (fun x : ℝ => (x : ℂ))
            (prod_step2_cosh_general (fun j => -hatEpsilon F.P (r + 1) (hatIdxOfFin j).1))
    _ = ((∏ j : Fin (r + 1), 2 * Real.cosh
          (-(hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2)) : ℝ) : ℂ) := by
          congr 1; apply Finset.prod_congr rfl; intro j _; rw [neg_div]
    _ = ((∏ j : Fin (r + 1), 2 * Real.cosh
          (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) : ℝ) : ℂ) := by
          congr 1; apply Finset.prod_congr rfl; intro j _
          rw [cosh_is_even (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2)]
    _ = F.Vprime.trace := (F.trace_Vprime_step5).symm

/-- 本文 Step 4 の各因子の正値性。 -/
theorem two_cosh_half_step4 (x : ℝ) : 2 * Real.cosh (x / 2) > 0 :=
  calc 2 * Real.cosh (x / 2)
      ≥ 2 * 1 := mul_le_mul_of_nonneg_left (cosh_at_least_one (x / 2)) real_zero_less_than_two.le
    _ = 2 := mul_one 2
    _ > 0 := real_zero_less_than_two

theorem prod_two_cosh_half_pos_step4 {r : ℕ} (F : HatFermiSetup (r + 1)) :
    ∏ j : Fin (r + 1),
      2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) > 0 :=
  finite_product_of_positive_reals_is_positive r _ fun j =>
    two_cosh_half_step4 (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1)

/-- 本文 `trace_of_hat_Vprime` の二つの等号と実数の積の正値性。 -/
theorem trace_of_hat_Vprime {r : ℕ} (F : HatFermiSetup (r + 1)) :
    0 < (∏ j : Fin (r + 1),
      2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2)) ∧
    F.Vprime.trace =
      ((∏ j : Fin (r + 1),
        2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) : ℝ) : ℂ) ∧
    ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1))).trace =
      ((∏ j : Fin (r + 1),
        2 * Real.cosh (hatEpsilon F.P (r + 1) (hatIdxOfFin j).1 / 2) : ℝ) : ℂ) :=
  ⟨F.prod_two_cosh_half_pos_step4, F.trace_Vprime_step5,
    (F.trace_Vprime_inv).trans F.trace_Vprime_step5⟩

end HatFermiSetup

end Ising2D
