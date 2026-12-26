/-
# 絶対値の基本性質（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts`
（`calculation_formulae_031b_claim_abs_basic_properties`、ラベル **`abs_basic_properties`**）

本文の `|·|` は `def_complex_absolute_value` の成分による定義であり、Lean では `‖·‖` と読む。
本文の (1)〜(5) は順に `abs_basic_properties_sq`、`abs_basic_properties_eq_zero_iff`、
`abs_basic_properties_mul`、`abs_basic_properties_add_le`、`abs_basic_properties_ofReal` が述べる。
証明中の非負実数の平方の比較、Lagrange の恒等式、二成分の Cauchy--Schwarz の不等式は、
本文と同じ順に補助定理として置く。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionComplexAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfNonzeroIsNonzero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimProductOfSumsOfTwoSquaresIdentity
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo

namespace Ising2D

private theorem complex_abs_nonneg (z : ℂ) : 0 ≤ ‖z‖ := by
  rcases z with ⟨x, y⟩
  exact (complex_norm_mk_eq_sqrt_sq_add_sq x y).2.2

/-- 人手 `abs_basic_properties` の証明の準備（非負実数の平方の比較）: `u, v ∈ ℝ_{≥0}` について `u² ≤ v²` ならば `u ≤ v`。
対偶を示す。 -/
theorem abs_basic_properties_nonneg_le_of_sq_le {u v : ℝ} (_hu : 0 ≤ u) (hv : 0 ≤ v) (h : u ^ 2 ≤ v ^ 2) :
    u ≤ v := by
  by_contra hlt
  have hvu : v < u := lt_of_not_ge hlt
  have hu0 : 0 < u := lt_of_le_of_lt hv hvu                  -- `u > v ≥ 0`
  have hlt2 : u ^ 2 > v ^ 2 :=
    calc u ^ 2
        = u * u := square_of_real_number_is_product u        -- `square_of_real_number_is_product`（`r → u`）
      _ > v * u := mul_lt_mul_of_pos_right hvu hu0           -- `u > v` と `u > 0`。正の元を掛けても大小は保たれる
      _ ≥ v * v := mul_le_mul_of_nonneg_left hvu.le hv       -- `u ≥ v` と `v ≥ 0`。非負の元を掛けても大小は保たれる
      _ = v ^ 2 := (square_of_real_number_is_product v).symm -- `square_of_real_number_is_product`（`r → v`）を右辺から左辺へ
  exact absurd h (not_le.2 hlt2)

/-- 人手 `abs_basic_properties` の証明の準備: `u, v ∈ ℝ_{≥0}` かつ `u² = v²` ならば、`u ≤ v` かつ `v ≤ u` より `u = v`。 -/
theorem abs_basic_properties_nonneg_eq_of_sq_eq {u v : ℝ} (hu : 0 ≤ u) (hv : 0 ≤ v) (h : u ^ 2 = v ^ 2) :
    u = v :=
  le_antisymm (abs_basic_properties_nonneg_le_of_sq_le hu hv h.le)
    (abs_basic_properties_nonneg_le_of_sq_le hv hu h.ge)

/-- `abs_basic_properties` の (5) の行が使う `√` の一意性: `s ≥ 0`、`u ≥ 0` かつ `u² = s` ならば `√s = u`
（`definition_of_sqrt_r_positive` の `√s` は `u ≥ 0`・`u² = s` を満たすただ一つの元。一意性は `sqrt_nonnegative_existence_uniqueness`）。 -/
theorem abs_basic_properties_sqrt_eq_of_sq {s u : ℝ} (hs : s ≥ 0) (hu : u ≥ 0) (h : u ^ 2 = s) :
    Real.sqrt s = u := by
  have hr := real_sqrt_nonneg_and_sq s hs                     -- `definition_of_sqrt_r_positive`: `√s ≥ 0` と `(√s)² = s`
  exact (sqrt_nonnegative_existence_uniqueness s hs).unique ⟨hr.1, hr.2⟩ ⟨hu, h⟩

/-- 人手 `abs_basic_properties` (2) の逆向きに使う `x = 0, y = 0` の場合の計算: `√(0² + 0²) = 0`。 -/
theorem abs_basic_properties_sqrt_zero_sq_add_zero_sq : Real.sqrt ((0 : ℝ) ^ 2 + 0 ^ 2) = 0 :=
  calc Real.sqrt ((0 : ℝ) ^ 2 + 0 ^ 2)
      = Real.sqrt (0 * 0 + 0 * 0) := by rw [square_of_real_number_is_product 0]
                                                            -- `square_of_real_number_is_product`（`r → 0`）を 2 箇所へ
    _ = Real.sqrt (0 + 0) := by rw [real_zero_times_is_zero 0]   -- `real_zero_times_is_zero`（`x → 0`）を 2 箇所へ
    _ = Real.sqrt 0 := by rw [zero_add]                     -- `0` は加法の単位元
    _ = 0 := sqrt_of_real_zero_is_zero                       -- `sqrt_of_real_zero_is_zero`

