/-
# `TensorPow M` の級数の和を、添字を `Fin (2^M)` へ付け替えて `evenOddSeriesSum` で読む

人手の項目を持たない補助のファイルである。人手 `exponential_series_of_even_odd_power_terms` の具体版
（`ClaimExponentialSeriesOfEvenOddPowerTerms.lean`）は行列の添字を `Fin d` に取り、級数の和を部分和
`Σ_{n=0}^{N}(1/n!)_ℂ T_n`（添字 `Fin (N + 1)`）の極限 `evenOddSeriesSum` で書く。一方 `TensorPow M` の行列は
添字が `Conf M` で、級数は mathlib の `HasSum`（係数 `(n! : ℂ)⁻¹`）で書かれている。

添字の付け替え `Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv` で `HasSum` の和 `S` と各項を移す。
付け替えはノルムを保つので、部分和と極限との差のノルムが `0` へ収束することがそのまま移る。部分和の等式は、付け替えが有限和を保つことで示し、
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
  have h : ((1 / (n ! : ℝ) : ℝ) : ℂ) * (n ! : ℂ) = 1 := by
    rw [← Complex.ofReal_natCast, real_inclusion_mul,
      one_div_mul_cancel (Nat.cast_ne_zero.2 (Nat.factorial_ne_zero n)), Complex.ofReal_one]
  have hz : (n ! : ℂ) ≠ 0 := by
    rw [← Complex.ofReal_natCast]
    exact fun h0 => Nat.cast_ne_zero.2 (Nat.factorial_ne_zero n) (congrArg Complex.re h0)
  refine complex_mul_right_cancel_by_components hz (h.trans ?_)
  rw [complex_numbers_form_a_field_mul_comm, complex_mul_inv_cancel _ hz]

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

/-- 添字の付け替えはノルムを保つ（`def_matrix_norm` の成分の二乗和の、和の添字の付け替え）。 -/
private theorem reindex_norm (A : TensorPow M) :
    ‖Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv A‖ = ‖A‖ := by
  rw [matrix_norm_eq_sqrt_sum_sq, matrix_norm_eq_sqrt_sum_sq,
    finset_sum_real_eq_finite_sum_over_numbering _ (finFunctionFinEquiv (m := 2) (n := M)).symm.bijective]
  congr 1
  refine Finset.sum_congr rfl fun i _ => ?_
  rw [finset_sum_real_eq_finite_sum_over_numbering _ (finFunctionFinEquiv (m := 2) (n := M)).symm.bijective]
  rfl

/-- 付け替えた列の部分和は、もとの列の部分和の付け替えである。 -/
private theorem evenOddPartialSum_reindex (T : ℕ → TensorPow M) (N : ℕ) :
    evenOddPartialSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) N =
      Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
        (∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n) := by
  rw [evenOddPartialSum, ← Fin.sum_univ_eq_sum_range (fun n => ((n.factorial : ℂ))⁻¹ • T n), reindex_finite_sum]
  refine Finset.sum_congr rfl fun n _ => ?_
  rw [real_inclusion_one_div_factorial]
  rfl

/-- 付け替えた列の部分和と付け替えた行列との差のノルムは、もとの差のノルムに等しい。 -/
private theorem evenOddPartialSum_reindex_sub_norm (T : ℕ → TensorPow M) (S : TensorPow M) (N : ℕ) :
    ‖∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n - S‖ =
      ‖evenOddPartialSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) N -
        Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv S‖ := by
  rw [evenOddPartialSum_reindex, ← reindex_norm (∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n - S)]
  rfl

/-- `Σ_n (n!)^{-1} T_n` が `S` に収束する（`HasSum`）とき、添字を付け替えた `S` は
添字を付け替えた列の級数の和（部分和 `Σ_{n=0}^{N}(1/n!)_ℂ T_n` の極限 `evenOddSeriesSum`）に等しい。 -/
theorem toFinPow_eq_evenOddSeriesSum_of_hasSum {T : ℕ → TensorPow M} {S : TensorPow M}
    (h : HasSum (fun n => ((n ! : ℂ))⁻¹ • T n) S) :
    Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv S =
      evenOddSeriesSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) := by
  have h' : Tendsto (fun N => evenOddPartialSum
      (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) N) atTop
      (𝓝 (Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv S)) :=
    -- `‖Σ_{n=0}^{N}(1/n!)T_n − S‖ → 0` を、付け替えた列の差のノルムへ移す
    tendsto_iff_norm_sub_tendsto_zero.2
      (((tendsto_add_atTop_iff_nat 1).2 (tendsto_iff_norm_sub_tendsto_zero.1 h.tendsto_sum_nat)).congr fun N =>
        evenOddPartialSum_reindex_sub_norm T S N)
  exact (limUnder_matrix_eq_of_tendsto _ _ h').symm

/-- 付け替えた列の部分和 `Σ_{n=0}^{N}(1/n!)_ℂ Φ(T_n)` が収束するなら、もとの級数の和（部分和 `Σ_{n=0}^{N}(1/n!)T_n` の極限）を
付け替えたものは、付け替えた列の級数の和 `evenOddSeriesSum` に等しい（付け替えがノルムを保つことと極限の一意性）。 -/
theorem toFinPow_limUnder_eq_evenOddSeriesSum {T : ℕ → TensorPow M}
    {L : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ}
    (h : Tendsto (fun N => evenOddPartialSum
      (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) N) atTop (𝓝 L)) :
    Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv
        (limUnder atTop (fun N => ∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n)) =
      evenOddSeriesSum (fun n => Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv (T n)) := by
  have h' : Tendsto (fun N => ∑ n ∈ Finset.range (N + 1), ((n ! : ℂ))⁻¹ • T n) atTop
      (𝓝 ((Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv).symm L)) := by
    refine tendsto_iff_norm_sub_tendsto_zero.2 ((tendsto_iff_norm_sub_tendsto_zero.1 h).congr fun N => ?_)
    rw [evenOddPartialSum_reindex_sub_norm, Equiv.apply_symm_apply]
  rw [limUnder_matrix_eq_of_tendsto _ _ h', Equiv.apply_symm_apply]
  exact (limUnder_matrix_eq_of_tendsto _ _ h).symm

end Ising2D
