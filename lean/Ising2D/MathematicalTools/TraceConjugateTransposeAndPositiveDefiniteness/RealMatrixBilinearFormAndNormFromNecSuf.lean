/-
# 実ベクトルのノルムの二乗とノルム（必要十分版からの導出）

具体版 `RealMatrixBilinearFormAndNorm.lean` の `Ising2D.vecNormSq` と、必要十分版
`Ising2D/NecSuf/RealVectorSquaredNorm.lean` の `NecSuf.vecNormSq'` は、同じ式 `x ⬝ᵥ x` で定義した同じ値である
（対応する人手の項目は無い補助の定義）。具体版の `Ising2D.vecNorm` と必要十分版 `Ising2D/NecSuf/RealVectorNorm.lean` の
`NecSuf.vecNorm'` も、同じ式 `√(x ⬝ᵥ x)` で定義した同じ値である。具体版 `mulVec_dotProduct_selfadjoint`（`RoutesNotAdopted/MinusSector/ClaimRayleighSupSectorDecomposition.lean`）は、
係数を可換半環へ上げた必要十分版 `NecSuf.mulVec_dotProduct_selfadjoint'`（`NecSuf/RayleighSupAndSectorRayleighSup.lean`）の係数を `ℝ` にしたものである。必要十分版の主張（`NecSuf.vecNormSq_absVec` など）から具体版を導くときは、
この一致で具体版の `vecNormSq` へ読み替える。

実行列が定める双線型形式 `matBilin`、行列の冪と線型写像の冪の読み替え `mulVecLin_pow`、必要十分版
（`Ising2D/NecSuf/RayleighMoments.lean`）の `IsPsdPair` / `IsPdPair` を実対称（半）正定値行列から作る
`isPsdPair_of_matrix` / `isPdPair_of_matrix` もここに置く。具体版を必要十分版の特殊化として得る導出だけが使う道具で、
具体版のファイルは使わない（対応する人手の項目は無い）。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.RealMatrixBilinearFormAndNorm
import Ising2D.NecSuf.RealVectorSquaredNorm
import Ising2D.NecSuf.RealVectorNorm
import Ising2D.NecSuf.RayleighSupAndSectorRayleighSup
import Ising2D.NecSuf.RayleighMoments
import Mathlib.LinearAlgebra.Matrix.ToLin

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n]

/-- 具体版の `‖x‖²` は、必要十分版の `‖x‖²` と一致する（同じ式の定義）。 -/
theorem vecNormSq_eq_vecNormSq_necSuf (x : n → ℝ) : vecNormSq x = NecSuf.vecNormSq' x :=
  rfl

/-- 具体版の `‖x‖` は、必要十分版の `‖x‖` と一致する（同じ式の定義）。 -/
theorem vecNorm_eq_vecNorm_necSuf (x : n → ℝ) : vecNorm x = NecSuf.vecNorm' x :=
  rfl

/-- 具体版 `mulVec_dotProduct_selfadjoint` は、必要十分版 `NecSuf.mulVec_dotProduct_selfadjoint'` の係数を `ℝ` にしたもの。 -/
theorem mulVec_dotProduct_selfadjoint_of_necSuf {A : Matrix n n ℝ} (hA : A.IsSymm) (x y : n → ℝ) :
    x ⬝ᵥ A *ᵥ y = (A *ᵥ x) ⬝ᵥ y :=
  NecSuf.mulVec_dotProduct_selfadjoint' hA x y

/-- 対称行列に対する `xᵀ A y = yᵀ A x`。 -/
theorem dotProduct_mulVec_comm {n : Type*} [Fintype n] {A : Matrix n n ℝ} (hA : A.IsSymm) (x y : n → ℝ) :
    x ⬝ᵥ A *ᵥ y = y ⬝ᵥ A *ᵥ x := by
  have hAt : Aᵀ = A := hA.eq
  have hvm : x ᵥ* A = A *ᵥ x := by
    conv_lhs => rw [← hAt]
    exact Matrix.vecMul_transpose A x
  rw [Matrix.dotProduct_mulVec, hvm, dotProduct_comm]

