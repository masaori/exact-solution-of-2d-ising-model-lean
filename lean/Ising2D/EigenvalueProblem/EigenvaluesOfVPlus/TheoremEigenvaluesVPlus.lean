/-
# `V^{(+)}` の固有値（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`eigenvalues_of_V_plus`（`evenEigen_010_theorem_...`）。

**必要十分版**は `Ising2D/NecSuf/SimpleEigenvalue.lean` の
`NecSuf.sum_weight_le_univ` / `NecSuf.sum_weight_empty_le`（大小比較の核）と、
`Ising2D/NecSuf/JointEigenspace.lean`（固有関係そのもの）。

## 章 009 との違い

章 009 の `eigenvalues_of_V` に対して、
- 重複度が `2^{M-m}` から `1` に（`m = M`）、
- 和の範囲が `I` から `𝓜̌ = {1,…,M}` に、
- `γ(θ~_μ) > 0` が狭義なので大小比較も狭義に（`TheoremMaxEigenvalueSimple.lean` の `checkBigLambda_lt_checkBigLambda_univ`）
なる。狭義性は同じファイルの単純性の根拠である。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimConstantCEvenSector
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGammaThetaTildeMuPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealOneMinusHalfIsHalf
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpStrictlyIncreasing

import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckG

namespace Ising2D

open Matrix
open scoped ComplexOrder

section EigenVPlus

variable {M : ℕ}

/-- **原文 `def_check_Lambda_epsilon` の `Λ̌_ε`**:
`Λ̌_ε = (2 sinh 2K_2)^{M/2} exp(Σ_{μ∈𝓜̌} γ(θ~_μ) h(ε(μ)))`（指数の中は `ǧ(ε)`、Lean の `F.gval g T`）。 -/
noncomputable def checkBigLambda (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) (s2 : ℝ)
    (T : Finset (CheckIdx M)) : ℝ :=
  ((2 * s2) ^ ((M : ℝ) / 2) : ℝ) * Real.exp (F.gval g T)

/-- **原文 `eigenvalues_of_V_plus` (1)**: `V^{(+)} Q̌_ε = (Λ̌_ε)_ℂ Q̌_ε`。

人手の (1) の第一の鎖（9 行）と 1 対 1 である（calc は 6 段。1〜5 行目が 1 段ずつ、6・7・9 行目が最後の 1 段、8 行目は無い）。人手の 6・7・9 行目（`a` の置き方、`ǧ(ε)` の定義、`Λ̌_ε` の定義）は、
Lean では `checkBigLambda` の定義（`ǧ(ε)` を `F.gval g T` で書く）の展開 `rfl` の 1 段が受け持つ。人手の 8 行目（`s_2 = sinh 2K_2`）に当たる段は無い。
Lean の `VPlus`・`checkBigLambda` は `s2` を `K_2` から独立な引数に取り、主張は全ての `s2 > 0` について述べるからである。
`c ≠ 0` は人手の `c ∈ ℂ^×` の前提である。 -/
theorem VPlus_mul_Qproj (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℝ} {s2 : ℝ} {c : ℂ}
    (hs2 : 0 < s2)
    (hVeq : VPlus M s2 (K1 : ℂ) (K2star : ℂ) = c • F.Vprime g) (hcne : c ≠ 0)
    (T : Finset (CheckIdx M)) :
    VPlus M s2 (K1 : ℂ) (K2star : ℂ) * F.Qproj T
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T := by
  have hc := constant_c_value_even_sector F g hs2 hVeq hcne
  calc VPlus M s2 (K1 : ℂ) (K2star : ℂ) * F.Qproj T
      = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • F.Vprime g) * F.Qproj T := by
        rw [hVeq, hc]                                                 -- `constant_c_value_even_sector`
    _ = (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • (F.Vprime g * F.Qproj T) :=
        smul_mul_matrix_tensorPow _ _ _                               -- `scalar_multiple_factors_out_of_left_factor`
    _ = (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • (((Real.exp (F.gval g T) : ℝ) : ℂ) • F.Qproj T) := by
        rw [((F.eigenvalues_of_check_Vprime g).1 T).1]               -- `eigenvalues_of_check_Vprime` の `V̌'Q̌_ε = (exp ǧ(ε))_ℂ Q̌_ε`
    _ = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) * ((Real.exp (F.gval g T) : ℝ) : ℂ)) • F.Qproj T :=
        scalar_multiple_is_associative_tensorPow _ _ _                -- `scalar_multiple_is_associative`
    _ = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) * Real.exp (F.gval g T) : ℝ) : ℂ) • F.Qproj T := by
        rw [real_inclusion_mul]                                       -- `real_inclusion_preserves_product`
    _ = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T := rfl         -- 人手の 6・7・9 行目（`checkBigLambda` の定義。8 行目は `s2` が引数なので無い）

/-- **原文 `eigenvalues_of_V_plus` (1)** の右から掛ける形 `Q̌_ε V^{(+)} = (Λ̌_ε)_ℂ Q̌_ε`（単純性の証明で使う）。

