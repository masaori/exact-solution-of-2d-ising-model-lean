/-
# `H_1^{(-)}, H_2` と `Ẑ_μ, Ŷ_μ` の交換関係を必要十分版から導出する

対応する人手証明のラベル: `commutator_of_H_minus_and_hat_Z_Y`

具体版（直接証明）は `ClaimCommutatorOfHMinusAndHatZY.lean`、必要十分版は `Ising2D/NecSuf/CommutatorSiteSum.lean` の
`Ising2D.NecSuf.SiteZY.lie_h1_checkZ` / `lie_h1_checkY` / `lie_h2_checkZ` / `lie_h2_checkY` である。

半整数運動量の側（`ReductionToATheta/ClaimCommutatorHCheckZYFromNecSuf.lean`）と同じ必要十分版の特殊化で、違うのは渡す境界の符号 `η` と
位相 `p` だけである。必要十分版が `H_1` について求めるのは、境界の符号が位相の一周と一致すること `η = p(M)` と `p(M) η = 1` である。
半整数運動量では `η = p(M) = -1`、整数運動量では `η = p(M) = 1` である。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimCommutatorOfHMinusAndHatZY
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCommutatorHCheckZYFromNecSuf

namespace Ising2D

variable {M : ℕ}

/-- 整数運動量の位相 `p(k) = exp(-i k θ_μ)`（`θ_μ = 2πμ/M`）。 -/
noncomputable def hatPhaseForNecSuf (M : ℕ) (μ k : ℤ) : ℂ :=
  Complex.exp ((-Complex.I) * (((k : ℝ) * thetaInteger M μ : ℝ) : ℂ))

theorem hatPhaseForNecSuf_add (M : ℕ) (μ k l : ℤ) :
    hatPhaseForNecSuf M μ (k + l) = hatPhaseForNecSuf M μ k * hatPhaseForNecSuf M μ l := by
  rw [hatPhaseForNecSuf, hatPhaseForNecSuf, hatPhaseForNecSuf, ← Complex.exp_add]
  congr 1
  push_cast
  ring

theorem hatPhaseForNecSuf_zero (M : ℕ) (μ : ℤ) : hatPhaseForNecSuf M μ 0 = 1 := by
  simp [hatPhaseForNecSuf]

/-- 整数運動量の位相は一周で `1` に戻る: `p(M) = 1`。 -/
theorem hatPhaseForNecSuf_period (hM : M ≠ 0) (μ : ℤ) : hatPhaseForNecSuf M μ (M : ℤ) = 1 := by
  have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  rw [hatPhaseForNecSuf, thetaInteger, inclusionNNtoZZ_eq_natCast, Complex.exp_eq_one_iff]
  refine ⟨-μ, ?_⟩
  push_cast
  field_simp

theorem H1minus_eq_zySiteZY_h1 : H1minus M = (zySiteZY M).h1 (1 : ℂ) := rfl

theorem integerHatZ_eq_zySiteZY_checkZ (μ : ℤ) :
    integerHatZ M μ = (zySiteZY M).checkZ (hatPhaseForNecSuf M μ) := by
  simp only [integerHatZ, NecSuf.SiteZY.checkZ, hatPhaseForNecSuf, finIndexToZZ, inclusionNNtoZZ_eq_natCast]
  rfl

theorem integerHatY_eq_zySiteZY_checkY (μ : ℤ) :
    integerHatY M μ = (zySiteZY M).checkY (hatPhaseForNecSuf M μ) := by
  simp only [integerHatY, NecSuf.SiteZY.checkY, hatPhaseForNecSuf, finIndexToZZ, inclusionNNtoZZ_eq_natCast]
  rfl

/-- `[H_2, Ẑ_μ] = -2 Ŷ_μ` を必要十分版の系として導いたもの。 -/
theorem commutator_H2_integerHatZ_of_necSuf (μ : ℤ) :
    ⁅H2 M, integerHatZ M μ⁆ = (-2 : ℂ) • integerHatY M μ := by
  rw [integerHatZ_eq_zySiteZY_checkZ, integerHatY_eq_zySiteZY_checkY]
  exact (zySiteZY M).lie_h2_checkZ (hatPhaseForNecSuf M μ)

/-- `[H_2, Ŷ_μ] = 2 Ẑ_μ` を必要十分版の系として導いたもの。 -/
theorem commutator_H2_integerHatY_of_necSuf (μ : ℤ) :
    ⁅H2 M, integerHatY M μ⁆ = (2 : ℂ) • integerHatZ M μ := by
  rw [integerHatZ_eq_zySiteZY_checkZ, integerHatY_eq_zySiteZY_checkY]
  exact (zySiteZY M).lie_h2_checkY (hatPhaseForNecSuf M μ)

/-- `[H_1^{(-)}, Ẑ_μ] = 2 e^{-iθ_μ} Ŷ_μ` を必要十分版の系として導いたもの。境界の符号は `η = 1 = p(M)` である。 -/
theorem commutator_H1minus_integerHatZ_of_necSuf (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H1minus M, integerHatZ M μ⁆ =
      (2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
  have hM0 : M ≠ 0 := by omega
  have h1 : hatPhaseForNecSuf M μ 1 = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) := by
    simp [hatPhaseForNecSuf]
  rw [integerHatZ_eq_zySiteZY_checkZ, integerHatY_eq_zySiteZY_checkY, ← h1]
  exact (zySiteZY M).lie_h1_checkZ hM0 (hatPhaseForNecSuf M μ) 1 (hatPhaseForNecSuf_add M μ)
    (hatPhaseForNecSuf_zero M μ) (hatPhaseForNecSuf_period hM0 μ).symm

/-- `[H_1^{(-)}, Ŷ_μ] = -2 e^{iθ_μ} Ẑ_μ` を必要十分版の系として導いたもの。境界の符号と位相の一周の積は `1` である。 -/
theorem commutator_H1minus_integerHatY_of_necSuf (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H1minus M, integerHatY M μ⁆ =
      (-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
  have hM0 : M ≠ 0 := by omega
  have h1 : hatPhaseForNecSuf M μ (-1) = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) := by
    simp [hatPhaseForNecSuf]
  rw [integerHatZ_eq_zySiteZY_checkZ, integerHatY_eq_zySiteZY_checkY, ← h1]
  exact (zySiteZY M).lie_h1_checkY hM0 (hatPhaseForNecSuf M μ) 1 (hatPhaseForNecSuf_add M μ)
    (by rw [hatPhaseForNecSuf_period hM0 μ, mul_one])

end Ising2D
