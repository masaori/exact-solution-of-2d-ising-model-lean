/-
# `n̂_μ^2 = n̂_μ`（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`hat_number_operator_idempotent`（`minus_sector_claim_hat_number_operator_idempotent`）。

人手の `ψ̂_μ^†` が `F.cre μ`、`ψ̂_{μ̄}` が `F.ann μ`、`n̂_μ = ψ̂_μ^†ψ̂_{μ̄}` が `F.nOp_def` である（`DefinitionHatNumberOperator.lean`）。
人手の証明の末尾のとおり、自己共役の添字（`μ̄ = μ`）でも場合を分けない。鎖は `ψ̂_{μ̄}` と `ψ̂_μ` を別の行列として使わない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatNumberOperator
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- **本文 `hat_number_operator_idempotent` (1)** の第 1 の鎖: `ψ̂_μ^†ψ̂_μ^† + ψ̂_μ^†ψ̂_μ^† = [ψ̂_μ^†, ψ̂_μ^†]_+ = O`。 -/
theorem cre_add_self_eq_zero (i : HatIdx M) : F.cre i * F.cre i + F.cre i * F.cre i = 0 :=
  calc F.cre i * F.cre i + F.cre i * F.cre i
      = matAnticomm (F.cre i) (F.cre i) := rfl     -- `def_matrix_anticommutator` を右辺から左辺へ
    _ = 0 := F.hcc i.1 i.1 (HatIdx.prop' i) (HatIdx.prop' i)
                                                   -- `anticommutator_of_hat_psi` の第 1 式（`ν → μ`）

/-- **本文 `hat_number_operator_idempotent` (1)** の第 1 式: `ψ̂_μ^†ψ̂_μ^† = O`（`matrix_sum_with_itself_zero_implies_zero`）。 -/
theorem cre_sq (i : HatIdx M) : F.cre i * F.cre i = 0 :=
  eq_zero_of_add_self_eq_zero_tensorPow _ (F.cre_add_self_eq_zero i)

/-- **本文 `hat_number_operator_idempotent` (1)** の第 2 の鎖: `ψ̂_{μ̄}ψ̂_{μ̄} + ψ̂_{μ̄}ψ̂_{μ̄} = [ψ̂_{μ̄}, ψ̂_{μ̄}]_+ = O`。
`μ̄ ∈ 𝓜̂` は `def_hat_index_set` の共役添字の閉性（`HatIdx.prop'` を `hatConjIdx M i` に使う）。 -/
theorem ann_add_self_eq_zero (i : HatIdx M) : F.ann i * F.ann i + F.ann i * F.ann i = 0 :=
  calc F.ann i * F.ann i + F.ann i * F.ann i
      = matAnticomm (F.ann i) (F.ann i) := rfl     -- `def_matrix_anticommutator` を右辺から左辺へ
    _ = 0 := F.haa _ _ (HatIdx.prop' (hatConjIdx M i)) (HatIdx.prop' (hatConjIdx M i))
                                                   -- `anticommutator_of_hat_psi` の第 3 式（`μ, ν → μ̄`）

/-- **本文 `hat_number_operator_idempotent` (1)** の第 2 式: `ψ̂_{μ̄}ψ̂_{μ̄} = O`（`matrix_sum_with_itself_zero_implies_zero`）。 -/
theorem ann_sq (i : HatIdx M) : F.ann i * F.ann i = 0 :=
  eq_zero_of_add_self_eq_zero_tensorPow _ (F.ann_add_self_eq_zero i)

/-- **本文 `hat_number_operator_idempotent` (2)** の第 1 の鎖（4 行）:
`ψ̂_μ^†ψ̂_{μ̄} + ψ̂_{μ̄}ψ̂_μ^† = [ψ̂_μ^†, ψ̂_{μ̄}]_+ = δ_{μ̄,μ̄} I = 1_ℂ I = I`。 -/
theorem cre_ann_add_ann_cre_eq_one (i : HatIdx M) : F.cre i * F.ann i + F.ann i * F.cre i = 1 :=
  calc F.cre i * F.ann i + F.ann i * F.cre i
      = matAnticomm (F.cre i) (F.ann i) := rfl              -- `def_matrix_anticommutator` を右辺から左辺へ
    _ = (if (hatConjIdx M i).1 = integerMomentumConjugateIndex M i.1 then (1 : ℂ) else 0) • (1 : TensorPow M) :=
        F.hca i.1 (hatConjIdx M i).1 (HatIdx.prop' i) (HatIdx.prop' (hatConjIdx M i))
                                                            -- `anticommutator_of_hat_psi` の第 2 式（`ν → μ̄`）
    _ = (1 : ℂ) • (1 : TensorPow M) := by rw [if_pos (hatConjIdx_val i)]
                                                            -- `def_kronecker_delta` の `i = j` の場合（`i, j → μ̄`）
    _ = 1 := one_smul_tensorPow _                           -- `scalar_multiple_by_one`（`A → I`）

/-- **本文 `hat_number_operator_idempotent` (2)**: `ψ̂_{μ̄} ψ̂_μ^† = I - n̂_μ`。人手の 2 行の鎖と 1 対 1。 -/
theorem ann_mul_cre (i : HatIdx M) : F.ann i * F.cre i = 1 - F.nOp i :=
  calc F.ann i * F.cre i
      = 1 - F.cre i * F.ann i := eq_sub_of_add_eq_tensorPow _ _ _ (F.cre_ann_add_ann_cre_eq_one i)
                                                            -- `matrix_summand_from_sum_equation` と直前の鎖
    _ = 1 - F.nOp i := rfl                                  -- `n̂_μ` の定義（`def_hat_number_operator`）

