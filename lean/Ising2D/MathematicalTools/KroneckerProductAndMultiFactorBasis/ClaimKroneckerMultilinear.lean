/-
# クロネッカー積の各因子についての線型性（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_000c_claim_kronecker_multilinear`、ラベル **`kronecker_multilinear`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `∏_{k≠j}(A_k)_{i_kj_k}`（`k ∈ {1,…,M}∖{j}` についての積） | `∏ k ∈ Finset.univ.erase j, x k (s k) (t k)` |
| 行列の成分の鎖の 10 行（`⊠` の定義 → 行列和の成分 → スカラー倍の成分 → 複素数の分配律 → 結合律 → 交換律 → 結合律 → `⊠` の定義 → スカラー倍の成分 → 行列和の成分） | `siteProd_update_sum_smul_apply` の `calc` の 10 段 |
| 「`ν` は全単射だから、すべての成分が一致し両辺は等しい」 | `siteProd_update_sum_smul` の `Matrix.ext` |
| 「`r = 1, c_1 = c, B_1 = A_j` とすればスカラーを前に出す式を得る」 | `siteProd_update_smul` |
| 数ベクトルの場合（`(A_k)_{i_kj_k}` を `(v_k)_{i_k}` に置き換えた同じ 10 行） | `vecKron_update_sum_smul_apply` の `calc` の 10 段、`vecKron_update_sum_smul`、`vecKron_update_smul` |

- 人手の `A_1, …, A_M` は Lean の `x : Fin M → Mat(2, ℂ)`（人手の `A_k` は `x (k - 1)`）、人手の第 `j` 因子を `Σ_a c_aB_a` に
  置いた並びは Lean の `Function.update x j (∑ a ∈ t, c a • B a)` である。人手の `a = 1, …, r` は Lean の有限集合 `t` の元である
  （人手の `r ≥ 1` は Lean では使わない。`t` が空なら両辺とも零行列で、主張はそのまま成り立つ）。
- Lean の添字は `Conf M = Fin M → Fin 2` で、人手の `I = (i_1, …, i_M) ∈ 𝓘_M` をそのまま添字にするので、番号付け `ν` は
  Lean には現れない（`siteProd`（`Ising2D/Representation.lean`）の docstring）。
- 1 段目と 8 段目の「`⊠` の定義」は、`siteProd_apply`（人手 `def_kronecker` (2) の成分の式 `∏_k (A_k)_{i_kj_k}`）を引いた上で、
  積を第 `j` 因子とそれ以外の因子に分ける（`Finset.prod_erase_mul`）。人手は準備で `∏_{k≠j}` を置き、定義の積をこの形で読んでいる。
  第 `j` 因子以外が `A_k` のままであることは `Function.update_of_ne`、第 `j` 因子が置いた行列であることは `Function.update_self` である。
- 2・10 段目の行列和の成分と 3・9 段目のスカラー倍の成分（`finite_sum_of_matrices_entrywise`・`def_matrix_scalar_multiple`）は、
  本文の具体版 `finite_sum_of_matrices_entrywise_fintype` を有限集合へ適用する。数ベクトルは一列行列にして同じ具体補題を使う。
- 4 段目の複素数の分配律は `complex_numbers_form_a_field_mul_add` を有限和へ繰り返し、
  5〜7 段目で `complex_numbers_form_a_field_mul_assoc`・`complex_numbers_form_a_field_mul_comm`・`complex_numbers_form_a_field_mul_assoc` を各項に当てる。

必要十分版は `Ising2D/NecSuf/KroneckerMultilinear.lean`、具体版をその特殊化として得るのは
`ClaimKroneckerMultilinearFromNecSuf.lean` である。
-/
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionKroneckerProductOfVectors
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 複素数の分配律を有限個の項へ順に適用する。 -/
private theorem complex_mul_finset_sum {ι : Type*} (t : Finset ι) (p : ℂ) (f : ι → ℂ) :
    p * (∑ a ∈ t, f a) = ∑ a ∈ t, p * f a := by
  classical
  induction t using Finset.induction_on with
  | empty => simp
  | @insert a t ha ih =>
      simp only [Finset.sum_insert ha]
      calc
        p * (f a + ∑ b ∈ t, f b) = p * f a + p * (∑ b ∈ t, f b) :=
          complex_numbers_form_a_field_mul_add _ _ _
        _ = p * f a + ∑ b ∈ t, p * f b := by rw [ih]

