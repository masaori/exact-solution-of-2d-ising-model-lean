/-
# トレースの定義と基本性質（具体版）

対応する人手証明（`structured-latex/content/009_eigenvalues_of_V.ts`）:
- `def_trace`（`eigenvalues_of_V_001_definition_trace`）
- `trace_basic_properties`（`eigenvalues_of_V_002_claim_trace_properties`）
- `trace_of_idempotent`（`eigenvalues_of_V_003_claim_trace_of_idempotent`）

原文の `tr(A) := ∑_{k=1}^n A_{kk}` は mathlib の `Matrix.trace`
（`Matrix.trace A = ∑ i, A i i`）と**定義そのものが一致する**ので、
以降は `Matrix.trace` をそのまま使う（`trace_eq_sum_diag` で一致を明示する）。

必要十分版は置かない。理由: 原文 (1)(2)(3) は mathlib の
`Matrix.trace_add` / `trace_smul` / `trace_mul_comm` / `trace_one` が
既に任意の可換半環について述べており、これ以上取り払える構造が無い。
(4) も (2) の系である。なお (2) の巡回性という**性質だけ**を仮定にした必要十分版は
`Ising2D/NecSuf/NumberOperator.lean` の `tau_num_mul_add_self` と
`Ising2D/NecSuf/JointEigenspace.lean` の `two_pow_smul_tau_projOn` にある
（そこでは `τ` の値域すら任意の可換群でよいことが分かる）。

`trace_of_idempotent` は上の理由に当たらない（準備・Step 1〜3 の鎖は ℂ 固有の性質を使わない）ので、
係数を可換環にし、`im Q`・`ker Q` が自由加群であることと `1 ≠ 0` だけを仮定した必要十分版 `Ising2D/NecSuf/TraceOfIdempotent.lean` を置き、
具体版をその特殊化として `ClaimTraceOfIdempotentFromNecSuf.lean` で導く。

本文は `trace_of_idempotent` の `dim_ℂ`・基底・`⊕` を、引く定義のブロック無しに使う。具体版はそれらを
`MathematicalTools/SubspacesBasesAndDimension/SubspacesBasesAndDimension.lean` の自前の定義（`matDim`・`MatIsBasis`・
`IsDirectSumOfTwoMat`。本文に対応するブロックは無い）で埋め、数ベクトルは `n` 行 1 列の行列で述べる。
必要十分版はまだ mathlib の `IsCompl`・`Module.finBasis` の段のままで、Step 1・Step 2 の段は具体版と同じではない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.LinearAlgebra.Matrix.Trace
import Mathlib.LinearAlgebra.Trace
import Mathlib.LinearAlgebra.Matrix.ToLin
import Mathlib.LinearAlgebra.Projection
import Mathlib.LinearAlgebra.Dimension.Free
import Mathlib.LinearAlgebra.Matrix.Basis
import Mathlib.LinearAlgebra.Determinant
import Ising2D.NecSuf.MatColumnwise
import Mathlib.Data.Complex.Basic
import Ising2D.Basic
import Ising2D.NecSuf.MatrixProductIdentityAndScalar
import Ising2D.NecSuf.MatrixVectorIdentityScalarDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension

namespace Ising2D

open Matrix

/-- **原文 `def_trace` の形式化**（`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受ける）: `tr(A) = Σ_{k=1}^{n} A_{kk}`。
mathlib の `Matrix.trace` の定義そのもの。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`DefinitionMatrixOperationsOverMultiIndices.lean` の `tensorPow_trace_eq_def_trace` が、`ν^{-1}` で番号へ移した形で述べる。 -/
theorem trace_eq_sum_diag {n : ℕ} (A : Matrix (Fin n) (Fin n) ℂ) : A.trace = ∑ k, A k k := rfl

/-- **人手 `trace_basic_properties` (1)**（線型性。`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受ける）:
`tr(αA + βB) = α tr(A) + β tr(B)`。人手の 6 行と 1 対 1 の `calc`。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`ClaimTensorPowTraceIsLinear.lean` の `tensorPow_trace_linear` が、`ν^{-1}` で番号へ移してこの主張から導く。 -/
theorem trace_linear {n : ℕ} (α β : ℂ) (A B : Matrix (Fin n) (Fin n) ℂ) :
    (α • A + β • B).trace = α * A.trace + β * B.trace :=
  calc (α • A + β • B).trace
      = ∑ k, (α • A + β • B) k k := trace_eq_sum_diag _                  -- `def_trace`
    _ = ∑ k, ((α • A) k k + (β • B) k k) :=
        Finset.sum_congr rfl fun k _ => matrix_sum_apply _ _ k k          -- `def_matrix_sum`
    _ = ∑ k, (α * A k k + β * B k k) := by
        refine Finset.sum_congr rfl fun k _ => ?_
        rw [matrix_smul_apply, matrix_smul_apply]                         -- `def_matrix_scalar_multiple`（二つの項へ同時に）
    _ = ∑ k, α * A k k + ∑ k, β * B k k := Finset.sum_add_distrib
                                    -- `ℂ` の加法の結合律・交換律による有限和の並べ替え（`complex_numbers_form_a_field`）
    _ = α * ∑ k, A k k + β * ∑ k, B k k := by
        rw [Finset.mul_sum, Finset.mul_sum]                               -- `ℂ` の分配律（`complex_numbers_form_a_field`）
    _ = α * A.trace + β * B.trace := by
        rw [trace_eq_sum_diag A, trace_eq_sum_diag B]                     -- `def_trace`

