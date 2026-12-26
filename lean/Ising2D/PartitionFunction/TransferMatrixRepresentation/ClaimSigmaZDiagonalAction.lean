/-
# `σ^z_m` の基底 `f_{ι(μ)}` への作用（対角性）

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `bridge_002_claim_sigma_z_diagonal_action`（ラベル **`sigma_z_diagonal_action`**）:
  `σ^z_m f_{ι(μ)} = μ(m)_ℂ f_{ι(μ)}`
* `transfer_matrix_claim_sigma_z_product_action`（ラベル `sigma_z_product_action`）:
  `σ^z_m σ^z_{m'} f_{ι(μ)} = μ(m)_ℂ μ(m')_ℂ f_{ι(μ)}`
* `transfer_matrix_claim_site_sigma_z_is_diagonal`（ラベル `site_sigma_z_is_diagonal`）:
  `σ^z_m` は対角行列（`def_diagonal_matrix`）
* `transfer_matrix_claim_site_sigma_z_product_is_diagonal`（ラベル `site_sigma_z_product_is_diagonal`）:
  `σ^z_m σ^z_{m'}` は対角行列
* `transfer_matrix_claim_site_sigma_z_product_diagonal_entry`（ラベル `site_sigma_z_product_diagonal_entry`）:
  `(σ^z_m σ^z_{m'})_{ι(μ),ι(μ)} = μ(m)_ℂ μ(m')_ℂ`

Lean の定理との対応:

* `sigmaZ_eq_diagonal` ↔ `site_sigma_z_is_diagonal`（対角成分が `sgn(I m)` であることも含む）
* `sigmaZ_mulVec_basisVec` ↔ `sigma_z_diagonal_action`（人手の場合分けは `pauliZ_mulVec_single`、最後の 6 行の鎖は同じ順の `calc`）
* `basisVec_apply_self` ↔ `config_basis_vector_own_component`（人手の 4 行と同じ順）
* `sigmaZ_mul_sigmaZ_apply_of_ne` ↔ `site_sigma_z_product_is_diagonal`（成分で述べた形。人手の準備と 3 行と同じ順）
* `sigmaZ_mul_sigmaZ_apply_configBasisIso_self` ↔ `site_sigma_z_product_diagonal_entry`（人手の 8 行と同じ順）
* `sigmaZ_mul_sigmaZ_mulVec_basisVec` ↔ `sigma_z_product_action`（人手の 6 行と同じ順:
  `mat_mult_associative_mulVec_tensorPow`（`mat_mult_associative`）→ 作用 →
  `mulVec_smul_from_matrix`（`scalar_multiple_factors_out_of_right_factor`）→ 作用 →
  `scalar_multiple_is_associative_confVec`（`scalar_multiple_is_associative`）→
  `complex_numbers_form_a_field_mul_comm`）

人手と 1 対 1 でないのは `sigmaZ_eq_diagonal` である（`site_sigma_z_product_is_diagonal`・`site_sigma_z_product_diagonal_entry` の具体版は `sigmaZ_mul_sigmaZ_apply_of_ne`・`sigmaZ_mul_sigmaZ_apply_configBasisIso_self` に置いた）。
人手は、場合分け（`σ^z e_{i_m} = μ(m)_ℂ e_{i_m}`）から固有ベクトルの等式を示し、対角性はクロネッカー積の成分の 0 の因子
（`σ_m^z`）と、行列の積の成分の和の各項が 0 であること（`σ_m^zσ_{m'}^z`）から別に示す。
Lean も固有ベクトルの等式（`sigmaZ_mulVec_basisVec`）は人手の場合分けとクロネッカー積の積の規則で示し、対角性（`sigmaZ_eq_diagonal`）は
`siteProd_diagonal` で別に示す。

