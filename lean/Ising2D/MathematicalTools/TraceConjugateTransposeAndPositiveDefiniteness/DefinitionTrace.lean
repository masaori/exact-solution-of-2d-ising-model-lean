/-
# トレースの定義と基本性質（具体版）

対応する人手証明（`structured-latex/content/009_eigenvalues_of_V.ts`）:
- `def_trace`（`eigenvalues_of_V_001_definition_trace`）
- `trace_basic_properties`（`eigenvalues_of_V_002_claim_trace_properties`）
- `trace_of_idempotent`（`eigenvalues_of_V_003_claim_trace_of_idempotent`）

原文の `tr(A) := ∑_{k=1}^n A_{kk}` は前提 `n ∈ ℤ_{≥1}` を持つので、具体版の定義 `tensorPowTrace` は
大きさが 1 以上であることの証明 `hd : 1 ≤ Fintype.card n` を引数に取る。値は mathlib の `Matrix.trace`
（`Matrix.trace A = ∑ i, A i i`）で、本文の右辺との一致は `trace_eq_sum_diag` が述べる。
添字は一般の有限型 `n` に取り、`Mat(2^M, ℂ)`（Lean の `TensorPow M`、添字 `Conf M`）にも同じ定義を当てる。

必要十分版は置かない。理由: 原文 (1)(2)(3) は mathlib の
`Matrix.trace_add` / `trace_smul` / `trace_mul_comm` / `trace_one` が
既に任意の可換半環について述べており、これ以上取り払える構造が無い。
(4) も (2) の系である。なお (2) の巡回性という**性質だけ**を仮定にした必要十分版は
`Ising2D/NecSuf/NumberOperator.lean` の `tau_num_mul_add_self` と
`Ising2D/NecSuf/JointEigenspace.lean` の `two_pow_smul_tau_projOn` にある
（そこでは `τ` の値域すら任意の可換群でよいことが分かる）。

`trace_of_idempotent` は上の理由に当たらない（準備・Step 1〜3 の鎖は ℂ 固有の性質を使わない）ので、
係数を可換環にし、`im Q`・`ker Q` が基底を持つことを仮定した必要十分版 `Ising2D/NecSuf/TraceOfIdempotent.lean` を置き、
具体版をその特殊化として `ClaimTraceOfIdempotentFromNecSuf.lean` で導く。両版とも数ベクトルを `n` 行 1 列の行列で持ち、
部分空間・基底・次元・直和を自前の定義で読む（具体版は `SubspacesBasesAndDimension.lean`、必要十分版は
`Ising2D/NecSuf/SubspacesBasesAndDimension.lean`）。段の対応表は必要十分版の冒頭にある。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension
import Mathlib.LinearAlgebra.Matrix.Trace
import Mathlib.LinearAlgebra.Trace
import Mathlib.LinearAlgebra.Determinant
import Mathlib.Data.Complex.Basic
import Ising2D.Basic
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimMatMultVectorDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatColumnwise

namespace Ising2D

open Matrix

/-- **`def_trace`**（`A ∈ Mat(n, ℂ)`。行列の添字は一般の有限型 `n`。本文の前提 `n ∈ ℤ_{≥1}` は、添字の個数が 1 以上であることの
証明 `_hd` を引数に取って持つ）: トレース `tr(A)` である。値は mathlib の `A.trace`（対角成分の和）。
`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は添字が `Conf M` で、前提は `card_conf_is_at_least_one` が満たす。 -/
def tensorPowTrace {n : Type*} [Fintype n] (_hd : 1 ≤ Fintype.card n) (A : Matrix n n ℂ) : ℂ :=
  A.trace

/-- **原文 `def_trace` の形式化**（`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受け、前提 `n ∈ ℤ_{≥1}` を `hd` に取る）:
`tr(A) = Σ_{k=1}^{n} A_{kk}`。`tensorPowTrace` の値 `A.trace` は mathlib の定義そのもの。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`DefinitionMatrixOperationsOverMultiIndices.lean` の `tensorPow_trace_eq_def_trace` が、`ν^{-1}` で番号へ移した形で述べる。 -/
theorem trace_eq_sum_diag {n : ℕ} (hd : 1 ≤ Fintype.card (Fin n)) (A : Matrix (Fin n) (Fin n) ℂ) :
    tensorPowTrace hd A = ∑ k, A k k := rfl

