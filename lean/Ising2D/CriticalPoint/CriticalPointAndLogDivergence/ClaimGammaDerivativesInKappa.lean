/-
# `∂γ/∂κ = sinh κ / sinh γ`、`|∂γ/∂κ| ≤ 1`、および 2 階導関数

人手証明（正本は `structured-latex/content/critical_point_and_log_divergence.ts`）:
- `critical_007_claim_gamma_derivatives_in_kappa`（ラベル `gamma_derivatives_in_kappa`）

**具体版**（人手証明と同じ抽象度）。必要十分版は不要（後述）。

## 形式化の方針

原文は等方な場合（`isotropic_A_equals_one` の `A = 1` を使う `isotropic_gamma_in_kappa`）の 2 変数関数

  `S(θ,κ) := sinh²(κ/2) + sin²(θ/2)`,  `γ(θ,κ) := 2 arcsinh(√S)`

を考える。Lean でも同じものを `Ising2D.Sfun` / `Ising2D.gammaK` として定義する。
導関数 `Ising2D.dgammaK`・`Ising2D.d2gammaK` は原文 (2) の `sinh γ`・`cosh γ` で書いた形で定義する。
後の章の `integral_d2gammaK_eq` は、(1) の `sinh γ = 2√(S(1+S))`・`cosh γ = 1+2S` で `S` の式へ書き換える
（本文の後の章の Step 3 は `sinh γ = 2rt` で書き換え `cosh γ` を残すので、そこは本文と一対一でない）。

## 必要十分版を立てなかった理由

本主張の内容は「`κ ↦ 2 arcsinh(√(sinh²(κ/2)+c))` の 1 階・2 階導関数を計算する」ことであり、
効いているのは合成関数の微分と `arcsinh' = 1/√(1+y²)` だけである。
`sin²(θ/2)` は `κ` について定数としてしか効いておらず、実際 `θ` は
**「`κ` に依存しない非負定数 `c` を足す」以上の役割を持たない**。
この観察自体を必要十分版として切り出しても mathlib の `HasDerivAt` の合成規則を
書き写すだけになるので、対数発散の本体（`Ising2D/NecSuf/LogDivergentIntegral.lean`）と
Leibniz 則（`Ising2D/NecSuf/DiffUnderIntegral.lean`）を必要十分版として分離し、
ここは具体版のみとした。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhCoshDerivative
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhOfArcsinh
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhStrictlyIncreasing
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Mathlib.Analysis.SpecialFunctions.Sqrt
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealAbsoluteValueAndOfRealSum
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimProductOfRealPowersIsPowerOfProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo

namespace Ising2D

open Real

/-- 原文の `S(θ,κ) := sinh²(κ/2) + sin²(θ/2)`（等方な場合 `A = 1`）。 -/
noncomputable def Sfun (θ κ : ℝ) : ℝ := Real.sinh (κ / 2) ^ 2 + Real.sin (θ / 2) ^ 2

/-- `Q := S(1+S)`（`sinh γ = 2√Q` となる量）。 -/
noncomputable def Qfun (θ κ : ℝ) : ℝ := Sfun θ κ * (1 + Sfun θ κ)

/-- 原文の `γ(θ,κ) := 2 arcsinh(√S)`。 -/
noncomputable def gammaK (θ κ : ℝ) : ℝ := 2 * Real.arsinh (Real.sqrt (Sfun θ κ))

/-- 人手 `gamma_derivatives_in_kappa` の主張の記法 `γ(θ,κ) := 2 arcsinh(√S(θ,κ))`、
`S(θ,κ) := sinh²(κ/2) + sin²(θ/2)` を書き下した式。 -/
theorem gammaK_def (θ κ : ℝ) :
    gammaK θ κ = 2 * Real.arsinh (Real.sqrt (Real.sinh (κ / 2) ^ 2 + Real.sin (θ / 2) ^ 2)) :=
  rfl

/-- `∂γ/∂κ`（原文 (2) の第 1 式 `sinh κ / sinh γ`）。 -/
noncomputable def dgammaK (θ κ : ℝ) : ℝ := Real.sinh κ / Real.sinh (gammaK θ κ)

