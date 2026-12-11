/-
# `M(n;ℂ)` の Frobenius 内積（**具体版**）

正本: `structured-latex/content/005_exp_conjugation_proof.ts`
（`exp_conjugation_proof_003_definition_M_n_C_convergence`、ラベル **`def_frobenius_inner_product`**）

人手の定義: `n ∈ ℤ_{≥1}`、`A, B ∈ M(n;ℂ)` について `⟨A, B⟩ := tr(A^* B) ∈ ℂ`。共役転置は `def_hermitian_positive_definite`、
行列積は `mat_mult`、トレースは `def_trace` のものである。

本文の `M(n;ℂ)` は Lean の `Matrix (Fin n) (Fin n) ℂ`（本文の添字 `1,…,n` を `Fin n` で受ける）で、三つの演算は
それぞれの定義の具体版が使う mathlib の `Matrix.conjTranspose`（`ᴴ`。成分の一致は `matrix_fin_conjTranspose_apply`）、
行列の積 `*`（`matrix_mul_apply_sum`）、`Matrix.trace`（`trace_eq_sum_diag`）である。内積空間・ノルム空間の一般論は使わない。

本文はこの内積の性質を後続のどの主張でも使わないので、この定義は最終定理の依存に入らない。
-/
import Mathlib.LinearAlgebra.Matrix.ConjTranspose
import Mathlib.LinearAlgebra.Matrix.Trace
import Mathlib.Data.Complex.Basic

namespace Ising2D

open Matrix

/-- **`def_frobenius_inner_product`**: `⟨A, B⟩ := tr(A^* B)`（`A, B ∈ M(n;ℂ)`。本文の添字 `1,…,n` を `Fin n` で受ける）。 -/
noncomputable def frobeniusInnerProduct {n : ℕ} (A B : Matrix (Fin n) (Fin n) ℂ) : ℂ :=
  (Aᴴ * B).trace

end Ising2D