/-- **人手 `trace_basic_properties` (1)**（線型性。`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受け、前提 `n ∈ ℤ_{≥1}` を `hd` に取る）:
`tr(αA + βB) = α tr(A) + β tr(B)`。人手の 6 行と 1 対 1 の `calc`。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`ClaimTensorPowTraceIsLinear.lean` の `tensorPow_trace_linear` が、`ν^{-1}` で番号へ移してこの主張から導く。 -/
theorem trace_linear {n : ℕ} (hd : 1 ≤ Fintype.card (Fin n)) (α β : ℂ) (A B : Matrix (Fin n) (Fin n) ℂ) :
    tensorPowTrace hd (α • A + β • B) = α * tensorPowTrace hd A + β * tensorPowTrace hd B :=
  calc tensorPowTrace hd (α • A + β • B)
      = ∑ k, (α • A + β • B) k k := trace_eq_sum_diag hd _               -- `def_trace`
    _ = ∑ k, ((α • A) k k + (β • B) k k) :=
        Finset.sum_congr rfl fun k _ => matrix_sum_apply _ _ k k          -- `def_matrix_sum`
    _ = ∑ k, (α * A k k + β * B k k) := by
        refine Finset.sum_congr rfl fun k _ => ?_
        rw [matrix_smul_apply, matrix_smul_apply]                         -- `def_matrix_scalar_multiple`（二つの項へ同時に）
    _ = ∑ k, α * A k k + ∑ k, β * B k k := finite_sum_of_complex_sums n _ _
                                    -- `ℂ` の加法の結合律・交換律による有限和の並べ替え（`complex_numbers_form_a_field`）
    _ = α * ∑ k, A k k + β * ∑ k, B k k := by
        rw [complex_mul_finite_sum, complex_mul_finite_sum]                   -- `ℂ` の分配律（`complex_numbers_form_a_field`）
    _ = α * tensorPowTrace hd A + β * tensorPowTrace hd B := by
        rw [trace_eq_sum_diag hd A, trace_eq_sum_diag hd B]               -- `def_trace`

/-- **人手 `trace_basic_properties` (2)**（巡回性。`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受け、前提 `n ∈ ℤ_{≥1}` を `hd` に取る）:
`tr(AB) = tr(BA)`。人手の 6 行と 1 対 1 の `calc`。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`ClaimTensorPowTraceIsCyclic.lean` の `tensorPow_trace_cyclic` が、`ν^{-1}` で番号へ移してこの主張から導く。 -/
theorem trace_cyclic {n : ℕ} (hd : 1 ≤ Fintype.card (Fin n)) (A B : Matrix (Fin n) (Fin n) ℂ) :
    tensorPowTrace hd (A * B) = tensorPowTrace hd (B * A) :=
  calc tensorPowTrace hd (A * B)
      = ∑ k, (A * B) k k := trace_eq_sum_diag hd _                       -- `def_trace`
    _ = ∑ k, ∑ j, A k j * B j k :=
        Finset.sum_congr rfl fun k _ => matrix_mul_apply_sum _ _ k k      -- `mat_mult`
    _ = ∑ k, ∑ j, B j k * A k j :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun j _ => complex_numbers_form_a_field_mul_comm _ _
                                    -- `ℂ` の積の交換律（`complex_numbers_form_a_field`）
    _ = ∑ j, ∑ k, B j k * A k j := complex_finset_sum_comm_by_components _ _ _
                                    -- `ℂ` の加法の結合律・交換律による有限和の順序交換（`complex_numbers_form_a_field`）
    _ = ∑ j, (B * A) j j :=
        Finset.sum_congr rfl fun j _ => (matrix_mul_apply_sum _ _ j j).symm  -- `mat_mult`
    _ = tensorPowTrace hd (B * A) := (trace_eq_sum_diag hd _).symm       -- `def_trace`

