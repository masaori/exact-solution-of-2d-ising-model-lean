/-
# スカラー倍どうしの交換子は、係数の積のスカラー倍に等しい（**具体版**）

正本: `structured-latex/content/005_exp_conjugation_proof.ts`
（`exp_conjugation_proof_claim_commutator_of_scalar_multiples`、ラベル **`commutator_of_scalar_multiples`**）

## 人手証明との対応

人手の交換子 `[P, Q] := PQ − QP`（`def_ad_X_matrix`）は、Lean では式 `P * Q - Q * P` をそのまま書く。
本文は一般の `n` の `Mat(n, ℂ)` で述べるので、主の宣言 `commutator_of_scalar_multiples` は添字 `Fin n` の行列で述べ、
人手の 10 行の鎖と `calc` の 10 段が 1 対 1 に対応する。

| 人手の行の根拠 | Lean |
| --- | --- |
| 交換子の定義（1 行目・10 行目） | `rfl` |
| `scalar_multiple_factors_out_of_left_factor`（2・5 行目） | `smul_mul_matrix` |
| `scalar_multiple_factors_out_of_right_factor`（3・6 行目） | `mul_smul_matrix` |
| `scalar_multiple_is_associative`（4・7 行目） | `scalar_multiple_is_associative` |
| `ℂ` の積の可換律（8 行目。`complex_numbers_form_a_field`） | `complex_numbers_form_a_field_mul_comm` |
| `scalar_multiple_distributes_over_matrix_difference`（9 行目） | `matrix_smul_sub` を右辺から左辺へ |

本文がこの主張を引く二つの証明（`nesting_of_commutator_of_H_and_check_Z`・`cosh_sinh_coefficient_conversion_for_check`）は
`n = 2^M` の場合（Lean の `TensorPow M`）を使う。その場合の `commutator_of_scalar_multiples_tensorPow` は、本文の演算律の
`Mat(2^M, ℂ)` の場合（`ClaimIdentityAndScalarMultipleInTensorPowProduct.lean` ほか）と同じく、番号 `ν^{-1}`
（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号の上の成分へ移し、主の宣言を引いて得る。
二つとも本文のこのブロックの欄 `lean` に載せる（主の宣言が先頭）。

必要十分版は置かない: 鎖の各段は本文の演算律の具体版を引くだけで、主張に固有の構造が無い。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

/-- **`commutator_of_scalar_multiples`**: `n ∈ ℤ_{≥1}`、`α, β ∈ ℂ`、`X, W ∈ Mat(n, ℂ)` について
`[αX, βW] = (αβ)[X, W]`（人手の 10 行の鎖と 1 対 1 の `calc`。`n = 0` でも同じ鎖が通るので `n ≥ 1` は仮定しない）。 -/
theorem commutator_of_scalar_multiples {n : ℕ} (α β : ℂ) (X W : Matrix (Fin n) (Fin n) ℂ) :
    (α • X) * (β • W) - (β • W) * (α • X) = (α * β) • (X * W - W * X) :=
  calc (α • X) * (β • W) - (β • W) * (α • X)
      = (α • X) * (β • W) - (β • W) * (α • X) := rfl                   -- 交換子の定義（`def_ad_X_matrix`）
    _ = α • (X * (β • W)) - (β • W) * (α • X) := by
          rw [smul_mul_matrix α X (β • W)]                              -- `scalar_multiple_factors_out_of_left_factor`
    _ = α • (β • (X * W)) - (β • W) * (α • X) := by
          rw [mul_smul_matrix β X W]                                    -- `scalar_multiple_factors_out_of_right_factor`
    _ = (α * β) • (X * W) - (β • W) * (α • X) := by
          rw [scalar_multiple_is_associative α β (X * W)]               -- `scalar_multiple_is_associative`
    _ = (α * β) • (X * W) - β • (W * (α • X)) := by
          rw [smul_mul_matrix β W (α • X)]                              -- `scalar_multiple_factors_out_of_left_factor`
    _ = (α * β) • (X * W) - β • (α • (W * X)) := by
          rw [mul_smul_matrix α W X]                                    -- `scalar_multiple_factors_out_of_right_factor`
    _ = (α * β) • (X * W) - (β * α) • (W * X) := by
          rw [scalar_multiple_is_associative β α (W * X)]               -- `scalar_multiple_is_associative`
    _ = (α * β) • (X * W) - (α * β) • (W * X) := by
          rw [complex_numbers_form_a_field_mul_comm β α]                -- `ℂ` の積の可換律（`complex_numbers_form_a_field`）
    _ = (α * β) • (X * W - W * X) :=
          (matrix_smul_sub (α * β) (X * W) (W * X)).symm                -- `scalar_multiple_distributes_over_matrix_difference`
    _ = (α * β) • (X * W - W * X) := rfl                               -- 交換子の定義（`def_ad_X_matrix`）

