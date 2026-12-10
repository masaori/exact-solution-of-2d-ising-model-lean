/-
# `n̂_μ n̂_ν = n̂_ν n̂_μ`（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`hat_number_operators_commute`（`minus_sector_claim_hat_number_operators_commute`）。

人手の `ψ̂_μ^†` が `F.cre μ`、`ψ̂_{μ̄}` が `F.ann μ`、`n̂_μ` が `F.nOp μ` である（`DefinitionHatNumberOperator.lean`）。
人手の Step 1 の `δ_{ν̄,μ̄} = δ_{μ,ν}` は、`def_hat_number_operator` (1) の対合 `μ ↦ μ̄` の単射性（`hatConjIdx_injective`）で示す。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatNumberOperatorIdempotent
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixEqualsNegationIfSumIsZero

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- **本文 `hat_number_operators_commute` Step 1** の対の条件: `μ ≠ ν` なら `ν̄ ≠ μ̄`
（`δ_{ν̄,μ̄} = δ_{μ,ν} = 0`。`ν̄ = μ̄ ⟹ μ = ν` は `def_hat_number_operator` (1) の対合 `μ ↦ μ̄` の単射性）。 -/
theorem conj_val_ne_of_ne {i j : HatIdx M} (hij : i ≠ j) :
    (hatConjIdx M j).1 ≠ integerMomentumConjugateIndex M i.1 := fun h =>
  hij ((hatConjIdx_injective M (Subtype.ext (h.trans (hatConjIdx_val i).symm))).symm)

/-- **本文 `hat_number_operators_commute` Step 1** の第 1 式: `[ψ̂_μ^†, ψ̂_ν^†]_+ = O`。 -/
theorem anticomm_cre_cre_eq_zero (i j : HatIdx M) : matAnticomm (F.cre i) (F.cre j) = 0 :=
  F.hcc i.1 j.1 (HatIdx.prop' i) (HatIdx.prop' j)       -- `anticommutator_of_hat_psi` の第 1 式

/-- **本文 `hat_number_operators_commute` Step 1** の第 2 式（`μ ≠ ν`）: `[ψ̂_μ^†, ψ̂_{ν̄}]_+ = δ_{ν̄,μ̄} I = 0_ℂ I = O`。 -/
theorem anticomm_cre_ann_eq_zero {i j : HatIdx M} (hij : i ≠ j) :
    matAnticomm (F.cre i) (F.ann j) = 0 :=
  calc matAnticomm (F.cre i) (F.ann j)
      = (if (hatConjIdx M j).1 = integerMomentumConjugateIndex M i.1 then (1 : ℂ) else 0) • (1 : TensorPow M) :=
        F.hca i.1 (hatConjIdx M j).1 (HatIdx.prop' i) (HatIdx.prop' (hatConjIdx M j))
                                                        -- `anticommutator_of_hat_psi` の第 2 式（`ν → ν̄`）
    _ = (0 : ℂ) • (1 : TensorPow M) := by rw [if_neg (conj_val_ne_of_ne hij)]
                                                        -- 直前の `δ` の計算 `δ_{ν̄,μ̄} = 0`
    _ = 0 := zero_smul_tensorPow _                      -- `zero_scalar_multiple_is_zero_matrix`（`A → I`）

