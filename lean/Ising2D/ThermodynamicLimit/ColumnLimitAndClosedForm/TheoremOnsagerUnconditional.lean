/-
# Onsager の厳密解から章 014–017 由来の仮定を落とし、分配関数を具体的なものにした版

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`closing_010_theorem_onsager_exact_solution`、ラベル **`onsager_exact_solution`**）

挟み撃ち `Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M` を仮定に取らずに示すため、本ファイルは、`Ising2D.CheckFermi`（章 016）を
`Ising2D.checkFermiOf`（`ClaimCheckFermiFromDiagonalizationAndExponentialForm.lean`）で構成し、`V^{(+)}` の固有値は
`eigenvalues_of_V_plus` の具体版 `Ising2D.VPlus_mul_Qproj_checkFermiSetupOf`・`Ising2D.checkBigLambda_le_checkBigLambda_univ_concrete` から引いて、具体的な `W` について
`c_+(M) = Λ^{(1/2)}_M`（`c_plus_eq_LambdaM_half_physical`。人手 `c_plus_equals_Lambda_half_integer` の準備・Step 0〜3 を
補題ごとに述べる）と挟み撃ち（`rayleighSup_sandwich_LambdaM_physical`）を示して、仮定を一つも取らない版
（`Ising2D.onsager_exact_solution_unconditional`）を立てる。

## 消えた仮定

| もとの仮定 | 何で埋めたか |
| --- | --- |
| `F : CheckFermi M`（`ψ̌` と `Q̌_ε`） | `Ising2D.checkFermiOf`（場は `def_check_fermi` の `ψ̌`） |
| `D.hV`（`V^{(+)} Q̌_ε = Λ̌_ε Q̌_ε`）と `Λ̌_ε ≤ Λ̌_max` | `eigenvalues_of_V_plus` (1)(2) の具体版 `Ising2D.VPlus_mul_Qproj_checkFermiSetupOf`・`Ising2D.checkBigLambda_le_checkBigLambda_univ_concrete`（`Q̌_ε` は `checkFermiOf_Qproj_eq` で運ぶ） |
| `Λ̌_max = Λ^{(1/2)}_M` | `checkBigLambda_univ_eq_LambdaM` で、章 017 の最大固有値の表示を章 012 の代表点の和へ直す |
| `hdual`（双対関係 `c_2 s_2^* = c_2^*`） | `IsingParam.K2star := Kstar K2`（人手 `def_second_dual_coupling_constant`）とし、`IsingParam.c2_mul_s2star_eq_c2star`（人手 `duality_c2_star_eq_s2_star_c2`、`EigenvalueProblem/ReductionToATheta/ClaimDualityC2StarEqS2StarC2.lean`）で証明 |
| `htr`（`tr(εV^{(+)}) > 0`）と `hM`（`M ≠ 0`） | `max_eigenvector_in_even_sector` (4) の具体版 `Ising2D.max_eigenvector_in_even_sector`（`EigenvalueProblem/EigenvectorOfMaxEigenvalue/TheoremMaxEigenvectorInEvenSector.lean`）を、本文の `c_plus_equals_Lambda_half_integer` Step 2 が引く形で `exists_even_unit_real_max_eigenvector` が引く。`M ≠ 0` は `2 ≤ M` から出す |
| `hWpos`（具体的な `W` の成分が正） | Step 2 の `c_le_twice_c_plus_physical` が人手 `W_real_has_positive_entries`（`Ising2D.W_real_has_positive_entries`）を引く |
| `hWcomm`（`ε` と具体的な `W` の可換性） | Step 2 の `c_le_twice_c_plus_physical` が引く `W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice` が、`epsilon_real_commutes_with_W_real` を通して可換性を使う（複素行列の `εW = Wε` は人手 `epsilon_commutes_with_W` の具体版 `Ising2D.epsilon_commute_physicalSymTransferC`） |
| `bridge`（章 011 の実行列 `W` と `V^{(+)}` の橋渡し）と `hW`（`bridge.W` が具体的な `W` であること） | 要らない。`c_plus_eq_LambdaM_half_physical` は具体的な `W`（`physicalSymTransferR`）と `V^{(+)}`（`VPlus`）について Step 0〜3 を直接述べる |

## 残った仮定

無い。`Ising2D.onsager_exact_solution_unconditional` の入力は結合定数の組 `P : IsingParam`
（`K_1, K_2` と `K_1 > 0`、`K_2 > 0`）だけである。

## 分配関数と `c(M)` は具体的なもの

`Z` は具体的な分配関数 `Ising2D.partitionFunction N_row M K_1 K_2`（人手 `def_partition_function_2d_ising`）、
`c(M)` は具体的な対称化転送行列 `W = V_1^{1/2} V_2 V_1^{1/2}` の Rayleigh 上限
`physicalRayleighSup M K_1 K_2`（人手 `def_rayleigh_sup`。中身は `rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K_1 K_2)`）である。
`N_row ≥ 1` での挟み撃ち `c(M)^{N_row} ≤ Z ≤ 2^M c(M)^{N_row}` は、章 011 の
`Ising2D.partition_function_sandwich_physical`（`ThermodynamicLimit/RowLimitAndMaxEigenvalue/PhysicalPartitionFunctionSandwich.lean`）が与える。
Step 1 で `log c(M)` を定めるための `c(M) > 0` は、人手 `limit_of_log_Z_in_N_row` と同じく `def_rayleigh_sup` から
（`W` の正定値性と `rayleighSup_pos` で）出す（`onsager_limit_in_N_row_physical`）。挟み撃ち `Λ ≤ c(M)` からは出さない。
`c_+(M)` を経る挟み撃ち `Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M` が引く `c_+(M) = Λ^{(1/2)}_M`（`c_plus_eq_LambdaM_half_physical`）も、
同じ具体的な `W` について述べる。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalPartitionFunctionSandwich
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimPhysicalWHasPositiveEntries
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonCommutesWithW
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusDataFromEigenvaluesOfVPlus
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlusConcrete
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.TheoremMaxEigenvalueSimple
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimTraceEpsilonVPlusClosedForm
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerExactSolution
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalLimitInNRow
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimWEqVPlusOnEvenSector
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonRealFixedVectorIffInclusionInEvenEigenvectors
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimColVecEqQprojMulOfZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimSumOverBinaryWordsEntrywise
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimRealInclusionPreservesSumOverBinaryWords
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimOpenChainSpinSums
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne

namespace Ising2D

open Matrix Filter
open scoped Topology

variable {M : ℕ}

/-- 一列行列として読む複素ベクトルの `scalar_multiple_by_one`。 -/
private theorem one_smul_confVec_from_matrix_for_half_integer_product {N : ℕ} (v : Conf N → ℂ) : (1 : ℂ) • v = v := by
  let e := Fintype.equivFin (Conf N)
  let vν : Matrix (Fin (Fintype.card (Conf N))) (Fin 1) ℂ :=
    vecToColumn (fun j => v (e.symm j))
  funext i
  have hi := congrArg (fun B : Matrix (Fin (Fintype.card (Conf N))) (Fin 1) ℂ => B (e i) 0)
    (matrix_one_smul vν)
  simpa only [vν, vecToColumn, Matrix.smul_apply, Pi.smul_apply,
    Equiv.symm_apply_apply] using hi

/-! ## `c_+(M) = Λ^{(1/2)}_M` -/

/-- 成分が実数の埋め込みである複素行列 `A`（`A_{kl} = (R_{kl})_ℂ`）について `A \bar v = \overline{A v}`。
人手 `c_plus_equals_Lambda_half_integer` Step 2 の `(W\bar q)_k = \overline{(Wq)_k}` の鎖（`complex_conjugate_of_real_inclusion`・
`complex_conjugate_of_product`・`complex_conjugate_of_sum`）を、`W`（`def_W_real`）と `ε`（`def_epsilon_real`）に共通の形で書いたもの。 -/
theorem mulVec_star_of_real_entries {n : Type*} [Fintype n] (A : Matrix n n ℂ) (R : Matrix n n ℝ)
    (hA : ∀ k l, ((R k l : ℝ) : ℂ) = A k l) (v : n → ℂ) :
    A *ᵥ star v = star (A *ᵥ v) := by
  funext k
  calc (A *ᵥ star v) k
      = ∑ l, A k l * star (v l) := rfl
    _ = ∑ l, star (A k l) * star (v l) := Finset.sum_congr rfl fun l _ => by
        rw [← hA k l, complex_conjugate_of_real_inclusion]
                                      -- `A_{kl} = (R_{kl})_ℂ` と `complex_conjugate_of_real_inclusion`
    _ = ∑ l, star (A k l * v l) :=
        Finset.sum_congr rfl fun l _ => (complex_conjugate_of_product_eq _ _).symm
                                      -- `complex_conjugate_of_product` を右辺から左辺へ
    _ = star (∑ l, A k l * v l) := (star_finset_sum_of_complex _ _).symm
                                      -- `complex_conjugate_of_sum` を右辺から左辺へ
    _ = star (A *ᵥ v) k := rfl

