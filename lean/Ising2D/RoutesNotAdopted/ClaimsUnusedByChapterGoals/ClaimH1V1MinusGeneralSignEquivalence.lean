/-
負セクターの具体形を符号一般形へ読み替える補助等式。本文の後続証明では使わない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1Minus

namespace Ising2D

/-- 符号一般形との定義上の一致。 -/
theorem H1minus_eq_H1 (M : ℕ) : H1minus M = H1 M 1 := rfl

/-- 補助の符号一般形と本文の具体形の一致。 -/
theorem V1minus_eq_V1pm (M : ℕ) (K1 : ℝ) :
    V1minus M K1 = V1pm M (K1 : ℂ) 1 := by
  rw [V1minus, V1pm, H1minus_eq_H1]

end Ising2D