/-- `∂²γ/∂κ²`（原文 (2) の第 2 式 `cosh κ/sinh γ - sinh²κ cosh γ/sinh³γ`）。 -/
noncomputable def d2gammaK (θ κ : ℝ) : ℝ :=
  Real.cosh κ / Real.sinh (gammaK θ κ)
    - Real.sinh κ ^ 2 * Real.cosh (gammaK θ κ) / Real.sinh (gammaK θ κ) ^ 3

theorem Sfun_nonneg (θ κ : ℝ) : 0 ≤ Sfun θ κ := by
  simp only [Sfun]; positivity

/-- 人手 `gamma_derivatives_in_kappa` の (2) の準備の鎖 `κ ≠ 0 ⟹ … ⟹ sinh²(κ/2) > 0` と、続く `S ≥ sinh²(κ/2) > 0`。 -/
theorem Sfun_pos_of_ne_zero {κ : ℝ} (θ : ℝ) (hκ : κ ≠ 0) : 0 < Sfun θ κ := by
  have h1 : κ / 2 ≠ 0 := div_ne_zero hκ real_two_is_nonzero  -- `real_two_is_nonzero` と ℝ の四則
  have h2 : Real.sinh (κ / 2) ≠ Real.sinh 0 :=
    fun h => h1 (sinh_injective_real h)                  -- `sinh_is_injective` の対偶
  have h : Real.sinh (κ / 2) ≠ 0 := by
    rw [real_sinh_zero] at h2; exact h2                  -- `sinh_zero`
  have : 0 < Real.sinh (κ / 2) ^ 2 :=
    lt_of_le_of_ne (sq_nonneg _) (pow_ne_zero 2 h).symm  -- 0 でない実数の 2 乗は正
  simp only [Sfun]
  nlinarith [sq_nonneg (Real.sin (θ / 2))]

theorem Qfun_pos_of_ne_zero {κ : ℝ} (θ : ℝ) (hκ : κ ≠ 0) : 0 < Qfun θ κ := by
  have h := Sfun_pos_of_ne_zero θ hκ
  simp only [Qfun]; nlinarith

/-! ## 原文 (1): `sinh(γ/2) = √S` などの明示式 -/

/-- 人手証明 (1): `sinh(γ/2) = √S`。人手の 3 行の鎖（`r := √S`）と 1 対 1。 -/
theorem sinh_half_gammaK (θ κ : ℝ) :
    Real.sinh (gammaK θ κ / 2) = Real.sqrt (Sfun θ κ) :=
  calc Real.sinh (gammaK θ κ / 2)
      = Real.sinh (2 * Real.arsinh (Real.sqrt (Sfun θ κ)) / 2) := rfl
                                                        -- `γ` と `r` の定義
    _ = Real.sinh (Real.arsinh (Real.sqrt (Sfun θ κ))) := by
          rw [show 2 * Real.arsinh (Real.sqrt (Sfun θ κ)) / 2
            = Real.arsinh (Real.sqrt (Sfun θ κ)) by ring]
                                                        -- ℝ の四則
    _ = Real.sqrt (Sfun θ κ) := sinh_of_arcsinh_real _  -- `sinh_of_arcsinh`

/-- 人手証明 (1): `cosh(γ/2) = √(1+S)`。 -/
theorem cosh_half_gammaK (θ κ : ℝ) :
    Real.cosh (gammaK θ κ / 2) = Real.sqrt (1 + Sfun θ κ) := by
  have hpos := (cosh_sinh_basic_properties_1 (gammaK θ κ / 2)).2.2.1
  have hsq : Real.cosh (gammaK θ κ / 2) ^ 2 =
      1 + Real.sinh (gammaK θ κ / 2) ^ 2 := by
    linarith [cosh_sinh_basic_properties_2 (gammaK θ κ / 2)]
  calc Real.cosh (gammaK θ κ / 2)
      = Real.sqrt (Real.cosh (gammaK θ κ / 2) ^ 2) :=
        (sqrt_nonnegative_existence_uniqueness _ (sq_nonneg _)).unique
          ⟨hpos.le, rfl⟩ (real_sqrt_nonneg_and_sq _ (sq_nonneg _))
    _ = Real.sqrt (1 + Real.sinh (gammaK θ κ / 2) ^ 2) := by rw [hsq]
    _ = Real.sqrt (1 + Real.sqrt (Sfun θ κ) ^ 2) := by rw [sinh_half_gammaK]
    _ = Real.sqrt (1 + Sfun θ κ) := by
          rw [(real_sqrt_nonneg_and_sq _ (Sfun_nonneg θ κ)).2]

