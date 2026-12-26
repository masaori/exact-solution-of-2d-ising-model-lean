/-
# 零でない実数のベクトルの各成分をそのノルムで割ると、実数の双線型値はノルムの二乗で割ったものになる

正本: `structured-latex/content/011_max_eigenvalue.ts`

* `maxeig_claim_real_bilinear_value_of_normalized_vector`（ラベル **`real_bilinear_value_of_normalized_vector`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備: `norm_of_normalized_real_vector_is_one` の `‖v‖ ∈ ℝ_{>0}` から `‖v‖ ≠ 0`、`‖v‖^2 = ‖v‖‖v‖`（`square_of_real_number_is_product`）から `‖v‖^2 ≠ 0` | `hN`・`hN2` |
| 準備: `v̂_k = v_k/‖v‖ = (1/‖v‖)v_k` の 2 行 | `hscal` の `calc` の 2 段 |
| 主張の 4 行の鎖 | `real_bilinear_value_of_normalized_vector` の `calc` の 4 段 |

- 人手の `x^⊤Py`（`def_real_bilinear_value`）は Lean の前提つきの `realBilinearValue hd x P y`（前提 `hd` は本文の定義の `n ∈ ℤ_{≥1}`）、`‖·‖` は `vecNorm` である。
- 人手の `‖v‖^2` は `def_power_of_real_number` の冪で、Lean の `vecNorm v ^ 2`（`Monoid.npow`）である。準備の `‖v‖^2 = ‖v‖‖v‖` と 3 段目の書き戻しは
  `square_of_real_number_is_product` で引く（mathlib の `sq` は使わない）。
- 人手は `ℝ^n` の元の実数倍を定めず、`v̂` を成分の等式 `v̂_k = v_k/‖v‖` で与える。Lean も同じく仮定 `hvhat` に置く。
- 人手の「`ℝ` の四則演算」の 3 つ（`a/b = (1/b)a`、`(1/b)(1/b) = 1/(bb)`、`(1/c)a = a/c`）のうち、人手が分母の `≠ 0` を添えて引く
  `a/b = (1/b)a`（`b → ‖v‖ ≠ 0`）と `(1/c)a = a/c`（`c → ‖v‖^2 ≠ 0`）は、`hN`・`hN2` を仮定に取る `div_eq_iff`・`eq_div_iff` と
  `one_div_mul_cancel` で両辺に分母を掛けて確かめる。`(1/b)(1/b) = 1/(bb)` は `real_product_of_inverses_is_inverse_of_product` による。

必要十分版は置かない。主張は `real_bilinear_value_of_scalar_multiple_vector`（必要十分版は
`NecSuf/BilinearValueNonnegativeAndScalarMultiple.lean`）を `c → 1/‖v‖` で 1 回当て、`ℝ` の四則演算で整えることに尽きる。
ノルムであることは効いていない（`v̂` が `v` の実数倍であることと、分母 `‖v‖` が 0 でないことだけを使う）。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfInversesIsInverseOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimNormOfNormalizedRealVectorIsOne
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealBilinearValueWithNonnegativeEntriesAndScalarMultiple

set_option linter.unusedSectionVars false
set_option linter.unusedVariables false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n]

/-- **人手 `real_bilinear_value_of_normalized_vector`**: `v ≠ 0`、すべての `k` で `v̂_k = v_k/‖v‖` なら
`v̂^⊤Pv̂ = (v^⊤Pv)/‖v‖^2`（準備の 2 行と主張の 4 行の鎖と 1 対 1）。 -/
theorem real_bilinear_value_of_normalized_vector (hd : 1 ≤ Fintype.card n) (P : Matrix n n ℝ) (v vhat : n → ℝ)
    (hv0 : v ≠ 0) (hvhat : ∀ k, vhat k = v k / vecNorm v) :
    realBilinearValue hd vhat P vhat = (realBilinearValue hd v P v) / vecNorm v ^ 2 := by
  have hN : vecNorm v ≠ 0 := (vecNorm_pos_of_ne_zero hv0).ne'
  have hN2 : vecNorm v ^ 2 ≠ 0 := by
    rw [square_of_real_number_is_product (vecNorm v)]               -- `‖v‖^2 = ‖v‖‖v‖`（`square_of_real_number_is_product`, `r → ‖v‖`）
    exact (real_product_of_positives_is_positive _ _ (vecNorm_pos_of_ne_zero hv0) (vecNorm_pos_of_ne_zero hv0)).ne'
  have hscal : ∀ k, vhat k = 1 / vecNorm v * v k := fun k =>
    calc vhat k
        = v k / vecNorm v := hvhat k                                -- `v̂` の定義
      _ = 1 / vecNorm v * v k := by
          rw [div_eq_iff hN, mul_comm (1 / vecNorm v) (v k), mul_assoc, one_div_mul_cancel hN, mul_one]
                                                                    -- `ℝ` の四則演算 `a/b = (1/b)a`（`a → v_k`, `b → ‖v‖ ≠ 0`）
  calc realBilinearValue hd vhat P vhat
      = 1 / vecNorm v * (1 / vecNorm v) * (realBilinearValue hd v P v) :=
        real_bilinear_value_of_scalar_multiple_vector hd
          P (1 / vecNorm v) v vhat hscal                            -- `real_bilinear_value_of_scalar_multiple_vector`（`c → 1/‖v‖`, `u → v`, `w → v̂`）
    _ = 1 / (vecNorm v * vecNorm v) * (realBilinearValue hd v P v) := by
        rw [one_div, real_product_of_inverses_is_inverse_of_product _ _ hN hN, one_div]
                                                                    -- `real_product_of_inverses_is_inverse_of_product`（`a, b → ‖v‖`）
    _ = 1 / vecNorm v ^ 2 * (realBilinearValue hd v P v) := by
        rw [← square_of_real_number_is_product (vecNorm v)]         -- `square_of_real_number_is_product`（`r → ‖v‖`）を右辺から左辺へ
    _ = (realBilinearValue hd v P v) / vecNorm v ^ 2 := by
        rw [eq_div_iff hN2, mul_comm (1 / vecNorm v ^ 2) (realBilinearValue hd v P v), mul_assoc, one_div_mul_cancel hN2, mul_one]
                                                                    -- `ℝ` の四則演算 `(1/c)a = a/c`（`a → v^⊤Pv`, `c → ‖v‖^2 ≠ 0`）

end Ising2D
