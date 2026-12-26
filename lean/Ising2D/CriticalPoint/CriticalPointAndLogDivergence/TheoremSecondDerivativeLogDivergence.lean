/-
# `|G''(κ) - (1/2π) log(1/|κ|)| ≤ 6/5`（`0 < |κ| ≤ 1/2`）— 自由エネルギーの 2 階微分の対数発散

人手証明（正本は `structured-latex/content/critical_point_and_log_divergence.ts`）:
- `critical_011_theorem_second_derivative_log_divergence`
  （ラベル `second_derivative_log_divergence`）

**具体版**（人手証明と同じ抽象度）。必要十分版は
- `Ising2D/NecSuf/DiffUnderIntegral.lean`（積分記号下の微分 = 原文の (R5)。本ファイルは import せず、
  Step 1 の `hasDerivAt_Gfun_pos`・`hasDerivAt_Gfirst_pos` の証明の中で (R5) を mathlib の優関数の形で受ける。
  特殊化としての導出は `TheoremSecondDerivativeLogDivergenceFromNecSuf.lean`）
- `Ising2D/NecSuf/LogDivergentIntegral.lean`（対数発散の本体）

Step 4〜7 の途中の定数（`|R| ≤ 1.621`・`T ≤ 3.615`・Step 6 の `2.201`・総合の `6.731`）は本文と同じである。
本文が `remark_real_analysis_escape_chapter_E` から持ち込む初等関数の値の数値の評価は、`step6_bound`・
`second_derivative_log_divergence_pos` の証明の中の段で、mathlib の指数関数の級数の評価から受ける。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimNonnegativeRealSquareIsMonotone
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.ClaimGammaDerivativesInKappa
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.DefinitionKappaAndCritical
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSineIntegralTwoSided
import Mathlib.Analysis.Calculus.ParametricIntervalIntegral
import Mathlib.Analysis.Complex.ExponentialBounds
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAtLeastOne
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhAtMostArgumentTimesCosh
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimRealLogOfProduct
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhStrictlyIncreasing
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimRealLogStrictlyIncreasing
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealStrictOrder
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfPositiveRealIsPositive
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerUnconditional
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimRealAbsoluteValueBoundsTriangleAndProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpPositive
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhIsOdd

namespace Ising2D

open Real MeasureTheory intervalIntegral
open scoped Topology

/-- 原文の `G(κ) := (1/4π)∫_0^{2π} γ(θ,κ) dθ`。 -/
noncomputable def Gfun (κ : ℝ) : ℝ :=
  (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), gammaK θ κ

/-- `exp(-x)` は `exp x` の逆数である（`real_exp_positive` の `exp x · exp(-x) = 1`）。数値の評価で使う。 -/
private theorem exp_neg_eq_inv (x : ℝ) : Real.exp (-x) = (Real.exp x)⁻¹ :=
  eq_inv_of_mul_eq_one_right (real_exp_mul_exp_neg x)

/-- **人手定義 `def_integral_of_gamma_G`** の `G(κ) := (1/4π)∫_0^{2π} γ(θ,κ) dθ`。 -/
theorem Gfun_eq_integral_gammaK (κ : ℝ) :
    Gfun κ = (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), gammaK θ κ :=
  rfl

/-- `G'` は `G` の導関数。正側の積分表示は Step 1 で示す。 -/
noncomputable def Gfirst (κ : ℝ) : ℝ :=
  deriv Gfun κ

/-- `G''` は `G'` の導関数。正側の積分式は Step 1、負側の偶性は Step 0 で示す。 -/
noncomputable def Gsecond (κ : ℝ) : ℝ :=
  deriv Gfirst κ

set_option maxHeartbeats 1000000 in
/-- **人手証明 Step 1**（(R5) の 1 回目）: `0 < κ` で `G' = (1/4π)∫ ∂γ/∂κ`。