/-- 実数倍の共役: `\overline{(c)_ℂ v} = (c)_ℂ \bar v`（`complex_conjugate_of_product` と
`complex_conjugate_of_real_inclusion` を各成分へ）。 -/
theorem star_ofReal_smul {n : Type*} (c : ℝ) (v : n → ℂ) :
    star ((c : ℂ) • v) = (c : ℂ) • star v := by
  funext k
  show star ((c : ℂ) * v k) = (c : ℂ) * star (v k)
  rw [complex_conjugate_of_product_eq, complex_conjugate_of_real_inclusion]

/-- `ι(c x) = (c)_ℂ ι(x)`（`def_real_vector_inclusion` と `real_inclusion_preserves_product` を各成分へ）。 -/
theorem cvec_smul {n : Type*} (c : ℝ) (x : n → ℝ) : cvec (c • x) = (c : ℂ) • cvec x := by
  funext k
  show ((c * x k : ℝ) : ℂ) = (c : ℂ) * ((x k : ℝ) : ℂ)
  exact (real_inclusion_mul c (x k)).symm

/-- 共役で変わらない複素ベクトルは実ベクトルの `ι` である（`\bar w = w` なら `w_k` の虚部は `0`）。 -/
theorem exists_cvec_eq_of_star_eq_self {n : Type*} {w : n → ℂ} (hw : star w = w) :
    ∃ v : n → ℝ, cvec v = w := by
  refine ⟨fun k => (w k).re, funext fun k => ?_⟩
  have hk : star (w k) = w k := congrFun hw k
  have him : (w k).im = 0 := by
    have := congrArg Complex.im hk
    rw [Complex.star_def, Complex.conj_im] at this
    linarith
  exact Complex.ext (by simp [cvec]) (by simp [cvec, him])

/-- **人手 `c_plus_equals_Lambda_half_integer` の準備 2**: `(x^⊤W_ℝx)_ℂ = u^*Wu`（`u = ι^n(x)`）。
`W_ℝ` の成分は `def_W_real` の `((W_ℝ)_{kl})_ℂ = W_{kl}`（`ofReal_physicalSymTransferR_apply`）。
`x^⊤W_ℝx` は **`def_real_bilinear_value`** の具体版 `realBilinearValue` の `n → 2^{M_col}` の値で、その前提を
`card_conf_is_at_least_one M`（`power_of_two_in_integers_is_at_least_one`。人手の準備 1）で満たす。 -/
theorem ofReal_quad_physicalSymTransferR (P : IsingParam) (x : Conf M → ℝ) :
    ((realBilinearValue (card_conf_is_at_least_one M) x (physicalSymTransferR M P.K1 P.K2) x : ℝ) : ℂ)
      = star (cvec x) ⬝ᵥ (physicalSymTransferC M P.K1 P.K2 *ᵥ cvec x) := by
  unfold realBilinearValue                                                        -- `def_real_bilinear_value`（`realBilinearValue` の定義を開く）
  have hmap : (physicalSymTransferR M P.K1 P.K2).map (fun r : ℝ => (r : ℂ))
      = physicalSymTransferC M P.K1 P.K2 := by
    ext k l
    rw [Matrix.map_apply]
    exact ofReal_physicalSymTransferR_apply P.K1 P.K2_pos k l
  rw [star_cvec, ← hmap, cvec_mulVec, cvec_dotProduct]

/-- **人手 `c_plus_equals_Lambda_half_integer` の Step 0**: `u ∈ 𝓕^{(+)}` なら `Wu = V^{(+)}u`
（`W_mulVec_eq_VPlus_mulVec_of_even`。`V^{(+)}` を `def_V_plus` の `VPlus` の形へ）。 -/
theorem physicalSymTransferC_mulVec_eq_VPlus_mulVec (P : IsingParam) (hM2 : 2 ≤ M)
    {u : Conf M → ℂ} (hu : epsilon M *ᵥ u = u) :
    physicalSymTransferC M P.K1 P.K2 *ᵥ u
      = VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) *ᵥ u := by
  rw [W_mulVec_eq_VPlus_mulVec_of_even P.K1 hM2 P.K2_pos hu, VPlusOfTransfer_eq_VPlus P.K2_pos]
  rfl

/-- 本文にブロックの無い補助: 数ベクトル `v ∈ ℂ^{2^N}`（Lean の `Conf N → ℂ`）を番号 `ν^{-1}`（`σ`）で読んだ `Fin n` 行 1 列の行列
（`numberedColumn` の数ベクトルの版）。 -/
def numberedVector {N n : ℕ} (σ : Fin n → Conf N) (v : Conf N → ℂ) : Matrix (Fin n) (Fin 1) ℂ :=
  Matrix.of fun i _ => v (σ i)

private theorem numberedVector_zero {N n : ℕ} (σ : Fin n → Conf N) :
    numberedVector σ (0 : Conf N → ℂ) = 0 :=
  Matrix.ext fun _ _ => rfl

private theorem numberedVector_add {N n : ℕ} (σ : Fin n → Conf N)
    (v w : Conf N → ℂ) :
    numberedVector σ (v + w) = numberedVector σ v + numberedVector σ w :=
  Matrix.ext fun i k => by
    calc
      numberedVector σ (v + w) i k = v (σ i) + w (σ i) := rfl
      _ = numberedVector σ v i k + numberedVector σ w i k := rfl
      _ = (numberedVector σ v + numberedVector σ w) i k :=
        (matrix_sum_apply _ _ i k).symm

