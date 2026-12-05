/-
# 冪等行列のトレースは像の次元（**必要十分版**）

具体版: `Ising2D/MathematicalTools/TraceConjugateTransposeAndPositiveDefiniteness/DefinitionTrace.lean` の
`trace_of_idempotent` とその準備・Step 1〜3 の補題（人手 `trace_of_idempotent`、`structured-latex/content/009_eigenvalues_of_V.ts`）。
具体版をこのファイルの特殊化として導くのは、同じフォルダの `ClaimTraceOfIdempotentFromNecSuf.lean`。

| 具体版の段 | 必要十分版 |
| --- | --- |
| 準備 `idempotent_sq_eq_mul_self`（4 段）・`idempotent_mul_self_of_sq` | 同名（同じ 4 段） |
| Step 1 の `idempotent_decomposition_apply`（7 段）・`idempotent_decomposition`・`idempotent_sub_mem_ker`（4 段）・`idempotent_range_inter_ker_eq_zero`（5 段）・`isCompl_range_ker_of_idempotent` | 同名（同じ段） |
| Step 2 の `idempotent_mulVec_of_eq_mulVec`（4 段）・`idempotentAdaptedBasis`（`im Q`・`ker Q` の基底を `Fin.append` でつなぐ）・`_mem_range`・`_mem_ker`・`_isBasis`（`concatenated_bases_of_direct_sum_form_basis`）・`idempotentDiag`・`idempotent_mul_columns_eq`（11 段） | 同名（同じ段。基底をつなぐ段は `NecSuf.concatenated_bases_of_direct_sum_form_basis`） |
| Step 3 の `P'`（`matrix_of_basis_columns_has_inverse` の準備 (L)・`PC = I`・`CP = I` の 3 段）・`trace_similarity_invariant_of_columns`（5 段）・`trace_of_idempotent`（9 段） | 同名（同じ段。`P'` は `NecSuf.matrix_of_basis_columns_has_inverse`） |

数ベクトルは具体版と同じく `n` 行 1 列の行列で持ち、`im Q := {Qx}`・`ker Q := {x | Qx = 0}` は集合、基底・次元・直和は
`Ising2D/NecSuf/SubspacesBasesAndDimension.lean` の `FamIsBasis`・`famDim`・`IsDirectSumOfTwo` で読む（具体版の `MatIsBasis`・`matDim`・
`IsDirectSumOfTwoMat` の係数を `K` にしたもの）。具体版との違いは、`im Q`・`ker Q` が基底を持つことを仮定に置くことだけである
（具体版は `subspace_has_basis` で出すが、そこで体であることを使う）。`im Q`・`ker Q` が部分空間であることは、具体版の
`image_of_matrix_is_subspace`・`kernel_of_matrix_is_subspace` と同じ 3 条件を `matrix_image_is_subspaceSet`・`matrix_kernel_is_subspaceSet` で示す。
段のコメントの根拠名（`complex_numbers_form_a_field` など）は具体版のものをそのまま残した。どの段がどの人手の行かを追うためである。

## 何が効いているか / 効いていないか

係数は可換環 `K` でよく、体である必要はない。複素数であること（`i` の存在、代数的閉性、標数 `0`、絶対値やノルム）も、
零でない元の逆元も、どの段にも出ない。主張の右辺の自然数 `dim_K im Q`（`famDim`）は `K` への像（`1_K` をその個数だけ足した元）である。

削れない仮定:
- **乗法の可換性**（`CommRing K`）: Step 3 の `P'` を作る準備 (L) `P_{ij} y_j = y_j (v_j)_i`（`matrix_of_basis_columns_has_inverse`）と、
  2 段目の巡回性 `tr(AB) = tr(BA)`（`Matrix.trace_mul_comm`。非可換な係数では `Σ A_{ij}B_{ji} = Σ B_{ji}A_{ij}` が崩れる）、
  `im Q` がスカラー倍で閉じること（`Q(ax) = a(Qx)`）で使う。基底をつなぐ段は環（`-1` 倍）までしか要らない。
- **`im Q` が基底を持つこと**（`hIm`）: 主張の右辺 `dim_K im Q` を定めるのに要る。体なら `subspace_has_basis` で出るので、
  具体版 `K := ℂ` はそのまま特殊化になる。体でない係数では崩れうる: `ℤ/6ℤ` の 1×1 行列 `Q = 3` は `3^2 = 3` で冪等だが、
  `im Q = {0, 3}` は基底を持たない（`(3)` は `2·3 = 0` で線型独立でなく、空の族は `{0}` しか張らない）。
