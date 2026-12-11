/-
# `Mat(2^M, ℂ)` の行列乗算の連続性（左の因子が動く形。**具体版**）

対応する人手証明のラベル: `matrix_multiplication_continuity`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_003b_claim_matrix_multiplication_continuity`）の、
行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。人手の主張は任意の `n` について述べてあり、ここはその `n = 2^M` の場合である。
証明の中の `n` は `exists_inverse_of_kronecker_numbering` が与える数で、番号 `ν` が `𝓘_M` から `{1,…,n}` への全単射なので `2^M` に等しい（等しいことは証明に使わない）。

## 人手証明との対応

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`）で番号へ移した成分 `A (σ i) (σ k)` が人手の `A_{ik}` である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。主張は次の順に示す。

* 行列のノルムを、番号で読んだ成分の行列 `numberedMatrix σ A`（`TensorPowReadAsNumberedMatrix.lean`）のノルムにする
  （`tensorPow_norm_eq_numberedMatrix_norm`。`def_matrix_norm` の
  `√(Σ_{i=1}^{n} Σ_{k=1}^{n} |A_{ik}|²)` は番号の上の和で、Lean の Frobenius ノルムの `𝓘_M` の上の和を
  `def_finite_sum_of_real_numbers_over_multi_indices`（`finset_sum_conf_real_eq_finite_sum_over_multi_indices`）で番号の上の和へ移す）。
* 差・積を番号で読む（`numberedMatrix_sub`（`def_matrix_difference`）・`numberedMatrix_mul`（`mat_mult`））。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版（`ClaimMatrixMultiplicationContinuity.lean` の
  `matrix_mul_right_tendsto`）を引く。

ノルムは mathlib の Frobenius ノルムで、`def_matrix_norm` の行列ノルムと値が一致する（`ClaimMatrixMultiplicationContinuity.lean` の冒頭）。

必要十分版は `Ising2D/NecSuf/ContinuityOfProductsAndScalarMultiples.lean` の `NecSuf.mul_right_tendsto'`、
この具体版をその特殊化として導くのは `ClaimContinuityOfProductsAndScalarMultiplesFromNecSuf.lean` の `mul_right_tendsto_tensorPow_of_necSuf`。

右の因子が動く形 `matrix_multiplication_continuity_in_right_factor` の `Mat(2^M, ℂ)` の場合 `mul_left_tendsto_tensorPow` も、
同じ読み替えで、番号で読んだ成分の行列について具体版 `matrix_mul_left_tendsto`（`ClaimMatrixMultiplicationContinuityInRightFactor.lean`）を引く。
本文のそのブロックの欄 `lean` に、`matrix_mul_left_tendsto` に続けて載せてある。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixMultiplicationContinuity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixMultiplicationContinuityInRightFactor
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

/-- 本文にブロックの無い補助（`def_matrix_norm` の行列ノルムを番号で読む）: `A ∈ TensorPow M` のノルムは、`ν^{-1}`（Lean の `σ`）で
番号へ移した成分の行列 `numberedMatrix σ A` のノルムに等しい（Lean だけの段の補題。冒頭の説明を見よ）。 -/
theorem tensorPow_norm_eq_numberedMatrix_norm {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (A : TensorPow M) :
    ‖A‖ = ‖numberedMatrix σ A‖ := by
  have hsum := finset_sum_conf_real_eq_finite_sum_over_multi_indices M n hord σ hσ
  rw [Matrix.frobenius_norm_def, Matrix.frobenius_norm_def]
  congr 1
  calc ∑ I, ∑ J, ‖A I J‖ ^ (2 : ℝ)
      = ∑ i, ∑ J, ‖A (σ i) J‖ ^ (2 : ℝ) := hsum _                                -- 行の多重添字の和を番号の上の和へ
    _ = ∑ i, ∑ k, ‖A (σ i) (σ k)‖ ^ (2 : ℝ) :=
        Finset.sum_congr rfl fun i _ => hsum _                                   -- 列の多重添字の和を番号の上の和へ
    _ = ∑ i, ∑ k, ‖numberedMatrix σ A i k‖ ^ (2 : ℝ) := rfl                      -- `numberedMatrix_apply`

/-- **`matrix_multiplication_continuity`**（`Mat(2^M, ℂ)`）: `‖A_N − A‖ → 0` なら `‖A_NB − AB‖ → 0`（`A_N, A, B ∈ TensorPow M`）。 -/
theorem mul_right_tendsto_tensorPow {M : ℕ} (B : TensorPow M) (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖A N * B - Alim * B‖) atTop (𝓝 0) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `‖A_N − A‖ → 0` を番号で読んだ行列で書く（ノルムと `def_matrix_difference`）
  have hν : Tendsto (fun N => ‖numberedMatrix σ (A N) - numberedMatrix σ Alim‖) atTop (𝓝 0) :=
    h.congr fun N => by rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub]
  -- `matrix_multiplication_continuity` の `n → 2^M`（番号で読んだ行列 `A_N`・`A`・`B`）
  refine (matrix_mul_right_tendsto (numberedMatrix σ B) _ _ hν).congr fun N => ?_
  rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub, numberedMatrix_mul hord hσ,
    numberedMatrix_mul hord hσ]                         -- ノルム・`def_matrix_difference`・`mat_mult` を番号で読む

/-- 人手 `matrix_multiplication_continuity_in_right_factor` の `Mat(2^M, ℂ)` の場合（番号へ移して `matrix_mul_left_tendsto` を引く）:
`‖A_N − A‖ → 0` なら `‖BA_N − BA‖ → 0`（`A_N, A, B ∈ TensorPow M`）。読み替えは `mul_right_tendsto_tensorPow` と同じ。 -/
theorem mul_left_tendsto_tensorPow {M : ℕ} (B : TensorPow M) (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖B * A N - B * Alim‖) atTop (𝓝 0) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `‖A_N − A‖ → 0` を番号で読んだ行列で書く（ノルムと `def_matrix_difference`）
  have hν : Tendsto (fun N => ‖numberedMatrix σ (A N) - numberedMatrix σ Alim‖) atTop (𝓝 0) :=
    h.congr fun N => by rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub]
  -- `matrix_multiplication_continuity_in_right_factor` の `n → 2^M`（番号で読んだ行列 `A_N`・`A`・`B`）
  refine (matrix_mul_left_tendsto (numberedMatrix σ B) _ _ hν).congr fun N => ?_
  rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub, numberedMatrix_mul hord hσ,
    numberedMatrix_mul hord hσ]                         -- ノルム・`def_matrix_difference`・`mat_mult` を番号で読む

end Ising2D
