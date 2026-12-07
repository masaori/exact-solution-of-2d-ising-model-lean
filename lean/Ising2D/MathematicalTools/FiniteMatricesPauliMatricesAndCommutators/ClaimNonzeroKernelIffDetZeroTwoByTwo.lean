/-
# 固有ベクトル・固有値、2×2 行列の行列式（**具体版**）

対応する人手証明のラベル: `def_eigenvector`, `def_eigenvalue`, `def_det_two_by_two`
（`structured-latex/content/000_calculation_formulae_45_46.ts` の
`finite_matrix_definition_eigenvector`, `finite_matrix_definition_eigenvalue`,
`finite_matrix_definition_determinant_two_by_two`）

## 人手証明との対応

* `def_eigenvector`: `IsEigenvector`。`def_eigenvalue`: `IsEigenvalue`。
* `def_det_two_by_two`: 行列式は mathlib の `Matrix.det`（Leibniz の定義）を `Fin 2` で使う。後段の章の Lean
  （`det_checkPmat` など）が `Matrix.det` で書かれているからである。
  人手の定義 `det B := B_{11}B_{22} - B_{12}B_{21}` との接点は `det_two_by_two_def`（`Matrix.det_fin_two`）の
  1 か所だけで、行列式についてそれ以外の mathlib の定理は使わない。
* 添字: Lean の `Fin 2` の `0, 1` が人手の添字 `1, 2` に当たる（`B 0 1` が人手の `B_{12}`）。
* 人手の `n` 行 `n` 列の行列（添字 `1, …, n`）に対し、`IsEigenvector`・`IsEigenvalue` は行と列の添字を
  有限集合 `ι` で書く。`ι = Fin n` が人手の添字の読み方で、`ι = Conf M`（`2^{M_col}` 個の配位）は
  `V^{(+)}` などの `2^{M_col}` 次の行列を配位で添字付けたものである（`eigenvalues_of_V_plus` の具体版が使う）。
  人手の `n ≥ 1` に対し、`ι` が空でもよい。空なら `v ≠ 0` となる `v` が無いので、どの `λ` も固有値にならないだけである。
* 本文から参照用ノートへ移した `nonzero_kernel_iff_det_zero_two_by_two` の形式化の記録は
  `Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimNonzeroKernelIffDetZeroTwoByTwoUnused.lean` にある。
-/
import Mathlib.LinearAlgebra.Matrix.Determinant.Basic
import Mathlib.Data.Matrix.Mul
import Mathlib.Data.Fin.VecNotation
import Mathlib.Data.Complex.Basic
import Mathlib.Tactic.Ring
import Mathlib.Tactic.FinCases

namespace Ising2D

open Matrix

/-- **`def_eigenvector`**: `v ≠ 0` かつ `Av = λv` のとき、`v` を `A` の `λ` に属する固有ベクトルと呼ぶ。 -/
def IsEigenvector {ι : Type*} [Fintype ι] (A : Matrix ι ι ℂ) (lam : ℂ) (v : ι → ℂ) : Prop :=
  v ≠ 0 ∧ A *ᵥ v = lam • v

/-- **`def_eigenvalue`**: `A` の `λ` に属する固有ベクトルが存在するとき、`λ` を `A` の固有値と呼ぶ。 -/
def IsEigenvalue {ι : Type*} [Fintype ι] (A : Matrix ι ι ℂ) (lam : ℂ) : Prop :=
  ∃ v : ι → ℂ, IsEigenvector A lam v

/-- **`def_det_two_by_two`**: `det B = B_{11}B_{22} - B_{12}B_{21}`。 -/
theorem det_two_by_two_def (B : Matrix (Fin 2) (Fin 2) ℂ) :
    B.det = B 0 0 * B 1 1 - B 0 1 * B 1 0 :=
  Matrix.det_fin_two B

end Ising2D