人手の段: `gamma_derivatives_in_kappa` (4) より `γ` と `∂γ/∂κ` は長方形 `[0,2π]×[κ₁,κ₂]`（`0 < κ₁ ≤ κ ≤ κ₂`）上連続なので、
(R5) を適用する。(R5) は本文が章の冒頭（`remark_real_analysis_escape_chapter_E`）で外から持ち込むと
宣言した事実で、mathlib には連続性だけを仮定した形が無い。証明の中で、長方形がコンパクトであることから
`∂γ/∂κ` の上界 `C` を取り、mathlib の優関数の形
`intervalIntegral.hasDerivAt_integral_of_dominated_loc_of_deriv_le` に定数 `C` を優関数として渡して受ける。
`κ < 0` は人手の Step 0 のとおり `hasDerivAt_Gfun` で偶関数性から帰着する。 -/
private theorem hasDerivAt_Gfun_integral_pos {κ : ℝ} (hκ : 0 < κ) :
    HasDerivAt Gfun
      ((1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), dgammaK θ κ) κ := by
  have hr : 0 < κ / 2 := by linarith
  -- 人手 Step 1 の長方形の `κ` の側 `[κ₁,κ₂]`。人手は `0 < κ₁ ≤ κ ≤ κ₂` とだけ書き、値を定めない。
  -- Lean は `κ₁ := κ/2`、`κ₂ := 3κ/2` に取る（`κ` を中心とする半径 `κ/2` の閉区間）
  have hrect : Metric.closedBall κ (κ / 2) = Set.Icc (κ / 2) (3 * κ / 2) := by
    rw [Real.closedBall_eq_Icc]; congr 1 <;> ring
  have hne : ∀ x ∈ Metric.closedBall κ (κ / 2), x ≠ 0 := by
    intro x hx
    rw [hrect] at hx
    exact ne_of_gt (lt_of_lt_of_le hr hx.1)
  -- `gamma_derivatives_in_kappa` (4): `∂γ/∂κ` は長方形 `[0,2π]×[κ₁,κ₂]` 上連続
  have hcont : ContinuousOn (fun p : ℝ × ℝ => dgammaK p.1 p.2)
      (Set.uIcc 0 (2 * Real.pi) ×ˢ Metric.closedBall κ (κ / 2)) := by
    rw [Set.uIcc_of_le (real_product_of_positives_is_positive _ _ real_zero_less_than_two pi_is_positive).le, hrect]
    exact continuousOn_dgammaK hr
  -- (R5) を mathlib の優関数の形で受けるための段: コンパクトな長方形上の連続関数は有界
  obtain ⟨C, hC⟩ :=
    (isCompact_uIcc.prod (isCompact_closedBall κ (κ / 2))).exists_bound_of_continuousOn hcont
  -- (R5)（外から持ち込む積分記号下の微分。mathlib の優関数の形）
  have h := (intervalIntegral.hasDerivAt_integral_of_dominated_loc_of_deriv_le
    (μ := volume) (a := 0) (b := 2 * Real.pi)
    (F := fun x θ => gammaK θ x) (F' := fun x θ => dgammaK θ x) (bound := fun _ => C)
    (Metric.ball_mem_nhds κ hr)
    -- 次の 3 つは mathlib の優関数の形が求める θ についての可測性・可積分性（Lean だけの段）
    (Filter.Eventually.of_forall fun x => (continuous_gammaK_fixed x).aestronglyMeasurable)
    ((continuous_gammaK_fixed κ).intervalIntegrable _ _)
    (continuous_dgammaK_fixed (ne_of_gt hκ)).aestronglyMeasurable
    (Filter.Eventually.of_forall fun θ hθ x hx =>
      hC (θ, x) (Set.mk_mem_prod (Set.uIoc_subset_uIcc hθ) (Metric.ball_subset_closedBall hx)))
    intervalIntegrable_const
    -- `gamma_derivatives_in_kappa` (2): `∂γ/∂κ` は `γ` の `κ` についての導関数（人手 Step 1 は (4) だけを引く）
    (Filter.Eventually.of_forall fun θ _ x hx =>
      hasDerivAt_gammaK θ (hne x (Metric.ball_subset_closedBall hx)))).2
  exact h.const_mul (1 / (4 * Real.pi))

/-- Step 1 の正側で `G'` を被積分関数の導関数の積分として得る。 -/
theorem Gfirst_eq_integral_pos {κ : ℝ} (hκ : 0 < κ) :
    Gfirst κ = (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), dgammaK θ κ := by
  exact (hasDerivAt_Gfun_integral_pos hκ).deriv

theorem hasDerivAt_Gfun_pos {κ : ℝ} (hκ : 0 < κ) : HasDerivAt Gfun (Gfirst κ) κ := by
  have h := hasDerivAt_Gfun_integral_pos hκ
  rw [Gfirst, h.deriv]
  exact h

set_option maxHeartbeats 1000000 in
/-- **人手証明 Step 1**（(R5) の 2 回目）: `0 < κ` で `G'' = (1/4π)∫ ∂²γ/∂κ²`。

人手の段は 1 回目と同じで、`gamma_derivatives_in_kappa` (4) の `∂γ/∂κ` と `∂²γ/∂κ²` の長方形上の連続性に
(R5) を適用する。(R5) の受け方と長方形の取り方も 1 回目と同じ。 -/
private theorem hasDerivAt_Gfirst_integral_pos {κ : ℝ} (hκ : 0 < κ) :
    HasDerivAt Gfirst
      ((1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), d2gammaK θ κ) κ := by
  have hr : 0 < κ / 2 := by linarith
  -- 人手 Step 1 の長方形の `κ` の側 `[κ₁,κ₂]`。Lean は 1 回目と同じく `κ₁ := κ/2`、`κ₂ := 3κ/2` に取る
  have hrect : Metric.closedBall κ (κ / 2) = Set.Icc (κ / 2) (3 * κ / 2) := by
    rw [Real.closedBall_eq_Icc]; congr 1 <;> ring
  have hne : ∀ x ∈ Metric.closedBall κ (κ / 2), x ≠ 0 := by
    intro x hx
    rw [hrect] at hx
    exact ne_of_gt (lt_of_lt_of_le hr hx.1)
  -- `gamma_derivatives_in_kappa` (4): `∂²γ/∂κ²` は長方形 `[0,2π]×[κ₁,κ₂]` 上連続
  have hcont : ContinuousOn (fun p : ℝ × ℝ => d2gammaK p.1 p.2)
      (Set.uIcc 0 (2 * Real.pi) ×ˢ Metric.closedBall κ (κ / 2)) := by
    rw [Set.uIcc_of_le (real_product_of_positives_is_positive _ _ real_zero_less_than_two pi_is_positive).le, hrect]
    exact continuousOn_d2gammaK hr
  -- (R5) を mathlib の優関数の形で受けるための段: コンパクトな長方形上の連続関数は有界
  obtain ⟨C, hC⟩ :=
    (isCompact_uIcc.prod (isCompact_closedBall κ (κ / 2))).exists_bound_of_continuousOn hcont
  -- (R5)（外から持ち込む積分記号下の微分。mathlib の優関数の形）
  have h := (intervalIntegral.hasDerivAt_integral_of_dominated_loc_of_deriv_le
    (μ := volume) (a := 0) (b := 2 * Real.pi)
    (F := fun x θ => dgammaK θ x) (F' := fun x θ => d2gammaK θ x) (bound := fun _ => C)
    (Metric.ball_mem_nhds κ hr)
    -- 次の 3 つは mathlib の優関数の形が求める θ についての可測性・可積分性（Lean だけの段）
    (Filter.eventually_of_mem (Metric.ball_mem_nhds κ hr) fun x hx =>
      (continuous_dgammaK_fixed (hne x (Metric.ball_subset_closedBall hx))).aestronglyMeasurable)
    ((continuous_dgammaK_fixed (ne_of_gt hκ)).intervalIntegrable _ _)
    (continuous_d2gammaK_fixed (ne_of_gt hκ)).aestronglyMeasurable
    (Filter.Eventually.of_forall fun θ hθ x hx =>
      hC (θ, x) (Set.mk_mem_prod (Set.uIoc_subset_uIcc hθ) (Metric.ball_subset_closedBall hx)))
    intervalIntegrable_const
    -- `gamma_derivatives_in_kappa` (2): `∂²γ/∂κ²` は `∂γ/∂κ` の `κ` についての導関数（人手 Step 1 は (4) だけを引く）
    (Filter.Eventually.of_forall fun θ _ x hx =>
      hasDerivAt_dgammaK θ (hne x (Metric.ball_subset_closedBall hx)))).2
  have hpos := h.const_mul (1 / (4 * Real.pi))
  have heq : Gfirst =ᶠ[𝓝 κ]
      (fun x => (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), dgammaK θ x) := by
    filter_upwards [eventually_gt_nhds hκ] with x hx
    exact Gfirst_eq_integral_pos hx
  exact hpos.congr_of_eventuallyEq heq

theorem hasDerivAt_Gfirst_pos {κ : ℝ} (hκ : 0 < κ) : HasDerivAt Gfirst (Gsecond κ) κ := by
  have h := hasDerivAt_Gfirst_integral_pos hκ
  rw [Gsecond, h.deriv]
  exact h

/-- Step 1 の正側の積分式。 -/
theorem Gsecond_eq_integral_pos {κ : ℝ} (hκ : 0 < κ) :
    Gsecond κ = (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), d2gammaK θ κ := by
  exact (hasDerivAt_Gfirst_integral_pos hκ).deriv

/-- **人手証明 Step 1 の帰結**: `|G'(κ)| ≤ 1/2`（`0 < κ`。人手の Step 1 は Step 0 で `κ > 0` に帰着した後の段）。
`κ < 0` へは Step 0 の `|G'(−κ)| = |G'(κ)|`（`abs_Gfirst_neg`）で広げる（`abs_Gfirst_le`）。 -/
theorem abs_Gfirst_le_pos {κ : ℝ} (hκ : 0 < κ) : |Gfirst κ| ≤ 1 / 2 := by
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  have hbound : ‖∫ θ in (0:ℝ)..(2 * Real.pi), dgammaK θ κ‖ ≤ 1 * |2 * Real.pi - 0| := by
    refine intervalIntegral.norm_integral_le_of_norm_le_const ?_
    intro t _
    -- `gamma_derivatives_in_kappa` (3) の `|∂γ/∂κ| ≤ 1`（Lean は `κ ≠ 0` で示す）
    simpa [Real.norm_eq_abs] using abs_dgammaK_le_one t (ne_of_gt hκ)
  simp only [Real.norm_eq_abs] at hbound
  -- 本文の準備の `0 < 4π` と `0 < 1/(4π)` の鎖
  have h4pi : (0:ℝ) < 4 * Real.pi := real_product_of_positives_is_positive _ _ (by norm_num) hpi
                                        -- `pi_is_positive` と `real_product_of_positives_is_positive`
  have h4pine : 4 * Real.pi ≠ 0 := fun h => ((real_lt_iff_le_and_ne 0 _).1 h4pi).2 h.symm
                                        -- `def_real_strict_order` の `≠` の側（`x → 0, y → 4π`）と等号の対称律
  have hinv4pi : 0 < (4 * Real.pi)⁻¹ := real_inverse_of_positive_is_positive _ h4pi
                                        -- `real_inverse_of_positive_is_positive`（`a → 4π`）
  have h1div4pi : 0 < 1 / (4 * Real.pi) := by
    simpa only [one_div] using hinv4pi
                                        -- `def_real_quotient`（`y → 1, z → 4π`）の表示
  rw [Gfirst_eq_integral_pos hκ, real_abs_of_product,
    (real_abs_of_nonneg_and_of_neg _).1 h1div4pi.le]
  rw [(real_abs_of_nonneg_and_of_neg _).1
    (by linarith [pi_is_positive] : (0:ℝ) ≤ 2 * Real.pi - 0)] at hbound
  rw [div_mul_eq_mul_div, div_le_div_iff₀ h4pi (by norm_num)]
  nlinarith [hbound, hpi]

/-! ## Step 2: 半区間への折り返し -/

theorem Sfun_two_pi_sub (θ κ : ℝ) : Sfun (2 * Real.pi - θ) κ = Sfun θ κ := by
  simp only [Sfun]
  congr 2
  rw [show (2 * Real.pi - θ) / 2 = Real.pi - θ / 2 by ring,  -- `ℝ` の四則
    imported_real_sin_pi_sub]  -- `real_cos_sin_and_pi_used_without_proof` の π から引いた角の正弦

theorem d2gammaK_two_pi_sub (θ κ : ℝ) : d2gammaK (2 * Real.pi - θ) κ = d2gammaK θ κ := by
  simp only [d2gammaK, gammaK, Sfun_two_pi_sub]

/-- **人手証明 Step 2**（(R6) の使用）: `∫_0^{2π} = 2∫_0^{π}`。 -/
theorem integral_fold {κ : ℝ} (hκ : κ ≠ 0) :
    (∫ θ in (0:ℝ)..(2 * Real.pi), d2gammaK θ κ)
      = 2 * ∫ θ in (0:ℝ)..Real.pi, d2gammaK θ κ := by
  have hcont : Continuous fun θ : ℝ => d2gammaK θ κ := continuous_d2gammaK_fixed hκ
  have hsplit : (∫ θ in (0:ℝ)..Real.pi, d2gammaK θ κ)
      + (∫ θ in Real.pi..(2 * Real.pi), d2gammaK θ κ)
      = ∫ θ in (0:ℝ)..(2 * Real.pi), d2gammaK θ κ :=
    intervalIntegral.integral_add_adjacent_intervals
      (hcont.intervalIntegrable _ _) (hcont.intervalIntegrable _ _)
  have hrefl : (∫ θ in Real.pi..(2 * Real.pi), d2gammaK θ κ)
      = ∫ θ in (0:ℝ)..Real.pi, d2gammaK θ κ := by
    have h := intervalIntegral.integral_comp_sub_left (a := (0:ℝ)) (b := Real.pi)
      (fun θ => d2gammaK θ κ) (2 * Real.pi)
    simp only [d2gammaK_two_pi_sub] at h
    rw [show (2 * Real.pi - Real.pi) = Real.pi by ring,
      show (2 * Real.pi - 0) = 2 * Real.pi by ring] at h
    exact h.symm
  rw [hrefl] at hsplit
  linarith [hsplit]

end Ising2D

namespace Ising2D

open Real MeasureTheory intervalIntegral

/-! ## Step 3: 2 つの項への分解 -/

/-- `J := ∫_0^π dθ/√(S(1+S))`。 -/
noncomputable def Jint (κ : ℝ) : ℝ := ∫ θ in (0:ℝ)..Real.pi, (Real.sqrt (Qfun θ κ))⁻¹

/-- `I := ∫_0^π dθ/√S`（原文の `∫_0^π dθ/√S`）。 -/
noncomputable def Iint (κ : ℝ) : ℝ := ∫ θ in (0:ℝ)..Real.pi, (Real.sqrt (Sfun θ κ))⁻¹

/-- `T := ∫_0^π sinh²κ cosh γ / sinh³γ dθ`。 -/
noncomputable def Tint (κ : ℝ) : ℝ :=
  ∫ θ in (0:ℝ)..Real.pi,
    Real.sinh κ ^ 2 * (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ))

/-- 人手証明 Step 3 の `r := √S > 0`。`r ≥ 0` と `r² = S > 0` から `r ≠ 0` を示す。 -/
private theorem sqrt_Sfun_pos (θ : ℝ) {κ : ℝ} (hκ : κ ≠ 0) :
    0 < Real.sqrt (Sfun θ κ) := by
  have hS : 0 < Sfun θ κ := Sfun_pos_of_ne_zero θ hκ
  have hrnonneg : 0 ≤ Real.sqrt (Sfun θ κ) := (real_sqrt_nonneg_and_sq _ hS.le).1
  have hrsq : Real.sqrt (Sfun θ κ) ^ 2 = Sfun θ κ :=
    (real_sqrt_nonneg_and_sq _ hS.le).2
  have hrne : Real.sqrt (Sfun θ κ) ≠ 0 := by
    intro hrzero
    have hSzero : Sfun θ κ = 0 := by simpa [hrzero] using hrsq.symm
    exact (ne_of_gt hS) hSzero
  exact lt_of_le_of_ne hrnonneg (Ne.symm hrne)

theorem continuous_Jintegrand {κ : ℝ} (hκ : κ ≠ 0) :
    Continuous fun θ : ℝ => (Real.sqrt (Qfun θ κ))⁻¹ := by
  refine (continuous_sqrtQfun_fixed κ).inv₀ ?_
  intro θ; exact ne_of_gt (sqrt_Qfun_pos θ hκ)

theorem continuous_Iintegrand {κ : ℝ} (hκ : κ ≠ 0) :
    Continuous fun θ : ℝ => (Real.sqrt (Sfun θ κ))⁻¹ := by
  refine ((continuous_Sfun_fixed κ).sqrt).inv₀ ?_
  intro θ
  exact ne_of_gt (sqrt_Sfun_pos θ hκ)

theorem continuous_Tintegrand {κ : ℝ} (hκ : κ ≠ 0) :
    Continuous fun θ : ℝ =>
      Real.sinh κ ^ 2 * (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ)) := by
  refine Continuous.div ?_ ?_ ?_
  · exact continuous_const.mul (continuous_const.add
      (continuous_const.mul (continuous_Sfun_fixed κ)))
  · exact (continuous_const.mul (continuous_Qfun_fixed κ)).mul (continuous_sqrtQfun_fixed κ)
  · intro θ
    have h1 := Qfun_pos_of_ne_zero θ hκ
    have h2 := sqrt_Qfun_pos θ hκ
    -- 分母は正の連続な関数の積
    exact ne_of_gt (real_product_of_positives_is_positive _ _
      (real_product_of_positives_is_positive _ _ (by norm_num) h1) h2)

/-- **人手証明 Step 3**: `∫_0^π ∂²γ/∂κ² dθ = (cosh κ/2) J - T`。 -/
theorem integral_d2gammaK_eq {κ : ℝ} (hκ : κ ≠ 0) :
    (∫ θ in (0:ℝ)..Real.pi, d2gammaK θ κ) = Real.cosh κ / 2 * Jint κ - Tint κ := by
  have hfun : (fun θ : ℝ => d2gammaK θ κ)
      = fun θ : ℝ => Real.cosh κ / 2 * (Real.sqrt (Qfun θ κ))⁻¹
        - Real.sinh κ ^ 2 * (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ)) := by
    funext θ
    -- `gamma_derivatives_in_kappa` (1) の `sinh γ = 2√(S(1+S))`・`cosh γ = 1+2S` で `S` の式へ書き換える
    have hQ0 : 0 < Qfun θ κ := Qfun_pos_of_ne_zero θ hκ
    have hsq : Real.sqrt (Qfun θ κ) ^ 2 = Qfun θ κ := (real_sqrt_nonneg_and_sq _ hQ0.le).2
    have h3 : (2 * Real.sqrt (Qfun θ κ)) ^ 3 = 8 * Qfun θ κ * Real.sqrt (Qfun θ κ) := by
      have hx : (2 * Real.sqrt (Qfun θ κ)) ^ 3
          = 8 * Real.sqrt (Qfun θ κ) ^ 2 * Real.sqrt (Qfun θ κ) := by ring
      rw [hx, hsq]
    rw [d2gammaK, sinh_gammaK, cosh_gammaK, h3]
    congr 1
    -- `cosh κ/(2q) = (cosh κ/2)·q⁻¹`（ℝ の四則）
    rw [← div_div, div_eq_mul_inv]
  rw [hfun]
  rw [intervalIntegral.integral_sub
    (((continuous_Jintegrand hκ).const_mul _).intervalIntegrable _ _)
    ((continuous_Tintegrand hκ).intervalIntegrable _ _)]
  rw [intervalIntegral.integral_const_mul]
  rfl