/-- `{0,1}^{r+1}` の上の複素数の和 `binaryWordComplexSum` は、語の上の `Finset.sum` に等しい（Lean だけの読み替え。人手の証明の行ではない。
`binaryWordMatrixSum_eq_sum` の複素数の版）。 -/
theorem binaryWordComplexSum_eq_sum :
    ∀ (r : ℕ) (z : (Fin (r + 1) → Fin 2) → ℂ), binaryWordComplexSum r z = ∑ ε, z ε
  | 0, z => by
    rw [binaryWordComplexSum_zero, complex_numbers_form_a_field_add_comm,
      ← Fin.sum_univ_two (fun e => z (fun _ => e))]
    exact Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)).symm _ _ (fun _ => rfl)
  | r + 1, z => by
    rw [binaryWordComplexSum_succ, binaryWordComplexSum_eq_sum r]
    calc ∑ ε' : Fin (r + 1) → Fin 2,
          (z (Fin.snoc (α := fun _ => Fin 2) ε' 1) + z (Fin.snoc (α := fun _ => Fin 2) ε' 0))
        = ∑ ε' : Fin (r + 1) → Fin 2, ∑ e : Fin 2, z (Fin.snoc (α := fun _ => Fin 2) ε' e) := by
          refine Finset.sum_congr rfl (fun ε' _ => ?_)
          rw [Fin.sum_univ_two, complex_numbers_form_a_field_add_comm]
      _ = ∑ p : (Fin (r + 1) → Fin 2) × Fin 2, z (Fin.snoc (α := fun _ => Fin 2) p.1 p.2) :=
          (Fintype.sum_prod_type (fun p : (Fin (r + 1) → Fin 2) × Fin 2 =>
            z (Fin.snoc (α := fun _ => Fin 2) p.1 p.2))).symm
      _ = ∑ ε : Fin (r + 2) → Fin 2, z ε :=
          Fintype.sum_equiv ((Equiv.prodComm _ _).trans (Fin.snocEquiv (fun _ => Fin 2))) _ _ (fun _ => rfl)

/-- 本文にブロックの無い補助（運ぶ段）: 語の上の数ベクトルの和を番号で読むと、一列行列の二進語の和になる。 -/
theorem numberedVector_sum {N n r : ℕ} (σ : Fin n → Conf N)
    (v : (Fin (r + 1) → Fin 2) → Conf N → ℂ) :
    numberedVector σ (∑ ε, v ε) =
      binaryWordMatrixSum r (fun ε => numberedVector σ (v ε)) := by
  have hsum (s : Finset (Fin (r + 1) → Fin 2)) :
      numberedVector σ (s.sum v) = s.sum (fun ε => numberedVector σ (v ε)) := by
    induction s using Finset.induction_on with
    | empty =>
        simpa only [Finset.sum_empty] using numberedVector_zero σ
    | @insert ε s hε ih =>
        simp only [Finset.sum_insert hε, numberedVector_add, ih]
  calc
    numberedVector σ (∑ ε, v ε)
        = ∑ ε, numberedVector σ (v ε) := hsum Finset.univ
    _ = binaryWordMatrixSum r (fun ε => numberedVector σ (v ε)) :=
        (binaryWordMatrixSum_eq_sum r _).symm

/-- 人手 `c_plus_equals_Lambda_half_integer` Step 1 の「`sum_over_binary_words_entrywise` より `u_k = Σ_ε (w_ε)_k`、
`(V^{(+)}u)_k = Σ_ε (Λ̌_ε)_ℂ (w_ε)_k`」の段: 語 `ε ∈ {0,1}^{M̌}` で添字付けた数ベクトルの和の第 `I` 成分は、成分の和である。
数ベクトルを番号で読んだ `Fin n` 行 1 列の行列にし（`numberedVector`）、語の上の `Finset.sum` を `binaryWordMatrixSum` へ付け替えて
（`numberedVector_sum`・`binaryWordMatrixSum_eq_sum`。運ぶ段）、具体版 `binaryWordMatrixSum_apply`（`m → 2^{M_col}`、`n → 1`、`k → 1`）を引く。 -/
theorem sum_binaryWords_vector_apply {N r : ℕ} (v : (Fin (r + 1) → Fin 2) → Conf N → ℂ) (I : Conf N) :
    (∑ ε, v ε) I = ∑ ε, v ε I := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering N
  obtain ⟨i, hi⟩ := hord I
  have hσI : σ i = I := kronecker_numbering_injective _ _ (by rw [hσ, hi])
  rw [← hσI]
  calc (∑ ε, v ε) (σ i)
      = numberedVector σ (∑ ε, v ε) i 0 := rfl
    _ = binaryWordMatrixSum r (fun ε => numberedVector σ (v ε)) i 0 := by
        rw [numberedVector_sum, binaryWordMatrixSum_eq_sum]
                                      -- 運ぶ段（人手の行は無い）: 番号で読み、同じ和の二つの表し方を付け替える
    _ = binaryWordComplexSum r (fun ε => numberedVector σ (v ε) i 0) := binaryWordMatrixSum_apply r _ i 0
                                      -- `sum_over_binary_words_entrywise`
    _ = ∑ ε, v ε (σ i) := binaryWordComplexSum_eq_sum r _
                                      -- 運ぶ段（人手の行は無い）: 同じ和の二つの表し方を付け替える

/-- `sum_binaryWords_vector_apply` を、Lean の `Qproj` の添字（`𝓜̌` の部分集合 `T`）の上の和で述べたもの。
語から部分集合への全単射 `CheckFermi.wordFinset` で添字を付け替える（運ぶ段。人手の行は無い）。 -/
theorem sum_finsets_vector_apply {N r : ℕ} (v : Finset (Fin (r + 1)) → Conf N → ℂ) (I : Conf N) :
    (∑ T, v T) I = ∑ T, v T I :=
  calc (∑ T, v T) I
      = (∑ ε : Fin (r + 1) → Fin 2, v (CheckFermi.wordFinset ε)) I := by
        rw [Fintype.sum_bijective _ CheckFermi.wordFinset_bijective (fun ε => v (CheckFermi.wordFinset ε)) v (fun _ => rfl)]
    _ = ∑ ε : Fin (r + 1) → Fin 2, v (CheckFermi.wordFinset ε) I := sum_binaryWords_vector_apply _ I
    _ = ∑ T, v T I := Fintype.sum_bijective _ CheckFermi.wordFinset_bijective _ _ (fun _ => rfl)

private def constantColumnsForWordSum {M : ℕ} (v : Conf M → ℂ) : TensorPow M :=
  fun i _ => v i

private theorem productColumnForWordSum {M : ℕ} (A : TensorPow M) (v : Conf M → ℂ)
    (i : Conf M) :
    (A * constantColumnsForWordSum v) i default = (A *ᵥ v) i := by
  simp [Matrix.mul_apply, Matrix.mulVec, constantColumnsForWordSum, dotProduct]

private theorem binaryWordTensorPow_sum_apply {M : ℕ} (r : ℕ)
    (X : (Fin (r + 1) → Fin 2) → TensorPow M) (i j : Conf M) :
    (∑ ε, X ε) i j = ∑ ε, X ε i j := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨p, hp⟩ := hord i
  obtain ⟨q, hq⟩ := hord j
  have hσi : σ p = i := kronecker_numbering_injective _ _ (by rw [hσ, hp])
  have hσj : σ q = j := kronecker_numbering_injective _ _ (by rw [hσ, hq])
  rw [← hσi, ← hσj]
  calc
    (∑ ε, X ε) (σ p) (σ q)
        = binaryWordMatrixSum_tensorPow r X (σ p) (σ q) := by
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
    _ = numberedMatrix σ (binaryWordMatrixSum_tensorPow r X) p q := rfl
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε)) p q := by
          rw [numberedMatrix_binaryWordMatrixSum]
    _ = binaryWordComplexSum r (fun ε => numberedMatrix σ (X ε) p q) :=
          binaryWordMatrixSum_apply r _ p q
    _ = ∑ ε, X ε (σ p) (σ q) := binaryWordComplexSum_eq_sum r _

/-- 二進語の行列和を、本文の左因子への分配律で右から掛ける。 -/
private theorem binaryWordMatrixSum_mul_tensorPow_for_cplus {M : ℕ} (r : ℕ)
    (X : (Fin (r + 1) → Fin 2) → TensorPow M) (C : TensorPow M) :
    binaryWordMatrixSum_tensorPow r X * C =
      binaryWordMatrixSum_tensorPow r (fun ε => X ε * C) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  calc
    numberedMatrix σ (binaryWordMatrixSum_tensorPow r X * C) =
        binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε)) * numberedMatrix σ C := by
          rw [numberedMatrix_mul hord hσ, numberedMatrix_binaryWordMatrixSum]
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε) * numberedMatrix σ C) :=
      binaryWordMatrixSum_mul r _ _
    _ = numberedMatrix σ (binaryWordMatrixSum_tensorPow r (fun ε => X ε * C)) := by
      rw [numberedMatrix_binaryWordMatrixSum]
      simp only [numberedMatrix_mul hord hσ]

/-- 数ベクトルを一列行列として、本文の左因子への分配律を当てる。 -/
private theorem binaryWordMatrixSum_mulVec_for_cplus {M : ℕ} (r : ℕ)
    (X : (Fin (r + 1) → Fin 2) → TensorPow M) (v : Conf M → ℂ) :
    (binaryWordMatrixSum_tensorPow r X) *ᵥ v = ∑ ε, X ε *ᵥ v := by
  have h := binaryWordMatrixSum_mul_tensorPow_for_cplus r X (constantColumnsForWordSum v)
  funext i
  calc
    (binaryWordMatrixSum_tensorPow r X *ᵥ v) i =
        (binaryWordMatrixSum_tensorPow r X * constantColumnsForWordSum v) i default :=
      (productColumnForWordSum _ v i).symm
    _ = (binaryWordMatrixSum_tensorPow r
          (fun ε => X ε * constantColumnsForWordSum v)) i default :=
      congrArg (fun A : TensorPow M => A i default) h
    _ = ∑ ε, (X ε * constantColumnsForWordSum v) i default := by
      rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordTensorPow_sum_apply r]
    _ = ∑ ε, (X ε *ᵥ v) i :=
      Finset.sum_congr rfl fun ε _ => productColumnForWordSum (X ε) v i
    _ = (∑ ε, X ε *ᵥ v) i :=
      (sum_binaryWords_vector_apply (fun ε => X ε *ᵥ v) i).symm

/-- 二進語で添字付けた数ベクトルを全列が同じ行列へ写し、任意の一列に右因子への分配律を当てる。 -/
private theorem mul_binaryWordVectorSum_tensorPow {M : ℕ} (r : ℕ)
    (A : TensorPow M) (v : (Fin (r + 1) → Fin 2) → Conf M → ℂ) :
    A *ᵥ (∑ ε, v ε) = ∑ ε, A *ᵥ v ε := by
  have hcolumns : binaryWordMatrixSum_tensorPow r
      (fun ε => constantColumnsForWordSum (v ε)) =
      constantColumnsForWordSum (∑ ε, v ε) := by
    ext i j
    calc
      (binaryWordMatrixSum_tensorPow r
          (fun ε => constantColumnsForWordSum (v ε))) i j
          = ∑ ε, v ε i := by
              rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordTensorPow_sum_apply r]
              rfl
      _ = (∑ ε, v ε) i := (sum_binaryWords_vector_apply v i).symm
      _ = constantColumnsForWordSum (∑ ε, v ε) i j := rfl
  have h := mul_binaryWordMatrixSum_tensorPow r A
    (fun ε => constantColumnsForWordSum (v ε))
  funext i
  calc
    (A *ᵥ (∑ ε, v ε)) i =
        (A * constantColumnsForWordSum (∑ ε, v ε)) i default :=
      (productColumnForWordSum A (∑ ε, v ε) i).symm
    _ = (A * binaryWordMatrixSum_tensorPow r
          (fun ε => constantColumnsForWordSum (v ε))) i default := by rw [hcolumns]
    _ = (binaryWordMatrixSum_tensorPow r
          (fun ε => A * constantColumnsForWordSum (v ε))) i default :=
      congrArg (fun B : TensorPow M => B i default) h
    _ = ∑ ε, (A * constantColumnsForWordSum (v ε)) i default := by
      rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordTensorPow_sum_apply r]
    _ = ∑ ε, (A *ᵥ v ε) i :=
      Finset.sum_congr rfl fun ε _ => productColumnForWordSum A (v ε) i
    _ = (∑ ε, A *ᵥ v ε) i :=
      (sum_binaryWords_vector_apply (fun ε => A *ᵥ v ε) i).symm

