/-
# `ε Q̂_ε = η̂_ε Q̂_ε` と符号の反転則（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_epsilon_eigenvalue_on_hat_Q`、ラベル **`epsilon_eigenvalue_on_hat_Q`**）

具体版は本文の (−) の側の鎖を、`HatFermiSetup`（`n̂_μ = ψ̂_μ^†ψ̂_{μ̄}` は `nOp`、`ψ̂_μ^†` は `cre`、`ψ̂_{μ̄}` は `ann`、`Q̂_ε` は `Qproj`）の上に
一行ずつ置く。人手の `ε ∈ {0,1}^{𝓜̂}` は Lean の `T`（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）、`ε[μ→1]` は `insert μ T`、`(1,…,1)` は `Finset.univ`、
`|ε|` は `numberOfOnesOfHatWord T` で、`ε_μ` を `ℂ` の元として読んだものは `epsC T μ` である。人手の `A_ν^δ := δ_νn̂_ν + (1 − δ_ν)(I − n̂_ν)` は
`hat_joint_eigenspace_decomposition` の `Q̂_δ` の定義の因子 `coefFactor`（`Q̂_δ = ∏_{ν=1}^{M_col}A_ν^δ` は `Qproj` の定義そのもの）で、
人手の添字 `ν ∈ 𝓜̂` は写像の像 `hatIdxOfFin j` である。`HatFermiSetup` は `M_col ≥ 2` を持つ。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| (1) の鎖: `Q̂_ε q = q`（4 行）・`Q̂_ε(εq) = εq`（4 行）・`q = (η̂η̂)q`（7 行）・`(η̂η̂ − 1)q = O`（4 行）・`(η̂ − 1)(η̂ + 1) = 0`（12 行）・`(εQ̂_ε)x = (η̂Q̂_ε)x`（9 行）・列ごとの `εQ̂_ε = η̂Q̂_ε`（7 行）・一意性（6 行） | `exists_Qproj_spanning_vector`・`Qproj_mulVec_generator`・`Qproj_mulVec_epsilon_mulVec_generator`・`generator_eq_eta_mul_eta_smul`・`eta_mul_eta_sub_one_smul_generator`・`eta_mem_of_mul_self_sub_one`・`epsilon_mul_Qproj_mulVec`・`epsilon_mul_Qproj_eq_smul_of_mulVec`・`smul_generator_eq_eta_smul`・`smul_generator_cancel` |
| (1) `∃! η̂_ε ∈ {±1}, εQ̂_ε = η̂_εQ̂_ε` | `Ising2D.HatFermiSetup.exists_eta_with_generator`・`exists_eta`・`eta`・`eta_mem`・`epsilon_mul_Qproj`・`exists_generator_of_eta`・`eta_unique` |
| (2) の冒頭の `q` を取る段（`hat_Q_has_nonzero_fixed_column` より `q ≠ 0` と `Q̂_ε q = q` を満たす `q`） | `eta_insert` の 1 行目（`hat_Q_has_nonzero_fixed_column` の具体版の主の宣言 `Ising2D.HatFermiSetup.hat_Q_has_nonzero_fixed_column` を呼ぶ。(2) は `im Q̂_ε` の 1 次元性を使わない） |
| (2) の冒頭の `εq = η̂_ε q`（5 行）と Step 1（`n̂_μq = 0` の 6 行・`ψ̂_{μ̄}(ψ̂_μ^†q) = q` の 6 行・背理法の 3 行）・Step 3 の前半（9 行） | `epsilon_mulVec_generator_eq_eta_smul`・`nOp_mul_Qproj_eq_epsC_smul`・`nOp_mulVec_generator_eq_zero`・`ann_mulVec_cre_mulVec_generator`・`cre_mulVec_generator_ne_zero`・`epsilon_mulVec_cre_mulVec_generator` |
| (2) Step 2 の `n̂_μψ̂_μ^† = ψ̂_μ^†`（13 行）・`ν ≠ μ` で `A_ν^{ε'} = A_ν^{ε}`・`A_μ^{ε} = I − n̂_μ`（8 行）・`A_μ^{ε'} = n̂_μ`（8 行） | `nOp_mul_cre`・`coefFactor_insert_of_ne`・`coefFactor_eq_one_sub_nOp_of_notMem`・`coefFactor_insert_self` |
| (2) Step 2 の可換性（前置きの 3 式と `XA_ν^δ = A_ν^δX` の 5 行）と、それを `X → n̂_κ`・`X → A_κ^δ`・`X → ψ̂_μ^†` に使ったもの・`ψ̂_μ^†Π' = Π'ψ̂_μ^†` | `commute_coefFactor_of_commute`・`commute_nOp_nOp`・`nOp_mul_coefFactor`・`coefFactor_mul_coefFactor`・`cre_mul_coefFactor_of_ne`・`cre_mul_omittingCoefFactor`（`Π'` は `def_finite_product_of_matrices_omitting_one_index` の `finiteMatrixProductOmitting_tensorPow`。人手の `M_col` が Lean の `r + 2`） |
| (2) Step 2 の 3 式（`A_μ^{ε}q = q` の 5 行・`Π'q = q` の 5 行・`Q̂_{ε'}(ψ̂_μ^†q) = ψ̂_μ^†q` の 10 行） | `coefFactor_mulVec_generator_of_notMem`・`omittingCoefFactor_mulVec_generator`・`omittingCoefFactor_insert`・`Qproj_insert_mulVec_cre_mulVec_generator`・`Qproj_insert_mulVec_cre_mulVec_of_notMem` |
| (2) Step 3 の後半（6 行）と `η̂_{ε[μ→1]} = −η̂_ε` | `eta_insert_smul_cre_mulVec_generator`・`eta_insert` |
| (3) `k := M_col − |ε|` の帰納法 | `eta_eq_neg_eta_insert`・`eta_eq_eta_univ_mul_of_sub_card`・`eta_eq_eta_univ_mul` |
| 主張の全部 | `Ising2D.HatFermiSetup.epsilon_eigenvalue_on_hat_Q`（主の宣言） |
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimIndexSkippingMapProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonAnticommutesWithHatZY
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonSquareAndEigenvaluesKroneckerForm
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatQHasNonzeroFixedColumn
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatNumberOperatorIdempotent
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatNumberOperatorsCommute
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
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
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithScalarMultiple
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteProductOverIndexSet
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix

variable {M : ℕ}

namespace HatFermiSetup

/-- **本文 `def_number_of_ones_of_hat_word`**: `ε_μ = 1` である `μ ∈ 𝓜̂` の個数。`T` はその添字の集合。 -/
def numberOfOnesOfHatWord {M : ℕ} (T : Finset (HatIdx M)) : ℕ := T.card

variable (F : HatFermiSetup M)

