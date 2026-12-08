/-
# `((V_1^{(-)})^{1/2})^2 = V_1^{(-)}` の仮置き（`trace_of_epsilon_V_minus` の Step 1 が引くための具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_V1_minus_square_root_property` の主張と証明）

`trace_of_epsilon_V_minus` の Step 1 の 4 行目は `V1_minus_square_root_property` の `BB = V_1^{(-)}` を引く。
その主張の具体版（欄 `lean`）はこのファイルを書いた時点で本文に無いので、ここに同じ主張を本文の 9 行と 1 対 1 の `calc` で置く。
主張の具体版が別に置かれたら、`ClaimTraceOfEpsilonVMinusReduction.lean` の `trace_epsilon_VMinusOfTransfer` の 4 行目をその宣言へ
差し替えて、このファイルを消す（同じ内容の宣言を二つ持たない）。名前空間を `Ising2D.TraceOfEpsilonVMinusStandIn` に分けたのは、
主張の具体版と名前が重ならないようにするためである。

| 人手 | Lean |
| --- | --- |
| 準備の `c + c = iκ` の 10 行（`c := (i·2_ℂ^{-1})κ`） | `half_I_mul_add_self` の `calc` の 10 段 |
| `def_V1_minus_square_root` の `i/2` の読み `i·2_ℂ^{-1}`（`def_complex_quotient`）と `2_ℂ := (2_ℝ)_ℂ` | `V1minusHalf_coeff_eq` |
| 主張の 9 行 `((V_1^{(-)})^{1/2})^2 = ⋯ = V_1^{(-)}` | `V1_minus_square_root_property` の `calc` の 9 段 |
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1Minus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimOnePlusOneIsTwoInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionOfOneHalfIsInverseOfTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct

namespace Ising2D.TraceOfEpsilonVMinusStandIn

open Ising2D Matrix

variable {M : ℕ}

/-- 本文 `V1_minus_square_root_property` の準備: `c := (i·2_ℂ^{-1})κ` について `c + c = iκ` の 10 行。 -/
theorem half_I_mul_add_self (κ c : ℂ) (hc : c = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * κ) :
    c + c = Complex.I * κ :=
  calc c + c
      = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * κ + (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * κ := by
        rw [hc]                                         -- `c` の定義を 2 箇所へ
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ + κ) := (complex_numbers_form_a_field_mul_add _ _ _).symm
                                                        -- 分配律
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ * 1 + κ * 1) := by
        rw [complex_numbers_form_a_field_mul_one]       -- `1_ℂ` は積の単位元。2 箇所へ
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ * (1 + 1)) := by
        rw [complex_numbers_form_a_field_mul_add κ]     -- 分配律
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ * ((2 : ℝ) : ℂ)) := by
        rw [complex_one_add_one_eq_ofReal_two]          -- `one_plus_one_is_two_in_cc`（`2_ℂ` は `def_V1_plus_square_root` の `(2_ℝ)_ℂ`）
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (((2 : ℝ) : ℂ) * κ) := by
        rw [complex_numbers_form_a_field_mul_comm κ]    -- 積の可換律
    _ = Complex.I * (((2 : ℝ) : ℂ)⁻¹ * (((2 : ℝ) : ℂ) * κ)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                        -- 積の結合律
    _ = Complex.I * ((((2 : ℝ) : ℂ)⁻¹ * ((2 : ℝ) : ℂ)) * κ) := by
        rw [complex_numbers_form_a_field_mul_assoc]     -- 積の結合律
    _ = Complex.I * (1 * κ) := by
        rw [complex_inv_mul_cancel _ real_inclusion_two_ne_zero] -- `2_ℂ^{-1}` は `2_ℂ ∈ ℂ^×` の逆元（`multiplicative_group_of_cc`）
    _ = Complex.I * κ := by
        rw [complex_numbers_form_a_field_one_mul]       -- `1_ℂ` は積の単位元

/-- `def_V1_minus_square_root` の `i/2` の読み `i·2_ℂ^{-1}`（`def_complex_quotient` の商 `z → i, w → 2_ℂ`）:
Lean の定義の係数 `(√-1 / 2)κ` を人手の `(i·2_ℂ^{-1})κ` へ直す。`2_ℂ := (2_ℝ)_ℂ` は `complex_two_eq_ofReal_two`。 -/
theorem V1minusHalf_coeff_eq (K1 : ℝ) :
    (Complex.I / 2) * (K1 : ℂ) = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) := by
  rw [div_eq_mul_inv, complex_two_eq_ofReal_two]        -- `def_complex_quotient` と `2_ℂ := (2_ℝ)_ℂ`

