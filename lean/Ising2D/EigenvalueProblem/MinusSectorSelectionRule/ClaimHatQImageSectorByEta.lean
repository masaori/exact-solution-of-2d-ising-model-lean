/-
# `im Q̂_ε` のセクターは `η̂_ε` で決まる（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_hat_Q_image_sector_by_eta`、ラベル **`hat_Q_image_sector_by_eta`**）

人手の `im Q̂_ε` は Lean の `{y | ∃ x, y = Q̂_ε x}`（`Q̂_ε` は `HatFermiSetup.Qproj T`、`η̂_ε` は `HatFermiSetup.eta T`）、
`𝓕^{(+)}`・`𝓕^{(−)}` は `evenEigenvectors`・`oddEigenvectors`（`M_col ≥ 1` の引数は `HatFermiSetup` の `M_col ≥ 2` から渡す）。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備の `Q̂_ε y = y`（4 行）と `εy = σ_ℂ y`（6 行） | `Qproj_mulVec_of_mem_image`・`epsilon_mulVec_of_mem_image` |
| (1)(2) の `⇐` | `image_subset_odd_of_eta_eq_neg_one`・`image_subset_even_of_eta_eq_one` |
| `𝓕^{(+)} ∩ 𝓕^{(−)}` の元は零ベクトル（`2_ℂ y_i` の 3 行と `2_ℂ ≠ 0_ℂ`） | `two_ne_zero_complex_of_real`・`eq_zero_of_mem_even_of_mem_odd` |
| (1)(2) の `⇒`（`hat_Q_has_nonzero_fixed_column` で零ベクトルでなく `Q̂_ε q = q` を満たす `q` を取り、`q = Q̂_ε q` なので `q ∈ im Q̂_ε`、と背理法） | `eta_eq_neg_one_of_image_subset_odd`・`eta_eq_one_of_image_subset_even`（`q` は `hat_Q_has_nonzero_fixed_column` の具体版の主の宣言 `Ising2D.HatFermiSetup.hat_Q_has_nonzero_fixed_column` から取る） |
| 主張の全部 | `Ising2D.HatFermiSetup.hat_Q_image_sector_by_eta`（主の宣言） |
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonEigenvalueOnHatQ
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatQHasNonzeroFixedColumn
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionOddEigenvectors
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.EvenEigenvectors
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix

namespace Ising2D

open Matrix

/-- **本文 `hat_Q_image_sector_by_eta`** の `2_ℂ = (2)_ℂ ≠ 0_ℂ`（`real_two_is_nonzero` と `inclusion_rr_to_cc_is_injective`）。 -/
theorem two_ne_zero_complex_of_real : (2 : ℂ) ≠ 0 := by
  intro h
  apply real_two_is_nonzero
  apply inclusion_rr_to_cc_is_injective
  have htwo : (2 : ℂ) = ((2 : ℝ) : ℂ) := calc
    (2 : ℂ) = (1 : ℂ) + 1 := by norm_num
    _ = (((1 : ℝ) + 1 : ℝ) : ℂ) := real_inclusion_add 1 1
    _ = ((2 : ℝ) : ℂ) := by norm_num
  simpa only [Complex.ofReal_zero] using htwo.symm.trans h

