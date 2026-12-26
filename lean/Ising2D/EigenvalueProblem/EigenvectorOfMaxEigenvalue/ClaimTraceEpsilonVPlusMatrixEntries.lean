/-
# `exp(K_1D_0)`・`G`・`ε`・`V_2` の成分を配置の基底で読み取る（具体版）

正本: `structured-latex/content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`
（`closing_006_theorem_trace_of_epsilon_V_plus`、ラベル **`trace_of_epsilon_V_plus`** の準備 (P5) と Step 3、Step 4 が使う成分の形）

| 人手 | Lean |
| --- | --- |
| 準備 (P5) の 2 行目の根拠 `(f_I)_J = ∏_m (e_{i_m})_{j_m}`（`def_end_iso`・`def_kronecker` (1)。Lean の定義 `Pi.single` を人手の形へ読み替える段） | `basisVec_apply_eq_prod` |
| 準備 (P5) の 3 行 `(f_{ι(s)})_{ord(s')} = δ_{s=s'}` | `basisVec_configBasisIso_apply` |
| 準備 (P5) の列の読み取りの 4 行 `(Xf_{ι(s)})_{ord(s')} = X_{ord(s'),ord(s)}` | `mulVec_basisVec_configBasisIso_apply` |
| Step 3 (b) の `(-s)(m) := -s(m)` | `negSpinConf`（値の側は `negSpinVal`） |
| Step 3 (a) の 4 行 `(D_0)_{ord(s'),ord(s)} = (D_0f_{ι(s)})_{ord(s')} = ⋯ = (E(s))_ℂδ_{s=s'}` | `openChainD0_apply_configBasisIso` の 4 段 |
| 同 「同じ 4 行で `G_{ord(s'),ord(s)} = (s(M_col)s(1))_ℂδ_{s=s'}`」 | `boundaryG_apply_configBasisIso` の 4 段 |
| 同 「全ての番号は `ord(s)` の形なので対角行列」（`row_configuration_numbering_bijective`・`def_diagonal_matrix`） | `eq_diagonal_of_apply_configBasisIso`（`D_0`・`G` は `openChainD0_eq_diagonal`・`boundaryG_eq_diagonal`） |
| 同 `κD_0` は対角行列で `(κD_0)_{ord(s),ord(s)} = κ(E(s))_ℂ = (K_1E(s))_ℂ` | `smul_openChainD0_eq_diagonal`（対角成分は 2 段の calc） |
| 同 `exp(κD_0)` は対角行列で `(exp(κD_0))_{ord(s),ord(s)} = exp((K_1E(s))_ℂ) = (exp(K_1E(s)))_ℂ` | `matExp_smul_openChainD0`（対角成分の 2 行は `matExp_smul_openChainD0_apply`） |
| Step 4 の 1・2 行目の根拠（`mat_mult` の和で `0_ℂ` を掛けた項が消え、`finite_sum_with_single_nonzero_term` で一つの項が残る） | `mul_apply_configBasisIso_of_single_nonzero` |
| Step 4 が「(a) の対角性」として使う非対角成分 `(exp(κD_0))_{ord(s),ord(t)} = 0_ℂ`・`G_{ord(s),ord(t)} = 0_ℂ`（`t ≠ s`）と、`G` の対角成分 `G_{ord(s),ord(s)} = (s(M_col)s(1))_ℂ` | `matExp_smul_openChainD0_apply_of_ne`・`boundaryG_apply_configBasisIso_of_ne`・`boundaryG_apply_configBasisIso_self` |
| Step 3 (b) `εf_{ι(s)} = f_{ι(-s)}` | `epsilon_mulVec_basisVec_configBasisIso` |
| 同 3 行 `ε_{ord(s'),ord(s)} = (εf_{ι(s)})_{ord(s')} = (f_{ι(-s)})_{ord(s')} = δ_{-s=s'}` | `epsilon_apply_configBasisIso_col` の 3 段 |
| Step 4 が (b) として使う `ε_{ord(s),ord(t)} = δ_{-t=s} = 0_ℂ`（`t ≠ -s`）と `δ_{-(-s)=s} = 1_ℂ` | `epsilon_apply_configBasisIso_of_ne`・`epsilon_apply_configBasisIso_neg_self`（`-(-s) = s` は準備の `-s` の定義からその場で計算する `negSpinConf_twice`） |
| Step 3 (c) `(V_2)_{ι(s),ι(s')} = exp(K_2∑_m s(m)s'(m))` | `V2_apply_configBasisIso`（`PartitionFunction/TransferMatrixRepresentation/DefinitionTransferMatrix.lean`） |
| 同 `(V_2)_{ord(s),ord(s)} = (exp(K_2M_col))_ℂ` | `V2_apply_configBasisIso_self` |
| 同 `(V_2)_{ord(-s),ord(s)} = (exp(-K_2M_col))_ℂ`（`(-s(m))s(m) = -1` を足す） | `V2_apply_configBasisIso_neg_self`（和は `sum_negSpin_mul_self`） |

人手 (a)(b) の鎖は、(P5) の列の読み取り `mulVec_basisVec_configBasisIso_apply` と (P5) の
`basisVec_configBasisIso_apply` を両端に置く。`D_0f_{ι(s)} = (E(s))_ℂf_{ι(s)}` は `openChainD0_mulVec_basisVec_eq_energy`、
`Gf_{ι(s)} = (s(M_col)s(1))_ℂf_{ι(s)}` は `boundaryG_mulVec_basisVec`（`D0_G_diagonal_action`）、`exp_of_diagonal_matrix` は
`matExp_diagonal`、`real_inclusion_preserves_product` は `real_inclusion_mul` である。`complex_exp_of_real_argument` は
具体版 `complex_exp_of_real_argument`（`ClaimComplexExpOfRealArgument.lean`）を引く。
人手 (b) の理由のうち「`ε` はすべての成分を入れ替える」は `epsilon_mulVec_basisVec_kronecker`
（各 `σ_m^x` の作用を `kronecker_product_rule_mulVec` で示し、接頭積で積み上げる）であり、
`ι` のもとで `π(ι(s)) = ι(-s)` となること（人手の `+1 ↦ 1`, `-1 ↦ 2` の入れ替え）を
`configBasisIso_negSpinConf` で示す。
人手 Step 4 は (b) の 3 行（列 `ord(s)` の成分 `ε_{ord(s'),ord(s)} = δ_{-s=s'}`）を、`s → t`、`s' → s` と置いて行 `ord(s)` の成分に使う。
`ε_{ord(s),ord(t)} = δ_{-t=s}` が `1_ℂ` になるのは `t = -s` のときだけで、それには `-(-s) = s` を使う。人手はこれを
主張 `negated_row_configuration_is_involutive` を引かずに「準備の `-s` の定義により `(-(-s))(m) = -(-s(m)) = s(m)`」とその場で計算するので、
Lean も `negSpinConf_twice`（`def_negated_row_configuration` を 2 回と `−(−a) = a`）でその場で計算する。
人手 (c) の二つの特別な場合は `∑_m s(m)s(m) = M_col`
（`sum_spin_mul_self`）と `∑_m (-s(m))s(m) = -M_col` による。

