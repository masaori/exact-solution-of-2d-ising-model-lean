/-
# `κ := 2K_1 - 2K_2^*`、`A := sinh 2K_1 sinh 2K_2^*` と臨界条件

人手証明（正本は `structured-latex/content/critical_point_and_log_divergence.ts`）:
- `critical_002_definition_kappa`（ラベル `def_kappa`）
- `critical_002a_definition_critical_sinh_product_A`（ラベル `def_critical_sinh_product_A`）
- `critical_003_claim_gamma_kappa_identity`（ラベル `gamma_kappa_identity`）
- `TV1_hatZ_hatY_044_claim_critical_condition`（ラベル `critical_condition_c1_eq_s1_c2`）
- `critical_004_claim_critical_point_iff_kappa_zero`（ラベル `critical_point_iff_kappa_zero`）
- `critical_005_claim_isotropic_setting`（ラベル `isotropic_A_equals_one`）
- `critical_point_definition_isotropic_dual_coupling`（ラベル `def_isotropic_dual_coupling`。`Kstar`。`def_second_dual_coupling_constant` と同じ関数で、このファイルでは定義しない。等方な場合の `K_2^*` が `Kstar K` であることを `isoParam_K2star` で述べる）
- `critical_point_definition_isotropic_kappa_of_K`（ラベル `def_isotropic_kappa_of_K`。`kappaK`）
- `critical_point_claim_isotropic_kappa_equals_kappa_of_K`（ラベル `isotropic_kappa_equals_kappa_of_K`。`kappaP_isoParam`）
- `critical_point_claim_isotropic_gamma_in_kappa`（ラベル `isotropic_gamma_in_kappa`。`gammaFn_isoParam`）

**具体版**（人手証明と同じ抽象度）。`γ` は 012 章で形式化済みの `Ising2D.gammaFn`
（`EigenvalueProblem/DiagonalizationAndExponentialForm/ClaimGamma1LowerBound.lean`）をそのまま使う。

## 原文との対応で明示した前提

`K^*` は `def_second_dual_coupling_constant` の `Ising2D.Kstar`（`-(1/2) log(tanh K)`）だけを使う。
人手の `critical_point_iff_kappa_zero` の準備と `isotropic_A_equals_one` の鎖の最後の行が引く
`sinh 2K_2 sinh 2K_2^* = 1` は、`second_dual_coupling_relation` の具体版 `Ising2D.second_dual_coupling_relation` を使う。人手の
`isotropic_kappa_equals_kappa_of_K` の準備 `K_2^* = K^*` は `isoParam_K2star` に当たる。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimProductOfRealPowersIsPowerOfProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma1LowerBound
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhEquationSolvedByArcsinh
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimSecondDualCouplingRelation
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionFirstDualCouplingConstant
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimPositiveRealSquareInjective
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

open Real

/-- 原文 `def_kappa` の `κ := 2K_1 - 2K_2^*`。 -/
noncomputable def kappaP (P : IsingParam) : ℝ := 2 * P.K1 - 2 * P.K2star

/-- 原文 `def_critical_sinh_product_A` の `A := s_1 s_2^* = sinh 2K_1 sinh 2K_2^*`。 -/
noncomputable def AP (P : IsingParam) : ℝ :=
  Real.sinh (2 * P.K1) * Real.sinh (2 * P.K2star)

/-- `1 - cos θ = 2 sin²(θ/2)`（人手 `gamma_kappa_identity` の Step 1 の、`real_cos_sin_and_pi_used_without_proof` の
半角の公式の行と、それに続く `ℝ` の四則の行）。 -/
theorem one_sub_cos_eq (θ : ℝ) : 1 - Real.cos θ = 2 * Real.sin (θ / 2) ^ 2 := by
  rw [imported_real_cos_half_angle θ]  -- `cos θ = 1 - 2 sin²(θ/2)`（半角の公式）
  ring                                 -- `ℝ` の四則

/-- **人手証明 `gamma_kappa_identity` の第 1 式**:
`γ_1(θ) = cosh κ + 2A sin²(θ/2)`。 -/
theorem gamma1R_eq_cosh_kappa_add (P : IsingParam) (θ : ℝ) :
    gamma1R P.const θ = Real.cosh (kappaP P) + 2 * AP P * Real.sin (θ / 2) ^ 2 := by
  have hcs : Real.cosh (kappaP P)
      = Real.cosh (2 * P.K1) * Real.cosh (2 * P.K2star)
        - Real.sinh (2 * P.K1) * Real.sinh (2 * P.K2star) := by
    rw [kappaP]; exact cosh_sub_formula _ _
  have hcos := one_sub_cos_eq θ
  simp only [gamma1R, IsingParam.const, AP]
  linear_combination (-1 : ℝ) * hcs
    + (Real.sinh (2 * P.K1) * Real.sinh (2 * P.K2star)) * hcos

