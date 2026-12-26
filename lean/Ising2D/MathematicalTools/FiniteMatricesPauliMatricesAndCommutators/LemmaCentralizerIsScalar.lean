/-
# 全行列と可換な行列はスカラー（中心 = スカラー）

正本: `structured-latex/content/002_linear_space_general.ts`（ラベル **`centralizer_is_scalar`**）

原文: `M ∈ ℤ_{≥1}`、`W ∈ Mat(2^M,ℂ)` がすべての `x ∈ Mat(2^M,ℂ)` と可換ならば、
ある `c ∈ ℂ` があって `W = c · I`。

## 人手証明との対応（`centralizer_is_scalar`）

| 人手証明 | 本ファイル |
| --- | --- |
| Step 1: クロネッカー積の行列単位 `E_{IJ}` | `endBasisMat`（`DefinitionEndIsomorphism.lean`） |
| Step 2: `E_{IJ}E_{KL} = δ_{JK}E_{IL}`、`I = Σ_P E_{PP}` | `end_iso_step3_basisMat_mul`・`end_iso_step4_one_eq_sum`（積の規則と多重線型性の鎖） |
| Step 3: `W = Σ_{I,J} w_{IJ} E_{IJ}` の展開 | `tensor_basis` (1) から係数 `c` を取り、成分を比較して `c(I,J) = W I J` とする `hcoeff`、`hexp` |
| Step 3: `W E_{KL} = Σ_I w_{IK} E_{IL}` の 4 行の鎖 | `hleft` の `calc`（展開 → 積の双線型性 → Step 2 の積公式 → `δ_{JK}` は `J = K` でのみ非零） |
| Step 3: `E_{KL} W = Σ_J w_{LJ} E_{KJ}` の 4 行の鎖 | `hright` の `calc`（同じ 4 段） |
| Step 3: 係数の比較・場合 1（`w_{KK} = w_{LL}`）・場合 2（`w_{LK} = 0`） | `hcoefL`・`hcoefR`・`hcomm`・`hdiag`・`hoff` |
| Step 4: `W = Σ w_{IJ}E_{IJ} = Σ_P w_{PP}E_{PP} = Σ_P c E_{PP} = c Σ_P E_{PP} = c I` の 5 行の鎖 | 最後の `calc`（同じ 5 段） |

Lean の添字 `Conf M` は本文の多重添字と同じで、`endBasisMat` は `siteProd` で定めるクロネッカー積である。
本文の `c := w_{KK}` の `K` は任意であり、Lean は全スピンが同じ値の配置 `K₀` を取る
（`Conf M` の元を一つ名指すため。`M = 0` でも主張は成り立つ）。

必要十分版は `Ising2D/NecSuf/ScalarCentral.lean` の `Ising2D.NecSuf.centralizer_is_scalar_semiring`
（係数は任意の半環）と `centralizer_is_scalar_commSemiring`（係数が可換な場合）。具体版がその特殊化として
得られることは導出 `LemmaCentralizerIsScalarFromNecSuf.lean` だけが述べ、本ファイルは必要十分版を import しない。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Mathlib.Data.Matrix.Basis
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.TheoremTensorBasis
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndIsAlgebraIsomorphism
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct

namespace Ising2D

