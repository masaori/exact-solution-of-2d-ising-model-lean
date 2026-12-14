/-
# 固有ベクトル・固有値と 2×2 行列式の具体版

対応する本文の定義: `def_eigenvector`、`def_eigenvalue`、`def_det_two_by_two`。
-/
import Mathlib.LinearAlgebra.Matrix.Determinant.Basic
import Mathlib.Data.Matrix.Mul
import Mathlib.Data.Complex.Basic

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
