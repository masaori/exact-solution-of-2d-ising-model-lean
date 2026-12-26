/-
# 行列から線型写像への写像 `end : Mat(2^M, ℂ) → End(𝓕)`（**具体版**）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_005_definition_end_isomorphism`、ラベル **`def_end_iso`**）

## 人手の定義との対応

| 人手 | Lean |
| --- | --- |
| `𝓕 := ℂ^{2^M}` | `Conf M → ℂ`（添字 `I : Conf M` が人手の番号 `ν(I)` を表す。`def_kronecker` の Lean と同じ） |
| `e_1 := (1,0)`, `e_2 := (0,1)` | `Pi.single i 1 : Fin 2 → ℂ`（Lean の `Fin 2` は 0 始まり） |
| `E_{ij}`（`(i,j)` 成分が `1` で他が `0`） | `Matrix.single i j 1` |
| `f_I := e_{i_1} ⊠ ⋯ ⊠ e_{i_M}` | `endBasisVec I`（`def_kronecker` (1) の `vecKron`） |
| `E_{I,J} := E_{i_1j_1} ⊠ ⋯ ⊠ E_{i_Mj_M}` | `endBasisMat I J`（`def_kronecker` (2) の `siteProd`） |
| `Θ_{I,J}`（基底 `f_K` 上の値 `Θ_{I,J}(f_K) = f_I (K=J)`, `0 (K≠J)` で定まる線型写像） | `endTheta I J` |
| `end(E_{I,J}) := Θ_{I,J}` を線型に拡張した `end` | `endMap` |

`End(𝓕)` の元（`𝓕` 上の `ℂ`-線型写像）は、Lean では写像 `(Conf M → ℂ) → (Conf M → ℂ)` と、和とスカラー倍を保つことの
等式（`endTheta_add`・`endTheta_smul`・`endMap_apply_smul`）で表す。
基底上の値から線型に拡張した写像は、`v` の基底 `(f_K)` による係数 `v_K`（`v = Σ_K v_K f_K`。`sum_smul_endBasisVec`）を
使って `Θ_{I,J}(v) := Σ_K v_K Θ_{I,J}(f_K)` と書き下し、`end` も `A` の基底 `(E_{I,J})` による係数 `A_{I,J}`
（`A = Σ_{I,J} A_{I,J} E_{I,J}`。`sum_smul_endBasisMat`）を使って `end(A) := Σ_{I,J} A_{I,J} Θ_{I,J}` と書き下す。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionKroneckerProductOfVectors

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- **人手 `def_end_iso` の `f_I := e_{i_1} ⊠ ⋯ ⊠ e_{i_M} ∈ 𝓕`**（`def_kronecker` (1) のクロネッカー積）。 -/
noncomputable def endBasisVec (I : Conf M) : Conf M → ℂ :=
  vecKron M (fun m => (Pi.single (I m) (1 : ℂ) : Fin 2 → ℂ))

/-- **人手 `def_end_iso` の `E_{I,J} := E_{i_1j_1} ⊠ ⋯ ⊠ E_{i_Mj_M} ∈ Mat(2^M, ℂ)`**（`def_kronecker` (2) のクロネッカー積）。 -/
noncomputable def endBasisMat (I J : Conf M) : TensorPow M :=
  siteProd M (fun m => Matrix.single (I m) (J m) (1 : ℂ))

/-- **人手 `def_end_iso` の `Θ_{I,J} ∈ End(𝓕)`**: 基底上の値 `Θ_{I,J}(f_K) := f_I (K = J)`, `0 (K ≠ J)` を、
`v = Σ_K v_K f_K` の係数で線型に拡張した写像。 -/
noncomputable def endTheta (I J : Conf M) (v : Conf M → ℂ) : Conf M → ℂ :=
  ∑ K : Conf M, v K • (if K = J then endBasisVec I else 0)

/-- **人手 `def_end_iso` の `end : Mat(2^M, ℂ) → End(𝓕)`**: `end(E_{I,J}) := Θ_{I,J}` を、
`A = Σ_{I,J} A_{I,J} E_{I,J}` の係数で `ℂ`-線型に拡張した写像。 -/
noncomputable def endMap (A : TensorPow M) (v : Conf M → ℂ) : Conf M → ℂ :=
  ∑ I : Conf M, ∑ J : Conf M, A I J • endTheta I J v