/-- 本文 `V1_minus_square_root_property` の仮置き: `((V_1^{(-)})^{1/2})^2 = V_1^{(-)}`（`A^2 := AA`）。
本文の 9 行と `calc` の 9 段が 1 対 1 である。`κ := (K_1)_ℂ` は Lean の `(K1 : ℂ)`。 -/
theorem V1_minus_square_root_property (K1 : ℝ) :
    V1minusHalf M K1 ^ 2 = V1minus M K1 := by
  -- 準備: `c := (i·2_ℂ^{-1})κ`、`X := cH_1^{(-)}`、`c_1 := c`、`c_2 := c`
  obtain ⟨c, hc⟩ : ∃ c : ℂ, c = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) := ⟨_, rfl⟩
  obtain ⟨X, hX⟩ : ∃ X : TensorPow M, X = c • H1minus M := ⟨_, rfl⟩
  -- 準備の `XX = XX`（等号の反射律）
  have hXX : X * X = X * X := rfl
  calc V1minusHalf M K1 ^ 2
      = V1minusHalf M K1 * V1minusHalf M K1 := sq _     -- `A^2 := AA`
    _ = matExp X * matExp X := by
        rw [V1minusHalf, V1minusHalf_coeff_eq, ← hc, ← hX]
                                                        -- `def_V1_minus_square_root` と `X` の定義を 2 箇所へ
    _ = matExp (X + X) := matrix_exp_product X X hXX
                                                        -- `theorem_exp_product`（`A, B → X`）と準備の `XX = XX`
    _ = matExp (c • H1minus M + c • H1minus M) := by
        rw [hX]                                         -- `X` の定義を 2 箇所へ
    _ = matExp (∑ j : Fin 2, (![c, c] j) • H1minus M) := by
        rw [Fin.sum_univ_castSucc, Fin.sum_univ_one]; rfl
                                                        -- `c_1 = c_2 = c` と `def_finite_sum_of_matrices` の `r = 1` と `r + 1 = 2` の段
    _ = matExp ((∑ j : Fin 2, ![c, c] j) • H1minus M) := by
        rw [finite_sum_smul_one_tensorPow 1]            -- `finite_sum_of_scalar_multiples_of_one_matrix`（`r → 2`、`A → H_1^{(-)}`）
    _ = matExp ((c + c) • H1minus M) := by
        rw [finset_sum_fin_complex_eq_finite_sum_of_complex_numbers.2.2 1 le_rfl (![c, c])
            (fun i => ![c, c] (Fin.castSucc i))
            (fun i j h => congrArg (![c, c]) ((finIndexToZZ_bijective_onto_index_set 2).1 (Fin.castSucc i) j h))
            1 ((finIndexToZZ_eq_iff_val_add_one_eq _ _).2 rfl),
          finset_sum_fin_complex_eq_finite_sum_of_complex_numbers.2.1 _ 0 rfl]; rfl
                                                        -- `def_finite_sum_of_complex_numbers`（`m → 1`）の `m = 1` と `m + 1 = 2` の段と `c_1 = c_2 = c`
    _ = matExp ((Complex.I * (K1 : ℂ)) • H1minus M) := by
        rw [half_I_mul_add_self (K1 : ℂ) c hc]          -- 準備の `c + c = iκ`
    _ = V1minus M K1 := rfl                             -- `def_V1_minus`

end Ising2D.TraceOfEpsilonVMinusStandIn
