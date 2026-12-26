/-
# 可換行列の exp 積公式 `exp(A)exp(B) = exp(A+B)`（**具体版**）

対応する人手証明のラベル: `theorem_exp_product`
（`structured-latex/content/003_exp_linear_map.ts` の `exp_linear_map_003_theorem_exp_product_formula_commuting_matrices`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| Step 1: `AB^m = B^mA`（`m` の帰納法） | `matrix_mul_pow_comm_of_mul_comm` |
| Step 2: 二項定理 `(A+B)^k = Σ_j C(k,j) A^jB^{k-j}`（`k` の帰納法と Pascal の関係式） | `matrix_add_pow_of_mul_comm` |
| Step 3: `C(k,j)/k! = 1/(j!(k-j)!)` | `inv_factorial_mul_choose` |
| Step 3: `C_N = Σ_{(j,l) ∈ D_N} (1/(j!l!))A^jB^l` の 3 行 | `matrix_exp_partial_sum_add_eq_sum_triangle` |
| Step 3: `S_NT_N = Σ_{(j,l) ∈ Q_N} (1/(j!l!))A^jB^l` の 2 行、`D_N ⊆ Q_N`、`S_NT_N - C_N = Σ_{Q_N \ D_N}` | `matrix_exp_partial_sum_mul_eq_sum_square`・`expProductTriangle_subset_square`・`matrix_exp_partial_sums_sub_eq_sum_sdiff` |
| Step 4: `‖I‖ ≥ 1`、`‖A^j‖ ≤ ‖I‖a^j`、項のノルムの 3 行の鎖 | `one_le_norm_one_matrix`・`norm_matrix_pow_le_norm_one_mul`・`norm_expProductTerm_le` |
| Step 5: 添字集合の包含、6 行の鎖、`‖S_NT_N - C_N‖ → 0` | `expProductSquare_sdiff_triangle_subset`・`sum_sdiff_triangle_le`・`norm_matrix_exp_partial_sums_sub_le`・`tendsto_norm_matrix_exp_partial_sums_sub` |
| Step 6: 4 行の鎖と `S_NT_N → exp(A)exp(B)` | `norm_matrix_exp_partial_sums_mul_sub_le`・`tendsto_norm_matrix_exp_partial_sums_mul_sub` |
| Step 7・Step 8: `C_N → exp(A+B)`、3 行の鎖とノルム零 | `matrix_exp_product` |

- 行列の `exp` は `def_exp` (1) の級数で、Lean は mathlib の `NormedSpace.exp` である。`S_N`・`T_N`・`C_N` は
  `matrix_exp_series_converges` の具体版の部分和 `matrixExpPartialSum`（`A`・`B`・`A+B`）である。
- 添字集合 `D_N`・`Q_N` は `expProductTriangle`・`expProductSquare`、和の項 `(1/(j!l!))A^jB^l` は `expProductTerm` である。
  Step 5 の `P_N`（`P_N ≥ (N+1)/2` を満たす最小の整数）は、自然数の切り捨ての割り算で `N / 2 + 1` と書く。
- Step 2・Step 3 の二項係数（`def_binomial_coefficient` の `C(k,j) := k!/(j!(k-j)!)`）と
  `binomial_coefficient_pascal_rule` の関係式は、
  `TheoremAdBinomialPascalRule.lean` の `ad_binomial_choose_eq_factorial_div`・`ad_binomial_choose_eq_zero_of_lt`・
  `ad_binomial_pascal`・`ad_binomial_pascal_zero` を引く。
- 本文が引く `real_exp_series_converges` (2)(3) と `matrix_exp_series_converges` (1)(2) は、それぞれの具体版
  `real_exp_series_converges`・`matrix_exp_series_converges` を引く。Step 4 の `matrix_exp_series_converges` の Step 1 は、
  その具体版の Step 1 の補題 `norm_matrix_pow_le` を引く。
- 本文が引く `matrix_norm_submultiplicativity` は、その具体版 `matrix_norm_submultiplicativity` を引く。
  `matrix_norm_triangle_inequality` (1)(2)(3) は具体版の `matrix_norm_nonneg_and_eq_zero_iff`・
  `matrix_norm_smul`・`matrix_norm_add_le` を引く。ノルムは本文の `def_matrix_norm` と同じ Frobenius ノルムである。
- 本文の `n ≥ 1` は Step 4 の `‖I‖ ≥ 1` で使う。Lean の添字の有限集合 `m` が空のときは `Mat` の元が一つしかないので、
  主張はそのまま成り立つ（`matrix_exp_product` の冒頭の場合分け）。
- 本文の `K = ℝ` または `ℂ` は、Lean では `RCLike 𝕂`（`ℝ` と `ℂ` をまとめて受ける型クラス）の `𝕂` である。
  行列の添字は `Fin n` に限らず有限集合 `m` とし、`Mat(2^M, ℂ)` の添字（スピン配置）もそのまま受ける。
- 本文を引く側が `n = 1` で使う形（`K = ℝ` の `exp(a+b) = exp(a)exp(b)` と `K = ℂ` の同じ式）は、`Mat(1, K)` の行列
  `[a]`・`[b]` に `matrix_exp_product` を当てて `(1,1)` 成分を読む `scalar_exp_add_of_exp_product` から、
  `real_exp_add_of_exp_product`・`complex_exp_add_of_exp_product` として出す。有限和へ繰り返し当てる形は
  `real_exp_finset_sum_of_exp_product`（`ClaimScalarExpProductAndZero.lean`。1 項の和から始める、項の数についての帰納法）である。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimMatMultVectorDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatrixDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesDistributesInLeftFactor
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimAbsoluteValueOfRealOrComplexBasicProperties
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.SpecialFunctions.Exponential
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionScalarExp
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremAdBinomialPascalRule
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

open Matrix Finset Filter Topology
open scoped Nat

variable {𝕂 : Type*} [RCLike 𝕂] {m : Type*} [Fintype m] [DecidableEq m]

section InclusionInComplexMatrices

/-! 本文の `K = ℝ` または `ℂ` の行列を、`ℝ` のときは `inclusion_rr_to_cc` の包含で成分ごとに `Mat(c, ℂ)`
（`c` は添字の集合の元の数）の行列と読み、本文の行列の計算の主張（`Mat(n, ℂ)` の主張）を当てる。
包含は単射で、和・積・スカラー倍を保つ。 -/

omit [Fintype m] [DecidableEq m] in
private theorem exists_inclusion_in_complex : ∃ inc : 𝕂 →+* ℂ, Function.Injective inc := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hR | hC
  · exact ⟨Complex.ofRealHom.comp (RCLike.realRingEquiv hR).toRingHom,
      fun _ _ h => (RCLike.realRingEquiv hR).injective (inclusion_rr_to_cc_is_injective h)⟩
  · exact ⟨(RCLike.complexRingEquiv hC).toRingHom, (RCLike.complexRingEquiv hC).injective⟩

/-- 添字を `1,…,c` で数え、成分を `ℂ` へ写した行列。 -/
private noncomputable def toCMat (inc : 𝕂 →+* ℂ) (X : Matrix m m 𝕂) :
    Matrix (Fin (Fintype.card m)) (Fin (Fintype.card m)) ℂ :=
  fun i j => inc (X ((Fintype.equivFin m).symm i) ((Fintype.equivFin m).symm j))

variable {inc : 𝕂 →+* ℂ}

omit [DecidableEq m] in
private theorem toCMat_injective (hinc : Function.Injective inc) :
    Function.Injective (toCMat inc : Matrix m m 𝕂 → _) := fun X Y h => by
  ext i j
  have hij := congrFun (congrFun h (Fintype.equivFin m i)) (Fintype.equivFin m j)
  unfold toCMat at hij
  rw [Equiv.symm_apply_apply, Equiv.symm_apply_apply] at hij
  exact hinc hij

omit [DecidableEq m] in
private theorem toCMat_mul (X Y : Matrix m m 𝕂) : toCMat inc (X * Y) = toCMat inc X * toCMat inc Y := by
  ext i j
  show inc (∑ k : m, X ((Fintype.equivFin m).symm i) k * Y k ((Fintype.equivFin m).symm j))
    = ∑ k : Fin (Fintype.card m), inc (X _ ((Fintype.equivFin m).symm k)) * inc (Y ((Fintype.equivFin m).symm k) _)
  rw [map_sum, ← (Fintype.equivFin m).symm.sum_comp]
  exact Finset.sum_congr rfl fun k _ => map_mul inc _ _

omit [DecidableEq m] in
private theorem toCMat_add (X Y : Matrix m m 𝕂) : toCMat inc (X + Y) = toCMat inc X + toCMat inc Y :=
  Matrix.ext fun _ _ => map_add inc _ _