人手の (1) の第二の鎖（9 行）と 1 対 1 である（calc の段の割り当ては第一の鎖と同じ）。2 行目は `scalar_multiple_factors_out_of_right_factor`、3 行目は
`eigenvalues_of_check_Vprime` の `Q̌_εV̌' = (exp ǧ(ε))_ℂ Q̌_ε` で、4 行目からは第一の鎖と同じ行である（8 行目の段が無いことも同じ）。 -/
theorem Qproj_mul_VPlus (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℝ} {s2 : ℝ} {c : ℂ}
    (hs2 : 0 < s2)
    (hVeq : VPlus M s2 (K1 : ℂ) (K2star : ℂ) = c • F.Vprime g) (hcne : c ≠ 0)
    (T : Finset (CheckIdx M)) :
    F.Qproj T * VPlus M s2 (K1 : ℂ) (K2star : ℂ)
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T := by
  have hc := constant_c_value_even_sector F g hs2 hVeq hcne
  calc F.Qproj T * VPlus M s2 (K1 : ℂ) (K2star : ℂ)
      = F.Qproj T * ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • F.Vprime g) := by
        rw [hVeq, hc]                                                 -- `constant_c_value_even_sector`
    _ = (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • (F.Qproj T * F.Vprime g) :=
        mul_smul_matrix_tensorPow _ _ _                               -- `scalar_multiple_factors_out_of_right_factor`
    _ = (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • (((Real.exp (F.gval g T) : ℝ) : ℂ) • F.Qproj T) := by
        rw [((F.eigenvalues_of_check_Vprime g).1 T).2]               -- `eigenvalues_of_check_Vprime` の `Q̌_εV̌' = (exp ǧ(ε))_ℂ Q̌_ε`
    _ = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) * ((Real.exp (F.gval g T) : ℝ) : ℂ)) • F.Qproj T :=
        scalar_multiple_is_associative_tensorPow _ _ _                -- `scalar_multiple_is_associative`
    _ = ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) * Real.exp (F.gval g T) : ℝ) : ℂ) • F.Qproj T := by
        rw [real_inclusion_mul]                                       -- `real_inclusion_preserves_product`
    _ = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T := rfl         -- 人手の 6・7・9 行目（`checkBigLambda` の定義。8 行目は `s2` が引数なので無い）

