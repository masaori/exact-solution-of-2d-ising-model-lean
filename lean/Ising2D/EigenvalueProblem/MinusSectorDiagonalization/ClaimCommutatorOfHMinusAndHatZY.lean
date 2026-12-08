/-
本文 `commutator_of_H_minus_and_hat_Z_Y` の具体版。
サイトの交換関係を Fourier 和の各項へ適用する。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConjugateIndexOfHatZY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionH1Minus
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCommutatorHCheckZY
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct

namespace Ising2D

variable {M : ℕ}

/-- `Fin M` による本文の周期的な `j-1`。 -/
def previousSite (M : ℕ) (hM : 2 ≤ M) (j : Fin M) : Fin M :=
  if h : (j : ℕ) = 0 then ⟨M - 1, by omega⟩ else ⟨(j : ℕ) - 1, by omega⟩

theorem nextSite_previousSite (hM : 2 ≤ M) (j : Fin M) :
    nextSite (previousSite M hM j) = j := by
  by_cases hj : (j : ℕ) = 0
  · apply Fin.ext
    simp only [previousSite, dif_pos hj]
    rw [nextSite_val_of_last (by simp; omega)]
    exact hj.symm
  · apply Fin.ext
    simp only [previousSite, dif_neg hj]
    rw [nextSite_val_of_lt (by simp; omega)]
    simp only [Fin.val_mk]
    omega

theorem nextSite_injective (_hM : 2 ≤ M) : Function.Injective (nextSite : Fin M → Fin M) := by
  intro a b hab
  apply Fin.ext
  have hv := congrArg Fin.val hab
  by_cases ha : (a : ℕ) + 1 = M
  · by_cases hb : (b : ℕ) + 1 = M
    · omega
    · have hblt : (b : ℕ) + 1 < M := by have := b.isLt; omega
      rw [nextSite_val_of_last ha, nextSite_val_of_lt hblt] at hv
      omega
  · have halt : (a : ℕ) + 1 < M := by have := a.isLt; omega
    by_cases hb : (b : ℕ) + 1 = M
    · rw [nextSite_val_of_lt halt, nextSite_val_of_last hb] at hv
      omega
    · have hblt : (b : ℕ) + 1 < M := by have := b.isLt; omega
      rw [nextSite_val_of_lt halt, nextSite_val_of_lt hblt] at hv
      omega

/-- 本文の `l=j-1` および `l=j+1` の添字付け替え。 -/
def nextSiteEquiv (M : ℕ) (hM : 2 ≤ M) : Fin M ≃ Fin M where
  toFun := nextSite
  invFun := previousSite M hM
  left_inv m := nextSite_injective hM (nextSite_previousSite hM (nextSite m))
  right_inv j := nextSite_previousSite hM j

private noncomputable def integerPhase (M : ℕ) (μ : ℤ) (j : Fin M) : ℂ :=
  Complex.exp ((-Complex.I) *
    ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))

/-- 本文の整数サイト添字に対する位相。中間和の `l=0` と `l=M+1` も読める。 -/
private noncomputable def integerPhaseAt (M : ℕ) (μ : ℤ) (l : ℕ) : ℂ :=
  Complex.exp ((-Complex.I) * ((((l : ℝ) * thetaInteger M μ : ℝ) : ℂ)))

private theorem integerPhase_eq_at (M : ℕ) (μ : ℤ) (j : Fin M) :
    integerPhase M μ j = integerPhaseAt M μ ((j : ℕ) + 1) := by
  unfold integerPhase integerPhaseAt
  congr 1
  simp [finIndexToZZ, inclusionNNtoZZ_eq_natCast]

