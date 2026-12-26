/-
# 数演算子とその補の積のトレース `tr(R_{μ_1}^{(e_1)}⋯R_{μ_k}^{(e_k)}) = 2^{M-k}`（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`trace_of_check_number_operator_product`（`evenEigen_004_claim_...`）。

**人手の証明と 1 対 1 の具体版**は下の節の `trace_projFactor_finProdLeft`（`k ≥ 1`。積は `def_finite_product_of_matrices` の左から掛ける
`finiteMatrixProduct`、相異なる添字の列は単射 `μ : Fin k → 𝓜̌`）と、基底段階 `trace_identity_base_case`（`k = 0`）である。
その**必要十分版**は `Ising2D/NecSuf/TraceOfNumberOperatorProductByLastFactor.lean` の `NecSuf.tau_finProdLeft_projFactor`（同じ手順）で、
特殊化は `ClaimTraceCheckNumberOperatorProductFromNecSuf.lean` の `trace_projFactor_finProdLeft_of_necSuf`。
人手の主張の「とくに」（`ň` だけの積）は、`trace_projFactor_finProdLeft` を `T := 𝓜̌` で使い `projFactor_of_mem` で `ň` へ書き換える
`trace_nOpProd`・`trace_nOp`・`trace_nOpProd_univ` が述べる（導出の特殊化は `*_of_necSuf`）。

## 章 009 との違い

章 009 では添字集合 `I` が `{1,…,M}` の真部分集合になりえた（臨界点で `|I| = M-1`）ので、
`k` は `|I|` までしか走れなかった。半整数運動量では `𝓜̌ = {1,…,M}` なので
`k = M` まで走れて `tr(R_1^{(e_1)}⋯R_M^{(e_M)}) = 2^0 = 1` になる。
`tr(Q̌_ε) = 1`（同時固有空間が 1 次元）の根拠は、`trace_projFactor_finProdLeft` を `μ → checkIdxOfFin`（`𝓜̌` 全体）で使う
`ClaimCheckJointEigenspace.lean` の `trace_Qproj_step4` である。

## 積の順序について

人手証明の帰納法は、相異なる添字の全ての列について、最後の因子を分けて示す。積の順序の入れ替えは使わない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckNumberOperator
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionOfOneHalfIsInverseOfTwo
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsCyclic
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceOfIdentity
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimOnePlusOneIsTwoInCC
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteProductsOfCommutingMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimFiniteSumsOverMultiIndices
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsLinear
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

open Matrix

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- 人手の `R_μ^{(e)}`（`R_μ^{(1)} := ň_μ`、`R_μ^{(0)} := I − ň_μ`。`trace_of_check_number_operator_product` の主張と
`def_check_R_factor`）の、`e = 1` を `μ ∈ T` で表した形。 -/
noncomputable def projFactor (T : Finset (CheckIdx M)) (μ : CheckIdx M) : TensorPow M :=
  if μ ∈ T then F.nOp μ else 1 - F.nOp μ

theorem projFactor_of_mem {T : Finset (CheckIdx M)} {μ : CheckIdx M} (h : μ ∈ T) : F.projFactor T μ = F.nOp μ :=
  if_pos h

theorem projFactor_of_notMem {T : Finset (CheckIdx M)} {μ : CheckIdx M} (h : μ ∉ T) :
    F.projFactor T μ = 1 - F.nOp μ :=
  if_neg h

/-! ## 人手の帰納法と 1 対 1 の具体版