/-- **人手 `trace_basic_properties` (2)**（巡回性。`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受ける）:
`tr(AB) = tr(BA)`。人手の 6 行と 1 対 1 の `calc`。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`ClaimTensorPowTraceIsCyclic.lean` の `tensorPow_trace_cyclic` が、`ν^{-1}` で番号へ移してこの主張から導く。 -/
theorem trace_cyclic {n : ℕ} (A B : Matrix (Fin n) (Fin n) ℂ) : (A * B).trace = (B * A).trace :=
  calc (A * B).trace
      = ∑ k, (A * B) k k := trace_eq_sum_diag _                          -- `def_trace`
    _ = ∑ k, ∑ j, A k j * B j k :=
        Finset.sum_congr rfl fun k _ => matrix_mul_apply_sum _ _ k k      -- `mat_mult`
    _ = ∑ k, ∑ j, B j k * A k j :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun j _ => complex_numbers_form_a_field_mul_comm _ _
                                    -- `ℂ` の積の交換律（`complex_numbers_form_a_field`）
    _ = ∑ j, ∑ k, B j k * A k j := Finset.sum_comm
                                    -- `ℂ` の加法の結合律・交換律による有限和の順序交換（`complex_numbers_form_a_field`）
    _ = ∑ j, (B * A) j j :=
        Finset.sum_congr rfl fun j _ => (matrix_mul_apply_sum _ _ j j).symm  -- `mat_mult`
    _ = (B * A).trace := (trace_eq_sum_diag _).symm                      -- `def_trace`

/-- **人手 `trace_basic_properties` (3)**（`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受ける）:
`tr(I_{Mat(n,ℂ)}) = Σ_{k=1}^{n} 1_ℂ`。人手の 3 行と 1 対 1 の `calc`。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`ClaimTensorPowTraceOfIdentity.lean` の `tensorPow_trace_identity_eq_sum_one` が、`ν^{-1}` で番号へ移してこの主張から導く。 -/
theorem trace_identity_eq_sum_one (n : ℕ) : (1 : Matrix (Fin n) (Fin n) ℂ).trace = ∑ _k : Fin n, (1 : ℂ) :=
  calc (1 : Matrix (Fin n) (Fin n) ℂ).trace
      = ∑ k, (1 : Matrix (Fin n) (Fin n) ℂ) k k := trace_eq_sum_diag _      -- `def_trace`
    _ = ∑ k, kroneckerDelta k k :=
        Finset.sum_congr rfl fun k _ => identity_matrix_apply k k        -- `def_identity_matrix`
    _ = ∑ _k : Fin n, (1 : ℂ) :=
        Finset.sum_congr rfl fun k _ => kroneckerDelta_self k            -- `def_kronecker_delta` の `i = j` の場合

/-! ## 冪等行列のトレースは像の次元（原文 `trace_of_idempotent`） -/

section TraceIdempotent

variable {n : Type*} [Fintype n] [DecidableEq n]

/-- **人手 `trace_of_idempotent` の準備**: `Q^2 = QQ`。人手の 4 行と 1 対 1 の `calc`
（`def_matrix_power` の冪 `A^{m+1} := A^m A` は mathlib の `pow_succ`、`A^0 := I` は `pow_zero`。
`identity_matrix_is_left_unit_of_mat_mult` は具体版の添字が `Fin m` に限るので、必要十分版 `NecSuf.one_mul_matrix` の
係数 `ℂ`・添字 `n` の特殊化を引く）。 -/
theorem idempotent_sq_eq_mul_self (Q : Matrix n n ℂ) : Q ^ 2 = Q * Q :=
  calc Q ^ 2
      = Q ^ 1 * Q := pow_succ Q 1                          -- `def_matrix_power` の `A^{m+1} := A^m A` を `m = 1` に
    _ = (Q ^ 0 * Q) * Q := by rw [pow_succ Q 0]            -- `def_matrix_power` の `A^{m+1} := A^m A` を `m = 0` に
    _ = (1 * Q) * Q := by rw [pow_zero]                    -- `def_matrix_power` の `A^0 := I`
    _ = Q * Q := by rw [NecSuf.one_mul_matrix]             -- `identity_matrix_is_left_unit_of_mat_mult`

