/-
# `end` は単位的 `ℂ`-代数の同型（**具体版**）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_005b_claim_end_is_algebra_isomorphism`、ラベル **`end_is_algebra_isomorphism`**）

## 人手の Step との対応

| 人手 | Lean |
| --- | --- |
| 冒頭の `δ_{I,J} = Π_m δ_{i_m,j_m}` | `end_iso_delta_eq_prod`（`endBasisVec_apply`・`endBasisMat_apply`（`DefinitionEndIsomorphism.lean`）の中にも同じ段がある） |
| Step 1 張ること（`T = Σ t_{I,J} Θ_{I,J}`） | `end_iso_step1_spans` |
| Step 1 線型独立性 | `end_iso_step1_linearIndependent` |
| 「基底上で一致する線型写像は等しい」 | `end_iso_eq_of_eq_on_basis` |
| Step 2 (1) | `end_is_algebra_isomorphism` の (1)（`endMap_add`・`endMap_smul` と Step 1） |
| Step 3 の `E_{I,J}E_{K,L} = δ_{J,K}E_{I,L}` の 5 行 | `end_iso_step3_basisMat_mul` の `calc`（クロネッカー積の積の規則は `siteProd_mul`、`E_{ij}E_{kl} = δ_{j,k}E_{il}` は `end_iso_single_mul_single`、各因子についての線型性は `end_iso_siteProd_smul_factors`（`kronecker_multilinear` の `siteProd_update_smul` を因子ごとに当てる）、最後の `δ` は `end_iso_delta_eq_prod`） |
| Step 3 の `Θ_{I,J} ∘ Θ_{K,L} = δ_{J,K}Θ_{I,L}` | `end_iso_step3_theta_comp` |
| Step 3 の最後の鎖と双線型性による帰着 | `end_iso_step3_mul` |
| Step 4 の `I_{Mat(2^M,ℂ)} = Σ_I E_{I,I}` の 4 行 | `end_iso_step4_one_eq_sum` の `calc`（単位元の規則は `siteProd_one`、`I_{Mat(2,ℂ)} = E_{11}+E_{22}` は `end_iso_one_eq_single_add_single`、和の展開は `end_iso_siteProd_expand_factors`（`kronecker_multilinear` の `siteProd_update_sum_smul` を因子ごとに当てる）） |
| Step 4 (3) | `end_iso_step4_one` |

`End(𝓕)` の元は、Lean では写像 `(Conf M → ℂ) → (Conf M → ℂ)` で和とスカラー倍を保つものとして表す（`DefinitionEndIsomorphism.lean` の冒頭）。
(1) の「全単射」は、`End(𝓕)` を値域とする全単射なので、単射性（`Function.Injective endMap`）と、
和とスカラー倍を保つ任意の写像 `T` が `end` の像であること（全射性）の二つで述べる。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionEndIsomorphism
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerMultilinear

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 線型性 -/

/-- `end` は和を保つ（`end` は `ℂ`-線型。`end(A) = Σ A_{I,J} Θ_{I,J}` の係数の和）。 -/
theorem endMap_add (A B : TensorPow M) : endMap (A + B) = endMap A + endMap B := by
  funext v
  simp only [endMap, Matrix.add_apply, vec_add_smul_by_components, vec_finset_sum_add_by_components, Pi.add_apply]

/-- `end` はスカラー倍を保つ（`end` は `ℂ`-線型）。 -/
theorem endMap_smul (c : ℂ) (A : TensorPow M) : endMap (c • A) = c • endMap A := by
  funext v
  simp only [endMap, Matrix.smul_apply, smul_eq_mul, ← vec_smul_smul_by_components, vec_smul_finset_sum_by_components, Pi.smul_apply]

/-- `end(O) = 0`（各項が零ベクトルの有限和）。 -/
private theorem endMap_zero_apply (v : Conf M → ℂ) : endMap (0 : TensorPow M) v = 0 :=
  vec_finset_sum_zero_by_components _ _ fun _ _ => vec_finset_sum_zero_by_components _ _ fun _ _ =>
    vec_zero_smul_by_components _

/-- `end` は有限和を保つ（`endMap_add` の繰り返し）。 -/
theorem endMap_sum {ι : Type*} (s : Finset ι) (A : ι → TensorPow M) :
    endMap (∑ i ∈ s, A i) = ∑ i ∈ s, endMap (A i) := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      funext v
      rw [Finset.sum_empty, Finset.sum_empty]
      exact endMap_zero_apply v
  | insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, endMap_add, ih]

