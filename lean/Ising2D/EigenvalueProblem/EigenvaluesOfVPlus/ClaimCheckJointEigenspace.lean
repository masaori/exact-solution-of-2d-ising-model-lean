/-
# 数演算子の同時固有空間分解（各空間は 1 次元）（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`check_joint_eigenspace_decomposition`（`evenEigen_005_claim_...`）。

**必要十分版**は `Ising2D/NecSuf/JointEigenspace.lean`（章 009 と共通）。このファイルはそれを引かない。

`Q̌_ε` は人手の定義どおり `Q̌_ε := ∏_{μ=1}^{M_col}(ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ))`（`def_finite_product_of_matrices` の左から掛ける積
`finiteMatrixProduct`）で置く（`Qproj`）。人手の写像 `ε : 𝓜̌ → {0,1}`（`def_binary_assignments_on_check_index_set`）は、
Lean の `Qproj` では `ε(μ) = 1` となる `μ` の集合 `T`、語として書く鎖（Step 2）では `ε : Fin M → Fin 2`（`ε(finIndexToZZ M j) = ε j`）である。
人手の添字 `μ ∈ 𝓜̌` は写像の像 `finIndexToZZ M j`（`checkIdxOfFin j`）で、人手の `R_μ^{(ε(μ))}`（`def_check_R_factor`）は
`projFactor T μ`（`ClaimTraceCheckNumberOperatorProduct.lean`）である。

証明の冒頭の「各因子は `ε(μ)` の場合分けで `R_μ^{(ε(μ))}`」の二つの鎖は `coefFactor_of_mem`・`coefFactor_of_notMem`、それをまとめた
`Q̌_ε = ∏R_μ^{(ε(μ))}` は `Qproj_eq_finProdLeft`（語の添字では `Qproj_eq_finProdLeft_rFactor`）に置く。
Step 0 の冒頭の `ň_μň_μ = ň_μ` と 4 本の鎖（`R_μ^{(1)}R_μ^{(0)} = 0`・`R_μ^{(0)}R_μ^{(1)} = 0`・
`R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`・`R_μ^{(1)} + R_μ^{(0)} = I`）は `nOp_mul_nOp_of_sq`・`nOp_mul_one_sub_nOp`・`one_sub_nOp_mul_nOp`・
`one_sub_nOp_mul_self`・`nOp_add_one_sub_nOp`（定義の行まで含めた 2 行は Step 2 の節の `rFactor_one_add_rFactor_zero`）、
異なる添字の因子の可換性は `mul_identity_eq_identity_mul_step0`・`nOp_mul_nOp_comm_step0`・`nOp_mul_one_sub_nOp_comm_step0`・
`one_sub_nOp_mul_nOp_comm_step0`・`one_sub_nOp_mul_one_sub_nOp_comm_step0` と、まとめた `projFactor_mul_comm_step0` に置く。
Step 1 の `ε = ε'` の鎖は `Qproj_sq_eq_mul_self_step1`・`Qproj_mul_self_step1`（各因子の冪等性は `projFactor_mul_self_step0`）と
`Qproj_sq_step1`、`ε ≠ ε'` の鎖は `projFactor_mul_projFactor_eq_zero_step1`・`projFactor_comm_factor_step1`・`Qproj_mul_Qproj_of_ne_step1` に置く。
Step 2 の 4 行の鎖は `sum_Qproj_step2`（和は `def_sum_over_binary_words` の `binaryWordMatrixSum_tensorPow`）、
Step 3 の鎖は `nOp_mul_projFactor_comm_step3`・`nOp_mul_Qproj_common_step3`・`nOp_mul_Qproj_of_mem_step3`・
`nOp_mul_Qproj_of_not_mem_step3`・`Qproj_mul_nOp_eq_nOp_mul_Qproj_step3`（`ň_ν R_ν^{(1)} = R_ν^{(1)}`・`ň_ν R_ν^{(0)} = 0` は
`nOp_mul_projFactor_of_mem`・`nOp_mul_projFactor_of_not_mem`）、Step 4 の 3 行は `trace_Qproj_step4` に置く。
人手の主張は `M_col ≥ 2` で、(1)〜(4) の Lean の主張（`Qproj_mul_Qproj_of_ne`・`Qproj_mul_self`・`sum_Qproj`・`nOp_mul_Qproj_of_mem`・
`nOp_mul_Qproj_of_not_mem`・`commute_nOp_Qproj`・`trace_Qproj`）は、下流が `M` を限らないので人手の範囲の外の `M = 0, 1` も含めて述べる。
`M = 0` は `Q̌ = I`（空の積）で添字が無く、`M = 1` は `Q̌_ε = R_1^{(ε(1))}`（積が 1 因子）なので Step 0・Step 3 の 1 因子の計算そのものである。
Lean の他の章は (3) を係数の形 `ň_νQ̌_ε = (if ν ∈ T then 1 else 0) • Q̌_ε`（`nOp_mul_Qproj`・`Qproj_mul_nOp`。`nOp_mul_projFactor_step3`・
`nOp_mul_Qproj_step3`・`Qproj_mul_nOp_step3` も同じ形）で引くので、二つの場合をまとめたこの形も置く（人手の行ではない）。
もとの (5)（`ℂ^{2^M}` の直和分解）と Step 5 は本文から参照用ノートへ退避したので、その具体版は
`RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimDirectSumAndDiagonalizationFromNecSuf.lean` に置く。

## 章 009 との違い（本章の要点）

章 009 の `joint_eigenspace_decomposition` (4) は `tr(Q_ε) = 2^{M-m}`（`m = |I|`）で、
臨界点では `m = M-1` なので `2` になりえた。半整数運動量では
`𝓜̌ = {1,…,M}` すなわち `m = M` が**無条件に**確定するので、
`tr(Q̌_ε) = 2^0 = 1` であり、同時固有空間は**すべて 1 次元**である。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimTraceCheckNumberOperatorProduct
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.DimensionAgreesWithFinrank
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteProductsOfCommutingMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMovingOneFactorOfFiniteProductToTheEnd
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixDifferenceZeroIffEqual
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixPlusDifferenceCancels
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Mathlib.Logic.Equiv.Fin.Basic
-- 次の 2 つの導出はこのファイルでは使わない。`ClaimColVecEqQprojMulOfZero.lean` の `colVec_eq_Qproj_mul_of_zero` が
-- `2^M` 行 1 列の行列の和を必要十分版の和 `NecSuf.binWordSum` で受けるために、ここから取り込ませている。
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWordsFromNecSuf
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProductFromNecSuf

namespace Ising2D

open Matrix

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-! ## 原文 Step 0（1 つの添字についての関係）

人手の `R_μ^{(1)} := ň_μ`、`R_μ^{(0)} := I - ň_μ` を、そのまま `F.nOp i`・`1 - F.nOp i` と書く。
各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **原文 Step 0 の冒頭**: `check_number_operator_idempotent` (3) の `ň_μ^2 = ň_μ` を積の形 `ň_μň_μ = ň_μ` にする 5 行。 -/
theorem nOp_mul_nOp_of_sq (i : CheckIdx M) : F.nOp i * F.nOp i = F.nOp i :=
  calc F.nOp i * F.nOp i
      = (1 * F.nOp i) * F.nOp i := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ
    _ = (F.nOp i ^ 0 * F.nOp i) * F.nOp i := by rw [(tensorPow_pow_zero_and_succ (F.nOp i)).1]
                                                        -- `def_matrix_power` の `A^0 := I` を右辺から左辺へ
    _ = F.nOp i ^ 1 * F.nOp i := by rw [← (tensorPow_pow_zero_and_succ (F.nOp i)).2 0]
                                                        -- `def_matrix_power` の `A^{m+1} := A^m A`（`m → 0`）を右辺から左辺へ
    _ = F.nOp i ^ 2 := ((tensorPow_pow_zero_and_succ (F.nOp i)).2 1).symm              -- `def_matrix_power` の `A^{m+1} := A^m A`（`m → 1`）を右辺から左辺へ
    _ = F.nOp i := F.nOp_sq i                           -- `check_number_operator_idempotent` (3)

/-- **原文 Step 0** の `R_μ^{(1)}R_μ^{(0)} = 0`（と Step 3 の `ε(ν) = 0` の場合の `ň_ν R_ν^{(0)} = 0`）。 -/
theorem nOp_mul_one_sub_nOp (i : CheckIdx M) : F.nOp i * (1 - F.nOp i) = 0 :=
  calc F.nOp i * (1 - F.nOp i)
      = F.nOp i * (1 + (-F.nOp i)) := by rw [sub_eq_add_neg_tensorPow]
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = F.nOp i * 1 + F.nOp i * (-F.nOp i) := mul_add_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = F.nOp i + F.nOp i * (-F.nOp i) := by rw [mul_identity_matrix_tensorPow]
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = F.nOp i + (-(F.nOp i * F.nOp i)) := by rw [mul_neg_matrix_tensorPow]
                                                        -- `negation_factors_out_of_right_factor`
    _ = F.nOp i - F.nOp i * F.nOp i := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = F.nOp i - F.nOp i := by rw [F.nOp_mul_nOp_of_sq i]
                                                        -- Step 0 冒頭の `ň_μň_μ = ň_μ`
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`

/-- **原文 Step 0** の `R_μ^{(0)}R_μ^{(1)} = 0`。 -/
theorem one_sub_nOp_mul_nOp (i : CheckIdx M) : (1 - F.nOp i) * F.nOp i = 0 :=
  calc (1 - F.nOp i) * F.nOp i
      = (1 + (-F.nOp i)) * F.nOp i := by rw [sub_eq_add_neg_tensorPow]
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = 1 * F.nOp i + (-F.nOp i) * F.nOp i := add_mul_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = F.nOp i + (-F.nOp i) * F.nOp i := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = F.nOp i + (-(F.nOp i * F.nOp i)) := by rw [neg_mul_matrix_tensorPow]
                                                        -- `negation_factors_out_of_left_factor`
    _ = F.nOp i - F.nOp i * F.nOp i := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = F.nOp i - F.nOp i := by rw [F.nOp_mul_nOp_of_sq i]
                                                        -- Step 0 冒頭の `ň_μň_μ = ň_μ`
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`

