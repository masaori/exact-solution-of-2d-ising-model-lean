/-
# 行列の有限和を左の因子とする積は各項の積の有限和（具体版を必要十分版から導く）

具体版 `ClaimFiniteSumOfMatricesDistributesInLeftFactor.lean` の主張を、必要十分版 `Ising2D/NecSuf/FiniteSumMulMatrix.lean` の
係数 `R := ℂ`、添字 `Fin m`・`Fin n`・`Fin p` の特殊化として得る。人手のラベルは `finite_sum_of_matrices_distributes_in_left_factor`。

`TensorPow M`（添字 `Conf M`）の具体版 `finite_sum_mul_of_matrices_tensorPow`（`ClaimTensorPowFiniteSumOfMatricesDistributes.lean`）も、
同じ必要十分版の添字 `Conf M` の特殊化として得る。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesDistributesInLeftFactor
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.NecSuf.FiniteSumMulMatrix
import Ising2D.Basic

namespace Ising2D

/-- `finite_sum_mul_of_matrices` を `NecSuf.finite_sum_mul_matrix'`（係数 `ℂ`）の特殊化として得る。 -/
theorem finite_sum_mul_of_matrices_of_necSuf {m n p : ℕ} (C : Matrix (Fin n) (Fin p) ℂ) (r : ℕ)
    (X : Fin (r + 1) → Matrix (Fin m) (Fin n) ℂ) : (∑ j, X j) * C = ∑ j, X j * C :=
  NecSuf.finite_sum_mul_matrix' C r X

/-- 具体版 `finite_sum_mul_of_matrices_tensorPow`（`Mat(2^M, ℂ)`）を `NecSuf.finite_sum_mul_matrix'` の添字 `Conf M` の特殊化として得る。 -/
theorem finite_sum_mul_of_matrices_tensorPow_of_necSuf {M : ℕ} (C : TensorPow M) (r : ℕ) (X : Fin (r + 1) → TensorPow M) :
    (∑ j, X j) * C = ∑ j, X j * C :=
  NecSuf.finite_sum_mul_matrix' C r X

end Ising2D
