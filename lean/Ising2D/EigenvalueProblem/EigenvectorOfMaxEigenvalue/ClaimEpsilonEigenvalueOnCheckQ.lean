/-
# `ε Q̌_ε = η_ε Q̌_ε` と符号の反転則（具体版）

正本: `structured-latex/content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`
（`closing_002_claim_epsilon_eigenvalue_on_check_Q`、ラベル **`epsilon_eigenvalue_on_check_Q`**）

必要十分版は `Ising2D/NecSuf/ParityFermion.lean`（同じラベル。(2) の冒頭・Step 1・Step 2 の後半・Step 3 の数ベクトルの鎖は
`Ising2D/NecSuf/SignReversalOnGeneratorVector.lean`、(3) の帰納法は `Ising2D/NecSuf/SignAfterReplacingComponents.lean`、(4) の前半は `Ising2D/NecSuf/FactorsActingAsScalarsOnProjection.lean`、(4) の後半は `Ising2D/NecSuf/ParityFormFromSignsOnProjections.lean`）。符号の反転則 (2) の具体版 `eta_insert` は人手と同じ数ベクトルの鎖で組み、
同じ組み方で冒頭の `εq = η_ε q`・Step 1〜3 の鎖を必要十分版の特殊化に替えたものが `eta_insert_of_necSuf` である
（`q` を取る段・`Q̌_ε q = q`・`M = 1`・最後に約す段は具体版と共通）。必要十分版の特殊化 `*_of_necSuf` は全て導出
`ClaimEpsilonEigenvalueOnCheckQFromNecSuf.lean` に置く。

## 人手証明との対応

| 人手証明 | 本ファイル（`*_of_necSuf` は導出 `ClaimEpsilonEigenvalueOnCheckQFromNecSuf.lean`） |
| --- | --- |
| (1) `∃! η_ε ∈ {±1}, ε Q̌_ε = η_ε Q̌_ε` | `Ising2D.CheckFermi.eta` / `eta_mem` / `epsilon_mul_Qproj` / `eta_unique` |
| (1) の鎖: `Q̌_ε q = q`（4 行）・`Q̌_ε(εq) = εq`（4 行）・`q = (ηη)q`（7 行）・`(ηη − 1)q = O`（4 行）・`(η − 1)(η + 1) = 0`（12 行）・`(εQ̌_ε)x = (ηQ̌_ε)x`（9 行）・列ごとの `εQ̌_ε = ηQ̌_ε`（7 行）・一意性（6 行） | `exists_eta_with_generator`・`Qproj_mulVec_generator`・`Qproj_mulVec_epsilon_mulVec_generator`・`generator_eq_eta_mul_eta_smul`・`eta_mul_eta_sub_one_smul_generator`・`eta_mem_of_mul_self_sub_one`・`epsilon_mul_Qproj_mulVec`・`epsilon_mul_Qproj_eq_smul_of_mulVec`・`smul_generator_eq_eta_smul`（各 calc が人手の鎖と同じ行。`mat_mult_associative` の行は、Lean の数ベクトルが 1 列の行列でないので `Conf M` の数ベクトルの版の具体版 `mat_mult_associative_mulVec_tensorPow`） |
| (2) の冒頭: `im Q̌_ε` の `0` でない元 `q` を取り、冪等性で `Q̌_ε q = q`、5 行の鎖で `εq = η_ε q` | `eta_insert` の冒頭（`q` は `exists_Qproj_spanning_vector` の `q = Q̌_ε x`）・`Qproj_mulVec_generator`・`epsilon_mulVec_generator_eq_eta_smul` |
| (2) Step 1: `ň_μ q = 0`（4 行）・`ψ̌_{M+1−μ}(ψ̌_μ^† q) = q`（6 行）・背理法（3 行）で `ψ̌_μ^† q ≠ 0` | `nOp_mulVec_generator_eq_zero`・`ann_mulVec_cre_mulVec_generator`・`cre_mulVec_generator_ne_zero` |
| (2) Step 2 の前半: `ň_μψ̌_μ^† = ψ̌_μ^†`（13 行）・`R_μ^{(ε(μ))} = I − ň_μ`・`R_μ^{(ε'(μ))} = ň_μ`（成分ごとの鎖）・`ν ≠ μ` で `R_ν^{(ε'(ν))} = R_ν^{(ε(ν))}`・`XR_ν^{(δ(ν))} = R_ν^{(δ(ν))}X`（`X(I − ň_ν) = (I − ň_ν)X` と `δ(ν) = 1`・`δ(ν) = 0` の 5 行ずつ）と、その `X → ň_κ`・`X → R_κ^{(δ(κ))}`・`X → ψ̌_μ^†`（`R_ν^{(e)}` は `rFactor`、`ε(ν)` は `epsVal`、`R_ν^{(ε(ν))}` は `defFactor`。`CheckFermiInput.lean`） | `nOp_mul_cre`・`defFactor_of_notMem`・`defFactor_of_mem`・`defFactor_insert_of_ne`・`commute_defFactor_of_commute`・`nOp_mul_defFactor`・`defFactor_mul_defFactor`・`cre_mul_defFactor_of_ne`（必要十分版の特殊化は `nOp_mul_cre_of_necSuf`（`NecSuf.num_mul_cre'`）・`commute_defFactor_of_commute_of_necSuf`（`NecSuf.commute_defFactor_of_commute'`）） |
| (2) Step 2 の後半: `Π' := ∏_{ν≠μ}R_ν^{(ε(ν))}` と `ψ̌_μ^†Π' = Π'ψ̌_μ^†`、`R_μ^{(ε(μ))} q = q`（5 行）・`Π'q = q`（6 行）・`Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`（11 行）の 3 本の鎖（`def_product_over_check_index_set` の行は `rfl` の段） | `cre_mul_omittingDefFactor`・`defFactor_mulVec_generator_of_notMem`・`omittingDefFactor_mulVec_generator`・`omittingDefFactor_insert`・`Qproj_insert_mulVec_cre_mulVec_generator`（`Π'` は `def_finite_product_of_matrices_omitting_one_index` の `Mat(2^M, ℂ)` の場合 `finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T)`、人手の `M_col` が Lean の `r + 2`。`ψ̌_μ^†Π' = Π'ψ̌_μ^†` は `matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow`、因子を末尾へ運ぶ行は `moving_one_factor_of_finite_product_to_the_end_tensorPow`。必要十分版の特殊化は `*_of_necSuf`） |
| (2) Step 3 の前半: `ε(ψ̌_μ^† q) = (−η_ε)(ψ̌_μ^† q)`（9 行） | `epsilon_mulVec_cre_mulVec_generator` |
| (2) Step 3 の後半: `η_{ε'}(ψ̌_μ^† q) = (−η_ε)(ψ̌_μ^† q)`（6 行） | `eta_insert_smul_cre_mulVec_generator` |
| (2) `ψ̌_μ^† q ≠ 0` の 0 でない成分を比べて `η_{ε[μ→1]} = -η_ε` | `Ising2D.CheckFermi.eta_insert`（`smul_generator_cancel`。Step 2 は `M` を限らない形 `Qproj_insert_mulVec_cre_mulVec_of_notMem` で受け、人手の範囲外の `M = 1` は `Qproj_insert_mulVec_cre_mulVec_generator_one`） |
| (3) `η_ε = η_{(1,…,1)}(-1)^{M-\|ε\|}`: `k := M_col − \|ε\|` の帰納法（`k = 0` の 4 行、`k ≥ 1` で `ε(μ) = 0` の `μ` を取り、(2) の両辺に `−1` を掛けた `η_ε = −η_{ε'}` から始まる 7 行の鎖） | `Ising2D.CheckFermi.eta_eq_eta_univ_mul`・`eta_eq_eta_univ_mul_of_sub_card`・`eta_eq_neg_eta_insert`（必要十分版の特殊化は `eta_eq_eta_univ_mul_of_necSuf`・`eta_eq_neg_eta_insert_of_necSuf`） |

(4) の証明と対応は参照用の `RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimCheckEpsilonParityForm.lean` に置く。

## 1 次元性が効いている場所（必要十分版で判明したこと）

人手証明は (1)(2) の両方で「`im Q̌_ε` は 1 次元」を使うが、**1 次元性が本当に要るのは
(1)（`η_ε` の存在）だけ**である。(2) の Step 1・Step 2 は必要十分版
（環の計算だけ）で閉じており、1 次元性を使わない。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimIndexSkippingMapProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.CheckFermiInput
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimConstantCEvenSectorForCheckFermiSetupOf
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonSquareAndEigenvaluesKroneckerForm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatColumnwise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMovingOneFactorOfFiniteProductToTheEnd
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteProductsOfCommutingMatrices
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations

namespace Ising2D

open Matrix

variable {M : ℕ}

private theorem matrix_sub_zero_tensorPow_from_concrete (A : TensorPow M) : A - 0 = A := by
  let B : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ :=
    fun i j => A (finFunctionFinEquiv.symm i) (finFunctionFinEquiv.symm j)
  have h := matrix_sub_zero_matrix B
  apply Matrix.ext
  intro i j
  have hij := congrArg
    (fun C : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ =>
      C (finFunctionFinEquiv i) (finFunctionFinEquiv j)) h
  simpa only [B, Matrix.sub_apply, Matrix.zero_apply, Equiv.symm_apply_apply] using hij

private theorem mulVec_zero_from_concrete (A : TensorPow M) (v : Conf M → ℂ) :
    A *ᵥ (0 : Conf M → ℂ) = 0 :=
  calc A *ᵥ (0 : Conf M → ℂ)
      = A *ᵥ ((0 : TensorPow M) *ᵥ v) := by rw [zero_matrix_mulVec]
    _ = (A * (0 : TensorPow M)) *ᵥ v := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
    _ = (0 : TensorPow M) *ᵥ v := by rw [zero_matrix_is_right_zero_tensorPow]
    _ = 0 := zero_matrix_mulVec v