/-- `def_check_Lambda_epsilon` で使う指数の中身を本文の `def_check_g` に戻す。 -/
theorem checkBigLambda_eq_checkG (F : CheckFermiSetup M) (P : IsingParam)
    (hM2 : 2 ≤ M) (s2 : ℝ) (T : Finset (CheckIdx M)) :
    checkBigLambda F (fun i => gammaTilde P M i.1) s2 T =
      (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (checkG P M hM2 T) := by
  rw [checkBigLambda, checkG_eq_gval]


/-- 人手の `h(1) - h(0) = ½ - h(0) = ½ - (−(½)) = 1` の 3 行（`def_half_sign_of_binary_value` を 2 回と ℝ の計算）。 -/
theorem halfSign_one_sub_halfSign_zero : halfSign 1 - halfSign 0 = 1 :=
  calc halfSign 1 - halfSign 0
      = 1 / 2 - halfSign 0 := by rw [halfSign_one]       -- `def_half_sign_of_binary_value` の `h(1) := ½`
    _ = 1 / 2 - (-(1 / 2)) := by rw [halfSign_zero]     -- `def_half_sign_of_binary_value` の `h(0) := −(½)`
    _ = 1 := by norm_num                                -- ℝ で `½ − (−(½)) = 1`

/-- 人手の大小の比較の前置き: `h(1) - h(ε(μ)) ≥ 0`（`ε(μ) = 1` なら `h(1) - h(1) = 0`、`ε(μ) = 0` なら `h(1) - h(0) = 1`）。 -/
theorem halfSign_one_sub_nonneg (e : Fin 2) : 0 ≤ halfSign 1 - halfSign e := by
  fin_cases e
  · show 0 ≤ halfSign 1 - halfSign 0
    rw [halfSign_one_sub_halfSign_zero]; exact real_zero_less_than_one.le   -- `ε(μ) = 0`: `h(1) - h(0) = 1`
  · show 0 ≤ halfSign 1 - halfSign 1
    rw [sub_self]                                       -- `ε(μ) = 1`: ℝ で `a − a = 0`

/-- 人手の大小の比較の前置き: `h(ε(μ)) - h(0) ≥ 0`（`ε(μ) = 1` なら `h(1) - h(0) = 1`、`ε(μ) = 0` なら `h(0) - h(0) = 0`）。 -/
theorem halfSign_sub_zero_nonneg (e : Fin 2) : 0 ≤ halfSign e - halfSign 0 := by
  fin_cases e
  · show 0 ≤ halfSign 0 - halfSign 0
    rw [sub_self]                                       -- `ε(μ) = 0`: ℝ で `a − a = 0`
  · show 0 ≤ halfSign 1 - halfSign 0
    rw [halfSign_one_sub_halfSign_zero]; exact real_zero_less_than_one.le   -- `ε(μ) = 1`: `h(1) - h(0) = 1`

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の大小の比較の `ǧ(1,…,1) − ǧ(ε) ≥ 0` の鎖**: 重み `g` が `γ(θ~_μ)` なら `ǧ(ε) ≤ ǧ(1,…,1)`。
前置きの `γ(θ~_μ) > 0` は `gamma_theta_tilde_mu_positive` の具体版 `gammaFn_thetaTilde_pos` から出す。
人手の 8 行と 1 対 1 の calc（人手の `ε(μ)` は Lean の `binOfMem T μ`、`ε = (1,…,1)` は `T = univ`、`h` は `halfSign`）。5 行目までは
`max_eigenvalue_of_V_plus_simple` (2) の `gval_lt_gval_univ` と同じ段である。人手の `r_μ` は `let r` で置き、「`r_μ` の置き方」は `rfl` の段にした。
人手の `k → 1` は `Fin M` の `0`（`μ = finIndexToZZ M j`）で、`M_col ≥ 1` は `F.hM` から出す。最後の「移項」は `sub_nonneg`。
必要十分版 `NecSuf.sum_weight_le_univ` は同じ並びの calc である。 -/
theorem gval_le_gval_univ (F : CheckFermiSetup M) (P : IsingParam) (g : CheckIdx M → ℝ)
    (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1)) (T : Finset (CheckIdx M)) :
    F.gval g T ≤ F.gval g Finset.univ := by
  have hgpos : ∀ i : CheckIdx M, 0 < g i := fun i => by
    rw [hg i]; exact gammaFn_thetaTilde_pos P F.hM (CheckIdx.prop' i)
                                                        -- 人手の `γ(θ~_μ) > 0`（`gamma_theta_tilde_mu_positive`）
  let j₀ : Fin M := ⟨0, Nat.pos_of_ne_zero F.hM⟩          -- 人手の `1 ∈ 𝓜̌`（`M_col ≥ 2 ≥ 1`）
  let r : Fin M → ℝ := fun j => g (checkIdxOfFin j) * (halfSign 1 - halfSign (binOfMem T (checkIdxOfFin j)))
                                                        -- 人手の `r_μ := γ(θ~_μ)(h(1) - h(ε(μ)))`
  have hr : ∀ j : Fin M, 0 ≤ r j := fun j =>
    mul_nonneg (le_of_lt (hgpos _)) (halfSign_one_sub_nonneg _)
                                                        -- 人手の `r_μ ≥ 0`（正の実数と `0` 以上の実数の積）
  have hchain : F.gval g Finset.univ - F.gval g T ≥ 0 :=
    calc F.gval g Finset.univ - F.gval g T
        = (∑ i : CheckIdx M, g i * halfSign (binOfMem Finset.univ i))
            - ∑ i : CheckIdx M, g i * halfSign (binOfMem T i) := rfl
                                                        -- `eigenvalues_of_check_Vprime` の `ǧ` の定義を 2 か所へ同時適用
      _ = (∑ i : CheckIdx M, g i * halfSign 1) - ∑ i : CheckIdx M, g i * halfSign (binOfMem T i) := by
          simp only [binOfMem, Finset.mem_univ, if_true]
                                                        -- `def_binary_assignments_on_check_index_set` の `(1,…,1)(μ) = 1` を各項へ同時適用
      _ = (∑ j : Fin M, g (checkIdxOfFin j) * halfSign 1)
            - ∑ j : Fin M, g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j)) := by
          rw [sum_checkIdx_eq_sum_fin_real (fun i => g i * halfSign 1),
            sum_checkIdx_eq_sum_fin_real (fun i => g i * halfSign (binOfMem T i))]
                                                        -- `def_sum_over_check_index_set` を 2 か所へ同時適用
      _ = ∑ j : Fin M, (g (checkIdxOfFin j) * halfSign 1
            - g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j))) :=
          (finite_sum_of_real_differences M _ _).symm
                                                        -- `finite_sum_of_real_differences`（`m → M_col`）を右辺から左辺へ
      _ = ∑ j : Fin M, g (checkIdxOfFin j) * (halfSign 1 - halfSign (binOfMem T (checkIdxOfFin j))) :=
          Finset.sum_congr rfl fun j _ => (mul_sub _ _ _).symm
                                                        -- ℝ の分配律を各項へ同時適用
      _ = ∑ j : Fin M, r j := rfl
                                                        -- `r_μ` の置き方
      _ ≥ r j₀ := finite_sum_of_nonnegative_reals_ge_term M r hr j₀
                                                        -- `finite_sum_of_nonnegative_reals_is_at_least_each_term`（`m → M_col`、`k → 1`）
      _ ≥ 0 := hr j₀
                                                        -- `r_1 ≥ 0`
  exact sub_nonneg.1 hchain

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の大小の比較の `ǧ(ε) − ǧ(0,…,0) ≥ 0` の鎖**: 重み `g` が `γ(θ~_μ)` なら `ǧ(0,…,0) ≤ ǧ(ε)`。
前置きの `γ(θ~_μ) > 0` は `gamma_theta_tilde_mu_positive` の具体版 `gammaFn_thetaTilde_pos` から出す。
人手の 8 行と 1 対 1 の calc（`ε = (0,…,0)` は `T = ∅`）。人手の `w_μ` は `let w` で置いた。
必要十分版 `NecSuf.sum_weight_empty_le` は同じ並びの calc である。 -/
theorem gval_empty_le_gval (F : CheckFermiSetup M) (P : IsingParam) (g : CheckIdx M → ℝ)
    (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1)) (T : Finset (CheckIdx M)) :
    F.gval g ∅ ≤ F.gval g T := by
  have hgpos : ∀ i : CheckIdx M, 0 < g i := fun i => by
    rw [hg i]; exact gammaFn_thetaTilde_pos P F.hM (CheckIdx.prop' i)
                                                        -- 人手の `γ(θ~_μ) > 0`（`gamma_theta_tilde_mu_positive`）
  let j₀ : Fin M := ⟨0, Nat.pos_of_ne_zero F.hM⟩          -- 人手の `1 ∈ 𝓜̌`（`M_col ≥ 2 ≥ 1`）
  let w : Fin M → ℝ := fun j => g (checkIdxOfFin j) * (halfSign (binOfMem T (checkIdxOfFin j)) - halfSign 0)
                                                        -- 人手の `w_μ := γ(θ~_μ)(h(ε(μ)) - h(0))`
  have hw : ∀ j : Fin M, 0 ≤ w j := fun j =>
    mul_nonneg (le_of_lt (hgpos _)) (halfSign_sub_zero_nonneg _)
                                                        -- 人手の `w_μ ≥ 0`（正の実数と `0` 以上の実数の積）
  have hchain : F.gval g T - F.gval g ∅ ≥ 0 :=
    calc F.gval g T - F.gval g ∅
        = (∑ i : CheckIdx M, g i * halfSign (binOfMem T i))
            - ∑ i : CheckIdx M, g i * halfSign (binOfMem ∅ i) := rfl
                                                        -- `eigenvalues_of_check_Vprime` の `ǧ` の定義を 2 か所へ同時適用
      _ = (∑ i : CheckIdx M, g i * halfSign (binOfMem T i)) - ∑ i : CheckIdx M, g i * halfSign 0 := by
          simp only [binOfMem, Finset.notMem_empty, if_false]
                                                        -- `def_binary_assignments_on_check_index_set` の `(0,…,0)(μ) = 0` を各項へ同時適用
      _ = (∑ j : Fin M, g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j)))
            - ∑ j : Fin M, g (checkIdxOfFin j) * halfSign 0 := by
          rw [sum_checkIdx_eq_sum_fin_real (fun i => g i * halfSign (binOfMem T i)),
            sum_checkIdx_eq_sum_fin_real (fun i => g i * halfSign 0)]
                                                        -- `def_sum_over_check_index_set` を 2 か所へ同時適用
      _ = ∑ j : Fin M, (g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j))
            - g (checkIdxOfFin j) * halfSign 0) :=
          (finite_sum_of_real_differences M _ _).symm
                                                        -- `finite_sum_of_real_differences`（`m → M_col`）を右辺から左辺へ
      _ = ∑ j : Fin M, g (checkIdxOfFin j) * (halfSign (binOfMem T (checkIdxOfFin j)) - halfSign 0) :=
          Finset.sum_congr rfl fun j _ => (mul_sub _ _ _).symm
                                                        -- ℝ の分配律を各項へ同時適用
      _ = ∑ j : Fin M, w j := rfl
                                                        -- `w_μ` の置き方
      _ ≥ w j₀ := finite_sum_of_nonnegative_reals_ge_term M w hw j₀
                                                        -- `finite_sum_of_nonnegative_reals_is_at_least_each_term`（`m → M_col`、`k → 1`）
      _ ≥ 0 := hw j₀
                                                        -- `w_1 ≥ 0`
  exact sub_nonneg.1 hchain