/-- 本文の行列有限和の成分公式を、任意の有限集合の添字へ適用する。 -/
private theorem matrix_finset_sum_apply {ι α β : Type*} (t : Finset ι)
    (F : ι → Matrix α β ℂ) (i : α) (j : β) :
    (∑ a ∈ t, F a) i j = ∑ a ∈ t, F a i j := by
  classical
  simp_rw [← Finset.sum_attach t, Finset.attach_eq_univ]
  exact finite_sum_of_matrices_entrywise_fintype _ i j

/-- 数ベクトルを一列行列として、本文の行列有限和の成分公式を適用する。 -/
private theorem vector_finset_sum_apply {ι α : Type*} (t : Finset ι)
    (F : ι → α → ℂ) (i : α) :
    (∑ a ∈ t, F a) i = ∑ a ∈ t, F a i := by
  let C : ι → Matrix α (Fin 1) ℂ := fun a r _ => F a r
  have h := matrix_finset_sum_apply t C i (0 : Fin 1)
  simpa only [C, Matrix.sum_apply, Finset.sum_apply] using h

/-- 1 段目・4 段目の「`⊠` の定義」: 第 `j` 因子を `C` に置いたクロネッカー積の成分は、
`∏_{k≠j}(A_k)_{i_kj_k}` と `C_{i_jj_j}` の積である。 -/
theorem siteProd_update_apply (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (j : Fin M)
    (C : Matrix (Fin 2) (Fin 2) ℂ) (s t : Conf M) :
    siteProd M (Function.update x j C) s t
      = (∏ k ∈ Finset.univ.erase j, x k (s k) (t k)) * C (s j) (t j) := by
  rw [siteProd_apply, ← Finset.prod_erase_mul _ _ (Finset.mem_univ j), Function.update_self]
  congr 1
  exact Finset.prod_congr rfl fun k hk => by
    rw [Function.update_of_ne (Finset.ne_of_mem_erase hk)]

/-- **人手 `kronecker_multilinear` の成分の鎖**（10 行）:
`(A_1⊠⋯⊠(Σ_a c_aB_a)⊠⋯⊠A_M)_{I,J} = (Σ_a c_a(A_1⊠⋯⊠B_a⊠⋯⊠A_M))_{I,J}`。 -/
theorem siteProd_update_sum_smul_apply (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (j : Fin M)
    {ι : Type*} (t : Finset ι) (c : ι → ℂ) (B : ι → Matrix (Fin 2) (Fin 2) ℂ) (s u : Conf M) :
    siteProd M (Function.update x j (∑ a ∈ t, c a • B a)) s u
      = (∑ a ∈ t, c a • siteProd M (Function.update x j (B a))) s u :=
  calc siteProd M (Function.update x j (∑ a ∈ t, c a • B a)) s u
      = (∏ k ∈ Finset.univ.erase j, x k (s k) (u k)) * (∑ a ∈ t, c a • B a) (s j) (u j) :=
        siteProd_update_apply x j _ s u                                     -- `⊠` の定義
    _ = (∏ k ∈ Finset.univ.erase j, x k (s k) (u k)) * (∑ a ∈ t, (c a • B a) (s j) (u j)) := by
        rw [matrix_finset_sum_apply]                                        -- 行列の有限和の成分
    _ = (∏ k ∈ Finset.univ.erase j, x k (s k) (u k)) * (∑ a ∈ t, c a * B a (s j) (u j)) := by
        simp_rw [matrix_smul_apply]                                         -- 行列のスカラー倍の成分
    _ = ∑ a ∈ t, (∏ k ∈ Finset.univ.erase j, x k (s k) (u k)) * (c a * B a (s j) (u j)) := by
        rw [complex_mul_finset_sum]                                       -- 複素数の分配律
    _ = ∑ a ∈ t, ((∏ k ∈ Finset.univ.erase j, x k (s k) (u k)) * c a) * B a (s j) (u j) :=
        Finset.sum_congr rfl fun a _ => (complex_numbers_form_a_field_mul_assoc _ _ _).symm
    _ = ∑ a ∈ t, (c a * (∏ k ∈ Finset.univ.erase j, x k (s k) (u k))) * B a (s j) (u j) :=
        Finset.sum_congr rfl fun a _ => by rw [complex_numbers_form_a_field_mul_comm _ (c a)]
    _ = ∑ a ∈ t, c a * ((∏ k ∈ Finset.univ.erase j, x k (s k) (u k)) * B a (s j) (u j)) :=
        Finset.sum_congr rfl fun a _ => complex_numbers_form_a_field_mul_assoc _ _ _
    _ = ∑ a ∈ t, c a * siteProd M (Function.update x j (B a)) s u :=
        Finset.sum_congr rfl fun a _ => by rw [siteProd_update_apply]        -- `⊠` の定義
    _ = ∑ a ∈ t, (c a • siteProd M (Function.update x j (B a))) s u := by
        simp_rw [tensorPow_smul_apply]                                      -- 行列のスカラー倍の成分
    _ = (∑ a ∈ t, c a • siteProd M (Function.update x j (B a))) s u := by
        rw [matrix_finset_sum_apply]                                        -- 行列の有限和の成分

/-- **人手 `kronecker_multilinear`**（行列）:
`A_1⊠⋯⊠(Σ_a c_aB_a)⊠⋯⊠A_M = Σ_a c_a(A_1⊠⋯⊠B_a⊠⋯⊠A_M)`。 -/
theorem siteProd_update_sum_smul (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (j : Fin M)
    {ι : Type*} (t : Finset ι) (c : ι → ℂ) (B : ι → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (Function.update x j (∑ a ∈ t, c a • B a))
      = ∑ a ∈ t, c a • siteProd M (Function.update x j (B a)) :=
  Matrix.ext (siteProd_update_sum_smul_apply x j t c B)   -- すべての成分が一致する

/-- **人手 `kronecker_multilinear` の `r = 1` の場合**（行列）:
`A_1⊠⋯⊠(cA_j)⊠⋯⊠A_M = c(A_1⊠⋯⊠A_M)`。人手の「`r = 1, c_1 = c, B_1 = A_j` とすれば」は、
`siteProd_update_sum_smul` の `t` を `Fin 1` の全体、`c_1 := c`、`B_1 := A` としたものである
（Lean の第 `j` 因子 `A` は人手の `A_j`）。 -/
theorem siteProd_update_smul (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (j : Fin M) (c : ℂ)
    (A : Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (Function.update x j (c • A)) = c • siteProd M (Function.update x j A) := by
  have h := siteProd_update_sum_smul x j (Finset.univ : Finset (Fin 1)) (fun _ => c) (fun _ => A)
  simpa only [Finset.univ_unique, Finset.sum_singleton] using h

/-- 数ベクトルの場合の「`⊠` の定義」: 第 `j` 因子を `w` に置いたクロネッカー積の成分は、
`∏_{k≠j}(v_k)_{i_k}` と `w_{i_j}` の積である。 -/
theorem vecKron_update_apply (v : Fin M → Fin 2 → ℂ) (j : Fin M) (w : Fin 2 → ℂ) (I : Conf M) :
    vecKron M (Function.update v j w) I
      = (∏ k ∈ Finset.univ.erase j, v k (I k)) * w (I j) := by
  rw [vecKron_apply, ← Finset.prod_erase_mul _ _ (Finset.mem_univ j), Function.update_self]
  congr 1
  exact Finset.prod_congr rfl fun k hk => by
    rw [Function.update_of_ne (Finset.ne_of_mem_erase hk)]

/-- **人手 `kronecker_multilinear` の数ベクトルの場合の成分の鎖**（行列の場合と同じ 10 行）。 -/
theorem vecKron_update_sum_smul_apply (v : Fin M → Fin 2 → ℂ) (j : Fin M)
    {ι : Type*} (t : Finset ι) (c : ι → ℂ) (w : ι → Fin 2 → ℂ) (I : Conf M) :
    vecKron M (Function.update v j (∑ a ∈ t, c a • w a)) I
      = (∑ a ∈ t, c a • vecKron M (Function.update v j (w a))) I :=
  calc vecKron M (Function.update v j (∑ a ∈ t, c a • w a)) I
      = (∏ k ∈ Finset.univ.erase j, v k (I k)) * (∑ a ∈ t, c a • w a) (I j) :=
        vecKron_update_apply v j _ I                                         -- `⊠` の定義
    _ = (∏ k ∈ Finset.univ.erase j, v k (I k)) * (∑ a ∈ t, (c a • w a) (I j)) := by
        rw [vector_finset_sum_apply]                                        -- 数ベクトルの有限和の成分
    _ = (∏ k ∈ Finset.univ.erase j, v k (I k)) * (∑ a ∈ t, c a * w a (I j)) := by
        simp_rw [vec_smul_apply]                                            -- 数ベクトルのスカラー倍の成分
    _ = ∑ a ∈ t, (∏ k ∈ Finset.univ.erase j, v k (I k)) * (c a * w a (I j)) := by
        rw [complex_mul_finset_sum]                                       -- 複素数の分配律
    _ = ∑ a ∈ t, ((∏ k ∈ Finset.univ.erase j, v k (I k)) * c a) * w a (I j) :=
        Finset.sum_congr rfl fun a _ => (complex_numbers_form_a_field_mul_assoc _ _ _).symm
    _ = ∑ a ∈ t, (c a * (∏ k ∈ Finset.univ.erase j, v k (I k))) * w a (I j) :=
        Finset.sum_congr rfl fun a _ => by rw [complex_numbers_form_a_field_mul_comm _ (c a)]
    _ = ∑ a ∈ t, c a * ((∏ k ∈ Finset.univ.erase j, v k (I k)) * w a (I j)) :=
        Finset.sum_congr rfl fun a _ => complex_numbers_form_a_field_mul_assoc _ _ _
    _ = ∑ a ∈ t, c a * vecKron M (Function.update v j (w a)) I :=
        Finset.sum_congr rfl fun a _ => by rw [vecKron_update_apply]         -- `⊠` の定義
    _ = ∑ a ∈ t, (c a • vecKron M (Function.update v j (w a))) I := by
        simp_rw [confVec_smul_apply]                                        -- 数ベクトルのスカラー倍の成分
    _ = (∑ a ∈ t, c a • vecKron M (Function.update v j (w a))) I := by
        rw [vector_finset_sum_apply]                                        -- 数ベクトルの有限和の成分

/-- **人手 `kronecker_multilinear`**（数ベクトル）:
`v_1⊠⋯⊠(Σ_a c_aw_a)⊠⋯⊠v_M = Σ_a c_a(v_1⊠⋯⊠w_a⊠⋯⊠v_M)`。 -/
theorem vecKron_update_sum_smul (v : Fin M → Fin 2 → ℂ) (j : Fin M)
    {ι : Type*} (t : Finset ι) (c : ι → ℂ) (w : ι → Fin 2 → ℂ) :
    vecKron M (Function.update v j (∑ a ∈ t, c a • w a))
      = ∑ a ∈ t, c a • vecKron M (Function.update v j (w a)) :=
  funext (vecKron_update_sum_smul_apply v j t c w)   -- すべての成分が一致する

/-- **人手 `kronecker_multilinear` の `r = 1` の場合**（数ベクトル）:
`v_1⊠⋯⊠(cv_j)⊠⋯⊠v_M = c(v_1⊠⋯⊠v_M)`。 -/
theorem vecKron_update_smul (v : Fin M → Fin 2 → ℂ) (j : Fin M) (c : ℂ) (w : Fin 2 → ℂ) :
    vecKron M (Function.update v j (c • w)) = c • vecKron M (Function.update v j w) := by
  have h := vecKron_update_sum_smul v j (Finset.univ : Finset (Fin 1)) (fun _ => c) (fun _ => w)
  simpa only [Finset.univ_unique, Finset.sum_singleton] using h

end Ising2D
