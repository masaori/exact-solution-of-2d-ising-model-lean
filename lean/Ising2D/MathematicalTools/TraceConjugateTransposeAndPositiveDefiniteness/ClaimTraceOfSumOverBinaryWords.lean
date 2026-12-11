/-
# `{0,1}^r` の上の和のトレースと、行列のスカラー倍のトレース（**具体版**）

対応する人手証明（`structured-latex/content/009_eigenvalues_of_V.ts`）:
- `trace_of_sum_over_binary_words`（`eigenvalues_of_V_claim_trace_of_sum_over_binary_words`）
- `trace_of_scalar_multiple`（`eigenvalues_of_V_claim_trace_of_scalar_multiple`）

## 人手証明との対応

* 人手の `Mat(n,ℂ)` は Lean の `Matrix (Fin n) (Fin n) ℂ`、人手の `r ∈ ℤ_{≥1}` は Lean の `r + 1` である。
  左辺の行列の和は `binaryWordMatrixSum`（`def_sum_over_binary_words`）、右辺の複素数の和は `binaryWordComplexSum`
  （`def_sum_over_binary_words_of_complex_numbers`）である。
* `trace_of_sum_over_binary_words` の準備の鎖（3 行）は `trace_add_matrix` の `calc`、帰納法の二つの鎖（`r = 1` の 3 行、
  `r → r + 1` の 4 行）は `trace_binaryWordMatrixSum` の 2 つの節の `calc` と 1 対 1 である。
* `trace_of_scalar_multiple` の鎖（5 行）は `trace_of_scalar_multiple` の `calc` と 1 対 1 である。
* `trace_basic_properties` (1) は `trace_linear`、`scalar_multiple_by_one` は `matrix_one_smul`、`matrix_plus_zero_matrix` は
  `matrix_add_zero_matrix`、`zero_scalar_multiple_is_zero_matrix` は `matrix_zero_smul` である。
  `complex_numbers_form_a_field` の乗法・加法の単位元は、主張から取り出した `complex_numbers_form_a_field_one_mul`・`complex_numbers_form_a_field_add_zero` で受ける。`complex_zero_times_is_zero` は具体版 `complex_zero_times_is_zero` で受ける。
* 本文の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、`Mat(2^M, ℂ)`（Lean の `TensorPow M`、添字 `Conf M`）の場合
  `trace_smul_tensorPow`・`trace_binaryWordMatrixSum_tensorPow`（行列の和は `binaryWordMatrixSum_tensorPow`）は、
  両辺を番号 `ν^{-1}` で読んだ `Fin n` の行列（`numberedMatrix`）で書いて、`Mat(n, ℂ)` の具体版を引く。必要十分版 `NecSuf.binWordSum_map`（`f := trace`）の特殊化 `trace_binWordSum_tensorPow` は
  `ClaimTraceOfSumOverBinaryWordsFromNecSuf.lean` に置く。

## 必要十分版

- `trace_of_sum_over_binary_words`: `Ising2D/NecSuf/BinaryWordSum.lean` の `binWordSum_map`（和を保つ写像は `{0,1}^r` の上の和を保つ）。
  効いているのはトレースが二項の和を保つこと（準備の鎖）だけで、スカラー倍についての線型性・巡回性・行列であることは効いていない。
  導出は `ClaimTraceOfSumOverBinaryWordsFromNecSuf.lean`。
- `trace_of_scalar_multiple`: 置かない。証明は `trace_basic_properties` (1) の `β = 0_ℂ` の場合で、(1) 自身の必要十分版を
  置いていない理由（`DefinitionTrace.lean` の冒頭）がそのまま当てはまり、取り払える構造が残っていない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsLinear
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.TensorPowReadAsNumberedMatrixConjugateTransposeNormAndTrace

namespace Ising2D

open Matrix

