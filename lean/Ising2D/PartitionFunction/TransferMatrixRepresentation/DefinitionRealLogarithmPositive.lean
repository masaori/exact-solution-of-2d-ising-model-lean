/-
# 正の実数上の実対数（具体版）

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `transfer_matrix_000h_definition_real_logarithm_positive`（ラベル **`def_real_logarithm_positive`**）

人手の定義: `exp : ℝ → ℝ_{>0}` の逆写像を `log : ℝ_{>0} → ℝ` と書き、`y ∈ ℝ_{>0}`・`x ∈ ℝ` について
`exp(log y) = y`、`log(exp x) = x` が成り立つ。

人手の `log` は Lean で定義し直していない。mathlib の `Real.log` が人手の逆写像の二つの式を満たすことを
`real_exp_log_and_log_exp` で述べ（mathlib の `Real.exp_log`・`Real.log_exp`）、定義を引く段はこれで引く。
人手の定義域 `ℝ_{>0}` は、`exp(log y) = y` の仮定 `0 < y` として置く（`Real.log` は全域で定義されている）。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Log.Basic

namespace Ising2D

/-- **`def_real_logarithm_positive`**: mathlib の `Real.log` は、人手の実対数の二つの式
`exp(log y) = y`（`y ∈ ℝ_{>0}`）・`log(exp x) = x`（`x ∈ ℝ`）を満たす。 -/
theorem real_exp_log_and_log_exp :
    (∀ y : ℝ, 0 < y → Real.exp (Real.log y) = y) ∧ ∀ x : ℝ, Real.log (Real.exp x) = x :=
  ⟨fun _ hy => Real.exp_log hy, Real.log_exp⟩

end Ising2D