private theorem neg_mulVec_from_matrix (A : TensorPow M) (q : Conf M → ℂ) :
    (-A) *ᵥ q = -(A *ᵥ q) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => A (σ i) (σ j)
  let qν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => q (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  calc ((-A) *ᵥ q) (σ i)
      = ((-Aν) * qν) i 0 := by
        rw [tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ, matrix_mul_apply_sum]
        simp only [Aν, qν, Matrix.neg_apply, Matrix.of_apply, vecToColumn]
    _ = (-(Aν * qν)) i 0 := congrArg (fun B => B i 0) (neg_mul_matrix Aν qν)
    _ = -((A *ᵥ q) (σ i)) := by
        rw [matrix_neg_apply, matrix_mul_apply_sum,
          tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ]
        simp only [Aν, qν, Matrix.of_apply, vecToColumn]
    _ = (-(A *ᵥ q)) (σ i) := rfl

private theorem neg_eq_neg_one_smul_confVec_from_concrete (v : Conf M → ℂ) :
    -v = (-1 : ℂ) • v :=
  calc -v
      = -((1 : TensorPow M) *ᵥ v) := by rw [identity_matrix_mulVec_tensorPow]
    _ = (-(1 : TensorPow M)) *ᵥ v := (neg_mulVec_from_matrix _ _).symm
    _ = ((-1 : ℂ) • (1 : TensorPow M)) *ᵥ v := by rw [neg_eq_neg_one_smul_tensorPow]
    _ = (-1 : ℂ) • ((1 : TensorPow M) *ᵥ v) := smul_mulVec_tensorPow _ _ _
    _ = (-1 : ℂ) • v := by rw [identity_matrix_mulVec_tensorPow]

namespace CheckFermi

variable (F : CheckFermi M)

private theorem smul_sub_smul_confVec_from_matrix (a b : ℂ) (q : Conf M → ℂ) :
    (a - b) • q = a • q - b • q := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let qν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => q (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (smul_sub_smul_matrix a b qν)
  simpa only [qν, vecToColumn, Matrix.sub_apply, Matrix.smul_apply,
    Pi.sub_apply, Pi.smul_apply] using hi.symm

private theorem mulVec_smul_from_matrix (a : ℂ) (A : TensorPow M) (q : Conf M → ℂ) :
    A *ᵥ (a • q) = a • (A *ᵥ q) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => A (σ i) (σ j)
  let qν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => q (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  calc (A *ᵥ (a • q)) (σ i)
      = (Aν * (a • qν)) i 0 := by
        rw [tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ, matrix_mul_apply_sum]
        simp only [Aν, qν, Matrix.smul_apply, Matrix.of_apply, vecToColumn,
          Pi.smul_apply]
    _ = (a • (Aν * qν)) i 0 := congrArg (fun B => B i 0) (mul_smul_matrix a Aν qν)
    _ = (a • (A *ᵥ q)) (σ i) := by
        simp only [matrix_smul_apply, matrix_mul_apply_sum, Pi.smul_apply, smul_eq_mul,
          Aν, qν, Matrix.of_apply, vecToColumn,
          tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ]

/-! ## 原文 (1): `im Q̌_ε` は 1 次元 -/

/-- 体 `ℂ` は零因子を持たない（`complex_numbers_form_a_field` の乗法の逆元・結合律・可換律・単位元）。 -/
private theorem epsilon_complex_no_zero_divisors (z w : ℂ) (hz : z ≠ 0) (h : z * w = 0) : w = 0 := by
  obtain ⟨y, _, hy⟩ := complex_numbers_form_a_field_chain_exists_inv z hz
  calc w = 1 * w := (complex_numbers_form_a_field_one_mul w).symm
    _ = (y * z) * w := by rw [hy]
    _ = y * (z * w) := complex_numbers_form_a_field_mul_assoc _ _ _
    _ = y * 0 := by rw [h]
    _ = 0 := by complex_by_components

/-- `(n)_ℂ = 1_ℂ` ならば `n = 1`（第 1 成分）。 -/
private theorem natCast_eq_one_by_components {n : ℕ} (h : (n : ℂ) = 1) : n = 1 := by
  have hr : (n : ℝ) = (1 : ℝ) := congrArg Complex.re h  -- 自然数と 1 の実部は定義による
  exact Nat.cast_eq_one.mp hr

/-- **原文 `check_joint_eigenspace_decomposition` (4) の帰結**:
`tr(Q̌_ε) = 1` と冪等性から、行列列の像の次元は 1。 -/
theorem finrank_range_Qproj (T : Finset (Fin M)) :
    matDim {y : Matrix (Conf M) (Fin 1) ℂ | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
      (image_of_matrix_is_subspace (F.Qproj T)) = 1 := by
  have h := trace_of_idempotent (card_conf_is_at_least_one M) (F.Qproj T) ((F.Qproj_mul_Qproj).2 T)
  rw [F.trace_Qproj T] at h                                -- (4) の `tr(Q̌_ε) = 1`
  exact natCast_eq_one_by_components h.symm

/-- **原文 (1) の冒頭**: `dim_ℂ im Q̌_ε = 1` なので `im Q̌_ε = ℂq` なる `q ≠ 0` が取れ、`q ∈ im Q̌_ε` なので `q = Q̌_ε x` なる
`x` が取れる。三つ目の成分が「`im Q̌_ε = ℂq`」の `⊆`（`Q̌_ε y = zq` なる `z ∈ ℂ` が取れること）である。
`dim = 1` から `subspace_has_basis` と `def_dimension` で 1 元の基底を取り、線型独立性からその元が非零であること、
張る性質から像の各元がそのスカラー倍であることを示す。 -/
theorem exists_Qproj_spanning_vector (T : Finset (Fin M)) :
    ∃ q : Conf M → ℂ, q ≠ 0 ∧ (∃ x : Conf M → ℂ, F.Qproj T *ᵥ x = q) ∧
      ∀ y : Conf M → ℂ, ∃ z : ℂ, F.Qproj T *ᵥ y = z • q := by
  let U : Set (Matrix (Conf M) (Fin 1) ℂ) :=
    {y | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
  have hU : IsSubspaceMat U := image_of_matrix_is_subspace (F.Qproj T)
  have hdim : matDim U hU = 1 := F.finrank_range_Qproj T
  obtain ⟨p, _, b, hb⟩ := subspace_has_basis U hU
  have hp : p = 1 := (matDim_eq_of_isBasis hU hb).symm.trans hdim
  subst p
  let q : Conf M → ℂ := fun i => b 0 i 0
  have hq0 : q ≠ 0 := by
    intro hq
    have hb0 : b 0 ≠ 0 := linearly_independent_family_has_no_zero_element hb.2 0
    apply hb0
    ext i j
    have hj : j = 0 := Subsingleton.elim j 0
    subst j
    simpa only [q, Pi.zero_apply, Matrix.zero_apply] using congrFun hq i
  obtain ⟨xcol, hxcol⟩ : ∃ x : Matrix (Conf M) (Fin 1) ℂ, b 0 = F.Qproj T * x := hb.1.1 0
  let x : Conf M → ℂ := fun i => xcol i 0
  have hx : F.Qproj T *ᵥ x = q := by
    ext i
    have hi := congrArg (fun A : Matrix (Conf M) (Fin 1) ℂ => A i 0) hxcol
    simpa only [q, x, Matrix.mul_apply, Matrix.mulVec_apply_eq_sum] using hi.symm
  refine ⟨q, hq0, ⟨x, hx⟩, ?_⟩
  intro y
  let ycol : Matrix (Conf M) (Fin 1) ℂ :=
    F.Qproj T * Matrix.of (fun k (_ : Fin 1) => y k)
  have hyU : ycol ∈ U := ⟨_, rfl⟩
  obtain ⟨c, hc⟩ := hb.1.2 ycol hyU
  have hc' : ycol = c 0 • b 0 := by simpa only [matLinComb, Fin.sum_univ_one] using hc
  refine ⟨c 0, ?_⟩
  ext i
  have hi := congrArg (fun A : Matrix (Conf M) (Fin 1) ℂ => A i 0) hc'
  simpa only [ycol, q, Matrix.mul_apply, Matrix.mulVec_apply_eq_sum, Matrix.smul_apply,
    Pi.smul_apply, Matrix.of_apply] using hi

/-- **原文 (1)** の `Q̌_ε q = q` の 4 行の鎖。 -/
theorem Qproj_mulVec_generator {T : Finset (Fin M)} {q x : Conf M → ℂ} (hx : F.Qproj T *ᵥ x = q) :
    F.Qproj T *ᵥ q = q :=
  calc F.Qproj T *ᵥ q
      = F.Qproj T *ᵥ (F.Qproj T *ᵥ x) := by rw [hx]    -- `q = Q̌_ε x` の置き方
    _ = (F.Qproj T * F.Qproj T) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = F.Qproj T *ᵥ x := by rw [F.Qproj_mul_self T]   -- `check_joint_eigenspace_decomposition` (1) の `Q̌_ε^2 = Q̌_ε`
    _ = q := hx                                         -- `q = Q̌_ε x` の置き方

/-! ## 原文 (1): `η_ε` の存在と一意性 -/

/-- **原文 (1)** の `Q̌_ε(εq) = εq` の 4 行の鎖（`ε q ∈ im Q̌_ε` を言うための式）。 -/
theorem Qproj_mulVec_epsilon_mulVec_generator {T : Finset (Fin M)} {q : Conf M → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) : F.Qproj T *ᵥ (epsilon M *ᵥ q) = epsilon M *ᵥ q :=
  calc F.Qproj T *ᵥ (epsilon M *ᵥ q)
      = (F.Qproj T * epsilon M) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (epsilon M * F.Qproj T) *ᵥ q := by rw [(F.commute_epsilon_Qproj T).eq]
                                                        -- `epsilon_anticommutes_with_check_Z_Y` (4)
    _ = epsilon M *ᵥ (F.Qproj T *ᵥ q) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ q := by rw [hqfix]                 -- 上で示した `Q̌_ε q = q`

/-- **原文 (1)** の `η^2 = 1` を示す 7 行の鎖（`q = (ηη)q`）。 -/
theorem generator_eq_eta_mul_eta_smul {q : Conf M → ℂ} {η : ℂ} (hεq : epsilon M *ᵥ q = η • q) :
    q = (η * η) • q :=
  calc q
      = (1 : TensorPow M) *ᵥ q := (identity_matrix_mulVec_tensorPow q).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`（右の因子が数ベクトル）
    _ = (epsilon M * epsilon M) *ᵥ q := by rw [epsilon_mul_self]
                                                        -- `epsilon_square_and_eigenvalues` の `ε^2 = I`
    _ = epsilon M *ᵥ (epsilon M *ᵥ q) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ (η • q) := by rw [hεq]             -- `εq = ηq` の置き方
    _ = η • (epsilon M *ᵥ q) := mulVec_smul_from_matrix η (epsilon M) q
                                                        -- `scalar_multiple_factors_out_of_right_factor`
    _ = η • (η • q) := by rw [hεq]                      -- `εq = ηq` の置き方
    _ = (η * η) • q := scalar_multiple_is_associative_confVec _ _ _
                                                        -- `scalar_multiple_is_associative`

/-- **原文 (1)** の `(ηη − 1)q = O` の 4 行の鎖。 -/
theorem eta_mul_eta_sub_one_smul_generator {q : Conf M → ℂ} {η : ℂ} (hq2 : q = (η * η) • q) :
    (η * η - 1) • q = 0 :=
  calc (η * η - 1) • q
      = (η * η) • q - (1 : ℂ) • q := smul_sub_smul_confVec_from_matrix _ _ _
                                                        -- `difference_of_scalar_multiples_of_one_matrix`
    _ = q - (1 : ℂ) • q := by rw [← hq2]                -- 上の式変形の `q = (ηη)q`
    _ = q - q := by rw [vec_one_smul_by_components]                       -- `scalar_multiple_by_one`
    _ = 0 := (vec_sub_eq_zero_iff_tensorPow q q).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal`（`⟸`。数ベクトル）

/-- **原文 (1)**: `ηη − 1 = 0` から `η ∈ {+1, −1}`。人手の `(η − 1)(η + 1)` の 12 行の鎖と、体 `ℂ` で積が `0` なら
因子のどちらかが `0`（`complex_numbers_form_a_field`）である。 -/
theorem eta_mem_of_mul_self_sub_one {η : ℂ} (hηη : η * η - 1 = 0) : η = 1 ∨ η = -1 := by
  have hfac : (η - 1) * (η + 1) = 0 :=
    calc (η - 1) * (η + 1)
        = (η - 1) * η + (η - 1) * 1 := complex_numbers_form_a_field_mul_add _ _ _    -- `complex_numbers_form_a_field` の左からの分配律
      _ = (η - 1) * η + (η - 1) := by rw [complex_numbers_form_a_field_mul_one]      -- `complex_numbers_form_a_field` の積の単位元（`z · 1 = z`、`z → η − 1`）
      _ = (η + (-1)) * η + (η + (-1)) := by rw [sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → η`、`w → 1`）を 2 か所へ同時適用
      _ = (η * η + (-1) * η) + (η + (-1)) := by rw [complex_numbers_form_a_field_add_mul]
                                                        -- `complex_numbers_form_a_field` の右からの分配律（`(b + c)a = ba + ca`、`a → η`、`b → η`、`c → −1`）
      _ = (η * η + (-(1 * η))) + (η + (-1)) := by rw [neg_mul_eq_neg_mul_complex 1 η]
                                                        -- `negation_times_complex_is_negation_of_product_in_cc`（`z → 1`、`w → η`）
      _ = (η * η + (-η)) + (η + (-1)) := by rw [complex_numbers_form_a_field_one_mul]
                                                        -- `complex_numbers_form_a_field` の積の単位元（`1 · z = z`、`z → η`）
      _ = η * η + ((-η) + (η + (-1))) := complex_numbers_form_a_field_add_assoc _ _ _
                                                        -- `complex_numbers_form_a_field` の和の結合律
      _ = η * η + (((-η) + η) + (-1)) := by rw [← complex_numbers_form_a_field_add_assoc (-η) η (-1)]
                                                        -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
      _ = η * η + (0 + (-1)) := by rw [neg_add_self_complex η]
                                                        -- `negation_plus_self_is_zero_in_cc`（`x → η`）
      _ = η * η + (-1) := by rw [complex_zero_plus_is_original] -- `complex_zero_plus_is_original`（`z → -1`）
      _ = η * η - 1 := (sub_eq_add_neg _ _).symm        -- `def_complex_difference`（`z → ηη`、`w → 1`）を右辺から左辺へ
      _ = 0 := hηη                                      -- 上で示した `ηη − 1 = 0`
  rcases or_iff_not_imp_left.2 fun hz => epsilon_complex_no_zero_divisors _ _ hz hfac with h | h                  -- 体 `ℂ` では `η − 1 = 0` または `η + 1 = 0`
  · exact Or.inl ((complex_sub_eq_zero_iff_by_components _ _).1 h)
  · exact Or.inr (complex_eq_neg_of_add_eq_zero_by_components _ _ h)

/-- `q ≠ 0` なら `aq = bq ⇒ a = b`（人手の「`εq = ηq` なる `η ∈ ℂ` が一意に定まる（`q ≠ 0`）」）。
`q_k ≠ 0` となる成分を取り、その成分で `ℂ` の積を約す（`def_matrix_scalar_multiple`・`complex_numbers_form_a_field`）。 -/
theorem smul_generator_cancel {q : Conf M → ℂ} (hq0 : q ≠ 0) {a b : ℂ} (h : a • q = b • q) : a = b := by
  obtain ⟨k, hk⟩ : ∃ k, q k ≠ 0 := by
    by_contra hc
    push_neg at hc
    exact hq0 (funext hc)
  have hk' : a * q k = b * q k := by
    have := congrFun h k
    rwa [Pi.smul_apply, Pi.smul_apply, smul_eq_mul, smul_eq_mul] at this
                                                        -- `def_matrix_scalar_multiple` の第 `k` 成分
  have h0 : q k * (a - b) = 0 := by
    rw [show q k * (a - b) = a * q k - b * q k by complex_by_components, hk']
    exact complex_sub_self_by_components _
  exact (complex_sub_eq_zero_iff_by_components a b).mp (epsilon_complex_no_zero_divisors _ _ hk h0)

/-- **原文 (1)** の「`x ∈ ℂ^{2^{M_col}}` について `(εQ̌_ε)x = (ηQ̌_ε)x`」の 9 行の鎖（`Q̌_ε x = cq` の `c` は仮定 `hspan` から取る）。 -/
theorem epsilon_mul_Qproj_mulVec {T : Finset (Fin M)} {q : Conf M → ℂ} {η : ℂ}
    (hspan : ∀ y : Conf M → ℂ, ∃ z : ℂ, F.Qproj T *ᵥ y = z • q) (hεq : epsilon M *ᵥ q = η • q)
    (x : Conf M → ℂ) : (epsilon M * F.Qproj T) *ᵥ x = (η • F.Qproj T) *ᵥ x := by
  obtain ⟨c, hc⟩ := hspan x                             -- `Q̌_ε x ∈ im Q̌_ε = ℂq` なので `Q̌_ε x = cq`
  calc (epsilon M * F.Qproj T) *ᵥ x
      = epsilon M *ᵥ (F.Qproj T *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ (c • q) := by rw [hc]              -- `Q̌_ε x = cq` の置き方
    _ = c • (epsilon M *ᵥ q) := mulVec_smul_from_matrix c (epsilon M) q
                                                        -- `scalar_multiple_factors_out_of_right_factor`
    _ = c • (η • q) := by rw [hεq]                      -- `εq = ηq` の置き方
    _ = (c * η) • q := scalar_multiple_is_associative_confVec _ _ _
                                                        -- `scalar_multiple_is_associative`
    _ = (η * c) • q := by rw [complex_numbers_form_a_field_mul_comm c η]             -- `complex_numbers_form_a_field` の積の可換律
    _ = η • (c • q) := (scalar_multiple_is_associative_confVec _ _ _).symm
                                                        -- `scalar_multiple_is_associative`
    _ = η • (F.Qproj T *ᵥ x) := by rw [hc]              -- `Q̌_ε x = cq` の置き方
    _ = (η • F.Qproj T) *ᵥ x := (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`（右の因子が数ベクトル）

/-- **原文 (1)** の行列の等式 `εQ̌_ε = ηQ̌_ε` の 7 行の鎖（`N := 2^{M_col}`、`e_k` は `I` の第 `k` 列）。
人手の `I = [e_1 ⋯ e_N]` は、Lean では `e_k := (I の第 k 列)` と置くので `Matrix.of` の展開（`rfl`）である。 -/
theorem epsilon_mul_Qproj_eq_smul_of_mulVec {T : Finset (Fin M)} {η : ℂ}
    (hx : ∀ x : Conf M → ℂ, (epsilon M * F.Qproj T) *ᵥ x = (η • F.Qproj T) *ᵥ x) :
    epsilon M * F.Qproj T = η • F.Qproj T := by
  let e : Conf M → Conf M → ℂ := fun k j => (1 : TensorPow M) j k
                                                        -- `e_k` は `I` の第 `k` 列（`def_identity_matrix`）
  calc epsilon M * F.Qproj T
      = (epsilon M * F.Qproj T) * 1 := (mul_identity_matrix_tensorPow _).symm
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (epsilon M * F.Qproj T) * Matrix.of (fun j k => e k j) := rfl
                                                        -- `I = [e_1 ⋯ e_N]`
    _ = Matrix.of (fun i k => ((epsilon M * F.Qproj T) *ᵥ e k) i) :=
        mul_columns_tensorPow _ _ _ e (fun _ _ => rfl) (fun _ _ => rfl)
                                                        -- `mat_columnwise`
    _ = Matrix.of (fun i k => ((η • F.Qproj T) *ᵥ e k) i) := by
        exact congrArg Matrix.of (funext fun i => funext fun k => by rw [hx (e k)])
                                                        -- 上の等式を `N` 箇所へ同時適用
    _ = (η • F.Qproj T) * Matrix.of (fun j k => e k j) :=
        (mul_columns_tensorPow _ _ _ e (fun _ _ => rfl) (fun _ _ => rfl)).symm
                                                        -- `mat_columnwise`
    _ = (η • F.Qproj T) * 1 := rfl                      -- `I = [e_1 ⋯ e_N]`
    _ = η • F.Qproj T := mul_identity_matrix_tensorPow _
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`

/-- **原文 (1)** の存在の部分: `ε Q̌_ε = η Q̌_ε` なる `η ∈ {±1}` と、それを定めた `q`（`q ≠ 0`、`Q̌_ε q = q`、`εq = ηq`）。
人手の (1) の存在の部分の段を上の補題で順に辿る。`q` を組で返すのは、一意性の鎖の最後の行 `εq = ηq` がこの `q` と `η` を使うためである。 -/
theorem exists_eta_with_generator (T : Finset (Fin M)) :
    ∃ η : ℂ, (η = 1 ∨ η = -1) ∧ epsilon M * F.Qproj T = η • F.Qproj T ∧
      ∃ q : Conf M → ℂ, q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧ epsilon M *ᵥ q = η • q := by
  obtain ⟨q, hq0, ⟨x, hx⟩, hspan⟩ := F.exists_Qproj_spanning_vector T
  have hqfix : F.Qproj T *ᵥ q = q := F.Qproj_mulVec_generator hx
                                                        -- `Q̌_ε q = q`
  have hmem := F.Qproj_mulVec_epsilon_mulVec_generator hqfix
                                                        -- `Q̌_ε(εq) = εq`
  obtain ⟨η, hη⟩ := hspan (epsilon M *ᵥ q)              -- `εq ∈ im Q̌_ε = ℂq`
  have hεq : epsilon M *ᵥ q = η • q := hmem.symm.trans hη
                                                        -- `εq = ηq` なる `η ∈ ℂ`
  have hO := eta_mul_eta_sub_one_smul_generator (generator_eq_eta_mul_eta_smul hεq)
                                                        -- `(ηη − 1)q = O`
  obtain ⟨k, hk⟩ : ∃ k, q k ≠ 0 := by                   -- `q ≠ 0` なので `q_k ≠ 0` となる `k` が取れる
    by_contra hc
    push_neg at hc
    exact hq0 (funext hc)
  have hk0 : (η * η - 1) * q k = 0 := by
    have := congrFun hO k
    rwa [Pi.smul_apply, smul_eq_mul, confVec_zero_apply] at this
                                                        -- 上の式の第 `k` 成分（`def_matrix_scalar_multiple`・`def_zero_matrix`）
  have hηη : η * η - 1 = 0 := by
    rw [complex_numbers_form_a_field_mul_comm] at hk0
    exact epsilon_complex_no_zero_divisors _ _ hk hk0
                                                        -- `complex_numbers_form_a_field` より `ℂ` は体
  exact ⟨η, eta_mem_of_mul_self_sub_one hηη,
    F.epsilon_mul_Qproj_eq_smul_of_mulVec (F.epsilon_mul_Qproj_mulVec hspan hεq), q, hq0, hqfix, hεq⟩

/-- **原文 (1)**: `ε Q̌_ε = η Q̌_ε` なる `η ∈ {±1}` が存在する。 -/
theorem exists_eta (T : Finset (Fin M)) :
    ∃ η : ℂ, (η = 1 ∨ η = -1) ∧ epsilon M * F.Qproj T = η • F.Qproj T := by
  obtain ⟨η, hpm, hmat, _⟩ := F.exists_eta_with_generator T
  exact ⟨η, hpm, hmat⟩

/-- **原文 (1) の `η_ε`**（選択関数として与える。人手の「この `η` を `η_ε` と書く」）。 -/
noncomputable def eta (T : Finset (Fin M)) : ℂ := (F.exists_eta_with_generator T).choose

theorem eta_mem (T : Finset (Fin M)) : F.eta T = 1 ∨ F.eta T = -1 :=
  (F.exists_eta_with_generator T).choose_spec.1

/-- **原文 (1)**: `ε Q̌_ε = η_ε Q̌_ε`。 -/
theorem epsilon_mul_Qproj (T : Finset (Fin M)) :
    epsilon M * F.Qproj T = F.eta T • F.Qproj T :=
  (F.exists_eta_with_generator T).choose_spec.2.1

/-- `η_ε` を定めた `q`（`q ≠ 0`、`Q̌_ε q = q`、`εq = η_ε q`）。 -/
theorem exists_generator_of_eta (T : Finset (Fin M)) :
    ∃ q : Conf M → ℂ, q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧ epsilon M *ᵥ q = F.eta T • q :=
  (F.exists_eta_with_generator T).choose_spec.2.2

/-- **原文 (1) の一意性**の 6 行の鎖: `εQ̌_ε = η'Q̌_ε` なら `η'q = ηq`（`q`・`η` は存在の部分で定めたもの）。 -/
theorem smul_generator_eq_eta_smul {T : Finset (Fin M)} {q : Conf M → ℂ} {η η' : ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) (hεq : epsilon M *ᵥ q = η • q)
    (h : epsilon M * F.Qproj T = η' • F.Qproj T) : η' • q = η • q :=
  calc η' • q
      = η' • (F.Qproj T *ᵥ q) := by rw [hqfix]          -- 上で示した `Q̌_ε q = q`
    _ = (η' • F.Qproj T) *ᵥ q := (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`
    _ = (epsilon M * F.Qproj T) *ᵥ q := by rw [h]       -- `η'` の仮定
    _ = epsilon M *ᵥ (F.Qproj T *ᵥ q) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ q := by rw [hqfix]                 -- 上で示した `Q̌_ε q = q`
    _ = η • q := hεq                                    -- `εq = ηq` の置き方

/-- **原文 (1) の一意性**: `εQ̌_ε = η'Q̌_ε` なら `η' = η_ε`。上の 6 行の鎖と、`q ≠ 0` だから `εq = ηq` なる `η` が
一意に定まること（`smul_generator_cancel`）による。 -/
theorem eta_unique {T : Finset (Fin M)} {η : ℂ} (h : epsilon M * F.Qproj T = η • F.Qproj T) :
    η = F.eta T := by
  obtain ⟨q, hq0, hqfix, hεq⟩ := F.exists_generator_of_eta T
  exact smul_generator_cancel hq0 (F.smul_generator_eq_eta_smul hqfix hεq h)

/-! ## 原文 (2): 符号の反転則 -/

/-! 人手の (2) は `im Q̌_ε` の `0` でない元 `q`（`Q̌_ε q = q`、`εq = η_ε q`。下の `eta_insert` の冒頭で取る）の上で計算する。
以下の 4 つは人手の Step 1 の 3 本の鎖と Step 3 の前半の鎖で、calc の各行が人手の各行に当たる。
数ベクトルの上の行は、本文の行列の主張の具体版を数ベクトルへ使って受ける。`mat_mult_associative` は
`mat_mult_associative_mulVec_tensorPow`、`scalar_multiple_factors_out_of_right_factor` は `mulVec_smul_from_matrix`、
`Oq = 0` は `zero_matrix_mul_tensorPow`、`A0 = 0`・`(−A)q = −(Aq)`・`−v = (−1)v` は `mulVec_zero_from_concrete`・
`neg_mulVec_from_matrix`・`neg_eq_neg_one_smul_confVec_from_concrete` である。`v − 0 = v` だけは、数ベクトルの主張が
本文に無いので mathlib の `sub_zero` で受ける。必要十分版は `Ising2D/NecSuf/SignReversalOnGeneratorVector.lean` で、
同じ行の calc である。 -/

/-- **原文 (2) Step 1** の `ň_μ q = 0` の 4 行の鎖（`ε(μ) = 0`、すなわち `μ ∉ T`）。 -/
theorem nOp_mulVec_generator_eq_zero {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T) {q : Conf M → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) : F.nOp μ *ᵥ q = 0 :=
  calc F.nOp μ *ᵥ q
      = F.nOp μ *ᵥ (F.Qproj T *ᵥ q) := by rw [hqfix]    -- `Q̌_ε q = q`
    _ = (F.nOp μ * F.Qproj T) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (0 : TensorPow M) *ᵥ q := by rw [F.nOp_mul_Qproj_of_notMem hμ]
                                                        -- `check_joint_eigenspace_decomposition` (3) の `ε(ν) = 0` の場合の `ň_νQ̌_ε = O`（`ν → μ`）
    _ = 0 := zero_matrix_mulVec q      -- `zero_matrix_is_left_zero_of_mat_mult`（右の因子が数ベクトル）

/-- **原文 (2) Step 1** の `ψ̌_{M_col+1−μ}(ψ̌_μ^† q) = q` の 6 行の鎖（Lean の `ann μ` が人手の `ψ̌_{M_col+1−μ}`）。 -/
theorem ann_mulVec_cre_mulVec_generator {μ : Fin M} {q : Conf M → ℂ} (hn : F.nOp μ *ᵥ q = 0) :
    F.ann μ *ᵥ (F.cre μ *ᵥ q) = q :=
  calc F.ann μ *ᵥ (F.cre μ *ᵥ q)
      = (F.ann μ * F.cre μ) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (1 - F.nOp μ) *ᵥ q := by rw [F.ann_mul_cre μ]   -- `check_number_operator_idempotent` (2)
    _ = (1 : TensorPow M) *ᵥ q - F.nOp μ *ᵥ q := (sub_mulVec_tensorPow _ _ _).symm
                                                        -- `matrix_difference_mul_vector`
    _ = q - F.nOp μ *ᵥ q := by rw [identity_matrix_mulVec_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = q - 0 := by rw [hn]                             -- 上の `ň_μ q = 0`
    _ = q := vec_sub_zero_by_components q                                 -- `matrix_minus_zero_matrix`

/-- **原文 (2) Step 1**: `ψ̌_μ^† q ≠ 0`。上の 2 本の鎖と、仮に `ψ̌_μ^† q = 0` とした背理法の 3 行の鎖。 -/
theorem cre_mulVec_generator_ne_zero {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T) {q : Conf M → ℂ}
    (hq0 : q ≠ 0) (hqfix : F.Qproj T *ᵥ q = q) : F.cre μ *ᵥ q ≠ 0 := by
  have h := F.ann_mulVec_cre_mulVec_generator (F.nOp_mulVec_generator_eq_zero hμ hqfix)
  intro h0                                              -- 仮に `ψ̌_μ^† q = 0` とする
  apply hq0
  calc q
      = F.ann μ *ᵥ (F.cre μ *ᵥ q) := h.symm              -- 上の式変形
    _ = F.ann μ *ᵥ 0 := by rw [h0]                      -- 仮定 `ψ̌_μ^† q = 0`
    _ = 0 := mulVec_zero_from_concrete (F.ann μ) q    -- `zero_matrix_is_right_zero_of_mat_mult`（右の因子が数ベクトル）

/-- **原文 (2) Step 3** の前半: `ε(ψ̌_μ^† q) = (−η)(ψ̌_μ^† q)` の 9 行の鎖（`η` は `εq = ηq` の `η`）。 -/
theorem epsilon_mulVec_cre_mulVec_generator {μ : Fin M} {q : Conf M → ℂ} {η : ℂ}
    (hεq : epsilon M *ᵥ q = η • q) :
    epsilon M *ᵥ (F.cre μ *ᵥ q) = (-η) • (F.cre μ *ᵥ q) :=
  calc epsilon M *ᵥ (F.cre μ *ᵥ q)
      = (epsilon M * F.cre μ) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (-(F.cre μ * epsilon M)) *ᵥ q := by rw [F.epsilon_anticomm_cre μ]
                                                        -- `epsilon_anticommutes_with_check_Z_Y` (3)
    _ = -((F.cre μ * epsilon M) *ᵥ q) := neg_mulVec_from_matrix _ _
                                                        -- `negation_factors_out_of_left_factor`
    _ = -(F.cre μ *ᵥ (epsilon M *ᵥ q)) := by rw [← mat_mult_associative_mulVec_tensorPow]
                                                        -- `mat_mult_associative`
    _ = -(F.cre μ *ᵥ (η • q)) := by rw [hεq]            -- (2) の冒頭の `εq = η_ε q`
    _ = -(η • (F.cre μ *ᵥ q)) := by rw [mulVec_smul_from_matrix]
                                                        -- `scalar_multiple_factors_out_of_right_factor`
    _ = (-1 : ℂ) • (η • (F.cre μ *ᵥ q)) := (neg_eq_neg_one_smul_confVec_from_concrete _)
                                                        -- `negation_is_scalar_multiple_by_minus_one`
    _ = ((-1 : ℂ) * η) • (F.cre μ *ᵥ q) := scalar_multiple_is_associative_confVec _ _ _
                                                        -- `scalar_multiple_is_associative`
    _ = (-η) • (F.cre μ *ᵥ q) := by rw [neg_one_mul]    -- `multiply_by_minus_one`

/-! 人手の (2) Step 2 の前半: `ň_μψ̌_μ^† = ψ̌_μ^†`（13 行）、`Q̌_δ` の因子 `R_ν^{(δ(ν))}`（`def_check_R_factor`。
Lean の `defFactor`。`δ ∈ {ε, ε'}` の `ε` は Lean の `T`、`ε' := ε[μ→1]` は `insert μ T`）の値 `R_μ^{(ε(μ))} = I − ň_μ`・
`R_μ^{(ε'(μ))} = ň_μ`（2 行ずつ）と `ν ≠ μ` での `R_ν^{(ε'(ν))} = R_ν^{(ε(ν))}`、可換性 `XR_ν^{(δ(ν))} = R_ν^{(δ(ν))}X`
（`δ(ν) = 1`・`δ(ν) = 0` の場合の 5 行ずつ）とその 3 つの使い方である。
`mat_mult_associative` の行は、行列どうしの積なので `Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を引く（数ベクトルの行は、`Conf M` の添字の数ベクトルの版の具体版 `mat_mult_associative_mulVec_tensorPow`）。 -/

/-- **原文 (2) Step 2 冒頭**の `ň_μψ̌_μ^† = ψ̌_μ^†` の 13 行の鎖。 -/
theorem nOp_mul_cre (μ : Fin M) : F.nOp μ * F.cre μ = F.cre μ :=
  calc F.nOp μ * F.cre μ
      = (F.cre μ * F.ann μ) * F.cre μ := rfl            -- `def_check_number_operator`
    _ = F.cre μ * (F.ann μ * F.cre μ) := mat_mult_associative_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = F.cre μ * (1 - F.nOp μ) := by rw [F.ann_mul_cre μ]
                                                        -- `check_number_operator_idempotent` (2)
    _ = F.cre μ * (1 + -F.nOp μ) := by rw [sub_eq_add_neg_tensorPow (1 : TensorPow M) (F.nOp μ)]
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = F.cre μ * 1 + F.cre μ * (-F.nOp μ) := mul_add_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = F.cre μ * 1 + -(F.cre μ * F.nOp μ) := by rw [mul_neg_matrix_tensorPow]
                                                        -- `negation_factors_out_of_right_factor`
    _ = F.cre μ * 1 - F.cre μ * F.nOp μ := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = F.cre μ - F.cre μ * F.nOp μ := by rw [mul_identity_matrix_tensorPow]
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = F.cre μ - F.cre μ * (F.cre μ * F.ann μ) := rfl  -- `def_check_number_operator`
    _ = F.cre μ - (F.cre μ * F.cre μ) * F.ann μ := by rw [mat_mult_associative_tensorPow]
                                                        -- `mat_mult_associative`
    _ = F.cre μ - 0 * F.ann μ := by rw [F.cre_sq μ]     -- `check_number_operator_idempotent` (1) の `(ψ̌_μ^†)^2 = O`
    _ = F.cre μ - 0 := by rw [zero_matrix_mul_tensorPow]
                                                        -- `zero_matrix_is_left_zero_of_mat_mult`
    _ = F.cre μ := matrix_sub_zero_tensorPow_from_concrete _ -- `matrix_minus_zero_matrix`

/-- **原文 (2) Step 2** の `R_μ^{(ε(μ))} = I − ň_μ` の成分計算（`ε(μ) = 0`、すなわち `μ ∉ T`）。 -/
theorem defFactor_of_notMem {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T) :
    F.defFactor T μ = 1 - F.nOp μ :=
  calc F.defFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := F.defFactor_eq_weighted_sum T μ
    _ = (0 : ℂ) • F.nOp μ + (1 - 0 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_notMem hμ]
    _ = (0 : ℂ) • F.nOp μ + (1 + -(0 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
    _ = (0 : ℂ) • F.nOp μ + (1 + ((-1 : ℝ) : ℂ) * 0) • (1 - F.nOp μ) := by
      rw [complex_neg_eq_ofReal_neg_one_mul 0]
    _ = (0 : ℂ) • F.nOp μ + (1 + 0 : ℂ) • (1 - F.nOp μ) := by rw [complex_times_zero_is_zero]
    _ = (0 : ℂ) • F.nOp μ + (1 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_zero]
    _ = 0 + (1 : ℂ) • (1 - F.nOp μ) := by rw [zero_smul_tensorPow]
    _ = 0 + (1 - F.nOp μ) := by rw [one_smul_tensorPow]
    _ = 1 - F.nOp μ := zero_matrix_plus_matrix_tensorPow _

/-- **原文 (2) Step 2** の `R_μ^{(ε'(μ))} = ň_μ` の成分計算（`ε'(μ) = 1`、すなわち `μ ∈ T'`。使うのは `T' = insert μ T`）。 -/
theorem defFactor_of_mem {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∈ T) :
    F.defFactor T μ = F.nOp μ :=
  calc F.defFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := F.defFactor_eq_weighted_sum T μ
    _ = (1 : ℂ) • F.nOp μ + (1 - 1 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_mem hμ]
    _ = (1 : ℂ) • F.nOp μ + (1 + -(1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
    _ = (1 : ℂ) • F.nOp μ + (1 + ((-1 : ℝ) : ℂ) * 1) • (1 - F.nOp μ) := by
      rw [complex_neg_eq_ofReal_neg_one_mul 1]
    _ = (1 : ℂ) • F.nOp μ + (1 + ((-1 : ℝ) : ℂ)) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_mul_one]
    _ = (1 : ℂ) • F.nOp μ + (1 + -(1 : ℂ)) • (1 - F.nOp μ) := by rw [Complex.ofReal_neg, Complex.ofReal_one]
    _ = (1 : ℂ) • F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_neg]
    _ = F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [one_smul_tensorPow]
    _ = F.nOp μ + 0 := by rw [zero_smul_tensorPow]
    _ = F.nOp μ := matrix_add_zero_matrix_tensorPow _

/-- **原文 (2) Step 2** の「`ν ≠ μ` では `ε'(ν) = ε(ν)` なので `R_ν^{(ε'(ν))} = R_ν^{(ε(ν))}`」（`ε' = ε[μ→1]` は `insert μ T`）。 -/
theorem defFactor_insert_of_ne (T : Finset (Fin M)) {μ ν : Fin M} (hν : ν ≠ μ) :
    F.defFactor (insert μ T) ν = F.defFactor T ν := by
  have h : (ν ∈ insert μ T) = (ν ∈ T) := propext (by rw [Finset.mem_insert]; exact or_iff_right hν)
                                                        -- `ε'(ν) = ε(ν)`（`def_binary_assignment_with_one_value_set_to_one`）
  simp only [defFactor, epsVal, h]

/-- **原文 (2) Step 2** の可換性: `Xň_ν = ň_νX` なら `XA_ν^δ = A_ν^δX`。
本文の `A_ν^δ = δ_νň_ν + (1-δ_ν)(I-ň_ν)` を使い、二つのスカラー倍の可換性を示す。 -/
theorem commute_defFactor_of_commute (T : Finset (Fin M)) (ν : Fin M) {X : TensorPow M}
    (hn : X * F.nOp ν = F.nOp ν * X) : X * F.defFactor T ν = F.defFactor T ν * X := by
  have hI : X * 1 = 1 * X :=
    calc X * 1 = X := mul_identity_matrix_tensorPow _   -- `identity_matrix_is_right_unit_of_mat_mult`
      _ = 1 * X := (identity_matrix_mul_tensorPow _).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
  have h1 : X * (1 - F.nOp ν) = (1 - F.nOp ν) * X :=
    mul_sub_eq_sub_mul_of_commute_tensorPow _ _ _ hI hn
                                                        -- `commuting_with_difference`
  have h2 := mul_smul_comm_of_commute_tensorPow (epsC T ν) X (F.nOp ν) hn
  have h3 := mul_smul_comm_of_commute_tensorPow (1 - epsC T ν) X (1 - F.nOp ν) h1
  calc X * F.defFactor T ν
      = X * (epsC T ν • F.nOp ν + (1 - epsC T ν) • (1 - F.nOp ν)) := by rw [F.defFactor_eq_weighted_sum]
    _ = X * (epsC T ν • F.nOp ν) + X * ((1 - epsC T ν) • (1 - F.nOp ν)) :=
      mul_add_matrix_tensorPow _ _ _
    _ = (epsC T ν • F.nOp ν) * X + ((1 - epsC T ν) • (1 - F.nOp ν)) * X := by rw [h2, h3]
    _ = (epsC T ν • F.nOp ν + (1 - epsC T ν) • (1 - F.nOp ν)) * X :=
      (add_mul_matrix_tensorPow _ _ _).symm
    _ = F.defFactor T ν * X := by rw [F.defFactor_eq_weighted_sum]

/-- **原文 (2) Step 2**: 可換性を `X → ň_κ` に使う（`check_number_operators_commute` (2)。`κ = ν` では両辺が同じ積 `ň_νň_ν`）。 -/
theorem nOp_mul_defFactor (T : Finset (Fin M)) (κ ν : Fin M) :
    F.nOp κ * F.defFactor T ν = F.defFactor T ν * F.nOp κ :=
  F.commute_defFactor_of_commute T ν (F.commute_nOp_nOp κ ν).eq

/-- **原文 (2) Step 2** の因子の可換性: 可換性を `X → A_κ^δ` に使う（仮定 `A_κ^δň_ν = ň_νA_κ^δ` は上の式の左右を入れ替えたもの）。 -/
theorem defFactor_mul_defFactor (T : Finset (Fin M)) (κ ν : Fin M) :
    F.defFactor T κ * F.defFactor T ν = F.defFactor T ν * F.defFactor T κ :=
  F.commute_defFactor_of_commute T ν (F.nOp_mul_defFactor T ν κ).symm

/-- **原文 (2) Step 2**: `ν ≠ μ` なら可換性を `X → ψ̌_μ^†` に使う（`check_number_operators_commute` (1) の `ψ̌_μ^†ň_ν = ň_νψ̌_μ^†`）。 -/
theorem cre_mul_defFactor_of_ne (T : Finset (Fin M)) {μ ν : Fin M} (hν : ν ≠ μ) :
    F.cre μ * F.defFactor T ν = F.defFactor T ν * F.cre μ :=
  F.commute_defFactor_of_commute T ν (F.commute_cre_nOp (Ne.symm hν)).eq

/-! 人手の (2) Step 2 の後半: `Π' := ∏_{ν≠μ}R_ν^{(ε(ν))}`（`def_finite_product_of_matrices_omitting_one_index`（`r → M_col`、`ν → μ`）。
Lean は `Mat(2^M, ℂ)` の場合の `finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T)`。人手の `M_col ∈ ℤ_{≥2}` が Lean の `r + 2` で、人手の添字は 1 始まり、Lean の `Fin` は 0 始まりである。
Lean の `μ` は人手の `μ` から 1 を引いた値である。人手の `R_j^{(ε(j))}` は Lean の `F.defFactor T (j − 1)` である。人手の `s(j)` は Lean の `μ.succAbove (j − 1)` に 1 を足した値である）と、
`ψ̌_μ^†Π' = Π'ψ̌_μ^†`、`R_μ^{(ε(μ))}q = q`（5 行）・`Π'q = q`（6 行）・`Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`（11 行）である。
人手の `Q̌_δ = ∏_{ν∈𝓜̌}R_ν^{(δ(ν))}`（`def_check_Q_epsilon`）は、`check_joint_eigenspace_decomposition` の証明の冒頭の 2 行 `Qproj_succ`
（`Q̌_δ = ∏_{ν=1}^{M_col}R_ν^{(δ(ν))}`。有限積は `def_finite_product_of_matrices` の `finiteMatrixProduct`）で受ける。
人手の `∏_{ν∈𝓜̌}` と `∏_{ν=1}^{M_col}` を行き来する行（`def_product_over_check_index_set`）は Lean では同じ項なので `rfl` の段である。
`Π'` は `δ = ε` の因子で作る（`ν ≠ μ` では `R_ν^{(ε'(ν))} = R_ν^{(ε(ν))}`）。 -/

/-- **原文 (2) Step 2**: `ψ̌_μ^†Π' = Π'ψ̌_μ^†`。`matrix_commuting_with_each_factor_commutes_with_finite_product`
（`X → ψ̌_μ^†`、`A_j → R_{s(j)}^{(ε(s(j)))}`。`s(j) ≠ μ`（`index_skipping_map_never_takes_skipped_index`）なので仮定は上の `ψ̌_μ^†R_ν^{(ε(ν))} = R_ν^{(ε(ν))}ψ̌_μ^†`（`ν → s(j)`））。 -/
theorem cre_mul_omittingDefFactor {r : ℕ} (F : CheckFermi (r + 2)) (T : Finset (Fin (r + 2))) (μ : Fin (r + 2)) :
    F.cre μ * finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T)
      = finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) * F.cre μ :=
  matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r (F.cre μ)
    (fun j => F.defFactor T (μ.succAbove j))
    (fun j => F.cre_mul_defFactor_of_ne T (skipIndex_ne μ j))

/-- **原文 (2) Step 2** の `R_μ^{(ε(μ))} q = q` の 5 行の鎖（`ε(μ) = 0`、すなわち `μ ∉ T`。`ň_μ q = 0` は Step 1 の鎖）。 -/
theorem defFactor_mulVec_generator_of_notMem {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T)
    {q : Conf M → ℂ} (hn : F.nOp μ *ᵥ q = 0) : F.defFactor T μ *ᵥ q = q :=
  calc F.defFactor T μ *ᵥ q
      = (1 - F.nOp μ) *ᵥ q := by rw [F.defFactor_of_notMem hμ]
                                                        -- 上の `R_μ^{(ε(μ))} = I − ň_μ`
    _ = (1 : TensorPow M) *ᵥ q - F.nOp μ *ᵥ q := (sub_mulVec_tensorPow _ _ _).symm
                                                        -- `matrix_difference_mul_vector`
    _ = q - F.nOp μ *ᵥ q := by rw [identity_matrix_mulVec_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = q - 0 := by rw [hn]                             -- Step 1 の `ň_μ q = 0`
    _ = q := vec_sub_zero_by_components q                                 -- `matrix_minus_zero_matrix`

/-- **原文 (2) Step 2** の `Π'q = q` の 6 行の鎖。 -/
theorem omittingDefFactor_mulVec_generator {r : ℕ} (F : CheckFermi (r + 2)) {T : Finset (Fin (r + 2))}
    {μ : Fin (r + 2)} {q : Conf (r + 2) → ℂ} (hA : F.defFactor T μ *ᵥ q = q)
    (hqfix : F.Qproj T *ᵥ q = q) : finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ q = q :=
  calc finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ q
      = finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ (F.defFactor T μ *ᵥ q) := by rw [hA]
                                                        -- 上の `R_μ^{(ε(μ))} q = q`
    _ = (finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) * F.defFactor T μ) *ᵥ q :=
        (mat_mult_associative_mulVec_tensorPow _ _ _).symm                      -- `mat_mult_associative`
    _ = finiteMatrixProduct (r + 1) (F.defFactor T) *ᵥ q := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r μ (F.defFactor T)
          (fun j _ => F.defFactor_mul_defFactor T μ j)]
                                                        -- `moving_one_factor_of_finite_product_to_the_end` と因子の可換性
    _ = finiteMatrixProduct (r + 1) (F.defFactor T) *ᵥ q := rfl
                                                        -- `def_product_over_check_index_set` を右辺から左辺へ（Lean では同じ項）
    _ = F.Qproj T *ᵥ q := by rw [Qproj_succ F T]        -- `def_check_Q_epsilon` を右辺から左辺へ
    _ = q := hqfix                                      -- `Q̌_ε q = q`

/-- 人手の「`ν ≠ μ` で `R_ν^{(ε'(ν))} = R_ν^{(ε(ν))}`」を `Π'` の全ての因子へ同時に使ったもの: `∏_{ν≠μ}R_ν^{(ε'(ν))} = Π'`。 -/
theorem omittingDefFactor_insert {r : ℕ} (F : CheckFermi (r + 2)) (T : Finset (Fin (r + 2))) (μ : Fin (r + 2)) :
    finiteMatrixProductOmitting_tensorPow r μ (F.defFactor (insert μ T))
      = finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) := by
  rw [finiteMatrixProductOmitting_def_tensorPow, finiteMatrixProductOmitting_def_tensorPow]
  exact congrArg (finiteMatrixProduct r) (funext fun j => F.defFactor_insert_of_ne T (skipIndex_ne μ j))

/-- **原文 (2) Step 2** の `Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q` の 11 行の鎖（`ε' := ε[μ→1]` は `insert μ T`）。 -/
theorem Qproj_insert_mulVec_cre_mulVec_generator {r : ℕ} (F : CheckFermi (r + 2)) {T : Finset (Fin (r + 2))}
    {μ : Fin (r + 2)} {q : Conf (r + 2) → ℂ}
    (hP : finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ q = q) :
    F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q) = F.cre μ *ᵥ q :=
  calc F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q)
      = finiteMatrixProduct (r + 1) (F.defFactor (insert μ T)) *ᵥ (F.cre μ *ᵥ q) := by
        rw [Qproj_succ F (insert μ T)]                  -- `def_check_Q_epsilon`
    _ = finiteMatrixProduct (r + 1) (F.defFactor (insert μ T)) *ᵥ (F.cre μ *ᵥ q) := rfl
                                                        -- `def_product_over_check_index_set`（Lean では同じ項）
    _ = (finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) * F.defFactor (insert μ T) μ) *ᵥ (F.cre μ *ᵥ q) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r μ (F.defFactor (insert μ T))
          (fun j _ => F.defFactor_mul_defFactor (insert μ T) μ j), F.omittingDefFactor_insert T μ]
                                                        -- `moving_one_factor_of_finite_product_to_the_end` と因子の可換性、
                                                        -- `ν ≠ μ` で `R_ν^{(ε'(ν))} = R_ν^{(ε(ν))}`
    _ = (finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) * F.nOp μ) *ᵥ (F.cre μ *ᵥ q) := by
        rw [F.defFactor_of_mem (Finset.mem_insert_self μ T)]
                                                        -- 上の `R_μ^{(ε'(μ))} = ň_μ`
    _ = finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ (F.nOp μ *ᵥ (F.cre μ *ᵥ q)) :=
        mat_mult_associative_mulVec_tensorPow _ _ _               -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ ((F.nOp μ * F.cre μ) *ᵥ q) := by
        rw [← mat_mult_associative_mulVec_tensorPow (F.nOp μ) (F.cre μ) q]                       -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ (F.cre μ *ᵥ q) := by
        rw [F.nOp_mul_cre μ]                            -- Step 2 冒頭の `ň_μψ̌_μ^† = ψ̌_μ^†`
    _ = (finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) * F.cre μ) *ᵥ q :=
        (mat_mult_associative_mulVec_tensorPow _ _ _).symm                      -- `mat_mult_associative`
    _ = (F.cre μ * finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T)) *ᵥ q := by
        rw [F.cre_mul_omittingDefFactor T μ]            -- 上の `ψ̌_μ^†Π' = Π'ψ̌_μ^†`
    _ = F.cre μ *ᵥ (finiteMatrixProductOmitting_tensorPow r μ (F.defFactor T) *ᵥ q) :=
        mat_mult_associative_mulVec_tensorPow _ _ _               -- `mat_mult_associative`
    _ = F.cre μ *ᵥ q := by rw [hP]                      -- 上の `Π'q = q`