/-! ## Step 4: `J` の評価 -/

theorem Sfun_le_cosh_sq (θ κ : ℝ) : Sfun θ κ ≤ Real.cosh (κ / 2) ^ 2 := by
  have h := cosh_sq_eq_one_add_sinh_sq (κ / 2)
  -- `real_cos_sin_and_pi_used_without_proof` の上界
  have hs : Real.sin (θ / 2) ^ 2 ≤ 1 := imported_real_sin_sq_le_one (θ / 2)
  simp only [Sfun]
  linarith

/-- `S ≥ 0` なら `√(S(1+S)) = √S √(1+S)`（両辺は `0` 以上で二乗が等しい。`definition_of_sqrt_r_positive` と
`nonnegative_real_order_from_squares`）。 -/
private theorem sqrt_Qfun_eq {θ κ : ℝ} (hS : 0 ≤ Sfun θ κ) :
    Real.sqrt (Qfun θ κ) = Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ) := by
  have h1S : 0 ≤ 1 + Sfun θ κ := by linarith
  have hQ : 0 ≤ Qfun θ κ := mul_nonneg hS h1S
  obtain ⟨hr, hr2⟩ := real_sqrt_nonneg_and_sq _ hS
  obtain ⟨ht, ht2⟩ := real_sqrt_nonneg_and_sq _ h1S
  obtain ⟨hq, hq2⟩ := real_sqrt_nonneg_and_sq _ hQ
  have hrt : 0 ≤ Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ) := mul_nonneg hr ht
  have hsq : (Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)) ^ 2 = Real.sqrt (Qfun θ κ) ^ 2 :=
    calc (Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)) ^ 2
        = Real.sqrt (Sfun θ κ) ^ 2 * Real.sqrt (1 + Sfun θ κ) ^ 2 := by ring
      _ = Sfun θ κ * (1 + Sfun θ κ) := by rw [hr2, ht2]
      _ = Real.sqrt (Qfun θ κ) ^ 2 := by rw [hq2, Qfun]
  exact le_antisymm (nonnegative_real_order_from_squares hq hrt hsq.ge)
    (nonnegative_real_order_from_squares hrt hq hsq.le)

/-- **人手証明 Step 4 の各点評価**: `0 ≤ 1/√S - 1/√(S(1+S)) ≤ cosh(κ/2)/2`。 -/
theorem inv_sqrt_diff_S_Q {θ κ : ℝ} (hκ : κ ≠ 0) :
    0 ≤ (Real.sqrt (Sfun θ κ))⁻¹ - (Real.sqrt (Qfun θ κ))⁻¹ ∧
      (Real.sqrt (Sfun θ κ))⁻¹ - (Real.sqrt (Qfun θ κ))⁻¹ ≤ Real.cosh (κ / 2) / 2 := by
  have hS : 0 < Sfun θ κ := Sfun_pos_of_ne_zero θ hκ
  set a : ℝ := Real.sqrt (Sfun θ κ) with ha
  set v : ℝ := Real.sqrt (1 + Sfun θ κ) with hv
  have hapos : 0 < a := by simpa only [ha] using sqrt_Sfun_pos θ hκ
  have hasq : a ^ 2 = Sfun θ κ := (real_sqrt_nonneg_and_sq _ hS.le).2  -- `definition_of_sqrt_r_positive` の `r^2 = S`
  have hvsq : v ^ 2 = 1 + Sfun θ κ := (real_sqrt_nonneg_and_sq _ (by linarith)).2  -- `definition_of_sqrt_r_positive` の `t^2 = 1 + S`
  have hv1 : 1 ≤ v := by
    have hvnonneg : 0 ≤ v := (real_sqrt_nonneg_and_sq _ (by linarith)).1
    by_contra h
    have hvlt : v < 1 := lt_of_not_ge h
    have hprod : 0 < (1 - v) * (1 + v) :=
      real_product_of_positives_is_positive _ _ (sub_pos.mpr hvlt) (by linarith)
    nlinarith [hprod, hvsq]
  have hQ : Real.sqrt (Qfun θ κ) = a * v := by
    rw [ha, hv, sqrt_Qfun_eq hS.le]
  rw [hQ]
  have hvpos : 0 < v := by linarith
  have hav : 0 < a * v := real_product_of_positives_is_positive _ _ hapos hvpos
  have hdiff : a⁻¹ - (a * v)⁻¹ = (v - 1) / (a * v) := by
    rw [eq_div_iff hav.ne', sub_mul, inv_mul_cancel₀ hav.ne', ← mul_assoc,
      inv_mul_cancel₀ hapos.ne', one_mul]
  rw [hdiff]
  constructor
  · exact div_nonneg (sub_nonneg.mpr hv1) hav.le
  · rw [div_le_div_iff₀ hav (by norm_num)]
    have hacosh : a ≤ Real.cosh (κ / 2) := by
      apply nonnegative_real_order_from_squares hapos.le (cosh_pos_of_two_cosh_pos _).le
      rw [hasq]
      exact Sfun_le_cosh_sq θ κ
    have hkey : 2 * (v - 1) ≤ a ^ 2 * v := by
      rw [hasq]
      nlinarith [hv1, hvsq]
    nlinarith [hkey, hacosh, hapos, hv1]

/-- **人手証明 Step 4**: `|J - I| ≤ π cosh(κ/2)/2`。 -/
theorem abs_Jint_sub_Iint {κ : ℝ} (hκ : κ ≠ 0) :
    0 ≤ Iint κ - Jint κ ∧ Iint κ - Jint κ ≤ Real.pi * Real.cosh (κ / 2) / 2 := by
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  have hiI : IntervalIntegrable (fun θ : ℝ => (Real.sqrt (Sfun θ κ))⁻¹) volume 0 Real.pi :=
    (continuous_Iintegrand hκ).intervalIntegrable _ _
  have hiJ : IntervalIntegrable (fun θ : ℝ => (Real.sqrt (Qfun θ κ))⁻¹) volume 0 Real.pi :=
    (continuous_Jintegrand hκ).intervalIntegrable _ _
  have hsub : Iint κ - Jint κ
      = ∫ θ in (0:ℝ)..Real.pi,
          ((Real.sqrt (Sfun θ κ))⁻¹ - (Real.sqrt (Qfun θ κ))⁻¹) :=
    (intervalIntegral.integral_sub hiI hiJ).symm
  rw [hsub]
  constructor
  · refine intervalIntegral.integral_nonneg hpi.le ?_
    intro θ _
    exact (inv_sqrt_diff_S_Q hκ).1
  · have hle : (∫ θ in (0:ℝ)..Real.pi,
        ((Real.sqrt (Sfun θ κ))⁻¹ - (Real.sqrt (Qfun θ κ))⁻¹))
        ≤ ∫ _θ in (0:ℝ)..Real.pi, Real.cosh (κ / 2) / 2 := by
      refine intervalIntegral.integral_mono_on hpi.le (hiI.sub hiJ)
        (continuous_const.intervalIntegrable _ _) ?_
      intro θ _
      exact (inv_sqrt_diff_S_Q hκ).2
    rw [intervalIntegral.integral_const] at hle
    simp only [smul_eq_mul, real_minus_zero_is_self] at hle
    linarith [hle]

end Ising2D

namespace Ising2D

open Real MeasureTheory intervalIntegral

/-! ## Step 5: `T` の評価 -/

/-- 各点評価の第 1 段: `(1+2S)/(8Q√Q) ≤ 1/(4S√S)`。 -/
theorem coshgamma_div_sinhgamma_cube_le {θ κ : ℝ} (hκ : κ ≠ 0) :
    (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ))
      ≤ 1 / (4 * Sfun θ κ * Real.sqrt (Sfun θ κ)) := by
  have hS : 0 < Sfun θ κ := Sfun_pos_of_ne_zero θ hκ
  set a : ℝ := Real.sqrt (Sfun θ κ) with ha
  set v : ℝ := Real.sqrt (1 + Sfun θ κ) with hv
  have hapos : 0 < a := by simpa only [ha] using sqrt_Sfun_pos θ hκ
  have hasq : a ^ 2 = Sfun θ κ := (real_sqrt_nonneg_and_sq _ hS.le).2  -- `definition_of_sqrt_r_positive` の `r^2 = S`
  have hvsq : v ^ 2 = 1 + Sfun θ κ := (real_sqrt_nonneg_and_sq _ (by linarith)).2  -- `definition_of_sqrt_r_positive` の `t^2 = 1 + S`
  have hv1 : 1 ≤ v := by
    have hvnonneg : 0 ≤ v := (real_sqrt_nonneg_and_sq _ (by linarith)).1
    by_contra h
    have hvlt : v < 1 := lt_of_not_ge h
    have hprod : 0 < (1 - v) * (1 + v) :=
      real_product_of_positives_is_positive _ _ (sub_pos.mpr hvlt) (by linarith)
    nlinarith [hprod, hvsq]
  have hQ : Real.sqrt (Qfun θ κ) = a * v := by
    rw [ha, hv, sqrt_Qfun_eq hS.le]
  have hQval : Qfun θ κ = Sfun θ κ * (1 + Sfun θ κ) := rfl
  rw [hQ, hQval]
  -- `S > 0`、`1 + S > 0`、`r > 0`、`t > 0` から、二つの分母は正
  have h1S : 0 < 1 + Sfun θ κ := by linarith
  have hvpos : 0 < v := by linarith
  have hden1 : 0 < 8 * (Sfun θ κ * (1 + Sfun θ κ)) * (a * v) :=
    real_product_of_positives_is_positive _ _
      (real_product_of_positives_is_positive _ _ (by norm_num)
        (real_product_of_positives_is_positive _ _ hS h1S))
      (real_product_of_positives_is_positive _ _ hapos hvpos)
  have h4Sa : 0 < 4 * Sfun θ κ * a :=
    real_product_of_positives_is_positive _ _
      (real_product_of_positives_is_positive _ _ (by norm_num) hS) hapos
  rw [div_le_div_iff₀ hden1 h4Sa]
  have hkey : 1 + 2 * Sfun θ κ ≤ 2 * (1 + Sfun θ κ) * v := by
    nlinarith [hv1, hvsq]
  nlinarith [mul_le_mul_of_nonneg_left hkey
    h4Sa.le, hapos, hS, hv1]

/-- 各点評価の第 2 段（単調性）。 -/
theorem inv_pow_three_half_mono {w S : ℝ} (hw : 0 < w) (hle : w ≤ S) :
    1 / (4 * S * Real.sqrt S) ≤ 1 / (4 * w * Real.sqrt w) := by
  have hS : 0 < S := lt_of_lt_of_le hw hle
  have hsw : 0 < Real.sqrt w := sqrt_of_positive_real_is_positive w hw
  have hsS : 0 < Real.sqrt S := sqrt_of_positive_real_is_positive S hS
  have hsle : Real.sqrt w ≤ Real.sqrt S :=
    nonnegative_real_order_from_squares (real_sqrt_nonneg_and_sq _ hw.le).1 (real_sqrt_nonneg_and_sq _ hS.le).1
      (by rw [(real_sqrt_nonneg_and_sq _ hw.le).2, (real_sqrt_nonneg_and_sq _ hS.le).2]; exact hle)
                                      -- `nonnegative_real_order_from_squares`
  have hden (x : ℝ) (hx : 0 < x) (hsx : 0 < Real.sqrt x) : 0 < 4 * x * Real.sqrt x :=
    real_product_of_positives_is_positive _ _
      (real_product_of_positives_is_positive _ _ (by norm_num) hx) hsx
  rw [div_le_div_iff₀ (hden S hS hsS) (hden w hw hsw)]
  nlinarith [hsle, hsw, hw, hle]

