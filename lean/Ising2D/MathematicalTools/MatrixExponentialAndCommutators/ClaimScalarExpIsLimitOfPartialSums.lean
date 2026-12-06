/-
# 数の exp は部分和の極限（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* ラベル **`scalar_exp_is_limit_of_partial_sums`**

原文の主張: `K ∈ {ℝ, ℂ}`、`x ∈ K` について `Σ_{k=0}^{N} x^k/k! → exp(x)`（`N → ∞`）。

| 人手 | Lean |
| --- | --- |
| `K = ℂ` | `CheckFermiSetup.complex_exp_partial_sum_tendsto` |
| `K = ℝ` | `real_exp_partial_sum_tendsto` |

人手の証明の段の Lean は無く、mathlib の `NormedSpace.expSeries_div_hasSum_exp`（`Complex.exp_eq_exp_ℂ`・`Real.exp_eq_exp_ℝ` で
Lean の数の exp へ読み替える）で閉じる。Lean の級数の和は `Finset.range n` の上の和なので、人手の `Σ_{k=0}^{N}`
（`Finset.range (N + 1)`）へ添字を `N ↦ N + 1` で送る（`Filter.tendsto_add_atTop_nat`）。
`K = ℂ` の宣言の名前は、これを最初に使った章「V̌' の固有値」の置き場の名前空間 `CheckFermiSetup` のまま持つ。
-/
import Mathlib.Analysis.SpecialFunctions.Exponential

namespace Ising2D

open Filter Topology

/-- **原文 `scalar_exp_is_limit_of_partial_sums`**（係数の集合 `K → ℂ`）: `Σ_{k=0}^{K} z^k/k! → exp(z)`。
本文のこの主張の欄 `lean` の主の宣言で、`complex_exp_of_real_argument`・`exp_of_diagonal_matrix`・
`eigenvalues_of_check_Vprime` の具体版が引く。人手の証明の段の Lean は無く、
mathlib の `NormedSpace.expSeries_div_hasSum_exp`（`Complex.exp_eq_exp_ℂ` で `Complex.exp` へ読み替える）で閉じる。
添字は `K ↦ K + 1` で送る。 -/
theorem CheckFermiSetup.complex_exp_partial_sum_tendsto (z : ℂ) :
    Tendsto (fun K => ∑ k ∈ Finset.range (K + 1), z ^ k / (k.factorial : ℂ)) atTop (𝓝 (Complex.exp z)) := by
  have h := NormedSpace.expSeries_div_hasSum_exp z
  rw [← Complex.exp_eq_exp_ℂ] at h
  exact (h.tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)

/-- **原文 `scalar_exp_is_limit_of_partial_sums`**（係数の集合 `K → ℝ`）: `Σ_{k=0}^{N} x^k/k! → exp(x)`。
`complex_exp_of_real_argument` の具体版が引く。人手の証明の段の Lean は無く、
mathlib の `NormedSpace.expSeries_div_hasSum_exp`（`Real.exp_eq_exp_ℝ` で `Real.exp` へ読み替える）で閉じる。
添字は `N ↦ N + 1` で送る。 -/
theorem real_exp_partial_sum_tendsto (x : ℝ) :
    Tendsto (fun N => ∑ k ∈ Finset.range (N + 1), x ^ k / (k.factorial : ℝ)) atTop (𝓝 (Real.exp x)) := by
  have h := NormedSpace.expSeries_div_hasSum_exp x
  rw [← Real.exp_eq_exp_ℝ] at h
  exact (h.tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)

end Ising2D
