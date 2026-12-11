/-
# トレースは相似変換で不変（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `trace_basic_properties` (4)
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_002_claim_trace_properties`）の、
`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。

**必要十分版**は置かない（`DefinitionTrace.lean` の冒頭の理由と同じく、(4) は (2) の系である）。

## 人手証明との対応

人手の (4) の 5 行の鎖は `trace_similarity_invariant_tensorPow` の `calc` の 5 段と 1 対 1 である。
`mat_mult_associative` は `Mat(2^M, ℂ)` の具体版 `mat_mult_associative_tensorPow`（`ClaimTensorPowMatMultAssociative.lean`）を引き、(2) は `Mat(2^M, ℂ)` の場合の `tensorPow_trace_cyclic`、
`identity_matrix_is_left_unit_of_mat_mult` は `TensorPow M` の具体版 `identity_matrix_mul_tensorPow` を引く。
`DefinitionTrace.lean` に置かないのは、`identity_matrix_mul_tensorPow` のファイルが `DefinitionTrace.lean` を
推移的に import しているためである。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsCyclic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

/-- **人手 `trace_basic_properties` (4)**（`Mat(2^M, ℂ)`）: `P'P = I` なら `tr(P(AP')) = tr(A)`。
トレースは **`def_trace`** の具体版 `tensorPowTrace` で、その前提 `2^M ∈ ℤ_{≥1}` を引数 `hd` に取る。 -/
theorem trace_similarity_invariant_tensorPow {M : ℕ} (hd : 1 ≤ Fintype.card (Conf M)) (P P' A : TensorPow M)
    (h : P' * P = 1) :
    tensorPowTrace hd (P * (A * P')) = tensorPowTrace hd A :=
  calc tensorPowTrace hd (P * (A * P'))
      = tensorPowTrace hd ((P * A) * P') := by rw [mat_mult_associative_tensorPow]   -- `mat_mult_associative`
    _ = tensorPowTrace hd (P' * (P * A)) := tensorPow_trace_cyclic hd _ _   -- (2) を `A → PA`、`B → P'` に適用
    _ = tensorPowTrace hd ((P' * P) * A) := by rw [mat_mult_associative_tensorPow]   -- `mat_mult_associative`
    _ = tensorPowTrace hd ((1 : TensorPow M) * A) := by rw [h]         -- `P'P = I`
    _ = tensorPowTrace hd A := by rw [identity_matrix_mul_tensorPow]   -- `identity_matrix_is_left_unit_of_mat_mult`

end Ising2D
