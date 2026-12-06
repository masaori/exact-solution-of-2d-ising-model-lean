/-
# `T_B(exp(X)) = exp(T_B(X))` を必要十分版の特殊化として導く

正本: `structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`
（ラベル **`conjugation_commutes_with_matrix_exp`**）

人手と 1 対 1 に対応する具体版は `ClaimConjugationCommutesWithMatrixExp.lean` の
`conj_pow_tensorPow_unit`・`conj_matExpSeriesPartialSum`・`conjugation_commutes_with_matrix_exp_tensorPow` であり、
`ClaimSignFlipConjugation.lean` の `Uflip_conj_matExp` はその `B → U` である。
ここでは同じ主張を、必要十分版 `NecSuf/ConjugationOfExpSeries.lean` を
`𝔸 = Mat(2^{M_col}, ℂ)`、`u = B`、`v = B^{-1}`、係数 `c_k = (k!)^{-1} ∈ ℂ` に特殊化して導く。
部分和の極限は人手 `def_exp`（`matExp_hasSum`）から、`X ↦ BXB^{-1}` の連続性は
行列の積の連続性から与える（具体版はこれをノルム評価 `‖B(X-W)B^{-1}‖ ≤ ‖B‖‖B^{-1}‖‖X-W‖` から出す）。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimSignFlipConjugation
import Ising2D.NecSuf.ConjugationOfExpSeries

namespace Ising2D

variable {M : ℕ}

/-- 具体版 `conj_pow_tensorPow_unit` の必要十分版 `NecSuf.conj_pow_of_inv` からの導出。 -/
theorem conj_pow_tensorPow_unit_of_necSuf (B : (TensorPow M)ˣ) (X : TensorPow M) (p : ℕ) :
    Conjugation.T B (X ^ p) = (Conjugation.T B X) ^ p :=
  NecSuf.conj_pow_of_inv B.mul_inv B.inv_mul X p

/-- 具体版 `conj_matExpSeriesPartialSum` の必要十分版 `NecSuf.conj_partialSum_of_inv` からの導出。 -/
theorem conj_matExpSeriesPartialSum_of_necSuf (B : (TensorPow M)ˣ) (X : TensorPow M) (N : ℕ) :
    Conjugation.T B (matExpSeriesPartialSum X N) = matExpSeriesPartialSum (Conjugation.T B X) N :=
  NecSuf.conj_partialSum_of_inv B.mul_inv B.inv_mul (fun k => ((k.factorial : ℂ))⁻¹) X (N + 1)

/-- 具体版 `conjugation_commutes_with_matrix_exp_tensorPow` の必要十分版 `NecSuf.conj_series_limit_of_inv` からの導出。 -/
theorem conjugation_commutes_with_matrix_exp_tensorPow_of_necSuf (B : (TensorPow M)ˣ) (X : TensorPow M) :
    Conjugation.T B (matExp X) = matExp (Conjugation.T B X) :=
  NecSuf.conj_series_limit_of_inv B.mul_inv B.inv_mul (fun k => ((k.factorial : ℂ))⁻¹)
    X (matExp X) (matExp (Conjugation.T B X))
    ((continuous_const.mul continuous_id).mul continuous_const).continuousAt
    (matExp_hasSum X).tendsto_sum_nat
    (matExp_hasSum (Conjugation.T B X)).tendsto_sum_nat

end Ising2D
