/-
# `end` は単位的 `ℂ`-代数の同型（**具体版**）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_005b_claim_end_is_algebra_isomorphism`、ラベル **`end_is_algebra_isomorphism`**）

## 人手の Step との対応

| 人手 | Lean |
| --- | --- |
| 冒頭の `δ_{I,J} = Π_m δ_{i_m,j_m}` | `endBasisVec_apply`・`endBasisMat_apply`（`DefinitionEndIsomorphism.lean`）の中の同じ段 |
| Step 1 張ること（`T = Σ t_{I,J} Θ_{I,J}`） | `end_iso_step1_spans` |
| Step 1 線型独立性 | `end_iso_step1_linearIndependent` |
| 「基底上で一致する線型写像は等しい」 | `end_iso_eq_of_eq_on_basis` |
| Step 2 (1) | `end_is_algebra_isomorphism` の (1)（`endMap_add`・`endMap_smul` と Step 1） |
| Step 3 の `E_{I,J}E_{K,L} = δ_{J,K}E_{I,L}` | `end_iso_step3_basisMat_mul` |
| Step 3 の `Θ_{I,J} ∘ Θ_{K,L} = δ_{J,K}Θ_{I,L}` | `end_iso_step3_theta_comp` |
| Step 3 の最後の鎖と双線型性による帰着 | `end_iso_step3_mul` |
| Step 4 (3) | `end_iso_step4_one` |

`End(𝓕)` の元は、Lean では写像 `(Conf M → ℂ) → (Conf M → ℂ)` で和とスカラー倍を保つものとして表す（`DefinitionEndIsomorphism.lean` の冒頭）。
(1) の「全単射」は、`End(𝓕)` を値域とする全単射なので、単射性（`Function.Injective endMap`）と、
和とスカラー倍を保つ任意の写像 `T` が `end` の像であること（全射性）の二つで述べる。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionEndIsomorphism

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 線型性 -/

/-- `end` は和を保つ（`end` は `ℂ`-線型。`end(A) = Σ A_{I,J} Θ_{I,J}` の係数の和）。 -/
theorem endMap_add (A B : TensorPow M) : endMap (A + B) = endMap A + endMap B := by
  funext v
  simp only [endMap, Matrix.add_apply, add_smul, Finset.sum_add_distrib, Pi.add_apply]

/-- `end` はスカラー倍を保つ（`end` は `ℂ`-線型）。 -/
theorem endMap_smul (c : ℂ) (A : TensorPow M) : endMap (c • A) = c • endMap A := by
  funext v
  simp only [endMap, Matrix.smul_apply, smul_eq_mul, mul_smul, Finset.smul_sum, Pi.smul_apply]

/-- `end` は有限和を保つ（`endMap_add` の繰り返し）。 -/
theorem endMap_sum {ι : Type*} (s : Finset ι) (A : ι → TensorPow M) :
    endMap (∑ i ∈ s, A i) = ∑ i ∈ s, endMap (A i) := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      funext v
      simp [endMap]
  | insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, endMap_add, ih]

/-- 和とスカラー倍を保つ写像 `T` は有限和を保つ（`End(𝓕)` の元の和の保存の繰り返し）。 -/
theorem end_iso_map_sum (T : (Conf M → ℂ) → (Conf M → ℂ))
    (hadd : ∀ v w, T (v + w) = T v + T w) (hsmul : ∀ (c : ℂ) v, T (c • v) = c • T v)
    {ι : Type*} (s : Finset ι) (w : ι → Conf M → ℂ) :
    T (∑ i ∈ s, w i) = ∑ i ∈ s, T (w i) := by
  classical
  have h0 : T 0 = 0 := by
    have := hsmul 0 0
    rwa [zero_smul, zero_smul] at this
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
    rwa [zero_smul, zero_smul] at this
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
  rw [Finset.sum_eq_single K]                            -- `δ_{J,K}` は `J = K` のときだけ `1`
  · rw [if_pos rfl]
  · intro J _ hJ; rw [if_neg (fun h => hJ h.symm), smul_zero]
  · intro hK; exact absurd (Finset.mem_univ K) hK