/-- 本文にブロックの無い補助（二進語と `Finset (Fin (r + 1))` の添字の付け替え）: 二つの添字の集合の元に同じ番号を付け、
実数の和をどちらも番号の上の和として読む（`finset_sum_real_eq_finite_sum_over_numbering`）。 -/
private theorem finset_sum_real_over_words_eq_sum_over_finsets (r : ℕ) (f : Finset (Fin (r + 1)) → ℝ) :
    ∑ ε : Fin (r + 1) → Fin 2, f (CheckFermi.wordFinset ε) = ∑ T, f T := by
  have e := (Fintype.equivFin (Fin (r + 1) → Fin 2)).symm
  exact (finset_sum_real_eq_finite_sum_over_numbering e e.bijective (fun ε => f (CheckFermi.wordFinset ε))).trans
    (finset_sum_real_eq_finite_sum_over_numbering (fun k => CheckFermi.wordFinset (e k))
      (CheckFermi.wordFinset_bijective.comp e.bijective) f).symm

/-- **人手 `c_plus_equals_Lambda_half_integer` の Step 1**: `x ∈ ℝ^{2^{M_col}}`, `ε_ℝx = x`, `‖x‖ = 1` なら
`x^⊤W_ℝx ≤ Λ̌_max`（`x^⊤W_ℝx` は `def_real_bilinear_value` の具体版 `realBilinearValue`。前提は人手の準備 1 の `card_conf_is_at_least_one`）。 -/
theorem quad_physicalSymTransferR_le_lamMax (P : IsingParam) {r : ℕ} (hM2 : 2 ≤ r + 1)
    {x : Conf (r + 1) → ℝ} (hx : epsilonR (r + 1) *ᵥ x = x) (hn : vecNormSq x = 1) :
    realBilinearValue (card_conf_is_at_least_one (r + 1)) x (physicalSymTransferR (r + 1) P.K1 P.K2) x
      ≤ checkBigLambda (checkFermiSetupOf P (Nat.succ_ne_zero r))
          (fun i => gammaTilde P (r + 1) i.1) (Real.sinh (2 * P.K2)) Finset.univ := by
  unfold realBilinearValue                                                        -- `def_real_bilinear_value`（`realBilinearValue` の定義を開く）
  set Fs := checkFermiSetupOf P (Nat.succ_ne_zero r) with hFs
  set V := VPlus (r + 1) (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) with hVdef
  -- `Λ̌_ε`（添字 `ε` は `Fin (r+1)` の部分集合を `CheckIdx` へ運んだもの）と `Λ̌_max = Λ̌_{(1,…,1)}`
  set L : Finset (Fin (r + 1)) → ℝ := fun T => checkBigLambda Fs (fun i => gammaTilde P (r + 1) i.1)
    (Real.sinh (2 * P.K2)) (T.map (finCheckIdxEquiv (r + 1)).toEmbedding) with hLdef
  set Lmax := checkBigLambda Fs (fun i => gammaTilde P (r + 1) i.1) (Real.sinh (2 * P.K2)) Finset.univ
    with hLmax
  -- 準備 1: `ε_ℝx = x` なら `u = ι(x) ∈ 𝓕^{(+)}`（`epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors`）
  have hu : epsilon (r + 1) *ᵥ cvec x = cvec x :=
    (epsilonR_mulVec_eq_self_iff_cvec_mem_evenEigenvectors r (by omega) x).1 hx
  -- Step 0: `Wu = V^{(+)}u`
  have hWV : physicalSymTransferC (r + 1) P.K1 P.K2 *ᵥ cvec x = V *ᵥ cvec x :=
    physicalSymTransferC_mulVec_eq_VPlus_mulVec P hM2 hu
  -- `u = Σ_ε Q̌_ε u`（`check_joint_eigenspace_decomposition` (2)）
  have hu_sum : cvec x = ∑ T : Finset (Fin (r + 1)), (checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x := by
    let F := checkFermiOf P (Nat.succ_ne_zero r)
    calc cvec x
        = (1 : Matrix (Conf (r + 1)) (Conf (r + 1)) ℂ) *ᵥ cvec x := (identity_matrix_mulVec_tensorPow _).symm
                                      -- 単位行列を掛ける
      _ = (∑ T : Finset (Fin (r + 1)), F.Qproj T) *ᵥ cvec x := by rw [F.sum_Qproj]
                                      -- `check_joint_eigenspace_decomposition` (2)
      _ = (binaryWordMatrixSum_tensorPow r
            (fun ε => F.Qproj (CheckFermi.wordFinset ε))) *ᵥ cvec x := by
          congr 1
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
          exact (Fintype.sum_bijective _ CheckFermi.wordFinset_bijective
            (fun ε : Fin (r + 1) → Fin 2 => F.Qproj (CheckFermi.wordFinset ε))
            (fun T => F.Qproj T) (fun _ => rfl)).symm
      _ = ∑ ε : Fin (r + 1) → Fin 2,
            F.Qproj (CheckFermi.wordFinset ε) *ᵥ cvec x :=
          binaryWordMatrixSum_mulVec_for_cplus r _ _
                                      -- `sum_over_binary_words_distributes_in_left_factor`
      _ = ∑ T : Finset (Fin (r + 1)), F.Qproj T *ᵥ cvec x :=
          Fintype.sum_bijective _ CheckFermi.wordFinset_bijective _ _ (fun _ => rfl)
  -- `V^{(+)}(Σ_ε Q̌_ε u) = Σ_ε V^{(+)}(Q̌_ε u) = Σ_ε (V^{(+)}Q̌_ε)u`
  have hV : V *ᵥ cvec x
      = ∑ T : Finset (Fin (r + 1)), ((L T : ℝ) : ℂ) • ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) := by
    let F := checkFermiOf P (Nat.succ_ne_zero r)
    calc V *ᵥ cvec x
        = V *ᵥ (∑ ε : Fin (r + 1) → Fin 2,
            F.Qproj (CheckFermi.wordFinset ε) *ᵥ cvec x) := by
          conv_lhs => rw [hu_sum]
          congr 1
          exact (Fintype.sum_bijective _ CheckFermi.wordFinset_bijective
            (fun ε : Fin (r + 1) → Fin 2 => F.Qproj (CheckFermi.wordFinset ε) *ᵥ cvec x)
            (fun T => F.Qproj T *ᵥ cvec x) (fun _ => rfl)).symm
      _ = ∑ ε : Fin (r + 1) → Fin 2,
            V *ᵥ (F.Qproj (CheckFermi.wordFinset ε) *ᵥ cvec x) :=
          mul_binaryWordVectorSum_tensorPow r V _
      _ = ∑ ε : Fin (r + 1) → Fin 2,
            (V * F.Qproj (CheckFermi.wordFinset ε)) *ᵥ cvec x :=
          Finset.sum_congr rfl fun ε _ =>
            (mat_mult_associative_mulVec_tensorPow V (F.Qproj (CheckFermi.wordFinset ε)) (cvec x)).symm
      _ = ∑ T : Finset (Fin (r + 1)), (V * F.Qproj T) *ᵥ cvec x :=
          Fintype.sum_bijective _ CheckFermi.wordFinset_bijective _ _ (fun _ => rfl)
      _ = ∑ T : Finset (Fin (r + 1)), ((L T : ℝ) : ℂ) • (F.Qproj T *ᵥ cvec x) := by
          exact Finset.sum_congr rfl fun T _ => by
            rw [checkFermiOf_Qproj_eq P T, (VPlus_mul_Qproj_checkFermiSetupOf_checkBigLambda P _ hM2 _).1,
              smul_mulVec_tensorPow]
  -- `sum_over_binary_words_entrywise` より `u_k = Σ_ε (w_ε)_k`、`(V^{(+)}u)_k = Σ_ε (Λ̌_ε)_ℂ (w_ε)_k`
  -- （後者は `def_matrix_scalar_multiple` も使う。`((c) • w)_k = c w_k` は定義上の等号）
  have huk : ∀ k, cvec x k = ∑ T : Finset (Fin (r + 1)), ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k :=
    fun k => by
      conv_lhs => rw [hu_sum]
      exact sum_finsets_vector_apply _ k
  have hVk : ∀ k, (V *ᵥ cvec x) k
      = ∑ T : Finset (Fin (r + 1)), ((L T : ℝ) : ℂ) * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k :=
    fun k => by
      rw [hV]
      exact sum_finsets_vector_apply _ k
  -- `u^*Q̌_εu = ‖Q̌_εu‖²`（`check_number_operator_is_hermitian`）と `∑_ε ‖Q̌_εu‖² = ‖u‖² = ‖x‖²`（準備 4）
  have hsum : ∑ T : Finset (Fin (r + 1)), (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2)
      = vecNormSq x := by
    have hC : ((∑ T : Finset (Fin (r + 1)), (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) : ℝ) : ℂ)
        = ((vecNormSq x : ℝ) : ℂ) := by
      have hsumcast :
          (∑ T : Finset (Fin (r + 1)),
            ((∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2 : ℝ) : ℂ)) =
          ((∑ T : Finset (Fin (r + 1)),
            (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) : ℝ) : ℂ) := by
        let f : Finset (Fin (r + 1)) → ℝ := fun T =>
          ∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2
        change (∑ T, (f T : ℂ)) = ((∑ T, f T : ℝ) : ℂ)
        calc
          (∑ T, (f T : ℂ))
              = ∑ ε : Fin (r + 1) → Fin 2, (f (CheckFermi.wordFinset ε) : ℂ) := by
                  symm
                  exact Fintype.sum_bijective _ CheckFermi.wordFinset_bijective _ _ (fun _ => rfl)
          _ = binaryWordComplexSum r (fun ε => (f (CheckFermi.wordFinset ε) : ℂ)) :=
                (binaryWordComplexSum_eq_sum r _).symm
          _ = ((binaryWordRealSum r (fun ε => f (CheckFermi.wordFinset ε)) : ℝ) : ℂ) :=
                binaryWordComplexSum_ofReal r _
          _ = ((∑ ε : Fin (r + 1) → Fin 2, f (CheckFermi.wordFinset ε) : ℝ) : ℂ) := by
                rw [binaryWordRealSum_eq_sum_univ]
          _ = ((∑ T, f T : ℝ) : ℂ) := by
                congr 1
                exact finset_sum_real_over_words_eq_sum_over_finsets r f
      rw [← hsumcast]
      calc ∑ T : Finset (Fin (r + 1)), ((∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2 : ℝ) : ℂ)
          = ∑ T : Finset (Fin (r + 1)), star (cvec x) ⬝ᵥ ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) :=
            Finset.sum_congr rfl fun T _ => ((checkFermiOf P (Nat.succ_ne_zero r)).star_dotProduct_Qproj_mulVec T (cvec x)).symm
        _ = ∑ T : Finset (Fin (r + 1)), ∑ k, star (cvec x) k * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k := rfl
                                      -- 準備 3
        _ = ∑ k, ∑ T : Finset (Fin (r + 1)), star (cvec x) k * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k :=
            complex_finset_sum_comm_by_components _ _ _           -- 有限個の複素数の和の順序の入れ替え
        _ = ∑ k, star (cvec x) k * ∑ T : Finset (Fin (r + 1)), ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k :=
            Finset.sum_congr rfl fun k _ => (complex_mul_finset_sum_by_components _ _ _).symm
                                      -- `ℂ` の分配律
        _ = ∑ k, star (cvec x) k * cvec x k := Finset.sum_congr rfl fun k _ => by rw [← huk k]
                                      -- `u_k = Σ_ε (w_ε)_k`
        _ = star (cvec x) ⬝ᵥ cvec x := rfl
        _ = ((∑ k, ‖cvec x k‖ ^ 2 : ℝ) : ℂ) := star_dotProduct_self _
                                      -- 準備 4 の `∑_k \overline{u_k}u_k = (‖u‖²)_ℂ`
        _ = ((vecNormSq x : ℝ) : ℂ) :=
            congrArg (fun t : ℝ => (t : ℂ)) (cvec_normSq_eq_vecNormSq x)
                                      -- 準備 4 の `abs_basic_properties` (5)
    exact inclusion_rr_to_cc_is_injective hC
  -- `(x^⊤W_ℝx)_ℂ = u^*Wu = u^*V^{(+)}u = ∑_ε Λ̌_ε ‖Q̌_εu‖²`（準備 2 と実数の埋め込みの単射性）
  have hquad : x ⬝ᵥ physicalSymTransferR (r + 1) P.K1 P.K2 *ᵥ x
      = ∑ T : Finset (Fin (r + 1)),
          L T * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) := by
    have hC : ((x ⬝ᵥ physicalSymTransferR (r + 1) P.K1 P.K2 *ᵥ x : ℝ) : ℂ)
        = ((∑ T : Finset (Fin (r + 1)),
            L T * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) : ℝ) : ℂ) := by
      calc ((x ⬝ᵥ physicalSymTransferR (r + 1) P.K1 P.K2 *ᵥ x : ℝ) : ℂ)
          = star (cvec x) ⬝ᵥ (physicalSymTransferC (r + 1) P.K1 P.K2 *ᵥ cvec x) := ofReal_quad_physicalSymTransferR P x
                                      -- 準備 2
        _ = ∑ k, star (cvec x) k * (physicalSymTransferC (r + 1) P.K1 P.K2 *ᵥ cvec x) k := rfl
                                      -- 準備 3
        _ = ∑ k, star (cvec x) k * (V *ᵥ cvec x) k := by rw [hWV]
                                      -- `u ∈ 𝓕^{(+)}` と Step 0
        _ = ∑ k, star (cvec x) k * ∑ T : Finset (Fin (r + 1)),
              ((L T : ℝ) : ℂ) * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k :=
            Finset.sum_congr rfl fun k _ => by rw [hVk k]
                                      -- 直前の成分の式
        _ = ∑ k, ∑ T : Finset (Fin (r + 1)),
              ((L T : ℝ) : ℂ) * (star (cvec x) k * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k) :=
            Finset.sum_congr rfl fun k _ => by
              rw [complex_mul_finset_sum_by_components]
              exact Finset.sum_congr rfl fun T _ => by
                rw [← complex_numbers_form_a_field_mul_assoc,
                  complex_numbers_form_a_field_mul_comm (star (cvec x) k) ((L T : ℝ) : ℂ),
                  complex_numbers_form_a_field_mul_assoc]
                                      -- `ℂ` の分配律・交換律・結合律
        _ = ∑ T : Finset (Fin (r + 1)), ∑ k,
              ((L T : ℝ) : ℂ) * (star (cvec x) k * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k) :=
            complex_finset_sum_comm_by_components _ _ _           -- 有限個の複素数の和の順序の入れ替え
        _ = ∑ T : Finset (Fin (r + 1)),
              ((L T : ℝ) : ℂ) * ∑ k, star (cvec x) k * ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k :=
            Finset.sum_congr rfl fun T _ => (complex_mul_finset_sum_by_components _ _ _).symm
                                      -- `ℂ` の分配律
        _ = ∑ T : Finset (Fin (r + 1)),
              ((L T : ℝ) : ℂ) * (star (cvec x) ⬝ᵥ ((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x)) := rfl
                                      -- 準備 3（`A → Q̌_ε`）
        _ = ∑ T : Finset (Fin (r + 1)), ((L T : ℝ) : ℂ) *
              ((∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2 : ℝ) : ℂ) :=
            Finset.sum_congr rfl fun T _ => by
              rw [(checkFermiOf P (Nat.succ_ne_zero r)).star_dotProduct_Qproj_mulVec T (cvec x)]
                                      -- `check_number_operator_is_hermitian` の (4) に続く式
        _ = ∑ T : Finset (Fin (r + 1)),
              ((L T * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) : ℝ) : ℂ) :=
            Finset.sum_congr rfl fun T _ => real_inclusion_mul _ _
                                      -- `real_inclusion_preserves_product`
        _ = ((∑ T : Finset (Fin (r + 1)),
              L T * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) : ℝ) : ℂ) :=
            by
              let f : Finset (Fin (r + 1)) → ℝ := fun T =>
                L T * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2)
              change (∑ T, (f T : ℂ)) = ((∑ T, f T : ℝ) : ℂ)
              calc
                (∑ T, (f T : ℂ))
                    = ∑ ε : Fin (r + 1) → Fin 2, (f (CheckFermi.wordFinset ε) : ℂ) := by
                        symm
                        exact Fintype.sum_bijective _ CheckFermi.wordFinset_bijective _ _ (fun _ => rfl)
                _ = binaryWordComplexSum r (fun ε => (f (CheckFermi.wordFinset ε) : ℂ)) :=
                      (binaryWordComplexSum_eq_sum r _).symm
                _ = ((binaryWordRealSum r (fun ε => f (CheckFermi.wordFinset ε)) : ℝ) : ℂ) :=
                      binaryWordComplexSum_ofReal r _
                _ = ((∑ ε : Fin (r + 1) → Fin 2, f (CheckFermi.wordFinset ε) : ℝ) : ℂ) := by
                      rw [binaryWordRealSum_eq_sum_univ]
                _ = ((∑ T, f T : ℝ) : ℂ) := by
                      congr 1
                      exact finset_sum_real_over_words_eq_sum_over_finsets r f
                                      -- `real_inclusion_preserves_sum_over_binary_words`
    exact inclusion_rr_to_cc_is_injective hC
  rw [hquad]
  -- `Λ̌_ε ≤ Λ̌_max`（`eigenvalues_of_V_plus` (2)）
  calc ∑ T : Finset (Fin (r + 1)),
        L T * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2)
      ≤ ∑ T : Finset (Fin (r + 1)),
          Lmax * (∑ k, ‖((checkFermiOf P (Nat.succ_ne_zero r)).Qproj T *ᵥ cvec x) k‖ ^ 2) :=
        finite_sum_of_real_numbers_is_monotone_fintype _ _ fun T => by
          have hb := ((eigenvalues_of_V_plus_concrete (M := r + 1) P hM2).2.2.1
            (T.map (finCheckIdxEquiv (r + 1)).toEmbedding)).2
          have hb' : L T ≤ Lmax := by
            change checkBigLambda Fs (fun i => gammaTilde P (r + 1) i.1)
                (Real.sinh (2 * P.K2)) (T.map (finCheckIdxEquiv (r + 1)).toEmbedding) ≤
              checkBigLambda Fs (fun i => gammaTilde P (r + 1) i.1)
                (Real.sinh (2 * P.K2)) Finset.univ
            rw [checkBigLambda_eq_checkG Fs P hM2 _ _,
              checkBigLambda_eq_checkG Fs P hM2 _ _]
            exact hb
          exact mul_le_mul_of_nonneg_right hb'
            (Finset.sum_nonneg fun k _ => sq_nonneg _)
    _ = Lmax := by rw [finite_sum_of_real_scalar_multiples_fintype, hsum, hn, mul_one]