- **`ker Q` が基底を持つこと**（`hKer`）: 主張には要らず、Step 2 の「`ker Q` の基底を取る」という手順が要るだけである。

使っていない構造: 零でない元の逆元、`1 ≠ 0`、順序、ノルム、極限、`K` の元の個数、`n` の添字の順序（添字の型は `Fintype` と
`DecidableEq` だけ）。`DecidableEq n` は単位行列 `I` と標準基底を作るのに要る。基底の元の個数 `r + s` が `n` の元の個数に等しいことも使わない。
-/
import Mathlib.LinearAlgebra.Matrix.Trace
import Ising2D.NecSuf.SubspacesBasesAndDimension

namespace Ising2D.NecSuf

open Matrix

section TraceIdempotent

variable {K : Type*} [CommRing K] {n : Type*} [Fintype n] [DecidableEq n]

theorem idempotent_sq_eq_mul_self (Q : Matrix n n K) : Q ^ 2 = Q * Q :=
  calc Q ^ 2
      = Q ^ 1 * Q := pow_succ Q 1                          -- `def_matrix_power` の `A^{m+1} := A^m A` を `m = 1` に
    _ = (Q ^ 0 * Q) * Q := by rw [pow_succ Q 0]            -- `def_matrix_power` の `A^{m+1} := A^m A` を `m = 0` に
    _ = (1 * Q) * Q := by rw [pow_zero]                    -- `def_matrix_power` の `A^0 := I`
    _ = Q * Q := by rw [Matrix.one_mul]                    -- `identity_matrix_is_left_unit_of_mat_mult`

theorem idempotent_mul_self_of_sq (Q : Matrix n n K) (hQ : Q ^ 2 = Q) : Q * Q = Q :=
  (idempotent_sq_eq_mul_self Q).symm.trans hQ

omit [DecidableEq n] in
theorem idempotent_decomposition_apply (Q : Matrix n n K) (x : Matrix n (Fin 1) K) (k : n) (z : Fin 1) :
    (Q * x + (x - Q * x)) k z = x k z :=
  calc (Q * x + (x - Q * x)) k z
      = (Q * x) k z + (x - Q * x) k z := Matrix.add_apply _ _ _ _            -- `def_matrix_sum`
    _ = (Q * x) k z + (x k z - (Q * x) k z) := by rw [Matrix.sub_apply]       -- `def_matrix_difference`
    _ = (Q * x) k z + (x k z + -(Q * x) k z) := by rw [sub_eq_add_neg]        -- `def_complex_difference`（`z → x_k, w → (Qx)_k`）
    _ = (Q * x) k z + (-(Q * x) k z + x k z) := by rw [add_comm (x k z)]      -- `complex_numbers_form_a_field` の和の可換律
    _ = ((Q * x) k z + -(Q * x) k z) + x k z := (add_assoc _ _ _).symm        -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = 0 + x k z := by rw [add_neg_cancel]                                    -- `complex_numbers_form_a_field` の加法の逆元
    _ = x k z := zero_add _                                                     -- `complex_zero_plus_is_original`（`z → x_k`）

omit [DecidableEq n] in
theorem idempotent_decomposition (Q : Matrix n n K) (x : Matrix n (Fin 1) K) : x = Q * x + (x - Q * x) :=
  (Matrix.ext (idempotent_decomposition_apply Q x)).symm

omit [DecidableEq n] in
theorem idempotent_sub_mem_ker (Q : Matrix n n K) (hQQ : Q * Q = Q) (x : Matrix n (Fin 1) K) :
    Q * (x - Q * x) = 0 :=
  calc Q * (x - Q * x)
      = Q * x - Q * (Q * x) := Matrix.mul_sub _ _ _                     -- `mat_mult_vector_difference`
    _ = Q * x - (Q * Q) * x := by rw [Matrix.mul_assoc]                 -- `mat_mult_associative`
    _ = Q * x - Q * x := by rw [hQQ]                                     -- 準備の `QQ = Q`
    _ = 0 := sub_self _                                                  -- `matrix_difference_zero_iff_equal` の `⇐` を `A = B = Qx` に

omit [DecidableEq n] in
theorem idempotent_range_inter_ker_eq_zero (Q : Matrix n n K) (hQQ : Q * Q = Q) (x y : Matrix n (Fin 1) K)
    (hx : y = Q * x) (hy : Q * y = 0) : y = 0 :=
  calc y
      = Q * x := hx                                         -- `x` の取り方
    _ = (Q * Q) * x := by rw [hQQ]                          -- 準備の `QQ = Q`
    _ = Q * (Q * x) := Matrix.mul_assoc _ _ _               -- `mat_mult_associative`
    _ = Q * y := by rw [← hx]                               -- `Qx = y`
    _ = 0 := hy                                             -- `y ∈ ker Q`