omit [DecidableEq m] in
private theorem toCMat_neg (X : Matrix m m 𝕂) : toCMat inc (-X) = -toCMat inc X :=
  Matrix.ext fun _ _ => map_neg inc _

omit [DecidableEq m] in
private theorem toCMat_sub (X Y : Matrix m m 𝕂) : toCMat inc (X - Y) = toCMat inc X - toCMat inc Y :=
  Matrix.ext fun _ _ => map_sub inc _ _

omit [DecidableEq m] in
private theorem toCMat_smul (c : 𝕂) (X : Matrix m m 𝕂) : toCMat inc (c • X) = inc c • toCMat inc X :=
  Matrix.ext fun _ _ => map_mul inc _ _

omit [DecidableEq m] in
private theorem toCMat_zero : toCMat inc (0 : Matrix m m 𝕂) = 0 := Matrix.ext fun _ _ => map_zero inc

private theorem toCMat_one : toCMat inc (1 : Matrix m m 𝕂) = 1 := by
  ext i j
  unfold toCMat
  rw [Matrix.one_apply, Matrix.one_apply, apply_ite inc, map_one, map_zero]
  exact if_congr (Fintype.equivFin m).symm.injective.eq_iff rfl rfl

omit [DecidableEq m] in
private theorem toCMat_sum {r : ℕ} (F : Fin r → Matrix m m 𝕂) :
    toCMat inc (∑ j, F j) = ∑ j, toCMat inc (F j) := by
  induction r with
  | zero => rw [Finset.univ_eq_empty, Finset.sum_empty, Finset.sum_empty, toCMat_zero]
  | succ r ih => rw [Fin.sum_univ_succ, Fin.sum_univ_succ, toCMat_add, ih]

omit [DecidableEq m] in
/-- `mat_mult_associative`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_mul_assoc (X Y Z : Matrix m m 𝕂) : X * Y * Z = X * (Y * Z) := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_mul, toCMat_mul, toCMat_mul]
  exact mat_mult_associative _ _ _

/-- `identity_matrix_is_right_unit_of_mat_mult`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_mul_one (X : Matrix m m 𝕂) : X * 1 = X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_one]
  exact mul_identity_matrix _

/-- `identity_matrix_is_left_unit_of_mat_mult`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_one_mul (X : Matrix m m 𝕂) : 1 * X = X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_one]
  exact identity_matrix_mul _

omit [DecidableEq m] in
/-- `mat_mult_distributes_over_sum_in_right_factor`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_mul_add (X Y Z : Matrix m m 𝕂) : X * (Y + Z) = X * Y + X * Z := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_add, toCMat_add, toCMat_mul, toCMat_mul]
  exact mul_add_matrix _ _ _

omit [DecidableEq m] in
/-- `mat_mult_vector_difference`（`K = ℝ` または `ℂ`）を、右の因子の各列へ当てる。 -/
private theorem real_or_complex_matrix_mul_sub (X Y Z : Matrix m m 𝕂) : X * (Y - Z) = X * Y - X * Z := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_sub, toCMat_sub, toCMat_mul, toCMat_mul]
  ext i j
  exact congrFun (congrFun (mat_mult_vector_difference (toCMat inc X)
    (fun k _ => toCMat inc Y k j) (fun k _ => toCMat inc Z k j)) i) 0

omit [DecidableEq m] in
/-- `matrix_difference_mul_vector`（`K = ℝ` または `ℂ`）を、右の因子の各列へ当てる。 -/
theorem real_or_complex_matrix_sub_mul (X Y Z : Matrix m m 𝕂) : (X - Y) * Z = X * Z - Y * Z := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_sub, toCMat_sub, toCMat_mul, toCMat_mul]
  ext i j
  exact (congrFun (sub_mulVec_eq (toCMat inc X) (toCMat inc Y) fun k => toCMat inc Z k j) i).symm

omit [DecidableEq m] in
/-- `scalar_multiple_factors_out_of_left_factor`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_smul_mul (c : 𝕂) (X Y : Matrix m m 𝕂) : c • X * Y = c • (X * Y) := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_mul, toCMat_smul, toCMat_smul, toCMat_mul]
  exact smul_mul_matrix _ _ _

omit [DecidableEq m] in
/-- `finite_sum_of_matrices_distributes_in_left_factor`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_sum_mul (r : ℕ) (F : ℕ → Matrix m m 𝕂) (Y : Matrix m m 𝕂) :
    (∑ j ∈ range (r + 1), F j) * Y = ∑ j ∈ range (r + 1), F j * Y := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [Finset.sum_range, Finset.sum_range, toCMat_mul, toCMat_sum, toCMat_sum]
  simp only [toCMat_mul]
  exact finite_sum_mul_of_matrices _ r _

omit [DecidableEq m] in
/-- `finite_sum_of_scalar_multiples`（`K = ℝ` または `ℂ`）。 -/
theorem real_or_complex_matrix_smul_sum (c : 𝕂) (r : ℕ) (F : ℕ → Matrix m m 𝕂) :
    c • ∑ j ∈ range (r + 1), F j = ∑ j ∈ range (r + 1), c • F j := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [Finset.sum_range, Finset.sum_range, toCMat_smul, toCMat_sum, toCMat_sum]
  simp only [toCMat_smul]
  exact (finite_sum_smul_of_matrices _ r _).symm

omit [DecidableEq m] in
/-- `scalar_multiple_distributes_over_matrix_sum`（`K = ℝ` または `ℂ`）。 -/
theorem real_or_complex_matrix_smul_add (c : 𝕂) (X Y : Matrix m m 𝕂) : c • (X + Y) = c • X + c • Y := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_smul, toCMat_add, toCMat_add, toCMat_smul, toCMat_smul]
  exact matrix_smul_add _ _ _

omit [DecidableEq m] in
/-- `scalar_multiple_distributes_over_matrix_difference`（`K = ℝ` または `ℂ`）。 -/
theorem real_or_complex_matrix_smul_sub (c : 𝕂) (X Y : Matrix m m 𝕂) : c • (X - Y) = c • X - c • Y := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_smul, toCMat_sub, toCMat_sub, toCMat_smul, toCMat_smul]
  exact matrix_smul_sub _ _ _

omit [DecidableEq m] in
/-- `scalar_multiple_is_associative`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_smul_smul (a b : 𝕂) (X : Matrix m m 𝕂) : a • b • X = (a * b) • X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_smul, toCMat_smul, toCMat_smul, map_mul]
  exact scalar_multiple_is_associative _ _ _

omit [DecidableEq m] in
/-- `scalar_multiple_by_one`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_one_smul (X : Matrix m m 𝕂) : (1 : 𝕂) • X = X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_smul, map_one]
  exact matrix_one_smul _

omit [DecidableEq m] in
/-- `zero_scalar_multiple_is_zero_matrix`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_zero_smul (X : Matrix m m 𝕂) : (0 : 𝕂) • X = 0 := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_smul, map_zero, toCMat_zero]
  exact matrix_zero_smul _

omit [DecidableEq m] in
/-- `matrix_plus_zero_matrix`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_add_zero (X : Matrix m m 𝕂) : X + 0 = X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_add, toCMat_zero]
  exact matrix_add_zero_matrix _

omit [DecidableEq m] in
/-- `negation_is_scalar_multiple_by_minus_one`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_neg_eq (X : Matrix m m 𝕂) : -X = (-1 : 𝕂) • X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_smul, toCMat_neg, map_neg, map_one]
  exact neg_eq_neg_one_smul_matrix _

omit [DecidableEq m] in
/-- `matrix_difference_zero_iff_equal`（`K = ℝ` または `ℂ`）。 -/
private theorem real_or_complex_matrix_eq_of_sub_eq_zero {X Y : Matrix m m 𝕂} (h : X - Y = 0) : X = Y := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  refine (matrix_sub_eq_zero_iff _ _).1 ?_
  rw [← toCMat_sub, h, toCMat_zero]

omit [DecidableEq m] in
/-- `finite_sum_of_matrices_distributes_in_left_factor` の右の因子の版を、`mat_mult_distributes_over_sum_in_right_factor` を項の数だけ
繰り返して示したもの。 -/
private theorem real_or_complex_matrix_mul_sum (X : Matrix m m 𝕂) (r : ℕ) (F : ℕ → Matrix m m 𝕂) :
    X * ∑ j ∈ range (r + 1), F j = ∑ j ∈ range (r + 1), X * F j := by
  induction r with
  | zero => rw [Finset.sum_range_one, Finset.sum_range_one]
  | succ r ih => rw [Finset.sum_range_succ, real_or_complex_matrix_mul_add, ih, ← Finset.sum_range_succ]

