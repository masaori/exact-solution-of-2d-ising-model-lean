/-
# 0 でない複素数の逆数（具体版）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts`
（`calc_formulae_definition_complex_inverse`、ラベル **`def_complex_inverse`**）

人手は `z ∈ ℂ^×`（`z ≠ 0_ℂ`）について、逆数 `z^{-1} ∈ ℂ^×` を `z w = 1_ℂ` かつ `w z = 1_ℂ` を満たす `w ∈ ℂ^×` と定める
（存在と一意性は `multiplicative_group_of_cc`）。

Lean の `⁻¹` は `0` でも値を持つ（`0⁻¹ = 0`）全域の写像で、人手の写像はその `ℂ∖{0}` への制限に当たる。
`z ≠ 0` のとき Lean の `z⁻¹` が定義の二つの式を満たすことを次の二本で述べる（仮定に人手の定義域 `z ≠ 0` を置く）。
Lean の `z⁻¹` は `z z⁻¹ = 1 ≠ 0` から `0` でない（`ℂ^×` の元である）。二つの式を満たす `ℂ^×` の元は一つしかないので、
Lean の `z⁻¹` は人手の `z^{-1}` と一致する。

- `complex_mul_inv_cancel`: `z z^{-1} = 1_ℂ`。
- `complex_inv_mul_cancel`: `z^{-1} z = 1_ℂ`。

どちらも、Lean の `z⁻¹` の定義 `z⁻¹ = (a/(a²+b²), −b/(a²+b²))`（`z = (a, b)`。`complex_inv_components`）を成分で掛けて確かめる。
実数の `r` については `(r_ℂ)⁻¹ = (r⁻¹)_ℂ` である（`complex_ofReal_inv_components`）。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Mathlib.Data.Complex.Basic
import Mathlib.Tactic.Ring
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith

namespace Ising2D

/-- 本文にブロックの無い補助（Lean の `⁻¹` の定義の成分）: `z = (a, b)` の Lean の `z⁻¹` は
`(a·(a²+b²)⁻¹, −b·(a²+b²)⁻¹)`（mathlib の定義 `z⁻¹ := \overline{z}·((a²+b²)⁻¹)_ℂ` を成分で開く）。 -/
theorem complex_inv_components (z : ℂ) :
    z⁻¹.re = z.re * (z.re * z.re + z.im * z.im)⁻¹ ∧ z⁻¹.im = -z.im * (z.re * z.re + z.im * z.im)⁻¹ := by
  constructor
  · calc z⁻¹.re
        = z.re * (z.re * z.re + z.im * z.im)⁻¹ - -z.im * 0 := rfl
      _ = z.re * (z.re * z.re + z.im * z.im)⁻¹ := by ring
  · calc z⁻¹.im
        = z.re * 0 + -z.im * (z.re * z.re + z.im * z.im)⁻¹ := rfl
      _ = -z.im * (z.re * z.re + z.im * z.im)⁻¹ := by ring

/-- 本文にブロックの無い補助（`z = (a, b) ≠ (0, 0)` なら `a² + b² ≠ 0`）。 -/
theorem complex_sum_of_squares_ne_zero (z : ℂ) (hz : z ≠ 0) : z.re * z.re + z.im * z.im ≠ 0 := by
  intro h
  have hre : z.re * z.re = 0 := by linarith [mul_self_nonneg z.re, mul_self_nonneg z.im]
  have him : z.im * z.im = 0 := by linarith [mul_self_nonneg z.re, mul_self_nonneg z.im]
  -- `x ≠ 0` なら `x = (x x) x⁻¹` なので、`x x = 0` から `x = 0` となる
  have key : ∀ x : ℝ, x * x = 0 → x = 0 := fun x hx => by
    by_contra h
    refine h ?_
    calc x = x * x * x⁻¹ := by rw [mul_assoc, mul_inv_cancel₀ h, mul_one]
      _ = 0 := by rw [hx]; ring
  exact hz (Complex.ext (key _ hre) (key _ him))

/-- 本文にブロックの無い補助（複素数の逆数の定義式）: `z ≠ 0` のとき `z z^{-1} = 1_ℂ`（`z ∈ ℂ`）。
成分は `a·(aN⁻¹) − b·(−bN⁻¹) = (a²+b²)N⁻¹ = 1` と `a·(−bN⁻¹) + b·(aN⁻¹) = 0`（`N = a²+b²`）。 -/
theorem complex_mul_inv_cancel (z : ℂ) (hz : z ≠ 0) : z * z⁻¹ = 1 := by
  have hN := complex_sum_of_squares_ne_zero z hz
  obtain ⟨hre, him⟩ := complex_inv_components z
  apply Complex.ext
  · calc (z * z⁻¹).re
        = z.re * z⁻¹.re - z.im * z⁻¹.im := rfl
      _ = (z.re * z.re + z.im * z.im) * (z.re * z.re + z.im * z.im)⁻¹ := by rw [hre, him]; ring
      _ = 1 := mul_inv_cancel₀ hN
  · calc (z * z⁻¹).im
        = z.re * z⁻¹.im + z.im * z⁻¹.re := rfl
      _ = 0 := by rw [hre, him]; ring

/-- 本文にブロックの無い補助（複素数の逆数の定義式）: `z ≠ 0` のとき `z^{-1} z = 1_ℂ`（`z ∈ ℂ`）。 -/
theorem complex_inv_mul_cancel (z : ℂ) (hz : z ≠ 0) : z⁻¹ * z = 1 := by
  have hN := complex_sum_of_squares_ne_zero z hz
  obtain ⟨hre, him⟩ := complex_inv_components z
  apply Complex.ext
  · calc (z⁻¹ * z).re
        = z⁻¹.re * z.re - z⁻¹.im * z.im := rfl
      _ = (z.re * z.re + z.im * z.im) * (z.re * z.re + z.im * z.im)⁻¹ := by rw [hre, him]; ring
      _ = 1 := mul_inv_cancel₀ hN
  · calc (z⁻¹ * z).im
        = z⁻¹.re * z.im + z⁻¹.im * z.re := rfl
      _ = 0 := by rw [hre, him]; ring

/-- 本文にブロックの無い補助（Lean の記法の読み替え）: 0 でない実数 `r` について、Lean の `(r_ℂ)⁻¹` は `(r⁻¹)_ℂ` である。 -/
theorem complex_ofReal_inv_components (r : ℝ) (hr : r ≠ 0) : ((r : ℝ) : ℂ)⁻¹ = ((r⁻¹ : ℝ) : ℂ) := by
  obtain ⟨hre, him⟩ := complex_inv_components (r : ℂ)
  apply Complex.ext
  · calc ((r : ℂ)⁻¹).re
        = r * (r * r + 0 * 0)⁻¹ := hre
      _ = r⁻¹ := by field_simp; ring
  · calc ((r : ℂ)⁻¹).im
        = -0 * (r * r + 0 * 0)⁻¹ := him
      _ = 0 := by ring

end Ising2D