/-- 人手証明 (1): `sinh γ = 2√(S(1+S))`。 -/
theorem sinh_gammaK (θ κ : ℝ) : Real.sinh (gammaK θ κ) = 2 * Real.sqrt (Qfun θ κ) := by
  have hS : 0 ≤ Sfun θ κ := Sfun_nonneg θ κ
  have h1S : 0 ≤ 1 + Sfun θ κ := by linarith
  have hrt : 0 ≤ Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ) :=
    mul_nonneg (real_sqrt_nonneg_and_sq _ hS).1 (real_sqrt_nonneg_and_sq _ h1S).1
  have hrt_root : Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ) =
      Real.sqrt ((Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)) ^ 2) :=
    (sqrt_nonnegative_existence_uniqueness _ (sq_nonneg _)).unique
      ⟨hrt, rfl⟩ (real_sqrt_nonneg_and_sq _ (sq_nonneg _))
  calc Real.sinh (gammaK θ κ)
      = 2 * Real.sinh (gammaK θ κ / 2) * Real.cosh (gammaK θ κ / 2) :=
        sinh_eq_two_sinh_half_mul_cosh_half _
    _ = 2 * Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ) := by
          rw [sinh_half_gammaK, cosh_half_gammaK]
    _ = 2 * Real.sqrt ((Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)) ^ 2) := by
          calc
            2 * Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)
                = 2 * (Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)) := by ring
            _ = 2 * Real.sqrt ((Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ)) ^ 2) :=
              congrArg (fun x : ℝ => 2 * x) hrt_root
    _ = 2 * Real.sqrt (Real.sqrt (Sfun θ κ) ^ 2 * Real.sqrt (1 + Sfun θ κ) ^ 2) := by
          rw [product_of_real_powers_is_power_of_product 2
            (Real.sqrt (Sfun θ κ)) (Real.sqrt (1 + Sfun θ κ))]
    _ = 2 * Real.sqrt (Sfun θ κ * Real.sqrt (1 + Sfun θ κ) ^ 2) := by
          rw [(real_sqrt_nonneg_and_sq _ hS).2]
    _ = 2 * Real.sqrt (Sfun θ κ * (1 + Sfun θ κ)) := by
          rw [(real_sqrt_nonneg_and_sq _ h1S).2]
    _ = 2 * Real.sqrt (Qfun θ κ) := rfl

/-- 本文 (2) の `S > 0` から `r² = S`・`r ≥ 0` により `r > 0`、
`t² = 1+S`・`t ≥ 0` により `t ≥ 1`、ゆえに `sinh γ = 2rt > 0`。 -/
private theorem sinh_gammaK_pos_of_Sfun_pos (θ κ : ℝ)
    (hS : 0 < Sfun θ κ) : 0 < Real.sinh (gammaK θ κ) := by
  have hr0 : 0 ≤ Real.sqrt (Sfun θ κ) :=
    (real_sqrt_nonneg_and_sq _ hS.le).1
  have hr2 : Real.sqrt (Sfun θ κ) ^ 2 = Sfun θ κ :=
    (real_sqrt_nonneg_and_sq _ hS.le).2
  have hrne : Real.sqrt (Sfun θ κ) ≠ 0 := by
    intro hzero
    have hS0 : Sfun θ κ = 0 := by simpa [hzero] using hr2.symm
    exact (ne_of_gt hS) hS0
  have hr : 0 < Real.sqrt (Sfun θ κ) := lt_of_le_of_ne hr0 (Ne.symm hrne)
  have ht0 : 0 ≤ Real.sqrt (1 + Sfun θ κ) :=
    (real_sqrt_nonneg_and_sq _ (by linarith)).1
  have ht2 : Real.sqrt (1 + Sfun θ κ) ^ 2 = 1 + Sfun θ κ :=
    (real_sqrt_nonneg_and_sq _ (by linarith)).2
  have ht : 1 ≤ Real.sqrt (1 + Sfun θ κ) := by
    by_contra h
    have htlt : Real.sqrt (1 + Sfun θ κ) < 1 := lt_of_not_ge h
    nlinarith
  rw [sinh_eq_two_sinh_half_mul_cosh_half (gammaK θ κ),
    sinh_half_gammaK, cosh_half_gammaK]
  exact real_product_of_positives_is_positive _ _ (real_product_of_positives_is_positive _ _ real_zero_less_than_two hr)
    (lt_of_lt_of_le real_zero_less_than_one ht)

