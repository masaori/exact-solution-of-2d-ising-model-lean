/-
# 具体版: `B_1(θ), B_2` の定義（`θ ∈ ℝ` 一般）

対応する人手証明のラベル: **`def_B1_theta_B2`**
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensectorT_007_definition_B1_B2`）

**必要十分版**は `Ising2D/NecSuf/TVAction.lean` の `Ising2D.NecSuf.twoDimConjMat`
（`!![cosh s, β sinhc s; α sinhc s, cosh s]`）。原文の `B_1(θ), B_2` が
その特殊化であることは `Ising2D.B1mat_eq_twoDimConjMat` / `B2mat_eq_twoDimConjMat`
（`EigenvalueProblem/ReductionToATheta/ClaimTActionsOnCheckFromNecSuf.lean`）で証明している。

## 原文の定義と Lean の既存定義

原文は 008 章では `B_1, B_2` を `θ_μ`（`μ ∈ 𝓜`）に限って導入しており、
本章でそれを `θ ∈ ℝ` 一般へ広げ直している。

**Lean 側の既存定義 `Ising2D.B1mat` / `Ising2D.B2mat`
（`Ising2D/MathematicalTools/InvertibleMatricesLinearMapCorrespondenceAndConjugation/DefinitionTgAndTV.lean`）は最初から `θ : ℂ` 一般で定義されているので、
本章の `def_B1_theta_B2` はその `θ = (θ : ℝ) : ℂ` への制限そのものである。**
新しい定義は要らない。`K_1, K_2^*` は原文と同じく実数で、成分は原文の `(cosh K_1)_ℂ`・`(sinh K_1)_ℂ`・
`(cosh 2K_2^*)_ℂ`・`(sinh 2K_2^*)_ℂ`（実数の値の像）である。本ファイルでは `B_1(θ)` の 4 成分を読む式を置く。
`B_2` の成分は `B2mat` の定義の展開で読む。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV

namespace Ising2D

/-! ## `B_1(θ)` の 4 成分（原文の行列そのもの） -/

@[simp] theorem B1mat_zero_zero (K1 : ℝ) (θ : ℂ) : B1mat K1 θ 0 0 = ((Real.cosh K1 : ℝ) : ℂ) := rfl

@[simp] theorem B1mat_zero_one (K1 : ℝ) (θ : ℂ) :
    B1mat K1 θ 0 1 = -Complex.I * Complex.exp (θ * Complex.I) * ((Real.sinh K1 : ℝ) : ℂ) := rfl

@[simp] theorem B1mat_one_zero (K1 : ℝ) (θ : ℂ) :
    B1mat K1 θ 1 0 = Complex.I * Complex.exp (-θ * Complex.I) * ((Real.sinh K1 : ℝ) : ℂ) := rfl

@[simp] theorem B1mat_one_one (K1 : ℝ) (θ : ℂ) : B1mat K1 θ 1 1 = ((Real.cosh K1 : ℝ) : ℂ) := rfl

end Ising2D