/-! ## 実行列が定める双線型形式 -/

section Bridge

variable [DecidableEq n]

/-- 実行列 `A` が定める双線型形式 `(x, y) ↦ xᵀ A y`。 -/
def matBilin (A : Matrix n n ℝ) : (n → ℝ) →ₗ[ℝ] (n → ℝ) →ₗ[ℝ] ℝ :=
  LinearMap.mk₂ ℝ (fun x y => x ⬝ᵥ A *ᵥ y)
    (fun _ _ _ => by simp [add_dotProduct])
    (fun _ _ _ => by simp [smul_dotProduct])
    (fun _ _ _ => by simp [Matrix.mulVec_add, dotProduct_add])
    (fun _ _ _ => by simp [Matrix.mulVec_smul, dotProduct_smul])

@[simp]
theorem matBilin_apply (A : Matrix n n ℝ) (x y : n → ℝ) :
    matBilin A x y = x ⬝ᵥ A *ᵥ y := rfl

@[simp]
theorem matBilin_one_apply (x y : n → ℝ) :
    matBilin (1 : Matrix n n ℝ) x y = x ⬝ᵥ y := by
  simp [matBilin]

/-! ## 行列の冪と線型写像の冪 -/

/-- `A^k` の定める線型写像は `A` の定める線型写像の `k` 乗。 -/
theorem mulVecLin_pow (A : Matrix n n ℝ) (k : ℕ) :
    (A ^ k).mulVecLin = A.mulVecLin ^ k := by
  induction k with
  | zero => ext x i; simp
  | succ k ih =>
      rw [pow_succ, pow_succ, Matrix.mulVecLin_mul, ih]
      rfl

theorem mulVecLin_pow_apply (A : Matrix n n ℝ) (k : ℕ) (x : n → ℝ) :
    (A.mulVecLin ^ k) x = A ^ k *ᵥ x := by
  rw [← mulVecLin_pow]
  rfl

/-! ## 必要十分版への橋渡し -/

/-- 実対称半正定値行列から必要十分版の `IsPsdPair` を作る。 -/
theorem isPsdPair_of_matrix {A : Matrix n n ℝ} (hA : A.IsSymm)
    (hpsd : ∀ x : n → ℝ, 0 ≤ x ⬝ᵥ A *ᵥ x) :
    NecSuf.IsPsdPair (matBilin (1 : Matrix n n ℝ)) A.mulVecLin where
  ip_symm := by intro u v; simp [dotProduct_comm]
  ip_psd := by
    intro u
    simpa [vecNormSq] using vecNormSq_nonneg u
  W_selfadjoint := by
    intro u v
    simp only [matBilin_one_apply, Matrix.mulVecLin_apply]
    rw [dotProduct_comm (A *ᵥ u) v]
    exact dotProduct_mulVec_comm hA u v
  W_psd := by
    intro u
    simpa using hpsd u

/-- 実対称正定値行列から必要十分版の `IsPdPair` を作る。 -/
theorem isPdPair_of_matrix {A : Matrix n n ℝ} (hA : A.IsSymm)
    (hpd : ∀ x : n → ℝ, x ≠ 0 → 0 < x ⬝ᵥ A *ᵥ x) :
    NecSuf.IsPdPair (matBilin (1 : Matrix n n ℝ)) A.mulVecLin where
  toIsPsdPair := isPsdPair_of_matrix hA (by
    intro x
    rcases eq_or_ne x 0 with rfl | hx
    · simp
    · exact (hpd x hx).le)
  ip_pos := by
    intro u hu
    simpa [vecNormSq] using vecNormSq_pos hu
  W_pos := by
    intro u hu
    simpa using hpd u hu

end Bridge

end Ising2D
