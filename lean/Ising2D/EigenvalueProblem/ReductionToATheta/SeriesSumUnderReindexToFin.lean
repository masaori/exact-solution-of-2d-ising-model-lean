/-
# `TensorPow M` の級数の和を、添字を `Fin (2^M)` へ付け替えて `evenOddSeriesSum` で読む

人手の項目を持たない補助のファイルである。人手 `exponential_series_of_even_odd_power_terms` の具体版
（`ClaimExponentialSeriesOfEvenOddPowerTerms.lean`）は行列の添字を `Fin d` に取り、級数の和を部分和
`Σ_{n=0}^{N}(1/n!)_ℂ T_n`（添字 `Fin (N + 1)`）の極限 `evenOddSeriesSum` で書く。一方 `TensorPow M` の行列は
添字が `Conf M` で、級数は mathlib の `HasSum`（係数 `(n! : ℂ)⁻¹`）で書かれている。

添字の付け替え `Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv` で `HasSum` の和 `S` と各項を移す。
連続性は `Continuous.matrix_reindex`・`Continuous.matrix_submatrix` を使う。部分和の等式は、付け替えが有限和を保つことで示し、
`Finset.range (N + 1)` と `Fin (N + 1)` の添字、係数 `(n! : ℂ)⁻¹` と `(1/n!)_ℂ` を読み替える。
最後に `def_matrix_norm` の極限の値を `limUnder_matrix_eq_of_tendsto` で読む。これらは人手の行ではない。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExponentialSeriesOfEvenOddPowerTerms
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct

namespace Ising2D

open Nat Filter Topology

variable {M : ℕ}

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormSMulClass

/-- `(1/n!)_ℂ = (n!)^{-1}`: 実数の積 `(1/n!) n! = 1` の像（`real_inclusion_preserves_product`）で、`n!` の逆数の一意性を使う。 -/
theorem real_inclusion_one_div_factorial (n : ℕ) :
    ((1 / (n ! : ℝ) : ℝ) : ℂ) = ((n ! : ℂ))⁻¹ := by
  refine eq_inv_of_mul_eq_one_left ?_
  rw [← Complex.ofReal_natCast, real_inclusion_mul,
    one_div_mul_cancel (Nat.cast_ne_zero.2 (Nat.factorial_ne_zero n)), Complex.ofReal_one]

/-- 添字の付け替えは有限和を保つ（和の項の個数についての帰納法で、各段は行列の和の定義）。 -/
private theorem reindex_finite_sum : ∀ (n : ℕ) (f : Fin n → TensorPow M),
    Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (∑ i, f i) =
      ∑ i, Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (f i)
  | 0, _ => by
      rw [Fin.sum_univ_zero, Fin.sum_univ_zero]
      rfl
  | n + 1, f => by
      rw [Fin.sum_univ_succ, Fin.sum_univ_succ, ← reindex_finite_sum n]
      rfl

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
    rw [reindex_finite_sum]
    refine Finset.sum_congr rfl fun n _ => ?_
    rw [real_inclusion_one_div_factorial]
    rfl
  exact (limUnder_matrix_eq_of_tendsto _ _ h').symm

/-- 付け替えた列の部分和 `Σ_{n=0}^{N}(1/n!)_ℂ Φ(T_n)` が収束するなら、もとの級数の和（部分和 `Σ_{n=0}^{N}(1/n!)T_n` の極限）を
付け替えたものは、付け替えた列の級数の和 `evenOddSeriesSum` に等しい（`Φ^{-1}` の連続性と極限の一意性）。 -/
theorem toFinPow_limUnder_eq_evenOddSeriesSum {T : ℕ → TensorPow M}
    {L : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ}
    (h : Tendsto (fun N => evenOddPartialSum
      (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) N) atTop (𝓝 L)) :
    Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
        (limUnder atTop (fun N => ∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n)) =
      evenOddSeriesSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) := by
  have hΨ : Continuous ((Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv).symm :
      Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ → TensorPow M) :=
    continuous_id.matrix_submatrix finFunctionFinEquiv finFunctionFinEquiv
  have h' : Tendsto (fun N => ∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n) atTop
      (𝓝 ((Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv).symm L)) := by
    refine ((hΨ.tendsto _).comp h).congr fun N => ?_
    rw [Function.comp_apply, Equiv.symm_apply_eq, evenOddPartialSum,
      ← Fin.sum_univ_eq_sum_range (fun n => ((n.factorial : ℂ))⁻¹ • T n), reindex_finite_sum]
    refine Finset.sum_congr rfl fun n _ => ?_
    rw [real_inclusion_one_div_factorial]
    rfl
  rw [limUnder_matrix_eq_of_tendsto _ _ h', Equiv.apply_symm_apply]
  exact (limUnder_matrix_eq_of_tendsto _ _ h).symm

end Ising2D