/-- **人手 `trace_basic_properties` (3)**（`Mat(n, ℂ)`。本文の添字 `1,…,n` を Lean の `Fin n` で受け、前提 `n ∈ ℤ_{≥1}` を `hd` に取る）:
`tr(I_{Mat(n,ℂ)}) = Σ_{k=1}^{n} 1_ℂ`。人手の 3 行と 1 対 1 の `calc`。`Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合は
`ClaimTensorPowTraceOfIdentity.lean` の `tensorPow_trace_identity_eq_sum_one` が、`ν^{-1}` で番号へ移してこの主張から導く。 -/
theorem trace_identity_eq_sum_one (n : ℕ) (hd : 1 ≤ Fintype.card (Fin n)) :
    tensorPowTrace hd (1 : Matrix (Fin n) (Fin n) ℂ) = ∑ _k : Fin n, (1 : ℂ) :=
  calc tensorPowTrace hd (1 : Matrix (Fin n) (Fin n) ℂ)
      = ∑ k, (1 : Matrix (Fin n) (Fin n) ℂ) k k := trace_eq_sum_diag hd _  -- `def_trace`
    _ = ∑ k, kroneckerDelta k k :=
        Finset.sum_congr rfl fun k _ => identity_matrix_apply k k        -- `def_identity_matrix`
    _ = ∑ _k : Fin n, (1 : ℂ) :=
        Finset.sum_congr rfl fun k _ => kroneckerDelta_self k            -- `def_kronecker_delta` の `i = j` の場合

/-! ## 冪等行列のトレースは像の次元（原文 `trace_of_idempotent`） -/

section TraceIdempotent

variable {n : Type*} [Fintype n] [DecidableEq n]

omit [DecidableEq n] in
private theorem mat_mult_associative_fintype {α β γ δ : Type*}
    [Fintype α] [Fintype β] [Fintype γ] [Fintype δ]
    (A : Matrix α β ℂ) (B : Matrix β γ ℂ) (C : Matrix γ δ ℂ) :
    (A * B) * C = A * (B * C) := by
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  let ec : γ ≃ Fin (Fintype.card γ) := Fintype.equivFin γ
  let ed : δ ≃ Fin (Fintype.card δ) := Fintype.equivFin δ
  apply (Matrix.reindex ea ed).injective
  have h := mat_mult_associative (Matrix.reindex ea eb A) (Matrix.reindex eb ec B)
    (Matrix.reindex ec ed C)
  simpa only [Matrix.reindex_apply, Matrix.submatrix_mul_equiv] using h

private theorem identity_matrix_mul_fintype {α β : Type*} [Fintype α] [Fintype β] [DecidableEq α]
    (A : Matrix α β ℂ) : (1 : Matrix α α ℂ) * A = A := by
  classical
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  apply (Matrix.reindex ea eb).injective
  have h := identity_matrix_mul (Matrix.reindex ea eb A)
  calc Matrix.reindex ea eb ((1 : Matrix α α ℂ) * A)
      = Matrix.reindex ea ea (1 : Matrix α α ℂ) * Matrix.reindex ea eb A := by
          exact (Matrix.submatrix_mul_equiv (1 : Matrix α α ℂ) A
            ea.symm ea.symm eb.symm).symm
    _ = (1 : Matrix (Fin (Fintype.card α)) (Fin (Fintype.card α)) ℂ) * Matrix.reindex ea eb A := by
          rw [Matrix.reindex_apply, Matrix.submatrix_one_equiv]
    _ = Matrix.reindex ea eb A := h

private theorem rectangular_trace_cyclic {α β : Type*} [Fintype α] [Fintype β]
    (hα : 1 ≤ Fintype.card α) (hβ : 1 ≤ Fintype.card β)
    (X : Matrix α β ℂ) (Y : Matrix β α ℂ) :
    tensorPowTrace hα (X * Y) = tensorPowTrace hβ (Y * X) :=
  calc tensorPowTrace hα (X * Y)
      = ∑ i, (X * Y) i i := rfl
    _ = ∑ i, ∑ j, X i j * Y j i := by simp only [Matrix.mul_apply]
    _ = ∑ i, ∑ j, Y j i * X i j :=
        Finset.sum_congr rfl fun _ _ => Finset.sum_congr rfl fun _ _ =>
          complex_numbers_form_a_field_mul_comm _ _
    _ = ∑ j, ∑ i, Y j i * X i j := complex_finset_sum_comm_by_components _ _ _
    _ = ∑ j, (Y * X) j j := by simp only [Matrix.mul_apply]
    _ = tensorPowTrace hβ (Y * X) := rfl

omit [DecidableEq n] in
private theorem matrix_sub_eq_zero_iff_fintype (A B : Matrix n (Fin 1) ℂ) : A - B = 0 ↔ A = B := by
  let e : n ≃ Fin (Fintype.card n) := Fintype.equivFin n
  constructor
  · intro h
    apply (Matrix.reindex e (Equiv.refl (Fin 1))).injective
    apply (matrix_sub_eq_zero_iff (Matrix.reindex e (Equiv.refl (Fin 1)) A)
      (Matrix.reindex e (Equiv.refl (Fin 1)) B)).1
    ext i j
    have hij := congrArg (fun C : Matrix n (Fin 1) ℂ => C (e.symm i) j) h
    simpa [Matrix.sub_apply, Matrix.zero_apply, Matrix.reindex_apply,
      Matrix.submatrix_apply] using hij
  · intro h
    subst B
    apply (Matrix.reindex e (Equiv.refl (Fin 1))).injective
    have h' := (matrix_sub_eq_zero_iff (Matrix.reindex e (Equiv.refl (Fin 1)) A)
      (Matrix.reindex e (Equiv.refl (Fin 1)) A)).2 rfl
    ext i j
    simpa only [Matrix.reindex_apply, Matrix.sub_apply, Matrix.zero_apply,
      Matrix.submatrix_apply] using congrArg (fun C : Matrix (Fin (Fintype.card n)) (Fin 1) ℂ => C i j) h'

omit [DecidableEq n] in
private theorem matrix_mul_columns_fintype {p : ℕ} (A : Matrix n n ℂ)
    (b : Fin p → Matrix n (Fin 1) ℂ) :
    A * Matrix.of (fun i l => b l i 0) = Matrix.of (fun i l => (A * b l) i 0) := by
  let e : n ≃ Fin (Fintype.card n) := Fintype.equivFin n
  apply (Matrix.reindex e (Equiv.refl (Fin p))).injective
  have h := matrix_mul_columns (Matrix.reindex e e A) (fun l j => b l (e.symm j) 0)
  have hP : Matrix.reindex e (Equiv.refl (Fin p)) (Matrix.of (fun i l => b l i 0))
      = Matrix.of (fun j l => b l (e.symm j) 0) := by
    ext j l
    simp [Matrix.reindex_apply, Matrix.submatrix_apply]
  calc Matrix.reindex e (Equiv.refl (Fin p)) (A * Matrix.of (fun i l => b l i 0))
      = Matrix.reindex e e A * Matrix.reindex e (Equiv.refl (Fin p))
          (Matrix.of (fun i l => b l i 0)) := by
            exact (Matrix.submatrix_mul_equiv A (Matrix.of (fun i l => b l i 0))
              e.symm e.symm (Equiv.refl (Fin p))).symm
    _ = Matrix.reindex e e A * Matrix.of (fun j l => b l (e.symm j) 0) := by rw [hP]
    _ = Matrix.of (fun i l => (Matrix.reindex e e A *ᵥ fun j => b l (e.symm j) 0) i) := h
    _ = Matrix.reindex e (Equiv.refl (Fin p)) (Matrix.of (fun i l => (A * b l) i 0)) := by
        ext i l
        simp only [Matrix.reindex_apply, Matrix.submatrix_apply, Matrix.of_apply,
          Equiv.refl_symm, Equiv.refl_apply]
        rw [Matrix.submatrix_mulVec_equiv]
        simpa [Function.comp_def, Matrix.mulVec, Matrix.mul_apply, dotProduct]

/-! 人手の数ベクトル `x ∈ ℂ^n` は、本文の主張の冒頭の約束（数ベクトルの和は `def_matrix_sum`、差は `def_matrix_difference`、
零ベクトルは `def_zero_matrix` のもの）どおり、`n` 行 1 列の行列 `Matrix n (Fin 1) ℂ` で持つ。`Qx` は行列の積 `Q * x`。
人手の `im Q := {Qx | x ∈ ℂ^n}`・`ker Q := {x | Qx = 0}`・`dim_ℂ`・基底・直和は、`SubspacesBasesAndDimension.lean` の
自前の定義（`image_of_matrix_is_subspace`・`kernel_of_matrix_is_subspace` の集合、`matDim`・`MatIsBasis`・`IsDirectSumOfTwoMat`）で読む。
行列 `Q` の添字の型 `n` は、使う側（`Mat(2^M, ℂ)` の添字 `Conf M`）に合わせて一般の有限型にした。 -/

/-- **人手 `trace_of_idempotent` の準備**: `Q^2 = QQ`。人手の 4 行と 1 対 1 の `calc`
（`def_matrix_power` の冪 `A^{m+1} := A^m A` は mathlib の `pow_succ`、`A^0 := I` は `pow_zero`。
`identity_matrix_is_left_unit_of_mat_mult` は添字を有限添字へ付け替えた具体版 `identity_matrix_mul` を使う）。 -/
theorem idempotent_sq_eq_mul_self (Q : Matrix n n ℂ) : Q ^ 2 = Q * Q :=
  calc Q ^ 2
      = Q ^ 1 * Q := pow_succ Q 1                          -- `def_matrix_power` の `A^{m+1} := A^m A` を `m = 1` に
    _ = (Q ^ 0 * Q) * Q := by rw [pow_succ Q 0]            -- `def_matrix_power` の `A^{m+1} := A^m A` を `m = 0` に
    _ = (1 * Q) * Q := by rw [pow_zero]                    -- `def_matrix_power` の `A^0 := I`
    _ = Q * Q := by rw [identity_matrix_mul_fintype]       -- `identity_matrix_is_left_unit_of_mat_mult`

/-- 人手の準備の結び: 仮定 `Q^2 = Q` から `QQ = Q`。 -/
theorem idempotent_mul_self_of_sq (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) : Q * Q = Q :=
  (idempotent_sq_eq_mul_self Q).symm.trans hQ

omit [DecidableEq n] in
/-- **人手 `trace_of_idempotent` の Step 1 の 1 本目の鎖**: `(Qx + (x − Qx))_k = x_k`。人手の 7 行と 1 対 1 の `calc`。
`def_matrix_sum`・`def_matrix_difference` の具体版 `matrix_sum_apply`・`matrix_sub_apply` は添字が `Fin m` に限るので、
定義そのもの（`Matrix.add_apply`・`Matrix.sub_apply`）で開く。`def_complex_difference` は `sub_eq_add_neg`。
列の添字 `z ∈ Fin 1` は数ベクトルを `n` 行 1 列の行列で持つことによる。 -/
theorem idempotent_decomposition_apply (Q : Matrix n n ℂ) (x : Matrix n (Fin 1) ℂ) (k : n) (z : Fin 1) :
    (Q * x + (x - Q * x)) k z = x k z :=
  calc (Q * x + (x - Q * x)) k z
      = (Q * x) k z + (x - Q * x) k z := Matrix.add_apply _ _ _ _            -- `def_matrix_sum`
    _ = (Q * x) k z + (x k z - (Q * x) k z) := by rw [Matrix.sub_apply]       -- `def_matrix_difference`
    _ = (Q * x) k z + (x k z + -(Q * x) k z) := by rw [sub_eq_add_neg]        -- `def_complex_difference`（`z → x_k, w → (Qx)_k`）
    _ = (Q * x) k z + (-(Q * x) k z + x k z) := by
        rw [complex_numbers_form_a_field_add_comm (x k z)]                    -- `complex_numbers_form_a_field` の和の可換律
    _ = ((Q * x) k z + -(Q * x) k z) + x k z :=
        (complex_numbers_form_a_field_add_assoc _ _ _).symm                   -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = 0 + x k z := by rw [complex_numbers_form_a_field_add_neg]            -- `complex_numbers_form_a_field` の加法の逆元
    _ = x k z := complex_zero_plus_is_original _                             -- `complex_zero_plus_is_original`（`z → x_k`）

omit [DecidableEq n] in
/-- 人手 Step 1 の「行列の等号は成分ごとであることから `x = Qx + (x − Qx)`」。 -/
theorem idempotent_decomposition (Q : Matrix n n ℂ) (x : Matrix n (Fin 1) ℂ) : x = Q * x + (x - Q * x) :=
  (Matrix.ext (idempotent_decomposition_apply Q x)).symm

omit [DecidableEq n] in
/-- **人手 Step 1 の 2 本目の鎖**: `QQ = Q` なら `Q(x − Qx) = 0`（`x − Qx ∈ ker Q`）。
`n` の添字を `Fin (Fintype.card n)` に付け替えて、本文が引用する `mat_mult_associative` と
`matrix_difference_zero_iff_equal` の具体版を使う。 -/
theorem idempotent_sub_mem_ker (Q : Matrix n n ℂ) (hQQ : Q * Q = Q) (x : Matrix n (Fin 1) ℂ) :
    Q * (x - Q * x) = 0 :=
  calc Q * (x - Q * x)
      = Q * x - Q * (Q * x) := mat_mult_vector_difference _ _ _         -- `mat_mult_vector_difference`
    _ = Q * x - (Q * Q) * x := by rw [mat_mult_associative_fintype]    -- `mat_mult_associative`
    _ = Q * x - Q * x := by rw [hQQ]                                     -- 準備の `QQ = Q`
    _ = 0 := (matrix_sub_eq_zero_iff_fintype _ _).2 rfl                -- `matrix_difference_zero_iff_equal` の `⇐` を `A = B = Qx` に

omit [DecidableEq n] in
/-- **人手 Step 1 の 3 本目の鎖**: `y = Qx` かつ `Qy = 0` なら `y = 0`（`im Q ∩ ker Q = {0}`）。人手の 5 行と 1 対 1 の `calc`。 -/
theorem idempotent_range_inter_ker_eq_zero (Q : Matrix n n ℂ) (hQQ : Q * Q = Q) (x y : Matrix n (Fin 1) ℂ)
    (hx : y = Q * x) (hy : Q * y = 0) : y = 0 :=
  calc y
      = Q * x := hx                                         -- `x` の取り方
    _ = (Q * Q) * x := by rw [hQQ]                          -- 準備の `QQ = Q`
    _ = Q * (Q * x) := mat_mult_associative_fintype Q Q x  -- `mat_mult_associative`
    _ = Q * y := by rw [← hx]                               -- `Qx = y`
    _ = 0 := hy                                             -- `y ∈ ker Q`

/-- **人手 `trace_of_idempotent` の主張の前半（Step 1）**: `Q^2 = Q` なら `ℂ^n = im Q ⊕ ker Q`
（`IsDirectSumOfTwoMat` は `SubspacesBasesAndDimension.lean` の自前の直和）。
和が全体であることは `idempotent_decomposition`・`idempotent_sub_mem_ker`、交わりが `{0}` であることは
`idempotent_range_inter_ker_eq_zero` で示し、`QQ = Q` は準備の `idempotent_mul_self_of_sq` から引く。 -/
theorem isCompl_range_ker_of_idempotent (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    IsDirectSumOfTwoMat (Set.univ : Set (Matrix n (Fin 1) ℂ))
      {y | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x} {x | Q * x = 0} := by
  have hQQ := idempotent_mul_self_of_sq Q hQ
  refine ⟨Set.subset_univ _, Set.subset_univ _, fun x _ => ?_, fun y hyr hyk => ?_⟩
  · exact ⟨Q * x, ⟨x, rfl⟩, x - Q * x, idempotent_sub_mem_ker Q hQQ x, idempotent_decomposition Q x⟩
  · obtain ⟨x, hx⟩ := hyr
    exact idempotent_range_inter_ker_eq_zero Q hQQ x y hx hyk

omit [DecidableEq n] in
/-- **人手 `trace_of_idempotent` の Step 2 の `Qv_j = v_j`**（`v_j ∈ im Q`）: `QQ = Q` かつ `v = Qx` なら `Qv = v`。
積の結合律には、添字を `Fin (Fintype.card n)` に付け替えた `mat_mult_associative` の具体版を使う。 -/
theorem idempotent_mulVec_of_eq_mulVec (Q : Matrix n n ℂ) (hQQ : Q * Q = Q) (x v : Matrix n (Fin 1) ℂ)
    (hv : v = Q * x) : Q * v = v :=
  calc Q * v
      = Q * (Q * x) := by rw [hv]                           -- `v_j = Qx_j`
    _ = (Q * Q) * x := (mat_mult_associative_fintype Q Q x).symm -- `mat_mult_associative`
    _ = Q * x := by rw [hQQ]                                -- 準備の `QQ = Q`
    _ = v := hv.symm                                        -- `v_j = Qx_j`

variable [Nonempty n]

/-- **人手 Step 2 の基底 `v_1, …, v_n`**: `im Q` の基底 `v_1, …, v_r`（`r := dim_ℂ im Q`）と `ker Q` の基底
`v_{r+1}, …, v_n`（`s := dim_ℂ ker Q` 個）をつないだ族。各部分空間の基底は `def_dimension` の `matDim_spec` が与えるもの
（人手の「基底を取る」）、つなぐのは `Fin.append`。人手の添字 `1, …, n` は Lean では `Fin (r + s)` で、行列 `Q` の添字の型 `n`
とは別の型になる。`idempotentAdaptedBasis_length` が `r+s=Fintype.card n` を示し、Step 3 では列の添字を `n` へ付け替える。 -/
noncomputable def idempotentAdaptedBasis (Q : Matrix n n ℂ) :
    Fin (matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q)
      + matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)) → Matrix n (Fin 1) ℂ :=
  Fin.append (matDim_spec _ (image_of_matrix_is_subspace Q)).choose
    (matDim_spec _ (kernel_of_matrix_is_subspace Q)).choose

omit [DecidableEq n] in
/-- 人手 Step 2: `j ≤ r` の `v_j` は `im Q` の元（Lean の添字は `0` 始まりなので `j < r`）。 -/
theorem idempotentAdaptedBasis_mem_range (Q : Matrix n n ℂ)
    (j : Fin (matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q)
      + matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)))
    (hj : (j : ℕ) < matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q)) :
    idempotentAdaptedBasis Q j ∈ {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} := by
  obtain ⟨i, rfl⟩ : ∃ i, Fin.castAdd _ i = j := ⟨⟨j, hj⟩, rfl⟩
  rw [idempotentAdaptedBasis, Fin.append_left]
  exact (matDim_spec _ (image_of_matrix_is_subspace Q)).choose_spec.1.1 i

omit [DecidableEq n] in
/-- 人手 Step 2: `j > r` の `v_j` は `ker Q` の元（Lean の添字では `r ≤ j`）。 -/
theorem idempotentAdaptedBasis_mem_ker (Q : Matrix n n ℂ)
    (j : Fin (matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q)
      + matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)))
    (hj : ¬ (j : ℕ) < matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q)) :
    idempotentAdaptedBasis Q j ∈ {x : Matrix n (Fin 1) ℂ | Q * x = 0} := by
  obtain ⟨i, rfl⟩ : ∃ i, Fin.natAdd _ i = j :=
    ⟨⟨j - matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q), by omega⟩,
      Fin.ext (by simp only [Fin.natAdd]; omega)⟩
  rw [idempotentAdaptedBasis, Fin.append_right]
  exact (matDim_spec _ (kernel_of_matrix_is_subspace Q)).choose_spec.1.1 i

/-- 人手 Step 2 の「Step 1 の直和分解より `v_1, …, v_n` は `ℂ^n` の基底」: Step 1 の `isCompl_range_ker_of_idempotent` を
`concatenated_bases_of_direct_sum_form_basis`（直和の二つの基底をつないだ族は基底）に渡す。 -/
theorem idempotentAdaptedBasis_isBasis (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    MatIsBasis (Set.univ : Set (Matrix n (Fin 1) ℂ)) (idempotentAdaptedBasis Q) :=
  concatenated_bases_of_direct_sum_form_basis (image_of_matrix_is_subspace Q) (kernel_of_matrix_is_subspace Q)
    (isCompl_range_ker_of_idempotent Q hQ)
    (matDim_spec _ (image_of_matrix_is_subspace Q)).choose_spec
    (matDim_spec _ (kernel_of_matrix_is_subspace Q)).choose_spec

/-- `finite_sum_of_complex_zeros` を、項を番号 `1,…,m` で数えて有限集合の上の和へ当てる（項が無い和も含む）。 -/
private theorem finset_sum_of_complex_zeros {ι : Type*} (s : Finset ι) : ∑ _k ∈ s, (0 : ℂ) = 0 := by
  rw [← Finset.sum_coe_sort s fun _ => (0 : ℂ), ← s.equivFin.symm.sum_comp fun _ => (0 : ℂ)]
  generalize s.card = m
  cases m with
  | zero => rw [Finset.univ_eq_empty, Finset.sum_empty]
  | succ m => exact finite_sum_of_complex_zeros m

/-- 人手 Step 2 の `D`: `D_{kl} := 1_ℂ`（`k = l ≤ r`）、`0_ℂ`（それ以外）。添字は `Fin (r + s)` で、`k ≤ r` は `0` 始まりの `k < r`。 -/
def idempotentDiag (r s : ℕ) : Matrix (Fin (r + s)) (Fin (r + s)) ℂ :=
  fun k l => if k = l ∧ (k : ℕ) < r then 1 else 0

/-- **人手 `trace_of_idempotent` の Step 2**: `P := [v_1 ⋯ v_n]`（`mat_columnwise` の列に並べた行列。`P_{il} := (v_l)_i`）について
`QP = PD`。成分 `(i, l)` ごとに人手の 11 行と 1 対 1 の `calc`。`mat_columnwise` の具体版 `matrix_mul_columns` は、
`n` の添字を `Fin (Fintype.card n)` に付け替えて使う。`k = l` の項を分ける段は
`Finset.add_sum_erase`（人手の「加法の結合律・交換律」）、`0_ℂ` の和を消す段は `finite_sum_of_complex_zeros` の具体版（`finset_sum_of_complex_zeros`）。 -/
theorem idempotent_mul_columns_eq (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    Q * Matrix.of (fun j l => idempotentAdaptedBasis Q l j 0)
      = Matrix.of (fun j l => idempotentAdaptedBasis Q l j 0)
        * idempotentDiag (matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q))
            (matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)) := by
  set r := matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q)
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
    _ = P i l * D l l := by rw [finset_sum_of_complex_zeros, complex_numbers_form_a_field_add_zero]  -- `0_ℂ` は加法の単位元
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
        · rw [if_neg hl, hQv0 l hl, Matrix.zero_apply]                          -- `def_zero_matrix`
    _ = Matrix.of (fun i l => (Q * v l) i 0) i l := rfl                          -- `mat_columnwise` の、列に並べた行列の成分の定め方
    _ = (Q * P) i l := congrArg (fun C : Matrix n (Fin (r + s)) ℂ => C i l)
        (matrix_mul_columns_fintype Q v).symm                                      -- `mat_columnwise`

/-- **人手 `trace_basic_properties` (4)** の具体版: `P'P = I` なら `tr(P(AP')) = tr(A)`。
人手 Step 3 では基底の長さ `r+s` が `n` に等しいことを確認し、添字を付け替えた正方行列に適用する。
トレースは **`def_trace`** の具体版 `tensorPowTrace` で、本文の前提 `n ∈ ℤ_{≥1}` を、`P(AP')` の添字 `ι` の個数について `hdι`、
`A` の添字 `n` の個数について `hdn` に取る（本文では二つの行列の大きさがどちらも `n` である）。
手順は `trace_similarity_invariant_tensorPow`（`ClaimTensorPowTraceSimilarityInvariant.lean`）の 5 行と同じ。
巡回性は長方行列の成分について、本文の `trace_basic_properties` (2) と同じ有限和の順序交換と複素数の積の交換律から示す。
積の結合律と左単位元は各添字を有限添字へ付け替えて `mat_mult_associative` と
`identity_matrix_is_left_unit_of_mat_mult` の具体版を使う。 -/
theorem trace_similarity_invariant_of_columns {ι : Type*} [Fintype ι]
    (hdι : 1 ≤ Fintype.card ι) (hdn : 1 ≤ Fintype.card n)
    (P : Matrix ι n ℂ) (P' : Matrix n ι ℂ) (A : Matrix n n ℂ) (h : P' * P = 1) :
    tensorPowTrace hdι (P * (A * P')) = tensorPowTrace hdn A :=
  calc tensorPowTrace hdι (P * (A * P'))
      = tensorPowTrace hdι ((P * A) * P') := by rw [mat_mult_associative_fintype]   -- `mat_mult_associative`
    _ = tensorPowTrace hdn (P' * (P * A)) := rectangular_trace_cyclic hdι hdn _ _ -- (2) の成分計算
    _ = tensorPowTrace hdn ((P' * P) * A) := by rw [mat_mult_associative_fintype]   -- `mat_mult_associative`
    _ = tensorPowTrace hdn ((1 : Matrix n n ℂ) * A) := by rw [h]        -- `P'P = I`
    _ = tensorPowTrace hdn A := by rw [identity_matrix_mul_fintype]     -- `identity_matrix_is_left_unit_of_mat_mult`

/-- **人手 `def_matrix_image`** の `im Q := {Qx | x ∈ ℂ^n}`（数ベクトルは `n` 行 1 列の行列）。 -/
abbrev matImage {n : Type*} [Fintype n] (Q : Matrix n n ℂ) : Set (Matrix n (Fin 1) ℂ) :=
  {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x}

/-- 直和の基底の長さは、数ベクトル空間の行列単位の基底と同じ。 -/
theorem idempotentAdaptedBasis_length (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    matDim (matImage Q) (image_of_matrix_is_subspace Q) +
      matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q) =
      Fintype.card n := by
  let π : Fin (Fintype.card (n × Fin 1)) ≃ n × Fin 1 :=
    (Fintype.equivFin (n × Fin 1)).symm
  have hU : IsSubspaceMat (Set.univ : Set (Matrix n (Fin 1) ℂ)) :=
    ⟨trivial, by intro A B hA hB; trivial, by intro a A hA; trivial⟩
  have hlen := bases_of_subspace_have_same_number_of_elements hU
    (idempotentAdaptedBasis_isBasis Q hQ) (matrix_units_form_basis π)
  simpa only [Fintype.card_prod, Fintype.card_fin, mul_one] using hlen

/-- `1_ℂ` を `r` 個足した和は、自然数 `r` の `ℂ` での値である（`r` についての帰納法）。 -/
private theorem complex_sum_of_ones (r : ℕ) : ∑ _k : Fin r, (1 : ℂ) = (r : ℂ) := by
  induction r with
  | zero => rw [Fin.sum_univ_zero, Nat.cast_zero]
  | succ r ih => rw [Fin.sum_univ_castSucc, ih, Nat.cast_succ]

/-- **人手 `trace_of_idempotent`**: `n ∈ ℤ_{≥1}`（添字 `n` の個数が 1 以上であることの証明 `hd`）、`Q^2 = Q` なら
`tr(Q) = dim_ℂ (im Q)`（直和分解は `isCompl_range_ker_of_idempotent`）。トレースは **`def_trace`** の具体版 `tensorPowTrace` で、その前提に `hd` を当てる。
人手の `im Q = {Qx}` は `matImage`（部分空間であることは `image_of_matrix_is_subspace`）、`dim_ℂ` は `def_dimension` の `matDim` で、右辺の自然数は `ℂ` への像
（`1_ℂ` をその個数だけ足した元）。
Step 3 の鎖を人手の 9 行と 1 対 1 の `calc` で書く（Step 2 は `idempotent_mul_columns_eq`。人手の「`v_1, …, v_n` は基底なので
`P'P = PP' = I` を満たす `P'` が取れる」は `SubspacesBasesAndDimension.lean` の `matrix_of_basis_columns_has_inverse`）。
連結した基底の長さが `n` であることは、行列単位基底との元数の一致から示す。
`Σ_{k=1}^{n} D_{kk}` を `Σ_{k=1}^{r}` と `Σ_{k=r+1}^{n}` に分ける段は `Fin.sum_univ_add`（人手の「`D` の定め方」の行に含まれる）。 -/
theorem trace_of_idempotent (hd : 1 ≤ Fintype.card n) (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    tensorPowTrace hd Q = (matDim (matImage Q) (image_of_matrix_is_subspace Q) : ℂ) := by
  set r := matDim (matImage Q) (image_of_matrix_is_subspace Q)
  set s := matDim {x : Matrix n (Fin 1) ℂ | Q * x = 0} (kernel_of_matrix_is_subspace Q)
  set P : Matrix n (Fin (r + s)) ℂ := Matrix.of (fun j l => idempotentAdaptedBasis Q l j 0)
  set D := idempotentDiag r s
  have hQP : Q * P = P * D := idempotent_mul_columns_eq Q hQ
  obtain ⟨P', hP'P, hPP'⟩ :=
    matrix_of_basis_columns_has_inverse (idempotentAdaptedBasis Q) (idempotentAdaptedBasis_isBasis Q hQ)
  have hsize : r + s = Fintype.card n := idempotentAdaptedBasis_length Q hQ
  have hdD : 1 ≤ Fintype.card (Fin (r + s)) := by simpa only [Fintype.card_fin, hsize] using hd
  let e : Fin (r + s) ≃ n := (finCongr hsize).trans (Fintype.equivFin n).symm
  let Ps : Matrix n n ℂ := Matrix.reindex (Equiv.refl n) e P
  let Cs : Matrix n n ℂ := Matrix.reindex e (Equiv.refl n) P'
  let Ds : Matrix n n ℂ := Matrix.reindex e e D
  have hPsCs : Ps * Cs = 1 := by
    change P.submatrix id e.symm * P'.submatrix e.symm id = 1
    calc P.submatrix id e.symm * P'.submatrix e.symm id
        = (P * P').submatrix id id := Matrix.submatrix_mul_equiv P P' id e.symm id
      _ = 1 := by simpa [hPP']
  have hCsPs : Cs * Ps = 1 := by
    change P'.submatrix e.symm id * P.submatrix id e.symm = 1
    calc P'.submatrix e.symm id * P.submatrix id e.symm
        = (P' * P).submatrix e.symm e.symm := Matrix.submatrix_mul_equiv P' P e.symm (Equiv.refl n) e.symm
      _ = 1 := by rw [hP'P]; simpa only [Matrix.submatrix_one_equiv]
  have hQPs : Q * Ps = Ps * Ds := by
    change Q * P.submatrix id e.symm =
      P.submatrix id e.symm * D.submatrix e.symm e.symm
    calc Q * P.submatrix id e.symm
        = (Q * P).submatrix id e.symm := by
          have hQ : Q.submatrix id (Equiv.refl n) = Q := by ext i j; rfl
          have hP : P.submatrix (Equiv.refl n) e.symm = P.submatrix id e.symm := by ext i j; rfl
          simpa only [hQ, hP] using
            (Matrix.submatrix_mul_equiv Q P id (Equiv.refl n) e.symm)
      _ = (P * D).submatrix id e.symm := by rw [hQP]
      _ = P.submatrix id e.symm * D.submatrix e.symm e.symm :=
          (Matrix.submatrix_mul_equiv P D id e.symm e.symm).symm
  have htrDs : tensorPowTrace hd Ds = tensorPowTrace hdD D := by
    change (∑ j : n, D (e.symm j) (e.symm j)) = ∑ k : Fin (r + s), D k k
    calc (∑ j : n, D (e.symm j) (e.symm j))
        = ∑ k : Fin (r + s), D (e.symm (e k)) (e.symm (e k)) :=
          (e.sum_comp (fun j : n => D (e.symm j) (e.symm j))).symm
      _ = ∑ k : Fin (r + s), D k k := by simp
  calc tensorPowTrace hd Q
      = tensorPowTrace hd (Cs * (Q * Ps)) := (trace_similarity_invariant_of_columns hd hd Cs Ps Q hPsCs).symm
                                                            -- `trace_basic_properties` (4) を `P → P'`、`P' → P`、`A → Q` に。`PP' = I`
    _ = tensorPowTrace hd (Cs * (Ps * Ds)) := by rw [hQPs]                 -- Step 2 の `QP = PD`
    _ = tensorPowTrace hd ((Cs * Ps) * Ds) := by rw [mat_mult_associative_fintype]    -- `mat_mult_associative`
    _ = tensorPowTrace hd ((1 : Matrix n n ℂ) * Ds) := by rw [hCsPs]   -- `P'P = I`
    _ = tensorPowTrace hd Ds := by rw [identity_matrix_mul_fintype Ds]            -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = tensorPowTrace hdD D := htrDs
    _ = ∑ k, D k k := trace_eq_sum_diag hdD D               -- `def_trace`
    _ = ∑ _k : Fin r, (1 : ℂ) + ∑ _k : Fin s, (0 : ℂ) := by -- `D` の定め方
        rw [Fin.sum_univ_add]
        congr 1
        · exact Finset.sum_congr rfl fun k _ => if_pos ⟨rfl, k.isLt⟩
        · exact Finset.sum_congr rfl fun k _ => if_neg fun h => by simp at h
    _ = ∑ _k : Fin r, (1 : ℂ) := by rw [finset_sum_of_complex_zeros, complex_numbers_form_a_field_add_zero]   -- `0_ℂ` は加法の単位元
    _ = (r : ℂ) := by                                       -- `r` の定め方と、主張の右辺の読み方（`1_ℂ` を `r` 個足した元）
        exact complex_sum_of_ones r

end TraceIdempotent

end Ising2D
