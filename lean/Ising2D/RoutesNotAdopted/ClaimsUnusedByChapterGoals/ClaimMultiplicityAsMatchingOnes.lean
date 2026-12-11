import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimMultiplicityBySectorWeights

namespace Ising2D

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

/-- **参照用ノート `def_plus_matching_indicator_of_W_eigenvalue`**。 -/
noncomputable def plusMatchingIndicatorOfWEigenvalue {r : ℕ}
    (Fplus : CheckFermi (r + 1)) (lamPlus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ)
    (e : Fin (r + 1) → Fin 2) : ℂ :=
  if plusSectorWeight Fplus (CheckFermi.finsetOfWord e) = 1 ∧ (lamPlus e : ℂ) = lam then 1 else 0

/-- **参照用ノート `def_minus_matching_indicator_of_W_eigenvalue`**。 -/
noncomputable def minusMatchingIndicatorOfWEigenvalue {r : ℕ}
    (Fminus : HatFermiSetup (r + 1)) (lamMinus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ)
    (e : Fin (r + 1) → Fin 2) : ℂ :=
  if minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e) = 1 ∧ (lamMinus e : ℂ) = lam
  then 1 else 0

/-- **参照用ノート `multiplicity_of_W_eigenvalue_is_sum_of_matching_ones`**。 -/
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