/-- **人手証明 Step 5**: `0 ≤ T ≤ 2 cosh²(κ/2)/c_0`。 -/
theorem Tint_le {κ : ℝ} (hκ : 0 < κ) :
    0 ≤ Tint κ ∧ Tint κ ≤ 2 * Real.cosh (κ / 2) ^ 2 / c0 := by
  have hκ0 : κ ≠ 0 := ne_of_gt hκ
  have hδ : 0 < Real.sinh (κ / 2) := real_sinh_pos_of_pos (by linarith)
  have hc0 : 0 < c0 := c0_pos
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  have hiT : IntervalIntegrable (fun θ : ℝ =>
      Real.sinh κ ^ 2 * (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ)))
      volume 0 Real.pi := (continuous_Tintegrand hκ0).intervalIntegrable _ _
  -- `w = δ² + c₀²θ²/4 ≥ δ² > 0`
  have hwpos_all (θ : ℝ) : (0:ℝ) < Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4 :=
    add_pos_of_pos_of_nonneg (pow_pos hδ 2)
      (div_nonneg (mul_nonneg (sq_nonneg _) (sq_nonneg _)) (by norm_num))
  have hcompare : IntervalIntegrable (fun θ : ℝ => Real.sinh κ ^ 2 / 4 *
      ((Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4)
        * Real.sqrt (Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4))⁻¹) volume 0 Real.pi := by
    apply Continuous.intervalIntegrable
    refine continuous_const.mul (Continuous.inv₀ ?_ ?_)
    · fun_prop
    · intro θ
      have h1 : (0:ℝ) < Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4 := hwpos_all θ
      have h2 : 0 < Real.sqrt (Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4) :=
        sqrt_of_positive_real_is_positive _ h1
      exact ne_of_gt (real_product_of_positives_is_positive _ _ h1 h2)
  constructor
  · refine intervalIntegral.integral_nonneg hpi.le ?_
    intro θ _
    have h1 := Qfun_pos_of_ne_zero θ hκ0
    have h2 := sqrt_Qfun_pos θ hκ0
    have h3 := (Sfun_nonneg θ κ)
    exact div_nonneg (mul_nonneg (sq_nonneg _) (by linarith))
      (real_product_of_positives_is_positive _ _
        (real_product_of_positives_is_positive _ _ (by norm_num) h1) h2).le
  · -- 各点評価
    have hpt : ∀ θ ∈ Set.Icc (0:ℝ) Real.pi,
        Real.sinh κ ^ 2 * (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ))
          ≤ Real.sinh κ ^ 2 / 4 *
            ((Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4)
              * Real.sqrt (Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4))⁻¹ := by
      intro θ hθ
      obtain ⟨h0, hπ⟩ := hθ
      set w : ℝ := Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4 with hw
      have hwpos : 0 < w := by rw [hw]; exact hwpos_all θ
      have hwle : w ≤ Sfun θ κ := by
        have hsin := (elementary_sine_bounds_linear h0 hπ).1
        have hc0nn : (0:ℝ) ≤ c0 * (θ / 2) := mul_nonneg c0_pos.le (by linarith)
        have hsin0 : 0 ≤ Real.sin (θ / 2) := le_trans hc0nn hsin
        have hsq : (c0 * (θ / 2)) ^ 2 ≤ Real.sin (θ / 2) ^ 2 :=
          nonnegative_real_square_is_monotone hc0nn hsin0 hsin
        simp only [Sfun, hw]
        nlinarith [hsq]
      have h1 := coshgamma_div_sinhgamma_cube_le (θ := θ) hκ0
      have h2 := inv_pow_three_half_mono hwpos hwle
      have hsinh2 : (0:ℝ) ≤ Real.sinh κ ^ 2 := sq_nonneg _
      have hchain : (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ))
          ≤ 1 / (4 * w * Real.sqrt w) := le_trans h1 h2
      have hrw : Real.sinh κ ^ 2 * (1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ))
          = Real.sinh κ ^ 2 * ((1 + 2 * Sfun θ κ) / (8 * Qfun θ κ * Real.sqrt (Qfun θ κ))) := by
        ring
      have hrw2 : Real.sinh κ ^ 2 / 4 * (w * Real.sqrt w)⁻¹
          = Real.sinh κ ^ 2 * (1 / (4 * w * Real.sqrt w)) := by
        rw [mul_assoc 4 w, ← div_div, one_div (w * Real.sqrt w) |>.symm]; ring
      rw [hrw, hrw2]
      exact mul_le_mul_of_nonneg_left hchain hsinh2
    have hmono := intervalIntegral.integral_mono_on hpi.le hiT hcompare hpt
    have hconst : (∫ θ in (0:ℝ)..Real.pi, Real.sinh κ ^ 2 / 4 *
        ((Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4)
          * Real.sqrt (Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4))⁻¹)
        = Real.sinh κ ^ 2 / 4 * ∫ θ in (0:ℝ)..Real.pi,
          ((Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4)
            * Real.sqrt (Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4))⁻¹ :=
      intervalIntegral.integral_const_mul _ _
    have hint := integral_inv_pow_three_half_pi (δ := Real.sinh (κ / 2)) (a := c0) hδ hc0
    have hsinhsq : Real.sinh κ ^ 2 = 4 * Real.sinh (κ / 2) ^ 2 * Real.cosh (κ / 2) ^ 2 := by
      rw [sinh_eq_two_sinh_half_mul_cosh_half κ]; ring
    have hfin : Real.sinh κ ^ 2 / 4 * (2 / (c0 * Real.sinh (κ / 2) ^ 2))
        = 2 * Real.cosh (κ / 2) ^ 2 / c0 := by
      have hcancel : Real.sinh (κ / 2) ^ 2 * (Real.sinh (κ / 2) ^ 2)⁻¹ = 1 :=
        mul_inv_cancel₀ (pow_ne_zero 2 hδ.ne')
      calc Real.sinh κ ^ 2 / 4 * (2 / (c0 * Real.sinh (κ / 2) ^ 2))
          = 2 * Real.cosh (κ / 2) ^ 2 / c0 *
              (Real.sinh (κ / 2) ^ 2 * (Real.sinh (κ / 2) ^ 2)⁻¹) := by rw [hsinhsq]; ring
        _ = 2 * Real.cosh (κ / 2) ^ 2 / c0 := by rw [hcancel, mul_one]
    have hnn : (0:ℝ) ≤ Real.sinh κ ^ 2 / 4 := div_nonneg (sq_nonneg _) (by norm_num)
    calc Tint κ ≤ _ := hmono
      _ = Real.sinh κ ^ 2 / 4 * ∫ θ in (0:ℝ)..Real.pi,
            ((Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4)
              * Real.sqrt (Real.sinh (κ / 2) ^ 2 + c0 ^ 2 * θ ^ 2 / 4))⁻¹ := hconst
      _ ≤ Real.sinh κ ^ 2 / 4 * (2 / (c0 * Real.sinh (κ / 2) ^ 2)) :=
          mul_le_mul_of_nonneg_left hint hnn
      _ = 2 * Real.cosh (κ / 2) ^ 2 / c0 := hfin

end Ising2D

namespace Ising2D

open Real MeasureTheory intervalIntegral

/-! ## Step 6, 7: 総合 -/

theorem two_pi_mul_Gsecond {κ : ℝ} (hκ : 0 < κ) :
    2 * Real.pi * Gsecond κ = Real.cosh κ / 2 * Jint κ - Tint κ := by
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  rw [Gsecond_eq_integral_pos hκ, integral_fold (ne_of_gt hκ), integral_d2gammaK_eq (ne_of_gt hκ)]
  -- `2π·(1/(4π))·2 = 1`（`π ≠ 0`、ℝ の四則）
  have hcancel : Real.pi * Real.pi⁻¹ = 1 := mul_inv_cancel₀ hpi.ne'
  calc 2 * Real.pi * (1 / (4 * Real.pi) * (2 * (Real.cosh κ / 2 * Jint κ - Tint κ)))
      = Real.pi * Real.pi⁻¹ * (Real.cosh κ / 2 * Jint κ - Tint κ) := by ring
    _ = Real.cosh κ / 2 * Jint κ - Tint κ := by rw [hcancel, one_mul]

set_option maxHeartbeats 1000000 in
/-- **人手証明 Step 6**: `|cosh κ · log(π/δ) − log(1/κ)| ≤ 2.201`
（`0 < κ ≤ 1/2`、`δ = sinh(κ/2)`）。本文 `second_derivative_log_divergence` の Step 6 の鎖と 1 段ずつ対応させる。
本文が `remark_real_analysis_escape_chapter_E` から持ち込む数値の評価（`cosh(1/4) ≤ 1.0315`・`log cosh(1/4) ≤ 0.0310`・
`cosh(1/2) ≤ 1.1277`・`0.6931 ≤ log 2 ≤ 0.6932`・`log(2π) ≤ 1.8380`）は、証明の中の段で mathlib の指数関数の級数の評価
（`Real.exp_bound'`・`Real.sum_le_exp_of_nonneg`・`Real.quadratic_le_exp_of_nonneg`）と `Real.log_two_lt_d9`・`Real.log_two_gt_d9` から受ける。
本文が引く `sinh_at_least_argument`・`sinh_at_most_argument_times_cosh`・`cosh_half_angle_formula`・`cosh_monotone_on_nonnegative` は、
それぞれ具体版 `sinh_at_least_argument`・`sinh_at_most_argument_times_cosh`・`cosh_eq_one_add_two_sinh_half_sq`・
`cosh_monotone_on_nonnegative` で引く。 -/
theorem step6_bound {κ : ℝ} (h0 : 0 < κ) (h1 : κ ≤ 1/2) :
    |Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ)| ≤ 2.201 := by
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  -- `real_cos_sin_and_pi_used_without_proof` の円周率の数値
  have hpil : (3.141592:ℝ) ≤ Real.pi := imported_real_pi_bounds.1
  have hpiu : Real.pi ≤ 3.141593 := imported_real_pi_bounds.2
  -- 対数の単調性（`real_log_strictly_increasing`。等号のときは両辺が等しい）
  have hlogle : ∀ u v : ℝ, 0 < u → u ≤ v → Real.log u ≤ Real.log v := fun u v hu huv =>
    huv.eq_or_lt.elim (fun h => h ▸ le_rfl)
      (fun h => (real_log_strictly_increasing hu (hu.trans h) h).le)
  -- `log 1 = 0`（`real_log_of_product` を `1 · 1 = 1` に当てる）
  have hlog1 : Real.log 1 = 0 := by
    have h := (real_log_of_product real_zero_less_than_one real_zero_less_than_one).2
    rw [one_mul] at h
    linarith
  -- 数値の評価（`remark_real_analysis_escape_chapter_E` が持ち込むもの）
  have hE14u : Real.exp (1/4) ≤ 1.2840267 := by
    have h := Real.exp_bound' (x := 1/4) (by norm_num) (by norm_num) (n := 5) (by norm_num)
    norm_num [Finset.sum_range_succ, Nat.factorial] at h
    linarith
  have hE14l : 1.2840169 ≤ Real.exp (1/4) := by
    have h := Real.sum_le_exp_of_nonneg (x := 1/4) (by norm_num) 5
    norm_num [Finset.sum_range_succ, Nat.factorial] at h
    linarith
  have hcosh14' : Real.cosh (1/4) ≤ 1.03142 := by
    rw [Real.cosh_eq, exp_neg_eq_inv]
    have : (Real.exp (1/4))⁻¹ ≤ 0.778806 := by
      rw [inv_le_comm₀ (real_exp_positive _) (by norm_num)]
      exact le_trans (show (0.778806:ℝ)⁻¹ ≤ 1.2840169 by norm_num) hE14l
    linarith
  have hcosh14 : Real.cosh (1/4) ≤ 1.0315 := by linarith
  have hlogcosh14 : Real.log (Real.cosh (1/4)) ≤ 0.0310 := by
    have hq := Real.quadratic_le_exp_of_nonneg (x := 0.031) (by norm_num)
    calc Real.log (Real.cosh (1/4)) ≤ Real.log (Real.exp 0.031) :=
          hlogle _ _ (cosh_pos_of_two_cosh_pos _) (by linarith)
      _ = 0.0310 := by rw [Real.log_exp]; norm_num
  have hcosh12 : Real.cosh (1/2) ≤ 1.1277 := by
    have hE12u : Real.exp (1/2) ≤ 1.6487214 := by
      have h := Real.exp_bound' (x := 1/2) (by norm_num) (by norm_num) (n := 7) (by norm_num)
      norm_num [Finset.sum_range_succ, Nat.factorial] at h
      linarith
    have hE12l : 1.6487196 ≤ Real.exp (1/2) := by
      have h := Real.sum_le_exp_of_nonneg (x := 1/2) (by norm_num) 7
      norm_num [Finset.sum_range_succ, Nat.factorial] at h
      linarith
    rw [Real.cosh_eq, exp_neg_eq_inv]
    have : (Real.exp (1/2))⁻¹ ≤ 0.6065314 := by
      rw [inv_le_comm₀ (real_exp_positive _) (by norm_num)]
      exact le_trans (show (0.6065314:ℝ)⁻¹ ≤ 1.6487196 by norm_num) hE12l
    linarith
  have hlog2u : Real.log 2 ≤ 0.6932 := by have := Real.log_two_lt_d9; linarith
  have hlog2l : (0.6931:ℝ) ≤ Real.log 2 := by have := Real.log_two_gt_d9; linarith
  have hlog2pi : Real.log (2 * Real.pi) ≤ 1.8380 := by
    have hE : 2.5067822 ≤ Real.exp 0.919 := by
      have h := Real.sum_le_exp_of_nonneg (x := 0.919) (by norm_num) 10
      norm_num [Finset.sum_range_succ, Nat.factorial] at h
      linarith
    have h2 : Real.exp 1.8380 = Real.exp 0.919 * Real.exp 0.919 := by
      rw [real_scalar_exp_product]; norm_num
    have : 2 * Real.pi ≤ Real.exp 1.8380 := by rw [h2]; nlinarith
    calc Real.log (2 * Real.pi) ≤ Real.log (Real.exp 1.8380) := hlogle _ _ (real_product_of_positives_is_positive _ _ real_zero_less_than_two hpi) this
      _ = 1.8380 := Real.log_exp _
  -- 準備: δ := sinh(κ/2) と κ/2 ≤ δ ≤ (κ/2) cosh(κ/2)
  set δ : ℝ := Real.sinh (κ / 2) with hδdef
  have hδpos : 0 < δ := real_sinh_pos_of_pos (by linarith)
  have hcpos : 0 < Real.cosh (κ / 2) := cosh_pos_of_two_cosh_pos _
  have hδlb : κ / 2 ≤ δ := sinh_at_least_argument (by linarith)          -- sinh_at_least_argument
  have hδub : δ ≤ κ / 2 * Real.cosh (κ / 2) :=
    sinh_at_most_argument_times_cosh (by linarith)                       -- sinh_at_most_argument_times_cosh
  -- `cosh(κ/2) ≤ cosh(1/4)`（cosh_monotone_on_nonnegative）
  have hc14 : Real.cosh (κ / 2) ≤ Real.cosh (1/4) :=
    cosh_monotone_on_nonnegative (by linarith) (by linarith)
  -- `2/cosh(κ/2) ≤ κ/δ ≤ 2`
  have hratio_lb : 2 / Real.cosh (κ / 2) ≤ κ / δ := by
    rw [div_le_div_iff₀ hcpos hδpos]; nlinarith
  have hratio_ub : κ / δ ≤ 2 := by
    rw [div_le_iff₀ hδpos]; linarith
  -- `−log cosh(κ/2) ≤ log(κ/δ) − log 2 ≤ 0`
  have hlog2c : Real.log 2 = Real.log (2 / Real.cosh (κ / 2)) + Real.log (Real.cosh (κ / 2)) := by
    have h := (real_log_of_product (div_real_pos real_zero_less_than_two hcpos) hcpos).2
    rwa [div_mul_cancel₀ (2:ℝ) hcpos.ne'] at h
  have hρlb : -Real.log (Real.cosh (κ / 2)) ≤ Real.log (κ / δ) - Real.log 2 :=
    calc -Real.log (Real.cosh (κ / 2))
        = Real.log (2 / Real.cosh (κ / 2)) - Real.log 2 := by rw [hlog2c]; ring  -- real_log_of_product
      _ ≤ Real.log (κ / δ) - Real.log 2 := by
          have := hlogle _ _ (div_real_pos real_zero_less_than_two hcpos) hratio_lb; linarith  -- real_log_strictly_increasing
  have hρub : Real.log (κ / δ) - Real.log 2 ≤ 0 :=
    calc Real.log (κ / δ) - Real.log 2
        ≤ Real.log 2 - Real.log 2 := by
          have := hlogle _ _ (div_real_pos h0 hδpos) hratio_ub; linarith  -- real_log_strictly_increasing
      _ = 0 := sub_self _
  set ρ : ℝ := Real.log (κ / δ) - Real.log 2 with hρdef
  -- `log(π/δ) = log(1/κ) + log(2π) + ρ`
  have hlogsplit : Real.log (Real.pi / δ) = Real.log (1 / κ) + Real.log (2 * Real.pi) + ρ := by
    have hprod1 : Real.pi / δ = (1 / κ * Real.pi) * (κ / δ) := by
      have hκκ : κ⁻¹ * κ = 1 := inv_mul_cancel₀ h0.ne'
      calc Real.pi / δ = (κ⁻¹ * κ) * (Real.pi / δ) := by rw [hκκ, one_mul]
        _ = (1 / κ * Real.pi) * (κ / δ) := by ring
    have hA := (real_log_of_product
      (real_product_of_positives_is_positive _ _ (one_div_real_pos h0) hpi) (div_real_pos h0 hδpos)).2
    have hB := (real_log_of_product (one_div_real_pos h0) hpi).2
    have hC := (real_log_of_product real_zero_less_than_two hpi).2
    calc Real.log (Real.pi / δ)
        = Real.log (1 / κ) + Real.log Real.pi + Real.log (κ / δ) := by
          rw [hprod1, hA, hB]                                        -- real_log_of_product
      _ = Real.log (1 / κ) + Real.log (2 * Real.pi) + (Real.log (κ / δ) - Real.log 2) := by
          rw [hC]; ring                                              -- real_log_of_product
      _ = Real.log (1 / κ) + Real.log (2 * Real.pi) + ρ := by rw [hρdef]  -- ρ の定義
  -- `|ρ| ≤ 0.0310`
  have hlogc_nn : 0 ≤ Real.log (Real.cosh (κ / 2)) := by
    have := hlogle 1 (Real.cosh (κ / 2)) real_zero_less_than_one (cosh_at_least_one (κ / 2)); rwa [hlog1] at this
  have hρabs : |ρ| ≤ 0.0310 :=
    calc |ρ| ≤ Real.log (Real.cosh (κ / 2)) := abs_le.2 ⟨by linarith, by linarith⟩
      _ ≤ Real.log (Real.cosh (1/4)) := hlogle _ _ hcpos hc14     -- real_log_strictly_increasing
      _ ≤ 0.0310 := hlogcosh14                                      -- 数値の評価
  -- 分解
  have hdecomp : Real.cosh κ * Real.log (Real.pi / δ) - Real.log (1 / κ)
      = (Real.cosh κ - 1) * Real.log (1 / κ) + Real.cosh κ * (Real.log (2 * Real.pi) + ρ) :=
    calc Real.cosh κ * Real.log (Real.pi / δ) - Real.log (1 / κ)
        = Real.cosh κ * (Real.log (1 / κ) + Real.log (2 * Real.pi) + ρ) - Real.log (1 / κ) := by
          rw [hlogsplit]
      _ = (Real.cosh κ - 1) * Real.log (1 / κ) + Real.cosh κ * (Real.log (2 * Real.pi) + ρ) := by ring
  -- 第 1 項: `cosh κ − 1 ≤ 0.532 κ²`
  have hcm : Real.cosh κ - 1 ≤ 0.532 * κ ^ 2 :=
    calc Real.cosh κ - 1 = 2 * δ ^ 2 := by
          rw [cosh_eq_one_add_two_sinh_half_sq κ]; ring             -- cosh_half_angle_formula
      _ ≤ 2 * (κ / 2 * Real.cosh (κ / 2)) ^ 2 := by
          have := nonnegative_real_square_is_monotone hδpos.le (le_trans hδpos.le hδub) hδub; linarith         -- sinh_at_most_argument_times_cosh
      _ ≤ 2 * (κ / 2 * Real.cosh (1/4)) ^ 2 := by
          have hle := mul_le_mul_of_nonneg_left hc14 (by linarith : (0:ℝ) ≤ κ / 2)
          have hnn : 0 ≤ κ / 2 * Real.cosh (κ / 2) := mul_nonneg (by linarith) hcpos.le
          have := nonnegative_real_square_is_monotone hnn (le_trans hnn hle) hle
          linarith                                                   -- cosh_monotone_on_nonnegative
      _ = κ ^ 2 * Real.cosh (1/4) ^ 2 / 2 := by ring
      _ ≤ κ ^ 2 * 1.0315 ^ 2 / 2 := by
          have hsq := nonnegative_real_square_is_monotone (cosh_pos_of_two_cosh_pos (1/4)).le (by norm_num) hcosh14
          have := mul_le_mul_of_nonneg_left hsq (sq_nonneg κ)
          linarith                                                   -- cosh(1/4) の数値上界
      _ ≤ 0.532 * κ ^ 2 := by nlinarith [sq_nonneg κ]
  -- 第 1 項: `κ² log(1/κ) ≤ 0.1733`（`F(s) := −s² log s` に (R4)・(R3)）
  have hlog_inv : Real.log (1 / κ) = -Real.log κ := by
    have h := (real_log_of_product h0 (one_div_real_pos h0)).2
    rw [mul_one_div_cancel h0.ne', hlog1] at h
    linarith
  have hlog_half : Real.log (1/2) = -Real.log 2 := by
    have h := (real_log_of_product (by norm_num : (0:ℝ) < 1/2) real_zero_less_than_two).2
    rw [show (1/2 : ℝ) * 2 = 1 by norm_num, hlog1] at h
    linarith
  have hsq_log : κ ^ 2 * Real.log (1 / κ) ≤ 0.1733 := by
    set F : ℝ → ℝ := fun s => -(s ^ 2 * Real.log s) with hFdef
    set F' : ℝ → ℝ := fun s => s * (-2 * Real.log s - 1) with hF'def
    have hIcc : Set.uIcc κ (1/2) = Set.Icc κ (1/2) := Set.uIcc_of_le h1
    have hspos : ∀ s ∈ Set.uIcc κ (1/2), 0 < s := fun s hs => by
      rw [hIcc] at hs; linarith [hs.1]
    -- F の微分（積・恒等関数・log' = 1/x の公式）
    have hderiv : ∀ s ∈ Set.uIcc κ (1/2), HasDerivAt F (F' s) s := fun s hs => by
      have hs0 : s ≠ 0 := (hspos s hs).ne'
      have h := ((hasDerivAt_pow 2 s).mul (Real.hasDerivAt_log hs0)).neg
      refine h.congr_deriv ?_
      -- `−(2s·log s + s²·s⁻¹) = s(−2 log s − 1)`（`s²·s⁻¹ = s`、ℝ の四則）
      have hcancel : s ^ 2 * s⁻¹ = s :=
        calc s ^ 2 * s⁻¹ = s * (s * s⁻¹) := by ring
          _ = s := by rw [mul_inv_cancel₀ hs0, mul_one]
      simp only [hF'def]
      rw [hcancel]
      push_cast
      ring
    -- F' は微分可能なので連続
    have hcont : ContinuousOn F' (Set.uIcc κ (1/2)) := fun s hs => by
      have hs0 : s ≠ 0 := (hspos s hs).ne'
      exact ((hasDerivAt_id s).mul
        (((Real.hasDerivAt_log hs0).const_mul (-2)).sub_const 1)).continuousAt.continuousWithinAt
    have hint : IntervalIntegrable F' MeasureTheory.volume κ (1/2) := hcont.intervalIntegrable
    -- `0 < s ≤ 1/2` なら `F'(s) ≥ 0`
    have hF'nn : ∀ s ∈ Set.Icc κ (1/2), (0:ℝ) ≤ F' s := fun s hs => by
      have hs0 : 0 < s := by linarith [hs.1]
      have hlogs : Real.log s ≤ Real.log (1/2) := hlogle _ _ hs0 hs.2
      have : 0 ≤ -2 * Real.log s - 1 := by linarith
      exact mul_nonneg hs0.le this
    calc κ ^ 2 * Real.log (1 / κ) = F κ := by rw [hlog_inv]; simp only [hFdef]; ring
      _ = F (1/2) - ∫ s in κ..(1/2), F' s := by
          rw [intervalIntegral.integral_eq_sub_of_hasDerivAt hderiv hint]; ring  -- (R4)
      _ ≤ F (1/2) - ∫ _s in κ..(1/2), (0:ℝ) := by
          have := intervalIntegral.integral_mono_on h1 intervalIntegrable_const hint hF'nn
          linarith                                                   -- (R3) の単調性
      _ = F (1/2) := by rw [intervalIntegral.integral_zero, real_minus_zero_is_self]  -- (R4) を定数関数 0 で
      _ = 1/4 * Real.log 2 := by simp only [hFdef]; rw [hlog_half]; ring
      _ ≤ 0.1733 := by linarith
  have hlogκ_pos : 0 < Real.log (1 / κ) := by
    have h := real_log_strictly_increasing real_zero_less_than_one (one_div_real_pos h0)
      (by rw [lt_one_div real_zero_less_than_one h0]; linarith)
    rwa [hlog1] at h
  have hcm_nn : 0 ≤ Real.cosh κ - 1 := by linarith [cosh_at_least_one κ]
  have hterm1 : 0 ≤ (Real.cosh κ - 1) * Real.log (1 / κ) ∧
      (Real.cosh κ - 1) * Real.log (1 / κ) ≤ 0.093 :=
    ⟨mul_nonneg hcm_nn hlogκ_pos.le,
      calc (Real.cosh κ - 1) * Real.log (1 / κ)
          ≤ 0.532 * κ ^ 2 * Real.log (1 / κ) := mul_le_mul_of_nonneg_right hcm hlogκ_pos.le
        _ = 0.532 * (κ ^ 2 * Real.log (1 / κ)) := by ring
        _ ≤ 0.532 * 0.1733 := by linarith [hsq_log]
        _ ≤ 0.093 := by norm_num⟩
  -- 第 2 項
  have hcoshκ : Real.cosh κ ≤ Real.cosh (1/2) :=
    cosh_monotone_on_nonnegative h0.le h1                                -- cosh_monotone_on_nonnegative
  have hcoshκpos : 0 < Real.cosh κ := cosh_pos_of_two_cosh_pos κ
  have hlog2pi_nn : 0 ≤ Real.log (2 * Real.pi) := by
    have := hlogle 1 (2 * Real.pi) real_zero_less_than_one (by linarith); rwa [hlog1] at this
  have hterm2 : |Real.cosh κ * (Real.log (2 * Real.pi) + ρ)| ≤ 2.108 :=
    calc |Real.cosh κ * (Real.log (2 * Real.pi) + ρ)|
        ≤ Real.cosh κ * (|Real.log (2 * Real.pi)| + |ρ|) := by
          rw [real_abs_of_product, (real_abs_of_nonneg_and_of_neg _).1 hcoshκpos.le]
          exact mul_le_mul_of_nonneg_left (real_abs_triangle_inequality _ _) hcoshκpos.le
      _ ≤ 1.1277 * (1.8380 + 0.0310) := by
          rw [(real_abs_of_nonneg_and_of_neg _).1 hlog2pi_nn]
          exact mul_le_mul (by linarith) (by linarith)
            (add_nonneg hlog2pi_nn (real_abs_of_nonneg_and_of_neg ρ).2.2) (by norm_num)
      _ ≤ 2.108 := by norm_num
  calc |Real.cosh κ * Real.log (Real.pi / δ) - Real.log (1 / κ)|
      = |(Real.cosh κ - 1) * Real.log (1 / κ) + Real.cosh κ * (Real.log (2 * Real.pi) + ρ)| := by
        rw [hdecomp]
    _ ≤ |(Real.cosh κ - 1) * Real.log (1 / κ)| + |Real.cosh κ * (Real.log (2 * Real.pi) + ρ)| :=
        real_abs_triangle_inequality _ _
    _ ≤ 0.093 + 2.108 := by
      rw [(real_abs_of_nonneg_and_of_neg _).1 hterm1.1]
      linarith [hterm1.2]
    _ = 2.201 := by norm_num

set_option maxHeartbeats 1000000 in
/-- **人手証明 `second_derivative_log_divergence` の `κ > 0` の場合**（本文の Step 4・5・7 の数値の評価と 1 対 1）。
本文が持ち込む数値の評価 `sinh(1/4) ≤ 0.2527`・`cosh(1/4) ≤ 1.0315`・`cosh(1/2) ≤ 1.1277` は、`step6_bound` と同じく
証明の中の段で mathlib の指数関数の級数の評価から受ける。`9.8696 ≤ π²`（本文 `pi_squared_numerical_bounds`）・
`B ≤ 0.88`（本文 `sine_integral_constant_numerical_bound`）・`c₀ ≥ 0.5887`（本文 `sine_bound_constant_numerical_bounds`）は、
それぞれの具体版 `pi_squared_numerical_bounds`・`Bconst_le`・`c0_bounds` で引く。 -/
theorem second_derivative_log_divergence_pos {κ : ℝ} (h0 : 0 < κ) (h1 : κ ≤ 1/2) :
    |Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / κ)| ≤ 6/5 := by
  have hκ0 : κ ≠ 0 := ne_of_gt h0
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  -- `real_cos_sin_and_pi_used_without_proof` の円周率の数値
  have hpiu : Real.pi ≤ 3.141593 := imported_real_pi_bounds.2
  have hpil : (3.141592:ℝ) ≤ Real.pi := imported_real_pi_bounds.1
  -- 数値の評価（`remark_real_analysis_escape_chapter_E` が持ち込むもの）
  have hE14u : Real.exp (1/4) ≤ 1.2840267 := by
    have h := Real.exp_bound' (x := 1/4) (by norm_num) (by norm_num) (n := 5) (by norm_num)
    norm_num [Finset.sum_range_succ, Nat.factorial] at h
    linarith
  have hE14l : 1.2840169 ≤ Real.exp (1/4) := by
    have h := Real.sum_le_exp_of_nonneg (x := 1/4) (by norm_num) 5
    norm_num [Finset.sum_range_succ, Nat.factorial] at h
    linarith
  have hcosh14 : Real.cosh (1/4) ≤ 1.0315 := by
    rw [Real.cosh_eq, exp_neg_eq_inv]
    have : (Real.exp (1/4))⁻¹ ≤ 0.778806 := by
      rw [inv_le_comm₀ (real_exp_positive _) (by norm_num)]
      exact le_trans (show (0.778806:ℝ)⁻¹ ≤ 1.2840169 by norm_num) hE14l
    linarith
  have hsinh14 : Real.sinh (1/4) ≤ 0.2527 := by
    rw [Real.sinh_eq, exp_neg_eq_inv]
    have : 0.7787991 ≤ (Real.exp (1/4))⁻¹ := by
      rw [le_inv_comm₀ (by norm_num) (real_exp_positive _)]
      exact le_trans hE14u (show (1.2840267:ℝ) ≤ 0.7787991⁻¹ by norm_num)
    linarith
  have hcosh12 : Real.cosh (1/2) ≤ 1.1277 := by
    have hE12l : 1.6487196 ≤ Real.exp (1/2) := by
      have h := Real.sum_le_exp_of_nonneg (x := 1/2) (by norm_num) 7
      norm_num [Finset.sum_range_succ, Nat.factorial] at h
      linarith
    have hE12u : Real.exp (1/2) ≤ 1.6487214 := by
      have h := Real.exp_bound' (x := 1/2) (by norm_num) (by norm_num) (n := 7) (by norm_num)
      norm_num [Finset.sum_range_succ, Nat.factorial] at h
      linarith
    rw [Real.cosh_eq, exp_neg_eq_inv]
    have : (Real.exp (1/2))⁻¹ ≤ 0.6065314 := by
      rw [inv_le_comm₀ (real_exp_positive _) (by norm_num)]
      exact le_trans (show (0.6065314:ℝ)⁻¹ ≤ 1.6487196 by norm_num) hE12l
    linarith
  have hpi_le : Real.pi ≤ 3.1416 := by linarith
  have hpi_sq : (9.8696:ℝ) ≤ Real.pi ^ 2 := pi_squared_numerical_bounds.1  -- pi_squared_numerical_bounds
  have htwopi : (6.2831:ℝ) ≤ 2 * Real.pi := by linarith
  -- 準備: δ := sinh(κ/2)
  have hδpos : 0 < Real.sinh (κ / 2) := real_sinh_pos_of_pos (by linarith)
  -- `cosh(κ/2) ≤ cosh(1/4) ≤ 1.0315`（cosh_monotone_on_nonnegative）
  have hc14 : Real.cosh (κ / 2) ≤ 1.0315 :=
    le_trans (cosh_monotone_on_nonnegative (by linarith) (by linarith)) hcosh14
  -- `δ ≤ sinh(1/4) ≤ 0.2527`（sinh_strictly_increasing。等号のときは等しい）
  have hδub : Real.sinh (κ / 2) ≤ 0.2527 := by
    have : Real.sinh (κ / 2) ≤ Real.sinh (1/4) := by
      rcases (show κ / 2 ≤ 1/4 by linarith).eq_or_lt with h | h
      · rw [h]
      · exact (sinh_strictly_increasing h).le
    linarith
  -- `cosh κ ≤ cosh(1/2) ≤ 1.1277`（cosh_monotone_on_nonnegative）
  have hcoshκ : Real.cosh κ ≤ 1.1277 :=
    le_trans (cosh_monotone_on_nonnegative h0.le h1) hcosh12
  -- Step 4: `R := J − 2 log(π/δ)` の評価
  have hIeq : Iint κ
      = ∫ θ in (0:ℝ)..Real.pi,
          (Real.sqrt (Real.sinh (κ / 2) ^ 2 + Real.sin (θ / 2) ^ 2))⁻¹ := rfl
  have hI := sine_integral_two_sided (δ := Real.sinh (κ / 2)) hδpos
  rw [← hIeq] at hI
  have hJI := abs_Jint_sub_Iint hκ0
  have hB := Bconst_le                                               -- sine_integral_constant_numerical_bound
  -- 下界: `R ≥ −(I − J) ≥ −(π/2) cosh(κ/2)`
  have hRlb : -(Real.pi * Real.cosh (κ / 2) / 2)
      ≤ Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2)) := by
    linarith [hI.1, hJI.2]
  -- 上界: `R ≤ R₀ ≤ 2δ²/π² + B`
  have hRub : Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2))
      ≤ 2 * Real.sinh (κ / 2) ^ 2 / Real.pi ^ 2 + Bconst := by
    linarith [hI.2, hJI.1]
  have hRabs : |Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2))| ≤ 1.621 := by
    have hu : 2 * Real.sinh (κ / 2) ^ 2 / Real.pi ^ 2 + Bconst ≤ 1.621 :=
      calc 2 * Real.sinh (κ / 2) ^ 2 / Real.pi ^ 2 + Bconst
          ≤ 2 * 0.2527 ^ 2 / 9.8696 + 0.88 := by
            have hδsq := nonnegative_real_square_is_monotone hδpos.le (by norm_num) hδub
            exact add_le_add (div_le_div₀ (by norm_num)
              (mul_le_mul_of_nonneg_left hδsq (by norm_num)) (by norm_num) hpi_sq) hB
          _ ≤ 0.0130 + 0.88 := by norm_num
          _ ≤ 1.621 := by norm_num
    have hl : Real.pi * Real.cosh (κ / 2) / 2 ≤ 1.621 :=
      calc Real.pi * Real.cosh (κ / 2) / 2 ≤ 3.1416 * 1.0315 / 2 :=
            div_le_div_of_nonneg_right (mul_le_mul hpi_le hc14
              (cosh_pos_of_two_cosh_pos _).le (by norm_num)) (by norm_num)
        _ ≤ 1.6203 := by norm_num
        _ ≤ 1.621 := by norm_num
    rw [abs_le]; constructor <;> linarith
  -- Step 5: `0 ≤ T ≤ 2 cosh²(κ/2)/c₀ ≤ 2·1.0315²/0.5887 ≤ 3.615`
  have hT := Tint_le h0
  have hTub : Tint κ ≤ 3.615 := by
    have hc0 := c0_bounds                                            -- sine_bound_constant_numerical_bounds
    have hcpos : 0 < Real.cosh (κ / 2) := cosh_pos_of_two_cosh_pos _
    calc Tint κ ≤ 2 * Real.cosh (κ / 2) ^ 2 / c0 := hT.2
      _ ≤ 2 * 1.0315 ^ 2 / 0.5887 :=
          div_le_div₀ (by norm_num) (mul_le_mul_of_nonneg_left
            (nonnegative_real_square_is_monotone hcpos.le (by norm_num) hc14) (by norm_num)) (by norm_num) hc0.1
      _ ≤ 3.615 := by norm_num
  -- Step 7: 総合
  have hGs := two_pi_mul_Gsecond h0
  have hstep6 := step6_bound h0 h1
  have hdecomp : 2 * Real.pi * Gsecond κ - Real.log (1 / κ)
      = (Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ))
        + Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2)))
        - Tint κ := by
    rw [hGs]; ring
  have hmid : |Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2)))|
      ≤ 0.915 := by
    rw [real_abs_of_product,
      (real_abs_of_nonneg_and_of_neg _).1 (div_nonneg (cosh_pos_of_two_cosh_pos κ).le (by norm_num) : (0:ℝ) ≤ Real.cosh κ / 2)]
    calc Real.cosh κ / 2 * |Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2))|
        ≤ 1.1277 / 2 * 1.621 :=
          mul_le_mul (div_le_div_of_nonneg_right hcoshκ (by norm_num)) hRabs
            (real_abs_of_nonneg_and_of_neg _).2.2 (by norm_num)
      _ ≤ 0.915 := by norm_num
  have htot : |2 * Real.pi * Gsecond κ - Real.log (1 / κ)| ≤ 6.731 := by
    rw [hdecomp]
    have hTabs : |-Tint κ| = Tint κ :=
      calc |-Tint κ| = -(-Tint κ) :=
            real_absolute_value_of_nonpositive (neg_nonpos.mpr hT.1)
        _ = Tint κ := real_double_negation _
    calc |(Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ))
            + Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2)))
            - Tint κ|
        ≤ |Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ)|
            + |Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2)))|
            + |-Tint κ| := by
          have hfin := finite_sum_of_real_numbers_triangle_inequality 3 ![
            Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ),
            Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2))),
            -Tint κ]
          have htri : |(Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ))
                + Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2))) - Tint κ|
              ≤ |Real.cosh κ * Real.log (Real.pi / Real.sinh (κ / 2)) - Real.log (1 / κ)|
                + |Real.cosh κ / 2 * (Jint κ - 2 * Real.log (Real.pi / Real.sinh (κ / 2)))|
                + |-Tint κ| := by
            rw [Fin.sum_univ_three, Fin.sum_univ_three] at hfin
            rw [sub_eq_add_neg _ (Tint κ)]
            exact hfin
          exact htri
      _ ≤ 2.201 + 0.915 + 3.615 := by rw [hTabs]; linarith [hstep6, hmid, hTub]
      _ = 6.731 := by norm_num
  -- 本文の準備の `0 < 2π` と `0 < 1/(2π)` の鎖
  have h2pipos : (0:ℝ) < 2 * Real.pi :=
    real_product_of_positives_is_positive _ _ real_zero_less_than_two hpi
                                        -- `real_zero_less_than_two` と `pi_is_positive` と `real_product_of_positives_is_positive`
  have h2pine : 2 * Real.pi ≠ 0 := fun h => ((real_lt_iff_le_and_ne 0 _).1 h2pipos).2 h.symm
                                        -- `def_real_strict_order` の `≠` の側（`x → 0, y → 2π`）と等号の対称律
  have hinv2pi : 0 < (2 * Real.pi)⁻¹ := real_inverse_of_positive_is_positive _ h2pipos
                                        -- `real_inverse_of_positive_is_positive`（`a → 2π`）
  have h1div2pi : 0 < 1 / (2 * Real.pi) := by
    simpa only [one_div] using hinv2pi
                                        -- `def_real_quotient`（`y → 1, z → 2π`）の表示
  -- 本文 Step 7 の最後の鎖の 1 行目（準備の `0 < 2π`（`2π ≠ 0`）と `0 < 1/(2π)`）
  have hscale : Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / κ)
      = (1 / (2 * Real.pi)) * (2 * Real.pi * Gsecond κ - Real.log (1 / κ)) := by
    have hcancel : (2 * Real.pi)⁻¹ * (2 * Real.pi) = 1 := inv_mul_cancel₀ h2pine
    calc Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / κ)
        = ((2 * Real.pi)⁻¹ * (2 * Real.pi)) * Gsecond κ
            - (1 / (2 * Real.pi)) * Real.log (1 / κ) := by rw [hcancel, one_mul]
      _ = (1 / (2 * Real.pi)) * (2 * Real.pi * Gsecond κ - Real.log (1 / κ)) := by
          rw [one_div]; ring
  calc |Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / κ)|
      = 1 / (2 * Real.pi) * |2 * Real.pi * Gsecond κ - Real.log (1 / κ)| := by
        rw [hscale, real_abs_of_product,
          (real_abs_of_nonneg_and_of_neg _).1 h1div2pi.le]
    _ ≤ 1 / (2 * Real.pi) * 6.731 := mul_le_mul_of_nonneg_left htot h1div2pi.le
    _ = 6.731 / (2 * Real.pi) := by ring
    _ ≤ 6.731 / 6.2831 := div_le_div_of_nonneg_left (by norm_num) (by norm_num) htwopi
    _ ≤ 1.08 := by norm_num
    _ ≤ 6/5 := by norm_num

