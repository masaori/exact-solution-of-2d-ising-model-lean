/-
# 対角行列の指数関数（具体版の主張を必要十分版から導く）

人手のラベルは `exp_of_diagonal_matrix`。具体版は `ClaimExpOfDiagonalMatrix.lean` の `matrixExp_diagonal`、
必要十分版は `Ising2D/NecSuf/ExpDiagonal.lean` の `NecSuf.map_exp_of_continuous`（連続な環準同型は `exp` と可換）である。

具体版と同じ型の主張 `matrixExp_diagonal_of_necSuf` を、必要十分版の 2 つの特殊化から得る。

1. `diagonal` が `exp` と可換であること。必要十分版を連続な環準同型 `Matrix.diagonalRingHom ι ℂ`
   （`ι → ℂ` から `Matrix ι ι ℂ` への対角行列を作る写像）へ特殊化したものである。終域 `Matrix ι ι ℂ` は
   成分ごとの位相（ハウスドルフな位相環）と `ℚ`-代数の構造を持てばよく、ノルムは要らない。
2. 直積 `ι → ℂ` の `exp` が成分ごとであること（`exp_pi_apply_of_necSuf`）。これは必要十分版を
   連続な環準同型 `Pi.evalRingHom`（第 `I` 成分を取る写像）へ特殊化したものである。
-/
import Ising2D.NecSuf.ExpDiagonal
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.SpecialFunctions.Exponential

namespace Ising2D

open NormedSpace

variable {ι : Type*} [Fintype ι]

/-- 有限直積 `ι → ℂ` の指数関数は成分ごと（`Complex.exp`）。`NecSuf.map_exp_of_continuous` の `Pi.evalRingHom` への特殊化。 -/
theorem exp_pi_apply_of_necSuf (d : ι → ℂ) (I : ι) :
    (exp d : ι → ℂ) I = Complex.exp (d I) := by
  rw [Complex.exp_eq_exp_ℂ]
  exact NecSuf.map_exp_of_continuous (Pi.evalRingHom (fun _ : ι => ℂ) I)
    (continuous_apply I) d

/-- 具体版 `matrixExp_diagonal` と同じ主張を、必要十分版の `Matrix.diagonalRingHom` への特殊化と
`exp_pi_apply_of_necSuf` から得る。 -/
theorem matrixExp_diagonal_of_necSuf [DecidableEq ι] (d : ι → ℂ) :
    exp (Matrix.diagonal d) = Matrix.diagonal (fun I => Complex.exp (d I)) := by
  have h1 : exp (Matrix.diagonal d) = Matrix.diagonal (exp d) :=
    (NecSuf.map_exp_of_continuous (Matrix.diagonalRingHom ι ℂ) continuous_id.matrix_diagonal d).symm
  rw [h1]
  congr 1
  funext I
  exact exp_pi_apply_of_necSuf d I

end Ising2D
