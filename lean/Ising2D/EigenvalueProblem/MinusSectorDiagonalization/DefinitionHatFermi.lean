/-
本文 `def_hat_P`・`def_hat_fermi` の具体版。

対応する人手証明（正本は `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`minus_sector_definition_hat_P`・`minus_sector_definition_hat_fermi`。

* `def_hat_P` は `hatPmat`。場合分けの二行を `hatPmat_of_nonzero`・`hatPmat_zero_mode` に、零モードの `P_0` の成分を
  `hatPmat_zero_mode_entries` に、段落「この定義は意味をもつ」を `hatPmat_diagonalizes_of_nonzero`
  （`gamma_2_theta_integer_momentum_nonzero` で `diagonalization_P_D_general_theta` の仮定が満たされる）と
  `hatPmat_diagonalizes_zero_mode`（`P_0` は仮定なしで `diagonalization_of_A_theta_zero_mode_signed` を満たす）に立てる。
* `def_hat_fermi` は `hatPsiDag`・`hatPsi`。本文が展開して書く係数の式を `hatPsiDag_of_nonzero`・`hatPsi_of_nonzero`
  （`μ ∈ 𝓜̂°`）と `hatPsiDag_zero_mode`・`hatPsi_zero_mode`（`μ = M_col`）に、段落「この定義は意味をもつ」の
  `r > 0` を `hatFermi_r_pos`、分母が `ℂ^×` に属することを `hatFermi_two_sqrt_ne_zero`・`hatFermi_two_sqrt_mul_b_ne_zero` に立てる。
* `aGeneralPmat` の第 2 行は `c γ_2(-θ)`（`c = 1/(2√M_col γ_2(-θ))`）の形で持つので、本文の `1/(2√M_col)` との一致には
  `γ_2(-θ_μ) ≠ 0_ℂ`（`relation_of_gamma_2_nonzero_general_theta` (2)）を使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimDiagonalizationPDGeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeSignedDiagonalization
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2IntegerMomentumNonzero
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRelationGamma2GeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet

namespace Ising2D

/-- **本文 `def_hat_P`**: `P̂_μ := P_A(θ_μ)`（`μ ∈ 𝓜̂°`）、`P̂_{M_col} := P_0`（零モード）。
`P_A(θ)` は `diagonalization_P_D_general_theta` の `aGeneralPmat`、`P_0` は
`diagonalization_of_A_theta_zero_mode_signed` の `zeroModeSignedP` である。 -/
noncomputable def hatPmat (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) : Matrix (Fin 2) (Fin 2) ℂ :=
  if μ = (M : ℤ) then zeroModeSignedP M hM else aGeneralPmat K (M : ℤ) (thetaInteger M μ)

/-- **本文 `def_hat_fermi`**: `(ψ̂_μ^†, ψ̂_μ) := (Ẑ_μ, Ŷ_μ) P̂_μ` の第 1 成分
`ψ̂_μ^† = (P̂_μ)_{11} Ẑ_μ + (P̂_μ)_{21} Ŷ_μ`（`def_pair_of_matrices_times_two_by_two_matrix` の展開）。 -/
noncomputable def hatPsiDag (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) : TensorPow M :=
  hatPmat K M hM μ 0 0 • integerHatZ M μ + hatPmat K M hM μ 1 0 • integerHatY M μ

/-- **本文 `def_hat_fermi`**: 第 2 成分 `ψ̂_μ = (P̂_μ)_{12} Ẑ_μ + (P̂_μ)_{22} Ŷ_μ`。 -/
noncomputable def hatPsi (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) : TensorPow M :=
  hatPmat K M hM μ 0 1 • integerHatZ M μ + hatPmat K M hM μ 1 1 • integerHatY M μ

/-! ## `def_hat_P` の場合分けと「この定義は意味をもつ」 -/

/-- 本文 `def_hat_P` の場合分けの第 1 行: `μ ∈ 𝓜̂°` では `P̂_μ = P_A(θ_μ)`。 -/
theorem hatPmat_of_nonzero (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    hatPmat K M hM μ = aGeneralPmat K (M : ℤ) (thetaInteger M μ) := by
  have hne : μ ≠ (M : ℤ) := by
    have h2 : μ ≤ (M : ℤ) - 1 := hμ.2
    omega
  rw [hatPmat, if_neg hne]

/-- 本文 `def_hat_P` の場合分けの第 2 行: `P̂_{M_col} = P_0`。 -/
theorem hatPmat_zero_mode (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) :
    hatPmat K M hM (M : ℤ) = zeroModeSignedP M hM := by
  rw [hatPmat, if_pos rfl]

/-- 本文 `diagonalization_of_A_theta_zero_mode_signed` の `P_0` の成分
（`P_0 = ((i t^{-1}, (-i) t^{-1}), (t^{-1}, t^{-1}))`、`t = 2_ℂ (√M_col)_ℂ`）。 -/
theorem hatPmat_zero_mode_entries (M : ℕ) (hM : 2 ≤ M) :
    zeroModeSignedP M hM =
      !![Complex.I * ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))⁻¹,
          -Complex.I * ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))⁻¹;
         ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))⁻¹,
          ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))⁻¹] := rfl

/-- 本文 `def_hat_P` の「この定義は意味をもつ」の `μ ∈ 𝓜̂°` の側:
`gamma_2_theta_integer_momentum_nonzero` により `γ_2(θ_μ) ≠ 0_ℂ` なので `diagonalization_P_D_general_theta` の仮定が満たされ、
`A(θ_μ) = P̂_μ D_A(θ_μ) P̂_μ^{-1}`。 -/
theorem hatPmat_diagonalizes_of_nonzero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    gamma2 P.const (thetaInteger M μ) ≠ 0 ∧
      AMat P.const (thetaInteger M μ)
        = hatPmat P.const M hM μ * aGeneralDmat P.const (thetaInteger M μ) * (hatPmat P.const M hM μ)⁻¹ := by
  have hγ : gamma2 P.const (thetaInteger M μ) ≠ 0 :=
    gamma2_thetaInteger_ne_zero P M hM μ hμ           -- (∵ gamma_2_theta_integer_momentum_nonzero)
  have hMZ : (2 : ℤ) ≤ (M : ℤ) := by exact_mod_cast hM
  refine ⟨hγ, ?_⟩
  rw [hatPmat_of_nonzero P.const M hM hμ]
  exact (diagonalization_P_D_general_theta P hMZ (thetaInteger M μ) hγ).2.2
                                                      -- (∵ diagonalization_P_D_general_theta (θ → θ_μ))

/-- 本文 `def_hat_P` の「この定義は意味をもつ」の零モードの側: `P_0` には仮定が無く、
`A(θ_{M_col}) = P̂_{M_col} D_0 P̂_{M_col}^{-1}`（`diagonalization_of_A_theta_zero_mode_signed`）。 -/
theorem hatPmat_diagonalizes_zero_mode (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) :
    AMat P.const (thetaInteger M (M : ℤ))
      = hatPmat P.const M hM (M : ℤ) * zeroModeSignedD P M hM * (hatPmat P.const M hM (M : ℤ))⁻¹ := by
  rw [hatPmat_zero_mode, ← inclusionNNtoZZ_eq_natCast M]
  exact (diagonalization_A_zero_mode_signed P M hM).2.2
                                                      -- (∵ diagonalization_of_A_theta_zero_mode_signed)

/-! ## `def_hat_fermi` の「この定義は意味をもつ」と係数の式 -/

/-- 本文 `def_hat_fermi` の「この定義は意味をもつ」: `μ ∈ 𝓜̂°` で `r = |γ_2(θ_μ)| > 0`
（`relation_of_gamma_2_nonzero_general_theta` (1)、`θ → θ_μ`）。 -/
theorem hatFermi_r_pos (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    0 < absGamma2 P.const (thetaInteger M μ) :=
  (relation_of_gamma_2_nonzero_general_theta P (thetaInteger M μ)
    (hatPmat_diagonalizes_of_nonzero P hM hμ).1).1

/-- 本文 `def_hat_fermi` の「この定義は意味をもつ」: 分母 `2√M_col = 2_ℂ (√M_col)_ℂ ∈ ℂ^×`。 -/
theorem hatFermi_two_sqrt_ne_zero {M : ℕ} (hM : 2 ≤ M) :
    (2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ) ≠ 0 := by
  have hpos : (0 : ℝ) < (M : ℝ) := by exact_mod_cast (lt_of_lt_of_le (by norm_num : 0 < 2) hM)
  exact mul_ne_zero two_ne_zero (Complex.ofReal_ne_zero.mpr (Real.sqrt_pos.2 hpos).ne')

/-- 本文 `def_hat_fermi` の「この定義は意味をもつ」: `μ ∈ 𝓜̂°` で分母 `2√M_col b ∈ ℂ^×`（`b = γ_2(-θ_μ)`）。 -/
theorem hatFermi_two_sqrt_mul_b_ne_zero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) * gamma2 P.const (-thetaInteger M μ) ≠ 0 :=
  mul_ne_zero (hatFermi_two_sqrt_ne_zero hM)
    (relation_of_gamma_2_nonzero_general_theta P (thetaInteger M μ)
      (hatPmat_diagonalizes_of_nonzero P hM hμ).1).2

/-- `aGeneralPmat` の成分を本文の `P_A(θ_μ)` の分数で読む（`μ ∈ 𝓜̂°`）。 -/
theorem hatPmat_entries_of_nonzero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    hatPmat P.const M hM μ 0 0
        = -((absGamma2 P.const (thetaInteger M μ) : ℝ) : ℂ)
            / (((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) * gamma2 P.const (-thetaInteger M μ))
      ∧ hatPmat P.const M hM μ 0 1
        = ((absGamma2 P.const (thetaInteger M μ) : ℝ) : ℂ)
            / (((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) * gamma2 P.const (-thetaInteger M μ))
      ∧ hatPmat P.const M hM μ 1 0 = 1 / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))
      ∧ hatPmat P.const M hM μ 1 1 = 1 / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) := by
  have hb : gamma2 P.const (-thetaInteger M μ) ≠ 0 :=
    right_ne_zero_of_mul (hatFermi_two_sqrt_mul_b_ne_zero P hM hμ)
  have hsq : sqrtMInt (M : ℤ) = ((Real.sqrt (M : ℝ) : ℝ) : ℂ) := by
    simp [sqrtMInt]
  rw [hatPmat_of_nonzero P.const M hM hμ]
  simp only [aGeneralPmat, aGeneralCols, aGeneralC, Matrix.of_apply, Matrix.cons_val_zero,
    Matrix.cons_val_one, Matrix.smul_cons, smul_eq_mul, Matrix.smul_empty, hsq]
  refine ⟨by ring, by ring, ?_, ?_⟩ <;> field_simp

/-- 本文 `def_hat_fermi` の `μ ∈ 𝓜̂°` の式:
`ψ̂_μ^† = (-r)/(2√M_col b) Ẑ_μ + 1/(2√M_col) Ŷ_μ`。 -/
theorem hatPsiDag_of_nonzero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    hatPsiDag P.const M hM μ
      = (-((absGamma2 P.const (thetaInteger M μ) : ℝ) : ℂ)
            / (((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) * gamma2 P.const (-thetaInteger M μ)))
            • integerHatZ M μ
        + (1 / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))) • integerHatY M μ := by
  obtain ⟨h00, -, h10, -⟩ := hatPmat_entries_of_nonzero P hM hμ
  rw [hatPsiDag, h00, h10]

/-- 本文 `def_hat_fermi` の `μ ∈ 𝓜̂°` の式:
`ψ̂_μ = (+r)/(2√M_col b) Ẑ_μ + 1/(2√M_col) Ŷ_μ`。 -/
theorem hatPsi_of_nonzero (P : IsingParam) {M : ℕ} (hM : 2 ≤ M) {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    hatPsi P.const M hM μ
      = (((absGamma2 P.const (thetaInteger M μ) : ℝ) : ℂ)
            / (((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ)) * gamma2 P.const (-thetaInteger M μ)))
            • integerHatZ M μ
        + (1 / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))) • integerHatY M μ := by
  obtain ⟨-, h01, -, h11⟩ := hatPmat_entries_of_nonzero P hM hμ
  rw [hatPsi, h01, h11]

/-- 本文 `def_hat_fermi` の零モードの式:
`ψ̂_{M_col}^† = i/(2√M_col) Ẑ_{M_col} + 1/(2√M_col) Ŷ_{M_col}`（係数は `P_0` の成分そのもの）。 -/
theorem hatPsiDag_zero_mode (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) :
    hatPsiDag K M hM (M : ℤ)
      = (Complex.I / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))) • integerHatZ M (M : ℤ)
        + (1 / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))) • integerHatY M (M : ℤ) := by
  rw [hatPsiDag, hatPmat_zero_mode, hatPmat_zero_mode_entries, div_eq_mul_inv, one_div]
  simp

/-- 本文 `def_hat_fermi` の零モードの式:
`ψ̂_{M_col} = (-i)/(2√M_col) Ẑ_{M_col} + 1/(2√M_col) Ŷ_{M_col}`。 -/
theorem hatPsi_zero_mode (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) :
    hatPsi K M hM (M : ℤ)
      = (-Complex.I / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))) • integerHatZ M (M : ℤ)
        + (1 / ((2 : ℂ) * ((Real.sqrt (M : ℝ) : ℝ) : ℂ))) • integerHatY M (M : ℤ) := by
  rw [hatPsi, hatPmat_zero_mode, hatPmat_zero_mode_entries, div_eq_mul_inv, one_div]
  simp

end Ising2D