/-- 人手証明 (2) の `r > 0`・`t ≥ 1`・`sinh γ = 2rt > 0` と、(1) の
`sinh γ = 2√(S(1+S))` を合わせた正値性。 -/
theorem sqrt_Qfun_pos {κ : ℝ} (θ : ℝ) (hκ : κ ≠ 0) :
    0 < Real.sqrt (Qfun θ κ) := by
  have hsinh := sinh_gammaK_pos_of_Sfun_pos θ κ (Sfun_pos_of_ne_zero θ hκ)
  rw [sinh_gammaK] at hsinh
  nlinarith

/-- 人手証明 (1): `cosh γ = 1 + 2S`。 -/
theorem cosh_gammaK (θ κ : ℝ) : Real.cosh (gammaK θ κ) = 1 + 2 * Sfun θ κ := by
  rw [cosh_eq_one_add_two_sinh_half_sq, sinh_half_gammaK, (real_sqrt_nonneg_and_sq _ (Sfun_nonneg θ κ)).2]

/-! ## 原文 (2): 導関数

`κ ≠ 0` での `sinh γ > 0` は、本文 (2) の鎖
`S > 0 ⇒ r > 0`、`t ≥ 1`、`sinh γ = 2rt > 0` で示す。 -/

/-- `κ ↦ S(θ,κ)` の導関数は `sinh κ / 2`。 -/
theorem hasDerivAt_Sfun (θ κ : ℝ) :
    HasDerivAt (fun x => Sfun θ x) (Real.sinh κ / 2) κ := by
  have hhalf : HasDerivAt (fun x : ℝ => x / 2) (1 / 2) κ := by
    simpa using (hasDerivAt_id κ).div_const 2
  -- 微分の公式の合成と `sinh_derivative`: `(sinh(κ/2))' = sinh'(κ/2)·½ = cosh(κ/2)·½`
  have hs : HasDerivAt (fun x : ℝ => Real.sinh (x / 2)) (Real.cosh (κ / 2) * (1 / 2)) κ :=
    HasDerivAt.comp (h₂ := Real.sinh) κ (sinh_derivative (κ / 2)) hhalf
  have hsq : HasDerivAt (fun x : ℝ => Real.sinh (x / 2) ^ 2)
      (2 * Real.sinh (κ / 2) ^ 1 * (Real.cosh (κ / 2) * (1 / 2))) κ := hs.pow 2
  have hval : 2 * Real.sinh (κ / 2) ^ 1 * (Real.cosh (κ / 2) * (1 / 2))
      = Real.sinh κ / 2 := by
    rw [sinh_eq_two_sinh_half_mul_cosh_half κ]; ring
  rw [hval] at hsq
  simpa [Sfun] using hsq.add_const (Real.sin (θ / 2) ^ 2)

