/-
# 絶対値の基本性質（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts`
（`calculation_formulae_031b_claim_abs_basic_properties`、ラベル **`abs_basic_properties`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備: 非負実数の平方の比較（対偶の 4 行 `u² = u·u > v·u ≥ v·v = v²`）と、`u² = v² ⟹ u = v` | `abs_basic_properties_nonneg_le_of_sq_le`・`abs_basic_properties_nonneg_eq_of_sq_eq` |
| (1) の `x = 0, y = 0` の場合の 5 行（(3) の逆向きも引く） | `abs_basic_properties_sqrt_zero_sq_add_zero_sq` |
| (1) `|(x, y)| = √(x²+y²)`（`def_abs_arg` の六つの場合。`x = 0` の三つの場合は本文の行どおりの `calc`） | `abs_basic_properties_component` |
| (2) `|z|² = x² + y²`（(1) と `definition_of_sqrt_r_positive` の `u² = s`） | `abs_basic_properties_sq` |
| (3) `|z| = 0 ⟺ z = 0_ℂ`（(2)、`0² = 0·0 = 0`、`multiplicative_group_of_cc` の平方和の段） | `abs_basic_properties_eq_zero_iff` |
| (4) `|z_1 z_2| = |z_1||z_2|`（`|z_1 z_2|² = (ac−bd)²+(ad+bc)² = (a²+b²)(c²+d²) = (|z_1||z_2|)²`） | `abs_basic_properties_mul` |
| (4) の後の Lagrange の恒等式（5 行） | `abs_basic_properties_lagrange_identity` |
| (4) の後の Cauchy--Schwarz の不等式 `ac + bd ≤ |z_1||z_2|` | `abs_basic_properties_cauchy_schwarz` |
| (5) `|z_1+z_2| ≤ |z_1|+|z_2|`（`|z_1+z_2|² ≤ (|z_1|+|z_2|)²`） | `abs_basic_properties_add_le` |
| (6) `|ι_{ℝ→ℂ}(x)| = |x|`（`√(x²)` を `x` の符号で場合分け） | `abs_basic_properties_ofReal` |
| (1)〜(6) | `abs_basic_properties` |

人手の `|·|`（`def_abs_arg`）は Lean の `‖·‖`、人手の `(x, y) ∈ ℂ` は Lean の `⟨x, y⟩ : ℂ`、`ι_{ℝ→ℂ}(x)` は `(x : ℂ)` である。
(1) は `def_abs_arg` の具体版 `complex_norm_mk_eq_first_component_of_phi_polar` の六つの場合から得る。
`√s`（`definition_of_sqrt_r_positive`）は `Real.sqrt` で、その `u ≥ 0`・`u² = s` は具体版 `real_sqrt_nonneg_and_sq` で引く。
`u ≥ 0` かつ `u² = s` なら `√s = u`（`sqrt_nonnegative_existence_uniqueness` の一意性）は具体版の宣言が無いので、
`sqrt_of_real_zero_is_zero` と同じく mathlib の `pow_left_inj₀` で読む（`abs_basic_properties_sqrt_eq_of_sq`）。
(3) が引く `multiplicative_group_of_cc` の「平方和が `0` なら `(0, 0)`」の段は具体版の宣言が無いので、その段の行どおりの
`multiplicative_group_of_cc_sum_sq_eq_zero_iff` を置いて引く。(4) が引く `product_of_sums_of_two_squares_identity` は
具体版の宣言が無く、その行は `ring` で受ける。
`definition_of_cc` の積・和は具体版 `complex_mk_mul_mk`・`complex_mk_add_mk`、`inclusion_rr_to_cc` は `complex_ofReal_eq_mk`、
実数の絶対値の定め方（`def_real_absolute_value`）は `real_abs_of_nonneg_and_of_neg` で引く。
`ℝ` の演算律（分配律・可換律・結合律、加法の単位元・逆元）だけの行は、本文の行ごとに `ring` か mathlib の演算律の補題で受ける。

必要十分版は置かない。主張は `ℂ` の成分と実数の平方根についての計算で、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionComplexAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers

namespace Ising2D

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