/-- **本文 `hat_Q_image_sector_by_eta`** の「`𝓕^{(+)} ∩ 𝓕^{(−)}` の元 `y` は零ベクトル」。各成分で `y_i = −y_i`
（`def_matrix_negation`）、`2_ℂ y_i = y_i + y_i = (−y_i) + y_i = 0_ℂ`、`2_ℂ ≠ 0_ℂ` と体 `ℂ` で `y_i = 0_ℂ`。 -/
theorem eq_zero_of_mem_even_of_mem_odd {M : ℕ} (hM : 1 ≤ M) {y : Conf M → ℂ}
    (hp : y ∈ evenEigenvectors M hM) (hm : y ∈ oddEigenvectors M hM) : y = 0 := by
  have hy : y = -y := (show epsilon M *ᵥ y = y from hp).symm.trans (show epsilon M *ᵥ y = -y from hm)
                                                        -- `εy = y` かつ `εy = −y`
  funext i
  have hi : y i = -y i := congrFun hy i                 -- `def_matrix_negation` の第 `i` 成分
  have h2 : (2 : ℂ) * y i = 0 :=
    calc (2 : ℂ) * y i
        = (1 + 1) * y i := by rw [one_add_one_eq_two]   -- `2_ℂ := 1_ℂ + 1_ℂ`
      _ = 1 * y i + 1 * y i := complex_numbers_form_a_field_add_mul _ _ _
                                                        -- `complex_numbers_form_a_field` の分配律
      _ = y i + y i := by rw [complex_numbers_form_a_field_one_mul]
                                                        -- `complex_numbers_form_a_field` の乗法の単位元
      _ = (-y i) + y i := by
          conv_lhs => arg 1; rw [hi]                    -- `y_i = −y_i` を第 1 項へ
      _ = 0 := neg_add_self_complex (y i)               -- `negation_plus_self_is_zero_in_cc`（`x → y_i`）
  calc y i = (1 : ℂ) * y i := (complex_numbers_form_a_field_one_mul _).symm
    _ = ((2 : ℂ)⁻¹ * 2) * y i := by rw [complex_inv_mul_cancel 2 two_ne_zero_complex_of_real]
    _ = (2 : ℂ)⁻¹ * ((2 : ℂ) * y i) := complex_numbers_form_a_field_mul_assoc _ _ _
    _ = (2 : ℂ)⁻¹ * 0 := by rw [h2]
    _ = 0 := complex_times_zero_is_zero _

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- **本文 `hat_Q_image_sector_by_eta`** の準備の `Q̂_ε y = y` の 4 行の鎖（`y = Q̂_ε x`）。 -/
theorem Qproj_mulVec_of_mem_image {T : Finset (HatIdx M)} {y x : Conf M → ℂ} (hx : y = F.Qproj T *ᵥ x) :
    F.Qproj T *ᵥ y = y :=
  calc F.Qproj T *ᵥ y
      = F.Qproj T *ᵥ (F.Qproj T *ᵥ x) := by rw [hx]    -- `y = Q̂_ε x` の取り方
    _ = (F.Qproj T * F.Qproj T) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = F.Qproj T *ᵥ x := by rw [F.Qproj_mul_self T]   -- `hat_joint_eigenspace_decomposition` (1) の `Q̂_ε^2 = Q̂_ε`
    _ = y := hx.symm                                    -- `y = Q̂_ε x` の取り方