/-- 本文 `eigenvalues_of_V_plus` (2) の第一の有限和の鎖。 -/
theorem checkG_le_checkG_univ (P : IsingParam) (hM2 : 2 ≤ M)
    (T : Finset (CheckIdx M)) : checkG P M hM2 T ≤ checkG P M hM2 Finset.univ := by
  let γ : Fin M → ℝ := fun j => gammaTilde P M (CheckFermiSetup.checkIdxOfFin j).1
  let ε : Fin M → ℝ := fun j => ((binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val : ℝ)
  let r : Fin M → ℝ := fun j => γ j * (1 - ε j)
  have hγ : ∀ j, 0 ≤ γ j := fun j => le_of_lt (by
    change 0 < gammaFn P (thetaTilde M (CheckFermiSetup.checkIdxOfFin j).1)
    exact gammaFn_thetaTilde_pos P (by omega) (CheckIdx.prop' _))
  have hε : ∀ j, 0 ≤ 1 - ε j := by
    intro j
    have hval : (binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val ≤ 1 := by
      have hlt := (binOfMem T (CheckFermiSetup.checkIdxOfFin j)).isLt
      omega
    change 0 ≤ 1 - ((binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val : ℝ)
    have hvalR := inclusion_zz_to_rr_is_monotone_natCast _ _ hval
    rw [inclusion_zz_to_rr_of_one] at hvalR
    exact sub_nonneg.mpr hvalR
  have hr : ∀ j, 0 ≤ r j := fun j => mul_nonneg (hγ j) (hε j)
  let j₀ : Fin M := ⟨0, by omega⟩
  have hchain : 0 ≤ checkG P M hM2 Finset.univ - checkG P M hM2 T :=
    calc
      checkG P M hM2 Finset.univ - checkG P M hM2 T
          = (∑ j : Fin M, γ j * (1 - 1 / 2)) -
              ∑ j : Fin M, γ j * (ε j - 1 / 2) := by
                simp [checkG, γ, ε, binOfMem]
      _ = ∑ j : Fin M, (γ j * (1 - 1 / 2) - γ j * (ε j - 1 / 2)) :=
        (finite_sum_of_real_differences M _ _).symm
      _ = ∑ j : Fin M, γ j * ((1 - 1 / 2) - (ε j - 1 / 2)) :=
        Finset.sum_congr rfl (fun j _ => (mul_sub _ _ _).symm)
      _ = ∑ j : Fin M, γ j * (1 - ε j) := by
        apply Finset.sum_congr rfl
        intro j _
        congr 1
        ring
      _ = ∑ j : Fin M, r j := rfl
      _ ≥ r j₀ := finite_sum_of_nonnegative_reals_ge_term M r hr j₀
      _ ≥ 0 := hr j₀
  exact sub_nonneg.1 hchain

/-- 本文 `eigenvalues_of_V_plus` (2) の第二の有限和の鎖。 -/
theorem checkG_empty_le_checkG (P : IsingParam) (hM2 : 2 ≤ M)
    (T : Finset (CheckIdx M)) : checkG P M hM2 ∅ ≤ checkG P M hM2 T := by
  let γ : Fin M → ℝ := fun j => gammaTilde P M (CheckFermiSetup.checkIdxOfFin j).1
  let ε : Fin M → ℝ := fun j => ((binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val : ℝ)
  let w : Fin M → ℝ := fun j => γ j * ε j
  have hγ : ∀ j, 0 ≤ γ j := fun j => le_of_lt (by
    change 0 < gammaFn P (thetaTilde M (CheckFermiSetup.checkIdxOfFin j).1)
    exact gammaFn_thetaTilde_pos P (by omega) (CheckIdx.prop' _))
  have hε : ∀ j, 0 ≤ ε j := by
    intro j
    change 0 ≤ ((binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val : ℝ)
    have h := inclusion_zz_to_rr_is_monotone_natCast 0 (binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val (Nat.zero_le _)
    rwa [inclusion_zz_to_rr_zero] at h
  have hw : ∀ j, 0 ≤ w j := fun j => mul_nonneg (hγ j) (hε j)
  let j₀ : Fin M := ⟨0, by omega⟩
  have hchain : 0 ≤ checkG P M hM2 T - checkG P M hM2 ∅ :=
    calc
      checkG P M hM2 T - checkG P M hM2 ∅
          = (∑ j : Fin M, γ j * (ε j - 1 / 2)) -
              ∑ j : Fin M, γ j * (0 - 1 / 2) := by
                have hempty : checkG P M hM2 ∅ = ∑ j : Fin M, γ j * (0 - 1 / 2) := by
                  rw [checkG]
                  refine Finset.sum_congr rfl fun j _ => ?_
                  rw [binOfMem_of_not_mem (Finset.notMem_empty _), Fin.val_zero, Nat.cast_zero]
                rw [hempty, checkG]
      _ = ∑ j : Fin M, (γ j * (ε j - 1 / 2) - γ j * (0 - 1 / 2)) :=
        (finite_sum_of_real_differences M _ _).symm
      _ = ∑ j : Fin M, γ j * ((ε j - 1 / 2) - (0 - 1 / 2)) :=
        Finset.sum_congr rfl (fun j _ => (mul_sub _ _ _).symm)
      _ = ∑ j : Fin M, γ j * ε j := by
        apply Finset.sum_congr rfl
        intro j _
        congr 1
        ring
      _ = ∑ j : Fin M, w j := rfl
      _ ≥ w j₀ := finite_sum_of_nonnegative_reals_ge_term M w hw j₀
      _ ≥ 0 := hw j₀
  exact sub_nonneg.1 hchain

/-- **原文 `eigenvalues_of_V_plus` (2) の大小の比較の「`x ≤ y` なら `exp(x) ≤ exp(y)`」**: 人手と同じく `x < y` と `x = y` に分け、
`x < y` は `real_exp_strictly_increasing`（具体版 `Ising2D.real_exp_strictly_increasing`）、`x = y` は等号で出す。 -/
theorem real_exp_le_exp_of_le {x y : ℝ} (hxy : x ≤ y) : Real.exp x ≤ Real.exp y := by
  rcases lt_or_eq_of_le hxy with h | h
  · exact le_of_lt (real_exp_strictly_increasing x y h) -- `x < y`: `real_exp_strictly_increasing`
  · rw [h]                                              -- `x = y`: `exp(x) = exp(y)`

/-- **原文 `eigenvalues_of_V_plus` (2) の大小の比較の `Λ̌_ε ≤ Λ̌_{(1,…,1)}` の鎖**。人手の 9 行と 1 対 1 の calc。
人手の 1〜4 行目（`Λ̌_ε` の定義、`s_2 = sinh 2K_2`、`ǧ(ε)` の定義、`a` の置き方）は `rfl` の 1 段が受け持ち、
2 行目に当たる段は `s2` が引数なので無い。6〜9 行目も同じく `rfl` の 1 段である。`a > 0`（人手の (1) の `a` の置き方。所属は
`def_second_transfer_matrix_prefactor`）は `Real.rpow_pos_of_pos` で作る。必要十分版の特殊化は `TheoremEigenvaluesVPlusFromNecSuf.lean` の `checkBigLambda_le_checkBigLambda_univ_of_necSuf`。 -/
theorem checkBigLambda_le_checkBigLambda_univ (F : CheckFermiSetup M) (P : IsingParam) (g : CheckIdx M → ℝ)
    (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1)) {s2 : ℝ} (hs2 : 0 < s2) (T : Finset (CheckIdx M)) :
    checkBigLambda F g s2 T ≤ checkBigLambda F g s2 Finset.univ := by
  have hapos : 0 < (2 * s2) ^ ((M : ℝ) / 2) := Real.rpow_pos_of_pos (by linarith) _
                                                        -- (2) の正値性の前置き: `a > 0`
  have hexp : Real.exp (F.gval g T) ≤ Real.exp (F.gval g Finset.univ) :=
    real_exp_le_exp_of_le (gval_le_gval_univ F P g hg T)
                                                        -- `x ≤ y` なら `exp(x) ≤ exp(y)`（`x → ǧ(ε)`、`y → ǧ(1,…,1)`）
  calc checkBigLambda F g s2 T
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g T) := rfl
                                                        -- 1〜4 行目（`Λ̌_ε`・`ǧ(ε)` の定義、`a` の置き方）
    _ ≤ (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g Finset.univ) :=
        mul_le_mul_of_nonneg_left hexp (le_of_lt hapos)
                                                        -- 両辺に正の実数 `a` を掛ける
    _ = checkBigLambda F g s2 Finset.univ := rfl
                                                        -- 6〜9 行目（`a` の置き方、`ǧ` と `Λ̌_ε` の定義（`ε → (1,…,1)`））

/-- **原文 `eigenvalues_of_V_plus` (2) の大小の比較の `Λ̌_{(0,…,0)} ≤ Λ̌_ε` の鎖**。人手の 9 行と 1 対 1 の calc
（段の割り当ては `checkBigLambda_le_checkBigLambda_univ` と同じ）。必要十分版の特殊化は `TheoremEigenvaluesVPlusFromNecSuf.lean` の `checkBigLambda_empty_le_checkBigLambda_of_necSuf`。 -/
theorem checkBigLambda_empty_le_checkBigLambda (F : CheckFermiSetup M) (P : IsingParam) (g : CheckIdx M → ℝ)
    (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1)) {s2 : ℝ} (hs2 : 0 < s2) (T : Finset (CheckIdx M)) :
    checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) ≤ checkBigLambda F g s2 T := by
  have hapos : 0 < (2 * s2) ^ ((M : ℝ) / 2) := Real.rpow_pos_of_pos (by linarith) _
                                                        -- (2) の正値性の前置き: `a > 0`
  have hexp : Real.exp (F.gval g ∅) ≤ Real.exp (F.gval g T) :=
    real_exp_le_exp_of_le (gval_empty_le_gval F P g hg T)
                                                        -- `x ≤ y` なら `exp(x) ≤ exp(y)`（`x → ǧ(0,…,0)`、`y → ǧ(ε)`）
  calc checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g ∅) := rfl
                                                        -- 1〜4 行目（`Λ̌_ε` の定義（`ε → (0,…,0)`）、`ǧ` の定義、`a` の置き方）
    _ ≤ (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g T) :=
        mul_le_mul_of_nonneg_left hexp (le_of_lt hapos)
                                                        -- 両辺に正の実数 `a` を掛ける
    _ = checkBigLambda F g s2 T := rfl
                                                        -- 6〜9 行目（`a` の置き方、`ǧ(ε)` と `Λ̌_ε` の定義）

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の `ǧ(1,…,1)` の鎖**: `ǧ(1,…,1) = ½ Σ_{μ=1}^{M_col} γ(θ~_μ)`。人手の 6 行と 1 対 1 の calc
（人手の `Σ_{μ=1}^{M_col}` は Lean の `Fin M` の上の和で、`def_sum_over_check_index_set` の行は添字 `μ = finIndexToZZ M j` の付け替え）。 -/
theorem gval_univ_eq_half_sum (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) :
    F.gval g Finset.univ = (1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j) :=
  calc F.gval g Finset.univ
      = ∑ i : CheckIdx M, g i * halfSign (binOfMem Finset.univ i) := rfl
                                                        -- `eigenvalues_of_check_Vprime` の `ǧ` の定義（`ε → (1,…,1)`）
    _ = ∑ i : CheckIdx M, g i * halfSign 1 := by simp only [binOfMem, Finset.mem_univ, if_true]
                                                        -- `def_binary_assignments_on_check_index_set` の `(1,…,1)(μ) = 1` を各項へ同時適用
    _ = ∑ j : Fin M, g (checkIdxOfFin j) * halfSign 1 := sum_checkIdx_eq_sum_fin_real _
                                                        -- `def_sum_over_check_index_set`
    _ = ∑ j : Fin M, g (checkIdxOfFin j) * (1 / 2) := by rw [halfSign_one]
                                                        -- `def_half_sign_of_binary_value` の `h(1) := ½` を各項へ同時適用
    _ = ∑ j : Fin M, (1 / 2) * g (checkIdxOfFin j) :=
        Finset.sum_congr rfl fun j _ => mul_comm _ _
                                                        -- ℝ の積の交換律を各項へ同時適用
    _ = (1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j) :=
        finite_sum_of_real_scalar_multiples M _ _
                                                        -- `finite_sum_of_real_scalar_multiples`（`m → M_col`、`c → 1/2`、`x_j → γ(θ~_j)`）

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の `ǧ(0,…,0)` の鎖**: `ǧ(0,…,0) = −(½ Σ_{μ=1}^{M_col} γ(θ~_μ))`。人手の 7 行と 1 対 1 の calc。 -/
theorem gval_empty_eq_neg_half_sum (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) :
    F.gval g ∅ = -((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)) :=
  calc F.gval g ∅
      = ∑ i : CheckIdx M, g i * halfSign (binOfMem ∅ i) := rfl
                                                        -- `eigenvalues_of_check_Vprime` の `ǧ` の定義（`ε → (0,…,0)`）
    _ = ∑ i : CheckIdx M, g i * halfSign 0 := by simp only [binOfMem, Finset.notMem_empty, if_false]
                                                        -- `def_binary_assignments_on_check_index_set` の `(0,…,0)(μ) = 0` を各項へ同時適用
    _ = ∑ j : Fin M, g (checkIdxOfFin j) * halfSign 0 := sum_checkIdx_eq_sum_fin_real _
                                                        -- `def_sum_over_check_index_set`
    _ = ∑ j : Fin M, g (checkIdxOfFin j) * (-(1 / 2)) := by rw [halfSign_zero]
                                                        -- `def_half_sign_of_binary_value` の `h(0) := −(½)` を各項へ同時適用
    _ = ∑ j : Fin M, (-(1 / 2)) * g (checkIdxOfFin j) :=
        Finset.sum_congr rfl fun j _ => mul_comm _ _
                                                        -- ℝ の積の交換律を各項へ同時適用
    _ = (-(1 / 2)) * ∑ j : Fin M, g (checkIdxOfFin j) :=
        finite_sum_of_real_scalar_multiples M _ _
                                                        -- `finite_sum_of_real_scalar_multiples`（`m → M_col`、`c → −1/2`、`x_j → γ(θ~_j)`）
    _ = -((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)) :=
        real_negation_times_is_negation_of_product _ _
                                                        -- `real_negation_times_is_negation_of_product`（`x → 1/2`、`t → Σγ(θ~_μ)`）

open CheckFermiSetup in
/-- **原文 `def_check_Lambda_max`**: `Λ̌_max := Λ̌_{(1,…,1)}`。全ての成分が 1 の語は `T = Finset.univ`。 -/
noncomputable def checkBigLambdaMax (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) (s2 : ℝ) : ℝ :=
  checkBigLambda F g s2 Finset.univ

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の `Λ̌_max` の鎖**: `Λ̌_max := Λ̌_{(1,…,1)} = (2s_2)^{M_col/2} exp(½ Σ γ(θ~_μ))`。人手の 4 行と 1 対 1 の calc。
人手の `Λ̌_ε` の定義で現れる和は、`hsum` で `ǧ(1,…,1)` と結び、2・3 段目にそれぞれ明示する。
人手の `(2 sinh 2K_2)^{M_col/2}` は、Lean では `s2` を引数に取る `(2 s2)^{M/2}` である（`VPlus_mul_Qproj` の 8 行目と同じ）。 -/
theorem checkBigLambda_max_eq (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) (s2 : ℝ) :
    checkBigLambdaMax F g s2
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)) := by
  have hsum : F.gval g Finset.univ =
      ∑ j : Fin M, g (checkIdxOfFin j) * ((1 : ℝ) - 1 / 2) := by
    calc F.gval g Finset.univ
        = ∑ i : CheckIdx M, g i * halfSign (binOfMem Finset.univ i) := rfl
      _ = ∑ j : Fin M, g (checkIdxOfFin j) * halfSign (binOfMem Finset.univ (checkIdxOfFin j)) :=
          sum_checkIdx_eq_sum_fin_real _
      _ = ∑ j : Fin M, g (checkIdxOfFin j) * ((1 : ℝ) - 1 / 2) := by
          apply Finset.sum_congr rfl
          intro j _
          rw [binOfMem_of_mem (Finset.mem_univ _), halfSign_one, real_one_minus_half_is_half]
  calc checkBigLambdaMax F g s2
      = checkBigLambda F g s2 Finset.univ := rfl         -- `def_check_Lambda_max`
    _ = (2 * s2) ^ ((M : ℝ) / 2) *
        Real.exp (∑ j : Fin M, g (checkIdxOfFin j) * ((1 : ℝ) - 1 / 2)) := by
          rw [checkBigLambda, hsum]                      -- `def_check_Lambda_epsilon` の和
    _ = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g Finset.univ) := by
          rw [hsum]                                      -- `def_check_g` を右辺から左辺へ
    _ = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)) := by
          rw [gval_univ_eq_half_sum F g]                -- 上の `ǧ(1,…,1)` の鎖

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の `Λ̌_min` の鎖**: `Λ̌_min := Λ̌_{(0,…,0)} = (2s_2)^{M_col/2} exp(−(½ Σ γ(θ~_μ)))`。人手の 4 行と 1 対 1 の calc
（段の割り当ては `checkBigLambda_max_eq` と同じ。`ε = (0,…,0)` は `T = ∅`）。 -/
theorem checkBigLambda_min_eq (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) (s2 : ℝ) :
    checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))) :=
  calc checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g ∅) := rfl
                                                        -- 1〜3 行目（`Λ̌_min` の置き方、`Λ̌_ε` と `ǧ` の定義（`ε → (0,…,0)`））
    _ = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))) := by
        rw [gval_empty_eq_neg_half_sum F g]
                                                        -- 上の `ǧ(0,…,0)` の鎖

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の積の鎖の 1〜14 行目**: `Λ̌_max Λ̌_min = aa`（`a := (2 s2)^{M/2}`）。人手の 1〜14 行目と 1 対 1 の calc。
積の鎖の残り（`checkBigLambda_max_mul_min`）と `(Λ̌_maxΛ̌_min)_ℂ = c^2` の鎖の 1 行目（`checkBigLambda_max_mul_min_eq_c_sq`）がこれを引く。

