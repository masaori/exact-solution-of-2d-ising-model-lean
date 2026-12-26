/-
# 逆双曲線余弦は非負側の双曲線余弦の逆（具体版）

対応する人手証明（正本は `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts`）:

* `transfer_matrix_000h3_claim_arccosh_properties`（ラベル **`arccosh_properties`**）

原文の主張: `y ∈ ℝ`、`y ≥ 1` について (1) `arccosh(y) ≥ 0`、(2) `cosh(arccosh(y)) = y`、
(3) `t ≥ 0`、`cosh t = y` なら `t = arccosh(y)`、(4) `arccosh(1) = 0`。

| 人手の段 | Lean |
| --- | --- |
| 準備の `log 1 = log(exp(0)) = 0` | `arccosh_log_one_eq_zero` |
| (1) の場合分けの 2 本の鎖 | `arccosh_properties_1` |
| (2) の `exp(u) = y + r`・`y² − r² = 1`・`exp(−u) = y − r`・`cosh(arccosh(y)) = y` の鎖 | `arccosh_properties_2` |
| (3) の `sinh t ≥ 0` の場合分け・`(sinh t)² = y² − 1`・`sinh t = r`・`t = arccosh(y)` の鎖 | `arccosh_properties_3` |
| (4) の鎖 | `arccosh_properties_4` |

人手の `arccosh`（`def_arccosh`: `arccosh(y) := log(y + √(y²−1))`）は mathlib の `Real.arcosh` で表す。mathlib の定義は
`Real.arcosh x = log (x + √(x ^ 2 - 1))` で人手の式そのものなので、その一致を、右辺が定まること（`y² − 1 ≥ 0`、`y + √(y²−1) ≥ 1 > 0`）と合わせて
`real_arcosh_eq`（`def_arccosh` の具体版）で述べ、`def_arccosh` を引く段はこれで引く。
人手の `log`（`def_real_logarithm_positive`）は `Real.log` で、その `exp(log z) = z`・`log(exp x) = x` は具体版 `real_exp_log_and_log_exp` で引く。
人手の `cosh`・`sinh`（`def_cosh_sinh`）は `Real.cosh`・`Real.sinh` で、定義の式は具体版 `real_cosh_sinh_eq` で引く。
`√` の値（`definition_of_sqrt_r_positive`）は具体版 `real_sqrt_nonneg_and_sq` で引く。その一意性（`sqrt_nonnegative_existence_uniqueness`）は
具体版 `sqrt_nonnegative_existence_uniqueness` で引く。
mathlib の `Real.arcosh_nonneg`・`Real.cosh_arcosh`・`Real.sqrt_sq` は使わない。
-/
import Mathlib.Analysis.SpecialFunctions.Arcosh
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimRealLogStrictlyIncreasing
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

/-- **`def_arccosh`**: `y ∈ ℝ`、`y ≥ 1` について、右辺が定まること（`y² − 1 ≥ 0`、`y + √(y²−1) ≥ 1 > 0`）と、
mathlib の `Real.arcosh` が人手の定義の式 `arccosh(y) = log(y + √(y²−1))` を満たすこと
（`√` は `definition_of_sqrt_r_positive`、`log` は `def_real_logarithm_positive`）。 -/
theorem real_arcosh_eq {y : ℝ} (hy : 1 ≤ y) :
    y ^ 2 - 1 ≥ 0 ∧ y + √(y ^ 2 - 1) ≥ 1 ∧ y + √(y ^ 2 - 1) > 0 ∧
      Real.arcosh y = Real.log (y + √(y ^ 2 - 1)) := by
  have h1 : y ^ 2 - 1 ≥ 0 := sub_nonneg.mpr (one_le_pow₀ hy)
                                        -- `y ≥ 1 > 0` より `y² ≥ 1`
  have hr : √(y ^ 2 - 1) ≥ 0 := (real_sqrt_nonneg_and_sq (y ^ 2 - 1) h1).1
                                        -- `definition_of_sqrt_r_positive` の `√(y²−1) ≥ 0`
  have h2 : y + √(y ^ 2 - 1) ≥ 1 := by linarith
                                        -- 実数の順序と加法（`y ≥ 1`、`√(y²−1) ≥ 0`）
  exact ⟨h1, h2, lt_of_lt_of_le real_zero_less_than_one h2, rfl⟩
                                        -- `1 > 0` と、mathlib の `Real.arcosh` の定義を開く

/-- **`arccosh_properties` の準備**: `log 1 = log(exp(0)) = 0`。 -/
theorem arccosh_log_one_eq_zero : Real.log 1 = 0 :=
  calc Real.log 1
      = Real.log (Real.exp 0) := by rw [real_scalar_exp_zero]
                                        -- `scalar_exp_zero`
    _ = 0 := real_exp_log_and_log_exp.2 0  -- `def_real_logarithm_positive` の `log(exp x) = x`

