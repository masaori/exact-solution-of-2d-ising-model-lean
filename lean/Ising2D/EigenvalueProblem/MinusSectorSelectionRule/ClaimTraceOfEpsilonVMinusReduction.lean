/-
# `tr(εV^{(-)})` を `tr(εV_1^{(-)}V_2)` へ移し、`εV_1^{(-)}` を `exp(K_1D_0)` と `ε, G` で書く（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_theorem_trace_of_epsilon_V_minus`、ラベル **`trace_of_epsilon_V_minus`** の準備 (P1)〜(P4)・(P6)・Step 1・Step 2）

本文の `Ξ := -(εG)` は、Lean では名前を付けずに `-(epsilon M * boundaryG M _)` と書く（本文の「準備の `Ξ` の定義」の段は、Lean では
同じ式をそのまま書くので段が無い）。

| 人手 | Lean |
| --- | --- |
| 準備 (P1) の 7 行 `(iκ)H_1^{(-)} = (κi)H_1^{(-)} = κ(iH_1^{(-)}) = κ(D_0 - εG) = κD_0 - κ(εG) = κD_0 + (-(κ(εG))) = κD_0 + κ(-(εG)) = κD_0 + κΞ` | `I_mul_smul_H1minus` の calc の 6 段（7 行目の `Ξ` の定義は段が無い） |
| 準備 (P2) の 1 つ目の鎖 `D_0(εG) = ⋯ = (εG)D_0`（5 行） | (+) の側と同じ鎖で、(+) の側の `commute_openChainD0_epsilon_mul_boundaryG` |
| 準備 (P2) の 2 つ目の鎖 `D_0Ξ = D_0(-(εG)) = -(D_0(εG)) = -((εG)D_0) = (-(εG))D_0 = ΞD_0`（5 行） | `commute_openChainD0_neg_epsilon_mul_boundaryG` の calc の 3 段（1・5 行目の `Ξ` の定義は段が無い） |
| 準備 (P2) の `commuting_with_scalar_multiple` の 3 回の適用 `D_0(κΞ) = (κΞ)D_0`・`(κΞ)(κD_0) = (κD_0)(κΞ)`・`ε(κD_0) = (κD_0)ε` | `openChainD0_mul_smul_neg_epsilon_mul_boundaryG`・`smul_neg_epsilon_mul_boundaryG_mul_smul_openChainD0`・(+) の側の `epsilon_mul_smul_openChainD0` |
| 準備 (P3) の `ΞΞ = I` の 6 行 | `neg_epsilon_mul_boundaryG_mul_self` の calc の 5 段（1 行目の `Ξ` の定義は段が無い） |
| 準備 (P3) の帰納法 `Ξ^{2j} = I`（`j = 0` と `j → j+1` の 3 行）・`Ξ^{2j+1} = Ξ` の 3 行 | `pow_two_mul_of_mul_self_eq_one`・(+) の側の `pow_two_mul_add_one_of_pow_two_mul_eq_one`（系 `pow_two_mul_add_one_of_mul_self_eq_one`） |
| 準備 (P4) の帰納法 `(κΞ)^n = κ^nΞ^n` | (+) の側の `smul_pow_tensorPow`（任意の `κ : ℂ`・`X : TensorPow M` で述べてあり、鎖は (+) の側と同じ） |
| 準備 (P6) の `ε((iκ)H_1^{(-)}) = ((iκ)H_1^{(-)})ε` と 3 行 `εV_1^{(-)} = ε exp((iκ)H_1^{(-)}) = exp((iκ)H_1^{(-)})ε = V_1^{(-)}ε` | `epsilon_mul_smul_H1minus`・`epsilon_mul_V1minus` の calc の 3 段 |
| Step 1 の 6 行 `tr(εV^{(-)}) = ⋯ = tr(εV_1^{(-)}V_2)` | `trace_epsilon_VMinusOfTransfer` の calc の印 `人手 1`〜`人手 6` の段 |
| Step 2 の最初の鎖の 3 行 `V_1^{(-)} = exp((iκ)H_1^{(-)}) = exp(κD_0 + κΞ) = exp(κD_0)exp(κΞ)` | `V1minus_eq_exp_openChainD0_mul_exp` の calc の 3 段 |
| Step 2 の `T_n := (κΞ)^n` が偶数のとき `κ^nI`、奇数のとき `κ^nΞ = (1_ℂκ^n)Ξ` | `smul_neg_epsilon_mul_boundaryG_pow_of_even` の calc の 2 段・`smul_neg_epsilon_mul_boundaryG_pow_of_odd` の calc の 3 段 |
| Step 2 の真ん中の鎖の 3 行 `exp(κΞ) = Σ(1/n!)_ℂ(κΞ)^n = (cosh K_1)_ℂI + (1_ℂ(sinh K_1)_ℂ)Ξ = (cosh K_1)_ℂI + (sinh K_1)_ℂΞ` | `exp_neg_epsilon_mul_boundaryG` の calc の印 `人手 1`〜`人手 3` の段 |
| Step 2 の `εΞ = -G` の 5 行 | `epsilon_mul_neg_epsilon_mul_boundaryG` の calc の 4 段（1 行目の `Ξ` の定義は段が無い） |
| Step 2 の最後の鎖の 13 行 `εV_1^{(-)} = ⋯ = exp(κD_0)((cosh K_1)_ℂε + (-(sinh K_1)_ℂ)G)` | `epsilon_mul_V1minus_eq` の calc の印 `人手 1`〜`人手 13` の段 |

