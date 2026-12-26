/-
# 整数運動量の数演算子の同時固有空間分解（各空間は 1 次元）（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`hat_joint_eigenspace_decomposition`（`minus_sector_claim_hat_joint_eigenspace_decomposition`）。

`Q̂_ε` は人手の定義どおり `Q̂_ε := ∏_{μ=1}^{M_col}(ε_μn̂_μ + (1 − ε_μ)(I − n̂_μ))`（`def_finite_product_of_matrices` の左から掛ける積
`finiteMatrixProduct`）で置く（`Qproj`）。人手の `ε ∈ {0,1}^{𝓜̂}` は、Lean の `Qproj` では `ε_μ = 1` となる `μ` の集合 `T`、
語として書く鎖（Step 2）では `ε : Fin M → Fin 2`（`ε_{finIndexToZZ M j} = ε j`）である。
人手の添字 `μ ∈ 𝓜̂` は写像の像 `finIndexToZZ M j`（`hatIdxOfFin j`）で、人手の `R_μ^{(ε_μ)}` は
`projFactor T μ`（`ClaimTraceOfHatNumberOperatorProduct.lean`）である。

証明の冒頭の「各因子は `ε_μ` の場合分けで `R_μ^{(ε_μ)}`」の二つの鎖は `coefFactor_of_mem`・`coefFactor_of_notMem`、それをまとめた
`Q̂_ε = ∏R_μ^{(ε_μ)}` は `Qproj_eq_finProdLeft`（語の添字では `Qproj_eq_finProdLeft_rFactor`）に置く。
Step 0 は `nOp_mul_nOp_of_sq`・`nOp_mul_one_sub_nOp`・`one_sub_nOp_mul_nOp`・`one_sub_nOp_mul_self`・`nOp_add_one_sub_nOp`
（定義の行まで含めた和の 2 行は `rFactor_one_add_rFactor_zero`）と、異なる添字の因子の可換性 `mul_identity_eq_identity_mul_step0`・
`nOp_mul_nOp_comm_step0`・`nOp_mul_one_sub_nOp_comm_step0`・`one_sub_nOp_mul_nOp_comm_step0`・`one_sub_nOp_mul_one_sub_nOp_comm_step0`・
`projFactor_mul_comm_step0`、Step 1 は `Qproj_sq_eq_mul_self_step1`・`Qproj_mul_self_step1`・`Qproj_sq_step1`・`projFactor_mul_self_step0`・
`projFactor_mul_projFactor_eq_zero_step1`・`projFactor_comm_factor_step1`・`Qproj_mul_Qproj_of_ne_step1`、Step 2 は `sum_Qproj_step2`、
Step 3 は `nOp_mul_projFactor_comm_step3`・`nOp_mul_projFactor_of_mem`・`nOp_mul_projFactor_of_not_mem`・`nOp_mul_Qproj_common_step3`・
`nOp_mul_Qproj_scalar_step3`・`Qproj_mul_nOp_eq_nOp_mul_Qproj_step3`、Step 4 は `trace_Qproj_step4` と
`finrank_range_Qproj`（`trace_of_idempotent`）に置く。

`𝓜̂ = {1,…,M_col}` は零モードを含むので、`trace_of_hat_number_operator_product` を `k = M_col` で使えて `tr(Q̂_ε) = 1` になる。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimTraceOfHatNumberOperatorProduct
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
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Mathlib.Logic.Equiv.Fin.Basic

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-! ## 本文 Step 0（1 つの添字についての関係）

人手の `R_μ^{(1)} := n̂_μ`、`R_μ^{(0)} := I - n̂_μ` を、そのまま `F.nOp i`・`1 - F.nOp i` と書く。
各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **本文 Step 0 の冒頭**: `hat_number_operator_idempotent` (3) の `n̂_μ^2 = n̂_μ` を積の形 `n̂_μn̂_μ = n̂_μ` にする 5 行。 -/
theorem nOp_mul_nOp_of_sq (i : HatIdx M) : F.nOp i * F.nOp i = F.nOp i :=
  calc F.nOp i * F.nOp i
      = (1 * F.nOp i) * F.nOp i := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ
    _ = (F.nOp i ^ 0 * F.nOp i) * F.nOp i := by rw [(tensorPow_pow_zero_and_succ (F.nOp i)).1]
                                                        -- `def_exp` (1) の `A^0 := I` を右辺から左辺へ
    _ = F.nOp i ^ 1 * F.nOp i := by rw [← (tensorPow_pow_zero_and_succ (F.nOp i)).2 0]
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 0`）を右辺から左辺へ
    _ = F.nOp i ^ 2 := ((tensorPow_pow_zero_and_succ (F.nOp i)).2 1).symm              -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 1`）を右辺から左辺へ
    _ = F.nOp i := (F.hat_number_operator_idempotent i).2.2
                                                        -- `hat_number_operator_idempotent` (3)

/-- **本文 Step 0** の `R_μ^{(1)}R_μ^{(0)} = 0`（と Step 3 の `ε(ν) = 0` の場合の `n̂_ν R_ν^{(0)} = 0`）。 -/
theorem nOp_mul_one_sub_nOp (i : HatIdx M) : F.nOp i * (1 - F.nOp i) = 0 :=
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
                                                        -- Step 0 冒頭の `n̂_μn̂_μ = n̂_μ`
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`

/-- **本文 Step 0** の `R_μ^{(0)}R_μ^{(1)} = 0`。 -/
theorem one_sub_nOp_mul_nOp (i : HatIdx M) : (1 - F.nOp i) * F.nOp i = 0 :=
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
                                                        -- Step 0 冒頭の `n̂_μn̂_μ = n̂_μ`
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`

