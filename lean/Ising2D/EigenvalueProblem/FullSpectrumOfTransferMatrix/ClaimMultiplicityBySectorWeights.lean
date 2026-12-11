import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimEpsilonProjectorsOnEigenmatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords

namespace Ising2D

/-- **本文 `def_indicator_of_complex_value`**。 -/
noncomputable def indicatorComplexValue (lam z : ℂ) : ℂ :=
  if z = lam then 1 else 0

theorem indicatorComplexValue_eq_one {lam z : ℂ} (h : z = lam) :
    indicatorComplexValue lam z = 1 := by simp [indicatorComplexValue, h]

theorem indicatorComplexValue_eq_zero {lam z : ℂ} (h : z ≠ lam) :
    indicatorComplexValue lam z = 0 := by simp [indicatorComplexValue, h]

/-- **本文 `def_multiplicity_of_W_eigenvalue_by_sector_weights`**。 -/
noncomputable def multiplicityOfWEigenvalueBySectorWeights {r : ℕ}
    (Fplus : CheckFermi (r + 1)) (Fminus : HatFermiSetup (r + 1))
    (lamPlus lamMinus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ) : ℂ :=
  binaryWordComplexSum r (fun e =>
    plusSectorWeight Fplus (CheckFermi.finsetOfWord e) *
      indicatorComplexValue lam (lamPlus e : ℂ)) +
  binaryWordComplexSum r (fun e =>
    minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e) *
      indicatorComplexValue lam (lamMinus e : ℂ))

private theorem zero_or_one_product {a b : ℂ}
    (ha : a = 0 ∨ a = 1) (hb : b = 0 ∨ b = 1) : a * b = 0 ∨ a * b = 1 := by
  rcases ha with ha | ha
  · rcases hb with hb | hb
    · left
      calc a * b = 0 * b := by rw [ha]
        _ = 0 * 0 := by rw [hb]
        _ = 0 := by norm_num
    · left
      calc a * b = 0 * b := by rw [ha]
        _ = 0 * 1 := by rw [hb]
        _ = 0 := by norm_num
  · rcases hb with hb | hb
    · left
      calc a * b = 1 * b := by rw [ha]
        _ = 1 * 0 := by rw [hb]
        _ = 0 := by norm_num
    · right
      calc a * b = 1 * b := by rw [ha]
        _ = 1 * 1 := by rw [hb]
        _ = 1 := by norm_num

theorem indicatorComplexValue_zero_or_one (lam z : ℂ) :
    indicatorComplexValue lam z = 0 ∨ indicatorComplexValue lam z = 1 := by
  by_cases h : z = lam
  · right; exact indicatorComplexValue_eq_one h
  · left; exact indicatorComplexValue_eq_zero h

/-- **本文 `terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`**。 -/
theorem terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one {M : ℕ}
    (F : CheckFermi M) (lam : ℂ)
    (T : Finset (Fin M)) (z : ℂ) :
    plusSectorWeight F T * indicatorComplexValue lam z = 0 ∨
      plusSectorWeight F T * indicatorComplexValue lam z = 1 := by
  have hweight : plusSectorWeight F T = 0 ∨ plusSectorWeight F T = 1 := by
    rcases F.eta_mem T with h | h
    · right; exact (plus_sector_weight_by_value_of_eta F T).1 h
    · left; exact (plus_sector_weight_by_value_of_eta F T).2 h
  exact zero_or_one_product hweight (indicatorComplexValue_zero_or_one lam z)

/-- **本文 `minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`**。 -/
theorem minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one {M : ℕ}
    (F : HatFermiSetup M) (lam z : ℂ) (T : Finset (HatIdx M)) :
    minusSectorWeight F T * indicatorComplexValue lam z = 0 ∨
      minusSectorWeight F T * indicatorComplexValue lam z = 1 := by
  have hweight : minusSectorWeight F T = 0 ∨ minusSectorWeight F T = 1 := by
    rcases F.eta_mem T with h | h
    · left; exact (minus_sector_weight_by_value_of_hat_eta F T).2 h
    · right; exact (minus_sector_weight_by_value_of_hat_eta F T).1 h
  exact zero_or_one_product hweight (indicatorComplexValue_zero_or_one lam z)

private noncomputable def matchingOne (lam chi mu : ℂ) : ℂ :=
  if chi = 1 ∧ mu = lam then 1 else 0