/-! 人手の (2) の冒頭の `εq = η_ε q`（5 行）と Step 3 の後半（6 行）。 -/

/-- **原文 (2) の冒頭**の `εq = η_ε q` の 5 行の鎖（`Q̌_ε q = q` は冪等性から）。 -/
theorem epsilon_mulVec_generator_eq_eta_smul {T : Finset (Fin M)} {q : Conf M → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) : epsilon M *ᵥ q = F.eta T • q :=
  calc epsilon M *ᵥ q
      = epsilon M *ᵥ (F.Qproj T *ᵥ q) := by rw [hqfix]  -- `Q̌_ε q = q`
    _ = (epsilon M * F.Qproj T) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (F.eta T • F.Qproj T) *ᵥ q := by rw [F.epsilon_mul_Qproj T]
                                                        -- (1)
    _ = F.eta T • (F.Qproj T *ᵥ q) := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`
    _ = F.eta T • q := by rw [hqfix]                    -- `Q̌_ε q = q`

/-- **原文 (2) Step 3** の後半: (1) を `ε' := ε[μ→1]`（Lean の `insert μ T`）に使った
`η_{ε'}(ψ̌_μ^† q) = (−η)(ψ̌_μ^† q)` の 6 行の鎖（最後の行の「上の式変形」は Step 3 の前半 `epsilon_mulVec_cre_mulVec_generator`）。 -/
theorem eta_insert_smul_cre_mulVec_generator {T : Finset (Fin M)} {μ : Fin M} {q : Conf M → ℂ} {η : ℂ}
    (h2 : F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q) = F.cre μ *ᵥ q)
    (h3 : epsilon M *ᵥ (F.cre μ *ᵥ q) = (-η) • (F.cre μ *ᵥ q)) :
    F.eta (insert μ T) • (F.cre μ *ᵥ q) = (-η) • (F.cre μ *ᵥ q) :=
  calc F.eta (insert μ T) • (F.cre μ *ᵥ q)
      = F.eta (insert μ T) • (F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q)) := by rw [h2]
                                                        -- Step 2 の `Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`
    _ = (F.eta (insert μ T) • F.Qproj (insert μ T)) *ᵥ (F.cre μ *ᵥ q) :=
        (smul_mulVec_tensorPow _ _ _).symm              -- `scalar_multiple_factors_out_of_left_factor`
    _ = (epsilon M * F.Qproj (insert μ T)) *ᵥ (F.cre μ *ᵥ q) := by rw [F.epsilon_mul_Qproj]
                                                        -- (1) の `εQ̌_{ε'} = η_{ε'}Q̌_{ε'}`
    _ = epsilon M *ᵥ (F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q)) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ (F.cre μ *ᵥ q) := by rw [h2]       -- Step 2 の `Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`
    _ = (-η) • (F.cre μ *ᵥ q) := h3                     -- 上の式変形