/-- **原文 Step 0** の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`。 -/
theorem one_sub_nOp_mul_self (i : CheckIdx M) : (1 - F.nOp i) * (1 - F.nOp i) = 1 - F.nOp i :=
  calc (1 - F.nOp i) * (1 - F.nOp i)
      = (1 + (-F.nOp i)) * (1 - F.nOp i) :=
        congrArg (· * (1 - F.nOp i)) (sub_eq_add_neg_tensorPow _ _)
                                                        -- `matrix_difference_is_sum_with_negation`（左の因子）
    _ = 1 * (1 - F.nOp i) + (-F.nOp i) * (1 - F.nOp i) := add_mul_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = (1 - F.nOp i) + (-F.nOp i) * (1 - F.nOp i) := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = (1 - F.nOp i) + (-(F.nOp i * (1 - F.nOp i))) := by rw [neg_mul_matrix_tensorPow]
                                                        -- `negation_factors_out_of_left_factor`
    _ = (1 - F.nOp i) - F.nOp i * (1 - F.nOp i) := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = (1 - F.nOp i) - 0 := by rw [F.nOp_mul_one_sub_nOp i]
                                                        -- 上の `R_μ^{(1)}R_μ^{(0)} = 0`
    _ = 1 - F.nOp i := matrix_sub_zero_matrix_tensorPow _
                                                        -- `matrix_minus_zero_matrix`

/-- **原文 Step 0** の `R_μ^{(1)} + R_μ^{(0)} = I`。 -/
theorem nOp_add_one_sub_nOp (i : CheckIdx M) : F.nOp i + (1 - F.nOp i) = 1 :=
  calc F.nOp i + (1 - F.nOp i)
      = 1 := add_sub_cancel_tensorPow _ _               -- `matrix_plus_difference_cancels`（`A → ň_μ`、`B → I`）

/-! ## 原文 Step 0 の異なる添字の因子の可換性

人手の各鎖の最初と最後の行（`R_ν^{(e')}`・`R_μ^{(e)}` の定義（冒頭））は、Lean では `F.nOp`・`1 - F.nOp` をそのまま書くので同じ項である。
残りの行を `calc` の段に置く。 -/

/-- **原文 Step 0** の `YI = IY`（人手は `Y ∈ {ň_ν, I - ň_ν}` について書く。2 行の鎖は `Y` に依らない）。 -/
theorem mul_identity_eq_identity_mul_step0 (Y : TensorPow M) : Y * 1 = 1 * Y :=
  calc Y * 1
      = Y := mul_identity_matrix_tensorPow Y            -- `identity_matrix_is_right_unit_of_mat_mult`（`A → Y`）
    _ = 1 * Y := (identity_matrix_mul_tensorPow Y).symm -- `identity_matrix_is_left_unit_of_mat_mult`（`A → Y`）を右辺から左辺へ

/-- **原文 Step 0** の `R_ν^{(1)}R_μ^{(1)} = R_μ^{(1)}R_ν^{(1)}`（`μ ≠ ν`）。 -/
theorem nOp_mul_nOp_comm_step0 {μ ν : CheckIdx M} (h : μ ≠ ν) :
    F.nOp ν * F.nOp μ = F.nOp μ * F.nOp ν :=
  calc F.nOp ν * F.nOp μ
      = F.nOp μ * F.nOp ν := F.nOp_mul_nOp_of_ne h.symm -- `check_number_operators_commute` (2)（`μ → ν`、`ν → μ`）

/-- **原文 Step 0** の `R_ν^{(1)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(1)}`（`μ ≠ ν`）。 -/
theorem nOp_mul_one_sub_nOp_comm_step0 {μ ν : CheckIdx M} (h : μ ≠ ν) :
    F.nOp ν * (1 - F.nOp μ) = (1 - F.nOp μ) * F.nOp ν :=
  calc F.nOp ν * (1 - F.nOp μ)
      = (1 - F.nOp μ) * F.nOp ν :=
        mul_sub_eq_sub_mul_of_commute_tensorPow (F.nOp ν) 1 (F.nOp μ)
          (mul_identity_eq_identity_mul_step0 (F.nOp ν)) (F.nOp_mul_nOp_of_ne h.symm)
                                                        -- `commuting_with_difference`（`G → ň_ν`、`X → I`、`W → ň_μ`）。
                                                        -- 前提は上の `ň_νI = Iň_ν` と `check_number_operators_commute` (2)（`μ → ν`、`ν → μ`）

/-- **原文 Step 0** の `R_ν^{(0)}R_μ^{(1)} = R_μ^{(1)}R_ν^{(0)}`（`μ ≠ ν`）。 -/
theorem one_sub_nOp_mul_nOp_comm_step0 {μ ν : CheckIdx M} (h : μ ≠ ν) :
    (1 - F.nOp ν) * F.nOp μ = F.nOp μ * (1 - F.nOp ν) :=
  calc (1 - F.nOp ν) * F.nOp μ
      = F.nOp μ * (1 - F.nOp ν) := (F.nOp_mul_one_sub_nOp_comm_step0 h.symm).symm
                                                        -- 直前の鎖を `(μ → ν, ν → μ)` で、右辺から左辺へ

/-- **原文 Step 0** の `R_ν^{(0)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(0)}`（`μ ≠ ν`）。 -/
theorem one_sub_nOp_mul_one_sub_nOp_comm_step0 {μ ν : CheckIdx M} (h : μ ≠ ν) :
    (1 - F.nOp ν) * (1 - F.nOp μ) = (1 - F.nOp μ) * (1 - F.nOp ν) :=
  calc (1 - F.nOp ν) * (1 - F.nOp μ)
      = (1 - F.nOp μ) * (1 - F.nOp ν) :=
        mul_sub_eq_sub_mul_of_commute_tensorPow (1 - F.nOp ν) 1 (F.nOp μ)
          (mul_identity_eq_identity_mul_step0 (1 - F.nOp ν)) (F.one_sub_nOp_mul_nOp_comm_step0 h)
                                                        -- `commuting_with_difference`（`G → I - ň_ν`、`X → I`、`W → ň_μ`）。
                                                        -- 前提は上の `(I - ň_ν)I = I(I - ň_ν)` と直前の鎖

/-- **原文 Step 0 の可換性**: `μ ≠ ν` と全ての `e, e' ∈ {0,1}` について `R_ν^{(e')}R_μ^{(e)} = R_μ^{(e)}R_ν^{(e')}`。
人手の `e'` は `ν ∈ T'`、`e` は `μ ∈ T` で表す（`projFactor`）。4 通りの組は上の 4 本の鎖である。 -/
theorem projFactor_mul_comm_step0 {μ ν : CheckIdx M} (h : μ ≠ ν) (T T' : Finset (CheckIdx M)) :
    F.projFactor T' ν * F.projFactor T μ
      = F.projFactor T μ * F.projFactor T' ν := by
  by_cases hν : ν ∈ T' <;> by_cases hμ : μ ∈ T
  · rw [F.projFactor_of_mem hν, F.projFactor_of_mem hμ]
    exact F.nOp_mul_nOp_comm_step0 h                    -- `(e', e) = (1, 1)`
  · rw [F.projFactor_of_mem hν, F.projFactor_of_notMem hμ]
    exact F.nOp_mul_one_sub_nOp_comm_step0 h            -- `(e', e) = (1, 0)`
  · rw [F.projFactor_of_notMem hν, F.projFactor_of_mem hμ]
    exact F.one_sub_nOp_mul_nOp_comm_step0 h            -- `(e', e) = (0, 1)`
  · rw [F.projFactor_of_notMem hν, F.projFactor_of_notMem hμ]
    exact F.one_sub_nOp_mul_one_sub_nOp_comm_step0 h    -- `(e', e) = (0, 0)`

/-! ## 原文 Step 3 の `ň_ν R_ν^{(1)} = R_ν^{(1)}` と `ň_ν R_ν^{(0)} = 0`

人手の `R_ν^{(e)}`（`def_check_R_factor`）を、`ν ∈ T`（人手の `ε(ν) = 1`）なら `F.projFactor T ν = ň_ν`、
`ν ∉ T`（人手の `ε(ν) = 0`）なら `F.projFactor T ν = I - ň_ν` として受ける。人手の鎖は `R_ν^{(1)}`・`R_ν^{(0)}` から始めるので、
Lean の 1 段目は `projFactor` を `R_ν^{(1)}`（`R_ν^{(0)}`）へ開く段と定義の行を合わせて運ぶ。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **原文 Step 3** の `ň_ν R_ν^{(1)} = ň_νň_ν = ň_ν = R_ν^{(1)}`（3 行。`ν ∈ T` で `projFactor` が `R_ν^{(1)}`）。 -/
theorem nOp_mul_projFactor_of_mem {ν : CheckIdx M} {T : Finset (CheckIdx M)} (hν : ν ∈ T) :
    F.nOp ν * F.projFactor T ν = F.projFactor T ν :=
  calc F.nOp ν * F.projFactor T ν
      = F.nOp ν * F.nOp ν := by rw [F.projFactor_of_mem hν]
                                                        -- `R_ν^{(1)}` の定義（`def_check_R_factor`）
    _ = F.nOp ν := F.nOp_mul_nOp_of_sq ν                -- Step 0 冒頭の `ň_μň_μ = ň_μ`（`μ → ν`）
    _ = F.projFactor T ν := by rw [F.projFactor_of_mem hν]
                                                        -- `R_ν^{(1)}` の定義（`def_check_R_factor`）

/-- **原文 Step 3** の `ň_ν R_ν^{(0)} = ň_ν(I - ň_ν) = ⋯ = 0`（8 行。`ν ∉ T` で `projFactor` が `R_ν^{(0)}`）。 -/
theorem nOp_mul_projFactor_of_not_mem {ν : CheckIdx M} {T : Finset (CheckIdx M)} (hν : ν ∉ T) :
    F.nOp ν * F.projFactor T ν = 0 :=
  calc F.nOp ν * F.projFactor T ν
      = F.nOp ν * (1 - F.nOp ν) := by rw [F.projFactor_of_notMem hν]
                                                        -- `R_ν^{(0)}` の定義（`def_check_R_factor`）
    _ = 0 := F.nOp_mul_one_sub_nOp ν                    -- 人手の続く 7 行（`nOp_mul_one_sub_nOp` の calc と同じ行）

/-- Lean の添字 `j : Fin M` を、写像の像 `finIndexToZZ M j ∈ 𝓜̌ = {1, …, M_col}`（`def_index_set_from_one_to_n`・`def_check_index_set`）へ送る。 -/
def checkIdxOfFin (j : Fin M) : CheckIdx M :=
  ⟨finIndexToZZ M j, Finset.mem_image.2 ⟨j, Finset.mem_range.2 j.2, rfl⟩⟩

theorem checkIdxOfFin_injective : Function.Injective (checkIdxOfFin (M := M)) :=
  fun j k h => (finIndexToZZ_bijective_onto_index_set M).1 j k (congrArg Subtype.val h)

theorem checkIdxOfFin_surjective : Function.Surjective (checkIdxOfFin (M := M)) := by
  rintro ⟨μ, hμ⟩
  obtain ⟨j, hj⟩ := (finIndexToZZ_bijective_onto_index_set M).2.2 μ
    (mem_checkIdxFinset.1 hμ).1 ((inclusionNNtoZZ_eq_natCast M).symm ▸ (mem_checkIdxFinset.1 hμ).2)
  exact ⟨j, Subtype.ext hj⟩

/-- `M_col = 0` では `𝓜̌` は空である（`checkIdxOfFin` が全射で `Fin 0` が空）。 -/
theorem checkIdx_zero_elim (μ : CheckIdx 0) : False := by
  obtain ⟨j, _⟩ := checkIdxOfFin_surjective μ
  exact j.elim0

/-- 人手の `Q̌_ε` の係数 `ε(μ)`（`{0,1}` の元を `ℂ` の元として読んだもの。`ε(μ) = 1` は Lean の `μ ∈ T`）。 -/
noncomputable def epsC (T : Finset (CheckIdx M)) (μ : CheckIdx M) : ℂ := if μ ∈ T then 1 else 0

theorem epsC_of_mem {T : Finset (CheckIdx M)} {μ : CheckIdx M} (h : μ ∈ T) : epsC T μ = 1 := if_pos h

theorem epsC_of_notMem {T : Finset (CheckIdx M)} {μ : CheckIdx M} (h : μ ∉ T) : epsC T μ = 0 := if_neg h

/-- 人手の `Q̌_ε` の定義の因子 `ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ)`。 -/
noncomputable def coefFactor (T : Finset (CheckIdx M)) (μ : CheckIdx M) : TensorPow M :=
  epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ)

/-- 本文にブロックの無い補助（同時固有空間への射影 `Q̌_ε` の定義）（`check_joint_eigenspace_decomposition` が使う）: `Q̌_ε := ∏_{μ∈𝓜̌}(ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ))`
（`def_product_over_check_index_set` で `∏_{μ=1}^{M_col}`、`def_finite_product_of_matrices` の左から掛ける積。人手の `M_col` が Lean の `r + 1`、
人手の `μ` が `checkIdxOfFin j`）。人手の範囲の外の `M = 0` は空の積として `I` と置く（下流が `M` を限らないため）。 -/
noncomputable def Qproj : {M : ℕ} → CheckFermiSetup M → Finset (CheckIdx M) → TensorPow M
  | 0, _, _ => 1
  | r + 1, F, T => finiteMatrixProduct r (fun j => F.coefFactor T (checkIdxOfFin j))

theorem Qproj_zero (F : CheckFermiSetup 0) (T : Finset (CheckIdx 0)) : F.Qproj T = 1 := rfl

/-- `ε : 𝓜̌ → Bool` の形（人手証明の記法に合わせた版）。 -/
noncomputable def Qproj' (ε : CheckIdx M → Bool) : TensorPow M :=
  F.Qproj (Finset.univ.filter fun i => ε i)

/-- 証明の冒頭の `ε(μ) = 1` の場合の 10 行: `ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ) = R_μ^{(ε(μ))}`。 -/
theorem coefFactor_of_mem {T : Finset (CheckIdx M)} {μ : CheckIdx M} (h : μ ∈ T) :
    F.coefFactor T μ = F.projFactor T μ :=
  calc F.coefFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := rfl
    _ = (1 : ℂ) • F.nOp μ + (1 - 1 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_mem h]
                                                        -- 場合の仮定 `ε(μ) = 1`
    _ = (1 : ℂ) • F.nOp μ + (1 + -(1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → 1_ℂ`、`w → 1_ℂ`）
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 1) • (1 - F.nOp μ) := by rw [neg_one_mul]
                                                        -- `multiply_by_minus_one`（`z → 1_ℂ`）
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_mul_one]
                                                        -- `complex_numbers_form_a_field` の乗法の単位元
    _ = (1 : ℂ) • F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_neg]
                                                        -- `complex_numbers_form_a_field` の加法の逆元
    _ = F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [one_smul_tensorPow]
                                                        -- `scalar_multiple_by_one`（`A → ň_μ`）
    _ = F.nOp μ + 0 := by rw [zero_smul_tensorPow]      -- `zero_scalar_multiple_is_zero_matrix`（`A → I − ň_μ`）
    _ = F.nOp μ := matrix_add_zero_matrix_tensorPow _   -- `matrix_plus_zero_matrix`（`X → ň_μ`）
    _ = F.projFactor T μ := (F.projFactor_of_mem h).symm
                                                        -- `R_μ^{(1)}` の定義（冒頭）と場合の仮定 `ε(μ) = 1`

/-- 証明の冒頭の `ε(μ) = 0` の場合の 10 行: `ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ) = R_μ^{(ε(μ))}`。 -/
theorem coefFactor_of_notMem {T : Finset (CheckIdx M)} {μ : CheckIdx M} (h : μ ∉ T) :
    F.coefFactor T μ = F.projFactor T μ :=
  calc F.coefFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := rfl
    _ = (0 : ℂ) • F.nOp μ + (1 - 0 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_notMem h]
                                                        -- 場合の仮定 `ε(μ) = 0`
    _ = (0 : ℂ) • F.nOp μ + (1 + -(0 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → 1_ℂ`、`w → 0_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 0) • (1 - F.nOp μ) := by rw [neg_one_mul]
                                                        -- `multiply_by_minus_one`（`z → 0_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 + 0 : ℂ) • (1 - F.nOp μ) := by rw [complex_times_zero_is_zero]
                                                        -- `complex_times_zero_is_zero`（`z → −1_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_zero]
                                                        -- `complex_numbers_form_a_field` の加法の単位元
    _ = 0 + (1 : ℂ) • (1 - F.nOp μ) := by rw [zero_smul_tensorPow]
                                                        -- `zero_scalar_multiple_is_zero_matrix`（`A → ň_μ`）
    _ = 0 + (1 - F.nOp μ) := by rw [one_smul_tensorPow] -- `scalar_multiple_by_one`（`A → I − ň_μ`）
    _ = 1 - F.nOp μ := zero_matrix_plus_matrix_tensorPow _
                                                        -- `zero_matrix_plus_matrix`（`X → I − ň_μ`）
    _ = F.projFactor T μ := (F.projFactor_of_notMem h).symm
                                                        -- `R_μ^{(0)}` の定義（冒頭）と場合の仮定 `ε(μ) = 0`

/-- **人手の証明の冒頭**の 2 行: `Q̌_ε = ∏_{μ=1}^{M_col}(ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ)) = ∏_{μ=1}^{M_col} R_μ^{(ε(μ))}`
（以下の鎖の「`Q̌_ε` の定義（冒頭）」）。人手の `M_col` が Lean の `r + 1`、人手の `R_μ^{(ε(μ))}`（`μ = finIndexToZZ M j`）が
`projFactor T (checkIdxOfFin j)` である。 -/
theorem Qproj_eq_finProdLeft {r : ℕ} (F : CheckFermiSetup (r + 1)) (T : Finset (CheckIdx (r + 1))) :
    F.Qproj T = finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j)) :=
  calc F.Qproj T
      = finiteMatrixProduct r (fun j => F.coefFactor T (checkIdxOfFin j)) := rfl
                                                        -- `Q̌_ε` の定義（主張）
    _ = finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j)) := by
        congr 1; funext j
        by_cases h : checkIdxOfFin j ∈ T
        · exact F.coefFactor_of_mem h                    -- 直前の二つの場合を各因子へ同時に適用（`ε(μ) = 1`）
        · exact F.coefFactor_of_notMem h                 -- 直前の二つの場合を各因子へ同時に適用（`ε(μ) = 0`）

/-! ## 原文 Step 1 の `ε = ε'` の鎖

人手の 8 行の鎖を、`Q̌_ε^2` から `Q̌_εQ̌_ε` までの 4 行（`Qproj_sq_eq_mul_self_step1`）と、`Q̌_εQ̌_ε` から `Q̌_ε` までの 4 行
（`Qproj_mul_self_step1`）に分けて置き、`Qproj_sq_step1` でつなぐ。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **原文 Step 1** の「各因子が Step 0 より冪等」: `R_μ^{(ε(μ))}R_μ^{(ε(μ))} = R_μ^{(ε(μ))}`。
`ε(μ) = 1` なら Step 0 冒頭の `ň_μň_μ = ň_μ`、`ε(μ) = 0` なら Step 0 の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`（Step 0 の二つの冪等性）。 -/
theorem projFactor_mul_self_step0 (T : Finset (CheckIdx M)) (μ : CheckIdx M) :
    F.projFactor T μ * F.projFactor T μ = F.projFactor T μ := by
  by_cases hμ : μ ∈ T
  · rw [F.projFactor_of_mem hμ]
    exact F.nOp_mul_nOp_of_sq μ                         -- `ε(μ) = 1`: Step 0 冒頭の `ň_μň_μ = ň_μ`
  · rw [F.projFactor_of_notMem hμ]
    exact F.one_sub_nOp_mul_self μ                      -- `ε(μ) = 0`: Step 0 の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`

/-- **原文 Step 1** の `ε = ε'` の鎖の 1〜4 行: `Q̌_ε^2 = Q̌_ε^1Q̌_ε = (Q̌_ε^0Q̌_ε)Q̌_ε = (IQ̌_ε)Q̌_ε = Q̌_εQ̌_ε`。 -/
theorem Qproj_sq_eq_mul_self_step1 (T : Finset (CheckIdx M)) :
    (F.Qproj T ^ 2 : TensorPow M) = F.Qproj T * F.Qproj T :=
  calc F.Qproj T ^ 2
      = F.Qproj T ^ 1 * F.Qproj T := (tensorPow_pow_zero_and_succ (F.Qproj T)).2 1
                                                        -- `def_matrix_power` の `A^{m+1} := A^m A`（`m → 1`、`A → Q̌_ε`）
    _ = (F.Qproj T ^ 0 * F.Qproj T) * F.Qproj T := by rw [(tensorPow_pow_zero_and_succ (F.Qproj T)).2 0]
                                                        -- `def_matrix_power` の `A^{m+1} := A^m A`（`m → 0`、`A → Q̌_ε`）
    _ = (1 * F.Qproj T) * F.Qproj T := by rw [(tensorPow_pow_zero_and_succ (F.Qproj T)).1]
                                                        -- `def_matrix_power` の `A^0 := I`（`A → Q̌_ε`）
    _ = F.Qproj T * F.Qproj T := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`（`A → Q̌_ε`）

/-- **原文 Step 1** の `ε = ε'` の鎖の 5〜8 行: `Q̌_εQ̌_ε = (∏R_μ^{(ε(μ))})(∏R_μ^{(ε(μ))}) = ∏(R_μ^{(ε(μ))}R_μ^{(ε(μ))}) = ∏R_μ^{(ε(μ))} = Q̌_ε`。
人手の `M_col` が Lean の `r + 1`（人手の `M_col ≥ 2` を含む。`product_of_two_finite_products_of_matrices` は因子が 1 つ以上の積について述べる）、
人手の `R_j^{(ε(j))}` が `F.projFactor T (checkIdxOfFin j)` である。 -/
theorem Qproj_mul_self_step1 {r : ℕ} (F : CheckFermiSetup (r + 1)) (T : Finset (CheckIdx (r + 1))) :
    F.Qproj T * F.Qproj T = F.Qproj T :=
  calc F.Qproj T * F.Qproj T
      = finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j))
          * finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j)) := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̌_ε` の定義（冒頭）を 2 か所
    _ = finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j)
          * F.projFactor T (checkIdxOfFin j)) :=
        product_of_two_finite_products_of_matrices_tensorPow r
          (fun j => F.projFactor T (checkIdxOfFin j))
          (fun j => F.projFactor T (checkIdxOfFin j))
          (fun i j hji => F.projFactor_mul_comm_step0 (checkIdxOfFin_injective.ne hji.ne) T T)
                                                        -- `product_of_two_finite_products_of_matrices`
                                                        -- （`A_j → R_j^{(ε(j))}`、`B_j → R_j^{(ε(j))}`）。前提は Step 0 の可換性
                                                        -- （`ν → i`、`μ → j`、`e' → ε(i)`、`e → ε(j)`）
    _ = finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j)) :=
        congrArg (finiteMatrixProduct r) (funext fun j => F.projFactor_mul_self_step0 T (checkIdxOfFin j))
                                                        -- Step 0 の二つの冪等性を各因子へ同時に適用
    _ = F.Qproj T := (Qproj_eq_finProdLeft F T).symm    -- `Q̌_ε` の定義（冒頭）

