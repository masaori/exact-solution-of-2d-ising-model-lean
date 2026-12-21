/-
# 指数関数の和とクロネッカーのデルタの関係（`<exp_sum>`）

対応する人手証明:
`parts/004_転送行列/008_claim_指数関数の和とクロネッカーのデルタの関係.typ` (`<exp_sum>`)
および `parts/004_転送行列/007_definition_クロネッカーのデルタ_delta_M.typ`（`δ^M`）

原文の主張: `M ∈ ℕ`、`M ≥ 1`、`k ∈ ℤ` について

  `∑_{j=1}^{M} exp(2π√-1 j k / M) = M δ^M_{(k, 0)}`

## 形式化の方針

本文の正の虚指数の主張を `Complex.exp` で直接述べる。
`<def_hatZ_pm>` と `<def_hatY>` の負の虚指数で使う `expPhase_sum` は、
正の虚指数の主張から `k ↦ -k` で導く。

和の添字は人手が添字の集合 `{1, …, M}`（`def_index_set_from_one_to_n`）の元、Lean が `Fin M` の元である。
二つは別の集合なので、人手の `j` は Lean の `(j : Fin M)` の名前を付けた写像 `finIndexToZZ M` による像
`finIndexToZZ M j = ι_{ℕ→ℤ}(j.val) + 1_ℤ` である。本ファイルの和はこの写像を通して
`∑ j : Fin M, Complex.exp (2πi · finIndexToZZ M j · k / M)` と書く。

複素指数の周期式、有限等比和、Euler の公式は本文と同じ具体版の補題を使う。
-/
import Mathlib.Algebra.BigOperators.Fin
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionExpPhase
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimFiniteGeometricSumInCC
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfITwoPiIntegerIsOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionNonzeroComplexNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct

namespace Ising2D

/-- 原文 `parts/004_転送行列/007_definition_クロネッカーのデルタ_delta_M.typ` の
`δ^M : ℤ × ℤ → ℂ`（`μ ≡ ν (mod M)` なら `1`、そうでなければ `0`）。

原文の `M ∈ ℕ`, `M ≥ 1` は本ファイルの `M : ℕ`, `hM : M ≠ 0` に直接対応する。

本文どおり整数添字のまま合同で定義する。`ClaimAnticommutatorZY.lean` の `Ising2D.deltaM` は、
Lean の添字 `Fin M` を名前を付けた写像 `finIndexToZZ` で人手の添字 `{1, …, M}` へ送ってこれに入れたものである。 -/
noncomputable def deltaMod (M : ℕ) (μ ν : ℤ) : ℂ := if (M : ℤ) ∣ (μ - ν) then 1 else 0

theorem deltaMod_self (M : ℕ) (μ : ℤ) : deltaMod M μ μ = 1 := by
  simp [deltaMod]

/-! ## `<exp_sum>` 本体 -/

/-- **`<exp_sum>` の形式化**:

  `∑_{j=1}^{M} exp(+√-1 · 2π j k / M) = M δ^M_{(k,0)}`