必要十分版: `Ising2D/NecSuf/SiteDiagonal.lean`（対角性の側、ラベル `site_sigma_z_is_diagonal`）。
そこで確かめたとおり、効いているのは「サイトごとの積 `siteProd` の成分が因子の成分の積である」
ことと「Pauli 行列 `σ^z` が対角行列であること」だけで、`σ^z` の具体的な成分も
複素数であることも効いていない。`siteProd_diagonal` の非対角成分がその特殊化であることは
導出 `ClaimSigmaZDiagonalActionFromNecSuf.lean` が述べる。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerProductRuleOnVectors
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerMultilinear
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 各因子が対角行列なら、クロネッカー積も対角行列で、対角成分は因子の対角成分の積。

非対角成分は人手 `site_sigma_z_is_diagonal` の証明と同じ段で示す: `s ≠ t` なら `s n ≠ t n` となる
サイト `n` があり（`K ≠ L` から `k_n ≠ l_n`）、成分は因子の成分の積（`def_kronecker` (2)、`siteProd_apply`）で、
第 `n` 因子の成分は対角性より `0_ℂ`、積は `finite_product_with_zero_factor_is_zero`
（具体版 `finite_product_with_zero_factor_is_zero`）。 -/
theorem siteProd_diagonal (d : Fin M → Fin 2 → ℂ) :
    siteProd M (fun i => Matrix.diagonal (d i)) =
      Matrix.diagonal (fun I : Conf M => ∏ i : Fin M, d i (I i)) := by
  -- 行列の等号は、`ν^{-1}` で番号へ移した成分ごとの等号（`def_complex_matrices`）
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun k l => ?_
  generalize σ k = s
  generalize σ l = t
  rw [siteProd_apply]
  by_cases h : s = t
  · subst h
    rw [Matrix.diagonal_apply_eq]
    exact Finset.prod_congr rfl fun i _ => Matrix.diagonal_apply_eq _ _
  · rw [Matrix.diagonal_apply_ne _ h]
    -- `K ≠ L` より `k_n ≠ l_n` となる `n` がある
    obtain ⟨n, hn⟩ := Function.ne_iff.mp h
    -- `finite_product_with_zero_factor_is_zero`（第 `n` 因子は対角性より `0_ℂ`）
    exact finite_product_with_zero_factor_is_zero M (by have := n.pos; omega)
      _ n (Matrix.diagonal_apply_ne _ hn)

/-- `σ^z = diagonal (sgn)`。原文の `σ^z e_1 = e_1`, `σ^z e_2 = -e_2` にあたる。 -/
theorem pauliZ_eq_diagonal : pauliZ = Matrix.diagonal sgnC := by
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp [pauliZ, Matrix.diagonal, sgnC, sgn]

/-- 第 `m` 因子のほかが全て `1` の有限積は、第 `m` 因子である（因子を 1 つずつ足す帰納法）。 -/
private theorem finset_prod_single_factor_by_components {ι : Type*} [DecidableEq ι] (s : Finset ι) (m : ι) (f : ι → ℂ) :
    ∏ i ∈ s, (if i = m then f i else 1) = if m ∈ s then f m else 1 := by
  induction s using Finset.induction_on with
  | empty => rw [Finset.prod_empty, if_neg (Finset.notMem_empty m)]
  | insert a s ha ih =>
    rw [Finset.prod_insert ha, ih]
    by_cases h : a = m
    · subst h
      rw [if_pos rfl, if_neg ha, if_pos (Finset.mem_insert_self a s)]
      complex_by_components
    · rw [if_neg h]
      by_cases hs : m ∈ s
      · rw [if_pos hs, if_pos (Finset.mem_insert_of_mem hs)]
        complex_by_components
      · rw [if_neg hs, if_neg fun hm => (Finset.mem_insert.mp hm).elim (fun e => h e.symm) hs]
        complex_by_components

/-- **`σ^z_m` は基底 `(f_I)` に関して対角行列で、`f_I` の固有値は `sgn(I m)`。**
人手の `site_sigma_z_is_diagonal` に当たる。 -/
theorem sigmaZ_eq_diagonal (m : Fin M) :
    sigmaZ m = Matrix.diagonal (fun I : Conf M => sgnC (I m)) := by
  have h : (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) m pauliZ)
      = fun i => Matrix.diagonal (fun k => if i = m then sgnC k else 1) := by
    funext i
    by_cases hi : i = m
    · subst hi; simp [pauliZ_eq_diagonal]
    · simp [hi, Matrix.diagonal_one]
  rw [sigmaZ, siteOp_apply, h, siteProd_diagonal]
  congr 1
  funext I
  rw [finset_prod_single_factor_by_components, if_pos (Finset.mem_univ m)]