/-- **原文 `trace_of_sum_over_binary_words` の準備の鎖**（3 行）: `tr(A + B) = tr(1_ℂA + 1_ℂB) = 1_ℂtr(A) + 1_ℂtr(B) = tr(A) + tr(B)`。 -/
theorem trace_add_matrix {n : ℕ} (hd : 1 ≤ Fintype.card (Fin n)) (A B : Matrix (Fin n) (Fin n) ℂ) :
    tensorPowTrace hd (A + B) = tensorPowTrace hd A + tensorPowTrace hd B :=
  calc tensorPowTrace hd (A + B)
      = tensorPowTrace hd ((1 : ℂ) • A + (1 : ℂ) • B) := by rw [matrix_one_smul A, matrix_one_smul B]
                                                        -- `scalar_multiple_by_one`（`m, n → n`）を二つの項へ同時に右辺から左辺へ
    _ = 1 * tensorPowTrace hd A + 1 * tensorPowTrace hd B := trace_linear hd 1 1 A B
                                                        -- `trace_basic_properties` (1)（`α, β → 1_ℂ`）
    _ = tensorPowTrace hd A + tensorPowTrace hd B := by rw [complex_numbers_form_a_field_one_mul, complex_numbers_form_a_field_one_mul]
                                                        -- `1_ℂ` は積の単位元（`complex_numbers_form_a_field`）を二つの項へ同時に