証明も原文どおり (a) `M ∣ k` のとき各項が `1` で和が `M`、
(b) そうでないとき公比 `r = positivePhase k ≠ 1`、`r^M = 1` の等比和で `0`。 -/
theorem expPhasePositive_sum {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    ∑ j : Fin M, Complex.exp (Complex.I *
      ((((2 : ℝ) * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ) * (k : ℝ) /
        (M : ℝ) : ℝ) : ℂ))) =
        (M : ℂ) * deltaMod M k 0 := by
  let positivePhase : ℤ → ℂ := fun t =>
    Complex.exp (Complex.I * ((((2 : ℝ) * Real.pi * (t : ℝ) / (M : ℝ) : ℝ) : ℂ)))
  have hstatement : (∑ j : Fin M, Complex.exp (Complex.I *
      ((((2 : ℝ) * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ) * (k : ℝ) /
        (M : ℝ) : ℝ) : ℂ)))) =
      ∑ j : Fin M, positivePhase (finIndexToZZ M j * k) := by
    apply Finset.sum_congr rfl
    intro j _
    dsimp [positivePhase]
    rw [inclusion_zz_to_rr_preserves_product]
    ring
  rw [hstatement]
  have positivePhase_natCast_mul (n : ℕ) (t : ℤ) :
      positivePhase ((n : ℤ) * t) = positivePhase t ^ n := by
    have hMone : (1 : ℝ) ≤ (M : ℝ) :=
      inclusion_zz_to_rr_of_positive_is_at_least_one M
        (Nat.one_le_iff_ne_zero.mpr hM)
    have hM0 : (M : ℝ) ≠ 0 :=
      ne_of_gt (lt_of_lt_of_le zero_lt_one hMone)
    have hargReal : ((2 : ℝ) * Real.pi * (((n : ℤ) * t : ℤ) : ℝ)) / (M : ℝ) =
        ((n : ℤ) : ℝ) * (((2 : ℝ) * Real.pi * (t : ℝ)) / (M : ℝ)) := by
      calc
        ((2 : ℝ) * Real.pi * (((n : ℤ) * t : ℤ) : ℝ)) / (M : ℝ) =
            ((2 : ℝ) * Real.pi * (((n : ℤ) : ℝ) * (t : ℝ))) / (M : ℝ) := by
              rw [inclusion_zz_to_rr_preserves_product]
        _ = ((2 : ℝ) * Real.pi * (((n : ℤ) : ℝ) * (t : ℝ))) * (M : ℝ)⁻¹ :=
          real_div_eq_mul_inv _ _ hM0
        _ = ((n : ℤ) : ℝ) *
            (((2 : ℝ) * Real.pi * (t : ℝ)) * (M : ℝ)⁻¹) := by ring
        _ = ((n : ℤ) : ℝ) * (((2 : ℝ) * Real.pi * (t : ℝ)) / (M : ℝ)) := by
          rw [real_div_eq_mul_inv _ _ hM0]
    dsimp [positivePhase]
    calc
      Complex.exp (Complex.I *
          ((((2 : ℝ) * Real.pi * (((n : ℤ) * t : ℤ) : ℝ) / (M : ℝ) : ℝ) : ℂ))) =
          Complex.exp (Complex.I *
            (((((n : ℤ) : ℝ) * (((2 : ℝ) * Real.pi * (t : ℝ)) / (M : ℝ)) : ℝ) : ℂ))) := by
              rw [hargReal]
      _ = Complex.exp (Complex.I *
          (((((n : ℤ) : ℝ) : ℂ) *
            ((((2 : ℝ) * Real.pi * (t : ℝ)) / (M : ℝ) : ℝ) : ℂ)))) := by
              rw [real_inclusion_mul]
      _ = Complex.exp (((((n : ℤ) : ℝ) : ℂ) *
          (Complex.I * (((((2 : ℝ) * Real.pi * (t : ℝ)) / (M : ℝ) : ℝ) : ℂ))))) := by
              congr 1
              ring
      _ = Complex.exp (Complex.I *
          (((((2 : ℝ) * Real.pi * (t : ℝ)) / (M : ℝ) : ℝ) : ℂ))) ^ n :=
            complex_exp_of_natural_number_multiple_is_power n _
  have phase_multiple (l : ℤ) : positivePhase ((M : ℤ) * l) = 1 := by
    have hMone : (1 : ℝ) ≤ (M : ℝ) :=
      inclusion_zz_to_rr_of_positive_is_at_least_one M
        (Nat.one_le_iff_ne_zero.mpr hM)
    have hM0 : (M : ℝ) ≠ 0 :=
      ne_of_gt (lt_of_lt_of_le zero_lt_one hMone)
    have hreal : ((2 : ℝ) * Real.pi * (((M : ℤ) * l : ℤ) : ℝ)) / (M : ℝ) =
        (2 : ℝ) * Real.pi * (l : ℝ) := by
      calc
        ((2 : ℝ) * Real.pi * (((M : ℤ) * l : ℤ) : ℝ)) / (M : ℝ) =
            ((2 : ℝ) * Real.pi * ((M : ℝ) * (l : ℝ))) / (M : ℝ) := by
              rw [inclusion_zz_to_rr_preserves_product]
              norm_cast
        _ = ((2 : ℝ) * Real.pi * ((M : ℝ) * (l : ℝ))) * (M : ℝ)⁻¹ := by
              rw [real_div_eq_mul_inv _ _ hM0]
        _ = ((2 : ℝ) * Real.pi * (l : ℝ)) * ((M : ℝ) * (M : ℝ)⁻¹) := by ring
        _ = ((2 : ℝ) * Real.pi * (l : ℝ)) * 1 := by rw [real_mul_inv_cancel _ hM0]
        _ = (2 : ℝ) * Real.pi * (l : ℝ) := mul_one _
    calc
      positivePhase ((M : ℤ) * l) =
          Complex.exp (Complex.I *
            ((((2 : ℝ) * Real.pi * (((M : ℤ) * l : ℤ) : ℝ) / (M : ℝ) : ℝ) : ℂ))) := rfl
      _ = Complex.exp (Complex.I *
          ((((2 : ℝ) * Real.pi * (l : ℝ) : ℝ) : ℂ))) := by rw [hreal]
      _ = 1 := exp_of_i_two_pi_integer_is_one l
  by_cases hdvd : (M : ℤ) ∣ k
  · -- (a) `M ∣ k`: 各項が `1`
    obtain ⟨l, hl⟩ := hdvd
    have hMone : (1 : ℝ) ≤ (M : ℝ) :=
      inclusion_zz_to_rr_of_positive_is_at_least_one M
        (Nat.one_le_iff_ne_zero.mpr hM)
    have hM0 : (M : ℝ) ≠ 0 :=
      ne_of_gt (lt_of_lt_of_le zero_lt_one hMone)
    have hl' : k = l * (M : ℤ) := by calc
      k = (M : ℤ) * l := hl
      _ = l * (M : ℤ) := mul_comm _ _
    have harg (j : Fin M) : positivePhase (finIndexToZZ M j * k) =
        Complex.exp (Complex.I *
          ((((2 : ℝ) * Real.pi * ((l * finIndexToZZ M j : ℤ) : ℝ) : ℝ) : ℂ))) := by
      have hreal : ((2 : ℝ) * Real.pi * ((finIndexToZZ M j * k : ℤ) : ℝ)) /
          (M : ℝ) = (2 : ℝ) * Real.pi * ((l * finIndexToZZ M j : ℤ) : ℝ) := by
        calc
          ((2 : ℝ) * Real.pi * ((finIndexToZZ M j * k : ℤ) : ℝ)) / (M : ℝ) =
              ((2 : ℝ) * Real.pi *
                ((finIndexToZZ M j * (l * M) : ℤ) : ℝ)) / (M : ℝ) := by rw [hl']
          _ = ((2 : ℝ) * Real.pi *
              ((finIndexToZZ M j : ℝ) * ((l * M : ℤ) : ℝ))) / (M : ℝ) := by
                rw [inclusion_zz_to_rr_preserves_product]
          _ = ((2 : ℝ) * Real.pi *
              ((finIndexToZZ M j : ℝ) * ((l : ℝ) * (M : ℝ)))) / (M : ℝ) := by
                rw [inclusion_zz_to_rr_preserves_product]
                norm_cast
          _ = ((2 : ℝ) * Real.pi *
              ((finIndexToZZ M j : ℝ) * ((l : ℝ) * (M : ℝ)))) * (M : ℝ)⁻¹ := by
                rw [real_div_eq_mul_inv _ _ hM0]
          _ = ((2 : ℝ) * Real.pi * ((l : ℝ) * (finIndexToZZ M j : ℝ))) *
              ((M : ℝ) * (M : ℝ)⁻¹) := by ring
          _ = ((2 : ℝ) * Real.pi * ((l : ℝ) * (finIndexToZZ M j : ℝ))) * 1 := by
                rw [real_mul_inv_cancel _ hM0]
          _ = (2 : ℝ) * Real.pi * ((l : ℝ) * (finIndexToZZ M j : ℝ)) := mul_one _
          _ = (2 : ℝ) * Real.pi * ((l * finIndexToZZ M j : ℤ) : ℝ) := by
                rw [inclusion_zz_to_rr_preserves_product]
      calc
        positivePhase (finIndexToZZ M j * k) =
            Complex.exp (Complex.I *
              ((((2 : ℝ) * Real.pi * ((finIndexToZZ M j * k : ℤ) : ℝ) /
                  (M : ℝ) : ℝ) : ℂ))) := rfl
        _ = Complex.exp (Complex.I *
            ((((2 : ℝ) * Real.pi * ((l * finIndexToZZ M j : ℤ) : ℝ) : ℝ) : ℂ))) :=
              by rw [hreal]
    calc
      (∑ j : Fin M, positivePhase (finIndexToZZ M j * k)) =
          ∑ j : Fin M, Complex.exp (Complex.I *
            ((((2 : ℝ) * Real.pi * ((l * finIndexToZZ M j : ℤ) : ℝ) : ℝ) : ℂ))) := by
              apply Finset.sum_congr rfl
              intro j _
              exact harg j
      _ = ∑ _j : Fin M, (1 : ℂ) := by
            apply Finset.sum_congr rfl
            intro j _
            exact exp_of_i_two_pi_integer_is_one (l * finIndexToZZ M j)
      _ = ∑ _j : Fin M, ((1 : ℝ) : ℂ) := rfl
      _ = ∑ _j' : Fin M, ((1 : ℝ) : ℂ) := rfl
      _ = ((∑ _j' : Fin M, (1 : ℝ) : ℝ) : ℂ) :=
        real_inclusion_of_finite_sum M (fun _ => 1)
      _ = ((((M : ℤ) : ℝ) : ℂ) * ((1 : ℝ) : ℂ)) := by
        rw [finite_sum_of_constant_real_number M 1 (Nat.pos_of_ne_zero hM)]
        exact (real_inclusion_mul _ _).symm
      _ = ((((M : ℤ) : ℝ) : ℂ)) := complex_numbers_form_a_field_mul_one _
      _ = (M : ℂ) * 1 := by simp
      _ = (M : ℂ) * deltaMod M k 0 := by rw [deltaMod, sub_zero, if_pos ⟨l, hl⟩]
  · -- (b) その他: 等比数列の和
    have hpow : ∀ j : Fin M,
        positivePhase (finIndexToZZ M j * k) = positivePhase k ^ ((j : ℕ) + 1) := by
      intro j
      have h : finIndexToZZ M j = inclusionNNtoZZ ((j : ℕ) + 1) := rfl
      rw [h, inclusionNNtoZZ_eq_natCast, positivePhase_natCast_mul]
    have hr1 : positivePhase k ≠ 1 := by
      intro h
      let x : ℝ := (2 * Real.pi * (k : ℝ)) / (M : ℝ)
      have hphase : positivePhase k = Complex.exp (Complex.I * (x : ℂ)) := by
        rfl
      have hcos : Real.cos x = 1 := by
        have hchain : (⟨1, 0⟩ : ℂ) =
            ⟨Real.cos x + (0 * Real.sin x - 1 * 0),
              0 + (0 * 0 + 1 * Real.sin x)⟩ := by
          calc
            (⟨1, 0⟩ : ℂ) = (1 : ℂ) := by
              rw [complex_one_eq_ofReal_one, complex_ofReal_eq_mk]
            _ = positivePhase k := h.symm
            _ = Complex.exp (Complex.I * (x : ℂ)) := hphase
            _ = (Real.cos x : ℂ) + Complex.I * (Real.sin x : ℂ) :=
              imported_real_euler x
            _ = (⟨Real.cos x, 0⟩ : ℂ) +
                (⟨0, 1⟩ : ℂ) * ⟨Real.sin x, 0⟩ := by
                  rw [complex_ofReal_eq_mk, complex_I_eq_mk, complex_ofReal_eq_mk]
            _ = (⟨Real.cos x, 0⟩ : ℂ) +
                ⟨0 * Real.sin x - 1 * 0, 0 * 0 + 1 * Real.sin x⟩ := by
                  rw [complex_mk_mul_mk]
            _ = ⟨Real.cos x + (0 * Real.sin x - 1 * 0),
                0 + (0 * 0 + 1 * Real.sin x)⟩ :=
                  complex_mk_add_mk _ _ _ _
        have hre' : Real.cos x + ((0 : ℝ) * Real.sin x - (1 : ℝ) * 0) = 1 := by
          exact ((complex_mk_eq_mk_iff 1 0 _ _).1 hchain).1.symm
        calc
          Real.cos x = Real.cos x + 0 := (add_zero _).symm
          _ = Real.cos x + (0 - 0) := by rw [real_minus_zero_is_self]
          _ = Real.cos x + (0 - (1 : ℝ) * 0) := by rw [real_times_zero_is_zero]
          _ = Real.cos x + (0 * Real.sin x - (1 : ℝ) * 0) := by
            rw [real_zero_times_is_zero]
          _ = 1 := hre'
      obtain ⟨m, hm⟩ := imported_real_cos_eq_one x hcos
      have hMpos : (0 : ℝ) < (M : ℝ) :=
        lt_of_lt_of_le zero_lt_one
          (inclusion_zz_to_rr_of_positive_is_at_least_one M
            (Nat.one_le_iff_ne_zero.mpr hM))
      have hpi : (2 : ℝ) * Real.pi ≠ 0 :=
        ne_of_gt (mul_pos (by norm_num) pi_is_positive)
      have hM0 : (M : ℝ) ≠ 0 := ne_of_gt hMpos
      have hMx : (M : ℝ) * x = (2 : ℝ) * Real.pi * (k : ℝ) := by
        calc
          (M : ℝ) * x = (M : ℝ) *
              (((2 : ℝ) * Real.pi * (k : ℝ)) / (M : ℝ)) := rfl
          _ = (M : ℝ) *
              (((2 : ℝ) * Real.pi * (k : ℝ)) * (M : ℝ)⁻¹) := by
                rw [real_div_eq_mul_inv _ _ hM0]
          _ = ((2 : ℝ) * Real.pi * (k : ℝ)) * ((M : ℝ) * (M : ℝ)⁻¹) := by ring
          _ = ((2 : ℝ) * Real.pi * (k : ℝ)) * 1 := by rw [real_mul_inv_cancel _ hM0]
          _ = (2 : ℝ) * Real.pi * (k : ℝ) := mul_one _
      have hscaled : ((2 : ℝ) * Real.pi) * (k : ℝ) =
          ((2 : ℝ) * Real.pi) * ((m : ℝ) * (M : ℝ)) := by
        calc
          ((2 : ℝ) * Real.pi) * (k : ℝ) = (M : ℝ) * x := by
            simpa only [mul_assoc] using hMx.symm
          _ = (M : ℝ) * ((2 : ℝ) * Real.pi * (m : ℝ)) := by rw [hm]
          _ = ((2 : ℝ) * Real.pi) * ((m : ℝ) * (M : ℝ)) := by ring
      have hkreal : (k : ℝ) = (m : ℝ) * (M : ℝ) :=
        mul_left_cancel₀ hpi hscaled
      let m' : ℤ := m
      have hkreal' : (k : ℝ) = (m' : ℝ) * (M : ℝ) := by
        simpa [m', mul_comm] using hkreal
      have hprod : (((m' * (M : ℤ) : ℤ) : ℝ)) =
          (m' : ℝ) * (M : ℝ) := inclusion_zz_to_rr_preserves_product m' M
      let a : ℤ := k - m' * M
      have ha0 : (a : ℝ) = 0 := by
        calc
          (a : ℝ) = (k : ℝ) - ((m' * M : ℤ) : ℝ) :=
            inclusion_zz_to_rr_preserves_difference k (m' * M)
          _ = 0 := by rw [hprod, hkreal']; ring
      have ha : a = 0 := by
        by_cases hap : 1 ≤ a
        · obtain ⟨n, hn⟩ : ∃ n : ℕ, (n : ℤ) = a :=
            ⟨a.toNat, Int.toNat_of_nonneg (by omega)⟩
          have hn1 : 1 ≤ n := by omega
          have ha1 := inclusion_zz_to_rr_of_positive_is_at_least_one n hn1
          have hnreal : (n : ℝ) = (a : ℝ) := by exact_mod_cast hn
          linarith
        · by_cases han : 1 ≤ -a
          · obtain ⟨n, hn⟩ : ∃ n : ℕ, (n : ℤ) = -a :=
              ⟨(-a).toNat, Int.toNat_of_nonneg (by omega)⟩
            have hn1 : 1 ≤ n := by omega
            have ha1 := inclusion_zz_to_rr_of_positive_is_at_least_one n hn1
            have hnreal : (n : ℝ) = ((-a : ℤ) : ℝ) := by exact_mod_cast hn
            have hneg : ((-a : ℤ) : ℝ) = 0 := by
              calc
                ((-a : ℤ) : ℝ) = (((0 : ℤ) - a : ℤ) : ℝ) := by rw [zero_sub]
                _ = ((0 : ℤ) : ℝ) - (a : ℝ) :=
                  inclusion_zz_to_rr_preserves_difference 0 a
                _ = (0 : ℝ) - (a : ℝ) := by rw [inclusion_zz_to_rr_zero_intCast]
                _ = (0 : ℝ) - 0 := by rw [ha0]
                _ = 0 := real_minus_zero_is_self 0
            linarith
          · omega
      exact hdvd (by
        refine ⟨m', ?_⟩
        dsimp [a] at ha
        calc k = m' * (M : ℤ) := by omega
          _ = (M : ℤ) * m' := mul_comm _ _)
    have hrM : positivePhase k ^ M = 1 := by
      rw [← positivePhase_natCast_mul]
      exact phase_multiple k
    have hMpred : M - 1 + 1 = M := Nat.sub_add_cancel (Nat.pos_of_ne_zero hM)
    have hgeo : 1 - positivePhase k ≠ 0 ∧
        (∑ j : Fin M, positivePhase k ^ (j.val + 1)) =
          positivePhase k * (1 - positivePhase k ^ M) / (1 - positivePhase k) := by
      have hgeo0 := finite_geometric_sum_in_cc (positivePhase k) hr1 (M - 1)
      rw [hMpred] at hgeo0
      exact hgeo0
    have hden : 1 - positivePhase k ≠ 0 := hgeo.1
    calc
      (∑ j : Fin M, positivePhase (finIndexToZZ M j * k)) =
          ∑ j : Fin M, positivePhase k ^ ((j : ℕ) + 1) := by
            apply Finset.sum_congr rfl
            intro j _
            exact hpow j
      _ = ∑ j' : Fin M, positivePhase k ^ ((j' : ℕ) + 1) := rfl
      _ =
          positivePhase k * (1 - positivePhase k ^ M) / (1 - positivePhase k) := hgeo.2
      _ = positivePhase k * (1 - 1) / (1 - positivePhase k) := by rw [hrM]
      _ = positivePhase k * (1 + (-1)) / (1 - positivePhase k) := by
        rw [sub_eq_add_neg]
      _ = positivePhase k * 0 / (1 - positivePhase k) := by
        rw [complex_numbers_form_a_field_add_neg]
      _ = 0 / (1 - positivePhase k) := by rw [complex_times_zero_is_zero]
      _ = 0 * (1 - positivePhase k)⁻¹ := by
        exact complex_div_eq_mul_inv _ _ hden
      _ = 0 := complex_zero_times_is_zero _
      _ = (M : ℂ) * 0 := (complex_times_zero_is_zero _).symm
      _ = (M : ℂ) * deltaMod M k 0 := by rw [deltaMod, sub_zero, if_neg hdvd]

/-- 正の虚指数の和から得る、転送行列の負の虚指数に使う形。 -/
theorem expPhase_sum {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    ∑ j : Fin M, expPhase M (finIndexToZZ M j * k) = (M : ℂ) * deltaMod M k 0 := by
  let positivePhase : ℤ → ℂ := fun t =>
    Complex.exp (Complex.I * ((((2 : ℝ) * Real.pi * (t : ℝ) / (M : ℝ) : ℝ) : ℂ)))
  have hsign (t : ℤ) : expPhase M t = positivePhase (-t) := by
    dsimp [expPhase, positivePhase]
    congr 1
    push_cast
    ring
  calc
    (∑ j : Fin M, expPhase M (finIndexToZZ M j * k)) =
        ∑ j : Fin M, positivePhase (finIndexToZZ M j * -k) := by
          apply Finset.sum_congr rfl
          intro j _
          rw [hsign]
          congr 1
          ring
    _ = (M : ℂ) * deltaMod M (-k) 0 := by
      have hpos := expPhasePositive_sum hM (-k)
      convert hpos using 1
      apply Finset.sum_congr rfl
      intro j _
      dsimp [positivePhase]
      rw [inclusion_zz_to_rr_preserves_product]
      ring
    _ = (M : ℂ) * deltaMod M k 0 := by simp [deltaMod]

end Ising2D