/-- `abs_basic_properties` の (1)・(6) の行が使う `√` の一意性: `s ≥ 0`、`u ≥ 0` かつ `u² = s` ならば `√s = u`
（`definition_of_sqrt_r_positive` の `√s` は `u ≥ 0`・`u² = s` を満たすただ一つの元。一意性は `sqrt_nonnegative_existence_uniqueness`）。 -/
theorem abs_basic_properties_sqrt_eq_of_sq {s u : ℝ} (hs : s ≥ 0) (hu : u ≥ 0) (h : u ^ 2 = s) :
    Real.sqrt s = u := by
  have hr := real_sqrt_nonneg_and_sq s hs                     -- `definition_of_sqrt_r_positive`: `√s ≥ 0` と `(√s)² = s`
  exact (pow_left_inj₀ hr.1 hu two_ne_zero).mp (hr.2.trans h.symm)   -- そのような元はただ一つ

/-- 人手 `abs_basic_properties` (1) の `x = 0, y = 0` の場合の計算: `√(0² + 0²) = 0`。 -/
theorem abs_basic_properties_sqrt_zero_sq_add_zero_sq : Real.sqrt ((0 : ℝ) ^ 2 + 0 ^ 2) = 0 :=
  calc Real.sqrt ((0 : ℝ) ^ 2 + 0 ^ 2)
      = Real.sqrt (0 * 0 + 0 * 0) := by rw [square_of_real_number_is_product 0]
                                                            -- `square_of_real_number_is_product`（`r → 0`）を 2 箇所へ
    _ = Real.sqrt (0 + 0) := by rw [real_zero_times_is_zero 0]   -- `real_zero_times_is_zero`（`x → 0`）を 2 箇所へ
    _ = Real.sqrt 0 := by rw [zero_add]                     -- `0` は加法の単位元
    _ = 0 := sqrt_of_real_zero_is_zero                       -- `sqrt_of_real_zero_is_zero`

/-- 人手 (1): `(x, y) ∈ ℂ` について `|(x, y)| = √(x² + y²)`。`def_abs_arg` の六つの場合のうち、上の三つは主張の形で、
`x = 0` の三つは `√(x² + y²)` を計算して `y`・`−y`・`0` に一致させる。 -/
theorem abs_basic_properties_component (x y : ℝ) : ‖(⟨x, y⟩ : ℂ)‖ = Real.sqrt (x ^ 2 + y ^ 2) := by
  obtain ⟨h1, h2, h3, h4, h5, h6, _⟩ := complex_norm_mk_eq_first_component_of_phi_polar x y
  rcases lt_trichotomy x 0 with hx | hx | hx
  · rcases le_or_gt 0 y with hy | hy
    · exact h2 hx hy                                         -- `x < 0, y ≥ 0`
    · exact h3 hx hy                                         -- `x < 0, y < 0`
  · rcases lt_trichotomy y 0 with hy | hy | hy
    · -- `x = 0, y < 0`
      refine (calc Real.sqrt (x ^ 2 + y ^ 2)
          = Real.sqrt (0 ^ 2 + y ^ 2) := by rw [hx]           -- `x = 0`
        _ = Real.sqrt (0 * 0 + y ^ 2) := by rw [square_of_real_number_is_product 0]   -- `r → 0`
        _ = Real.sqrt (0 + y ^ 2) := by rw [real_zero_times_is_zero 0]   -- `real_zero_times_is_zero`（`x → 0`）
        _ = Real.sqrt (y ^ 2) := by rw [zero_add]             -- `0` は加法の単位元
        _ = Real.sqrt (y * y) := by rw [square_of_real_number_is_product y]   -- `r → y`
        _ = Real.sqrt ((-y) * (-y)) := by rw [real_negation_times_negation_is_product y y]
                                                            -- `real_negation_times_negation_is_product` を右辺から左辺へ
        _ = Real.sqrt ((-y) ^ 2) := by rw [← square_of_real_number_is_product (-y)]   -- `r → -y` を右辺から左辺へ
        _ = -y := abs_basic_properties_sqrt_eq_of_sq (sq_nonneg _) (by linarith) rfl
                                                            -- `−y ≥ 0`、`√` のただ一つの元
        _ = ‖(⟨x, y⟩ : ℂ)‖ := (h5 hx hy).symm).symm          -- `φ_polar` の `x = 0, y < 0` の場合
    · -- `x = 0, y = 0`
      refine (calc Real.sqrt (x ^ 2 + y ^ 2)
          = Real.sqrt (0 ^ 2 + 0 ^ 2) := by rw [hx, hy]       -- `x = 0` かつ `y = 0`
        _ = 0 := abs_basic_properties_sqrt_zero_sq_add_zero_sq
        _ = ‖(⟨x, y⟩ : ℂ)‖ := (h6 hx hy).symm).symm          -- `φ_polar` の `x = 0, y = 0` の場合
    · -- `x = 0, y > 0`
      refine (calc Real.sqrt (x ^ 2 + y ^ 2)
          = Real.sqrt (0 ^ 2 + y ^ 2) := by rw [hx]           -- `x = 0`
        _ = Real.sqrt (0 * 0 + y ^ 2) := by rw [square_of_real_number_is_product 0]   -- `r → 0`
        _ = Real.sqrt (0 + y ^ 2) := by rw [real_zero_times_is_zero 0]   -- `real_zero_times_is_zero`（`x → 0`）
        _ = Real.sqrt (y ^ 2) := by rw [zero_add]             -- `0` は加法の単位元
        _ = y := abs_basic_properties_sqrt_eq_of_sq (sq_nonneg _) hy.le rfl   -- `y ≥ 0`、`√` のただ一つの元
        _ = ‖(⟨x, y⟩ : ℂ)‖ := (h4 hx hy).symm).symm          -- `φ_polar` の `x = 0, y > 0` の場合
  · exact h1 hx                                              -- `x > 0`

