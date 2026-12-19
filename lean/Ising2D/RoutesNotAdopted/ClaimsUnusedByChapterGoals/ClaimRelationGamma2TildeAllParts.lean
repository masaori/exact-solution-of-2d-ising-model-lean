/-
# 偏角と複素平方根を用いる `γ_2` の帰結（参照用）

本文で使う `relation_of_gamma_2_theta_tilde` の結論は `ClaimRelationGamma2Tilde.lean` の (1)〜(3) に置く。

(1)(2) と `|γ_2(θ~_μ)| > 0` は `ClaimRelationGamma2Tilde.lean` にある。このファイルは、
偏角と複素平方根を `def_phi_polar`・`def_abs_arg`・`first_and_second_projections`・
`section_of_angle_representation`・`angle_section_integer_of_pi_is_zero`・`angle_section_integer_of_zero_is_zero`・
`sqrt_expansion_via_polar`・`def_phi_cartesian` の具体版で述べ、(1)〜(5) と `γ_2(-θ~_μ) ≠ 0` を束ねた主の宣言
`relation_of_gamma_2_theta_tilde` を置く。本文の証明では、必要な結論を `ClaimRelationGamma2Tilde.lean` から取る。

- 人手の `r := |γ_2(θ)|^2` は Lean の `absGamma2 K θ ^ 2`、`r > 0` は (2) で示した `absGamma2_thetaTilde_sq_pos`。
- (3) の `arg^{[0,2π)}(z)` は `def_abs_arg` の定義 `s_{[0,2π)}(pr_2(φ_polar(z)))` を展開した形 `angleSection (polarPr2 (phiPolar z))` で述べる
  （`def_complex_absolute_value` の具体版 `complex_norm_mk_eq_sqrt_sq_add_sq` は絶対値の側だけを述べている）。
- 人手の `cos(π/2) = 0`・`sin(π/2) = 1` は、具体版 `cosine_of_half_pi_is_zero`・`sine_of_half_pi_is_one` で受ける。
- 人手の「`r ≥ 0` かつ `r^2 = r^2` なので、`definition_of_sqrt_r_positive` のただ一つの元は `r`」は、
  `sqrt_nonnegative_existence_uniqueness` の一意性と `real_sqrt_nonneg_and_sq` で受ける（`sqrt_sq_eq_self_of_nonneg_for_relation_of_gamma2`）。

必要十分版は置かない。(3)(4)(5) は特定の複素数の偏角と平方根の値で、抽象度を上げる対象の構造を持たない。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde
import Ising2D.NecSuf.NegConjPair
import Ising2D.MathematicalTools.AbsoluteValueArgumentAndComplexSquareRoot.ClaimSqrtExpansionViaPolar
import Ising2D.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimAngleSectionIntegerOfPiIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimArctanZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimCosineZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimCosineOfHalfPiIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroDividedIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

namespace Ising2D

open Real

variable (K : IsingConst) (θ : ℝ)

/-- **人手証明 (4) の最初の鎖**: `-γ_2(θ)γ_2(-θ) = r_ℂ`（`r := |γ_2(θ)|^2`）。
人手の (4) の最初の鎖 `-γ_2(θ)γ_2(-θ) = (-1_ℂ)(γ_2(θ)γ_2(-θ)) = (-1_ℂ)(-r)_ℂ = ((-1)(-r))_ℂ = (1·r)_ℂ = r_ℂ` の 5 行に
1 段ずつ対応する。`(-a)(-b) = ab`・`1·x = x` は `set_and_algebra_notation` の ℝ の体の性質。 -/
theorem sq_absGamma2 :
    -(gamma2 K θ * gamma2 K (-θ)) = ((absGamma2 K θ ^ 2 : ℝ) : ℂ) :=
  calc -(gamma2 K θ * gamma2 K (-θ))
      = ((-1 : ℝ) : ℂ) * (gamma2 K θ * gamma2 K (-θ)) :=
        complex_neg_eq_ofReal_neg_one_mul _                                  -- `multiply_by_minus_one`
    _ = ((-1 : ℝ) : ℂ) * ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ) := by
        rw [gamma2_mul_gamma2_neg_eq_neg_absSq K θ]                          -- (2)
    _ = (((-1) * (-(absGamma2 K θ ^ 2)) : ℝ) : ℂ) :=
        real_inclusion_mul _ _                                               -- `real_inclusion_preserves_product`
    _ = ((1 * absGamma2 K θ ^ 2 : ℝ) : ℂ) := by
        rw [neg_mul_neg]                                                     -- ℝ で `(-a)(-b) = ab`（`a → 1`, `b → r`）
    _ = ((absGamma2 K θ ^ 2 : ℝ) : ℂ) := by
        rw [one_mul]                                                         -- ℝ で `1·x = x`（`x → r`）