theorem isCompl_range_ker_of_idempotent (Q : Matrix n n K) (hQ : Q ^ 2 = Q) :
    IsDirectSumOfTwo (Set.univ : Set (Matrix n (Fin 1) K))
      {y | ∃ x : Matrix n (Fin 1) K, y = Q * x} {x | Q * x = 0} := by
  have hQQ := idempotent_mul_self_of_sq Q hQ
  refine ⟨Set.subset_univ _, Set.subset_univ _, fun x _ => ?_, fun y hyr hyk => ?_⟩
  · exact ⟨Q * x, ⟨x, rfl⟩, x - Q * x, idempotent_sub_mem_ker Q hQQ x, idempotent_decomposition Q x⟩
  · obtain ⟨x, hx⟩ := hyr
    exact idempotent_range_inter_ker_eq_zero Q hQQ x y hx hyk

omit [DecidableEq n] in
theorem idempotent_mulVec_of_eq_mulVec (Q : Matrix n n K) (hQQ : Q * Q = Q) (x v : Matrix n (Fin 1) K)
    (hv : v = Q * x) : Q * v = v :=
  calc Q * v
      = Q * (Q * x) := by rw [hv]                           -- `v_j = Qx_j`
    _ = (Q * Q) * x := (Matrix.mul_assoc _ _ _).symm        -- `mat_mult_associative`
    _ = Q * x := by rw [hQQ]                                -- 準備の `QQ = Q`
    _ = v := hv.symm                                        -- `v_j = Qx_j`

omit [DecidableEq n] in
/-- 具体版 `image_of_matrix_is_subspace` の 3 条件（基底をつなぐ段に `im Q` が部分空間であることを渡す）。 -/
theorem matrix_image_is_subspaceSet (Q : Matrix n n K) :
    IsSubspaceSet K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} where
  zero_mem := ⟨0, (Matrix.mul_zero Q).symm⟩
  add_mem := by
    rintro _ _ ⟨x, rfl⟩ ⟨x', rfl⟩
    exact ⟨x + x', (Matrix.mul_add Q x x').symm⟩
  smul_mem := by
    rintro a _ ⟨x, rfl⟩
    exact ⟨a • x, (Matrix.mul_smul Q a x).symm⟩

omit [DecidableEq n] in
/-- 具体版 `kernel_of_matrix_is_subspace` の 3 条件。 -/
theorem matrix_kernel_is_subspaceSet (Q : Matrix n n K) :
    IsSubspaceSet K {x : Matrix n (Fin 1) K | Q * x = 0} where
  zero_mem := Matrix.mul_zero Q
  add_mem := by
    intro x x' hx hx'
    show Q * (x + x') = 0
    rw [Matrix.mul_add, show Q * x = 0 from hx, show Q * x' = 0 from hx', add_zero]
  smul_mem := by
    intro a x hx
    show Q * (a • x) = 0
    rw [Matrix.mul_smul, show Q * x = 0 from hx, smul_zero]

/-- 人手 Step 2 の基底: `im Q` の基底（`famDim` が選んだもの）と `ker Q` の基底を `Fin.append` でつないだ族。 -/
noncomputable def idempotentAdaptedBasis (Q : Matrix n n K)
    (hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} u)
    (hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {x : Matrix n (Fin 1) K | Q * x = 0} u) :
    Fin (famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm
      + famDim K {x : Matrix n (Fin 1) K | Q * x = 0} hKer) → Matrix n (Fin 1) K :=
  Fin.append (Classical.choose_spec hIm).choose (Classical.choose_spec hKer).choose

omit [DecidableEq n] in
theorem idempotentAdaptedBasis_mem_range (Q : Matrix n n K)
    (hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} u)
    (hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {x : Matrix n (Fin 1) K | Q * x = 0} u)
    (j : Fin (famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm
      + famDim K {x : Matrix n (Fin 1) K | Q * x = 0} hKer))
    (hj : (j : ℕ) < famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm) :
    idempotentAdaptedBasis Q hIm hKer j ∈ {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} := by
  obtain ⟨i, rfl⟩ : ∃ i, Fin.castAdd _ i = j := ⟨⟨j, hj⟩, rfl⟩
  rw [idempotentAdaptedBasis, Fin.append_left]
  exact (Classical.choose_spec hIm).choose_spec.1.1 i

