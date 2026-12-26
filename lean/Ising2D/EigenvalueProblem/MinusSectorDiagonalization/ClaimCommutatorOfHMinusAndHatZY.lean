/-
本文 `commutator_of_H_minus_and_hat_Z_Y` の具体版。
サイトの交換関係を Fourier 和の各項へ適用する。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConjugateIndexOfHatZY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimIntegerMomentumPhasePeriodicity
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionH1Minus
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCommutatorHCheckZY
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Mathlib.LinearAlgebra.Matrix.Reindex
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimCosSinAndITimesAtNegatedReal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative

namespace Ising2D

variable {M : ℕ}

private theorem finite_sum_smul_tensorPow_nonempty {n : ℕ} (hn : 0 < n) (c : ℂ)
    (X : Fin n → TensorPow M) :
    (∑ j, c • X j) = c • ∑ j, X j := by
  cases n with
  | zero => omega
  | succ r => exact finite_sum_smul_tensorPow c r X

private theorem zero_matrix_sum_fin (M n : ℕ) :
    ∑ _j : Fin n, (0 : TensorPow M) = 0 := by
  cases n with
  | zero => simp only [Finset.univ_eq_empty, Finset.sum_empty]
  | succ r =>
    let e : Conf M ≃ Fin (2 ^ M) := finFunctionFinEquiv
    let R : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ ≃+ TensorPow M :=
      Matrix.reindexAddEquiv ℂ e.symm e.symm
    calc
      ∑ _j : Fin (r + 1), (0 : TensorPow M)
          = ∑ _j : Fin (r + 1), R (0 : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ) := by
            simp only [R.map_zero]
      _ = R (∑ _j : Fin (r + 1), (0 : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ)) := by
            rw [map_sum R]
      _ = R 0 := by rw [finite_sum_of_zero_matrices (m := 2 ^ M) (n := 2 ^ M) r]
      _ = 0 := R.map_zero