/-- 人手 `sigma_z_diagonal_action` の証明の準備と場合分け: `σ^z e_i = sgn(i)_ℂ e_i`
（`e_1 = (1,0)`, `e_2 = (0,1)` は Lean の `Pi.single 0 1`, `Pi.single 1 1`、`sgn(i)_ℂ` は `μ(m) = ±1` の `μ(m)_ℂ`）。
人手の `σ^z e_1 = e_1`・`σ^z e_2 = -e_2` を成分ごとに計算し、零との積・和、体の単位元を
それぞれ本文の具体補題で示す。`1 e_1 = e_1` と `-e_2 = (-1)e_2` は列行列として本文の行列の補題を引く。 -/
theorem pauliZ_mulVec_single (i : Fin 2) :
    pauliZ *ᵥ (Pi.single i (1 : ℂ) : Fin 2 → ℂ) = sgnC i • (Pi.single i (1 : ℂ) : Fin 2 → ℂ) := by
  fin_cases i
  · let e : Fin 2 → ℂ := Pi.single 0 1
    have h : pauliZ *ᵥ e = e := by
      funext j
      fin_cases j
      · calc (pauliZ *ᵥ e) 0
            = pauliZ 0 0 * e 0 + pauliZ 0 1 * e 1 := by rw [mulVec_apply_sum, Fin.sum_univ_two]
          _ = 1 * 1 + 0 * 0 := rfl
          _ = 1 + 0 := by rw [complex_numbers_form_a_field_one_mul, complex_zero_times_is_zero]
          _ = 1 := complex_numbers_form_a_field_add_zero 1
          _ = e 0 := rfl
      · calc (pauliZ *ᵥ e) 1
            = pauliZ 1 0 * e 0 + pauliZ 1 1 * e 1 := by rw [mulVec_apply_sum, Fin.sum_univ_two]
          _ = 0 * 1 + (-1) * 0 := rfl
          _ = 0 + 0 := by rw [complex_zero_times_is_zero, complex_times_zero_is_zero]
          _ = 0 := complex_zero_plus_is_original 0
          _ = e 1 := rfl
    have hv : pauliZ *ᵥ e = (1 : ℂ) • e :=
      h.trans (by
        funext j
        exact (matrix_one_smul_apply (vecToColumn e) j 0).symm)
    have hs : sgnC 0 = 1 := Complex.ofReal_one
    show pauliZ *ᵥ e = sgnC 0 • e
    rw [hs]
    exact hv
  · let e : Fin 2 → ℂ := Pi.single 1 1
    have hnegCast : (((-1 : ℝ) : ℂ)) = (-1 : ℂ) := by norm_num
    have h : pauliZ *ᵥ e = -e := by
      funext j
      fin_cases j
      · calc (pauliZ *ᵥ e) 0
            = pauliZ 0 0 * e 0 + pauliZ 0 1 * e 1 := by rw [mulVec_apply_sum, Fin.sum_univ_two]
          _ = 1 * 0 + 0 * 1 := rfl
          _ = 0 + 0 := by rw [complex_times_zero_is_zero, complex_zero_times_is_zero]
          _ = 0 := complex_zero_plus_is_original 0
          _ = (-1 : ℂ) * 0 := (complex_times_zero_is_zero _).symm
          _ = (((-1 : ℝ) : ℂ)) * e 0 := by rw [hnegCast]; rfl
          _ = -(e 0) := (complex_neg_eq_ofReal_neg_one_mul (e 0)).symm
                                                              -- `multiply_by_minus_one`
          _ = (-e) 0 := (matrix_neg_apply (vecToColumn e) 0 0).symm
                                                              -- `def_matrix_negation`（列行列の成分）
      · calc (pauliZ *ᵥ e) 1
            = pauliZ 1 0 * e 0 + pauliZ 1 1 * e 1 := by rw [mulVec_apply_sum, Fin.sum_univ_two]
          _ = 0 * 0 + (-1) * 1 := rfl
          _ = 0 + (-1) := by rw [complex_zero_times_is_zero, complex_numbers_form_a_field_mul_one]
          _ = -1 := complex_zero_plus_is_original _
          _ = (-1 : ℂ) * 1 := (complex_numbers_form_a_field_mul_one _).symm
          _ = (((-1 : ℝ) : ℂ)) * e 1 := by rw [hnegCast]; rfl
          _ = -(e 1) := (complex_neg_eq_ofReal_neg_one_mul (e 1)).symm
                                                              -- `multiply_by_minus_one`
          _ = (-e) 1 := (matrix_neg_apply (vecToColumn e) 1 0).symm
                                                              -- `def_matrix_negation`（列行列の成分）
    have hv : pauliZ *ᵥ e = (-1 : ℂ) • e :=
      h.trans (by
        funext j
        exact congrArg (fun A : Matrix (Fin 2) (Fin 1) ℂ => A j 0)
          (neg_eq_neg_one_smul_matrix (vecToColumn e)))
    have hs : sgnC 1 = -1 := by rw [← hnegCast]; rfl
    show pauliZ *ᵥ e = sgnC 1 • e
    rw [hs]
    exact hv