omit [DecidableEq m] in
/-- `(aX)(bY) = (ab)(XY)`: 成分の積で `b` を左の因子へ移し、`scalar_multiple_factors_out_of_left_factor` を二度と
`scalar_multiple_is_associative` を当てる。 -/
private theorem real_or_complex_matrix_smul_mul_smul (a b : 𝕂) (X Y : Matrix m m 𝕂) :
    (a • X) * (b • Y) = (a * b) • (X * Y) := by
  have hb : X * (b • Y) = (b • X) * Y := by
    ext i j
    rw [Matrix.mul_apply, Matrix.mul_apply]
    refine Finset.sum_congr rfl fun k _ => ?_
    rw [Matrix.smul_apply, Matrix.smul_apply, smul_eq_mul, smul_eq_mul]
    real_or_complex_by_components
  rw [real_or_complex_matrix_smul_mul, hb, real_or_complex_matrix_smul_mul, real_or_complex_matrix_smul_smul]

omit [Fintype m] [DecidableEq m] in
/-- 行列の加法の結合律（成分ごとの四則）。 -/
private theorem real_or_complex_matrix_add_assoc (X Y Z : Matrix m m 𝕂) : X + Y + Z = X + (Y + Z) := by
  ext i j
  simp only [Matrix.add_apply]
  real_or_complex_by_components

omit [Fintype m] [DecidableEq m] in
/-- `aX + bX = (a + b)X`（成分ごとの四則）。 -/
private theorem real_or_complex_matrix_add_smul (a b : 𝕂) (X : Matrix m m 𝕂) : a • X + b • X = (a + b) • X := by
  ext i j
  simp only [Matrix.add_apply, Matrix.smul_apply, smul_eq_mul]
  real_or_complex_by_components

omit [Fintype m] [DecidableEq m] in
/-- 二つの有限和を項ごとにまとめる（項の数の帰納法と、成分ごとの四則）。 -/
private theorem real_or_complex_matrix_sum_add_sum (r : ℕ) (F G : ℕ → Matrix m m 𝕂) :
    ∑ j ∈ range (r + 1), F j + ∑ j ∈ range (r + 1), G j = ∑ j ∈ range (r + 1), (F j + G j) := by
  induction r with
  | zero => rw [Finset.sum_range_one, Finset.sum_range_one, Finset.sum_range_one]
  | succ r ih =>
      rw [Finset.sum_range_succ, Finset.sum_range_succ G, Finset.sum_range_succ (fun j => F j + G j), ← ih]
      ext i j
      simp only [Matrix.add_apply]
      real_or_complex_by_components

omit [Fintype m] [DecidableEq m] in
/-- `X − Y = −(Y − X)`（成分ごとの四則）。 -/
private theorem real_or_complex_matrix_sub_eq_neg (X Y : Matrix m m 𝕂) : X - Y = -(Y - X) := by
  ext i j
  simp only [Matrix.sub_apply, Matrix.neg_apply]
  real_or_complex_by_components

end InclusionInComplexMatrices

/-- 人手の Step 1: `AB = BA` なら、すべての `p ∈ ℤ_{≥0}` について `AB^p = B^pA`。 -/
theorem matrix_mul_pow_comm_of_mul_comm (A B : Matrix m m 𝕂) (h : A * B = B * A) (p : ℕ) :
    A * B ^ p = B ^ p * A := by
  induction p with
  | zero =>
    calc A * B ^ 0
        = A * 1 := by rw [pow_zero]                                            -- `def_exp` (1) の `B^0 := I`
      _ = A := real_or_complex_matrix_mul_one A                                                -- `I` は単位行列
      _ = 1 * A := (real_or_complex_matrix_one_mul A).symm                                     -- `I` は単位行列
      _ = B ^ 0 * A := by rw [pow_zero]                                        -- `def_exp` (1) の `B^0 := I`
  | succ p ih =>
    calc A * B ^ (p + 1)
        = A * (B ^ p * B) := by rw [pow_succ]                                  -- `B^{p+1} = B^pB`
      _ = (A * B ^ p) * B := (real_or_complex_matrix_mul_assoc _ _ _).symm                      -- 積の結合律
      _ = (B ^ p * A) * B := by rw [ih]                                        -- 帰納法の仮定
      _ = B ^ p * (A * B) := real_or_complex_matrix_mul_assoc _ _ _                            -- 積の結合律
      _ = B ^ p * (B * A) := by rw [h]                                         -- `AB = BA`
      _ = (B ^ p * B) * A := (real_or_complex_matrix_mul_assoc _ _ _).symm                      -- 積の結合律
      _ = B ^ (p + 1) * A := by rw [pow_succ]                                  -- `B^pB = B^{p+1}`

/-- 実数の和と積の `K`（`ℝ` または `ℂ`）での値は、値の和と積である（`K = ℂ` は `real_inclusion_preserves_sum`・
`real_inclusion_preserves_product` を写したもの）。 -/
private theorem real_or_complex_ofReal_add_and_mul (x y : ℝ) :
    ((x + y : ℝ) : 𝕂) = (x : 𝕂) + (y : 𝕂) ∧ ((x * y : ℝ) : 𝕂) = (x : 𝕂) * (y : 𝕂) := by
  obtain ⟨inc, hinc, h⟩ : ∃ inc : 𝕂 →+* ℂ, Function.Injective inc ∧ ∀ r : ℝ, inc (r : 𝕂) = (r : ℂ) := by
    rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hR | hC
    · exact ⟨Complex.ofRealHom.comp (RCLike.realRingEquiv hR).toRingHom,
        fun _ _ h => (RCLike.realRingEquiv hR).injective (inclusion_rr_to_cc_is_injective h),
        fun r => congrArg (fun t : ℝ => (t : ℂ)) (RCLike.ofReal_re r)⟩
    · refine ⟨(RCLike.complexRingEquiv hC).toRingHom, (RCLike.complexRingEquiv hC).injective, fun r => ?_⟩
      refine (Complex.mk_eq_add_mul_I _ _).symm.trans ?_
      rw [RCLike.ofReal_re, RCLike.ofReal_im]
      exact (complex_ofReal_eq_mk r).symm
  exact ⟨hinc (by rw [map_add, h, h, h]; exact (real_inclusion_add x y).symm),
    hinc (by rw [map_mul, h, h, h]; exact (real_inclusion_mul x y).symm)⟩

/-- `K`（`ℝ` または `ℂ`）の中で、非負整数 `a`・`b` の和の像は像の和である: `ℝ` の中の式
（`inclusion_zz_to_rr_preserves_sum_of_nonnegatives`）を `K` へ移したもの。 -/
theorem natCast_add_real_or_complex (a b : ℕ) : ((a + b : ℕ) : 𝕂) = (a : 𝕂) + (b : 𝕂) := by
  have h : (((a + b : ℕ) : ℝ) : 𝕂) = (((a : ℝ) + (b : ℝ) : ℝ) : 𝕂) :=
    congrArg _ (inclusion_zz_to_rr_preserves_sum_of_nonnegatives a b)
  rwa [(real_or_complex_ofReal_add_and_mul _ _).1, RCLike.ofReal_natCast, RCLike.ofReal_natCast, RCLike.ofReal_natCast] at h