/-- 和とスカラー倍を保つ写像 `T` は有限和を保つ（`End(𝓕)` の元の和の保存の繰り返し）。 -/
theorem end_iso_map_sum (T : (Conf M → ℂ) → (Conf M → ℂ))
    (hadd : ∀ v w, T (v + w) = T v + T w) (hsmul : ∀ (c : ℂ) v, T (c • v) = c • T v)
    {ι : Type*} (s : Finset ι) (w : ι → Conf M → ℂ) :
    T (∑ i ∈ s, w i) = ∑ i ∈ s, T (w i) := by
  classical
  have h0 : T 0 = 0 := by
    have := hsmul 0 0
    rwa [vec_zero_smul_by_components, vec_zero_smul_by_components] at this
  induction s using Finset.induction_on with
  | empty => simp [h0]
  | insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, hadd, ih]

/-- 和とスカラー倍を保つ写像 `T` は有限和の一次結合を保つ（`End(𝓕)` の元の線型性の繰り返し）。 -/
theorem end_iso_map_sum_smul (T : (Conf M → ℂ) → (Conf M → ℂ))
    (hadd : ∀ v w, T (v + w) = T v + T w) (hsmul : ∀ (c : ℂ) v, T (c • v) = c • T v)
    {ι : Type*} (s : Finset ι) (c : ι → ℂ) (w : ι → Conf M → ℂ) :
    T (∑ i ∈ s, c i • w i) = ∑ i ∈ s, c i • T (w i) := by
  classical
  have h0 : T 0 = 0 := by
    have := hsmul 0 0
    rwa [vec_zero_smul_by_components, vec_zero_smul_by_components] at this
  induction s using Finset.induction_on with
  | empty => simp [h0]
  | insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, hadd, hsmul, ih]

/-- 人手「基底上で一致する線型写像は等しい」: 和とスカラー倍を保つ `T, S` が全ての `f_K` で一致すれば `T = S`
（`v = Σ_K v_K f_K` と、線型性の繰り返し）。 -/
theorem end_iso_eq_of_eq_on_basis (T S : (Conf M → ℂ) → (Conf M → ℂ))
    (hTadd : ∀ v w, T (v + w) = T v + T w) (hTsmul : ∀ (c : ℂ) v, T (c • v) = c • T v)
    (hSadd : ∀ v w, S (v + w) = S v + S w) (hSsmul : ∀ (c : ℂ) v, S (c • v) = c • S v)
    (h : ∀ K, T (endBasisVec K) = S (endBasisVec K)) : T = S := by
  funext v
  rw [← sum_smul_endBasisVec v, end_iso_map_sum_smul T hTadd hTsmul,
    end_iso_map_sum_smul S hSadd hSsmul]
  exact Finset.sum_congr rfl fun K _ => by rw [h K]

/-! ## Step 1: `(Θ_{I,J})` は `End(𝓕)` の基底 -/

/-- 人手 Step 1 の `(Σ_{I,J} c_{I,J}Θ_{I,J})(f_K) = Σ_I c_{I,K} f_I`
（線型写像の和とスカラー倍の値の定義、`Θ_{I,J}(f_K) = δ_{J,K}f_I`、`δ_{J,K}` は `J = K` のときだけ `1`）。 -/
theorem end_iso_sum_theta_endBasisVec (c : Conf M → Conf M → ℂ) (K : Conf M) :
    ∑ I : Conf M, ∑ J : Conf M, c I J • endTheta I J (endBasisVec K)
      = ∑ I : Conf M, c I K • endBasisVec I := by
  refine Finset.sum_congr rfl fun I _ => ?_
  simp only [endTheta_endBasisVec]                       -- `Θ_{I,J}(f_K) = δ_{J,K} f_I`
  rw [vec_finset_sum_single_by_components K]             -- `δ_{J,K}` は `J = K` のときだけ `1`
  · rw [if_pos rfl]
  · intro J hJ; rw [if_neg (fun h => hJ h.symm), vec_smul_zero_by_components]

/-- 人手 Step 1 張ること: 和とスカラー倍を保つ `T` は、`t_{I,J} := (T(f_J))_I`（`T(f_J) = Σ_I t_{I,J} f_I` の係数）について
`T = Σ_{I,J} t_{I,J}Θ_{I,J}`。両辺を `f_K` で比べ、基底上で一致する線型写像は等しいことを使う。 -/
theorem end_iso_step1_spans (T : (Conf M → ℂ) → (Conf M → ℂ))
    (hadd : ∀ v w, T (v + w) = T v + T w) (hsmul : ∀ (c : ℂ) v, T (c • v) = c • T v) :
    (fun v => ∑ I : Conf M, ∑ J : Conf M, T (endBasisVec J) I • endTheta I J v) = T := by
  refine end_iso_eq_of_eq_on_basis _ T ?_ ?_ hadd hsmul fun K => ?_
  · intro v w
    simp only [endTheta_add, vec_smul_add_by_components, vec_finset_sum_add_by_components]
  · intro c v
    simp only [endTheta_smul, vec_smul_finset_sum_by_components]
    exact Finset.sum_congr rfl fun I _ => Finset.sum_congr rfl fun J _ => vec_smul_comm_by_components _ _ _
  · -- `(Σ t_{I,J}Θ_{I,J})(f_K) = Σ_I t_{I,K} f_I = T(f_K)`（表示の取り方）
    rw [end_iso_sum_theta_endBasisVec (fun I J => T (endBasisVec J) I) K]
    exact sum_smul_endBasisVec (T (endBasisVec K))

