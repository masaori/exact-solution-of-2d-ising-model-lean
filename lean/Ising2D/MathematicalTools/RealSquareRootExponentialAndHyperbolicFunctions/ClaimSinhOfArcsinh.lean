/-
# `sinh(arcsinh(y)) = y`（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_of_arcsinh`（ラベル `sinh_of_arcsinh`）

人手の準備と三つの鎖（`exp(u) = y+s`、`exp(−u) = s−y`、`sinh(arcsinh(y)) = y`）を、`sinh_of_arcsinh_real` の
三つの `calc` に 1 対 1 で書く。`s := √(y²+1)`、`u := arcsinh(y)` である。
`def_arcsinh` の `arcsinh(y) = log(y+s)` は具体版 `arsinh_eq_log_form`、`def_real_logarithm_positive` の `exp(log w) = w` は
mathlib の `Real.exp_log`、`def_cosh_sinh` の `sinh` の定義の式は mathlib の `Real.sinh_eq` が担う。
`arcsinh_argument_times_conjugate_is_one`・`arcsinh_argument_is_positive` は具体版（`ClaimCoshAdditionAndHalfAngle.lean`）、
`scalar_exp_product`・`scalar_exp_zero` は具体版 `real_scalar_exp_product`・`real_scalar_exp_zero`（`ClaimScalarExpProductAndZero.lean`）で引く。
mathlib の `Real.sinh_arsinh` は使わない。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero

namespace Ising2D

/-- **`sinh_of_arcsinh`**: `y ∈ ℝ` について `sinh(arcsinh(y)) = y`。 -/
theorem sinh_of_arcsinh_real (y : ℝ) : Real.sinh (Real.arsinh y) = y := by
  -- 準備: `s := √(y²+1)`、`u := arcsinh(y)`。`arcsinh_argument_times_conjugate_is_one` より `(y+s)(s−y) = 1`
  set s := Real.sqrt (y ^ 2 + 1) with hs
  set u := Real.arsinh y with hu
  have hconj : (y + s) * (s - y) = 1 := arcsinh_argument_times_conjugate_is_one y
  have hpos : y + s > 0 := arcsinh_argument_is_positive y
  have hexp : Real.exp u = y + s :=
    calc Real.exp u
        = Real.exp (Real.log (y + s)) := by rw [hu, arsinh_eq_log_form]
                                                        -- `u` の置き方（`def_arcsinh`）
      _ = y + s := Real.exp_log hpos                    -- `def_real_logarithm_positive` の `exp(log w) = w`。`y+s > 0` は `arcsinh_argument_is_positive`
  have hexpneg : Real.exp (-u) = s - y :=
    calc Real.exp (-u)
        = Real.exp (-u) * 1 := (mul_one _).symm         -- `1` は `ℝ` の乗法の単位元（`set_and_algebra_notation`）を右辺から左辺へ
      _ = Real.exp (-u) * ((y + s) * (s - y)) := by rw [hconj]
                                                        -- `arcsinh_argument_times_conjugate_is_one`
      _ = (Real.exp (-u) * (y + s)) * (s - y) := (mul_assoc _ _ _).symm
                                                        -- `ℝ` の乗法の結合律
      _ = (Real.exp (-u) * Real.exp u) * (s - y) := by rw [hexp]
                                                        -- `exp(u) = y+s`
      _ = Real.exp ((-u) + u) * (s - y) := by rw [real_scalar_exp_product]
                                                        -- `scalar_exp_product`
      _ = Real.exp 0 * (s - y) := by rw [neg_add_cancel]
                                                        -- `(−u)+u = 0`
      _ = s - y := by rw [real_scalar_exp_zero, one_mul]
                                                        -- `scalar_exp_zero`
  calc Real.sinh (Real.arsinh y)
      = Real.sinh u := rfl                              -- `u` の置き方
    _ = (Real.exp u - Real.exp (-u)) / 2 := Real.sinh_eq u
                                                        -- `sinh` の定義（`def_cosh_sinh`）
    _ = ((y + s) - (s - y)) / 2 := by rw [hexp, hexpneg]
                                                        -- 上の二つの鎖
    _ = (2 * y) / 2 := by ring                          -- `ℝ` の四則
    _ = y := by ring                                    -- 約分

end Ising2D