/-- `f_I = e_{i_1} ⊠ ⋯ ⊠ e_{i_M}`（`def_end_iso` と `def_kronecker` (1)）。Lean の `basisVec I` は `Pi.single I 1` で
定義してあるので、これは Lean の定義を人手の定義の形へ読み替える段である。 -/
theorem basisVec_eq_vecKron (I : Conf M) :
    basisVec I = vecKron M (fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ)) := by
  funext J
  simp only [basisVec, vecKron_apply, Pi.single_apply]
  rw [complex_finset_prod_indicator_by_components]
  simp only [Finset.mem_univ, true_implies, funext_iff]

/-- **人手 `config_basis_vector_own_component`**: `(f_I)_{ν(I)} = 1_ℂ`。人手の 4 行と同じ順の `calc` である。
Lean のベクトルの添字は `I` そのものなので、人手の `ν(I)` は添字の読み方である。
人手の範囲外の `M = 0` では空積の定義で示す。 -/
theorem basisVec_apply_self (I : Conf M) : basisVec I I = 1 :=
  calc basisVec I I
      = vecKron M (fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ)) I := by
        rw [basisVec_eq_vecKron]                             -- `def_end_iso`
    _ = ∏ k : Fin M, (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ) (I k) :=
        vecKron_apply _ _ _                                  -- `def_kronecker` (1)
    _ = ∏ _k : Fin M, (1 : ℂ) :=
        Finset.prod_congr rfl fun k _ => Pi.single_eq_same _ _
                                                             -- `(e_1)_1 = (e_2)_2 = 1_ℂ` を各因子へ同時に
    _ = 1 := by
      by_cases hM : 1 ≤ M
      · exact finite_product_of_complex_ones M hM           -- `finite_product_of_complex_ones`
      · have hzero : M = 0 := by omega
        subst M
        rw [Finset.univ_eq_empty, Finset.prod_empty]         -- 本文の範囲外の `M = 0`: 項の無い積

/-- **人手 `sigma_z_diagonal_action`** を `I := ι(μ)` の番号で述べた形: `σ^z_m f_I = sgn(i_m)_ℂ f_I`。