/-- `M = 1` の `Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`。**人手証明の範囲外**: 人手の (2) は `M_col ∈ ℤ_{≥2}` の下で述べ
（`epsilon_anticommutes_with_check_Z_Y` の仮定）、Step 2 の `Π'`（`def_finite_product_of_matrices_omitting_one_index`）も
`M_col ≥ 2` を要する。Lean の (2)・(3)・(4) は `M` を限らずに述べてきたので、`M = 1` だけを、`Π'` が因子を持たない場合の
11 行の鎖の縮めた形（`Q̌_{ε'}` は因子 `R_μ^{(ε'(μ))}` 1 つ、`R_μ^{(ε'(μ))} = ň_μ`、`ň_μψ̌_μ^† = ψ̌_μ^†`）で埋める。 -/
theorem Qproj_insert_mulVec_cre_mulVec_generator_one (F : CheckFermi 1) (T : Finset (Fin 1)) (μ : Fin 1)
    (q : Conf 1 → ℂ) : F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q) = F.cre μ *ᵥ q :=
  calc F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q)
      = finiteMatrixProduct 0 (F.defFactor (insert μ T)) *ᵥ (F.cre μ *ᵥ q) := by
        rw [Qproj_succ F (insert μ T)]                  -- `Q̌_{ε'}` の定義
    _ = F.defFactor (insert μ T) μ *ᵥ (F.cre μ *ᵥ q) := by rw [Subsingleton.elim μ 0]; rfl
                                                        -- 因子 1 つの有限積（`Fin 1` の元は `μ` だけ）
    _ = F.nOp μ *ᵥ (F.cre μ *ᵥ q) := by rw [F.defFactor_of_mem (Finset.mem_insert_self μ T)]
                                                        -- `R_μ^{(ε'(μ))} = ň_μ`
    _ = (F.nOp μ * F.cre μ) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = F.cre μ *ᵥ q := by rw [F.nOp_mul_cre μ]          -- Step 2 冒頭の `ň_μψ̌_μ^† = ψ̌_μ^†`