/-- **人手証明 `gamma_derivatives_in_kappa` (2) の第 1 式**:
`κ ≠ 0` のとき `∂γ/∂κ = sinh κ / sinh γ`（鎖の最後で `sinh γ = 2rt` を使う）。 -/
theorem hasDerivAt_gammaK {κ : ℝ} (θ : ℝ) (hκ : κ ≠ 0) :
    HasDerivAt (fun x => gammaK θ x) (dgammaK θ κ) κ := by
  have hS0 : 0 < Sfun θ κ := Sfun_pos_of_ne_zero θ hκ
  have hsinh : 0 < Real.sinh (gammaK θ κ) :=
    sinh_gammaK_pos_of_Sfun_pos θ κ hS0
  have hroot : HasDerivAt (fun x => Real.sqrt (Sfun θ x))
      (Real.sinh κ / 2 / (2 * Real.sqrt (Sfun θ κ))) κ :=
    (hasDerivAt_Sfun θ κ).sqrt (ne_of_gt hS0)
  -- 本文 (2) の第 1 式の鎖の `arcsinh'(r) = 1/√(r²+1)`（`arcsinh_derivative`）と微分の公式の合成
  have harc := (hasDerivAt_arsinh_form (Real.sqrt (Sfun θ κ))).comp κ hroot
  have h := harc.const_mul (2 : ℝ)
  have hsq : Real.sqrt (Sfun θ κ) ^ 2 = Sfun θ κ := (real_sqrt_nonneg_and_sq _ (Sfun_nonneg θ κ)).2
  have hs1 : Real.sqrt (Real.sqrt (Sfun θ κ) ^ 2 + 1) = Real.sqrt (1 + Sfun θ κ) := by
    rw [hsq, add_comm]
  have h2rt : Real.sinh (gammaK θ κ) = 2 * Real.sqrt (Sfun θ κ) * Real.sqrt (1 + Sfun θ κ) := by
    -- 人手証明 (1) の証明の `sinh γ = 2rt`（`r := √S`、`t := √(1+S)`）
    rw [sinh_eq_two_sinh_half_mul_cosh_half (gammaK θ κ), sinh_half_gammaK, cosh_half_gammaK]
  have hrne : Real.sqrt (Sfun θ κ) ≠ 0 := by
    intro hr0
    have hs0 : Real.sinh (gammaK θ κ) = 0 := by rw [h2rt, hr0]; ring
    exact (ne_of_gt hsinh) hs0
  have htne : Real.sqrt (1 + Sfun θ κ) ≠ 0 := by
    intro ht0
    have hs0 : Real.sinh (gammaK θ κ) = 0 := by rw [h2rt, ht0]; ring
    exact (ne_of_gt hsinh) hs0
  have hval : 2 * (1 / Real.sqrt (Real.sqrt (Sfun θ κ) ^ 2 + 1)
      * (Real.sinh κ / 2 / (2 * Real.sqrt (Sfun θ κ)))) = dgammaK θ κ := by
    simp only [hs1, dgammaK, h2rt]
    generalize Real.sinh κ = a
    field_simp [hrne, htne]
  rw [hval] at h
  simpa [gammaK] using h

/-- **人手証明 `gamma_derivatives_in_kappa` (2) の第 2 式**（2 階導関数。
`sinh κ / sinh γ` に商の微分の公式を当て、`sinh γ` の微分に合成の微分の公式を当てる）。 -/
theorem hasDerivAt_dgammaK {κ : ℝ} (θ : ℝ) (hκ : κ ≠ 0) :
    HasDerivAt (fun x => dgammaK θ x) (d2gammaK θ κ) κ := by
  have hpos := sinh_gammaK_pos_of_Sfun_pos θ κ (Sfun_pos_of_ne_zero θ hκ)
  have hden : HasDerivAt (fun x => Real.sinh (gammaK θ x))
      (Real.cosh (gammaK θ κ) * dgammaK θ κ) κ :=
    -- 微分の公式の合成と `sinh_derivative`: `(sinh γ)' = sinh'(γ)·∂γ/∂κ = cosh γ·∂γ/∂κ`
    HasDerivAt.comp (h₂ := Real.sinh) κ (sinh_derivative (gammaK θ κ)) (hasDerivAt_gammaK θ hκ)
  -- 微分の公式の商と `sinh_derivative`（`(sinh κ)' = cosh κ`）
  have h := (sinh_derivative κ).div hden (ne_of_gt hpos)
  have hval : (Real.cosh κ * Real.sinh (gammaK θ κ)
      - Real.sinh κ * (Real.cosh (gammaK θ κ) * dgammaK θ κ))
      / Real.sinh (gammaK θ κ) ^ 2 = d2gammaK θ κ := by
    simp only [d2gammaK, dgammaK]
    field_simp
  rw [hval] at h
  exact h

/-! ## 原文 (3): `|∂γ/∂κ| ≤ 1` -/