/-- **本文 `hat_number_operators_commute` Step 1** の第 3 式（`μ ≠ ν`）: 人手の 7 行の鎖
`[ψ̂_{μ̄}, ψ̂_ν^†]_+ = ψ̂_{μ̄}ψ̂_ν^† + ψ̂_ν^†ψ̂_{μ̄} = ψ̂_ν^†ψ̂_{μ̄} + ψ̂_{μ̄}ψ̂_ν^† = [ψ̂_ν^†, ψ̂_{μ̄}]_+
= δ_{μ̄,ν̄} I = δ_{ν̄,μ̄} I = 0_ℂ I = O`。 -/
theorem anticomm_ann_cre_eq_zero {i j : HatIdx M} (hij : i ≠ j) :
    matAnticomm (F.ann i) (F.cre j) = 0 :=
  calc matAnticomm (F.ann i) (F.cre j)
      = F.ann i * F.cre j + F.cre j * F.ann i := rfl    -- `def_matrix_anticommutator`
    _ = F.cre j * F.ann i + F.ann i * F.cre j := add_comm_tensorPow _ _
                                                        -- `matrix_sum_is_commutative`
    _ = matAnticomm (F.cre j) (F.ann i) := rfl          -- `def_matrix_anticommutator` を右辺から左辺へ
    _ = (if (hatConjIdx M i).1 = integerMomentumConjugateIndex M j.1 then (1 : ℂ) else 0) • (1 : TensorPow M) :=
        F.hca j.1 (hatConjIdx M i).1 (HatIdx.prop' j) (HatIdx.prop' (hatConjIdx M i))
                                                        -- `anticommutator_of_hat_psi` の第 2 式（`μ → ν`, `ν → μ̄`）
    _ = (if (hatConjIdx M j).1 = integerMomentumConjugateIndex M i.1 then (1 : ℂ) else 0) • (1 : TensorPow M) := by
        rw [← hatConjIdx_val i, ← hatConjIdx_val j]
        simp only [eq_comm]                             -- `def_kronecker_delta`（`i = j` と `j = i` は同値なので `δ_{i,j} = δ_{j,i}`）
    _ = (0 : ℂ) • (1 : TensorPow M) := by rw [if_neg (conj_val_ne_of_ne hij)]
                                                        -- 直前の `δ` の計算 `δ_{ν̄,μ̄} = 0`
    _ = 0 := zero_smul_tensorPow _                      -- `zero_scalar_multiple_is_zero_matrix`（`A → I`）

/-- **本文 `hat_number_operators_commute` Step 1** の第 4 式: `[ψ̂_{μ̄}, ψ̂_{ν̄}]_+ = O`。 -/
theorem anticomm_ann_ann_eq_zero (i j : HatIdx M) : matAnticomm (F.ann i) (F.ann j) = 0 :=
  F.haa _ _ (HatIdx.prop' (hatConjIdx M i)) (HatIdx.prop' (hatConjIdx M j))
                                                        -- `anticommutator_of_hat_psi` の第 3 式

/-- **本文 `hat_number_operators_commute` Step 1** の結論: `[X, W]_+ = O` なら `XW = -(WX)`。
人手の 2 行の鎖 `XW + WX = [X, W]_+ = O` と、`matrix_equals_negation_if_sum_is_zero`（`X → XW`, `Y → WX`）。 -/
theorem mul_eq_neg_of_anticomm_eq_zero (X W : TensorPow M) (h : matAnticomm X W = 0) :
    X * W = -(W * X) :=
  eq_neg_of_add_eq_zero_tensorPow (X * W) (W * X)
    (calc X * W + W * X
        = matAnticomm X W := rfl                        -- `def_matrix_anticommutator` を右辺から左辺へ
      _ = 0 := h)                                       -- 上の 4 式のうち `[X, W]_+` を左辺に持つ式
                                                        -- 外側: `matrix_equals_negation_if_sum_is_zero`

