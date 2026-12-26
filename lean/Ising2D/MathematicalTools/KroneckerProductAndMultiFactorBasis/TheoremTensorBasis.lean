/-
# クロネッカー積がつくる基底（**具体版**）

対応する人手証明のラベル: `tensor_basis`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_001_theorem_tensor_product_basis`）。

## 人手証明との対応

人手の `𝓘_M = {1,2}^M` の元 `I` は Lean の `I : Conf M`、人手の番号 `ν(I)` は Lean の添字 `I` そのものである
（`def_kronecker` の具体版と同じ読み方）。人手の `Mat(2^M, ℂ)` は `TensorPow M`、`ℂ^{2^M}` は `Conf M → ℂ` である。
本文は「基底」を、任意の元がその族の ℂ-線型結合として一意に書けること（証明の Step 1・Step 2 の結び）として使うので、
Lean は (1)・(2) の「基底である」を「係数がただ一つ存在する」（`∃!`）で述べ、「次元は `4^M`・`2^M`」を族の添字の元数で述べる。

| 人手 | Lean |
| --- | --- |
| `E_{I,J} := E_{i_1j_1} ⊠ ⋯ ⊠ E_{i_Mj_M}`（`M ≥ 1`） | `kroneckerMatrixUnits hM I J` |
| `f_I := e_{i_1} ⊠ ⋯ ⊠ e_{i_M}` | `vecKron M (fun k => Pi.single (I k) 1)` |
| Step 1 の 3 行の鎖（`f_I` は第 `ν(I)` 標準基底ベクトル） | `vecKron_single_apply` |
| Step 1 の結び（成分比較で一意に書ける。元数 `2^M`） | `tensor_basis` の (2) |
| Step 2 の 3 行の鎖（`E_{I,J}` は第 `(ν(I),ν(J))` 行列単位） | `E_eq_siteProd_single` |
| Step 2 の結び（成分比較で一意に書ける。元数 `2^M · 2^M = 4^M`） | `tensor_basis` の (1) |

抽象テンソル冪の基底を mathlib の `Module.Basis`・`PiTensorProduct` で述べた宣言は、具体版が mathlib の線型代数の一般論を
直接使わないので、導出のファイル `TheoremTensorBasisFromNecSuf.lean` に置く（参照用ノート
`structured-latex/notes/002_linear_space_general.ts` が抽象版の置き場として指す）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionKroneckerProductOfVectors

namespace Ising2D

variable {M : ℕ}

/-- **`def_kronecker_matrix_units`**: `M ≥ 1` について、`I,J` で添字づけた
`2 × 2` 行列単位を各因子とするクロネッカー積。 -/
noncomputable def kroneckerMatrixUnits (_hM : 1 ≤ M) (I J : Conf M) : TensorPow M :=
  siteProd M (fun k => Matrix.single (I k) (J k) (1 : ℂ))

/-- 人手 Step 1 の 3 行の鎖: `(f_I)_{ν(K)} = Π_k (e_{i_k})_{k_k} = Π_k δ_{i_kk_k}`、これは `I = K` のとき `1`、他は `0`。 -/
theorem vecKron_single_apply (I K : Conf M) :
    vecKron M (fun k => Pi.single (I k) (1 : ℂ)) K = if I = K then 1 else 0 := by
  calc vecKron M (fun k => Pi.single (I k) (1 : ℂ)) K
      = ∏ k, (Pi.single (I k) (1 : ℂ) : Fin 2 → ℂ) (K k) :=
        vecKron_apply M _ K                                               -- クロネッカー積の成分の定め方
    _ = ∏ k, (if K k = I k then (1 : ℂ) else 0) := by
        simp only [Pi.single_apply]                                       -- `(e_i)_t = δ_{it}`
    _ = (if I = K then (1 : ℂ) else 0) := by
        rw [complex_finset_prod_indicator_by_components]                                            -- 添字の一致による場合分け
        simp [funext_iff, eq_comm]

/-- 人手 Step 2 の 3 行の鎖: Lean の `E I J`（`TensorPow M` の第 `(ν(I),ν(J))` 行列単位）は、
`Mat(2, ℂ)` の行列単位の `M` 個のクロネッカー積 `E_{I,J} = E_{i_1j_1} ⊠ ⋯ ⊠ E_{i_Mj_M}` である
（クロネッカー積の成分の定め方・`(E_{ij})_{st} = δ_{is}δ_{jt}`・添字の一致による場合分けの順）。 -/
theorem E_eq_siteProd_single (I J : Conf M) :
    E I J = siteProd M (fun k => Matrix.single (I k) (J k) (1 : ℂ)) := by
  by_cases hM : 1 ≤ M
  · change E I J = kroneckerMatrixUnits hM I J
    ext K L
    symm
    calc kroneckerMatrixUnits hM I J K L
        = ∏ k, Matrix.single (I k) (J k) (1 : ℂ) (K k) (L k) :=
          siteProd_apply M _ K L
      _ = ∏ k, (if I k = K k ∧ J k = L k then (1 : ℂ) else 0) := by
          simp only [Matrix.single_apply]
      _ = (if I = K ∧ J = L then (1 : ℂ) else 0) := by
          rw [complex_finset_prod_indicator_by_components]
          simp [funext_iff, forall_and]
      _ = E I J K L := by
          show _ = Matrix.single I J (1 : ℂ) K L
          rw [Matrix.single_apply]
  · have hzero : M = 0 := by omega
    subst M
    ext K L
    have hKI : K = I := Subsingleton.elim _ _
    have hLJ : L = J := Subsingleton.elim _ _
    simp [E, siteProd, Matrix.single_apply, hKI, hLJ]

/-- **`tensor_basis`**:
(1) 任意の `X ∈ Mat(2^M, ℂ)` は `E_{I,J} = E_{i_1j_1} ⊠ ⋯ ⊠ E_{i_Mj_M}` の ℂ-線型結合としてただ一通りに書け
（係数は `X_{ν(I)ν(J)}`）、族の元数は `4^M`。
(2) 任意の `w ∈ ℂ^{2^M}` は `f_I = e_{i_1} ⊠ ⋯ ⊠ e_{i_M}` の ℂ-線型結合としてただ一通りに書け（係数は `w_{ν(I)}`）、
族の元数は `2^M`。 -/
theorem tensor_basis :
    ((∀ X : TensorPow M, ∃! c : Conf M × Conf M → ℂ,
        X = ∑ IJ, c IJ • siteProd M (fun k => Matrix.single (IJ.1 k) (IJ.2 k) (1 : ℂ))) ∧
      Fintype.card (Conf M × Conf M) = 4 ^ M) ∧
    ((∀ w : Conf M → ℂ, ∃! c : Conf M → ℂ,
        w = ∑ I, c I • vecKron M (fun k => Pi.single (I k) (1 : ℂ))) ∧
      Fintype.card (Conf M) = 2 ^ M) := by
  -- Step 2 の結び: 成分比較 `(Σ c_{IJ} E_{I,J})_{ν(K)ν(L)} = c_{KL}`
  have hmat : ∀ (c : Conf M × Conf M → ℂ) (K L : Conf M),
      (∑ IJ, c IJ • siteProd M (fun k => Matrix.single (IJ.1 k) (IJ.2 k) (1 : ℂ))) K L = c (K, L) := by
    intro c K L
    simp_rw [← E_eq_siteProd_single]                                      -- Step 2: `E_{I,J}` は行列単位
    rw [finite_sum_of_matrices_entrywise_fintype, finite_sum_with_single_nonzero_term_fintype _ (K, L)]
                                                                          -- `finite_sum_of_matrices_entrywise`・`finite_sum_with_single_nonzero_term`
    · show c (K, L) * Matrix.single K L (1 : ℂ) K L = c (K, L)
      rw [Matrix.single_apply, if_pos ⟨rfl, rfl⟩, complex_numbers_form_a_field_mul_one]
    · intro IJ hIJ
      show c IJ * Matrix.single IJ.1 IJ.2 (1 : ℂ) K L = 0
      rw [Matrix.single_apply, if_neg (fun h => hIJ (Prod.ext h.1 h.2)), complex_times_zero_is_zero]
  -- Step 1 の結び: 成分比較 `(Σ c_I f_I)_{ν(K)} = c_K`
  have hvec : ∀ (c : Conf M → ℂ) (K : Conf M),
      (∑ I, c I • vecKron M (fun k => Pi.single (I k) (1 : ℂ))) K = c K := by
    intro c K
    rw [Finset.sum_apply, finite_sum_with_single_nonzero_term_fintype _ K]
    · rw [Pi.smul_apply, vecKron_single_apply, if_pos rfl, smul_eq_mul, complex_numbers_form_a_field_mul_one]
    · intro I hIK
      rw [Pi.smul_apply, vecKron_single_apply, if_neg hIK, smul_eq_mul, complex_times_zero_is_zero]
  refine ⟨⟨fun X => ⟨fun IJ => X IJ.1 IJ.2, ?_, ?_⟩, ?_⟩, ⟨fun w => ⟨w, ?_, ?_⟩, ?_⟩⟩
  · ext K L
    rw [hmat]                                                             -- 係数 `X_{ν(I)ν(J)}` で書ける
  · intro c hc
    funext IJ
    rw [hc, hmat]                                                         -- 係数は成分比較で決まる
  · rw [Fintype.card_prod]
    simp only [Conf, Fintype.card_fun, Fintype.card_fin]
    rw [← mul_pow]                                                        -- `2^M · 2^M = 4^M`
    norm_num
  · funext K
    rw [hvec]                                                             -- 係数 `w_{ν(I)}` で書ける
  · intro c hc
    funext K
    rw [hc, hvec]                                                         -- 係数は成分比較で決まる
  · simp [Conf]                                                           -- 元数 `2^M`

end Ising2D
