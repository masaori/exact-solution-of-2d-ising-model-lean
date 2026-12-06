/-
# スカラー倍どうしの交換子は、係数の積のスカラー倍に等しい（**具体版**）

正本: `structured-latex/content/005_exp_conjugation_proof.ts`
（`exp_conjugation_proof_claim_commutator_of_scalar_multiples`、ラベル **`commutator_of_scalar_multiples`**）

## 人手証明との対応

人手の交換子 `[P, Q] := PQ − QP`（`def_ad_X_matrix`）は、Lean では式 `P * Q - Q * P` をそのまま書く。
人手の 10 行の鎖と、`commutator_of_scalar_multiples` の `calc` の 10 段が 1 対 1 に対応する。

| 人手の行の根拠 | Lean |
| --- | --- |
| 交換子の定義（1 行目・10 行目） | `rfl` |
| `scalar_multiple_factors_out_of_left_factor`（2・5 行目） | `smul_mul_matrix` |
| `scalar_multiple_factors_out_of_right_factor`（3・6 行目） | `mul_smul_matrix` |
| `scalar_multiple_is_associative`（4・7 行目） | `scalar_multiple_is_associative` |
| `ℂ` の積の可換律（8 行目。`complex_numbers_form_a_field`） | `complex_numbers_form_a_field_mul_comm` |
| `scalar_multiple_distributes_over_matrix_difference`（9 行目） | `matrix_smul_sub` を右辺から左辺へ |

人手の `n ∈ ℤ_{≥1}` は `n : ℕ` で、鎖は `n ≥ 1` を使わないので仮定に置かない。

`Mat(2^M, ℂ)` の版 `commutator_of_scalar_multiples_tensorPow` は、人手の主張の `n = 2^M` の場合である。Lean の `TensorPow M` は
成分を多重添字 `𝓘_M`（Lean の `Conf M`）で持つので、`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で
番号へ移した成分の行列（`Fin n` の添字の行列）について上の `commutator_of_scalar_multiples` を引き、行列の等号を番号で読んだ全ての成分の
等号にする（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）。積・差・スカラー倍の成分は、番号の上の本文の式
（`tensorPow_mul_apply_eq_mat_mult`（`mat_mult`）・`matrix_conf_sub_apply`（`def_matrix_difference`）・`tensorPow_smul_apply`
（`def_matrix_scalar_multiple`））で移す。

必要十分版は置かない: 鎖の各段は本文の演算律の具体版を引くだけで、主張に固有の構造が無い。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative

namespace Ising2D

/-- **人手 `commutator_of_scalar_multiples`**: `α, β ∈ ℂ`、`X, W ∈ Mat(n,ℂ)` について `[αX, βW] = (αβ)[X, W]`
（人手の 10 行の鎖と 1 対 1 の `calc`）。 -/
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

/-- **人手 `commutator_of_scalar_multiples`**（`Mat(2^M, ℂ)`）: `α, β ∈ ℂ`、`X, W ∈ TensorPow M` について `[αX, βW] = (αβ)[X, W]`
（番号で読んだ成分の行列について上の `commutator_of_scalar_multiples` を引く。冒頭の説明を見よ）。 -/
theorem commutator_of_scalar_multiples_tensorPow {M : ℕ} (α β : ℂ) (X W : TensorPow M) :
    (α • X) * (β • W) - (β • W) * (α • X) = (α * β) • (X * W - W * X) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列（`Mat(2^M, ℂ)` の元）
  let ν : TensorPow M → Matrix (Fin n) (Fin n) ℂ := fun A => Matrix.of fun j l => A (σ j) (σ l)
  -- 積の成分は番号の上の `mat_mult`
  have hmul : ∀ (A B : TensorPow M) (i k : Fin n), (A * B) (σ i) (σ k) = (ν A * ν B) i k := fun A B i k => by
    rw [tensorPow_mul_apply_eq_mat_mult M n hord σ hσ A B i k, matrix_mul_apply_sum]
    rfl
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc ((α • X) * (β • W) - (β • W) * (α • X)) (σ i) (σ k)
      = ((α • X) * (β • W)) (σ i) (σ k) - ((β • W) * (α • X)) (σ i) (σ k) :=
        matrix_conf_sub_apply _ _ _ _                                               -- `def_matrix_difference`
    _ = (ν (α • X) * ν (β • W)) i k - (ν (β • W) * ν (α • X)) i k := by
        rw [hmul, hmul]                                                             -- `mat_mult`
    _ = ((α • ν X) * (β • ν W)) i k - ((β • ν W) * (α • ν X)) i k := by
        have hs : ∀ (c : ℂ) (A : TensorPow M), ν (c • A) = c • ν A := fun c A =>
          Matrix.ext fun j l => by
            simp only [ν, Matrix.of_apply, tensorPow_smul_apply, matrix_smul_apply]  -- `def_matrix_scalar_multiple`
        rw [hs, hs]
    _ = ((α • ν X) * (β • ν W) - (β • ν W) * (α • ν X)) i k :=
        (matrix_sub_apply _ _ _ _).symm                                             -- `def_matrix_difference`
    _ = ((α * β) • (ν X * ν W - ν W * ν X)) i k := by
        rw [commutator_of_scalar_multiples α β (ν X) (ν W)]                        -- `commutator_of_scalar_multiples`（`n` 次の行列）
    _ = (α * β) * ((ν X * ν W) i k - (ν W * ν X) i k) := by
        rw [matrix_smul_apply, matrix_sub_apply]                                    -- `def_matrix_scalar_multiple`、`def_matrix_difference`
    _ = (α * β) * ((X * W) (σ i) (σ k) - (W * X) (σ i) (σ k)) := by
        rw [hmul, hmul]                                                             -- `mat_mult`
    _ = ((α * β) • (X * W - W * X)) (σ i) (σ k) := by
        rw [tensorPow_smul_apply, matrix_conf_sub_apply]                            -- `def_matrix_scalar_multiple`、`def_matrix_difference`

end Ising2D