private theorem smul_sub_smul_confVec_from_matrix (a b : ℂ) (q : Conf M → ℂ) :
    (a - b) • q = a • q - b • q := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let qν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => q (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (smul_sub_smul_matrix a b qν)
  simpa only [qν, vecToColumn, Matrix.sub_apply, Matrix.smul_apply,
    Pi.sub_apply, Pi.smul_apply] using hi.symm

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

/-! ## 本文 (1): `η̂_ε` の存在と一意性 -/

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の冒頭: `hat_joint_eigenspace_decomposition` (4) の `dim_ℂ im Q̂_ε = 1` なので `im Q̂_ε = ℂq` なる `q ≠ 0` が取れ、
`q ∈ im Q̂_ε` なので `q = Q̂_ε x` なる `x` が取れる。三つ目の成分が「`im Q̂_ε = ℂq`」の `⊆` である。
`dim = 1` から `subspace_has_basis` と `def_dimension` で 1 元の基底を取り、線型独立性からその元が非零であること、張る性質から像の各元がそのスカラー倍であることを示す。 -/
theorem exists_Qproj_spanning_vector (T : Finset (HatIdx M)) :
    ∃ q : Conf M → ℂ, q ≠ 0 ∧ (∃ x : Conf M → ℂ, F.Qproj T *ᵥ x = q) ∧
      ∀ y : Conf M → ℂ, ∃ z : ℂ, F.Qproj T *ᵥ y = z • q := by
  let U : Set (Matrix (Conf M) (Fin 1) ℂ) :=
    {y | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
  have hU : IsSubspaceMat U := image_of_matrix_is_subspace (F.Qproj T)
  have hdim : matDim U hU = 1 := (F.hat_joint_eigenspace_decomposition.2.2.2 T).2
                                                        -- `hat_joint_eigenspace_decomposition` (4)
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

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の `Q̂_ε q = q` の 4 行の鎖。 -/
theorem Qproj_mulVec_generator {T : Finset (HatIdx M)} {q x : Conf M → ℂ} (hx : F.Qproj T *ᵥ x = q) :
    F.Qproj T *ᵥ q = q :=
  calc F.Qproj T *ᵥ q
      = F.Qproj T *ᵥ (F.Qproj T *ᵥ x) := by rw [hx]    -- `q = Q̂_ε x` の置き方
    _ = (F.Qproj T * F.Qproj T) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = F.Qproj T *ᵥ x := by rw [F.Qproj_mul_self T]   -- `hat_joint_eigenspace_decomposition` (1) の `Q̂_ε^2 = Q̂_ε`
    _ = q := hx                                         -- `q = Q̂_ε x` の置き方

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の `Q̂_ε(εq) = εq` の 4 行の鎖。 -/
theorem Qproj_mulVec_epsilon_mulVec_generator {T : Finset (HatIdx M)} {q : Conf M → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) : F.Qproj T *ᵥ (epsilon M *ᵥ q) = epsilon M *ᵥ q :=
  calc F.Qproj T *ᵥ (epsilon M *ᵥ q)
      = (F.Qproj T * epsilon M) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (epsilon M * F.Qproj T) *ᵥ q := by
      rw [((epsilon_anticommutes_with_hat_Z_Y (M := M) F.hM).2.2.2 F).2 T]
                                                        -- `epsilon_anticommutes_with_hat_Z_Y` (4)
    _ = epsilon M *ᵥ (F.Qproj T *ᵥ q) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ q := by rw [hqfix]                 -- 上で示した `Q̂_ε q = q`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の `η̂^2 = 1` を示す 7 行の鎖（`q = (η̂η̂)q`）。 -/
theorem generator_eq_eta_mul_eta_smul {q : Conf M → ℂ} {η : ℂ} (hεq : epsilon M *ᵥ q = η • q) :
    q = (η * η) • q :=
  calc q
      = (1 : TensorPow M) *ᵥ q := (identity_matrix_mulVec_tensorPow q).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = (epsilon M * epsilon M) *ᵥ q := by rw [epsilon_mul_self]
                                                        -- `epsilon_square_and_eigenvalues` の `ε^2 = I`
    _ = epsilon M *ᵥ (epsilon M *ᵥ q) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ (η • q) := by rw [hεq]             -- `εq = η̂q` の置き方
    _ = η • (epsilon M *ᵥ q) := mulVec_smul_from_matrix η (epsilon M) q
                                                        -- `scalar_multiple_factors_out_of_right_factor`
    _ = η • (η • q) := by rw [hεq]                      -- `εq = η̂q` の置き方
    _ = (η * η) • q := scalar_multiple_is_associative_confVec _ _ _
                                                        -- `scalar_multiple_is_associative`

/-- 体 `ℂ` は零因子を持たない: `zw = 0_ℂ`、`z ≠ 0_ℂ` なら `w = z^{-1}(zw) = 0_ℂ`（`complex_numbers_form_a_field`）。 -/
private theorem hatEta_no_zero_divisors (z w : ℂ) (h : z * w = 0) : z = 0 ∨ w = 0 := by
  by_cases hz : z = 0
  · exact Or.inl hz
  · refine Or.inr ?_
    calc w = 1 * w := (complex_numbers_form_a_field_one_mul w).symm
      _ = (z⁻¹ * z) * w := by rw [complex_numbers_form_a_field_mul_comm z⁻¹ z, complex_mul_inv_cancel z hz]
      _ = z⁻¹ * (z * w) := complex_numbers_form_a_field_mul_assoc _ _ _
      _ = z⁻¹ * 0 := by rw [h]
      _ = 0 := by complex_by_components

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の `(η̂η̂ − 1)q = O` の 4 行の鎖。 -/
theorem eta_mul_eta_sub_one_smul_generator {q : Conf M → ℂ} {η : ℂ} (hq2 : q = (η * η) • q) :
    (η * η - 1) • q = 0 :=
  calc (η * η - 1) • q
      = (η * η) • q - (1 : ℂ) • q := smul_sub_smul_confVec_from_matrix _ _ _
    _ = q - (1 : ℂ) • q := by rw [← hq2]                -- 上の式変形の `q = (η̂η̂)q`
    _ = q - q := by rw [vec_one_smul_by_components]                       -- `scalar_multiple_by_one`
    _ = 0 := (vec_sub_eq_zero_iff_tensorPow q q).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)**: `η̂η̂ − 1 = 0` から `η̂ ∈ {+1, −1}`。人手の `(η̂ − 1)(η̂ + 1)` の 12 行の鎖と、
体 `ℂ` で積が `0` なら因子のどちらかが `0`（`complex_numbers_form_a_field`）である。 -/
theorem eta_mem_of_mul_self_sub_one {η : ℂ} (hηη : η * η - 1 = 0) : η = 1 ∨ η = -1 := by
  have hfac : (η - 1) * (η + 1) = 0 :=
    calc (η - 1) * (η + 1)
        = (η - 1) * η + (η - 1) * 1 := complex_numbers_form_a_field_mul_add _ _ _    -- `complex_numbers_form_a_field` の左からの分配律
      _ = (η - 1) * η + (η - 1) := by rw [complex_numbers_form_a_field_mul_one]      -- `complex_numbers_form_a_field` の積の単位元（`z → η̂ − 1`）
      _ = (η + (-1)) * η + (η + (-1)) := by rw [sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → η̂`、`w → 1`）を 2 か所へ同時適用
      _ = (η * η + (-1) * η) + (η + (-1)) := by rw [complex_numbers_form_a_field_add_mul]
                                                        -- `complex_numbers_form_a_field` の右からの分配律
      _ = (η * η + (-(1 * η))) + (η + (-1)) := by rw [neg_mul_eq_neg_mul_complex 1 η]
                                                        -- `negation_times_complex_is_negation_of_product_in_cc`（`z → 1`、`w → η̂`）
      _ = (η * η + (-η)) + (η + (-1)) := by rw [complex_numbers_form_a_field_one_mul]
                                                        -- `complex_numbers_form_a_field` の積の単位元（`1 · z = z`、`z → η̂`）
      _ = η * η + ((-η) + (η + (-1))) := complex_numbers_form_a_field_add_assoc _ _ _
                                                        -- `complex_numbers_form_a_field` の和の結合律
      _ = η * η + (((-η) + η) + (-1)) := by rw [← complex_numbers_form_a_field_add_assoc (-η) η (-1)]
                                                        -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
      _ = η * η + (0 + (-1)) := by rw [neg_add_self_complex η]
                                                        -- `negation_plus_self_is_zero_in_cc`（`x → η̂`）
      _ = η * η + (-1) := by rw [complex_zero_plus_is_original] -- `complex_zero_plus_is_original`（`z → −1`）
      _ = η * η - 1 := (sub_eq_add_neg _ _).symm        -- `def_complex_difference` を右辺から左辺へ
      _ = 0 := hηη                                      -- 上で示した `η̂η̂ − 1 = 0`
  rcases hatEta_no_zero_divisors _ _ hfac with h | h    -- 体 `ℂ` では `η̂ − 1 = 0` または `η̂ + 1 = 0`
  · exact Or.inl ((complex_sub_eq_zero_iff_by_components _ _).mp h)
  · exact Or.inr (complex_eq_neg_of_add_eq_zero_by_components _ _ h)

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の「`εq = η̂q` なる `η̂ ∈ ℂ` が一意に定まる（`q ≠ 0`）」: `q ≠ 0` なら `aq = bq ⇒ a = b`。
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
  have hfac : (a - b) * q k = 0 := by
    rw [show (a - b) * q k = a * q k - b * q k by complex_by_components, hk']
    exact complex_sub_self_by_components _
  exact (complex_sub_eq_zero_iff_by_components a b).mp ((hatEta_no_zero_divisors _ _ hfac).resolve_right hk)

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の `(εQ̂_ε)x = (η̂Q̂_ε)x` の 9 行の鎖（`Q̂_ε x = cq` の `c` は仮定 `hspan` から取る）。 -/
theorem epsilon_mul_Qproj_mulVec {T : Finset (HatIdx M)} {q : Conf M → ℂ} {η : ℂ}
    (hspan : ∀ y : Conf M → ℂ, ∃ z : ℂ, F.Qproj T *ᵥ y = z • q) (hεq : epsilon M *ᵥ q = η • q)
    (x : Conf M → ℂ) : (epsilon M * F.Qproj T) *ᵥ x = (η • F.Qproj T) *ᵥ x := by
  obtain ⟨c, hc⟩ := hspan x                             -- `Q̂_ε x ∈ im Q̂_ε = ℂq` なので `Q̂_ε x = cq`
  calc (epsilon M * F.Qproj T) *ᵥ x
      = epsilon M *ᵥ (F.Qproj T *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ (c • q) := by rw [hc]              -- `Q̂_ε x = cq` の置き方
    _ = c • (epsilon M *ᵥ q) := mulVec_smul_from_matrix _ _ _
                                                        -- `scalar_multiple_factors_out_of_right_factor`
    _ = c • (η • q) := by rw [hεq]                      -- `εq = η̂q` の置き方
    _ = (c * η) • q := scalar_multiple_is_associative_confVec _ _ _
                                                        -- `scalar_multiple_is_associative`
    _ = (η * c) • q := by rw [complex_numbers_form_a_field_mul_comm c η]             -- `complex_numbers_form_a_field` の積の可換律
    _ = η • (c • q) := (scalar_multiple_is_associative_confVec _ _ _).symm
                                                        -- `scalar_multiple_is_associative`
    _ = η • (F.Qproj T *ᵥ x) := by rw [hc]              -- `Q̂_ε x = cq` の置き方
    _ = (η • F.Qproj T) *ᵥ x := (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の行列の等式 `εQ̂_ε = η̂Q̂_ε` の 7 行の鎖（`N := 2^{M_col}`、`e_k` は `I` の第 `k` 列）。
人手の `I = [e_1 ⋯ e_N]` は、Lean では `e_k := (I の第 k 列)` と置くので `Matrix.of` の展開（`rfl`）である。 -/
theorem epsilon_mul_Qproj_eq_smul_of_mulVec {T : Finset (HatIdx M)} {η : ℂ}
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

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)** の存在の部分: `εQ̂_ε = η̂Q̂_ε` なる `η̂ ∈ {±1}` と、それを定めた `q`
（`q ≠ 0`、`Q̂_ε q = q`、`εq = η̂q`）。人手の (1) の存在の部分の段を上の補題で順に辿る。 -/
theorem exists_eta_with_generator (T : Finset (HatIdx M)) :
    ∃ η : ℂ, (η = 1 ∨ η = -1) ∧ epsilon M * F.Qproj T = η • F.Qproj T ∧
      ∃ q : Conf M → ℂ, q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧ epsilon M *ᵥ q = η • q := by
  obtain ⟨q, hq0, ⟨x, hx⟩, hspan⟩ := F.exists_Qproj_spanning_vector T
  have hqfix : F.Qproj T *ᵥ q = q := F.Qproj_mulVec_generator hx
                                                        -- `Q̂_ε q = q`
  have hmem := F.Qproj_mulVec_epsilon_mulVec_generator hqfix
                                                        -- `Q̂_ε(εq) = εq`
  obtain ⟨η, hη⟩ := hspan (epsilon M *ᵥ q)              -- `εq ∈ im Q̂_ε = ℂq`
  have hεq : epsilon M *ᵥ q = η • q := hmem.symm.trans hη
                                                        -- `εq = η̂q` なる `η̂ ∈ ℂ`
  have hO := eta_mul_eta_sub_one_smul_generator (generator_eq_eta_mul_eta_smul hεq)
                                                        -- `(η̂η̂ − 1)q = O`
  obtain ⟨k, hk⟩ : ∃ k, q k ≠ 0 := by                   -- `q ≠ 0` なので `q_k ≠ 0` となる `k` が取れる
    by_contra hc
    push_neg at hc
    exact hq0 (funext hc)
  have hk0 : (η * η - 1) * q k = 0 := by
    have := congrFun hO k
    rwa [Pi.smul_apply, smul_eq_mul, confVec_zero_apply] at this
                                                        -- 上の式の第 `k` 成分（`def_matrix_scalar_multiple`）
  have hηη : η * η - 1 = 0 := (hatEta_no_zero_divisors _ _ hk0).resolve_right hk
                                                        -- `complex_numbers_form_a_field` より `ℂ` は体
  exact ⟨η, eta_mem_of_mul_self_sub_one hηη,
    F.epsilon_mul_Qproj_eq_smul_of_mulVec (F.epsilon_mul_Qproj_mulVec hspan hεq), q, hq0, hqfix, hεq⟩

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)**: `εQ̂_ε = η̂Q̂_ε` なる `η̂ ∈ {±1}` が存在する。 -/
theorem exists_eta (T : Finset (HatIdx M)) :
    ∃ η : ℂ, (η = 1 ∨ η = -1) ∧ epsilon M * F.Qproj T = η • F.Qproj T := by
  obtain ⟨η, hpm, hmat, _⟩ := F.exists_eta_with_generator T
  exact ⟨η, hpm, hmat⟩

/-- 本文 `epsilon_eigenvalue_on_hat_Q` (1) の `η̂_ε`（選択関数として与える。人手の「この `η̂` を `η̂_ε` と書く」）。 -/
noncomputable def eta (T : Finset (HatIdx M)) : ℂ := (F.exists_eta_with_generator T).choose

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)**: `η̂_ε ∈ {±1}`。 -/
theorem eta_mem (T : Finset (HatIdx M)) : F.eta T = 1 ∨ F.eta T = -1 :=
  (F.exists_eta_with_generator T).choose_spec.1

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)**: `εQ̂_ε = η̂_εQ̂_ε`。 -/
theorem epsilon_mul_Qproj (T : Finset (HatIdx M)) :
    epsilon M * F.Qproj T = F.eta T • F.Qproj T :=
  (F.exists_eta_with_generator T).choose_spec.2.1

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1)**: `η̂_ε` を定めた `q`（`q ≠ 0`、`Q̂_ε q = q`、`εq = η̂_ε q`）。 -/
theorem exists_generator_of_eta (T : Finset (HatIdx M)) :
    ∃ q : Conf M → ℂ, q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧ epsilon M *ᵥ q = F.eta T • q :=
  (F.exists_eta_with_generator T).choose_spec.2.2

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1) の一意性**の 6 行の鎖: `εQ̂_ε = η̂'Q̂_ε` なら `η̂'q = η̂q`。 -/
theorem smul_generator_eq_eta_smul {T : Finset (HatIdx M)} {q : Conf M → ℂ} {η η' : ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) (hεq : epsilon M *ᵥ q = η • q)
    (h : epsilon M * F.Qproj T = η' • F.Qproj T) : η' • q = η • q :=
  calc η' • q
      = η' • (F.Qproj T *ᵥ q) := by rw [hqfix]          -- 上で示した `Q̂_ε q = q`
    _ = (η' • F.Qproj T) *ᵥ q := (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`
    _ = (epsilon M * F.Qproj T) *ᵥ q := by rw [h]       -- `η̂'` の仮定
    _ = epsilon M *ᵥ (F.Qproj T *ᵥ q) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ q := by rw [hqfix]                 -- 上で示した `Q̂_ε q = q`
    _ = η • q := hεq                                    -- `εq = η̂q` の置き方

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (1) の一意性**: `εQ̂_ε = η̂'Q̂_ε` なら `η̂' = η̂_ε`。 -/
theorem eta_unique {T : Finset (HatIdx M)} {η : ℂ} (h : epsilon M * F.Qproj T = η • F.Qproj T) :
    η = F.eta T := by
  obtain ⟨q, hq0, hqfix, hεq⟩ := F.exists_generator_of_eta T
  exact smul_generator_cancel hq0 (F.smul_generator_eq_eta_smul hqfix hεq h)

/-! ## 本文 (2): 符号の反転則 -/

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) の冒頭**の `εq = η̂_ε q` の 5 行の鎖。 -/
theorem epsilon_mulVec_generator_eq_eta_smul {T : Finset (HatIdx M)} {q : Conf M → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) : epsilon M *ᵥ q = F.eta T • q :=
  calc epsilon M *ᵥ q
      = epsilon M *ᵥ (F.Qproj T *ᵥ q) := by rw [hqfix]  -- `Q̂_ε q = q`
    _ = (epsilon M * F.Qproj T) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (F.eta T • F.Qproj T) *ᵥ q := by rw [F.epsilon_mul_Qproj T]
                                                        -- (1)
    _ = F.eta T • (F.Qproj T *ᵥ q) := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`
    _ = F.eta T • q := by rw [hqfix]                    -- `Q̂_ε q = q`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 1 と (4)** の鎖が引く `hat_joint_eigenspace_decomposition` (3) の `n̂_μQ̂_ε = ε_μQ̂_ε`
（`ε_μ` は `ℂ` の元 `epsC T μ`）。Lean の (3) は `ε_μ = 1`（`μ ∈ T`）の `n̂_μQ̂_ε = Q̂_ε` と `ε_μ = 0`（`μ ∉ T`）の `n̂_μQ̂_ε = O` に
分けて述べてあるので、その二つを `ε_μQ̂_ε` の形に読み直す Lean だけの段である。 -/
theorem nOp_mul_Qproj_eq_epsC_smul (μ : HatIdx M) (T : Finset (HatIdx M)) :
    F.nOp μ * F.Qproj T = epsC T μ • F.Qproj T := by
  by_cases hμ : μ ∈ T
  · rw [F.nOp_mul_Qproj_of_mem hμ, epsC_of_mem hμ, one_smul_tensorPow]
  · rw [F.nOp_mul_Qproj_of_not_mem hμ, epsC_of_notMem hμ, zero_smul_tensorPow]

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 1** の `n̂_μ q = 0` の 6 行の鎖（`ε_μ = 0`、すなわち `μ ∉ T`）。 -/
theorem nOp_mulVec_generator_eq_zero {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T) {q : Conf M → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) : F.nOp μ *ᵥ q = 0 :=
  calc F.nOp μ *ᵥ q
      = F.nOp μ *ᵥ (F.Qproj T *ᵥ q) := by rw [hqfix]    -- `Q̂_ε q = q`
    _ = (F.nOp μ * F.Qproj T) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (epsC T μ • F.Qproj T) *ᵥ q := by rw [F.nOp_mul_Qproj_eq_epsC_smul μ T]
                                                        -- `hat_joint_eigenspace_decomposition` (3)
    _ = ((0 : ℂ) • F.Qproj T) *ᵥ q := by rw [epsC_of_notMem hμ]
                                                        -- `ε_μ = 0`
    _ = (0 : TensorPow M) *ᵥ q := by rw [zero_smul_tensorPow]
                                                        -- `zero_scalar_multiple_is_zero_matrix`
    _ = 0 := zero_matrix_mulVec q                       -- `zero_matrix_is_left_zero_of_mat_mult`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 1** の `ψ̂_{μ̄}(ψ̂_μ^† q) = q` の 6 行の鎖。 -/
theorem ann_mulVec_cre_mulVec_generator {μ : HatIdx M} {q : Conf M → ℂ} (hn : F.nOp μ *ᵥ q = 0) :
    F.ann μ *ᵥ (F.cre μ *ᵥ q) = q :=
  calc F.ann μ *ᵥ (F.cre μ *ᵥ q)
      = (F.ann μ * F.cre μ) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (1 - F.nOp μ) *ᵥ q := by rw [F.ann_mul_cre μ]   -- `hat_number_operator_idempotent` (2)
    _ = (1 : TensorPow M) *ᵥ q - F.nOp μ *ᵥ q := (sub_mulVec_tensorPow _ _ _).symm
                                                        -- `matrix_difference_mul_vector`
    _ = q - F.nOp μ *ᵥ q := by rw [identity_matrix_mulVec_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = q - 0 := by rw [hn]                             -- 上の `n̂_μ q = 0`
    _ = q := vec_sub_zero_by_components q                                 -- `matrix_minus_zero_matrix`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 1**: `ψ̂_μ^† q ≠ 0`。上の 2 本の鎖と、仮に `ψ̂_μ^† q = 0` とした背理法の 3 行の鎖。 -/
theorem cre_mulVec_generator_ne_zero {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T) {q : Conf M → ℂ}
    (hq0 : q ≠ 0) (hqfix : F.Qproj T *ᵥ q = q) : F.cre μ *ᵥ q ≠ 0 := by
  have h := F.ann_mulVec_cre_mulVec_generator (F.nOp_mulVec_generator_eq_zero hμ hqfix)
  intro h0                                              -- 仮に `ψ̂_μ^† q = 0` とする
  apply hq0
  calc q
      = F.ann μ *ᵥ (F.cre μ *ᵥ q) := h.symm              -- 上の式変形
    _ = F.ann μ *ᵥ 0 := by rw [h0]                      -- 仮定 `ψ̂_μ^† q = 0`
    _ = 0 := by
          funext i
          have hi := congrArg (fun A : TensorPow M => A i i)
            (zero_matrix_is_right_zero_tensorPow (F.ann μ))
          simpa only [Matrix.mulVec_apply, dotProduct, Matrix.row_apply,
            Matrix.mul_apply, Matrix.zero_apply, Pi.zero_apply] using hi
                                                        -- `zero_matrix_is_right_zero_of_mat_mult`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 3** の前半: `ε(ψ̂_μ^† q) = (−η̂)(ψ̂_μ^† q)` の 9 行の鎖。 -/
theorem epsilon_mulVec_cre_mulVec_generator {μ : HatIdx M} {q : Conf M → ℂ} {η : ℂ}
    (hεq : epsilon M *ᵥ q = η • q) :
    epsilon M *ᵥ (F.cre μ *ᵥ q) = (-η) • (F.cre μ *ᵥ q) :=
  calc epsilon M *ᵥ (F.cre μ *ᵥ q)
      = (epsilon M * F.cre μ) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (-(F.cre μ * epsilon M)) *ᵥ q := by
      change (epsilon M * hatPsiDag F.P.const M F.hM μ.1) *ᵥ q =
        (-(hatPsiDag F.P.const M F.hM μ.1 * epsilon M)) *ᵥ q
      rw [((epsilon_anticommutes_with_hat_Z_Y (M := M) F.hM).2.2.1 F.P.const μ.1).1]
                                                        -- `epsilon_anticommutes_with_hat_Z_Y` (3)
    _ = -((F.cre μ * epsilon M) *ᵥ q) := neg_mulVec_from_matrix _ _
                                                        -- `negation_factors_out_of_left_factor`
    _ = -(F.cre μ *ᵥ (epsilon M *ᵥ q)) := by rw [← mat_mult_associative_mulVec_tensorPow]
                                                        -- `mat_mult_associative`
    _ = -(F.cre μ *ᵥ (η • q)) := by rw [hεq]            -- (2) の冒頭の `εq = η̂_ε q`
    _ = -(η • (F.cre μ *ᵥ q)) := by rw [mulVec_smul_from_matrix]
                                                        -- `scalar_multiple_factors_out_of_right_factor`
    _ = (-1 : ℂ) • (η • (F.cre μ *ᵥ q)) := by
          funext i
          have hi := congrArg (fun A : TensorPow M => A i i)
            (neg_eq_neg_one_smul_tensorPow
              (fun a _ => (η • (F.cre μ *ᵥ q)) a))
          simpa only [Pi.neg_apply, Pi.smul_apply, Matrix.neg_apply,
            Matrix.smul_apply, smul_eq_mul] using hi
                                                        -- `negation_is_scalar_multiple_by_minus_one`
    _ = ((-1 : ℂ) * η) • (F.cre μ *ᵥ q) := scalar_multiple_is_associative_confVec _ _ _
                                                        -- `scalar_multiple_is_associative`
    _ = (-η) • (F.cre μ *ᵥ q) := by rw [neg_one_mul]    -- `multiply_by_minus_one`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2 冒頭**の `n̂_μψ̂_μ^† = ψ̂_μ^†` の 13 行の鎖。 -/
theorem nOp_mul_cre (μ : HatIdx M) : F.nOp μ * F.cre μ = F.cre μ :=
  calc F.nOp μ * F.cre μ
      = (F.cre μ * F.ann μ) * F.cre μ := rfl            -- `def_hat_number_operator`
    _ = F.cre μ * (F.ann μ * F.cre μ) := mat_mult_associative_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = F.cre μ * (1 - F.nOp μ) := by rw [F.ann_mul_cre μ]
                                                        -- `hat_number_operator_idempotent` (2)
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
    _ = F.cre μ - F.cre μ * (F.cre μ * F.ann μ) := rfl  -- `def_hat_number_operator`
    _ = F.cre μ - (F.cre μ * F.cre μ) * F.ann μ := by rw [mat_mult_associative_tensorPow]
                                                        -- `mat_mult_associative`
    _ = F.cre μ - 0 * F.ann μ := by rw [F.cre_sq μ]     -- `hat_number_operator_idempotent` (1) の `(ψ̂_μ^†)^2 = O`
    _ = F.cre μ - 0 := by rw [zero_matrix_mul_tensorPow]
                                                        -- `zero_matrix_is_left_zero_of_mat_mult`
    _ = F.cre μ := matrix_sub_zero_matrix_tensorPow _   -- `matrix_minus_zero_matrix`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の「`ν ≠ μ` では `ε'_ν = ε_ν` なので `A_ν^{ε'} = A_ν^{ε}`」
（`ε' = ε[μ→1]` は `insert μ T`。人手の `A_ν^δ := δ_νn̂_ν + (1 − δ_ν)(I − n̂_ν)` は `hat_joint_eigenspace_decomposition` の
`Q̂_δ` の定義の因子で、Lean の `coefFactor`、`δ_ν` は `epsC`）。 -/
theorem coefFactor_insert_of_ne (T : Finset (HatIdx M)) {μ ν : HatIdx M} (hν : ν ≠ μ) :
    F.coefFactor (insert μ T) ν = F.coefFactor T ν := by
  simp only [coefFactor, epsC, Finset.mem_insert, hν, false_or]

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の `A_μ^{ε} = I − n̂_μ` の 8 行の鎖（`ε_μ = 0`、すなわち `μ ∉ T`）。 -/
theorem coefFactor_eq_one_sub_nOp_of_notMem {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T) :
    F.coefFactor T μ = 1 - F.nOp μ :=
  calc F.coefFactor T μ
      = (0 : ℂ) • F.nOp μ + (1 - 0 : ℂ) • (1 - F.nOp μ) := by
        unfold coefFactor; rw [epsC_of_notMem hμ]       -- `ε_μ = 0`
    _ = (0 : ℂ) • F.nOp μ + (1 + -(0 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`
    _ = (0 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 0) • (1 - F.nOp μ) := by rw [neg_one_mul]
                                                        -- `multiply_by_minus_one`
    _ = (0 : ℂ) • F.nOp μ + (1 + 0 : ℂ) • (1 - F.nOp μ) := by rw [complex_times_zero_is_zero]
                                                        -- `complex_times_zero_is_zero`
    _ = (0 : ℂ) • F.nOp μ + (1 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_zero]
                                                        -- `complex_numbers_form_a_field` の加法の単位元
    _ = 0 + (1 : ℂ) • (1 - F.nOp μ) := by rw [zero_smul_tensorPow]
                                                        -- `zero_scalar_multiple_is_zero_matrix`
    _ = 0 + (1 - F.nOp μ) := by rw [one_smul_tensorPow] -- `scalar_multiple_by_one`
    _ = 1 - F.nOp μ := zero_matrix_plus_matrix_tensorPow _
                                                        -- `zero_matrix_plus_matrix`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の `A_μ^{ε'} = n̂_μ` の 8 行の鎖（`ε'_μ = 1`。`ε' = ε[μ→1]` は `insert μ T`）。 -/
theorem coefFactor_insert_self (T : Finset (HatIdx M)) (μ : HatIdx M) :
    F.coefFactor (insert μ T) μ = F.nOp μ :=
  calc F.coefFactor (insert μ T) μ
      = (1 : ℂ) • F.nOp μ + (1 - 1 : ℂ) • (1 - F.nOp μ) := by
        unfold coefFactor; rw [epsC_of_mem (Finset.mem_insert_self μ T)]
                                                        -- `ε'_μ = 1`
    _ = (1 : ℂ) • F.nOp μ + (1 + -(1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 1) • (1 - F.nOp μ) := by rw [neg_one_mul]
                                                        -- `multiply_by_minus_one`
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_mul_one]
                                                        -- `complex_numbers_form_a_field` の乗法の単位元
    _ = (1 : ℂ) • F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_neg]
                                                        -- `complex_numbers_form_a_field` の加法の逆元
    _ = F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [one_smul_tensorPow]
                                                        -- `scalar_multiple_by_one`
    _ = F.nOp μ + 0 := by rw [zero_smul_tensorPow]      -- `zero_scalar_multiple_is_zero_matrix`
    _ = F.nOp μ := matrix_add_zero_matrix_tensorPow _   -- `matrix_plus_zero_matrix`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の可換性: `Xn̂_ν = n̂_νX` なら `XA_ν^δ = A_ν^δX`。
`have` の `h1`・`h2`・`h3` が人手の前置きの 3 式（`X(I − n̂_ν) = (I − n̂_ν)X` と、`commuting_with_scalar_multiple` を 2 回使った 2 式）、
続く calc が人手の 5 行の鎖である。 -/
theorem commute_coefFactor_of_commute (T : Finset (HatIdx M)) (ν : HatIdx M) {X : TensorPow M}
    (hn : X * F.nOp ν = F.nOp ν * X) : X * F.coefFactor T ν = F.coefFactor T ν * X := by
  have hI : X * 1 = 1 * X :=
    calc X * 1 = X := mul_identity_matrix_tensorPow _   -- `identity_matrix_is_right_unit_of_mat_mult`
      _ = 1 * X := (identity_matrix_mul_tensorPow _).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
  have h1 : X * (1 - F.nOp ν) = (1 - F.nOp ν) * X :=
    mul_sub_eq_sub_mul_of_commute_tensorPow _ _ _ hI hn
                                                        -- `commuting_with_difference`
  have h2 : X * (epsC T ν • F.nOp ν) = (epsC T ν • F.nOp ν) * X :=
    mul_smul_comm_of_commute_tensorPow _ _ _ hn
                                                        -- `commuting_with_scalar_multiple`（`c → δ_ν`、`X → n̂_ν`）
  have h3 : X * ((1 - epsC T ν) • (1 - F.nOp ν)) = ((1 - epsC T ν) • (1 - F.nOp ν)) * X :=
    mul_smul_comm_of_commute_tensorPow _ _ _ h1
                                                        -- `commuting_with_scalar_multiple`（`c → 1 − δ_ν`、`X → I − n̂_ν`）
  calc X * F.coefFactor T ν
      = X * (epsC T ν • F.nOp ν + (1 - epsC T ν) • (1 - F.nOp ν)) := rfl
                                                        -- `A_ν^δ` の置き方
    _ = X * (epsC T ν • F.nOp ν) + X * ((1 - epsC T ν) • (1 - F.nOp ν)) :=
        mul_add_matrix_tensorPow _ _ _                  -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = (epsC T ν • F.nOp ν) * X + ((1 - epsC T ν) • (1 - F.nOp ν)) * X := by
        rw [h2, h3]                                     -- 上の 2 式
    _ = (epsC T ν • F.nOp ν + (1 - epsC T ν) • (1 - F.nOp ν)) * X :=
        (add_mul_matrix_tensorPow _ _ _).symm           -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = F.coefFactor T ν * X := rfl                     -- `A_ν^δ` の置き方

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** が引く `hat_number_operators_commute` (2): `n̂_κn̂_ν = n̂_νn̂_κ`。
人手は `κ ≠ ν` について述べる。`κ = ν` は両辺が同じ積 `n̂_νn̂_ν` である。 -/
theorem commute_nOp_nOp (κ ν : HatIdx M) : F.nOp κ * F.nOp ν = F.nOp ν * F.nOp κ := by
  by_cases h : κ = ν
  · rw [h]
  · exact F.nOp_mul_nOp_of_ne h                         -- `hat_number_operators_commute` (2)

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2**: 可換性を `X → n̂_κ` に使った `n̂_κA_ν^δ = A_ν^δn̂_κ`。 -/
theorem nOp_mul_coefFactor (T : Finset (HatIdx M)) (κ ν : HatIdx M) :
    F.nOp κ * F.coefFactor T ν = F.coefFactor T ν * F.nOp κ :=
  F.commute_coefFactor_of_commute T ν (F.commute_nOp_nOp κ ν)

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の因子の可換性: 可換性を `X → A_κ^δ` に使った `A_κ^δA_ν^δ = A_ν^δA_κ^δ`。 -/
theorem coefFactor_mul_coefFactor (T : Finset (HatIdx M)) (κ ν : HatIdx M) :
    F.coefFactor T κ * F.coefFactor T ν = F.coefFactor T ν * F.coefFactor T κ :=
  F.commute_coefFactor_of_commute T ν (F.nOp_mul_coefFactor T ν κ).symm

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2**: `ν ≠ μ` なら可換性を `X → ψ̂_μ^†` に使った `ψ̂_μ^†A_ν = A_νψ̂_μ^†`
（`hat_number_operators_commute` (1) の `ψ̂_μ^†n̂_ν = n̂_νψ̂_μ^†`）。 -/
theorem cre_mul_coefFactor_of_ne (T : Finset (HatIdx M)) {μ ν : HatIdx M} (hν : ν ≠ μ) :
    F.cre μ * F.coefFactor T ν = F.coefFactor T ν * F.cre μ :=
  F.commute_coefFactor_of_commute T ν (F.commute_cre_nOp (Ne.symm hν))

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2**: `ψ̂_μ^†Π' = Π'ψ̂_μ^†`（`Π' := ∏_{ν≠μ}A_ν`。
人手の `M_col` が Lean の `r + 2`、人手の `μ` が `hatIdxOfFin j`）。`matrix_commuting_with_each_factor_commutes_with_finite_product`
（`X → ψ̂_μ^†`）で、仮定は上の `ψ̂_μ^†A_ν = A_νψ̂_μ^†`（`ν ≠ μ`）。 -/
theorem cre_mul_omittingCoefFactor {r : ℕ} (F : HatFermiSetup (r + 2)) (T : Finset (HatIdx (r + 2)))
    (j : Fin (r + 2)) :
    F.cre (hatIdxOfFin j) * finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
      = finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k)) * F.cre (hatIdxOfFin j) :=
  matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r (F.cre (hatIdxOfFin j))
    (fun k => F.coefFactor T (hatIdxOfFin (skipIndex j k)))
    (fun k => F.cre_mul_coefFactor_of_ne T (fun h => skipIndex_ne j k (hatIdxOfFin_injective h)))

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の `A_μ^{ε}q = q` の 5 行の鎖（`ε_μ = 0`、すなわち `μ ∉ T`）。 -/
theorem coefFactor_mulVec_generator_of_notMem {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T)
    {q : Conf M → ℂ} (hn : F.nOp μ *ᵥ q = 0) : F.coefFactor T μ *ᵥ q = q :=
  calc F.coefFactor T μ *ᵥ q
      = (1 - F.nOp μ) *ᵥ q := by rw [F.coefFactor_eq_one_sub_nOp_of_notMem hμ]
                                                        -- 上の `A_μ^{ε} = I − n̂_μ`
    _ = (1 : TensorPow M) *ᵥ q - F.nOp μ *ᵥ q := (sub_mulVec_tensorPow _ _ _).symm
                                                        -- `matrix_difference_mul_vector`
    _ = q - F.nOp μ *ᵥ q := by rw [identity_matrix_mulVec_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = q - 0 := by rw [hn]                             -- Step 1 の `n̂_μ q = 0`
    _ = q := vec_sub_zero_by_components q                                 -- `matrix_minus_zero_matrix`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の `Π'q = q` の 5 行の鎖。 -/
theorem omittingCoefFactor_mulVec_generator {r : ℕ} (F : HatFermiSetup (r + 2)) {T : Finset (HatIdx (r + 2))}
    {j : Fin (r + 2)} {q : Conf (r + 2) → ℂ} (hA : F.coefFactor T (hatIdxOfFin j) *ᵥ q = q)
    (hqfix : F.Qproj T *ᵥ q = q) :
    finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k)) *ᵥ q = q :=
  calc finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k)) *ᵥ q
      = finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          *ᵥ (F.coefFactor T (hatIdxOfFin j) *ᵥ q) := by rw [hA]
                                                        -- 上の `A_μ^{ε}q = q`
    _ = (finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          * F.coefFactor T (hatIdxOfFin j)) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = finiteMatrixProduct (r + 1) (fun k => F.coefFactor T (hatIdxOfFin k)) *ᵥ q := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          (fun k _ => F.coefFactor_mul_coefFactor T (hatIdxOfFin j) (hatIdxOfFin k))]
                                                        -- `moving_one_factor_of_finite_product_to_the_end` と因子の可換性
    _ = F.Qproj T *ᵥ q := rfl                           -- `Q̂_ε` の定義
    _ = q := hqfix                                      -- `Q̂_ε q = q`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2**: 人手の「`ν ≠ μ` で `A_ν^{ε'} = A_ν`」を `Π'` の全ての因子へ同時に使ったもの。 -/
