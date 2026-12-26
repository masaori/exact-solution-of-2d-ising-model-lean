/-
# 行列乗算の連続性（左の因子が動く形。具体版）

対応する人手証明のラベル: `matrix_multiplication_continuity`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_003b_claim_matrix_multiplication_continuity`）。

人手の 3 行の鎖 `‖A_NB − AB‖ = ‖(A_N − A)B‖ ≤ ‖A_N − A‖‖B‖ → 0` と 1 対 1 に対応する。
係数は人手の `K = ℂ` の場合で、`K = ℝ` の場合は置いていない（使う箇所が `ℂ` だけのため）。
ノルムは mathlib の Frobenius ノルム（成分の絶対値の二乗和の `1/2` 乗）で、`def_matrix_norm` の行列ノルム（二乗和の平方根）と値が一致する。
劣乗法性の行は、人手が引く `matrix_norm_submultiplicativity` の具体版（`ClaimMatrixNormSubmultiplicativity.lean`）を引く。
人手の「→ 0」の行は、評価の右辺が実数列 `‖A_N − A‖` の定数倍として 0 に収束すること（`Filter.Tendsto.mul_const`）と、
非負の列がそれで上から抑えられること（`squeeze_zero`）の 2 つで書く。

必要十分版は `Ising2D/NecSuf/ContinuityOfProductsAndScalarMultiples.lean` の `NecSuf.mul_right_tendsto'`、
この具体版をその特殊化として導くのは `ClaimContinuityOfProductsAndScalarMultiplesFromNecSuf.lean`。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.Complex.Basic
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

/-- **`matrix_multiplication_continuity`**: `‖A_N − A‖ → 0` なら `‖A_NB − AB‖ → 0`。 -/
theorem matrix_mul_right_tendsto {n : ℕ} (B : Matrix (Fin n) (Fin n) ℂ) (A : ℕ → Matrix (Fin n) (Fin n) ℂ)
    (Alim : Matrix (Fin n) (Fin n) ℂ) (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖A N * B - Alim * B‖) atTop (𝓝 0) := by
  have hle : ∀ N, ‖A N * B - Alim * B‖ ≤ ‖A N - Alim‖ * ‖B‖ := fun N =>
    calc ‖A N * B - Alim * B‖
        = ‖(A N - Alim) * B‖ := congrArg _ (Matrix.ext fun i k =>
            congrFun (sub_mulVec_eq (A N) Alim fun j => B j k) i)
                                                        -- `matrix_difference_mul_vector` を `B` の各列へ
      _ ≤ ‖A N - Alim‖ * ‖B‖ := matrix_norm_submultiplicativity _ _
                                                        -- `matrix_norm_submultiplicativity`（`A → A_N − A`）
  -- `‖A_N − A‖ → 0` と、収束する実数列に定数を掛けた列の極限
  have h0 : Tendsto (fun N => ‖A N - Alim‖ * ‖B‖) atTop (𝓝 0) := by
    have h1 := h.mul_const ‖B‖
    rwa [real_zero_times_is_zero] at h1
  exact squeeze_zero (fun _ => matrix_norm_nonneg _) hle h0

end Ising2D