private theorem scalar_multiple_stays_in_matrix_image {M : ℕ} (A : TensorPow M)
    (c : ℂ) {w : Conf M → ℂ} (hw : ∃ z, w = A *ᵥ z) :
    ∃ z, c • w = A *ᵥ z := by
  let wcol : Matrix (Conf M) (Fin 1) ℂ := Matrix.of fun i _ => w i
  let U : Set (Matrix (Conf M) (Fin 1) ℂ) :=
    {y | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = A * x}
  have hwcol : wcol ∈ U := by
    obtain ⟨z, hz⟩ := hw
    refine ⟨Matrix.of (fun i _ => z i), ?_⟩
    ext i j
    have hj : j = 0 := Subsingleton.elim j 0
    subst j
    simpa only [wcol, Matrix.of_apply, Matrix.mul_apply, Matrix.mulVec_apply_eq_sum]
      using congrFun hz i
  obtain ⟨zcol, hzcol⟩ := (image_of_matrix_is_subspace A).smul_mem c hwcol
  refine ⟨fun i => zcol i 0, ?_⟩
  funext i
  have hi := congrArg (fun X : Matrix (Conf M) (Fin 1) ℂ => X i 0) hzcol
  simpa only [wcol, Matrix.of_apply, Matrix.smul_apply, Pi.smul_apply,
    Matrix.mul_apply, Matrix.mulVec_apply_eq_sum] using hi