人手の最後の 6 行の鎖と同じ順の `calc` である（人手の `M_col ∈ ℤ_{≥1}` は、`m : Fin M` があることから `M = n + 1`）:
`def_site_pauli_matrices` と `def_config_basis_iso`（`basisVec_eq_vecKron`）→ `kronecker_product_rule` (3)（`kronecker_product_rule_mulVec`）→
`identity_matrix_is_left_unit_of_mat_mult` を第 `m` 因子以外へ（`identity_matrix_mulVec`）→ 場合分けの `σ^z e_{i_m} = μ(m)_ℂ e_{i_m}`（`pauliZ_mulVec_single`）→
`kronecker_multilinear` の数ベクトルの場合（`vecKron_update_smul`）→ `def_config_basis_iso`。 -/
theorem sigmaZ_mulVec_basisVec (m : Fin M) (I : Conf M) :
    sigmaZ m *ᵥ basisVec I = sgnC (I m) • basisVec I := by
  obtain ⟨n, rfl⟩ : ∃ n, M = n + 1 := ⟨M - 1, by have := m.pos; omega⟩
  set e : Fin (n + 1) → Fin 2 → ℂ := fun k => (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ) with he
  calc sigmaZ m *ᵥ basisVec I
      = siteProd (n + 1) (Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) m pauliZ)
          *ᵥ vecKron (n + 1) e := by
        rw [sigmaZ, siteOp_apply, basisVec_eq_vecKron]       -- `def_site_pauli_matrices` と `def_config_basis_iso`
    _ = vecKron (n + 1)
          (fun k => Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) m pauliZ k *ᵥ e k) :=
        kronecker_product_rule_mulVec n _ _                  -- `kronecker_product_rule` (3)
    _ = vecKron (n + 1) (Function.update e m (pauliZ *ᵥ e m)) := by
        congr 1
        funext k
        by_cases hk : k = m
        · subst hk
          rw [Function.update_self, Function.update_self]
        · rw [Function.update_of_ne hk, Function.update_of_ne hk, Pi.one_apply]
          exact identity_matrix_mulVec _                     -- `identity_matrix_is_left_unit_of_mat_mult` を第 `m` 因子以外へ同時に
    _ = vecKron (n + 1) (Function.update e m (sgnC (I m) • e m)) := by
        rw [he, pauliZ_mulVec_single]                        -- 上の `σ^z e_{i_m} = μ(m)_ℂ e_{i_m}`
    _ = sgnC (I m) • vecKron (n + 1) (Function.update e m (e m)) :=
        vecKron_update_smul _ _ _ _                          -- `kronecker_multilinear` の数ベクトルの場合（`c = μ(m)_ℂ`）
    _ = sgnC (I m) • basisVec I := by
        rw [Function.update_eq_self, he, basisVec_eq_vecKron] -- `def_config_basis_iso`

private theorem mulVec_smul_from_matrix (a : ℂ) (A : TensorPow M) (v : Conf M → ℂ) :
    A *ᵥ (a • v) = a • (A *ᵥ v) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => A (σ i) (σ j)
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  calc (A *ᵥ (a • v)) (σ i)
      = (Aν * (a • vν)) i 0 := by
        rw [tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ, matrix_mul_apply_sum]
        simp only [Aν, vν, Matrix.smul_apply, Matrix.of_apply, vecToColumn,
          Pi.smul_apply]
    _ = (a • (Aν * vν)) i 0 := congrArg (fun B => B i 0) (mul_smul_matrix a Aν vν)
    _ = (a • (A *ᵥ v)) (σ i) := by
        simp only [matrix_smul_apply, matrix_mul_apply_sum, Pi.smul_apply, smul_eq_mul,
          Aν, vν, Matrix.of_apply, vecToColumn,
          tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ]