/-! ## 数ベクトルの有限和（`def_finite_sum_of_matrices` の成分ごとの和の、有限集合の元の個数の帰納法） -/

section VectorSums
variable {ι κ : Type*}

/-- `∑_i (v_i + w_i) = ∑_i v_i + ∑_i w_i`。 -/
theorem vec_finset_sum_add_by_components (s : Finset ι) (v w : ι → κ → ℂ) :
    ∑ i ∈ s, (v i + w i) = ∑ i ∈ s, v i + ∑ i ∈ s, w i := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]
      exact (vec_add_zero_by_components _).symm
  | insert a t ha ih =>
      rw [Finset.sum_insert ha, Finset.sum_insert ha, Finset.sum_insert ha, ih]
      funext k
      simp only [Pi.add_apply]
      complex_by_components

/-- `∑_i (v_i - w_i) = ∑_i v_i - ∑_i w_i`。 -/
theorem vec_finset_sum_sub_by_components (s : Finset ι) (v w : ι → κ → ℂ) :
    ∑ i ∈ s, (v i - w i) = ∑ i ∈ s, v i - ∑ i ∈ s, w i := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]
      funext k
      simp only [Pi.sub_apply, Pi.zero_apply]
      complex_by_components
  | insert a t ha ih =>
      rw [Finset.sum_insert ha, Finset.sum_insert ha, Finset.sum_insert ha, ih]
      funext k
      simp only [Pi.add_apply, Pi.sub_apply]
      complex_by_components

/-- `c ∑_i v_i = ∑_i c v_i`。 -/
theorem vec_smul_finset_sum_by_components (c : ℂ) (s : Finset ι) (v : ι → κ → ℂ) :
    c • ∑ i ∈ s, v i = ∑ i ∈ s, c • v i := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty, Finset.sum_empty]
      funext k
      simp only [Pi.smul_apply, Pi.zero_apply, smul_eq_mul]
      complex_by_components
  | insert a t ha ih =>
      rw [Finset.sum_insert ha, Finset.sum_insert ha, ← ih]
      funext k
      simp only [Pi.smul_apply, Pi.add_apply, smul_eq_mul]
      complex_by_components

/-- 零ベクトルだけの有限和は零ベクトルである。 -/
theorem vec_finset_sum_zero_by_components (s : Finset ι) (v : ι → κ → ℂ) (h : ∀ i ∈ s, v i = 0) :
    ∑ i ∈ s, v i = 0 := by
  classical
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty]
  | insert a t ha ih =>
      rw [Finset.sum_insert ha, h a (Finset.mem_insert_self a t), ih fun i hi => h i (Finset.mem_insert_of_mem hi),
        vec_add_zero_by_components]

/-- `i₀` 以外の項が全て零ベクトルなら、有限和は `i₀` の項に等しい。 -/
theorem vec_finset_sum_single_by_components [Fintype ι] (i₀ : ι) (v : ι → κ → ℂ) (h : ∀ i, i ≠ i₀ → v i = 0) :
    ∑ i, v i = v i₀ := by
  classical
  rw [← Finset.add_sum_erase Finset.univ v (Finset.mem_univ i₀),
    vec_finset_sum_zero_by_components _ v fun i hi => h i (Finset.ne_of_mem_erase hi), vec_add_zero_by_components]

end VectorSums

/-! ## 定義から直ちに読める式 -/

/-- 人手 `end_agrees_with_matrix_vector_product` の準備の 1 本目の鎖 `(f_K)_{ν(L)} = δ_{K,L}`:
`def_kronecker` (1) で `Π_m (e_{k_m})_{l_m}`、`(e_i)_j = δ_{i,j}` を各因子へ同時に適用し、`δ_{K,L} = Π_m δ_{k_m,l_m}`。 -/
theorem endBasisVec_apply (K L : Conf M) : endBasisVec K L = if K = L then 1 else 0 := by
  rw [endBasisVec, vecKron_apply]                       -- `def_kronecker` (1)
  simp only [Pi.single_apply]                            -- `(e_i)_j = δ_{i,j}` を各因子へ
  rw [complex_finset_prod_indicator_by_components]                                 -- `Π_m δ_{k_m,l_m}`
  simp only [Finset.mem_univ, true_implies]
  by_cases h : K = L                                     -- `δ_{K,L} = Π_m δ_{k_m,l_m}`
  · subst h; simp
  · rw [if_neg (fun hc => h (funext fun m => (hc m).symm)), if_neg h]