/-- 人手 Step 1 張ること: 和とスカラー倍を保つ `T` は、`t_{I,J} := (T(f_J))_I`（`T(f_J) = Σ_I t_{I,J} f_I` の係数）について
`T = Σ_{I,J} t_{I,J}Θ_{I,J}`。両辺を `f_K` で比べ、基底上で一致する線型写像は等しいことを使う。 -/
theorem end_iso_step1_spans (T : (Conf M → ℂ) → (Conf M → ℂ))
    (hadd : ∀ v w, T (v + w) = T v + T w) (hsmul : ∀ (c : ℂ) v, T (c • v) = c • T v) :
    (fun v => ∑ I : Conf M, ∑ J : Conf M, T (endBasisVec J) I • endTheta I J v) = T := by
  refine end_iso_eq_of_eq_on_basis _ T ?_ ?_ hadd hsmul fun K => ?_
  · intro v w
    simp only [endTheta_add, smul_add, Finset.sum_add_distrib]
  · intro c v
    simp only [endTheta_smul, Finset.smul_sum]
    exact Finset.sum_congr rfl fun I _ => Finset.sum_congr rfl fun J _ => smul_comm _ _ _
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
  rw [Finset.sum_apply, Finset.sum_eq_single I, Pi.smul_apply, endBasisVec_apply, if_pos rfl,
    smul_eq_mul, mul_one] at hI                          -- 第 `I` 成分
  · exact hI
  · intro J _ hJ; rw [Pi.smul_apply, endBasisVec_apply, if_neg hJ, smul_zero]
  · intro hI'; exact absurd (Finset.mem_univ I) hI'

/-! ## Step 3: 積の保存 -/

/-- `Mat(2,ℂ)` の行列単位の積 `E_{ij}E_{kl} = δ_{j,k}E_{il}`（成分計算）。 -/
theorem end_iso_single_mul_single (i j k l : Fin 2) :
    Matrix.single i j (1 : ℂ) * Matrix.single k l (1 : ℂ)
      = if j = k then Matrix.single i l (1 : ℂ) else 0 := by
  by_cases h : j = k
  · subst h; rw [if_pos rfl, Matrix.single_mul_single_same, mul_one]
  · rw [if_neg h]; exact Matrix.single_mul_single_of_ne (1 : ℂ) i j k h 1

/-- 人手 Step 3 の `E_{I,J}E_{K,L} = δ_{J,K}E_{I,L}`: クロネッカー積の積の規則（`kronecker_product_rule` (1)。Lean は `siteProd_mul`）、
`E_{ij}E_{kl} = δ_{j,k}E_{il}` を各因子へ同時に適用、各因子の係数 `δ_{j_m,k_m}` の積を外へ出して
`δ_{J,K} = Π_m δ_{j_m,k_m}`。 -/
theorem end_iso_step3_basisMat_mul (I J K L : Conf M) :
    endBasisMat I J * endBasisMat K L = if J = K then endBasisMat I L else 0 := by
  rw [endBasisMat, endBasisMat, ← siteProd_mul]          -- クロネッカー積の積の規則
  ext P Q
  rw [siteProd_apply]
  simp only [Pi.mul_apply, end_iso_single_mul_single]    -- `E_{ij}E_{kl} = δ_{j,k}E_{il}` を各因子へ
  by_cases h : J = K
  · subst h
    simp only [if_true, endBasisMat, siteProd_apply]     -- 全ての因子で `δ_{j_m,j_m} = 1`
  · rw [if_neg h, Matrix.zero_apply]                     -- ある因子で `δ_{j_m,k_m} = 0`
    obtain ⟨m, hm⟩ : ∃ m, J m ≠ K m := by
      by_contra hc
      exact h (funext fun m => by_contra fun hm => hc ⟨m, hm⟩)
    exact Finset.prod_eq_zero (Finset.mem_univ m) (by rw [if_neg hm, Matrix.zero_apply])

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
    · simp
  · intro c v; split_ifs
    · exact endTheta_smul I L c v
    · simp
  · rw [Function.comp_apply, endTheta_endBasisVec K L P]  -- `Θ_{K,L}(f_P) = δ_{L,P}f_K`
    by_cases hJK : J = K
    · subst hJK
      rw [if_pos rfl, endTheta_endBasisVec I L P]
      by_cases hPL : P = L
      · rw [if_pos hPL, if_pos hPL, endTheta_endBasisVec, if_pos rfl]   -- `Θ_{I,J}(f_J) = f_I`
      · rw [if_neg hPL, if_neg hPL]
        have := endTheta_smul I J 0 0                    -- `Θ_{I,J}` の線型性（`Θ(0) = 0`）
        rwa [zero_smul, zero_smul] at this
    · rw [if_neg hJK]
      by_cases hPL : P = L
      · rw [if_pos hPL, endTheta_endBasisVec, if_neg (fun h => hJK h.symm)]  -- `Θ_{I,J}(f_K) = δ_{J,K}f_I`
      · rw [if_neg hPL]
        have := endTheta_smul I J 0 0
        rwa [zero_smul, zero_smul] at this

