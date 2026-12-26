/-
# 行列ノルムの劣乗法性（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_003_claim_matrix_norm_submultiplicativity`、ラベル **`matrix_norm_submultiplicativity`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| Step 1 有限和の三角不等式 `|Σ_k z_k| ≤ Σ_k |z_k|`（`m` についての帰納法） | `norm_finite_sum_le` |
| Step 2 各成分の評価 `|(AB)_{ij}|² ≤ (Σ_k |a_{ik}|²)(Σ_l |b_{lj}|²)` | `matrix_mul_entry_norm_sq_le` |
| Step 3・Step 4 `‖AB‖² ≤ (‖A‖‖B‖)²` と結論 | `matrix_norm_submultiplicativity` |

- 行列・ノルムの置き方は `ClaimMatrixNormTriangleInequality.lean` と同じ（`Matrix n n 𝕂`、`RCLike 𝕂`、Frobenius ノルム）。
- 人手の帰納法は `m` 個の数の有限和についてのもので、Lean では有限集合についての帰納法（`Finset.induction_on`）で書く。
- 平方の単調性・平方から順序への推論・有限列の Cauchy--Schwarz は、それぞれ本文の独立した具体補題を引く。

必要十分版は置かない。主張はこのノルムの式についての評価で、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimNonnegativeRealSquareIsMonotone
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimAbsoluteValueOfRealOrComplexBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares

namespace Ising2D

variable {𝕂 : Type*} [RCLike 𝕂]

/-- 人手 `matrix_norm_submultiplicativity` の Step 1: 有限和の三角不等式 `|Σ_k z_k| ≤ Σ_k |z_k|`。 -/
theorem norm_finite_sum_le {α : Type*} [DecidableEq α] (s : Finset α) (z : α → 𝕂) :
    ‖∑ k ∈ s, z k‖ ≤ ∑ k ∈ s, ‖z k‖ := by
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty, Finset.sum_empty]
      exact ((absolute_value_of_real_or_complex_basic_properties (0 : 𝕂) 0).2.2.2 rfl).le
  | insert a s ha ih =>
      calc ‖∑ k ∈ insert a s, z k‖
          = ‖z a + ∑ k ∈ s, z k‖ := by rw [Finset.sum_insert ha]
        _ ≤ ‖z a‖ + ‖∑ k ∈ s, z k‖ :=
          (absolute_value_of_real_or_complex_basic_properties _ _).2.1
        _ ≤ ‖z a‖ + ∑ k ∈ s, ‖z k‖ := by linarith            -- 帰納法の仮定
        _ = ∑ k ∈ insert a s, ‖z k‖ := by rw [Finset.sum_insert ha]  -- 有限和の項の吸収

variable {n : Type*} [Fintype n] [DecidableEq n]

/-- 人手 Step 2: `|(AB)_{ij}|² ≤ (Σ_k |a_{ik}|²)(Σ_l |b_{lj}|²)`。 -/
theorem matrix_mul_entry_norm_sq_le (A B : Matrix n n 𝕂) (i j : n) :
    ‖(A * B) i j‖ ^ 2 ≤ (∑ k, ‖A i k‖ ^ 2) * (∑ l, ‖B l j‖ ^ 2) := by
  have hle : ‖(A * B) i j‖ ≤ ∑ k, ‖A i k‖ * ‖B k j‖ :=
    calc ‖(A * B) i j‖
        = ‖∑ k, A i k * B k j‖ := by rw [Matrix.mul_apply]   -- 行列の積の定義
      _ ≤ ∑ k, ‖A i k * B k j‖ := norm_finite_sum_le _ _       -- Step 1
      _ = ∑ k, ‖A i k‖ * ‖B k j‖ := by
          apply Finset.sum_congr rfl
          intro k _
          exact (absolute_value_of_real_or_complex_basic_properties _ _).1
  calc ‖(A * B) i j‖ ^ 2
      ≤ (∑ k, ‖A i k‖ * ‖B k j‖) ^ 2 :=
        nonnegative_real_square_is_monotone (norm_nonneg _)
          (Finset.sum_nonneg fun k _ => mul_nonneg (norm_nonneg _) (norm_nonneg _)) hle
                                                           -- 直前の評価と非負実数の平方の単調性
    _ ≤ (∑ k, ‖A i k‖ ^ 2) * (∑ k, ‖B k j‖ ^ 2) :=
        real_finite_sum_cauchy_schwarz _ _ _               -- `matrix_norm_triangle_inequality` の Step 4
    _ = (∑ k, ‖A i k‖ ^ 2) * (∑ l, ‖B l j‖ ^ 2) := rfl      -- 第 2 因子の和の添字の付け替え

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- **`matrix_norm_submultiplicativity`**（`K = ℝ` または `ℂ`、添字の有限集合 `n`）: `‖AB‖ ≤ ‖A‖ ‖B‖`。 -/
theorem matrix_norm_submultiplicativity (A B : Matrix n n 𝕂) : ‖A * B‖ ≤ ‖A‖ * ‖B‖ := by
  -- Step 3
  have hsq : ‖A * B‖ ^ 2 ≤ (‖A‖ * ‖B‖) ^ 2 :=
    calc ‖A * B‖ ^ 2
        = ∑ i, ∑ j, ‖(A * B) i j‖ ^ 2 := matrix_norm_sq_eq_sum_sq _   -- ノルムの定義と `(√a)² = a`
      _ ≤ ∑ i, ∑ j, (∑ k, ‖A i k‖ ^ 2) * (∑ l, ‖B l j‖ ^ 2) :=
          finite_sum_of_real_numbers_is_monotone_fintype _ _ fun i =>
            finite_sum_of_real_numbers_is_monotone_fintype _ _ fun j => matrix_mul_entry_norm_sq_le A B i j
                                                           -- Step 2
      _ = (∑ i, ∑ k, ‖A i k‖ ^ 2) * (∑ j, ∑ l, ‖B l j‖ ^ 2) := by   -- `finite_sum_of_real_scalar_multiples` を 2 回
          rw [real_product_of_finite_sums]
      _ = ‖A‖ ^ 2 * ‖B‖ ^ 2 := by                          -- ノルムの定義と `(√a)² = a`
          rw [matrix_norm_sq_eq_sum_sq A, matrix_norm_sq_eq_sum_sq B, 
            finite_double_sum_of_real_numbers_interchange_fintype (fun j l => ‖B l j‖ ^ 2)]
      _ = (‖A‖ * ‖B‖) ^ 2 := product_of_real_powers_is_power_of_product 2 _ _         -- 非負実数の積の平方
  -- Step 4
  exact nonnegative_real_order_from_squares (matrix_norm_nonneg_and_eq_zero_iff _).1
    (mul_nonneg (matrix_norm_nonneg_and_eq_zero_iff _).1 (matrix_norm_nonneg_and_eq_zero_iff _).1) hsq

end Frobenius

end Ising2D