theorem omittingCoefFactor_insert {r : ℕ} (F : HatFermiSetup (r + 2)) (T : Finset (HatIdx (r + 2))) (j : Fin (r + 2)) :
    finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor (insert (hatIdxOfFin j) T) (hatIdxOfFin k))
      = finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k)) := by
  rw [finiteMatrixProductOmitting_def_tensorPow, finiteMatrixProductOmitting_def_tensorPow]
  exact congrArg (finiteMatrixProduct r) (funext fun k =>
    F.coefFactor_insert_of_ne T (fun h => skipIndex_ne j k (hatIdxOfFin_injective h)))

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の `Q̂_{ε'}(ψ̂_μ^† q) = ψ̂_μ^† q` の 10 行の鎖（`ε' := ε[μ→1]` は `insert μ T`、
人手の `μ` が `hatIdxOfFin j`）。 -/
theorem Qproj_insert_mulVec_cre_mulVec_generator {r : ℕ} (F : HatFermiSetup (r + 2)) {T : Finset (HatIdx (r + 2))}
    {j : Fin (r + 2)} {q : Conf (r + 2) → ℂ}
    (hP : finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k)) *ᵥ q = q) :
    F.Qproj (insert (hatIdxOfFin j) T) *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q) = F.cre (hatIdxOfFin j) *ᵥ q :=
  calc F.Qproj (insert (hatIdxOfFin j) T) *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q)
      = finiteMatrixProduct (r + 1) (fun k => F.coefFactor (insert (hatIdxOfFin j) T) (hatIdxOfFin k))
          *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q) := rfl         -- `Q̂_{ε'}` の定義
    _ = (finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          * F.coefFactor (insert (hatIdxOfFin j) T) (hatIdxOfFin j)) *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r j
          (fun k => F.coefFactor (insert (hatIdxOfFin j) T) (hatIdxOfFin k))
          (fun k _ => F.coefFactor_mul_coefFactor (insert (hatIdxOfFin j) T) (hatIdxOfFin j) (hatIdxOfFin k)),
          F.omittingCoefFactor_insert T j]
                                                        -- `moving_one_factor_of_finite_product_to_the_end` と因子の可換性、
                                                        -- `ν ≠ μ` で `A_ν^{ε'} = A_ν`
    _ = (finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          * F.nOp (hatIdxOfFin j)) *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q) := by
        rw [F.coefFactor_insert_self T (hatIdxOfFin j)] -- 上の `A_μ^{ε'} = n̂_μ`
    _ = finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          *ᵥ (F.nOp (hatIdxOfFin j) *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q)) :=
        mat_mult_associative_mulVec_tensorPow _ _ _     -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          *ᵥ ((F.nOp (hatIdxOfFin j) * F.cre (hatIdxOfFin j)) *ᵥ q) := by
        rw [← mat_mult_associative_mulVec_tensorPow (F.nOp (hatIdxOfFin j)) (F.cre (hatIdxOfFin j)) q]
                                                        -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          *ᵥ (F.cre (hatIdxOfFin j) *ᵥ q) := by
        rw [F.nOp_mul_cre (hatIdxOfFin j)]              -- Step 2 冒頭の `n̂_μψ̂_μ^† = ψ̂_μ^†`
    _ = (finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))
          * F.cre (hatIdxOfFin j)) *ᵥ q := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (F.cre (hatIdxOfFin j)
          * finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k))) *ᵥ q := by
        rw [F.cre_mul_omittingCoefFactor T j]           -- 上の `ψ̂_μ^†Π' = Π'ψ̂_μ^†`
    _ = F.cre (hatIdxOfFin j)
          *ᵥ (finiteMatrixProductOmitting_tensorPow r j (fun k => F.coefFactor T (hatIdxOfFin k)) *ᵥ q) :=
        mat_mult_associative_mulVec_tensorPow _ _ _     -- `mat_mult_associative`
    _ = F.cre (hatIdxOfFin j) *ᵥ q := by rw [hP]        -- 上の `Π'q = q`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 2** の結論: `μ ∉ T`・`Q̂_ε q = q` なら `Q̂_{ε'}(ψ̂_μ^† q) = ψ̂_μ^† q`。