/-- 人手 (2): `|z|² = x² + y²`。 -/
theorem abs_basic_properties_sq (x y : ℝ) : ‖(⟨x, y⟩ : ℂ)‖ ^ 2 = x ^ 2 + y ^ 2 :=
  calc ‖(⟨x, y⟩ : ℂ)‖ ^ 2
      = Real.sqrt (x ^ 2 + y ^ 2) ^ 2 := by rw [abs_basic_properties_component]   -- (1)
    _ = x ^ 2 + y ^ 2 := (real_sqrt_nonneg_and_sq _ (by positivity)).2
                                                            -- `x² + y² ≥ 0`、`definition_of_sqrt_r_positive` の `u² = s`

/-- 人手 `multiplicative_group_of_cc` の「零でないことと平方和が正であることの同値」の段のうち、`(a, b) ∈ ℂ` について
`a² + b² = 0` ならば `a = 0` であること（`a² = a² + 0 = … = −b² ≤ 0` と `a² ≥ 0`）。 -/
theorem multiplicative_group_of_cc_first_eq_zero_of_sum_sq_eq_zero {a b : ℝ} (h : a ^ 2 + b ^ 2 = 0) : a = 0 := by
  have hle : a ^ 2 ≤ 0 :=
    calc a ^ 2
        = a ^ 2 + 0 := (add_zero _).symm                     -- `0` は加法の単位元を右辺から左辺へ
      _ = a ^ 2 + (b ^ 2 + -b ^ 2) := by rw [add_neg_cancel]  -- `−b²` は `b²` の和の逆元
      _ = (a ^ 2 + b ^ 2) + -b ^ 2 := (add_assoc _ _ _).symm -- 和の結合律
      _ = 0 + -b ^ 2 := by rw [h]                            -- 仮定 `a² + b² = 0`
      _ = -b ^ 2 := zero_add _                               -- `0` は加法の単位元
      _ ≤ 0 := neg_nonpos.2 (sq_nonneg b)                    -- `b² ≥ 0` と、和の逆元が順序を反転すること
  have ha2 : a ^ 2 = 0 := le_antisymm hle (sq_nonneg a)       -- `a² ≥ 0` と併せて
  exact (pow_eq_zero_iff two_ne_zero).1 ha2                  -- `ℝ` では `x ≠ 0` なら `x² > 0`