/-- **`arccosh_properties` (1)**: `y ≥ 1` なら `arccosh(y) ≥ 0`。 -/
theorem arccosh_properties_1 {y : ℝ} (hy : 1 ≤ y) : Real.arcosh y ≥ 0 := by
  -- 準備: `y + r ≥ 1`（`r := √(y²−1)`。`def_arccosh` の右辺が定まることの段）
  have hyr : y + √(y ^ 2 - 1) ≥ 1 := (real_arcosh_eq hy).2.1
  rcases hyr.lt_or_eq with h | h
  · -- `y + r > 1` の場合
    have : Real.arcosh y > 0 :=
      calc Real.arcosh y
          = Real.log (y + √(y ^ 2 - 1)) := (real_arcosh_eq hy).2.2.2
                                        -- `def_arccosh`
        _ > Real.log 1 := real_log_strictly_increasing real_zero_less_than_one (real_arcosh_eq hy).2.2.1 h
                                        -- `y + r > 1` と `real_log_strictly_increasing`
        _ = 0 := arccosh_log_one_eq_zero
                                        -- 準備の `log 1 = 0`
    exact this.le
  · -- `y + r = 1` の場合
    have : Real.arcosh y = 0 :=
      calc Real.arcosh y
          = Real.log (y + √(y ^ 2 - 1)) := (real_arcosh_eq hy).2.2.2
                                        -- `def_arccosh`
        _ = Real.log 1 := by rw [← h]   -- `y + r = 1`
        _ = 0 := arccosh_log_one_eq_zero
                                        -- 準備の `log 1 = 0`
    exact this.ge

/-- **`arccosh_properties` (2)**: `y ≥ 1` なら `cosh(arccosh(y)) = y`。 -/
theorem arccosh_properties_2 {y : ℝ} (hy : 1 ≤ y) : Real.cosh (Real.arcosh y) = y := by
  set r := √(y ^ 2 - 1) with hrdef
  set u := Real.arcosh y with hudef
  have hr : r ≥ 0 ∧ r ^ 2 = y ^ 2 - 1 := real_sqrt_nonneg_and_sq (y ^ 2 - 1) (real_arcosh_eq hy).1
                                        -- 準備の `r ≥ 0 ∧ r² = y² − 1`（`definition_of_sqrt_r_positive`。`y² − 1 ≥ 0` は `def_arccosh`）
  have hr0 : r ≥ 0 := hr.1
  have hsq : r ^ 2 = y ^ 2 - 1 := hr.2
  have hexpu : Real.exp u = y + r :=
    calc Real.exp u
        = Real.exp (Real.log (y + r)) := congrArg Real.exp (real_arcosh_eq hy).2.2.2
                                        -- `u = log(y + r)`（`def_arccosh`）
      _ = y + r := real_exp_log_and_log_exp.1 (y + r) (real_arcosh_eq hy).2.2.1
                                        -- `def_real_logarithm_positive` の `exp(log z) = z`
  have hdiff : y ^ 2 - r ^ 2 = 1 :=
    calc y ^ 2 - r ^ 2
        = y ^ 2 - (y ^ 2 - 1) := by rw [hsq]
                                        -- `r² = y² − 1`
      _ = 1 := by ring                  -- ℝ の四則
  have hexpneg : Real.exp (-u) = y - r :=
    calc Real.exp (-u)
        = Real.exp (-u) * (y ^ 2 - r ^ 2) := by rw [hdiff, mul_one]
                                        -- `y² − r² = 1`
      _ = Real.exp (-u) * ((y + r) * (y - r)) := by ring
                                        -- 和と差の積
      _ = Real.exp (-u) * (Real.exp u * (y - r)) := by rw [hexpu]
                                        -- `exp(u) = y + r`
      _ = (Real.exp (-u) * Real.exp u) * (y - r) := (mul_assoc _ _ _).symm
                                        -- ℝ の積の結合律
      _ = Real.exp (-u + u) * (y - r) := by rw [real_scalar_exp_product]
                                        -- `scalar_exp_product`
      _ = Real.exp 0 * (y - r) := by rw [neg_add_cancel]
                                        -- `−u + u = 0`
      _ = 1 * (y - r) := by rw [real_scalar_exp_zero]
                                        -- `scalar_exp_zero`
      _ = y - r := one_mul _            -- 1 は ℝ の積の単位元
  calc Real.cosh (Real.arcosh y)
      = Real.cosh u := rfl              -- `u` の定め方
    _ = (Real.exp u + Real.exp (-u)) / 2 := (real_cosh_sinh_eq u).1
                                        -- `def_cosh_sinh`
    _ = ((y + r) + Real.exp (-u)) / 2 := by rw [hexpu]
                                        -- `exp(u) = y + r`
    _ = ((y + r) + (y - r)) / 2 := by rw [hexpneg]
                                        -- `exp(−u) = y − r`
    _ = (2 * y) / 2 := by ring          -- ℝ の加法
    _ = y := by ring                    -- 約分