omit [DecidableEq n] in
theorem idempotentAdaptedBasis_mem_ker (Q : Matrix n n K)
    (hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} u)
    (hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {x : Matrix n (Fin 1) K | Q * x = 0} u)
    (j : Fin (famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm
      + famDim K {x : Matrix n (Fin 1) K | Q * x = 0} hKer))
    (hj : ¬ (j : ℕ) < famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm) :
    idempotentAdaptedBasis Q hIm hKer j ∈ {x : Matrix n (Fin 1) K | Q * x = 0} := by
  obtain ⟨i, rfl⟩ : ∃ i, Fin.natAdd _ i = j :=
    ⟨⟨j - famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm, by omega⟩,
      Fin.ext (by simp only [Fin.natAdd]; omega)⟩
  rw [idempotentAdaptedBasis, Fin.append_right]
  exact (Classical.choose_spec hKer).choose_spec.1.1 i

/-- 人手 Step 2 の「Step 1 の直和分解より `v_1, …, v_n` は基底」（`concatenated_bases_of_direct_sum_form_basis`）。 -/
theorem idempotentAdaptedBasis_isBasis (Q : Matrix n n K) (hQ : Q ^ 2 = Q)
    (hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} u)
    (hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {x : Matrix n (Fin 1) K | Q * x = 0} u) :
    FamIsBasis K (Set.univ : Set (Matrix n (Fin 1) K)) (idempotentAdaptedBasis Q hIm hKer) :=
  concatenated_bases_of_direct_sum_form_basis (matrix_image_is_subspaceSet Q) (matrix_kernel_is_subspaceSet Q)
    (isCompl_range_ker_of_idempotent Q hQ)
    (Classical.choose_spec hIm).choose_spec (Classical.choose_spec hKer).choose_spec

def idempotentDiag (r s : ℕ) : Matrix (Fin (r + s)) (Fin (r + s)) K :=
  fun k l => if k = l ∧ (k : ℕ) < r then 1 else 0

theorem idempotent_mul_columns_eq (Q : Matrix n n K) (hQ : Q ^ 2 = Q)
    (hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} u)
    (hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {x : Matrix n (Fin 1) K | Q * x = 0} u) :
    Q * Matrix.of (fun j l => idempotentAdaptedBasis Q hIm hKer l j 0)
      = Matrix.of (fun j l => idempotentAdaptedBasis Q hIm hKer l j 0)
        * idempotentDiag (famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm)
            (famDim K {x : Matrix n (Fin 1) K | Q * x = 0} hKer) := by
  set r := famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm
  set s := famDim K {x : Matrix n (Fin 1) K | Q * x = 0} hKer
  set v := idempotentAdaptedBasis Q hIm hKer
  set P : Matrix n (Fin (r + s)) K := Matrix.of (fun j l => v l j 0)
  set D := idempotentDiag (K := K) r s
  have hQQ := idempotent_mul_self_of_sq Q hQ
  -- 人手 Step 2 の `j ≤ r` の `Qv_j = v_j` と `j > r` の `Qv_j = 0`
  have hQv : ∀ l : Fin (r + s), (l : ℕ) < r → Q * v l = v l := fun l hl => by
    obtain ⟨x, hx⟩ := idempotentAdaptedBasis_mem_range Q hIm hKer l hl
    exact idempotent_mulVec_of_eq_mulVec Q hQQ x (v l) hx
  have hQv0 : ∀ l : Fin (r + s), ¬ (l : ℕ) < r → Q * v l = 0 := fun l hl =>
    idempotentAdaptedBasis_mem_ker Q hIm hKer l hl
  ext i l
  symm
  calc (P * D) i l
      = ∑ k, P i k * D k l := Matrix.mul_apply                                 -- `mat_mult`
    _ = P i l * D l l + ∑ k ∈ Finset.univ.erase l, P i k * D k l :=
        (Finset.add_sum_erase _ _ (Finset.mem_univ l)).symm                    -- `k = l` の項を分ける
    _ = P i l * D l l + ∑ k ∈ Finset.univ.erase l, P i k * 0 := by
        congr 1
        refine Finset.sum_congr rfl fun k hk => ?_
        rw [show D k l = 0 from if_neg fun h => (Finset.ne_of_mem_erase hk) h.1]  -- `k ≠ l` では `D_{kl} = 0_K`
    _ = P i l * D l l + ∑ _k ∈ Finset.univ.erase l, (0 : K) := by
        simp only [mul_zero]                                                     -- `complex_times_zero_is_zero`
    _ = P i l * D l l := by rw [Finset.sum_const_zero, add_zero]               -- `0_K` は加法の単位元
    _ = v l i 0 * D l l := rfl                                                   -- `P` の定め方
    _ = (if (l : ℕ) < r then v l i 0 * 1 else v l i 0 * 0) := by                 -- `D` の定め方
        by_cases hl : (l : ℕ) < r
        · rw [if_pos hl]; exact congrArg _ (if_pos ⟨rfl, hl⟩)
        · rw [if_neg hl]; exact congrArg _ (if_neg fun h => hl h.2)
    _ = (if (l : ℕ) < r then v l i 0 else 0) := by                               -- 積の単位元と `complex_times_zero_is_zero`
        rw [mul_one, mul_zero]
    _ = (Q * v l) i 0 := by                                                      -- `l ≤ r` では `Qv_l = v_l`、`l > r` では `Qv_l = 0`
        by_cases hl : (l : ℕ) < r
        · rw [if_pos hl, hQv l hl]
        · rw [if_neg hl, hQv0 l hl, Matrix.zero_apply]                          -- `def_zero_matrix`
    _ = Matrix.of (fun i l => (Q * v l) i 0) i l := rfl                          -- `mat_columnwise` の、列に並べた行列の成分の定め方
    _ = (Q * P) i l := rfl                                                       -- `mat_columnwise`

