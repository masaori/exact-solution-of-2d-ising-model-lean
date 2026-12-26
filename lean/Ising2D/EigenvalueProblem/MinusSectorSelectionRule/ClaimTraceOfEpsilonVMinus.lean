/-
# `tr(εV^{(-)}) = (2e^{-K_2}cosh K_1)^{M_col} - (2e^{K_2}sinh K_1)^{M_col}`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_theorem_trace_of_epsilon_V_minus`、ラベル **`trace_of_epsilon_V_minus`** の Step 3・Step 4・Step 5 と主張）

準備 (P1)〜(P4)・(P6)・Step 1・Step 2 は `ClaimTraceOfEpsilonVMinusReduction.lean` にある。

| 人手 | Lean |
| --- | --- |
| 準備 (P5) | `basisVec_configBasisIso_apply_minus` は複素数の有限積の二補題を引き、`mulVec_basisVec_configBasisIso_apply_minus` は複素数の有限和の補題を引く |
| Step 3 (a)(c) | 配置基底での行列成分は `matExp_smul_openChainD0_apply`・`V2_apply_configBasisIso_self`・`V2_apply_configBasisIso_neg_self` を引く |
| Step 3 (b) | `epsilon_mulVec_basisVec_minus` は `kronecker_product_rule_mulVec` を引き、`epsilon_apply_configBasisIso_col_minus` は (P5) の二補題を引く |
| Step 4 の二つの鎖（各 7 行） | `matExp_openChainD0_mul_epsilon_mul_V2_apply_self_minus`・`matExp_openChainD0_mul_boundaryG_mul_V2_apply_self_minus` |
| Step 5 の二つのトレースの鎖（各 4 行） | `trace_matExp_openChainD0_mul_epsilon_mul_V2_minus`・`trace_matExp_openChainD0_mul_boundaryG_mul_V2_minus` |
| Step 5 の組み立ての鎖（13 行）`tr(εV^{(-)}) = ⋯ = (cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh))_ℂ` | `trace_epsilon_VMinusOfTransfer_eq_spin_sums` の 13 段（印 `人手 1`〜`人手 13`） |
| Step 5 の実数の鎖（左辺と 8 行）`cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh) = ⋯ = (2exp(-K_2)cosh K_1)^{M_col} - (2exp(K_2)sinh K_1)^{M_col}` | `spin_sums_difference_eq_closed_form` の 8 段（印 `人手 1`〜`人手 8`） |
| 同 4 行目の根拠「同じ実数 `∓K_2` を `M_col` 個足すと `∓K_2M_col`」 | (+) の側と同じ根拠で、`finite_sum_of_constant_real_number_succ`・`real_negation_times_is_negation_of_product` |
| Step 5 の「ゆえに主張の等号が成り立つ」と主張 | `trace_of_epsilon_V_minus` |

組み立ての鎖のうち (−) の側で新しく引く根拠は、`negation_times_complex_is_negation_of_product_in_cc` が `neg_mul_eq_neg_mul_complex`、
`def_complex_difference` が `complex_sub_eq_add_neg`、`real_inclusion_preserves_difference` が `real_inclusion_sub` である。
ほかの根拠は (+) の側の `ClaimTraceEpsilonVPlusClosedForm.lean` の冒頭と同じ具体版を引く。

`S_cosh`・`S_sinh` は Lean では名前を付けず、和 `∑ s : SpinConf M, …` をそのまま書く。主張は `K_1, K_2 ∈ ℝ_{>0}` を使わないので、
Lean は `K_1, K_2 > 0` を仮定しない（本文の仮定より弱い仮定で同じ等式を述べる）。

必要十分版は置かない（(+) の側の `trace_of_epsilon_V_plus` も置いていない。理由は (+) の側の `ClaimTraceEpsilonVPlusClosedForm.lean` の冒頭と同じ）。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfConstantRealIsPower
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimTraceEpsilonVPlusClosedForm
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimTraceOfEpsilonVMinusReduction
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerProductRuleOnVectors

namespace Ising2D

open Matrix