人手の証明（`k` についての帰納法。帰納段階は最後の因子 `R_{μ_k}^{(e_k)}` を分ける）の各鎖を、同じ順の `calc` で置く。
人手の `k ∈ ℤ_{≥1}` が Lean の `r + 1`、相異なる添字の列 `μ_1, …, μ_k` が単射 `μ : Fin (r + 1) → 𝓜̌`（人手の `μ_j` が Lean の `μ (j - 1)`）、
`e_j` は `μ_j ∈ T` かどうか（`R_{μ_j}^{(e_j)}` が `projFactor T (μ (j - 1))`）である。積は人手の
`def_finite_product_of_matrices` の左から掛ける積 `finiteMatrixProduct`（`ι := Conf M`）である。人手の `ψ̌_μ^†` が `F.cre μ`、`ψ̌_{M_col+1-μ}` が
`F.ann μ`、`ň_μ = ψ̌_μ^†ψ̌_{M_col+1-μ}` が `F.nOp_def` である。`mat_mult_associative` の行は、
`Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` で受ける。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **`trace_of_check_number_operator_product` の基底段階**（`k = 0`）: `tr(I) = Σ_{l=1}^{2_ℤ^{M_col}} 1_ℂ = Σ (1_ℝ)_ℂ = (Σ 1_ℝ)_ℂ = (ι(2_ℤ^{M_col})1_ℝ)_ℂ = (ι(2_ℤ^{M_col}))_ℂ
= (2_ℝ^{M_col})_ℂ = ((2_ℝ)_ℂ)^{M_col} = 2^{M_col} = 2^{M_col-0}`。人手の 9 行と 1 対 1 の `calc` に、添字の個数 `#Conf M = 2_ℤ^{M_col}` の
読み替えの段（人手は和の上端を `2_ℤ^{M_col}` で書くので、Lean だけの段）を足したもの。
Lean の和の添字は `𝓘_{M_col}`（Lean の `Conf M`）なので、有限和の主張は `𝓘_M` の上の和へ当てた
`real_inclusion_of_finite_sum_over_multi_indices`・`finite_sum_over_multi_indices_of_constant_real_number`（`ClaimFiniteSumsOverMultiIndices.lean`）で引く。
人手の前置きの `2_ℤ^{M_col} ∈ ℤ_{≥1}`（`power_of_two_in_integers_is_at_least_one`）は、後者の仮定 `1 ≤ n` に渡す。後者は `ι(n)` の形で返すので、`ν^{-1}` の定義域の大きさ `n` が `2_ℤ^{M_col}` であること（`hn`）と、`ι` の `Int.cast` の形を `Nat.cast` の形へ移す段を足す。 -/
theorem trace_identity_base_case : tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M) = (2 : ℂ) ^ (M - 0) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M     -- `def_inverse_of_kronecker_numbering`
  have hn : n = 2 ^ M := by                                               -- `ν^{-1}` の定義域は `{1,…,2^M}`（Lean だけの段: 全単射 `ν^{-1}` の両側の元の個数を比べる）
    have hbij : Function.Bijective σ := by
      refine ⟨fun a b hab => (finIndexToZZ_bijective_onto_index_set n).1 a b ?_, fun I => ?_⟩
      · rw [← hσ a, ← hσ b, hab]
      · obtain ⟨k, hk⟩ := hord I
        exact ⟨k, kronecker_numbering_injective _ _ (by rw [hσ, hk])⟩
    have h := Fintype.card_of_bijective hbij
    rwa [Fintype.card_fin, card_conf_nat] at h
  calc tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M)
      = ∑ _l : Conf M, (1 : ℂ) := tensorPow_trace_identity_eq_sum_one M (card_conf_is_at_least_one M)  -- `trace_basic_properties` (3)（`n → 2_ℤ^{M_col}`、添字 `k → l`）
    _ = ∑ _l : Conf M, ((1 : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun _ _ => complex_one_eq_ofReal_one      -- `1_ℂ` は `(1_ℝ)_ℂ` の略記を `2_ℤ^{M_col}` 個の項へ同時に
    _ = ((∑ _l : Conf M, (1 : ℝ) : ℝ) : ℂ) := real_inclusion_of_finite_sum_over_multi_indices _
                                                                     -- `real_inclusion_preserves_finite_sum`（`m → 2_ℤ^{M_col}`、添字 `j → l`、`r_j → 1_ℝ`）
    _ = (((((n : ℤ)) : ℝ) * 1 : ℝ) : ℂ) := by
        rw [finite_sum_over_multi_indices_of_constant_real_number n hord σ hσ (hn ▸ power_of_two_in_integers_is_at_least_one M)]
                                                                     -- `finite_sum_of_constant_real_number`（`m → 2_ℤ^{M_col}`、`r → 1_ℝ`）
    _ = ((((((2 ^ M : ℕ) : ℤ)) : ℝ) * 1 : ℝ) : ℂ) := by rw [hn]       -- `n = 2_ℤ^{M_col}`（Lean だけの読み替えの段）
    _ = (((((2 : ℤ) ^ M : ℤ) : ℝ) * 1 : ℝ) : ℂ) := by rw [Nat.cast_pow, Nat.cast_ofNat]
                                                                     -- `ℕ` の冪 `2^M` を `ℤ` の冪 `2_ℤ^M` へ（Lean だけの読み替えの段）
    _ = ((((2 : ℤ) ^ M : ℤ) : ℝ) : ℂ) := by rw [mul_one]               -- `1_ℝ` は `ℝ` の乗法の単位元
    _ = (((2 : ℝ) ^ M : ℝ) : ℂ) := by rw [inclusion_zz_to_rr_of_power_of_two]
                                                                     -- `inclusion_zz_to_rr_of_power_of_two`（`M → M_col`）
    _ = ((2 : ℝ) : ℂ) ^ M := real_inclusion_of_power 2 M                  -- `real_inclusion_preserves_power`（`r → 2_ℝ`、`m → M_col`）
    _ = (2 : ℂ) ^ M := by rw [← complex_two_eq_ofReal_two]                  -- 主張の右辺の底 `2 = 2_ℂ = (2_ℝ)_ℂ`
    _ = (2 : ℂ) ^ (M - 0) := by rw [Nat.sub_zero]                    -- `M_col - 0 = M_col`

/-- **人手の準備 2** の単位行列との積の鎖（2 行）: `ψ̌_{M_col+1-μ_k} I = ψ̌_{M_col+1-μ_k} = I ψ̌_{M_col+1-μ_k}`。 -/
theorem ann_mul_identity_prep2 (ν : CheckIdx M) : F.ann ν * 1 = 1 * F.ann ν :=
  calc F.ann ν * 1
      = F.ann ν := mul_identity_matrix_tensorPow _                  -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = 1 * F.ann ν := (identity_matrix_mul_tensorPow _).symm       -- `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ

/-- **人手の準備 2** の `e_j` ごとの鎖（各 3 行）: `μ_j ≠ μ_k` なら
`ψ̌_{M_col+1-μ_k} R_{μ_j}^{(e_j)} = R_{μ_j}^{(e_j)} ψ̌_{M_col+1-μ_k}`（人手の `μ_k` が `ν`、`μ_j` が `μ`）。 -/
theorem ann_mul_projFactor_prep2 (T : Finset (CheckIdx M)) {ν μ : CheckIdx M} (h : ν ≠ μ) :
    F.ann ν * F.projFactor T μ = F.projFactor T μ * F.ann ν := by
  by_cases hμ : μ ∈ T
  · -- `e_j = 1`
    calc F.ann ν * F.projFactor T μ
        = F.ann ν * F.nOp μ := by rw [F.projFactor_of_mem hμ]   -- `R_{μ_j}^{(1)}` の定義（主張）
      _ = F.nOp μ * F.ann ν := F.commute_ann_nOp h                   -- `check_number_operators_commute` (1) の第 2 式（`μ → μ_k`、`ν → μ_j`）
      _ = F.projFactor T μ * F.ann ν := by rw [F.projFactor_of_mem hμ]
                                                                      -- `R_{μ_j}^{(1)}` の定義（主張）
  · -- `e_j = 0`
    calc F.ann ν * F.projFactor T μ
        = F.ann ν * (1 - F.nOp μ) := by rw [F.projFactor_of_notMem hμ]
                                                                      -- `R_{μ_j}^{(0)}` の定義（主張）
      _ = (1 - F.nOp μ) * F.ann ν :=
          mul_sub_eq_sub_mul_of_commute_tensorPow (F.ann ν) 1 (F.nOp μ)
            (F.ann_mul_identity_prep2 ν) (F.commute_ann_nOp h)        -- `commuting_with_difference`（`G → ψ̌_{M_col+1-μ_k}`、`X → I`、`W → ň_{μ_j}`）。前提は上の 2 つの鎖
      _ = F.projFactor T μ * F.ann ν := by rw [F.projFactor_of_notMem hμ]
                                                                      -- `R_{μ_j}^{(0)}` の定義（主張）

/-- **人手の準備 3**（10 行）: `tr(P(I - ň_{μ_k})) = tr(P) - tr(Pň_{μ_k})`。 -/
theorem trace_mul_one_sub_nOp_prep3 (P : TensorPow M) (ν : CheckIdx M) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν)) = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) :=
  calc tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν))
      = tensorPowTrace (card_conf_is_at_least_one M) (P * (1 + (-F.nOp ν))) := by rw [sub_eq_add_neg_tensorPow]
                                                          -- `matrix_difference_is_sum_with_negation`（`A → I`、`B → ň_{μ_k}`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P * 1 + P * (-F.nOp ν)) := by rw [mul_add_matrix_tensorPow]
                                                          -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P + P * (-F.nOp ν)) := by rw [mul_identity_matrix_tensorPow]
                                                          -- `identity_matrix_is_right_unit_of_mat_mult`（`A → P`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P + (-(P * F.nOp ν))) := by rw [mul_neg_matrix_tensorPow]
                                                          -- `negation_factors_out_of_right_factor`
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((1 : ℂ) • P + (-(P * F.nOp ν))) := by rw [one_smul_tensorPow]
                                                          -- `scalar_multiple_by_one`（`A → P`）を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((1 : ℂ) • P + (-1 : ℂ) • (P * F.nOp ν)) := by rw [← neg_eq_neg_one_smul_tensorPow]
                                                          -- `negation_is_scalar_multiple_by_minus_one`（`A → Pň_{μ_k}`）
    _ = 1 * tensorPowTrace (card_conf_is_at_least_one M) P + (-1) * tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) := tensorPow_trace_linear _ _ _ _ _
                                                          -- `trace_basic_properties` (1)（`α → 1_ℂ`、`β → -1_ℂ`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) P + (-1) * tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) := by rw [complex_numbers_form_a_field_one_mul]
                                                          -- `1_ℂ` は `ℂ` の積の単位元
    _ = tensorPowTrace (card_conf_is_at_least_one M) P + (-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν))) := by rw [neg_one_mul]
                                                          -- `multiply_by_minus_one` を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := (sub_eq_add_neg _ _).symm
                                                          -- `def_complex_difference` を右辺から左辺へ

/-- **人手の帰納段階**の `tr(Pň_{μ_k})` の鎖（8 行）: `tr(Pň_{μ_k}) = tr(P) - tr(Pň_{μ_k})`。前提 `hP` は準備 2。 -/
theorem trace_mul_nOp_chain (P : TensorPow M) (ν : CheckIdx M) (hP : F.ann ν * P = P * F.ann ν) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) :=
  calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)
      = tensorPowTrace (card_conf_is_at_least_one M) (P * (F.cre ν * F.ann ν)) := by rw [F.nOp_def]     -- `def_check_number_operator`
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((P * F.cre ν) * F.ann ν) := by rw [mat_mult_associative_tensorPow]
                                                                  -- `mat_mult_associative` を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) (F.ann ν * (P * F.cre ν)) := tensorPow_trace_cyclic _ _ _ -- `trace_basic_properties` (2)
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((F.ann ν * P) * F.cre ν) := by rw [mat_mult_associative_tensorPow]
                                                                  -- `mat_mult_associative` を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((P * F.ann ν) * F.cre ν) := by rw [hP]             -- 準備 2
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P * (F.ann ν * F.cre ν)) := by rw [mat_mult_associative_tensorPow]
                                                                  -- `mat_mult_associative`
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν)) := by rw [F.ann_mul_cre]        -- `check_number_operator_idempotent` (2)（`μ → μ_k`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := F.trace_mul_one_sub_nOp_prep3 P ν
                                                                  -- 準備 3

/-- **人手の準備 4** の第 1 の鎖（2 行）: `2_ℂ^{-1} 2_ℂ = 2_ℂ 2_ℂ^{-1} = 1_ℂ`。 -/
theorem inv_two_mul_two_prep4 : (2 : ℂ)⁻¹ * 2 = 1 :=
  calc (2 : ℂ)⁻¹ * 2
      = 2 * (2 : ℂ)⁻¹ := complex_numbers_form_a_field_mul_comm _ _                                -- `complex_numbers_form_a_field` の積の可換律
    _ = 1 := complex_mul_inv_cancel 2 real_inclusion_two_ne_zero                                -- `complex_numbers_form_a_field` の乗法の逆元

/-- **人手の準備 4** の第 2 の鎖（3 行）: `2_ℂ w = (1_ℂ + 1_ℂ) w = 1_ℂ w + 1_ℂ w = w + w`。 -/
theorem two_mul_eq_add_prep4 (w : ℂ) : 2 * w = w + w :=
  calc 2 * w
      = (1 + 1) * w := by rw [complex_one_add_one]                  -- `one_plus_one_is_two_in_cc` を右辺から左辺へ
    _ = 1 * w + 1 * w := complex_numbers_form_a_field_add_mul _ _ _                                -- `complex_numbers_form_a_field` の分配律
    _ = w + w := by rw [complex_numbers_form_a_field_one_mul]                                      -- `complex_numbers_form_a_field` の積の単位元を 2 箇所へ

/-- **人手の準備 4** の第 3 の鎖（3 行）: `w = 1_ℂ w = (2_ℂ^{-1} 2_ℂ) w = 2_ℂ^{-1}(2_ℂ w)`。 -/
theorem eq_inv_two_mul_two_mul_prep4 (w : ℂ) : w = (2 : ℂ)⁻¹ * (2 * w) :=
  calc w
      = 1 * w := (complex_numbers_form_a_field_one_mul w).symm                                     -- `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = ((2 : ℂ)⁻¹ * 2) * w := by rw [inv_two_mul_two_prep4]         -- 上の `2_ℂ^{-1} 2_ℂ = 1_ℂ` を右辺から左辺へ
    _ = (2 : ℂ)⁻¹ * (2 * w) := complex_numbers_form_a_field_mul_assoc _ _ _                        -- `complex_numbers_form_a_field` の積の結合律

/-- **人手の準備 4** の第 4 の鎖（3 行）: `w = 2_ℂ^{-1}(2_ℂ w) = 2_ℂ^{-1}(w + w) = 2_ℂ^{-1} w + 2_ℂ^{-1} w`。 -/
theorem eq_inv_two_mul_add_inv_two_mul_prep4 (w : ℂ) : w = (2 : ℂ)⁻¹ * w + (2 : ℂ)⁻¹ * w :=
  calc w
      = (2 : ℂ)⁻¹ * (2 * w) := eq_inv_two_mul_two_mul_prep4 w        -- 直前の鎖
    _ = (2 : ℂ)⁻¹ * (w + w) := by rw [two_mul_eq_add_prep4]          -- 上の `2_ℂ w = w + w`
    _ = (2 : ℂ)⁻¹ * w + (2 : ℂ)⁻¹ * w := complex_numbers_form_a_field_mul_add _ _ _                -- `complex_numbers_form_a_field` の分配律

/-- **人手の帰納段階**の `tr(Pň_{μ_k}) = 2_ℂ^{-1} tr(P)` の鎖（9 行）。`h` は直前の鎖 `tr(Pň_{μ_k}) = tr(P) - tr(Pň_{μ_k})`。 -/
theorem trace_mul_nOp_eq_half (P : TensorPow M) (ν : CheckIdx M) (hP : F.ann ν * P = P * F.ann ν) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by
  have h := F.trace_mul_nOp_chain P ν hP
  calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)
      = (2 : ℂ)⁻¹ * (2 * tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := eq_inv_two_mul_two_mul_prep4 _
                                                                      -- 準備 4 の `w = 2_ℂ^{-1}(2_ℂ w)`
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := by rw [two_mul_eq_add_prep4]
                                                                      -- 準備 4 の `2_ℂ w = w + w`
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + (tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)))) := by rw [← h]
                                                                      -- 直前の鎖を 2 つ目の `tr(Pň_{μ_k})` へ
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + (tensorPowTrace (card_conf_is_at_least_one M) P + (-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν))))) := by
          rw [sub_eq_add_neg]                                         -- `def_complex_difference`
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + ((-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν))) + tensorPowTrace (card_conf_is_at_least_one M) P)) := by
          rw [complex_numbers_form_a_field_add_comm (tensorPowTrace (card_conf_is_at_least_one M) P)]                                       -- `complex_numbers_form_a_field` の和の可換律
    _ = (2 : ℂ)⁻¹ * ((tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + (-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)))) + tensorPowTrace (card_conf_is_at_least_one M) P) := by
          rw [complex_numbers_form_a_field_add_assoc]                                              -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = (2 : ℂ)⁻¹ * (0 + tensorPowTrace (card_conf_is_at_least_one M) P) := by rw [complex_numbers_form_a_field_add_neg]          -- `complex_numbers_form_a_field` の加法の逆元
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) P + 0) := by rw [complex_numbers_form_a_field_add_comm (0 : ℂ)]        -- `complex_numbers_form_a_field` の和の可換律
    _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by rw [complex_numbers_form_a_field_add_zero]                      -- `complex_numbers_form_a_field` の零元