/-- **原文 Step 1** の `ε = ε'` の鎖（8 行）: `Q̌_ε^2 = Q̌_ε`（`M_col = r + 1`）。 -/
theorem Qproj_sq_step1 {r : ℕ} (F : CheckFermiSetup (r + 1)) (T : Finset (CheckIdx (r + 1))) :
    F.Qproj T ^ 2 = F.Qproj T :=
  calc F.Qproj T ^ 2
      = F.Qproj T * F.Qproj T := F.Qproj_sq_eq_mul_self_step1 T
                                                        -- 鎖の 1〜4 行
    _ = F.Qproj T := Qproj_mul_self_step1 F T           -- 鎖の 5〜8 行

/-- **原文 (1) 後半**: `Q̌_εQ̌_ε = Q̌_ε`（人手の主張 `Q̌_ε^2 = Q̌_ε` は `Qproj_sq_step1`。使う側が積の形で引くので、型は積の形のままにする）。
人手の範囲 `M_col ≥ 2`（`M = r + 1` に含まれる）では Step 1 の鎖の 5〜8 行 `Qproj_mul_self_step1` で示す。
人手の範囲の外の `M = 0` は `Q̌ = I` なので `II = I`。 -/
theorem Qproj_mul_self (T : Finset (CheckIdx M)) : F.Qproj T * F.Qproj T = F.Qproj T := by
  match M, F, T with
  | 0, F, T => rw [Qproj_zero, identity_matrix_mul_tensorPow]
  | r + 1, F, T => exact Qproj_mul_self_step1 F T