/-- 原文の `S := sinh²(κ/2) + A sin²(θ/2)`。 -/
noncomputable def Sparam (P : IsingParam) (θ : ℝ) : ℝ :=
  Real.sinh (kappaP P / 2) ^ 2 + AP P * Real.sin (θ / 2) ^ 2

/-- **人手証明 `gamma_kappa_identity` の第 2 式**:
`sinh²(γ(θ)/2) = sinh²(κ/2) + A sin²(θ/2)`。 -/
theorem sinh_half_gammaFn_sq (P : IsingParam) (θ : ℝ) :
    Real.sinh (gammaFn P θ / 2) ^ 2 = Sparam P θ := by
  have h1 : Real.cosh (gammaFn P θ) = 1 + 2 * Real.sinh (gammaFn P θ / 2) ^ 2 :=
    cosh_eq_one_add_two_sinh_half_sq _
  have h2 : Real.cosh (kappaP P) = 1 + 2 * Real.sinh (kappaP P / 2) ^ 2 :=
    cosh_eq_one_add_two_sinh_half_sq _
  have h3 := cosh_gammaFn P θ
  have h4 := gamma1R_eq_cosh_kappa_add P θ
  simp only [Sparam]
  linear_combination (-1/2 : ℝ) * h1 + (1/2 : ℝ) * h2 + (1/2 : ℝ) * h3 + (1/2 : ℝ) * h4

/-- 人手 `gamma_kappa_identity` の Step 3 の準備 `S ≥ 0` の鎖: `S = sinh²(γ(θ)/2)`（Step 2）`= (sinh(γ(θ)/2))² ≥ 0`（実数の 2 乗は非負）。 -/
theorem Sparam_nonneg (P : IsingParam) (θ : ℝ) : 0 ≤ Sparam P θ :=
  calc (0 : ℝ) ≤ Real.sinh (gammaFn P θ / 2) ^ 2 := sq_nonneg _  -- 実数の 2 乗は非負
    _ = Sparam P θ := sinh_half_gammaFn_sq P θ                   -- Step 2

/-- **人手証明 `gamma_kappa_identity` の第 3 式**:
`γ(θ) = 2 arcsinh(√(sinh²(κ/2) + A sin²(θ/2)))`。 -/
theorem gammaFn_eq_two_arsinh (P : IsingParam) (θ : ℝ) :
    gammaFn P θ = 2 * Real.arsinh (Real.sqrt (Sparam P θ)) := by
  -- 人手 Step 3: `γ(θ) = arccosh(γ_1(θ)) ≥ 0`（`def_gamma_theta`、`arccosh_properties` (1)、`γ_1(θ) ≥ 1`）
  have hnn : 0 ≤ gammaFn P θ := gammaFn_nonneg P θ
  have hhalf : 0 ≤ gammaFn P θ / 2 := by linarith
  -- 人手 Step 3: `γ(θ)/2 > 0` なら `cosh_sinh_basic_properties` (3) で `sinh(γ(θ)/2) > 0`、
  -- `γ(θ)/2 = 0` なら `sinh_zero` で `sinh(γ(θ)/2) = 0`。
  have hsnn : 0 ≤ Real.sinh (gammaFn P θ / 2) := by
    rcases hhalf.eq_or_lt with h0 | hpos
    · rw [← h0, real_sinh_zero]
    · exact (real_sinh_pos_of_pos hpos).le
  have hsq := sinh_half_gammaFn_sq P θ
  -- `sqrt_nonnegative_existence_uniqueness` の一意性: `√S`（`S ≥ 0` は `Sparam_nonneg`）も `sinh(γ(θ)/2) ≥ 0` も、
  -- 0 以上で 2 乗が `S` の実数である。
  have hs := real_sqrt_nonneg_and_sq (Sparam P θ) (Sparam_nonneg P θ)
  have hval : Real.sinh (gammaFn P θ / 2) = Real.sqrt (Sparam P θ) :=
    (sqrt_nonnegative_existence_uniqueness (Sparam P θ) (Sparam_nonneg P θ)).unique
      ⟨hsnn, hsq⟩ hs
  -- 人手 Step 3 の鎖: `γ(θ) = 2·(γ(θ)/2)`（ℝ の四則）`= 2 arcsinh(sinh(γ(θ)/2))`（`sinh_equation_solved_by_arcsinh` を
  -- `u = γ(θ)/2`, `y = sinh(γ(θ)/2)` に適用）`= 2 arcsinh(√S)`（上の一意性の `sinh(γ(θ)/2) = √S`）
  calc gammaFn P θ
      = 2 * (gammaFn P θ / 2) := by ring
    _ = 2 * Real.arsinh (Real.sinh (gammaFn P θ / 2)) := by
          rw [← (sinh_eq_iff_eq_arsinh (gammaFn P θ / 2) (Real.sinh (gammaFn P θ / 2))).1 rfl]
    _ = 2 * Real.arsinh (Real.sqrt (Sparam P θ)) := by rw [hval]