/-- **本文 `hat_number_operators_commute` Step 2 の鎖**: `X ψ̂_ν^† = -(ψ̂_ν^† X)` と
`X ψ̂_{ν̄} = -(ψ̂_{ν̄} X)`（Step 1）から `X n̂_ν = n̂_ν X`。人手の 10 行と 1 対 1。 -/
theorem mul_nOp_of_anticommute (X : TensorPow M) (j : HatIdx M)
    (hD : X * F.cre j = -(F.cre j * X)) (hP : X * F.ann j = -(F.ann j * X)) :
    X * F.nOp j = F.nOp j * X :=
  calc X * F.nOp j
      = X * (F.cre j * F.ann j) := rfl                  -- `n̂_ν` の定義
    _ = (X * F.cre j) * F.ann j := (mat_mult_associative_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative` を右辺から左辺へ
    _ = (-(F.cre j * X)) * F.ann j := by rw [hD]        -- Step 1 の `Xψ̂_ν^† = -(ψ̂_ν^†X)`
    _ = -((F.cre j * X) * F.ann j) := neg_mul_matrix_tensorPow _ _
                                                        -- `negation_factors_out_of_left_factor`
    _ = -(F.cre j * (X * F.ann j)) := by rw [mat_mult_associative_tensorPow (F.cre j) X (F.ann j)]
                                                        -- `mat_mult_associative`
    _ = -(F.cre j * (-(F.ann j * X))) := by rw [hP]     -- Step 1 の `Xψ̂_{ν̄} = -(ψ̂_{ν̄}X)`
    _ = -(-(F.cre j * (F.ann j * X))) := by rw [mul_neg_matrix_tensorPow]
                                                        -- `negation_factors_out_of_right_factor`
    _ = F.cre j * (F.ann j * X) := neg_neg_tensorPow _  -- `matrix_double_negation`
    _ = (F.cre j * F.ann j) * X := (mat_mult_associative_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative` を右辺から左辺へ
    _ = F.nOp j * X := rfl                              -- `n̂_ν` の定義

/-- **本文 `hat_number_operators_commute` (1)** 第 1 式: `X = ψ̂_μ^†` で Step 2 の鎖を使う。 -/
theorem commute_cre_nOp {i j : HatIdx M} (hij : i ≠ j) :
    F.cre i * F.nOp j = F.nOp j * F.cre i :=
  F.mul_nOp_of_anticommute (F.cre i) j
    (mul_eq_neg_of_anticomm_eq_zero _ _ (F.anticomm_cre_cre_eq_zero i j))
    (mul_eq_neg_of_anticomm_eq_zero _ _ (F.anticomm_cre_ann_eq_zero hij))

/-- **本文 `hat_number_operators_commute` (1)** 第 2 式: `X = ψ̂_{μ̄}` で Step 2 の鎖を使う。 -/
theorem commute_ann_nOp {i j : HatIdx M} (hij : i ≠ j) :
    F.ann i * F.nOp j = F.nOp j * F.ann i :=
  F.mul_nOp_of_anticommute (F.ann i) j
    (mul_eq_neg_of_anticomm_eq_zero _ _ (F.anticomm_ann_cre_eq_zero hij))
    (mul_eq_neg_of_anticomm_eq_zero _ _ (F.anticomm_ann_ann_eq_zero i j))

/-- **本文 `hat_number_operators_commute` (2)** の Step 3 の鎖（`μ ≠ ν`）。人手の 7 行と 1 対 1。 -/
theorem nOp_mul_nOp_of_ne {i j : HatIdx M} (hij : i ≠ j) :
    F.nOp i * F.nOp j = F.nOp j * F.nOp i :=
  calc F.nOp i * F.nOp j
      = (F.cre i * F.ann i) * F.nOp j := rfl            -- `n̂_μ` の定義
    _ = F.cre i * (F.ann i * F.nOp j) := mat_mult_associative_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = F.cre i * (F.nOp j * F.ann i) := by rw [F.commute_ann_nOp hij]
                                                        -- (1) を `X = ψ̂_{μ̄}` に適用
    _ = (F.cre i * F.nOp j) * F.ann i := (mat_mult_associative_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative` を右辺から左辺へ
    _ = (F.nOp j * F.cre i) * F.ann i := by rw [F.commute_cre_nOp hij]
                                                        -- (1) を `X = ψ̂_μ^†` に適用
    _ = F.nOp j * (F.cre i * F.ann i) := mat_mult_associative_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = F.nOp j * F.nOp i := rfl                        -- `n̂_μ` の定義

/-- **本文 `hat_number_operators_commute`**（主の宣言）: `μ ≠ ν` なら
(1) `ψ̂_μ^† n̂_ν = n̂_ν ψ̂_μ^†`・`ψ̂_{μ̄} n̂_ν = n̂_ν ψ̂_{μ̄}`、(2) `n̂_μ n̂_ν = n̂_ν n̂_μ`。 -/
theorem hat_number_operators_commute {i j : HatIdx M} (hij : i ≠ j) :
    (F.cre i * F.nOp j = F.nOp j * F.cre i ∧ F.ann i * F.nOp j = F.nOp j * F.ann i) ∧
      F.nOp i * F.nOp j = F.nOp j * F.nOp i :=
  ⟨⟨F.commute_cre_nOp hij, F.commute_ann_nOp hij⟩, F.nOp_mul_nOp_of_ne hij⟩

end HatFermiSetup

end Ising2D