/-! ## 原文 Step 1 の `ε ≠ ε'` の鎖

人手の `ε(ν) ≠ ε'(ν)` は `¬(ν ∈ T ↔ ν ∈ T')`、`R_ν^{(ε(ν))}` は `F.projFactor T ν`、`R_ν^{(ε'(ν))}` は
`F.projFactor T' ν` である。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **原文 Step 1** の場合分けの根拠: `ε(ν) ≠ ε'(ν)` なら `R_ν^{(ε(ν))}R_ν^{(ε'(ν))} = 0`。
`(ε(ν), ε'(ν)) = (1, 0)` なら Step 0 の `R_μ^{(1)}R_μ^{(0)} = 0`、`(0, 1)` なら `R_μ^{(0)}R_μ^{(1)} = 0`（`μ → ν`）。
人手の鎖の中では `(T, T') → (T', T)` としても引く（`(ε'(ν), ε(ν))` の場合分け）。 -/
theorem projFactor_mul_projFactor_eq_zero_step1 {ν : CheckIdx M} {T T' : Finset (CheckIdx M)}
    (hν : ¬(ν ∈ T ↔ ν ∈ T')) :
    F.projFactor T ν * F.projFactor T' ν = 0 := by
  by_cases hT : ν ∈ T
  · have hT' : ν ∉ T' := fun h => hν ⟨fun _ => h, fun _ => hT⟩
    rw [F.projFactor_of_mem hT, F.projFactor_of_notMem hT']
    exact F.nOp_mul_one_sub_nOp ν                       -- `(ε(ν), ε'(ν)) = (1, 0)`: Step 0 の `R_μ^{(1)}R_μ^{(0)} = 0`
  · have hT' : ν ∈ T' := by
      by_contra h
      exact hν ⟨fun h' => absurd h' hT, fun h' => absurd h' h⟩
    rw [F.projFactor_of_notMem hT, F.projFactor_of_mem hT']
    exact F.one_sub_nOp_mul_nOp ν                       -- `(ε(ν), ε'(ν)) = (0, 1)`: Step 0 の `R_μ^{(0)}R_μ^{(1)} = 0`

/-- **原文 Step 1** の「`R_ν^{(ε(ν))}` は `Q̌_{ε'}` のどの因子 `R_μ^{(ε'(μ))}` とも可換」。
`μ ≠ ν` なら Step 0 の可換性（`e' → ε(ν)`、`e → ε'(μ)`）、`μ = ν` なら 2 行の鎖
`R_ν^{(ε(ν))}R_ν^{(ε'(ν))} = 0 = R_ν^{(ε'(ν))}R_ν^{(ε(ν))}`。 -/
theorem projFactor_comm_factor_step1 {ν : CheckIdx M} {T T' : Finset (CheckIdx M)}
    (hν : ¬(ν ∈ T ↔ ν ∈ T')) (μ : CheckIdx M) :
    F.projFactor T ν * F.projFactor T' μ
      = F.projFactor T' μ * F.projFactor T ν := by
  by_cases hμ : μ = ν
  · subst hμ
    calc F.projFactor T μ * F.projFactor T' μ
        = 0 := F.projFactor_mul_projFactor_eq_zero_step1 hν
                                                        -- `(ε(ν), ε'(ν))` の場合分けで Step 0 の積が零
      _ = F.projFactor T' μ * F.projFactor T μ :=
          (F.projFactor_mul_projFactor_eq_zero_step1 (fun h => hν h.symm)).symm
                                                        -- `(ε'(ν), ε(ν))` の場合分けで Step 0 の積が零（`(1,0)` なら `R_μ^{(0)}R_μ^{(1)} = 0`、
                                                        -- `(0,1)` なら `R_μ^{(1)}R_μ^{(0)} = 0`）を右辺から左辺へ
  · exact F.projFactor_mul_comm_step0 hμ T' T           -- Step 0 の可換性（`e' → ε(ν)`、`e → ε'(μ)`）

/-- **原文 Step 1** の `ε ≠ ε'` の鎖（10 行）: `ε(ν) ≠ ε'(ν)` なら `Q̌_εQ̌_{ε'} = 0`。
人手の `M_col` が Lean の `r + 2`（人手の `M_col ≥ 2`。`moving_one_factor_of_finite_product_to_the_end` は因子が 2 つ以上の積について述べる）、
人手の `ν ∈ 𝓜̌` が `checkIdxOfFin ν`（`ν : Fin (r + 2)`）、人手の `R_j^{(ε(j))}` が `F.projFactor T (checkIdxOfFin j)` である。
`mat_mult_associative` の行は、`Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を 1 回ずつ使う。 -/
theorem Qproj_mul_Qproj_of_ne_step1 {r : ℕ} (F : CheckFermiSetup (r + 2)) {T T' : Finset (CheckIdx (r + 2))}
    (ν : Fin (r + 2)) (hν : ¬(checkIdxOfFin ν ∈ T ↔ checkIdxOfFin ν ∈ T')) :
    F.Qproj T * F.Qproj T' = 0 :=
  have hstep0 : ∀ (S : Finset (CheckIdx (r + 2))) (j : Fin (r + 2)), ν < j →
      F.projFactor S (checkIdxOfFin ν) * F.projFactor S (checkIdxOfFin j)
        = F.projFactor S (checkIdxOfFin j) * F.projFactor S (checkIdxOfFin ν) :=
    fun S j hj => F.projFactor_mul_comm_step0 (checkIdxOfFin_injective.ne hj.ne') S S
  calc F.Qproj T * F.Qproj T'
      = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (checkIdxOfFin j)) * F.Qproj T' := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̌_ε` の定義（冒頭）
    _ = (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * F.projFactor T (checkIdxOfFin ν)) * F.Qproj T' := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          (hstep0 T)]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε(j))}`）。
                                                        -- 前提は Step 0 の可換性（`μ → j`、`e' → ε(ν)`、`e → ε(j)`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.projFactor T (checkIdxOfFin ν) * F.Qproj T') := by
        rw [mat_mult_associative_tensorPow]
                                                        -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.projFactor T (checkIdxOfFin ν)
              * finiteMatrixProduct (r + 1) (fun j => F.projFactor T' (checkIdxOfFin j))) := by
        rw [Qproj_eq_finProdLeft F T']                  -- `Q̌_{ε'}` の定義（冒頭）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (finiteMatrixProduct (r + 1) (fun j => F.projFactor T' (checkIdxOfFin j))
              * F.projFactor T (checkIdxOfFin ν)) := by
        rw [matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.projFactor T (checkIdxOfFin ν))
          (fun j => F.projFactor T' (checkIdxOfFin j))
          (fun j => F.projFactor_comm_factor_step1 hν (checkIdxOfFin j))]
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → R_ν^{(ε(ν))}`、`A_j → R_j^{(ε'(j))}`）。前提は直前の可換性
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * ((finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T' (checkIdxOfFin j))
              * F.projFactor T' (checkIdxOfFin ν)) * F.projFactor T (checkIdxOfFin ν)) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T' (checkIdxOfFin j))
          (hstep0 T')]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε'(j))}`）。
                                                        -- 前提は Step 0 の可換性（`μ → j`、`e' → ε'(ν)`、`e → ε'(j)`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T' (checkIdxOfFin j))
              * (F.projFactor T' (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin ν))) := by
        rw [mat_mult_associative_tensorPow]                           -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T' (checkIdxOfFin j)) * 0) := by
        rw [F.projFactor_mul_projFactor_eq_zero_step1 (fun h => hν h.symm)]
                                                        -- `(ε'(ν), ε(ν))` の場合分けで Step 0 の積が零（`μ → ν`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j)) * 0 := by
        rw [zero_matrix_is_right_zero_tensorPow]           -- `zero_matrix_is_right_zero_of_mat_mult`
    _ = 0 := zero_matrix_is_right_zero_tensorPow _         -- `zero_matrix_is_right_zero_of_mat_mult`

/-- **原文 (1) 前半**: `ε ≠ ε'` なら `Q̌_ε Q̌_{ε'} = 0`。
人手の冒頭「`ε ≠ ε'` なら、ある `ν ∈ 𝓜̌` で `ε(ν) ≠ ε'(ν)`」の後、人手の範囲 `M_col ≥ 2`（`M = r + 2`）では
Step 1 の鎖 `Qproj_mul_Qproj_of_ne_step1` で示す。人手の範囲の外の `M = 0` は `𝓜̌` が空なので `T ≠ T'` が起きず、
`M = 1` は `Q̌_ε = R_1^{(ε(1))}` なので `R_ν^{(ε(ν))}R_ν^{(ε'(ν))} = 0`（`projFactor_mul_projFactor_eq_zero_step1`）そのものである。 -/
theorem Qproj_mul_Qproj_of_ne {T T' : Finset (CheckIdx M)} (h : T ≠ T') :
    F.Qproj T * F.Qproj T' = 0 := by
  obtain ⟨μ, hμ⟩ : ∃ μ : CheckIdx M, ¬(μ ∈ T ↔ μ ∈ T') := by
    by_contra hc
    push_neg at hc
    exact h (Finset.ext fun μ => hc μ)                 -- `ε ≠ ε'` なら、ある `ν` で `ε(ν) ≠ ε'(ν)`
  match M, F, T, T', μ, hμ with
  | 0, _, _, _, μ, _ => exact (checkIdx_zero_elim μ).elim
  | 1, F, T, T', μ, hμ =>
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective μ      -- 人手の `ν = finIndexToZZ M j`
    obtain rfl : j = 0 := Subsingleton.elim _ _
    rw [Qproj_eq_finProdLeft F T, Qproj_eq_finProdLeft F T', finiteMatrixProduct_zero, finiteMatrixProduct_zero]
    exact F.projFactor_mul_projFactor_eq_zero_step1 hμ
  | r + 2, F, T, T', μ, hμ =>
    obtain ⟨ν, rfl⟩ := checkIdxOfFin_surjective μ      -- 人手の `ν = finIndexToZZ M j`
    exact Qproj_mul_Qproj_of_ne_step1 F ν hμ

/-! ## 原文 Step 2（(2) の証明）

人手の和 `Σ_{ε∈{0,1}^𝓜̌}` は `def_sum_over_binary_words`（Lean の `binaryWordMatrixSum_tensorPow`）で、語 `ε` の成分 `ε(finIndexToZZ M j)` が Lean の `ε j : Fin 2` である。
Lean の `Qproj` は `𝓜̌` の部分集合 `T`（`ε(μ) = 1` となる `μ` の集合）で添字付けるので、語 `ε` を部分集合 `finsetOfBinWord ε` へ送る。
人手の `R_μ^{(e)}`（`R_μ^{(1)} := ň_μ`、`R_μ^{(0)} := I - ň_μ`）は `rFactor μ e` である。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- 人手の `R_μ^{(e)}`（証明の冒頭）: `R_μ^{(1)} := ň_μ`、`R_μ^{(0)} := I - ň_μ`。 -/
noncomputable def rFactor (μ : CheckIdx M) (e : Fin 2) : TensorPow M :=
  if e = 1 then F.nOp μ else 1 - F.nOp μ

/-- 人手の語 `ε ∈ {0,1}^𝓜̌`（`ε(finIndexToZZ M j) = ε j`）に、`ε(μ) = 1` となる `μ` の集合を対応させる（Lean の `Qproj` の添字）。 -/
def finsetOfBinWord (ε : Fin M → Fin 2) : Finset (CheckIdx M) :=
  (Finset.univ.filter fun j => ε j = 1).image checkIdxOfFin

theorem checkIdxOfFin_mem_finsetOfBinWord (ε : Fin M → Fin 2) (j : Fin M) :
    checkIdxOfFin j ∈ finsetOfBinWord ε ↔ ε j = 1 := by
  simp [finsetOfBinWord, checkIdxOfFin_injective.eq_iff]

theorem finsetOfBinWord_bijective : Function.Bijective (finsetOfBinWord (M := M)) := by
  constructor
  · intro ε ε' h
    funext j
    have hj : ε j = 1 ↔ ε' j = 1 := by
      rw [← checkIdxOfFin_mem_finsetOfBinWord, ← checkIdxOfFin_mem_finsetOfBinWord, h]
    generalize ε j = a at hj
    generalize ε' j = b at hj
    fin_cases a <;> fin_cases b <;> simp_all
  · intro T
    refine ⟨fun j => if checkIdxOfFin j ∈ T then 1 else 0, ?_⟩
    ext μ
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective μ
    rw [checkIdxOfFin_mem_finsetOfBinWord]
    by_cases hj : checkIdxOfFin j ∈ T <;> simp [hj]

/-- `Q̌_ε` の因子 `R_μ^{(ε(μ))}`（`μ = finIndexToZZ M j`）: Lean の `F.projFactor (finsetOfBinWord ε) (checkIdxOfFin j)` は `rFactor (checkIdxOfFin j) (ε j)` である。 -/
theorem projFactor_finsetOfBinWord (ε : Fin M → Fin 2) (j : Fin M) :
    F.projFactor (finsetOfBinWord ε) (checkIdxOfFin j) = F.rFactor (checkIdxOfFin j) (ε j) := by
  by_cases h : ε j = 1
  · rw [F.projFactor_of_mem ((checkIdxOfFin_mem_finsetOfBinWord ε j).2 h), rFactor, if_pos h]
  · rw [F.projFactor_of_notMem (fun hm => h ((checkIdxOfFin_mem_finsetOfBinWord ε j).1 hm)), rFactor, if_neg h]

/-! ## 原文の証明の冒頭: `Q̌_ε` を左から掛ける積で書く

人手は `Q̌_ε := ∏_{μ∈𝓜̌} R_μ^{(ε(μ))}`（`def_check_Q_epsilon`）を、`def_product_over_check_index_set` で
`∏_{μ=1}^{M_col} R_μ^{(ε(μ))}`（`def_finite_product_of_matrices` の左から掛ける積）へ開く 2 行の鎖を置く。
人手の写像 `ε : 𝓜̌ → {0,1}` は Lean の語 `ε : Fin M → Fin 2`（`ε(finIndexToZZ M j) = ε j`）で、`Qproj` の添字は `finsetOfBinWord ε` である。 -/

/-- **原文の証明の冒頭**の 2 行の鎖 `Q̌_ε = ∏_{μ∈𝓜̌} R_μ^{(ε(μ))} = ∏_{μ=1}^{M_col} R_μ^{(ε(μ))}`（人手の `M_col` が Lean の `r + 1`）。
冒頭の 2 行を `Qproj_eq_finProdLeft` の 1 段で運ぶ。2 段目は、Lean の因子
`projFactor`（`ν ∈ T` なら `ň_ν`、そうでなければ `I − ň_ν`）を語の添字の `R_μ^{(ε(μ))}`（`rFactor`）へ書き換える段で、人手の行ではない。 -/
theorem Qproj_eq_finProdLeft_rFactor {r : ℕ} (F : CheckFermiSetup (r + 1)) (ε : Fin (r + 1) → Fin 2) :
    F.Qproj (finsetOfBinWord ε) = finiteMatrixProduct r (fun j => F.rFactor (checkIdxOfFin j) (ε j)) :=
  calc F.Qproj (finsetOfBinWord ε)
      = finiteMatrixProduct r (fun j => F.projFactor (finsetOfBinWord ε) (checkIdxOfFin j)) :=
        Qproj_eq_finProdLeft F _                        -- `def_check_Q_epsilon`、続けて `def_product_over_check_index_set`
    _ = finiteMatrixProduct r (fun j => F.rFactor (checkIdxOfFin j) (ε j)) :=
        congrArg (finiteMatrixProduct r) (funext fun j => F.projFactor_finsetOfBinWord ε j)
                                                        -- Lean の因子を `R_μ^{(ε(μ))}` へ書き換える（人手の行ではない）

/-- **原文 Step 0** の和が単位行列であること（`R_μ^{(1)} + R_μ^{(0)} = I`）の 2 行の鎖を、定義の行まで含めて `rFactor` で書いたもの
（`nOp_add_one_sub_nOp` は定義の行を除いた 1 段）。 -/
theorem rFactor_one_add_rFactor_zero (μ : CheckIdx M) : F.rFactor μ 1 + F.rFactor μ 0 = 1 :=
  calc F.rFactor μ 1 + F.rFactor μ 0
      = F.nOp μ + (1 - F.nOp μ) := rfl                  -- `R_μ^{(1)}`・`R_μ^{(0)}` の定義（冒頭）
    _ = 1 := F.nOp_add_one_sub_nOp μ                    -- `matrix_plus_difference_cancels`（`A → ň_μ`、`B → I`）

/-- **原文 Step 2** の鎖（4 行）: `Σ_ε Q̌_ε = Σ_ε ∏R_μ^{(ε(μ))} = ∏(R_μ^{(1)} + R_μ^{(0)}) = ∏I = I`。
人手の `M_col` が Lean の `r + 1`（人手の `M_col ≥ 2` を含む。`expansion_of_finite_product_of_two_term_sums` は因子が 1 つ以上の積について述べる）、
人手の和 `Σ_{ε∈{0,1}^𝓜̌}` が `binaryWordMatrixSum_tensorPow r`（`def_sum_over_binary_words`）である。 -/
theorem sum_Qproj_step2 {r : ℕ} (F : CheckFermiSetup (r + 1)) :
    binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) = 1 :=
  calc binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε))
      = binaryWordMatrixSum_tensorPow r (fun ε => finiteMatrixProduct r (fun j => F.rFactor (checkIdxOfFin j) (ε j))) := by
        congr 1; funext ε
        exact Qproj_eq_finProdLeft_rFactor F ε          -- `Q̌_ε` の定義（冒頭）
    _ = finiteMatrixProduct r (fun j => F.rFactor (checkIdxOfFin j) 1 + F.rFactor (checkIdxOfFin j) 0) :=
        (tensorPow_expansion_of_finite_product_of_two_term_sums r (fun j e => F.rFactor (checkIdxOfFin j) e)).symm
                                                        -- `expansion_of_finite_product_of_two_term_sums`
                                                        -- （`n → 2^{M_col}`、`r → M_col`、`A_j^{(e)} → R_j^{(e)}`）を右辺から左辺へ
                                                        -- （人手の `R_μ^{(e)}`（`μ = finIndexToZZ M j`）が `rFactor (checkIdxOfFin j) e`）
    _ = finiteMatrixProduct r (fun _ => (1 : TensorPow (r + 1))) :=
        congrArg (finiteMatrixProduct r) (funext fun j => F.rFactor_one_add_rFactor_zero (checkIdxOfFin j))
                                                        -- Step 0 の和が単位行列であることを各因子へ同時に適用
    _ = 1 := tensorPow_finite_product_of_identity_matrices r
                                                        -- `finite_product_of_identity_matrices`（`r → M_col`）

/-- `{0,1}^{r+1}` の上の和 `binaryWordMatrixSum_tensorPow` は、語の上の `Finset.sum` に等しい（Lean だけの読み替え。下流の主張の和は
`Finset.sum` で述べてある）。 -/
theorem binaryWordMatrixSum_tensorPow_eq_sum :
    ∀ (r : ℕ) (B : (Fin (r + 1) → Fin 2) → TensorPow M), binaryWordMatrixSum_tensorPow r B = ∑ ε, B ε
  | 0, B => by
    rw [binaryWordMatrixSum_zero_tensorPow, add_comm,
      ← Fin.sum_univ_two (fun e => B (fun _ => e))]
    exact Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)).symm _ _ (fun _ => rfl)
  | r + 1, B => by
    rw [binaryWordMatrixSum_succ_tensorPow, binaryWordMatrixSum_tensorPow_eq_sum r]
    calc ∑ ε' : Fin (r + 1) → Fin 2,
          (B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))
        = ∑ ε' : Fin (r + 1) → Fin 2, ∑ e : Fin 2, B (Fin.snoc (α := fun _ => Fin 2) ε' e) := by
          refine Finset.sum_congr rfl (fun ε' _ => ?_)
          rw [Fin.sum_univ_two, add_comm]
      _ = ∑ p : (Fin (r + 1) → Fin 2) × Fin 2, B (Fin.snoc (α := fun _ => Fin 2) p.1 p.2) :=
          (Fintype.sum_prod_type (fun p : (Fin (r + 1) → Fin 2) × Fin 2 =>
            B (Fin.snoc (α := fun _ => Fin 2) p.1 p.2))).symm
      _ = ∑ ε : Fin (r + 2) → Fin 2, B ε :=
          Fintype.sum_equiv ((Equiv.prodComm _ _).trans (Fin.snocEquiv (fun _ => Fin 2))) _ _ (fun _ => rfl)

/-- Lean の `sum_Qproj` の和（`𝓜̌` の部分集合の上の `Finset.sum`）は、人手の和 `Σ_{ε∈{0,1}^𝓜̌}`（`binaryWordMatrixSum_tensorPow`）に等しい。
人手の証明の行ではなく、Lean の二つの和をつなぐ等式である。語から部分集合への全単射 `finsetOfBinWord` で添字を付け替え、
`binaryWordMatrixSum_tensorPow_eq_sum` で二つの和をつなぐ。 -/
theorem sum_Qproj_eq_binWordSum {r : ℕ} (F : CheckFermiSetup (r + 1)) :
    ∑ T : Finset (CheckIdx (r + 1)), F.Qproj T = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) :=
  calc ∑ T : Finset (CheckIdx (r + 1)), F.Qproj T
      = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε) :=
        (Fintype.sum_bijective finsetOfBinWord finsetOfBinWord_bijective _ _ (fun _ => rfl)).symm
                                                        -- 語から部分集合への全単射で添字を付け替える
    _ = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) :=
        (binaryWordMatrixSum_tensorPow_eq_sum r _).symm