/-- 人手の Step 2（二項定理）: `AB = BA` なら `(A+B)^k = Σ_{j=0}^{k} C(k,j) A^jB^{k-j}`。 -/
theorem matrix_add_pow_of_mul_comm (A B : Matrix m m 𝕂) (h : A * B = B * A) (k : ℕ) :
    (A + B) ^ k = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j)) := by
  induction k with
  | zero =>
    -- `k = 0` のときは両辺とも `I`
    rw [Finset.sum_range_one, Nat.choose_self, ← RCLike.ofReal_natCast (K := 𝕂) 1, inclusion_zz_to_rr_of_one,
      RCLike.ofReal_one, real_or_complex_matrix_one_smul, Nat.sub_self, pow_zero, pow_zero,
      pow_zero, real_or_complex_matrix_mul_one]
  | succ k ih =>
    -- 第 2 和の各項 `A^jB^{k-j}B = A^jB^{k+1-j}`（`j ≤ k`）
    have hB : ∀ j ∈ range (k + 1), A ^ j * B ^ (k - j) * B = A ^ j * B ^ (k + 1 - j) := by
      intro j hj
      have hjk : j ≤ k := Nat.lt_succ_iff.mp (mem_range.mp hj)
      rw [real_or_complex_matrix_mul_assoc, ← pow_succ, Nat.sub_add_comm hjk]
    -- 第 1 和の各項 `A^jB^{k-j}A = A^{j+1}B^{k-j}`（Step 1）
    have hA : ∀ j ∈ range (k + 1), A ^ j * B ^ (k - j) * A = A ^ (j + 1) * B ^ (k - j) := by
      intro j _
      rw [real_or_complex_matrix_mul_assoc, ← matrix_mul_pow_comm_of_mul_comm A B h (k - j), ← real_or_complex_matrix_mul_assoc,
        ← pow_succ]
    calc (A + B) ^ (k + 1)
        = (A + B) ^ k * (A + B) := pow_succ _ _                                 -- 冪の定義
      _ = (∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j))) * (A + B) := by
          rw [ih]                                                              -- 帰納法の仮定
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j) * A)
          + ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j) * B) := by
          -- 積の分配律
          rw [real_or_complex_matrix_mul_add, real_or_complex_matrix_sum_mul, real_or_complex_matrix_sum_mul]
          simp only [real_or_complex_matrix_smul_mul]
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k - j))
          + ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j)) := by
          -- Step 1 を第 1 和の各項へ当てる
          congr 1
          · exact Finset.sum_congr rfl (fun j hj => by rw [hA j hj])
          · exact Finset.sum_congr rfl (fun j hj => by rw [hB j hj])
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + (∑ j ∈ range (k + 1), ((k.choose (j + 1) : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
            + ((k.choose 0 : ℕ) : 𝕂) • (A ^ 0 * B ^ (k + 1 - 0))) := by
          -- 第 1 和で `j → j-1` と添字を付け替え、第 2 和に `C(k,k+1) := 0` の項を足して `j = 0` の項を分けた
          rw [← Finset.sum_range_succ' (fun j => ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j))),
            Finset.sum_range_succ (fun j => ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j))) (k + 1),
            ad_binomial_choose_eq_zero_of_lt (Nat.lt_succ_self k), Nat.cast_zero, real_or_complex_matrix_zero_smul, real_or_complex_matrix_add_zero]
          simp only [Nat.add_sub_add_right]
      _ = ∑ j ∈ range (k + 1), (((k.choose j : ℕ) : 𝕂) + ((k.choose (j + 1) : ℕ) : 𝕂))
              • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + ((k.choose 0 : ℕ) : 𝕂) • (A ^ 0 * B ^ (k + 1 - 0)) := by
          -- 和をまとめた
          rw [← real_or_complex_matrix_add_assoc, real_or_complex_matrix_sum_add_sum]
          simp only [real_or_complex_matrix_add_smul]
      _ = ∑ j ∈ range (k + 1), (((k + 1).choose (j + 1) : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + (((k + 1).choose 0 : ℕ) : 𝕂) • (A ^ 0 * B ^ (k + 1 - 0)) := by
          -- Pascal の関係式 `C(k,j) + C(k,j+1) = C(k+1,j+1)` と `C(k,0) = 1 = C(k+1,0)`（`ad_binomial` の Step 1）
          simp only [← natCast_add_real_or_complex, ad_binomial_pascal]
          rw [ad_binomial_pascal_zero k]
      _ = ∑ j ∈ range (k + 1 + 1), (((k + 1).choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j)) :=
          -- `j = 0` の項を和へ戻した
          (Finset.sum_range_succ' (fun j => (((k + 1).choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j)))
            (k + 1)).symm

section Frobenius

-- 行列のノルムは `def_matrix_norm` のノルム（Frobenius ノルム）
attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

omit [DecidableEq m] in
private theorem matrix_norm_sub_triangle (X Y Z : Matrix m m 𝕂) :
    ‖X - Z‖ ≤ ‖X - Y‖ + ‖Y - Z‖ := by
  rw [← real_or_complex_matrix_difference_split X Y Z]
  exact matrix_norm_add_le _ _

omit [DecidableEq m] in
private theorem matrix_norm_sum_le {α : Type*} [DecidableEq α] (s : Finset α)
    (f : α → Matrix m m 𝕂) : ‖∑ i ∈ s, f i‖ ≤ ∑ i ∈ s, ‖f i‖ := by
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.sum_empty, matrix_norm_of_zero_matrix]
  | @insert a s ha ih =>
    simp only [sum_insert ha]
    exact (matrix_norm_add_le _ _).trans (add_le_add_right ih _)

omit [DecidableEq m] in
private theorem matrix_norm_sub_rev (X Y : Matrix m m 𝕂) : ‖X - Y‖ = ‖Y - X‖ := by
  rw [real_or_complex_matrix_sub_eq_neg, real_or_complex_matrix_neg_eq, matrix_norm_smul, real_or_complex_norm_neg_one, one_mul]

/-- 人手の Step 3 の和の項 `(1/(j! l!)) A^jB^l`（`(j,l) ∈ ℤ_{≥0}²`）。 -/
noncomputable def expProductTerm (A B : Matrix m m 𝕂) (p : ℕ × ℕ) : Matrix m m 𝕂 :=
  (((p.1 ! : 𝕂)⁻¹) * ((p.2 ! : 𝕂)⁻¹)) • (A ^ p.1 * B ^ p.2)

/-- 人手の Step 3 の添字集合 `D_N := {(j,l) ∈ ℤ_{≥0}² | j + l ≤ N}`（`j + l = k` の組を `k = 0, …, N` について合わせたもの）。 -/
def expProductTriangle (N : ℕ) : Finset (ℕ × ℕ) :=
  (range (N + 1)).biUnion antidiagonal

/-- 人手の Step 3 の添字集合 `Q_N := {0,1,…,N}²`。 -/
def expProductSquare (N : ℕ) : Finset (ℕ × ℕ) :=
  range (N + 1) ×ˢ range (N + 1)

/-- 人手の Step 3 の `D_N` の元は `j + l ≤ N` を満たす組である。 -/
theorem mem_expProductTriangle {N : ℕ} {p : ℕ × ℕ} : p ∈ expProductTriangle N ↔ p.1 + p.2 ≤ N := by
  simp only [expProductTriangle, mem_biUnion, mem_range, mem_antidiagonal]
  constructor
  · rintro ⟨k, hk, hp⟩
    omega
  · intro hp
    exact ⟨p.1 + p.2, by omega, rfl⟩

/-- 人手の Step 3 の `C(k,j)/k! = 1/(j!(k-j)!)`（`def_binomial_coefficient` の定義 `C(k,j) = k!/(j!(k-j)!)`）の、実数の等式。
両辺は有理数なので `ℚ` で計算し、`ℝ` へ写す。 -/
theorem real_inv_factorial_mul_choose (k j : ℕ) (hjk : j ≤ k) :
    ((k ! : ℝ)⁻¹) * ((k.choose j : ℕ) : ℝ) = ((j ! : ℝ)⁻¹) * (((k - j) ! : ℝ)⁻¹) := by
  have hq : ((k ! : ℚ)⁻¹) * ((k.choose j : ℕ) : ℚ) = ((j ! : ℚ)⁻¹) * (((k - j) ! : ℚ)⁻¹) := by
    have h0 : (k ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero k
    have h1 : (j ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero j
    have h2 : ((k - j) ! : ℚ) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero (k - j)
    rw [ad_binomial_choose_eq_factorial_div hjk]
    field_simp
  have hR := congrArg (fun q : ℚ => (q : ℝ)) hq
  push_cast at hR
  exact hR

/-- 人手の Step 3 の `C(k,j)/k! = 1/(j!(k-j)!)`。実数の等式を `K` へ写す。 -/
theorem inv_factorial_mul_choose (k j : ℕ) (hjk : j ≤ k) :
    ((k ! : 𝕂)⁻¹) * ((k.choose j : ℕ) : 𝕂) = ((j ! : 𝕂)⁻¹) * (((k - j) ! : 𝕂)⁻¹) := by
  have hK := congrArg (fun x : ℝ => (x : 𝕂)) (real_inv_factorial_mul_choose k j hjk)
  simpa only [(real_or_complex_ofReal_add_and_mul _ _).2, RCLike.ofReal_inv, RCLike.ofReal_natCast] using hK

/-- 人手の Step 3 の 3 行の鎖: `C_N = Σ_{(j,l) ∈ D_N} (1/(j! l!)) A^jB^l`。 -/
theorem matrix_exp_partial_sum_add_eq_sum_triangle (A B : Matrix m m 𝕂) (h : A * B = B * A) (N : ℕ) :
    matrixExpPartialSum (A + B) N = ∑ p ∈ expProductTriangle N, expProductTerm A B p := by
  calc matrixExpPartialSum (A + B) N
      = ∑ k ∈ range (N + 1), ((k ! : 𝕂)⁻¹) • (A + B) ^ k := rfl               -- `C_N` の置き方
    _ = ∑ k ∈ range (N + 1), ((k ! : 𝕂)⁻¹) •
          ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j)) :=
        sum_congr rfl fun k _ => by rw [matrix_add_pow_of_mul_comm A B h k]  -- Step 2 を各 `k` へ当てる
    _ = ∑ k ∈ range (N + 1), ∑ j ∈ range (k + 1),
          (((j ! : 𝕂)⁻¹) * (((k - j) ! : 𝕂)⁻¹)) • (A ^ j * B ^ (k - j)) := by
        -- `C(k,j)/k! = 1/(j!(k-j)!)`
        refine sum_congr rfl fun k _ => ?_
        rw [real_or_complex_matrix_smul_sum]
        refine sum_congr rfl fun j hj => ?_
        rw [real_or_complex_matrix_smul_smul, inv_factorial_mul_choose k j (Nat.lt_succ_iff.mp (mem_range.mp hj))]
    _ = ∑ k ∈ range (N + 1), ∑ p ∈ antidiagonal k, expProductTerm A B p :=
        -- `l := k - j` と置く
        sum_congr rfl fun k _ =>
          (Finset.Nat.sum_antidiagonal_eq_sum_range_succ_mk (expProductTerm A B) k).symm
    _ = ∑ p ∈ expProductTriangle N, expProductTerm A B p := by
        -- 添字は `D_N` を走る（`j + l = k` の組は `k` ごとに互いに交わらない）
        rw [expProductTriangle, sum_biUnion]
        intro k _ k' _ hkk'
        rw [Function.onFun, Finset.disjoint_left]
        intro p hp hp'
        rw [mem_antidiagonal] at hp hp'
        exact hkk' (hp.symm.trans hp')