/-- **人手証明 (2) の狭義部分の第一の鎖**: `0 < |γ_2(θ~_μ)|^2`（人手の 3 行の鎖と 1 対 1 の `calc`）。 -/
theorem absGamma2_thetaTilde_sq_pos (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    0 < absGamma2 P.const (thetaTilde M μ) ^ 2 := by
  have h := absGamma2_thetaTilde_pos P hM μ
  calc (0 : ℝ)
      = 0 * absGamma2 P.const (thetaTilde M μ) :=
        (real_zero_times_is_zero (absGamma2 P.const (thetaTilde M μ))).symm
                          -- `real_zero_times_is_zero`（`x → |γ_2(θ)|`）を右辺から左辺へ
    _ < absGamma2 P.const (thetaTilde M μ) * absGamma2 P.const (thetaTilde M μ) :=
        mul_lt_mul_of_pos_right h h
                          -- `0 < |γ_2(θ)|` の両辺に正の実数 `|γ_2(θ)|` を掛ける
    _ = absGamma2 P.const (thetaTilde M μ) ^ 2 :=
        (square_of_real_number_is_product _).symm
                          -- `square_of_real_number_is_product`（`r → |γ_2(θ)|`）を右辺から左辺へ

/-- **人手証明 (2) の狭義部分の第二の鎖**: `-|γ_2(θ~_μ)|^2 < 0`（人手の 2 行の鎖と 1 対 1 の `calc`）。 -/
theorem neg_absGamma2_thetaTilde_sq_neg (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    -(absGamma2 P.const (thetaTilde M μ) ^ 2) < 0 :=
  calc -(absGamma2 P.const (thetaTilde M μ) ^ 2)
      < -0 := neg_lt_neg (absGamma2_thetaTilde_sq_pos P hM μ)
                          -- 直前の鎖の `0 < |γ_2(θ)|^2` の両辺の符号を反転すると向きが変わる
    _ = 0 := real_negation_of_zero_is_zero
                          -- `real_negation_of_zero_is_zero`

/-- `y ≥ 0` なら `√(y^2) = y`: `y ≥ 0` かつ `y^2 = y^2` なので、`definition_of_sqrt_r_positive` のただ一つの元
（`sqrt_nonnegative_existence_uniqueness` の一意性）は `y` である。 -/
private theorem sqrt_sq_eq_self_of_nonneg_for_relation_of_gamma2 (y : ℝ) (hy : 0 ≤ y) : Real.sqrt (y ^ 2) = y :=
  (sqrt_nonnegative_existence_uniqueness (y ^ 2) (sq_nonneg y)).unique
    ⟨(real_sqrt_nonneg_and_sq (y ^ 2) (sq_nonneg y)).1, (real_sqrt_nonneg_and_sq (y ^ 2) (sq_nonneg y)).2⟩ ⟨hy, rfl⟩

/-- 人手証明 (3) の準備: `r > 0` について `φ_polar((-r)_ℂ) = [(r, π)]_∼`（人手の 11 行の鎖）。 -/
theorem phiPolar_ofReal_neg_of_pos (r : ℝ) (hr : 0 < r) :
    phiPolar ((-r : ℝ) : ℂ) = polarClass r π hr.le :=
  calc phiPolar ((-r : ℝ) : ℂ)
      = phiPolar ⟨-r, 0⟩ := rfl                                   -- `inclusion_rr_to_cc`
    _ = polarClass (Real.sqrt ((-r) ^ 2 + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) :=
        phiPolar_mk_of_neg_of_nonneg (-r) 0 (neg_neg_of_pos hr) le_rfl
                                                                   -- `def_phi_polar` の `x = -r < 0, y = 0 ≥ 0` の場合
    _ = polarClass (Real.sqrt ((-r) * (-r) + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product (-r)]        -- `square_of_real_number_is_product`（`r → -r`）
    _ = polarClass (Real.sqrt (r * r + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [neg_mul_neg]                                  -- ℝ で `(-a)(-b) = ab`（`a, b → r`）
    _ = polarClass (Real.sqrt (r ^ 2 + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product r]           -- `square_of_real_number_is_product`（`r → r`）を右辺から左辺へ
    _ = polarClass (Real.sqrt (r ^ 2 + 0 * 0)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product 0]           -- `square_of_real_number_is_product`（`r → 0`）
    _ = polarClass (Real.sqrt (r ^ 2 + 0)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_times_is_zero 0]                    -- `real_zero_times_is_zero`（`x → 0`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [add_zero]                                     -- `0` は ℝ の加法の単位元 `x + 0 = x`（`x → r^2`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan 0 + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_divided_is_zero (-r) (neg_ne_zero.2 hr.ne')]
                                                                   -- `real_zero_divided_is_zero`（`x → -r`、`-r ≠ 0`）
    _ = polarClass r (Real.arctan 0 + π) hr.le := by
        congr 1; exact sqrt_sq_eq_self_of_nonneg_for_relation_of_gamma2 r hr.le                          -- `r ≥ 0` かつ `r^2 = r^2` なので `definition_of_sqrt_r_positive` の元は `r`
    _ = polarClass r (0 + π) hr.le := by
        congr 1; rw [arctan_zero]                                  -- `arctan_zero`
    _ = polarClass r π hr.le := by
        congr 1; rw [zero_add]                                     -- `0` は ℝ の加法の単位元 `0 + x = x`（`x → π`）

/-- 人手証明 (4) の準備: `r > 0` について `φ_polar(r_ℂ) = [(r, 0)]_∼`（人手の 8 行の鎖）。 -/
theorem phiPolar_ofReal_of_pos (r : ℝ) (hr : 0 < r) :
    phiPolar ((r : ℝ) : ℂ) = polarClass r 0 hr.le :=
  calc phiPolar ((r : ℝ) : ℂ)
      = phiPolar ⟨r, 0⟩ := rfl                                    -- `inclusion_rr_to_cc`
    _ = polarClass (Real.sqrt (r ^ 2 + 0 ^ 2)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) :=
        phiPolar_mk_of_pos r 0 hr                                  -- `def_phi_polar` の `x = r > 0` の場合
    _ = polarClass (Real.sqrt (r ^ 2 + 0 * 0)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product 0]           -- `square_of_real_number_is_product`（`r → 0`）
    _ = polarClass (Real.sqrt (r ^ 2 + 0)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_times_is_zero 0]                    -- `real_zero_times_is_zero`（`x → 0`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) := by
        congr 1; rw [add_zero]                                     -- `0` は ℝ の加法の単位元 `x + 0 = x`（`x → r^2`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan 0) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_divided_is_zero r hr.ne']           -- `real_zero_divided_is_zero`（`x → r`、`r ≠ 0`）
    _ = polarClass r (Real.arctan 0) hr.le := by
        congr 1; exact sqrt_sq_eq_self_of_nonneg_for_relation_of_gamma2 r hr.le                          -- `r ≥ 0` かつ `r^2 = r^2` なので `definition_of_sqrt_r_positive` の元は `r`
    _ = polarClass r 0 hr.le := by
        congr 1; rw [arctan_zero]                                  -- `arctan_zero`

/-- **人手証明 (3)**: `arg^{[0,2π)}(γ_2(θ)γ_2(-θ)) = π`（`def_abs_arg` の定義を展開した形。`|γ_2(θ)|^2 > 0` のもとで）。 -/
theorem arg_gamma2_mul_gamma2_neg (hr : 0 < absGamma2 K θ ^ 2) :
    angleSection (polarPr2 (phiPolar (gamma2 K θ * gamma2 K (-θ)))) = π := by
  calc angleSection (polarPr2 (phiPolar (gamma2 K θ * gamma2 K (-θ))))
      = angleSection (polarPr2 (phiPolar ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ))) := by
        rw [gamma2_mul_gamma2_neg_eq_neg_absSq K θ]               -- (2)
    _ = angleSection (polarPr2 (polarClass (absGamma2 K θ ^ 2) π hr.le)) := by
        rw [phiPolar_ofReal_neg_of_pos _ hr]                       -- 上の `φ_polar((-r)_ℂ)` の値
    _ = angleSection (angleClass π) := by
        rw [polarPr2_mk_of_ne_zero _ _ _ hr.ne']                   -- `first_and_second_projections` の `r ≠ 0` の場合
    _ = π - 2 * ((0 : ℤ) : ℝ) * π :=
        angleSection_mk π 0 angle_section_integer_of_pi_is_zero.1
                                                                   -- `section_of_angle_representation` の `θ → π` と整数 `n → 0`（`angle_section_integer_of_pi_is_zero`）
    _ = π - 2 * 0 * π := by rw [Int.cast_zero]
    _ = π - 0 * π := by rw [real_times_zero_is_zero 2]             -- `real_times_zero_is_zero`（`x → 2`）
    _ = π - 0 := by rw [real_zero_times_is_zero π]                 -- `real_zero_times_is_zero`（`x → π`）
    _ = π := real_minus_zero_is_self π                             -- `real_minus_zero_is_self`（`a → π`）

/-- **人手証明 (4)**: `√(-γ_2(θ)γ_2(-θ)) = |γ_2(θ)|`（`√` は `def_sqrt_cc`。`|γ_2(θ)|^2 > 0` のもとで）。 -/
theorem sqrtCC_neg_gamma2_mul_gamma2_neg (hr : 0 < absGamma2 K θ ^ 2) :
    sqrtCC (-(gamma2 K θ * gamma2 K (-θ))) = ((absGamma2 K θ : ℝ) : ℂ) := by
  calc sqrtCC (-(gamma2 K θ * gamma2 K (-θ)))
      = sqrtCC ((absGamma2 K θ ^ 2 : ℝ) : ℂ) := by
        rw [sq_absGamma2 K θ]                                      -- 上の `-γ_2(θ)γ_2(-θ) = r_ℂ`（(4) の最初の鎖 `sq_absGamma2`）
    _ = phiCartesian (polarClass (Real.sqrt (absGamma2 K θ ^ 2)) (0 / 2 - ((0 : ℤ) : ℝ) * π)
          (Real.sqrt_nonneg _)) :=
        sqrt_expansion_via_polar _ _ 0 hr.le (phiPolar_ofReal_of_pos _ hr) 0
          angle_section_integer_of_zero_is_zero.1
                                                                   -- `sqrt_expansion_via_polar` を代表元 `(r,0)` と整数 `0` で（`angle_section_integer_of_zero_is_zero`）
    _ = phiCartesian (polarClass (absGamma2 K θ) (0 / 2 - ((0 : ℤ) : ℝ) * π) (absGamma2_nonneg K θ)) := by
        congr 2; exact sqrt_sq_eq_self_of_nonneg_for_relation_of_gamma2 _ (absGamma2_nonneg K θ)         -- `|γ_2(θ)| ≥ 0` かつ `|γ_2(θ)|^2 = r` なので `definition_of_sqrt_r_positive`
    _ = phiCartesian (polarClass (absGamma2 K θ) (0 - ((0 : ℤ) : ℝ) * π) (absGamma2_nonneg K θ)) := by
        rw [real_zero_divided_is_zero 2 real_two_is_nonzero]       -- `real_zero_divided_is_zero`（`x → 2`。`2 ≠ 0` は `real_two_is_nonzero`）
    _ = phiCartesian (polarClass (absGamma2 K θ) (0 - 0) (absGamma2_nonneg K θ)) := by
        rw [Int.cast_zero, real_zero_times_is_zero π]              -- `real_zero_times_is_zero`（`x → π`）
    _ = phiCartesian (polarClass (absGamma2 K θ) 0 (absGamma2_nonneg K θ)) := by
        rw [real_minus_zero_is_self 0]                             -- `real_minus_zero_is_self`（`a → 0`）
    _ = ⟨absGamma2 K θ * Real.cos 0, absGamma2 K θ * Real.sin 0⟩ :=
        phiCartesian_mk _ _ _                                      -- `def_phi_cartesian`
    _ = ⟨absGamma2 K θ * 1, absGamma2 K θ * Real.sin 0⟩ := by
        rw [cosine_zero]                                           -- `cosine_zero`
    _ = ⟨absGamma2 K θ * 1, absGamma2 K θ * 0⟩ := by
        rw [sine_zero]                                             -- `sine_zero`
    _ = ⟨absGamma2 K θ, absGamma2 K θ * 0⟩ := by
        rw [mul_one]                                               -- `1` は ℝ の乗法の単位元 `x·1 = x`（`x → |γ_2(θ)|`）
    _ = ⟨absGamma2 K θ, 0⟩ := by
        rw [real_times_zero_is_zero]                               -- `real_times_zero_is_zero`（`x → |γ_2(θ)|`）
    _ = ((absGamma2 K θ : ℝ) : ℂ) := rfl                           -- `inclusion_rr_to_cc`

/-- **人手証明 (5)**: `√(γ_2(θ)γ_2(-θ)) = i|γ_2(θ)|`（`√` は `def_sqrt_cc`。`|γ_2(θ)|^2 > 0` のもとで）。 -/
theorem sqrtCC_gamma2_mul_gamma2_neg (hr : 0 < absGamma2 K θ ^ 2) :
    sqrtCC (gamma2 K θ * gamma2 K (-θ)) = Complex.I * ((absGamma2 K θ : ℝ) : ℂ) := by
  calc sqrtCC (gamma2 K θ * gamma2 K (-θ))
      = sqrtCC ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ) := by
        rw [gamma2_mul_gamma2_neg_eq_neg_absSq K θ]               -- (2)
    _ = phiCartesian (polarClass (Real.sqrt (absGamma2 K θ ^ 2)) (π / 2 - ((0 : ℤ) : ℝ) * π)
          (Real.sqrt_nonneg _)) :=
        sqrt_expansion_via_polar _ _ π hr.le (phiPolar_ofReal_neg_of_pos _ hr) 0
          angle_section_integer_of_pi_is_zero.1
                                                                   -- `sqrt_expansion_via_polar` を代表元 `(r,π)` と整数 `0` で（`angle_section_integer_of_pi_is_zero`）
    _ = phiCartesian (polarClass (absGamma2 K θ) (π / 2 - ((0 : ℤ) : ℝ) * π) (absGamma2_nonneg K θ)) := by
        congr 2; exact sqrt_sq_eq_self_of_nonneg_for_relation_of_gamma2 _ (absGamma2_nonneg K θ)         -- `|γ_2(θ)| ≥ 0` かつ `|γ_2(θ)|^2 = r` なので `definition_of_sqrt_r_positive`
    _ = phiCartesian (polarClass (absGamma2 K θ) (π / 2 - 0) (absGamma2_nonneg K θ)) := by
        rw [Int.cast_zero, real_zero_times_is_zero π]              -- `real_zero_times_is_zero`（`x → π`）
    _ = phiCartesian (polarClass (absGamma2 K θ) (π / 2) (absGamma2_nonneg K θ)) := by
        rw [real_minus_zero_is_self]                               -- `real_minus_zero_is_self`（`a → π/2`）
    _ = ⟨absGamma2 K θ * Real.cos (π / 2), absGamma2 K θ * Real.sin (π / 2)⟩ :=
        phiCartesian_mk _ _ _                                      -- `def_phi_cartesian`
    _ = ⟨absGamma2 K θ * 0, absGamma2 K θ * Real.sin (π / 2)⟩ := by
        rw [cosine_of_half_pi_is_zero]                             -- `cosine_of_half_pi_is_zero`
    _ = ⟨absGamma2 K θ * 0, absGamma2 K θ * 1⟩ := by
        rw [sine_of_half_pi_is_one]                                -- `sine_of_half_pi_is_one`
    _ = ⟨0 * absGamma2 K θ, 1 * absGamma2 K θ⟩ := by
        rw [mul_comm (absGamma2 K θ) 0, mul_comm (absGamma2 K θ) 1]
                                                                   -- ℝ で `xy = yx` を 2 成分へ
    _ = ⟨0 * absGamma2 K θ - 0, 1 * absGamma2 K θ⟩ := by
        rw [real_minus_zero_is_self]                               -- `real_minus_zero_is_self` を右辺から左辺へ
    _ = ⟨0 * absGamma2 K θ - 1 * 0, 1 * absGamma2 K θ⟩ := by
        rw [real_times_zero_is_zero 1]                             -- `real_times_zero_is_zero`（`x → 1`）を右辺から左辺へ
    _ = ⟨0 * absGamma2 K θ - 1 * 0, 0 + 1 * absGamma2 K θ⟩ := by
        rw [zero_add]                                              -- `0 + x = x` を右辺から左辺へ
    _ = ⟨0 * absGamma2 K θ - 1 * 0, 0 * 0 + 1 * absGamma2 K θ⟩ := by
        rw [real_zero_times_is_zero 0]                             -- `real_zero_times_is_zero`（`x → 0`）を右辺から左辺へ
    _ = (⟨0, 1⟩ : ℂ) * ⟨absGamma2 K θ, 0⟩ := rfl                  -- `definition_of_cc` の積を右辺から左辺へ
    _ = Complex.I * ⟨absGamma2 K θ, 0⟩ := rfl                      -- `def_imaginary_unit`
    _ = Complex.I * ((absGamma2 K θ : ℝ) : ℂ) := rfl               -- `inclusion_rr_to_cc`

/-- **原文 `relation_of_gamma_2_theta_tilde` の主張の全部**（主の宣言。人手の `μ ∈ 𝓜̌`・`M_col ≥ 2` を Lean は `μ ∈ ℤ`・`M ≠ 0` で受ける）:
(1) `γ_2(-θ~_μ) = -\overline{γ_2(θ~_μ)}`、(2) `γ_2(θ~_μ)γ_2(-θ~_μ) = (-|γ_2(θ~_μ)|^2)_ℂ` かつ `-|γ_2(θ~_μ)|^2 < 0`、
(3) `arg^{[0,2π)}(γ_2(θ~_μ)γ_2(-θ~_μ)) = π`、(4) `√(-γ_2(θ~_μ)γ_2(-θ~_μ)) = |γ_2(θ~_μ)| > 0`、
(5) `√(γ_2(θ~_μ)γ_2(-θ~_μ)) = i|γ_2(θ~_μ)|`、`γ_2(-θ~_μ) ≠ 0`。 -/
theorem relation_of_gamma_2_theta_tilde (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    gamma2 P.const (-thetaTilde M μ) = -star (gamma2 P.const (thetaTilde M μ)) ∧
    gamma2 P.const (thetaTilde M μ) * gamma2 P.const (-thetaTilde M μ)
      = ((-(absGamma2 P.const (thetaTilde M μ) ^ 2) : ℝ) : ℂ) ∧
    -(absGamma2 P.const (thetaTilde M μ) ^ 2) < 0 ∧
    angleSection (polarPr2 (phiPolar
      (gamma2 P.const (thetaTilde M μ) * gamma2 P.const (-thetaTilde M μ)))) = π ∧
    sqrtCC (-(gamma2 P.const (thetaTilde M μ) * gamma2 P.const (-thetaTilde M μ)))
      = ((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) ∧
    0 < absGamma2 P.const (thetaTilde M μ) ∧
    sqrtCC (gamma2 P.const (thetaTilde M μ) * gamma2 P.const (-thetaTilde M μ))
      = Complex.I * ((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) ∧
    gamma2 P.const (-thetaTilde M μ) ≠ 0 := by
  have hpos := absGamma2_thetaTilde_pos P hM μ
  have hr := absGamma2_thetaTilde_sq_pos P hM μ                   -- (2) の `r > 0`
  exact ⟨gamma2_neg_thetaTilde_eq P.const M μ, gamma2_mul_gamma2_neg_eq_neg_absSq P.const (thetaTilde M μ),
    neg_absGamma2_thetaTilde_sq_neg P hM μ, arg_gamma2_mul_gamma2_neg P.const (thetaTilde M μ) hr,
    sqrtCC_neg_gamma2_mul_gamma2_neg P.const (thetaTilde M μ) hr, hpos,
    sqrtCC_gamma2_mul_gamma2_neg P.const (thetaTilde M μ) hr, gamma2_neg_thetaTilde_ne_zero P hM μ⟩

/-- (4) の最初の鎖の具体版 `sq_absGamma2` を `NecSuf.sq_absOf_eq_neg_mul` の特殊化として得る。
必要十分版は同じ等式を左右を入れ替え、像の冪 `(|z|_ℂ)^2` の形で述べるので、`Complex.ofReal_pow` で冪の像へ移して向きを戻す。 -/
theorem sq_absGamma2_of_necSuf (K : IsingConst) (θ : ℝ) :
    -(gamma2 K θ * gamma2 K (-θ)) = ((absGamma2 K θ ^ 2 : ℝ) : ℂ) := by
  rw [Complex.ofReal_pow]
  exact (NecSuf.sq_absOf_eq_neg_mul (gamma2_neg_eq_neg_conj K θ)).symm

/-- `absGamma2_thetaTilde_sq_pos` を `NecSuf.sq_pos_of_pos_chain`（`R := ℝ`）の特殊化として得る。 -/
theorem absGamma2_thetaTilde_sq_pos_of_necSuf (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    0 < absGamma2 P.const (thetaTilde M μ) ^ 2 :=
  NecSuf.sq_pos_of_pos_chain (real_zero_times_is_zero _) (absGamma2_thetaTilde_pos P hM μ)

/-- `neg_absGamma2_thetaTilde_sq_neg` を `NecSuf.neg_neg_of_pos_chain`（`R := ℝ`）の特殊化として得る。 -/
theorem neg_absGamma2_thetaTilde_sq_neg_of_necSuf (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    -(absGamma2 P.const (thetaTilde M μ) ^ 2) < 0 :=
  NecSuf.neg_neg_of_pos_chain (NecSuf.sq_pos_of_pos_chain (real_zero_times_is_zero _) (absGamma2_thetaTilde_pos P hM μ))

end Ising2D
