/-
# `TensorPow M` の級数の和を、添字を `Fin (2^M)` へ付け替えて `evenOddSeriesSum` で読む

人手の項目を持たない補助のファイルである。人手 `exponential_series_of_even_odd_power_terms` の具体版
（`ClaimExponentialSeriesOfEvenOddPowerTerms.lean`）は行列の添字を `Fin d` に取り、級数の和を部分和
`Σ_{n=0}^{N}(1/n!)_ℂ T_n`（添字 `Fin (N + 1)`）の極限 `evenOddSeriesSum` で書く。一方 `TensorPow M` の行列は
添字が `Conf M` で、級数は mathlib の `HasSum`（係数 `(n! : ℂ)⁻¹`）で書かれている。

添字の付け替え `Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv` で `HasSum` の和 `S` と各項を移す。
連続性は `Continuous.matrix_reindex` を使う。部分和の等式は成分ごとの有限和で示し、
`Finset.range (N + 1)` と `Fin (N + 1)` の添字、係数 `(n! : ℂ)⁻¹` と `(1/n!)_ℂ` を読み替える。
最後に `def_matrix_norm` の極限の値を `limUnder_matrix_eq_of_tendsto` で読む。これらは人手の行ではない。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExponentialSeriesOfEvenOddPowerTerms
import Ising2D.Representation

namespace Ising2D

open Nat Filter Topology

variable {M : ℕ}

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormSMulClass

/-- `Σ_n (n!)^{-1} T_n` が `S` に収束する（`HasSum`）とき、添字を付け替えた `S` は
添字を付け替えた列の級数の和（部分和 `Σ_{n=0}^{N}(1/n!)_ℂ T_n` の極限 `evenOddSeriesSum`）に等しい。 -/
theorem toFinPow_eq_evenOddSeriesSum_of_hasSum {T : ℕ → TensorPow M} {S : TensorPow M}
    (h : HasSum (fun n => ((n ! : ℂ))⁻¹ • T n) S) :
    Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv S =
      evenOddSeriesSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) := by
  have hΦ : Continuous (Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv :
      TensorPow M → Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ) :=
    continuous_id.matrix_reindex _ _
  have h' : Tendsto (fun N => evenOddPartialSum
      (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) N) atTop
      (𝓝 (Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv S)) := by
    refine ((tendsto_add_atTop_iff_nat 1).2
      ((hΦ.tendsto _).comp h.tendsto_sum_nat)).congr fun N => ?_
    rw [Function.comp_apply, evenOddPartialSum,
      ← Fin.sum_univ_eq_sum_range (fun n => ((n.factorial : ℂ))⁻¹ • T n)]
    ext i j
    simp only [Matrix.reindex_apply, Matrix.submatrix_apply,
      Matrix.sum_apply, Matrix.smul_apply, one_div,
      Complex.ofReal_inv, Complex.ofReal_natCast]
  exact (limUnder_matrix_eq_of_tendsto _ _ h').symm

end Ising2D
