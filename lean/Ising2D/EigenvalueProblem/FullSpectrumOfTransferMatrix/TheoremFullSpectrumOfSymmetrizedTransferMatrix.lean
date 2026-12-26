import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimEigenprojectorOfW
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimBinaryWordsFormAFiniteList
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimSectorWeightCounts
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimIdempotentWithTraceOneHasNonzeroFixedColumn
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNonzeroKernelIffDetZeroTwoByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfRealNumber

namespace Ising2D

open Matrix

private theorem eigenvalue_of_rank_one_projector {M : ℕ} (hM : 1 ≤ M)
    (W Q : TensorPow M) (mu : ℂ) (hQQ : Q * Q = Q)
    (htrace : Q.trace = 1) (hWQ : W * Q = mu • Q) : IsEigenvalue W mu := by
  obtain ⟨k, hq0, hQq⟩ :=
    idempotent_with_trace_one_has_nonzero_fixed_column hM Q hQQ htrace
  let q : Conf M → ℂ := fun i => Q i k
  have hWq : W *ᵥ q = mu • q := by
    calc
      W *ᵥ q = W *ᵥ (Q *ᵥ q) := by rw [hQq]
      _ = (W * Q) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
      _ = (mu • Q) *ᵥ q := by rw [hWQ]
      _ = mu • (Q *ᵥ q) := smul_mulVec_tensorPow _ _ _
      _ = mu • q := by rw [hQq]
  exact ⟨q, hq0, hWq⟩