/-- 人手の Step 3 の 2 行の鎖: `S_NT_N = Σ_{(j,l) ∈ Q_N} (1/(j! l!)) A^jB^l`。 -/
theorem matrix_exp_partial_sum_mul_eq_sum_square (A B : Matrix m m 𝕂) (N : ℕ) :
    matrixExpPartialSum A N * matrixExpPartialSum B N
      = ∑ p ∈ expProductSquare N, expProductTerm A B p := by
  calc matrixExpPartialSum A N * matrixExpPartialSum B N
      = (∑ j ∈ range (N + 1), ((j ! : 𝕂)⁻¹) • A ^ j)
          * (∑ l ∈ range (N + 1), ((l ! : 𝕂)⁻¹) • B ^ l) := rfl             -- `S_N`、`T_N` の置き方
    _ = ∑ j ∈ range (N + 1), ∑ l ∈ range (N + 1),
          (((j ! : 𝕂)⁻¹) • A ^ j) * (((l ! : 𝕂)⁻¹) • B ^ l) :=
        -- 積の分配律（左の因子の有限和と、右の因子の有限和）
        (real_or_complex_matrix_sum_mul N _ _).trans
          (sum_congr rfl fun _ _ => real_or_complex_matrix_mul_sum _ N _)
    _ = ∑ p ∈ expProductSquare N, (((p.1 ! : 𝕂)⁻¹) • A ^ p.1) * (((p.2 ! : 𝕂)⁻¹) • B ^ p.2) :=
        by rw [expProductSquare, sum_product]                               -- 添字は `Q_N` を走る
    _ = ∑ p ∈ expProductSquare N, expProductTerm A B p :=
        sum_congr rfl fun _ _ => real_or_complex_matrix_smul_mul_smul _ _ _ _                 -- スカラー倍を前へ出す

/-- 人手の Step 3 の `D_N ⊆ Q_N`（`(j,l) ∈ D_N` なら `j ≤ j + l ≤ N` かつ `l ≤ N`）。 -/
theorem expProductTriangle_subset_square (N : ℕ) : expProductTriangle N ⊆ expProductSquare N := by
  intro p hp
  rw [mem_expProductTriangle] at hp
  rw [expProductSquare, mem_product, mem_range, mem_range]
  omega

omit [DecidableEq m] in
/-- `(X + Y) - Y = X`（`K = ℝ` または `ℂ`）。成分ごとの `(x + y) + (-y) = x + (y + (-y)) = x + 0 = x`。 -/
private theorem real_or_complex_matrix_add_sub_self (X Y : Matrix m m 𝕂) : X + Y - Y = X := by
  obtain ⟨inc, hinc⟩ := exists_inclusion_in_complex (𝕂 := 𝕂)
  apply toCMat_injective hinc
  rw [toCMat_sub, toCMat_add]
  ext i j
  calc (toCMat inc X + toCMat inc Y - toCMat inc Y) i j
      = (toCMat inc X i j + toCMat inc Y i j) + -(toCMat inc Y i j) := rfl
    _ = toCMat inc X i j + (toCMat inc Y i j + -(toCMat inc Y i j)) :=
        complex_numbers_form_a_field_add_assoc _ _ _
    _ = toCMat inc X i j + 0 := by rw [complex_numbers_form_a_field_add_neg]
    _ = toCMat inc X i j := complex_numbers_form_a_field_add_zero _

/-- 人手の Step 3 の結論: `S_NT_N - C_N = Σ_{(j,l) ∈ Q_N \ D_N} (1/(j! l!)) A^jB^l`。 -/
theorem matrix_exp_partial_sums_sub_eq_sum_sdiff (A B : Matrix m m 𝕂) (h : A * B = B * A) (N : ℕ) :
    matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N
      = ∑ p ∈ expProductSquare N \ expProductTriangle N, expProductTerm A B p := by
  rw [matrix_exp_partial_sum_mul_eq_sum_square, matrix_exp_partial_sum_add_eq_sum_triangle A B h,
    ← sum_sdiff (expProductTriangle_subset_square N), real_or_complex_matrix_add_sub_self]

/-- 人手の Step 4 の `‖I‖ ≥ 1`（`def_matrix_norm` より `‖I‖ = √n`、`n ≥ 1`）。 -/
theorem one_le_norm_one_matrix [Nonempty m] : 1 ≤ ‖(1 : Matrix m m 𝕂)‖ := by
  obtain ⟨k, hk⟩ : ∃ k, Fintype.card m = k + 1 := Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
  let e : m ≃ Fin (k + 1) := (Fintype.equivFin m).trans (finCongr hk)         -- `m` に番号を付ける
  have h1 : ‖(1 : 𝕂)‖ = 1 := real_or_complex_norm_one
  have h0 : ‖(0 : 𝕂)‖ = 0 := (absolute_value_of_real_or_complex_basic_properties (0 : 𝕂) 0).2.2.2 rfl
  -- `Σ_j |δ_{ij}|² = 1`
  have hrow : ∀ i : m, ∑ j, ‖(1 : Matrix m m 𝕂) i j‖ ^ 2 = 1 := by
    intro i
    rw [finset_sum_real_eq_finite_sum_over_numbering e.symm e.symm.bijective,
      finite_sum_of_real_numbers_with_single_nonzero_term_succ k _ (e i)]
    · rw [e.symm_apply_apply, Matrix.one_apply_eq, h1]; norm_num
    · intro j hj
      rw [Matrix.one_apply_ne fun h => hj (by rw [h, e.apply_symm_apply]), h0]; norm_num
  have hsq : ‖(1 : Matrix m m 𝕂)‖ ^ 2 = (Fintype.card m : ℝ) := by
    rw [matrix_norm_sq_eq_sum_sq]
    simp only [hrow]
    rw [finset_sum_real_eq_finite_sum_over_numbering e.symm e.symm.bijective, finite_sum_of_constant_real_number_succ,
      mul_one, hk]
  -- `‖I‖² = n ≥ 1` と `‖I‖ ≥ 0`
  have hn : (1 : ℝ) ≤ (Fintype.card m : ℝ) := inclusion_zz_to_rr_of_positive_is_at_least_one _ Fintype.card_pos
  have hI0 : 0 ≤ ‖(1 : Matrix m m 𝕂)‖ := matrix_norm_nonneg _
  by_contra hlt
  nlinarith

/-- 人手の Step 4 の `‖A^j‖ ≤ ‖I‖ a^j`（`j ≥ 1` は `matrix_exp_series_converges` の Step 1 と `‖I‖ ≥ 1`、`j = 0` は `‖A^0‖ = ‖I‖`）。 -/
theorem norm_matrix_pow_le_norm_one_mul [Nonempty m] (A : Matrix m m 𝕂) (j : ℕ) :
    ‖A ^ j‖ ≤ ‖(1 : Matrix m m 𝕂)‖ * ‖A‖ ^ j := by
  rcases Nat.eq_zero_or_pos j with rfl | hj
  · rw [pow_zero, pow_zero, mul_one]                                       -- `A^0 = I`、`a^0 = 1`
  · calc ‖A ^ j‖
        ≤ ‖A‖ ^ j := norm_matrix_pow_le A j hj                              -- `matrix_exp_series_converges` の Step 1
      _ = 1 * ‖A‖ ^ j := (one_mul _).symm
      _ ≤ ‖(1 : Matrix m m 𝕂)‖ * ‖A‖ ^ j :=
          mul_le_mul_of_nonneg_right one_le_norm_one_matrix (pow_nonneg (matrix_norm_nonneg A) j)  -- `‖I‖ ≥ 1`

