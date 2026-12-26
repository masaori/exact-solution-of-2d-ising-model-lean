/-
# `|d²f/dK² - (8/π) log(1/|κ(K)|)| ≤ 45` — 比熱の対数発散（章 020 の到達点）

人手証明（正本は `structured-latex/content/critical_point_and_log_divergence.ts`）:
- `critical_012_theorem_specific_heat_log_divergence`（ラベル `specific_heat_log_divergence`）

**具体版**（人手証明と同じ抽象度）。

## 本ファイルの 2 つの役割

1. **橋渡し**（人手証明 Step 1）。等方な場合 `P = isoParam K`（`K_1 = K_2 = K`）では、`isotropic_gamma_in_kappa`
   （`Ising2D.gammaFn_isoParam`）より自由エネルギーの被積分関数 `γ_P(θ)` が `Ising2D.gammaK θ (kappaK K)` に一致するので、
   積分項 `(1/4π)∫_0^{2π} γ_P(θ) dθ` は章 020 の `Ising2D.Gfun (kappaK K)` そのものになる（`Ising2D.integral_gammaFn_isoParam`）。
   これで `Ising2D.fFun K := 1/2 log(2 sinh 2K) + Gfun (kappaK K)` が自由エネルギーの閉形式を等方な場合に書き直したものになる。
   `fFun` が 2 重極限の値であることは、通しの定理（`TheoremOnsagerExactSolutionEndToEnd.lean`）が
   臨界点の主張（`ClaimCriticalPointSinhKcAndSecondDerivativeLogDivergence.lean`）の `f = fFun` を通して述べる。
   **この橋渡しに追加の仮定は要らない**（`γ` の一致は恒等式である）。

2. **本体**（人手証明 Step 2〜6）。`fFun` を `K` について 2 回微分し、
   `Ising2D.second_derivative_log_divergence`（章 020）と
   `Ising2D.kappa_of_K_basic` 系の評価（`CriticalPoint/CriticalPointAndLogDivergence/ClaimKappaOfKBasic.lean`）から
   `|f''(K) - (8/π) log(1/|κ(K)|)| ≤ 45` を出す。

## 数値評価

Step 2〜6 の上界は `3.70 + 4.60 + 15.96 + 19.2 = 43.46 ≤ 45`。
Step 7 の上界は `43.46 + 4.83 = 48.29 ≤ 49`。

-/
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.ClaimKappaOfKBasic
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.TheoremSecondDerivativeLogDivergence
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerExactSolution
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerUnconditional
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSecondDerivativeOfRealFunction
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhCoshDerivative
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimRealAbsoluteValueBoundsTriangleAndProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimRealLogOfProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimLogOnePlusAtMostArgument
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfPositiveIsNegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealDoubleNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimNonnegativeRealSquareIsMonotone

namespace Ising2D

open Real Filter MeasureTheory
open scoped Topology

/-! ## 1. `f` の定義（人手証明 Step 1 の橋渡しの等式 `integral_gammaFn_isoParam` は `TheoremSecondDerivativeLogDivergence.lean`） -/

/-- 人手証明の `f(K) := (1/2)log(2 sinh 2K) + G(κ(K))`。 -/
noncomputable def fFun (K : ℝ) : ℝ :=
  1 / 2 * Real.log (2 * Real.sinh (2 * K)) + Gfun (kappaK K)

/-! ## 2. `f` の 1 階・2 階導関数（人手証明 Step 2, 3） -/

/-- `f'(K) = cosh 2K/sinh 2K + G'(κ(K))κ'(K)`。 -/
noncomputable def fFirst (K : ℝ) : ℝ :=
  Real.cosh (2 * K) / Real.sinh (2 * K) + Gfirst (kappaK K) * kappaDeriv K

/-- `f''(K) = -2/sinh²2K + G''(κ(K))κ'(K)² + G'(κ(K))κ''(K)`。 -/
noncomputable def fSecond (K : ℝ) : ℝ :=
  -(2 / Real.sinh (2 * K) ^ 2)
    + (Gsecond (kappaK K) * kappaDeriv K ^ 2 + Gfirst (kappaK K) * kappaSecond K)