/-- 人手 Step 1 線型独立性: `Σ_{I,J} c_{I,J}Θ_{I,J} = 0` なら全ての `c_{I,J} = 0`
（`f_K` で評価して `0 = Σ_I c_{I,K} f_I`、`(f_I)` が基底なので `c_{I,K} = 0`）。 -/
theorem end_iso_step1_linearIndependent (c : Conf M → Conf M → ℂ)
    (h : ∀ v, ∑ I : Conf M, ∑ J : Conf M, c I J • endTheta I J v = 0) (I K : Conf M) :
    c I K = 0 := by
  have hK := h (endBasisVec K)
  rw [end_iso_sum_theta_endBasisVec c K] at hK          -- `0 = Σ_I c_{I,K} f_I`
  have hI := congrFun hK I
  rw [vector_sum_apply_from_matrix, finite_sum_with_single_nonzero_term_fintype _ I, Pi.smul_apply,
    endBasisVec_apply, if_pos rfl, smul_eq_mul, complex_numbers_form_a_field_mul_one] at hI  -- 第 `I` 成分
  · exact hI
  · intro J hJ; rw [Pi.smul_apply, endBasisVec_apply, if_neg hJ, smul_eq_mul]; complex_by_components

/-! ## Step 3: 積の保存 -/

/-- 冒頭の `δ_{I,J} = Π_m δ_{i_m,j_m}`（`I = J ⟺ ∀m, i_m = j_m` と `δ` の定義）。 -/
theorem end_iso_delta_eq_prod (J K : Conf M) :
    (if J = K then (1 : ℂ) else 0) = ∏ m : Fin M, (if J m = K m then (1 : ℂ) else 0) := by
  rw [complex_finset_prod_indicator_by_components]
  simp only [Finset.mem_univ, true_implies]
  by_cases h : J = K
  · subst h; simp
  · rw [if_neg h, if_neg (fun hc => h (funext hc))]

/-- `Mat(2,ℂ)` の行列単位の積 `E_{ij}E_{kl} = δ_{j,k}E_{il}`（成分計算）。 -/
theorem end_iso_single_mul_single (i j k l : Fin 2) :
    Matrix.single i j (1 : ℂ) * Matrix.single k l (1 : ℂ)
      = (if j = k then (1 : ℂ) else 0) • Matrix.single i l (1 : ℂ) := by
  by_cases h : j = k
  · subst h
    rw [if_pos rfl, matrix_one_smul]
    ext p q
    -- 和は `r = j` の項だけが残る
    rw [Matrix.mul_apply, finite_sum_with_single_nonzero_term_fintype _ j fun r hr => by
      rw [Matrix.single_apply, if_neg fun hc => hr hc.2.symm]
      complex_by_components]
    simp only [Matrix.single_apply, true_and, and_true]
    by_cases h1 : i = p
    · by_cases h2 : l = q
      · rw [if_pos h1, if_pos h2, if_pos ⟨h1, h2⟩, complex_numbers_form_a_field_mul_one]
      · rw [if_pos h1, if_neg h2, if_neg fun hc : i = p ∧ l = q => h2 hc.2]; complex_by_components
    · rw [if_neg h1, if_neg fun hc : i = p ∧ l = q => h1 hc.1]; complex_by_components
  · rw [if_neg h, matrix_zero_smul]
    ext p q
    -- どの `r` についても、`r = j` と `r = k` の一方は成り立たない
    have hterm : ∀ r : Fin 2, Matrix.single i j (1 : ℂ) p r * Matrix.single k l (1 : ℂ) r q = 0 := fun r => by
      simp only [Matrix.single_apply]
      by_cases h1 : i = p ∧ j = r
      · rw [if_neg fun hc : k = r ∧ l = q => h (h1.2.trans hc.1.symm)]; complex_by_components
      · rw [if_neg h1]; complex_by_components
    rw [Matrix.mul_apply, Fin.sum_univ_two, hterm, hterm, Matrix.zero_apply]
    complex_by_components