/-- **`centralizer_is_scalar` の形式化（推奨表現 `TensorPow M` 上）**。本文の Step 1〜4 の鎖を辿る。 -/
theorem centralizer_is_scalar {M : ℕ} (W : TensorPow M)
    (h : ∀ x : TensorPow M, W * x = x * W) :
    ∃ c : ℂ, W = c • (1 : TensorPow M) := by
  have hE : ∀ A B P Q : Conf M, endBasisMat A B P Q = if A = P ∧ B = Q then 1 else 0 :=
    fun A B P Q => endBasisMat_apply A B P Q
  -- 零行列のスカラー倍は零行列（成分ごとに `complex_times_zero_is_zero`）
  have hzero (a : ℂ) : a • (0 : TensorPow M) = 0 := Matrix.ext fun _ _ => complex_times_zero_is_zero a
  -- Step 3: クロネッカー積の行列単位が基底をなすので、係数は成分で一意に決まる。
  obtain ⟨c, hc, _⟩ := (tensor_basis (M := M)).1.1 W
  have hcE : W = ∑ IJ : Conf M × Conf M, c IJ • endBasisMat IJ.1 IJ.2 := hc
  have hcoeff (I J : Conf M) : c (I, J) = W I J := by
    have h := congrArg (fun X : TensorPow M => X I J) hcE
    rw [finite_sum_of_matrices_entrywise_fintype, finite_sum_with_single_nonzero_term_fintype _ (I, J)] at h
    · simpa only [Matrix.smul_apply, hE, and_self, ↓reduceIte, smul_eq_mul,
        complex_numbers_form_a_field_mul_one] using h.symm
    · intro IJ hIJ
      rw [Matrix.smul_apply, hE, if_neg (fun hh => hIJ (Prod.ext hh.1 hh.2)), smul_eq_mul, complex_times_zero_is_zero]
  have hexp : W = ∑ I : Conf M, ∑ J : Conf M, W I J • endBasisMat I J := by
    calc W = ∑ IJ : Conf M × Conf M, c IJ • endBasisMat IJ.1 IJ.2 := hcE
      _ = ∑ I : Conf M, ∑ J : Conf M, c (I, J) • endBasisMat I J := by
        rw [← Fintype.sum_prod_type']
      _ = ∑ I : Conf M, ∑ J : Conf M, W I J • endBasisMat I J := by
        refine Finset.sum_congr rfl fun I _ => Finset.sum_congr rfl fun J _ => ?_
        rw [hcoeff I J]
  -- Step 3 の左辺
  have hleft : ∀ K L : Conf M, W * endBasisMat K L = ∑ I : Conf M, W I K • endBasisMat I L := by
    intro K L
    calc W * endBasisMat K L
        = (∑ I : Conf M, ∑ J : Conf M, W I J • endBasisMat I J) * endBasisMat K L := by rw [← hexp]
      _ = ∑ I : Conf M, ∑ J : Conf M, W I J • (endBasisMat I J * endBasisMat K L) := by
          rw [tensorPow_sum_mul_conf]
          refine Finset.sum_congr rfl fun I _ => ?_
          rw [tensorPow_sum_mul_conf]
          exact Finset.sum_congr rfl fun J _ => smul_mul_matrix_tensorPow _ _ _
      _ = ∑ I : Conf M, ∑ J : Conf M, W I J • (if J = K then endBasisMat I L else 0) := by
          simp_rw [end_iso_step3_basisMat_mul]
      _ = ∑ I : Conf M, W I K • endBasisMat I L := by
          refine Finset.sum_congr rfl fun I _ => ?_
          rw [finite_sum_of_matrices_with_single_nonzero_term _ K]
          · rw [if_pos rfl]
          · intro J hJ; rw [if_neg hJ, hzero]
  -- Step 3 の右辺
  have hright : ∀ K L : Conf M, endBasisMat K L * W = ∑ J : Conf M, W L J • endBasisMat K J := by
    intro K L
    calc endBasisMat K L * W
        = endBasisMat K L * (∑ I : Conf M, ∑ J : Conf M, W I J • endBasisMat I J) := by rw [← hexp]
      _ = ∑ I : Conf M, ∑ J : Conf M, W I J • (endBasisMat K L * endBasisMat I J) := by
          rw [tensorPow_mul_sum_conf]
          refine Finset.sum_congr rfl fun I _ => ?_
          rw [tensorPow_mul_sum_conf]
          exact Finset.sum_congr rfl fun J _ => mul_smul_matrix_tensorPow _ _ _
      _ = ∑ I : Conf M, ∑ J : Conf M, W I J • (if L = I then endBasisMat K J else 0) := by
          simp_rw [end_iso_step3_basisMat_mul]
      _ = ∑ J : Conf M, W L J • endBasisMat K J := by
          rw [finite_sum_of_matrices_with_single_nonzero_term _ L]
          · exact Finset.sum_congr rfl fun J _ => by rw [if_pos rfl]
          · intro I hI
            have hzeroTerm : ∀ J : Conf M, W I J • (if L = I then endBasisMat K J else 0) = 0 := fun J => by
              rw [if_neg (Ne.symm hI), hzero]
            exact finite_sum_of_zero_matrices_tensorPow _ hzeroTerm          -- `finite_sum_of_zero_matrices`
  -- 係数の比較（E_{PQ} の係数は (P, Q) 成分）
  have hcoefL : ∀ (a : Conf M → ℂ) (L P Q : Conf M),
      (∑ I : Conf M, a I • endBasisMat I L) P Q = if L = Q then a P else 0 := by
    intro a L P Q
    rw [finite_sum_of_matrices_entrywise_fintype, finite_sum_with_single_nonzero_term_fintype _ P]
    · rw [Matrix.smul_apply, hE, smul_eq_mul]
      by_cases hQ : L = Q
      · rw [if_pos ⟨rfl, hQ⟩, if_pos hQ, complex_numbers_form_a_field_mul_one]
      · rw [if_neg (fun hc => hQ hc.2), if_neg hQ, complex_times_zero_is_zero]
    · intro I hI
      rw [Matrix.smul_apply, hE, if_neg (fun hc => hI hc.1), smul_eq_mul, complex_times_zero_is_zero]
  have hcoefR : ∀ (b : Conf M → ℂ) (K P Q : Conf M),
      (∑ J : Conf M, b J • endBasisMat K J) P Q = if K = P then b Q else 0 := by
    intro b K P Q
    rw [finite_sum_of_matrices_entrywise_fintype, finite_sum_with_single_nonzero_term_fintype _ Q]
    · rw [Matrix.smul_apply, hE, smul_eq_mul]
      by_cases hP : K = P
      · rw [if_pos ⟨hP, rfl⟩, if_pos hP, complex_numbers_form_a_field_mul_one]
      · rw [if_neg (fun hc => hP hc.1), if_neg hP, complex_times_zero_is_zero]
    · intro J hJ
      rw [Matrix.smul_apply, hE, if_neg (fun hc => hJ hc.2), smul_eq_mul, complex_times_zero_is_zero]
  have hcomm : ∀ K L P Q : Conf M,
      (if L = Q then W P K else 0) = (if K = P then W L Q else 0) := by
    intro K L P Q
    rw [← hcoefL (fun I => W I K) L P Q, ← hcoefR (fun J => W L J) K P Q,
      ← hleft, ← hright, h]
  -- 場合 1: 対角係数は共通
  have hdiag : ∀ K L : Conf M, W K K = W L L := by
    intro K L
    have := hcomm K L K L
    rwa [if_pos rfl, if_pos rfl] at this
  -- 場合 2: 非対角係数は 0
  have hoff : ∀ K L : Conf M, K ≠ L → W L K = 0 := by
    intro K L hKL
    have := hcomm K L K K
    rw [if_neg (Ne.symm hKL), if_pos rfl] at this
    exact this.symm
  -- Step 4
  let K₀ : Conf M := fun _ => 0
  refine ⟨W K₀ K₀, ?_⟩
  calc W
      = ∑ I : Conf M, ∑ J : Conf M, W I J • endBasisMat I J := hexp
    _ = ∑ P : Conf M, W P P • endBasisMat P P := by
        refine Finset.sum_congr rfl fun I _ => ?_
        rw [finite_sum_of_matrices_with_single_nonzero_term _ I]
        intro J hJ; rw [hoff J I hJ, zero_smul_tensorPow]
    _ = ∑ P : Conf M, W K₀ K₀ • endBasisMat P P :=
        Finset.sum_congr rfl fun P _ => by rw [hdiag P K₀]
    _ = W K₀ K₀ • ∑ P : Conf M, endBasisMat P P := by
        obtain ⟨r, hr⟩ : ∃ r, Fintype.card (Conf M) = r + 1 := Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
        let e : Conf M ≃ Fin (r + 1) := (Fintype.equivFin (Conf M)).trans (finCongr hr)
        rw [← Fintype.sum_equiv e.symm (fun j => W K₀ K₀ • endBasisMat (e.symm j) (e.symm j)) _ fun _ => rfl,
          ← Fintype.sum_equiv e.symm (fun j => endBasisMat (e.symm j) (e.symm j)) _ fun _ => rfl]
        exact finite_sum_smul_tensorPow _ r _            -- `finite_sum_of_scalar_multiples`
    _ = W K₀ K₀ • (1 : TensorPow M) := by rw [← end_iso_step4_one_eq_sum M]

end Ising2D