/-- **本文 Step 0** の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`。 -/
theorem one_sub_nOp_mul_self (i : HatIdx M) : (1 - F.nOp i) * (1 - F.nOp i) = 1 - F.nOp i :=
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

/-- **本文 Step 0** の `R_μ^{(1)} + R_μ^{(0)} = I`。 -/
theorem nOp_add_one_sub_nOp (i : HatIdx M) : F.nOp i + (1 - F.nOp i) = 1 :=
  calc F.nOp i + (1 - F.nOp i)
      = 1 := add_sub_cancel_tensorPow _ _               -- `matrix_plus_difference_cancels`（`A → n̂_μ`、`B → I`）

/-! ## 本文 Step 0 の異なる添字の因子の可換性

人手の各鎖の最初と最後の行（`R_ν^{(e')}`・`R_μ^{(e)}` の定義（冒頭））は、Lean では `F.nOp`・`1 - F.nOp` をそのまま書くので同じ項である。
残りの行を `calc` の段に置く。 -/

/-- **本文 Step 0** の `YI = IY`（人手は `Y ∈ {n̂_ν, I - n̂_ν}` について書く。2 行の鎖は `Y` に依らない）。 -/
theorem mul_identity_eq_identity_mul_step0 (Y : TensorPow M) : Y * 1 = 1 * Y :=
  calc Y * 1
      = Y := mul_identity_matrix_tensorPow Y            -- `identity_matrix_is_right_unit_of_mat_mult`（`A → Y`）
    _ = 1 * Y := (identity_matrix_mul_tensorPow Y).symm -- `identity_matrix_is_left_unit_of_mat_mult`（`A → Y`）を右辺から左辺へ

/-- **本文 Step 0** の `R_ν^{(1)}R_μ^{(1)} = R_μ^{(1)}R_ν^{(1)}`（`μ ≠ ν`）。 -/
theorem nOp_mul_nOp_comm_step0 {μ ν : HatIdx M} (h : μ ≠ ν) :
    F.nOp ν * F.nOp μ = F.nOp μ * F.nOp ν :=
  calc F.nOp ν * F.nOp μ
      = F.nOp μ * F.nOp ν := (F.hat_number_operators_commute h.symm).2
                                                        -- `hat_number_operators_commute` (2)（`μ → ν`、`ν → μ`）

/-- **本文 Step 0** の `R_ν^{(1)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(1)}`（`μ ≠ ν`）。 -/
theorem nOp_mul_one_sub_nOp_comm_step0 {μ ν : HatIdx M} (h : μ ≠ ν) :
    F.nOp ν * (1 - F.nOp μ) = (1 - F.nOp μ) * F.nOp ν :=
  calc F.nOp ν * (1 - F.nOp μ)
      = (1 - F.nOp μ) * F.nOp ν :=
        mul_sub_eq_sub_mul_of_commute_tensorPow (F.nOp ν) 1 (F.nOp μ)
          (mul_identity_eq_identity_mul_step0 (F.nOp ν)) (F.nOp_mul_nOp_of_ne h.symm)
                                                        -- `commuting_with_difference`（`G → n̂_ν`、`X → I`、`W → n̂_μ`）。
                                                        -- 前提は上の `n̂_νI = In̂_ν` と `hat_number_operators_commute` (2)（`μ → ν`、`ν → μ`）

/-- **本文 Step 0** の `R_ν^{(0)}R_μ^{(1)} = R_μ^{(1)}R_ν^{(0)}`（`μ ≠ ν`）。 -/
theorem one_sub_nOp_mul_nOp_comm_step0 {μ ν : HatIdx M} (h : μ ≠ ν) :
    (1 - F.nOp ν) * F.nOp μ = F.nOp μ * (1 - F.nOp ν) :=
  calc (1 - F.nOp ν) * F.nOp μ
      = F.nOp μ * (1 - F.nOp ν) := (F.nOp_mul_one_sub_nOp_comm_step0 h.symm).symm
                                                        -- 直前の鎖を `(μ → ν, ν → μ)` で、右辺から左辺へ

/-- **本文 Step 0** の `R_ν^{(0)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(0)}`（`μ ≠ ν`）。 -/
theorem one_sub_nOp_mul_one_sub_nOp_comm_step0 {μ ν : HatIdx M} (h : μ ≠ ν) :
    (1 - F.nOp ν) * (1 - F.nOp μ) = (1 - F.nOp μ) * (1 - F.nOp ν) :=
  calc (1 - F.nOp ν) * (1 - F.nOp μ)
      = (1 - F.nOp μ) * (1 - F.nOp ν) :=
        mul_sub_eq_sub_mul_of_commute_tensorPow (1 - F.nOp ν) 1 (F.nOp μ)
          (mul_identity_eq_identity_mul_step0 (1 - F.nOp ν)) (F.one_sub_nOp_mul_nOp_comm_step0 h)
                                                        -- `commuting_with_difference`（`G → I - n̂_ν`、`X → I`、`W → n̂_μ`）。
                                                        -- 前提は上の `(I - n̂_ν)I = I(I - n̂_ν)` と直前の鎖

/-- **本文 Step 0 の可換性**: `μ ≠ ν` と全ての `e, e' ∈ {0,1}` について `R_ν^{(e')}R_μ^{(e)} = R_μ^{(e)}R_ν^{(e')}`。
人手の `e'` は `ν ∈ T'`、`e` は `μ ∈ T` で表す（`projFactor`）。4 通りの組は上の 4 本の鎖である。 -/
theorem projFactor_mul_comm_step0 {μ ν : HatIdx M} (h : μ ≠ ν) (T T' : Finset (HatIdx M)) :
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

/-! ## 本文 Step 3 の `n̂_ν R_ν^{(1)} = R_ν^{(1)}` と `n̂_ν R_ν^{(0)} = 0`

人手の `R_ν^{(e)}`（証明の冒頭）を、`ν ∈ T`（人手の `ε(ν) = 1`）なら `F.projFactor T ν = n̂_ν`、
`ν ∉ T`（人手の `ε(ν) = 0`）なら `F.projFactor T ν = I - n̂_ν` として受ける。人手の鎖は `R_ν^{(1)}`・`R_ν^{(0)}` から始めるので、
Lean の 1 段目は `projFactor` を `R_ν^{(1)}`（`R_ν^{(0)}`）へ開く段と定義の行を合わせて運ぶ。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **本文 Step 3** の `n̂_ν R_ν^{(1)} = n̂_νn̂_ν = n̂_ν = R_ν^{(1)}`（3 行。`ν ∈ T` で `projFactor` が `R_ν^{(1)}`）。 -/
theorem nOp_mul_projFactor_of_mem {ν : HatIdx M} {T : Finset (HatIdx M)} (hν : ν ∈ T) :
    F.nOp ν * F.projFactor T ν = F.projFactor T ν :=
  calc F.nOp ν * F.projFactor T ν
      = F.nOp ν * F.nOp ν := by rw [F.projFactor_of_mem hν]
                                                        -- `R_ν^{(1)}` の定義（証明の冒頭）
    _ = F.nOp ν := F.nOp_mul_nOp_of_sq ν                -- Step 0 冒頭の `n̂_μn̂_μ = n̂_μ`（`μ → ν`）
    _ = F.projFactor T ν := by rw [F.projFactor_of_mem hν]
                                                        -- `R_ν^{(1)}` の定義（証明の冒頭）

/-- **本文 Step 3** の `n̂_ν R_ν^{(0)} = n̂_ν(I - n̂_ν) = ⋯ = 0`（8 行。`ν ∉ T` で `projFactor` が `R_ν^{(0)}`）。 -/
theorem nOp_mul_projFactor_of_not_mem {ν : HatIdx M} {T : Finset (HatIdx M)} (hν : ν ∉ T) :
    F.nOp ν * F.projFactor T ν = 0 :=
  calc F.nOp ν * F.projFactor T ν
      = F.nOp ν * (1 - F.nOp ν) := by rw [F.projFactor_of_notMem hν]
                                                        -- `R_ν^{(0)}` の定義（証明の冒頭）
    _ = 0 := F.nOp_mul_one_sub_nOp ν                    -- 人手の続く 7 行（`nOp_mul_one_sub_nOp` の calc と同じ行）

/-- Lean の添字 `j : Fin M` を、写像の像 `finIndexToZZ M j ∈ 𝓜̂ = {1, …, M_col}`（`def_index_set_from_one_to_n`・`def_hat_index_set`）へ送る。 -/
def hatIdxOfFin (j : Fin M) : HatIdx M :=
  ⟨finIndexToZZ M j, Finset.mem_image.2 ⟨j, Finset.mem_range.2 j.2, rfl⟩⟩

theorem hatIdxOfFin_injective : Function.Injective (hatIdxOfFin (M := M)) :=
  fun j k h => (finIndexToZZ_bijective_onto_index_set M).1 j k (congrArg Subtype.val h)

theorem hatIdxOfFin_surjective : Function.Surjective (hatIdxOfFin (M := M)) := by
  rintro ⟨μ, hμ⟩
  obtain ⟨j, hj⟩ := (finIndexToZZ_bijective_onto_index_set M).2.2 μ
    (mem_hatIdxFinset.1 hμ).1 ((inclusionNNtoZZ_eq_natCast M).symm ▸ (mem_hatIdxFinset.1 hμ).2)
  exact ⟨j, Subtype.ext hj⟩

/-- 人手の `Q̂_ε` の係数 `ε(μ)`（`{0,1}` の元を `ℂ` の元として読んだもの。`ε(μ) = 1` は Lean の `μ ∈ T`）。 -/
noncomputable def epsC (T : Finset (HatIdx M)) (μ : HatIdx M) : ℂ := if μ ∈ T then 1 else 0

theorem epsC_of_mem {T : Finset (HatIdx M)} {μ : HatIdx M} (h : μ ∈ T) : epsC T μ = 1 := if_pos h

theorem epsC_of_notMem {T : Finset (HatIdx M)} {μ : HatIdx M} (h : μ ∉ T) : epsC T μ = 0 := if_neg h

/-- 人手の `Q̂_ε` の定義の因子 `ε(μ)n̂_μ + (1 − ε(μ))(I − n̂_μ)`。 -/
noncomputable def coefFactor (T : Finset (HatIdx M)) (μ : HatIdx M) : TensorPow M :=
  epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ)

/-- 本文 `hat_joint_eigenspace_decomposition` の主張が定める `Q̂_ε := ∏_{μ=1}^{M_col}(ε_μn̂_μ + (1 − ε_μ)(I − n̂_μ))`
（`def_finite_product_of_matrices` の左から掛ける積。人手の `M_col` が Lean の `r + 1`、人手の `μ` が `hatIdxOfFin j`）。
`HatFermiSetup` が `M_col ≥ 2` を持つので `M = 0` は起きないが、`M` についての場合分けで定義するため空の積として `I` と置く。 -/
noncomputable def Qproj : {M : ℕ} → HatFermiSetup M → Finset (HatIdx M) → TensorPow M
  | 0, _, _ => 1
  | r + 1, F, T => finiteMatrixProduct r (fun j => F.coefFactor T (hatIdxOfFin j))

/-- 証明の冒頭の `ε(μ) = 1` の場合の 10 行: `ε(μ)n̂_μ + (1 − ε(μ))(I − n̂_μ) = R_μ^{(ε(μ))}`。 -/
theorem coefFactor_of_mem {T : Finset (HatIdx M)} {μ : HatIdx M} (h : μ ∈ T) :
    F.coefFactor T μ = F.projFactor T μ :=
  calc F.coefFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := rfl
    _ = (1 : ℂ) • F.nOp μ + (1 - 1 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_mem h]
                                                        -- 場合の仮定 `ε(μ) = 1`
    _ = (1 : ℂ) • F.nOp μ + (1 + -(1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → 1_ℂ`、`w → 1_ℂ`）
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 1) • (1 - F.nOp μ) := by
      have hNeg : -(1 : ℂ) = (-1 : ℂ) * 1 := by
        simpa only [Complex.ofReal_neg, Complex.ofReal_one] using
          (complex_neg_eq_ofReal_neg_one_mul (1 : ℂ))
      exact congrArg (fun z : ℂ => (1 : ℂ) • F.nOp μ + (1 + z) • (1 - F.nOp μ)) hNeg
                                                        -- `multiply_by_minus_one`（`z → 1_ℂ`）
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_one_is_multiplicative_identity_right]
                                                        -- `complex_numbers_form_a_field` の乗法の単位元
    _ = (1 : ℂ) • F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_chain_add_neg]
                                                        -- `complex_numbers_form_a_field` の加法の逆元
    _ = F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [one_smul_tensorPow]
                                                        -- `scalar_multiple_by_one`（`A → n̂_μ`）
    _ = F.nOp μ + 0 := by rw [zero_smul_tensorPow]      -- `zero_scalar_multiple_is_zero_matrix`（`A → I − n̂_μ`）
    _ = F.nOp μ := matrix_add_zero_matrix_tensorPow _   -- `matrix_plus_zero_matrix`（`X → n̂_μ`）
    _ = F.projFactor T μ := (F.projFactor_of_mem h).symm
                                                        -- `R_μ^{(1)}` の定義（冒頭）と場合の仮定 `ε(μ) = 1`

/-- 証明の冒頭の `ε(μ) = 0` の場合の 10 行: `ε(μ)n̂_μ + (1 − ε(μ))(I − n̂_μ) = R_μ^{(ε(μ))}`。 -/
theorem coefFactor_of_notMem {T : Finset (HatIdx M)} {μ : HatIdx M} (h : μ ∉ T) :
    F.coefFactor T μ = F.projFactor T μ :=
  calc F.coefFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := rfl
    _ = (0 : ℂ) • F.nOp μ + (1 - 0 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_notMem h]
                                                        -- 場合の仮定 `ε(μ) = 0`
    _ = (0 : ℂ) • F.nOp μ + (1 + -(0 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → 1_ℂ`、`w → 0_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 0) • (1 - F.nOp μ) := by
      have hNeg : -(0 : ℂ) = (-1 : ℂ) * 0 := by
        simpa only [Complex.ofReal_neg, Complex.ofReal_one] using
          (complex_neg_eq_ofReal_neg_one_mul (0 : ℂ))
      exact congrArg (fun z : ℂ => (0 : ℂ) • F.nOp μ + (1 + z) • (1 - F.nOp μ)) hNeg
                                                        -- `multiply_by_minus_one`（`z → 0_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 + 0 : ℂ) • (1 - F.nOp μ) := by rw [complex_times_zero_is_zero]
                                                        -- `complex_times_zero_is_zero`（`z → −1_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_chain_add_zero]
                                                        -- `complex_numbers_form_a_field` の加法の単位元
    _ = 0 + (1 : ℂ) • (1 - F.nOp μ) := by rw [zero_smul_tensorPow]
                                                        -- `zero_scalar_multiple_is_zero_matrix`（`A → n̂_μ`）
    _ = 0 + (1 - F.nOp μ) := by rw [one_smul_tensorPow] -- `scalar_multiple_by_one`（`A → I − n̂_μ`）
    _ = 1 - F.nOp μ := zero_matrix_plus_matrix_tensorPow _
                                                        -- `zero_matrix_plus_matrix`（`X → I − n̂_μ`）
    _ = F.projFactor T μ := (F.projFactor_of_notMem h).symm
                                                        -- `R_μ^{(0)}` の定義（冒頭）と場合の仮定 `ε(μ) = 0`

/-- **人手の証明の冒頭**の 2 行: `Q̂_ε = ∏_{μ=1}^{M_col}(ε(μ)n̂_μ + (1 − ε(μ))(I − n̂_μ)) = ∏_{μ=1}^{M_col} R_μ^{(ε(μ))}`
（以下の鎖の「`Q̂_ε` の定義（冒頭）」）。人手の `M_col` が Lean の `r + 1`、人手の `R_μ^{(ε(μ))}`（`μ = finIndexToZZ M j`）が
`projFactor T (hatIdxOfFin j)` である。 -/
theorem Qproj_eq_finProdLeft {r : ℕ} (F : HatFermiSetup (r + 1)) (T : Finset (HatIdx (r + 1))) :
    F.Qproj T = finiteMatrixProduct r (fun j => F.projFactor T (hatIdxOfFin j)) :=
  calc F.Qproj T
      = finiteMatrixProduct r (fun j => F.coefFactor T (hatIdxOfFin j)) := rfl
                                                        -- `Q̂_ε` の定義（主張）
    _ = finiteMatrixProduct r (fun j => F.projFactor T (hatIdxOfFin j)) := by
        congr 1; funext j
        by_cases h : hatIdxOfFin j ∈ T
        · exact F.coefFactor_of_mem h                    -- 直前の二つの場合を各因子へ同時に適用（`ε(μ) = 1`）
        · exact F.coefFactor_of_notMem h                 -- 直前の二つの場合を各因子へ同時に適用（`ε(μ) = 0`）

/-! ## 本文 Step 1 の `ε = ε'` の鎖

人手の 8 行の鎖を、`Q̂_ε^2` から `Q̂_εQ̂_ε` までの 4 行（`Qproj_sq_eq_mul_self_step1`）と、`Q̂_εQ̂_ε` から `Q̂_ε` までの 4 行
（`Qproj_mul_self_step1`）に分けて置き、`Qproj_sq_step1` でつなぐ。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **本文 Step 1** の「各因子が Step 0 より冪等」: `R_μ^{(ε(μ))}R_μ^{(ε(μ))} = R_μ^{(ε(μ))}`。
`ε(μ) = 1` なら Step 0 冒頭の `n̂_μn̂_μ = n̂_μ`、`ε(μ) = 0` なら Step 0 の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`（Step 0 の二つの冪等性）。 -/
theorem projFactor_mul_self_step0 (T : Finset (HatIdx M)) (μ : HatIdx M) :
    F.projFactor T μ * F.projFactor T μ = F.projFactor T μ := by
  by_cases hμ : μ ∈ T
  · rw [F.projFactor_of_mem hμ]
    exact F.nOp_mul_nOp_of_sq μ                         -- `ε(μ) = 1`: Step 0 冒頭の `n̂_μn̂_μ = n̂_μ`
  · rw [F.projFactor_of_notMem hμ]
    exact F.one_sub_nOp_mul_self μ                      -- `ε(μ) = 0`: Step 0 の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`

/-- **本文 Step 1** の `ε = ε'` の鎖の 1〜4 行: `Q̂_ε^2 = Q̂_ε^1Q̂_ε = (Q̂_ε^0Q̂_ε)Q̂_ε = (IQ̂_ε)Q̂_ε = Q̂_εQ̂_ε`。 -/
theorem Qproj_sq_eq_mul_self_step1 (T : Finset (HatIdx M)) :
    (F.Qproj T ^ 2 : TensorPow M) = F.Qproj T * F.Qproj T :=
  calc F.Qproj T ^ 2
      = F.Qproj T ^ 1 * F.Qproj T := (tensorPow_pow_zero_and_succ (F.Qproj T)).2 1
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 1`、`A → Q̂_ε`）
    _ = (F.Qproj T ^ 0 * F.Qproj T) * F.Qproj T := by rw [(tensorPow_pow_zero_and_succ (F.Qproj T)).2 0]
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 0`、`A → Q̂_ε`）
    _ = (1 * F.Qproj T) * F.Qproj T := by rw [(tensorPow_pow_zero_and_succ (F.Qproj T)).1]
                                                        -- `def_exp` (1) の `A^0 := I`（`A → Q̂_ε`）
    _ = F.Qproj T * F.Qproj T := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`（`A → Q̂_ε`）

/-- **本文 Step 1** の `ε = ε'` の鎖の 5〜8 行: `Q̂_εQ̂_ε = (∏R_μ^{(ε(μ))})(∏R_μ^{(ε(μ))}) = ∏(R_μ^{(ε(μ))}R_μ^{(ε(μ))}) = ∏R_μ^{(ε(μ))} = Q̂_ε`。
人手の `M_col` が Lean の `r + 1`（人手の `M_col ≥ 2` を含む。`product_of_two_finite_products_of_matrices` は因子が 1 つ以上の積について述べる）、
人手の `R_j^{(ε(j))}` が `F.projFactor T (hatIdxOfFin j)` である。 -/
theorem Qproj_mul_self_step1 {r : ℕ} (F : HatFermiSetup (r + 1)) (T : Finset (HatIdx (r + 1))) :
    F.Qproj T * F.Qproj T = F.Qproj T :=
  calc F.Qproj T * F.Qproj T
      = finiteMatrixProduct r (fun j => F.projFactor T (hatIdxOfFin j))
          * finiteMatrixProduct r (fun j => F.projFactor T (hatIdxOfFin j)) := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̂_ε` の定義（冒頭）を 2 か所
    _ = finiteMatrixProduct r (fun j => F.projFactor T (hatIdxOfFin j)
          * F.projFactor T (hatIdxOfFin j)) :=
        product_of_two_finite_products_of_matrices_tensorPow r
          (fun j => F.projFactor T (hatIdxOfFin j))
          (fun j => F.projFactor T (hatIdxOfFin j))
          (fun i j hji => F.projFactor_mul_comm_step0 (hatIdxOfFin_injective.ne hji.ne) T T)
                                                        -- `product_of_two_finite_products_of_matrices`
                                                        -- （`A_j → R_j^{(ε(j))}`、`B_j → R_j^{(ε(j))}`）。前提は Step 0 の可換性
                                                        -- （`ν → i`、`μ → j`、`e' → ε(i)`、`e → ε(j)`）
    _ = finiteMatrixProduct r (fun j => F.projFactor T (hatIdxOfFin j)) :=
        congrArg (finiteMatrixProduct r) (funext fun j => F.projFactor_mul_self_step0 T (hatIdxOfFin j))
                                                        -- Step 0 の二つの冪等性を各因子へ同時に適用
    _ = F.Qproj T := (Qproj_eq_finProdLeft F T).symm    -- `Q̂_ε` の定義（冒頭）

/-- **本文 Step 1** の `ε = ε'` の鎖（8 行）: `Q̂_ε^2 = Q̂_ε`（`M_col = r + 1`）。 -/
theorem Qproj_sq_step1 {r : ℕ} (F : HatFermiSetup (r + 1)) (T : Finset (HatIdx (r + 1))) :
    F.Qproj T ^ 2 = F.Qproj T :=
  calc F.Qproj T ^ 2
      = F.Qproj T * F.Qproj T := F.Qproj_sq_eq_mul_self_step1 T
                                                        -- 鎖の 1〜4 行
    _ = F.Qproj T := Qproj_mul_self_step1 F T           -- 鎖の 5〜8 行

/-- **本文 (1) 後半**: `Q̂_εQ̂_ε = Q̂_ε`。人手の `Q̂_ε^2 = Q̂_ε` の 8 行の鎖を
`Qproj_sq_step1` で受け、その 1〜4 行を逆に使って積の形へ戻す。
`M = 0` は `M_col ≥ 2` に反する。 -/
theorem Qproj_mul_self (T : Finset (HatIdx M)) : F.Qproj T * F.Qproj T = F.Qproj T := by
  match M, F, T with
  | 0, F, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 1, F, T =>
    exact (F.Qproj_sq_eq_mul_self_step1 T).symm.trans (F.Qproj_sq_step1 T)

/-! ## 本文 Step 1 の `ε ≠ ε'` の鎖

人手の `ε(ν) ≠ ε'(ν)` は `¬(ν ∈ T ↔ ν ∈ T')`、`R_ν^{(ε(ν))}` は `F.projFactor T ν`、`R_ν^{(ε'(ν))}` は
`F.projFactor T' ν` である。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **本文 Step 1** の場合分けの根拠: `ε(ν) ≠ ε'(ν)` なら `R_ν^{(ε(ν))}R_ν^{(ε'(ν))} = 0`。
`(ε(ν), ε'(ν)) = (1, 0)` なら Step 0 の `R_μ^{(1)}R_μ^{(0)} = 0`、`(0, 1)` なら `R_μ^{(0)}R_μ^{(1)} = 0`（`μ → ν`）。
人手の鎖の中では `(T, T') → (T', T)` としても引く（`(ε'(ν), ε(ν))` の場合分け）。 -/
theorem projFactor_mul_projFactor_eq_zero_step1 {ν : HatIdx M} {T T' : Finset (HatIdx M)}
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

/-- **本文 Step 1** の「`R_ν^{(ε(ν))}` は `Q̂_{ε'}` のどの因子 `R_μ^{(ε'(μ))}` とも可換」。
`μ ≠ ν` なら Step 0 の可換性（`e' → ε(ν)`、`e → ε'(μ)`）、`μ = ν` なら 2 行の鎖
`R_ν^{(ε(ν))}R_ν^{(ε'(ν))} = 0 = R_ν^{(ε'(ν))}R_ν^{(ε(ν))}`。 -/
theorem projFactor_comm_factor_step1 {ν : HatIdx M} {T T' : Finset (HatIdx M)}
    (hν : ¬(ν ∈ T ↔ ν ∈ T')) (μ : HatIdx M) :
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

/-- **本文 Step 1** の `ε ≠ ε'` の鎖（10 行）: `ε(ν) ≠ ε'(ν)` なら `Q̂_εQ̂_{ε'} = 0`。
人手の `M_col` が Lean の `r + 2`（人手の `M_col ≥ 2`。`moving_one_factor_of_finite_product_to_the_end` は因子が 2 つ以上の積について述べる）、
人手の `ν ∈ 𝓜̂` が `hatIdxOfFin ν`（`ν : Fin (r + 2)`）、人手の `R_j^{(ε(j))}` が `F.projFactor T (hatIdxOfFin j)` である。
`mat_mult_associative` の行は、`Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を 1 回ずつ使う。 -/
theorem Qproj_mul_Qproj_of_ne_step1 {r : ℕ} (F : HatFermiSetup (r + 2)) {T T' : Finset (HatIdx (r + 2))}
    (ν : Fin (r + 2)) (hν : ¬(hatIdxOfFin ν ∈ T ↔ hatIdxOfFin ν ∈ T')) :
    F.Qproj T * F.Qproj T' = 0 :=
  have hstep0 : ∀ (S : Finset (HatIdx (r + 2))) (j : Fin (r + 2)), ν < j →
      F.projFactor S (hatIdxOfFin ν) * F.projFactor S (hatIdxOfFin j)
        = F.projFactor S (hatIdxOfFin j) * F.projFactor S (hatIdxOfFin ν) :=
    fun S j hj => F.projFactor_mul_comm_step0 (hatIdxOfFin_injective.ne hj.ne') S S
  calc F.Qproj T * F.Qproj T'
      = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (hatIdxOfFin j)) * F.Qproj T' := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̂_ε` の定義（冒頭）
    _ = (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * F.projFactor T (hatIdxOfFin ν)) * F.Qproj T' := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          (hstep0 T)]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε(j))}`）。
                                                        -- 前提は Step 0 の可換性（`μ → j`、`e' → ε(ν)`、`e → ε(j)`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (F.projFactor T (hatIdxOfFin ν) * F.Qproj T') := by
        rw [mat_mult_associative_tensorPow]
                                                        -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (F.projFactor T (hatIdxOfFin ν)
              * finiteMatrixProduct (r + 1) (fun j => F.projFactor T' (hatIdxOfFin j))) := by
        rw [Qproj_eq_finProdLeft F T']                  -- `Q̂_{ε'}` の定義（冒頭）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (finiteMatrixProduct (r + 1) (fun j => F.projFactor T' (hatIdxOfFin j))
              * F.projFactor T (hatIdxOfFin ν)) := by
        rw [matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.projFactor T (hatIdxOfFin ν))
          (fun j => F.projFactor T' (hatIdxOfFin j))
          (fun j => F.projFactor_comm_factor_step1 hν (hatIdxOfFin j))]
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → R_ν^{(ε(ν))}`、`A_j → R_j^{(ε'(j))}`）。前提は直前の可換性
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * ((finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T' (hatIdxOfFin j))
              * F.projFactor T' (hatIdxOfFin ν)) * F.projFactor T (hatIdxOfFin ν)) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T' (hatIdxOfFin j))
          (hstep0 T')]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε'(j))}`）。
                                                        -- 前提は Step 0 の可換性（`μ → j`、`e' → ε'(ν)`、`e → ε'(j)`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T' (hatIdxOfFin j))
              * (F.projFactor T' (hatIdxOfFin ν) * F.projFactor T (hatIdxOfFin ν))) := by
        rw [mat_mult_associative_tensorPow]                           -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T' (hatIdxOfFin j)) * 0) := by
        rw [F.projFactor_mul_projFactor_eq_zero_step1 (fun h => hν h.symm)]
                                                        -- `(ε'(ν), ε(ν))` の場合分けで Step 0 の積が零（`μ → ν`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j)) * 0 := by
        rw [zero_matrix_is_right_zero_tensorPow]           -- `zero_matrix_is_right_zero_of_mat_mult`
    _ = 0 := zero_matrix_is_right_zero_tensorPow _         -- `zero_matrix_is_right_zero_of_mat_mult`

/-- **本文 (1) 前半**: `ε ≠ ε'` なら `Q̂_ε Q̂_{ε'} = 0`。
人手の冒頭「`ε ≠ ε'` なら、ある `ν ∈ 𝓜̂` で `ε(ν) ≠ ε'(ν)`」の後、人手の範囲 `M_col ≥ 2`（`M = r + 2`）では
Step 1 の鎖 `Qproj_mul_Qproj_of_ne_step1` で示す。`M = 0, 1` は `M_col ≥ 2` に反する。 -/
theorem Qproj_mul_Qproj_of_ne {T T' : Finset (HatIdx M)} (h : T ≠ T') :
    F.Qproj T * F.Qproj T' = 0 := by
  obtain ⟨μ, hμ⟩ : ∃ μ : HatIdx M, ¬(μ ∈ T ↔ μ ∈ T') := by
    by_contra hc
    push Not at hc
    exact h (Finset.ext fun μ => hc μ)                 -- `ε ≠ ε'` なら、ある `ν` で `ε(ν) ≠ ε'(ν)`
  match M, F, T, T', μ, hμ with
  | 0, F, _, _, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | 1, F, _, _, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 2, F, T, T', μ, hμ =>
    obtain ⟨ν, rfl⟩ := hatIdxOfFin_surjective μ      -- 人手の `ν = finIndexToZZ M j`
    exact Qproj_mul_Qproj_of_ne_step1 F ν hμ

/-- **本文 `hat_joint_eigenspace_decomposition` (1)**: `ε ≠ ε'` なら `Q̂_εQ̂_{ε'} = O`、`Q̂_εQ̂_ε = Q̂_ε`（Step 1 の二つの鎖
`Qproj_mul_Qproj_of_ne`・`Qproj_mul_self`。`Q̂_ε^2 = Q̂_ε` の形は `Qproj_sq_step1`）。(4) の「`Q̂_ε` は Step 1 より冪等」はこれを引く。 -/
theorem Qproj_mul_Qproj :
    (∀ {T T' : Finset (HatIdx M)}, T ≠ T' → F.Qproj T * F.Qproj T' = 0) ∧
      (∀ T : Finset (HatIdx M), F.Qproj T * F.Qproj T = F.Qproj T) :=
  ⟨fun h => F.Qproj_mul_Qproj_of_ne h, F.Qproj_mul_self⟩

/-! ## 本文 Step 2（(2) の証明）

人手の和 `Σ_{ε∈{0,1}^𝓜̂}` は `def_sum_over_binary_words`（Lean の `binaryWordMatrixSum_tensorPow`）で、語 `ε` の成分 `ε(finIndexToZZ M j)` が Lean の `ε j : Fin 2` である。
Lean の `Qproj` は `𝓜̂` の部分集合 `T`（`ε(μ) = 1` となる `μ` の集合）で添字付けるので、語 `ε` を部分集合 `finsetOfBinWord ε` へ送る。
人手の `R_μ^{(e)}`（`R_μ^{(1)} := n̂_μ`、`R_μ^{(0)} := I - n̂_μ`）は `rFactor μ e` である。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- 人手の `R_μ^{(e)}`（証明の冒頭）: `R_μ^{(1)} := n̂_μ`、`R_μ^{(0)} := I - n̂_μ`。 -/
noncomputable def rFactor (μ : HatIdx M) (e : Fin 2) : TensorPow M :=
  if e = 1 then F.nOp μ else 1 - F.nOp μ

/-- 人手の語 `ε ∈ {0,1}^𝓜̂`（`ε(finIndexToZZ M j) = ε j`）に、`ε(μ) = 1` となる `μ` の集合を対応させる（Lean の `Qproj` の添字）。 -/
def finsetOfBinWord (ε : Fin M → Fin 2) : Finset (HatIdx M) :=
  (Finset.univ.filter fun j => ε j = 1).image hatIdxOfFin

theorem hatIdxOfFin_mem_finsetOfBinWord (ε : Fin M → Fin 2) (j : Fin M) :
    hatIdxOfFin j ∈ finsetOfBinWord ε ↔ ε j = 1 := by
  simp [finsetOfBinWord, hatIdxOfFin_injective.eq_iff]

theorem finsetOfBinWord_bijective : Function.Bijective (finsetOfBinWord (M := M)) := by
  constructor
  · intro ε ε' h
    funext j
    have hj : ε j = 1 ↔ ε' j = 1 := by
      rw [← hatIdxOfFin_mem_finsetOfBinWord, ← hatIdxOfFin_mem_finsetOfBinWord, h]
    generalize ε j = a at hj
    generalize ε' j = b at hj
    fin_cases a <;> fin_cases b <;> simp_all
  · intro T
    refine ⟨fun j => if hatIdxOfFin j ∈ T then 1 else 0, ?_⟩
    ext μ
    obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective μ
    rw [hatIdxOfFin_mem_finsetOfBinWord]
    by_cases hj : hatIdxOfFin j ∈ T <;> simp [hj]

/-- `Q̂_ε` の因子 `R_μ^{(ε(μ))}`（`μ = finIndexToZZ M j`）: Lean の `F.projFactor (finsetOfBinWord ε) (hatIdxOfFin j)` は `rFactor (hatIdxOfFin j) (ε j)` である。 -/
theorem projFactor_finsetOfBinWord (ε : Fin M → Fin 2) (j : Fin M) :
    F.projFactor (finsetOfBinWord ε) (hatIdxOfFin j) = F.rFactor (hatIdxOfFin j) (ε j) := by
  by_cases h : ε j = 1
  · rw [F.projFactor_of_mem ((hatIdxOfFin_mem_finsetOfBinWord ε j).2 h), rFactor, if_pos h]
  · rw [F.projFactor_of_notMem (fun hm => h ((hatIdxOfFin_mem_finsetOfBinWord ε j).1 hm)), rFactor, if_neg h]

/-! ## 本文の証明の冒頭: `Q̂_ε` を左から掛ける積で書く

人手は `Q̂_ε`（主張の定義）を `∏_{μ=1}^{M_col} R_μ^{(ε_μ)}`（`def_finite_product_of_matrices` の左から掛ける積）へ開く 2 行の鎖を置く。
人手の写像 `ε : 𝓜̂ → {0,1}` は Lean の語 `ε : Fin M → Fin 2`（`ε(finIndexToZZ M j) = ε j`）で、`Qproj` の添字は `finsetOfBinWord ε` である。 -/

/-- **本文の証明の冒頭**の 2 行の鎖 `Q̂_ε = ∏_{μ=1}^{M_col}(ε_μn̂_μ + (1 − ε_μ)(I − n̂_μ)) = ∏_{μ=1}^{M_col} R_μ^{(ε_μ)}`（人手の `M_col` が Lean の `r + 1`）。
冒頭の 2 行を `Qproj_eq_finProdLeft` の 1 段で運ぶ。2 段目は、Lean の因子
`projFactor`（`ν ∈ T` なら `n̂_ν`、そうでなければ `I − n̂_ν`）を語の添字の `R_μ^{(ε(μ))}`（`rFactor`）へ書き換える段で、人手の行ではない。 -/
theorem Qproj_eq_finProdLeft_rFactor {r : ℕ} (F : HatFermiSetup (r + 1)) (ε : Fin (r + 1) → Fin 2) :
    F.Qproj (finsetOfBinWord ε) = finiteMatrixProduct r (fun j => F.rFactor (hatIdxOfFin j) (ε j)) :=
  calc F.Qproj (finsetOfBinWord ε)
      = finiteMatrixProduct r (fun j => F.projFactor (finsetOfBinWord ε) (hatIdxOfFin j)) :=
        Qproj_eq_finProdLeft F _                        -- `Q̂_ε` の定義（主張）と直前の二つの場合
    _ = finiteMatrixProduct r (fun j => F.rFactor (hatIdxOfFin j) (ε j)) :=
        congrArg (finiteMatrixProduct r) (funext fun j => F.projFactor_finsetOfBinWord ε j)
                                                        -- Lean の因子を `R_μ^{(ε(μ))}` へ書き換える（人手の行ではない）

/-- **本文 Step 0** の和が単位行列であること（`R_μ^{(1)} + R_μ^{(0)} = I`）の 2 行の鎖を、定義の行まで含めて `rFactor` で書いたもの
（`nOp_add_one_sub_nOp` は定義の行を除いた 1 段）。 -/
theorem rFactor_one_add_rFactor_zero (μ : HatIdx M) : F.rFactor μ 1 + F.rFactor μ 0 = 1 :=
  calc F.rFactor μ 1 + F.rFactor μ 0
      = F.nOp μ + (1 - F.nOp μ) := rfl                  -- `R_μ^{(1)}`・`R_μ^{(0)}` の定義（冒頭）
    _ = 1 := F.nOp_add_one_sub_nOp μ                    -- `matrix_plus_difference_cancels`（`A → n̂_μ`、`B → I`）

/-- **本文 Step 2** の鎖（4 行）: `Σ_ε Q̂_ε = Σ_ε ∏R_μ^{(ε(μ))} = ∏(R_μ^{(1)} + R_μ^{(0)}) = ∏I = I`。
人手の `M_col` が Lean の `r + 1`（人手の `M_col ≥ 2` を含む。`expansion_of_finite_product_of_two_term_sums` は因子が 1 つ以上の積について述べる）、
人手の和 `Σ_{ε∈{0,1}^𝓜̂}` が `binaryWordMatrixSum_tensorPow r`（`def_sum_over_binary_words`）である。 -/
theorem sum_Qproj_step2 {r : ℕ} (F : HatFermiSetup (r + 1)) :
    binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) = 1 :=
  calc binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε))
      = binaryWordMatrixSum_tensorPow r (fun ε => finiteMatrixProduct r (fun j => F.rFactor (hatIdxOfFin j) (ε j))) := by
        congr 1; funext ε
        exact Qproj_eq_finProdLeft_rFactor F ε          -- `Q̂_ε` の定義（冒頭）
    _ = finiteMatrixProduct r (fun j => F.rFactor (hatIdxOfFin j) 1 + F.rFactor (hatIdxOfFin j) 0) :=
        (tensorPow_expansion_of_finite_product_of_two_term_sums r (fun j e => F.rFactor (hatIdxOfFin j) e)).symm
                                                        -- `expansion_of_finite_product_of_two_term_sums`
                                                        -- （`n → 2^{M_col}`、`r → M_col`、`A_j^{(e)} → R_j^{(e)}`）を右辺から左辺へ
                                                        -- （人手の `R_μ^{(e)}`（`μ = finIndexToZZ M j`）が `rFactor (hatIdxOfFin j) e`）
    _ = finiteMatrixProduct r (fun _ => (1 : TensorPow (r + 1))) :=
        congrArg (finiteMatrixProduct r) (funext fun j => F.rFactor_one_add_rFactor_zero (hatIdxOfFin j))
                                                        -- Step 0 の和が単位行列であることを各因子へ同時に適用
    _ = 1 := tensorPow_finite_product_of_identity_matrices r
                                                        -- `finite_product_of_identity_matrices`（`r → M_col`）

/-- Lean の `sum_Qproj` の和（`𝓜̂` の部分集合の上の `Finset.sum`）は、人手の和 `Σ_{ε∈{0,1}^𝓜̂}`（`binaryWordMatrixSum_tensorPow`）に等しい。
人手の証明の行ではなく、Lean の二つの和をつなぐ等式である。語から部分集合への全単射 `finsetOfBinWord` で添字を付け替え、
`binaryWordMatrixSum_tensorPow_eq_sum` で二つの和をつなぐ。 -/
theorem sum_Qproj_eq_binWordSum {r : ℕ} (F : HatFermiSetup (r + 1)) :
    ∑ T : Finset (HatIdx (r + 1)), F.Qproj T = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) :=
  calc ∑ T : Finset (HatIdx (r + 1)), F.Qproj T
      = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε) :=
        (Fintype.sum_bijective finsetOfBinWord finsetOfBinWord_bijective _ _ (fun _ => rfl)).symm
                                                        -- 語から部分集合への全単射で添字を付け替える
    _ = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) :=
        (binaryWordMatrixSum_tensorPow_eq_sum r _).symm

/-- **本文 (2)**: `∑_ε Q̂_ε = I`。
人手の範囲 `M_col ≥ 2`（`M = r + 1` に含まれる）では、和を人手の `Σ_{ε∈{0,1}^𝓜̂}` へ付け替えて Step 2 の鎖 `sum_Qproj_step2` で示す。
`M = 0` は `M_col ≥ 2` に反する。 -/
theorem sum_Qproj : ∑ T : Finset (HatIdx M), F.Qproj T = 1 := by
  match M, F with
  | 0, F => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 1, F =>
    calc ∑ T : Finset (HatIdx (r + 1)), F.Qproj T
        = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) := sum_Qproj_eq_binWordSum F
                                                        -- Lean の和を人手の和へ付け替える
      _ = 1 := sum_Qproj_step2 F                        -- Step 2 の鎖

/-! ## 本文 Step 3（(3) の証明）

人手の `ν ∈ 𝓜̂` を固定する。人手の `R_μ^{(ε(μ))}` は `F.projFactor T μ`、`ε(ν) = 1`（`ε(ν) = 0`）は `ν ∈ T`（`ν ∉ T`）である。
人手の「最初の三つの場合」（`n̂_ν R_μ^{(ε(μ))} = R_μ^{(ε(μ))} n̂_ν`）を `nOp_mul_projFactor_comm_step3`、「直前の二つの場合」
（`n̂_ν R_ν^{(1)} = R_ν^{(1)}`・`n̂_ν R_ν^{(0)} = 0`）を `nOp_mul_projFactor_of_mem`・`nOp_mul_projFactor_of_not_mem`、主張の左辺から始める鎖を
`nOp_mul_Qproj_common_step3`・`nOp_mul_Qproj_of_mem_step3`・`nOp_mul_Qproj_of_not_mem_step3`、右から掛けた側の鎖を
`Qproj_mul_nOp_eq_nOp_mul_Qproj_step3` に置く。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **本文 Step 3** の最初の三つの場合: `n̂_ν R_μ^{(ε(μ))} = R_μ^{(ε(μ))} n̂_ν`（`μ ∈ 𝓜̂`）。
`μ ≠ ν` の場合の人手の `R_ν^{(1)}` は、Step 0 の可換性 `projFactor_mul_comm_step0` の `e'` を `ν ∈ T'` で表すので、
`T' → 𝓜̂` 全体（`ν ∈ 𝓜̂`、すなわち `e' → 1`）の `F.projFactor Finset.univ ν` と書く。
`μ = ν` の二つの場合は、人手が場合を分ける段落で `R_ν^{(ε(ν))}` を `R_ν^{(1)}`（`R_ν^{(0)}`）にしてから鎖を始めるので、
Lean の 1 段目と最後の段はその置き換えと定義の行を合わせて運ぶ。 -/
theorem nOp_mul_projFactor_comm_step3 (ν μ : HatIdx M) (T : Finset (HatIdx M)) :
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

/-- **本文 Step 3** の主張の左辺から、`ε(ν)` の値によらない部分を進める鎖（5 行）:
`n̂_ν Q̂_ε = ⋯ = (∏_{μ≠ν} R_μ^{(ε(μ))})(n̂_ν R_ν^{(ε(ν))})`。
人手の `M_col` が Lean の `r + 2`（人手の `M_col ≥ 2`。`moving_one_factor_of_finite_product_to_the_end` は因子が 2 つ以上の積について述べる）、
人手の `ν ∈ 𝓜̂` が `hatIdxOfFin ν`（`ν : Fin (r + 2)`）、人手の `R_j^{(ε(j))}` が `F.projFactor T (hatIdxOfFin j)`、
人手の `∏_{μ=1, μ≠ν}^{M_col} R_μ^{(ε(μ))}` が `finiteMatrixProductOmitting_tensorPow r ν`（`def_finite_product_of_matrices_omitting_one_index`）である。
`mat_mult_associative` の行は、`Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を 1 回使う（Step 1 の `ε ≠ ε'` の鎖と同じ扱い）。 -/
theorem nOp_mul_Qproj_common_step3 {r : ℕ} (F : HatFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (HatIdx (r + 2))) :
    F.nOp (hatIdxOfFin ν) * F.Qproj T
      = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (F.nOp (hatIdxOfFin ν) * F.projFactor T (hatIdxOfFin ν)) :=
  have hstep0 : ∀ j : Fin (r + 2), ν < j →
      F.projFactor T (hatIdxOfFin ν) * F.projFactor T (hatIdxOfFin j)
        = F.projFactor T (hatIdxOfFin j) * F.projFactor T (hatIdxOfFin ν) :=
    fun j hj => F.projFactor_mul_comm_step0 (hatIdxOfFin_injective.ne hj.ne') T T
  calc F.nOp (hatIdxOfFin ν) * F.Qproj T
      = F.nOp (hatIdxOfFin ν)
          * finiteMatrixProduct (r + 1) (fun j => F.projFactor T (hatIdxOfFin j)) := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̂_ε` の定義（冒頭）
    _ = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (hatIdxOfFin j))
          * F.nOp (hatIdxOfFin ν) :=
        matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.nOp (hatIdxOfFin ν))
          (fun j => F.projFactor T (hatIdxOfFin j))
          (fun j => F.nOp_mul_projFactor_comm_step3 (hatIdxOfFin ν) (hatIdxOfFin j) T)
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → n̂_ν`、`A_j → R_j^{(ε(j))}`）。前提は最初の三つの場合
    _ = (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * F.projFactor T (hatIdxOfFin ν)) * F.nOp (hatIdxOfFin ν) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j)) hstep0]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε(j))}`）。
                                                        -- 前提は Step 0 の可換性（`μ → j`、`e' → ε(ν)`、`e → ε(j)`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (F.projFactor T (hatIdxOfFin ν) * F.nOp (hatIdxOfFin ν)) :=
        mat_mult_associative_tensorPow _ _ _                          -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (F.nOp (hatIdxOfFin ν) * F.projFactor T (hatIdxOfFin ν)) :=
        congrArg (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j)) * ·)
          (F.nOp_mul_projFactor_comm_step3 (hatIdxOfFin ν) (hatIdxOfFin ν) T).symm
                                                        -- 最初の三つの場合のうち `μ = ν` の二つを右辺から左辺へ

