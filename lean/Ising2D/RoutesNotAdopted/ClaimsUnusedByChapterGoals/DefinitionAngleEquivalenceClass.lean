/-
# 角度表現の同値類（**具体版**）

参照用ノート: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`
（`calc_formulae_016_definition_angle_equivalence_class`、ラベル **`angle_equivalence_class`**）

人手は `θ, θ' ∈ ℝ` について `θ ∼_angle θ' :⟺ ∃ n ∈ ℤ, θ − θ' = 2nπ` と定め、商集合 `ℝ/∼_angle` と同値類 `[θ]_{∼_angle}` を置く。
Lean では関係を `angleRel`、商集合を `AngleRep`（`Quotient angleSetoid`）、同値類を `angleClass θ` とする。
人手の `π` は Lean の `Real.pi` で読む（`pi_is_positive` の円周率）。
人手は「と定めると、商集合が定まる」と書き、`∼_angle` が同値関係であること（反射・対称・推移）を示していない。
Lean の商は同値関係を要するので、その三つを `angleRel_equivalence` に書く（`n → 0`、`n → −n`、`n, m → n + m`）。
mathlib の `Real.Angle`（`AddCircle (2π)`）は使わない。人手の同値類は関係から作る商で、`AddCircle` の加法群の構造を連れてこない。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

namespace Ising2D

open Real

/-- **`angle_equivalence_class`**: `θ ∼_angle θ' :⟺ ∃ n ∈ ℤ, θ − θ' = 2nπ`。 -/
def angleRel (θ θ' : ℝ) : Prop := ∃ n : ℤ, θ - θ' = 2 * (n : ℝ) * π

/-- `angle_equivalence_class` の `∼_angle` は同値関係である（人手は書いていない。Lean の商を作るのに要る）。 -/
theorem angleRel_equivalence : Equivalence angleRel where
  refl θ := ⟨0, by rw [sub_self, Int.cast_zero, mul_zero, zero_mul]⟩
  symm := by
    rintro θ θ' ⟨n, h⟩
    exact ⟨-n, by push_cast; linear_combination -h⟩
  trans := by
    rintro a b c ⟨n, h⟩ ⟨m, h'⟩
    exact ⟨n + m, by push_cast; linear_combination h + h'⟩

/-- `angle_equivalence_class` の同値関係 `∼_angle`。 -/
def angleSetoid : Setoid ℝ := ⟨angleRel, angleRel_equivalence⟩

/-- `angle_equivalence_class` の商集合 `ℝ/∼_angle`（角度表現）。 -/
def AngleRep : Type := Quotient angleSetoid

/-- `angle_equivalence_class` の同値類 `[θ]_{∼_angle}`。 -/
def angleClass (θ : ℝ) : AngleRep := Quotient.mk angleSetoid θ

end Ising2D
