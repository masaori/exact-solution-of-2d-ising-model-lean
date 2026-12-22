/-
# ℂ の `√·` の極座標表現による展開（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_039_claim_sqrt_expansion_via_polar`、ラベル **`sqrt_expansion_via_polar`**）

人手の主張: `φ_polar(z) = [(r,θ)]_∼` なる代表元 `(r,θ)` と `0 ≤ θ − 2nπ < 2π` なる `n ∈ ℤ` について
`√z = φ_cartesian([(√r, θ/2 − nπ)]_∼)`。
人手の証明は、右辺が代表元によらないことを先に示してから、`r ≠ 0` と `r = 0` の二つの鎖で示す。
Lean の主張は与えられた代表元 `(r,θ)` と `n` について述べるので、代表元によらないことの段は要らない（Lean の `phiCartesian` の
持ち上げの well-defined 性 `phiCartesian_wd` が受け持つ）。二つの鎖は `calc` で写す。
`r ≠ 0` の鎖の最後の行（ℝ の分配律 `½(θ − 2nπ) = θ/2 − nπ`）は `ring` で受ける。

必要十分版は置かない。主張は特定の写像の合成の値である。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AbsoluteValueArgumentAndComplexSquareRoot.DefinitionSqrtOfComplexNumber
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimAngleSectionOfZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero

namespace Ising2D

open Real

/-- **人手 `sqrt_expansion_via_polar`**: `φ_polar(z) = [(r,θ)]_∼`、`0 ≤ θ − 2nπ < 2π` なら `√z = φ_cartesian([(√r, θ/2 − nπ)]_∼)`。 -/
theorem sqrt_expansion_via_polar (z : ℂ) (r θ : ℝ) (hr : 0 ≤ r) (hz : phiPolar z = polarClass r θ hr) (n : ℤ)
    (hn : 0 ≤ θ - 2 * (n : ℝ) * π ∧ θ - 2 * (n : ℝ) * π < 2 * π) :
    sqrtCC z = phiCartesian (polarClass (Real.sqrt r) (θ / 2 - (n : ℝ) * π) (Real.sqrt_nonneg r)) := by
  by_cases h0 : r ≠ 0
  · calc sqrtCC z
        = phiCartesian (polarClass (Real.sqrt (polarPr1 (phiPolar z)))
            ((1 / 2) * angleSection (polarPr2 (phiPolar z))) (Real.sqrt_nonneg _)) := rfl
                                                -- `def_sqrt_cc`
      _ = phiCartesian (polarClass (Real.sqrt r)
            ((1 / 2) * angleSection (polarPr2 (phiPolar z))) (Real.sqrt_nonneg _)) := by
          rw [hz, polarPr1_mk]                  -- `first_and_second_projections` の `pr_1` と `φ_polar(z) = [(r,θ)]_∼`
      _ = phiCartesian (polarClass (Real.sqrt r)
            ((1 / 2) * angleSection (angleClass θ)) (Real.sqrt_nonneg _)) := by
          rw [hz, polarPr2_mk_of_ne_zero r θ hr h0]
                                                -- `first_and_second_projections` の `pr_2` の `r ≠ 0` の場合
      _ = phiCartesian (polarClass (Real.sqrt r)
            ((1 / 2) * (θ - 2 * (n : ℝ) * π)) (Real.sqrt_nonneg _)) := by
          rw [angleSection_mk θ n hn]           -- 準備の第一（`angle_section_existence_uniqueness` と `section_of_angle_representation`）
      _ = phiCartesian (polarClass (Real.sqrt r) (θ / 2 - (n : ℝ) * π) (Real.sqrt_nonneg r)) := by
          congr 2; ring                         -- ℝ の分配律
  · push Not at h0
    subst h0
    have hL : sqrtCC z = 0 :=
      calc sqrtCC z
          = phiCartesian (polarClass (Real.sqrt (polarPr1 (phiPolar z)))
              ((1 / 2) * angleSection (polarPr2 (phiPolar z))) (Real.sqrt_nonneg _)) := rfl
                                                -- `def_sqrt_cc`
        _ = phiCartesian (polarClass (Real.sqrt 0)
              ((1 / 2) * angleSection (angleClass 0)) (Real.sqrt_nonneg _)) := by
            rw [hz, polarPr1_mk, polarPr2_mk_of_eq_zero 0 θ hr rfl]
                                                -- `first_and_second_projections` の `r = 0` の場合
        _ = phiCartesian (polarClass 0 ((1 / 2) * angleSection (angleClass 0)) le_rfl) := by
            congr 2; simp only [sqrt_of_real_zero_is_zero]
                                                -- 準備の第二（`sqrt_of_real_zero_is_zero`）
        _ = phiCartesian (polarClass 0 ((1 / 2) * 0) le_rfl) := by
            rw [angle_section_of_zero_is_zero]  -- `angle_section_of_zero_is_zero`
        _ = phiCartesian (polarClass 0 0 le_rfl) := by
            rw [real_times_zero_is_zero (1 / 2)] -- `real_times_zero_is_zero`（`x → ½`）
        _ = ⟨0 * Real.cos 0, 0 * Real.sin 0⟩ := phiCartesian_mk 0 0 le_rfl
                                                -- `def_phi_cartesian`
        _ = ⟨0, 0⟩ := by rw [real_zero_times_is_zero, real_zero_times_is_zero]
                                                -- `real_zero_times_is_zero` を 2 箇所へ
        _ = 0 := rfl                            -- `inclusion_rr_to_cc` の `0_ℂ = (0,0)` を右辺から左辺へ
    have hR : phiCartesian (polarClass (Real.sqrt 0) (θ / 2 - (n : ℝ) * π) (Real.sqrt_nonneg 0)) = 0 :=
      calc phiCartesian (polarClass (Real.sqrt 0) (θ / 2 - (n : ℝ) * π) (Real.sqrt_nonneg 0))
          = phiCartesian (polarClass 0 (θ / 2 - (n : ℝ) * π) le_rfl) := by
            congr 2; simp only [sqrt_of_real_zero_is_zero]
                                                -- 準備の第二（`sqrt_of_real_zero_is_zero`）
        _ = ⟨0 * Real.cos (θ / 2 - (n : ℝ) * π), 0 * Real.sin (θ / 2 - (n : ℝ) * π)⟩ :=
            phiCartesian_mk 0 _ le_rfl          -- `def_phi_cartesian`
        _ = ⟨0, 0⟩ := by rw [real_zero_times_is_zero, real_zero_times_is_zero]
                                                -- `real_zero_times_is_zero` を 2 箇所へ
        _ = 0 := rfl                            -- `inclusion_rr_to_cc` の `0_ℂ = (0,0)` を右辺から左辺へ
    rw [hL, hR]

end Ising2D
