/-
# 離散 Fourier 変換で共有する複素位相因子

対応する人手本文:
`structured-latex/content/004_transfer_matrix.ts` の `<def_hatZ_pm>` と `<def_hatY>`、
および `structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の `<exp_sum>` に共通して現れる位相因子

  `exp(-√-1 · 2π k / M)` (`k ∈ ℤ`).

このファイルは `hat(Z)`、`hat(Y)` と指数和のどれにも依存しない先行定義だけを置く。
本文では複素指数関数そのものの先行定義が未整備なので、この Lean 上の分離だけで
本文の節境界が確定したとは扱わない。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfNaturalNumberMultipleIsPower
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfITwoPiIntegerIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- 原文 `<def_hatZ_pm>` と `<def_hatY>` に現れる位相因子 `exp(-√-1 · 2π k / M)`（`k ∈ ℤ`）。

`M = 0` のときは `ℂ` の規約 `x / 0 = 0` により `expPhase 0 k = 1` になるが、
以降の主張はすべて `M ≠ 0` を仮定するので影響しない。 -/
noncomputable def expPhase (M : ℕ) (k : ℤ) : ℂ :=
  Complex.exp (-(2 * (Real.pi : ℂ) * Complex.I * (k : ℂ)) / (M : ℂ))

@[simp]
theorem expPhase_zero (M : ℕ) : expPhase M 0 = 1 := by
  simp [expPhase]

/-- 指数法則 `exp(-2π√-1(k+l)/M) = exp(-2π√-1 k/M) exp(-2π√-1 l/M)`。 -/
theorem expPhase_add (M : ℕ) (k l : ℤ) :
    expPhase M (k + l) = expPhase M k * expPhase M l := by
  rw [expPhase, expPhase, expPhase, ← Complex.exp_add]
  congr 1
  push_cast
  ring


/-- `expPhase M (n k) = (expPhase M k)^n`（`n : ℕ`）。 -/
theorem expPhase_natCast_mul (M : ℕ) (n : ℕ) (k : ℤ) :
    expPhase M ((n : ℤ) * k) = expPhase M k ^ n := by
  unfold expPhase
  have harg : -(2 * (Real.pi : ℂ) * Complex.I * (((n : ℤ) * k : ℤ) : ℂ)) / (M : ℂ) =
      (((((n : ℤ) : ℝ) : ℂ)) * (-(2 * (Real.pi : ℂ) * Complex.I * (k : ℂ)) / (M : ℂ))) := by
    push_cast
    ring
  rw [harg]
  exact complex_exp_of_natural_number_multiple_is_power n _

/-- `exp(-2π√-1 k/M) = 1 ⟺ M ∣ k`。 -/
theorem expPhase_eq_one_iff {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    expPhase M k = 1 ↔ (M : ℤ) ∣ k := by
  let x : ℝ := -(2 * Real.pi * (k : ℝ)) / (M : ℝ)
  have hMreal : (M : ℝ) ≠ 0 := by exact_mod_cast hM
  have hphase : expPhase M k = Complex.exp (Complex.I * (x : ℂ)) := by
    unfold expPhase
    dsimp [x]
    congr 1
    push_cast
    ring
  have integer_of_real_zero (a : ℤ) (ha : (a : ℝ) = 0) : a = 0 := by
    by_contra hne
    by_cases hpositive : 0 < a
    · have hnat : 1 ≤ a.toNat := by omega
      have hbound := inclusion_zz_to_rr_of_positive_is_at_least_one a.toNat hnat
      have hcast : ((a.toNat : ℕ) : ℝ) = (a : ℝ) := by
        exact_mod_cast Int.toNat_of_nonneg (le_of_lt hpositive)
      rw [hcast, ha] at hbound
      norm_num at hbound
    · have hnegative : 0 < -a := by omega
      have hnat : 1 ≤ (-a).toNat := by omega
      have hbound := inclusion_zz_to_rr_of_positive_is_at_least_one (-a).toNat hnat
      have hcast : (((-a).toNat : ℕ) : ℝ) = ((-a : ℤ) : ℝ) := by
        exact_mod_cast Int.toNat_of_nonneg (le_of_lt hnegative)
      have hdiff : ((-a : ℤ) : ℝ) = 0 := by
        have h := inclusion_zz_to_rr_preserves_difference 0 a
        simpa [ha] using h
      rw [hcast, hdiff] at hbound
      norm_num at hbound
  constructor
  · intro heq
    have hre := congrArg Complex.re (hphase.symm.trans heq)
    rw [imported_real_euler] at hre
    have hcos : Real.cos x = 1 := by
      simpa only [Complex.add_re, Complex.mul_re, Complex.ofReal_re, Complex.ofReal_im,
        Complex.I_re, Complex.I_im, Complex.one_re, zero_mul, mul_zero,
        zero_add, add_zero, one_mul, sub_zero] using hre
    obtain ⟨m, hm⟩ := imported_real_cos_eq_one x hcos
    have hpi : (2 : ℝ) * Real.pi ≠ 0 :=
      mul_ne_zero (by norm_num) (ne_of_gt pi_is_positive)
    have hkR : (k : ℝ) = -(m : ℝ) * (M : ℝ) := by
      have hxmul := congrArg (fun t : ℝ => t * (M : ℝ)) hm
      dsimp [x] at hxmul
      field_simp [hMreal] at hxmul
      nlinarith [hxmul]
    have hkZ : k = (-m) * (M : ℤ) := by
      have hproduct := inclusion_zz_to_rr_preserves_product (-m) (M : ℤ)
      have hdiff : ((k - (-m) * (M : ℤ) : ℤ) : ℝ) = 0 := by
        calc
          ((k - (-m) * (M : ℤ) : ℤ) : ℝ) = (k : ℝ) - (((-m) * (M : ℤ) : ℤ) : ℝ) :=
            inclusion_zz_to_rr_preserves_difference k ((-m) * (M : ℤ))
          _ = (k : ℝ) - (((-m : ℤ) : ℝ) * ((M : ℤ) : ℝ)) := by rw [hproduct]
          _ = 0 := by rw [hkR]; push_cast; ring
      have hzero := integer_of_real_zero (k - (-m) * (M : ℤ)) hdiff
      omega
    exact ⟨-m, by simpa [mul_comm] using hkZ⟩
  · rintro ⟨n, rfl⟩
    have harg : x = 2 * Real.pi * ((-n : ℤ) : ℝ) := by
      dsimp [x]
      push_cast
      field_simp [hMreal]
    rw [hphase, harg]
    exact exp_of_i_two_pi_integer_is_one (-n)

end Ising2D