/-- 人手の準備の結び: 仮定 `Q^2 = Q` から `QQ = Q`。 -/
theorem idempotent_mul_self_of_sq (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) : Q * Q = Q :=
  (idempotent_sq_eq_mul_self Q).symm.trans hQ

omit [DecidableEq n] in
/-- **人手 `trace_of_idempotent` の Step 1 の 1 本目の鎖**: `(Qx + (x − Qx))_k = x_k`。人手の 7 行と 1 対 1 の `calc`。
数ベクトル `x ∈ ℂ^n` は、人手の `mat_mult` の約束どおり `n` 行 1 列の行列 `Matrix n (Fin 1) ℂ` で持つ（`image_of_matrix_is_subspace`・
`kernel_of_matrix_is_subspace` と同じ型）。`def_matrix_sum`・`def_matrix_difference` の具体版 `matrix_sum_apply`・`matrix_sub_apply` は
添字が `Fin m` に限るので、添字 `n` の行列では定義そのもの（`Matrix.add_apply`・`Matrix.sub_apply`）で開く。`def_complex_difference` は `sub_eq_add_neg`。 -/
theorem idempotent_decomposition_apply (Q : Matrix n n ℂ) (x : Matrix n (Fin 1) ℂ) (k : n) (z : Fin 1) :
    (Q * x + (x - Q * x)) k z = x k z :=
  calc (Q * x + (x - Q * x)) k z
      = (Q * x) k z + (x - Q * x) k z := Matrix.add_apply _ _ _ _       -- `def_matrix_sum`
    _ = (Q * x) k z + (x k z - (Q * x) k z) := by rw [Matrix.sub_apply]  -- `def_matrix_difference`
    _ = (Q * x) k z + (x k z + -(Q * x) k z) := by rw [sub_eq_add_neg]   -- `def_complex_difference`（`z → x_k, w → (Qx)_k`）
    _ = (Q * x) k z + (-(Q * x) k z + x k z) := by rw [complex_numbers_form_a_field_add_comm (x k z)]    -- `complex_numbers_form_a_field` の和の可換律
    _ = ((Q * x) k z + -(Q * x) k z) + x k z := (complex_numbers_form_a_field_add_assoc _ _ _).symm    -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = 0 + x k z := by rw [complex_numbers_form_a_field_add_neg]                                -- `complex_numbers_form_a_field` の加法の逆元
    _ = x k z := complex_zero_plus_is_original _                          -- `complex_zero_plus_is_original`（`z → x_k`）

omit [DecidableEq n] in
/-- 人手 Step 1 の「行列の等号は成分ごとであることから `x = Qx + (x − Qx)`」。 -/
theorem idempotent_decomposition (Q : Matrix n n ℂ) (x : Matrix n (Fin 1) ℂ) : x = Q * x + (x - Q * x) :=
  (Matrix.ext (idempotent_decomposition_apply Q x)).symm

omit [DecidableEq n] in
/-- **人手 Step 1 の 2 本目の鎖**: `QQ = Q` なら `Q(x − Qx) = 0`（`x − Qx ∈ ker Q`）。人手の 4 行と 1 対 1 の `calc`。
`mat_mult_vector_difference` と `mat_mult_associative` の具体版は添字が `Fin m` に限るので、mathlib の `Matrix.mul_sub`・`Matrix.mul_assoc` を
1 回ずつ使う。`matrix_difference_zero_iff_equal` の数ベクトルの具体版 `vec_sub_eq_zero_iff` も添字が `Fin m` に限るので、必要十分版
`NecSuf.sub_eq_zero_iff_vec` の係数 `Fin 1 → ℂ`・添字 `n` の特殊化を引く。 -/
theorem idempotent_sub_mem_ker (Q : Matrix n n ℂ) (hQQ : Q * Q = Q) (x : Matrix n (Fin 1) ℂ) :
    Q * (x - Q * x) = 0 :=
  calc Q * (x - Q * x)
      = Q * x - Q * (Q * x) := Matrix.mul_sub _ _ _                     -- `mat_mult_vector_difference`
    _ = Q * x - (Q * Q) * x := by rw [Matrix.mul_assoc]                  -- `mat_mult_associative`
    _ = Q * x - Q * x := by rw [hQQ]                                     -- 準備の `QQ = Q`
    _ = 0 := (NecSuf.sub_eq_zero_iff_vec _ _).mpr rfl                    -- `matrix_difference_zero_iff_equal` の `⇐` を `A = B = Qx` に