/-- 人手の Step 4 の 3 行の鎖: `‖(1/(j! l!)) A^jB^l‖ ≤ ‖I‖² (a^j/j!)(b^l/l!)`。 -/
theorem norm_expProductTerm_le [Nonempty m] (A B : Matrix m m 𝕂) (p : ℕ × ℕ) :
    ‖expProductTerm A B p‖
      ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))) := by
  have hj : (0 : ℝ) < (p.1 ! : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero (nat_factorial_ne_zero p.1)
  have hl : (0 : ℝ) < (p.2 ! : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero (nat_factorial_ne_zero p.2)
  calc ‖expProductTerm A B p‖
      = ‖A ^ p.1 * B ^ p.2‖ / ((p.1 ! : ℝ) * (p.2 ! : ℝ)) := by
        -- ノルムのスカラー倍についての等式（`matrix_norm_triangle_inequality` (2)）と `1/(j! l!) > 0`
        rw [expProductTerm, matrix_norm_smul, (absolute_value_of_real_or_complex_basic_properties _ _).1, real_or_complex_norm_inv_factorial,
          real_or_complex_norm_inv_factorial]
        generalize ‖A ^ p.1 * B ^ p.2‖ = r
        field_simp
    _ ≤ ‖A ^ p.1‖ * ‖B ^ p.2‖ / ((p.1 ! : ℝ) * (p.2 ! : ℝ)) := by
        -- 行列ノルムの劣乗法性（`matrix_norm_submultiplicativity`）と `1/(j! l!) > 0`
        exact div_le_div_of_nonneg_right (matrix_norm_submultiplicativity _ _)
          (real_product_of_positives_is_positive _ _ hj hl).le
    _ ≤ (‖(1 : Matrix m m 𝕂)‖ * ‖A‖ ^ p.1) * (‖(1 : Matrix m m 𝕂)‖ * ‖B‖ ^ p.2)
          / ((p.1 ! : ℝ) * (p.2 ! : ℝ)) := by
        -- `‖A^j‖ ≤ ‖I‖ a^j` と `‖B^l‖ ≤ ‖I‖ b^l`
        exact div_le_div_of_nonneg_right
          (mul_le_mul (norm_matrix_pow_le_norm_one_mul A p.1) (norm_matrix_pow_le_norm_one_mul B p.2) (matrix_norm_nonneg _)
            (mul_nonneg (matrix_norm_nonneg _) (pow_nonneg (matrix_norm_nonneg _) _)))
          (real_product_of_positives_is_positive _ _ hj hl).le
    _ = ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))) := by
        -- 因子を並べ替えた
        generalize ‖(1 : Matrix m m 𝕂)‖ = c
        generalize ‖A‖ = a
        generalize ‖B‖ = b
        field_simp

/-- 人手の Step 5 の添字集合の包含: `Q_N \ D_N ⊆ ({P_N,…,N} × {0,…,N}) ∪ ({0,…,N} × {P_N,…,N})`。
`P_N` は `P_N ≥ (N+1)/2` を満たす最小の整数で、Lean では `N / 2 + 1`（`/` は自然数の切り捨ての割り算）と書く。 -/
theorem expProductSquare_sdiff_triangle_subset (N : ℕ) :
    expProductSquare N \ expProductTriangle N
      ⊆ (Icc (N / 2 + 1) N ×ˢ range (N + 1)) ∪ (range (N + 1) ×ˢ Icc (N / 2 + 1) N) := by
  intro p hp
  rw [Finset.mem_sdiff, expProductSquare, mem_product, mem_range, mem_range, mem_expProductTriangle] at hp
  rw [mem_union, mem_product, mem_product, mem_Icc, mem_Icc, mem_range, mem_range]
  -- `j + l > N` なので `2j > N` か `2l > N`（`2j ≤ N` かつ `2l ≤ N` なら `j + l ≤ N` で矛盾）。
  -- 整数 `j` について `2j > N` は `j ≥ P_N` と同値
  by_cases h2j : N < 2 * p.1
  · left
    omega
  · right
    omega

/-- 人手の Step 5 の鎖の 3 行目: 添字集合の包含と、非負項を付け加えても和は増えるだけであること。 -/
theorem sum_sdiff_triangle_le (a b : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) (N : ℕ) :
    ∑ p ∈ expProductSquare N \ expProductTriangle N, (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ))
      ≤ (∑ j ∈ Icc (N / 2 + 1) N, a ^ j / (j ! : ℝ)) * (∑ l ∈ range (N + 1), b ^ l / (l ! : ℝ))
        + (∑ j ∈ range (N + 1), a ^ j / (j ! : ℝ)) * (∑ l ∈ Icc (N / 2 + 1) N, b ^ l / (l ! : ℝ)) := by
  have hnn : ∀ p : ℕ × ℕ, 0 ≤ (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)) := fun p =>
    mul_nonneg (real_exp_term_nonneg ha p.1) (real_exp_term_nonneg hb p.2)
  have hinter := sum_union_inter (s₁ := Icc (N / 2 + 1) N ×ˢ range (N + 1))
    (s₂ := range (N + 1) ×ˢ Icc (N / 2 + 1) N)
    (f := fun p : ℕ × ℕ => (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)))
  have hinter0 := sum_nonneg (s := (Icc (N / 2 + 1) N ×ˢ range (N + 1)) ∩ (range (N + 1) ×ˢ Icc (N / 2 + 1) N))
    fun p _ => hnn p
  calc ∑ p ∈ expProductSquare N \ expProductTriangle N, (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ))
      ≤ ∑ p ∈ (Icc (N / 2 + 1) N ×ˢ range (N + 1)) ∪ (range (N + 1) ×ˢ Icc (N / 2 + 1) N),
          (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)) :=
        -- 添字集合の包含と、非負項を付け加えても和は増えるだけであること
        sum_le_sum_of_subset_of_nonneg (expProductSquare_sdiff_triangle_subset N) fun p _ _ => hnn p
    _ ≤ ∑ p ∈ Icc (N / 2 + 1) N ×ˢ range (N + 1), (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ))
        + ∑ p ∈ range (N + 1) ×ˢ Icc (N / 2 + 1) N, (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)) := by
        -- 二つの長方形が重なる部分の和は非負
        linarith
    _ = (∑ j ∈ Icc (N / 2 + 1) N, a ^ j / (j ! : ℝ)) * (∑ l ∈ range (N + 1), b ^ l / (l ! : ℝ))
        + (∑ j ∈ range (N + 1), a ^ j / (j ! : ℝ)) * (∑ l ∈ Icc (N / 2 + 1) N, b ^ l / (l ! : ℝ)) := by
        -- 長方形の上の和は二つの有限和の積（積の分配律）
        rw [real_product_of_finite_sums, real_product_of_finite_sums, sum_product, sum_product]

