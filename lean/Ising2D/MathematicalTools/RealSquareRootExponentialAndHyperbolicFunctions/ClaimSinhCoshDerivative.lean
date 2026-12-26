/-
# `sinh' = cosh` と `cosh' = sinh`

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_derivative`（ラベル `sinh_derivative`）
- `critical_claim_cosh_derivative`（ラベル `cosh_derivative`）

**具体版**（人手証明と同じ抽象度＝実数の `exp`・`sinh`・`cosh`）。人手の 9 行の鎖を、`n(x) := −x` と置いて
`sinh = ½(exp − exp∘n)`・`cosh = ½(exp + exp∘n)` を微分する順に `have` で 1 対 1 にたどる。

- `def_cosh_sinh` は Lean で定義し直しておらず、`Real.sinh_eq`・`Real.cosh_eq` が人手の定義の式の役を担う。
- 人手が `remark_real_analysis_facts_R3_R4` から持ち込む微分の公式（`exp' = exp`、恒等関数の導関数 `1`、定数倍・和・合成）は、
  mathlib の `Real.hasDerivAt_exp`・`hasDerivAt_id`・`HasDerivAt.const_mul`・`HasDerivAt.sub`/`add`・`HasDerivAt.comp` で引く。
- mathlib の `Real.hasDerivAt_sinh`・`Real.hasDerivAt_cosh` は使わない。

必要十分版は置かない。証明が使うのは実数の `exp` の微分の公式だけで、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv

namespace Ising2D

/-- 人手 `sinh_derivative`・`cosh_derivative` の証明の `(exp∘n)'(x) = exp(n(x))·n'(x) = exp(−x)·(−1)`（`n(x) := −x`）。
鎖の 4〜7 行目（合成、`exp' = exp`、`n(x) = −x`、`n = (−1)·id` に定数倍と恒等関数の導関数 `1`）に当たる。 -/
theorem hasDerivAt_exp_comp_neg (x : ℝ) :
    HasDerivAt (fun t : ℝ => Real.exp (-t)) (Real.exp (-x) * (-1)) x := by
  -- `n = (−1)·id` に微分の公式の定数倍と恒等関数の導関数 `1`: `n'(x) = −1`
  have hn : HasDerivAt (fun t : ℝ => -t) (-1) x := by
    have h : HasDerivAt (fun t : ℝ => (-1 : ℝ) * t) ((-1 : ℝ) * 1) x := (hasDerivAt_id' x).const_mul (-1 : ℝ)
    rw [mul_one] at h
    rw [show (fun t : ℝ => -t) = fun t : ℝ => (-1 : ℝ) * t from
      funext fun t => (real_minus_one_times_is_negation t).symm]  -- `real_minus_one_times_is_negation`
    exact h
  -- 微分の公式の合成と `exp' = exp`: `(exp∘n)'(x) = exp(n(x))·n'(x) = exp(−x)·(−1)`
  exact (Real.hasDerivAt_exp (-x)).comp x hn

/-- **人手 `sinh_derivative`**: `sinh` は微分可能で `sinh'(x) = cosh x`。人手の 9 行の鎖と 1 対 1。 -/
theorem sinh_derivative (x : ℝ) : HasDerivAt Real.sinh (Real.cosh x) x := by
  -- `sinh = ½(exp − exp∘n)`（`def_cosh_sinh`）
  have hfun : Real.sinh = fun t : ℝ => (1 / 2 : ℝ) * (Real.exp t - Real.exp (-t)) := by
    funext t; rw [Real.sinh_eq]; ring
  -- 微分の公式の定数倍・和（差は `−1` 倍との和）・合成と `exp' = exp`:
  -- `sinh'(x) = ½(exp(x) − exp(−x)·(−1))`
  have h := ((Real.hasDerivAt_exp x).sub (hasDerivAt_exp_comp_neg x)).const_mul (1 / 2 : ℝ)
  -- `ℝ` の四則と `cosh` の定義（`def_cosh_sinh`）: `½(exp(x) − exp(−x)·(−1)) = (exp(x) + exp(−x))/2 = cosh x`
  have hv : (1 / 2 : ℝ) * (Real.exp x - Real.exp (-x) * (-1)) = Real.cosh x := by
    rw [Real.cosh_eq]; ring
  rw [hfun, ← hv]
  exact h

/-- **人手 `cosh_derivative`**: `cosh` は微分可能で `cosh'(x) = sinh x`。人手の 9 行の鎖と 1 対 1。 -/
theorem cosh_derivative (x : ℝ) : HasDerivAt Real.cosh (Real.sinh x) x := by
  -- `cosh = ½(exp + exp∘n)`（`def_cosh_sinh`）
  have hfun : Real.cosh = fun t : ℝ => (1 / 2 : ℝ) * (Real.exp t + Real.exp (-t)) := by
    funext t; rw [Real.cosh_eq]; ring
  -- 微分の公式の定数倍・和・合成と `exp' = exp`: `cosh'(x) = ½(exp(x) + exp(−x)·(−1))`
  have h := ((Real.hasDerivAt_exp x).add (hasDerivAt_exp_comp_neg x)).const_mul (1 / 2 : ℝ)
  -- `ℝ` の四則と `sinh` の定義（`def_cosh_sinh`）: `½(exp(x) + exp(−x)·(−1)) = (exp(x) − exp(−x))/2 = sinh x`
  have hv : (1 / 2 : ℝ) * (Real.exp x + Real.exp (-x) * (-1)) = Real.sinh x := by
    rw [Real.sinh_eq]; ring
  rw [hfun, ← hv]
  exact h

end Ising2D
