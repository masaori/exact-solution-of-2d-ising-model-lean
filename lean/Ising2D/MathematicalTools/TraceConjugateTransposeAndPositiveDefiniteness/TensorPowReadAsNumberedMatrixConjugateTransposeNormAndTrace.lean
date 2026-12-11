/-
# `Mat(2^M, ℂ)` の行列を番号で読んだ行列の共役転置・ノルム・トレース（本文にブロックの無い補助）

`FiniteMatricesPauliMatricesAndCommutators/TensorPowReadAsNumberedMatrix.lean` の `numberedMatrix σ`（`TensorPow M` の行列 `A` の成分を
番号 `ν^{-1}`（`σ`）で読んだ `Fin n` の添字の行列 `(A (σ i) (σ k))_{i,k}`）について、共役転置・行列のノルム・トレースが、
成分を番号で読むことと入れ替わることを示す（Lean だけの段の補題）。`TensorPow M` の具体版は、両辺を `numberedMatrix σ` で読み、
`Fin n` の添字の行列の具体版を引いて示す。

* 共役転置は、両側の成分を `def_hermitian_positive_definite` の共役転置の式（`matrix_conf_conjTranspose_apply`・`matrix_fin_conjTranspose_apply`）で開く。
* ノルムは mathlib の Frobenius ノルム（`def_matrix_norm` と同じ値）で、`𝓘_M` の上の実数の二重の和を番号の上の和へ移す
  （`def_finite_sum_of_complex_numbers_over_multi_indices` の実数の和の形 `finset_sum_conf_real_eq_finite_sum_over_multi_indices`）。
* トレースは `def_trace` の番号の上の和（`tensorPow_trace_eq_def_trace`）である。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionConjugateTransposeAndHermitian
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionFiniteSumOverMultiIndices
import Mathlib.Analysis.Matrix.Normed

namespace Ising2D

open Matrix

variable {M n : ℕ} {σ : Fin n → Conf M}

/-- 本文にブロックの無い補助（`def_hermitian_positive_definite` の共役転置）: 共役転置を番号で読むと、番号で読んだ行列の共役転置である。 -/
theorem numberedMatrix_conjTranspose (A : TensorPow M) : numberedMatrix σ Aᴴ = (numberedMatrix σ A)ᴴ :=
  Matrix.ext fun i k => by
    rw [matrix_fin_conjTranspose_apply, numberedMatrix_apply, numberedMatrix_apply, matrix_conf_conjTranspose_apply]

/-- 本文にブロックの無い補助（`def_trace`）: 番号で読んだ行列のトレースは、もとの行列のトレース（具体版 `tensorPowTrace`）である。
番号で読んだ行列の大きさの前提は `card_fin_of_kronecker_numbering_at_least_one` が `hd` から与える。 -/
theorem numberedMatrix_trace (hd : 1 ≤ Fintype.card (Conf M))
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (A : TensorPow M) :
    tensorPowTrace (card_fin_of_kronecker_numbering_at_least_one hd hord) (numberedMatrix σ A) = tensorPowTrace hd A :=
  (tensorPow_trace_eq_def_trace M hd n hord σ hσ A).symm

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

/-- 本文にブロックの無い補助（`def_matrix_norm`）: 番号で読んだ行列のノルムは、もとの行列のノルムである。 -/
theorem numberedMatrix_norm
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (A : TensorPow M) :
    ‖numberedMatrix σ A‖ = ‖A‖ := by
  have hsum := finset_sum_conf_real_eq_finite_sum_over_multi_indices M n hord σ hσ
  rw [Matrix.frobenius_norm_def, Matrix.frobenius_norm_def, hsum]
  congr 1
  refine Finset.sum_congr rfl fun i _ => ?_
  rw [hsum]
  rfl

end Ising2D