/-- Step 3 の指数積 `e^{-i(l+1)θ}=e^{-iθ}e^{-ilθ}`。 -/
private theorem integerPhaseAt_succ (M : ℕ) (μ : ℤ) (l : ℕ) :
    integerPhaseAt M μ (l + 1) =
      Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
        integerPhaseAt M μ l := by
  calc
    integerPhaseAt M μ (l + 1)
        = Complex.exp ((-Complex.I) *
            (((((l : ℝ) + 1) * thetaInteger M μ : ℝ) : ℂ))) := by
              simp [integerPhaseAt]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ) +
          (-Complex.I) * ((((l : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
            congr 1
            push_cast
            ring
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
          integerPhaseAt M μ l := complex_exp_add_of_exp_product _ _

/-- Step 4 の指数積 `e^{-i(l-1)θ}=e^{iθ}e^{-ilθ}`。 -/
private theorem integerPhaseAt_succ_two (M : ℕ) (μ : ℤ) (l : ℕ) :
    integerPhaseAt M μ (l + 1) =
      Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
        integerPhaseAt M μ (l + 2) := by
  calc
    integerPhaseAt M μ (l + 1)
        = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ) +
            (-Complex.I) * (((((l : ℝ) + 2) * thetaInteger M μ : ℝ) : ℂ))) := by
              unfold integerPhaseAt
              congr 1
              push_cast
              ring
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
          integerPhaseAt M μ (l + 2) := by
            simpa only [integerPhaseAt, Nat.cast_add, Nat.cast_ofNat] using
              complex_exp_add_of_exp_product _ _

/-- 本文 Step 3 の境界の第三行: `exp(-iMθ)=1`。 -/
private theorem integerPhase_last_eq_one (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (m : Fin M) (hlast : (m : ℕ) + 1 = M) : integerPhase M μ m = 1 := by
  have hidx : finIndexToZZ M m = (M : ℤ) := by
    simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    exact_mod_cast hlast
  have hr : M - 2 + 2 = M := by omega
  calc
    integerPhase M μ m
        = Complex.exp ((-Complex.I) *
            (((((M : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
              rw [integerPhase, hidx]
    _ = 1 := by
      rw [← hr]
      simpa [inclusionNNtoZZ_eq_natCast] using integerMomentum_phase_periodicity (M - 2) μ

private theorem integerPhase_zero_boundary_coefficient (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    Complex.exp ((-Complex.I) * ((((0 : ℝ) * thetaInteger M μ : ℝ) : ℂ))) =
      integerPhase M μ (⟨M - 1, by omega⟩ : Fin M) := by
  calc
    Complex.exp ((-Complex.I) * ((((0 : ℝ) * thetaInteger M μ : ℝ) : ℂ)))
        = 1 := by simp
    _ = integerPhase M μ (⟨M - 1, by omega⟩ : Fin M) :=
          (integerPhase_last_eq_one M hM μ _ (by simp; omega)).symm

/-- 本文 Step 3 の境界の四行: `l=0` の項を `l=M` の項と同一視する。 -/
private theorem integerPhase_zero_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    Complex.exp ((-Complex.I) * ((((0 : ℝ) * thetaInteger M μ : ℝ) : ℂ))) •
        Y (previousSite M hM ⟨0, by omega⟩) =
      integerPhase M μ ⟨M - 1, by omega⟩ • Y (⟨M - 1, by omega⟩ : Fin M) := by
  have hprev : previousSite M hM (⟨0, by omega⟩ : Fin M) = ⟨M - 1, by omega⟩ := by
    simp [previousSite]
  calc
    Complex.exp ((-Complex.I) * ((((0 : ℝ) * thetaInteger M μ : ℝ) : ℂ))) •
        Y (previousSite M hM ⟨0, by omega⟩)
        = (1 : ℂ) • Y (previousSite M hM ⟨0, by omega⟩) := by simp
    _ = (1 : ℂ) • Y (⟨M - 1, by omega⟩ : Fin M) := by rw [hprev]
    _ = integerPhase M μ ⟨M - 1, by omega⟩ • Y (⟨M - 1, by omega⟩ : Fin M) := by
          rw [← integerPhase_zero_boundary_coefficient M hM μ]
          simp

/-- 本文 Step 4 の境界の五行: `l=M+1` の係数を `l=1` に戻す。 -/
private theorem integerPhase_next_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    Complex.exp ((-Complex.I) *
      (((((M : ℝ) + 1) * thetaInteger M μ : ℝ) : ℂ))) =
      integerPhase M μ (⟨0, by omega⟩ : Fin M) := by
  have hperiod : Complex.exp ((-Complex.I) *
      ((((M : ℝ) * thetaInteger M μ : ℝ) : ℂ))) = 1 := by
    have hr : M - 2 + 2 = M := by omega
    rw [← hr]
    simpa [inclusionNNtoZZ_eq_natCast] using integerMomentum_phase_periodicity (M - 2) μ
  calc
    Complex.exp ((-Complex.I) *
        (((((M : ℝ) + 1) * thetaInteger M μ : ℝ) : ℂ)))
        = Complex.exp ((-Complex.I) *
            ((((M : ℝ) * thetaInteger M μ : ℝ) : ℂ)) +
            (-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) := by
              congr 1
              push_cast
              ring
    _ = Complex.exp ((-Complex.I) * ((((M : ℝ) * thetaInteger M μ : ℝ) : ℂ))) *
          Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) :=
            complex_exp_add_of_exp_product _ _
    _ = 1 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) := by rw [hperiod]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) := one_mul _
    _ = integerPhase M μ (⟨0, by omega⟩ : Fin M) := by
          simp [integerPhase, finIndexToZZ, inclusionNNtoZZ_eq_natCast]

private theorem integerPhase_next (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) (m : Fin M) :
    integerPhase M μ m =
      Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
        integerPhase M μ (nextSite m) := by
  by_cases hlast : (m : ℕ) + 1 = M
  · have hidx : finIndexToZZ M m = (M : ℤ) := by
      simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast]
      exact_mod_cast hlast
    have hnext : nextSite m = (⟨0, by omega⟩ : Fin M) :=
      Fin.ext (by rw [nextSite_val_of_last hlast])
    have hperiod : Complex.exp ((-Complex.I) *
        ((((M : ℝ) * thetaInteger M μ : ℝ) : ℂ))) = 1 := by
      simpa [integerPhase, hidx] using integerPhase_last_eq_one M hM μ m hlast
    calc
      integerPhase M μ m = 1 := integerPhase_last_eq_one M hM μ m hlast
      _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
            Complex.exp ((-Complex.I) *
              (((((M : ℝ) + 1) * thetaInteger M μ : ℝ) : ℂ))) := by
            rw [← complex_exp_add_of_exp_product]
            have hz : Complex.I * ((thetaInteger M μ : ℝ) : ℂ) +
                (-Complex.I) * (((((M : ℝ) + 1) * thetaInteger M μ : ℝ) : ℂ)) =
                (-Complex.I) * ((((M : ℝ) * thetaInteger M μ : ℝ) : ℂ)) := by
              push_cast
              ring
            rw [hz, hperiod]
      _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhase M μ (⟨0, by omega⟩ : Fin M) := by
              rw [integerPhase_next_boundary M hM μ]
      _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhase M μ (nextSite m) := by rw [hnext]
  · have hlt : (m : ℕ) + 1 < M := by have := m.isLt; omega
    have hidx := finIndexToZZ_nextSite_of_lt hlt
    calc
      integerPhase M μ m
          = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ) +
              (-Complex.I) *
                (((((finIndexToZZ M (nextSite m) : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
                unfold integerPhase
                congr 1
                rw [hidx]
                push_cast
                ring
      _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhase M μ (nextSite m) :=
              complex_exp_add_of_exp_product _ _

private theorem integerPhase_next_inv (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) (m : Fin M) :
    integerPhase M μ (nextSite m) =
      Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * integerPhase M μ m := by
  by_cases hlast : (m : ℕ) + 1 = M
  · have hnext : nextSite m = (⟨0, by omega⟩ : Fin M) :=
      Fin.ext (by rw [nextSite_val_of_last hlast])
    have hm : m = (⟨M - 1, by omega⟩ : Fin M) := Fin.ext (by simp; omega)
    calc
      integerPhase M μ (nextSite m)
          = integerPhase M μ (⟨0, by omega⟩ : Fin M) := by rw [hnext]
      _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            Complex.exp ((-Complex.I) * ((((0 : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
              simp [integerPhase, finIndexToZZ, inclusionNNtoZZ_eq_natCast]
      _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhase M μ (⟨M - 1, by omega⟩ : Fin M) := by
              rw [integerPhase_zero_boundary_coefficient M hM μ]
      _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhase M μ m :=
              congrArg (fun k : Fin M =>
                Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
                  integerPhase M μ k) hm.symm
  · have hlt : (m : ℕ) + 1 < M := by have := m.isLt; omega
    have hidx := finIndexToZZ_nextSite_of_lt hlt
    calc
      integerPhase M μ (nextSite m)
          = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ) +
              (-Complex.I) *
                (((((finIndexToZZ M m : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
                unfold integerPhase
                congr 1
                rw [hidx]
                push_cast
                ring
      _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhase M μ m :=
              complex_exp_add_of_exp_product _ _

/-- 本文 Step 1 の第三式。前サイトの一項だけが残る。 -/
theorem commutator_H1minus_Z_site (hM : 2 ≤ M) (j : Fin M) :
    ⁅H1minus M, Z j⁆ = (2 : ℂ) • Y (previousSite M hM j) := by
  let p := previousSite M hM j
  have hp : nextSite p = j := nextSite_previousSite hM j
  calc
    ⁅H1minus M, Z j⁆
        = ⁅∑ m : Fin M, lastSign 1 m • (Y m * Z (nextSite m)), Z j⁆ := rfl
    _ = ∑ m : Fin M, lastSign 1 m • ⁅Y m * Z (nextSite m), Z j⁆ :=
          lie_sum_smul_left' _ _ _
    _ = lastSign 1 p • ⁅Y p * Z (nextSite p), Z j⁆ :=
          Finset.sum_eq_single p
            (fun m _ hm => by
              have hne : nextSite m ≠ j := by
                intro he
                apply hm
                exact nextSite_injective hM (he.trans hp.symm)
              rw [lie_YZ_Z_of_ne _ hne, smul_zero])
            (fun h => absurd (Finset.mem_univ p) h)
    _ = (1 : ℂ) • ((2 : ℂ) • Y p) := by
          rw [show lastSign 1 p = 1 by simp [lastSign], hp, lie_YZ_Z_right]
    _ = (2 : ℂ) • Y (previousSite M hM j) := by simp [p]

/-- 本文 Step 1 の第一式。 -/
theorem commutator_H2_integer_Z_site (j : Fin M) :
    ⁅H2 M, Z j⁆ = (-2 : ℂ) • Y j := by
  calc
    ⁅H2 M, Z j⁆ = ⁅∑ a : Fin M, Z a * Y a, Z j⁆ := rfl
    _ = ∑ a : Fin M, ⁅Z a * Y a, Z j⁆ := sum_lie' _ _
    _ = ⁅Z j * Y j, Z j⁆ := Finset.sum_eq_single j
      (fun a _ ha => lie_ZY_Z_of_ne ha) (fun h => absurd (Finset.mem_univ j) h)
    _ = (-2 : ℂ) • Y j := lie_ZY_Z_self j

/-- 本文 Step 1 の第二式。 -/
theorem commutator_H2_integer_Y_site (j : Fin M) :
    ⁅H2 M, Y j⁆ = (2 : ℂ) • Z j := by
  calc
    ⁅H2 M, Y j⁆ = ⁅∑ a : Fin M, Z a * Y a, Y j⁆ := rfl
    _ = ∑ a : Fin M, ⁅Z a * Y a, Y j⁆ := sum_lie' _ _
    _ = ⁅Z j * Y j, Y j⁆ := Finset.sum_eq_single j
      (fun a _ ha => lie_ZY_Y_of_ne ha) (fun h => absurd (Finset.mem_univ j) h)
    _ = (2 : ℂ) • Z j := lie_ZY_Y_self j

/-- 本文 Step 1 の第四式。`nextSite` は境界でサイト一へ戻る。 -/
theorem commutator_H1minus_Y_site (j : Fin M) :
    ⁅H1minus M, Y j⁆ = (-2 : ℂ) • Z (nextSite j) := by
  calc
    ⁅H1minus M, Y j⁆
        = ⁅∑ m : Fin M, lastSign 1 m • (Y m * Z (nextSite m)), Y j⁆ := rfl
    _ = ∑ m : Fin M, lastSign 1 m • ⁅Y m * Z (nextSite m), Y j⁆ :=
          lie_sum_smul_left' _ _ _
    _ = lastSign 1 j • ⁅Y j * Z (nextSite j), Y j⁆ :=
          Finset.sum_eq_single j
            (fun m _ hm => by rw [lie_YZ_Y_of_ne _ hm, smul_zero])
            (fun h => absurd (Finset.mem_univ j) h)
    _ = (1 : ℂ) • ((-2 : ℂ) • Z (nextSite j)) := by
          rw [show lastSign 1 j = 1 by simp [lastSign], lie_YZ_Y_left]
    _ = (-2 : ℂ) • Z (nextSite j) := by rw [one_smul]

/-- 本文 (C): サイトごとの第一式を Fourier 和へ代入する。 -/
theorem commutator_H2_integerHatZ (μ : ℤ) :
    ⁅H2 M, integerHatZ M μ⁆ = (-2 : ℂ) • integerHatY M μ := by
  calc
    ⁅H2 M, integerHatZ M μ⁆
        = ⁅H2 M, ∑ j : Fin M,
            Complex.exp ((-Complex.I) *
              ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j⁆ := rfl
    _ = ∑ j : Fin M,
          Complex.exp ((-Complex.I) *
            ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • ⁅H2 M, Z j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M,
          Complex.exp ((-Complex.I) *
            ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) •
            ((-2 : ℂ) • Y j) := by simp only [commutator_H2_integer_Z_site]
    _ = (-2 : ℂ) • ∑ j : Fin M,
          Complex.exp ((-Complex.I) *
            ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j := by
          rw [Finset.smul_sum]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (-2 : ℂ) • integerHatY M μ := rfl

/-- 本文 (D): サイトごとの第二式を Fourier 和へ代入する。 -/
theorem commutator_H2_integerHatY (μ : ℤ) :
    ⁅H2 M, integerHatY M μ⁆ = (2 : ℂ) • integerHatZ M μ := by
  calc
    ⁅H2 M, integerHatY M μ⁆
        = ⁅H2 M, ∑ j : Fin M,
            Complex.exp ((-Complex.I) *
              ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j⁆ := rfl
    _ = ∑ j : Fin M,
          Complex.exp ((-Complex.I) *
            ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • ⁅H2 M, Y j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M,
          Complex.exp ((-Complex.I) *
            ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) •
            ((2 : ℂ) • Z j) := by simp only [commutator_H2_integer_Y_site]
    _ = (2 : ℂ) • ∑ j : Fin M,
          Complex.exp ((-Complex.I) *
            ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j := by
          rw [Finset.smul_sum]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (2 : ℂ) • integerHatZ M μ := rfl

/-- Step 3 の `l=0` と `l=M` の交換。内部サイトでは `l` がそのままサイト番号となる。 -/
private theorem integer_sum_previous_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ l : Fin M, integerPhaseAt M μ (l : ℕ) • Y (previousSite M hM l)) =
      ∑ k : Fin M, integerPhaseAt M μ ((k : ℕ) + 1) • Y k := by
  let e := (nextSiteEquiv M hM).symm
  refine Fintype.sum_equiv e _ _ (fun l => ?_)
  change integerPhaseAt M μ (l : ℕ) • Y (previousSite M hM l) =
    integerPhaseAt M μ (((previousSite M hM l : Fin M) : ℕ) + 1) •
      Y (previousSite M hM l)
  by_cases hzero : (l : ℕ) = 0
  · have hl : l = (⟨0, by omega⟩ : Fin M) := Fin.ext hzero
    rw [hl]
    have hb := integerPhase_zero_boundary M hM μ
    simpa [integerPhaseAt, integerPhase, previousSite, finIndexToZZ,
      inclusionNNtoZZ_eq_natCast] using hb
  · have hprev : ((previousSite M hM l : Fin M) : ℕ) + 1 = (l : ℕ) := by
      simp only [previousSite, dif_neg hzero]
      omega
    rw [hprev]

/-- Step 4 の `l=M+1` と `l=1` の交換。内部サイトでは `l` がそのままサイト番号となる。 -/
private theorem integer_sum_next_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhaseAt M μ ((j : ℕ) + 2) • Z (nextSite j)) =
      ∑ k : Fin M, integerPhaseAt M μ ((k : ℕ) + 1) • Z k := by
  let e := nextSiteEquiv M hM
  refine Fintype.sum_equiv e _ _ (fun j => ?_)
  change integerPhaseAt M μ ((j : ℕ) + 2) • Z (nextSite j) =
    integerPhaseAt M μ (((nextSite j : Fin M) : ℕ) + 1) • Z (nextSite j)
  by_cases hlast : (j : ℕ) + 1 = M
  · have hnext : nextSite j = (⟨0, by omega⟩ : Fin M) :=
      Fin.ext (by rw [nextSite_val_of_last hlast])
    rw [hnext]
    have hindex : (j : ℕ) + 2 = M + 1 := by omega
    rw [hindex]
    have hb := integerPhase_next_boundary M hM μ
    simpa [integerPhaseAt, integerPhase, finIndexToZZ,
      inclusionNNtoZZ_eq_natCast] using congrArg (fun z : ℂ => z • Z (⟨0, by omega⟩ : Fin M)) hb
  · have hlt : (j : ℕ) + 1 < M := by have := j.isLt; omega
    have hnext := nextSite_val_of_lt hlt
    rw [hnext]

/-- 本文 Step 3: `l=j-1` とし、零サイトを末尾へ移す。 -/
private theorem integer_sum_previous (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhase M μ j • Y (previousSite M hM j)) =
      Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) • integerHatY M μ := by
  calc
    (∑ j : Fin M, integerPhase M μ j • Y (previousSite M hM j))
        = ∑ l : Fin M, integerPhaseAt M μ ((l : ℕ) + 1) •
            Y (previousSite M hM l) := by
              apply Finset.sum_congr rfl
              intro l _
              rw [integerPhase_eq_at]
    _ = ∑ l : Fin M,
          (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhaseAt M μ (l : ℕ)) • Y (previousSite M hM l) := by
          apply Finset.sum_congr rfl
          intro l _
          rw [integerPhaseAt_succ]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ l : Fin M, integerPhaseAt M μ (l : ℕ) • Y (previousSite M hM l) := by
          rw [Finset.smul_sum]
          apply Finset.sum_congr rfl
          intro l _
          rw [mul_smul]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ k : Fin M, integerPhaseAt M μ ((k : ℕ) + 1) • Y k := by
            rw [integer_sum_previous_boundary M hM μ]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
          integerHatY M μ := by
            congr 1
            apply Finset.sum_congr rfl
            intro k _
            rw [← integerPhase_eq_at M μ k]
            rfl

/-- 本文 Step 4: `l=j+1` とし、末尾の次サイトを先頭へ戻す。 -/
private theorem integer_sum_next (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhase M μ j • Z (nextSite j)) =
      Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) • integerHatZ M μ := by
  calc
    (∑ j : Fin M, integerPhase M μ j • Z (nextSite j))
        = ∑ l : Fin M, integerPhaseAt M μ ((l : ℕ) + 1) • Z (nextSite l) := by
              apply Finset.sum_congr rfl
              intro l _
              rw [integerPhase_eq_at]
    _ = ∑ l : Fin M,
          (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhaseAt M μ ((l : ℕ) + 2)) • Z (nextSite l) := by
          apply Finset.sum_congr rfl
          intro l _
          rw [integerPhaseAt_succ_two]
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ l : Fin M, integerPhaseAt M μ ((l : ℕ) + 2) • Z (nextSite l) := by
          rw [Finset.smul_sum]
          apply Finset.sum_congr rfl
          intro l _
          rw [mul_smul]
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ k : Fin M, integerPhaseAt M μ ((k : ℕ) + 1) • Z k := by
            rw [integer_sum_next_boundary M hM μ]
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
          integerHatZ M μ := by
            congr 1
            apply Finset.sum_congr rfl
            intro k _
            rw [← integerPhase_eq_at M μ k]
            rfl

/-- 本文 (A): H₁⁽⁻⁾ と Ẑ の交換子。 -/
theorem commutator_H1minus_integerHatZ (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H1minus M, integerHatZ M μ⁆ =
      (2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) •
        integerHatY M μ := by
  calc
    ⁅H1minus M, integerHatZ M μ⁆
        = ⁅H1minus M, ∑ j : Fin M, integerPhase M μ j • Z j⁆ := rfl
    _ = ∑ j : Fin M, integerPhase M μ j • ⁅H1minus M, Z j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M, integerPhase M μ j •
          ((2 : ℂ) • Y (previousSite M hM j)) := by
          simp only [commutator_H1minus_Z_site hM]
    _ = (2 : ℂ) • ∑ j : Fin M,
          integerPhase M μ j • Y (previousSite M hM j) := by
          rw [Finset.smul_sum]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (2 : ℂ) •
          (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
            integerHatY M μ) := by rw [integer_sum_previous M hM μ]
    _ = (2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) •
          integerHatY M μ := by rw [mul_smul]

/-- 本文 (B): H₁⁽⁻⁾ と Ŷ の交換子。 -/
theorem commutator_H1minus_integerHatY (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H1minus M, integerHatY M μ⁆ =
      (-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) •
        integerHatZ M μ := by
  calc
    ⁅H1minus M, integerHatY M μ⁆
        = ⁅H1minus M, ∑ j : Fin M, integerPhase M μ j • Y j⁆ := rfl
    _ = ∑ j : Fin M, integerPhase M μ j • ⁅H1minus M, Y j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M, integerPhase M μ j • ((-2 : ℂ) • Z (nextSite j)) := by
          simp only [commutator_H1minus_Y_site]
    _ = (-2 : ℂ) • ∑ j : Fin M, integerPhase M μ j • Z (nextSite j) := by
          rw [Finset.smul_sum]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (-2 : ℂ) •
          (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
            integerHatZ M μ) := by rw [integer_sum_next M hM μ]
    _ = (-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) •
          integerHatZ M μ := by rw [mul_smul]

end Ising2D