/-- **本文 `hat_number_operator_idempotent` (3)** の鎖のうち、`n̂_μn̂_μ` から `n̂_μ` までの 19 行と 1 対 1 に書く。
冪を積へ運ぶ先頭の 4 行は `nOp_sq`。 -/
theorem nOp_mul_self (i : HatIdx M) : F.nOp i * F.nOp i = F.nOp i :=
  calc F.nOp i * F.nOp i
      = (F.cre i * F.ann i) * (F.cre i * F.ann i) := rfl
                                                        -- `n̂_μ` の定義（`def_hat_number_operator`）
    _ = F.cre i * (F.ann i * (F.cre i * F.ann i)) := mat_mult_associative_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = F.cre i * ((F.ann i * F.cre i) * F.ann i) := by
          rw [mat_mult_associative_tensorPow (F.ann i) (F.cre i) (F.ann i)]
                                                        -- `mat_mult_associative` を右辺から左辺へ
    _ = F.cre i * ((1 - F.nOp i) * F.ann i) := by rw [F.ann_mul_cre i]
                                                        -- (2)
    _ = F.cre i * ((1 + (-F.nOp i)) * F.ann i) := by rw [sub_eq_add_neg_tensorPow]
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = F.cre i * (1 * F.ann i + (-F.nOp i) * F.ann i) := by rw [add_mul_matrix_tensorPow]
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = F.cre i * (F.ann i + (-F.nOp i) * F.ann i) := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = F.cre i * (F.ann i + (-(F.nOp i * F.ann i))) := by rw [neg_mul_matrix_tensorPow]
                                                        -- `negation_factors_out_of_left_factor`
    _ = F.cre i * F.ann i + F.cre i * (-(F.nOp i * F.ann i)) := mul_add_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = F.cre i * F.ann i + (-(F.cre i * (F.nOp i * F.ann i))) := by rw [mul_neg_matrix_tensorPow]
                                                        -- `negation_factors_out_of_right_factor`
    _ = F.cre i * F.ann i - F.cre i * (F.nOp i * F.ann i) := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = F.nOp i - F.cre i * (F.nOp i * F.ann i) := rfl
                                                        -- `n̂_μ` の定義
    _ = F.nOp i - F.cre i * ((F.cre i * F.ann i) * F.ann i) := rfl
                                                        -- `n̂_μ` の定義
    _ = F.nOp i - F.cre i * (F.cre i * (F.ann i * F.ann i)) := by
          rw [mat_mult_associative_tensorPow (F.cre i) (F.ann i) (F.ann i)]
                                                        -- `mat_mult_associative`
    _ = F.nOp i - (F.cre i * F.cre i) * (F.ann i * F.ann i) := by
          rw [← mat_mult_associative_tensorPow (F.cre i) (F.cre i) (F.ann i * F.ann i)]
                                                        -- `mat_mult_associative` を右辺から左辺へ
    _ = F.nOp i - 0 * (F.ann i * F.ann i) := by rw [F.cre_sq i]
                                                        -- (1) の第 1 式
    _ = F.nOp i - 0 * 0 := by rw [F.ann_sq i]           -- (1) の第 2 式
    _ = F.nOp i - 0 := by rw [zero_matrix_mul_tensorPow]
                                                        -- `zero_matrix_is_left_zero_of_mat_mult`（`B → O`）
    _ = F.nOp i := matrix_sub_zero_matrix_tensorPow _   -- `matrix_minus_zero_matrix`

/-- **本文 `hat_number_operator_idempotent` (3)**: `n̂_μ^2 = n̂_μ`。人手の鎖の先頭の 4 行（`def_exp` (1) の冪を積へ運ぶ）と、
続く `nOp_mul_self` の 19 行。 -/
theorem nOp_sq (i : HatIdx M) : F.nOp i ^ 2 = F.nOp i :=
  calc F.nOp i ^ 2
      = F.nOp i ^ 1 * F.nOp i := (tensorPow_pow_zero_and_succ (F.nOp i)).2 1           -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 1`）
    _ = (F.nOp i ^ 0 * F.nOp i) * F.nOp i := by rw [(tensorPow_pow_zero_and_succ (F.nOp i)).2 0]
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 0`）
    _ = (1 * F.nOp i) * F.nOp i := by rw [(tensorPow_pow_zero_and_succ (F.nOp i)).1]     -- `def_exp` (1) の `A^0 := I`
    _ = F.nOp i * F.nOp i := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = F.nOp i := F.nOp_mul_self i                     -- 続く 19 行（`nOp_mul_self`）

/-- **本文 `hat_number_operator_idempotent`**（主の宣言）: (1) `ψ̂_μ^†ψ̂_μ^† = O`・`ψ̂_{μ̄}ψ̂_{μ̄} = O`、
(2) `ψ̂_{μ̄}ψ̂_μ^† = I - n̂_μ`、(3) `n̂_μ^2 = n̂_μ`。 -/
theorem hat_number_operator_idempotent (i : HatIdx M) :
    (F.cre i * F.cre i = 0 ∧ F.ann i * F.ann i = 0) ∧
      F.ann i * F.cre i = 1 - F.nOp i ∧ F.nOp i ^ 2 = F.nOp i :=
  ⟨⟨F.cre_sq i, F.ann_sq i⟩, F.ann_mul_cre i, F.nOp_sq i⟩

end HatFermiSetup

end Ising2D