/-- 人手の Step 5 の 6 行の鎖: `‖S_NT_N - C_N‖ ≤ ‖I‖²(R_{P_N-1}(a)E(b) + E(a)R_{P_N-1}(b))`。 -/
theorem norm_matrix_exp_partial_sums_sub_le [Nonempty m] (A B : Matrix m m 𝕂) (h : A * B = B * A)
    (N : ℕ) :
    ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
      ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
        ((realExpSeriesSum ‖A‖ - realExpPartialSum ‖A‖ (N / 2 + 1 - 1)) * realExpSeriesSum ‖B‖
          + realExpSeriesSum ‖A‖ * (realExpSeriesSum ‖B‖ - realExpPartialSum ‖B‖ (N / 2 + 1 - 1))) := by
  have hA := real_exp_series_converges (matrix_norm_nonneg A)                     -- `real_exp_series_converges`（`a → ‖A‖`）
  have hB := real_exp_series_converges (matrix_norm_nonneg B)                     -- `real_exp_series_converges`（`a → ‖B‖`）
  have hI : 0 ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 := pow_nonneg (matrix_norm_nonneg _) 2
  -- `E_N(·)` は非負の項の和で `≥ 0`
  have hENA : 0 ≤ realExpPartialSum ‖A‖ N := sum_nonneg fun j _ => real_exp_term_nonneg (matrix_norm_nonneg A) j
  have hENB : 0 ≤ realExpPartialSum ‖B‖ N := sum_nonneg fun l _ => real_exp_term_nonneg (matrix_norm_nonneg B) l
  -- `R_{P_N-1}(·) ≥ 0`（(3)）
  have hRA := hA.2.2.1 (N / 2 + 1 - 1)
  have hRB := hB.2.2.1 (N / 2 + 1 - 1)
  -- `Σ_{j=P_N}^{N} a^j/j! ≤ R_{P_N-1}(a)`: `N ≥ 1` なら `P_N ≤ N` で (3)（`p → P_N`, `q → N`）。
  -- `N = 0` なら `P_N = 1 > N` で和は空の和 `0` なので (3) の `R_{P_N-1} ≥ 0`
  have hIcc : ∀ x : ℝ, 0 ≤ x →
      ∑ j ∈ Icc (N / 2 + 1) N, x ^ j / (j ! : ℝ) ≤ realExpSeriesSum x - realExpPartialSum x (N / 2 + 1 - 1) := by
    intro x hx
    rcases Nat.eq_zero_or_pos N with hN | hN
    · rw [Icc_eq_empty (by omega), sum_empty]
      exact (real_exp_series_converges hx).2.2.1 (N / 2 + 1 - 1)
    · exact (real_exp_series_converges hx).2.2.2.2 (N / 2 + 1) N (by omega) (by omega)
  calc ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
      = ‖∑ p ∈ expProductSquare N \ expProductTriangle N, expProductTerm A B p‖ := by
        rw [matrix_exp_partial_sums_sub_eq_sum_sdiff A B h N]               -- Step 3
    _ ≤ ∑ p ∈ expProductSquare N \ expProductTriangle N, ‖expProductTerm A B p‖ :=
        -- 三角不等式（`matrix_norm_triangle_inequality` (3)）を有限個の項に繰り返し用いる
        matrix_norm_sum_le _ _
    _ ≤ ∑ p ∈ expProductSquare N \ expProductTriangle N,
          ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))) :=
        by                                                                  -- Step 4 を各項へ当てる
          rw [← Finset.sum_coe_sort (expProductSquare N \ expProductTriangle N) fun p => ‖expProductTerm A B p‖,
            ← Finset.sum_coe_sort (expProductSquare N \ expProductTriangle N) fun p =>
              ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ)))]
          exact finite_sum_of_real_numbers_is_monotone_fintype _ _ fun p => norm_expProductTerm_le A B p
    _ = ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ∑ p ∈ expProductSquare N \ expProductTriangle N,
          (‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ)) :=
        by                                                                  -- 定数 `‖I‖²` を和の外へ出す
          rw [← Finset.sum_coe_sort (expProductSquare N \ expProductTriangle N) fun p =>
              ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))),
            ← Finset.sum_coe_sort (expProductSquare N \ expProductTriangle N) fun p => (‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))]
          exact finite_sum_of_real_scalar_multiples_fintype _ _
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((∑ j ∈ Icc (N / 2 + 1) N, ‖A‖ ^ j / (j ! : ℝ)) * (∑ l ∈ range (N + 1), ‖B‖ ^ l / (l ! : ℝ))
            + (∑ j ∈ range (N + 1), ‖A‖ ^ j / (j ! : ℝ)) * (∑ l ∈ Icc (N / 2 + 1) N, ‖B‖ ^ l / (l ! : ℝ))) :=
        -- 上の添字集合の包含と、非負項を付け加えても和は増えるだけであること
        mul_le_mul_of_nonneg_left (sum_sdiff_triangle_le _ _ (matrix_norm_nonneg A) (matrix_norm_nonneg B) N) hI
    _ = ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((∑ j ∈ Icc (N / 2 + 1) N, ‖A‖ ^ j / (j ! : ℝ)) * realExpPartialSum ‖B‖ N
            + realExpPartialSum ‖A‖ N * (∑ l ∈ Icc (N / 2 + 1) N, ‖B‖ ^ l / (l ! : ℝ))) :=
        rfl                                     -- `real_exp_series_converges` の `E_N(b)`、`E_N(a)` の定義
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((realExpSeriesSum ‖A‖ - realExpPartialSum ‖A‖ (N / 2 + 1 - 1)) * realExpPartialSum ‖B‖ N
            + realExpPartialSum ‖A‖ N * (realExpSeriesSum ‖B‖ - realExpPartialSum ‖B‖ (N / 2 + 1 - 1))) :=
        -- (3) で `Σ_{P_N}^{N}` を `R_{P_N-1}` に替える。掛かる `E_N(·) ≥ 0`、`‖I‖² ≥ 0`
        mul_le_mul_of_nonneg_left
          (add_le_add (mul_le_mul_of_nonneg_right (hIcc _ (matrix_norm_nonneg A)) hENB)
            (mul_le_mul_of_nonneg_left (hIcc _ (matrix_norm_nonneg B)) hENA)) hI
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((realExpSeriesSum ‖A‖ - realExpPartialSum ‖A‖ (N / 2 + 1 - 1)) * realExpSeriesSum ‖B‖
            + realExpSeriesSum ‖A‖ * (realExpSeriesSum ‖B‖ - realExpPartialSum ‖B‖ (N / 2 + 1 - 1))) :=
        -- (2) で `E_N(·) ≤ E(·)` に替える。掛かる `R_{P_N-1}(·) ≥ 0`（(3)）、`‖I‖² ≥ 0`
        mul_le_mul_of_nonneg_left
          (add_le_add (mul_le_mul_of_nonneg_left (hB.2.1 N) hRA)
            (mul_le_mul_of_nonneg_right (hA.2.1 N) hRB)) hI

/-- 人手の Step 5 の結論: `‖S_NT_N - C_N‖ → 0`（`P_N - 1 → ∞` と (3) の `R_{P_N-1}(·) → 0`）。 -/
theorem tendsto_norm_matrix_exp_partial_sums_sub [Nonempty m] (A B : Matrix m m 𝕂) (h : A * B = B * A) :
    Tendsto (fun N => ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖)
      atTop (𝓝 0) := by
  -- `P_N ≥ (N+1)/2` より `P_N - 1 → ∞`
  have hP : Tendsto (fun N : ℕ => N / 2 + 1 - 1) atTop atTop :=
    tendsto_atTop_atTop.mpr fun b => ⟨2 * b, fun N hN => by omega⟩
  -- `real_exp_series_converges` (3) より `R_{P_N-1}(a) → 0`、`R_{P_N-1}(b) → 0`
  have hRA := (real_exp_series_converges (matrix_norm_nonneg A)).2.2.2.1.comp hP
  have hRB := (real_exp_series_converges (matrix_norm_nonneg B)).2.2.2.1.comp hP
  -- `‖I‖²`、`E(a)`、`E(b)` は `N` によらない定数
  have hbound := (tendsto_const_nhds (x := ‖(1 : Matrix m m 𝕂)‖ ^ 2)).mul
    ((hRA.mul (tendsto_const_nhds (x := realExpSeriesSum ‖B‖))).add
      ((tendsto_const_nhds (x := realExpSeriesSum ‖A‖)).mul hRB))
  rw [real_zero_times_is_zero, real_times_zero_is_zero, add_zero, real_times_zero_is_zero] at hbound
  exact squeeze_zero (fun _ => matrix_norm_nonneg _) (norm_matrix_exp_partial_sums_sub_le A B h) hbound

/-- 人手の Step 6 の 4 行の鎖: `‖S_NT_N - exp(A)exp(B)‖ ≤ M_A‖T_N - exp(B)‖ + M_B‖S_N - exp(A)‖`
（`M_A := ‖I‖ + E(‖A‖)`、`M_B := ‖I‖ + E(‖B‖)`）。 -/
theorem norm_matrix_exp_partial_sums_mul_sub_le (A B : Matrix m m 𝕂) (N : ℕ) :
    ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
      ≤ (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖) * ‖matrixExpPartialSum B N - NormedSpace.exp B‖
        + (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖B‖) * ‖matrixExpPartialSum A N - NormedSpace.exp A‖ := by
  have hS := (matrix_exp_series_converges A).2.1 N                          -- `matrix_exp_series_converges` (2): `‖S_N‖ ≤ M_A`
  have hE := (matrix_exp_series_converges B).2.2                            -- `matrix_exp_series_converges` (2): `‖exp(B)‖ ≤ M_B`
  calc ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
      ≤ ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum A N * NormedSpace.exp B‖
        + ‖matrixExpPartialSum A N * NormedSpace.exp B - NormedSpace.exp A * NormedSpace.exp B‖ :=
        matrix_norm_sub_triangle _ _ _                             -- 三角不等式（`matrix_norm_triangle_inequality` (3)）
    _ = ‖matrixExpPartialSum A N * (matrixExpPartialSum B N - NormedSpace.exp B)‖
        + ‖(matrixExpPartialSum A N - NormedSpace.exp A) * NormedSpace.exp B‖ := by
        rw [real_or_complex_matrix_mul_sub, real_or_complex_matrix_sub_mul]                                 -- 積の分配律
    _ ≤ ‖matrixExpPartialSum A N‖ * ‖matrixExpPartialSum B N - NormedSpace.exp B‖
        + ‖matrixExpPartialSum A N - NormedSpace.exp A‖ * ‖NormedSpace.exp B‖ :=
        -- 行列ノルムの劣乗法性（`matrix_norm_submultiplicativity`）を 2 つの項へ当てる
        add_le_add (matrix_norm_submultiplicativity _ _) (matrix_norm_submultiplicativity _ _)
    _ ≤ (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖) * ‖matrixExpPartialSum B N - NormedSpace.exp B‖
        + (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖B‖) * ‖matrixExpPartialSum A N - NormedSpace.exp A‖ := by
        -- `‖S_N‖ ≤ M_A` と `‖exp(B)‖ ≤ M_B`
        rw [mul_comm ‖matrixExpPartialSum A N - NormedSpace.exp A‖]
        exact add_le_add (mul_le_mul_of_nonneg_right hS (matrix_norm_nonneg _))
          (mul_le_mul_of_nonneg_right hE (matrix_norm_nonneg _))