omit [DecidableEq n] in
/-- **人手 Step 1 の 3 本目の鎖**: `y = Qx` かつ `Qy = 0` なら `y = 0`（`im Q ∩ ker Q = {0}`）。人手の 5 行と 1 対 1 の `calc`。 -/
theorem idempotent_range_inter_ker_eq_zero (Q : Matrix n n ℂ) (hQQ : Q * Q = Q) (x y : Matrix n (Fin 1) ℂ)
    (hx : y = Q * x) (hy : Q * y = 0) : y = 0 :=
  calc y
      = Q * x := hx                                         -- `x` の取り方
    _ = (Q * Q) * x := by rw [hQQ]                          -- 準備の `QQ = Q`
    _ = Q * (Q * x) := Matrix.mul_assoc _ _ _               -- `mat_mult_associative`
    _ = Q * y := by rw [← hx]                               -- `Qx = y`
    _ = 0 := hy                                             -- `y ∈ ker Q`

/-- **人手 `trace_of_idempotent` の主張の前半（Step 1）**: `Q^2 = Q` なら `ℂ^n = im Q ⊕ ker Q`（Lean の自前の直和 `IsDirectSumOfTwoMat`）。
人手の `im Q := {Qx}`・`ker Q := {x | Qx = 0}` は `image_of_matrix_is_subspace`・`kernel_of_matrix_is_subspace` の集合そのもの。
和が全体であることは `idempotent_decomposition`・`idempotent_sub_mem_ker`、交わりが `{0}` であることは
`idempotent_range_inter_ker_eq_zero` で示し、`QQ = Q` は準備の `idempotent_mul_self_of_sq` から引く。 -/
theorem isCompl_range_ker_of_idempotent (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    IsDirectSumOfTwoMat (Set.univ : Set (Matrix n (Fin 1) ℂ))
      {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} {x : Matrix n (Fin 1) ℂ | Q * x = 0} := by
  have hQQ := idempotent_mul_self_of_sq Q hQ
  refine ⟨Set.subset_univ _, Set.subset_univ _, fun x _ => ?_, fun y hy hy0 => ?_⟩
  · exact ⟨Q * x, ⟨x, rfl⟩, x - Q * x, idempotent_sub_mem_ker Q hQQ x, idempotent_decomposition Q x⟩
  · obtain ⟨x, hx⟩ := hy
    exact idempotent_range_inter_ker_eq_zero Q hQQ x y hx hy0

omit [DecidableEq n] in
/-- **人手 `trace_of_idempotent` の Step 2 の `Qv_j = v_j`**（`v_j ∈ im Q`）: `QQ = Q` かつ `v = Qx` なら `Qv = v`。
人手の 4 行と 1 対 1 の `calc`（`mat_mult_associative` は上の `idempotent_sub_mem_ker` と同じく `Matrix.mul_assoc`）。 -/
theorem idempotent_mulVec_of_eq_mulVec (Q : Matrix n n ℂ) (hQQ : Q * Q = Q) (x v : Matrix n (Fin 1) ℂ)
    (hv : v = Q * x) : Q * v = v :=
  calc Q * v
      = Q * (Q * x) := by rw [hv]                           -- `v_j = Qx_j`
    _ = (Q * Q) * x := (Matrix.mul_assoc _ _ _).symm        -- `mat_mult_associative`
    _ = Q * x := by rw [hQQ]                                -- 準備の `QQ = Q`
    _ = v := hv.symm                                        -- `v_j = Qx_j`

/-- **人手 Step 2 の基底 `v_1, …, v_n`**: `im Q` の基底 `v_1, …, v_r`（`r := dim_ℂ im Q`。Lean の自前の次元 `matDim`）と
`ker Q` の基底 `v_{r+1}, …, v_n` を並べたもの（`Fin.append`。基底が取れることは 自前の `matDim_spec`）。
人手の添字 `1, …, n` は Lean では `Fin (r + s)`（`s := dim_ℂ ker Q`）で、行列 `Q` の添字の型 `n` とは別の型になる。
人手は `r + s = n` を暗に使って `P` を正方行列にするが、Lean は列の添字を `Fin (r + s)` に取るのでこの等式を使わずに済み、
`P` は長方行列になる。 -/
noncomputable def idempotentAdaptedBasis (Q : Matrix n n ℂ) :
    Fin (matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)
      + matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)) → Matrix n (Fin 1) ℂ :=
  Fin.append (Classical.choose (matDim_spec _ (image_of_matrix_is_subspace Q)))
    (Classical.choose (matDim_spec _ (kernel_of_matrix_is_subspace Q)))

