/-
# `‖W_ℝx‖ ≤ c(M)‖x‖`（必要十分版からの導出）

具体版: `ClaimOperatorBound.lean` の `Ising2D.rayleigh_bounds_operator_norm`・`Ising2D.rayleigh_bounds_operator_norm_pow`
（人手 `rayleigh_bounds_operator_norm`）。
必要十分版: `Ising2D.NecSuf.IsPsdPair.rayleigh_bounds_operator_norm`・`…_pow`（`Ising2D/NecSuf/RayleighMoments.lean`）。

`rayleigh_bounds_operator_normSq`・`rayleigh_bounds_operator_normSq_pow` は必要十分版を実行列へ特殊化したもの
（内積は `x ⬝ᵥ y`（`matBilin 1`）、作用素は `W` の定める線型写像（`mulVecLin`）で、組は `isPsdPair_of_matrix` が作る）、
`rayleigh_bounds_operator_norm_of_necSuf`・`rayleigh_bounds_operator_norm_pow_of_necSuf` はその平方根を取って具体版と同じ主張を得たもので、
具体版が必要十分版の特殊化として得られることの記録である（具体版の証明にも通しの証明にも使わない）。
-/
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimOperatorBound
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.RealMatrixBilinearFormAndNormFromNecSuf

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n] [Nonempty n]

/-- モーメント `⟪x, W^k x⟫` の行列表示。 -/
theorem matBilin_one_mulVecLin_pow (W : Matrix n n ℝ) (x : n → ℝ) (k : ℕ) :
    matBilin (1 : Matrix n n ℝ) x ((W.mulVecLin ^ k) x) = x ⬝ᵥ W ^ k *ᵥ x := by
  rw [mulVecLin_pow_apply, matBilin_one_apply]

/-- `Ising2D.rayleighSup` を必要十分版の仮定 `∀ u, ⟪u, W u⟫ ≤ c⟪u, u⟫` の形にしたもの（`W` に仮定を置かない）。 -/
theorem necSuf_rayleigh_hyp (hd : 1 ≤ Fintype.card n) {W : Matrix n n ℝ} (u : n → ℝ) :
    matBilin (1 : Matrix n n ℝ) u (W.mulVecLin u)
      ≤ rayleighSup hd W * matBilin (1 : Matrix n n ℝ) u u := by
  simpa [vecNormSq, realBilinearValue] using quad_le_rayleighSup_mul (hd := hd) (W := W) u

/-- `c(M) ≥ 0`（`W` の半正定値性だけを使う）。必要十分版の `0 ≤ c` の仮定へ渡すためのもので、本文の章の具体版は使わない。 -/
theorem rayleighSup_nonneg (hd : 1 ≤ Fintype.card n) {W : Matrix n n ℝ}
    (hpsd : ∀ x : n → ℝ, 0 ≤ x ⬝ᵥ W *ᵥ x) : 0 ≤ rayleighSup hd W := by
  obtain ⟨i⟩ := (inferInstance : Nonempty n)
  exact le_trans (hpsd (Pi.single i 1)) (le_rayleighSup (hd := hd) (W := W) (vecNorm_single i))

/-- **`‖Wx‖² ≤ c(M)²‖x‖²`**（必要十分版の特殊化）。 -/
theorem rayleigh_bounds_operator_normSq (hd : 1 ≤ Fintype.card n) {W : Matrix n n ℝ} (hW : W.IsSymm)
    (hpsd : ∀ x : n → ℝ, 0 ≤ x ⬝ᵥ W *ᵥ x) (x : n → ℝ) :
    vecNormSq (W *ᵥ x) ≤ rayleighSup hd W ^ 2 * vecNormSq x := by
  have hpair := isPsdPair_of_matrix hW hpsd
  have h := hpair.rayleigh_bounds_operator_norm (rayleighSup_nonneg hd hpsd)
    (necSuf_rayleigh_hyp hd (W := W)) x
  simpa [vecNormSq] using h

