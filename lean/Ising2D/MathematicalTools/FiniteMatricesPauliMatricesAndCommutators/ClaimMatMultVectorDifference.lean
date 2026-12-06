/-
# 行列と数ベクトルの差の積の分配律（**具体版**）

正本: `structured-latex/content/000_calculation_formulae_45_46.ts`
（`finite_matrix_claim_vector_product_distributes_over_vector_difference`、ラベル **`mat_mult_vector_difference`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `i ∈ {1,…,m}` を取る | `funext i`（`i : Fin m`） |
| 1 行目: `mat_mult` | `calc` の 1 段目（`mulVec_apply_sum`） |
| 2 行目: `def_matrix_difference` | 2 段目（`vec_sub_apply` を和の各項へ） |
| 3 行目: 分配律 | 3 段目（`mul_sub` を和の各項へ） |
| 4 行目: 有限和の差は項ごとの差の和 | 4 段目（`Finset.sum_sub_distrib`） |
| 5 行目: `mat_mult` を右辺から左辺へ | 5 段目（`mulVec_apply_sum` を 2 箇所へ） |
| 6 行目: `def_matrix_difference` を右辺から左辺へ | 6 段目（`vec_sub_apply`） |

人手の `m, n ∈ ℤ_{≥1}` は `m n : ℕ` で、鎖は `m, n ≥ 1` を使わないので仮定に置かない。

必要十分版は置かない: 成分の鎖は `ℂ` の分配律と有限和の差の式だけを使い、取り除ける構造が無い。
-/
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors

namespace Ising2D

open Matrix

/-- **人手 `mat_mult_vector_difference`**: `A ∈ Mat(m,n,ℂ)`、`u, w ∈ ℂ^n` について `A(u − w) = Au − Aw`
（全ての成分 `i` で人手の 6 行の鎖と 1 対 1 の `calc`）。 -/
theorem mat_mult_vector_difference {m n : ℕ} (A : Matrix (Fin m) (Fin n) ℂ) (u w : Fin n → ℂ) :
    A *ᵥ (u - w) = A *ᵥ u - A *ᵥ w := by
  funext i
  calc (A *ᵥ (u - w)) i
      = ∑ j, A i j * (u - w) j := mulVec_apply_sum A (u - w) i         -- `mat_mult`
    _ = ∑ j, A i j * (u j - w j) := by simp only [vec_sub_apply]       -- `def_matrix_difference`
    _ = ∑ j, (A i j * u j - A i j * w j) := by simp only [mul_sub]     -- 分配律
    _ = ∑ j, A i j * u j - ∑ j, A i j * w j := Finset.sum_sub_distrib _ _
                                                                       -- 有限和の差は項ごとの差の和
    _ = (A *ᵥ u) i - (A *ᵥ w) i := by rw [mulVec_apply_sum, mulVec_apply_sum]
                                                                       -- `mat_mult`
    _ = (A *ᵥ u - A *ᵥ w) i := (vec_sub_apply _ _ i).symm              -- `def_matrix_difference`

end Ising2D