/-- **本文 `hat_Q_image_sector_by_eta`** の準備の `εy = σ_ℂ y` の 6 行の鎖（`σ ∈ {1, −1} ⊂ ℝ`、`η̂_ε = σ_ℂ`）。 -/
theorem epsilon_mulVec_of_mem_image {T : Finset (HatIdx M)} {σ : ℝ} (hσ : F.eta T = (σ : ℂ))
    {y : Conf M → ℂ} (hy : y ∈ {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x}) :
    epsilon M *ᵥ y = (σ : ℂ) • y := by
  obtain ⟨x, hx⟩ := hy
  have hfix := F.Qproj_mulVec_of_mem_image hx
  calc epsilon M *ᵥ y
      = epsilon M *ᵥ (F.Qproj T *ᵥ y) := by rw [hfix]   -- 直前の鎖の `Q̂_ε y = y`
    _ = (epsilon M * F.Qproj T) *ᵥ y := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (F.eta T • F.Qproj T) *ᵥ y := by rw [F.epsilon_mul_Qproj T]
                                                        -- `epsilon_eigenvalue_on_hat_Q` (1)
    _ = F.eta T • (F.Qproj T *ᵥ y) := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`
    _ = F.eta T • y := by rw [hfix]                     -- 直前の鎖の `Q̂_ε y = y`
    _ = (σ : ℂ) • y := by rw [hσ]                       -- `η̂_ε = σ_ℂ`

/-- **本文 `hat_Q_image_sector_by_eta`** の `𝓕^{(±)}` の定義の引数 `M_col ≥ 1`（`HatFermiSetup` の `M_col ≥ 2` から）。 -/
theorem one_le (F : HatFermiSetup M) : 1 ≤ M := le_trans (by norm_num) F.hM

/-- **本文 `hat_Q_image_sector_by_eta` (1) の `⇐`**: `η̂_ε = −1` なら `im Q̂_ε ⊆ 𝓕^{(−)}`
（準備の `σ → −1` と `negation_is_scalar_multiple_by_minus_one`）。 -/
theorem image_subset_odd_of_eta_eq_neg_one {T : Finset (HatIdx M)} (h : F.eta T = -1) :
    {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le := by
  intro y hy
  have hσ : F.eta T = ((-1 : ℝ) : ℂ) := by rw [h]; push_cast; rfl
  show epsilon M *ᵥ y = -y
  rw [F.epsilon_mulVec_of_mem_image hσ hy]
  push_cast
  funext i
  have hi := congrArg (fun A : TensorPow M => A i i)
    (neg_eq_neg_one_smul_tensorPow (fun a _ => y a))
  simpa only [Pi.neg_apply, Pi.smul_apply, Matrix.neg_apply, Matrix.smul_apply, smul_eq_mul] using hi.symm

/-- **本文 `hat_Q_image_sector_by_eta` (2) の `⇐`**: `η̂_ε = 1` なら `im Q̂_ε ⊆ 𝓕^{(+)}`（準備の `σ → 1` と `scalar_multiple_by_one`）。 -/
theorem image_subset_even_of_eta_eq_one {T : Finset (HatIdx M)} (h : F.eta T = 1) :
    {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ evenEigenvectors M F.one_le := by
  intro y hy
  have hσ : F.eta T = ((1 : ℝ) : ℂ) := by rw [h]; push_cast; rfl
  show epsilon M *ᵥ y = y
  rw [F.epsilon_mulVec_of_mem_image hσ hy]
  push_cast
  funext i
  have hi := congrArg (fun A : TensorPow M => A i i)
    (one_smul_tensorPow (fun a _ => y a))
  simpa only [Pi.smul_apply, Matrix.smul_apply, smul_eq_mul] using hi

/-- **本文 `hat_Q_image_sector_by_eta` (1) の `⇒`**: `im Q̂_ε ⊆ 𝓕^{(−)}` なら `η̂_ε = −1`。
`hat_Q_has_nonzero_fixed_column` で零ベクトルでなく `Q̂_ε q = q` を満たす `q` を取り（`q = Q̂_ε q` なので `q ∈ im Q̂_ε`）、
`η̂_ε = +1` なら (2) の `⇐` で `q ∈ 𝓕^{(+)}` となり、`𝓕^{(+)} ∩ 𝓕^{(−)}` の元は零ベクトルなので矛盾。 -/
theorem eta_eq_neg_one_of_image_subset_odd {T : Finset (HatIdx M)}
    (h : {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le) : F.eta T = -1 := by
  obtain ⟨q, hq0, hqfix, _⟩ := F.hat_Q_has_nonzero_fixed_column T
                                                        -- `hat_Q_has_nonzero_fixed_column`: `q ≠ O` と `Q̂_ε q = q`
  have hq : q ∈ {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} := ⟨q, hqfix.symm⟩
                                                        -- `q = Q̂_ε q` なので `q ∈ im Q̂_ε`
  rcases F.eta_mem T with h1 | h1
  · exact absurd (eq_zero_of_mem_even_of_mem_odd F.one_le (F.image_subset_even_of_eta_eq_one h1 hq) (h hq)) hq0
  · exact h1

/-- **本文 `hat_Q_image_sector_by_eta` (2) の `⇒`**: `im Q̂_ε ⊆ 𝓕^{(+)}` なら `η̂_ε = 1`（(1) の `⇒` と同じ）。 -/
theorem eta_eq_one_of_image_subset_even {T : Finset (HatIdx M)}
    (h : {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ evenEigenvectors M F.one_le) : F.eta T = 1 := by
  obtain ⟨q, hq0, hqfix, _⟩ := F.hat_Q_has_nonzero_fixed_column T
                                                        -- `hat_Q_has_nonzero_fixed_column`: `q ≠ O` と `Q̂_ε q = q`
  have hq : q ∈ {y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} := ⟨q, hqfix.symm⟩
                                                        -- `q = Q̂_ε q` なので `q ∈ im Q̂_ε`
  rcases F.eta_mem T with h1 | h1
  · exact h1
  · exact absurd (eq_zero_of_mem_even_of_mem_odd F.one_le (h hq) (F.image_subset_odd_of_eta_eq_neg_one h1 hq)) hq0

/-- **本文 `hat_Q_image_sector_by_eta`**（主の宣言）: (1) `im Q̂_ε ⊆ 𝓕^{(−)} ⇔ η̂_ε = −1`、
(2) `im Q̂_ε ⊆ 𝓕^{(+)} ⇔ η̂_ε = +1`。 -/
theorem hat_Q_image_sector_by_eta (T : Finset (HatIdx M)) :
    ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le ↔ F.eta T = -1) ∧
    ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ evenEigenvectors M F.one_le ↔ F.eta T = 1) :=
  ⟨⟨F.eta_eq_neg_one_of_image_subset_odd, F.image_subset_odd_of_eta_eq_neg_one⟩,
    ⟨F.eta_eq_one_of_image_subset_even, F.image_subset_even_of_eta_eq_one⟩⟩

end HatFermiSetup

end Ising2D