/-- **本文 `full_spectrum_of_symmetrized_transfer_matrix`**。 -/
theorem full_spectrum_of_symmetrized_transfer_matrix (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam ↔
      (∃ ε : Fin (r + 2) → Fin 2,
        plusSectorWeight (checkFermiOf Fminus.P (by omega : r + 2 ≠ 0))
            (CheckFermi.finsetOfWord ε) = 1 ∧
        lam = ((checkLambda
          ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
          (checkGam Fminus.P (r + 2))
          (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) ∨
      (∃ ε : Fin (r + 2) → Fin 2,
        minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) = 1 ∧
        lam = ((Fminus.minusLambda Fminus.P.K2
          (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let D := vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0) (by omega)
  let W := physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2
  let checkMu (ε : Fin (r + 2) → Fin 2) : ℂ :=
    ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)
  let hatMu (ε : Fin (r + 2) → Fin 2) : ℂ :=
    ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
  change IsEigenvalue W lam ↔
    (∃ ε, plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) = 1 ∧ lam = checkMu ε) ∨
    (∃ ε, minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) = 1 ∧ lam = hatMu ε)
  constructor
  · rintro ⟨x, hx0, hx⟩
    have himage : x ∈ Set.range
        (fun y : Conf (r + 2) → ℂ => eigenprojectorOfW r Fminus lam *ᵥ y) := by
      rw [← eigenspace_of_W_is_image_of_eigenprojector r Fminus lam]
      exact hx
    obtain ⟨y, hy⟩ := himage
    have hfix : x = eigenprojectorOfW r Fminus lam *ᵥ y := hy.symm
    by_contra hnone
    push_neg at hnone
    have hp (ε : Fin (r + 2) → Fin 2) :
        (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
          indicatorComplexValue lam (checkMu ε)) = 0 := by
      rcases Fplus.eta_mem (CheckFermi.finsetOfWord ε) with he | he
      · have hχ := (plus_sector_weight_by_value_of_eta Fplus _).1 he
        have hne : checkMu ε ≠ lam := by
          intro heq
          exact (hnone.1 ε hχ) heq.symm
        rw [indicatorComplexValue_eq_zero hne, complex_times_zero_is_zero]
      · rw [(plus_sector_weight_by_value_of_eta Fplus _).2 he,
          complex_zero_times_is_zero]
    have hm (ε : Fin (r + 2) → Fin 2) :
        (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
          indicatorComplexValue lam (hatMu ε)) = 0 := by
      rcases Fminus.eta_mem (HatFermiSetup.finsetOfBinWord ε) with he | he
      · rw [(minus_sector_weight_by_value_of_hat_eta Fminus _).2 he,
          complex_zero_times_is_zero]
      · have hχ := (minus_sector_weight_by_value_of_hat_eta Fminus _).1 he
        have hne : hatMu ε ≠ lam := by
          intro heq
          exact (hnone.2 ε hχ) heq.symm
        rw [indicatorComplexValue_eq_zero hne, complex_times_zero_is_zero]
    have hPi : eigenprojectorOfW r Fminus lam = 0 := by
      let Qplus (ε : Fin (r + 2) → Fin 2) : TensorPow (r + 2) :=
        Fplus.Qproj (CheckFermi.finsetOfWord ε)
      let Qminus (ε : Fin (r + 2) → Fin 2) : TensorPow (r + 2) :=
        Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)
      let cp (ε : Fin (r + 2) → Fin 2) : ℂ :=
        plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
          indicatorComplexValue lam (checkMu ε)
      let cm (ε : Fin (r + 2) → Fin 2) : ℂ :=
        minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
          indicatorComplexValue lam (hatMu ε)
      have hP2 (Q : TensorPow (r + 2)) :
          ((0 : ℂ) • (1 : TensorPow (r + 2))) * Q = (0 : ℂ) • Q := by
        calc
          ((0 : ℂ) • (1 : TensorPow (r + 2))) * Q =
              (0 : ℂ) • ((1 : TensorPow (r + 2)) * Q) :=
            smul_mul_matrix_tensorPow _ _ _
          _ = (0 : ℂ) • Q := by rw [identity_matrix_mul_tensorPow]
      change binaryWordMatrixSum_tensorPow (r + 1) (fun ε => cp ε • Qplus ε) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε => cm ε • Qminus ε) = 0
      calc
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε => cp ε • Qplus ε) +
            binaryWordMatrixSum_tensorPow (r + 1) (fun ε => cm ε • Qminus ε) =
          binaryWordMatrixSum_tensorPow (r + 1) (fun ε => (0 : ℂ) • Qplus ε) +
            binaryWordMatrixSum_tensorPow (r + 1) (fun ε => (0 : ℂ) • Qminus ε) := by
            simp only [cp, cm, hp, hm]
        _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
              ((0 : ℂ) • (1 : TensorPow (r + 2))) * Qplus ε) +
            binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
              ((0 : ℂ) • (1 : TensorPow (r + 2))) * Qminus ε) := by
            simp only [hP2]
        _ = ((0 : ℂ) • (1 : TensorPow (r + 2))) *
              binaryWordMatrixSum_tensorPow (r + 1) Qplus +
            ((0 : ℂ) • (1 : TensorPow (r + 2))) *
              binaryWordMatrixSum_tensorPow (r + 1) Qminus := by
            rw [mul_binaryWordMatrixSum_tensorPow, mul_binaryWordMatrixSum_tensorPow]
        _ = (0 : TensorPow (r + 2)) * binaryWordMatrixSum_tensorPow (r + 1) Qplus +
            (0 : TensorPow (r + 2)) * binaryWordMatrixSum_tensorPow (r + 1) Qminus := by
            rw [zero_smul_tensorPow]
        _ = (0 : TensorPow (r + 2)) + 0 := by
            rw [zero_matrix_mul_tensorPow, zero_matrix_mul_tensorPow]
        _ = 0 := matrix_add_zero_matrix_tensorPow 0
    have hxzero : x = 0 := by
      calc
        x = eigenprojectorOfW r Fminus lam *ᵥ y := hfix
        _ = (0 : TensorPow (r + 2)) *ᵥ y := by rw [hPi]
        _ = 0 := zero_matrix_mulVec y
    exact hx0 hxzero
  · rintro (⟨ε, hχ, rfl⟩ | ⟨ε, hχ, rfl⟩)
    · let Q := Fplus.Qproj (CheckFermi.finsetOfWord ε)
      have hWQ : W * Q = checkMu ε • Q :=
        ((W_on_weighted_check_Q Fminus.P r (CheckFermi.finsetOfWord ε)).2.2 hχ).1
      exact eigenvalue_of_rank_one_projector (by omega) W Q (checkMu ε)
        (Fplus.Qproj_mul_self _) (Fplus.trace_Qproj _) hWQ
    · let Q := Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)
      have hWQ : W * Q = hatMu ε • Q :=
        ((W_on_weighted_hat_Q r Fminus (HatFermiSetup.finsetOfBinWord ε)).2.2 hχ).1
      exact eigenvalue_of_rank_one_projector (by omega) W Q (hatMu ε)
        (Fminus.Qproj_mul_self _) (Fminus.trace_Qproj _) hWQ