/-- 人手 `end_agrees_with_matrix_vector_product` の準備の 2 本目の鎖 `(E_{I,J})_{ν(K),ν(L)} = δ_{I,K} δ_{J,L}`:
`def_kronecker` (2) で `Π_m (E_{i_mj_m})_{k_ml_m}`、`(E_{ij})_{kl} = δ_{i,k}δ_{j,l}` を各因子へ同時に適用し、因子をまとめる。 -/
theorem endBasisMat_apply (I J K L : Conf M) :
    endBasisMat I J K L = if I = K ∧ J = L then 1 else 0 := by
  rw [endBasisMat, siteProd_apply]                       -- `def_kronecker` (2)
  simp only [Matrix.single_apply]                        -- `(E_{ij})_{kl} = δ_{i,k}δ_{j,l}` を各因子へ
  rw [complex_finset_prod_indicator_by_components]
  simp only [Finset.mem_univ, true_implies]
  by_cases h : I = K ∧ J = L                             -- `δ_{I,K}δ_{J,L} = Π_m δ_{i_m,k_m} δ_{j_m,l_m}`
  · obtain ⟨rfl, rfl⟩ := h; simp
  · rw [if_neg h, if_neg]
    intro hc
    exact h ⟨funext fun m => (hc m).1, funext fun m => (hc m).2⟩

/-- 人手 `def_end_iso` の `Θ_{I,J}(f_K) = δ_{J,K} f_I`（`Θ_{I,J}` の定義の基底上の値）。 -/
theorem endTheta_endBasisVec (I J K : Conf M) :
    endTheta I J (endBasisVec K) = if K = J then endBasisVec I else 0 := by
  rw [endTheta, vec_finset_sum_single_by_components K]
  · rw [endBasisVec_apply, if_pos rfl, vec_one_smul_by_components]
  · intro L hL
    rw [endBasisVec_apply, if_neg (fun h => hL h.symm), vec_zero_smul_by_components]

/-- `Θ_{I,J}` は和を保つ（`Θ_{I,J} ∈ End(𝓕)`）。 -/
theorem endTheta_add (I J : Conf M) (v w : Conf M → ℂ) :
    endTheta I J (v + w) = endTheta I J v + endTheta I J w := by
  simp only [endTheta, Pi.add_apply, vec_add_smul_by_components, vec_finset_sum_add_by_components]

/-- `Θ_{I,J}` はスカラー倍を保つ（`Θ_{I,J} ∈ End(𝓕)`）。 -/
theorem endTheta_smul (I J : Conf M) (c : ℂ) (v : Conf M → ℂ) :
    endTheta I J (c • v) = c • endTheta I J v := by
  simp only [endTheta, vec_smul_finset_sum_by_components]
  refine Finset.sum_congr rfl fun K _ => ?_
  funext L
  simp only [Pi.smul_apply, smul_eq_mul]
  complex_by_components

/-- `end(A)` はスカラー倍を保つ（`end(A) ∈ End(𝓕)`。`Θ_{I,J}` のスカラー倍の保存を各項へ）。 -/
theorem endMap_apply_smul (A : TensorPow M) (c : ℂ) (v : Conf M → ℂ) :
    endMap A (c • v) = c • endMap A v := by
  simp only [endMap, endTheta_smul, vec_smul_finset_sum_by_components]
  refine Finset.sum_congr rfl fun I _ => Finset.sum_congr rfl fun J _ => ?_
  funext L
  simp only [Pi.smul_apply, smul_eq_mul]
  complex_by_components