/-- **原文 (2)**: `∑_ε Q̌_ε = I`。
人手の範囲 `M_col ≥ 2`（`M = r + 1` に含まれる）では、和を人手の `Σ_{ε∈{0,1}^𝓜̌}` へ付け替えて Step 2 の鎖 `sum_Qproj_step2` で示す。
人手の範囲の外の `M = 0` は `𝓜̌` が空なので、和は `Q̌_∅ = I` の 1 項である。 -/
theorem sum_Qproj : ∑ T : Finset (CheckIdx M), F.Qproj T = 1 := by
  match M, F with
  | 0, F =>
    have huniv : (Finset.univ : Finset (Finset (CheckIdx 0))) = {∅} := by
      ext T
      simp only [Finset.mem_univ, Finset.mem_singleton, true_iff]
      exact Finset.eq_empty_of_forall_notMem fun μ _ => checkIdx_zero_elim μ
    rw [huniv, Finset.sum_singleton, Qproj_zero]
  | r + 1, F =>
    calc ∑ T : Finset (CheckIdx (r + 1)), F.Qproj T
        = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) := sum_Qproj_eq_binWordSum F
                                                        -- Lean の和を人手の和へ付け替える
      _ = 1 := sum_Qproj_step2 F                        -- Step 2 の鎖