一般化できるのは、行列の列の読み取りと「行の成分が 1 つを除いて `0` なら積の成分は 1 項になる」（どちらも任意の半環・任意の有限添字の行列で成り立つ自明な事実）と、
`{±1}` の符号反転の組合せだけである。必要十分版にしても何が本質的かについて情報を与えないので、置かない。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerProductRuleOnVectors
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimSigmaZDiagonalAction
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimOpenChainSpinSums
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimEpsilonD0GCommuteAndDiagonalAction
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfDiagonalMatrix
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonIsRealSymmetric
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionTransferMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealDoubleNegation

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## スピン配置の符号反転 `-s` -/

/-- 人手 `def_negated_row_configuration` の `-s(m)`（`ℝ` の符号反転）。値が `{-1,1}` に入ることは人手の場合分けと同じ:
`s(m) = 1_ℝ` なら代入で `-1_ℝ`（1 行）、`s(m) = -1_ℝ` なら代入で `-(-1_ℝ)`、`real_double_negation`（`a → 1_ℝ`）で `1_ℝ`（2 行）。 -/
def negSpinVal (a : SpinVal) : SpinVal :=
  ⟨-(a : ℝ), by
    rcases a.2 with h | h
    · right; rw [h]                                   -- `s(m) = 1_ℝ` の代入
    · left
      rw [h]                                          -- `s(m) = -1_ℝ` の代入
      exact real_double_negation 1⟩                   -- `real_double_negation`（`a → 1_ℝ`）

/-- **人手 Step 3 (b) の `(-s)(m) := -s(m)`。** -/
def negSpinConf (s : SpinConf M) : SpinConf M := fun m => negSpinVal (s m)

@[simp] theorem coe_negSpinConf_apply (s : SpinConf M) (m : Fin M) :
    ((negSpinConf s m : SpinVal) : ℝ) = -(s m : ℝ) := rfl

/-! ## 準備 (P5): 基底ベクトルの成分と列の読み取り -/

/-- 人手 (P5) の 2 行目の根拠 `def_end_iso` の `f_I = e_{i_1} ⊠ ⋯ ⊠ e_{i_M}` と `def_kronecker` (1) の成分の式:
`(f_I)_J = ∏_m (e_{i_m})_{j_m}`。

Lean の `basisVec I` は `Pi.single I 1` で定義してあり（`DefinitionConfigBasisIso.lean`）、人手の `e_i ∈ ℂ^2` は
`Pi.single i 1 : Fin 2 → ℂ` である。この補題は Lean の定義を人手の定義の形へ読み替える段で、人手には対応する行が無い
（人手では定義そのもの）。
証明に使う `Finset.prod_boole` は読み替えのためだけのもので、人手の 3 行目の場合分けは
`basisVec_configBasisIso_apply` が人手どおりに行う。 -/
theorem basisVec_apply_eq_prod (I J : Conf M) :
    basisVec I J = ∏ m : Fin M, (Pi.single (I m) (1 : ℂ) : Fin 2 → ℂ) (J m) := by
  simp only [basisVec, Pi.single_apply]
  rw [complex_finset_prod_indicator_by_components]
  simp only [Finset.mem_univ, true_implies, funext_iff]

open Classical in
/-- **人手 準備 (P5) の 3 行**: `(f_{ι(s)})_{ord(s')} = δ_{s=s'}`。