/-- **人手の帰納段階**の二場合（`e_k = 1` の 2 行、`e_k = 0` の 8 行）: `tr(PR_{μ_k}^{(e_k)}) = 2_ℂ^{-1} tr(P)`。 -/
theorem trace_mul_projFactor_eq_half (T : Finset (CheckIdx M)) (P : TensorPow M) (ν : CheckIdx M)
    (hP : F.ann ν * P = P * F.ann ν) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * F.projFactor T ν) = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by
  by_cases hν : ν ∈ T
  · calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.projFactor T ν)
        = tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) := by rw [F.projFactor_of_mem hν]   -- `R_{μ_k}^{(1)}` の定義（主張）
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := F.trace_mul_nOp_eq_half P ν hP         -- 直前の鎖
  · calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.projFactor T ν)
        = tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν)) := by rw [F.projFactor_of_notMem hν]
                                                                       -- `R_{μ_k}^{(0)}` の定義（主張）
      _ = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := F.trace_mul_one_sub_nOp_prep3 P ν
                                                                       -- 準備 3
      _ = tensorPowTrace (card_conf_is_at_least_one M) P - (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by rw [F.trace_mul_nOp_eq_half P ν hP]
                                                                       -- 直前の鎖
      _ = ((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P) - (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by
          rw [← eq_inv_two_mul_add_inv_two_mul_prep4 (tensorPowTrace (card_conf_is_at_least_one M) P)]
                                                                       -- 準備 4 の `w = 2_ℂ^{-1} w + 2_ℂ^{-1} w` を 1 つ目の `tr(P)` へ
      _ = ((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P) + (-((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P)) := sub_eq_add_neg _ _
                                                                       -- `def_complex_difference`
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + ((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + (-((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P))) := complex_numbers_form_a_field_add_assoc _ _ _
                                                                       -- `complex_numbers_form_a_field` の和の結合律
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + 0 := by rw [complex_numbers_form_a_field_add_neg]           -- `complex_numbers_form_a_field` の加法の逆元
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := complex_numbers_form_a_field_add_zero _                            -- `complex_numbers_form_a_field` の零元

/-- **原文 `trace_of_check_number_operator_product`**（`k ≥ 1`。人手の帰納法と 1 対 1）:
相異なる `μ_1, …, μ_k ∈ 𝓜̌` と `e_1, …, e_k ∈ {0,1}` について `tr(∏_{j=1}^{k} R_{μ_j}^{(e_j)}) = 2^{M_col-k}`。
人手の `k` が Lean の `r + 1` で、`r = 0`（人手の `k = 1`、`P := I`）と `r + 1`（人手の `k ≥ 2`、`P := ∏_{j=1}^{k-1}`）の 2 つの節が
帰納段階の 2 つの場合である。`k = 1` の帰納法の仮定は基底段階 `trace_identity_base_case` である。
`k = 0` の場合は `trace_identity_base_case`。 -/
theorem trace_projFactor_finProdLeft (T : Finset (CheckIdx M)) :
    ∀ (r : ℕ) (μ : Fin (r + 1) → CheckIdx M), Function.Injective μ →
      tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.projFactor T (μ j))) = (2 : ℂ) ^ (M - (r + 1))
  | 0, μ, hμ => by
    have hle : 0 + 1 ≤ M := by
      simpa [CheckIdx.card] using Fintype.card_le_of_injective μ hμ   -- `k ≤ M_col`
    have hP : F.ann (μ 0) * 1 = 1 * F.ann (μ 0) :=
      F.ann_mul_identity_prep2 (μ 0)                           -- 準備 2（`k = 1`、`P := I`）の 3 行。`P := I` なので単位行列との積の鎖そのもの
    calc tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct 0 (fun j => F.projFactor T (μ j)))
        = tensorPowTrace (card_conf_is_at_least_one M) (F.projFactor T (μ 0)) := by rw [finiteMatrixProduct_zero]
                                                                -- 準備 1: `def_finite_product_of_matrices`
      _ = tensorPowTrace (card_conf_is_at_least_one M) (1 * F.projFactor T (μ 0)) := by rw [identity_matrix_mul_tensorPow]
                                                                -- 準備 1: `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M) := F.trace_mul_projFactor_eq_half T 1 (μ 0) hP
                                                                -- 直前の二場合
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ (M - 0) := by rw [trace_identity_base_case]
                                                                -- 帰納法の仮定（`k = 0`）
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ ((M - (0 + 1)) + 1) := by
          rw [show M - 0 = (M - (0 + 1)) + 1 by omega]   -- `M_col - (k - 1) = (M_col - k) + 1`
      _ = (2 : ℂ)⁻¹ * ((2 : ℂ) ^ (M - (0 + 1)) * 2) := by
          rw [(complex_pow_zero_and_succ _).2]
                                                                -- `def_power_of_complex_number`（`m → M_col - k`）
      _ = (2 : ℂ)⁻¹ * (2 * (2 : ℂ) ^ (M - (0 + 1))) := by rw [complex_numbers_form_a_field_mul_comm ((2 : ℂ) ^ (M - (0 + 1)))]
                                                                -- `complex_numbers_form_a_field` の積の可換律
      _ = ((2 : ℂ)⁻¹ * 2) * (2 : ℂ) ^ (M - (0 + 1)) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                                                -- `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
      _ = 1 * (2 : ℂ) ^ (M - (0 + 1)) := by rw [inv_two_mul_two_prep4]
                                                                -- 準備 4 の `2_ℂ^{-1} 2_ℂ = 1_ℂ`
      _ = (2 : ℂ) ^ (M - (0 + 1)) := complex_numbers_form_a_field_one_mul _                    -- `complex_numbers_form_a_field` の積の単位元
  | r + 1, μ, hμ => by
    have hle : r + 1 + 1 ≤ M := by
      simpa [CheckIdx.card] using Fintype.card_le_of_injective μ hμ   -- `k ≤ M_col`
    have hIH := trace_projFactor_finProdLeft T r (fun j => μ (Fin.castSucc j))
      (hμ.comp (Fin.castSucc_injective _))                            -- 帰納法の仮定（`k → k - 1`）
    have hP : F.ann (μ (Fin.last (r + 1))) * finiteMatrixProduct r (fun j => F.projFactor T (μ (Fin.castSucc j)))
        = finiteMatrixProduct r (fun j => F.projFactor T (μ (Fin.castSucc j))) * F.ann (μ (Fin.last (r + 1))) :=
      matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r _ _ (fun j =>
        F.ann_mul_projFactor_prep2 T (fun h => (Fin.castSucc_lt_last j).ne' (hμ h)))
                                                                -- 準備 2: `matrix_commuting_with_each_factor_commutes_with_finite_product`（`r → k - 1`）
    calc tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct (r + 1) (fun j => F.projFactor T (μ j)))
        = tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.projFactor T (μ (Fin.castSucc j)))
            * F.projFactor T (μ (Fin.last (r + 1)))) := by rw [finiteMatrixProduct_succ]
                                                                -- 準備 1: `def_finite_product_of_matrices`（`r → k - 1`）
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.projFactor T (μ (Fin.castSucc j)))) :=
          F.trace_mul_projFactor_eq_half T _ _ hP               -- 直前の二場合
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ (M - (r + 1)) := by rw [hIH] -- 帰納法の仮定
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ ((M - (r + 1 + 1)) + 1) := by
          rw [show M - (r + 1) = (M - (r + 1 + 1)) + 1 by omega]   -- `M_col - (k - 1) = (M_col - k) + 1`
      _ = (2 : ℂ)⁻¹ * ((2 : ℂ) ^ (M - (r + 1 + 1)) * 2) := by
          rw [(complex_pow_zero_and_succ _).2]
                                                                -- `def_power_of_complex_number`（`m → M_col - k`）
      _ = (2 : ℂ)⁻¹ * (2 * (2 : ℂ) ^ (M - (r + 1 + 1))) := by rw [complex_numbers_form_a_field_mul_comm ((2 : ℂ) ^ (M - (r + 1 + 1)))]
                                                                -- `complex_numbers_form_a_field` の積の可換律
      _ = ((2 : ℂ)⁻¹ * 2) * (2 : ℂ) ^ (M - (r + 1 + 1)) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                                                -- `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
      _ = 1 * (2 : ℂ) ^ (M - (r + 1 + 1)) := by rw [inv_two_mul_two_prep4]
                                                                -- 準備 4 の `2_ℂ^{-1} 2_ℂ = 1_ℂ`
      _ = (2 : ℂ) ^ (M - (r + 1 + 1)) := complex_numbers_form_a_field_one_mul _                    -- `complex_numbers_form_a_field` の積の単位元

/-- **原文 `trace_of_check_number_operator_product`** の「とくに」: 相異なる `μ_1,…,μ_k ∈ 𝓜̌` について
`tr(ň_{μ_1}⋯ň_{μ_k}) = 2^{M_col-k}`（`k ≥ 1`、人手の `k` が Lean の `r + 1`）。 -/
theorem trace_nOpProd (r : ℕ) (μ : Fin (r + 1) → CheckIdx M) (hμ : Function.Injective μ) :
    tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.nOp (μ j))) = (2 : ℂ) ^ (M - (r + 1)) := by
  have he : (fun j => F.projFactor Finset.univ (μ j)) = fun j => F.nOp (μ j) :=
    funext fun j => F.projFactor_of_mem (Finset.mem_univ _)   -- 「e_1 = ⋯ = e_k = 1 と取れば」: `R_μ^{(1)} = ň_μ`
  rw [← he]
  exact F.trace_projFactor_finProdLeft Finset.univ r μ hμ     -- 主張の式（`T := 𝓜̌`）

/-- **原文 `trace_of_check_number_operator_product`** の「とくに」: `tr(ň_μ) = 2^{M_col-1}`（`k = 1`）。 -/
theorem trace_nOp (i : CheckIdx M) : tensorPowTrace (card_conf_is_at_least_one M) (F.nOp i) = (2 : ℂ) ^ (M - 1) := by
  have h := F.trace_nOpProd 0 (fun _ => i) (fun a b _ => Fin.ext (by omega))   -- 直前の式の `k = 1`
  rwa [finiteMatrixProduct_zero] at h                                          -- `def_finite_product_of_matrices`（`r → 1`）

/-- **原文 `trace_of_check_number_operator_product`** の「とくに」: `k = M_col` のとき `tr(ň_1⋯ň_{M_col}) = 1`
（人手の `M_col` が Lean の `r + 1`、相異なる `M_col` 個の添字は単射 `μ`）。 -/
theorem trace_nOpProd_univ {r : ℕ} (F : CheckFermiSetup (r + 1)) (μ : Fin (r + 1) → CheckIdx (r + 1))
    (hμ : Function.Injective μ) : tensorPowTrace (card_conf_is_at_least_one (r + 1)) (finiteMatrixProduct r (fun j => F.nOp (μ j))) = 1 := by
  rw [F.trace_nOpProd r μ hμ, Nat.sub_self, pow_zero]   -- `2^{M_col - M_col} = 2^0 = 1`（`def_power_of_complex_number`）

/-- **原文 `trace_of_check_number_operator_product` の主張の全部**（主の宣言）: `T ⊆ 𝓜̌` で `e_j := [μ_j ∈ T]` と取った
`tr(R_{μ_1}^{(e_1)}⋯R_{μ_k}^{(e_k)}) = 2^{M_col-k}` の `k ≥ 1`（`trace_projFactor_finProdLeft`、人手の `k` が Lean の `r + 1`）と
`k = 0`（`tr(I) = 2^{M_col}`、`trace_identity_base_case`）、および「とくに」の `tr(ň_{μ_1}⋯ň_{μ_k}) = 2^{M_col-k}`・
`tr(ň_μ) = 2^{M_col-1}`・`M_col ≥ 1` で `k = M_col` のときの `tr(ň_{μ_1}⋯ň_{μ_{M_col}}) = 1`（人手の `M_col` が Lean の `r + 1`）。 -/
theorem trace_of_check_number_operator_product (T : Finset (CheckIdx M)) :
    (∀ (r : ℕ) (μ : Fin (r + 1) → CheckIdx M), Function.Injective μ →
      tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.projFactor T (μ j))) = (2 : ℂ) ^ (M - (r + 1))) ∧
    tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M) = (2 : ℂ) ^ (M - 0) ∧
    (∀ (r : ℕ) (μ : Fin (r + 1) → CheckIdx M), Function.Injective μ →
      tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.nOp (μ j))) = (2 : ℂ) ^ (M - (r + 1))) ∧
    (∀ i : CheckIdx M, tensorPowTrace (card_conf_is_at_least_one M) (F.nOp i) = (2 : ℂ) ^ (M - 1)) ∧
    (∀ (r : ℕ) (hr : M = r + 1) (μ : Fin (r + 1) → CheckIdx M), Function.Injective μ →
      tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.nOp (μ j))) = 1) := by
  refine ⟨F.trace_projFactor_finProdLeft T, trace_identity_base_case, F.trace_nOpProd, F.trace_nOp, ?_⟩
  intro r hr μ hμ
  subst hr
  exact F.trace_nOpProd_univ μ hμ

end CheckFermiSetup

end Ising2D
