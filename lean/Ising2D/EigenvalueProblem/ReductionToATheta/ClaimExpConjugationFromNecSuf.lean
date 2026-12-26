/-
# 導出: `exp(X) A exp(-X)` の級数展開（`Mat(2,ℂ)^{⊗M}` 上）を必要十分版の特殊化として得る

対応する人手証明のラベル: **`<exp_X_Y_exp_-X>`**
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`TV1_hatZ_hatY_006_claim_exp_conjugation`）。

具体版は `ClaimExpConjugation.lean`（本文 `<matrix_exp_conjugation>` の段どおりに示した等式の両端
`Ising2D.matExp_conj_eq_adSeriesSum`）。必要十分版は `Ising2D/NecSuf/ExpConjugation.lean`。
本ファイルは、具体版の主張が必要十分版 `NecSuf.hasSum_exp_conj` の特殊化としても得られることを述べる
（級数の和 `HasSum` の形 `hasSum_matExp_conj_of_necSuf` と、等式の形 `matExp_conj_eq_adSeriesSum_of_necSuf`）。

## 2 次元不変部分空間での閉じた形

`ad X` が `z, y` の張る部分空間を保つとき、すなわち
`[X, z] = α y`, `[X, y] = β z` のとき、`s^2 = α β` を満たす `s ∈ ℂ` に対し

  `exp(X) z exp(-X) = cosh(s) z + α sinhc(s) y`
  `exp(X) y exp(-X) = cosh(s) y + β sinhc(s) z`

（`Ising2D.matExp_conj_two_dim_z_of_necSuf` / `..._y_of_necSuf`）。ここで
`sinhc(s) = sinh(s)/s`（`s = 0` では `1`、`Ising2D.NecSuf.sinhc`）である。
本文はこの形を使わない。本文の `extract_taylor_coefficient_of_check_Z_Y` の具体版は
`ClaimExtractTaylor.lean` が部分和と極限で示している。
-/
import Ising2D.NecSuf.ExpConjugation
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpConjugation

namespace Ising2D

open NormedSpace Nat

-- mathlib の `Matrix.exp_add_of_commute` 等と同じ事情。`l^∞` 作用素ノルムの
-- 加法・位相の instance は既定の `Matrix` のものと定義的に等しいが、その照合には
-- instance-reducible な定義を展開させる必要がある。
set_option backward.isDefEq.respectTransparency false

variable {M : ℕ}

open scoped Matrix.Norms.Operator in
/-- 具体版の `adPow` は必要十分版の `adCLM` の冪と一致する。 -/
theorem adPow_eq_adCLM_of_necSuf (X : TensorPow M) :
    ∀ (n : ℕ) (A : TensorPow M), adPow X n A = (NecSuf.adCLM X ^ n) A
  | 0, A => by simp
  | n + 1, A => by
      rw [adPow_succ, adPow_eq_adCLM_of_necSuf X n, pow_succ,
        ← ((Commute.refl (NecSuf.adCLM X)).pow_right n).eq]
      rfl

open scoped Matrix.Norms.Operator in
private theorem hasSum_matExp_conj_aux_of_necSuf (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A)
      (NormedSpace.exp X * A * NormedSpace.exp (-X)) := by
  simpa only [adPow_eq_adCLM_of_necSuf] using NecSuf.hasSum_exp_conj X A

/-- 級数 `Σ_n (1/n!) ad_X^n(A)` の和が `exp(X) A exp(-X)` であることを、必要十分版 `NecSuf.hasSum_exp_conj` の特殊化として得る。 -/
theorem hasSum_matExp_conj_of_necSuf (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) (matExp X * A * matExp (-X)) :=
  hasSum_matExp_conj_aux_of_necSuf X A

/-- 具体版 `Ising2D.matExp_conj_eq_adSeriesSum` と同じ主張を、必要十分版 `NecSuf.hasSum_exp_conj` の特殊化として得る。 -/
theorem matExp_conj_eq_adSeriesSum_of_necSuf (X A : TensorPow M) :
    matExp X * A * matExp (-X) = adSeriesSum X A := by
  have h := (Filter.tendsto_add_atTop_iff_nat 1).2 (hasSum_matExp_conj_of_necSuf X A).tendsto_sum_nat
  exact h.limUnder_eq.symm

/-! ## 2 次元不変部分空間での閉じた形 -/

open scoped Matrix.Norms.Operator in
private theorem matExp_conj_two_dim_z_aux_of_necSuf {X z y : TensorPow M} {α β s : ℂ}
    (hz : X * z - z * X = α • y) (hy : X * y - y * X = β • z) (hs : s ^ 2 = α * β) :
    NormedSpace.exp X * z * NormedSpace.exp (-X)
      = Complex.cosh s • z + (α * NecSuf.sinhc s) • y :=
  NecSuf.exp_conj_two_dim_z (y := y) hz hy hs

open scoped Matrix.Norms.Operator in
private theorem matExp_conj_two_dim_y_aux_of_necSuf {X z y : TensorPow M} {α β s : ℂ}
    (hz : X * z - z * X = α • y) (hy : X * y - y * X = β • z) (hs : s ^ 2 = α * β) :
    NormedSpace.exp X * y * NormedSpace.exp (-X)
      = Complex.cosh s • y + (β * NecSuf.sinhc s) • z :=
  NecSuf.exp_conj_two_dim_y (z := z) hz hy hs

/-- `[X, z] = α y`, `[X, y] = β z` かつ `s^2 = αβ` のとき
`exp(X) z exp(-X) = cosh(s) z + α sinhc(s) y`（必要十分版 `NecSuf.exp_conj_two_dim_z` の特殊化）。
`s = 0` の場合も含めて成り立つ（`Ising2D.NecSuf.sinhc` は `s = 0` で `1`）。 -/
theorem matExp_conj_two_dim_z_of_necSuf {X z y : TensorPow M} {α β s : ℂ}
    (hz : X * z - z * X = α • y) (hy : X * y - y * X = β • z) (hs : s ^ 2 = α * β) :
    matExp X * z * matExp (-X) = Complex.cosh s • z + (α * NecSuf.sinhc s) • y :=
  matExp_conj_two_dim_z_aux_of_necSuf hz hy hs

/-- 同上（`y` 始点）: `exp(X) y exp(-X) = cosh(s) y + β sinhc(s) z`。 -/
theorem matExp_conj_two_dim_y_of_necSuf {X z y : TensorPow M} {α β s : ℂ}
    (hz : X * z - z * X = α • y) (hy : X * y - y * X = β • z) (hs : s ^ 2 = α * β) :
    matExp X * y * matExp (-X) = Complex.cosh s • y + (β * NecSuf.sinhc s) • z :=
  matExp_conj_two_dim_y_aux_of_necSuf hz hy hs

end Ising2D