/-- 人手 Step 3 の 3 行目「各因子についての `ℂ`-線型性」: `kronecker_multilinear` の `r = 1` の場合（`siteProd_update_smul`）を
因子 `m ∈ S` へ一つずつ当て、各因子のスカラー `c_m` をクロネッカー積の外へ出す
（`m ∈ S` の因子を `c_mA_m` に置いたクロネッカー積 `= (Π_{m∈S} c_m)(A_1⊠⋯⊠A_M)`）。 -/
theorem end_iso_siteProd_smul_factors (c : Fin M → ℂ) (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ)
    (S : Finset (Fin M)) :
    siteProd M (fun m => if m ∈ S then c m • x m else x m) = (∏ m ∈ S, c m) • siteProd M x := by
  induction S using Finset.induction_on with
  | empty => simp only [Finset.notMem_empty, if_false, Finset.prod_empty, one_smul_tensorPow]
  | insert j S hj ih =>
      have hupd : (fun m => if m ∈ insert j S then c m • x m else x m)
          = Function.update (fun m => if m ∈ S then c m • x m else x m) j (c j • x j) := by
        funext m
        by_cases hm : m = j
        · subst hm; simp
        · simp [Finset.mem_insert, hm]
      have hback : Function.update (fun m => if m ∈ S then c m • x m else x m) j (x j)
          = (fun m => if m ∈ S then c m • x m else x m) := by
        rw [Function.update_eq_self_iff]; simp [hj]
      rw [hupd, siteProd_update_smul, hback, ih, scalar_multiple_is_associative_tensorPow, Finset.prod_insert hj]

/-- 人手 Step 3 の `E_{I,J}E_{K,L} = δ_{J,K}E_{I,L}`（本文の 5 行の鎖）。 -/
theorem end_iso_step3_basisMat_mul (I J K L : Conf M) :
    endBasisMat I J * endBasisMat K L = if J = K then endBasisMat I L else 0 := by
  have hfac := end_iso_siteProd_smul_factors (fun m => if J m = K m then (1 : ℂ) else 0)
    (fun m => Matrix.single (I m) (L m) (1 : ℂ)) Finset.univ
  simp only [Finset.mem_univ, ↓reduceIte] at hfac
  calc endBasisMat I J * endBasisMat K L
      = siteProd M (fun m => Matrix.single (I m) (J m) (1 : ℂ) * Matrix.single (K m) (L m) (1 : ℂ)) := by
        rw [endBasisMat, endBasisMat, ← siteProd_mul]; rfl  -- クロネッカー積の積の規則（`kronecker_product_rule` (1)）
    _ = siteProd M (fun m => (if J m = K m then (1 : ℂ) else 0) • Matrix.single (I m) (L m) (1 : ℂ)) := by
        simp only [end_iso_single_mul_single]                -- `E_{ij}E_{kl} = δ_{j,k}E_{il}` を各因子へ同時に適用
    _ = (∏ m : Fin M, (if J m = K m then (1 : ℂ) else 0))
          • siteProd M (fun m => Matrix.single (I m) (L m) (1 : ℂ)) :=
        hfac                                                 -- 各因子についての `ℂ`-線型性（`kronecker_multilinear`）
    _ = (∏ m : Fin M, (if J m = K m then (1 : ℂ) else 0)) • endBasisMat I L :=
        rfl                                                  -- `E_{I,L}` の定義
    _ = (if J = K then (1 : ℂ) else 0) • endBasisMat I L := by
        rw [end_iso_delta_eq_prod]                           -- `δ_{J,K} = Π_m δ_{j_m,k_m}`
    _ = if J = K then endBasisMat I L else 0 := by
        split_ifs
        · exact one_smul_tensorPow _
        · exact zero_smul_tensorPow _