/-- **原文 (2) Step 2** の結論を `M` を限らずに述べたもの: `μ ∉ T`・`Q̌_ε q = q` なら `Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`。
`M = r + 2`（人手の `M_col ≥ 2`）では人手の 3 本の鎖（`defFactor_mulVec_generator_of_notMem`・`omittingDefFactor_mulVec_generator`・
`Qproj_insert_mulVec_cre_mulVec_generator`。`ň_μ q = 0` は Step 1 の鎖）、`M = 1` は上の人手の範囲外の補題、`M = 0` は `μ` が無い。 -/
theorem Qproj_insert_mulVec_cre_mulVec_of_notMem {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T)
    {q : Conf M → ℂ} (hqfix : F.Qproj T *ᵥ q = q) :
    F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q) = F.cre μ *ᵥ q := by
  have hn := F.nOp_mulVec_generator_eq_zero hμ hqfix   -- Step 1 の `ň_μ q = 0`
  rcases M with _ | _ | r
  · exact μ.elim0
  · exact Qproj_insert_mulVec_cre_mulVec_generator_one F T μ q
  · exact F.Qproj_insert_mulVec_cre_mulVec_generator
      (F.omittingDefFactor_mulVec_generator (F.defFactor_mulVec_generator_of_notMem hμ hn) hqfix)