1 行目 `(f_{ι(s)})_{ord(s')} = (f_{ι(s)})_{ν(ι(s'))}`（`config_numbering_equals_kronecker_numbering`）は、Lean では
ベクトルの添字が `ι(s')` そのものなので（`PartitionFunction/TransferMatrixRepresentation/DefinitionTransferMatrix.lean` 冒頭の「行列の添字」）、
添字の読み方であって段は無い。2 行目は `basisVec_apply_eq_prod`、3 行目は人手の場合分けである:
`s = s'` なら全ての因子が `(e_i)_i = 1_ℂ` で、積は `finite_product_of_complex_ones`。
`s ≠ s'` なら `ι` の単射性（`configBasisIso_eq_iff`）より、ある `m` で `ι(s)_m ≠ ι(s')_m` となってその因子は `0_ℂ`、
積は `finite_product_with_zero_factor_is_zero`。 -/
theorem basisVec_configBasisIso_apply (s s' : SpinConf M) :
    basisVec (configBasisIso M s) (configBasisIso M s') = if s = s' then 1 else 0 :=
  calc basisVec (configBasisIso M s) (configBasisIso M s')
      = ∏ m : Fin M,
          (Pi.single (configBasisIso M s m) (1 : ℂ) : Fin 2 → ℂ) (configBasisIso M s' m) :=
        basisVec_apply_eq_prod _ _
    _ = if s = s' then 1 else 0 := by
        by_cases h : s = s'
        · -- `s = s'`: 全ての因子が `(e_i)_i = 1_ℂ`
          subst h
          rw [if_pos rfl]
          calc ∏ m : Fin M,
                (Pi.single (configBasisIso M s m) (1 : ℂ) : Fin 2 → ℂ) (configBasisIso M s m)
              = ∏ _m : Fin M, (1 : ℂ) :=
                Finset.prod_congr rfl fun m _ => Pi.single_eq_same _ _
            _ = 1 := by
              by_cases hM : M = 0
              · subst M
                rfl                                    -- 本文の範囲外（空の積）
              · exact finite_product_of_complex_ones M (Nat.one_le_iff_ne_zero.mpr hM)
        · -- `s ≠ s'`: `ι` の単射性より `ι(s)_m ≠ ι(s')_m` なる `m` があり、その因子は `0_ℂ`
          rw [if_neg h]
          have hne : configBasisIso M s ≠ configBasisIso M s' :=
            fun hc => h ((configBasisIso_eq_iff s s').mp hc)
          obtain ⟨m, hm⟩ := Function.ne_iff.mp hne
          exact finite_product_with_zero_factor_is_zero M (by have := m.isLt; omega)
            (fun k => (Pi.single (configBasisIso M s k) (1 : ℂ) : Fin 2 → ℂ)
              (configBasisIso M s' k)) m (Pi.single_eq_of_ne (Ne.symm hm) _)

/-- **人手 準備 (P5) の列の読み取りの 4 行**: `X ∈ Mat(2^{M_col},ℂ)` について
`(Xf_{ι(s)})_{ord(s')} = X_{ord(s'),ord(s)}`。

2 行目の `finite_sum_with_single_nonzero_term` の仮定は人手どおりに示す:
`row_configuration_numbering_bijective` より `l ≠ ord(s)` の番号は `t ≠ s` なる `l = ord(t)` と書け
（Lean では `ι` の全射性 `(configBasisIso M).surjective`）、(P5) より `(f_{ι(s)})_l = 0_ℂ`、
`complex_times_zero_is_zero` より `X_{ord(s'),l}(f_{ι(s)})_l = 0_ℂ` である。 -/
theorem mulVec_basisVec_configBasisIso_apply (X : TensorPow M) (s s' : SpinConf M) :
    (X *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s')
      = X (configBasisIso M s') (configBasisIso M s) :=
  calc (X *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s')
      = ∑ l : Conf M, X (configBasisIso M s') l * basisVec (configBasisIso M s) l := by
        rw [tensorPow_mulVec_apply]  -- `mat_mult`
    _ = X (configBasisIso M s') (configBasisIso M s)
          * basisVec (configBasisIso M s) (configBasisIso M s) := by
        -- `finite_sum_with_single_nonzero_term`
        refine finite_sum_with_single_nonzero_term_fintype _ (configBasisIso M s) (fun l hl => ?_)
        obtain ⟨t, rfl⟩ := (configBasisIso M).surjective l
        have hst : s ≠ t := fun hc => hl (by rw [hc])
        rw [basisVec_configBasisIso_apply, if_neg hst, complex_times_zero_is_zero]  -- (P5)・`complex_times_zero_is_zero`
    _ = X (configBasisIso M s') (configBasisIso M s) * 1 := by
        rw [basisVec_configBasisIso_apply, if_pos rfl]  -- (P5) の `s' = s`
    _ = X (configBasisIso M s') (configBasisIso M s) := complex_numbers_form_a_field_mul_one _  -- `complex_numbers_form_a_field` の積の単位元

/-- 人手 Step 4 の二つの鎖の 1・2 行目の根拠「`mat_mult` の和 `∑_{k=1}^{2^{M_col}}` で、`k ≠ ord(u)` の成分 `0_ℂ` を
掛けた項は `complex_zero_times_is_zero` で `0_ℂ` になり、`finite_sum_with_single_nonzero_term` により一つの項だけが残る」:
行 `ord(s)` の成分が `ord(u)` 以外で `0_ℂ` なら `(AX)_{ord(s),J} = A_{ord(s),ord(u)}X_{ord(u),J}`。

`k ≠ ord(u)` の番号を `t ≠ u` なる `k = ord(t)` と書くのは `row_configuration_numbering_bijective`
（Lean では `ι` の全射性 `(configBasisIso M).surjective`）である。右の因子 `X` は `Matrix (Conf M) (Conf M) ℂ`（`TensorPow M` と同じ型）で取り、
積 `εV_2`・`GV_2` を入れる外側の積の段も、`V_2` を入れる内側の積の段もこの一本で受ける。 -/
theorem mul_apply_configBasisIso_of_single_nonzero {A : TensorPow M} (X : Matrix (Conf M) (Conf M) ℂ) {s u : SpinConf M}
    (hA : ∀ t : SpinConf M, t ≠ u → A (configBasisIso M s) (configBasisIso M t) = 0) (J : Conf M) :
    (A * X) (configBasisIso M s) J
      = A (configBasisIso M s) (configBasisIso M u) * X (configBasisIso M u) J :=
  calc (A * X) (configBasisIso M s) J
      = ∑ k : Conf M, A (configBasisIso M s) k * X k J := by
        rw [tensorPow_mul_matrix_conf_apply]                       -- `mat_mult`
    _ = A (configBasisIso M s) (configBasisIso M u) * X (configBasisIso M u) J := by
        -- `finite_sum_with_single_nonzero_term`
        refine finite_sum_with_single_nonzero_term_fintype _ (configBasisIso M u) (fun k hk => ?_)
        obtain ⟨t, rfl⟩ := (configBasisIso M).surjective k
        have htu : t ≠ u := fun hc => hk (by rw [hc])
        rw [hA t htu, complex_zero_times_is_zero]                  -- `complex_zero_times_is_zero`

/-! ## Step 3 (a) -/

open Classical in
/-- **人手 Step 3 (a) の 4 行**: `(D_0)_{ord(s'),ord(s)} = (D_0f_{ι(s)})_{ord(s')} = ((E(s))_ℂf_{ι(s)})_{ord(s')}
= (E(s))_ℂ(f_{ι(s)})_{ord(s')} = (E(s))_ℂδ_{s=s'}`。

1 行目は (P5) の列の読み取り、2 行目は `D0_G_diagonal_action` と `def_open_chain_spin_energy`
（`openChainD0_mulVec_basisVec_eq_energy`）、3 行目は `def_matrix_scalar_multiple`（数ベクトルのスカラー倍は成分ごと）、
4 行目は (P5)。`δ_{s=s'}` は Lean では `if s = s' then 1 else 0` である。 -/
theorem openChainD0_apply_configBasisIso (hM : 2 ≤ M) (s s' : SpinConf M) :
    openChainD0 M (configBasisIso M s') (configBasisIso M s)
      = ((openChainEnergy s : ℝ) : ℂ) * (if s = s' then 1 else 0) :=
  calc openChainD0 M (configBasisIso M s') (configBasisIso M s)
      = (openChainD0 M *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s') :=
        (mulVec_basisVec_configBasisIso_apply _ s s').symm         -- 人手 1: (P5) の列の読み取り
    _ = (((openChainEnergy s : ℝ) : ℂ) • basisVec (configBasisIso M s)) (configBasisIso M s') := by
        rw [openChainD0_mulVec_basisVec_eq_energy hM]  -- 人手 2: `D0_G_diagonal_action`・`def_open_chain_spin_energy`
    _ = ((openChainEnergy s : ℝ) : ℂ) * basisVec (configBasisIso M s) (configBasisIso M s') := by
        rw [Pi.smul_apply, smul_eq_mul]                            -- 人手 3: `def_matrix_scalar_multiple`
    _ = ((openChainEnergy s : ℝ) : ℂ) * (if s = s' then 1 else 0) := by
        rw [basisVec_configBasisIso_apply]                         -- 人手 4: (P5)

open Classical in
/-- **人手 Step 3 (a) の「同じ 4 行で `G_{ord(s'),ord(s)} = (s(M_col)s(1))_ℂδ_{s=s'}`」**。

段は `openChainD0_apply_configBasisIso` と同じで、2 行目が `D0_G_diagonal_action` の `G` の式
（`boundaryG_mulVec_basisVec`）になる。 -/
theorem boundaryG_apply_configBasisIso (hM : M ≠ 0) (s s' : SpinConf M) :
    boundaryG M hM (configBasisIso M s') (configBasisIso M s)
      = (((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ) * (if s = s' then 1 else 0) :=
  calc boundaryG M hM (configBasisIso M s') (configBasisIso M s)
      = (boundaryG M hM *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s') :=
        (mulVec_basisVec_configBasisIso_apply _ s s').symm         -- 人手 1: (P5) の列の読み取り
    _ = ((((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ)
          • basisVec (configBasisIso M s)) (configBasisIso M s') := by
        rw [boundaryG_mulVec_basisVec]                             -- 人手 2: `D0_G_diagonal_action` の `G` の式
    _ = (((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ)
          * basisVec (configBasisIso M s) (configBasisIso M s') := by
        rw [Pi.smul_apply, smul_eq_mul]                            -- 人手 3: `def_matrix_scalar_multiple`
    _ = (((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ) * (if s = s' then 1 else 0) := by
        rw [basisVec_configBasisIso_apply]                         -- 人手 4: (P5)

/-- 人手 (a) の「`row_configuration_numbering_bijective` より全ての番号は `ord(s)` の形なので、対角行列（`def_diagonal_matrix`）」:
`s ≠ s'` で `A_{ord(s'),ord(s)} = 0_ℂ`、対角成分が `A_{ord(s),ord(s)} = d(s)` なら、`A` は対角成分 `d` の対角行列である。

行と列の番号を `ι(s')`・`ι(s)` と書くのが `ι` の全射性（`(configBasisIso M).surjective`）で、
Lean の対角行列 `Matrix.diagonal` への読み替えは成分ごとの比較（`Matrix.diagonal_apply`）である。 -/
theorem eq_diagonal_of_apply_configBasisIso {A : TensorPow M} {d : SpinConf M → ℂ}
    (hoff : ∀ s s' : SpinConf M, s ≠ s' → A (configBasisIso M s') (configBasisIso M s) = 0)
    (hdiag : ∀ s : SpinConf M, A (configBasisIso M s) (configBasisIso M s) = d s) :
    A = Matrix.diagonal (fun I => d ((configBasisIso M).symm I)) := by
  ext J I
  obtain ⟨s', rfl⟩ := (configBasisIso M).surjective J
  obtain ⟨s, rfl⟩ := (configBasisIso M).surjective I
  rw [Matrix.diagonal_apply]
  by_cases hs : s = s'
  · subst hs
    rw [if_pos rfl, Equiv.symm_apply_apply, hdiag]
  · rw [if_neg (fun hc => hs ((configBasisIso_eq_iff s' s).mp hc).symm), hoff s s' hs]

/-- **人手 Step 3 (a)**: `D_0` は対角行列で `(D_0)_{ord(s),ord(s)} = (E(s))_ℂ`。

非対角成分は (a) の 4 行の `s ≠ s'` で `(E(s))_ℂ0_ℂ = 0_ℂ`（`complex_times_zero_is_zero`）、
対角成分は `s' = s` で `(E(s))_ℂ1_ℂ = (E(s))_ℂ`（`complex_numbers_form_a_field` の積の単位元）である。 -/
theorem openChainD0_eq_diagonal (hM : 2 ≤ M) :
    openChainD0 M
      = Matrix.diagonal (fun I => ((openChainEnergy ((configBasisIso M).symm I) : ℝ) : ℂ)) :=
  eq_diagonal_of_apply_configBasisIso (A := openChainD0 M) (d := fun s => ((openChainEnergy s : ℝ) : ℂ))
    (fun s s' hs => by rw [openChainD0_apply_configBasisIso hM, if_neg hs, complex_times_zero_is_zero])
    (fun s => by rw [openChainD0_apply_configBasisIso hM, if_pos rfl, complex_numbers_form_a_field_mul_one])

/-- **人手 Step 3 (a)**: `G` は対角行列で `G_{ord(s),ord(s)} = (s(M_col)s(1))_ℂ`（`openChainD0_eq_diagonal` と同じ読み方）。 -/
theorem boundaryG_eq_diagonal (hM : M ≠ 0) :
    boundaryG M hM
      = Matrix.diagonal (fun I =>
          (((((configBasisIso M).symm I (lastSite M hM) : SpinVal) : ℝ)
            * (((configBasisIso M).symm I (firstSite M hM) : SpinVal) : ℝ) : ℝ) : ℂ)) :=
  eq_diagonal_of_apply_configBasisIso (A := boundaryG M hM)
    (d := fun s => (((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ))
    (fun s s' hs => by rw [boundaryG_apply_configBasisIso, if_neg hs, complex_times_zero_is_zero])
    (fun s => by rw [boundaryG_apply_configBasisIso, if_pos rfl, complex_numbers_form_a_field_mul_one])

/-- **人手 Step 3 (a) の `κD_0`**（`κ := (K_1)_ℂ`）: `κD_0` は対角行列で、対角成分は
`(κD_0)_{ord(s),ord(s)} = κ(E(s))_ℂ = (K_1E(s))_ℂ`。

非対角成分は `def_matrix_scalar_multiple` と (a) の `D_0` の非対角成分と `complex_times_zero_is_zero`、
対角成分の 2 行は `def_matrix_scalar_multiple` と (a)、`real_inclusion_preserves_product`（`real_inclusion_mul`）である。 -/
theorem smul_openChainD0_eq_diagonal (hM : 2 ≤ M) (K1 : ℝ) :
    (K1 : ℂ) • openChainD0 M
      = Matrix.diagonal (fun I => ((K1 * openChainEnergy ((configBasisIso M).symm I) : ℝ) : ℂ)) :=
  eq_diagonal_of_apply_configBasisIso (A := (K1 : ℂ) • openChainD0 M)
    (d := fun s => ((K1 * openChainEnergy s : ℝ) : ℂ))
    (fun s s' hs => by
      calc ((K1 : ℂ) • openChainD0 M) (configBasisIso M s') (configBasisIso M s)
          = (K1 : ℂ) * openChainD0 M (configBasisIso M s') (configBasisIso M s) := by
            rw [Matrix.smul_apply, smul_eq_mul]                    -- `def_matrix_scalar_multiple`
        _ = (K1 : ℂ) * 0 := by
            rw [openChainD0_eq_diagonal hM, Matrix.diagonal_apply,
              if_neg (fun hc => hs ((configBasisIso M).injective hc).symm)]  -- (a) の非対角成分
        _ = 0 := complex_times_zero_is_zero _)                     -- `complex_times_zero_is_zero`
    (fun s => by
      calc ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
          = (K1 : ℂ) * ((openChainEnergy s : ℝ) : ℂ) := by
            rw [Matrix.smul_apply, smul_eq_mul, openChainD0_eq_diagonal hM, Matrix.diagonal_apply_eq,
              Equiv.symm_apply_apply]                              -- 人手 1: `def_matrix_scalar_multiple` と (a)
        _ = ((K1 * openChainEnergy s : ℝ) : ℂ) :=
            real_inclusion_mul _ _                                 -- 人手 2: `real_inclusion_preserves_product`
      )

/-- **人手 Step 3 (a)**: `exp(κD_0)` は対角行列で `(exp(κD_0))_{ord(s),ord(s)} = (exp(K_1E(s)))_ℂ`。

1 段目は `smul_openChainD0_eq_diagonal`、2 段目は `exp_of_diagonal_matrix`（`matExp_diagonal`）、
3 段目は対角成分ごとに `complex_exp_of_real_argument`。
対角成分だけを取り出した 2 行は `matExp_smul_openChainD0_apply`。 -/
theorem matExp_smul_openChainD0 (hM : 2 ≤ M) (K1 : ℝ) :
    matExp ((K1 : ℂ) • openChainD0 M)
      = Matrix.diagonal (fun I =>
          ((Real.exp (K1 * openChainEnergy ((configBasisIso M).symm I)) : ℝ) : ℂ)) :=
  calc matExp ((K1 : ℂ) • openChainD0 M)
      = matExp (Matrix.diagonal (fun I =>
          ((K1 * openChainEnergy ((configBasisIso M).symm I) : ℝ) : ℂ))) := by
        rw [smul_openChainD0_eq_diagonal hM]                       -- (a) の `κD_0` の対角性
    _ = Matrix.diagonal (fun I =>
          Complex.exp ((K1 * openChainEnergy ((configBasisIso M).symm I) : ℝ) : ℂ)) :=
        matExp_diagonal _                                          -- `exp_of_diagonal_matrix`
    _ = Matrix.diagonal (fun I =>
          ((Real.exp (K1 * openChainEnergy ((configBasisIso M).symm I)) : ℝ) : ℂ)) :=
        congrArg Matrix.diagonal (funext fun _ => complex_exp_of_real_argument _)  -- `complex_exp_of_real_argument`

/-- **人手 Step 3 (a) の最後の 2 行**: `(exp(κD_0))_{ord(s),ord(s)} = exp((K_1E(s))_ℂ) = (exp(K_1E(s)))_ℂ`。 -/
theorem matExp_smul_openChainD0_apply (hM : 2 ≤ M) (K1 : ℝ) (s : SpinConf M) :
    matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
      = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
  calc matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M s)
      = Complex.exp ((K1 * openChainEnergy s : ℝ) : ℂ) := by
        rw [smul_openChainD0_eq_diagonal hM, matExp_diagonal, Matrix.diagonal_apply_eq,
          Equiv.symm_apply_apply]                                  -- 人手 1: `exp_of_diagonal_matrix`
    _ = ((Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) :=
        complex_exp_of_real_argument _                             -- 人手 2: `complex_exp_of_real_argument`

/-- 人手 Step 4 が「(a) の `exp(κD_0)` の対角性」として使う非対角成分: `t ≠ s` なら
`(exp(κD_0))_{ord(s),ord(t)} = 0_ℂ`（`matExp_smul_openChainD0` の対角行列の非対角成分）。 -/
theorem matExp_smul_openChainD0_apply_of_ne (hM : 2 ≤ M) (K1 : ℝ) (s : SpinConf M) :
    ∀ t : SpinConf M, t ≠ s →
      matExp ((K1 : ℂ) • openChainD0 M) (configBasisIso M s) (configBasisIso M t) = 0 := by
  intro t hts
  rw [matExp_smul_openChainD0 hM, Matrix.diagonal_apply_ne _
    (fun hc => hts ((configBasisIso M).injective hc).symm)]

open Classical in
/-- 人手 Step 4 が「(a) の `G` の対角性」として使う非対角成分: `t ≠ s` なら `G_{ord(s),ord(t)} = 0_ℂ`
（(a) の `G` は対角行列 `boundaryG_eq_diagonal` の非対角成分。`matExp_smul_openChainD0_apply_of_ne` と同じ読み方）。 -/
theorem boundaryG_apply_configBasisIso_of_ne (hM : M ≠ 0) (s : SpinConf M) :
    ∀ t : SpinConf M, t ≠ s → boundaryG M hM (configBasisIso M s) (configBasisIso M t) = 0 := by
  intro t hts
  rw [boundaryG_eq_diagonal hM, Matrix.diagonal_apply_ne _
    (fun hc => hts ((configBasisIso M).injective hc).symm)]   -- (a) の `G` の対角性

open Classical in
/-- 人手 Step 4 が (a) として使う `G` の対角成分: `G_{ord(s),ord(s)} = (s(M_col)s(1))_ℂ`
（(a) の `G` は対角行列 `boundaryG_eq_diagonal` の対角成分）。 -/
theorem boundaryG_apply_configBasisIso_self (hM : M ≠ 0) (s : SpinConf M) :
    boundaryG M hM (configBasisIso M s) (configBasisIso M s)
      = (((s (lastSite M hM) : ℝ) * (s (firstSite M hM) : ℝ) : ℝ) : ℂ) := by
  rw [boundaryG_eq_diagonal hM, Matrix.diagonal_apply_eq, Equiv.symm_apply_apply]  -- (a) の `G` の対角性

/-! ## Step 3 (b) -/

/-- 人手 (b) の `σ^xe_1 = e_2`・`σ^xe_2 = e_1`。成分ごとに `mat_mult` の 2 項の和を書いて計算する。 -/
private theorem pauliX_mulVec_single_plus (b : Fin 2) :
    pauliX *ᵥ (Pi.single b (1 : ℂ)) = Pi.single (flipIdx b) 1 := by
  funext i
  rw [Matrix.mulVec, dotProduct, Fin.sum_univ_two]
  match b, i with
  | 0, 0 =>
    show (0 : ℂ) * 1 + 1 * 0 = 0
    rw [complex_zero_times_is_zero, complex_times_zero_is_zero, complex_numbers_form_a_field_add_zero]
  | 0, 1 =>
    show (1 : ℂ) * 1 + 0 * 0 = 1
    rw [complex_numbers_form_a_field_mul_one, complex_zero_times_is_zero, complex_numbers_form_a_field_add_zero]
  | 1, 0 =>
    show (0 : ℂ) * 0 + 1 * 1 = 1
    rw [complex_numbers_form_a_field_mul_one, complex_zero_times_is_zero, complex_numbers_form_a_field_add_comm,
      complex_numbers_form_a_field_add_zero]
  | 1, 1 =>
    show (1 : ℂ) * 0 + 0 * 1 = 0
    rw [complex_zero_times_is_zero, complex_times_zero_is_zero, complex_numbers_form_a_field_add_zero]

/-- `σ_m^x` は第 `m` 因子だけの基底ベクトルを入れ替える。 -/
private theorem sigmaX_mulVec_basisVec_kronecker (n : ℕ) (m : Fin (n + 1))
    (I : Conf (n + 1)) :
    sigmaX m *ᵥ basisVec I = basisVec (Function.update I m (flipIdx (I m))) := by
  calc
    sigmaX m *ᵥ basisVec I =
        siteProd (n + 1) (Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) m pauliX) *ᵥ
          vecKron (n + 1) (fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ)) := by
          rw [sigmaX, siteOp_apply, basisVec_eq_vecKron]
    _ = vecKron (n + 1) (fun k => Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) m pauliX k *ᵥ
          (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ)) :=
      kronecker_product_rule_mulVec n (Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) m pauliX)
        (fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ))
    _ = vecKron (n + 1) (fun k =>
          (Pi.single (Function.update I m (flipIdx (I m)) k) (1 : ℂ) : Fin 2 → ℂ)) := by
      congr 1
      funext k
      by_cases h : k = m
      · subst k
        simp only [Function.update_self]
        exact pauliX_mulVec_single_plus (I m)
      · rw [Function.update_of_ne h, Function.update_of_ne h]
        exact identity_matrix_mulVec _
    _ = basisVec (Function.update I m (flipIdx (I m))) := by
      rw [basisVec_eq_vecKron]

/-- `σ_1^x⋯σ_k^x` は第 `1,…,k` 因子を順に入れ替える。 -/
private theorem sigmaXPrefixProduct_mulVec_basisVec_kronecker (n : ℕ) :
    ∀ k, k ≤ n + 1 → ∀ I : Conf (n + 1),
      sigmaXPrefixProduct (n + 1) k *ᵥ basisVec I = basisVec (flipBelow k I)
  | 0, _, I => by
      rw [sigmaXPrefixProduct, identity_matrix_mulVec_tensorPow]
      exact congrArg basisVec (funext fun m => by simp [flipBelow])
  | k + 1, hk, I => by
      have hkM : k < n + 1 := by omega
      rw [sigmaXPrefixProduct, dif_pos hkM, mat_mult_associative_mulVec_tensorPow,
        sigmaX_mulVec_basisVec_kronecker n, sigmaXPrefixProduct_mulVec_basisVec_kronecker n k (by omega)]
      congr 1
      funext m
      simp only [flipBelow, Function.update_apply]
      rcases lt_trichotomy (m : ℕ) k with h | h | h
      · have hne : m ≠ ⟨k, hkM⟩ := fun hc => by rw [hc] at h; exact lt_irrefl _ h
        rw [if_pos h, if_neg hne, if_pos (by omega)]
      · have heq : m = ⟨k, hkM⟩ := Fin.ext h
        rw [if_neg (by omega), if_pos heq, if_pos (by omega), heq]
      · have hne : m ≠ ⟨k, hkM⟩ := fun hc => by rw [hc] at h; exact lt_irrefl _ h
        rw [if_neg (by omega), if_neg hne, if_neg (by omega)]

/-- `εf_I = f_{π(I)}` は各 `σ_m^x` の作用を積み上げて得る。 -/
private theorem epsilon_mulVec_basisVec_kronecker (n : ℕ) (I : Conf (n + 1)) :
    epsilon (n + 1) *ᵥ basisVec I = basisVec (flipConf I) := by
  calc
    epsilon (n + 1) *ᵥ basisVec I =
        sigmaXPrefixProduct (n + 1) (n + 1) *ᵥ basisVec I := rfl
    _ = basisVec (flipBelow (n + 1) I) :=
      sigmaXPrefixProduct_mulVec_basisVec_kronecker n (n + 1) le_rfl I
    _ = basisVec (flipConf I) := by
      congr 1
      funext m
      have hm : (m : ℕ) < n + 1 := m.isLt
      simp [flipBelow, flipConf, hm]

/-- 人手 (b) の理由の、`ι`（`+1 ↦ 1`, `-1 ↦ 2`）のもとで全成分の入れ替えが `s ↦ -s` になる段:
`π(ι(s)) = ι(-s)`。 -/
theorem configBasisIso_negSpinConf (s : SpinConf M) :
    configBasisIso M (negSpinConf s) = flipConf (configBasisIso M s) := by
  funext m
  rw [configBasisIso_apply, flipConf_apply, configBasisIso_apply]
  rcases (s m).2 with h | h
  · rw [idxOfSpin, idxOfSpin, if_neg (by rw [coe_negSpinConf_apply, h]; norm_num), if_pos h,
      flipIdx_zero]
  · rw [idxOfSpin, idxOfSpin, if_pos (by rw [coe_negSpinConf_apply, h, real_double_negation]),
      if_neg (by rw [h]; norm_num), flipIdx_one]

/-- **人手 Step 3 (b)**: `εf_{ι(s)} = f_{ι(-s)}`。 -/
theorem epsilon_mulVec_basisVec_configBasisIso (s : SpinConf M) :
    epsilon M *ᵥ basisVec (configBasisIso M s) = basisVec (configBasisIso M (negSpinConf s)) := by
  cases M with
  | zero =>
      calc epsilon 0 *ᵥ basisVec (configBasisIso 0 s)
          = basisVec (flipConf (configBasisIso 0 s)) := epsilon_mulVec_basisVec _
        _ = basisVec (configBasisIso 0 (negSpinConf s)) := by rw [configBasisIso_negSpinConf]
  | succ n =>
      calc epsilon (n + 1) *ᵥ basisVec (configBasisIso (n + 1) s)
          = basisVec (flipConf (configBasisIso (n + 1) s)) :=
            epsilon_mulVec_basisVec_kronecker n _
        _ = basisVec (configBasisIso (n + 1) (negSpinConf s)) := by
            rw [configBasisIso_negSpinConf]

open Classical in
/-- **人手 Step 3 (b) の 3 行**: `ε_{ord(s'),ord(s)} = (εf_{ι(s)})_{ord(s')} = (f_{ι(-s)})_{ord(s')} = δ_{-s=s'}`。

1 行目は (P5) の列の読み取り、2 行目は (b)（`epsilon_mulVec_basisVec_configBasisIso`）、3 行目は (P5)。 -/
theorem epsilon_apply_configBasisIso_col (s s' : SpinConf M) :
    epsilon M (configBasisIso M s') (configBasisIso M s) = if negSpinConf s = s' then 1 else 0 :=
  calc epsilon M (configBasisIso M s') (configBasisIso M s)
      = (epsilon M *ᵥ basisVec (configBasisIso M s)) (configBasisIso M s') :=
        (mulVec_basisVec_configBasisIso_apply _ s s').symm         -- 人手 1: (P5) の列の読み取り
    _ = basisVec (configBasisIso M (negSpinConf s)) (configBasisIso M s') := by
        rw [epsilon_mulVec_basisVec_configBasisIso]                -- 人手 2: (b)
    _ = if negSpinConf s = s' then 1 else 0 :=
        basisVec_configBasisIso_apply _ _                          -- 人手 3: (P5)

/-- 人手 `trace_of_epsilon_V_plus` Step 4 の 3 行目の根拠「準備の `-s` の定義により `(-(-s))(m) = -(-s(m)) = s(m)`」:
`-(-s) = s`。人手はここで主張 `negated_row_configuration_is_involutive` を引かずにその場で計算するので、その具体版
`negSpinConf_negSpinConf` を使わず、同じ計算を `def_negated_row_configuration` を 2 回と `real_double_negation` で書く。 -/
theorem negSpinConf_twice (s : SpinConf M) : negSpinConf (negSpinConf s) = s := by
  funext m
  apply Subtype.ext
  calc ((negSpinConf (negSpinConf s) m : SpinVal) : ℝ)
      = -((negSpinConf s m : SpinVal) : ℝ) := coe_negSpinConf_apply _ m   -- `def_negated_row_configuration`（`s → -s`）
    _ = -(-((s m : SpinVal) : ℝ)) := by rw [coe_negSpinConf_apply]       -- `def_negated_row_configuration`（`s → s`）
    _ = ((s m : SpinVal) : ℝ) := real_double_negation _                  -- `real_double_negation`（`a → s(m)`）

/-- 人手 `negated_row_configuration_is_involutive`: `-(-s) = s`。
人手の 3 行の鎖を `calc` の 3 段にした（`def_negated_row_configuration` を `s → -s`・`s → s` で 2 回、`real_double_negation`）。
人手も Lean も `s(m) ∈ {-1,1} ⊂ ℝ`（Lean の `SpinVal` は ℝ の部分型）で計算するので、鎖は値を ℝ へ埋め込んで書く。
写像の等号（すべての `m` で値が等しい）は `funext`・`Subtype.ext` である。 -/
theorem negSpinConf_negSpinConf (s : SpinConf M) : negSpinConf (negSpinConf s) = s := by
  funext m
  apply Subtype.ext
  calc ((negSpinConf (negSpinConf s) m : SpinVal) : ℝ)
      = -((negSpinConf s m : SpinVal) : ℝ) := coe_negSpinConf_apply _ m   -- `def_negated_row_configuration`（`s → -s`）
    _ = -(-((s m : SpinVal) : ℝ)) := by rw [coe_negSpinConf_apply]       -- `def_negated_row_configuration`（`s → s`）
    _ = ((s m : SpinVal) : ℝ) := real_double_negation _                  -- `real_double_negation`（`a → s(m)`）

/-- 人手 Step 4 が (b) として使う非対角成分: `t ≠ -s` なら `ε_{ord(s),ord(t)} = δ_{-t=s} = 0_ℂ`
（(b) の 3 行 `epsilon_apply_configBasisIso_col` を `s → t`、`s' → s` で。`-t = s` なら `t = -(-t) = -s`）。 -/
theorem epsilon_apply_configBasisIso_of_ne (s : SpinConf M) :
    ∀ t : SpinConf M, t ≠ negSpinConf s → epsilon M (configBasisIso M s) (configBasisIso M t) = 0 := by
  intro t ht
  rw [epsilon_apply_configBasisIso_col, if_neg (fun hc => ht (by rw [← hc, negSpinConf_twice]))]

/-- 人手 Step 4 の 3 行目「(b) の `δ_{-(-s)=s} = 1_ℂ`」: `ε_{ord(s),ord(-s)} = 1_ℂ`
（(b) の 3 行 `epsilon_apply_configBasisIso_col` を `s → -s`、`s' → s` で）。 -/
theorem epsilon_apply_configBasisIso_neg_self (s : SpinConf M) :
    epsilon M (configBasisIso M s) (configBasisIso M (negSpinConf s)) = 1 := by
  rw [epsilon_apply_configBasisIso_col, if_pos (negSpinConf_twice s)]

/-! ## Step 3 (c) -/

/-- 人手 (c) の `∑_{m=1}^{M_col} s(m)s(m) = M_col`。 -/
theorem sum_spin_mul_self (s : SpinConf M) : ∑ m : Fin M, (s m : ℝ) * (s m : ℝ) = M := by
  have h : ∀ m : Fin M, (s m : ℝ) * (s m : ℝ) = 1 := fun m => by
    rcases (s m).2 with h | h <;> rw [h] <;> norm_num1
  rw [Finset.sum_congr rfl fun m _ => h m]
  cases M with
  | zero => exact Nat.cast_zero.symm                       -- 本文の範囲外（空の和）
  | succ r => rw [finite_sum_of_constant_real_number_succ r 1, mul_one]

/-- **人手 Step 3 (c) の一つ目の特別な場合**: `(V_2)_{ord(s),ord(s)} = (exp(K_2M_col))_ℂ`。 -/
theorem V2_apply_configBasisIso_self (K2 : ℝ) (s : SpinConf M) :
    V2 M K2 (configBasisIso M s) (configBasisIso M s) = ((Real.exp (K2 * M) : ℝ) : ℂ) :=
  calc V2 M K2 (configBasisIso M s) (configBasisIso M s)
      = ((Real.exp (K2 * ∑ m : Fin M, (s m : ℝ) * (s m : ℝ)) : ℝ) : ℂ) :=
        V2_apply_configBasisIso K2 s s                             -- `def_transfer_matrix`
    _ = ((Real.exp (K2 * M) : ℝ) : ℂ) := by rw [sum_spin_mul_self]  -- `s(m)s(m) = 1` を足す

/-- 人手 (c) の `(-s(m))s(m) = -1` を `m = 1, …, M_col` について足した `∑_{m=1}^{M_col}(-s(m))s(m) = -M_col`。 -/
theorem sum_negSpin_mul_self (s : SpinConf M) :
    ∑ m : Fin M, (negSpinConf s m : ℝ) * (s m : ℝ) = -(M : ℝ) := by
  have h : ∀ m : Fin M, (negSpinConf s m : ℝ) * (s m : ℝ) = -1 := fun m => by
    rw [coe_negSpinConf_apply]
    rcases (s m).2 with h | h <;> rw [h] <;> norm_num1
  rw [Finset.sum_congr rfl fun m _ => h m]
  cases M with
  | zero => rw [Fin.sum_univ_zero]; norm_num1              -- 本文の範囲外（空の和）
  | succ r => rw [finite_sum_of_constant_real_number_succ r (-1), real_times_negation_is_negation_of_product, mul_one]

/-- **人手 Step 3 (c) の二つ目の特別な場合**: `(V_2)_{ord(-s),ord(s)} = (exp(-K_2M_col))_ℂ`。

人手の `-K_2M_col` は `-(K_2M_col)` と読む（`K_2(-M_col) = -(K_2M_col)` の段を 3 段目に置く）。 -/
theorem V2_apply_configBasisIso_neg_self (K2 : ℝ) (s : SpinConf M) :
    V2 M K2 (configBasisIso M (negSpinConf s)) (configBasisIso M s)
      = ((Real.exp (-(K2 * M)) : ℝ) : ℂ) :=
  calc V2 M K2 (configBasisIso M (negSpinConf s)) (configBasisIso M s)
      = ((Real.exp (K2 * ∑ m : Fin M, (negSpinConf s m : ℝ) * (s m : ℝ)) : ℝ) : ℂ) :=
        V2_apply_configBasisIso K2 (negSpinConf s) s               -- `def_transfer_matrix`
    _ = ((Real.exp (K2 * -(M : ℝ)) : ℝ) : ℂ) := by rw [sum_negSpin_mul_self]  -- `(-s(m))s(m) = -1` を足す
    _ = ((Real.exp (-(K2 * M)) : ℝ) : ℂ) := by
        rw [real_times_negation_is_negation_of_product]            -- `real_times_negation_is_negation_of_product`（`x → K_2`、`t → M_col`）

end Ising2D