`B := (V_1^{(-)})^{1/2}` は `V1minusHalf M K_1`、`V^{(-)} = BV_2B` は `VMinusOfTransfer M K_1 K_2`（`def_V_minus`）、
`εB = Bε` は `epsilon_commute_V1minusHalf`（`epsilon_commutes_with_V1_minus_square_root`）、`BB = V_1^{(-)}` は
同名の具体版 `V1_minus_square_root_property`（`ClaimV1MinusSquareRootProperty.lean`）である。
`ε` と `H_1^{(-)}` の可換性 `epsilon_commutes_with_H1_minus` は `epsilon_commute_H1minus`、`H1_minus_in_sigma_z_form` は同名の具体版である。
演算律（`mat_mult_associative` など）の根拠は (+) の側の `ClaimTraceEpsilonVPlusReduction.lean` の冒頭と同じ具体版を引き、
(−) の側で新しく引く符号の演算律は、`scalar_multiple_distributes_over_matrix_difference` が `smul_sub_tensorPow`、
`matrix_difference_is_sum_with_negation` が `sub_eq_add_neg_tensorPow`、`scalar_multiple_of_negated_matrix` が `smul_neg_matrix_tensorPow`、
`negation_factors_out_of_left_factor`・`negation_factors_out_of_right_factor` が `neg_mul_matrix_tensorPow`・`mul_neg_matrix_tensorPow`、
`matrix_double_negation` が `neg_neg_tensorPow`、`negation_is_scalar_multiple_by_minus_one` が `neg_eq_neg_one_smul_tensorPow`、
`multiply_by_minus_one` が `complex_neg_eq_ofReal_neg_one_mul`（いずれも `TensorPow M` または `ℂ` での具体版）である。

必要十分版は置かない（(+) の側の `trace_of_epsilon_V_plus` も置いていない。理由は (+) の側の同じファイルの冒頭と同じ）。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimTraceEpsilonVPlusReduction
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimH1MinusInSigmaZForm
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimV1MinusSquareRootProperty
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1Minus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 準備 (P1)・(P2) -/

/-- **人手 `trace_of_epsilon_V_minus` の準備 (P1)**: `(iκ)H_1^{(-)} = κD_0 + κΞ`（`Ξ := -(εG)`）。

人手の 7 行のうち 1〜6 行目と calc の 6 段が 1 対 1 である（7 行目の「準備の `Ξ` の定義」は、Lean では `Ξ` を
`-(εG)` のまま書くので段が無い）。`κ := (K_1)_ℂ` は Lean では任意の `κ : ℂ`（鎖は `κ` が実数の像であることを使わない）。 -/
theorem I_mul_smul_H1minus (hM : 2 ≤ M) (κ : ℂ) :
    (Complex.I * κ) • H1minus M
      = κ • openChainD0 M + κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) :=
  calc (Complex.I * κ) • H1minus M
      = (κ * Complex.I) • H1minus M := by
        rw [complex_numbers_form_a_field_mul_comm Complex.I κ]  -- 人手 1: `complex_numbers_form_a_field` の積の可換律
    _ = κ • (Complex.I • H1minus M) := by
        rw [scalar_multiple_is_associative_tensorPow]     -- 人手 2: `scalar_multiple_is_associative`
    _ = κ • (openChainD0 M - epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) := by
        rw [H1_minus_in_sigma_z_form hM]                  -- 人手 3: `H1_minus_in_sigma_z_form`
    _ = κ • openChainD0 M - κ • (epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) :=
        smul_sub_tensorPow κ _ _                          -- 人手 4: `scalar_multiple_distributes_over_matrix_difference`
    _ = κ • openChainD0 M + -(κ • (epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) :=
        sub_eq_add_neg_tensorPow _ _                      -- 人手 5: `matrix_difference_is_sum_with_negation`
    _ = κ • openChainD0 M + κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) := by
        rw [smul_neg_matrix_tensorPow]                    -- 人手 6: `scalar_multiple_of_negated_matrix` を右辺から左辺へ