/-- 人手 Step 3 の `Θ_{I,J} ∘ Θ_{K,L} = δ_{J,K}Θ_{I,L}`: `f_P` での値を、写像の合成の定義、`Θ_{K,L}(f_P) = δ_{L,P}f_K`、
`Θ_{I,J}` の線型性、`Θ_{I,J}(f_K) = δ_{J,K}f_I`、`ℂ` の乗法の可換律、`Θ_{I,L}(f_P) = δ_{L,P}f_I` で比べ、
基底上で一致する線型写像は等しいことを使う。 -/
theorem end_iso_step3_theta_comp (I J K L : Conf M) :
    endTheta I J ∘ endTheta K L = if J = K then endTheta I L else fun _ => 0 := by
  refine end_iso_eq_of_eq_on_basis _ _ ?_ ?_ ?_ ?_ fun P => ?_
  · intro v w; simp only [Function.comp_apply, endTheta_add]
  · intro c v; simp only [Function.comp_apply, endTheta_smul]
  · intro v w; split_ifs
    · exact endTheta_add I L v w
    · exact (vec_add_zero_by_components _).symm
  · intro c v; split_ifs
    · exact endTheta_smul I L c v
    · exact (vec_smul_zero_by_components _).symm
  · rw [Function.comp_apply, endTheta_endBasisVec K L P]  -- `Θ_{K,L}(f_P) = δ_{L,P}f_K`
    by_cases hJK : J = K
    · subst hJK
      rw [if_pos rfl, endTheta_endBasisVec I L P]
      by_cases hPL : P = L
      · rw [if_pos hPL, if_pos hPL, endTheta_endBasisVec, if_pos rfl]   -- `Θ_{I,J}(f_J) = f_I`
      · rw [if_neg hPL, if_neg hPL]
        have := endTheta_smul I J 0 0                    -- `Θ_{I,J}` の線型性（`Θ(0) = 0`）
        rwa [vec_zero_smul_by_components, vec_zero_smul_by_components] at this
    · rw [if_neg hJK]
      by_cases hPL : P = L
      · rw [if_pos hPL, endTheta_endBasisVec, if_neg (fun h => hJK h.symm)]  -- `Θ_{I,J}(f_K) = δ_{J,K}f_I`
      · rw [if_neg hPL]
        have := endTheta_smul I J 0 0
        rwa [vec_zero_smul_by_components, vec_zero_smul_by_components] at this

/-- 人手 Step 3 の最後の鎖: `end(E_{I,J}E_{K,L}) = end(E_{I,J}) ∘ end(E_{K,L})`
（`E_{I,J}E_{K,L} = δ_{J,K}E_{I,L}`、`end` の線型性、`end(E_{I,L}) = Θ_{I,L}`、`Θ_{I,J}∘Θ_{K,L} = δ_{J,K}Θ_{I,L}`、
`end` の定義を 2 箇所へ）。 -/
theorem end_iso_step3_basis_mul (I J K L : Conf M) :
    endMap (endBasisMat I J * endBasisMat K L)
      = endMap (endBasisMat I J) ∘ endMap (endBasisMat K L) := by
  rw [end_iso_step3_basisMat_mul, endMap_endBasisMat, endMap_endBasisMat, end_iso_step3_theta_comp]
  split_ifs
  · exact endMap_endBasisMat I L
  · funext v; exact endMap_zero_apply v

/-- `finite_sum_of_matrices_distributes_in_left_factor` を、多重添字の番号付けで `Conf M` の上の和へ読み替える。 -/
theorem tensorPow_sum_mul_conf (X : Conf M → TensorPow M) (C : TensorPow M) :
    (∑ I, X I) * C = ∑ I, X I * C := by
  obtain ⟨r, hr⟩ : ∃ r, Fintype.card (Conf M) = r + 1 := Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
  let e : Conf M ≃ Fin (r + 1) := (Fintype.equivFin (Conf M)).trans (finCongr hr)
  calc (∑ I, X I) * C = (∑ j, X (e.symm j)) * C := by
        rw [Fintype.sum_equiv e.symm (fun j => X (e.symm j)) X fun _ => rfl]
    _ = ∑ j, X (e.symm j) * C := finite_sum_mul_of_matrices_tensorPow C r _
    _ = ∑ I, X I * C := Fintype.sum_equiv e.symm _ _ fun _ => rfl

/-- `finite_sum_of_matrices_distributes_in_right_factor` を、多重添字の番号付けで `Conf M` の上の和へ読み替える。 -/
theorem tensorPow_mul_sum_conf (C : TensorPow M) (X : Conf M → TensorPow M) :
    C * (∑ I, X I) = ∑ I, C * X I := by
  obtain ⟨r, hr⟩ : ∃ r, Fintype.card (Conf M) = r + 1 := Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
  let e : Conf M ≃ Fin (r + 1) := (Fintype.equivFin (Conf M)).trans (finCongr hr)
  calc C * (∑ I, X I) = C * ∑ j, X (e.symm j) := by
        rw [Fintype.sum_equiv e.symm (fun j => X (e.symm j)) X fun _ => rfl]
    _ = ∑ j, C * X (e.symm j) := mul_finite_sum_of_matrices_tensorPow C r _
    _ = ∑ I, C * X I := Fintype.sum_equiv e.symm _ _ fun _ => rfl