/-- `sinh_is_odd` から `Sfun` が `κ` について偶関数であることを示す。 -/
theorem Sfun_neg (θ κ : ℝ) : Sfun θ (-κ) = Sfun θ κ := by
  have hneg : (-κ) / 2 = -(κ / 2) := by ring
  rw [Sfun, Sfun, hneg, sinh_is_odd]
  ring

/-- `Sfun` の偶関数性から `gammaK` の偶関数性を示す。 -/
theorem gammaK_neg (θ κ : ℝ) : gammaK θ (-κ) = gammaK θ κ := by
  simp only [gammaK, Sfun_neg]

/-- **人手証明 Step 0 の鎖**: `G(−κ) = G(κ)`（すべての実数 `κ`）。 -/
theorem Gfun_neg (κ : ℝ) : Gfun (-κ) = Gfun κ :=
  calc Gfun (-κ)
      = (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), gammaK θ (-κ) := rfl  -- G の定義
    _ = (1 / (4 * Real.pi)) * ∫ θ in (0:ℝ)..(2 * Real.pi), gammaK θ κ := by
        simp only [gammaK_neg]
    _ = Gfun κ := rfl  -- G の定義

/-- Step 0: `G` の偶性を合成関数の微分へ当て、`G'` の奇性を得る。 -/
theorem Gfirst_eq_neg_Gfirst_neg (κ : ℝ) : Gfirst κ = -Gfirst (-κ) := by
  have hfun : (fun x => Gfun (-x)) = Gfun := funext Gfun_neg
  have h := congrArg (fun f : ℝ → ℝ => deriv f κ) hfun
  rw [deriv_comp_neg] at h
  exact h.symm