/-- **人手の準備 (P2) の 2 つ目の鎖**: `D_0Ξ = ΞD_0`（`Ξ := -(εG)`）。

人手の 5 行のうち 2〜4 行目と calc の 3 段が 1 対 1 である（1・5 行目の「準備の `Ξ` の定義」は段が無い）。
3 段目の「直前の `D_0(εG) = (εG)D_0`」は (P2) の 1 つ目の鎖で、(+) の側と同じ鎖の `commute_openChainD0_epsilon_mul_boundaryG` である。 -/
theorem commute_openChainD0_neg_epsilon_mul_boundaryG (hM : 2 ≤ M) :
    openChainD0 M * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))
      = (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) * openChainD0 M :=
  calc openChainD0 M * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))
      = -(openChainD0 M * (epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) :=
        mul_neg_matrix_tensorPow _ _                      -- 人手 2: `negation_factors_out_of_right_factor`
    _ = -((epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) * openChainD0 M) := by
        rw [(commute_openChainD0_epsilon_mul_boundaryG hM).eq]  -- 人手 3: 直前の `D_0(εG) = (εG)D_0`
    _ = (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) * openChainD0 M :=
        (neg_mul_matrix_tensorPow _ _).symm               -- 人手 4: `negation_factors_out_of_left_factor`

/-- 人手の準備 (P2) の `D_0(κΞ) = (κΞ)D_0`（`commuting_with_scalar_multiple` を `(G, X, c) = (D_0, Ξ, κ)` で）。 -/
theorem openChainD0_mul_smul_neg_epsilon_mul_boundaryG (hM : 2 ≤ M) (κ : ℂ) :
    openChainD0 M * (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))))
      = (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) * openChainD0 M :=
  mul_smul_comm_of_commute_tensorPow κ _ _ (commute_openChainD0_neg_epsilon_mul_boundaryG hM)

/-- 人手の準備 (P2) の `(κΞ)(κD_0) = (κD_0)(κΞ)`
（`commuting_with_scalar_multiple` を `(G, X, c) = (κΞ, D_0, κ)` で。仮定は直前の主張の両辺を入れ替えたもの）。 -/
theorem smul_neg_epsilon_mul_boundaryG_mul_smul_openChainD0 (hM : 2 ≤ M) (κ : ℂ) :
    (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) * (κ • openChainD0 M)
      = (κ • openChainD0 M) * (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) :=
  mul_smul_comm_of_commute_tensorPow κ _ _ (openChainD0_mul_smul_neg_epsilon_mul_boundaryG hM κ).symm

/-! ## 準備 (P3) -/

/-- **人手の準備 (P3) の `ΞΞ = I`**（`Ξ := -(εG)`）。

