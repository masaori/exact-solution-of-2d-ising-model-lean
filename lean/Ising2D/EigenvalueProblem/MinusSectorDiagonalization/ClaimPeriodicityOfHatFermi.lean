/-
本文 `periodicity_of_hat_fermi` の具体版。

対応する人手証明（正本は `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`minus_sector_claim_periodicity_of_hat_fermi`。

* 共役添字 `μ̄` は `def_hat_index_set` の具体版 `integerMomentumConjugateIndex`、`θ_μ` は `thetaInteger`、
  `γ_1` は ℝ の値の `gamma1R`、`γ_2` は `gamma2`、`γ` は `gammaFn` である。
* 本文の証明の三つのまとまり（準備・零モードの場合・`μ ∈ 𝓜̂°` の場合）を、それぞれ
  `thetaInteger_conjugate_eq_neg_add_two_pi`・`hatFermi_conjugate_index_zero_mode`・`hatFermi_conjugate_index_nonzero`
  に立て、主の宣言 `periodicity_of_hat_fermi` で二つの場合を合わせる。
* 本文の準備は `λ, κ ∈ 𝓜̂°`、`κ = M_col - λ` について述べる。Lean の準備の鎖は添字の範囲を使わないので、
  仮定に置かない（`thetaInteger_conjugate` も範囲を仮定しない）。
* `periodicity_of_check_fermi` (1) は、その具体版の `gamma2_add_two_pi_mul_int`（`γ_2` 側）と
  `gamma1R_add_two_pi_mul_int`（`γ_1` 側）を使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConjugateIndexOfHatZY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2AtZeroModeIsISinhZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckFermi
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- 本文 `periodicity_of_hat_fermi` の準備の角度の鎖: `θ_{M_col - λ} = (-θ_λ) + 2π(1)_ℝ`（本文の 5 行）。 -/
theorem thetaInteger_conjugate_eq_neg_add_two_pi (M : ℕ) (hM : 2 ≤ M) (lam : ℤ) :
    thetaInteger M ((M : ℤ) - lam) = -thetaInteger M lam + 2 * Real.pi * ((1 : ℤ) : ℝ) :=
  calc thetaInteger M ((M : ℤ) - lam)
      = 2 * Real.pi - thetaInteger M lam := thetaInteger_conjugate M hM lam
        -- 1 行目: (∵ conjugate_index_of_hat_Z_Y (1) (μ → λ))
    _ = 2 * Real.pi + (-thetaInteger M lam) := real_sub_eq_add_neg (2 * Real.pi) (thetaInteger M lam)
        -- 2 行目: (∵ def_real_difference (y → 2π, z → θ_λ))
    _ = (-thetaInteger M lam) + 2 * Real.pi := add_comm (2 * Real.pi) (-thetaInteger M lam)
        -- 3 行目: (∵ ℝ の加法の交換律 p + q = q + p (p → 2π, q → -θ_λ)（set_and_algebra_notation）)
    _ = (-thetaInteger M lam) + 2 * Real.pi * 1 := by
        rw [mul_one]
        -- 4 行目: (∵ 1_ℝ は ℝ の乗法の単位元 p·1 = p (p → 2π)（set_and_algebra_notation）を右辺から左辺へ)
    _ = -thetaInteger M lam + 2 * Real.pi * ((1 : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_of_one_intCast]
        -- 5 行目: (∵ inclusion_zz_to_rr_of_one の ι_{ℤ→ℝ}(1_ℤ) = 1_ℝ を右辺から左辺へ)

/-- 本文 `periodicity_of_hat_fermi` の零モード `μ = M_col` の場合（本文の 4 本の鎖）。 -/
theorem hatFermi_conjugate_index_zero_mode (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    gamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M (M : ℤ)))
        = gamma2 P.const (-thetaInteger M (M : ℤ))
      ∧ gamma2 P.const (-thetaInteger M (integerMomentumConjugateIndex M (M : ℤ)))
        = gamma2 P.const (thetaInteger M (M : ℤ))
      ∧ gamma1R P.const (thetaInteger M (integerMomentumConjugateIndex M (M : ℤ)))
        = gamma1R P.const (thetaInteger M (M : ℤ))
      ∧ gammaFn P (thetaInteger M (integerMomentumConjugateIndex M (M : ℤ)))
        = gammaFn P (thetaInteger M (M : ℤ)) := by
  -- 本文の `γ_2(±θ_{M_col}) = i (sinh e(0))_ℂ` は、零モードの角を `thetaInteger M (inclusionNNtoZZ M)` で書いた具体版を
  -- `inclusionNNtoZZ M = (M : ℤ)` で読む。
  have h1 : gamma2 P.const (thetaInteger M (M : ℤ))
      = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) := by
    rw [← inclusionNNtoZZ_eq_natCast M]
    exact gamma2_integer_zero_mode_eq_I_sinh P M hM
  have h2 : gamma2 P.const (-thetaInteger M (M : ℤ))
      = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) := by
    rw [← inclusionNNtoZZ_eq_natCast M]
    exact gamma2_neg_integer_zero_mode_eq_I_sinh P M hM
  refine ⟨?_, ?_, ?_, ?_⟩
  · calc gamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M (M : ℤ)))
        = gamma2 P.const (thetaInteger M (M : ℤ)) := by
          rw [integerMomentumConjugateIndex_zero]
          -- (∵ μ̄ = M_col)
      _ = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) := h1
          -- (∵ gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy (1))
      _ = gamma2 P.const (-thetaInteger M (M : ℤ)) := h2.symm
          -- (∵ gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy (2) を右辺から左辺へ)
          -- 本文の最後の行 (∵ μ = M_col) は、Lean では μ を M_col と書いてあるので要らない
  · calc gamma2 P.const (-thetaInteger M (integerMomentumConjugateIndex M (M : ℤ)))
        = gamma2 P.const (-thetaInteger M (M : ℤ)) := by
          rw [integerMomentumConjugateIndex_zero]
          -- (∵ μ̄ = M_col)
      _ = Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ) := h2
          -- (∵ gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy (2))
      _ = gamma2 P.const (thetaInteger M (M : ℤ)) := h1.symm
          -- (∵ gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy (1) を右辺から左辺へ)
  · -- γ_1(θ_μ̄) = γ_1(θ_μ) (∵ μ̄ = μ)
    rw [integerMomentumConjugateIndex_zero]
  · -- γ(θ_μ̄) = γ(θ_μ) (∵ μ̄ = μ)
    rw [integerMomentumConjugateIndex_zero]

/-- 本文 `periodicity_of_hat_fermi` の `μ ∈ 𝓜̂°` の場合（本文の 4 本の鎖）。 -/
theorem hatFermi_conjugate_index_nonzero (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    gamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma2 P.const (-thetaInteger M μ)
      ∧ gamma2 P.const (-thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma2 P.const (thetaInteger M μ)
      ∧ gamma1R P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma1R P.const (thetaInteger M μ)
      ∧ gammaFn P (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gammaFn P (thetaInteger M μ) := by
  -- ν := μ̄ = M_col - μ（def_hat_index_set の共役添字。μ ∈ 𝓜̂° なので μ ≠ M_col）
  have hne : μ ≠ (M : ℤ) := by
    have hle : μ ≤ (M : ℤ) - 1 := hμ.2
    omega
  have hν : integerMomentumConjugateIndex M μ = (M : ℤ) - μ := by
    rw [integerMomentumConjugateIndex, if_neg hne]
  -- 共役添字の対合 M_col - ν = μ（ν = M_col - μ）
  have hinv : (M : ℤ) - ((M : ℤ) - μ) = μ := sub_sub_cancel (M : ℤ) μ
  -- 準備の鎖を (λ, κ) → (ν, μ) で
  have hprepνμ : thetaInteger M μ
      = -thetaInteger M ((M : ℤ) - μ) + 2 * Real.pi * ((1 : ℤ) : ℝ) := by
    have h := thetaInteger_conjugate_eq_neg_add_two_pi M hM ((M : ℤ) - μ)
    rw [hinv] at h
    exact h
  -- γ_1 の鎖
  have hγ1 : gamma1R P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
      = gamma1R P.const (thetaInteger M μ) :=
    calc gamma1R P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma1R P.const (thetaInteger M ((M : ℤ) - μ)) := by
          rw [hν]
          -- 1 行目: (∵ ν := μ̄)
      _ = gamma1R P.const (-thetaInteger M μ + 2 * Real.pi * ((1 : ℤ) : ℝ)) := by
          rw [thetaInteger_conjugate_eq_neg_add_two_pi M hM μ]
          -- 2 行目: (∵ 準備の鎖を (λ, κ) → (μ, ν) で)
      _ = gamma1R P.const (-thetaInteger M μ) :=
          gamma1R_add_two_pi_mul_int P.const (-thetaInteger M μ) 1
          -- 3 行目: (∵ periodicity_of_check_fermi (1) (θ → -θ_μ, k → 1))
      _ = P.const.c1 * P.const.c2star
            - P.const.s1 * P.const.s2star * Real.cos (-thetaInteger M μ) := rfl
          -- 4 行目: (∵ def_gamma1_gamma2_of_theta を -θ_μ に適用)
      _ = P.const.c1 * P.const.c2star
            - P.const.s1 * P.const.s2star * Real.cos (thetaInteger M μ) := by
          rw [imported_real_cos_neg (thetaInteger M μ)]
          -- 5 行目: (∵ real_cos_sin_and_pi_used_without_proof の偶奇性 (θ → θ_μ))
      _ = gamma1R P.const (thetaInteger M μ) := rfl
          -- 6 行目: (∵ def_gamma1_gamma2_of_theta)
  refine ⟨?_, ?_, hγ1, ?_⟩
  · calc gamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma2 P.const (thetaInteger M ((M : ℤ) - μ)) := by
          rw [hν]
          -- 1 行目: (∵ ν := μ̄)
      _ = gamma2 P.const (-thetaInteger M μ + 2 * Real.pi * ((1 : ℤ) : ℝ)) := by
          rw [thetaInteger_conjugate_eq_neg_add_two_pi M hM μ]
          -- 2 行目: (∵ 準備の鎖を (λ, κ) → (μ, ν) で)
      _ = gamma2 P.const (-thetaInteger M μ) :=
          gamma2_add_two_pi_mul_int P.const (-thetaInteger M μ) 1
          -- 3 行目: (∵ periodicity_of_check_fermi (1) (θ → -θ_μ, k → 1))
  · calc gamma2 P.const (-thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma2 P.const (-thetaInteger M ((M : ℤ) - μ)) := by
          rw [hν]
          -- 1 行目: (∵ ν := μ̄)
      _ = gamma2 P.const (-thetaInteger M ((M : ℤ) - μ) + 2 * Real.pi * ((1 : ℤ) : ℝ)) :=
          (gamma2_add_two_pi_mul_int P.const (-thetaInteger M ((M : ℤ) - μ)) 1).symm
          -- 2 行目: (∵ periodicity_of_check_fermi (1) (θ → -θ_ν, k → 1) を右辺から左辺へ)
      _ = gamma2 P.const (thetaInteger M μ) := by
          rw [← hprepνμ]
          -- 3 行目: (∵ 準備の鎖を (λ, κ) → (ν, μ) で、右辺から左辺へ)
  · calc gammaFn P (thetaInteger M (integerMomentumConjugateIndex M μ))
        = Real.arcosh (gamma1R P.const (thetaInteger M (integerMomentumConjugateIndex M μ))) := rfl
          -- 1 行目: (∵ def_gamma_theta)
      _ = Real.arcosh (gamma1R P.const (thetaInteger M μ)) := by
          rw [hγ1]
          -- 2 行目: (∵ 上の γ_1 の鎖)
      _ = gammaFn P (thetaInteger M μ) := rfl
          -- 3 行目: (∵ def_gamma_theta)

/-- 本文 `periodicity_of_hat_fermi`: `μ ∈ 𝓜̂` について
`γ_2(θ_μ̄) = γ_2(-θ_μ)`、`γ_2(-θ_μ̄) = γ_2(θ_μ)`、`γ_1(θ_μ̄) = γ_1(θ_μ)`、`γ(θ_μ̄) = γ(θ_μ)`。 -/
theorem periodicity_of_hat_fermi (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumIndex M μ) :
    gamma2 P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma2 P.const (-thetaInteger M μ)
      ∧ gamma2 P.const (-thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma2 P.const (thetaInteger M μ)
      ∧ gamma1R P.const (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gamma1R P.const (thetaInteger M μ)
      ∧ gammaFn P (thetaInteger M (integerMomentumConjugateIndex M μ))
        = gammaFn P (thetaInteger M μ) := by
  by_cases hzero : μ = (M : ℤ)
  · -- 零モード μ = M_col の場合
    subst hzero
    exact hatFermi_conjugate_index_zero_mode P M hM
  · -- μ ∈ 𝓜̂° の場合（𝓜̂ = 𝓜̂° ∪ {M_col}）
    have hμ' : IntegerMomentumNonzeroIndex M μ := by
      have h1 : 1 ≤ μ := hμ.1
      have h2 : μ ≤ (M : ℤ) := hμ.2
      exact ⟨h1, by omega⟩
    exact hatFermi_conjugate_index_nonzero P M hM hμ'

end Ising2D