/-- **人手証明 Step 2**: `(1/2 log(2 sinh 2K))' = cosh 2K/sinh 2K`。 -/
theorem hasDerivAt_logTerm {K : ℝ} (hK : 0 < K) :
    HasDerivAt (fun x : ℝ => 1 / 2 * Real.log (2 * Real.sinh (2 * x)))
      (Real.cosh (2 * K) / Real.sinh (2 * K)) K := by
  have hs : 0 < Real.sinh (2 * K) := real_sinh_pos_of_pos (by linarith)
  have h2 : HasDerivAt (fun x : ℝ => 2 * x) 2 K := by
    simpa using (hasDerivAt_id K).const_mul (2 : ℝ)
  have hsin : HasDerivAt (fun x : ℝ => Real.sinh (2 * x)) (Real.cosh (2 * K) * 2) K :=
    (sinh_derivative (2 * K)).comp K h2
  have hmul : HasDerivAt (fun x : ℝ => 2 * Real.sinh (2 * x))
      (2 * (Real.cosh (2 * K) * 2)) K := hsin.const_mul (2 : ℝ)
  have hlog := hmul.log
    (ne_of_gt (real_product_of_positives_is_positive _ _ real_zero_less_than_two hs))
  have hres := hlog.const_mul (1 / 2 : ℝ)
  have hv : (1 / 2 : ℝ) * (2 * (Real.cosh (2 * K) * 2) / (2 * Real.sinh (2 * K)))
      = Real.cosh (2 * K) / Real.sinh (2 * K) := by
    -- `(1/2)·(2(c·2)/(2s)) = c/s`（ℝ の四則）
    ring
  rwa [hv] at hres

/-- **人手証明 Step 2**: `(cosh 2K/sinh 2K)' = -2/sinh²2K`。 -/
theorem hasDerivAt_logTermDeriv {K : ℝ} (hK : 0 < K) :
    HasDerivAt (fun x : ℝ => Real.cosh (2 * x) / Real.sinh (2 * x))
      (-(2 / Real.sinh (2 * K) ^ 2)) K := by
  have hs : 0 < Real.sinh (2 * K) := real_sinh_pos_of_pos (by linarith)
  have h2 : HasDerivAt (fun x : ℝ => 2 * x) 2 K := by
    simpa using (hasDerivAt_id K).const_mul (2 : ℝ)
  have hsin : HasDerivAt (fun x : ℝ => Real.sinh (2 * x)) (Real.cosh (2 * K) * 2) K :=
    (sinh_derivative (2 * K)).comp K h2
  have hcos : HasDerivAt (fun x : ℝ => Real.cosh (2 * x)) (Real.sinh (2 * K) * 2) K :=
    (cosh_derivative (2 * K)).comp K h2
  have hdiv := hcos.div hsin (ne_of_gt hs)
  have hv : (Real.sinh (2 * K) * 2 * Real.sinh (2 * K)
        - Real.cosh (2 * K) * (Real.cosh (2 * K) * 2)) / Real.sinh (2 * K) ^ 2
      = -(2 / Real.sinh (2 * K) ^ 2) := by
    have hid : Real.cosh (2 * K) ^ 2 - Real.sinh (2 * K) ^ 2 = 1 :=
      cosh_sinh_basic_properties_2 (2 * K)
    calc (Real.sinh (2 * K) * 2 * Real.sinh (2 * K)
          - Real.cosh (2 * K) * (Real.cosh (2 * K) * 2)) / Real.sinh (2 * K) ^ 2
        = -(2 * (Real.cosh (2 * K) ^ 2 - Real.sinh (2 * K) ^ 2) / Real.sinh (2 * K) ^ 2) := by
          -- `ℝ` の分配律
          ring
      _ = -(2 / Real.sinh (2 * K) ^ 2) := by
          -- `cosh_sinh_basic_properties` (2)
          rw [hid, mul_one]
  rwa [hv] at hdiv

/-- **人手証明 Step 3**: `f` は 1 回微分可能で `f' = fFirst`。 -/
theorem hasDerivAt_fFun {K : ℝ} (hK : 0 < K) (hκ : kappaK K ≠ 0) :
    HasDerivAt fFun (fFirst K) K := by
  have h1 := hasDerivAt_logTerm hK
  have h2 : HasDerivAt (fun x : ℝ => Gfun (kappaK x)) (Gfirst (kappaK K) * kappaDeriv K) K :=
    (hasDerivAt_Gfun hκ).comp K (hasDerivAt_kappaK hK)
  exact h1.add h2

