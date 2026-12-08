/-
`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts` の
`def_V1_minus`。行列指数の引数を、本文の `iK₁H₁⁽⁻⁾` と同じ順で置く。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionH1Minus

namespace Ising2D

/-- 本文 `def_V1_minus`: `V₁⁽⁻⁾ := exp(iK₁H₁⁽⁻⁾)`。 -/
noncomputable def V1minus (M : ℕ) (K1 : ℝ) : TensorPow M :=
  matExp ((Complex.I * (K1 : ℂ)) • H1minus M)

/-- 補助の符号一般形と本文の具体形の一致。 -/
theorem V1minus_eq_V1pm (M : ℕ) (K1 : ℝ) :
    V1minus M K1 = V1pm M (K1 : ℂ) 1 := by
  rw [V1minus, V1pm, H1minus_eq_H1]

end Ising2D