/-- 人手 (1): `|z|² = x² + y²`。 -/
theorem abs_basic_properties_sq (x y : ℝ) : ‖(⟨x, y⟩ : ℂ)‖ ^ 2 = x ^ 2 + y ^ 2 :=
  calc ‖(⟨x, y⟩ : ℂ)‖ ^ 2
      = Real.sqrt (x ^ 2 + y ^ 2) ^ 2 := by rw [(complex_norm_mk_eq_sqrt_sq_add_sq x y).2.1]
    _ = x ^ 2 + y ^ 2 := (real_sqrt_nonneg_and_sq _ (complex_norm_mk_eq_sqrt_sq_add_sq x y).1).2
                                                            -- `x² + y² ≥ 0`、`definition_of_sqrt_r_positive` の `u² = s`

/-- 人手 (2): `|z| = 0 ⟺ z = 0_ℂ`。平方は非負であり、
零でない実数の積は零でないことから各成分を示す。 -/
theorem abs_basic_properties_eq_zero_iff (z : ℂ) : ‖z‖ = 0 ↔ z = 0 := by
  constructor
  · intro h
    have hsq : z.re ^ 2 + z.im ^ 2 = 0 :=
      calc z.re ^ 2 + z.im ^ 2 = ‖(⟨z.re, z.im⟩ : ℂ)‖ ^ 2 :=
            (abs_basic_properties_sq z.re z.im).symm
        _ = 0 ^ 2 := by rw [show (⟨z.re, z.im⟩ : ℂ) = z from rfl, h]
        _ = 0 * 0 := square_of_real_number_is_product 0
        _ = 0 := real_zero_times_is_zero 0
    have hre2 : z.re ^ 2 = 0 := by
      apply le_antisymm
      · calc z.re ^ 2 = z.re ^ 2 + 0 := (add_zero _).symm
          _ ≤ z.re ^ 2 + z.im ^ 2 := add_le_add_right (sq_nonneg z.im) _
          _ = 0 := hsq
      · exact sq_nonneg z.re
    have hre : z.re = 0 := by
      by_contra hn
      have hne : z.re ^ 2 ≠ 0 := by
        rw [square_of_real_number_is_product]
        exact real_product_of_nonzero_is_nonzero z.re z.re hn hn
      exact hne hre2
    have him2 : z.im ^ 2 = 0 := by
      apply le_antisymm
      · calc z.im ^ 2 = 0 + z.im ^ 2 := (zero_add _).symm
          _ ≤ z.re ^ 2 + z.im ^ 2 := add_le_add_left (sq_nonneg z.re) _
          _ = 0 := hsq
      · exact sq_nonneg z.im
    have him : z.im = 0 := by
      by_contra hn
      have hne : z.im ^ 2 ≠ 0 := by
        rw [square_of_real_number_is_product]
        exact real_product_of_nonzero_is_nonzero z.im z.im hn hn
      exact hne him2
    exact Complex.ext hre him
  · intro h
    calc ‖z‖
        = Real.sqrt (0 ^ 2 + 0 ^ 2) := by
          rw [h, show (0 : ℂ) = ⟨0, 0⟩ from rfl,
            (complex_norm_mk_eq_sqrt_sq_add_sq 0 0).2.1]
      _ = 0 := abs_basic_properties_sqrt_zero_sq_add_zero_sq

/-- 人手 (3): `z_1 = (a, b)`、`z_2 = (c, d)` について `|z_1 z_2| = |z_1| |z_2|`。 -/
theorem abs_basic_properties_mul (z₁ z₂ : ℂ) : ‖z₁ * z₂‖ = ‖z₁‖ * ‖z₂‖ := by
  have hsq : ‖z₁ * z₂‖ ^ 2 = (‖z₁‖ * ‖z₂‖) ^ 2 :=
    calc ‖z₁ * z₂‖ ^ 2
        = ‖(⟨z₁.re * z₂.re - z₁.im * z₂.im, z₁.re * z₂.im + z₁.im * z₂.re⟩ : ℂ)‖ ^ 2 :=
          congrArg (fun w : ℂ => ‖w‖ ^ 2) (complex_mk_mul_mk z₁.re z₁.im z₂.re z₂.im)   -- `definition_of_cc` の積
      _ = (z₁.re * z₂.re - z₁.im * z₂.im) ^ 2 + (z₁.re * z₂.im + z₁.im * z₂.re) ^ 2 :=
          abs_basic_properties_sq _ _                       -- (2)
      _ = (z₁.re ^ 2 + z₁.im ^ 2) * (z₂.re ^ 2 + z₂.im ^ 2) :=
          product_of_sums_of_two_squares_identity _ _ _ _
      _ = ‖(⟨z₁.re, z₁.im⟩ : ℂ)‖ ^ 2 * ‖(⟨z₂.re, z₂.im⟩ : ℂ)‖ ^ 2 := by
          rw [abs_basic_properties_sq, abs_basic_properties_sq]   -- (2) を 2 箇所へ
      _ = (‖z₁‖ * ‖z₂‖) ^ 2 := by ring                     -- `ℝ` の積の可換律と結合律
  exact abs_basic_properties_nonneg_eq_of_sq_eq (complex_abs_nonneg _)
    (mul_nonneg (complex_abs_nonneg _) (complex_abs_nonneg _)) hsq         -- 非負実数の平方の比較