/-- **人手証明 `gamma_derivatives_in_kappa` (3)**: `|∂γ/∂κ| ≤ 1`（`κ ≠ 0`）。 -/
theorem abs_dgammaK_le_one {κ : ℝ} (θ : ℝ) (hκ : κ ≠ 0) : |dgammaK θ κ| ≤ 1 := by
  have hpos := sinh_gammaK_pos_of_Sfun_pos θ κ (Sfun_pos_of_ne_zero θ hκ)
  -- 人手証明 (3) の `sinh²γ - sinh²κ = 4 sin²(θ/2)(1 + S + sinh²(κ/2)) ≥ 0`
  have hle : Real.sinh κ ^ 2 ≤ Real.sinh (gammaK θ κ) ^ 2 := by
    have hsq : Real.sqrt (Sfun θ κ) ^ 2 = Sfun θ κ := (real_sqrt_nonneg_and_sq _ (Sfun_nonneg θ κ)).2
    have hγ : Real.sinh (gammaK θ κ) ^ 2
        = 4 * Real.sinh (gammaK θ κ / 2) ^ 2 * Real.cosh (gammaK θ κ / 2) ^ 2 := by
      rw [sinh_eq_two_sinh_half_mul_cosh_half (gammaK θ κ)]; ring
    have hκ2 : Real.sinh κ ^ 2 = 4 * Real.sinh (κ / 2) ^ 2 * Real.cosh (κ / 2) ^ 2 := by
      rw [sinh_eq_two_sinh_half_mul_cosh_half κ]; ring
    have hcγ := cosh_sq_eq_one_add_sinh_sq (gammaK θ κ / 2)
    have hcκ := cosh_sq_eq_one_add_sinh_sq (κ / 2)
    have hdiff : Real.sinh (gammaK θ κ) ^ 2 - Real.sinh κ ^ 2
        = 4 * Real.sin (θ / 2) ^ 2 * (1 + Sfun θ κ + Real.sinh (κ / 2) ^ 2) := by
      rw [hγ, hκ2, hcγ, hcκ, sinh_half_gammaK, hsq]
      simp only [Sfun]; ring
    have hnn : 0 ≤ 4 * Real.sin (θ / 2) ^ 2 * (1 + Sfun θ κ + Real.sinh (κ / 2) ^ 2) := by
      exact mul_nonneg (mul_nonneg (by norm_num) (sq_nonneg _))
        (by linarith [Sfun_nonneg θ κ, sq_nonneg (Real.sinh (κ / 2))])
    linarith
  have habs : |Real.sinh κ| ≤ Real.sinh (gammaK θ κ) := by
    by_contra hc
    push_neg at hc
    have h0 : 0 < |Real.sinh κ| := lt_trans hpos hc
    -- 人手証明 (3) の背理法の鎖 `sinh²κ = |sinh κ|·|sinh κ| > |sinh κ|·sinh γ > sinh γ·sinh γ`
    have hgt : Real.sinh (gammaK θ κ) ^ 2 < Real.sinh κ ^ 2 :=
      calc Real.sinh (gammaK θ κ) ^ 2
          = Real.sinh (gammaK θ κ) * Real.sinh (gammaK θ κ) := by ring
        _ < |Real.sinh κ| * Real.sinh (gammaK θ κ) := mul_lt_mul_of_pos_right hc hpos
        _ < |Real.sinh κ| * |Real.sinh κ| := mul_lt_mul_of_pos_left hc h0
        _ = |Real.sinh κ| ^ 2 := by ring
        _ = Real.sinh κ ^ 2 := square_of_real_absolute_value (Real.sinh κ)
    exact absurd hle (not_le.2 hgt)
  rw [dgammaK, real_abs_div_of_pos _ hpos, div_le_one hpos]
  exact habs

/-! ## 原文 (4): 連続性 -/

private theorem continuous_cosh_from_derivative : Continuous Real.cosh :=
  continuous_iff_continuousAt.mpr (fun x => (cosh_derivative x).continuousAt)

/-- 人手証明 (4) の「1 変数の関数」の段: `sin` は `real_cos_sin_and_pi_used_without_proof` の連続性より連続。 -/
private theorem continuous_sin_from_imported : Continuous Real.sin :=
  Metric.continuous_iff.mpr fun θ₀ ε hε => by
    obtain ⟨δ, hδ, h⟩ := imported_real_cos_sin_continuity θ₀ ε hε
    exact ⟨δ, hδ, fun θ hθ => by
      rw [Real.dist_eq] at hθ ⊢
      exact (h θ hθ).2⟩

/-- `u ↦ sin(u/2)` は連続な関数の合成として連続（人手証明 (4) の「1 変数の関数」の段）。 -/
private theorem continuous_sin_half : Continuous fun u : ℝ => Real.sin (u / 2) :=
  continuous_sin_from_imported.comp (continuous_id.div_const 2)