/-- **人手証明 Step 3**（合成関数の 2 階微分）: `fFirst` は微分可能で `fFirst' = fSecond`。 -/
theorem hasDerivAt_fFirst {K : ℝ} (hK : 0 < K) (hκ : kappaK K ≠ 0) :
    HasDerivAt fFirst (fSecond K) K := by
  have h1 := hasDerivAt_logTermDeriv hK
  have h2 : HasDerivAt (fun x : ℝ => Gfirst (kappaK x)) (Gsecond (kappaK K) * kappaDeriv K) K :=
    (hasDerivAt_Gfirst hκ).comp K (hasDerivAt_kappaK hK)
  have h3 := h2.mul (hasDerivAt_kappaDeriv hK)
  have hv : Gsecond (kappaK K) * kappaDeriv K * kappaDeriv K
      + Gfirst (kappaK K) * kappaSecond K
      = Gsecond (kappaK K) * kappaDeriv K ^ 2 + Gfirst (kappaK K) * kappaSecond K := by ring
  rw [hv] at h3
  exact h1.add h3

/-- `K ≠ K_c` かつ `K > 0` なら、その近傍で `f' = fFirst` が成り立つ。 -/
theorem eventually_hasDerivAt_fFun {K : ℝ} (hK : 0 < K) (hKc : K ≠ Kc) :
    ∀ᶠ x in 𝓝 K, HasDerivAt fFun (fFirst x) x := by
  have hpos : ∀ᶠ x in 𝓝 K, (0:ℝ) < x :=
    (isOpen_lt continuous_const continuous_id).mem_nhds hK
  have hne : ∀ᶠ x in 𝓝 K, x ≠ Kc := (isOpen_ne (x := Kc)).mem_nhds hKc
  filter_upwards [hpos, hne] with x hx hxc
  exact hasDerivAt_fFun hx (fun h => hxc ((kappaK_eq_zero_iff hx).1 h))

/-- **人手証明 Step 3**: `d²f/dK²` が存在して `fSecond` に等しい。 -/
theorem hasDerivAt_deriv_fFun {K : ℝ} (hK : 0 < K) (hKc : K ≠ Kc) :
    HasDerivAt (deriv fFun) (fSecond K) K := by
  have hκ : kappaK K ≠ 0 := fun h => hKc ((kappaK_eq_zero_iff hK).1 h)
  have heq : deriv fFun =ᶠ[𝓝 K] fFirst := by
    filter_upwards [eventually_hasDerivAt_fFun hK hKc] with x hx
    -- def_derivative_of_real_function の f'(x) の定め方
    exact real_deriv_eq_of_hasDerivAt hx
  exact (hasDerivAt_fFirst hK hκ).congr_of_eventuallyEq heq