人手の 3〜5 行目（`b`・`s_2`・`a` の置き方を右辺から左辺へ）に当たる段は無い。Lean は `a`・`b` に名前を置かず式のまま書き、
`s2` を `K_2` から独立な引数に取るからである（`VPlus_mul_Qproj` の 8 行目と同じ）。 -/
theorem checkBigLambda_max_mul_min_eq_sq_prefactor (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    (s2 : ℝ) :
    checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2) :=
  calc checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = ((2 * s2) ^ ((M : ℝ) / 2) * Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))
          * checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) := by
        exact congrArg (fun z : ℝ => z * checkBigLambda F g s2 ∅) (checkBigLambda_max_eq F g s2)
                                                        -- 1 行目: 上の `Λ̌_max` の鎖
    _ = ((2 * s2) ^ ((M : ℝ) / 2) * Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))
          * ((2 * s2) ^ ((M : ℝ) / 2) * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))) := by
        rw [checkBigLambda_min_eq]                      -- 2 行目: 上の `Λ̌_min` の鎖
                                                        -- 3〜5 行目（`b`・`s_2`・`a` の置き方）は段が無い
    _ = (2 * s2) ^ ((M : ℝ) / 2) * (Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))
          * ((2 * s2) ^ ((M : ℝ) / 2) * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))))) :=
        mul_assoc _ _ _                                 -- 6 行目: ℝ の乗法の結合律
    _ = (2 * s2) ^ ((M : ℝ) / 2) * ((Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))
          * (2 * s2) ^ ((M : ℝ) / 2)) * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))) := by
        rw [← mul_assoc (Real.exp _)]                   -- 7 行目: ℝ の乗法の結合律
    _ = (2 * s2) ^ ((M : ℝ) / 2) * (((2 * s2) ^ ((M : ℝ) / 2)
          * Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))
          * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))) := by
        rw [mul_comm (Real.exp _) ((2 * s2) ^ ((M : ℝ) / 2))]   -- 8 行目: ℝ の乗法の交換律
    _ = (2 * s2) ^ ((M : ℝ) / 2) * ((2 * s2) ^ ((M : ℝ) / 2)
          * (Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))
            * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))))) := by
        rw [mul_assoc ((2 * s2) ^ ((M : ℝ) / 2)) (Real.exp _)]  -- 9 行目: ℝ の乗法の結合律
    _ = ((2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2))
          * (Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))
            * Real.exp (-((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)))) :=
        (mul_assoc _ _ _).symm                          -- 10 行目: ℝ の乗法の結合律
    _ = ((2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2))
          * Real.exp ((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j)
            + -((1 / 2) * ∑ j : Fin M, g (checkIdxOfFin j))) := by
        rw [real_scalar_exp_product]                   -- 11 行目: `scalar_exp_product`（`K → ℝ`）
    _ = ((2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2)) * Real.exp 0 := by
        rw [add_neg_cancel]                             -- 12 行目: ℝ で `b + (−b) = 0`
    _ = ((2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2)) * 1 := by
        rw [real_scalar_exp_zero]                       -- 13 行目: `scalar_exp_zero`（`K → ℝ`）
    _ = (2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2) :=
        mul_one _                                       -- 14 行目: ℝ で `u · 1 = u`

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の積の鎖**: `Λ̌_max Λ̌_min = (2 sinh 2K_2)^{M_col}`。人手の 20 行と 1 対 1 の calc。