/-- `\overline{\overline{c}} = c`（`def_complex_conjugate` の成分 `(x, -(-y)) = (x, y)`）。 -/
private theorem complex_star_star_by_components (c : ℂ) : star (star c) = c :=
  Complex.ext rfl (by linarith [show (star (star c)).im = -(-c.im) from rfl] : (star (star c)).im = c.im)

/-- `u^*(cw) = c(u^*w)`: 各項の `\bar u_i(cw_i) = c(\bar u_iw_i)`（積の結合律・可換律）と分配律。 -/
private theorem dotProduct_smul_eq_mul_dotProduct {n : Type*} [Fintype n] (c : ℂ) (u w : n → ℂ) :
    u ⬝ᵥ (c • w) = c * (u ⬝ᵥ w) :=
  calc u ⬝ᵥ (c • w)
      = ∑ i, u i * (c * w i) := rfl
    _ = ∑ i, c * (u i * w i) := Finset.sum_congr rfl fun i _ => by
        rw [← complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm (u i) c,
          complex_numbers_form_a_field_mul_assoc]
    _ = c * (u ⬝ᵥ w) := (complex_mul_finset_sum_by_components _ _ _).symm

/-- **人手 `c_plus_equals_Lambda_half_integer` の Step 2 と Step 3**: `ε_ℝx_0 = x_0`、`‖x_0‖ = 1`、
`x_0^⊤W_ℝx_0 = Λ̌_max` を満たす実ベクトル `x_0` がある（`x_0^⊤W_ℝx_0` は `def_real_bilinear_value` の具体版 `realBilinearValue`。
前提は人手の準備 1 の `card_conf_is_at_least_one`）。 -/
theorem exists_even_unit_real_max_eigenvector (P : IsingParam) {r : ℕ} (hM2 : 2 ≤ r + 1) :
    ∃ x0 : Conf (r + 1) → ℝ, epsilonR (r + 1) *ᵥ x0 = x0 ∧ vecNormSq x0 = 1 ∧
      realBilinearValue (card_conf_is_at_least_one (r + 1)) x0 (physicalSymTransferR (r + 1) P.K1 P.K2) x0
        = checkBigLambda (checkFermiSetupOf P (Nat.succ_ne_zero r))
            (fun i => gammaTilde P (r + 1) i.1) (Real.sinh (2 * P.K2)) Finset.univ := by
  set F := checkFermiOf P (Nat.succ_ne_zero r) with hF
  set L := checkBigLambda (checkFermiSetupOf P (Nat.succ_ne_zero r))
    (fun i => gammaTilde P (r + 1) i.1) (Real.sinh (2 * P.K2)) Finset.univ with hL
  set V := VPlus (r + 1) (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) with hVdef
  set Wc := physicalSymTransferC (r + 1) P.K1 P.K2 with hWc
  -- `max_eigenvalue_of_V_plus_simple` (3): `{y | V^{(+)}y = Λ̌_max y} = im Q̌_{(1,…,1)}`
  have hE := eigenspace_VPlus_max_eq_range_Qproj_univ_checkFermiSetupOf P (r := r) hM2
  rw [← checkFermiOf_Qproj_univ_eq P] at hE
  have hEig : ∀ y : Conf (r + 1) → ℂ, (∃ z, y = F.Qproj Finset.univ *ᵥ z) → V *ᵥ y = (L : ℂ) • y :=
    fun y hy => by
      have hmem : y ∈ {x : Conf (r + 1) → ℂ | V *ᵥ x = (L : ℂ) • x} := by rw [hE]; exact hy
      exact hmem
  have hIm : ∀ y : Conf (r + 1) → ℂ, V *ᵥ y = (L : ℂ) • y → ∃ z, y = F.Qproj Finset.univ *ᵥ z :=
    fun y hy => by
      have hmem : y ∈ {x : Conf (r + 1) → ℂ | ∃ z, x = F.Qproj Finset.univ *ᵥ z} := by
        rw [← hE]; exact hy
      exact hmem
  -- `max_eigenvector_in_even_sector` (4): `im Q̌_{(1,…,1)} ⊆ 𝓕^{(+)}`
  have hEven : ∀ z : Conf (r + 1) → ℂ,
      epsilon (r + 1) *ᵥ (F.Qproj Finset.univ *ᵥ z) = F.Qproj Finset.univ *ᵥ z :=
    fun z => max_eigenvector_univ_even P hM2 z
  -- `im Q̌_{(1,…,1)}` は 1 次元で、その生成元 `q ≠ 0` をとる（`check_joint_eigenspace_decomposition` (4)）
  obtain ⟨q, hq0, ⟨x1, hx1⟩, hspan⟩ :=
    F.exists_Qproj_spanning_vector (Finset.univ : Finset (Fin (r + 1)))
  have hqIm : ∃ z, q = F.Qproj Finset.univ *ᵥ z := ⟨x1, hx1.symm⟩
  -- `V^{(+)}q = Λ̌_max q` と `q ∈ 𝓕^{(+)}`
  have hεq : epsilon (r + 1) *ᵥ q = q := by
    obtain ⟨z, hz⟩ := hqIm
    rw [hz]
    exact hEven z
  have hWq : Wc *ᵥ q = (L : ℂ) • q := by
    rw [physicalSymTransferC_mulVec_eq_VPlus_mulVec P hM2 hεq]
    exact hEig q hqIm
  -- `W\bar q = \overline{Wq} = Λ̌_max \bar q` と `ε\bar q = \overline{εq} = \bar q`（`W`・`ε` の成分は実数）
  have hWqbar : Wc *ᵥ star q = (L : ℂ) • star q := by
    rw [mulVec_star_of_real_entries Wc _ (ofReal_physicalSymTransferR_apply P.K1 P.K2_pos), hWq,
      star_ofReal_smul]
  have hεqbar : epsilon (r + 1) *ᵥ star q = star q := by
    rw [mulVec_star_of_real_entries _ _ (ofReal_epsilonReal_apply r), hεq]
  -- `\bar q ∈ 𝓕^{(+)}` なので `V^{(+)}\bar q = W\bar q = Λ̌_max \bar q`、ゆえに `\bar q = zq`
  have hVqbar : V *ᵥ star q = (L : ℂ) • star q := by
    rw [← physicalSymTransferC_mulVec_eq_VPlus_mulVec P hM2 hεqbar]
    exact hWqbar
  obtain ⟨y1, hy1⟩ := hIm (star q) hVqbar
  obtain ⟨zc, hzc⟩ := hspan y1
  have hqbar : star q = zc • q := by rw [hy1, hzc]
  -- `p = q + \bar q`、`p' = i(q − \bar q)` はどちらも共役で変わらず `im Q̌_{(1,…,1)}` にあり、どちらかは `0` でない
  have hmemIm : ∀ c : ℂ, ∃ z, c • q = F.Qproj Finset.univ *ᵥ z :=
    fun c => scalar_multiple_stays_in_matrix_image _ c hqIm
  have hp : star (q + star q) = q + star q := by
    funext k
    show star (q k + star (q k)) = q k + star (q k)
    rw [complex_conjugate_of_add, complex_star_star_by_components, complex_numbers_form_a_field_add_comm]
  have hp' : star (Complex.I • (q - star q)) = Complex.I • (q - star q) := by
    have hconjI : star Complex.I = -Complex.I := by
      calc star Complex.I = star (⟨0, 1⟩ : ℂ) := rfl
        _ = (⟨0, -1⟩ : ℂ) := complex_star_mk _ _
        _ = -Complex.I := Complex.ext real_negation_of_zero_is_zero.symm rfl
    funext k
    show star (Complex.I * (q k - star (q k))) = Complex.I * (q k - star (q k))
    rw [complex_conjugate_of_product_eq, complex_conjugate_of_difference_eq, complex_star_star_by_components,
      hconjI]
    calc (-Complex.I) * (star (q k) - q k)
        = (-Complex.I) * (-(q k - star (q k))) := by rw [complex_reversed_difference]
      _ = -(Complex.I * (-(q k - star (q k)))) := neg_I_mul_eq_neg_of_I_mul _
      _ = -(-(Complex.I * (q k - star (q k)))) := by rw [mul_neg_eq_neg_mul_complex]
      _ = Complex.I * (q k - star (q k)) := complex_double_negation _
  have hpc : q + star q = (1 + zc) • q := by
    rw [hqbar, vec_add_smul_by_components, one_smul_confVec_from_matrix_for_half_integer_product]
  have hp'c : Complex.I • (q - star q) = (Complex.I * (1 - zc)) • q := by
    calc Complex.I • (q - star q)
        = Complex.I • (q - zc • q) := by rw [hqbar]
      _ = Complex.I • ((1 - zc) • q) := by
          rw [vec_sub_smul_by_components, one_smul_confVec_from_matrix_for_half_integer_product]
      _ = (Complex.I * (1 - zc)) • q := scalar_multiple_is_associative_confVec _ _ _
  have hpIm : ∃ z, q + star q = F.Qproj Finset.univ *ᵥ z := by
    rw [hpc]
    exact hmemIm _
  have hp'Im : ∃ z, Complex.I • (q - star q) = F.Qproj Finset.univ *ᵥ z := by
    rw [hp'c]
    exact hmemIm _
  -- `c ≠ 0` なら `v = cq ≠ 0`（`q_{k_0} ≠ 0` なる `k_0` で、`v_{k_0} = 0` なら `q_{k_0} = c^{-1}(c q_{k_0}) = 0`）
  have hcq : ∀ c : ℂ, c ≠ 0 → c • q ≠ 0 := by
    intro c hc h
    apply hq0
    funext k0
    have hk0 : c * q k0 = 0 := congrFun h k0
    show q k0 = 0
    obtain ⟨y, _, hy⟩ := complex_numbers_form_a_field_chain_exists_inv c hc
    calc q k0 = 1 * q k0 := (complex_numbers_form_a_field_one_mul _).symm
      _ = (y * c) * q k0 := by rw [hy]
      _ = y * (c * q k0) := complex_numbers_form_a_field_mul_assoc _ _ _
      _ = 0 := by rw [hk0, complex_times_zero_is_zero]
  have hw : ∃ w : Conf (r + 1) → ℂ, w ≠ 0 ∧ star w = w ∧ ∃ z, w = F.Qproj Finset.univ *ᵥ z := by
    by_cases h1 : 1 + zc = 0
    · -- `1 + z = 0` と `i(1 − z) = 0` が同時に成り立つと `z = -1` かつ `z = 1` で矛盾する
      have h2 : Complex.I * (1 - zc) ≠ 0 := by
        intro h2
        -- `i ≠ 0` なので `i^{-1}` を掛けて `1 − z = 0`
        have hI : Complex.I ≠ 0 := fun h0 => one_ne_zero (α := ℝ) (congrArg Complex.im h0)
        obtain ⟨y, _, hy⟩ := complex_numbers_form_a_field_chain_exists_inv Complex.I hI
        have h3 : 1 - zc = 0 :=
          calc 1 - zc = 1 * (1 - zc) := (complex_numbers_form_a_field_one_mul _).symm
            _ = (y * Complex.I) * (1 - zc) := by rw [hy]
            _ = y * (Complex.I * (1 - zc)) := complex_numbers_form_a_field_mul_assoc _ _ _
            _ = 0 := by rw [h2, complex_times_zero_is_zero]
        have hz1 : zc = 1 := ((complex_sub_eq_zero_iff_by_components _ _).1 h3).symm
        rw [hz1] at h1
        have hr : (1 : ℝ) + 1 = 0 := congrArg Complex.re h1     -- 第 1 成分
        linarith
      refine ⟨Complex.I • (q - star q), ?_, hp', hp'Im⟩
      rw [hp'c]
      exact hcq _ h2
    · refine ⟨q + star q, ?_, hp, hpIm⟩
      rw [hpc]
      exact hcq _ h1
  obtain ⟨w, hw0, hwstar, hwIm⟩ := hw
  -- 実ベクトル `v` で `ι(v) = w`、`x_0 = v / ‖v‖`
  obtain ⟨v, hv⟩ := exists_cvec_eq_of_star_eq_self hwstar
  have hv0 : v ≠ 0 := by
    rintro rfl
    apply hw0
    rw [← hv]
    funext k
    simp [cvec]
  have ⟨k, hk⟩ : ∃ k, v k ≠ 0 := by
    by_contra h
    apply hv0
    funext j
    exact not_ne_iff.mp (not_exists.mp h j)
  have ha : 0 < vecNormSq v := by
    calc vecNormSq v
        = vecNorm v ^ 2 := (vecNorm_sq v).symm
      _ = (Real.sqrt (∑ j, |v j| ^ 2)) ^ 2 := by rw [vecNorm_eq_sqrt_sum_abs_sq]
      _ = ∑ j, |v j| ^ 2 :=
          (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun j _ => sq_nonneg |v j|)).2
      _ ≥ |v k| ^ 2 :=
          finite_sum_of_nonnegative_reals_ge_term_fintype (fun j => |v j| ^ 2)
            (fun j => sq_nonneg _) k
      _ > 0 := sq_pos_of_ne_zero (abs_ne_zero.mpr hk)
  set c : ℝ := (Real.sqrt (vecNormSq v))⁻¹ with hcdef
  have hsq : Real.sqrt (vecNormSq v) ^ 2 = vecNormSq v := (real_sqrt_nonneg_and_sq _ ha.le).2
                                      -- `definition_of_sqrt_r_positive` の `y^2 = x`
  have hunit : vecNormSq (c • v) = 1 := by
    rw [vecNormSq_smul, hcdef, inv_pow, hsq, inv_mul_cancel₀ (ne_of_gt ha)]
  have hx0Im : ∃ z, cvec (c • v) = F.Qproj Finset.univ *ᵥ z := by
    obtain ⟨z, hz⟩ := hwIm
    obtain ⟨d, hd⟩ := hspan z
    have hwq : w = d • q := hz.trans hd
    have hcq : cvec (c • v) = ((c : ℂ) * d) • q :=
      calc cvec (c • v) = (c : ℂ) • cvec v := cvec_smul c v
        _ = (c : ℂ) • w := by rw [hv]
        _ = (c : ℂ) • (d • q) := by rw [hwq]
        _ = ((c : ℂ) * d) • q := scalar_multiple_is_associative_confVec _ _ _
    rw [hcq]
    exact hmemIm _
  -- `ι(x_0) ∈ 𝓕^{(+)}` なので `ε_ℝx_0 = x_0`（準備 1）
  have hx0ε : epsilon (r + 1) *ᵥ cvec (c • v) = cvec (c • v) := by
    obtain ⟨z, hz⟩ := hx0Im
    rw [hz]
    exact hEven z
  refine ⟨c • v, (epsilonR_mulVec_eq_self_iff_cvec_mem_evenEigenvectors r (by omega) _).2 hx0ε,
    hunit, ?_⟩
  -- Step 3: `(x_0^⊤W_ℝx_0)_ℂ = u_0^*Wu_0 = u_0^*V^{(+)}u_0 = Λ̌_max ‖u_0‖² = Λ̌_max`
  have hC : ((realBilinearValue (card_conf_is_at_least_one (r + 1)) (c • v) (physicalSymTransferR (r + 1) P.K1 P.K2) (c • v) : ℝ) : ℂ)
      = ((L : ℝ) : ℂ) := by
    rw [ofReal_quad_physicalSymTransferR P (c • v), physicalSymTransferC_mulVec_eq_VPlus_mulVec P hM2 hx0ε,
      hEig _ hx0Im, dotProduct_smul_eq_mul_dotProduct, star_dotProduct_self]
    have hn : ∑ k, ‖cvec (c • v) k‖ ^ 2 = 1 := by
      rw [← hunit]
      exact cvec_normSq_eq_vecNormSq (c • v)
    rw [hn]
    calc
      ((L : ℝ) : ℂ) * 1 = ((L : ℝ) : ℂ) * ((1 : ℝ) : ℂ) :=
        congrArg (((L : ℝ) : ℂ) * ·) complex_one_eq_ofReal_one
      _ = ((L * 1 : ℝ) : ℂ) := real_inclusion_mul L 1
      _ = ((L : ℝ) : ℂ) := congrArg (fun r : ℝ => (r : ℂ)) (mul_one L)
  exact inclusion_rr_to_cc_is_injective hC

/-- **人手 `c_plus_equals_Lambda_half_integer`**（`c_between_Lambda_half_and_twice_Lambda_half` の Step 1 が引く）:
`c_+(M_col) = Λ^{(1/2)}_{M_col}`。仮定は `M_col ≥ 2` だけ。`Λ̌_max` は `Λ̌_{(1,…,1)}`（`checkBigLambda … Finset.univ`）。 -/
theorem c_plus_eq_LambdaM_half_physical (P : IsingParam) {M : ℕ} (hM2 : 2 ≤ M) :
    evenSectorRayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M P.K1 P.K2) (epsilonR M) = LambdaM P (1 / 2) M := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 1 := ⟨M - 1, by omega⟩
  obtain ⟨x0, hx0ε, hx0n, hx0q⟩ := exists_even_unit_real_max_eigenvector P hM2
  calc evenSectorRayleighSup (card_conf_is_at_least_one (r + 1)) (physicalSymTransferR (r + 1) P.K1 P.K2) (epsilonR (r + 1))
      = checkBigLambda (checkFermiSetupOf P (Nat.succ_ne_zero r)) (fun i => gammaTilde P (r + 1) i.1)
          (Real.sinh (2 * P.K2)) Finset.univ := by
        refine le_antisymm ?_ ?_
        · -- Step 1: 上限は `Λ̌_max` 以下
          refine csSup_le ⟨_, ⟨x0, hx0ε, vecNorm_eq_one_of_vecNormSq_eq_one hx0n, rfl⟩⟩ ?_
          rintro _ ⟨x, hxs, hxn, rfl⟩
          exact quad_physicalSymTransferR_le_lamMax P hM2 hxs (vecNormSq_eq_one_of_vecNorm_eq_one hxn)
        · -- Step 2・3: `x_0` が `Λ̌_max` を与える
          rw [← hx0q]
          exact le_evenSectorRayleighSup hx0ε (vecNorm_eq_one_of_vecNormSq_eq_one hx0n)
    _ = LambdaM P (1 / 2) (r + 1) := checkBigLambda_univ_eq_LambdaM _ P _ (fun _ => rfl)
                                      -- `Λ̌_max = Λ^{(1/2)}_M`（`max_eigenvalue_of_V_plus_simple`）