人手の 6 行のうち 2〜6 行目と calc の 5 段が 1 対 1 である（1 行目の「準備の `Ξ` の定義」は段が無い）。 -/
theorem neg_epsilon_mul_boundaryG_mul_self (hM : 2 ≤ M) :
    (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) = 1 :=
  calc (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))
      = -((epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) :=
        neg_mul_matrix_tensorPow _ _                      -- 人手 2: `negation_factors_out_of_left_factor`
    _ = -(-((epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) * (epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) := by
        rw [mul_neg_matrix_tensorPow]                     -- 人手 3: `negation_factors_out_of_right_factor`
    _ = (epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) * (epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) :=
        neg_neg_tensorPow _                               -- 人手 4: `matrix_double_negation`
    _ = (epsilon M * boundaryG M (ne_zero_of_two_le_col hM)) ^ 2 :=
        (pow_two _).symm                                  -- 人手 5: `epsilon_G_is_involution` の `X^2 := XX`
    _ = 1 := epsilon_mul_boundaryG_sq hM                  -- 人手 6: `epsilon_G_is_involution`

/-- **人手の準備 (P3) の帰納法**: `ΞΞ = I` から、`j` に関する帰納法で `Ξ^{2j} = I`。
`j = 0` は冪の定義 `A^0 := I`、`j → j+1` は奇数冪の 3 行（(+) の側と同じ鎖の `pow_two_mul_add_one_of_pow_two_mul_eq_one`）に続く 3 行
`Ξ^{2j+2} = Ξ^{2j+1}Ξ = ΞΞ = I`。Lean は `TensorPow M` の任意の元 `A` で述べる（`A` が `Ξ` であることは使わない）。 -/
theorem pow_two_mul_of_mul_self_eq_one {A : TensorPow M} (hA : A * A = 1) (j : ℕ) : A ^ (2 * j) = 1 := by
  induction j with
  | zero => exact (tensorPow_pow_zero_and_succ A).1           -- 冪の定義 `A^0 := I`
  | succ j ih =>
    calc A ^ (2 * (j + 1))
        = A ^ (2 * j + 2) := rfl                              -- 指数 `2(j+1) = 2j+2`（人手は `Ξ^{2j+2}` と書く）
      _ = A ^ (2 * j + 1) * A := (tensorPow_pow_zero_and_succ A).2 (2 * j + 1) -- 冪の定義
      _ = A * A := by                                         -- 直前の `Ξ^{2j+1} = Ξ`
          rw [pow_two_mul_add_one_of_pow_two_mul_eq_one j ih]
      _ = 1 := hA                                             -- 上の `ΞΞ = I` の鎖

/-- 人手の準備 (P3) の `Ξ^{2j+1} = Ξ`（`Ξ^{2j} = I` と奇数冪の 3 行から）。 -/
theorem pow_two_mul_add_one_of_mul_self_eq_one {A : TensorPow M} (hA : A * A = 1) (j : ℕ) :
    A ^ (2 * j + 1) = A :=
  pow_two_mul_add_one_of_pow_two_mul_eq_one j (pow_two_mul_of_mul_self_eq_one hA j)

/-! ## 準備 (P6) -/

/-- 人手の準備 (P6) の `ε((iκ)H_1^{(-)}) = ((iκ)H_1^{(-)})ε`
（`epsilon_commutes_with_H1_minus` に `commuting_with_scalar_multiple` を `(G, X, c) = (ε, H_1^{(-)}, iκ)` で）。 -/
theorem epsilon_mul_smul_H1minus (hM : 2 ≤ M) (K1 : ℝ) :
    epsilon M * ((Complex.I * (K1 : ℂ)) • H1minus M) = ((Complex.I * (K1 : ℂ)) • H1minus M) * epsilon M := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  exact mul_smul_comm_of_commute_tensorPow _ _ _ (epsilon_commute_H1minus r)

/-- **人手の準備 (P6)**: `εV_1^{(-)} = V_1^{(-)}ε`。人手の 3 行と calc の 3 段が 1 対 1 である。 -/
theorem epsilon_mul_V1minus (hM : 2 ≤ M) (K1 : ℝ) :
    epsilon M * V1minus M K1 = V1minus M K1 * epsilon M :=
  calc epsilon M * V1minus M K1
      = epsilon M * matExp ((Complex.I * (K1 : ℂ)) • H1minus M) := rfl  -- 人手 1: `def_V1_minus`
    _ = matExp ((Complex.I * (K1 : ℂ)) • H1minus M) * epsilon M :=
        -- 人手 2: `commuting_matrix_commutes_with_exp` を `A = ε`, `B = (iκ)H_1^{(-)}` に
        (commuting_matrix_commutes_with_exp (show Commute (epsilon M) ((Complex.I * (K1 : ℂ)) • H1minus M) from
          epsilon_mul_smul_H1minus hM K1)).eq
    _ = V1minus M K1 * epsilon M := rfl                   -- 人手 3: `def_V1_minus`

/-! ## Step 1: `ε` を外へ出す -/

/-- **人手 `trace_of_epsilon_V_minus` Step 1**: `tr(εV^{(-)}) = tr(εV_1^{(-)}V_2)`。

人手の 6 行が calc の印 `-- 人手 1`〜`-- 人手 6` の段に 1 対 1 で対応する（4 行目だけは `A^2 := AA` の段と合わせて 2 段）。
括弧を付け替える段（`-- 括弧の付け替え`）は、人手が `mat_mult_associative` で省いた括弧を Lean で補った中間である。 -/
theorem trace_epsilon_VMinusOfTransfer (hM : 2 ≤ M) (K1 K2 : ℝ) :
    (epsilon M * VMinusOfTransfer M K1 K2).trace = (epsilon M * V1minus M K1 * V2 M K2).trace := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  calc (epsilon (r + 2) * VMinusOfTransfer (r + 2) K1 K2).trace
      = (epsilon (r + 2) * (V1minusHalf (r + 2) K1 * V2 (r + 2) K2 * V1minusHalf (r + 2) K1)).trace := by
        rw [VMinusOfTransfer]                             -- 人手 1: `def_V_minus`
    _ = (epsilon (r + 2) * V1minusHalf (r + 2) K1 * V2 (r + 2) K2 * V1minusHalf (r + 2) K1).trace := by
        rw [← mat_mult_associative_tensorPow, ← mat_mult_associative_tensorPow]  -- 括弧の付け替え（`mat_mult_associative`）
    _ = (V1minusHalf (r + 2) K1 * epsilon (r + 2) * V2 (r + 2) K2 * V1minusHalf (r + 2) K1).trace := by
        rw [epsilon_commute_V1minusHalf r K1]             -- 人手 2: `epsilon_commutes_with_V1_minus_square_root` の `εB = Bε`
    _ = (V1minusHalf (r + 2) K1 * (epsilon (r + 2) * V2 (r + 2) K2 * V1minusHalf (r + 2) K1)).trace := by
        rw [mat_mult_associative_tensorPow (V1minusHalf (r + 2) K1) (epsilon (r + 2)),
          mat_mult_associative_tensorPow (V1minusHalf (r + 2) K1)]  -- 括弧の付け替え（`mat_mult_associative`）
    _ = (epsilon (r + 2) * V2 (r + 2) K2 * V1minusHalf (r + 2) K1 * V1minusHalf (r + 2) K1).trace :=
        tensorPow_trace_cyclic (card_conf_is_at_least_one (r + 2)) _ _ -- 人手 3: `trace_basic_properties` (2) を `A = B`, `B' = εV_2B` に
    _ = (epsilon (r + 2) * V2 (r + 2) K2 * (V1minusHalf (r + 2) K1 * V1minusHalf (r + 2) K1)).trace := by
        rw [mat_mult_associative_tensorPow (epsilon (r + 2) * V2 (r + 2) K2)]  -- 括弧の付け替え（`mat_mult_associative`）
    _ = (epsilon (r + 2) * V2 (r + 2) K2 * V1minusHalf (r + 2) K1 ^ 2).trace := by
        rw [← pow_two]                                    -- 人手 4 の前半: `V1_minus_square_root_property` の `A^2 := AA`
    _ = (epsilon (r + 2) * V2 (r + 2) K2 * V1minus (r + 2) K1).trace := by
        rw [V1_minus_square_root_property]  -- 人手 4: `V1_minus_square_root_property` の `BB = V_1^{(-)}`
    _ = (V1minus (r + 2) K1 * (epsilon (r + 2) * V2 (r + 2) K2)).trace :=
        tensorPow_trace_cyclic (card_conf_is_at_least_one (r + 2)) _ _ -- 人手 5: `trace_basic_properties` (2) を `A = εV_2`, `B' = V_1^{(-)}` に
    _ = (V1minus (r + 2) K1 * epsilon (r + 2) * V2 (r + 2) K2).trace := by
        rw [← mat_mult_associative_tensorPow]             -- 括弧の付け替え（`mat_mult_associative`）
    _ = (epsilon (r + 2) * V1minus (r + 2) K1 * V2 (r + 2) K2).trace := by
        rw [← epsilon_mul_V1minus hM K1]                  -- 人手 6: (P6) の `V_1^{(-)}ε = εV_1^{(-)}`

/-! ## Step 2: `εV_1^{(-)}` を対角行列と `ε`・`G` で書く -/

/-- **人手 `trace_of_epsilon_V_minus` Step 2 の最初の鎖**: `V_1^{(-)} = exp(κD_0)exp(κΞ)`。

人手の 3 行と calc の 3 段が 1 対 1 である。3 段目の `theorem_exp_product` はその具体版 `matrix_exp_product` を引く。 -/
theorem V1minus_eq_exp_openChainD0_mul_exp (hM : 2 ≤ M) (K1 : ℝ) :
    V1minus M K1
      = matExp ((K1 : ℂ) • openChainD0 M) * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) :=
  calc V1minus M K1
      = matExp ((Complex.I * (K1 : ℂ)) • H1minus M) := rfl  -- 人手 1: `def_V1_minus`
    _ = matExp ((K1 : ℂ) • openChainD0 M + (K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) := by
        rw [I_mul_smul_H1minus hM]                        -- 人手 2: (P1)
    _ = matExp ((K1 : ℂ) • openChainD0 M) * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) :=
        (matrix_exp_product ((K1 : ℂ) • openChainD0 M) ((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))))
          (smul_neg_epsilon_mul_boundaryG_mul_smul_openChainD0 hM (K1 : ℂ)).symm).symm
                                                          -- 人手 3: `theorem_exp_product` を `A = κD_0`, `B = κΞ` に。可換性は (P2)