/-- Step 0: `G'` の奇性を正側で微分すると `G''` は偶関数。 -/
private theorem Gsecond_neg_of_pos {κ : ℝ} (hκ : 0 < κ) :
    Gsecond (-κ) = Gsecond κ := by
  have hpos : HasDerivAt Gfirst (Gsecond κ) (- -κ) := by
    simpa only [real_double_negation] using hasDerivAt_Gfirst_pos hκ
  have hcomp := ((hpos.comp (-κ) (hasDerivAt_neg (-κ))).neg)
  have hfun : -(Gfirst ∘ Neg.neg) = Gfirst :=
    funext fun x => (Gfirst_eq_neg_Gfirst_neg x).symm
  rw [hfun, real_times_negation_is_negation_of_product, mul_one, real_double_negation] at hcomp
  exact hcomp.deriv

/-- Step 0 の合成関数の微分から得る `G''` の偶性。 -/
theorem Gsecond_eq_Gsecond_neg (κ : ℝ) (hκ : κ ≠ 0) : Gsecond κ = Gsecond (-κ) := by
  rcases lt_or_gt_of_ne hκ with hneg | hpos
  · simpa only [real_double_negation] using Gsecond_neg_of_pos (neg_pos.mpr hneg)
  · exact (Gsecond_neg_of_pos hpos).symm