private theorem weighted_indicator_is_matching_one (lam chi mu : ℂ)
    (hchi : chi = 0 ∨ chi = 1) :
    chi * indicatorComplexValue lam mu = matchingOne lam chi mu := by
  by_cases hmatch : chi = 1 ∧ mu = lam
  · rcases hmatch with ⟨hc, hm⟩
    calc chi * indicatorComplexValue lam mu = 1 * 1 := by rw [hc, indicatorComplexValue_eq_one hm]
      _ = 1 := one_mul 1
      _ = matchingOne lam chi mu := by simp [matchingOne, hc, hm]
  · rcases hchi with hc | hc
    · calc chi * indicatorComplexValue lam mu = 0 * indicatorComplexValue lam mu := by rw [hc]
        _ = 0 := zero_mul _
        _ = matchingOne lam chi mu := by simp [matchingOne, hmatch]
    · have hm : mu ≠ lam := by
        intro h
        exact hmatch ⟨hc, h⟩
      calc chi * indicatorComplexValue lam mu = chi * 0 := by rw [indicatorComplexValue_eq_zero hm]
        _ = 0 := mul_zero _
        _ = matchingOne lam chi mu := by simp [matchingOne, hmatch]

/-- **本文 `def_plus_matching_indicator_of_W_eigenvalue`**。 -/
noncomputable def plusMatchingIndicatorOfWEigenvalue {r : ℕ}
    (Fplus : CheckFermi (r + 1)) (lamPlus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ)
    (e : Fin (r + 1) → Fin 2) : ℂ :=
  if plusSectorWeight Fplus (CheckFermi.finsetOfWord e) = 1 ∧ (lamPlus e : ℂ) = lam then 1 else 0

/-- **本文 `def_minus_matching_indicator_of_W_eigenvalue`**。 -/
noncomputable def minusMatchingIndicatorOfWEigenvalue {r : ℕ}
    (Fminus : HatFermiSetup (r + 1)) (lamMinus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ)
    (e : Fin (r + 1) → Fin 2) : ℂ :=
  if minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e) = 1 ∧ (lamMinus e : ℂ) = lam
  then 1 else 0

/-- **本文 `multiplicity_of_W_eigenvalue_is_sum_of_matching_ones`**。 -/
theorem multiplicity_of_W_eigenvalue_is_sum_of_matching_ones {r : ℕ}
    (Fplus : CheckFermi (r + 1)) (Fminus : HatFermiSetup (r + 1))
    (lamPlus lamMinus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ) :
    multiplicityOfWEigenvalueBySectorWeights Fplus Fminus lamPlus lamMinus lam =
      binaryWordComplexSum r (plusMatchingIndicatorOfWEigenvalue Fplus lamPlus lam) +
      binaryWordComplexSum r (minusMatchingIndicatorOfWEigenvalue Fminus lamMinus lam) := by
  calc
    multiplicityOfWEigenvalueBySectorWeights Fplus Fminus lamPlus lamMinus lam
        = binaryWordComplexSum r (fun e =>
            plusSectorWeight Fplus (CheckFermi.finsetOfWord e) *
              indicatorComplexValue lam (lamPlus e : ℂ)) +
          binaryWordComplexSum r (fun e =>
            minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e) *
              indicatorComplexValue lam (lamMinus e : ℂ)) := rfl
    _ = binaryWordComplexSum r (fun e =>
          matchingOne lam (plusSectorWeight Fplus (CheckFermi.finsetOfWord e)) (lamPlus e : ℂ)) +
        binaryWordComplexSum r (fun e =>
          minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e) *
            indicatorComplexValue lam (lamMinus e : ℂ)) := by
        apply congrArg (fun x => x + _)
        apply congrArg (binaryWordComplexSum r)
        funext e
        apply weighted_indicator_is_matching_one
        rcases Fplus.eta_mem (CheckFermi.finsetOfWord e) with h | h
        · right; exact (plus_sector_weight_by_value_of_eta Fplus _).1 h
        · left; exact (plus_sector_weight_by_value_of_eta Fplus _).2 h
    _ = binaryWordComplexSum r (fun e =>
          matchingOne lam (plusSectorWeight Fplus (CheckFermi.finsetOfWord e)) (lamPlus e : ℂ)) +
        binaryWordComplexSum r (fun e =>
          matchingOne lam (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e))
            (lamMinus e : ℂ)) := by
        apply congrArg (fun x => _ + x)
        apply congrArg (binaryWordComplexSum r)
        funext e
        apply weighted_indicator_is_matching_one
        rcases Fminus.eta_mem (HatFermiSetup.finsetOfBinWord e) with h | h
        · left; exact (minus_sector_weight_by_value_of_hat_eta Fminus _).2 h
        · right; exact (minus_sector_weight_by_value_of_hat_eta Fminus _).1 h
    -- 準備の c は、第 1 の和では č^λ_ϵ、第 2 の和では ĉ^λ_ϵ である。
    _ = binaryWordComplexSum r (plusMatchingIndicatorOfWEigenvalue Fplus lamPlus lam) +
        binaryWordComplexSum r (minusMatchingIndicatorOfWEigenvalue Fminus lamMinus lam) := rfl

end Ising2D