`HatFermiSetup` の `M_col ≥ 2` で `M = r + 2` と書き、`μ = hatIdxOfFin j` と取って、人手の 3 本の鎖
（`coefFactor_mulVec_generator_of_notMem`・`omittingCoefFactor_mulVec_generator`・`Qproj_insert_mulVec_cre_mulVec_generator`。
`n̂_μ q = 0` は Step 1 の鎖）をつなぐ。 -/
theorem Qproj_insert_mulVec_cre_mulVec_of_notMem {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T)
    {q : Conf M → ℂ} (hqfix : F.Qproj T *ᵥ q = q) :
    F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q) = F.cre μ *ᵥ q := by
  have hn := F.nOp_mulVec_generator_eq_zero hμ hqfix   -- Step 1 の `n̂_μ q = 0`
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by have := F.hM; omega⟩
  obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective μ
  exact F.Qproj_insert_mulVec_cre_mulVec_generator
    (F.omittingCoefFactor_mulVec_generator (F.coefFactor_mulVec_generator_of_notMem hμ hn) hqfix)

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2) Step 3** の後半: (1) を `ε' := ε[μ→1]`（`insert μ T`）に使った
`η̂_{ε'}(ψ̂_μ^† q) = (−η̂)(ψ̂_μ^† q)` の 6 行の鎖。 -/
theorem eta_insert_smul_cre_mulVec_generator {T : Finset (HatIdx M)} {μ : HatIdx M} {q : Conf M → ℂ} {η : ℂ}
    (h2 : F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q) = F.cre μ *ᵥ q)
    (h3 : epsilon M *ᵥ (F.cre μ *ᵥ q) = (-η) • (F.cre μ *ᵥ q)) :
    F.eta (insert μ T) • (F.cre μ *ᵥ q) = (-η) • (F.cre μ *ᵥ q) :=
  calc F.eta (insert μ T) • (F.cre μ *ᵥ q)
      = F.eta (insert μ T) • (F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q)) := by rw [h2]
                                                        -- Step 2 の `Q̂_{ε'}(ψ̂_μ^† q) = ψ̂_μ^† q`
    _ = (F.eta (insert μ T) • F.Qproj (insert μ T)) *ᵥ (F.cre μ *ᵥ q) :=
        (smul_mulVec_tensorPow _ _ _).symm              -- `scalar_multiple_factors_out_of_left_factor`
    _ = (epsilon M * F.Qproj (insert μ T)) *ᵥ (F.cre μ *ᵥ q) := by rw [F.epsilon_mul_Qproj]
                                                        -- (1) の `εQ̂_{ε'} = η̂_{ε'}Q̂_{ε'}`
    _ = epsilon M *ᵥ (F.Qproj (insert μ T) *ᵥ (F.cre μ *ᵥ q)) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = epsilon M *ᵥ (F.cre μ *ᵥ q) := by rw [h2]       -- Step 2 の `Q̂_{ε'}(ψ̂_μ^† q) = ψ̂_μ^† q`
    _ = (-η) • (F.cre μ *ᵥ q) := h3                     -- 上の式変形

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (2)**: `μ ∉ T`（`ε_μ = 0`）なら `η̂_{ε[μ→1]} = −η̂_ε`。
`hat_Q_has_nonzero_fixed_column` で `q ≠ 0` と `Q̂_ε q = q` を満たす `q` を取り、冒頭の 5 行で `εq = η̂_ε q`、Step 1 で `ψ̂_μ^† q ≠ 0`、
Step 2 で `Q̂_{ε'}(ψ̂_μ^† q) = ψ̂_μ^† q`、Step 3 で `η̂_{ε'}(ψ̂_μ^† q) = (−η̂_ε)(ψ̂_μ^† q)` を出し、`ψ̂_μ^† q ≠ 0` で約す。 -/
theorem eta_insert {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T) :
    F.eta (insert μ T) = -F.eta T := by
  obtain ⟨q, hq0, hqfix, _⟩ := F.hat_Q_has_nonzero_fixed_column T
                                                        -- `hat_Q_has_nonzero_fixed_column`: `q ≠ 0` と `Q̂_ε q = q`
  have hεq := F.epsilon_mulVec_generator_eq_eta_smul hqfix
                                                        -- (2) の冒頭の `εq = η̂_ε q`
  have h1 := F.cre_mulVec_generator_ne_zero hμ hq0 hqfix
                                                        -- Step 1: `ψ̂_μ^† q ≠ 0`
  have h2 := F.Qproj_insert_mulVec_cre_mulVec_of_notMem hμ hqfix
                                                        -- Step 2: `Q̂_{ε'}(ψ̂_μ^† q) = ψ̂_μ^† q`
  have h3 := F.eta_insert_smul_cre_mulVec_generator h2 (F.epsilon_mulVec_cre_mulVec_generator hεq)
                                                        -- Step 3: `η̂_{ε'}(ψ̂_μ^† q) = (−η̂_ε)(ψ̂_μ^† q)`
  exact smul_generator_cancel h1 h3                     -- 0 でない成分を比べる