/-- **人手 `second_derivative_log_divergence` の主張の「`G` は 2 回微分可能」の 1 回目**（`κ ≠ 0`）: `G' = Gfirst`。
`κ > 0` は Step 1 の `hasDerivAt_Gfun_pos`。`κ < 0` は人手 Step 0 のとおり、`G(κ) = G(−κ)`（`Gfun_neg`）の右辺は
`κ ↦ −κ` と `G` の合成なので、合成関数の微分より `G` は `κ` でも微分可能で `G'(κ) = −G'(−κ)`
（`−κ > 0` での微分可能性は Step 1）。右辺 `−G'(−κ)` が Lean の導関数 `Gfirst κ` に一致することは
`Gfirst_eq_neg_Gfirst_neg`。積分表示は正側で Step 1 から得る。 -/
theorem hasDerivAt_Gfun {κ : ℝ} (hκ : κ ≠ 0) : HasDerivAt Gfun (Gfirst κ) κ := by
  rcases lt_or_gt_of_ne hκ with hneg | hpos
  · -- 合成関数の微分（`HasDerivAt.comp`）: (κ ↦ G(−κ))' = G'(−κ)·(−1)。
    -- `(−κ)' = −1`（`hasDerivAt_neg`）は、人手が根拠として書いていない段である。
    have hcomp : HasDerivAt (Gfun ∘ Neg.neg) (Gfirst (-κ) * (-1)) κ :=
      (hasDerivAt_Gfun_pos (neg_pos.mpr hneg)).comp κ (hasDerivAt_neg κ)
    -- G(κ) = G(−κ)（Step 0 の鎖）なので、同じ関数 G の κ での微分
    have hfun : Gfun ∘ Neg.neg = Gfun := funext Gfun_neg
    rw [hfun, real_times_negation_is_negation_of_product, mul_one, ← Gfirst_eq_neg_Gfirst_neg] at hcomp
    exact hcomp
  · exact hasDerivAt_Gfun_pos hpos