omit [DecidableEq n] in
/-- 人手 Step 2: `j ≤ r` の `v_j` は `im Q` の元（Lean の添字は `0` 始まりなので `j < r`）。 -/
theorem idempotentAdaptedBasis_mem_range (Q : Matrix n n ℂ)
    (j : Fin (matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)
      + matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)))
    (hj : (j : ℕ) < matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)) :
    ∃ x : Matrix n (Fin 1) ℂ, idempotentAdaptedBasis Q j = Q * x := by
  obtain ⟨i, rfl⟩ : ∃ i, Fin.castAdd _ i = j := ⟨⟨j, hj⟩, rfl⟩
  rw [idempotentAdaptedBasis, Fin.append_left]
  exact (Classical.choose_spec (matDim_spec _ (image_of_matrix_is_subspace Q))).1.1 i   -- 自前の基底 `MatIsBasis` の元は `U` の元

omit [DecidableEq n] in
/-- 人手 Step 2: `j > r` の `v_j` は `ker Q` の元（Lean の添字では `r ≤ j`）。 -/
theorem idempotentAdaptedBasis_mem_ker (Q : Matrix n n ℂ)
    (j : Fin (matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)
      + matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)))
    (hj : ¬ (j : ℕ) < matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)) :
    Q * idempotentAdaptedBasis Q j = 0 := by
  obtain ⟨i, rfl⟩ : ∃ i, Fin.natAdd _ i = j :=
    ⟨⟨j - matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q), by omega⟩,
      Fin.ext (by simp; omega)⟩
  rw [idempotentAdaptedBasis, Fin.append_right]
  exact (Classical.choose_spec (matDim_spec _ (kernel_of_matrix_is_subspace Q))).1.1 i  -- 自前の基底 `MatIsBasis` の元は `U` の元