section MiddleChain

open Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormSMulClass

/-- 人手 Step 2 の `T_n := (κΞ)^n` の `n` が偶数の場合 `T_n = κ^nI`。人手の「(P4)・(P3) より」の 2 段と calc の 2 段が 1 対 1 である。 -/
theorem smul_neg_epsilon_mul_boundaryG_pow_of_even (hM : 2 ≤ M) (κ : ℂ) {n : ℕ} (hn : Even n) :
    (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) ^ n = κ ^ n • (1 : TensorPow M) :=
  calc (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) ^ n
      = κ ^ n • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) ^ n :=
        smul_pow_tensorPow κ _ n                              -- (P4)
    _ = κ ^ n • (1 : TensorPow M) := by                       -- (P3) の `Ξ^{2j} = I`（`n = 2j`）
        obtain ⟨j, rfl⟩ := hn
        rw [← two_mul, pow_two_mul_of_mul_self_eq_one (neg_epsilon_mul_boundaryG_mul_self hM) j]

/-- 人手 Step 2 の `T_n := (κΞ)^n` の `n` が奇数の場合 `T_n = κ^nΞ = (1_ℂκ^n)Ξ`。
人手の「(P4)・(P3) より」の 2 段と `complex_numbers_form_a_field` の積の単位元の 1 段が、calc の 3 段に 1 対 1 で対応する。 -/
theorem smul_neg_epsilon_mul_boundaryG_pow_of_odd (hM : 2 ≤ M) (κ : ℂ) {n : ℕ} (hn : Odd n) :
    (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) ^ n
      = (1 * κ ^ n) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) :=
  calc (κ • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) ^ n
      = κ ^ n • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) ^ n :=
        smul_pow_tensorPow κ _ n                              -- (P4)
    _ = κ ^ n • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) := by -- (P3) の `Ξ^{2j+1} = Ξ`（`n = 2j+1`）
        obtain ⟨j, rfl⟩ := hn
        rw [pow_two_mul_add_one_of_mul_self_eq_one (neg_epsilon_mul_boundaryG_mul_self hM) j]
    _ = (1 * κ ^ n) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) := by
        rw [complex_numbers_form_a_field_one_mul]             -- `complex_numbers_form_a_field` の積の単位元