variable {M : ℕ}

private theorem basisVec_configBasisIso_apply_minus (hM : 2 ≤ M) (s s' : SpinConf M) :
    basisVec (configBasisIso M s) (configBasisIso M s') = if s = s' then 1 else 0 := by
  calc
    basisVec (configBasisIso M s) (configBasisIso M s') =
        ∏ m : Fin M,
          (Pi.single (configBasisIso M s m) (1 : ℂ) : Fin 2 → ℂ)
            (configBasisIso M s' m) := basisVec_apply_eq_prod _ _
    _ = if s = s' then 1 else 0 := by
      by_cases h : s = s'
      · subst s'
        rw [if_pos rfl]
        calc
          (∏ m : Fin M,
            (Pi.single (configBasisIso M s m) (1 : ℂ) : Fin 2 → ℂ)
              (configBasisIso M s m)) = ∏ _m : Fin M, (1 : ℂ) :=
                Finset.prod_congr rfl fun m _ => Pi.single_eq_same _ _
          _ = 1 := finite_product_of_complex_ones M (by omega)
      · rw [if_neg h]
        have hne : configBasisIso M s ≠ configBasisIso M s' :=
          fun hc => h ((configBasisIso_eq_iff s s').mp hc)
        obtain ⟨m, hm⟩ := Function.ne_iff.mp hne
        exact finite_product_with_zero_factor_is_zero M (by omega) _ m
          (Pi.single_eq_of_ne (Ne.symm hm) _)

private theorem mulVec_basisVec_configBasisIso_apply_minus
    (hM : 2 ≤ M) (X : TensorPow M) (s s' : SpinConf M) :
    (X *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s') =
      X (configBasisIso M s') (configBasisIso M s) := by
  calc
    (X *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s') =
        ∑ l : Conf M, X (configBasisIso M s') l * basisVec (configBasisIso M s) l := by
          rw [tensorPow_mulVec_apply]
    _ = X (configBasisIso M s') (configBasisIso M s) *
          basisVec (configBasisIso M s) (configBasisIso M s) := by
          apply finite_sum_with_single_nonzero_term_fintype
          intro l hl
          obtain ⟨t, rfl⟩ := (configBasisIso M).surjective l
          have hst : s ≠ t := fun hc => hl (by rw [hc])
          rw [basisVec_configBasisIso_apply_minus hM, if_neg hst,
            complex_times_zero_is_zero]
    _ = X (configBasisIso M s') (configBasisIso M s) * 1 := by
          rw [basisVec_configBasisIso_apply_minus hM, if_pos rfl]
    _ = X (configBasisIso M s') (configBasisIso M s) :=
      complex_numbers_form_a_field_mul_one _

/-- `σ^x` は 2 成分のベクトルの成分を入れ替える（`σ^x` の成分は `def_pauli_matrices`）。 -/
private theorem pauliX_mulVec_eq_swap (v : Fin 2 → ℂ) : pauliX *ᵥ v = ![v 1, v 0] := by
  funext i
  fin_cases i
  · calc (pauliX *ᵥ v) 0
        = 0 * v 0 + 1 * v 1 := by rw [Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = 0 + 1 * v 1 := by rw [complex_zero_times_is_zero]
      _ = 1 * v 1 := complex_zero_plus_is_original _
      _ = v 1 := complex_numbers_form_a_field_one_mul _
  · calc (pauliX *ᵥ v) 1
        = 1 * v 0 + 0 * v 1 := by rw [Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = 1 * v 0 + 0 := by rw [complex_zero_times_is_zero]
      _ = 1 * v 0 := complex_numbers_form_a_field_add_zero _
      _ = v 0 := complex_numbers_form_a_field_one_mul _

private theorem pauliX_mulVec_single (b : Fin 2) :
    pauliX *ᵥ (Pi.single b (1 : ℂ)) = Pi.single (flipIdx b) 1 := by
  rw [pauliX_mulVec_eq_swap]
  funext i
  fin_cases b <;> fin_cases i <;> rfl

private theorem epsilon_mulVec_basisVec_minus (hM : 2 ≤ M) (I : Conf M) :
    epsilon M *ᵥ basisVec I = basisVec (flipConf I) := by
  obtain ⟨n, rfl⟩ : ∃ n : ℕ, M = n + 1 := ⟨M - 1, by omega⟩
  calc
    epsilon (n + 1) *ᵥ basisVec I =
        siteProd (n + 1) (fun _ => pauliX) *ᵥ
          vecKron (n + 1) (fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ)) := by
          rw [epsilon_eq_siteProd_pauliX_by_induction, basisVec_eq_vecKron]
    _ = vecKron (n + 1) (fun k => pauliX *ᵥ (Pi.single (I k) (1 : ℂ))) :=
      kronecker_product_rule_mulVec n (fun _ => pauliX)
        (fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ))
    _ = vecKron (n + 1) (fun k => (Pi.single (flipIdx (I k)) (1 : ℂ) : Fin 2 → ℂ)) := by
      congr 1
      funext k
      exact pauliX_mulVec_single (I k)
    _ = basisVec (flipConf I) := by
      rw [basisVec_eq_vecKron]
      rfl

private theorem epsilon_apply_configBasisIso_col_minus (hM : 2 ≤ M)
    (s s' : SpinConf M) :
    epsilon M (configBasisIso M s') (configBasisIso M s) =
      if negSpinConf s = s' then 1 else 0 := by
  calc
    epsilon M (configBasisIso M s') (configBasisIso M s) =
        (epsilon M *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s') :=
          (mulVec_basisVec_configBasisIso_apply_minus hM _ s s').symm
    _ = basisVec (flipConf (configBasisIso M s)) (configBasisIso M s') := by
          rw [epsilon_mulVec_basisVec_minus hM]
    _ = basisVec (configBasisIso M (negSpinConf s)) (configBasisIso M s') := by
          rw [configBasisIso_negSpinConf]
    _ = if negSpinConf s = s' then 1 else 0 :=
      basisVec_configBasisIso_apply_minus hM _ _

private theorem epsilon_apply_configBasisIso_of_ne_minus (hM : 2 ≤ M)
    (s : SpinConf M) :
    ∀ t : SpinConf M, t ≠ negSpinConf s →
      epsilon M (configBasisIso M s) (configBasisIso M t) = 0 := by
  intro t ht
  rw [epsilon_apply_configBasisIso_col_minus hM,
    if_neg (fun hc => ht (by rw [← hc, negSpinConf_twice]))]

private theorem epsilon_apply_configBasisIso_neg_self_minus (hM : 2 ≤ M)
    (s : SpinConf M) :
    epsilon M (configBasisIso M s) (configBasisIso M (negSpinConf s)) = 1 := by
  rw [epsilon_apply_configBasisIso_col_minus hM,
    if_pos (negSpinConf_twice s)]

private theorem mul_apply_configBasisIso_of_single_nonzero_minus
    {A : TensorPow M} (X : Matrix (Conf M) (Conf M) ℂ)
    {s u : SpinConf M}
    (hA : ∀ t : SpinConf M, t ≠ u →
      A (configBasisIso M s) (configBasisIso M t) = 0)
    (J : Conf M) :
    (A * X) (configBasisIso M s) J =
      A (configBasisIso M s) (configBasisIso M u) *
        X (configBasisIso M u) J := by
  calc
    (A * X) (configBasisIso M s) J =
        ∑ k : Conf M, A (configBasisIso M s) k * X k J := by
          rw [tensorPow_mul_matrix_conf_apply]
    _ = A (configBasisIso M s) (configBasisIso M u) *
          X (configBasisIso M u) J := by
          apply finite_sum_with_single_nonzero_term_fintype
          intro k hk
          obtain ⟨t, rfl⟩ := (configBasisIso M).surjective k
          have htu : t ≠ u := fun hc => hk (by rw [hc])
          rw [hA t htu, complex_zero_times_is_zero]

/-! ## 負セクターの Step 4 と Step 5 の配置基底による計算 -/

private theorem matExp_openChainD0_mul_epsilon_mul_V2_apply_self_minus (hM : 2 ≤ M) (K1 K2 : ℝ) (s : SpinConf M) :
    (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2)) (configBasisIso M s) (configBasisIso M s)
      = ((Real.exp (-(K2 * M)) * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
  calc (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2)) (configBasisIso M s) (configBasisIso M s)
      = matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          * (epsilon M * V2 M K2) (configBasisIso M s) (configBasisIso M s) :=
        -- 人手 1: `mat_mult` と (a) の `exp(κD_0)` の対角性、`finite_sum_with_single_nonzero_term`
        mul_apply_configBasisIso_of_single_nonzero_minus _ (matExp_smul_openChainD0_apply_of_ne hM K1 s) _
    _ = matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          * (epsilon M (configBasisIso M s) (configBasisIso M (negSpinConf s))
            * V2 M K2 (configBasisIso M (negSpinConf s)) (configBasisIso M s)) := by
        -- 人手 2: `mat_mult` と (b)、`finite_sum_with_single_nonzero_term`
        rw [mul_apply_configBasisIso_of_single_nonzero_minus _ (epsilon_apply_configBasisIso_of_ne_minus hM s)]
    _ = matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          * (1 * V2 M K2 (configBasisIso M (negSpinConf s)) (configBasisIso M s)) := by
        rw [epsilon_apply_configBasisIso_neg_self_minus hM]                 -- 人手 3: (b) の `δ_{-(-s)=s} = 1_ℂ`
    _ = matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          * V2 M K2 (configBasisIso M (negSpinConf s)) (configBasisIso M s) := by
        rw [complex_numbers_form_a_field_one_mul]                                               -- 人手 4: `complex_numbers_form_a_field` の積の単位元
    _ = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          * V2 M K2 (configBasisIso M (negSpinConf s)) (configBasisIso M s) := by
        rw [matExp_smul_openChainD0_apply hM]                      -- 人手 5: (a)
    _ = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) * ((Real.exp (-(K2 * M)) : ℝ) : ℂ) := by
        rw [V2_apply_configBasisIso_neg_self]                      -- 人手 6: (c)
    _ = ((Real.exp (-(K2 * M)) * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
        -- 人手 7: `real_inclusion_preserves_product` と ℝ の積の可換律
        (real_inclusion_mul _ _).trans (congrArg (fun x : ℝ => (x : ℂ)) (mul_comm _ _))

private theorem matExp_openChainD0_mul_boundaryG_mul_V2_apply_self_minus (hM2 : 2 ≤ M) (hM : M ≠ 0) (K1 K2 : ℝ) (s : SpinConf M) :
    (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM * V2 M K2))
        (configBasisIso M s) (configBasisIso M s)
      = ((Real.exp (K2 * M)
          * ((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
  calc (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM * V2 M K2))
        (configBasisIso M s) (configBasisIso M s)
      = matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          * (boundaryG M hM * V2 M K2) (configBasisIso M s) (configBasisIso M s) :=
        -- 人手 1: `mat_mult` と (a) の `exp(κD_0)` の対角性、`finite_sum_with_single_nonzero_term`
        mul_apply_configBasisIso_of_single_nonzero_minus _ (matExp_smul_openChainD0_apply_of_ne hM2 K1 s) _
    _ = matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          * (boundaryG M hM (configBasisIso M s) (configBasisIso M s)
            * V2 M K2 (configBasisIso M s) (configBasisIso M s)) := by
        -- 人手 2: `mat_mult` と (a) の `G` の対角性、`finite_sum_with_single_nonzero_term`
        rw [mul_apply_configBasisIso_of_single_nonzero_minus _ (boundaryG_apply_configBasisIso_of_ne hM s)]
    _ = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          * ((((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ)
            * V2 M K2 (configBasisIso M s) (configBasisIso M s)) := by
        rw [matExp_smul_openChainD0_apply hM2, boundaryG_apply_configBasisIso_self]  -- 人手 3: (a)
    _ = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          * ((((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ)
            * ((Real.exp (K2 * M) : ℝ) : ℂ)) := by
        rw [V2_apply_configBasisIso_self]                          -- 人手 4: (c)
    _ = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          * (((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K2 * M) : ℝ) : ℂ) :=
        congrArg _ (real_inclusion_mul _ _)                        -- 人手 5: `real_inclusion_preserves_product`
    _ = ((Real.exp (K1 * openChainEnergy s)
          * ((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K2 * M)) : ℝ) : ℂ) :=
        real_inclusion_mul _ _                                     -- 人手 6: `real_inclusion_preserves_product`
    _ = ((Real.exp (K2 * M)
          * ((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        -- 人手 7: ℝ の積の可換律・結合律
        congrArg (fun x : ℝ => (x : ℂ)) (by
          rw [mul_comm _ (Real.exp (K2 * M)), mul_left_comm, mul_comm (Real.exp (K1 * openChainEnergy s))])

/-! ## Step 5 -/

private theorem trace_matExp_openChainD0_mul_epsilon_mul_V2_minus (hM : 2 ≤ M) (K1 K2 : ℝ) :
    tensorPowTrace (card_conf_is_at_least_one M) (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2))
      = ((Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
  calc tensorPowTrace (card_conf_is_at_least_one M) (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2))
      = ∑ s : SpinConf M, (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2))
          (configBasisIso M s) (configBasisIso M s) :=
        trace_eq_sum_configBasisIso _                              -- 人手 1: `def_trace` と `def_finite_sum_of_complex_numbers_over_row_configurations`
    _ = ∑ s : SpinConf M, ((Real.exp (-(K2 * M)) * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun s _ =>
          matExp_openChainD0_mul_epsilon_mul_V2_apply_self_minus hM K1 K2 s  -- 人手 2: Step 4
    _ = ((∑ s : SpinConf M, Real.exp (-(K2 * M)) * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
        -- 人手 3: `real_inclusion_preserves_finite_sum`
        real_inclusion_of_finite_sum_over_spinConf _
    _ = ((Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
        -- 人手 4: `finite_sum_of_real_scalar_multiples`
        congrArg (fun x : ℝ => (x : ℂ)) (finite_sum_over_spinConf_of_real_scalar_multiples _ _)

private theorem trace_matExp_openChainD0_mul_boundaryG_mul_V2_minus (hM2 : 2 ≤ M) (hM : M ≠ 0) (K1 K2 : ℝ) :
    tensorPowTrace (card_conf_is_at_least_one M) (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM * V2 M K2))
      = ((Real.exp (K2 * M) * ∑ s : SpinConf M,
          (s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
  calc tensorPowTrace (card_conf_is_at_least_one M) (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM * V2 M K2))
      = ∑ s : SpinConf M, (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM * V2 M K2))
          (configBasisIso M s) (configBasisIso M s) :=
        trace_eq_sum_configBasisIso _                              -- 人手 1: `def_trace` と `def_finite_sum_of_complex_numbers_over_row_configurations`
    _ = ∑ s : SpinConf M, ((Real.exp (K2 * M)
          * ((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun s _ =>
          matExp_openChainD0_mul_boundaryG_mul_V2_apply_self_minus hM2 hM K1 K2 s  -- 人手 2: Step 4
    _ = ((∑ s : SpinConf M, Real.exp (K2 * M)
          * ((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        -- 人手 3: `real_inclusion_preserves_finite_sum`
        real_inclusion_of_finite_sum_over_spinConf _
    _ = ((Real.exp (K2 * M) * ∑ s : SpinConf M,
          (s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
        -- 人手 4: `finite_sum_of_real_scalar_multiples`
        congrArg (fun x : ℝ => (x : ℂ)) (finite_sum_over_spinConf_of_real_scalar_multiples _ _)

/-- **人手 `trace_of_epsilon_V_minus` Step 5 の組み立ての鎖**（13 行）:
`tr(εV^{(-)}) = (cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh))_ℂ`。
7 行目までは (+) の側の `trace_epsilon_VPlusOfTransfer_eq_spin_sums` と同じ段で、係数 `(sinh K_1)_ℂ` が `-(sinh K_1)_ℂ` に替わる。 -/
theorem trace_epsilon_VMinusOfTransfer_eq_spin_sums (hM : 2 ≤ M) (K1 K2 : ℝ) :
    (epsilon M * VMinusOfTransfer M K1 K2).trace
      = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s))
          - Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
              (s (lastSite M (ne_zero_of_two_le_col hM)) : ℝ) * (s (firstSite M (ne_zero_of_two_le_col hM)) : ℝ)
                * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) := by
  have hM0 : M ≠ 0 := by omega
  calc (epsilon M * VMinusOfTransfer M K1 K2).trace
      = (epsilon M * V1minus M K1 * V2 M K2).trace :=
        trace_epsilon_VMinusOfTransfer hM _ _                      -- 人手 1: Step 1
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0)
          * V2 M K2).trace := by
        rw [epsilon_mul_V1minus_eq hM]                             -- 人手 2: Step 2
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * ((((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0)
            * V2 M K2)).trace := by
        rw [mat_mult_associative_tensorPow]                        -- 人手 3: `mat_mult_associative`
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * ((((Real.cosh K1 : ℝ) : ℂ) • epsilon M) * V2 M K2
            + ((-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0) * V2 M K2)).trace := by
        rw [add_mul_matrix_tensorPow]                              -- 人手 4: `mat_mult_distributes_over_sum_in_left_factor`
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • (epsilon M * V2 M K2)
            + (-((Real.sinh K1 : ℝ) : ℂ)) • (boundaryG M hM0 * V2 M K2))).trace := by
        -- 人手 5: `scalar_multiple_factors_out_of_left_factor`（2 か所へ同時適用）
        rw [smul_mul_matrix_tensorPow, smul_mul_matrix_tensorPow]
    _ = (matExp ((K1 : ℂ) • openChainD0 M) * (((Real.cosh K1 : ℝ) : ℂ) • (epsilon M * V2 M K2))
          + matExp ((K1 : ℂ) • openChainD0 M)
            * ((-((Real.sinh K1 : ℝ) : ℂ)) • (boundaryG M hM0 * V2 M K2))).trace := by
        rw [mul_add_matrix_tensorPow]                              -- 人手 6: `mat_mult_distributes_over_sum_in_right_factor`
    _ = (((Real.cosh K1 : ℝ) : ℂ) • (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2))
          + (-((Real.sinh K1 : ℝ) : ℂ))
            • (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM0 * V2 M K2))).trace := by
        -- 人手 7: `scalar_multiple_factors_out_of_right_factor`（2 か所へ同時適用）
        rw [mul_smul_matrix_tensorPow, mul_smul_matrix_tensorPow]
    _ = ((Real.cosh K1 : ℝ) : ℂ) * (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2)).trace
          + (-((Real.sinh K1 : ℝ) : ℂ))
            * (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM0 * V2 M K2)).trace :=
        tensorPow_trace_linear (card_conf_is_at_least_one M) _ _ _ _   -- 人手 8: `trace_basic_properties` (1)
    _ = ((Real.cosh K1 : ℝ) : ℂ)
          * ((Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          + (-((Real.sinh K1 : ℝ) : ℂ))
            * ((Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) := by
        -- 人手 9: 直前の二つの鎖
        have hcosh := trace_matExp_openChainD0_mul_epsilon_mul_V2_minus hM K1 K2
        have hsinh := trace_matExp_openChainD0_mul_boundaryG_mul_V2_minus hM hM0 K1 K2
        dsimp only [tensorPowTrace] at hcosh hsinh
        rw [hcosh, hsinh]
    _ = ((Real.cosh K1 : ℝ) : ℂ)
          * ((Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          + -(((Real.sinh K1 : ℝ) : ℂ)
            * ((Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)) := by
        rw [neg_mul_eq_neg_mul_complex]                            -- 人手 10: `negation_times_complex_is_negation_of_product_in_cc`
    _ = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ)
          + -((Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) := by
        -- 人手 11: `real_inclusion_preserves_product`（2 か所へ同時適用）
        rw [real_inclusion_mul, real_inclusion_mul]
    _ = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ)
          - ((Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        (complex_sub_eq_add_neg _ _).symm                          -- 人手 12: `def_complex_difference` を右辺から左辺へ
    _ = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s))
          - Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
              (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        real_inclusion_sub _ _                                     -- 人手 13: `real_inclusion_preserves_difference`

/-- **人手 `trace_of_epsilon_V_minus` Step 5 の実数の鎖**（左辺と 8 行）:
`cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh)
  = (2exp(-K_2)cosh K_1)^{M_col} - (2exp(K_2)sinh K_1)^{M_col}`。
(+) の側の `spin_sums_combination_eq_closed_form` と同じ 8 段で、二項の和が差に替わる。
人手の `M_col` は Lean の `n + 1`（`M_col - 1 ≥ 1` は `1 ≤ n`）。人手の冪 `x^n := ∏_{j=1}^{n} x` は Lean の `x ^ n` で、
両者を行き来する段は `finite_product_of_constant_real_is_power` を引く。人手 3 の根拠 `def_finite_product_of_real_numbers` の帰納の式は、
冪へ移した形 `x^{n+1} = x^n x`（Lean の `pow_succ`）で読む。 -/
theorem spin_sums_difference_eq_closed_form (n : ℕ) (hn : 1 ≤ n) (K1 K2 : ℝ) :
    Real.cosh K1 * (Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ)))
          * ∑ s : SpinConf (n + 1), Real.exp (K1 * openChainEnergy s))
        - Real.sinh K1 * (Real.exp (K2 * ((n + 1 : ℕ) : ℝ))
          * ∑ s : SpinConf (n + 1), (s (lastSite (n + 1) (Nat.succ_ne_zero n)) : ℝ)
              * (s (firstSite (n + 1) (Nat.succ_ne_zero n)) : ℝ) * Real.exp (K1 * openChainEnergy s))
      = (2 * Real.exp (-K2) * Real.cosh K1) ^ (n + 1) - (2 * Real.exp K2 * Real.sinh K1) ^ (n + 1) := by
  have hM : 2 ≤ n + 1 := by omega
  calc Real.cosh K1 * (Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ)))
            * ∑ s : SpinConf (n + 1), Real.exp (K1 * openChainEnergy s))
        - Real.sinh K1 * (Real.exp (K2 * ((n + 1 : ℕ) : ℝ))
          * ∑ s : SpinConf (n + 1), (s (lastSite (n + 1) (Nat.succ_ne_zero n)) : ℝ)
              * (s (firstSite (n + 1) (Nat.succ_ne_zero n)) : ℝ) * Real.exp (K1 * openChainEnergy s))
      = Real.cosh K1 * (Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ))) * (2 * (2 * Real.cosh K1) ^ (n + 1 - 1)))
        - Real.sinh K1 * (Real.exp (K2 * ((n + 1 : ℕ) : ℝ)) * (2 * (2 * Real.sinh K1) ^ (n + 1 - 1))) := by
        -- 人手 1: `open_chain_partition_sum` と `open_chain_endpoint_product_sum` を `K = K_1` に
        rw [open_chain_partition_sum hM K1, open_chain_endpoint_product_sum hM K1]
    _ = Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ))) * ((2 * Real.cosh K1) ^ n * (2 * Real.cosh K1))
        - Real.exp (K2 * ((n + 1 : ℕ) : ℝ)) * ((2 * Real.sinh K1) ^ n * (2 * Real.sinh K1)) := by
        -- 人手 2: ℝ の積の可換律・結合律（指数の `n + 1 - 1` は Lean の自然数の引き算で、`n` と同じ数）
        rw [Nat.add_sub_cancel]
        ac_rfl
    _ = Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ))) * (2 * Real.cosh K1) ^ (n + 1)
        - Real.exp (K2 * ((n + 1 : ℕ) : ℝ)) * (2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 3: `def_finite_product_of_real_numbers` の帰納的定義（`x^{n+1} = x^n x`、2 か所へ同時に、右辺から左辺へ）
        rw [← pow_succ, ← pow_succ]
    _ = Real.exp (∑ _j : Fin (n + 1), (-K2)) * (2 * Real.cosh K1) ^ (n + 1)
        - Real.exp (∑ _j : Fin (n + 1), K2) * (2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 4: ℝ の有限和: 同じ実数 `∓K_2` を `M_col` 個足すと `∓K_2M_col`
        rw [finite_sum_of_constant_real_number_succ n (-K2), finite_sum_of_constant_real_number_succ n K2,
          mul_comm ((n + 1 : ℕ) : ℝ) (-K2), mul_comm ((n + 1 : ℕ) : ℝ) K2,
          real_negation_times_is_negation_of_product K2]
    _ = (∏ _j : Fin (n + 1), Real.exp (-K2)) * (2 * Real.cosh K1) ^ (n + 1)
        - (∏ _j : Fin (n + 1), Real.exp K2) * (2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 5: `real_exp_of_finite_sum`（2 か所へ同時に）
        rw [real_exp_of_finite_sum n (fun _ => -K2), real_exp_of_finite_sum n (fun _ => K2)]
    _ = (∏ _j : Fin (n + 1), Real.exp (-K2)) * (∏ _j : Fin (n + 1), 2 * Real.cosh K1)
        - (∏ _j : Fin (n + 1), Real.exp K2) * (∏ _j : Fin (n + 1), 2 * Real.sinh K1) := by
        -- 人手 6: 冪の定義 `x^n := ∏_{j=1}^{n} x`（2 か所へ同時に、右辺から左辺へ）
        rw [finite_product_of_constant_real_is_power n (2 * Real.cosh K1), finite_product_of_constant_real_is_power n (2 * Real.sinh K1)]
    _ = (∏ _j : Fin (n + 1), Real.exp (-K2) * (2 * Real.cosh K1))
        - (∏ _j : Fin (n + 1), Real.exp K2 * (2 * Real.sinh K1)) := by
        -- 人手 7: `finite_product_of_real_products`（2 か所へ同時に、右辺から左辺へ）
        rw [finite_product_of_real_products n (fun _ => Real.exp (-K2)) (fun _ => 2 * Real.cosh K1),
          finite_product_of_real_products n (fun _ => Real.exp K2) (fun _ => 2 * Real.sinh K1)]
    _ = (2 * Real.exp (-K2) * Real.cosh K1) ^ (n + 1) - (2 * Real.exp K2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 8: ℝ の積の可換律・結合律と冪の定義
        rw [finite_product_of_constant_real_is_power n, finite_product_of_constant_real_is_power n]
        ac_rfl

/-- **人手 `trace_of_epsilon_V_minus`**:
`tr(εV^{(-)}) = ((2exp(-K_2)cosh K_1)^{M_col} - (2exp(K_2)sinh K_1)^{M_col})_ℂ`（`M_col ≥ 2`）。

人手 Step 5 の「ゆえに主張の等号が成り立つ」: 組み立ての鎖（`trace_epsilon_VMinusOfTransfer_eq_spin_sums`）の右辺の
括弧の中の実数を、実数の鎖（`spin_sums_difference_eq_closed_form`）で書き換える。 -/
theorem trace_of_epsilon_V_minus (hM : 2 ≤ M) (K1 K2 : ℝ) :
    (epsilon M * VMinusOfTransfer M K1 K2).trace
      = (((2 * Real.exp (-K2) * Real.cosh K1) ^ M - (2 * Real.exp K2 * Real.sinh K1) ^ M : ℝ) : ℂ) := by
  obtain ⟨n, rfl⟩ : ∃ n : ℕ, M = n + 1 := ⟨M - 1, by omega⟩
  rw [trace_epsilon_VMinusOfTransfer_eq_spin_sums hM K1 K2,
    spin_sums_difference_eq_closed_form n (by omega) K1 K2]

end Ising2D