theorem deriv_deriv_fFun {K : ℝ} (hK : 0 < K) (hKc : K ≠ Kc) :
    deriv (deriv fFun) K = fSecond K :=
  -- def_second_derivative_of_real_function の f''(K) := (f')'(K) の定め方
  real_second_deriv_eq_of_hasDerivAt (hasDerivAt_deriv_fFun hK hKc)

/-! ## 3. 各項の評価（人手証明 Step 2, 3, 4, 5） -/

/-- **人手証明 Step 2**: `|(1/2 log(2 sinh 2K))''| ≤ 3.70`。 -/
theorem abs_logTerm_second_le {K : ℝ} (hK : K ∈ Dnbhd) :
    |(-(2 / Real.sinh (2 * K) ^ 2))| ≤ 3.70 := by
  obtain ⟨hl, _⟩ := sinh_two_K_bounds hK
  have hs : 0 < Real.sinh (2 * K) := by linarith
  have hsq : (0.7353:ℝ) ^ 2 ≤ Real.sinh (2 * K) ^ 2 :=
    nonnegative_real_square_is_monotone (by norm_num) hs.le hl
  have hinv : 1 / (Real.sinh (2 * K) ^ 2) ≤ 1 / ((0.7353:ℝ) ^ 2) :=
    one_div_le_one_div_of_le (by norm_num) hsq
  have hneg : -(2 / Real.sinh (2 * K) ^ 2) < 0 :=
    real_negation_of_positive_is_negative _ (div_real_pos (by norm_num) (pow_pos hs _))
  rw [(real_abs_of_nonneg_and_of_neg _).2.1 hneg, real_double_negation]
  calc 2 / Real.sinh (2 * K) ^ 2
      = 2 * (1 / Real.sinh (2 * K) ^ 2) := by ring
    _ ≤ 2 * (1 / ((0.7353:ℝ) ^ 2)) :=
        mul_le_mul_of_nonneg_left hinv (by norm_num)
    _ ≤ 3.70 := by norm_num

/-- **人手証明 Step 3**: `|G'(κ)κ''| ≤ 4.60`。 -/
theorem abs_Gfirst_mul_kappaSecond_le {K : ℝ} (hK : K ∈ Dnbhd) (hκ : kappaK K ≠ 0) :
    |Gfirst (kappaK K) * kappaSecond K| ≤ 4.60 := by
  rw [real_abs_of_product]
  have h1 := abs_Gfirst_le hκ
  have h2 := abs_kappaSecond_le hK
  nlinarith [(real_abs_of_nonneg_and_of_neg (Gfirst (kappaK K))).2.2,
    (real_abs_of_nonneg_and_of_neg (kappaSecond K)).2.2, h1, h2]

/-- `|G''(κ)| ≤ (1/2π)log(1/|κ|) + 6/5`（`second_derivative_log_divergence` の系）。 -/
theorem abs_Gsecond_le {κ : ℝ} (h0 : κ ≠ 0) (h1 : |κ| ≤ 1/2) :
    |Gsecond κ| ≤ (1 / (2 * Real.pi)) * Real.log (1 / |κ|) + 6/5 := by
  have h := second_derivative_log_divergence.2 h0 h1
  have hkpos : 0 < |κ| := abs_pos.2 h0
  have hL0 : 0 ≤ Real.log (1 / |κ|) := by
    have hinv : 1 < 1 / |κ| := by
      rw [lt_div_iff₀ hkpos]
      linarith
    have hlog1 : Real.log 1 = 0 := by
      rw [← real_scalar_exp_zero, Real.log_exp]
    have hlogpos : Real.log 1 < Real.log (1 / |κ|) :=
      real_log_strictly_increasing (by norm_num) (one_div_real_pos hkpos) hinv
    rw [hlog1] at hlogpos
    exact hlogpos.le
  have hterm : 0 ≤ (1 / (2 * Real.pi)) * Real.log (1 / |κ|) :=
    mul_nonneg (one_div_real_pos
      (real_product_of_positives_is_positive _ _ real_zero_less_than_two pi_is_positive)).le hL0
  calc |Gsecond κ|
      = |(Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / |κ|))
          + (1 / (2 * Real.pi)) * Real.log (1 / |κ|)| := by ring
    _ ≤ |Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / |κ|)|
          + |(1 / (2 * Real.pi)) * Real.log (1 / |κ|)| :=
        real_abs_triangle_inequality _ _
    _ = |Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / |κ|)|
          + (1 / (2 * Real.pi)) * Real.log (1 / |κ|) := by
            rw [(real_abs_of_nonneg_and_of_neg _).1 hterm]
    _ ≤ (1 / (2 * Real.pi)) * Real.log (1 / |κ|) + 6 / 5 := by linarith