/-- 人手 (3) の後の Lagrange の恒等式: `a, b, c, d ∈ ℝ` について `(ac + bd)² + (ad − bc)² = (a² + b²)(c² + d²)`。 -/
theorem abs_basic_properties_lagrange_identity (a b c d : ℝ) :
    (a * c + b * d) ^ 2 + (a * d - b * c) ^ 2 = (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) :=
  calc (a * c + b * d) ^ 2 + (a * d - b * c) ^ 2
      = (a ^ 2 * c ^ 2 + 2 * a * b * c * d + b ^ 2 * d ^ 2)
          + (a ^ 2 * d ^ 2 - 2 * a * b * c * d + b ^ 2 * c ^ 2) := by ring   -- `ℝ` の分配律を 2 箇所へ
    _ = (a ^ 2 * c ^ 2 + b ^ 2 * d ^ 2 + a ^ 2 * d ^ 2 + b ^ 2 * c ^ 2)
          + (2 * a * b * c * d + -(2 * a * b * c * d)) := by ring   -- `ℝ` の和の可換律と結合律
    _ = (a ^ 2 * c ^ 2 + b ^ 2 * d ^ 2 + a ^ 2 * d ^ 2 + b ^ 2 * c ^ 2) + 0 := by
          rw [add_neg_cancel]                                -- `−2abcd` は `2abcd` の和の逆元
    _ = a ^ 2 * c ^ 2 + b ^ 2 * d ^ 2 + a ^ 2 * d ^ 2 + b ^ 2 * c ^ 2 := add_zero _   -- `0` は加法の単位元
    _ = (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) := by ring         -- `ℝ` の分配律

/-- 人手 (3) の後の Cauchy--Schwarz の不等式（2 成分の場合）: `ac + bd ≤ |z_1| |z_2|`。 -/
theorem abs_basic_properties_cauchy_schwarz (z₁ z₂ : ℂ) :
    z₁.re * z₂.re + z₁.im * z₂.im ≤ ‖z₁‖ * ‖z₂‖ := by
  have hsq : (z₁.re * z₂.re + z₁.im * z₂.im) ^ 2 ≤ (‖z₁‖ * ‖z₂‖) ^ 2 :=
    calc (z₁.re * z₂.re + z₁.im * z₂.im) ^ 2
        ≤ (z₁.re * z₂.re + z₁.im * z₂.im) ^ 2 + (z₁.re * z₂.im - z₁.im * z₂.re) ^ 2 :=
          le_add_of_nonneg_right (sq_nonneg _)              -- 平方は非負、和は順序を保つ
      _ = (z₁.re ^ 2 + z₁.im ^ 2) * (z₂.re ^ 2 + z₂.im ^ 2) :=
          abs_basic_properties_lagrange_identity _ _ _ _     -- Lagrange の恒等式
      _ = ‖(⟨z₁.re, z₁.im⟩ : ℂ)‖ ^ 2 * ‖(⟨z₂.re, z₂.im⟩ : ℂ)‖ ^ 2 := by
          rw [abs_basic_properties_sq, abs_basic_properties_sq]   -- (2) を 2 箇所へ
      _ = (‖z₁‖ * ‖z₂‖) ^ 2 := by ring                     -- `ℝ` の積の可換律と結合律
  rcases le_or_gt (z₁.re * z₂.re + z₁.im * z₂.im) 0 with hle | hpos
  · exact hle.trans (mul_nonneg (complex_abs_nonneg _) (complex_abs_nonneg _))   -- `ac + bd ≤ 0 ≤ |z_1||z_2|`
  · exact abs_basic_properties_nonneg_le_of_sq_le hpos.le
      (mul_nonneg (complex_abs_nonneg _) (complex_abs_nonneg _)) hsq        -- 非負実数の平方の比較（`u = ac + bd`、`v = |z_1||z_2|`）