/-- 人手 Step 3 の最後の鎖: `end(E_{I,J}E_{K,L}) = end(E_{I,J}) ∘ end(E_{K,L})`
（`E_{I,J}E_{K,L} = δ_{J,K}E_{I,L}`、`end` の線型性、`end(E_{I,L}) = Θ_{I,L}`、`Θ_{I,J}∘Θ_{K,L} = δ_{J,K}Θ_{I,L}`、
`end` の定義を 2 箇所へ）。 -/
theorem end_iso_step3_basis_mul (I J K L : Conf M) :
    endMap (endBasisMat I J * endBasisMat K L)
      = endMap (endBasisMat I J) ∘ endMap (endBasisMat K L) := by
  rw [end_iso_step3_basisMat_mul, endMap_endBasisMat, endMap_endBasisMat, end_iso_step3_theta_comp]
  split_ifs
  · exact endMap_endBasisMat I L
  · funext v; simp [endMap]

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
  simp only [Finset.sum_mul]
  simp only [Finset.mul_sum]
  simp only [smul_mul_smul_comm, endMap_sum, endMap_smul, end_iso_step3_basis_mul, endMap_endBasisMat,
    Finset.sum_apply, Pi.smul_apply, Function.comp_apply]
  -- 右辺: `end(A)(end(B)v) = Σ A_{I,J} Θ_{I,J}(Σ B_{K,L} Θ_{K,L} v)` を `Θ_{I,J}` の線型性で展開する
  simp only [endMap, hlin, Finset.smul_sum, smul_smul]

/-! ## Step 4: 単位元の保存 -/

/-- 人手 Step 4 の `I_{Mat(2^M,ℂ)} = Σ_I E_{I,I}`（成分で比べる。`(E_{I,I})_{P,Q} = δ_{I,P}δ_{I,Q}`）。 -/
theorem end_iso_step4_one_eq_sum (M : ℕ) : (1 : TensorPow M) = ∑ I : Conf M, endBasisMat I I := by
  ext P Q
  rw [Matrix.sum_apply, Matrix.one_apply, Finset.sum_eq_single P]
  · rw [endBasisMat_apply]
    by_cases h : P = Q <;> simp [h]
  · intro R _ hR
    rw [endBasisMat_apply, if_neg (fun hc => hR hc.1)]
  · intro hP; exact absurd (Finset.mem_univ P) hP

/-- 人手 Step 4 (3): `end(I_{Mat(2^M,ℂ)}) = id_𝓕`。`I = Σ_I E_{I,I}`、`end` の線型性、`end(E_{I,I}) = Θ_{I,I}`、
`Σ_I Θ_{I,I} = id_𝓕`（`f_K` で比べ、基底上で一致する線型写像は等しい）。 -/
theorem end_iso_step4_one (M : ℕ) : endMap (1 : TensorPow M) = id := by
  rw [end_iso_step4_one_eq_sum, endMap_sum]
  simp only [endMap_endBasisMat]
  refine end_iso_eq_of_eq_on_basis _ id ?_ ?_ (fun _ _ => rfl) (fun _ _ => rfl) fun K => ?_
  · intro v w; simp only [Finset.sum_apply, endTheta_add, Finset.sum_add_distrib]
  · intro c v; simp only [Finset.sum_apply, endTheta_smul, Finset.smul_sum]
  · -- `(Σ_I Θ_{I,I})(f_K) = Σ_I δ_{I,K} f_I = f_K = id(f_K)`
    rw [Finset.sum_apply, Finset.sum_eq_single K, endTheta_endBasisVec, if_pos rfl, id]
    · intro I _ hI; rw [endTheta_endBasisVec, if_neg (fun h => hI h.symm)]
    · intro hK; exact absurd (Finset.mem_univ K) hK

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
      simp only [sub_smul, Finset.sum_sub_distrib, hv, sub_self]) I K
    exact sub_eq_zero.mp h
  · -- Step 2 全射: Step 1 の `T = Σ t_{I,J}Θ_{I,J} = end(t)`
    intro T hadd hsmul
    exact ⟨Matrix.of fun I J => T (endBasisVec J) I, end_iso_step1_spans T hadd hsmul⟩

end Ising2D