/-! ## 挟み撃ち `Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M` -/

/-- **`Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M`**（人手 `c_between_Lambda_half_and_twice_Lambda_half`）。

`W_ℝ` は `def_W_real` の Lean `physicalSymTransferR`（`W = V_1^{1/2} V_2 V_1^{1/2}` を実成分で組んだもの）である。
Step 1 は人手の 2 行の鎖 `Λ^{(1/2)}_M = c_+(M) ≤ c(M)`（`c_plus_equals_Lambda_half_integer` と `c_plus_le_c`）、
Step 2 は人手の鎖と 1 対 1 の `Ising2D.c_le_twice_c_plus_physical` に、`c_plus_equals_Lambda_half_integer` の
`Λ = c_+(M)` を、Lean の `ε = epsilonR (n+1)` から人手の `ε_ℝ`（`epsilonR_eq_epsilonReal`）へ書き換えて渡す。 -/
theorem rayleighSup_sandwich_LambdaM_physical (P : IsingParam) (hM2 : 2 ≤ M) :
    LambdaM P (1 / 2) M ≤ rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M P.K1 P.K2)
      ∧ rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M P.K1 P.K2) ≤ 2 * LambdaM P (1 / 2) M := by
  have hc := c_plus_eq_LambdaM_half_physical P hM2
                                      -- `c_plus_equals_Lambda_half_integer`: `c_+(M) = Λ^{(1/2)}_M`
  refine ⟨?_, ?_⟩
  · -- Step 1（下からの評価）: `Λ^{(1/2)}_M = c_+(M) ≤ c(M)`
    calc LambdaM P (1 / 2) M
        = evenSectorRayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M P.K1 P.K2) (epsilonR M) := hc.symm
                                      -- `c_plus_equals_Lambda_half_integer` を右辺から左辺へ
      _ ≤ rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M P.K1 P.K2) := c_plus_le_c _
                                      -- `c_plus_le_c`
  · -- Step 2（上からの評価）
    obtain ⟨n, rfl⟩ : ∃ n, M = n + 1 := ⟨M - 1, by omega⟩
    have hΛ : LambdaM P (1 / 2) (n + 1)
        = evenSectorRayleighSup (card_conf_is_at_least_one (n + 1)) (physicalSymTransferR (n + 1) P.K1 P.K2) (epsilonReal n) := by
      rw [← epsilonR_eq_epsilonReal]
      exact hc.symm
    exact c_le_twice_c_plus_physical n P.K1_pos P.K2_pos _ hΛ

