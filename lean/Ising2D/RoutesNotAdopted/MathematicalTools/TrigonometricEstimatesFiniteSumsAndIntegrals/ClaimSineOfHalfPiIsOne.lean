/-
# `sin(π/2) = 1`（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。

- 人手の `sin`（`def_sin`。`[-π/2, π/2]` 上で `arcsin` の逆写像）は Lean の `Real.sin` で、
  `def_sin` の「`θ ∈ [-π/2, π/2]` なら `sin θ ∈ [-1,1]` かつ `arcsin(sin θ) = θ`」は `real_sin_mem_and_arcsin_sin`（`DefinitionSin.lean`）で読む。
- 人手の `π/2 = arcsin(1)` は具体版 `arcsin_of_one_is_half_pi` で、`arcsin(1) ∈ [-π/2, π/2]`（値域）と
  `def_sin` の `y` がただ一つであること（全単射の項）は具体版 `arcsin_is_bijection` の第一・第三の成分で受ける。
  mathlib の `Real.sin_pi_div_two` は使わない。
- 人手の 2 行の鎖を `calc` で写す。2 行目は、`y := sin(arcsin 1)` と `y := 1` がともに `y ∈ [-1,1]` かつ
  `arcsin(y) = arcsin(1)` を満たすので、ただ一つの `y` として等しい、という人手の根拠をそのまま書く。

必要十分版は置かない。主張は特定の関数 `sin` の特定の点での値で、抽象度を上げる対象の構造を持たない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSin
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimArcsinIsBijection
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimArcsinOfOneIsHalfPi

namespace Ising2D

/-- **人手 `sine_of_half_pi_is_one`**: `sin(π/2) = 1`。 -/
theorem sine_of_half_pi_is_one : Real.sin (Real.pi / 2) = 1 := by
  have h1 : (1 : ℝ) ∈ Set.Icc (-1 : ℝ) 1 := ⟨by norm_num, le_rfl⟩
  -- `arcsin(1) ∈ [-π/2, π/2]`（`arcsin_is_bijection` の値域）
  have hrange := arcsin_is_bijection.1 1 h1
  calc Real.sin (Real.pi / 2)
      = Real.sin (Real.arcsin 1) := by
        rw [arcsin_of_one_is_half_pi]                    -- `arcsin_of_one_is_half_pi` を右辺から左辺へ
    _ = 1 := by
        -- `π/2 = arcsin(1) ∈ [-π/2, π/2]`（`arcsin_is_bijection` の値域）で `def_sin` の `y` はただ一つ。
        -- `arcsin(1) = arcsin(1)` なので `y = 1`
        have hdef := real_sin_mem_and_arcsin_sin (Real.arcsin 1) hrange.1 hrange.2   -- `def_sin`
        exact (arcsin_is_bijection.2.2.1 (Real.arcsin 1) ⟨hrange.1, hrange.2⟩).unique
          hdef ⟨h1, rfl⟩                                 -- `arcsin_is_bijection` の全単射の項（ただ一つ）

end Ising2D