/-- 数ベクトルを一列行列として読んで `finite_sum_of_matrices_entrywise` を当てる。 -/
theorem vector_sum_apply_from_matrix {ι : Type*} [Fintype ι]
    (X : ι → Conf M → ℂ) (L : Conf M) :
    (∑ i, X i) L = ∑ i, X i L := by
  classical
  let col : (Conf M → ℂ) → Matrix (Conf M) (Fin 1) ℂ := fun w => Matrix.of (fun K _ => w K)
  -- 一列行列として読むことは、成分ごとの和を保つ
  have hsum : ∀ s : Finset ι, col (∑ i ∈ s, X i) = ∑ i ∈ s, col (X i) := by
    intro s
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty]; rfl
    | insert a t ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, ← ih]; rfl
  have hentry := finite_sum_of_matrices_entrywise_fintype (fun i => col (X i)) L (0 : Fin 1)
  calc (∑ i, X i) L
      = col (∑ i, X i) L 0 := rfl
    _ = (∑ i, col (X i)) L 0 := by rw [hsum]
    _ = ∑ i, col (X i) L 0 := hentry
    _ = ∑ i, X i L := rfl

/-- 人手 `end_agrees_with_matrix_vector_product` の準備「基底による展開」の 2 本目: `v = Σ_K v_K f_K`
（`finite_sum_of_matrices_entrywise`・`def_matrix_scalar_multiple` を各項へ、`(f_K)_L = δ_{K,L}`、`δ` の和）。 -/
theorem sum_smul_endBasisVec (v : Conf M → ℂ) : ∑ K : Conf M, v K • endBasisVec K = v := by
  funext L
  rw [vector_sum_apply_from_matrix, finite_sum_with_single_nonzero_term_fintype _ L]
  · rw [Pi.smul_apply, endBasisVec_apply, if_pos rfl, smul_eq_mul, complex_numbers_form_a_field_mul_one]
  · intro K hK
    rw [Pi.smul_apply, endBasisVec_apply, if_neg hK, smul_eq_mul]; complex_by_components

/-- 人手 `end_agrees_with_matrix_vector_product` の準備「基底による展開」の 1 本目: `A = Σ_{I,J} A_{I,J} E_{I,J}`
（`finite_sum_of_matrices_entrywise`・`def_matrix_scalar_multiple` を各項へ、`(E_{I,J})_{K,L} = δ_{I,K}δ_{J,L}`、`δ` の和）。 -/
theorem sum_smul_endBasisMat (A : TensorPow M) :
    ∑ I : Conf M, ∑ J : Conf M, A I J • endBasisMat I J = A := by
  ext K L
  rw [finite_sum_of_matrices_entrywise_fintype, finite_sum_with_single_nonzero_term_fintype _ K]
  · rw [finite_sum_of_matrices_entrywise_fintype, finite_sum_with_single_nonzero_term_fintype _ L]
    · rw [Matrix.smul_apply, endBasisMat_apply, if_pos ⟨rfl, rfl⟩, smul_eq_mul,
        complex_numbers_form_a_field_mul_one]
    · intro J hJ
      rw [Matrix.smul_apply, endBasisMat_apply, if_neg (fun h => hJ h.2), smul_eq_mul]; complex_by_components
  · intro I hI
    rw [finite_sum_of_matrices_entrywise_fintype]
    refine finite_sum_of_complex_zeros_fintype _ fun J => ?_
    rw [Matrix.smul_apply, endBasisMat_apply, if_neg (fun h => hI h.1), smul_eq_mul]; complex_by_components

/-- 人手 `def_end_iso` の `end(E_{I,J}) = Θ_{I,J}`（`end` の定義の基底上の値）。 -/
theorem endMap_endBasisMat (I J : Conf M) : endMap (endBasisMat I J) = endTheta I J := by
  funext v
  rw [endMap, vec_finset_sum_single_by_components I]
  · rw [vec_finset_sum_single_by_components J]
    · rw [endBasisMat_apply, if_pos ⟨rfl, rfl⟩, vec_one_smul_by_components]
    · intro L hL
      rw [endBasisMat_apply, if_neg (fun h => hL h.2.symm), vec_zero_smul_by_components]
  · intro K hK
    refine vec_finset_sum_zero_by_components _ _ fun L _ => ?_
    rw [endBasisMat_apply, if_neg (fun h => hK h.1.symm), vec_zero_smul_by_components]

end Ising2D