/-- **人手 `trace_of_epsilon_V_minus` Step 2 の真ん中の鎖**: `exp(κΞ) = (cosh K_1)_ℂI + (sinh K_1)_ℂΞ`。

人手の 3 行が calc の印 `人手 1`〜`人手 3` の段に 1 対 1 で対応する。(+) の側の `exp_epsilon_mul_boundaryG` と同じく、
人手の `Mat(2^{M_col},ℂ)` の主張 `exponential_series_of_even_odd_power_terms` を当てるために添字を付け替える写像
`Φ := Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv` で移して戻す。冒頭の単射性の適用と最後の段は人手の行ではない。
`人手 2` は `exponential_series_of_even_odd_power_terms` を `d = 2^M`、`x = K_1`、`A = Φ(I)`、`B = Φ(Ξ)`、`c = 1_ℂ`、
`T_n := Φ((κΞ)^n)` で当てる（仮定は `smul_neg_epsilon_mul_boundaryG_pow_of_even`・`smul_neg_epsilon_mul_boundaryG_pow_of_odd` を `Φ` で移したもの）。 -/
theorem exp_neg_epsilon_mul_boundaryG (hM : 2 ≤ M) (K1 : ℝ) :
    matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))))
      = ((Real.cosh K1 : ℝ) : ℂ) • (1 : TensorPow M)
        + ((Real.sinh K1 : ℝ) : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) := by
  apply (Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv).injective
  calc Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
        (matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))))
      = evenOddSeriesSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
          (((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) ^ n)) :=
        toFinPow_matExp_eq_evenOddSeriesSum _               -- 人手 1: `def_exp` (1)
    _ = ((Real.cosh K1 : ℝ) : ℂ) • Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (1 : TensorPow M)
          + (1 * ((Real.sinh K1 : ℝ) : ℂ)) • Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
              (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) := by
        rw [(exponential_series_of_even_odd_power_terms (Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (1 : TensorPow M))
          (Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) K1 1
          (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
            (((K1 : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) ^ n))
          (fun _ hn => by
            ext i j
            simp only [smul_neg_epsilon_mul_boundaryG_pow_of_even hM (K1 : ℂ) hn,
              Matrix.reindex_apply, Matrix.submatrix_apply, Matrix.smul_apply])
          (fun _ hn => by
            ext i j
            simp only [smul_neg_epsilon_mul_boundaryG_pow_of_odd hM (K1 : ℂ) hn,
              Matrix.reindex_apply, Matrix.submatrix_apply, Matrix.smul_apply])).2]
                                                              -- 人手 2: `exponential_series_of_even_odd_power_terms`
    _ = ((Real.cosh K1 : ℝ) : ℂ) • Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (1 : TensorPow M)
          + ((Real.sinh K1 : ℝ) : ℂ) • Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
              (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) := by
        rw [complex_numbers_form_a_field_one_mul]             -- 人手 3: `complex_numbers_form_a_field` の積の単位元
    _ = Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
          (((Real.cosh K1 : ℝ) : ℂ) • (1 : TensorPow M)
            + ((Real.sinh K1 : ℝ) : ℂ) • (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))) := by
        ext i j
        simp only [Matrix.reindex_apply, Matrix.submatrix_apply, Matrix.add_apply, Matrix.smul_apply]
                                                              -- 添字を元へ戻す

