/-
# `V^{(+)}` は正定値（**具体版**）

対応する人手証明（`V_plus_is_positive_definite`、`V_plus_is_invertible`、`trace_V_plus_is_positive`。
`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）。
本文から参照用ノートへ退避した `V_plus_inverse_is_positive_definite`、`V_plus_inverse_positive_and_trace_positivity` の形式化の記録は
`RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimVPlusInverseIsPositiveDefinite.lean` にある。

**必要十分版は置かない。** この主張は `S_1^{(+)}, S_2` というこの模型の具体的な対象についての
主張であり、取り払える一般構造が無い。使っている一般論（エルミート行列の `exp` が正定値、
`B^* A B` が正定値、正実数倍が正定値）は数学的道具立て「トレース・共役転置・正定値性」の
`Ising2D/MathematicalTools/TraceConjugateTransposeAndPositiveDefiniteness/` に置いてある。合同変換と正実数倍とトレースは、
`Mat(2^M, ℂ)` の場合の具体版（`ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace.lean` の `congruence_preserves_positive_definite_tensorPow`・
`positive_real_multiple_preserves_positive_definite_tensorPow`・`trace_of_positive_definite_is_positive_tensorPow`）、
`exp` の正定値性は `TensorPow M` で述べた `posDef_exp_of_isHermitian`（`ClaimPositiveDefinite.lean`）を引く。

## 記号

`S_1^{(+)} := i(K_1)_ℂH_1^{(+)}` は `(Complex.I * K1) • H1plus M`、`S_2 := i(K_2^*)_ℂH_2` は `(Complex.I * K2star) • H2 M`、
`\tfrac12 S_1^{(+)} = (\tfrac12)_ℂ S_1^{(+)}` は `(1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)` と書く（Lean の `K1`・`K2star` は
はじめから `ℂ` の元で、包含 `(·)_ℂ` は書かない。`(1 / 2 : ℂ)` が人手の `(\tfrac12)_ℂ` に当たる）。
人手の `V^{(+)}`（`def_V_plus`。`V_2` は `def_transfer_matrix` の `V_2`）は `Ising2D.VPlusOfTransfer` で、主張は
`VPlusOfTransfer_eq_smul`（Step 1。`V_2` の鎖が `V2_exponential_representation` を引く）・`VPlusOfTransfer_posDef`・`trace_VPlusOfTransfer_pos` である。
`V_2` を `V2H2Form`（`s2`, `K2star` は独立な引数）で書いた補助の一般形 `Ising2D.VPlus`（`EigenvalueProblem/ReductionToATheta/DefinitionVPlus.lean`。
人手の `V_2` の値では `VPlusOfTransfer_eq_VPlus`）についての同じ主張が `VPlus_eq_smul`・`VPlus_posDef`・`trace_VPlus_pos` で、
一般の `s2`, `K2star` で述べた章の定理（`V_plus_is_invertible`・`constant_c_value_even_sector` の Step 1 など）が使う。
Step 2〜3 は両者に共通の `posDef_smul_expHalfS1plus_expS2_expHalfS1plus_of_real` である。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesInverseOfTwoIIsInverseOfTwoInCC
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPositiveDefinite
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimIHPauliForm
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionVPlus
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimTraceCheckVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionOfOneHalfIsInverseOfTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionConjugateTransposeAndHermitian
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative

namespace Ising2D

open Matrix
open scoped ComplexOrder

section VPlus

variable {M : ℕ}

/-- **原文 `V_plus_is_positive_definite` の statement の表示（Step 1）**:
`V^{(+)} = ((2s_2)^{M/2})_ℂ exp(½S_1^{(+)}) exp(S_2) exp(½S_1^{(+)})`。
`calc` は人手の最後の鎖で `def_V_plus` を使った後、`(V_1^{(+)})^{1/2}` と `V_2` の鎖を代入する。
`(V_1^{(+)})^{1/2}` の係数では `i/2 = i·2_ℂ⁻¹`、`real_inclusion_of_one_half_is_inverse_of_two`、
ℂ の積の交換律と結合律、`scalar_multiple_is_associative` を順に使う。
- 2 行目（`K_1` の包含 `(K_1)_ℂ`）: Lean の `K1 : ℂ` がはじめから複素数である。
- 8・9 行目（`S_1^{(+)}` の置き方、主張の略記）: Lean は `(1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)` をそのまま書く。
- `V_2` の鎖の 2 つの包含の行: 2 行目と同じ理由。
人手の括弧の省略（`mat_mult_associative`）は、Lean の積が左結合なので要らない。 -/
theorem VPlus_eq_smul (s2 : ℝ) (K1 K2star : ℂ) :
    VPlus M s2 K1 K2star
      = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
        • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
            * matExp ((Complex.I * K2star) • H2 M)
            * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) := by
  calc VPlus M s2 K1 K2star
      = V1plusHalf M K1 * V2H2Form M s2 K2star * V1plusHalf M K1 := by
        -- `def_V_plus`
        rw [VPlus]
    _ = matExp (((Complex.I / 2) * K1) • H1plus M) * V2H2Form M s2 K2star
          * matExp (((Complex.I / 2) * K1) • H1plus M) := by
        -- `(V_1^{(+)})^{1/2}` の鎖の 1 行目（`def_V1_plus_square_root`）
        rw [V1plusHalf]
    _ = matExp (((Complex.I * (2 : ℂ)⁻¹) * K1) • H1plus M) * V2H2Form M s2 K2star
          * matExp (((Complex.I * (2 : ℂ)⁻¹) * K1) • H1plus M) := by
        rw [complex_div_eq_mul_inv Complex.I 2 complex_two_ne_zero_by_re] -- `def_complex_quotient` の `i/2 = i·2_ℂ⁻¹`
    _ = matExp (((Complex.I * ((1 / 2 : ℝ) : ℂ)) * K1) • H1plus M) * V2H2Form M s2 K2star
          * matExp (((Complex.I * ((1 / 2 : ℝ) : ℂ)) * K1) • H1plus M) := by
        exact congrArg
          (fun z : ℂ => matExp (((Complex.I * z) * K1) • H1plus M) * V2H2Form M s2 K2star
            * matExp (((Complex.I * z) * K1) • H1plus M))
          real_inclusion_half_eq_inv_two.symm -- `real_inclusion_of_one_half_is_inverse_of_two`
    _ = matExp (((((1 / 2 : ℝ) : ℂ) * Complex.I) * K1) • H1plus M) * V2H2Form M s2 K2star
          * matExp (((((1 / 2 : ℝ) : ℂ) * Complex.I) * K1) • H1plus M) := by
        rw [complex_numbers_form_a_field_mul_comm Complex.I ((1 / 2 : ℝ) : ℂ)]       -- ℂ の積の交換律
    _ = matExp (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) * V2H2Form M s2 K2star
          * matExp (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) := by
        push_cast
        rfl
    _ = matExp (((1 / 2 : ℂ) * (Complex.I * K1)) • H1plus M) * V2H2Form M s2 K2star
          * matExp (((1 / 2 : ℂ) * (Complex.I * K1)) • H1plus M) := by
        -- `(V_1^{(+)})^{1/2}` の鎖の 6 行目（ℂ の積の結合律 `((1/2)_ℂ i)K_1 = (1/2)_ℂ(iK_1)`）
        rw [complex_numbers_form_a_field_mul_assoc (1 / 2 : ℂ) Complex.I K1]
    _ = matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) * V2H2Form M s2 K2star
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) := by
        -- `(V_1^{(+)})^{1/2}` の鎖の 7 行目 `scalar_multiple_is_associative`（`a → (1/2)_ℂ`、`b → i(K_1)_ℂ`、`A → H_1^{(+)}`。
        -- 具体版 `scalar_multiple_is_associative_tensorPow` を右辺から左辺へ）。8・9 行目は書き換えが要らない
        rw [← scalar_multiple_is_associative_tensorPow]
    _ = matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
          * (((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) • matExp ((Complex.I * K2star) • H2 M))
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) := by
        -- `V_2` の鎖（`V2_exponential_representation` の右辺、`K_2^*` の包含、`S_2 = i(K_2^*)_ℂH_2`）。人手の最後の鎖の「上の二つの鎖」の代入
        rw [V2H2Form]
    _ = (((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
              * matExp ((Complex.I * K2star) • H2 M)))
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) := by
        -- `scalar_multiple_factors_out_of_right_factor`（`B(cA) = c(BA)`）
        rw [mul_smul_matrix_tensorPow]
    _ = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
              * matExp ((Complex.I * K2star) • H2 M)
              * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) := by
        -- `scalar_multiple_factors_out_of_left_factor`（`(c(BA))B = c((BA)B)`）
        rw [smul_mul_matrix_tensorPow]

/-- 人手 `V_2` の鎖と最後の鎖（`V_plus_is_positive_definite` の Step 1）を、人手 `def_V_plus` の `V^{(+)}`（`VPlusOfTransfer`、
`V_2` は `def_transfer_matrix` の `V_2`、`K_2 > 0`）について書いたもの:
`V^{(+)} = ((2s_2)^{M/2})_ℂ exp(½S_1^{(+)}) exp(S_2) exp(½S_1^{(+)})`（`s_2 = sinh 2K_2`、`S_2 = i(K_2^*)_ℂH_2`）。
`calc` の 1 段目が人手の最後の鎖の 1 行目（`def_V_plus`）、2〜4 段目が `(V_1^{(+)})^{1/2}` の鎖（`VPlus_eq_smul` の 2〜4 段目と同じ）、
5 段目が `V_2` の鎖（1 行目の `V2_exponential_representation` と、2〜4 行目の包含と `S_2` の置き方。Lean の `V2H2Form` の展開が受け持つ）、
6・7 段目が最後の鎖の 3・4 行目である。 -/
theorem VPlusOfTransfer_eq_smul {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    VPlusOfTransfer M K1 K2
      = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
        • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
            * matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)
            * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) := by
  calc VPlusOfTransfer M K1 K2
      = V1plusHalf M K1 * V2 M K2 * V1plusHalf M K1 := by
        -- `def_V_plus`
        rw [VPlusOfTransfer]
    _ = matExp (((Complex.I / 2) * K1) • H1plus M) * V2 M K2
          * matExp (((Complex.I / 2) * K1) • H1plus M) := by
        -- `(V_1^{(+)})^{1/2}` の鎖の 1 行目（`def_V1_plus_square_root`）
        rw [V1plusHalf]
    _ = matExp (((Complex.I * (2 : ℂ)⁻¹) * K1) • H1plus M) * V2 M K2
          * matExp (((Complex.I * (2 : ℂ)⁻¹) * K1) • H1plus M) := by
        rw [complex_div_eq_mul_inv Complex.I 2 complex_two_ne_zero_by_re] -- `def_complex_quotient` の `i/2 = i·2_ℂ⁻¹`
    _ = matExp (((Complex.I * ((1 / 2 : ℝ) : ℂ)) * K1) • H1plus M) * V2 M K2
          * matExp (((Complex.I * ((1 / 2 : ℝ) : ℂ)) * K1) • H1plus M) := by
        exact congrArg
          (fun z : ℂ => matExp (((Complex.I * z) * K1) • H1plus M) * V2 M K2
            * matExp (((Complex.I * z) * K1) • H1plus M))
          real_inclusion_half_eq_inv_two.symm -- `real_inclusion_of_one_half_is_inverse_of_two`
    _ = matExp (((((1 / 2 : ℝ) : ℂ) * Complex.I) * K1) • H1plus M) * V2 M K2
          * matExp (((((1 / 2 : ℝ) : ℂ) * Complex.I) * K1) • H1plus M) := by
        rw [complex_numbers_form_a_field_mul_comm Complex.I ((1 / 2 : ℝ) : ℂ)]       -- ℂ の積の交換律
    _ = matExp (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) * V2 M K2
          * matExp (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) := by
        push_cast
        rfl
    _ = matExp (((1 / 2 : ℂ) * (Complex.I * K1)) • H1plus M) * V2 M K2
          * matExp (((1 / 2 : ℂ) * (Complex.I * K1)) • H1plus M) := by
        -- `(V_1^{(+)})^{1/2}` の鎖の 6 行目（ℂ の積の結合律 `((1/2)_ℂ i)K_1 = (1/2)_ℂ(iK_1)`）
        rw [complex_numbers_form_a_field_mul_assoc (1 / 2 : ℂ) Complex.I K1]
    _ = matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) * V2 M K2
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) := by
        -- `(V_1^{(+)})^{1/2}` の鎖の 7 行目 `scalar_multiple_is_associative`（右辺から左辺へ）
        rw [← scalar_multiple_is_associative_tensorPow]
    _ = matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
          * (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
              • matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) := by
        -- `V_2` の鎖の 1 行目 `V2_exponential_representation`。2〜4 行目（係数と `K_2^*` の包含、`S_2 = i(K_2^*)_ℂH_2`）は
        -- `V2H2Form` の展開
        rw [V2_exponential_representation hK2, V2H2Form]
    _ = (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
              * matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)))
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) := by
        -- `scalar_multiple_factors_out_of_right_factor`（`B(cA) = c(BA)`）
        rw [mul_smul_matrix_tensorPow]
    _ = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
              * matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)
              * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) := by
        -- `scalar_multiple_factors_out_of_left_factor`（`(c(BA))B = c((BA)B)`）
        rw [smul_mul_matrix_tensorPow]

/-- 人手 `V_plus_is_positive_definite` の Step 2〜3 を、Step 1 の表示の右辺 `a_ℂ((BA)B)`（`B := exp(½S_1^{(+)})`、`A := exp(S_2)`、
`a ∈ ℝ_{>0}`）について、人手どおり `K_1, K_2^* ∈ ℝ` で述べたもの。`VPlusOfTransfer_posDef` が Step 1 の表示を書き換えてから当てる。 -/
theorem posDef_smul_expHalfS1plus_expS2_expHalfS1plus_of_real (K1 K2star : ℝ) {a : ℝ} (ha : 0 < a) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) ((a : ℂ)
      • (matExp ((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M))
          * matExp ((Complex.I * (K2star : ℂ)) • H2 M)
          * matExp ((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M)))) := by
  set B := matExp ((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M)) with hB
  set A := matExp ((Complex.I * (K2star : ℂ)) • H2 M) with hA
  -- Step 2: `S_1^{(+)}` は実対称（`iH_is_real_symmetric`）、
  -- したがってエルミート（`real_symmetric_matrix_is_hermitian`、`n → 2^{M_col}`、`A → S_1^{(+)}`）
  have hS1sym : MatrixIsRealSymmetric (card_conf_is_at_least_one M) ((Complex.I * (K1 : ℂ)) • H1plus M) := by
    exact (S1plus_isRealSymmetric_and_isHermitian K1).1  -- `iH_is_real_symmetric`
  have hS1herm : ((Complex.I * (K1 : ℂ)) • H1plus M).IsHermitian :=
    real_symmetric_isHermitian_tensorPow _ hS1sym           -- `real_symmetric_matrix_is_hermitian`
  -- Step 2: `S_2` は実対称（`iH_is_real_symmetric`）、したがってエルミート（`real_symmetric_matrix_is_hermitian`、`A → S_2`）
  have hS2sym : MatrixIsRealSymmetric (card_conf_is_at_least_one M) ((Complex.I * (K2star : ℂ)) • H2 M) := by
    exact (S2_isRealSymmetric_and_isHermitian K2star).1  -- `iH_is_real_symmetric`
  have hS2herm : ((Complex.I * (K2star : ℂ)) • H2 M).IsHermitian :=
    real_symmetric_isHermitian_tensorPow _ hS2sym           -- `real_symmetric_matrix_is_hermitian`
  -- Step 2: `\tfrac12 S_1^{(+)}` もエルミート（`real_multiple_of_hermitian_is_hermitian`、`α → 1/2`、`A → S_1^{(+)}`）。
  -- 主張の略記 `\tfrac12 S_1^{(+)} = (\tfrac12)_ℂ S_1^{(+)}` の `(\tfrac12)_ℂ` は、Lean の `(1 / 2 : ℂ)` と `((1 / 2 : ℝ) : ℂ)` の読み替えで受ける
  have hS1 : ((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M)).IsHermitian := by
    have h := real_multiple_isHermitian_tensorPow (1 / 2) hS1herm  -- `real_multiple_of_hermitian_is_hermitian`
    have hhalf : ((1 / 2 : ℝ) : ℂ) = (1 / 2 : ℂ) := by push_cast; rfl
    rwa [hhalf] at h
  -- Step 2: `B` はエルミート（`exp_hermitian_is_positive_definite`）
  have hBherm : B.IsHermitian := by
    rw [hB, matExp]
    -- `exp_hermitian_is_positive_definite`（`S → ½S_1^{(+)}`）で正定値、`def_hermitian_positive_definite` よりとくにエルミート
    exact (posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hS1).1
  -- Step 2: `B' := exp(-½S_1^{(+)})` は `B'B = I` を満たす（`exp_of_negative_is_left_inverse`、`A → ½S_1^{(+)}`）
  have hBinv : matExp (-((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M))) * B = 1 := by
    rw [hB]
    exact matExp_neg_mul_matExp_tensorPow _
  -- Step 2: `A` は正定値（`exp_hermitian_is_positive_definite`）
  have hApos : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) A := by
    rw [hA, matExp]
    exact posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hS2herm
  -- Step 3: `B^*(AB)` は正定値（`congruence_preserves_positive_definite`、`A → A`, `B → B`, `B' → B'`。添字が `Conf M` なので
  -- `Mat(2^M, ℂ)` の場合の具体版 `congruence_preserves_positive_definite_tensorPow`）、`(B^*A)B = B^*(AB)`（`mat_mult_associative`）、
  -- `B^* = B`（`def_hermitian_positive_definite` のエルミートの定義）
  have hBAB : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (Bᴴ * A * B) := by
    rw [mat_mult_associative_tensorPow]                                                         -- `mat_mult_associative`
    exact congruence_preserves_positive_definite_tensorPow hApos hBinv            -- `congruence_preserves_positive_definite`
  rw [(matrix_conf_isHermitian_iff B).1 hBherm] at hBAB
  -- Step 3: `a > 0` 倍も正定値（`positive_real_multiple_preserves_positive_definite`）
  refine positive_real_multiple_preserves_positive_definite_tensorPow hBAB ?_
  exact ha

/-- `posDef_smul_expHalfS1plus_expS2_expHalfS1plus_of_real` を、`star K = K` を満たす係数 `K : ℂ` で読んだもの
（`real_coefficient_of_star_eq` で `K = (K.re)_ℂ` と読み替える。補助の一般形 `VPlus` が使う）。 -/
theorem posDef_smul_expHalfS1plus_expS2_expHalfS1plus {K1 K2star : ℂ} {a : ℝ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (ha : 0 < a) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) ((a : ℂ)
      • (matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
          * matExp ((Complex.I * K2star) • H2 M)
          * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)))) := by
  rw [← real_coefficient_of_star_eq hK1, ← real_coefficient_of_star_eq hK2]
  exact posDef_smul_expHalfS1plus_expS2_expHalfS1plus_of_real K1.re K2star.re ha

/-- **原文 `V_plus_is_positive_definite`**: 人手 `def_V_plus` の `V^{(+)}`（`V_2` は `def_transfer_matrix` の `V_2`、`K_1 ∈ ℝ`、`K_2 > 0`）は正定値。
Step 1 は `VPlusOfTransfer_eq_smul`、Step 2〜3 は `posDef_smul_expHalfS1plus_expS2_expHalfS1plus_of_real`。Step 3 の
`(2s_2)^{M/2} = (2 sinh 2K_2)^{M/2} ∈ ℝ_{>0}`（`def_second_transfer_matrix_prefactor`）は `V2_prefactor_pos`。 -/
theorem VPlusOfTransfer_posDef (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (VPlusOfTransfer M (K1 : ℂ) K2) := by
  -- Step 1（`V_plus_is_positive_definite` の表示）
  rw [VPlusOfTransfer_eq_smul hK2]
  -- Step 2〜3（`K_1`・`K_2^* ∈ ℝ`）
  exact posDef_smul_expHalfS1plus_expS2_expHalfS1plus_of_real K1 (Kstar K2) (V2_prefactor_pos hK2 M)

/-- `V_2` を `V2H2Form`（`s2`, `K2star` は独立な引数）で書いた補助の一般形 `VPlus` が正定値であること
（`V_plus_is_positive_definite` の Step 1 を `VPlus_eq_smul` で、Step 2〜3 を同じ補題で）。 -/
theorem VPlus_posDef {K1 K2star : ℂ} {s2 : ℝ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (VPlus M s2 K1 K2star) := by
  rw [VPlus_eq_smul]
  have : (0 : ℝ) < 2 * s2 := by linarith
  exact posDef_smul_expHalfS1plus_expS2_expHalfS1plus hK1 hK2 (Real.rpow_pos_of_pos this _)

/-- **人手 `def_inverse_of_second_transfer_matrix_prefactor`**:
正の前係数 `a` の実数の逆数 `(2s_2)^{-M_col/2} := a^{-1}`。 -/
noncomputable def inverseSecondTransferPrefactor (M : ℕ) (hM : 0 < M)
    {K2 : ℝ} (hK2 : 0 < K2) : ℝ :=
  (secondTransferPrefactorAbbreviation M hM hK2)⁻¹

/-- **原文 `def_R_plus` の `R^{(+)}`**:
`R^{(+)} := ((2s_2)^{-M/2})_ℂ exp(-½S_1^{(+)}) exp(-S_2) exp(-½S_1^{(+)})`。
人手の主張は `(2s_2)^{-M/2} := ((2s_2)^{M/2})^{-1} ∈ ℝ`（`ℝ` の逆数）と置くので、係数を同じ式で書く。 -/
noncomputable def VPlusInv (M : ℕ) (K1 : ℂ) (s2 : ℝ) (K2star : ℂ) : TensorPow M :=
  (((((2 * s2) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ)) •
    (matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)))
      * matExp (-((Complex.I * K2star) • H2 M))
      * matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))))

/-- **人手 `def_R_plus`**: 実際の結合定数と二以上の列数で定めた逆元候補。 -/
noncomputable def VPlusInvOfTransfer (M : ℕ) (hM : 2 ≤ M) (K1 : ℝ)
    {K2 : ℝ} (hK2 : 0 < K2) : TensorPow M :=
  (((inverseSecondTransferPrefactor M (by omega) hK2 : ℝ) : ℂ)) •
    (matExp (-((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M)))
      * matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))
      * matExp (-((1 / 2 : ℂ) • ((Complex.I * (K1 : ℂ)) • H1plus M))))

/-- 本文の `R^{(+)}` は、独立な係数を引数に持つ補助の一般形を実際の結合定数に取った値に等しい。 -/
theorem VPlusInvOfTransfer_eq_VPlusInv (M : ℕ) (hM : 2 ≤ M) (K1 : ℝ)
    {K2 : ℝ} (hK2 : 0 < K2) :
    VPlusInvOfTransfer M hM K1 hK2 =
      VPlusInv M (K1 : ℂ) (Real.sinh (2 * K2)) ((Kstar K2 : ℝ) : ℂ) := by
  rw [VPlusInvOfTransfer, VPlusInv, inverseSecondTransferPrefactor,
    secondTransferPrefactorAbbreviation, secondTransferPrefactor_eq_rpow hK2]

/-- `a := (2s_2)^{M/2} ∈ ℝ_{>0}` は `0` でない（人手 Step 2 の `a ∈ ℝ_{>0}`）。 -/
theorem real_rpow_two_s2_ne_zero {s2 : ℝ} (hs2 : 0 < s2) :
    (2 * s2) ^ ((M : ℝ) / 2) ≠ 0 :=
  (Real.rpow_pos_of_pos (by linarith) _).ne'

/-! ### 原文 `V_plus_is_invertible` Step 1（指数行列どうしの左右逆）

人手の 4 つの鎖は、`E_-E_+`・`A_-A_+` が `exp_of_negative_is_left_inverse` の 1 行、`E_+E_-`・`A_+A_-` が
`matrix_double_negation` で `exp(X) = exp(-(-X))` と書き直してから `exp_of_negative_is_left_inverse`（`A → -X`）を引く 2 行である。
同じ形を一般の `X` について書き、4 つの左右逆はその代入として得る（人手の各鎖の 1 行目「`E_±`・`A_±` の置き方」は、
下の `expHalfS1plus_mul_expNegHalfS1plus` などの代入が担う）。`exp_of_negative_is_left_inverse` は
`MathematicalTools/MatrixExponentialAndCommutators/ClaimExpOfNegativeIsLeftInverse.lean` の具体版の `TensorPow M` の系
`matExp_neg_mul_matExp_tensorPow`（`ClaimTensorPowExpOfNegativeIsLeftInverse.lean`）を引く。 -/

/-- `exp(X) exp(-X) = I`（人手 Step 1 の第一・第三の鎖）。 -/
theorem matExp_mul_matExp_neg_eq_one (X : TensorPow M) : matExp X * matExp (-X) = 1 := by
  calc matExp X * matExp (-X)
      = matExp (-(-X)) * matExp (-X) := by
        -- `matrix_double_negation`（`A → X`）
        rw [neg_neg_tensorPow]
    _ = 1 := by
        -- `exp_of_negative_is_left_inverse`（`A → -X`）
        exact matExp_neg_mul_matExp_tensorPow (-X)

/-- 人手 Step 1 の第一の左右逆 `E_+E_- = I`。 -/
theorem expHalfS1plus_mul_expNegHalfS1plus (K1 : ℂ) :
    matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))
      * matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) = 1 :=
  matExp_mul_matExp_neg_eq_one _

/-- 人手 Step 1 の第二の左右逆 `E_-E_+ = I`。 -/
theorem expNegHalfS1plus_mul_expHalfS1plus (K1 : ℂ) :
    matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)))
      * matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) = 1 :=
  matExp_neg_mul_matExp_tensorPow _

/-- 人手 Step 1 の第三の左右逆 `A_+A_- = I`。 -/
theorem expS2_mul_expNegS2 (K2star : ℂ) :
    matExp ((Complex.I * K2star) • H2 M) * matExp (-((Complex.I * K2star) • H2 M)) = 1 :=
  matExp_mul_matExp_neg_eq_one _

/-- 人手 Step 1 の第四の左右逆 `A_-A_+ = I`。 -/
theorem expNegS2_mul_expS2 (K2star : ℂ) :
    matExp (-((Complex.I * K2star) • H2 M)) * matExp ((Complex.I * K2star) • H2 M) = 1 :=
  matExp_neg_mul_matExp_tensorPow _

/-- **原文 `V_plus_is_invertible` Step 2**: `VPlusInv` は `V^{(+)}` の右逆。 -/
theorem VPlus_mul_VPlusInv {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2) :
    VPlus M s2 K1 K2star * VPlusInv M K1 s2 K2star = 1 := by
  -- 人手 Step 2: `a := (2s_2)^{M/2} ∈ ℝ`、`a ∈ ℝ_{>0}`。スカラー倍の係数は包含 `a_ℂ`・`(a^{-1})_ℂ`。
  set a : ℝ := (2 * s2) ^ ((M : ℝ) / 2) with ha
  have hane : a ≠ 0 := real_rpow_two_s2_ne_zero hs2
  set Ep := matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) with hEp
  set Em := matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) with hEm
  set Ap := matExp ((Complex.I * K2star) • H2 M) with hAp
  set Am := matExp (-((Complex.I * K2star) • H2 M)) with hAm
  have hEpEm : Ep * Em = 1 := expHalfS1plus_mul_expNegHalfS1plus K1
  have hApAm : Ap * Am = 1 := expS2_mul_expNegS2 K2star
  calc VPlus M s2 K1 K2star * VPlusInv M K1 s2 K2star
      = ((a : ℂ) • (Ep * Ap * Ep)) * (((a⁻¹ : ℝ) : ℂ) • (Em * Am * Em)) := by
        -- `V^{(+)}` と `R^{(+)}` の表示（`R^{(+)}` の係数は主張の置き方 `(2s_2)^{-M/2} = a^{-1}`）
        rw [VPlus_eq_smul, VPlusInv]
    _ = (a : ℂ) • ((Ep * Ap * Ep) * (((a⁻¹ : ℝ) : ℂ) • (Em * Am * Em))) := by
        -- `scalar_multiple_factors_out_of_left_factor`
        rw [smul_mul_matrix_tensorPow]
    _ = (a : ℂ) • (((a⁻¹ : ℝ) : ℂ) • ((Ep * Ap * Ep) * (Em * Am * Em))) := by
        -- `scalar_multiple_factors_out_of_right_factor`
        rw [mul_smul_matrix_tensorPow]
    _ = ((a : ℂ) * ((a⁻¹ : ℝ) : ℂ)) • ((Ep * Ap * Ep) * (Em * Am * Em)) := by
        -- `scalar_multiple_is_associative`
        rw [scalar_multiple_is_associative_tensorPow]
    _ = ((a * a⁻¹ : ℝ) : ℂ) • ((Ep * Ap * Ep) * (Em * Am * Em)) := by
        -- `real_inclusion_preserves_product`（`a → a`、`b → a^{-1}`。具体版 `real_inclusion_mul`）
        rw [real_inclusion_mul]
    _ = ((1 : ℝ) : ℂ) • ((Ep * Ap * Ep) * (Em * Am * Em)) := by
        -- `ℝ` で `aa^{-1} = 1`
        rw [mul_inv_cancel₀ hane]
    _ = (1 : ℂ) • ((Ep * Ap * Ep) * (Em * Am * Em)) := by
        -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `r_ℂ` の `r = 1`
        rw [← complex_one_eq_ofReal_one]
    _ = (Ep * Ap * Ep) * (Em * Am * Em) := by
        -- `scalar_multiple_by_one`（具体版 `matrix_one_smul` の `TensorPow M` の系）
        rw [one_smul_tensorPow]
    _ = ((Ep * Ap * Ep) * (Em * Am)) * Em := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow (Ep * Ap * Ep) (Em * Am) Em]
    _ = ((Ep * Ap) * (Ep * (Em * Am))) * Em := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow (Ep * Ap) Ep (Em * Am)]
    _ = ((Ep * Ap) * ((Ep * Em) * Am)) * Em := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow Ep Em Am]
    _ = ((Ep * Ap) * (1 * Am)) * Em := by rw [hEpEm]
    _ = ((Ep * Ap) * Am) * Em := by
        -- `identity_matrix_is_left_unit_of_mat_mult` を `A_-` へ適用
        rw [identity_matrix_mul_tensorPow]
    _ = (Ep * (Ap * Am)) * Em := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow Ep Ap Am]
    _ = (Ep * 1) * Em := by rw [hApAm]
    _ = Ep * Em := by
        -- `identity_matrix_is_right_unit_of_mat_mult` を `E_+` へ適用
        rw [mul_identity_matrix_tensorPow]
    _ = 1 := hEpEm

/-- **原文 `V_plus_is_invertible` Step 3**: `VPlusInv` は `V^{(+)}` の左逆。 -/
theorem VPlusInv_mul_VPlus {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2) :
    VPlusInv M K1 s2 K2star * VPlus M s2 K1 K2star = 1 := by
  -- 人手 Step 2: `a := (2s_2)^{M/2} ∈ ℝ`、`a ∈ ℝ_{>0}`。スカラー倍の係数は包含 `a_ℂ`・`(a^{-1})_ℂ`。
  set a : ℝ := (2 * s2) ^ ((M : ℝ) / 2) with ha
  have hane : a ≠ 0 := real_rpow_two_s2_ne_zero hs2
  set Ep := matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) with hEp
  set Em := matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) with hEm
  set Ap := matExp ((Complex.I * K2star) • H2 M) with hAp
  set Am := matExp (-((Complex.I * K2star) • H2 M)) with hAm
  have hEmEp : Em * Ep = 1 := expNegHalfS1plus_mul_expHalfS1plus K1
  have hAmAp : Am * Ap = 1 := expNegS2_mul_expS2 K2star
  calc VPlusInv M K1 s2 K2star * VPlus M s2 K1 K2star
      = (((a⁻¹ : ℝ) : ℂ) • (Em * Am * Em)) * ((a : ℂ) • (Ep * Ap * Ep)) := by
        -- `R^{(+)}` と `V^{(+)}` の表示（`R^{(+)}` の係数は主張の置き方 `(2s_2)^{-M/2} = a^{-1}`）
        rw [VPlus_eq_smul, VPlusInv]
    _ = ((a⁻¹ : ℝ) : ℂ) • ((Em * Am * Em) * ((a : ℂ) • (Ep * Ap * Ep))) := by
        -- `scalar_multiple_factors_out_of_left_factor`
        rw [smul_mul_matrix_tensorPow]
    _ = ((a⁻¹ : ℝ) : ℂ) • ((a : ℂ) • ((Em * Am * Em) * (Ep * Ap * Ep))) := by
        -- `scalar_multiple_factors_out_of_right_factor`
        rw [mul_smul_matrix_tensorPow]
    _ = (((a⁻¹ : ℝ) : ℂ) * (a : ℂ)) • ((Em * Am * Em) * (Ep * Ap * Ep)) := by
        -- `scalar_multiple_is_associative`
        rw [scalar_multiple_is_associative_tensorPow]
    _ = ((a⁻¹ * a : ℝ) : ℂ) • ((Em * Am * Em) * (Ep * Ap * Ep)) := by
        -- `real_inclusion_preserves_product`（`a → a^{-1}`、`b → a`。具体版 `real_inclusion_mul`）
        rw [real_inclusion_mul]
    _ = ((1 : ℝ) : ℂ) • ((Em * Am * Em) * (Ep * Ap * Ep)) := by
        -- `ℝ` で `a^{-1}a = 1`
        rw [inv_mul_cancel₀ hane]
    _ = (1 : ℂ) • ((Em * Am * Em) * (Ep * Ap * Ep)) := by
        -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `r_ℂ` の `r = 1`
        rw [← complex_one_eq_ofReal_one]
    _ = (Em * Am * Em) * (Ep * Ap * Ep) := by
        -- `scalar_multiple_by_one`（具体版 `matrix_one_smul` の `TensorPow M` の系）
        rw [one_smul_tensorPow]
    _ = ((Em * Am * Em) * (Ep * Ap)) * Ep := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow (Em * Am * Em) (Ep * Ap) Ep]
    _ = ((Em * Am) * (Em * (Ep * Ap))) * Ep := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow (Em * Am) Em (Ep * Ap)]
    _ = ((Em * Am) * ((Em * Ep) * Ap)) * Ep := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow Em Ep Ap]
    _ = ((Em * Am) * (1 * Ap)) * Ep := by rw [hEmEp]
    _ = ((Em * Am) * Ap) * Ep := by
        -- `identity_matrix_is_left_unit_of_mat_mult` を `A_+` へ適用
        rw [identity_matrix_mul_tensorPow]
    _ = (Em * (Am * Ap)) * Ep := by
        -- `mat_mult_associative`
        rw [mat_mult_associative_tensorPow Em Am Ap]
    _ = (Em * 1) * Ep := by rw [hAmAp]
    _ = Em * Ep := by
        -- `identity_matrix_is_right_unit_of_mat_mult` を `E_-` へ適用
        rw [mul_identity_matrix_tensorPow]
    _ = 1 := hEmEp


/-- **原文 `V_plus_is_invertible` の最後の行**: Step 2・Step 3 の二つの積と `def_invertible_elements_of_R`
（`g → V^{(+)}`、`h → R^{(+)}`）から、`V^{(+)} ∈ R^×` かつ `(V^{(+)})^{-1} = R^{(+)}`。 -/
theorem VPlus_isUnit_and_inv_eq {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2) :
    ∃ u : (TensorPow M)ˣ, (u : TensorPow M) = VPlus M s2 K1 K2star
      ∧ ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) = VPlusInv M K1 s2 K2star :=
  ⟨⟨VPlus M s2 K1 K2star, VPlusInv M K1 s2 K2star, VPlus_mul_VPlusInv hs2, VPlusInv_mul_VPlus hs2⟩,
    rfl, rfl⟩

/-- **原文 `trace_V_plus_is_positive`**: 人手 `def_V_plus` の `V^{(+)}`（`V_2` は `def_transfer_matrix` の `V_2`、`K_1 ∈ ℝ`、`K_2 > 0`）について
`tr(V^{(+)}) ∈ ℝ_{>0}`（`tr(V^{(+)}) = r_ℂ` を満たす `r ∈ ℝ_{>0}` がある）。

人手の 2 行と 1 対 1: `V^{(+)}` は正定値（`V_plus_is_positive_definite`）、
`trace_of_positive_definite_is_positive` を `A = V^{(+)}` へ（添字が `Conf M` なので `Mat(2^M, ℂ)` の場合の具体版
`trace_of_positive_definite_is_positive_tensorPow` を引く。人手の証明の冒頭の `2_ℤ^{M_col} ∈ ℤ_{≥1}`（`power_of_two_in_integers_is_at_least_one`）は、正定値の述語の前提に渡す `card_conf_is_at_least_one M`）。 -/
theorem trace_VPlusOfTransfer_pos (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    ∃ r : ℝ, 0 < r ∧ tensorPowTrace (card_conf_is_at_least_one M) (VPlusOfTransfer M (K1 : ℂ) K2) = (r : ℂ) :=
  have hpos : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (VPlusOfTransfer M (K1 : ℂ) K2) :=
    VPlusOfTransfer_posDef K1 hK2                                          -- `V_plus_is_positive_definite`
  trace_of_positive_definite_is_positive_tensorPow _ hpos                  -- `trace_of_positive_definite_is_positive`（`A = V^{(+)}`）

/-- 補助の一般形 `VPlus`（`s2`, `K2star` は独立な引数）について `tr(V^{(+)}) ∈ ℝ_{>0}`（`trace_V_plus_is_positive` の 2 行を
`VPlus_posDef` で）。 -/
theorem trace_VPlus_pos {K1 K2star : ℂ} {s2 : ℝ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2) :
    ∃ r : ℝ, 0 < r ∧ tensorPowTrace (card_conf_is_at_least_one M) (VPlus M s2 K1 K2star) = (r : ℂ) :=
  have hpos : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (VPlus M s2 K1 K2star) :=
    VPlus_posDef hK1 hK2 hs2                                               -- `V_plus_is_positive_definite`
  trace_of_positive_definite_is_positive_tensorPow _ hpos                  -- `trace_of_positive_definite_is_positive`（`A = V^{(+)}`）

end VPlus

end Ising2D