/-- **人手証明 Step 4**: `|(κ'² - 16)G''(κ)| ≤ 15.96`。
`q = √|κ|` と `log(1+y) ≤ y` から `|κ| log(1/|κ|) ≤ 1/2` を示す。 -/
theorem abs_kappaDerivSq_sub_mul_Gsecond_le {K : ℝ} (hK : K ∈ Dnbhd) (hκ : kappaK K ≠ 0) :
    |(kappaDeriv K ^ 2 - 16) * Gsecond (kappaK K)| ≤ 15.96 := by
  -- 準備: `|κ| ≤ 0.472 ≤ 1/2`、`|κ| > 0`、`L := log(1/|κ|)`
  have hbnd := abs_kappaK_bounds hK
  have hka : |kappaK K| ≤ 0.472 := hbnd.2.2
  have hkpos : 0 < |kappaK K| := abs_pos.2 hκ
  have hhalf : |kappaK K| ≤ 1/2 := by linarith
  set L : ℝ := Real.log (1 / |kappaK K|) with hLdef
  -- Step 4: `q = √x` と `log(1+y) ≤ y` による `x log(1/x) ≤ 1/2`。
  have hxlog : ∀ x : ℝ, 0 < x → x ≤ 1 → x * Real.log (1 / x) ≤ 1/2 := by
    intro x hx0 hx1
    obtain ⟨q, hqsqrt⟩ : ∃ q : ℝ, 0 ≤ q ∧ q ^ 2 = x := ⟨Real.sqrt x, real_sqrt_nonneg_and_sq x hx0.le⟩
    have hq2 : q ^ 2 = x := hqsqrt.2
    have hq0 : 0 < q := by nlinarith [hqsqrt.1, hq2]
    have hqne : q ≠ 0 := ne_of_gt hq0
    have hq1 : q ≤ 1 :=
      nonnegative_real_order_from_squares hq0.le (by norm_num) (by nlinarith [hq2, hx1])
    have hqinv : 0 ≤ 1 / q - 1 := by
      rw [sub_nonneg, le_div_iff₀ hq0]
      nlinarith
    have hlog : Real.log (1 / x) = 2 * Real.log (1 / q) := by
      have hprod : (1 / x : ℝ) = (1 / q) * (1 / q) := by
        rw [← hq2]
        field_simp
      rw [hprod, (real_log_of_product (one_div_real_pos hq0) (one_div_real_pos hq0)).2]
      ring
    have hlogq : Real.log (1 / q) ≤ 1 / q - 1 := by
      have h := (log_one_plus_at_most_argument hqinv).2
      simpa [show (1:ℝ) + (1 / q - 1) = 1 / q by ring] using h
    calc x * Real.log (1 / x)
        = q ^ 2 * (2 * Real.log (1 / q)) := by rw [hq2, hlog]
      _ ≤ q ^ 2 * (2 * (1 / q - 1)) := by gcongr
      _ = 2 * q - 2 * q ^ 2 := by field_simp
      _ = 1/2 - 2 * (q - 1/2) ^ 2 := by ring
      _ ≤ 1/2 := by nlinarith [sq_nonneg (q - 1/2)]
  have hkL : |kappaK K| * L ≤ 1/2 := hxlog _ hkpos (by linarith)
  have h2pipos : 0 < 2 * Real.pi :=
    real_product_of_positives_is_positive _ _ real_zero_less_than_two pi_is_positive
  have hc2pi : 0 < 1 / (2 * Real.pi) := one_div_real_pos h2pipos
  have hinv2pi : 1 / (2 * Real.pi) ≤ 0.1592 := by
    have hpil : (3.141592:ℝ) ≤ Real.pi := imported_real_pi_bounds.1
      -- `real_cos_sin_and_pi_used_without_proof` の円周率の数値
    rw [div_le_iff₀ h2pipos]
    nlinarith [hpil]
  have hGa := abs_Gsecond_le hκ hhalf
  rw [← hLdef] at hGa
  have hq := abs_kappaDerivSq_sub_le hK
  calc |(kappaDeriv K ^ 2 - 16) * Gsecond (kappaK K)|
      = |kappaDeriv K ^ 2 - 16| * |Gsecond (kappaK K)| := real_abs_of_product _ _
    -- (∵ kappa_of_K_basic (5) と second_derivative_log_divergence)
    _ ≤ (24.7 * |kappaK K|) * ((1 / (2 * Real.pi)) * L + 6/5) :=
        mul_le_mul hq hGa (real_abs_of_nonneg_and_of_neg _).2.2
          (mul_nonneg (by norm_num) (real_abs_of_nonneg_and_of_neg _).2.2)
    -- (∵ ℝ の分配律)
    _ = 24.7 * ((1 / (2 * Real.pi)) * (|kappaK K| * L) + 6/5 * |kappaK K|) := by ring
    -- (∵ |κ| ≤ 0.472 と |κ| log(1/|κ|) ≤ 1/2)
    _ ≤ 24.7 * ((1 / (2 * Real.pi)) * (1/2 : ℝ) + 6/5 * 0.472) :=
        mul_le_mul_of_nonneg_left (add_le_add (mul_le_mul_of_nonneg_left hkL hc2pi.le)
          (mul_le_mul_of_nonneg_left hka (by norm_num))) (by norm_num)
    _ = 24.7 * (1 / (4 * Real.pi) + 0.5664) := by
        ring
    _ ≤ 24.7 * (0.0796 + 0.5664) := by
        have hhalfInv : 1 / (4 * Real.pi) = (1 / (2 * Real.pi)) / 2 := by
          ring
        have hnum : 1 / (4 * Real.pi) ≤ 0.0796 := by
          rw [hhalfInv]
          linarith [hinv2pi]
        nlinarith [hnum]
    _ = 24.7 * 0.646 := by norm_num
    _ ≤ 15.96 := by norm_num