/-- 人手 Step 2 の「Step 1 の直和分解より `v_1, …, v_n` は `ℂ^n` の基底」: `concatenated_bases_of_direct_sum_form_basis` を
Step 1 の `isCompl_range_ker_of_idempotent` と、`im Q`・`ker Q` の基底（`matDim_spec`）に当てる。 -/
theorem idempotentAdaptedBasis_isBasis (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    MatIsBasis (Set.univ : Set (Matrix n (Fin 1) ℂ)) (idempotentAdaptedBasis Q) :=
  concatenated_bases_of_direct_sum_form_basis (image_of_matrix_is_subspace Q) (kernel_of_matrix_is_subspace Q)
    (isCompl_range_ker_of_idempotent Q hQ)
    (Classical.choose_spec (matDim_spec _ (image_of_matrix_is_subspace Q)))
    (Classical.choose_spec (matDim_spec _ (kernel_of_matrix_is_subspace Q)))

/-- 人手 Step 2 の `D`: `D_{kl} := 1_ℂ`（`k = l ≤ r`）、`0_ℂ`（それ以外）。添字は `Fin (r + s)` で、`k ≤ r` は `0` 始まりの `k < r`。 -/
def idempotentDiag (r s : ℕ) : Matrix (Fin (r + s)) (Fin (r + s)) ℂ :=
  fun k l => if k = l ∧ (k : ℕ) < r then 1 else 0

/-- **人手 `trace_of_idempotent` の Step 2**: `P := [v_1 ⋯ v_n]`（`mat_columnwise` の列に並べた行列。成分は `P_{il} = (v_l)_{i1}`）について `QP = PD`。
成分 `(i, l)` ごとに人手の 11 行と 1 対 1 の `calc`。`mat_columnwise` は具体版 `matrix_mul_columns` の添字が `Fin m` に限るので、
必要十分版 `NecSuf.mul_cols_eq_cols_mulVec` の特殊化を引く。`k = l` の項を分ける段は `Finset.add_sum_erase`
（人手の「加法の結合律・交換律」）、`0_ℂ` の和を消す段は `Finset.sum_const_zero`（人手は根拠を書いていない）。 -/
theorem idempotent_mul_columns_eq (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    Q * Matrix.of (fun j l => idempotentAdaptedBasis Q l j 0)
      = Matrix.of (fun j l => idempotentAdaptedBasis Q l j 0)
        * idempotentDiag
            (matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q))
            (matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)) := by
  set r := matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)
  set s := matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)
  set v := idempotentAdaptedBasis Q
  set P : Matrix n (Fin (r + s)) ℂ := Matrix.of (fun j l => v l j 0)
  set D := idempotentDiag r s
  have hQQ := idempotent_mul_self_of_sq Q hQ
  -- 人手 Step 2 の `j ≤ r` の `Qv_j = v_j` と `j > r` の `Qv_j = 0`
  have hQv : ∀ l : Fin (r + s), (l : ℕ) < r → Q * v l = v l := fun l hl => by
    obtain ⟨x, hx⟩ := idempotentAdaptedBasis_mem_range Q l hl
    exact idempotent_mulVec_of_eq_mulVec Q hQQ x (v l) hx
  have hQv0 : ∀ l : Fin (r + s), ¬ (l : ℕ) < r → Q * v l = 0 := fun l hl =>
    idempotentAdaptedBasis_mem_ker Q l hl
  ext i l
  symm
  calc (P * D) i l
      = ∑ k, P i k * D k l := Matrix.mul_apply                                 -- `mat_mult`
    _ = P i l * D l l + ∑ k ∈ Finset.univ.erase l, P i k * D k l :=
        (Finset.add_sum_erase _ _ (Finset.mem_univ l)).symm                    -- `k = l` の項を分ける
    _ = P i l * D l l + ∑ k ∈ Finset.univ.erase l, P i k * 0 := by
        congr 1
        refine Finset.sum_congr rfl fun k hk => ?_
        rw [show D k l = 0 from if_neg fun h => (Finset.ne_of_mem_erase hk) h.1]  -- `k ≠ l` では `D_{kl} = 0_ℂ`
    _ = P i l * D l l + ∑ _k ∈ Finset.univ.erase l, (0 : ℂ) := by
        simp only [complex_times_zero_is_zero]                                   -- `complex_times_zero_is_zero`
    _ = P i l * D l l := by rw [Finset.sum_const_zero, complex_numbers_form_a_field_add_zero]  -- `0_ℂ` は加法の単位元
    _ = v l i 0 * D l l := rfl                                                   -- `P` の定め方
    _ = (if (l : ℕ) < r then v l i 0 * 1 else v l i 0 * 0) := by                 -- `D` の定め方
        by_cases hl : (l : ℕ) < r
        · rw [if_pos hl]; exact congrArg _ (if_pos ⟨rfl, hl⟩)
        · rw [if_neg hl]; exact congrArg _ (if_neg fun h => hl h.2)
    _ = (if (l : ℕ) < r then v l i 0 else 0) := by                               -- 積の単位元と `complex_times_zero_is_zero`
        rw [complex_numbers_form_a_field_mul_one, complex_times_zero_is_zero]
    _ = (Q * v l) i 0 := by                                                      -- `l ≤ r` では `Qv_l = v_l`、`l > r` では `Qv_l = 0`
        by_cases hl : (l : ℕ) < r
        · rw [if_pos hl, hQv l hl]
        · rw [if_neg hl, hQv0 l hl, Matrix.zero_apply]                           -- `def_zero_matrix`
    _ = Matrix.of (fun i l => (Q *ᵥ (fun k => v l k 0)) i) i l := rfl           -- `mat_columnwise` の、列に並べた行列の成分の定め方
    _ = (Q * P) i l := by rw [NecSuf.mul_cols_eq_cols_mulVec Q (fun l k => v l k 0)]  -- `mat_columnwise`