/-! ## 臨界条件 -/

/-- **人手証明 `critical_condition_c1_eq_s1_c2`**:
`K_1, K_2 > 0` について `c_1 = s_1 c_2 ⟺ s_1 s_2 = 1`（`c_i = cosh 2K_i`、`s_i = sinh 2K_i`）。
人手の `positive_real_square_injective`（正の実数の二乗の一意性）の具体版は、同名の `positive_real_square_injective` である。 -/
theorem critical_condition_c1_eq_s1_c2 {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2) :
    Real.cosh (2 * K1) = Real.sinh (2 * K1) * Real.cosh (2 * K2) ↔
      Real.sinh (2 * K1) * Real.sinh (2 * K2) = 1 := by
  -- Step 0: `cosh_sinh_basic_properties` (3) を `x = 2K_1`・`x = 2K_2` に適用して `c_i > s_i > 0`
  obtain ⟨hc1s1, hs1⟩ := cosh_sinh_basic_properties_3 (show 2 * K1 > 0 by linarith)
  obtain ⟨hc2s2, hs2⟩ := cosh_sinh_basic_properties_3 (show 2 * K2 > 0 by linarith)
  have hc1 : 0 < Real.cosh (2 * K1) := lt_trans hs1 hc1s1
  have hc2 : 0 < Real.cosh (2 * K2) := lt_trans hs2 hc2s2
  -- Step 0: 同 (2) を `x = 2K_1`・`x = 2K_2` へ適用して `c_i^2 = 1 + s_i^2`
  have hc1sq : Real.cosh (2 * K1) ^ 2 = 1 + Real.sinh (2 * K1) ^ 2 := by
    linarith [cosh_sinh_basic_properties_2 (2 * K1)]
  have hc2sq : Real.cosh (2 * K2) ^ 2 = 1 + Real.sinh (2 * K2) ^ 2 := by
    linarith [cosh_sinh_basic_properties_2 (2 * K2)]
  constructor
  · -- Step 1: `(⟹)`
    intro h
    -- 2 乗の代入の鎖 `c_1^2 = (s_1c_2)^2 = s_1^2c_2^2 = s_1^2(1+s_2^2) = s_1^2 + s_1^2s_2^2`
    have e1 : Real.cosh (2 * K1) ^ 2
        = Real.sinh (2 * K1) ^ 2 + Real.sinh (2 * K1) ^ 2 * Real.sinh (2 * K2) ^ 2 :=
      calc Real.cosh (2 * K1) ^ 2
          = (Real.sinh (2 * K1) * Real.cosh (2 * K2)) ^ 2 := by rw [h]
        _ = Real.sinh (2 * K1) ^ 2 * Real.cosh (2 * K2) ^ 2 :=
          (product_of_real_powers_is_power_of_product 2 _ _).symm
        _ = Real.sinh (2 * K1) ^ 2 * (1 + Real.sinh (2 * K2) ^ 2) := by rw [hc2sq]
        _ = Real.sinh (2 * K1) ^ 2 + Real.sinh (2 * K1) ^ 2 * Real.sinh (2 * K2) ^ 2 := by ring
    -- `s_1^2` を引く鎖 `(s_1s_2)^2 = s_1^2s_2^2 = c_1^2 − s_1^2 = (1+s_1^2) − s_1^2 = 1`
    have hsq : (Real.sinh (2 * K1) * Real.sinh (2 * K2)) ^ 2 = 1 ^ 2 :=
      calc (Real.sinh (2 * K1) * Real.sinh (2 * K2)) ^ 2
          = Real.sinh (2 * K1) ^ 2 * Real.sinh (2 * K2) ^ 2 :=
            (product_of_real_powers_is_power_of_product 2 _ _).symm
        _ = Real.cosh (2 * K1) ^ 2 - Real.sinh (2 * K1) ^ 2 := by rw [e1]; ring
        _ = (1 + Real.sinh (2 * K1) ^ 2) - Real.sinh (2 * K1) ^ 2 := by rw [hc1sq]
        _ = 1 ^ 2 := by ring
    -- `s_1s_2 > 0 ∧ 1 > 0 ∧ (s_1s_2)^2 = 1^2 ⟹ s_1s_2 = 1`（`positive_real_square_injective`）
    exact (positive_real_square_injective (real_product_of_positives_is_positive _ _ hs1 hs2) real_zero_less_than_one).mp hsq
  · -- Step 2: `(⟸)`
    intro h
    -- 鎖 `(s_1c_2)^2 = s_1^2c_2^2 = s_1^2(1+s_2^2) = s_1^2 + s_1^2s_2^2 = s_1^2 + (s_1s_2)^2 = s_1^2 + 1 = c_1^2`
    have hsq : (Real.sinh (2 * K1) * Real.cosh (2 * K2)) ^ 2 = Real.cosh (2 * K1) ^ 2 :=
      calc (Real.sinh (2 * K1) * Real.cosh (2 * K2)) ^ 2
          = Real.sinh (2 * K1) ^ 2 * Real.cosh (2 * K2) ^ 2 :=
            (product_of_real_powers_is_power_of_product 2 _ _).symm
        _ = Real.sinh (2 * K1) ^ 2 * (1 + Real.sinh (2 * K2) ^ 2) := by rw [hc2sq]
        _ = Real.sinh (2 * K1) ^ 2 + Real.sinh (2 * K1) ^ 2 * Real.sinh (2 * K2) ^ 2 := by ring
        _ = Real.sinh (2 * K1) ^ 2 + (Real.sinh (2 * K1) * Real.sinh (2 * K2)) ^ 2 := by
            rw [product_of_real_powers_is_power_of_product 2 (Real.sinh (2 * K1)) (Real.sinh (2 * K2))]
        _ = Real.sinh (2 * K1) ^ 2 + 1 ^ 2 := by rw [h]
        _ = Real.sinh (2 * K1) ^ 2 + 1 := by rw [power_of_real_one_is_one 2]
        _ = Real.cosh (2 * K1) ^ 2 := by rw [hc1sq]; ring
    -- `s_1c_2 > 0 ∧ c_1 > 0 ∧ (s_1c_2)^2 = c_1^2 ⟹ s_1c_2 = c_1`（`positive_real_square_injective`）
    exact ((positive_real_square_injective (real_product_of_positives_is_positive _ _ hs1 hc2) hc1).mp hsq).symm