/-! ## 原文 Step 3（(3) の証明）

人手の `ν ∈ 𝓜̌` を固定する。人手の `R_μ^{(ε(μ))}` は `F.projFactor T μ`、`ε(ν)` は `if ν ∈ T then (1 : ℂ) else 0` である。
人手の「最初の三つの場合」（`ň_ν R_μ^{(ε(μ))} = R_μ^{(ε(μ))} ň_ν`）を `nOp_mul_projFactor_comm_step3`、「直前の二つの場合」
（`ň_ν R_ν^{(ε(ν))} = ε(ν) R_ν^{(ε(ν))}`）を `nOp_mul_projFactor_step3`、主張の左辺から始める 9 行の鎖を `nOp_mul_Qproj_step3`、
右から掛けた側の 4 行の鎖を `Qproj_mul_nOp_step3` に置く。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **原文 Step 3** の最初の三つの場合: `ň_ν R_μ^{(ε(μ))} = R_μ^{(ε(μ))} ň_ν`（`μ ∈ 𝓜̌`）。
`μ ≠ ν` の場合の人手の `R_ν^{(1)}` は、Step 0 の可換性 `projFactor_mul_comm_step0` の `e'` を `ν ∈ T'` で表すので、
`T' → 𝓜̌` 全体（`ν ∈ 𝓜̌`、すなわち `e' → 1`）の `F.projFactor Finset.univ ν` と書く。
`μ = ν` の二つの場合は、人手が場合を分ける段落で `R_ν^{(ε(ν))}` を `R_ν^{(1)}`（`R_ν^{(0)}`）にしてから鎖を始めるので、
Lean の 1 段目と最後の段はその置き換えと定義の行を合わせて運ぶ。 -/
theorem nOp_mul_projFactor_comm_step3 (ν μ : CheckIdx M) (T : Finset (CheckIdx M)) :
    F.nOp ν * F.projFactor T μ = F.projFactor T μ * F.nOp ν := by
  by_cases hμν : μ = ν
  · subst hμν
    by_cases hμ : μ ∈ T
    · calc F.nOp μ * F.projFactor T μ        -- `μ = ν` で `ε(ν) = 1`
          = F.nOp μ * F.nOp μ := by rw [F.projFactor_of_mem hμ]
                                                        -- 場合の仮定で `R_ν^{(ε(ν))} = R_ν^{(1)}`、続けて `R_ν^{(1)}` の定義（冒頭）
        _ = F.projFactor T μ * F.nOp μ := by rw [F.projFactor_of_mem hμ]
                                                        -- `R_ν^{(1)}` の定義（冒頭）、続けて場合の仮定で `R_ν^{(ε(ν))} = R_ν^{(1)}` を右辺から左辺へ
    · calc F.nOp μ * F.projFactor T μ        -- `μ = ν` で `ε(ν) = 0`
          = F.nOp μ * (1 - F.nOp μ) := by rw [F.projFactor_of_notMem hμ]
                                                        -- 場合の仮定で `R_ν^{(ε(ν))} = R_ν^{(0)}`、続けて `R_ν^{(1)}` の定義（冒頭。Lean の `R_ν^{(0)}` は `1 - F.nOp ν` と書く）
        _ = 0 := F.nOp_mul_one_sub_nOp μ                -- Step 0 の `R_μ^{(1)}R_μ^{(0)} = 0`（`μ → ν`）
        _ = (1 - F.nOp μ) * F.nOp μ := (F.one_sub_nOp_mul_nOp μ).symm
                                                        -- Step 0 の `R_μ^{(0)}R_μ^{(1)} = 0`（`μ → ν`）を右辺から左辺へ
        _ = F.projFactor T μ * F.nOp μ := by rw [F.projFactor_of_notMem hμ]
                                                        -- `R_ν^{(1)}` の定義（冒頭）、続けて場合の仮定で `R_ν^{(ε(ν))} = R_ν^{(0)}` を右辺から左辺へ
  · calc F.nOp ν * F.projFactor T μ          -- `μ ≠ ν`
        = F.projFactor Finset.univ ν * F.projFactor T μ := by
          rw [F.projFactor_of_mem (Finset.mem_univ ν)]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
      _ = F.projFactor T μ * F.projFactor Finset.univ ν :=
          F.projFactor_mul_comm_step0 hμν T Finset.univ -- Step 0 の可換性（`e' → 1`、`e → ε(μ)`）
      _ = F.projFactor T μ * F.nOp ν := by
          rw [F.projFactor_of_mem (Finset.mem_univ ν)]
                                                        -- `R_ν^{(1)}` の定義（冒頭）

