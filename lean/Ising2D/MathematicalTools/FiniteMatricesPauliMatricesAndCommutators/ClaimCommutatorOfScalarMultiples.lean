/-
# スカラー倍どうしの交換子は、係数の積のスカラー倍に等しい（**具体版**）

正本: `structured-latex/content/005_exp_conjugation_proof.ts`
（`exp_conjugation_proof_claim_commutator_of_scalar_multiples`、ラベル **`commutator_of_scalar_multiples`**）

## 人手証明との対応

人手の交換子 `[P, Q] := PQ − QP`（`def_ad_X_matrix`）は、Lean では式 `P * Q - Q * P` をそのまま書く。
本文がこの主張を引く二つの証明（`nesting_of_commutator_of_H_and_check_Z`・`cosh_sinh_coefficient_conversion_for_check`）が
使う `n = 2^M` の場合（Lean の `TensorPow M`）だけを置く。本文は一般の `n` で述べるので、この宣言は本文のブロックの具体版ではない。人手の 10 行の鎖と、`commutator_of_scalar_multiples_tensorPow` の
`calc` の 10 段が 1 対 1 に対応する。

| 人手の行の根拠 | Lean |
| --- | --- |
| 交換子の定義（1 行目・10 行目） | `rfl` |
| `scalar_multiple_factors_out_of_left_factor`（2・5 行目） | `smul_mul_matrix_tensorPow` |
| `scalar_multiple_factors_out_of_right_factor`（3・6 行目） | `mul_smul_matrix_tensorPow` |
| `scalar_multiple_is_associative`（4・7 行目） | `scalar_multiple_is_associative_tensorPow` |
| `ℂ` の積の可換律（8 行目。`complex_numbers_form_a_field`） | `complex_numbers_form_a_field_mul_comm` |
| `scalar_multiple_distributes_over_matrix_difference`（9 行目） | `smul_sub_tensorPow` を右辺から左辺へ |

必要十分版は置かない: 鎖の各段は本文の演算律の具体版を引くだけで、主張に固有の構造が無い。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- 本文 `commutator_of_scalar_multiples` の `n = 2^M` の場合（本文は一般の `n` で述べるので、本文の欄 `lean` には載せない）:
`α, β ∈ ℂ`、`X, W ∈ TensorPow M` について `[αX, βW] = (αβ)[X, W]`（人手の 10 行の鎖と 1 対 1 の `calc`）。 -/
theorem commutator_of_scalar_multiples_tensorPow {M : ℕ} (α β : ℂ) (X W : TensorPow M) :
    (α • X) * (β • W) - (β • W) * (α • X) = (α * β) • (X * W - W * X) :=
  calc (α • X) * (β • W) - (β • W) * (α • X)
      = (α • X) * (β • W) - (β • W) * (α • X) := rfl                   -- 交換子の定義（`def_ad_X_matrix`）
    _ = α • (X * (β • W)) - (β • W) * (α • X) := by
          rw [smul_mul_matrix_tensorPow α X (β • W)]                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = α • (β • (X * W)) - (β • W) * (α • X) := by
          rw [mul_smul_matrix_tensorPow β X W]                          -- `scalar_multiple_factors_out_of_right_factor`
    _ = (α * β) • (X * W) - (β • W) * (α • X) := by
          rw [scalar_multiple_is_associative_tensorPow α β (X * W)]     -- `scalar_multiple_is_associative`
    _ = (α * β) • (X * W) - β • (W * (α • X)) := by
          rw [smul_mul_matrix_tensorPow β W (α • X)]                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = (α * β) • (X * W) - β • (α • (W * X)) := by
          rw [mul_smul_matrix_tensorPow α W X]                          -- `scalar_multiple_factors_out_of_right_factor`
    _ = (α * β) • (X * W) - (β * α) • (W * X) := by
          rw [scalar_multiple_is_associative_tensorPow β α (W * X)]     -- `scalar_multiple_is_associative`
    _ = (α * β) • (X * W) - (α * β) • (W * X) := by
          rw [complex_numbers_form_a_field_mul_comm β α]                -- `ℂ` の積の可換律（`complex_numbers_form_a_field`）
    _ = (α * β) • (X * W - W * X) :=
          (smul_sub_tensorPow (α * β) (X * W) (W * X)).symm             -- `scalar_multiple_distributes_over_matrix_difference`
    _ = (α * β) • (X * W - W * X) := rfl                               -- 交換子の定義（`def_ad_X_matrix`）

end Ising2D