theorem trace_similarity_invariant_of_columns {ι : Type*} [Fintype ι]
    (P : Matrix ι n K) (P' : Matrix n ι K) (A : Matrix n n K) (h : P' * P = 1) :
    (P * (A * P')).trace = A.trace :=
  calc (P * (A * P')).trace
      = ((P * A) * P').trace := by rw [Matrix.mul_assoc]   -- `mat_mult_associative`
    _ = (P' * (P * A)).trace := Matrix.trace_mul_comm _ _  -- (2) を `A → PA`、`B → P'` に適用
    _ = ((P' * P) * A).trace := by rw [Matrix.mul_assoc]   -- `mat_mult_associative`
    _ = ((1 : Matrix n n K) * A).trace := by rw [h]        -- `P'P = I`
    _ = A.trace := by rw [Matrix.one_mul]                  -- `identity_matrix_is_left_unit_of_mat_mult`

theorem trace_of_idempotent (Q : Matrix n n K) (hQ : Q ^ 2 = Q)
    (hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} u)
    (hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) K, FamIsBasis K {x : Matrix n (Fin 1) K | Q * x = 0} u) :
    Q.trace = (famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm : K) := by
  set r := famDim K {y : Matrix n (Fin 1) K | ∃ x, y = Q * x} hIm
  set s := famDim K {x : Matrix n (Fin 1) K | Q * x = 0} hKer
  set P : Matrix n (Fin (r + s)) K := Matrix.of (fun j l => idempotentAdaptedBasis Q hIm hKer l j 0)
  set D := idempotentDiag (K := K) r s
  have hQP : Q * P = P * D := idempotent_mul_columns_eq Q hQ hIm hKer
  obtain ⟨P', hP'P, hPP'⟩ :=
    matrix_of_basis_columns_has_inverse (idempotentAdaptedBasis Q hIm hKer)
      (idempotentAdaptedBasis_isBasis Q hQ hIm hKer)
  calc Q.trace
      = (P' * (Q * P)).trace := (trace_similarity_invariant_of_columns P' P Q hPP').symm
                                                            -- `trace_basic_properties` (4) を `P → P'`、`P' → P`、`A → Q` に。`PP' = I`
    _ = (P' * (P * D)).trace := by rw [hQP]                 -- Step 2 の `QP = PD`
    _ = ((P' * P) * D).trace := by rw [Matrix.mul_assoc]    -- `mat_mult_associative`
    _ = ((1 : Matrix (Fin (r + s)) (Fin (r + s)) K) * D).trace := by rw [hP'P]   -- `P'P = I`
    _ = D.trace := by rw [Matrix.one_mul]                   -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = ∑ k, D k k := rfl                                   -- `def_trace`
    _ = ∑ _k : Fin r, (1 : K) + ∑ _k : Fin s, (0 : K) := by -- `D` の定め方
        rw [Fin.sum_univ_add]
        congr 1
        · exact Finset.sum_congr rfl fun k _ => if_pos ⟨rfl, k.isLt⟩
        · exact Finset.sum_congr rfl fun k _ => if_neg fun h => by simp at h
    _ = ∑ _k : Fin r, (1 : K) := by rw [Finset.sum_const_zero, add_zero]   -- `0_K` は加法の単位元
    _ = (r : K) := by                                       -- `r` の定め方と、主張の右辺の読み方（`1_K` を `r` 個足した元）
        rw [Finset.sum_const, Finset.card_univ, Fintype.card_fin, nsmul_one]

end TraceIdempotent

end Ising2D.NecSuf