/-- **人手証明 `critical_point_iff_kappa_zero`**:
`sinh 2K_1 sinh 2K_2 = 1 ⟺ K_1 = K_2^* ⟺ κ = 0`、および主張の文の `κ = 0 ⟺ c_1 = s_1c_2`。 -/
theorem critical_point_iff_kappa_zero {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2) :
    (Real.sinh (2 * K1) * Real.sinh (2 * K2) = 1 ↔ K1 = Kstar K2) ∧
    (K1 = Kstar K2 ↔ 2 * K1 - 2 * Kstar K2 = 0) ∧
    (Real.cosh (2 * K1) = Real.sinh (2 * K1) * Real.cosh (2 * K2) ↔ 2 * K1 - 2 * Kstar K2 = 0) := by
  -- 人手: `indexed_hyperbolic_abbreviations_positive` の `i = 2` の `s_2 > 0`（`Kstar K1` が人手の `K_1^*`（`def_first_dual_coupling_constant`）に当たる）
  have hs2 : 0 < Real.sinh (2 * K2) :=
    (indexedHyperbolicAbbreviations_pos hK1 hK2 (first_dual_coupling_constant_pos hK1) (Kstar_pos hK2)).2.2.2.2.2.1
  -- 準備: `s_2 ≠ 0`（`s_2 > 0` と ℝ の順序）
  have hs2ne : Real.sinh (2 * K2) ≠ 0 := ne_of_gt hs2
  -- 準備の鎖: `s_2^* = (s_2 s_2^*)/s_2`（`s_2 ≠ 0` なので ℝ の四則）`= 1/s_2`（`second_dual_coupling_relation`）
  have hs2star : Real.sinh (2 * Kstar K2) = 1 / Real.sinh (2 * K2) := by
    have hrel := second_dual_coupling_relation hK2
    calc Real.sinh (2 * Kstar K2)
        = Real.sinh (2 * K2) * Real.sinh (2 * Kstar K2) / Real.sinh (2 * K2) :=
          (mul_div_cancel_left₀ _ hs2ne).symm
      _ = 1 / Real.sinh (2 * K2) := by rw [hrel]
  -- (1) ⟺ (2)
  have h12 : Real.sinh (2 * K1) * Real.sinh (2 * K2) = 1 ↔ K1 = Kstar K2 := by
    constructor
    · intro h
      -- `s_1 s_2 = 1 ⟹ s_1 = 1/s_2`（`s_2 ≠ 0` なので両辺を `s_2` で割る）
      have h1 : Real.sinh (2 * K1) = 1 / Real.sinh (2 * K2) := eq_div_of_mul_eq hs2ne h
      -- `⟹ s_1 = s_2^*`（準備）
      rw [← hs2star] at h1
      -- `⟹ 2K_1 = 2K_2^*`（`sinh_is_injective`）
      have := sinh_injective_real h1
      linarith
    · intro h
      -- `⟸`: `K_1 = K_2^*` を代入し、準備の `s_2^* = 1/s_2` の両辺に `s_2` を掛ける（`s_2 ≠ 0`）
      rw [h, hs2star]
      exact one_div_mul_cancel hs2ne
  -- (2) ⟺ (3)
  have h23 : K1 = Kstar K2 ↔ 2 * K1 - 2 * Kstar K2 = 0 := by
    constructor
    · intro h; rw [h]; ring
    · intro h; linarith
  -- `c_1 = s_1c_2 ⟺ s_1s_2 = 1`（`critical_condition_c1_eq_s1_c2`）`⟺ K_1 = K_2^*`（(1) ⟺ (2)）`⟺ κ = 0`（(2) ⟺ (3)）
  exact ⟨h12, h23, (critical_condition_c1_eq_s1_c2 hK1 hK2).trans (h12.trans h23)⟩