/-- 人手 `multiplicative_group_of_cc` の「零でないことと平方和が正であることの同値」の段のうち、
`(a, b) ∈ ℂ` について `a² + b² = 0 ⟺ (a, b) = (0, 0)`。 -/
theorem multiplicative_group_of_cc_sum_sq_eq_zero_iff (a b : ℝ) : a ^ 2 + b ^ 2 = 0 ↔ a = 0 ∧ b = 0 := by
  constructor
  · intro h
    refine ⟨multiplicative_group_of_cc_first_eq_zero_of_sum_sq_eq_zero h, ?_⟩
    exact multiplicative_group_of_cc_first_eq_zero_of_sum_sq_eq_zero (by rw [add_comm]; exact h)
                                                            -- `a` と `b` を入れ替えた同じ議論
  · rintro ⟨ha, hb⟩
    calc a ^ 2 + b ^ 2
        = 0 ^ 2 + 0 ^ 2 := by rw [ha, hb]                   -- 仮定 `a = b = 0`
      _ = 0 * 0 + 0 * 0 := by rw [square_of_real_number_is_product 0]   -- `r → 0` を 2 箇所へ
      _ = 0 + 0 := by rw [real_zero_times_is_zero 0]         -- `real_zero_times_is_zero`（`x → 0`）を 2 箇所へ
      _ = 0 := zero_add 0                                    -- `0` は加法の単位元

/-- 人手 (3): `|z| = 0 ⟺ z = 0_ℂ`。 -/
theorem abs_basic_properties_eq_zero_iff (z : ℂ) : ‖z‖ = 0 ↔ z = 0 := by
  constructor
  · intro h
    have hsq : z.re ^ 2 + z.im ^ 2 = 0 :=
      calc z.re ^ 2 + z.im ^ 2 = ‖(⟨z.re, z.im⟩ : ℂ)‖ ^ 2 := (abs_basic_properties_sq z.re z.im).symm  -- (2)
        _ = 0 ^ 2 := by rw [show (⟨z.re, z.im⟩ : ℂ) = z from rfl, h]   -- 仮定 `|z| = 0`
        _ = 0 * 0 := square_of_real_number_is_product 0     -- `r → 0`
        _ = 0 := real_zero_times_is_zero 0                   -- `real_zero_times_is_zero`（`x → 0`）
    obtain ⟨hre, him⟩ := (multiplicative_group_of_cc_sum_sq_eq_zero_iff z.re z.im).1 hsq
                                                            -- `multiplicative_group_of_cc` の平方和の段
    exact Complex.ext hre him
  · intro h
    calc ‖z‖
        = Real.sqrt (0 ^ 2 + 0 ^ 2) := by
          rw [h, show (0 : ℂ) = ⟨0, 0⟩ from rfl, abs_basic_properties_component]   -- (1) と `z = (0, 0)`
      _ = 0 := abs_basic_properties_sqrt_zero_sq_add_zero_sq  -- (1) の `x = 0, y = 0` の場合の計算

/-- 人手 (4): `z_1 = (a, b)`、`z_2 = (c, d)` について `|z_1 z_2| = |z_1| |z_2|`。 -/
theorem abs_basic_properties_mul (z₁ z₂ : ℂ) : ‖z₁ * z₂‖ = ‖z₁‖ * ‖z₂‖ := by
  have hsq : ‖z₁ * z₂‖ ^ 2 = (‖z₁‖ * ‖z₂‖) ^ 2 :=
    calc ‖z₁ * z₂‖ ^ 2
        = ‖(⟨z₁.re * z₂.re - z₁.im * z₂.im, z₁.re * z₂.im + z₁.im * z₂.re⟩ : ℂ)‖ ^ 2 :=
          congrArg (fun w : ℂ => ‖w‖ ^ 2) (complex_mk_mul_mk z₁.re z₁.im z₂.re z₂.im)   -- `definition_of_cc` の積
      _ = (z₁.re * z₂.re - z₁.im * z₂.im) ^ 2 + (z₁.re * z₂.im + z₁.im * z₂.re) ^ 2 :=
          abs_basic_properties_sq _ _                       -- (2)
      _ = (z₁.re ^ 2 + z₁.im ^ 2) * (z₂.re ^ 2 + z₂.im ^ 2) := by ring
                                                            -- `product_of_sums_of_two_squares_identity`
      _ = ‖(⟨z₁.re, z₁.im⟩ : ℂ)‖ ^ 2 * ‖(⟨z₂.re, z₂.im⟩ : ℂ)‖ ^ 2 := by
          rw [abs_basic_properties_sq, abs_basic_properties_sq]   -- (2) を 2 箇所へ
      _ = (‖z₁‖ * ‖z₂‖) ^ 2 := by ring                     -- `ℝ` の積の可換律と結合律
  exact abs_basic_properties_nonneg_eq_of_sq_eq (norm_nonneg _)
    (mul_nonneg (norm_nonneg _) (norm_nonneg _)) hsq         -- 非負実数の平方の比較