/-- **人手証明 Step 5**: `|16 G''(κ) - (8/π)log(1/|κ|)| ≤ 19.2`。 -/
theorem abs_sixteen_Gsecond_sub_le {κ : ℝ} (h0 : κ ≠ 0) (h1 : |κ| ≤ 1/2) :
    |16 * (Gsecond κ - (1 / (2 * Real.pi)) * Real.log (1 / |κ|))| ≤ 19.2 := by
  rw [real_abs_of_product, (real_abs_of_nonneg_and_of_neg _).1 (by norm_num : (0:ℝ) ≤ 16)]
  have h := second_derivative_log_divergence.2 h0 h1
  linarith [h]

/-! ## 4. 総合（人手証明 Step 6） -/

/-- **人手証明 `specific_heat_log_divergence` の中心の評価**:
`|f''(K) - (8/π)log(1/|κ(K)|)| ≤ 45`。 -/
theorem abs_fSecond_sub_le {K : ℝ} (hK : K ∈ Dnbhd) (hKc : K ≠ Kc) :
    |fSecond K - (8 / Real.pi) * Real.log (1 / |kappaK K|)| ≤ 43.46 := by
  have hKpos : 0 < K := pos_of_mem_Dnbhd hK
  have hκ : kappaK K ≠ 0 := fun h => hKc ((kappaK_eq_zero_iff hKpos).1 h)
  have hka : |kappaK K| ≤ 0.472 := (abs_kappaK_bounds hK).2.2
  have hhalf : |kappaK K| ≤ 1/2 := by linarith
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  have hpiq : (8:ℝ) / Real.pi = 16 * (1 / (2 * Real.pi)) := by ring
  set a1 : ℝ := -(2 / Real.sinh (2 * K) ^ 2) with ha1
  set a2 : ℝ := Gfirst (kappaK K) * kappaSecond K with ha2
  set a3 : ℝ := (kappaDeriv K ^ 2 - 16) * Gsecond (kappaK K) with ha3
  set a4 : ℝ := 16 * (Gsecond (kappaK K)
    - (1 / (2 * Real.pi)) * Real.log (1 / |kappaK K|)) with ha4
  have hdec : fSecond K - (8 / Real.pi) * Real.log (1 / |kappaK K|)
      = a1 + a2 + a3 + a4 := by
    rw [hpiq, fSecond, ha1, ha2, ha3, ha4]; ring
  rw [hdec]
  have h1 := abs_logTerm_second_le hK
  have h2 := abs_Gfirst_mul_kappaSecond_le hK hκ
  have h3 := abs_kappaDerivSq_sub_mul_Gsecond_le hK hκ
  have h4 := abs_sixteen_Gsecond_sub_le hκ hhalf
  rw [← ha1] at h1
  rw [← ha2] at h2
  rw [← ha3] at h3
  rw [← ha4] at h4
  have htriangle : |a1 + a2 + a3 + a4| ≤ |a1| + |a2| + |a3| + |a4| := by
    have h := finite_sum_of_real_numbers_triangle_inequality 4 ![a1, a2, a3, a4]
    simpa [Fin.sum_univ_four] using h
  calc |a1 + a2 + a3 + a4| ≤ |a1| + |a2| + |a3| + |a4| := htriangle
    _ ≤ ((3.70 + 4.60) + 15.96) + 19.2 := by linarith
    _ ≤ 43.46 := by norm_num

/-- **人手証明 `specific_heat_log_divergence` そのもの**:
`f` は `onsager_exact_solution` の自由エネルギーを等方な場合 `K_1 = K_2 = K` で取ったもの（人手 Step 1）であり、
`0 < |K - K_c| ≤ 1/10` なる `K` について `f` は 2 回微分可能で（`def_second_derivative_of_real_function`: `K` のまわりの
開区間の各点で微分可能で、導関数 `deriv fFun` が `K` で微分可能）

  `|d²f/dK²(K) - (8/π) log(1/|κ(K)|)| ≤ 45`。