/-- 人手 (4): `|z_1 + z_2| ≤ |z_1| + |z_2|`。 -/
theorem abs_basic_properties_add_le (z₁ z₂ : ℂ) : ‖z₁ + z₂‖ ≤ ‖z₁‖ + ‖z₂‖ := by
  have hsq : ‖z₁ + z₂‖ ^ 2 ≤ (‖z₁‖ + ‖z₂‖) ^ 2 :=
    calc ‖z₁ + z₂‖ ^ 2
        = ‖(⟨z₁.re + z₂.re, z₁.im + z₂.im⟩ : ℂ)‖ ^ 2 :=
          congrArg (fun w : ℂ => ‖w‖ ^ 2) (complex_mk_add_mk z₁.re z₁.im z₂.re z₂.im)   -- `definition_of_cc` の和
      _ = (z₁.re + z₂.re) ^ 2 + (z₁.im + z₂.im) ^ 2 := abs_basic_properties_sq _ _   -- (2)
      _ = (z₁.re ^ 2 + z₁.im ^ 2) + (z₂.re ^ 2 + z₂.im ^ 2) + 2 * (z₁.re * z₂.re + z₁.im * z₂.im) := by
          ring                                              -- `ℝ` の分配律と、和の可換律・結合律
      _ = ‖z₁‖ ^ 2 + ‖z₂‖ ^ 2 + 2 * (z₁.re * z₂.re + z₁.im * z₂.im) := by
          rw [← abs_basic_properties_sq z₁.re z₁.im, ← abs_basic_properties_sq z₂.re z₂.im]
                                                            -- (2) を 2 箇所へ
      _ ≤ ‖z₁‖ ^ 2 + ‖z₂‖ ^ 2 + 2 * (‖z₁‖ * ‖z₂‖) :=
          add_le_add le_rfl (mul_le_mul_of_nonneg_left (abs_basic_properties_cauchy_schwarz z₁ z₂) real_zero_less_than_two.le)
                                                            -- Cauchy--Schwarz の不等式と、和が順序を保つこと
      _ = (‖z₁‖ + ‖z₂‖) ^ 2 := by ring                     -- `ℝ` の分配律
  exact abs_basic_properties_nonneg_le_of_sq_le (complex_abs_nonneg _)
    (add_nonneg (complex_abs_nonneg _) (complex_abs_nonneg _)) hsq          -- 非負実数の平方の比較

/-- 人手 (5): `x ∈ ℝ` について `|ι_{ℝ→ℂ}(x)| = |x|`（右辺は実数の絶対値）。 -/
theorem abs_basic_properties_ofReal (x : ℝ) : ‖(x : ℂ)‖ = |x| := by
  have hroot : ‖(x : ℂ)‖ = Real.sqrt (x ^ 2) :=
    calc ‖(x : ℂ)‖
        = ‖(⟨x, 0⟩ : ℂ)‖ := congrArg _ (complex_ofReal_eq_mk x)   -- `inclusion_rr_to_cc`
      _ = Real.sqrt (x ^ 2 + 0 ^ 2) := (complex_norm_mk_eq_sqrt_sq_add_sq x 0).2.1
      _ = Real.sqrt (x ^ 2 + 0 * 0) := by rw [square_of_real_number_is_product 0]   -- `r → 0`
      _ = Real.sqrt (x ^ 2 + 0) := by rw [real_zero_times_is_zero 0]   -- `real_zero_times_is_zero`（`x → 0`）
      _ = Real.sqrt (x ^ 2) := by rw [add_zero]              -- `0` は加法の単位元
  rw [hroot]
  rcases le_or_gt 0 x with hx | hx
  · calc Real.sqrt (x ^ 2)
        = x := abs_basic_properties_sqrt_eq_of_sq (sq_nonneg _) hx rfl   -- `x ≥ 0`、`√` のただ一つの元
      _ = |x| := ((real_abs_of_nonneg_and_of_neg x).1 hx).symm   -- `x ≥ 0` における実数の絶対値の定め方
  · calc Real.sqrt (x ^ 2)
        = Real.sqrt (x * x) := by rw [square_of_real_number_is_product x]   -- `r → x`
      _ = Real.sqrt ((-x) * (-x)) := by rw [real_negation_times_negation_is_product x x]
                                                            -- `real_negation_times_negation_is_product` を右辺から左辺へ
      _ = Real.sqrt ((-x) ^ 2) := by rw [← square_of_real_number_is_product (-x)]   -- `r → -x` を右辺から左辺へ
      _ = -x := abs_basic_properties_sqrt_eq_of_sq (sq_nonneg _) (by linarith) rfl   -- `−x ≥ 0`、`√` のただ一つの元
      _ = |x| := ((real_abs_of_nonneg_and_of_neg x).2.1 hx).symm   -- `x < 0` における実数の絶対値の定め方

end Ising2D