/-- 行列の積の双線型性のスカラー倍の段: `(aX)(bY) = (ab)(XY)`（成分ごとの四則）。 -/
private theorem tensorPow_smul_mul_smul_by_components (a b : ℂ) (X Y : TensorPow M) :
    (a • X) * (b • Y) = (a * b) • (X * Y) := by
  ext I J
  simp only [Matrix.mul_apply, Matrix.smul_apply, smul_eq_mul]
  rw [complex_mul_finset_sum_by_components]
  exact Finset.sum_congr rfl fun K _ => by complex_by_components

/-- 人手 Step 3 (2): `end(AB) = end(A) ∘ end(B)`。両辺は `(A,B)` について双線型なので、`A = Σ A_{I,J}E_{I,J}`、
`B = Σ B_{K,L}E_{K,L}` と展開して基底の元の場合（`end_iso_step3_basis_mul`）へ帰着する。 -/
theorem end_iso_step3_mul (A B : TensorPow M) : endMap (A * B) = endMap A ∘ endMap B := by
  -- 右辺の双線型性: `end(E_{I,J}) = Θ_{I,J}` は `End(𝓕)` の元
  have hlin : ∀ (I J : Conf M) (c : Conf M → Conf M → ℂ) (w : Conf M → Conf M → Conf M → ℂ),
      endTheta I J (∑ K : Conf M, ∑ L : Conf M, c K L • w K L)
        = ∑ K : Conf M, ∑ L : Conf M, c K L • endTheta I J (w K L) := by
    intro I J c w
    rw [end_iso_map_sum (endTheta I J) (endTheta_add I J) (endTheta_smul I J)]
    exact Finset.sum_congr rfl fun K _ =>
      end_iso_map_sum_smul (endTheta I J) (endTheta_add I J) (endTheta_smul I J) _ _ _
  funext v
  rw [Function.comp_apply]
  conv_lhs => rw [← sum_smul_endBasisMat A, ← sum_smul_endBasisMat B]
  -- 左辺: 積の双線型性と `end` の線型性で、基底の元の積 `E_{I,J}E_{K,L}` の和にし、基底の元の場合を使う
  simp only [tensorPow_sum_mul_conf]
  simp only [tensorPow_mul_sum_conf]
  simp only [tensorPow_smul_mul_smul_by_components, endMap_sum, endMap_smul, end_iso_step3_basis_mul, endMap_endBasisMat,
    Finset.sum_apply, Pi.smul_apply, Function.comp_apply]
  -- 右辺: `end(A)(end(B)v) = Σ A_{I,J} Θ_{I,J}(Σ B_{K,L} Θ_{K,L} v)` を `Θ_{I,J}` の線型性で展開する
  simp only [endMap, hlin, vec_smul_finset_sum_by_components, vec_smul_smul_by_components]

/-! ## Step 4: 単位元の保存 -/

/-- 人手 Step 4 の `I_{Mat(2,ℂ)} = E_{11}+E_{22}`（成分計算。人手の添字 `1, 2` は Lean の `Fin 2` の `0, 1`）。 -/
theorem end_iso_one_eq_single_add_single :
    (1 : Matrix (Fin 2) (Fin 2) ℂ) = Matrix.single 0 0 (1 : ℂ) + Matrix.single 1 1 (1 : ℂ) := by
  have h0 : (0 : ℂ) + 1 = 1 := (complex_numbers_form_a_field_add_comm 0 1).trans (complex_numbers_form_a_field_add_zero 1)
  ext i j
  fin_cases i <;> fin_cases j
  · exact (complex_numbers_form_a_field_add_zero 1).symm
  · exact (complex_numbers_form_a_field_add_zero 0).symm
  · exact (complex_numbers_form_a_field_add_zero 0).symm
  · exact h0.symm