/-- **`arccosh_properties` (3)**: `y ≥ 1` のとき、`t ≥ 0`、`cosh t = y` なら `t = arccosh(y)`。 -/
theorem arccosh_properties_3 {y t : ℝ} (hy : 1 ≤ y) (ht : 0 ≤ t) (hc : Real.cosh t = y) : t = Real.arcosh y := by
  -- `sinh t ≥ 0`
  have hs : Real.sinh t ≥ 0 := by
    rcases ht.lt_or_eq with h | h
    · -- `t > 0` の場合
      exact (cosh_sinh_basic_properties_3 h).2.le
                                        -- `t > 0` と `cosh_sinh_basic_properties` (3)
    · -- `t = 0` の場合
      rw [← h]
      have : Real.sinh 0 = 0 :=
        calc Real.sinh 0
            = (Real.exp 0 - Real.exp (-0)) / 2 := (real_cosh_sinh_eq 0).2
                                        -- `def_cosh_sinh`
          _ = (Real.exp 0 - Real.exp 0) / 2 := by rw [real_negation_of_zero_is_zero]
                                        -- `real_negation_of_zero_is_zero`
          _ = (1 - 1) / 2 := by rw [real_scalar_exp_zero]
                                        -- `scalar_exp_zero`
          _ = 0 := by norm_num          -- ℝ の四則
      exact this.ge
  have hsq : Real.sinh t ^ 2 = y ^ 2 - 1 :=
    calc Real.sinh t ^ 2
        = Real.cosh t ^ 2 - 1 := by linarith [cosh_sinh_basic_properties_2 t]
                                        -- `cosh_sinh_basic_properties` (2) と移項
      _ = y ^ 2 - 1 := by rw [hc]       -- `cosh t = y`
  have hsr : Real.sinh t = √(y ^ 2 - 1) := by
    have hr := real_sqrt_nonneg_and_sq (y ^ 2 - 1) (real_arcosh_eq hy).1
                                        -- `definition_of_sqrt_r_positive`: `r ≥ 0` と `r² = y² − 1`（`r` の定め方）
    exact (sqrt_nonnegative_existence_uniqueness (y ^ 2 - 1) (real_arcosh_eq hy).1).unique
      ⟨hs, hsq⟩ ⟨hr.1, hr.2⟩
                                        -- `sinh t ≥ 0`、`(sinh t)² = y² − 1` と √ の一意性（`sqrt_nonnegative_existence_uniqueness`）
  calc t
      = Real.log (Real.exp t) := (real_exp_log_and_log_exp.2 t).symm
                                        -- `def_real_logarithm_positive` の `log(exp x) = x`
    _ = Real.log (Real.cosh t + Real.sinh t) := by rw [(cosh_sinh_basic_properties_1 t).2.1.1]
                                        -- `cosh_sinh_basic_properties` (1)
    _ = Real.log (y + Real.sinh t) := by rw [hc]
                                        -- `cosh t = y`
    _ = Real.log (y + √(y ^ 2 - 1)) := by rw [hsr]
                                        -- `sinh t = r`
    _ = Real.arcosh y := (real_arcosh_eq hy).2.2.2.symm  -- `def_arccosh`

/-- **`arccosh_properties` (4)**: `arccosh(1) = 0`。 -/
theorem arccosh_properties_4 : Real.arcosh 1 = 0 :=
  calc Real.arcosh 1
      = Real.log (1 + √((1 : ℝ) ^ 2 - 1)) := (real_arcosh_eq le_rfl).2.2.2
                                        -- `def_arccosh`
    _ = Real.log (1 + √((1 : ℝ) - 1)) := by rw [power_of_real_one_is_one 2]
                                        -- `power_of_real_one_is_one` の `m → 2`
    _ = Real.log (1 + √0) := by rw [sub_self]
                                        -- ℝ で `a − a = 0` の `a → 1`
    _ = Real.log (1 + 0) := by rw [sqrt_of_real_zero_is_zero]
                                        -- `sqrt_of_real_zero_is_zero`
    _ = Real.log 1 := by rw [add_zero]  -- `1 + 0 = 1`
    _ = 0 := arccosh_log_one_eq_zero    -- 準備の `log 1 = 0`

/-- **`arccosh_properties`**: `y ∈ ℝ`、`y ≥ 1` について (1)・(2)・(3)・(4)。 -/
theorem arccosh_properties {y : ℝ} (hy : 1 ≤ y) :
    Real.arcosh y ≥ 0 ∧ Real.cosh (Real.arcosh y) = y ∧
      (∀ t : ℝ, 0 ≤ t → Real.cosh t = y → t = Real.arcosh y) ∧ Real.arcosh 1 = 0 :=
  ⟨arccosh_properties_1 hy, arccosh_properties_2 hy, fun _ ht hc => arccosh_properties_3 hy ht hc,
    arccosh_properties_4⟩

end Ising2D