/-- **`commutator_of_scalar_multiples`**（`Mat(2^M, ℂ)`）: `α, β ∈ ℂ`、`X, W ∈ TensorPow M` について `[αX, βW] = (αβ)[X, W]`。
番号で読んだ成分の行列について主の宣言 `commutator_of_scalar_multiples` を引く。 -/
theorem commutator_of_scalar_multiples_tensorPow {M : ℕ} (α β : ℂ) (X W : TensorPow M) :
    (α • X) * (β • W) - (β • W) * (α • X) = (α * β) • (X * W - W * X) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `X_{jl}`・`W_{jl}`（`Mat(2^M, ℂ)` の元）
  set Xν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun j l => X (σ j) (σ l) with hXν
  set Wν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun j l => W (σ j) (σ l) with hWν
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc ((α • X) * (β • W) - (β • W) * (α • X)) (σ i) (σ k)
      = ((α • X) * (β • W)) (σ i) (σ k) - ((β • W) * (α • X)) (σ i) (σ k) :=
        tensorPow_sub_apply _ _ _ _                                               -- `def_matrix_difference`
    _ = ∑ j : Fin n, (α • X) (σ i) (σ j) * (β • W) (σ j) (σ k)
          - ∑ j : Fin n, (β • W) (σ i) (σ j) * (α • X) (σ j) (σ k) := by
        rw [tensorPow_mul_apply_eq_mat_mult M n hord σ hσ, tensorPow_mul_apply_eq_mat_mult M n hord σ hσ]  -- `mat_mult` を 2 箇所
    _ = ∑ j : Fin n, (α • Xν) i j * (β • Wν) j k - ∑ j : Fin n, (β • Wν) i j * (α • Xν) j k := by
        simp only [tensorPow_smul_apply, matrix_smul_apply, hXν, hWν, Matrix.of_apply]  -- `def_matrix_scalar_multiple`
    _ = ((α • Xν) * (β • Wν)) i k - ((β • Wν) * (α • Xν)) i k := by
        rw [matrix_mul_apply_sum, matrix_mul_apply_sum]                           -- `mat_mult` を 2 箇所
    _ = ((α • Xν) * (β • Wν) - (β • Wν) * (α • Xν)) i k := (matrix_sub_apply _ _ _ _).symm  -- `def_matrix_difference`
    _ = ((α * β) • (Xν * Wν - Wν * Xν)) i k := by
        rw [commutator_of_scalar_multiples α β Xν Wν]                             -- `commutator_of_scalar_multiples`
    _ = (α * β) * ((Xν * Wν) i k - (Wν * Xν) i k) := by
        rw [matrix_smul_apply, matrix_sub_apply]                                  -- `def_matrix_scalar_multiple`, `def_matrix_difference`
    _ = (α * β) * (∑ j : Fin n, Xν i j * Wν j k - ∑ j : Fin n, Wν i j * Xν j k) := by
        rw [matrix_mul_apply_sum, matrix_mul_apply_sum]                           -- `mat_mult` を 2 箇所
    _ = (α * β) * (∑ j : Fin n, X (σ i) (σ j) * W (σ j) (σ k)
          - ∑ j : Fin n, W (σ i) (σ j) * X (σ j) (σ k)) := by
        simp only [hXν, hWν, Matrix.of_apply]                                     -- 番号で読んだ成分の行列 `Xν`・`Wν` の定義
    _ = (α * β) * ((X * W) (σ i) (σ k) - (W * X) (σ i) (σ k)) := by
        rw [tensorPow_mul_apply_eq_mat_mult M n hord σ hσ X W i k,
          tensorPow_mul_apply_eq_mat_mult M n hord σ hσ W X i k]                  -- `mat_mult` を 2 箇所
    _ = (α * β) * (X * W - W * X) (σ i) (σ k) := by
        rw [tensorPow_sub_apply]                                                  -- `def_matrix_difference`
    _ = ((α * β) • (X * W - W * X)) (σ i) (σ k) := (tensorPow_smul_apply _ _ _ _).symm  -- `def_matrix_scalar_multiple`

end Ising2D