人手の 1〜14 行目は `checkBigLambda_max_mul_min_eq_sq_prefactor` の 1 段が受け持つ。15・16 行目（`a` の置き方、`s_2 = sinh 2K_2`）に当たる段は無い
（Lean は `a` に名前を置かず、`s2` を引数に取る）。人手の 17 行目（`def_second_transfer_matrix_prefactor` の `(2 sinh 2K_2)^{M_col/2} := (√(2 sinh 2K_2))^{M_col}`）は、
Lean の前係数が実冪 `(2 s2)^{(M:ℝ)/2}` なので、その定義との一致 `rpow_half_pow`（`ClaimSecondTransferMatrixPauliForm.lean`）が受け持つ。
`0 < s2` は `√` の 2 乗が元の数に戻ること（人手の `2 sinh 2K_2 ∈ ℝ_{>0}`）にだけ使う。 -/
theorem checkBigLambda_max_mul_min (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {s2 : ℝ} (hs2 : 0 < s2) :
    checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ M := by
  have h2s2 : (0 : ℝ) ≤ 2 * s2 := by linarith
  calc checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2) :=
        checkBigLambda_max_mul_min_eq_sq_prefactor F g s2   -- 1〜14 行目
                                                        -- 15・16 行目（`a` の置き方、`s_2 = sinh 2K_2`）は段が無い
    _ = Real.sqrt (2 * s2) ^ M * Real.sqrt (2 * s2) ^ M := by
        rw [rpow_half_pow _ h2s2]                       -- 17 行目: `def_second_transfer_matrix_prefactor`（2 か所へ同時に）
    _ = (Real.sqrt (2 * s2) * Real.sqrt (2 * s2)) ^ M :=
        product_of_real_powers_is_power_of_product M _ _ -- 18 行目: `product_of_real_powers_is_power_of_product`（`a, b → √(2 sinh 2K_2)`）
    _ = (Real.sqrt (2 * s2) ^ 2) ^ M := by
        rw [← square_of_real_number_is_product (Real.sqrt (2 * s2))]  -- 19 行目: `square_of_real_number_is_product`（`r → √(2 sinh 2K_2)`）を右辺から左辺へ
    _ = (2 * s2) ^ M := by
        rw [(real_sqrt_nonneg_and_sq _ h2s2).2]         -- 20 行目: `definition_of_sqrt_r_positive`（`x → 2 sinh 2K_2`）の `y^2 = x`

