/-
# `γ_2(-θ~_μ) = -\overline{γ_2(θ~_μ)}` とその帰結（**具体版**）

対応する人手証明のラベル: `relation_of_gamma_2_theta_tilde`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`Athetatilde_003_claim_relation_of_gamma2`）

**必要十分版**: `Ising2D/NecSuf/NegConjPair.lean`
（`Ising2D.NecSuf.mul_of_eq_neg_conj` / `sq_absOf_eq_neg_mul`）。
具体版は人手の鎖どおりに示し、必要十分版の特殊化としての導出は `ClaimRelationGamma2TildeFromNecSuf.lean` に置く
（このファイルは必要十分版を import しない）。

## 形式化の方針

* (1) は既存の `Ising2D.gamma2_neg_eq_neg_conj`（`EigenvalueProblem/ReductionToATheta/DefinitionThetaGamma.lean`）
  そのままである（人手証明も「008 章 `relation_of_gamma_2` と同じ計算で、
  `θ` が実数でありさえすれば成り立つ」と書いている）。
* 人手証明の `|γ_2(θ~_μ)|` は `Ising2D.absGamma2 K θ := √(normSq(γ_2(θ)))` として置く
  （`Complex.normSq` は既存ファイルで使われている API）。
* 本文に残る (1)〜(3) と負角の非零性を束ねた主の宣言は
  `ClaimRelationGamma2TildeAllParts.lean` にある。
* 本文から除いた偏角・複素平方根・負の二乗の不等式は
  `RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimRelationGamma2TildeUnusedPolarAndSquareRoot.lean` にある。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma2TildeNonzero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateTimesSelf
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation

namespace Ising2D

variable (K : IsingConst) (θ : ℝ)

/-- 人手証明の `|γ_2(θ)|`。 -/
noncomputable def absGamma2 : ℝ := Real.sqrt (Complex.normSq (gamma2 K θ))

/-- `|γ_2(θ)| ≥ 0`。 -/
theorem absGamma2_nonneg : 0 ≤ absGamma2 K θ :=
  (real_sqrt_nonneg_and_sq _ (Complex.normSq_nonneg _)).1

/-- **人手証明 (1)**: `γ_2(-θ~_μ) = -\overline{γ_2(θ~_μ)}`（既存の定理の特殊化）。 -/
theorem gamma2_neg_thetaTilde_eq (M : ℕ) (μ : ℤ) :
    gamma2 K (-thetaTilde M μ) = -star (gamma2 K (thetaTilde M μ)) :=
  gamma2_neg_eq_neg_conj K (thetaTilde M μ)