`f` は `Ising2D.fFun`（等方な場合の自由エネルギーの閉形式。`Ising2D.integral_gammaFn_isoParam`）。 -/
theorem specific_heat_log_divergence {K : ℝ} (hK : K ∈ Dnbhd) (hKc : K ≠ Kc) :
    (∃ f : ℕ → ℝ,
        (∀ M : ℕ, 2 ≤ M →
          Tendsto (fun N : ℕ => 1 / ((M : ℝ) * N) * Real.log (partitionFunction N M K K))
            atTop (𝓝 (f M)))
        ∧ Tendsto f atTop (𝓝 (fFun K)))
      ∧ (∃ ε : ℝ, 0 < ε ∧ ∀ y : ℝ, |y - K| < ε → HasDerivAt fFun (deriv fFun y) y)
      ∧ HasDerivAt (deriv fFun) (fSecond K) K
      ∧ deriv (deriv fFun) K = fSecond K
      ∧ |deriv (deriv fFun) K - (8 / Real.pi) * Real.log (1 / |kappaK K|)| ≤ 45 := by
  have hKpos : 0 < K := pos_of_mem_Dnbhd hK
  refine ⟨?_, ?_, hasDerivAt_deriv_fFun hKpos hKc, deriv_deriv_fFun hKpos hKc, ?_⟩
  · -- 人手 Step 1: `onsager_exact_solution` の自由エネルギー（2 重極限）は、等方な場合 `f(K)` である
    obtain ⟨hN, hM⟩ := onsager_exact_solution_unconditional (isoParam K hKpos)
    -- `onsager_exact_solution` の自由エネルギーの積分項は、`isotropic_gamma_in_kappa` より `γ(θ) = γ(θ,κ(K))`
    -- （`gamma_derivatives_in_kappa` の記法）なので `G(κ(K))` に一致する（`integral_gammaFn_isoParam`）
    rw [integral_gammaFn_isoParam K hKpos] at hM
    exact ⟨fun M => 1 / (M : ℝ) * Real.log (physicalRayleighSup M K K), hN, hM⟩
  · -- `K` のまわりの開区間の各点で `fFun` は微分可能で、微分係数は `deriv fFun` の値
    -- （`def_derivative_of_real_function` の `f'(y)` の定め方）
    obtain ⟨ε, hε, hball⟩ := Metric.eventually_nhds_iff.1 (eventually_hasDerivAt_fFun hKpos hKc)
    refine ⟨ε, hε, fun y hy => ?_⟩
    have h := hball (by rwa [Real.dist_eq])
    rwa [← real_deriv_eq_of_hasDerivAt h] at h
  · rw [deriv_deriv_fFun hKpos hKc]
    exact (abs_fSecond_sub_le hK hKc).trans (by norm_num)

/-! ## 5. `|K - K_c|` による表示（人手証明 Step 7） -/

/-- Step 7: 本文の `4.72 ≤ 1.474⁴` と `log(1+x) ≤ x` による対数の上界。 -/
theorem log_472_le : Real.log 4.72 ≤ 1.896 := by
  have hpow : (4.72 : ℝ) < 1.474 ^ 4 := by norm_num
  have hlogpow := (real_log_of_power (show (0:ℝ) < 1.474 by norm_num) 4 (by omega)).2
  have hlogone := (log_one_plus_at_most_argument (show (0:ℝ) ≤ 0.474 by norm_num)).2
  calc Real.log 4.72
      ≤ Real.log (1.474 ^ 4) :=
        (real_log_strictly_increasing (by norm_num) (by positivity) hpow).le
    _ = (4:ℝ) * Real.log 1.474 := hlogpow
    _ = 4 * Real.log (1 + 0.474) := by norm_num
    _ ≤ 4 * 0.474 := mul_le_mul_of_nonneg_left hlogone (by norm_num)
    _ = 1.896 := by norm_num

/-- **人手証明 Step 7 の各点評価**: `|log(1/|κ(K)|) - log(1/|K-K_c|)| ≤ 1.896`。 -/
theorem abs_log_kappa_sub_log_dist_le {K : ℝ} (hK : K ∈ Dnbhd) (hKc : K ≠ Kc) :
    |Real.log (1 / |kappaK K|) - Real.log (1 / |K - Kc|)| ≤ 1.896 := by
  have ht : 0 < |K - Kc| := abs_pos.2 (sub_ne_zero.2 hKc)
  obtain ⟨hlo, hhi, -⟩ := abs_kappaK_bounds hK
  have hkpos : 0 < |kappaK K| := by nlinarith [ht, hlo]
  have hratio : Real.log (1 / |kappaK K|) - Real.log (1 / |K - Kc|)
      = -Real.log (|kappaK K| / |K - Kc|) := by
    have hfactor : (1 / |kappaK K|) * (|kappaK K| / |K - Kc|)
        = (1 : ℝ) / |K - Kc| := by
      field_simp
    have hprod := (real_log_of_product (one_div_real_pos hkpos) (div_real_pos hkpos ht)).2
    rw [hfactor] at hprod
    linarith
  rw [hratio]
  have hq1 : (3.53:ℝ) ≤ |kappaK K| / |K - Kc| := by rw [le_div_iff₀ ht]; linarith
  have hq2 : |kappaK K| / |K - Kc| ≤ 4.72 := by rw [div_le_iff₀ ht]; linarith
  have hlb : (0:ℝ) < Real.log (|kappaK K| / |K - Kc|) := by
    have hgt : (1:ℝ) < |kappaK K| / |K - Kc| := by linarith
    have hlog1 : Real.log 1 = 0 := by
      rw [← real_scalar_exp_zero, Real.log_exp]
    have hlogpos : Real.log 1 < Real.log (|kappaK K| / |K - Kc|) :=
      real_log_strictly_increasing (by norm_num) (by linarith) hgt
    rw [hlog1] at hlogpos
    exact hlogpos
  have hub : Real.log (|kappaK K| / |K - Kc|) ≤ 1.896 := by
    have hlogle : Real.log (|kappaK K| / |K - Kc|) ≤ Real.log 4.72 := by
      rcases eq_or_lt_of_le hq2 with heq | hlt
      · rw [heq]
      · exact (real_log_strictly_increasing (by linarith) (by norm_num) hlt).le
    exact le_trans hlogle log_472_le
  have hneg : -(Real.log (|kappaK K| / |K - Kc|)) < 0 := real_negation_of_positive_is_negative _ hlb
  rw [(real_abs_of_nonneg_and_of_neg _).2.1 hneg]
  rw [real_double_negation]
  exact hub