/-- 人手 Step 4 の 3 行目「各因子についての `ℂ`-線型性で和を展開」: `kronecker_multilinear`（`siteProd_update_sum_smul`）を
因子 `m ∈ S` へ一つずつ当て、各因子が和 `Σ_a y_m(a)` のクロネッカー積を展開する。`S` の因子を展開したものは、
`S` の外の因子の添字を `0` に固定した多重添字 `I` についての和である。 -/
theorem end_iso_siteProd_expand_factors (y : Fin M → Fin 2 → Matrix (Fin 2) (Fin 2) ℂ)
    (S : Finset (Fin M)) (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (fun m => if m ∈ S then ∑ a : Fin 2, y m a else x m)
      = ∑ I ∈ Finset.univ.filter (fun I : Conf M => ∀ m, m ∉ S → I m = 0),
          siteProd M (fun m => if m ∈ S then y m (I m) else x m) := by
  induction S using Finset.induction_on generalizing x with
  | empty =>
      have hsingle : Finset.univ.filter (fun I : Conf M => ∀ m, m ∉ (∅ : Finset (Fin M)) → I m = 0) = {fun _ => 0} := by
        ext I
        simp only [Finset.mem_filter, Finset.mem_univ, true_and, Finset.notMem_empty, not_false_eq_true, forall_const,
          Finset.mem_singleton, funext_iff]
      rw [hsingle, Finset.sum_singleton]
      simp only [Finset.notMem_empty, if_false]
  | insert j S hj ih =>
      -- 第 `j` 因子を `kronecker_multilinear` で展開する
      have hlhs : (fun m => if m ∈ insert j S then ∑ a : Fin 2, y m a else x m)
          = Function.update (fun m => if m ∈ S then ∑ a : Fin 2, y m a else x m) j
              (∑ a ∈ Finset.univ, (1 : ℂ) • y j a) := by
        simp only [matrix_one_smul]
        funext m
        by_cases hm : m = j
        · subst hm; simp
        · simp [Finset.mem_insert, hm]
      have hupd : ∀ B : Matrix (Fin 2) (Fin 2) ℂ,
          Function.update (fun m => if m ∈ S then ∑ a : Fin 2, y m a else x m) j B
            = (fun m => if m ∈ S then ∑ a : Fin 2, y m a else Function.update x j B m) := by
        intro B
        funext m
        by_cases hm : m = j
        · subst hm; simp [hj]
        · simp [Function.update_of_ne hm]
      rw [hlhs, siteProd_update_sum_smul]
      simp only [one_smul_tensorPow, hupd, ih]
      -- 和の添字 `(a, I)` を `I` の第 `j` 成分を `a` に置いた多重添字へ付け替える
      rw [← Finset.sum_product']
      refine (Finset.sum_coe_sort _ _).symm.trans (Eq.trans ?_ (Finset.sum_coe_sort _ _))
      refine Fintype.sum_equiv ⟨fun p => ⟨Function.update p.1.2 j p.1.1, ?hto⟩,
        fun I => ⟨(I.1 j, Function.update I.1 j 0), ?hinv⟩, ?hleft, ?hright⟩ _ _ ?hvalue
      case hto =>
        obtain ⟨⟨a, I⟩, hp⟩ := p
        obtain ⟨-, hI⟩ := Finset.mem_product.mp hp
        refine Finset.mem_filter.mpr ⟨Finset.mem_univ _, fun m hm => ?_⟩
        have hmj : m ≠ j := fun h => hm (h ▸ Finset.mem_insert_self j S)
        rw [Function.update_of_ne hmj]
        exact (Finset.mem_filter.mp hI).2 m (fun h => hm (Finset.mem_insert_of_mem h))
      case hinv =>
        obtain ⟨I, hI⟩ := I
        refine Finset.mem_product.mpr ⟨Finset.mem_univ _, Finset.mem_filter.mpr ⟨Finset.mem_univ _, fun m hm => ?_⟩⟩
        by_cases hmj : m = j
        · subst hmj; exact Function.update_self _ _ _
        · show Function.update I j 0 m = 0
          rw [Function.update_of_ne hmj]
          exact (Finset.mem_filter.mp hI).2 m (by simp [hmj, hm])
      case hleft =>
        rintro ⟨⟨a, I⟩, hp⟩
        obtain ⟨-, hI⟩ := Finset.mem_product.mp hp
        refine Subtype.ext ?_
        have hIj : I j = 0 := (Finset.mem_filter.mp hI).2 j hj
        simp only [Function.update_self, Function.update_idem, Prod.mk.injEq, true_and]
        rw [Function.update_eq_self_iff, hIj]
      case hright =>
        rintro ⟨I, hI⟩
        refine Subtype.ext ?_
        simp only [Function.update_idem, Function.update_eq_self]
      case hvalue =>
        rintro ⟨⟨a, I⟩, hp⟩
        congr 1
        funext m
        by_cases hm : m = j
        · subst hm; simp [hj]
        · simp [Finset.mem_insert, hm]

/-- 人手 Step 4 の `I_{Mat(2^M,ℂ)} = Σ_I E_{I,I}`（本文の 4 行の鎖）。 -/
theorem end_iso_step4_one_eq_sum (M : ℕ) : (1 : TensorPow M) = ∑ I : Conf M, endBasisMat I I := by
  have hexp := end_iso_siteProd_expand_factors (M := M) (fun _ a => Matrix.single a a (1 : ℂ))
    Finset.univ (fun _ => (1 : Matrix (Fin 2) (Fin 2) ℂ))
  simp only [Finset.mem_univ, not_true_eq_false, IsEmpty.forall_iff, implies_true,
    Finset.filter_true, ↓reduceIte] at hexp
  calc (1 : TensorPow M)
      = siteProd M (fun _ => (1 : Matrix (Fin 2) (Fin 2) ℂ)) :=
        (siteProd_one M).symm                                -- クロネッカー積の単位元の規則（`kronecker_product_rule` (2)）
    _ = siteProd M (fun _ => Matrix.single 0 0 (1 : ℂ) + Matrix.single 1 1 (1 : ℂ)) := by
        rw [end_iso_one_eq_single_add_single]                -- `I_{Mat(2,ℂ)} = E_{11}+E_{22}` を各因子へ同時に適用
    _ = siteProd M (fun _ => ∑ a : Fin 2, Matrix.single a a (1 : ℂ)) := by
        rw [Fin.sum_univ_two]
    _ = ∑ I : Conf M, siteProd M (fun m => Matrix.single (I m) (I m) (1 : ℂ)) :=
        hexp                                                 -- 各因子についての `ℂ`-線型性で和を展開（`kronecker_multilinear`）
    _ = ∑ I : Conf M, endBasisMat I I :=
        rfl                                                  -- `E_{I,I}` の定義

/-- 人手 Step 4 (3): `end(I_{Mat(2^M,ℂ)}) = id_𝓕`。`I = Σ_I E_{I,I}`、`end` の線型性、`end(E_{I,I}) = Θ_{I,I}`、
`Σ_I Θ_{I,I} = id_𝓕`（`f_K` で比べ、基底上で一致する線型写像は等しい）。 -/
theorem end_iso_step4_one (M : ℕ) : endMap (1 : TensorPow M) = id := by
  rw [end_iso_step4_one_eq_sum, endMap_sum]
  simp only [endMap_endBasisMat]
  refine end_iso_eq_of_eq_on_basis _ id ?_ ?_ (fun _ _ => rfl) (fun _ _ => rfl) fun K => ?_
  · intro v w; simp only [Finset.sum_apply, endTheta_add, vec_finset_sum_add_by_components]
  · intro c v; simp only [Finset.sum_apply, endTheta_smul, vec_smul_finset_sum_by_components]
  · -- `(Σ_I Θ_{I,I})(f_K) = Σ_I δ_{I,K} f_I = f_K = id(f_K)`
    rw [Finset.sum_apply, vec_finset_sum_single_by_components K, endTheta_endBasisVec, if_pos rfl, id]
    intro I hI; rw [endTheta_endBasisVec, if_neg (fun h => hI h.symm)]

/-! ## 主張 -/

/-- **人手 `end_is_algebra_isomorphism`**: `def_end_iso` の `end` について、
(1) `end` は `ℂ`-線型（和とスカラー倍を保つ）で、`Mat(2^M,ℂ)` から `End(𝓕)` への全単射（単射で、`End(𝓕)` の任意の元
（和とスカラー倍を保つ写像 `T`）が `end` の像）、(2) `end(AB) = end(A) ∘ end(B)`、(3) `end(I) = id_𝓕`。 -/
theorem end_is_algebra_isomorphism (M : ℕ) :
    ((∀ A B : TensorPow M, endMap (A + B) = endMap A + endMap B) ∧
      (∀ (c : ℂ) (A : TensorPow M), endMap (c • A) = c • endMap A) ∧
      Function.Injective (endMap (M := M)) ∧
      (∀ T : (Conf M → ℂ) → (Conf M → ℂ), (∀ v w, T (v + w) = T v + T w) →
        (∀ (c : ℂ) v, T (c • v) = c • T v) → ∃ A : TensorPow M, endMap A = T)) ∧
    (∀ A B : TensorPow M, endMap (A * B) = endMap A ∘ endMap B) ∧
    endMap (1 : TensorPow M) = id := by
  refine ⟨⟨endMap_add, endMap_smul, ?_, ?_⟩, end_iso_step3_mul, end_iso_step4_one M⟩
  · -- Step 2 単射: `end(A) = end(B)` なら `Σ (A−B)_{I,J}Θ_{I,J} = end(A) − end(B) = 0` で、Step 1 の線型独立性
    intro A B hAB
    ext I K
    have h := end_iso_step1_linearIndependent (fun I J => A I J - B I J) (fun v => by
      have hv := congrFun hAB v
      simp only [endMap] at hv
      simp only [vec_sub_smul_by_components, vec_finset_sum_sub_by_components, hv]
      funext L
      exact complex_sub_self_by_components _) I K
    exact (complex_sub_eq_zero_iff_by_components _ _).mp h
  · -- Step 2 全射: Step 1 の `T = Σ t_{I,J}Θ_{I,J} = end(t)`
    intro T hadd hsmul
    exact ⟨Matrix.of fun I J => T (endBasisVec J) I, end_iso_step1_spans T hadd hsmul⟩

end Ising2D