/-- **人手証明 (2) の等式**: `γ_2(θ)γ_2(-θ) = (-|γ_2(θ)|^2)_ℂ`（右辺は実数 `-|γ_2(θ)|^2` の像。人手の (2) と同じ形）。
人手の (2) の 9 行の鎖に 1 段ずつ対応する。`complex_numbers_form_a_field`（積の結合律・可換律）は、主張から取り出した
`complex_numbers_form_a_field_mul_assoc`・`complex_numbers_form_a_field_mul_comm` を当てる。
`complex_conjugate_times_self` は具体版 `complex_conjugate_times_self` を当てる。
必要十分版 `NecSuf.mul_of_eq_neg_conj` の特殊化としての導出は `ClaimRelationGamma2TildeFromNecSuf.lean` に置く。 -/
theorem gamma2_mul_gamma2_neg_eq_neg_absSq :
    gamma2 K θ * gamma2 K (-θ) = ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ) :=
  calc gamma2 K θ * gamma2 K (-θ)
      = gamma2 K θ * (-star (gamma2 K θ)) := by
        rw [gamma2_neg_eq_neg_conj K θ]                                      -- (1)
    _ = gamma2 K θ * (((-1 : ℝ) : ℂ) * star (gamma2 K θ)) := by
        rw [complex_neg_eq_ofReal_neg_one_mul (star (gamma2 K θ))]           -- `multiply_by_minus_one`
    _ = (gamma2 K θ * ((-1 : ℝ) : ℂ)) * star (gamma2 K θ) :=
        (complex_numbers_form_a_field_mul_assoc _ _ _).symm                                               -- `complex_numbers_form_a_field` の積の結合律
    _ = (((-1 : ℝ) : ℂ) * gamma2 K θ) * star (gamma2 K θ) := by
        rw [complex_numbers_form_a_field_mul_comm (gamma2 K θ) ((-1 : ℝ) : ℂ)]                            -- `complex_numbers_form_a_field` の積の可換律
    _ = ((-1 : ℝ) : ℂ) * (gamma2 K θ * star (gamma2 K θ)) :=
        complex_numbers_form_a_field_mul_assoc _ _ _                                                      -- `complex_numbers_form_a_field` の積の結合律
    _ = ((-1 : ℝ) : ℂ) * (star (gamma2 K θ) * gamma2 K θ) := by
        rw [complex_numbers_form_a_field_mul_comm (gamma2 K θ) (star (gamma2 K θ))]                       -- `complex_numbers_form_a_field` の積の可換律
    _ = ((-1 : ℝ) : ℂ) * ((absGamma2 K θ ^ 2 : ℝ) : ℂ) := by
        rw [complex_conjugate_times_self (gamma2 K θ)]; rfl
          -- `complex_conjugate_times_self`（`z → γ_2(θ)`）。`|γ_2(θ)|` の置き方 `absGamma2 K θ = √(normSq(γ_2(θ)))` は
          -- mathlib の `‖γ_2(θ)‖` の定義と同じ式なので、`‖γ_2(θ)‖` との読み替えは `rfl`
    _ = (((-1) * absGamma2 K θ ^ 2 : ℝ) : ℂ) :=
        real_inclusion_mul (-1) (absGamma2 K θ ^ 2)                          -- `real_inclusion_preserves_product`
    _ = ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ) := by
        rw [real_minus_one_times_is_negation]                                -- `real_minus_one_times_is_negation`（`a → |γ_2(θ)|^2`）

/-- **人手証明 (3) の `|γ_2(θ)| > 0`**: `γ_2(θ) ≠ 0_ℂ` なら `|γ_2(θ)| > 0`。
人手の 3 段に 1 段ずつ対応させる。
1. `|γ_2(θ)| ∈ ℝ_{≥0}`（`def_abs_arg`）: `absGamma2_nonneg`。
2. `γ_2(θ) ≠ 0_ℂ` と `abs_basic_properties` (3)（`|z| = 0 ⟺ z = 0_ℂ`）より `|γ_2(θ)| ≠ 0`。Lean の `|γ_2(θ)|` は `√(normSq γ_2(θ))` で、
   これは `‖γ_2(θ)‖` そのもの（`Complex.norm_def`）なので、(3) を `abs_basic_properties_eq_zero_iff`で受ける。
3. `≥ 0` かつ `≠ 0` なので `> 0`（ℝ の順序）。
必要十分版 `NecSuf.absOf_pos`（`NecSuf/NegConjPair.lean`）も同じ 3 段である。 -/
theorem absGamma2_pos_of_ne_zero (hga : gamma2 K θ ≠ 0) : 0 < absGamma2 K θ := by
  have h0 : 0 ≤ absGamma2 K θ := absGamma2_nonneg K θ        -- 段 1: `def_abs_arg`
  have hne : absGamma2 K θ ≠ 0 := by                          -- 段 2: `abs_basic_properties` (3)
    intro h
    apply hga
    have hn : ‖gamma2 K θ‖ = 0 := by rw [Complex.norm_def]; exact h   -- `|γ_2(θ)|` は `‖γ_2(θ)‖`
    exact (abs_basic_properties_eq_zero_iff (gamma2 K θ)).1 hn
  exact lt_of_le_of_ne h0 (Ne.symm hne)                       -- 段 3: ℝ の順序

/-- **人手証明 (3) の `|γ_2(θ~_μ)| > 0`**: `gamma_2_theta_tilde_nonzero` の `γ_2(θ~_μ) ≠ 0` に `absGamma2_pos_of_ne_zero` を当てる。 -/
theorem absGamma2_thetaTilde_pos (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    0 < absGamma2 P.const (thetaTilde M μ) :=
  absGamma2_pos_of_ne_zero P.const (thetaTilde M μ) (gamma2_thetaTilde_ne_zero P hM μ)


end Ising2D