end MiddleChain

/-- **人手 Step 2 の `εΞ = -G`**。人手の 5 行のうち 2〜5 行目と calc の 4 段が 1 対 1 である
（1 行目の「準備の `Ξ` の定義」は段が無い）。4 行目の `epsilon_square_and_eigenvalues` の `ε^2 = I` は、Lean の `epsilon_sq` が
積の形 `εε = I` で述べている。 -/
theorem epsilon_mul_neg_epsilon_mul_boundaryG (hM : 2 ≤ M) :
    epsilon M * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) = -boundaryG M (ne_zero_of_two_le_col hM) :=
  calc epsilon M * (-(epsilon M * boundaryG M (ne_zero_of_two_le_col hM)))
      = -(epsilon M * (epsilon M * boundaryG M (ne_zero_of_two_le_col hM))) :=
        mul_neg_matrix_tensorPow _ _                      -- 人手 2: `negation_factors_out_of_right_factor`
    _ = -((epsilon M * epsilon M) * boundaryG M (ne_zero_of_two_le_col hM)) := by
        rw [← mat_mult_associative_tensorPow (epsilon M) (epsilon M)]  -- 人手 3: `mat_mult_associative`
    _ = -((1 : TensorPow M) * boundaryG M (ne_zero_of_two_le_col hM)) := by
        rw [epsilon_sq]                                   -- 人手 4: `epsilon_square_and_eigenvalues` の `ε^2 = I`
    _ = -boundaryG M (ne_zero_of_two_le_col hM) := by
        rw [identity_matrix_mul_tensorPow]                -- 人手 5: `identity_matrix_is_left_unit_of_mat_mult`

/-- **人手 `trace_of_epsilon_V_minus` Step 2 の最後の鎖**: `εV_1^{(-)} = exp(κD_0)((cosh K_1)_ℂε + (-(sinh K_1)_ℂ)G)`。

人手の 13 行と calc の 13 段が 1 対 1 である（印 `人手 1`〜`人手 13`）。`κ := (K_1)_ℂ` は `(K1 : ℂ)`。
- 3 行目の `commuting_matrix_commutes_with_exp`（`A = ε`、`B = κD_0`、可換性は (P2) の `ε(κD_0) = (κD_0)ε`）は同名の具体版を引く。
  `ε(κD_0) = (κD_0)ε` は (+) の側と同じ鎖の `epsilon_mul_smul_openChainD0` である。
- 7 行目の `scalar_multiple_factors_out_of_right_factor` は、同じ主張を和の二つの項へ同時に当てる 1 行である。
- 13 行目の `multiply_by_minus_one` の具体版 `complex_neg_eq_ofReal_neg_one_mul` は `-z = ((-1)_ℝ)_ℂ z` の形なので、
  人手の `-1_ℂ` を `((-1)_ℝ)_ℂ` と読む段（`Complex.ofReal_neg`・`Complex.ofReal_one`）を同じ段に置く。 -/