/-- **人手証明 Step 7**: `|d²f/dK²(K) - (8/π)log(1/|K-K_c|)| ≤ 49`。 -/
theorem specific_heat_log_divergence_dist {K : ℝ} (hK : K ∈ Dnbhd) (hKc : K ≠ Kc) :
    |deriv (deriv fFun) K - (8 / Real.pi) * Real.log (1 / |K - Kc|)| ≤ 49 := by
  have hpil : (3.141592:ℝ) ≤ Real.pi := imported_real_pi_bounds.1
    -- `real_cos_sin_and_pi_used_without_proof` の円周率の数値
  have hpi : (0:ℝ) < Real.pi := pi_is_positive
  have h43 : |deriv (deriv fFun) K - (8 / Real.pi) * Real.log (1 / |kappaK K|)| ≤ 43.46 := by
    rw [deriv_deriv_fFun (pos_of_mem_Dnbhd hK) hKc]
    exact abs_fSecond_sub_le hK hKc
  have hlog := abs_log_kappa_sub_log_dist_le hK hKc
  have hcoef : (8:ℝ) / Real.pi ≤ 2.5465 := by
    rw [div_le_iff₀ hpi]; nlinarith [hpil]
  have hcoefnn : (0:ℝ) ≤ 8 / Real.pi :=
    (div_real_pos (by norm_num : (0 : ℝ) < 8) hpi).le
  have hmid : |(8 / Real.pi) * Real.log (1 / |kappaK K|)
      - (8 / Real.pi) * Real.log (1 / |K - Kc|)|
      = (8 / Real.pi) * |Real.log (1 / |kappaK K|) - Real.log (1 / |K - Kc|)| := by
    rw [show (8 / Real.pi) * Real.log (1 / |kappaK K|)
        - (8 / Real.pi) * Real.log (1 / |K - Kc|)
        = (8 / Real.pi) * (Real.log (1 / |kappaK K|) - Real.log (1 / |K - Kc|)) by ring,
      real_abs_of_product, (real_abs_of_nonneg_and_of_neg _).1 hcoefnn]
  calc |deriv (deriv fFun) K - (8 / Real.pi) * Real.log (1 / |K - Kc|)|
      ≤ |deriv (deriv fFun) K - (8 / Real.pi) * Real.log (1 / |kappaK K|)|
        + |(8 / Real.pi) * Real.log (1 / |kappaK K|)
          - (8 / Real.pi) * Real.log (1 / |K - Kc|)| := by
        have := real_abs_triangle_inequality (deriv (deriv fFun) K - (8 / Real.pi) * Real.log (1 / |kappaK K|))
          ((8 / Real.pi) * Real.log (1 / |kappaK K|)
            - (8 / Real.pi) * Real.log (1 / |K - Kc|))
        rwa [sub_add_sub_cancel] at this
    _ ≤ 43.46 + (8 / Real.pi) * 1.896 := by rw [hmid]; nlinarith [h43, hlog, hcoefnn]
    _ ≤ 43.46 + 4.83 := by nlinarith [hcoef]
    _ = 48.29 := by norm_num
    _ ≤ 49 := by norm_num


end Ising2D
