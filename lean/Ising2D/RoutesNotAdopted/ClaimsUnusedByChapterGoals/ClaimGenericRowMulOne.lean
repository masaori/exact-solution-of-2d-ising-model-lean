/-
# 一般加群の行ベクトルと単位行列の積

本文に要る具体的な行列の式は、`ClaimTVPlusEqTCheckVprimeOnCheckZY.lean` の有限和の証明が担う。
一般加群へ広げた形は最終定理の証明で使われない。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCommutationVPlusCheckPsi

namespace Ising2D

section RowVector
variable {A : Type*} [AddCommMonoid A] [Module ℂ A]

/-- 一般加群の行ベクトルと単位行列の積: `(A_0, B_0) I = (A_0, B_0)`。 -/
theorem rowMul_one (p : A × A) : rowMul p (1 : Matrix (Fin 2) (Fin 2) ℂ) = p := by
  simp [rowMul]

end RowVector

end Ising2D