/-- 人手 Step 3 の「`v_1, …, v_n` は `ℂ^n` の基底なので `P'P = PP' = I` を満たす `P'` が取れる」。
`matrix_of_basis_columns_has_inverse`（具体版は行の添字も列の添字も `Fin n` に限る）と同じ段を、行の添字を有限型 `n`、
列の添字を `Fin N` にして書く（人手 Step 2 の `P` は Lean では長方行列なので。`idempotentAdaptedBasis` の注を見よ）。
`mat_mult_associative` の具体版は添字が `Fin m` に限るので mathlib の `Matrix.mul_assoc` を引く。 -/
theorem exists_inverse_of_basis_columns {N : ℕ} (v : Fin N → Matrix n (Fin 1) ℂ)
    (hv : MatIsBasis (Set.univ : Set (Matrix n (Fin 1) ℂ)) v) :
    ∃ P' : Matrix (Fin N) n ℂ,
      P' * Matrix.of (fun j l => v l j 0) = 1 ∧ Matrix.of (fun j l => v l j 0) * P' = 1 := by
  set P : Matrix n (Fin N) ℂ := Matrix.of fun i j => v j i 0 with hP
  -- 準備 (L): `P y = Σ_j y_j v_j`
  have hL : ∀ y : Matrix (Fin N) (Fin 1) ℂ, P * y = matLinComb (fun j => y j 0) v := by
    intro y; ext i z
    have hz : z = 0 := Subsingleton.elim _ _
    subst hz
    rw [Matrix.mul_apply]                                     -- `mat_mult`
    unfold matLinComb
    rw [Matrix.sum_apply]                                     -- `finite_sum_of_matrices_entrywise` を右辺から左辺へ
    refine Finset.sum_congr rfl fun j _ => ?_
    rw [hP, Matrix.of_apply, Matrix.smul_apply, smul_eq_mul, complex_multiplication_is_commutative]
      -- `mat_columnwise` の成分・`complex_multiplication_is_commutative`・`def_matrix_scalar_multiple`
  -- 標準基底 `e_k`（`(e_k)_i = δ_{ik}`）
  let e : n → Matrix n (Fin 1) ℂ := fun k => Matrix.of fun i _ => if k = i then 1 else 0
  -- Step 1: `PC = I`
  choose cc hcc using fun k => hv.1.2 (e k) trivial
  let C : Matrix (Fin N) n ℂ := Matrix.of fun j k => cc k j
  have hPC : P * C = 1 := by
    ext i k
    have h := congrArg (fun X : Matrix n (Fin 1) ℂ => X i 0) (hL (Matrix.of fun j _ => cc k j))
    simp only [Matrix.mul_apply, Matrix.of_apply] at h
    rw [Matrix.mul_apply]                                     -- `mat_mult`
    simp only [C, Matrix.of_apply]                            -- `C`・`c^{(k)}` の定め方
    rw [h, ← hcc k]                                           -- (L)・`c_{jk}` の取り方
    simp [e, Matrix.one_apply, eq_comm]                       -- `e_k` の定め方・`def_identity_matrix`
  -- Step 2: `CP = I`（係数の側の標準基底 `e'_l`）
  let e' : Fin N → Matrix (Fin N) (Fin 1) ℂ := fun k => Matrix.of fun i _ => if k = i then 1 else 0
  have hCP : C * P = 1 := by
    ext j l
    let y : Matrix (Fin N) (Fin 1) ℂ := (C * P) * e' l - e' l
    have hPy : P * y = 0 := by
      simp only [y, Matrix.mul_sub, ← Matrix.mul_assoc, hPC, Matrix.one_mul, sub_self]
        -- `mat_mult_vector_difference`・`mat_mult_associative`・Step 1・`identity_matrix_is_left_unit_of_mat_mult`・`matrix_difference_zero_iff_equal`
    have hy : ∀ t, y t 0 = 0 := hv.2 _ (by rw [← hL]; exact hPy)   -- (L) と線型独立性
    have hcol : ((C * P) * e' l) j 0 = (C * P) j l := by       -- `finite_sum_with_single_nonzero_term`
      rw [Matrix.mul_apply]
      simp only [e', Matrix.of_apply, mul_ite, complex_one_is_multiplicative_identity_right, complex_times_zero_is_zero]  -- `k ≠ l` の項は `(CP)_{jk} 0_ℂ = 0_ℂ`（`complex_times_zero_is_zero`）
      rw [Finset.sum_ite_eq]
      simp
    have h := hy j
    simp only [y, Matrix.sub_apply, hcol] at h
    rw [sub_eq_zero] at h                                     -- `matrix_difference_zero_iff_equal` の `⇒`
    rw [h]
    simp [e', Matrix.one_apply, eq_comm]                      -- `e'_l` の定め方・`def_identity_matrix`
  exact ⟨C, hCP, hPC⟩

/-- **人手 `trace_basic_properties` (4)** を、行と列の添字の型が違う行列 `P : ι × n`、`P' : n × ι` へ当てる形:
`P'P = I` なら `tr(P(AP')) = tr(A)`。人手 Step 3 の `P`（行が `ℂ^n` の添字 `n`、列が基底の添字 `Fin (r + s)` の長方行列。`idempotentAdaptedBasis` の注を見よ）と `P'` へ、`P → P'`・`P' → P` と入れ替えて当てる。
手順は `trace_similarity_invariant_tensorPow`（`ClaimTensorPowTraceSimilarityInvariant.lean`）の 5 行と同じで、(2) の巡回性だけは `P`・`P'` が行と列の添字の型の違う長方行列で、`trace_cyclic`（添字 `Fin n` の正方行列）を当てられないので
mathlib の `Matrix.trace_mul_comm` を引く。 -/
theorem trace_similarity_invariant_of_columns {ι : Type*} [Fintype ι]
    (P : Matrix ι n ℂ) (P' : Matrix n ι ℂ) (A : Matrix n n ℂ) (h : P' * P = 1) :
    (P * (A * P')).trace = A.trace :=
  calc (P * (A * P')).trace
      = ((P * A) * P').trace := by rw [Matrix.mul_assoc]   -- `mat_mult_associative`
    _ = (P' * (P * A)).trace := Matrix.trace_mul_comm _ _  -- (2) を `A → PA`、`B → P'` に適用
    _ = ((P' * P) * A).trace := by rw [Matrix.mul_assoc]   -- `mat_mult_associative`
    _ = ((1 : Matrix n n ℂ) * A).trace := by rw [h]        -- `P'P = I`
    _ = A.trace := by rw [NecSuf.one_mul_matrix]           -- `identity_matrix_is_left_unit_of_mat_mult`

/-- **人手 `trace_of_idempotent`**: `Q^2 = Q` なら `tr(Q) = dim_ℂ (im Q)`（直和分解は `isCompl_range_ker_of_idempotent`）。
人手の `im Q = {Qx}` は `image_of_matrix_is_subspace` の集合、`dim_ℂ` は Lean の自前の次元 `matDim` で、
右辺の自然数は `ℂ` への像（`1_ℂ` をその個数だけ足した元）。
Step 3 の鎖を人手の 9 行と 1 対 1 の `calc` で書く（Step 2 は `idempotent_mul_columns_eq`、`P'` は `exists_inverse_of_basis_columns`）。
`Σ_{k=1}^{n} D_{kk}` を `Σ_{k=1}^{r}` と `Σ_{k=r+1}^{n}` に分ける段は `Fin.sum_univ_add`（人手の「`D` の定め方」の行に含まれる）。 -/
theorem trace_of_idempotent (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    Q.trace = (matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x}
      (image_of_matrix_is_subspace Q) : ℂ) := by
  set r := matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} (image_of_matrix_is_subspace Q)
  set s := matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)
  set P : Matrix n (Fin (r + s)) ℂ := Matrix.of (fun j l => idempotentAdaptedBasis Q l j 0)
  set D := idempotentDiag r s
  have hQP : Q * P = P * D := idempotent_mul_columns_eq Q hQ
  obtain ⟨P', hP'P, hPP'⟩ :=
    exists_inverse_of_basis_columns (idempotentAdaptedBasis Q) (idempotentAdaptedBasis_isBasis Q hQ)
  calc Q.trace
      = (P' * (Q * P)).trace := (trace_similarity_invariant_of_columns P' P Q hPP').symm
                                                            -- `trace_basic_properties` (4) を `P → P'`、`P' → P`、`A → Q` に。`PP' = I`
    _ = (P' * (P * D)).trace := by rw [hQP]                 -- Step 2 の `QP = PD`
    _ = ((P' * P) * D).trace := by rw [Matrix.mul_assoc]    -- `mat_mult_associative`
    _ = ((1 : Matrix (Fin (r + s)) (Fin (r + s)) ℂ) * D).trace := by rw [hP'P]   -- `P'P = I`
    _ = D.trace := by rw [identity_matrix_mul D]            -- `identity_matrix_is_left_unit_of_mat_mult`（`m → r + s`、`n → r + s`、`A → D`）
    _ = ∑ k, D k k := rfl                                   -- `def_trace`
    _ = ∑ _k : Fin r, (1 : ℂ) + ∑ _k : Fin s, (0 : ℂ) := by -- `D` の定め方
        rw [Fin.sum_univ_add]
        congr 1
        · exact Finset.sum_congr rfl fun k _ => if_pos ⟨rfl, k.isLt⟩
        · exact Finset.sum_congr rfl fun k _ => if_neg fun h => by simp at h
    _ = ∑ _k : Fin r, (1 : ℂ) := by rw [Finset.sum_const_zero, complex_numbers_form_a_field_add_zero]   -- `0_ℂ` は加法の単位元
    _ = (r : ℂ) := by                                       -- `r` の定め方と、主張の右辺の読み方（`1_ℂ` を `r` 個足した元）
        rw [Finset.sum_const, Finset.card_univ, Fintype.card_fin, nsmul_one]

end TraceIdempotent

/-! ## `Mat(2^M, ℂ)` での `tr(I)` -/

/-- 本プロジェクトの表現 `TensorPow M = Mat(Conf M, ℂ)` では
添字集合の濃度が `2^M` なので `tr(I) = 2^M`（原文
`trace_of_number_operator_product` の `k = 0` の場合）。 -/
theorem trace_one_tensorPow (M : ℕ) : (1 : TensorPow M).trace = ((2 ^ M : ℕ) : ℂ) := by
  rw [Matrix.trace_one]
  congr 1
  simp [Conf]

end Ising2D