/-- **原文 `trace_of_sum_over_binary_words`**: `tr(Σ_{ε∈{0,1}^r} B_ε) = Σ_{ε∈{0,1}^r} tr(B_ε)`（人手の `r` は Lean の `r + 1`）。 -/
theorem trace_binaryWordMatrixSum {n : ℕ} (hd : 1 ≤ Fintype.card (Fin n)) :
    ∀ (r : ℕ) (B : (Fin (r + 1) → Fin 2) → Matrix (Fin n) (Fin n) ℂ),
      tensorPowTrace hd (binaryWordMatrixSum r B) = binaryWordComplexSum r (fun ε => tensorPowTrace hd (B ε))
  | 0, B =>
    calc tensorPowTrace hd (binaryWordMatrixSum 0 B)
        = tensorPowTrace hd (B (fun _ => 1) + B (fun _ => 0)) := rfl  -- `def_sum_over_binary_words`（`m, n → n`）
      _ = tensorPowTrace hd (B (fun _ => 1)) + tensorPowTrace hd (B (fun _ => 0)) := trace_add_matrix hd _ _
                                                        -- 準備の鎖（`A → B_{(1)}`、`B → B_{(0)}`）
      _ = binaryWordComplexSum 0 (fun ε => tensorPowTrace hd (B ε)) := rfl
                                                        -- `def_sum_over_binary_words_of_complex_numbers`（`z_ε → tr(B_ε)`）を右辺から左辺へ
  | r + 1, B =>
    calc tensorPowTrace hd (binaryWordMatrixSum (r + 1) B)
        = tensorPowTrace hd (binaryWordMatrixSum r
            (fun ε' => B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))) := rfl
                                                        -- `def_sum_over_binary_words`（`m, n → n`）
      _ = binaryWordComplexSum r
            (fun ε' => tensorPowTrace hd (B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))) :=
          trace_binaryWordMatrixSum hd r _                 -- 帰納法の仮定（`B_{ε'} → B_{(ε',1)} + B_{(ε',0)}`）
      _ = binaryWordComplexSum r
            (fun ε' => tensorPowTrace hd (B (Fin.snoc (α := fun _ => Fin 2) ε' 1)) + tensorPowTrace hd (B (Fin.snoc (α := fun _ => Fin 2) ε' 0))) := by
          congr 1; funext ε'; exact trace_add_matrix hd _ _ -- 準備の鎖を各項へ同時に
      _ = binaryWordComplexSum (r + 1) (fun ε => tensorPowTrace hd (B ε)) := rfl
                                                        -- `def_sum_over_binary_words_of_complex_numbers`（`z_ε → tr(B_ε)`）を右辺から左辺へ

/-- **原文 `trace_of_scalar_multiple`**（5 行）: `tr(αA) = tr(αA + O) = tr(αA + 0_ℂA) = αtr(A) + 0_ℂtr(A) = αtr(A) + 0_ℂ = αtr(A)`。 -/
theorem trace_of_scalar_multiple {n : ℕ} (hd : 1 ≤ Fintype.card (Fin n)) (α : ℂ) (A : Matrix (Fin n) (Fin n) ℂ) :
    tensorPowTrace hd (α • A) = α * tensorPowTrace hd A :=
  calc tensorPowTrace hd (α • A)
      = tensorPowTrace hd (α • A + 0) := by rw [matrix_add_zero_matrix]
                                                        -- `matrix_plus_zero_matrix`（`m, n → n`、`X → αA`）を右辺から左辺へ
    _ = tensorPowTrace hd (α • A + (0 : ℂ) • A) := by rw [matrix_zero_smul A]
                                                        -- `zero_scalar_multiple_is_zero_matrix`（`m, n → n`）を右辺から左辺へ
    _ = α * tensorPowTrace hd A + 0 * tensorPowTrace hd A := trace_linear hd α 0 A A
                                                        -- `trace_basic_properties` (1)（`β → 0_ℂ`、`B → A`）
    _ = α * tensorPowTrace hd A + 0 := by rw [complex_zero_times_is_zero]  -- `complex_zero_times_is_zero`（`z → tr(A)`）
    _ = α * tensorPowTrace hd A := complex_numbers_form_a_field_add_zero _ -- `0_ℂ` は加法の単位元（`complex_numbers_form_a_field`）


/-- `trace_of_scalar_multiple` の `Mat(2^M, ℂ)` の場合: `tr(αA) = αtr(A)`（`A ∈ TensorPow M`。トレースは **`def_trace`** の具体版
`tensorPowTrace` で、その前提 `2^M ∈ ℤ_{≥1}` を引数 `hd` に取る）。
両辺を番号 `ν^{-1}` で読んだ `Fin n` の行列で書き、`Mat(n, ℂ)` の具体版 `trace_of_scalar_multiple` の `n → 2^M` を引く。 -/
theorem trace_smul_tensorPow {M : ℕ} (hd : 1 ≤ Fintype.card (Conf M)) (α : ℂ) (A : TensorPow M) :
    tensorPowTrace hd (α • A) = α * tensorPowTrace hd A := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  have hdn := card_fin_of_kronecker_numbering_at_least_one hd hord
  calc tensorPowTrace hd (α • A)
      = tensorPowTrace hdn (numberedMatrix σ (α • A)) := (numberedMatrix_trace hd hord hσ _).symm   -- `def_trace`（番号で読む）
    _ = tensorPowTrace hdn (α • numberedMatrix σ A) := by rw [numberedMatrix_smul]             -- `def_matrix_scalar_multiple`（番号で読む）
    _ = α * tensorPowTrace hdn (numberedMatrix σ A) := trace_of_scalar_multiple hdn _ _        -- `trace_of_scalar_multiple` の `n → 2^M`
    _ = α * tensorPowTrace hd A := by rw [numberedMatrix_trace hd hord hσ]        -- `def_trace`（番号で読む）

/-- **原文 `trace_of_sum_over_binary_words`** の `Mat(2^M, ℂ)` の場合: `tr(Σ_{ε∈{0,1}^r} B_ε) = Σ_{ε∈{0,1}^r} tr(B_ε)`
（人手の `r` は Lean の `r + 1`。トレースは `tensorPowTrace` で、前提 `2^M ∈ ℤ_{≥1}` を引数 `hd` に取る）。両辺を番号 `ν^{-1}` で読んだ `Fin n` の行列で書き、`Mat(n, ℂ)` の具体版
`trace_binaryWordMatrixSum` の `n → 2^M` を引く。 -/
theorem trace_binaryWordMatrixSum_tensorPow {M : ℕ} (hd : 1 ≤ Fintype.card (Conf M)) (r : ℕ)
    (B : (Fin (r + 1) → Fin 2) → TensorPow M) :
    tensorPowTrace hd (binaryWordMatrixSum_tensorPow r B)
      = binaryWordComplexSum r (fun ε => tensorPowTrace hd (B ε)) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  have hdn := card_fin_of_kronecker_numbering_at_least_one hd hord
  calc tensorPowTrace hd (binaryWordMatrixSum_tensorPow r B)
      = tensorPowTrace hdn (numberedMatrix σ (binaryWordMatrixSum_tensorPow r B)) :=
        (numberedMatrix_trace hd hord hσ _).symm                                     -- `def_trace`（番号で読む）
    _ = tensorPowTrace hdn (binaryWordMatrixSum r (fun ε => numberedMatrix σ (B ε))) := by
        rw [numberedMatrix_binaryWordMatrixSum]                                   -- `def_sum_over_binary_words`（番号で読む）
    _ = binaryWordComplexSum r (fun ε => tensorPowTrace hdn (numberedMatrix σ (B ε))) :=
        trace_binaryWordMatrixSum hdn r _                                             -- `trace_of_sum_over_binary_words` の `n → 2^M`
    _ = binaryWordComplexSum r (fun ε => tensorPowTrace hd (B ε)) := by
        simp only [numberedMatrix_trace hd hord hσ]                                  -- `def_trace`（番号で読む）を各項へ

end Ising2D