/-! ## Step 1: `N_row → ∞` の極限

人手 `limit_of_log_Z_in_N_row` を具体的な `Z` と `c(M)` に適用したもの `onsager_limit_in_N_row_physical` は、
本文の章「N→∞ の極限と最大固有値」のファイル `ThermodynamicLimit/RowLimitAndMaxEigenvalue/PhysicalLimitInNRow.lean` にある。 -/

/-! ## Onsager の厳密解 -/

/-- **人手 `onsager_exact_solution`**（章 014–017 由来の仮定を持たず、分配関数を具体的なものにした形）。

  `lim_{M→∞} lim_{N_row→∞} (1/(M N_row)) log Z(K_1,K_2) = (1/2)log(2 sinh 2K_2) + (1/4π)∫₀^{2π} γ(θ)dθ`

`Z` は `partitionFunction N_row M K_1 K_2`、`c(M)` は `physicalRayleighSup M K_1 K_2`（人手 `def_rayleigh_sup`）である。
入力は結合定数の組 `P` だけであり、**章 014・015・016・017 に由来する仮定、双対関係、分配関数の挟み撃ち、
`W` と `V^{(+)}` の橋渡し、`W` の成分の正値性と `ε` との可換性は 1 つも残っていない**。 -/
theorem onsager_exact_solution_unconditional (P : IsingParam) :
    (∀ m : ℕ, 2 ≤ m →
        Tendsto (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m P.K1 P.K2))
          atTop (𝓝 (1 / (m : ℝ) * Real.log (physicalRayleighSup m P.K1 P.K2))))
      ∧ Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (physicalRayleighSup m P.K1 P.K2))
          atTop
          (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
            + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) :=
  ⟨fun _ hm => onsager_limit_in_N_row_physical P.K1_pos P.K2_pos hm,
    onsager_limit_in_M P (cM := fun m => physicalRayleighSup m P.K1 P.K2)
      (fun _ hm => rayleighSup_sandwich_LambdaM_physical P hm)⟩


end Ising2D