/-! ## 本文 (3): `η̂_ε = η̂_{(1,…,1)}(-1)^{M-|ε|}` -/

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (3)** の帰納法の段の 1 行目の根拠: (2) の両辺に `−1` を掛けた `η̂_ε = −η̂_{ε'}`。 -/
theorem eta_eq_neg_eta_insert {T : Finset (HatIdx M)} {μ : HatIdx M} (hμ : μ ∉ T) :
    F.eta T = -F.eta (insert μ T) :=
  calc F.eta T = -(-F.eta T) := (complex_double_negation _).symm -- 符号反転を二回すると元に戻る
    _ = -F.eta (insert μ T) := by rw [F.eta_insert hμ]  -- (2)

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (3) の `k := M_col − |ε|` についての帰納法**。`|ε| ≤ M_col` なので、
人手の整数の差 `M_col − |ε|` と Lean の自然数の差 `M - numberOfOnesOfHatWord T` は一致する。 -/
theorem eta_eq_eta_univ_mul_of_sub_card (k : ℕ) :
    ∀ T : Finset (HatIdx M), M - numberOfOnesOfHatWord T = k → F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord T) := by
  induction k with
  | zero =>
      intro T hk
      change M - T.card = 0 at hk
      -- `k = 0` なら全ての `μ` で `ε_μ = 1`、すなわち `ε = (1,…,1)`
      have hT : T = Finset.univ := by
        apply Finset.eq_univ_of_card
        have hle : T.card ≤ M := by
          simpa [HatIdx.card] using Finset.card_le_univ T
        rw [HatIdx.card]
        omega
      calc F.eta T = F.eta Finset.univ := by rw [hT]     -- `ε = (1,…,1)`
        _ = F.eta Finset.univ * 1 := (complex_numbers_form_a_field_mul_one _).symm    -- `complex_numbers_form_a_field` の積の単位元
        _ = F.eta Finset.univ * (-1 : ℂ) ^ 0 := by rw [(complex_pow_zero_and_succ _).1]
                                                          -- `def_power_of_complex_number` の `z^0 := 1_ℂ`
        _ = F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord T) := by
          simp only [numberOfOnesOfHatWord, hk]
                                                          -- `0 = M_col − |ε|`
  | succ k ih =>
      intro T hk
      -- `k ≥ 1` より `ε_μ = 0` なる `μ` が取れる
      obtain ⟨μ, hμ⟩ : ∃ μ, μ ∉ T := by
        by_contra hall
        have hT : T = Finset.univ :=
          Finset.eq_univ_iff_forall.2 fun μ => by_contra fun hμ => hall ⟨μ, hμ⟩
        rw [hT, numberOfOnesOfHatWord, Finset.card_univ, HatIdx.card, Nat.sub_self] at hk
        omega
      -- `|ε'| = |ε| + 1`、すなわち `M_col − |ε'| = k − 1`
      have hcard : numberOfOnesOfHatWord (insert μ T) = numberOfOnesOfHatWord T + 1 :=
        Finset.card_insert_of_notMem hμ
      have hk' : M - numberOfOnesOfHatWord (insert μ T) = k := by rw [hcard]; omega
      have hpos : 1 ≤ M - numberOfOnesOfHatWord T := by omega
      calc F.eta T = -F.eta (insert μ T) := F.eta_eq_neg_eta_insert hμ
                                                          -- (2)
        _ = -(F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord (insert μ T))) := by rw [ih (insert μ T) hk']
                                                          -- 帰納法の仮定
        _ = -(F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord T - 1)) := by rw [hcard, Nat.sub_add_eq]
                                                          -- `|ε'| = |ε| + 1`
        _ = (-1) * (F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord T - 1)) := (neg_one_mul _).symm
                                                          -- `multiply_by_minus_one`
        _ = (F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord T - 1)) * (-1) := complex_numbers_form_a_field_mul_comm _ _
                                                          -- `complex_numbers_form_a_field` の積の可換律
        _ = F.eta Finset.univ * ((-1 : ℂ) ^ (M - numberOfOnesOfHatWord T - 1) * (-1)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                          -- `complex_numbers_form_a_field` の積の結合律
        _ = F.eta Finset.univ * (-1 : ℂ) ^ (M - numberOfOnesOfHatWord T) := by
            rw [← (complex_pow_zero_and_succ _).2, Nat.sub_add_cancel hpos]
                                                          -- `def_power_of_complex_number` の `z^{m+1} = z^m z`

/-- **本文 `epsilon_eigenvalue_on_hat_Q` (3)**: `η̂_ε = η̂_{(1,…,1)}(-1)^{M-|ε|}`。 -/
theorem eta_eq_eta_univ_mul (T : Finset (HatIdx M)) :
    F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) := by
  simpa only [numberOfOnesOfHatWord] using
    F.eta_eq_eta_univ_mul_of_sub_card (M - numberOfOnesOfHatWord T) T rfl