/-- **本文 Step 3** の両場合をまとめた鎖: `n̂_ν Q̂_ε = ε_ν Q̂_ε`。
`n̂_ν R_ν^{(ε_ν)} = ε_ν R_ν^{(ε_ν)}` は直前の二つの場合から得る。 -/
theorem nOp_mul_Qproj_scalar_step3 {r : ℕ} (F : HatFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (HatIdx (r + 2))) :
    F.nOp (hatIdxOfFin ν) * F.Qproj T = epsC T (hatIdxOfFin ν) • F.Qproj T :=
  have hstep0 : ∀ j : Fin (r + 2), ν < j →
      F.projFactor T (hatIdxOfFin ν) * F.projFactor T (hatIdxOfFin j)
        = F.projFactor T (hatIdxOfFin j) * F.projFactor T (hatIdxOfFin ν) :=
    fun j hj => F.projFactor_mul_comm_step0 (hatIdxOfFin_injective.ne hj.ne') T T
  calc F.nOp (hatIdxOfFin ν) * F.Qproj T
      = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (F.nOp (hatIdxOfFin ν) * F.projFactor T (hatIdxOfFin ν)) :=
        nOp_mul_Qproj_common_step3 F ν T                -- 直前の鎖
    _ = finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
          * (epsC T (hatIdxOfFin ν) • F.projFactor T (hatIdxOfFin ν)) := by
        congr 1
        by_cases hν : hatIdxOfFin ν ∈ T
        · rw [epsC_of_mem hν, one_smul_tensorPow, F.nOp_mul_projFactor_of_mem hν]
        · rw [epsC_of_notMem hν, zero_smul_tensorPow, F.nOp_mul_projFactor_of_not_mem hν]
                                                        -- 直前の二つの場合
    _ = epsC T (hatIdxOfFin ν) •
          (finiteMatrixProductOmitting_tensorPow r ν (fun j => F.projFactor T (hatIdxOfFin j))
            * F.projFactor T (hatIdxOfFin ν)) :=
        mul_smul_matrix_tensorPow _ _ _                 -- `scalar_multiple_factors_out_of_right_factor`
    _ = epsC T (hatIdxOfFin ν) •
          finiteMatrixProduct (r + 1) (fun j => F.projFactor T (hatIdxOfFin j)) := by
        rw [(moving_one_factor_of_finite_product_to_the_end_tensorPow r ν
          (fun j => F.projFactor T (hatIdxOfFin j)) hstep0).symm]
                                                        -- `moving_one_factor_of_finite_product_to_the_end` を右辺から左辺へ
    _ = epsC T (hatIdxOfFin ν) • F.Qproj T := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̂_ε` の定義（冒頭）

/-- **本文 Step 3** の右から掛けた側の鎖（3 行）: `Q̂_ε n̂_ν = n̂_ν Q̂_ε`（`M_col = r + 2`）。 -/
theorem Qproj_mul_nOp_eq_nOp_mul_Qproj_step3 {r : ℕ} (F : HatFermiSetup (r + 2)) (ν : Fin (r + 2))
    (T : Finset (HatIdx (r + 2))) :
    F.Qproj T * F.nOp (hatIdxOfFin ν) = F.nOp (hatIdxOfFin ν) * F.Qproj T :=
  calc F.Qproj T * F.nOp (hatIdxOfFin ν)
      = finiteMatrixProduct (r + 1) (fun j => F.projFactor T (hatIdxOfFin j))
          * F.nOp (hatIdxOfFin ν) := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̂_ε` の定義（冒頭）
    _ = F.nOp (hatIdxOfFin ν)
          * finiteMatrixProduct (r + 1) (fun j => F.projFactor T (hatIdxOfFin j)) :=
        (matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.nOp (hatIdxOfFin ν))
          (fun j => F.projFactor T (hatIdxOfFin j))
          (fun j => F.nOp_mul_projFactor_comm_step3 (hatIdxOfFin ν) (hatIdxOfFin j) T)).symm
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → n̂_ν`、`A_j → R_j^{(ε(j))}`）を右辺から左辺へ。前提は最初の三つの場合
    _ = F.nOp (hatIdxOfFin ν) * F.Qproj T := by
        rw [Qproj_eq_finProdLeft F T]                   -- `Q̂_ε` の定義（冒頭）

/-- **本文 (3)** の `ε(ν) = 1` の場合の `n̂_ν Q̂_ε = Q̂_ε`（人手の `ε(ν) = 1` は Lean の `ν ∈ T`）。
人手の範囲 `M_col ≥ 2`（`M = r + 2`）では Step 3 のスカラーの鎖に `ε(ν) = 1` を代入する（人手の `ν` は `hatIdxOfFin` の像）。
`M = 0, 1` は `M_col ≥ 2` に反する。 -/
theorem nOp_mul_Qproj_of_mem {ν : HatIdx M} {T : Finset (HatIdx M)} (hν : ν ∈ T) :
    F.nOp ν * F.Qproj T = F.Qproj T := by
  match M, F, ν, T, hν with
  | 0, F, _, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | 1, F, _, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 2, F, ν, T, hν =>
    obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    rw [nOp_mul_Qproj_scalar_step3 F j T, epsC_of_mem hν, one_smul_tensorPow]

/-- **本文 (3)** の `ε(ν) = 0` の場合の `n̂_ν Q̂_ε = O`（人手の `ε(ν) = 0` は Lean の `ν ∉ T`）。
人手の範囲 `M_col ≥ 2` では Step 3 のスカラーの鎖に `ε(ν) = 0` を代入する。`M = 0, 1` は `M_col ≥ 2` に反する。 -/
theorem nOp_mul_Qproj_of_not_mem {ν : HatIdx M} {T : Finset (HatIdx M)} (hν : ν ∉ T) :
    F.nOp ν * F.Qproj T = 0 := by
  match M, F, ν, T, hν with
  | 0, F, _, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | 1, F, _, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 2, F, ν, T, hν =>
    obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    rw [nOp_mul_Qproj_scalar_step3 F j T, epsC_of_notMem hν, zero_smul_tensorPow]

/-- **本文 (3)** の `n̂_ν Q̂_ε = Q̂_ε n̂_ν`。
人手の範囲 `M_col ≥ 2`（`M = r + 2`）では Step 3 の右から掛けた側の鎖 `Qproj_mul_nOp_eq_nOp_mul_Qproj_step3` を右辺から左辺へ使う。
`M = 0, 1` は `M_col ≥ 2` に反する。 -/
theorem commute_nOp_Qproj (ν : HatIdx M) (T : Finset (HatIdx M)) :
    Commute (F.nOp ν) (F.Qproj T) := by
  match M, F, ν, T with
  | 0, F, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | 1, F, _, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 2, F, ν, T =>
    obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective ν       -- 人手の `ν = finIndexToZZ M j`
    exact (Qproj_mul_nOp_eq_nOp_mul_Qproj_step3 F j T).symm
                                                        -- 右から掛けた側の鎖を右辺から左辺へ

/-- **本文 (3)** の `ε(ν) = 1` の場合の `Q̂_ε n̂_ν = Q̂_ε`。`n̂_ν Q̂_ε = Q̂_ε n̂_ν`（`commute_nOp_Qproj`）に `nOp_mul_Qproj_of_mem` を続ける。 -/
theorem Qproj_mul_nOp_of_mem {ν : HatIdx M} {T : Finset (HatIdx M)} (hν : ν ∈ T) :
    F.Qproj T * F.nOp ν = F.Qproj T := by
  rw [← (F.commute_nOp_Qproj ν T).eq, F.nOp_mul_Qproj_of_mem hν]

/-- **本文 (3)** の `ε(ν) = 0` の場合の `Q̂_ε n̂_ν = O`。`n̂_ν Q̂_ε = Q̂_ε n̂_ν`（`commute_nOp_Qproj`）に `nOp_mul_Qproj_of_not_mem` を続ける。 -/
theorem Qproj_mul_nOp_of_not_mem {ν : HatIdx M} {T : Finset (HatIdx M)} (hν : ν ∉ T) :
    F.Qproj T * F.nOp ν = 0 := by
  rw [← (F.commute_nOp_Qproj ν T).eq, F.nOp_mul_Qproj_of_not_mem hν]

/-! ## トレースと次元（本文 (4)） -/

/-- **本文 Step 4** の鎖（3 行）: `tr(Q̂_ε) = 2^{M_col−M_col} = 2^0 = 1`。
1 行目は `trace_of_hat_number_operator_product` の具体版のうち人手の帰納法と 1 対 1 の `trace_projFactor_finProdLeft` を、`k → M_col`、
`(μ_1, …, μ_{M_col}) → (1, …, M_col)`（Lean の `μ → hatIdxOfFin`。単射）、`(e_1, …, e_{M_col}) → (ε(1), …, ε(M_col))`（Lean の `T`）として
適用する行である。`Q̂_ε` は証明の冒頭の `Q̂_ε = ∏_{μ=1}^{M_col} R_μ^{(ε(μ))}`（`Qproj_eq_finProdLeft`）で左から掛ける積に読む。人手の `M_col` が Lean の `r + 1`。
3 行目の `z^0 := 1_ℂ`（`def_power_of_complex_number`、`z → 2`）は、その具体版 `complex_pow_zero_and_succ`（`DefinitionPowerOfComplexNumber.lean`）で受ける。
`M = 0` は `M_col ≥ 2` に反する。 -/
theorem trace_Qproj_step4 (T : Finset (HatIdx M)) : (F.Qproj T).trace = 1 := by
  match M, F, T with
  | 0, F, _ => exact absurd F.hM (by omega)                        -- `M_col ≥ 2`（`HatFermiSetup.hM`）
  | r + 1, F, T =>
    calc (F.Qproj T).trace
        = (2 : ℂ) ^ ((r + 1) - (r + 1)) := by
          rw [Qproj_eq_finProdLeft F T]
          exact (F.trace_of_hat_number_operator_product T).1 r hatIdxOfFin hatIdxOfFin_injective
                                                        -- `trace_of_hat_number_operator_product`（上の適用）
      _ = (2 : ℂ) ^ 0 := by rw [Nat.sub_self]           -- `M_col − M_col = 0`
      _ = 1 := (complex_pow_zero_and_succ (2 : ℂ)).1                         -- `def_power_of_complex_number` の `z^0 := 1_ℂ`（`z → 2`）

/-- **本文 (4)**: `tr(Q̂_ε) = 1`。Step 4 の鎖 `trace_Qproj_step4` で示す。 -/
theorem trace_Qproj (T : Finset (HatIdx M)) : (F.Qproj T).trace = 1 :=
  F.trace_Qproj_step4 T

/-- **本文 (4) 後半**: `dim_ℂ (im Q̂_ε) = 1`。本文の `dim_ℂ` は `matDim`。 -/
theorem finrank_range_Qproj (T : Finset (HatIdx M)) :
    matDim {y : Matrix (Conf M) (Fin 1) ℂ | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
      (image_of_matrix_is_subspace (F.Qproj T)) = 1 := by
  have h := trace_of_idempotent (card_conf_is_at_least_one M) (F.Qproj T)
    ((idempotent_sq_eq_mul_self _).trans ((F.Qproj_mul_Qproj).2 T))  -- `Q̂_ε` は Step 1 の (1) より冪等
  change (F.Qproj T).trace = _ at h
  rw [F.trace_Qproj T] at h
  have hre : ((1 : ℕ) : ℝ) = _ := Nat.cast_one.trans (congrArg Complex.re h)
  exact (Nat.cast_injective hre).symm

/-- **本文 `hat_joint_eigenspace_decomposition`**（主の宣言）: (1) `ε ≠ ε'` なら `Q̂_εQ̂_{ε'} = O`、`Q̂_εQ̂_ε = Q̂_ε`、
(2) `Σ_ε Q̂_ε = I`、(3) `n̂_νQ̂_ε = Q̂_εn̂_ν = ε_νQ̂_ε`（`ε_ν = 1` なら `Q̂_ε`、`ε_ν = 0` なら `O`）、
(4) `tr(Q̂_ε) = 1`・`dim_ℂ im Q̂_ε = 1`。 -/
theorem hat_joint_eigenspace_decomposition :
    ((∀ {T T' : Finset (HatIdx M)}, T ≠ T' → F.Qproj T * F.Qproj T' = 0) ∧
      (∀ T : Finset (HatIdx M), F.Qproj T * F.Qproj T = F.Qproj T)) ∧
    ∑ T : Finset (HatIdx M), F.Qproj T = 1 ∧
    (∀ (ν : HatIdx M) (T : Finset (HatIdx M)),
      F.nOp ν * F.Qproj T = F.Qproj T * F.nOp ν ∧
        (ν ∈ T → F.nOp ν * F.Qproj T = F.Qproj T) ∧ (ν ∉ T → F.nOp ν * F.Qproj T = 0)) ∧
    (∀ T : Finset (HatIdx M), (F.Qproj T).trace = 1 ∧
      matDim {y : Matrix (Conf M) (Fin 1) ℂ | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
        (image_of_matrix_is_subspace (F.Qproj T)) = 1) :=
  ⟨F.Qproj_mul_Qproj, F.sum_Qproj,
    fun ν T => ⟨(F.commute_nOp_Qproj ν T).eq, F.nOp_mul_Qproj_of_mem, F.nOp_mul_Qproj_of_not_mem⟩,
    fun T => ⟨F.trace_Qproj T, F.finrank_range_Qproj T⟩⟩

end HatFermiSetup

end Ising2D