theorem sigmaZ_mul_sigmaZ_mulVec_basisVec (m m' : Fin M) (I : Conf M) :
    (sigmaZ m * sigmaZ m') *ᵥ basisVec I = (sgnC (I m) * sgnC (I m')) • basisVec I := by
  calc
    (sigmaZ m * sigmaZ m') *ᵥ basisVec I
        = sigmaZ m *ᵥ (sigmaZ m' *ᵥ basisVec I) :=
          mat_mult_associative_mulVec_tensorPow _ _ _
    _ = sigmaZ m *ᵥ (sgnC (I m') • basisVec I) := by rw [sigmaZ_mulVec_basisVec]
    _ = sgnC (I m') • (sigmaZ m *ᵥ basisVec I) :=
          mulVec_smul_from_matrix _ _ _
    _ = sgnC (I m') • (sgnC (I m) • basisVec I) := by rw [sigmaZ_mulVec_basisVec]
    _ = (sgnC (I m') * sgnC (I m)) • basisVec I :=
          scalar_multiple_is_associative_confVec _ _ _
    _ = (sgnC (I m) * sgnC (I m')) • basisVec I := by
          rw [complex_numbers_form_a_field_mul_comm (sgnC (I m')) (sgnC (I m))]

/-- **人手 `site_sigma_z_product_is_diagonal`**（`def_diagonal_matrix` に沿って成分で述べた形）:
`k ≠ l` なら `(σ^z_m σ^z_{m'})_{kl} = 0_ℂ`。

人手の準備（各 `q` で `(σ^z_m)_{kq}(σ^z_{m'})_{ql} = 0_ℂ`。`q ≠ k` なら `site_sigma_z_is_diagonal` と
`complex_zero_times_is_zero`、`q = k` なら `site_sigma_z_is_diagonal` を `m'` で使い `complex_times_zero_is_zero`）は `hterm`、
3 行の鎖は同じ順の `calc` である。`site_sigma_z_is_diagonal` は `sigmaZ_eq_diagonal` の非対角成分
（`Matrix.diagonal_apply_ne`）、`finite_sum_of_complex_zeros` は `Conf M` に番号を付けて具体版を引く。 -/
theorem sigmaZ_mul_sigmaZ_apply_of_ne (m m' : Fin M) {k l : Conf M} (hkl : k ≠ l) :
    (sigmaZ m * sigmaZ m') k l = 0 := by
  have hterm : ∀ q : Conf M, sigmaZ m k q * sigmaZ m' q l = 0 := fun q => by
    by_cases hq : q ≠ k
    · rw [sigmaZ_eq_diagonal m, Matrix.diagonal_apply_ne _ (Ne.symm hq)]
                                                              -- `site_sigma_z_is_diagonal`
      exact complex_zero_times_is_zero _                      -- `complex_zero_times_is_zero`
    · rw [not_not] at hq
      subst hq
      rw [sigmaZ_eq_diagonal m', Matrix.diagonal_apply_ne _ hkl]
                                                              -- `site_sigma_z_is_diagonal`（`m → m'`）
      exact complex_times_zero_is_zero _                      -- `complex_times_zero_is_zero`
  calc (sigmaZ m * sigmaZ m') k l
      = ∑ q : Conf M, sigmaZ m k q * sigmaZ m' q l := Matrix.mul_apply  -- `mat_mult`
    _ = ∑ _q : Conf M, (0 : ℂ) := Finset.sum_congr rfl fun q _ => hterm q
                                                              -- 準備の各項が `0_ℂ` であることを各 `q` へ
    _ = 0 := by
      haveI : Nonempty (Conf M) := ⟨fun _ => 0⟩
      obtain ⟨r, hr⟩ : ∃ r, Fintype.card (Conf M) = r + 1 :=
        Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
      let e : Conf M ≃ Fin (r + 1) := (Fintype.equivFin (Conf M)).trans (finCongr hr)
      calc
        (∑ _q : Conf M, (0 : ℂ)) = ∑ _j : Fin (r + 1), (0 : ℂ) :=
          (e.symm.sum_comp (fun _ : Conf M => (0 : ℂ))).symm
        _ = 0 := finite_sum_of_complex_zeros r               -- `finite_sum_of_complex_zeros`

/-- **人手 `site_sigma_z_product_diagonal_entry`**: `k := ι(μ)` について
`(σ^z_m σ^z_{m'})_{kk} = μ(m)_ℂ μ(m')_ℂ`。

人手の 8 行と同じ順の `calc` である。準備の「`l ≠ k` なら `(σ^z_mσ^z_{m'})_{kl}(f_{ι(μ)})_l = 0_ℂ`」は `hoff`
（`site_sigma_z_product_is_diagonal` は `sigmaZ_mul_sigmaZ_apply_of_ne`、`complex_zero_times_is_zero` は具体版 `complex_zero_times_is_zero`）。
`config_basis_vector_own_component`（`(f_I)_{ν(I)} = 1_ℂ`）は具体版 `basisVec_apply_self`、`finite_sum_with_single_nonzero_term` は有限型の具体版、`complex_numbers_form_a_field` の
積の単位元はその具体版を引く。`sigma_z_product_action` は
`sigmaZ_mul_sigmaZ_mulVec_basisVec` を `sgnC_configBasisIso`（`sgn(ι(μ)(m)) = μ(m)`）で `μ` の言葉に読んだもの。
Lean のベクトルの添字は `ι(μ)` そのものなので、人手の `k = ν(ι(μ))` の `ν` は添字の読み方である。 -/
theorem sigmaZ_mul_sigmaZ_apply_configBasisIso_self (μ : SpinConf M) (m m' : Fin M) :
    (sigmaZ m * sigmaZ m') (configBasisIso M μ) (configBasisIso M μ)
      = ((μ m : ℝ) : ℂ) * ((μ m' : ℝ) : ℂ) := by
  set k := configBasisIso M μ
  have hoff : ∀ l : Conf M, l ≠ k → (sigmaZ m * sigmaZ m') k l * basisVec k l = 0 :=
    fun l hl => by
      rw [sigmaZ_mul_sigmaZ_apply_of_ne m m' (Ne.symm hl)]   -- `site_sigma_z_product_is_diagonal`
      exact complex_zero_times_is_zero _                      -- `complex_zero_times_is_zero`
  calc (sigmaZ m * sigmaZ m') k k
      = (sigmaZ m * sigmaZ m') k k * 1 := (complex_numbers_form_a_field_mul_one _).symm
                                                              -- `complex_numbers_form_a_field` の積の単位元
    _ = (sigmaZ m * sigmaZ m') k k * basisVec k k := by
        rw [basisVec_apply_self]                             -- `config_basis_vector_own_component`（`I → ι(μ)`）
    _ = ∑ l : Conf M, (sigmaZ m * sigmaZ m') k l * basisVec k l :=
        (finite_sum_with_single_nonzero_term_fintype _ k hoff).symm
                                                              -- `finite_sum_with_single_nonzero_term`（準備の `hoff`）
    _ = ((sigmaZ m * sigmaZ m') *ᵥ basisVec k) k := rfl      -- `mat_mult`
    _ = ((((μ m : ℝ) : ℂ) * ((μ m' : ℝ) : ℂ)) • basisVec k) k := by
        rw [sigmaZ_mul_sigmaZ_mulVec_basisVec, sgnC_configBasisIso, sgnC_configBasisIso]
                                                              -- `sigma_z_product_action`
    _ = ((μ m : ℝ) : ℂ) * ((μ m' : ℝ) : ℂ) * basisVec k k := by
        rw [Pi.smul_apply, smul_eq_mul]                      -- `def_matrix_scalar_multiple`
    _ = ((μ m : ℝ) : ℂ) * ((μ m' : ℝ) : ℂ) * 1 := by
        rw [basisVec_apply_self]                             -- `config_basis_vector_own_component`（`I → ι(μ)`）
    _ = ((μ m : ℝ) : ℂ) * ((μ m' : ℝ) : ℂ) := complex_numbers_form_a_field_mul_one _
                                                              -- `complex_numbers_form_a_field` の積の単位元

/-- 原文の主張をスピン配置 `μ ∈ 𝔐` の言葉で書いた形
（`sgn(ι(μ)(m)) = μ(m)` を代入したもの）。 -/
theorem sigmaZ_mulVec_basisVec_spin (m : Fin M) (μ : SpinConf M) :
    sigmaZ m *ᵥ basisVec (configBasisIso M μ) =
      (((μ m : ℝ) : ℂ)) • basisVec (configBasisIso M μ) := by
  rw [sigmaZ_mulVec_basisVec, sgnC_configBasisIso]

end Ising2D
