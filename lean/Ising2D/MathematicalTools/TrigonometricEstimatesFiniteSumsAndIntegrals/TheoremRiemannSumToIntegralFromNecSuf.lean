/-
# 等間隔点の平均は積分に収束する（具体版を必要十分版から導く）

具体版 `TheoremRiemannSumToIntegral.lean`（人手のラベル `riemann_sum_to_integral`）の連続度・誤差評価・収束を、
必要十分版 `Ising2D/NecSuf/RiemannSum.lean`（任意の有界閉区間 `[a,b]`、添字 `k ∈ Finset.range M`）の
`a = 0`, `b = 2π`, `μ = k+1` への特殊化として得る。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRiemannSumToIntegral
import Ising2D.NecSuf.RiemannSum

namespace Ising2D

open Filter MeasureTheory
open scoped Topology

/-- 必要十分版の代表点（`a = 0`, `b = 2π`, `μ = k+1`）は具体版の代表点 `tagPoint` と一致する。 -/
theorem tag_eq_tagPoint (δ : ℝ) (M : ℕ) (k : ℕ) :
    NecSuf.tag 0 (2 * Real.pi) M δ k = tagPoint δ M (k + 1) := by
  unfold NecSuf.tag tagPoint
  push_cast
  ring

/-- 添字の付け替え `μ = k+1` を代表点に適用した形。 -/
theorem sum_Icc_eq_sum_range_tag (g : ℝ → ℝ) (δ : ℝ) (M : ℕ) :
    ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)
      = ∑ k ∈ Finset.range M, g (NecSuf.tag 0 (2 * Real.pi) M δ k) := by
  rw [sum_Icc_one_eq_sum_range (fun μ => g (tagPoint δ M μ)) M]
  exact Finset.sum_congr rfl fun k _ => by rw [tag_eq_tagPoint]

/-- 具体版の連続度 `continuityModulus g h` は必要十分版の `NecSuf.modulus g 0 (2π) h` と定義として等しい。 -/
theorem continuityModulus_eq_necSuf_modulus (g : ℝ → ℝ) (h : ℝ) :
    continuityModulus g h = NecSuf.modulus g 0 (2 * Real.pi) h := rfl

/-- 具体版の誤差評価 `riemann_sum_to_integral_error` を、必要十分版
`NecSuf.abs_integral_sub_riemann_sum_le_modulus` の `a = 0`, `b = 2π` への特殊化から得る。 -/
theorem riemann_sum_to_integral_error_of_necSuf
    {g : ℝ → ℝ} (hg : Continuous g) {δ : ℝ} (hδ0 : 0 ≤ δ) (hδ1 : δ ≤ 1)
    {M : ℕ} (hM : M ≠ 0) :
    |1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)
      - 1 / (2 * Real.pi) * ∫ t in (0:ℝ)..(2 * Real.pi), g t|
      ≤ continuityModulus g (2 * Real.pi / M) := by
  have hpi : (0 : ℝ) < 2 * Real.pi := by positivity
  have hMpos : (0 : ℝ) < M := by exact_mod_cast Nat.pos_of_ne_zero hM
  have hmain := NecSuf.abs_integral_sub_riemann_sum_le_modulus (g := g) (a := 0)
    (b := 2 * Real.pi) hg (le_of_lt hpi) hδ0 hδ1 hM
  simp only [sub_zero] at hmain
  rw [sum_Icc_eq_sum_range_tag, continuityModulus_eq_necSuf_modulus]
  have hMne : (M : ℝ) ≠ 0 := ne_of_gt hMpos
  have hpine : (2 : ℝ) * Real.pi ≠ 0 := ne_of_gt hpi
  set S := ∑ k ∈ Finset.range M, g (NecSuf.tag 0 (2 * Real.pi) M δ k) with hS
  set I := ∫ t in (0:ℝ)..(2 * Real.pi), g t with hI
  have hrw : 1 / (M : ℝ) * S - 1 / (2 * Real.pi) * I
      = -(1 / (2 * Real.pi)) * (I - 2 * Real.pi / M * S) := by
    field_simp
    ring
  rw [hrw, abs_mul, abs_neg, abs_of_pos (show (0:ℝ) < 1 / (2 * Real.pi) by positivity)]
  calc 1 / (2 * Real.pi) * |I - 2 * Real.pi / M * S|
      ≤ 1 / (2 * Real.pi) * (2 * Real.pi * NecSuf.modulus g 0 (2 * Real.pi)
          (2 * Real.pi / M)) := mul_le_mul_of_nonneg_left hmain (by positivity)
    _ = NecSuf.modulus g 0 (2 * Real.pi) (2 * Real.pi / M) := by field_simp

/-- 具体版の収束 `riemann_sum_to_integral` を、必要十分版 `NecSuf.tendsto_riemann_sum` の
`a = 0`, `b = 2π` への特殊化から得る。 -/
theorem riemann_sum_to_integral_of_necSuf
    {g : ℝ → ℝ} (hg : Continuous g) {δ : ℝ} (hδ0 : 0 ≤ δ) (hδ1 : δ ≤ 1) :
    Tendsto (fun M : ℕ => 1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ))
      atTop (𝓝 (1 / (2 * Real.pi) * ∫ t in (0:ℝ)..(2 * Real.pi), g t)) := by
  have hpi : (0 : ℝ) < 2 * Real.pi := by positivity
  have h := NecSuf.tendsto_riemann_sum (g := g) (a := 0) (b := 2 * Real.pi) hg
    (by simpa using hpi) hδ0 hδ1
  simp only [sub_zero] at h
  refine h.congr fun M => ?_
  rw [sum_Icc_eq_sum_range_tag]

end Ising2D