/-- **原文 (2)**: `μ ∉ T`（`ε(μ) = 0`）なら `η_{ε[μ→1]} = -η_ε`（`ε[μ→1]` は Lean の `insert μ T`）。

人手どおり `im Q̌_ε` の `0` でない元 `q` を 1 つ取り（`q = Q̌_ε x`。(1) の冒頭と同じく `dim_ℂ im Q̌_ε = 1` から取る `exists_Qproj_spanning_vector`）、冪等性で `Q̌_ε q = q`、冒頭の 5 行で `εq = η_ε q`、Step 1 で `ψ̌_μ^† q ≠ 0`、Step 2 で
`Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`、Step 3 の前半と後半で `η_{ε'}(ψ̌_μ^† q) = (−η_ε)(ψ̌_μ^† q)` を出し、
`ψ̌_μ^† q ≠ 0` の 0 でない成分を比べて（(1) の `ηη − 1 = 0` の段と同じ `smul_generator_cancel`）`η_{ε'} = −η_ε`。 -/
theorem eta_insert {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T) :
    F.eta (insert μ T) = -F.eta T := by
  obtain ⟨q, hq0, ⟨x, hx⟩, -⟩ := F.exists_Qproj_spanning_vector T
                                                        -- `im Q̌_ε` の `0` でない元 `q`（`q = Q̌_ε x`）
  have hqfix : F.Qproj T *ᵥ q = q := F.Qproj_mulVec_generator hx
                                                        -- `check_joint_eigenspace_decomposition` (1) の冪等性
  have hεq := F.epsilon_mulVec_generator_eq_eta_smul hqfix
                                                        -- (2) の冒頭の `εq = η_ε q`
  have h1 := F.cre_mulVec_generator_ne_zero hμ hq0 hqfix
                                                        -- Step 1: `ψ̌_μ^† q ≠ 0`
  have h2 := F.Qproj_insert_mulVec_cre_mulVec_of_notMem hμ hqfix
                                                        -- Step 2: `Q̌_{ε'}(ψ̌_μ^† q) = ψ̌_μ^† q`
  have h3 := F.eta_insert_smul_cre_mulVec_generator h2 (F.epsilon_mulVec_cre_mulVec_generator hεq)
                                                        -- Step 3: `η_{ε'}(ψ̌_μ^† q) = (−η_ε)(ψ̌_μ^† q)`
  exact smul_generator_cancel h1 h3                     -- 0 でない成分を比べる