/-- 人手 (4) の後の Lagrange の恒等式: `a, b, c, d ∈ ℝ` について `(ac + bd)² + (ad − bc)² = (a² + b²)(c² + d²)`。 -/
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

/-- 人手 (4) の後の Cauchy--Schwarz の不等式（2 成分の場合）: `ac + bd ≤ |z_1| |z_2|`。 -/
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
  · exact hle.trans (mul_nonneg (norm_nonneg _) (norm_nonneg _))   -- `ac + bd ≤ 0 ≤ |z_1||z_2|`
  · exact abs_basic_properties_nonneg_le_of_sq_le hpos.le
      (mul_nonneg (norm_nonneg _) (norm_nonneg _)) hsq        -- 非負実数の平方の比較（`u = ac + bd`、`v = |z_1||z_2|`）

/-- 人手 (5): `|z_1 + z_2| ≤ |z_1| + |z_2|`。 -/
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
          add_le_add le_rfl (mul_le_mul_of_nonneg_left (abs_basic_properties_cauchy_schwarz z₁ z₂) zero_le_two)
                                                            -- Cauchy--Schwarz の不等式と、和が順序を保つこと
      _ = (‖z₁‖ + ‖z₂‖) ^ 2 := by ring                     -- `ℝ` の分配律
  exact abs_basic_properties_nonneg_le_of_sq_le (norm_nonneg _)
    (add_nonneg (norm_nonneg _) (norm_nonneg _)) hsq          -- 非負実数の平方の比較

/-- 人手 (6): `x ∈ ℝ` について `|ι_{ℝ→ℂ}(x)| = |x|`（右辺は実数の絶対値）。 -/
theorem abs_basic_properties_ofReal (x : ℝ) : ‖(x : ℂ)‖ = |x| := by
  have hroot : ‖(x : ℂ)‖ = Real.sqrt (x ^ 2) :=
    calc ‖(x : ℂ)‖
        = ‖(⟨x, 0⟩ : ℂ)‖ := congrArg _ (complex_ofReal_eq_mk x)   -- `inclusion_rr_to_cc`
      _ = Real.sqrt (x ^ 2 + 0 ^ 2) := abs_basic_properties_component x 0   -- (1)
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

/-- **`abs_basic_properties`**: `def_abs_arg` の絶対値 `|·| : ℂ → ℝ_{≥0}`（Lean の `‖·‖`）について
(1) `|(x, y)| = √(x² + y²)`、(2) `|(x, y)|² = x² + y²`、(3) `|z| = 0 ⟺ z = 0_ℂ`、(4) `|z_1 z_2| = |z_1||z_2|`、
(5) `|z_1 + z_2| ≤ |z_1| + |z_2|`、(6) `|ι_{ℝ→ℂ}(x)| = |x|`。 -/
theorem abs_basic_properties :
    (∀ x y : ℝ, ‖(⟨x, y⟩ : ℂ)‖ = Real.sqrt (x ^ 2 + y ^ 2)) ∧
    (∀ x y : ℝ, ‖(⟨x, y⟩ : ℂ)‖ ^ 2 = x ^ 2 + y ^ 2) ∧
    (∀ z : ℂ, ‖z‖ = 0 ↔ z = 0) ∧
    (∀ z₁ z₂ : ℂ, ‖z₁ * z₂‖ = ‖z₁‖ * ‖z₂‖) ∧
    (∀ z₁ z₂ : ℂ, ‖z₁ + z₂‖ ≤ ‖z₁‖ + ‖z₂‖) ∧
    (∀ x : ℝ, ‖(x : ℂ)‖ = |x|) :=
  ⟨abs_basic_properties_component, abs_basic_properties_sq, abs_basic_properties_eq_zero_iff,
    abs_basic_properties_mul, abs_basic_properties_add_le, abs_basic_properties_ofReal⟩

end Ising2D