/-! ## 等方な場合 -/

/-- 等方な場合 `K_1 = K_2 = K`（`K_2^* = K^*`）の `IsingParam`。 -/
noncomputable def isoParam (K : ℝ) (hK : 0 < K) : IsingParam where
  K1 := K
  K2 := K
  K1_pos := hK
  K2_pos := hK

/-- **`def_isotropic_dual_coupling`**: 等方な場合 `K_1 = K_2 = K`（`K ∈ ℝ_{>0}`）の `K^* := -(1/2) log(tanh K)` は、
`def_second_dual_coupling_constant` の右辺の `K_2` を `K` に置いたもの `Kstar K` であり、等方な場合の `K_2^*` に等しい
（`isotropic_kappa_equals_kappa_of_K` の準備の `K_2^* = K^*`）。`K^* ∈ ℝ_{>0}` は同じブロックの確認（`Kstar_pos`）による。 -/
theorem isoParam_K2star (K : ℝ) (hK : 0 < K) : (isoParam K hK).K2star = Kstar K :=
  rfl

/-- **人手証明 `isotropic_A_equals_one`**: 等方な場合 `A = 1`。 -/
theorem AP_isoParam (K : ℝ) (hK : 0 < K) : AP (isoParam K hK) = 1 := by
  -- 鎖: `A = s_1 s_2^* = sinh 2K_1 sinh 2K_2^* = sinh 2K_2 sinh 2K_2^*`（`K_1 = K = K_2`）`= 1`（`second_dual_coupling_relation`）
  rw [AP, isoParam_K2star]
  exact second_dual_coupling_relation hK

/-- 人手の定義 `def_isotropic_kappa_of_K` の `κ(K) = 2K - 2K^*`。 -/
noncomputable def kappaK (K : ℝ) : ℝ := 2 * K - 2 * Kstar K

/-- **人手証明 `isotropic_kappa_equals_kappa_of_K`**: 等方な場合 `κ = κ(K)`。 -/
theorem kappaP_isoParam (K : ℝ) (hK : 0 < K) : kappaP (isoParam K hK) = kappaK K := by
  rw [kappaP, isoParam_K2star, kappaK]
  rfl

/-- **人手証明 `isotropic_gamma_in_kappa`**:
等方な場合 `γ(θ) = 2 arcsinh(√(sinh²(κ/2) + sin²(θ/2)))`。 -/
theorem gammaFn_isoParam (K : ℝ) (hK : 0 < K) (θ : ℝ) :
    gammaFn (isoParam K hK) θ
      = 2 * Real.arsinh (Real.sqrt (Real.sinh (kappaK K / 2) ^ 2 + Real.sin (θ / 2) ^ 2)) := by
  rw [gammaFn_eq_two_arsinh]
  simp only [Sparam, AP_isoParam, kappaP_isoParam, one_mul]

end Ising2D