/-- `ň_ν R_ν^{(ε(ν))}` を Lean の他の章が使う係数の形 `(if ν ∈ T then 1 else 0) • R_ν^{(ε(ν))}` にまとめたもの。
人手の行ではない（人手の Step 3 は `ň_ν R_ν^{(1)} = R_ν^{(1)}`（`nOp_mul_projFactor_of_mem`）と `ň_ν R_ν^{(0)} = 0`
（`nOp_mul_projFactor_of_not_mem`）の二つの鎖を、`ε(ν)` の場合分けのまま使う）。 -/
theorem nOp_mul_projFactor_step3 (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    F.nOp ν * F.projFactor T ν
      = (if ν ∈ T then (1 : ℂ) else 0) • F.projFactor T ν := by
  by_cases hν : ν ∈ T
  · rw [F.nOp_mul_projFactor_of_mem hν, if_pos hν, one_smul_tensorPow]
  · rw [F.nOp_mul_projFactor_of_not_mem hν, if_neg hν, zero_smul_tensorPow]

/-- **原文 Step 3** の主張の左辺から、`ε(ν)` の値によらない部分を進める鎖（5 行）:
`ň_ν Q̌_ε = ⋯ = (∏_{μ≠ν} R_μ^{(ε(μ))})(ň_ν R_ν^{(ε(ν))})`。
人手の `M_col` が Lean の `r + 2`（人手の `M_col ≥ 2`。`moving_one_factor_of_finite_product_to_the_end` は因子が 2 つ以上の積について述べる）、
人手の `ν ∈ 𝓜̌` が `checkIdxOfFin ν`（`ν : Fin (r + 2)`）、人手の `R_j^{(ε(j))}` が `F.projFactor T (checkIdxOfFin j)`、
人手の `∏_{μ=1, μ≠ν}^{M_col} R_μ^{(ε(μ))}` が `finiteMatrixProductOmitting_tensorPow r ν`（`def_finite_product_of_matrices_omitting_one_index`）である。
`mat_mult_associative` の行は、`Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を 1 回使う（Step 1 の `ε ≠ ε'` の鎖と同じ扱い）。 -/
theorem nOp_mul_Qproj_common_step3 {r : ℕ} (F : CheckFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (CheckIdx (r + 2))) :
    F.nOp (checkIdxOfFin ν) * F.Qproj T
      = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.nOp (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin ν)) :=
  have hstep0 : ∀ j : Fin (r + 2), ν < j →
      F.projFactor T (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin j)
        = F.projFactor T (checkIdxOfFin j) * F.projFactor T (checkIdxOfFin ν) :=
    fun j hj => F.projFactor_mul_comm_step0 (checkIdxOfFin_injective.ne hj.ne') T T
  calc F.nOp (checkIdxOfFin ν) * F.Qproj T
      = F.nOp (checkIdxOfFin ν)
          * finiteMatrixProduct (r + 1) (fun j => F.projFactor T (checkIdxOfFin j)) := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̌_ε` の定義（冒頭）
    _ = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (checkIdxOfFin j))
          * F.nOp (checkIdxOfFin ν) :=
        matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.nOp (checkIdxOfFin ν))
          (fun j => F.projFactor T (checkIdxOfFin j))
          (fun j => F.nOp_mul_projFactor_comm_step3 (checkIdxOfFin ν) (checkIdxOfFin j) T)
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → ň_ν`、`A_j → R_j^{(ε(j))}`）。前提は最初の三つの場合
    _ = (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * F.projFactor T (checkIdxOfFin ν)) * F.nOp (checkIdxOfFin ν) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j)) hstep0]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε(j))}`）。
                                                        -- 前提は Step 0 の可換性（`μ → j`、`e' → ε(ν)`、`e → ε(j)`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.projFactor T (checkIdxOfFin ν) * F.nOp (checkIdxOfFin ν)) :=
        mat_mult_associative_tensorPow _ _ _                          -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.nOp (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin ν)) :=
        congrArg (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j)) * ·)
          (F.nOp_mul_projFactor_comm_step3 (checkIdxOfFin ν) (checkIdxOfFin ν) T).symm
                                                        -- 最初の三つの場合のうち `μ = ν` の二つを右辺から左辺へ

/-- **原文 Step 3** の `ε(ν) = 1` の場合の鎖（6 行）: `ň_ν Q̌_ε = Q̌_ε`（人手の `ε(ν) = 1` は Lean の `checkIdxOfFin ν ∈ T`）。
人手の「場合の仮定 `ε(ν) = 1`」の行（`R_ν^{(ε(ν))}` を `R_ν^{(1)}` に読む行と、その逆）は、Lean では `projFactor` が `ν ∈ T` の下で
既に `R_ν^{(1)}` を表すので項が変わらず、`ň_ν R_ν^{(1)} = R_ν^{(1)}` の段がそれを含む。 -/
theorem nOp_mul_Qproj_of_mem_step3 {r : ℕ} (F : CheckFermiSetup (r + 2)) (ν : Fin (r + 2))
    {T : Finset (CheckIdx (r + 2))} (hν : checkIdxOfFin ν ∈ T) :
    F.nOp (checkIdxOfFin ν) * F.Qproj T = F.Qproj T :=
  have hstep0 : ∀ j : Fin (r + 2), ν < j →
      F.projFactor T (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin j)
        = F.projFactor T (checkIdxOfFin j) * F.projFactor T (checkIdxOfFin ν) :=
    fun j hj => F.projFactor_mul_comm_step0 (checkIdxOfFin_injective.ne hj.ne') T T
  calc F.nOp (checkIdxOfFin ν) * F.Qproj T
      = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.nOp (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin ν)) :=
        nOp_mul_Qproj_common_step3 F ν T                -- 直前の鎖
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * F.projFactor T (checkIdxOfFin ν) := by
        rw [F.nOp_mul_projFactor_of_mem hν]             -- 場合の仮定 `ε(ν) = 1`、上の `ň_ν R_ν^{(1)} = R_ν^{(1)}` の鎖、
                                                        -- 場合の仮定を右辺から左辺へ
    _ = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (checkIdxOfFin j)) :=
        (moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j)) hstep0).symm
                                                        -- `moving_one_factor_of_finite_product_to_the_end` を右辺から左辺へ
    _ = F.Qproj T := (Qproj_eq_finProdLeft F T).symm    -- `Q̌_ε` の定義（冒頭）

/-- **原文 Step 3** の `ε(ν) = 0` の場合の鎖（4 行）: `ň_ν Q̌_ε = 0`（人手の `ε(ν) = 0` は Lean の `checkIdxOfFin ν ∉ T`）。 -/
theorem nOp_mul_Qproj_of_not_mem_step3 {r : ℕ} (F : CheckFermiSetup (r + 2)) (ν : Fin (r + 2))
    {T : Finset (CheckIdx (r + 2))} (hν : checkIdxOfFin ν ∉ T) :
    F.nOp (checkIdxOfFin ν) * F.Qproj T = 0 :=
  calc F.nOp (checkIdxOfFin ν) * F.Qproj T
      = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j))
          * (F.nOp (checkIdxOfFin ν) * F.projFactor T (checkIdxOfFin ν)) :=
        nOp_mul_Qproj_common_step3 F ν T                -- 直前の鎖
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (checkIdxOfFin j)) * 0 := by
        rw [F.nOp_mul_projFactor_of_not_mem hν]         -- 場合の仮定 `ε(ν) = 0`、上の `ň_ν R_ν^{(0)} = 0` の鎖
    _ = 0 := zero_matrix_is_right_zero_tensorPow _         -- `zero_matrix_is_right_zero_of_mat_mult`

/-- `ň_ν Q̌_ε` を Lean の他の章が使う係数の形 `(if ν ∈ T then 1 else 0) • Q̌_ε` にまとめたもの（`M_col = r + 2`）。
人手の行ではない（人手は `ε(ν) = 1` の鎖 `nOp_mul_Qproj_of_mem_step3` と `ε(ν) = 0` の鎖 `nOp_mul_Qproj_of_not_mem_step3` を場合分けのまま使う）。 -/
theorem nOp_mul_Qproj_step3 {r : ℕ} (F : CheckFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (CheckIdx (r + 2))) :
    F.nOp (checkIdxOfFin ν) * F.Qproj T
      = (if checkIdxOfFin ν ∈ T then (1 : ℂ) else 0) • F.Qproj T := by
  by_cases hν : checkIdxOfFin ν ∈ T
  · rw [nOp_mul_Qproj_of_mem_step3 F ν hν, if_pos hν, one_smul_tensorPow]
  · rw [nOp_mul_Qproj_of_not_mem_step3 F ν hν, if_neg hν, zero_smul_tensorPow]