/-- **`‖W^k x‖² ≤ (c(M)²)^k ‖x‖²`**（必要十分版の反復形の特殊化）。 -/
theorem rayleigh_bounds_operator_normSq_pow (hd : 1 ≤ Fintype.card n) {W : Matrix n n ℝ} (hW : W.IsSymm)
    (hpsd : ∀ x : n → ℝ, 0 ≤ x ⬝ᵥ W *ᵥ x) (k : ℕ) (x : n → ℝ) :
    vecNormSq (W ^ k *ᵥ x) ≤ (rayleighSup hd W ^ 2) ^ k * vecNormSq x := by
  have hpair := isPsdPair_of_matrix hW hpsd
  have h := hpair.rayleigh_bounds_operator_norm_pow (rayleighSup_nonneg hd hpsd)
    (necSuf_rayleigh_hyp hd (W := W)) k x
  rw [mulVecLin_pow_apply] at h
  simpa [vecNormSq] using h

/-- **`‖Wx‖ ≤ c(M)‖x‖` を必要十分版から導いたもの**（`rayleigh_bounds_operator_normSq` の平方根を取る）。
具体版 `rayleigh_bounds_operator_norm` と同じ主張が必要十分版の特殊化として得られることの記録で、通しの証明には使わない。 -/
theorem rayleigh_bounds_operator_norm_of_necSuf {W : Matrix n n ℝ}
    {hn : 1 ≤ Fintype.card n} (hW : RealMatrixIsSymmetric hn W)
    (hpsd : ∀ x : n → ℝ, 0 ≤ realBilinearValue hn x W x) (x : n → ℝ) :
    vecNorm (W *ᵥ x) ≤ rayleighSup hn W * vecNorm x := by
  have hc0 : 0 ≤ rayleighSup hn W := rayleighSup_nonneg hn hpsd
  have h := rayleigh_bounds_operator_normSq hn (Matrix.IsSymm.ext fun i j => hW.entry_symm j i) hpsd x
  calc vecNorm (W *ᵥ x) = Real.sqrt (vecNormSq (W *ᵥ x)) := rfl
    _ ≤ Real.sqrt (rayleighSup hn W ^ 2 * vecNormSq x) := Real.sqrt_le_sqrt h
    _ = rayleighSup hn W * vecNorm x := by
        rw [Real.sqrt_mul (sq_nonneg _), Real.sqrt_sq hc0]
        rfl

/-- **`‖W^k x‖ ≤ c(M)^k ‖x‖` を必要十分版から導いたもの**（`rayleigh_bounds_operator_normSq_pow` の平方根を取る）。通しの証明には使わない。 -/
theorem rayleigh_bounds_operator_norm_pow_of_necSuf {W : Matrix n n ℝ}
    {hn : 1 ≤ Fintype.card n} (hW : RealMatrixIsSymmetric hn W)
    (hpsd : ∀ x : n → ℝ, 0 ≤ realBilinearValue hn x W x) (k : ℕ) (x : n → ℝ) :
    vecNorm (W ^ k *ᵥ x) ≤ rayleighSup hn W ^ k * vecNorm x := by
  have hc0 : 0 ≤ rayleighSup hn W := rayleighSup_nonneg hn hpsd
  have h := rayleigh_bounds_operator_normSq_pow hn (Matrix.IsSymm.ext fun i j => hW.entry_symm j i) hpsd k x
  have hpow : (rayleighSup hn W ^ 2) ^ k = (rayleighSup hn W ^ k) ^ 2 := by
    rw [← pow_mul, ← pow_mul, Nat.mul_comm]
  rw [hpow] at h
  calc vecNorm (W ^ k *ᵥ x) = Real.sqrt (vecNormSq (W ^ k *ᵥ x)) := rfl
    _ ≤ Real.sqrt ((rayleighSup hn W ^ k) ^ 2 * vecNormSq x) := Real.sqrt_le_sqrt h
    _ = rayleighSup hn W ^ k * vecNorm x := by
        rw [Real.sqrt_mul (sq_nonneg _), Real.sqrt_sq (pow_nonneg hc0 k)]
        rfl

end Ising2D
