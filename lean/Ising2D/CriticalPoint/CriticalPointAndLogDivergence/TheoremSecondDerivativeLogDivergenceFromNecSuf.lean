/-
# `G' = (1/4π)∫ ∂γ/∂κ`・`G'' = (1/4π)∫ ∂²γ/∂κ²`（具体版を必要十分版から導く）

具体版 `TheoremSecondDerivativeLogDivergence.lean` の `hasDerivAt_Gfun_pos`・`hasDerivAt_Gfirst_pos`（人手のラベルは
`second_derivative_log_divergence` の Step 1。`κ > 0` で (R5) を 2 回使う）の主張を、必要十分版
`Ising2D/NecSuf/DiffUnderIntegral.lean` の `hasDerivAt_integral_of_continuousOn` の
`a = 0`, `b = 2π`, `s = (κ/2, 3κ/2)`, `x₀ = κ` への特殊化から得る（被積分関数は 1 回目が `g = γ`, `g' = ∂γ/∂κ`、
2 回目が `g = ∂γ/∂κ`, `g' = ∂²γ/∂κ²`）。

具体版の Step 1 は長方形 `[0,2π]×[κ/2, 3κ/2]` のコンパクト性から `∂γ/∂κ`（2 回目は `∂²γ/∂κ²`）の
上界 `C` を取り、優関数を定数 `C` とする。必要十分版は同じ段を開集合 `s` の中の閉球で行う。
`κ < 0` への帰着（人手の Step 0）は具体版の `hasDerivAt_Gfun`・`hasDerivAt_Gfirst` が行う。
-/
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.TheoremSecondDerivativeLogDivergence
import Ising2D.NecSuf.DiffUnderIntegral

namespace Ising2D

open scoped Topology

/-- `s = (κ/2, 3κ/2)` の上で `[0,2π]×s` は具体版 (4) の長方形 `[0,2π]×[κ/2, 3κ/2]` に含まれる。 -/
theorem uIcc_prod_Ioo_subset_rect_of_necSuf {κ : ℝ} :
    Set.uIcc 0 (2 * Real.pi) ×ˢ Set.Ioo (κ / 2) (3 * κ / 2)
      ⊆ Set.Icc 0 (2 * Real.pi) ×ˢ Set.Icc (κ / 2) (3 * κ / 2) := by
  rw [Set.uIcc_of_le (by positivity)]
  exact Set.prod_mono le_rfl Set.Ioo_subset_Icc_self

/-- `hasDerivAt_Gfun_pos` を、`NecSuf.hasDerivAt_integral_of_continuousOn` の `g = γ`, `g' = ∂γ/∂κ`,
`[a,b] = [0,2π]`, `s = (κ/2, 3κ/2)` への特殊化から得る。 -/
theorem hasDerivAt_Gfun_pos_of_necSuf {κ : ℝ} (hκ : 0 < κ) : HasDerivAt Gfun (Gfirst κ) κ := by
  have hr : 0 < κ / 2 := by linarith
  have h := NecSuf.hasDerivAt_integral_of_continuousOn (g := gammaK) (g' := dgammaK)
    (a := 0) (b := 2 * Real.pi) (x₀ := κ) (s := Set.Ioo (κ / 2) (3 * κ / 2)) isOpen_Ioo
    ⟨by linarith, by linarith⟩
    (fun x _ => (continuous_gammaK_fixed x).continuousOn)
    ((continuousOn_dgammaK hr).mono uIcc_prod_Ioo_subset_rect_of_necSuf)
    (fun t _ x hx => hasDerivAt_gammaK t (ne_of_gt (lt_trans hr hx.1)))
  have hpos := h.const_mul (1 / (4 * Real.pi))
  change HasDerivAt Gfun
    ((1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), dgammaK θ κ) κ at hpos
  change HasDerivAt Gfun (deriv Gfun κ) κ
  rw [hpos.deriv]
  exact hpos

/-- `hasDerivAt_Gfirst_pos` を、`NecSuf.hasDerivAt_integral_of_continuousOn` の `g = ∂γ/∂κ`, `g' = ∂²γ/∂κ²`,
`[a,b] = [0,2π]`, `s = (κ/2, 3κ/2)` への特殊化から得る。 -/
theorem hasDerivAt_Gfirst_pos_of_necSuf {κ : ℝ} (hκ : 0 < κ) : HasDerivAt Gfirst (Gsecond κ) κ := by
  have hr : 0 < κ / 2 := by linarith
  have h := NecSuf.hasDerivAt_integral_of_continuousOn (g := dgammaK) (g' := d2gammaK)
    (a := 0) (b := 2 * Real.pi) (x₀ := κ) (s := Set.Ioo (κ / 2) (3 * κ / 2)) isOpen_Ioo
    ⟨by linarith, by linarith⟩
    (fun x hx => (continuous_dgammaK_fixed (ne_of_gt (lt_trans hr hx.1))).continuousOn)
    ((continuousOn_d2gammaK hr).mono uIcc_prod_Ioo_subset_rect_of_necSuf)
    (fun t _ x hx => hasDerivAt_dgammaK t (ne_of_gt (lt_trans hr hx.1)))
  have hpos := h.const_mul (1 / (4 * Real.pi))
  have hnear : Gfirst =ᶠ[𝓝 κ]
      (fun x => (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), dgammaK θ x) := by
    filter_upwards [eventually_gt_nhds hκ] with x hx
    exact Gfirst_eq_integral_pos hx
  have hpos' := hpos.congr_of_eventuallyEq hnear
  change HasDerivAt Gfirst (deriv Gfirst κ) κ
  rw [hpos'.deriv]
  exact hpos'

end Ising2D