/-- **原文 Step 3** の右から掛けた側の鎖（3 行）: `Q̌_ε ň_ν = ň_ν Q̌_ε`（`M_col = r + 2`）。 -/
theorem Qproj_mul_nOp_eq_nOp_mul_Qproj_step3 {r : ℕ} (F : CheckFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (CheckIdx (r + 2))) :
    F.Qproj T * F.nOp (checkIdxOfFin ν) = F.nOp (checkIdxOfFin ν) * F.Qproj T :=
  calc F.Qproj T * F.nOp (checkIdxOfFin ν)
      = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (checkIdxOfFin j))
          * F.nOp (checkIdxOfFin ν) := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̌_ε` の定義（冒頭）
    _ = F.nOp (checkIdxOfFin ν)
          * finiteMatrixProduct (r + 1) (fun j => F.projFactor T (checkIdxOfFin j)) :=
        (matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.nOp (checkIdxOfFin ν))
          (fun j => F.projFactor T (checkIdxOfFin j))
          (fun j => F.nOp_mul_projFactor_comm_step3 (checkIdxOfFin ν) (checkIdxOfFin j) T)).symm
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → ň_ν`、`A_j → R_j^{(ε(j))}`）を右辺から左辺へ。前提は最初の三つの場合
    _ = F.nOp (checkIdxOfFin ν) * F.Qproj T := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̌_ε` の定義（冒頭）

/-- `Q̌_ε ň_ν` を係数の形 `(if ν ∈ T then 1 else 0) • Q̌_ε` にまとめたもの（`M_col = r + 2`）。人手の右から掛けた側の 3 行
`Qproj_mul_nOp_eq_nOp_mul_Qproj_step3` に、係数の形の `nOp_mul_Qproj_step3` を続ける（人手の行ではない）。 -/
theorem Qproj_mul_nOp_step3 {r : ℕ} (F : CheckFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (CheckIdx (r + 2))) :
    F.Qproj T * F.nOp (checkIdxOfFin ν)
      = (if checkIdxOfFin ν ∈ T then (1 : ℂ) else 0) • F.Qproj T := by
  rw [Qproj_mul_nOp_eq_nOp_mul_Qproj_step3 F ν T, nOp_mul_Qproj_step3 F ν T]

/-- **原文 (3)** の `ε(ν) = 1` の場合の `ň_ν Q̌_ε = Q̌_ε`（人手の `ε(ν) = 1` は Lean の `ν ∈ T`）。
人手の範囲 `M_col ≥ 2`（`M = r + 2`）では Step 3 の鎖 `nOp_mul_Qproj_of_mem_step3` で示す（人手の `ν` は `checkIdxOfFin` の像）。
人手の範囲の外の `M = 0` は添字が無く、`M = 1` は `Q̌_ε = R_1^{(ε(1))}` なので `ň_ν R_ν^{(1)} = R_ν^{(1)}`（`nOp_mul_projFactor_of_mem`）そのものである。 -/
theorem nOp_mul_Qproj_of_mem {ν : CheckIdx M} {T : Finset (CheckIdx M)} (hν : ν ∈ T) :
    F.nOp ν * F.Qproj T = F.Qproj T := by
  match M, F, ν, T, hν with
  | 0, _, ν, _, _ => exact (checkIdx_zero_elim ν).elim
  | 1, F, ν, T, hν =>
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    obtain rfl : j = 0 := Subsingleton.elim _ _
    rw [Qproj_eq_finProdLeft F T, finiteMatrixProduct_zero]
    exact F.nOp_mul_projFactor_of_mem hν
  | r + 2, F, ν, T, hν =>
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    exact nOp_mul_Qproj_of_mem_step3 F j hν

/-- **原文 (3)** の `ε(ν) = 0` の場合の `ň_ν Q̌_ε = O`（人手の `ε(ν) = 0` は Lean の `ν ∉ T`）。
人手の範囲 `M_col ≥ 2` では Step 3 の鎖 `nOp_mul_Qproj_of_not_mem_step3`、人手の範囲の外の `M = 0` は添字が無く、
`M = 1` は `ň_ν R_ν^{(0)} = 0`（`nOp_mul_projFactor_of_not_mem`）そのものである。 -/
theorem nOp_mul_Qproj_of_not_mem {ν : CheckIdx M} {T : Finset (CheckIdx M)} (hν : ν ∉ T) :
    F.nOp ν * F.Qproj T = 0 := by
  match M, F, ν, T, hν with
  | 0, _, ν, _, _ => exact (checkIdx_zero_elim ν).elim
  | 1, F, ν, T, hν =>
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    obtain rfl : j = 0 := Subsingleton.elim _ _
    rw [Qproj_eq_finProdLeft F T, finiteMatrixProduct_zero]
    exact F.nOp_mul_projFactor_of_not_mem hν
  | r + 2, F, ν, T, hν =>
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    exact nOp_mul_Qproj_of_not_mem_step3 F j hν

/-- `ň_ν Q̌_ε` の係数の形 `(if ν ∈ T then 1 else 0) • Q̌_ε`（Lean の他の章が使う形）。人手の (3) の二つの場合
`nOp_mul_Qproj_of_mem`・`nOp_mul_Qproj_of_not_mem` をまとめたもので、人手の行ではない。 -/
theorem nOp_mul_Qproj (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    F.nOp ν * F.Qproj T = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T := by
  by_cases hν : ν ∈ T
  · rw [F.nOp_mul_Qproj_of_mem hν, if_pos hν, one_smul_tensorPow]
  · rw [F.nOp_mul_Qproj_of_not_mem hν, if_neg hν, zero_smul_tensorPow]

/-- **原文 (3)** の `ň_ν Q̌_ε = Q̌_ε ň_ν`。
人手の範囲 `M_col ≥ 2`（`M = r + 2`）では Step 3 の右から掛けた側の鎖 `Qproj_mul_nOp_eq_nOp_mul_Qproj_step3` を右辺から左辺へ使う。
人手の範囲の外の `M = 0` は添字が無く、`M = 1` は `Q̌_ε = R_1^{(ε(1))}` なので最初の三つの場合 `nOp_mul_projFactor_comm_step3` そのものである。 -/
theorem commute_nOp_Qproj (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    Commute (F.nOp ν) (F.Qproj T) := by
  match M, F, ν, T with
  | 0, _, ν, _ => exact (checkIdx_zero_elim ν).elim
  | 1, F, ν, T =>
    show F.nOp ν * F.Qproj T = F.Qproj T * F.nOp ν
    rw [Qproj_eq_finProdLeft F T, finiteMatrixProduct_zero]
    exact F.nOp_mul_projFactor_comm_step3 ν (checkIdxOfFin 0) T
  | r + 2, F, ν, T =>
    obtain ⟨j, rfl⟩ := checkIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    exact (Qproj_mul_nOp_eq_nOp_mul_Qproj_step3 F j T).symm
                                                        -- 右から掛けた側の鎖を右辺から左辺へ

/-- **原文 (3)** の `ε(ν) = 1` の場合の `Q̌_ε ň_ν = Q̌_ε`。`ň_ν Q̌_ε = Q̌_ε ň_ν`（`commute_nOp_Qproj`）に `nOp_mul_Qproj_of_mem` を続ける。 -/
theorem Qproj_mul_nOp_of_mem {ν : CheckIdx M} {T : Finset (CheckIdx M)} (hν : ν ∈ T) :
    F.Qproj T * F.nOp ν = F.Qproj T := by
  rw [← (F.commute_nOp_Qproj ν T).eq, F.nOp_mul_Qproj_of_mem hν]

/-- **原文 (3)** の `ε(ν) = 0` の場合の `Q̌_ε ň_ν = O`。`ň_ν Q̌_ε = Q̌_ε ň_ν`（`commute_nOp_Qproj`）に `nOp_mul_Qproj_of_not_mem` を続ける。 -/
theorem Qproj_mul_nOp_of_not_mem {ν : CheckIdx M} {T : Finset (CheckIdx M)} (hν : ν ∉ T) :
    F.Qproj T * F.nOp ν = 0 := by
  rw [← (F.commute_nOp_Qproj ν T).eq, F.nOp_mul_Qproj_of_not_mem hν]

/-- `Q̌_ε ň_ν` の係数の形 `(if ν ∈ T then 1 else 0) • Q̌_ε`（Lean の他の章が使う形）。人手の行ではない。 -/
theorem Qproj_mul_nOp (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    F.Qproj T * F.nOp ν = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T := by
  rw [← (F.commute_nOp_Qproj ν T).eq, F.nOp_mul_Qproj ν T]

/-! ## トレースと次元（原文 (4)） -/

/-- **原文 Step 4** の鎖（3 行）: `tr(Q̌_ε) = 2^{M_col−M_col} = 2^0 = 1`。
1 行目は `trace_of_check_number_operator_product` の具体版のうち人手の帰納法と 1 対 1 の `trace_projFactor_finProdLeft` を、`k → M_col`、
`(μ_1, …, μ_{M_col}) → (1, …, M_col)`（Lean の `μ → checkIdxOfFin`。単射）、`(e_1, …, e_{M_col}) → (ε(1), …, ε(M_col))`（Lean の `T`）として
適用する行である。`Q̌_ε` は証明の冒頭の `Q̌_ε = ∏_{μ=1}^{M_col} R_μ^{(ε(μ))}`（`Qproj_eq_finProdLeft`）で左から掛ける積に読む。人手の `M_col` が Lean の `r + 1`。
3 行目の `z^0 := 1_ℂ`（`def_power_of_complex_number`、`z → 2`）は、その具体版 `complex_pow_zero_and_succ`（`DefinitionPowerOfComplexNumber.lean`）で受ける。
人手の範囲外の `M = 0` は `Q̌ = I` なので、1 行目を `trace_of_check_number_operator_product` の基底段階 `trace_identity_base_case`（`k = 0`）に替えて同じ 3 行を通す。 -/
theorem trace_Qproj_step4 (T : Finset (CheckIdx M)) : (F.Qproj T).trace = 1 := by
  match M, F, T with
  | 0, F, T =>
    calc (F.Qproj T).trace
        = (2 : ℂ) ^ (0 - 0) := by
          rw [Qproj_zero]
          exact trace_identity_base_case               -- `trace_of_check_number_operator_product` の基底段階（`k = 0`）
      _ = (2 : ℂ) ^ 0 := by rw [Nat.sub_self]           -- `M_col − M_col = 0`
      _ = 1 := (complex_pow_zero_and_succ (2 : ℂ)).1                         -- `def_power_of_complex_number` の `z^0 := 1_ℂ`（`z → 2`）
  | r + 1, F, T =>
    calc (F.Qproj T).trace
        = (2 : ℂ) ^ ((r + 1) - (r + 1)) := by
          rw [Qproj_eq_finProdLeft F T]
          exact F.trace_projFactor_finProdLeft T r checkIdxOfFin checkIdxOfFin_injective
                                                        -- `trace_of_check_number_operator_product`（上の適用）
      _ = (2 : ℂ) ^ 0 := by rw [Nat.sub_self]           -- `M_col − M_col = 0`
      _ = 1 := (complex_pow_zero_and_succ (2 : ℂ)).1                         -- `def_power_of_complex_number` の `z^0 := 1_ℂ`（`z → 2`）

/-- **原文 (4)**: `tr(Q̌_ε) = 1`。Step 4 の鎖 `trace_Qproj_step4` で示す。

章 009 の同じ計算が `2^{M-m}` を与えるところで、`m = M` により `2^0 = 1` になる。 -/
theorem trace_Qproj (T : Finset (CheckIdx M)) : (F.Qproj T).trace = 1 :=
  F.trace_Qproj_step4 T

/-- **原文 (4) 後半**: `dim_ℂ (im Q̌_ε) = 1`。 -/
theorem finrank_range_Qproj (T : Finset (CheckIdx M)) :
    ((Module.finrank ℂ (LinearMap.range (Matrix.toLin' (F.Qproj T))) : ℕ) : ℂ) = 1 := by
  -- `def_dimension` の次元 `matDim` と mathlib の `Module.finrank` の一致（`matDim_eq_finrank` と、列の行列を数ベクトルへ移す線型同型）
  have hdim : Module.finrank ℂ (LinearMap.range (Matrix.toLin' (F.Qproj T)))
      = matDim {y : Matrix (Conf M) (Fin 1) ℂ | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
          (image_of_matrix_is_subspace (F.Qproj T)) := by
    rw [matDim_eq_finrank]
    let e : Matrix (Conf M) (Fin 1) ℂ ≃ₗ[ℂ] (Conf M → ℂ) :=
      LinearEquiv.piCongrRight fun _ => LinearEquiv.funUnique (Fin 1) ℂ ℂ
    have hmap : (image_of_matrix_is_subspace (F.Qproj T)).toSubmodule.map
        (e : Matrix (Conf M) (Fin 1) ℂ →ₗ[ℂ] (Conf M → ℂ)) = LinearMap.range (Matrix.toLin' (F.Qproj T)) := by
      ext y
      rw [Submodule.mem_map, LinearMap.mem_range]
      constructor
      · rintro ⟨_, ⟨x, rfl⟩, rfl⟩
        exact ⟨fun k => x k 0, funext fun i => rfl⟩
      · rintro ⟨z, rfl⟩
        exact ⟨F.Qproj T * Matrix.of (fun k (_ : Fin 1) => z k), ⟨_, rfl⟩, funext fun i => rfl⟩
    rw [← hmap, (e.submoduleMap _).finrank_eq]
  rw [hdim, ← trace_of_idempotent _ ((idempotent_sq_eq_mul_self _).trans (F.Qproj_mul_self T)), F.trace_Qproj T]

end CheckFermiSetup

end Ising2D