/-- **本文 `set_of_eigenvalues_of_W_is_finite`**。 -/
theorem set_of_eigenvalues_of_W_is_finite (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) :
    Set.Finite {lam : ℂ |
      IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam} := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let checkMu (ε : Fin (r + 2) → Fin 2) : ℂ :=
    ((checkLambda
      ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam Fminus.P (r + 2))
      (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)
  let hatMu (ε : Fin (r + 2) → Fin 2) : ℂ :=
    ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
  have hlist (ε : Fin (r + 2) → Fin 2) : ε ∈ binaryWordList (r + 1) :=
    binary_words_form_a_finite_list (r + 1) ε
  have hlen : (binaryWordList (r + 1)).length = 2 ^ (r + 2) :=
    binaryWordList_length (r + 1)
  let words : Finset (Fin (r + 2) → Fin 2) :=
    Finset.univ.image (fun j : Fin (2 ^ (r + 2)) =>
      (binaryWordList (r + 1)).get (Fin.cast hlen.symm j))
  have hwords (ε : Fin (r + 2) → Fin 2) : ε ∈ words := by
    obtain ⟨j, hj⟩ := List.mem_iff_get.mp (hlist ε)
    apply Finset.mem_image.mpr
    refine ⟨Fin.cast hlen j, Finset.mem_univ _, ?_⟩
    simpa [words] using hj
  have hcheck : Set.range checkMu ⊆ (↑(words.image checkMu) : Set ℂ) := by
    rintro lam ⟨ε, rfl⟩
    exact Finset.mem_image.mpr ⟨ε, hwords ε, rfl⟩
  have hhat : Set.range hatMu ⊆ (↑(words.image hatMu) : Set ℂ) := by
    rintro lam ⟨ε, rfl⟩
    exact Finset.mem_image.mpr ⟨ε, hwords ε, rfl⟩
  have hsubset :
      {lam : ℂ | IsEigenvalue
        (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam} ⊆
        Set.range checkMu ∪ Set.range hatMu := by
    intro lam hlam
    rcases (full_spectrum_of_symmetrized_transfer_matrix r Fminus lam).1 hlam with
      ⟨ε, _, h⟩ | ⟨ε, _, h⟩
    · exact Or.inl ⟨ε, h.symm⟩
    · exact Or.inr ⟨ε, h.symm⟩
  have hfiniteCheck : (Set.range checkMu).Finite :=
    (Finset.finite_toSet (words.image checkMu)).subset hcheck
  have hfiniteHat : (Set.range hatMu).Finite :=
    (Finset.finite_toSet (words.image hatMu)).subset hhat
  exact (hfiniteCheck.union hfiniteHat).subset hsubset

private theorem complex_zero_sum_over_finite_eigenvalues (s : Finset ℂ)
    (hsne : s.Nonempty) : (∑ _j ∈ s, (0 : ℂ)) = 0 := by
  obtain ⟨k, hk⟩ := hsne
  letI : Nonempty {z : ℂ // z ∈ s} := ⟨⟨k, hk⟩⟩
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card {z : ℂ // z ∈ s} = m + 1 :=
    Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
  let e : {z : ℂ // z ∈ s} ≃ Fin (m + 1) :=
    (Fintype.equivFin _).trans (finCongr hm)
  calc
    (∑ _j ∈ s, (0 : ℂ)) = ∑ _j : {z : ℂ // z ∈ s}, (0 : ℂ) :=
      Finset.sum_subtype s (fun _ => Iff.rfl) (fun _ => (0 : ℂ))
    _ = ∑ _j : Fin (m + 1), (0 : ℂ) :=
      (e.symm.sum_comp (fun _ : {z : ℂ // z ∈ s} => (0 : ℂ))).symm
    _ = 0 := finite_sum_of_complex_zeros m

/-- **本文 `set_of_eigenvalues_of_W_is_nonempty`**。 -/
theorem set_of_eigenvalues_of_W_is_nonempty (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) :
    (Set.Nonempty {lam : ℂ |
      IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam}) := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  have hcount := (count_of_plus_sector_weights Fplus).1
  have hpos : ∀ n : ℕ, 0 < (2 : ℝ) ^ (n + 1) := by
    intro n
    induction n with
    | zero => rw [(real_pow_zero_and_succ _).2, (real_pow_zero_and_succ _).1, one_mul]; exact real_zero_less_than_two
    | succ n ih =>
      rw [(real_pow_zero_and_succ _).2]
      exact real_product_of_positives_is_positive _ _ ih real_zero_less_than_two
  have hnonzero : (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) ≠ 0 := by
    intro hzero
    have hreal : (2 : ℝ) ^ (r + 1) = 0 :=
      inclusion_rr_to_cc_is_injective hzero
    exact (ne_of_gt (hpos r)) hreal
  have hex : ∃ ε : Fin (r + 2) → Fin 2,
      plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) = 1 := by
    by_contra h
    push_neg at h
    have hz (ε : Fin (r + 2) → Fin 2) :
        plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) = 0 := by
      rcases Fplus.eta_mem (CheckFermi.finsetOfWord ε) with he | he
      · exact False.elim (h ε ((plus_sector_weight_by_value_of_eta Fplus _).1 he))
      · exact (plus_sector_weight_by_value_of_eta Fplus _).2 he
    have hsum : binaryWordComplexSum (r + 1)
        (fun ε => plusSectorWeight Fplus (CheckFermi.finsetOfWord ε)) = 0 := by
      calc
        binaryWordComplexSum (r + 1)
            (fun ε => plusSectorWeight Fplus (CheckFermi.finsetOfWord ε)) =
          binaryWordComplexSum (r + 1) (fun _ => (0 : ℂ)) := by
            congr 1; funext ε; exact hz ε
        _ = binaryWordComplexSum (r + 1) (fun _ => (0 : ℂ) + 0) := by
          congr 1; funext ε; exact (complex_zero_plus_is_original 0).symm
        _ = binaryWordComplexSum (r + 1) (fun _ =>
            (0 : ℂ) * 0 + (0 : ℂ) * 0) := by
          congr 1; funext ε; simp only [complex_zero_times_is_zero]
        _ = (0 : ℂ) * binaryWordComplexSum (r + 1) (fun _ => 0) +
            (0 : ℂ) * binaryWordComplexSum (r + 1) (fun _ => 0) :=
          linearity_of_sum_over_binary_words_of_complex_numbers (r + 1) 0 0 _ _
        _ = (0 : ℂ) + 0 := by simp only [complex_zero_times_is_zero]
        _ = 0 := complex_zero_plus_is_original 0
    exact hnonzero (hcount ▸ hsum)
  obtain ⟨ε, hχ⟩ := hex
  refine ⟨((checkLambda
      ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam Fminus.P (r + 2))
      (CheckFermi.finsetOfWord ε) : ℝ) : ℂ), ?_⟩
  exact (full_spectrum_of_symmetrized_transfer_matrix r Fminus _).2
    (Or.inl ⟨ε, hχ, rfl⟩)

private theorem binaryWordComplexSum_add_terms (r : ℕ)
    (z w : (Fin (r + 1) → Fin 2) → ℂ) :
    binaryWordComplexSum r (fun ε => z ε + w ε) =
      binaryWordComplexSum r z + binaryWordComplexSum r w := by
  calc
    binaryWordComplexSum r (fun ε => z ε + w ε) =
        binaryWordComplexSum r (fun ε => 1 * z ε + 1 * w ε) := by
          simp only [complex_one_is_multiplicative_identity_left]
    _ = 1 * binaryWordComplexSum r z + 1 * binaryWordComplexSum r w :=
      linearity_of_sum_over_binary_words_of_complex_numbers r 1 1 z w
    _ = binaryWordComplexSum r z + binaryWordComplexSum r w := by
      simp only [complex_one_is_multiplicative_identity_left]

private theorem finite_sum_binaryWordComplexSum_interchange (r : ℕ) (s : Finset ℂ)
    (hsne : s.Nonempty)
    (z w : ℂ → (Fin (r + 1) → Fin 2) → ℂ) :
    (∑ lam ∈ s, (binaryWordComplexSum r (z lam) + binaryWordComplexSum r (w lam))) =
      binaryWordComplexSum r (fun ε => ∑ lam ∈ s, z lam ε) +
        binaryWordComplexSum r (fun ε => ∑ lam ∈ s, w lam ε) := by
  induction hsne using Finset.Nonempty.cons_induction with
  | singleton a => simp only [Finset.sum_singleton]
  | cons a s ha hs ih =>
      rw [Finset.cons_eq_insert]
      let A := binaryWordComplexSum r (z a)
      let B := binaryWordComplexSum r (w a)
      let C := binaryWordComplexSum r (fun ε => ∑ lam ∈ s, z lam ε)
      let D := binaryWordComplexSum r (fun ε => ∑ lam ∈ s, w lam ε)
      calc
        (∑ lam ∈ insert a s,
          (binaryWordComplexSum r (z lam) + binaryWordComplexSum r (w lam))) =
            (binaryWordComplexSum r (z a) + binaryWordComplexSum r (w a)) +
              ∑ lam ∈ s, (binaryWordComplexSum r (z lam) + binaryWordComplexSum r (w lam)) :=
          Finset.sum_insert ha
        _ = (binaryWordComplexSum r (z a) + binaryWordComplexSum r (w a)) +
              (binaryWordComplexSum r (fun ε => ∑ lam ∈ s, z lam ε) +
                binaryWordComplexSum r (fun ε => ∑ lam ∈ s, w lam ε)) := by rw [ih]
        _ = (binaryWordComplexSum r (z a) +
              binaryWordComplexSum r (fun ε => ∑ lam ∈ s, z lam ε)) +
            (binaryWordComplexSum r (w a) +
              binaryWordComplexSum r (fun ε => ∑ lam ∈ s, w lam ε)) := by
              change (A + B) + (C + D) = (A + C) + (B + D)
              calc
                (A + B) + (C + D) = A + (B + (C + D)) :=
                  complex_numbers_form_a_field_add_assoc _ _ _
                _ = A + ((B + C) + D) := by
                  rw [← complex_numbers_form_a_field_add_assoc B C D]
                _ = A + ((C + B) + D) := by
                  rw [complex_numbers_form_a_field_add_comm B C]
                _ = A + (C + (B + D)) := by
                  rw [complex_numbers_form_a_field_add_assoc C B D]
                _ = (A + C) + (B + D) := by
                  rw [← complex_numbers_form_a_field_add_assoc A C (B + D)]
        _ = binaryWordComplexSum r (fun ε => z a ε + ∑ lam ∈ s, z lam ε) +
            binaryWordComplexSum r (fun ε => w a ε + ∑ lam ∈ s, w lam ε) := by
              rw [binaryWordComplexSum_add_terms, binaryWordComplexSum_add_terms]
        _ = binaryWordComplexSum r (fun ε => ∑ lam ∈ insert a s, z lam ε) +
            binaryWordComplexSum r (fun ε => ∑ lam ∈ insert a s, w lam ε) := by
              simp only [Finset.sum_insert ha]

private theorem finite_real_sum_single (s : Finset ℂ) (v : ℂ → ℝ) (k : ℂ)
    (hk : k ∈ s) (hv : ∀ j ∈ s, j ≠ k → v j = 0) :
    (∑ j ∈ s, v j) = v k := by
  letI : Nonempty {z : ℂ // z ∈ s} := ⟨⟨k, hk⟩⟩
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card {z : ℂ // z ∈ s} = m + 1 :=
    Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
  let e : {z : ℂ // z ∈ s} ≃ Fin (m + 1) :=
    (Fintype.equivFin _).trans (finCongr hm)
  let k' : Fin (m + 1) := e ⟨k, hk⟩
  have hzero (j : Fin (m + 1)) (hj : j ≠ k') : v (e.symm j) = 0 := by
    apply hv (e.symm j) (e.symm j).property
    intro h
    apply hj
    simpa [k'] using congrArg e (Subtype.ext h : e.symm j = ⟨k, hk⟩)
  calc
    (∑ j ∈ s, v j) = ∑ j : {z : ℂ // z ∈ s}, v j :=
      Finset.sum_subtype s (fun _ => Iff.rfl) v
    _ = ∑ j : Fin (m + 1), v (e.symm j) :=
      finset_sum_real_eq_finite_sum_over_numbering _ e.symm.bijective _
    _ = v (e.symm k') :=
      finite_sum_of_real_numbers_with_single_nonzero_term_succ m (fun j => v (e.symm j)) k' hzero
    _ = v k := by simp [k']

private theorem real_finite_sum_inclusion (s : Finset ℂ) (v : ℂ → ℝ) :
    (∑ j ∈ s, ((v j : ℝ) : ℂ)) = ((∑ j ∈ s, v j : ℝ) : ℂ) := by
  calc
    (∑ j ∈ s, ((v j : ℝ) : ℂ)) =
        ∑ j : {z : ℂ // z ∈ s}, ((v j : ℝ) : ℂ) :=
          Finset.sum_subtype s (fun _ => Iff.rfl) (fun j => ((v j : ℝ) : ℂ))
    _ = ((∑ j : {z : ℂ // z ∈ s}, v j : ℝ) : ℂ) :=
      real_inclusion_of_finite_sum_fintype_or_empty (fun j : {z : ℂ // z ∈ s} => v j)
    _ = ((∑ j ∈ s, v j : ℝ) : ℂ) := by
      rw [Finset.sum_subtype s (fun _ => Iff.rfl) v]

private theorem weighted_indicator_sum (s : Finset ℂ) (chi mu : ℂ)
    (hsne : s.Nonempty) (hchi : chi = 0 ∨ chi = 1)
    (hmu : chi = 1 → mu ∈ s) :
    (∑ lam ∈ s, chi * indicatorComplexValue lam mu) = chi := by
  rcases hchi with hz | ho
  · calc
      (∑ lam ∈ s, chi * indicatorComplexValue lam mu) =
          ∑ lam ∈ s, (0 : ℂ) * indicatorComplexValue lam mu := by rw [hz]
      _ = ∑ _lam ∈ s, (0 : ℂ) := by simp only [complex_zero_times_is_zero]
      _ = 0 := complex_zero_sum_over_finite_eigenvalues s hsne
      _ = chi := hz.symm
  · have hmem : mu ∈ s := hmu ho
    let v (lam : ℂ) : ℝ := if lam = mu then 1 else 0
    have hv (lam : ℂ) : indicatorComplexValue lam mu = (v lam : ℂ) := by
      by_cases heq : lam = mu
      · rw [indicatorComplexValue_eq_one heq.symm]
        simp only [v, if_pos heq, Complex.ofReal_one]
      · have hne : mu ≠ lam := Ne.symm heq
        rw [indicatorComplexValue_eq_zero hne]
        simp only [v, if_neg heq, Complex.ofReal_zero]
    have hsingle : (∑ lam ∈ s, v lam) = v mu := by
      apply finite_real_sum_single s v mu hmem
      intro lam hlam hne
      simp [v, hne]
    calc
      (∑ lam ∈ s, chi * indicatorComplexValue lam mu) =
          ∑ lam ∈ s, (1 : ℂ) * indicatorComplexValue lam mu := by rw [ho]
      _ = ∑ lam ∈ s, indicatorComplexValue lam mu := by
        simp only [complex_one_is_multiplicative_identity_left]
      _ = ∑ lam ∈ s, ((v lam : ℝ) : ℂ) := by simp only [hv]
      _ = ((∑ lam ∈ s, v lam : ℝ) : ℂ) := real_finite_sum_inclusion s v
      _ = (v mu : ℂ) := by rw [hsingle]
      _ = (1 : ℂ) := by simp [v]
      _ = chi := ho.symm

/-- **本文 `sum_of_multiplicities_over_distinct_eigenvalues_of_W`**。
`s` は相異なる固有値を一度ずつ並べた有限集合である。 -/
private theorem sum_of_multiplicities_over_distinct_eigenvalues_of_W_of_finset (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (s : Finset ℂ)
    (hs : ∀ lam : ℂ, lam ∈ s ↔
      IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam) :
    (∑ lam ∈ s,
      multiplicityOfWEigenvalueBySectorWeights
        (checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)) Fminus
        (fun ε => checkLambda
          ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
          (checkGam Fminus.P (r + 2))
          (CheckFermi.finsetOfWord ε))
        (fun ε => Fminus.minusLambda Fminus.P.K2
          (HatFermiSetup.finsetOfBinWord ε)) lam) =
      (((2 : ℝ) ^ (r + 2) : ℝ) : ℂ) := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let checkMu (ε : Fin (r + 2) → Fin 2) : ℂ :=
    ((checkLambda
      ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam Fminus.P (r + 2))
      (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)
  let hatMu (ε : Fin (r + 2) → Fin 2) : ℂ :=
    ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
  let plusWeight (ε : Fin (r + 2) → Fin 2) : ℂ :=
    plusSectorWeight Fplus (CheckFermi.finsetOfWord ε)
  let minusWeight (ε : Fin (r + 2) → Fin 2) : ℂ :=
    minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε)
  have hsne : s.Nonempty := by
    obtain ⟨lam, hlam⟩ := set_of_eigenvalues_of_W_is_nonempty r Fminus
    exact ⟨lam, (hs lam).2 hlam⟩
  have hplus (ε : Fin (r + 2) → Fin 2) :
      (∑ lam ∈ s, plusWeight ε * indicatorComplexValue lam (checkMu ε)) =
        plusWeight ε := by
    apply weighted_indicator_sum s _ _ hsne
    · rcases Fplus.eta_mem (CheckFermi.finsetOfWord ε) with he | he
      · exact Or.inr ((plus_sector_weight_by_value_of_eta Fplus _).1 he)
      · exact Or.inl ((plus_sector_weight_by_value_of_eta Fplus _).2 he)
    · intro hχ
      apply (hs _).2
      exact (full_spectrum_of_symmetrized_transfer_matrix r Fminus _).2
        (Or.inl ⟨ε, hχ, rfl⟩)
  have hminus (ε : Fin (r + 2) → Fin 2) :
      (∑ lam ∈ s, minusWeight ε * indicatorComplexValue lam (hatMu ε)) =
        minusWeight ε := by
    apply weighted_indicator_sum s _ _ hsne
    · rcases Fminus.eta_mem (HatFermiSetup.finsetOfBinWord ε) with he | he
      · exact Or.inl ((minus_sector_weight_by_value_of_hat_eta Fminus _).2 he)
      · exact Or.inr ((minus_sector_weight_by_value_of_hat_eta Fminus _).1 he)
    · intro hχ
      apply (hs _).2
      exact (full_spectrum_of_symmetrized_transfer_matrix r Fminus _).2
        (Or.inr ⟨ε, hχ, rfl⟩)
  change (∑ lam ∈ s,
    (binaryWordComplexSum (r + 1) (fun ε =>
      plusWeight ε * indicatorComplexValue lam (checkMu ε)) +
    binaryWordComplexSum (r + 1) (fun ε =>
      minusWeight ε * indicatorComplexValue lam (hatMu ε)))) = _
  calc
    (∑ lam ∈ s,
      (binaryWordComplexSum (r + 1) (fun ε =>
        plusWeight ε * indicatorComplexValue lam (checkMu ε)) +
      binaryWordComplexSum (r + 1) (fun ε =>
        minusWeight ε * indicatorComplexValue lam (hatMu ε)))) =
        binaryWordComplexSum (r + 1) (fun ε =>
          ∑ lam ∈ s, plusWeight ε * indicatorComplexValue lam (checkMu ε)) +
        binaryWordComplexSum (r + 1) (fun ε =>
          ∑ lam ∈ s, minusWeight ε * indicatorComplexValue lam (hatMu ε)) :=
      finite_sum_binaryWordComplexSum_interchange (r + 1) s hsne _ _
    _ = binaryWordComplexSum (r + 1) plusWeight +
        binaryWordComplexSum (r + 1) (fun ε =>
          ∑ lam ∈ s, minusWeight ε * indicatorComplexValue lam (hatMu ε)) := by
          simp only [hplus]
    _ = binaryWordComplexSum (r + 1) plusWeight +
        binaryWordComplexSum (r + 1) minusWeight := by
          simp only [hminus]
    _ = (((2 : ℝ) ^ (r + 2) : ℝ) : ℂ) :=
      sum_of_plus_and_minus_sector_weights Fplus Fminus

/-- **本文 `sum_of_multiplicities_over_distinct_eigenvalues_of_W`**。
全固有値を一度ずつ含む有限集合は空でなく、その重複度の和は `2 ^ M`。 -/
theorem sum_of_multiplicities_over_distinct_eigenvalues_of_W (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) :
    ∃ s : Finset ℂ,
      s.Nonempty ∧
      (∀ lam : ℂ, lam ∈ s ↔
        IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam) ∧
      (∑ lam ∈ s,
        multiplicityOfWEigenvalueBySectorWeights
          (checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)) Fminus
          (fun ε => checkLambda
            ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
            (checkGam Fminus.P (r + 2))
            (CheckFermi.finsetOfWord ε))
          (fun ε => Fminus.minusLambda Fminus.P.K2
            (HatFermiSetup.finsetOfBinWord ε)) lam) =
        (((2 : ℝ) ^ (r + 2) : ℝ) : ℂ) := by
  let E : Set ℂ := {lam |
    IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam}
  have hfinite : E.Finite := set_of_eigenvalues_of_W_is_finite r Fminus
  let s : Finset ℂ := hfinite.toFinset
  have hs (lam : ℂ) : lam ∈ s ↔
      IsEigenvalue (physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2) lam := by
    change lam ∈ hfinite.toFinset ↔ lam ∈ E
    exact hfinite.mem_toFinset
  obtain ⟨lam, hlam⟩ := set_of_eigenvalues_of_W_is_nonempty r Fminus
  have hnonempty : s.Nonempty := ⟨lam, (hs lam).2 hlam⟩
  exact ⟨s, hnonempty, hs,
    sum_of_multiplicities_over_distinct_eigenvalues_of_W_of_finset r Fminus s hs⟩

end Ising2D