/-! ## 原文 (3): `η_ε = η_{(1,…,1)}(-1)^{M-|ε|}` -/

/-- (3) の帰納法の段の 1 行目の根拠: (2) の `η_{ε'} = −η_ε` の両辺に `−1` を掛けて `η_ε = −η_{ε'}`
（`−x = (−1)x` なので、両辺の符号を反転することと同じ）。 -/
theorem eta_eq_neg_eta_insert {T : Finset (Fin M)} {μ : Fin M} (hμ : μ ∉ T) :
    F.eta T = -F.eta (insert μ T) :=
  calc F.eta T = -(-F.eta T) := (complex_double_negation _).symm  -- `double_negation_in_cc`
    _ = -F.eta (insert μ T) := by rw [F.eta_insert hμ]  -- (2)

/-- **原文 (3) の `k := M_col − |ε| ∈ {0,1,…,M_col}` についての帰納法**。人手の `ε` は Lean の `T`（`ε(μ) = 1` の `μ` の集合）、
`ε[μ→1]` は `insert μ T`、`(1,…,1)` は `Finset.univ`、`|ε|` は `T.card` である。`|ε| ≤ M_col` なので、
人手の整数の差 `M_col − |ε|` と Lean の自然数の差 `M - T.card` は一致する。

`k = 0`: 全ての `μ` で `ε(μ) = 1`、すなわち `ε = (1,…,1)` で、`η_ε = η_{(1,…,1)} = η_{(1,…,1)}(−1)^0`（人手の 1 行を、乗法の単位元・`z^0 = 1`・`0 = M_col − |ε|` を補った 4 行にした）。
`k ≥ 1`: `ε(μ) = 0` の `μ` を取り、`ε' := ε[μ→1]`（`|ε'| = |ε| + 1`）について人手の 7 行の鎖。 -/
theorem eta_eq_eta_univ_mul_of_sub_card (k : ℕ) :
    ∀ T : Finset (Fin M), M - T.card = k → F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) := by
  induction k with
  | zero =>
      intro T hk
      -- `k = 0` なら全ての `μ` で `ε(μ) = 1`、すなわち `ε = (1,…,1)`
      have hT : T = Finset.univ := by
        apply Finset.eq_univ_of_card
        have hle : T.card ≤ M := by simpa using Finset.card_le_univ T
        rw [Fintype.card_fin]
        omega
      calc F.eta T = F.eta Finset.univ := by rw [hT]     -- `ε = (1,…,1)`
        _ = F.eta Finset.univ * 1 := (complex_numbers_form_a_field_mul_one _).symm    -- `complex_numbers_form_a_field` の積の単位元
        _ = F.eta Finset.univ * (-1 : ℂ) ^ 0 := by rw [(complex_pow_zero_and_succ _).1]
                                                          -- `def_power_of_complex_number` の `z^0 := 1_ℂ`
        _ = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) := by rw [hk]
                                                          -- `0 = M_col − |ε|`
  | succ k ih =>
      intro T hk
      -- `k ≥ 1` より `ε(μ) = 0` なる `μ` が取れる
      obtain ⟨μ, hμ⟩ : ∃ μ, μ ∉ T := by
        by_contra hall
        have hT : T = Finset.univ :=
          Finset.eq_univ_iff_forall.2 fun μ => by_contra fun hμ => hall ⟨μ, hμ⟩
        rw [hT, Finset.card_univ, Fintype.card_fin, Nat.sub_self] at hk
        omega
      -- `|ε'| = |ε| + 1`、すなわち `M_col − |ε'| = k − 1`
      have hcard : (insert μ T).card = T.card + 1 := Finset.card_insert_of_notMem hμ
      have hk' : M - (insert μ T).card = k := by rw [hcard]; omega
      have hpos : 1 ≤ M - T.card := by omega
      calc F.eta T = -F.eta (insert μ T) := F.eta_eq_neg_eta_insert hμ
                                                          -- (2)
        _ = -(F.eta Finset.univ * (-1 : ℂ) ^ (M - (insert μ T).card)) := by rw [ih (insert μ T) hk']
                                                          -- 帰納法の仮定
        _ = -(F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card - 1)) := by rw [hcard, Nat.sub_add_eq]
                                                          -- `|ε'| = |ε| + 1`
        _ = (-1) * (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card - 1)) := (neg_one_mul _).symm
                                                          -- `multiply_by_minus_one`
        _ = (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card - 1)) * (-1) := complex_numbers_form_a_field_mul_comm _ _
                                                          -- `complex_numbers_form_a_field` の積の可換律
        _ = F.eta Finset.univ * ((-1 : ℂ) ^ (M - T.card - 1) * (-1)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                          -- `complex_numbers_form_a_field` の積の結合律
        _ = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) := by rw [← (complex_pow_zero_and_succ _).2, Nat.sub_add_cancel hpos]
                                                          -- `def_power_of_complex_number` の `z^{m+1} = z^m z`