/-- **人手 `second_derivative_log_divergence` の主張の「`G` は 2 回微分可能」の 2 回目**（`κ ≠ 0`）: `G'' = Gsecond`。
`κ > 0` は Step 1 の `hasDerivAt_Gfirst_pos`。`κ < 0` は人手 Step 0 のとおり、`G'(κ) = −G'(−κ)` の右辺をもう一度 `κ` で
微分すると、合成関数の微分より `−(−1)G''(−κ) = G''(−κ)`。左辺の `G'` が Lean の `Gfirst` に一致することは
`Gfirst_eq_neg_Gfirst_neg`、`G''(−κ)` が `Gsecond κ` に一致することは `Gsecond_eq_Gsecond_neg`。積分表示は正側で Step 1 から得る。 -/
theorem hasDerivAt_Gfirst {κ : ℝ} (hκ : κ ≠ 0) : HasDerivAt Gfirst (Gsecond κ) κ := by
  rcases lt_or_gt_of_ne hκ with hneg | hpos
  · -- 合成関数の微分（`HasDerivAt.comp`）と符号を反転した関数の微分（`HasDerivAt.neg`、人手が根拠として書いていない段）:
    -- (κ ↦ −G'(−κ))' = −(G''(−κ)·(−1))。人手の `−(−1)G''(−κ)` は、積の順序を入れ替えたこの形で現れる
    have hcomp : HasDerivAt (fun x => -(Gfirst ∘ Neg.neg) x) (-(Gsecond (-κ) * (-1))) κ :=
      ((hasDerivAt_Gfirst_pos (neg_pos.mpr hneg)).comp κ (hasDerivAt_neg κ)).neg
    have hfun : (fun x => -(Gfirst ∘ Neg.neg) x) = Gfirst :=
      funext fun x => (Gfirst_eq_neg_Gfirst_neg x).symm
    rw [hfun, real_times_negation_is_negation_of_product, mul_one, real_double_negation, ← Gsecond_eq_Gsecond_neg _ hκ] at hcomp
    exact hcomp
  · exact hasDerivAt_Gfirst_pos hpos

/-- **人手証明 Step 0 の結論の片方**: `|G'(−κ)| = |G'(κ)|`。
人手はこれで `|G'(κ)| ≤ 1/2` を `κ < 0` へ広げる（`abs_Gfirst_le`）。 -/
theorem abs_Gfirst_neg (κ : ℝ) : |Gfirst (-κ)| = |Gfirst κ| :=
  calc |Gfirst (-κ)| = |-Gfirst (-κ)| := (abs_neg _).symm
    _ = |Gfirst κ| := by rw [← Gfirst_eq_neg_Gfirst_neg κ]

/-- **人手 `second_derivative_log_divergence` の主張の一つ目**: `|G'(κ)| ≤ 1/2`（`κ ≠ 0`）。
人手の Step 0 のとおり、`κ > 0` は Step 1 の `abs_Gfirst_le_pos`、`κ < 0` は `−κ > 0` に Step 1 を当て、
Step 0 の `|G'(−κ)| = |G'(κ)|`（`abs_Gfirst_neg`）で結ぶ。 -/
theorem abs_Gfirst_le {κ : ℝ} (hκ : κ ≠ 0) : |Gfirst κ| ≤ 1 / 2 := by
  rcases lt_or_gt_of_ne hκ with hneg | hpos
  · have hpos' : 0 < -κ := neg_pos.mpr hneg
    calc |Gfirst κ| = |Gfirst (-κ)| := (abs_Gfirst_neg κ).symm  -- Step 0（`κ < 0` で）
      _ ≤ 1 / 2 := abs_Gfirst_le_pos hpos'                     -- Step 1（`κ → −κ`）
  · exact abs_Gfirst_le_pos hpos

/-- `G''(−κ) = G''(κ)`（人手 Step 0 の合成関数の微分）。 -/
theorem Gsecond_neg (κ : ℝ) (hκ : κ ≠ 0) : Gsecond (-κ) = Gsecond κ :=
  (Gsecond_eq_Gsecond_neg κ hκ).symm

/-- 主張の評価 `0 < |κ| ≤ 1/2` で `|G''(κ) - (1/2π)log(1/|κ|)| ≤ 6/5`（`κ` の符号で `second_derivative_log_divergence_pos` に帰着）。 -/
theorem second_derivative_log_divergence_abs {κ : ℝ} (h0 : κ ≠ 0) (h1 : |κ| ≤ 1/2) :
    |Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / |κ|)| ≤ 6/5 := by
  rcases lt_or_gt_of_ne h0 with hneg | hpos
  · have hpos' : 0 < -κ := by linarith
    have habs : |κ| = -κ := (real_abs_of_nonneg_and_of_neg _).2.1 hneg
    rw [habs, ← Gsecond_neg κ h0]
    exact second_derivative_log_divergence_pos hpos' (by rw [← habs]; exact h1)
  · have habs : |κ| = κ := (real_abs_of_nonneg_and_of_neg _).1 hpos.le
    rw [habs]
    exact second_derivative_log_divergence_pos hpos (by rw [← habs]; exact h1)

/-! ## 主張の括弧の中: `G` は自由エネルギーの積分項そのもの -/

section FreeEnergyIntegralTerm

open Filter
open scoped Topology

/-- **人手証明 Step 1 の恒等式**: 等方な場合の `γ(θ)`（章 012 の `gammaFn`）は
章 020 の `γ(θ, κ(K))`（`gammaK`）に一致する。`isotropic_gamma_in_kappa` そのもの。 -/
theorem gammaFn_isoParam_eq_gammaK (K : ℝ) (hK : 0 < K) (θ : ℝ) :
    gammaFn (isoParam K hK) θ = gammaK θ (kappaK K) := by
  -- `isotropic_gamma_in_kappa` の右辺は、`gamma_derivatives_in_kappa` の記法の `γ(θ,κ(K))` を書き下した式
  rw [gammaFn_isoParam K hK θ, gammaK_def]

/-- **人手証明 Step 1**: 等方な場合、自由エネルギーの積分項は `G(κ(K))` に一致する。 -/
theorem integral_gammaFn_isoParam (K : ℝ) (hK : 0 < K) :
    1 / (4 * Real.pi) * ∫ θ in (0:ℝ)..(2 * Real.pi), gammaFn (isoParam K hK) θ
      = Gfun (kappaK K) := by
  -- `G` の定義（`second_derivative_log_divergence` の主張）と、被積分関数の一致
  rw [Gfun_eq_integral_gammaK]
  simp only [gammaFn_isoParam_eq_gammaK K hK]

/-- **人手 `second_derivative_log_divergence` の主張の括弧の中**: `G` は `onsager_exact_solution` の自由エネルギーの
積分項そのもので、等方な場合 `K_1 = K_2 = K` には `isotropic_gamma_in_kappa` により `κ(K)` だけの関数になる。
すなわち `(1/M) log c(M)` の `M → ∞` の極限は `(1/2)log(2 sinh 2K) + G(κ(K))` である。 -/
theorem Gfun_kappaK_is_integral_term_of_free_energy (K : ℝ) (hK : 0 < K) :
    Tendsto (fun M : ℕ => 1 / (M : ℝ) * Real.log (physicalRayleighSup M K K))
      atTop (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * K)) + Gfun (kappaK K))) := by
  -- `onsager_exact_solution` の `M → ∞` の極限の側を `K_1 = K_2 = K` で取る
  have h := (onsager_exact_solution_unconditional (isoParam K hK)).2
  -- 積分項は `G(κ(K))`
  rw [integral_gammaFn_isoParam K hK] at h
  exact h

/-- 本文末尾の `G''(κ) → +∞` を、任意の下界 `M` に対する近傍の幅で述べたもの。 -/
theorem Gsecond_diverges_to_infinity :
    ∀ M : ℝ, ∃ η : ℝ, 0 < η ∧ ∀ κ : ℝ, 0 < |κ| → |κ| ≤ η → M ≤ Gsecond κ := by
  intro M
  let a : ℝ := 2 * Real.pi * (M + 6 / 5)
  let η : ℝ := min (1 / 2) (Real.exp (-a))
  have hpi : 0 < Real.pi := pi_is_positive
  have h2pi : 0 < 2 * Real.pi := real_product_of_positives_is_positive _ _ real_zero_less_than_two hpi
  have hη : 0 < η := lt_min (by norm_num) (real_exp_positive (-a))
  refine ⟨η, hη, ?_⟩
  intro κ hκ hκη
  have hhalf : |κ| ≤ 1 / 2 := hκη.trans (min_le_left _ _)
  have hexp : Real.exp a * Real.exp (-a) = 1 := by
    rw [real_scalar_exp_product]
    have hsum : a + -a = 0 := add_neg_cancel a
    rw [hsum, real_scalar_exp_zero]
  have hκexp : |κ| ≤ Real.exp (-a) := hκη.trans (min_le_right _ _)
  have hprod : Real.exp a * |κ| ≤ 1 :=
    calc Real.exp a * |κ| ≤ Real.exp a * Real.exp (-a) :=
          mul_le_mul_of_nonneg_left hκexp (real_exp_positive a).le
      _ = 1 := hexp
  have hinv : Real.exp a ≤ 1 / |κ| := by
    rw [le_div_iff₀ hκ]
    exact hprod
  have hlog : a ≤ Real.log (1 / |κ|) := by
    have hmono : Real.log (Real.exp a) ≤ Real.log (1 / |κ|) :=
      hinv.eq_or_lt.elim (fun heq => heq ▸ le_rfl)
        (fun hlt => (real_log_strictly_increasing (real_exp_positive a)
          ((real_exp_positive a).trans hlt) hlt).le)
    rwa [Real.log_exp] at hmono
  have hlow : (1 / (2 * Real.pi)) * Real.log (1 / |κ|) - 6 / 5 ≤ Gsecond κ := by
    have h := second_derivative_log_divergence_abs (abs_pos.mp hκ) hhalf
    linarith [(abs_le.1 h).1]
  have hscale : (1 / (2 * Real.pi)) * a = M + 6 / 5 := by
    have hcancel : (2 * Real.pi)⁻¹ * (2 * Real.pi) = 1 := inv_mul_cancel₀ h2pi.ne'
    calc (1 / (2 * Real.pi)) * a = ((2 * Real.pi)⁻¹ * (2 * Real.pi)) * (M + 6 / 5) := by
          rw [one_div, mul_assoc]
      _ = M + 6 / 5 := by rw [hcancel, one_mul]
  have hcoef : 0 ≤ (1 / (2 * Real.pi) : ℝ) := by
    rw [one_div]
    exact (real_inverse_of_positive_is_positive _ h2pi).le
  have hlogscaled := mul_le_mul_of_nonneg_left hlog hcoef
  linarith

/-- **人手証明 `second_derivative_log_divergence` そのもの**: 主張の括弧の中（`G` は `onsager_exact_solution` の自由エネルギーの
積分項そのもので、等方な場合 `isotropic_gamma_in_kappa` により `κ` だけの関数になる。`Gfun_kappaK_is_integral_term_of_free_energy`）と、
`0 < |κ| ≤ 1/2` で `|G''(κ) - (1/2π)log(1/|κ|)| ≤ 6/5`（`second_derivative_log_divergence_abs`）。
`|G'(κ)| ≤ 1/2` は `abs_Gfirst_le`。 -/
theorem second_derivative_log_divergence :
    ((∀ K : ℝ, 0 < K →
        Tendsto (fun M : ℕ => 1 / (M : ℝ) * Real.log (physicalRayleighSup M K K))
          atTop (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * K)) + Gfun (kappaK K)))) ∧
      ∀ M : ℝ, ∃ η : ℝ, 0 < η ∧ ∀ κ : ℝ, 0 < |κ| → |κ| ≤ η → M ≤ Gsecond κ)
      ∧ ∀ {κ : ℝ}, κ ≠ 0 → |κ| ≤ 1/2 →
        |Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / |κ|)| ≤ 6/5 :=
  ⟨⟨Gfun_kappaK_is_integral_term_of_free_energy, Gsecond_diverges_to_infinity⟩,
    fun h0 h1 => second_derivative_log_divergence_abs h0 h1⟩

end FreeEnergyIntegralTerm

end Ising2D