private theorem zero_matrix_sum_finset {n : ℕ} (s : Finset (Fin n)) :
    ∑ j ∈ s, (0 : TensorPow M) = 0 := by
  let e := Fintype.equivFin {j // j ∈ s}
  calc
    ∑ j ∈ s, (0 : TensorPow M)
        = ∑ j : {j // j ∈ s}, (0 : TensorPow M) := by
            rw [← Finset.sum_attach, Finset.attach_eq_univ]
    _ = ∑ j : Fin (Fintype.card {j // j ∈ s}), (0 : TensorPow M) :=
          (e.symm.sum_comp (fun _ => (0 : TensorPow M))).symm
    _ = 0 := zero_matrix_sum_fin M _

private theorem sum_eq_single_with_right_zero {n : ℕ} (f : Fin n → TensorPow M) (p : Fin n)
    (h : ∀ m, m ≠ p → f m = 0) :
    (∑ m, f m) = f p := by
  calc
    (∑ m, f m) = f p + ∑ m ∈ Finset.univ.erase p, f m :=
      (Finset.add_sum_erase Finset.univ f (Finset.mem_univ p)).symm
    _ = f p + ∑ m ∈ Finset.univ.erase p, (0 : TensorPow M) := by
      congr 1
      apply Finset.sum_congr rfl
      intro m hm
      exact h m (Finset.mem_erase.mp hm).1
    _ = f p + 0 := by rw [zero_matrix_sum_finset]
    _ = f p := matrix_add_zero_matrix_tensorPow _

private theorem commutator_add_left (A B C : TensorPow M) :
    ⁅A + B, C⁆ = ⁅A, C⁆ + ⁅B, C⁆ :=
  calc
    ⁅A + B, C⁆ = (A + B) * C - C * (A + B) := Ring.lie_def _ _
    _ = (A * C + B * C) - C * (A + B) := by rw [add_mul_matrix_tensorPow]
    _ = (A * C + B * C) - (C * A + C * B) := by rw [mul_add_matrix_tensorPow]
    _ = (A * C + B * C) + -(C * A + C * B) := sub_eq_add_neg_tensorPow _ _
    _ = (A * C + B * C) + (-(C * A) + -(C * B)) := by rw [neg_add_tensorPow]
    _ = (A * C + -(C * A)) + (B * C + -(C * B)) := by
      ext i j
      simp only [Matrix.add_apply, Matrix.neg_apply]
      calc
        ((A * C) i j + (B * C) i j) + (-((C * A) i j) + -((C * B) i j))
            = (A * C) i j + ((B * C) i j + (-((C * A) i j) + -((C * B) i j))) :=
              complex_numbers_form_a_field_add_assoc _ _ _
        _ = (A * C) i j + (((B * C) i j + -((C * A) i j)) + -((C * B) i j)) := by
              congr 1
              exact (complex_numbers_form_a_field_add_assoc _ _ _).symm
        _ = (A * C) i j + ((-((C * A) i j) + (B * C) i j) + -((C * B) i j)) := by
              rw [complex_numbers_form_a_field_add_comm ((B * C) i j) (-((C * A) i j))]
        _ = (A * C) i j + (-((C * A) i j) + ((B * C) i j + -((C * B) i j))) := by
              rw [complex_numbers_form_a_field_add_assoc]
        _ = ((A * C) i j + -((C * A) i j)) + ((B * C) i j + -((C * B) i j)) :=
              (complex_numbers_form_a_field_add_assoc _ _ _).symm
    _ = (A * C - C * A) + (B * C - C * B) := by
      rw [sub_eq_add_neg_tensorPow, sub_eq_add_neg_tensorPow]
    _ = ⁅A, C⁆ + ⁅B, C⁆ := by rw [Ring.lie_def, Ring.lie_def]

private theorem commutator_sum_left {ι : Type*} [DecidableEq ι]
    (s : Finset ι) (f : ι → TensorPow M) (C : TensorPow M) (hs : s.Nonempty) :
    ⁅s.sum f, C⁆ = s.sum (fun i => ⁅f i, C⁆) := by
  induction s using Finset.induction_on with
  | empty => exact (Finset.not_nonempty_empty hs).elim
  | @insert i s hi ih =>
      by_cases hsempty : s = ∅
      · subst s
        simp only [Finset.insert_empty, Finset.sum_singleton]
      · simp only [Finset.sum_insert hi, commutator_add_left,
          ih (Finset.nonempty_iff_ne_empty.mpr hsempty)]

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

/-- 位相の指数積の準備: `exp((-i)(x+y)_ℂ) = exp((-i)x_ℂ) exp((-i)y_ℂ)`（`x, y ∈ ℝ`）。 -/
private theorem exp_neg_I_real_add (x y : ℝ) :
    Complex.exp ((-Complex.I) * ((x + y : ℝ) : ℂ)) =
      Complex.exp ((-Complex.I) * (x : ℂ)) * Complex.exp ((-Complex.I) * (y : ℂ)) := by
  calc
    Complex.exp ((-Complex.I) * ((x + y : ℝ) : ℂ))
        = Complex.exp ((-Complex.I) * ((x : ℂ) + (y : ℂ))) := by rw [real_inclusion_add]
          -- `real_inclusion_preserves_sum`
    _ = Complex.exp ((-Complex.I) * (x : ℂ) + (-Complex.I) * (y : ℂ)) := by
          rw [complex_numbers_form_a_field_mul_add]
    _ = Complex.exp ((-Complex.I) * (x : ℂ)) * Complex.exp ((-Complex.I) * (y : ℂ)) :=
          complex_exp_add_of_exp_product _ _

/-- 位相の指数積の準備: `exp((-i)(-x)_ℂ) = exp(i x_ℂ)`（`x ∈ ℝ`）。 -/
private theorem exp_neg_I_real_neg (x : ℝ) :
    Complex.exp ((-Complex.I) * ((-x : ℝ) : ℂ)) = Complex.exp (Complex.I * (x : ℂ)) := by
  calc
    Complex.exp ((-Complex.I) * ((-x : ℝ) : ℂ))
        = Complex.exp (-(Complex.I * ((-x : ℝ) : ℂ))) := by rw [neg_I_mul_eq_neg_of_I_mul]
          -- `negative_i_times_complex_is_negation_of_i_times`
    _ = Complex.exp (Complex.I * (x : ℂ)) := by rw [neg_I_mul_real_neg_eq_I_mul]
          -- `negation_of_i_times_negated_real_is_i_times`

/-- 位相の指数積の準備: `(l+1)_ℝ θ = θ + l_ℝ θ`（`l ∈ ℤ`）。 -/
private theorem intCast_succ_mul (l : ℤ) (θ : ℝ) :
    ((l + 1 : ℤ) : ℝ) * θ = θ + (l : ℝ) * θ := by
  calc
    ((l + 1 : ℤ) : ℝ) * θ
        = ((l : ℝ) + ((1 : ℤ) : ℝ)) * θ := by rw [inclusion_zz_to_rr_preserves_sum]
    _ = ((l : ℝ) + 1) * θ := by rw [inclusion_zz_to_rr_of_one_intCast]
    _ = (l : ℝ) * θ + θ := by rw [add_mul, one_mul]
    _ = θ + (l : ℝ) * θ := add_comm _ _

/-- 位相の指数積の準備: `(l-1)_ℝ θ = -θ + l_ℝ θ`（`l ∈ ℤ`）。 -/
private theorem intCast_pred_mul (l : ℤ) (θ : ℝ) :
    ((l - 1 : ℤ) : ℝ) * θ = -θ + (l : ℝ) * θ := by
  calc
    ((l - 1 : ℤ) : ℝ) * θ
        = -θ + (θ + ((l - 1 : ℤ) : ℝ) * θ) := (neg_add_cancel_left _ _).symm
    _ = -θ + ((l - 1 + 1 : ℤ) : ℝ) * θ := by rw [intCast_succ_mul (l - 1) θ]
    _ = -θ + (l : ℝ) * θ := by rw [Int.sub_add_cancel]

/-- 本文の位相 `exp(-ilθ_μ)`（`l ∈ ℤ`）。`1 ≤ l ≤ M` のほか、`l = 0` と `l = M+1` も読む。 -/
private noncomputable def integerPhaseAt (M : ℕ) (μ l : ℤ) : ℂ :=
  Complex.exp ((-Complex.I) * ((((l : ℝ) * thetaInteger M μ : ℝ) : ℂ)))

/-- サイト `j` の位相 `exp(-ijθ_μ)`。 -/
private noncomputable def integerPhase (M : ℕ) (μ : ℤ) (j : Fin M) : ℂ :=
  integerPhaseAt M μ (finIndexToZZ M j)

private theorem finIndexToZZ_eq_val_add_one (j : Fin M) : finIndexToZZ M j = (j : ℤ) + 1 := by
  rw [finIndexToZZ, inclusionNNtoZZ_eq_natCast]

/-- 指数積 `exp(-i(l+1)θ) = exp(-iθ) exp(-ilθ)`。 -/
private theorem integerPhaseAt_succ (M : ℕ) (μ l : ℤ) :
    integerPhaseAt M μ (l + 1) =
      Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * integerPhaseAt M μ l := by
  unfold integerPhaseAt
  rw [intCast_succ_mul, exp_neg_I_real_add]

/-- 指数積 `exp(-i(l-1)θ) = exp(iθ) exp(-ilθ)`。 -/
private theorem integerPhaseAt_pred (M : ℕ) (μ l : ℤ) :
    integerPhaseAt M μ (l - 1) =
      Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * integerPhaseAt M μ l := by
  unfold integerPhaseAt
  rw [intCast_pred_mul, exp_neg_I_real_add, exp_neg_I_real_neg]

/-- 本文の `exp(-iMθ) = 1`（`integer_momentum_phase_periodicity`）。 -/
private theorem integerPhaseAt_last (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    integerPhaseAt M μ (inclusionNNtoZZ M) = 1 := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  exact integerMomentum_phase_periodicity r μ

/-- 本文 Step 3 の境界の鎖のうち係数の三行: `exp(-i·0·θ) = 1`。 -/
private theorem integerPhaseAt_zero (M : ℕ) (μ : ℤ) : integerPhaseAt M μ 0 = 1 := by
  calc
    integerPhaseAt M μ 0
        = Complex.exp ((-Complex.I) * ((((0 : ℝ) * thetaInteger M μ : ℝ) : ℂ))) := by
            rw [integerPhaseAt, inclusion_zz_to_rr_zero_intCast]
    _ = Complex.exp ((-Complex.I) * 0) := by
            rw [real_zero_times_is_zero]
            rfl
    _ = Complex.exp 0 := by rw [complex_times_zero_is_zero]
    _ = 1 := complex_scalar_exp_zero

/-- 本文 Step 3 の境界の二項: `l = 0` の項は `l = M` の項に等しい。 -/
private theorem integerPhase_zero_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    integerPhaseAt M μ 0 • Y (previousSite M hM ⟨0, by omega⟩) =
      integerPhaseAt M μ (inclusionNNtoZZ M) • Y (⟨M - 1, by omega⟩ : Fin M) := by
  have hprev : previousSite M hM (⟨0, by omega⟩ : Fin M) = ⟨M - 1, by omega⟩ := by
    simp only [previousSite, dif_pos]
  calc
    integerPhaseAt M μ 0 • Y (previousSite M hM ⟨0, by omega⟩)
        = (1 : ℂ) • Y (previousSite M hM ⟨0, by omega⟩) := by rw [integerPhaseAt_zero]
    _ = (1 : ℂ) • Y (⟨M - 1, by omega⟩ : Fin M) := by rw [hprev]
    _ = integerPhaseAt M μ (inclusionNNtoZZ M) • Y (⟨M - 1, by omega⟩ : Fin M) := by
          rw [integerPhaseAt_last M hM μ]

/-- 本文 Step 4 の境界の二項の係数: `exp(-i(M+1)θ) = exp(-i·1·θ)`。 -/
private theorem integerPhase_next_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    integerPhaseAt M μ (inclusionNNtoZZ M + 1) = integerPhaseAt M μ 1 := by
  calc
    integerPhaseAt M μ (inclusionNNtoZZ M + 1)
        = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhaseAt M μ (inclusionNNtoZZ M) := integerPhaseAt_succ M μ _
    _ = integerPhaseAt M μ (inclusionNNtoZZ M) *
          Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) :=
            complex_numbers_form_a_field_mul_comm _ _
    _ = 1 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) := by
          rw [integerPhaseAt_last M hM μ]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) :=
          complex_numbers_form_a_field_one_mul _
    _ = integerPhaseAt M μ 1 := by
          rw [integerPhaseAt, inclusion_zz_to_rr_of_one_intCast, one_mul]

/-- 本文 Step 1 の第三式。前サイトの一項だけが残る。 -/
theorem commutator_H1minus_Z_site (hM : 2 ≤ M) (j : Fin M) :
    ⁅H1minus M, Z j⁆ = (2 : ℂ) • Y (previousSite M hM j) := by
  cases M with
  | zero => omega
  | succ m =>
    cases m with
    | zero => omega
    | succ r =>
      have hnext (k : Fin (r + 1)) :
          nextSite (Fin.castSucc k : Fin (r + 2)) = Fin.succ k := by
        apply Fin.ext
        rw [nextSite_val_of_lt (by simp; omega)]
        simp
      have hboundary : nextSite (Fin.last (r + 1) : Fin (r + 2)) = 0 := by
        apply Fin.ext
        rw [nextSite_val_of_last (by simp)]
        rfl
      by_cases hj : j = 0
      · subst j
        have hprev : previousSite (r + 2) hM (0 : Fin (r + 2)) = Fin.last (r + 1) := by
          apply Fin.ext
          simp [previousSite]
        calc
          ⁅H1minus (r + 2), Z (0 : Fin (r + 2))⁆
              = ⁅(∑ k : Fin (r + 1), Y (Fin.castSucc k) * Z (Fin.succ k)) +
                    Y (Fin.last (r + 1)) * Z 0, Z 0⁆ := by rw [H1minus_eq_add r]
          _ = (∑ k : Fin (r + 1), ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Z 0⁆) +
                ⁅Y (Fin.last (r + 1)) * Z 0, Z 0⁆ := by
                  rw [commutator_add_left, commutator_sum_left _ _ _ ⟨0, Finset.mem_univ 0⟩]
          _ = (∑ _k : Fin (r + 1), (0 : TensorPow (r + 2))) +
                ⁅Y (Fin.last (r + 1)) * Z 0, Z 0⁆ := by
                congr 1
                apply Finset.sum_congr rfl
                intro k _
                rw [← hnext k]
                exact lie_YZ_Z_of_ne _ (by rw [hnext]; exact Fin.succ_ne_zero k)
          _ = (0 : TensorPow (r + 2)) + ⁅Y (Fin.last (r + 1)) * Z 0, Z 0⁆ := by
                rw [zero_matrix_sum_fin]
          _ = ⁅Y (Fin.last (r + 1)) * Z 0, Z 0⁆ := zero_matrix_plus_matrix_tensorPow _
          _ = (2 : ℂ) • Y (Fin.last (r + 1)) := by
                rw [← hboundary, lie_YZ_Z_right]
          _ = (2 : ℂ) • Y (previousSite (r + 2) hM 0) := by rw [hprev]
      · let k : Fin (r + 1) := ⟨j.val - 1, by have := j.isLt; omega⟩
        have hjval : (j : ℕ) ≠ 0 := by
          intro h
          apply hj
          exact Fin.ext h
        have hcast : (Fin.castSucc k : Fin (r + 2)) = previousSite (r + 2) hM j := by
          apply Fin.ext
          simp only [k, Fin.val_castSucc, previousSite, dif_neg hjval, Fin.val_mk]
        have hsucc : Fin.succ k = j := by
          apply Fin.ext
          simp only [k, Fin.val_succ]
          have hjpos : 0 < (j : ℕ) := Nat.pos_of_ne_zero hjval
          omega
        have hboundary_zero : ⁅Y (Fin.last (r + 1)) * Z 0, Z j⁆ = 0 := by
          rw [← hboundary]
          exact lie_YZ_Z_of_ne _ (by rw [hboundary]; exact Ne.symm hj)
        have hsingle :
            (∑ t : Fin (r + 1), ⁅Y (Fin.castSucc t) * Z (Fin.succ t), Z j⁆) =
              ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Z j⁆ := by
          apply sum_eq_single_with_right_zero
          intro t ht
          rw [← hnext t]
          apply lie_YZ_Z_of_ne
          rw [hnext]
          intro he
          apply ht
          apply Fin.ext
          have hv := congrArg Fin.val (he.trans hsucc.symm)
          simp at hv
          omega
        calc
          ⁅H1minus (r + 2), Z j⁆
              = ⁅(∑ t : Fin (r + 1), Y (Fin.castSucc t) * Z (Fin.succ t)) +
                    Y (Fin.last (r + 1)) * Z 0, Z j⁆ := by rw [H1minus_eq_add r]
          _ = (∑ t : Fin (r + 1), ⁅Y (Fin.castSucc t) * Z (Fin.succ t), Z j⁆) +
                ⁅Y (Fin.last (r + 1)) * Z 0, Z j⁆ := by
                  rw [commutator_add_left, commutator_sum_left _ _ _ ⟨0, Finset.mem_univ 0⟩]
          _ = ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Z j⁆ + 0 := by
                rw [hsingle, hboundary_zero]
          _ = ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Z j⁆ := matrix_add_zero_matrix_tensorPow _
          _ = (2 : ℂ) • Y (Fin.castSucc k) := by
                calc
                  ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Z j⁆
                      = ⁅Y (Fin.castSucc k) * Z (nextSite (Fin.castSucc k)),
                          Z (nextSite (Fin.castSucc k))⁆ := by rw [hnext, hsucc]
                  _ = (2 : ℂ) • Y (Fin.castSucc k) := lie_YZ_Z_right _ _
          _ = (2 : ℂ) • Y (previousSite (r + 2) hM j) := by rw [hcast]

/-- 本文 Step 1 の第一式。 -/
theorem commutator_H2_integer_Z_site (j : Fin M) :
    ⁅H2 M, Z j⁆ = (-2 : ℂ) • Y j := by
  calc
    ⁅H2 M, Z j⁆ = ⁅∑ a : Fin M, Z a * Y a, Z j⁆ := rfl
    _ = ∑ a : Fin M, ⁅Z a * Y a, Z j⁆ :=
      commutator_sum_left Finset.univ (fun a => Z a * Y a) (Z j) ⟨j, Finset.mem_univ j⟩
    _ = ⁅Z j * Y j, Z j⁆ := by
      exact sum_eq_single_with_right_zero _ j (fun a ha => lie_ZY_Z_of_ne ha)
    _ = (-2 : ℂ) • Y j := lie_ZY_Z_self j

/-- 本文 Step 1 の第二式。 -/
theorem commutator_H2_integer_Y_site (j : Fin M) :
    ⁅H2 M, Y j⁆ = (2 : ℂ) • Z j := by
  calc
    ⁅H2 M, Y j⁆ = ⁅∑ a : Fin M, Z a * Y a, Y j⁆ := rfl
    _ = ∑ a : Fin M, ⁅Z a * Y a, Y j⁆ :=
      commutator_sum_left Finset.univ (fun a => Z a * Y a) (Y j) ⟨j, Finset.mem_univ j⟩
    _ = ⁅Z j * Y j, Y j⁆ := by
      exact sum_eq_single_with_right_zero _ j (fun a ha => lie_ZY_Y_of_ne ha)
    _ = (2 : ℂ) • Z j := lie_ZY_Y_self j

/-- 本文 Step 1 の第四式。`nextSite` は境界でサイト一へ戻る。 -/
theorem commutator_H1minus_Y_site (hM : 2 ≤ M) (j : Fin M) :
    ⁅H1minus M, Y j⁆ = (-2 : ℂ) • Z (nextSite j) := by
  cases M with
  | zero => omega
  | succ m =>
    cases m with
    | zero => omega
    | succ r =>
      have hnext (k : Fin (r + 1)) :
          nextSite (Fin.castSucc k : Fin (r + 2)) = Fin.succ k := by
        apply Fin.ext
        rw [nextSite_val_of_lt (by simp; omega)]
        simp
      have hboundary : nextSite (Fin.last (r + 1) : Fin (r + 2)) = 0 := by
        apply Fin.ext
        rw [nextSite_val_of_last (by simp)]
        rfl
      by_cases hj : j = Fin.last (r + 1)
      · subst j
        have hzero (k : Fin (r + 1)) :
            ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y (Fin.last (r + 1))⁆ = 0 :=
          lie_YZ_Y_of_ne _ (by apply Fin.ne_of_lt; simp)
        calc
          ⁅H1minus (r + 2), Y (Fin.last (r + 1))⁆
              = ⁅(∑ k : Fin (r + 1), Y (Fin.castSucc k) * Z (Fin.succ k)) +
                    Y (Fin.last (r + 1)) * Z 0, Y (Fin.last (r + 1))⁆ := by rw [H1minus_eq_add r]
          _ = (∑ k : Fin (r + 1), ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y (Fin.last (r + 1))⁆) +
                ⁅Y (Fin.last (r + 1)) * Z 0, Y (Fin.last (r + 1))⁆ := by
                  rw [commutator_add_left, commutator_sum_left _ _ _ ⟨0, Finset.mem_univ 0⟩]
          _ = (∑ _k : Fin (r + 1), (0 : TensorPow (r + 2))) +
                ⁅Y (Fin.last (r + 1)) * Z 0, Y (Fin.last (r + 1))⁆ := by
                congr 1
                exact Finset.sum_congr rfl fun k _ => hzero k
          _ = (0 : TensorPow (r + 2)) + ⁅Y (Fin.last (r + 1)) * Z 0, Y (Fin.last (r + 1))⁆ := by
                rw [zero_matrix_sum_fin]
          _ = ⁅Y (Fin.last (r + 1)) * Z 0, Y (Fin.last (r + 1))⁆ := zero_matrix_plus_matrix_tensorPow _
          _ = (-2 : ℂ) • Z 0 := by rw [← hboundary, lie_YZ_Y_left]
          _ = (-2 : ℂ) • Z (nextSite (Fin.last (r + 1))) := by rw [hboundary]
      · have hjval : j.val < r + 1 := by
          have hlt := j.isLt
          have hneq : j.val ≠ r + 1 := by
            intro he
            apply hj
            apply Fin.ext
            simpa using he
          omega
        let k : Fin (r + 1) := ⟨j.val, hjval⟩
        have hcast : (Fin.castSucc k : Fin (r + 2)) = j := Fin.ext rfl
        have hboundary_zero : ⁅Y (Fin.last (r + 1)) * Z 0, Y j⁆ = 0 :=
          lie_YZ_Y_of_ne _ (Ne.symm hj)
        have hsingle :
            (∑ t : Fin (r + 1), ⁅Y (Fin.castSucc t) * Z (Fin.succ t), Y j⁆) =
              ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y j⁆ := by
          apply sum_eq_single_with_right_zero
          intro t ht
          apply lie_YZ_Y_of_ne
          intro he
          apply ht
          apply Fin.ext
          have hv := congrArg Fin.val (he.trans hcast.symm)
          simpa using hv
        calc
          ⁅H1minus (r + 2), Y j⁆
              = ⁅(∑ t : Fin (r + 1), Y (Fin.castSucc t) * Z (Fin.succ t)) +
                    Y (Fin.last (r + 1)) * Z 0, Y j⁆ := by rw [H1minus_eq_add r]
          _ = (∑ t : Fin (r + 1), ⁅Y (Fin.castSucc t) * Z (Fin.succ t), Y j⁆) +
                ⁅Y (Fin.last (r + 1)) * Z 0, Y j⁆ := by
                  rw [commutator_add_left, commutator_sum_left _ _ _ ⟨0, Finset.mem_univ 0⟩]
          _ = ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y j⁆ + 0 := by
                rw [hsingle, hboundary_zero]
          _ = ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y j⁆ := matrix_add_zero_matrix_tensorPow _
          _ = (-2 : ℂ) • Z (Fin.succ k) := by
                calc
                  ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y j⁆
                      = ⁅Y (Fin.castSucc k) * Z (Fin.succ k), Y (Fin.castSucc k)⁆ := by rw [hcast]
                  _ = (-2 : ℂ) • Z (Fin.succ k) := lie_YZ_Y_left _ _
          _ = (-2 : ℂ) • Z (nextSite j) := by rw [← hnext k, hcast]

/-- 本文 (C): サイトごとの第一式を Fourier 和へ代入する。 -/
theorem commutator_H2_integerHatZ (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H2 M, integerHatZ M μ⁆ = (-2 : ℂ) • integerHatY M μ := by
  haveI : Nonempty (Fin M) := ⟨firstSite M (by omega)⟩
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
          rw [← finite_sum_smul_tensorPow_nonempty (by omega : 0 < M)]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (-2 : ℂ) • integerHatY M μ := rfl

/-- 本文 (D): サイトごとの第二式を Fourier 和へ代入する。 -/
theorem commutator_H2_integerHatY (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H2 M, integerHatY M μ⁆ = (2 : ℂ) • integerHatZ M μ := by
  haveI : Nonempty (Fin M) := ⟨firstSite M (by omega)⟩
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
          rw [← finite_sum_smul_tensorPow_nonempty (by omega : 0 < M)]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (2 : ℂ) • integerHatZ M μ := rfl

/-- Step 3 の `l=0` と `l=M` の交換。内部サイトでは `l` がそのままサイト番号となる。 -/
private theorem integer_sum_previous_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhaseAt M μ (finIndexToZZ M j - 1) • Y (previousSite M hM j)) =
      ∑ k : Fin M, integerPhase M μ k • Y k := by
  refine Fintype.sum_equiv (nextSiteEquiv M hM).symm _ _ (fun j => ?_)
  change integerPhaseAt M μ (finIndexToZZ M j - 1) • Y (previousSite M hM j) =
    integerPhaseAt M μ (finIndexToZZ M (previousSite M hM j)) • Y (previousSite M hM j)
  by_cases hzero : (j : ℕ) = 0
  · have hj : j = (⟨0, by omega⟩ : Fin M) := Fin.ext hzero
    rw [hj]
    have hprev : previousSite M hM (⟨0, by omega⟩ : Fin M) = ⟨M - 1, by omega⟩ := by
      simp only [previousSite, dif_pos]
    have hfirst : finIndexToZZ M (⟨0, by omega⟩ : Fin M) - 1 = 0 := by
      rw [finIndexToZZ_eq_val_add_one]; rfl
    have hlast : finIndexToZZ M (⟨M - 1, by omega⟩ : Fin M) = inclusionNNtoZZ M := by
      rw [finIndexToZZ_eq_val_add_one, inclusionNNtoZZ_eq_natCast]
      dsimp only
      omega
    rw [hfirst, integerPhase_zero_boundary M hM μ, hprev, hlast]
  · have hindex : finIndexToZZ M (previousSite M hM j) = finIndexToZZ M j - 1 := by
      rw [finIndexToZZ_eq_val_add_one, finIndexToZZ_eq_val_add_one]
      simp only [previousSite, dif_neg hzero]
      omega
    rw [hindex]

/-- Step 4 の `l=M+1` と `l=1` の交換。内部サイトでは `l` がそのままサイト番号となる。 -/
private theorem integer_sum_next_boundary (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhaseAt M μ (finIndexToZZ M j + 1) • Z (nextSite j)) =
      ∑ k : Fin M, integerPhase M μ k • Z k := by
  refine Fintype.sum_equiv (nextSiteEquiv M hM) _ _ (fun j => ?_)
  change integerPhaseAt M μ (finIndexToZZ M j + 1) • Z (nextSite j) =
    integerPhaseAt M μ (finIndexToZZ M (nextSite j)) • Z (nextSite j)
  by_cases hlast : (j : ℕ) + 1 = M
  · have hindex : finIndexToZZ M j = inclusionNNtoZZ M := by
      rw [finIndexToZZ_eq_val_add_one, inclusionNNtoZZ_eq_natCast]
      omega
    have hfirst : finIndexToZZ M (nextSite j) = 1 := by
      rw [finIndexToZZ_eq_val_add_one, nextSite_val_of_last hlast]; rfl
    rw [hindex, hfirst, integerPhase_next_boundary M hM μ]
  · have hlt : (j : ℕ) + 1 < M := by have := j.isLt; omega
    have hindex : finIndexToZZ M (nextSite j) = finIndexToZZ M j + 1 := by
      rw [finIndexToZZ_eq_val_add_one, finIndexToZZ_eq_val_add_one, nextSite_val_of_lt hlt]
      omega
    rw [hindex]

/-- 本文 Step 3: `l=j-1` とし、零サイトを末尾へ移す。 -/
private theorem integer_sum_previous (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhase M μ j • Y (previousSite M hM j)) =
      Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) • integerHatY M μ := by
  calc
    (∑ j : Fin M, integerPhase M μ j • Y (previousSite M hM j))
        = ∑ j : Fin M, integerPhaseAt M μ (finIndexToZZ M j - 1 + 1) •
            Y (previousSite M hM j) := by
              simp only [integerPhase, Int.sub_add_cancel]
    _ = ∑ j : Fin M,
          (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhaseAt M μ (finIndexToZZ M j - 1)) • Y (previousSite M hM j) := by
          simp only [integerPhaseAt_succ]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ j : Fin M, integerPhaseAt M μ (finIndexToZZ M j - 1) • Y (previousSite M hM j) := by
          rw [← finite_sum_smul_tensorPow_nonempty (by omega : 0 < M)]
          exact Finset.sum_congr rfl fun j _ =>
            (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ k : Fin M, integerPhase M μ k • Y k := by
            rw [integer_sum_previous_boundary M hM μ]
    _ = Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
          integerHatY M μ := rfl

/-- 本文 Step 4: `l=j+1` とし、末尾の次サイトを先頭へ戻す。 -/
private theorem integer_sum_next (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    (∑ j : Fin M, integerPhase M μ j • Z (nextSite j)) =
      Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) • integerHatZ M μ := by
  calc
    (∑ j : Fin M, integerPhase M μ j • Z (nextSite j))
        = ∑ j : Fin M, integerPhaseAt M μ (finIndexToZZ M j + 1 - 1) • Z (nextSite j) := by
              simp only [integerPhase, Int.add_sub_cancel]
    _ = ∑ j : Fin M,
          (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) *
            integerPhaseAt M μ (finIndexToZZ M j + 1)) • Z (nextSite j) := by
          simp only [integerPhaseAt_pred]
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ j : Fin M, integerPhaseAt M μ (finIndexToZZ M j + 1) • Z (nextSite j) := by
          rw [← finite_sum_smul_tensorPow_nonempty (by omega : 0 < M)]
          exact Finset.sum_congr rfl fun j _ =>
            (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
          ∑ k : Fin M, integerPhase M μ k • Z k := by
            rw [integer_sum_next_boundary M hM μ]
    _ = Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
          integerHatZ M μ := rfl

/-- 本文 (A): H₁⁽⁻⁾ と Ẑ の交換子。 -/
theorem commutator_H1minus_integerHatZ (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H1minus M, integerHatZ M μ⁆ =
      (2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) •
        integerHatY M μ := by
  haveI : Nonempty (Fin M) := ⟨firstSite M (by omega)⟩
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
          rw [← finite_sum_smul_tensorPow_nonempty (by omega : 0 < M)]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (2 : ℂ) •
          (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) •
            integerHatY M μ) := by rw [integer_sum_previous M hM μ]
    _ = (2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) •
          integerHatY M μ := scalar_multiple_is_associative_tensorPow _ _ _

/-- 本文 (B): H₁⁽⁻⁾ と Ŷ の交換子。 -/
theorem commutator_H1minus_integerHatY (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    ⁅H1minus M, integerHatY M μ⁆ =
      (-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) •
        integerHatZ M μ := by
  haveI : Nonempty (Fin M) := ⟨firstSite M (by omega)⟩
  calc
    ⁅H1minus M, integerHatY M μ⁆
        = ⁅H1minus M, ∑ j : Fin M, integerPhase M μ j • Y j⁆ := rfl
    _ = ∑ j : Fin M, integerPhase M μ j • ⁅H1minus M, Y j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M, integerPhase M μ j • ((-2 : ℂ) • Z (nextSite j)) := by
          simp only [commutator_H1minus_Y_site hM]
    _ = (-2 : ℂ) • ∑ j : Fin M, integerPhase M μ j • Z (nextSite j) := by
          rw [← finite_sum_smul_tensorPow_nonempty (by omega : 0 < M)]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (-2 : ℂ) •
          (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) •
            integerHatZ M μ) := by rw [integer_sum_next M hM μ]
    _ = (-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) •
          integerHatZ M μ := scalar_multiple_is_associative_tensorPow _ _ _

end Ising2D