open CheckFermiSetup in
/-- **原文 `eigenvalues_of_V_plus` (2) の `(Λ̌_max Λ̌_min)_ℂ = c^2` の鎖**。人手の 8 行と 1 対 1 の calc。

1 行目の `Λ̌_max Λ̌_min = aa` は、積の鎖の 1〜14 行目 `checkBigLambda_max_mul_min_eq_sq_prefactor` を引く。
`c` は `constant_c_value_even_sector` の主張 `c = ((2 s2)^{M/2})_ℂ` で与え、その仮定は `hVeq` である。人手の 3 行目（`a` の置き方）に当たる段は無い（Lean は `a` に名前を置かない）。 -/
theorem checkBigLambda_max_mul_min_eq_c_sq (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℝ} {s2 : ℝ} {c : ℂ}
    (hs2 : 0 < s2)
    (hVeq : VPlus M s2 (K1 : ℂ) (K2star : ℂ) = c • F.Vprime g) (hcne : c ≠ 0) :
    ((checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) : ℝ) : ℂ)
      = c ^ 2 := by
  have hc := constant_c_value_even_sector F g hs2 hVeq hcne
  calc ((checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) : ℝ) : ℂ)
      = (((2 * s2) ^ ((M : ℝ) / 2) * (2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) := by
        rw [checkBigLambda_max_mul_min_eq_sq_prefactor F g s2]   -- 1 行目: 上の鎖の `Λ̌_max Λ̌_min = aa`
    _ = (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) * (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) :=
        (real_inclusion_mul _ _).symm                   -- 2 行目: `real_inclusion_preserves_product` を右辺から左辺へ
                                                        -- 3 行目（`a` の置き方）は段が無い
    _ = c * c := by
        rw [← hc]                                       -- 4 行目: `constant_c_value_even_sector` を右辺から左辺へ（2 か所へ同時に）
    _ = (1 * c) * c := by
        rw [complex_numbers_form_a_field_one_mul]                                 -- 5 行目: `complex_numbers_form_a_field` の `1_ℂ z = z` を右辺から左辺へ
    _ = (c ^ 0 * c) * c := by
        rw [(complex_pow_zero_and_succ _).1]                                   -- 6 行目: `def_power_of_complex_number` の `z^0 := 1_ℂ` を右辺から左辺へ
    _ = c ^ 1 * c := by
        rw [← (complex_pow_zero_and_succ _).2]                                 -- 7 行目: `def_power_of_complex_number` の `z^{m+1} := z^m z`（`m → 0`）を右辺から左辺へ
    _ = c ^ 2 := by
        rw [← (complex_pow_zero_and_succ _).2]                                 -- 8 行目: `def_power_of_complex_number` の `z^{m+1} := z^m z`（`m → 1`）を右辺から左辺へ

end EigenVPlus

end Ising2D