theorem continuous_Sfun : Continuous fun p : ℝ × ℝ => Sfun p.1 p.2 := by
  unfold Sfun
  exact ((Real.continuous_sinh.comp (continuous_snd.div_const 2)).pow 2).add
    ((continuous_sin_half.comp continuous_fst).pow 2)

theorem continuous_gammaK : Continuous fun p : ℝ × ℝ => gammaK p.1 p.2 := by
  unfold gammaK
  exact continuous_const.mul (Real.continuous_arsinh.comp continuous_Sfun.sqrt)

/-- 人手証明 (4) の証明の前半: `0 < κ₁ ≤ κ` なら `S(θ,κ) ≥ sinh²(κ/2) ≥ sinh²(κ₁/2) > 0`。
`κ/2 ≥ κ₁/2 > 0` と `sinh_strictly_increasing`（等号のときは等しい）・`cosh_sinh_basic_properties` (3) から
`sinh(κ/2) ≥ sinh(κ₁/2) > 0` を出す。人手は長方形 `[0,2π]×[κ₁,κ₂]` の点について述べ、`θ` と `κ ≤ κ₂` は使わない。 -/
theorem Sfun_pos_of_mem_rect {κ₁ κ : ℝ} (θ : ℝ) (h₁ : 0 < κ₁) (hκ : κ₁ ≤ κ) : 0 < Sfun θ κ := by
  have hhalf₁ : κ₁ / 2 > 0 := by linarith               -- ℝ の四則
  have hle : κ₁ / 2 ≤ κ / 2 := by linarith               -- ℝ の四則
  have hs₁ : Real.sinh (κ₁ / 2) > 0 := (cosh_sinh_basic_properties_3 hhalf₁).2
                                                        -- `cosh_sinh_basic_properties` (3)
  have hs : Real.sinh (κ₁ / 2) ≤ Real.sinh (κ / 2) := by
    rcases lt_or_eq_of_le hle with hlt | heq
    · exact (sinh_strictly_increasing hlt).le           -- `sinh_strictly_increasing`
    · rw [heq]                                          -- 等号のときは等しい
  calc 0 < Real.sinh (κ₁ / 2) ^ 2 := pow_pos hs₁ 2     -- `sinh(κ₁/2) > 0`
    _ ≤ Real.sinh (κ / 2) ^ 2 := by nlinarith           -- `sinh(κ/2) ≥ sinh(κ₁/2) > 0`
    _ ≤ Sfun θ κ := by                                  -- `S` の定義と実数の 2 乗は非負
        simp only [Sfun]; nlinarith [sq_nonneg (Real.sin (θ / 2))]

/-- **人手証明 `gamma_derivatives_in_kappa` (4)**（`∂γ/∂κ` の連続性）: `0 < κ₁` のとき長方形 `[0,2π]×[κ₁,κ₂]` 上で
`∂γ/∂κ` は連続。分母は `sinh γ = 2rt` で、`S ≥ sinh²(κ₁/2) > 0`（`Sfun_pos_of_mem_rect`）より `r > 0`、`t ≥ 1 > 0`
なので正である。人手の `κ₁ ≤ κ₂` は、成り立たなければ長方形が空なので仮定に置かない。 -/
theorem continuousOn_dgammaK {κ₁ κ₂ : ℝ} (h₁ : 0 < κ₁) :
    ContinuousOn (fun p : ℝ × ℝ => dgammaK p.1 p.2)
      (Set.Icc 0 (2 * Real.pi) ×ˢ Set.Icc κ₁ κ₂) := by
  unfold dgammaK
  apply ContinuousOn.div
  · exact (Real.continuous_sinh.comp continuous_snd).continuousOn
  · exact (Real.continuous_sinh.comp continuous_gammaK).continuousOn
  · rintro ⟨θ, κ⟩ hp
    exact ne_of_gt (sinh_gammaK_pos_of_Sfun_pos θ κ
      (Sfun_pos_of_mem_rect θ h₁ hp.2.1))