/-- **本文 `epsilon_eigenvalue_on_hat_Q`**（主の宣言。(1)〜(3) を `∧` で束ねる）:
(1) `εQ̂_ε = η̂Q̂_ε` なる `η̂ ∈ {±1}` はただ一つで、それを `η̂_ε` と書くと `η̂_ε ∈ {±1}`・`εQ̂_ε = η̂_εQ̂_ε`、
(2) `ε_μ = 0` なら `η̂_{ε[μ→1]} = −η̂_ε`、(3) `η̂_ε = η̂_{(1,…,1)}(−1)^{M_col−|ε|}`。 -/
theorem epsilon_eigenvalue_on_hat_Q :
    (∀ T : Finset (HatIdx M),
      (∃! η : ℂ, (η = 1 ∨ η = -1) ∧ epsilon M * F.Qproj T = η • F.Qproj T) ∧
      (F.eta T = 1 ∨ F.eta T = -1) ∧ epsilon M * F.Qproj T = F.eta T • F.Qproj T) ∧
    (∀ (T : Finset (HatIdx M)) (μ : HatIdx M), μ ∉ T → F.eta (insert μ T) = -F.eta T) ∧
    (∀ T : Finset (HatIdx M), F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card)) := by
  refine ⟨fun T => ⟨?_, F.eta_mem T, F.epsilon_mul_Qproj T⟩, fun T μ hμ => F.eta_insert hμ,
    F.eta_eq_eta_univ_mul⟩
  obtain ⟨η, hpm, hmat⟩ := F.exists_eta T
  refine ⟨η, ⟨hpm, hmat⟩, fun η' h' => ?_⟩
  rw [F.eta_unique h'.2, F.eta_unique hmat]             -- `η̂' = η̂_ε = η̂`

end HatFermiSetup

end Ising2D