/-- **原文 (3)**: `η_ε = η_{(1,…,1)}(-1)^{M-|ε|}`。`k := M_col − |ε|` で帰納法 `eta_eq_eta_univ_mul_of_sub_card` を使う。 -/
theorem eta_eq_eta_univ_mul (T : Finset (Fin M)) :
    F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) :=
  F.eta_eq_eta_univ_mul_of_sub_card (M - T.card) T rfl

/-! ## 原文 (4): `ε` はパリティ演算子 -/

/-- 人手の語 `ε ∈ {0,1}^𝓜̌`（`ε(j+1)` は Lean の `ε j`）に、`ε(μ) = 1` となる `μ` の集合を対応させる（Lean の `Qproj` の添字）。
`ClaimCheckJointEigenspace.lean` の `finsetOfBinWord`（添字 `CheckIdx M`）の `Fin M` 版である。
人手の `|ε|`（`def_number_of_ones_of_binary_assignment`）は `(finsetOfWord ε).card` で、
人手の `|ε|_k`（`def_number_of_ones_of_binary_assignment_among_first_indices`）は先頭の `k` 成分の語の `finsetOfWord` の元の個数である。 -/
def finsetOfWord (ε : Fin M → Fin 2) : Finset (Fin M) :=
  Finset.univ.filter fun j => ε j = 1

/-- **人手 `def_check_epsilon_weight`**: 二進語 `ε` で値が `1` の添字の個数 `|ε|`。
人手の整数添字 `μ ∈ 𝓜̌` は `finCheckIdxEquiv M : Fin M ≃ CheckIdx M` で運ぶ。
その集合は `CheckFermiSetup.finsetOfBinWord ε` であり、`epsilonWeight_eq_checkIdx_card` が濃度の一致を示す。 -/
def epsilonWeight (ε : Fin M → Fin 2) : ℕ := (finsetOfWord ε).card

/-- 値が `1` の添字集合を `finCheckIdxEquiv M` で整数添字へ運ぶと、本文の集合になる。 -/
theorem finsetOfWord_map_eq_finsetOfBinWord (ε : Fin M → Fin 2) :
    (finsetOfWord ε).map (finCheckIdxEquiv M).toEmbedding =
      CheckFermiSetup.finsetOfBinWord ε := by
  unfold finsetOfWord CheckFermiSetup.finsetOfBinWord
  rw [Finset.map_eq_image]
  rfl

/-- 本文の整数添字集合 `{μ ∈ 𝓜̌ | ε_μ = 1}` と `Fin M` 上の集合は、`finCheckIdxEquiv M` により同じ濃度を持つ。 -/
theorem epsilonWeight_eq_checkIdx_card (ε : Fin M → Fin 2) :
    epsilonWeight ε = (CheckFermiSetup.finsetOfBinWord ε).card := by
  rw [epsilonWeight, ← finsetOfWord_map_eq_finsetOfBinWord ε, Finset.card_map]

/-- 集合 `T` が表す二進語では、`|ε|` は `T` の要素数である。 -/
theorem epsilonWeight_epsVal (T : Finset (Fin M)) :
    epsilonWeight (epsVal T) = T.card := by
  have hset : finsetOfWord (epsVal T) = T := by
    ext μ
    simp [finsetOfWord, epsVal]
  calc epsilonWeight (epsVal T)
      = (CheckFermiSetup.finsetOfBinWord (epsVal T)).card := epsilonWeight_eq_checkIdx_card _
    _ = ((finsetOfWord (epsVal T)).map (finCheckIdxEquiv M).toEmbedding).card := by
          rw [finsetOfWord_map_eq_finsetOfBinWord]
    _ = (finsetOfWord (epsVal T)).card := Finset.card_map _
    _ = T.card := by rw [hset]

end CheckFermi

/-- 数え上げの項 `[e = 1]` は `e ∈ {0,1}` の値に等しい。 -/
theorem ite_eq_one_eq_val (e : Fin 2) : (if e = 1 then 1 else 0) = e.val := by
  rcases binaryWord_fin_two_eq_one_or_zero e with rfl | rfl <;> rfl

/-- 数え上げ（`def_number_of_ones_of_binary_assignment_among_first_indices`）: `|ε|_1` は `ε(1)` の値（`ε(1) = 1` なら `1`、
`ε(1) = 0` なら `0`）。 -/
theorem card_finsetOfWord_one (ε : Fin 1 → Fin 2) : (CheckFermi.finsetOfWord ε).card = (ε 0).val := by
  unfold CheckFermi.finsetOfWord
  rw [Finset.card_filter, Fin.sum_univ_one, ite_eq_one_eq_val]

/-- 数え上げ: `|ε|_{k+1}` は `ε(k+1) = 1` なら `|ε|_k + 1`、`ε(k+1) = 0` なら `|ε|_k`（Lean では値 `ε(k+1) ∈ {0,1}` を足す 1 つの式）。 -/
theorem card_finsetOfWord_castSucc {n : ℕ} (ε : Fin (n + 1) → Fin 2) :
    (CheckFermi.finsetOfWord ε).card
      = (CheckFermi.finsetOfWord (fun μ : Fin n => ε (Fin.castSucc μ))).card + (ε (Fin.last n)).val := by
  unfold CheckFermi.finsetOfWord
  rw [Finset.card_filter, Finset.card_filter, Fin.sum_univ_castSucc, ite_eq_one_eq_val]

/-- 数え上げ: `0 ≤ |ε|_k ≤ k`。 -/
theorem card_finsetOfWord_le {n : ℕ} (ε : Fin n → Fin 2) : (CheckFermi.finsetOfWord ε).card ≤ n :=
  (Finset.card_filter_le _ _).trans (by rw [Finset.card_univ, Fintype.card_fin])

namespace CheckFermi

variable (F : CheckFermi M)

/-- **原文 `epsilon_eigenvalue_on_check_Q` の主張**（(1)〜(3) を `∧` で束ねた主の宣言）:
(1) `εQ̌_ε = ηQ̌_ε` なる `η ∈ {±1}` はただ一つで、それを `η_ε` と書くと `η_ε ∈ {±1}`・`εQ̌_ε = η_εQ̌_ε`、
(2) `ε(μ) = 0` なら `η_{ε[μ→1]} = −η_ε`、(3) `η_ε = η_{(1,…,1)}(−1)^{M_col−|ε|}`。
(1) の一意性は `exists_eta`（存在）と `eta_unique`（`εQ̌_ε = η'Q̌_ε` なら `η' = η_ε`）を合わせる。 -/
theorem epsilon_eigenvalue_on_check_Q :
    (∀ T : Finset (Fin M),
      (∃! η : ℂ, (η = 1 ∨ η = -1) ∧ epsilon M * F.Qproj T = η • F.Qproj T) ∧
      (F.eta T = 1 ∨ F.eta T = -1) ∧ epsilon M * F.Qproj T = F.eta T • F.Qproj T) ∧
    (∀ (T : Finset (Fin M)) (μ : Fin M), μ ∉ T → F.eta (insert μ T) = -F.eta T) ∧
    (∀ T : Finset (Fin M), F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - epsilonWeight (epsVal T))) := by
  refine ⟨fun T => ⟨?_, F.eta_mem T, F.epsilon_mul_Qproj T⟩, fun T μ hμ => F.eta_insert hμ,
    fun T => ?_⟩
  obtain ⟨η, hpm, hmat⟩ := F.exists_eta T
  refine ⟨η, ⟨hpm, hmat⟩, fun η' h' => ?_⟩
  rw [F.eta_unique h'.2, F.eta_unique hmat]   -- `η' = η_ε = η`
  rw [epsilonWeight_epsVal]
  exact F.eta_eq_eta_univ_mul T

end CheckFermi

end Ising2D