set_option backward.isDefEq.respectTransparency false in
/-- 人手の Step 6 の結論: `‖S_NT_N - exp(A)exp(B)‖ → 0`（`matrix_exp_series_converges` (1) より
`‖S_N - exp(A)‖ → 0`、`‖T_N - exp(B)‖ → 0`）。 -/
theorem tendsto_norm_matrix_exp_partial_sums_mul_sub (A B : Matrix m m 𝕂) :
    Tendsto (fun N => ‖matrixExpPartialSum A N * matrixExpPartialSum B N
      - NormedSpace.exp A * NormedSpace.exp B‖) atTop (𝓝 0) := by
  -- `matrix_exp_series_converges` (1)（収束は `def_matrix_norm` の意味で `‖S_N - exp(A)‖ → 0`）
  have hSA : Tendsto (fun N => ‖matrixExpPartialSum A N - NormedSpace.exp A‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp (matrix_exp_series_converges A).1
  have hTB : Tendsto (fun N => ‖matrixExpPartialSum B N - NormedSpace.exp B‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp (matrix_exp_series_converges B).1
  have hbound := ((tendsto_const_nhds (x := ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖)).mul hTB).add
    ((tendsto_const_nhds (x := ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖B‖)).mul hSA)
  rw [real_times_zero_is_zero, real_times_zero_is_zero, add_zero] at hbound
  exact squeeze_zero (fun _ => matrix_norm_nonneg _) (norm_matrix_exp_partial_sums_mul_sub_le A B) hbound

set_option backward.isDefEq.respectTransparency false in
/-- **人手 `theorem_exp_product`**（`K = ℝ` または `ℂ`）: `AB = BA` なら `exp(A)exp(B) = exp(A+B)`。 -/
theorem matrix_exp_product (A B : Matrix m m 𝕂) (h : A * B = B * A) :
    NormedSpace.exp A * NormedSpace.exp B = NormedSpace.exp (A + B) := by
  -- 人手は `n ≥ 1`。添字の集合が空のときは `Mat` の元は一つしかないので両辺は等しい
  rcases isEmpty_or_nonempty m with hm | hm
  · exact Subsingleton.elim _ _
  -- Step 5: `‖S_NT_N - C_N‖ → 0`
  have h5 := tendsto_norm_matrix_exp_partial_sums_sub A B h
  -- Step 6: `‖S_NT_N - exp(A)exp(B)‖ → 0`
  have h6 := tendsto_norm_matrix_exp_partial_sums_mul_sub A B
  -- Step 7: `matrix_exp_series_converges` (1) を `A+B` に当てる。`C_N` は `exp(A+B)` の部分和列
  have h7 : Tendsto (fun N => ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp (matrix_exp_series_converges (A + B)).1
  -- Step 8 の 3 行の鎖（各 `N` について）
  have h8 : ∀ N, ‖NormedSpace.exp A * NormedSpace.exp B - NormedSpace.exp (A + B)‖
      ≤ ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
        + ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
        + ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖ := fun N =>
    calc ‖NormedSpace.exp A * NormedSpace.exp B - NormedSpace.exp (A + B)‖
        ≤ ‖NormedSpace.exp A * NormedSpace.exp B - matrixExpPartialSum A N * matrixExpPartialSum B N‖
          + ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp (A + B)‖ :=
          matrix_norm_sub_triangle _ _ _                           -- 三角不等式
      _ ≤ ‖NormedSpace.exp A * NormedSpace.exp B - matrixExpPartialSum A N * matrixExpPartialSum B N‖
          + (‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
            + ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖) :=
          add_le_add_right (matrix_norm_sub_triangle _ _ _) _      -- 第 2 項へもう一度三角不等式
      _ = ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
          + ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
          + ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖ := by
          -- `‖exp(A)exp(B) - S_NT_N‖ = ‖S_NT_N - exp(A)exp(B)‖`（`matrix_norm_triangle_inequality` (2) を `c = -1` に）
          rw [matrix_norm_sub_rev (NormedSpace.exp A * NormedSpace.exp B), add_assoc]
  -- 右辺は Step 5・Step 6・Step 7 より `0` に収束する
  have hlim := (h6.add h5).add h7
  rw [add_zero, add_zero] at hlim
  -- 左辺は `N` によらない非負定数なので `0`
  have hzero : ‖NormedSpace.exp A * NormedSpace.exp B - NormedSpace.exp (A + B)‖ = 0 :=
    le_antisymm (ge_of_tendsto' hlim h8) (matrix_norm_nonneg _)
  -- `matrix_norm_triangle_inequality` (1)（`‖X‖ = 0 ⟺ X = O`）
  exact real_or_complex_matrix_eq_of_sub_eq_zero ((matrix_norm_nonneg_and_eq_zero_iff _).2.mp hzero)

end Frobenius

private theorem scalar_exp_add_of_exp_product_of_comm (a b : 𝕂) (hab : a * b = b * a) :
    NormedSpace.exp (a + b) = NormedSpace.exp a * NormedSpace.exp b := by
  -- 1 行 1 列の行列の積の成分は、成分の積
  have hmul : ∀ x y : 𝕂, (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) * (Matrix.of fun _ _ => y)
      = Matrix.of fun _ _ => x * y := fun x y => by
    ext i j
    rw [Matrix.mul_apply, Fin.sum_univ_one]
    rfl
  -- `[a][b] = [b][a]`（成分の積の可換律）
  have hcomm : (Matrix.of fun _ _ => a : Matrix (Fin 1) (Fin 1) 𝕂) * (Matrix.of fun _ _ => b)
      = (Matrix.of fun _ _ => b) * (Matrix.of fun _ _ => a) := by rw [hmul, hmul, hab]
  -- `exp([a]) exp([b]) = exp([a] + [b])`（`theorem_exp_product` の `n = 1`）
  have h := matrix_exp_product _ _ hcomm
  -- `(1,1)` 成分を読む
  calc NormedSpace.exp (a + b)
      = NormedSpace.exp (Matrix.of fun _ _ => a + b : Matrix (Fin 1) (Fin 1) 𝕂) 0 0 := (exp_one_by_one_entry (a + b)).symm
    _ = (NormedSpace.exp (Matrix.of fun _ _ => a : Matrix (Fin 1) (Fin 1) 𝕂)
          * NormedSpace.exp (Matrix.of fun _ _ => b : Matrix (Fin 1) (Fin 1) 𝕂)) 0 0 := by rw [h]; rfl
    _ = NormedSpace.exp (Matrix.of fun _ _ => a : Matrix (Fin 1) (Fin 1) 𝕂) 0 0
          * NormedSpace.exp (Matrix.of fun _ _ => b : Matrix (Fin 1) (Fin 1) 𝕂) 0 0 := by
        rw [Matrix.mul_apply, Fin.sum_univ_one]
    _ = NormedSpace.exp a * NormedSpace.exp b := by rw [exp_one_by_one_entry, exp_one_by_one_entry]

/-- `theorem_exp_product` の `n = 1`: `Mat(1, K)` の行列 `[a]`・`[b]` に当てて `(1,1)` 成分を読む。 -/
theorem scalar_exp_add_of_exp_product (a b : 𝕂) :
    NormedSpace.exp (a + b) = NormedSpace.exp a * NormedSpace.exp b :=
  scalar_exp_add_of_exp_product_of_comm a b (by real_or_complex_by_components)

/-- **人手 `theorem_exp_product` の `n = 1`、`K = ℝ`**: `exp(a+b) = exp(a)exp(b)`（`a, b ∈ ℝ`）。 -/
theorem real_exp_add_of_exp_product (a b : ℝ) : Real.exp (a + b) = Real.exp a * Real.exp b := by
  rw [Real.exp_eq_exp_ℝ]
  exact scalar_exp_add_of_exp_product a b

/-- **人手 `theorem_exp_product` の `n = 1`、`K = ℂ`**: `exp(a+b) = exp(a)exp(b)`（`a, b ∈ ℂ`）。 -/
theorem complex_exp_add_of_exp_product (a b : ℂ) : Complex.exp (a + b) = Complex.exp a * Complex.exp b := by
  rw [Complex.exp_eq_exp_ℂ]
  exact scalar_exp_add_of_exp_product_of_comm a b ((complex_numbers_form_a_field.2.1.1) a b).symm

end Ising2D
