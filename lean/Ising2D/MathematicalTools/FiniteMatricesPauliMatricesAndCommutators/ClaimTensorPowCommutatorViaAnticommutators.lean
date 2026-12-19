/-
# `Mat(2^M, ℂ)` の交換子と反交換子の関係（**具体版**）

対応する人手証明のラベル: `commutator_via_anticommutators`
（`structured-latex/content/000_calculation_formulae_45_46.ts`）の、行列が `Mat(2^M, ℂ)` の場合。
本文でこの主張を引くのは `action_of_T_check_Vprime_on_check_psi` の Step 1・Step 1'（`a → ψ̌_ν^†`、`b → ψ̌_{M+1-ν}`、
`c → ψ̌_μ^†` または `ψ̌_μ`。どれも `Mat(2^M, ℂ)` の元）で、その Lean は
`EigenvalueProblem/DiagonalizationAndExponentialForm/ClaimActionTCheckVprime.lean` の
`lie_checkPsiDagPair_checkPsiDag`・`lie_checkPsiDagPair_checkPsi` の 1 段目である。

## 人手証明との対応

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号へ移した成分 `A (σ i) (σ k)` が人手の `A_{ik}` である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。`ClaimTensorPowMatMultAssociative.lean` と同じ順で示す。

* 番号で読んだ成分の行列へ、積・和・差を移す（積は `tensorPow_mul_apply_eq_mat_mult` と `matrix_mul_apply_sum`（`mat_mult`）、
  和は `tensorPow_add_apply` と `matrix_sum_apply`（`def_matrix_sum`）、差は `tensorPow_sub_apply` と `matrix_sub_apply`（`def_matrix_difference`））。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版
  `ClaimCommutatorViaAnticommutators.lean` の `matComm_mul_eq_matAcomm_sub_matAcomm` を引く。人手の主張は任意の `n ∈ ℤ_{≥1}` について
  述べてあり、ここはその `2^M` の場合である。`n ≥ 1` は、多重添字 `(1, …, 1)` に番号が付くことから出す。
* 行列の等号を、番号で読んだ全ての成分の等号にする（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）。

交換子・反交換子は、`matrixCommutatorComplex`・`matAcomm` の添字が `Fin n` なので、`TensorPow M` の側では式 `x y - y x`・`x y + y x` のまま書く。
必要十分版は置かない（同じ主張の必要十分版 `NecSuf.commutator_via_anticommutators'` が、任意の環の上で既に述べている）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorViaAnticommutators
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

open Matrix

/-- **`commutator_via_anticommutators`**（`Mat(2^M, ℂ)`）: `a, b, c ∈ TensorPow M` について
`[a b, c] = a [b, c]₊ - [a, c]₊ b`（交換子 `x y - y x`・反交換子 `x y + y x` の式で書く）。 -/
theorem matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow {M : ℕ} (a b c : TensorPow M) :
    a * b * c - c * (a * b) = a * (b * c + c * b) - (a * c + c * a) * b := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- `n ∈ ℤ_{≥1}`: 多重添字 `(1, …, 1)`（Lean の `fun _ => 0`）に番号 `k ∈ {1, …, n}` が付く
  have hn : 1 ≤ n := by
    obtain ⟨k, _⟩ := hord (fun _ => 0)
    exact k.pos
  -- 番号で読んだ成分の行列（`Mat(2^M, ℂ)` の元）
  let ν : TensorPow M → Matrix (Fin n) (Fin n) ℂ := fun X => Matrix.of fun j l => X (σ j) (σ l)
  have hνmul : ∀ X Y : TensorPow M, ν (X * Y) = ν X * ν Y := by
    intro X Y
    ext i k
    calc ν (X * Y) i k
        = (X * Y) (σ i) (σ k) := rfl                                       -- 番号で読んだ成分
      _ = ∑ j : Fin n, X (σ i) (σ j) * Y (σ j) (σ k) :=
          tensorPow_mul_apply_eq_mat_mult M n hord σ hσ X Y i k              -- `mat_mult`
      _ = (ν X * ν Y) i k := (matrix_mul_apply_sum (ν X) (ν Y) i k).symm    -- `mat_mult` を右辺から左辺へ
  have hνadd : ∀ X Y : TensorPow M, ν (X + Y) = ν X + ν Y := by
    intro X Y
    ext i k
    calc ν (X + Y) i k
        = (X + Y) (σ i) (σ k) := rfl                                       -- 番号で読んだ成分
      _ = X (σ i) (σ k) + Y (σ i) (σ k) := tensorPow_add_apply X Y _ _     -- `def_matrix_sum`
      _ = (ν X + ν Y) i k := (matrix_sum_apply (ν X) (ν Y) i k).symm       -- `def_matrix_sum` を右辺から左辺へ
  have hνsub : ∀ X Y : TensorPow M, ν (X - Y) = ν X - ν Y := by
    intro X Y
    ext i k
    calc ν (X - Y) i k
        = (X - Y) (σ i) (σ k) := rfl                                       -- 番号で読んだ成分
      _ = X (σ i) (σ k) - Y (σ i) (σ k) := tensorPow_sub_apply X Y _ _     -- `def_matrix_difference`
      _ = (ν X - ν Y) i k := (matrix_sub_apply (ν X) (ν Y) i k).symm       -- `def_matrix_difference` を右辺から左辺へ
  have hν : ν (a * b * c - c * (a * b)) = ν (a * (b * c + c * b) - (a * c + c * a) * b) := by
    calc ν (a * b * c - c * (a * b))
        = ν a * ν b * ν c - ν c * (ν a * ν b) := by
          simp only [hνsub, hνmul]                           -- 番号で読んだ成分の行列へ移す
      _ = matrixCommutatorComplex ⟨n, hn⟩ (ν a * ν b) (ν c) :=
          (matrixCommutatorComplex_def ⟨n, hn⟩ _ _).symm                    -- `def_matrix_commutator`
      _ = ν a * matAcomm (ν b) (ν c) - matAcomm (ν a) (ν c) * ν b :=
          matComm_mul_eq_matAcomm_sub_matAcomm hn _ _ _                    -- `commutator_via_anticommutators`
      _ = ν a * (ν b * ν c + ν c * ν b) - (ν a * ν c + ν c * ν a) * ν b := by
          rw [matAcomm_def, matAcomm_def]                                  -- 反交換子の定義
      _ = ν (a * (b * c + c * b) - (a * c + c * a) * b) := by
          simp only [hνsub, hνmul, hνadd]                                   -- 番号で読んだ成分の行列から戻す
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  exact congrFun (congrFun hν i) k

end Ising2D