theorem epsilon_mul_V1minus_eq (hM : 2 ≤ M) (K1 : ℝ) :
    epsilon M * V1minus M K1
      = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M (ne_zero_of_two_le_col hM)) := by
  have hM0 : M ≠ 0 := by omega
  calc epsilon M * V1minus M K1
      = epsilon M * (matExp ((K1 : ℂ) • openChainD0 M)
          * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M hM0)))) := by
        rw [V1minus_eq_exp_openChainD0_mul_exp hM]        -- 人手 1: この Step の最初の鎖
    _ = (epsilon M * matExp ((K1 : ℂ) • openChainD0 M))
          * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M hM0))) :=
        (mat_mult_associative_tensorPow _ _ _).symm       -- 人手 2: `mat_mult_associative`
    _ = (matExp ((K1 : ℂ) • openChainD0 M) * epsilon M)
          * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M hM0))) := by
        -- 人手 3: `commuting_matrix_commutes_with_exp` を `A = ε`, `B = κD_0` に。可換性は (P2)
        have h : Commute (epsilon M) ((K1 : ℂ) • openChainD0 M) := epsilon_mul_smul_openChainD0 hM (K1 : ℂ)
        exact congrArg (· * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M hM0))))
          (commuting_matrix_commutes_with_exp h).eq
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (epsilon M * matExp ((K1 : ℂ) • (-(epsilon M * boundaryG M hM0)))) :=
        mat_mult_associative_tensorPow _ _ _              -- 人手 4: `mat_mult_associative`
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (epsilon M * (((Real.cosh K1 : ℝ) : ℂ) • (1 : TensorPow M)
            + ((Real.sinh K1 : ℝ) : ℂ) • (-(epsilon M * boundaryG M hM0)))) := by
        rw [exp_neg_epsilon_mul_boundaryG hM K1]          -- 人手 5: 直前の `exp(κΞ)` の鎖
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (epsilon M * (((Real.cosh K1 : ℝ) : ℂ) • (1 : TensorPow M))
            + epsilon M * (((Real.sinh K1 : ℝ) : ℂ) • (-(epsilon M * boundaryG M hM0)))) := by
        rw [mul_add_matrix_tensorPow]                     -- 人手 6: `mat_mult_distributes_over_sum_in_right_factor`
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • (epsilon M * 1)
            + ((Real.sinh K1 : ℝ) : ℂ) • (epsilon M * (-(epsilon M * boundaryG M hM0)))) := by
        rw [mul_smul_matrix_tensorPow, mul_smul_matrix_tensorPow]
                                                          -- 人手 7: `scalar_multiple_factors_out_of_right_factor` を 2 つの項に
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M
            + ((Real.sinh K1 : ℝ) : ℂ) • (epsilon M * (-(epsilon M * boundaryG M hM0)))) := by
        rw [mul_identity_matrix_tensorPow]                -- 人手 8: `identity_matrix_is_right_unit_of_mat_mult`
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + ((Real.sinh K1 : ℝ) : ℂ) • (-boundaryG M hM0)) := by
        rw [epsilon_mul_neg_epsilon_mul_boundaryG hM]     -- 人手 9: 上の `εΞ = -G` の鎖
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + -(((Real.sinh K1 : ℝ) : ℂ) • boundaryG M hM0)) := by
        rw [smul_neg_matrix_tensorPow]                    -- 人手 10: `scalar_multiple_of_negated_matrix`
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-1 : ℂ) • (((Real.sinh K1 : ℝ) : ℂ) • boundaryG M hM0)) := by
        rw [neg_eq_neg_one_smul_tensorPow (((Real.sinh K1 : ℝ) : ℂ) • boundaryG M hM0)]
                                                          -- 人手 11: `negation_is_scalar_multiple_by_minus_one`
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + ((-1 : ℂ) * ((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0) := by
        rw [scalar_multiple_is_associative_tensorPow]     -- 人手 12: `scalar_multiple_is_associative`
    _ = matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0) := by
        -- 人手 13: `multiply_by_minus_one` を右辺から左辺へ（`-1_ℂ` を `((-1)_ℝ)_ℂ` と読む）
        rw [show (-1 : ℂ) = ((-1 : ℝ) : ℂ) by rw [Complex.ofReal_neg, Complex.ofReal_one],
          ← complex_neg_eq_ofReal_neg_one_mul]

end Ising2D