/-- **人手証明 `gamma_derivatives_in_kappa` (4)**（`∂²γ/∂κ²` の連続性）: `0 < κ₁` のとき長方形 `[0,2π]×[κ₁,κ₂]` 上で
`∂²γ/∂κ²` は連続（分母 `sinh γ > 0` の連続関数の四則。`sinh γ > 0` は `continuousOn_dgammaK` と同じ段）。 -/
theorem continuousOn_d2gammaK {κ₁ κ₂ : ℝ} (h₁ : 0 < κ₁) :
    ContinuousOn (fun p : ℝ × ℝ => d2gammaK p.1 p.2)
      (Set.Icc 0 (2 * Real.pi) ×ˢ Set.Icc κ₁ κ₂) := by
  unfold d2gammaK
  apply ContinuousOn.sub
  · apply ContinuousOn.div
    · exact (continuous_cosh_from_derivative.comp continuous_snd).continuousOn
    · exact (Real.continuous_sinh.comp continuous_gammaK).continuousOn
    · rintro ⟨θ, κ⟩ hp
      exact ne_of_gt (sinh_gammaK_pos_of_Sfun_pos θ κ
        (Sfun_pos_of_mem_rect θ h₁ hp.2.1))
  · apply ContinuousOn.div
    · exact (((Real.continuous_sinh.comp continuous_snd).pow 2).mul
        (continuous_cosh_from_derivative.comp continuous_gammaK)).continuousOn
    · exact ((Real.continuous_sinh.comp continuous_gammaK).pow 3).continuousOn
    · rintro ⟨θ, κ⟩ hp
      have := sinh_gammaK_pos_of_Sfun_pos θ κ
        (Sfun_pos_of_mem_rect θ h₁ hp.2.1)
      simp only
      positivity

/-! ## `θ` を動かしたときの連続性（積分のために使う） -/

theorem continuous_Sfun_fixed (κ : ℝ) : Continuous fun θ : ℝ => Sfun θ κ := by
  unfold Sfun
  exact continuous_const.add (continuous_sin_half.pow 2)

theorem continuous_Qfun_fixed (κ : ℝ) : Continuous fun θ : ℝ => Qfun θ κ := by
  unfold Qfun
  exact (continuous_Sfun_fixed κ).mul (continuous_const.add (continuous_Sfun_fixed κ))

theorem continuous_sqrtQfun_fixed (κ : ℝ) :
    Continuous fun θ : ℝ => Real.sqrt (Qfun θ κ) := (continuous_Qfun_fixed κ).sqrt

theorem continuous_gammaK_fixed (κ : ℝ) : Continuous fun θ : ℝ => gammaK θ κ := by
  unfold gammaK
  exact continuous_const.mul (Real.continuous_arsinh.comp (continuous_Sfun_fixed κ).sqrt)

/-- `κ ≠ 0` を固定したときの `θ ↦ ∂γ/∂κ` の連続性（積分の可積分性のための Lean だけの段）。
分母 `sinh γ` は本文 (2) の鎖 `S > 0 ⇒ r > 0`、`t > 0`、`sinh γ = 2rt > 0` で正。 -/
theorem continuous_dgammaK_fixed {κ : ℝ} (hκ : κ ≠ 0) :
    Continuous fun θ : ℝ => dgammaK θ κ := by
  unfold dgammaK
  exact continuous_const.div (Real.continuous_sinh.comp (continuous_gammaK_fixed κ))
    (fun θ => ne_of_gt (sinh_gammaK_pos_of_Sfun_pos θ κ
      (Sfun_pos_of_ne_zero θ hκ)))

/-- `κ ≠ 0` を固定したときの `θ ↦ ∂²γ/∂κ²` の連続性（`continuous_dgammaK_fixed` と同じく Lean だけの段）。 -/
theorem continuous_d2gammaK_fixed {κ : ℝ} (hκ : κ ≠ 0) :
    Continuous fun θ : ℝ => d2gammaK θ κ := by
  have hpos : ∀ θ : ℝ, 0 < Real.sinh (gammaK θ κ) :=
    fun θ => sinh_gammaK_pos_of_Sfun_pos θ κ (Sfun_pos_of_ne_zero θ hκ)
  unfold d2gammaK
  exact (continuous_const.div (Real.continuous_sinh.comp (continuous_gammaK_fixed κ))
      (fun θ => ne_of_gt (hpos θ))).sub
    ((continuous_const.mul (Real.continuous_cosh.comp (continuous_gammaK_fixed κ))).div
      ((Real.continuous_sinh.comp (continuous_gammaK_fixed κ)).pow 3)
      (fun θ => pow_ne_zero 3 (ne_of_gt (hpos θ))))

end Ising2D
