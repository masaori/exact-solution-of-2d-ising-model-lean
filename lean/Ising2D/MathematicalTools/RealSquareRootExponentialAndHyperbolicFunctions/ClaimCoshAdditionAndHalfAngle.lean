/-
# `cosh, sinh` の加法定理・半角公式と `arcsinh`

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- 下の (2)〜(5) は旧ラベル `cosh_addition_and_half_angle` の項の番号である。本文ではこのブロックは 1 ブロック 1 主張へ
  分割されて無い（(2) は `cosh_half_angle_formula`・`sinh_double_angle_formula` など）。
- 半角公式 `critical_claim_cosh_half_angle_formula`（ラベル `cosh_half_angle_formula`）は `cosh_eq_one_add_two_sinh_half_sq`。
  人手の 5 行の鎖と 1 対 1 の `calc` である。
- (1) の加法定理は `critical_claim_cosh_addition_formula`（ラベル `cosh_addition_formula`）と
  `critical_claim_sinh_addition_formula`（ラベル `sinh_addition_formula`）。`cosh_add_formula`・`cosh_sub_formula`・
  `sinh_add_formula`・`sinh_sub_formula` の `calc` は、それぞれの複号の人手の鎖と 1 対 1 である。

**具体版**（人手証明と同じ抽象度＝実数の `cosh, sinh, arsinh`）。
必要十分版は `Ising2D/NecSuf/HyperbolicBounds.lean`
（`Ising2D.NecSuf.sinh_le_mul_cosh` ほか）。本文 `sinh_at_least_argument`・`sinh_at_most_argument_times_cosh` の具体版は
`ClaimSinhAtLeastArgument.lean`・`ClaimSinhAtMostArgumentTimesCosh.lean` にあり、このファイルの `self_le_sinh_of_nonneg`・
`sinh_le_mul_cosh_of_nonneg` は `kappa_of_K_basic` の数値の評価だけが使う同じ主張である。
`sinh u = y ⟺ u = arcsinh(y)` の具体版は `ClaimSinhEquationSolvedByArcsinh.lean` にある。
(1) の加法定理 4 本の必要十分版は `Ising2D/NecSuf/SymmetrizedAdditionFormulas.lean`、
具体版をその特殊化として得る導出は `ClaimCoshAdditionAndHalfAngleFromNecSuf.lean`。
倍角公式 `sinh_double_angle_formula`（具体版 `sinh_eq_two_sinh_half_mul_cosh_half`。人手の 4 行と 1 対 1 の `calc`）の必要十分版は
`Ising2D/NecSuf/DoubleAngleFormula.lean`、導出は同じ `ClaimCoshAdditionAndHalfAngleFromNecSuf.lean`。

## mathlib の状況（調査結果）

原文 `arcsinh(y) := log(y + √(y²+1))` は mathlib の `Real.arsinh`（綴りは `arcsinh` ではない）と
**定義が一致する**（`Real.arsinh x = log (x + √(1 + x^2))`）。
定義は自前で置かない。逆関数性（mathlib の `Real.sinh_arsinh`）は使わず、本文 `sinh_of_arcsinh` の具体版
（`ClaimSinhOfArcsinh.lean`）で引く。微分は mathlib の `Real.hasDerivAt_arsinh` を使わず、下の `hasDerivAt_arsinh_form` で引く。
単調性は mathlib の `Real.sinh_lt_sinh` / `Real.sinh_le_sinh` を使わず、人手 `sinh_strictly_increasing` の具体版
（`ClaimSinhStrictlyIncreasing.lean`）で引く。
-/
import Mathlib.Analysis.SpecialFunctions.Arsinh
import Mathlib.Analysis.SpecialFunctions.Log.Deriv
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Series
import Mathlib.Analysis.Calculus.MeanValue
import Mathlib.MeasureTheory.Integral.IntervalIntegral.FundThmCalculus
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfSumIsSumOfNegations
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshIsEven
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhIsOdd
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhStrictlyIncreasing
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

namespace Ising2D

open Real

/-- **人手 `cosh_addition_formula` の複号 `+`**: 人手の 8 行の鎖と 1 対 1 の `calc`。
人手の記号 `E_x, E_{−x}, E_y, E_{−y}` は `Real.exp x` などをそのまま書く。
`def_cosh_sinh` は Lean で定義し直しておらず、`Real.cosh_eq`・`Real.sinh_eq` が人手の定義の式の役を担う。
`scalar_exp_product` は具体版 `real_scalar_exp_product`（`ClaimScalarExpProductAndZero.lean`）で引く。
mathlib の `Real.cosh_add` は使わない。 -/
theorem cosh_add_formula (x y : ℝ) :
    Real.cosh (x + y) = Real.cosh x * Real.cosh y + Real.sinh x * Real.sinh y :=
  calc Real.cosh (x + y)
      = (Real.exp (x + y) + Real.exp (-(x + y))) / 2 := Real.cosh_eq (x + y)
          -- `cosh` の定義（`def_cosh_sinh`）
    _ = (Real.exp (x + y) + Real.exp ((-x) + (-y))) / 2 := by
          rw [real_negation_of_sum_is_sum_of_negations x y]
          -- `real_negation_of_sum_is_sum_of_negations`
    _ = (Real.exp x * Real.exp y + Real.exp (-x) * Real.exp (-y)) / 2 := by
          rw [← real_scalar_exp_product x y, ← real_scalar_exp_product (-x) (-y)]
          -- `exp(s+t) = exp(s)exp(t)` を 2 箇所へ（`scalar_exp_product`）
    _ = (2 * (Real.exp x * Real.exp y) + 2 * (Real.exp (-x) * Real.exp (-y))) / 4 := by ring
          -- 分母と分子に `2` を掛ける
    _ = ((Real.exp x * Real.exp y + Real.exp x * Real.exp (-y)
            + Real.exp (-x) * Real.exp y + Real.exp (-x) * Real.exp (-y))
          + (Real.exp x * Real.exp y - Real.exp x * Real.exp (-y)
            - Real.exp (-x) * Real.exp y + Real.exp (-x) * Real.exp (-y))) / 4 := by ring
          -- `E_x E_{−y}` と `E_{−x} E_y` を足して引く
    _ = ((Real.exp x + Real.exp (-x)) * (Real.exp y + Real.exp (-y))
          + (Real.exp x - Real.exp (-x)) * (Real.exp y - Real.exp (-y))) / 4 := by ring
          -- 分配律
    _ = (Real.exp x + Real.exp (-x)) / 2 * ((Real.exp y + Real.exp (-y)) / 2)
          + (Real.exp x - Real.exp (-x)) / 2 * ((Real.exp y - Real.exp (-y)) / 2) := by ring
          -- 分数の和と積
    _ = Real.cosh x * Real.cosh y + Real.sinh x * Real.sinh y := by
          rw [← Real.cosh_eq x, ← Real.cosh_eq y, ← Real.sinh_eq x, ← Real.sinh_eq y]
          -- `cosh`, `sinh` の定義を 4 箇所へ（`def_cosh_sinh`）

/-- **人手 `cosh_addition_formula` の複号 `−`**: 人手の 6 行の鎖と 1 対 1 の `calc`。
`def_real_difference`（`y − z := y + (−z)`）は Lean で定義し直しておらず、mathlib の `sub_eq_add_neg` が定義の式の役を担う。 -/
theorem cosh_sub_formula (x y : ℝ) :
    Real.cosh (x - y) = Real.cosh x * Real.cosh y - Real.sinh x * Real.sinh y :=
  calc Real.cosh (x - y)
      = Real.cosh (x + (-y)) := by rw [sub_eq_add_neg x y]
          -- `def_real_difference`（`y → x`, `z → y`）
    _ = Real.cosh x * Real.cosh (-y) + Real.sinh x * Real.sinh (-y) := cosh_add_formula x (-y)
          -- 複号が `+` の場合を `−y ∈ ℝ` に当てはめる（`y → −y`）
    _ = Real.cosh x * Real.cosh y + Real.sinh x * Real.sinh (-y) := by rw [cosh_is_even y]
          -- `cosh_is_even`（`x → y`）
    _ = Real.cosh x * Real.cosh y + Real.sinh x * (-Real.sinh y) := by rw [sinh_is_odd y]
          -- `sinh_is_odd`（`x → y`）
    _ = Real.cosh x * Real.cosh y + (-(Real.sinh x * Real.sinh y)) := by
          rw [real_times_negation_is_negation_of_product (Real.sinh x) (Real.sinh y)]
          -- `real_times_negation_is_negation_of_product`（`x → sinh x`, `t → sinh y`）
    _ = Real.cosh x * Real.cosh y - Real.sinh x * Real.sinh y := by
          rw [← sub_eq_add_neg (Real.cosh x * Real.cosh y) (Real.sinh x * Real.sinh y)]
          -- `def_real_difference`（`y → cosh x·cosh y`, `z → sinh x·sinh y`）を右辺から左辺へ

/-- **人手 `sinh_addition_formula` の複号 `+`**: 人手の 8 行の鎖と 1 対 1 の `calc`。
記号と根拠の読み方は `cosh_add_formula` と同じ。mathlib の `Real.sinh_add` は使わない。 -/
theorem sinh_add_formula (x y : ℝ) :
    Real.sinh (x + y) = Real.sinh x * Real.cosh y + Real.cosh x * Real.sinh y :=
  calc Real.sinh (x + y)
      = (Real.exp (x + y) - Real.exp (-(x + y))) / 2 := Real.sinh_eq (x + y)
          -- `sinh` の定義（`def_cosh_sinh`）
    _ = (Real.exp (x + y) - Real.exp ((-x) + (-y))) / 2 := by
          rw [real_negation_of_sum_is_sum_of_negations x y]
          -- `real_negation_of_sum_is_sum_of_negations`
    _ = (Real.exp x * Real.exp y - Real.exp (-x) * Real.exp (-y)) / 2 := by
          rw [← real_scalar_exp_product x y, ← real_scalar_exp_product (-x) (-y)]
          -- `exp(s+t) = exp(s)exp(t)` を 2 箇所へ（`scalar_exp_product`）
    _ = (2 * (Real.exp x * Real.exp y) - 2 * (Real.exp (-x) * Real.exp (-y))) / 4 := by ring
          -- 分母と分子に `2` を掛ける
    _ = ((Real.exp x * Real.exp y + Real.exp x * Real.exp (-y)
            - Real.exp (-x) * Real.exp y - Real.exp (-x) * Real.exp (-y))
          + (Real.exp x * Real.exp y - Real.exp x * Real.exp (-y)
            + Real.exp (-x) * Real.exp y - Real.exp (-x) * Real.exp (-y))) / 4 := by ring
          -- `E_x E_{−y}` と `E_{−x} E_y` を足して引く
    _ = ((Real.exp x - Real.exp (-x)) * (Real.exp y + Real.exp (-y))
          + (Real.exp x + Real.exp (-x)) * (Real.exp y - Real.exp (-y))) / 4 := by ring
          -- 分配律
    _ = (Real.exp x - Real.exp (-x)) / 2 * ((Real.exp y + Real.exp (-y)) / 2)
          + (Real.exp x + Real.exp (-x)) / 2 * ((Real.exp y - Real.exp (-y)) / 2) := by ring
          -- 分数の和と積
    _ = Real.sinh x * Real.cosh y + Real.cosh x * Real.sinh y := by
          rw [← Real.cosh_eq x, ← Real.cosh_eq y, ← Real.sinh_eq x, ← Real.sinh_eq y]
          -- `cosh`, `sinh` の定義を 4 箇所へ（`def_cosh_sinh`）

/-- **人手 `sinh_addition_formula` の複号 `−`**: 人手の 6 行の鎖と 1 対 1 の `calc`。
`def_real_difference`（`y − z := y + (−z)`）は Lean で定義し直しておらず、mathlib の `sub_eq_add_neg` が定義の式の役を担う。 -/
theorem sinh_sub_formula (x y : ℝ) :
    Real.sinh (x - y) = Real.sinh x * Real.cosh y - Real.cosh x * Real.sinh y :=
  calc Real.sinh (x - y)
      = Real.sinh (x + (-y)) := by rw [sub_eq_add_neg x y]
          -- `def_real_difference`（`y → x`, `z → y`）
    _ = Real.sinh x * Real.cosh (-y) + Real.cosh x * Real.sinh (-y) := sinh_add_formula x (-y)
          -- 複号が `+` の場合を `−y ∈ ℝ` に当てはめる（`y → −y`）
    _ = Real.sinh x * Real.cosh y + Real.cosh x * Real.sinh (-y) := by rw [cosh_is_even y]
          -- `cosh_is_even`（`x → y`）
    _ = Real.sinh x * Real.cosh y + Real.cosh x * (-Real.sinh y) := by rw [sinh_is_odd y]
          -- `sinh_is_odd`（`x → y`）
    _ = Real.sinh x * Real.cosh y + (-(Real.cosh x * Real.sinh y)) := by
          rw [real_times_negation_is_negation_of_product (Real.cosh x) (Real.sinh y)]
          -- `real_times_negation_is_negation_of_product`（`x → cosh x`, `t → sinh y`）
    _ = Real.sinh x * Real.cosh y - Real.cosh x * Real.sinh y := by
          rw [← sub_eq_add_neg (Real.sinh x * Real.cosh y) (Real.cosh x * Real.sinh y)]
          -- `def_real_difference`（`y → sinh x·cosh y`, `z → cosh x·sinh y`）を右辺から左辺へ

/-- **人手 `cosh_half_angle_formula`**: `cosh x = 1 + 2 sinh²(x/2)`。人手の 5 行の鎖と 1 対 1 の `calc`。
人手が「(2) を移項」と引く `cosh_sinh_basic_properties` (2) は、その移項した形の具体版 `cosh_sq_eq_one_add_sinh_sq` で引く。
mathlib の `Real.cosh_two_mul`・`Real.cosh_sq` は使わない。 -/
theorem cosh_eq_one_add_two_sinh_half_sq (x : ℝ) :
    Real.cosh x = 1 + 2 * Real.sinh (x / 2) ^ 2 :=
  calc Real.cosh x
      = Real.cosh (x / 2 + x / 2) := by rw [add_halves x]
          -- `x = x/2 + x/2`
    _ = Real.cosh (x / 2) * Real.cosh (x / 2) + Real.sinh (x / 2) * Real.sinh (x / 2) :=
          cosh_add_formula (x / 2) (x / 2)
          -- `cosh_addition_formula` の複号 `+` を `x → x/2`, `y → x/2` で
    _ = Real.cosh (x / 2) ^ 2 + Real.sinh (x / 2) ^ 2 := by rw [← pow_two, ← pow_two]
          -- 二乗の記法
    _ = (1 + Real.sinh (x / 2) ^ 2) + Real.sinh (x / 2) ^ 2 := by
          rw [cosh_sq_eq_one_add_sinh_sq (x / 2)]
          -- `cosh_sinh_basic_properties` (2) を `x/2` で移項
    _ = 1 + 2 * Real.sinh (x / 2) ^ 2 := by ring
          -- 同類項をまとめる

/-- **人手 `sinh_double_angle_formula`**: `sinh x = 2 sinh(x/2) cosh(x/2)`。人手の 4 行の鎖と 1 対 1 の `calc`。
mathlib の `Real.sinh_two_mul` は使わない。
人手の右辺 `2 sinh(x/2) cosh(x/2)` は括弧を書かないが、Lean の `2 * a * b` は `(2 * a) * b` と読まれるので、
最後の行の「同類項をまとめる」（`a b + a b = 2 (a b)`、`two_mul`）の後に、Lean にだけ乗法の結合律（`mul_assoc`）の段がある。 -/
theorem sinh_eq_two_sinh_half_mul_cosh_half (x : ℝ) :
    Real.sinh x = 2 * Real.sinh (x / 2) * Real.cosh (x / 2) :=
  calc Real.sinh x
      = Real.sinh (x / 2 + x / 2) := by rw [add_halves x]
          -- `x = x/2 + x/2`
    _ = Real.sinh (x / 2) * Real.cosh (x / 2) + Real.cosh (x / 2) * Real.sinh (x / 2) :=
          sinh_add_formula (x / 2) (x / 2)
          -- `sinh_addition_formula` の複号 `+` を `x → x/2`, `y → x/2` で
    _ = Real.sinh (x / 2) * Real.cosh (x / 2) + Real.sinh (x / 2) * Real.cosh (x / 2) := by
          rw [mul_comm (Real.cosh (x / 2)) (Real.sinh (x / 2))]
          -- `ℝ` の乗法の交換律
    _ = 2 * Real.sinh (x / 2) * Real.cosh (x / 2) := by
          rw [← two_mul, ← mul_assoc]
          -- 同類項をまとめる（`two_mul`）。続く `mul_assoc` は上の docstring の Lean にだけある段

/-- **人手 `sinh_is_injective`**: `sinh u = sinh v` ならば `u = v`。人手の対偶の 3 行の鎖と 1 対 1。
狭義単調増加は人手 `sinh_strictly_increasing` の具体版（`ClaimSinhStrictlyIncreasing.lean`）で引く。
mathlib の `StrictMono.injective` は使わない。 -/
theorem sinh_injective_real : Function.Injective Real.sinh := by
  intro u v huv
  by_contra hne                                         -- 対偶を示す
  have h1 : u < v ∨ v < u := lt_or_gt_of_ne hne         -- ℝ の順序は全順序
  have h2 : Real.sinh u < Real.sinh v ∨ Real.sinh v < Real.sinh u :=
    h1.imp sinh_strictly_increasing sinh_strictly_increasing
                                                        -- `sinh_strictly_increasing` をそれぞれの場合へ
  have h3 : Real.sinh u ≠ Real.sinh v :=
    h2.elim (fun h => ne_of_lt h) (fun h => (ne_of_lt h).symm)
                                                        -- `a < b` なら `a ≠ b`
  exact h3 huv

/-- 人手証明 (4): `arcsinh(y) = log(y + √(y²+1))` は mathlib の `Real.arsinh` と一致する。 -/
theorem arsinh_eq_log_form (y : ℝ) : Real.arsinh y = Real.log (y + Real.sqrt (y ^ 2 + 1)) := by
  rw [Real.arsinh]
  ring_nf

/-- **人手 `sqrt_of_square_plus_one_is_positive`**: `y ∈ ℝ` について `y²+1 ∈ ℝ_{≥0}` であり `√(y²+1) > 0`。
前半は本文の 1 本目の鎖（`y²+1 ≥ 0+1 = 1 > 0`）、後半は本文の 2 本目の鎖（`s = 0 ⇒ s² = 0 ⇒ y²+1 = 0` が
`y²+1 ≥ 1` に反する）と 1 対 1。`s ≥ 0`・`s² = y²+1` は `definition_of_sqrt_r_positive` の具体版 `real_sqrt_nonneg_and_sq`。 -/
theorem sqrt_of_square_plus_one_is_positive (y : ℝ) :
    y ^ 2 + 1 ≥ 0 ∧ Real.sqrt (y ^ 2 + 1) > 0 := by
  have hy2 : y ^ 2 ≥ 0 := sq_nonneg y                 -- 実数の平方は非負
  have h1 : y ^ 2 + 1 ≥ 1 :=
    calc y ^ 2 + 1 ≥ 0 + 1 := add_le_add_left hy2 1   -- y² ≥ 0 の両辺に 1 を加える
      _ = 1 := zero_add 1                             -- ℝ の四則
  have hnn : y ^ 2 + 1 ≥ 0 := le_trans zero_le_one h1 -- ℝ の順序（1 > 0）
  obtain ⟨hs0, hs2⟩ := real_sqrt_nonneg_and_sq (y ^ 2 + 1) hnn
                                                      -- `definition_of_sqrt_r_positive`: s ≥ 0, s² = y²+1
  have hne : Real.sqrt (y ^ 2 + 1) ≠ 0 := by
    intro hs                                          -- s = 0 と仮定する
    have hsq : Real.sqrt (y ^ 2 + 1) ^ 2 = 0 := by rw [hs]; norm_num  -- 0² = 0
    have : y ^ 2 + 1 = 0 := by rw [← hs2]; exact hsq                   -- s² = y²+1
    linarith                                          -- y²+1 ≥ 1 に反する
  exact ⟨hnn, lt_of_le_of_ne hs0 (Ne.symm hne)⟩       -- s ≥ 0 と s ≠ 0 から s > 0

/-- **人手 `arcsinh_argument_times_conjugate_is_one`**: `(y+√(y²+1))(√(y²+1)−y) = 1`。本文の 4 行の鎖と 1 対 1。
平方根が定まることは主張が引く `sqrt_of_square_plus_one_is_positive`（`y²+1 ≥ 0`）、`s² = y²+1` は
`definition_of_sqrt_r_positive` の具体版 `real_sqrt_nonneg_and_sq`。 -/
theorem arcsinh_argument_times_conjugate_is_one (y : ℝ) :
    (y + Real.sqrt (y ^ 2 + 1)) * (Real.sqrt (y ^ 2 + 1) - y) = 1 := by
  have hs2 : Real.sqrt (y ^ 2 + 1) ^ 2 = y ^ 2 + 1 :=
    (real_sqrt_nonneg_and_sq (y ^ 2 + 1) (sqrt_of_square_plus_one_is_positive y).1).2
  calc (y + Real.sqrt (y ^ 2 + 1)) * (Real.sqrt (y ^ 2 + 1) - y)
      = y * Real.sqrt (y ^ 2 + 1) - y ^ 2 + Real.sqrt (y ^ 2 + 1) ^ 2 - Real.sqrt (y ^ 2 + 1) * y := by
        ring                                          -- 分配律
    _ = Real.sqrt (y ^ 2 + 1) ^ 2 - y ^ 2 := by ring  -- ys = sy と項の並べ替え
    _ = (y ^ 2 + 1) - y ^ 2 := by rw [hs2]            -- s² = y²+1
    _ = 1 := by ring                                  -- ℝ の四則

/-- **人手 `arcsinh_argument_is_positive`**: `y + √(y²+1) > 0`。本文の `p + q > 0` の 4 行の鎖と、
`p ≤ 0` を仮定する背理法の 3 行の含意と 1 対 1（`p := y+s`、`q := s−y`、`s := √(y²+1)`）。 -/
theorem arcsinh_argument_is_positive (y : ℝ) : y + Real.sqrt (y ^ 2 + 1) > 0 := by
  have hpq : (y + Real.sqrt (y ^ 2 + 1)) * (Real.sqrt (y ^ 2 + 1) - y) = 1 :=
    arcsinh_argument_times_conjugate_is_one y         -- `arcsinh_argument_times_conjugate_is_one`: pq = 1
  have hs : Real.sqrt (y ^ 2 + 1) > 0 := (sqrt_of_square_plus_one_is_positive y).2
  have hsum : (y + Real.sqrt (y ^ 2 + 1)) + (Real.sqrt (y ^ 2 + 1) - y) > 0 :=
    calc (y + Real.sqrt (y ^ 2 + 1)) + (Real.sqrt (y ^ 2 + 1) - y)
        = 2 * Real.sqrt (y ^ 2 + 1) := by ring        -- ℝ の四則
      _ > 2 * 0 := by linarith                        -- `sqrt_of_square_plus_one_is_positive` の s > 0 に 2 > 0 を掛ける
      _ = 0 := by ring                                -- ℝ の四則
  by_contra hp
  have hp0 : y + Real.sqrt (y ^ 2 + 1) ≤ 0 := not_lt.1 hp  -- p ≤ 0 と仮定する
  have hpneg : y + Real.sqrt (y ^ 2 + 1) < 0 := by     -- p = 0 なら pq = 0 ≠ 1
    refine lt_of_le_of_ne hp0 (fun h => ?_)
    rw [h, zero_mul] at hpq
    exact zero_ne_one hpq
  have hqneg : Real.sqrt (y ^ 2 + 1) - y < 0 := by     -- q ≥ 0 なら pq ≤ 0 < 1
    by_contra hq
    have hq0 : Real.sqrt (y ^ 2 + 1) - y ≥ 0 := not_lt.1 hq
    have : (y + Real.sqrt (y ^ 2 + 1)) * (Real.sqrt (y ^ 2 + 1) - y) ≤ 0 :=
      mul_nonpos_of_nonpos_of_nonneg hpneg.le hq0
    linarith
  linarith                                            -- 負の実数の和は負で、p + q > 0 に反する

/-- **人手 `arcsinh_derivative`**: `arcsinh'(y) = 1/√(y²+1)`。本文の `r'`・`s'`・`arcsinh'` の三つの鎖と 1 対 1
（`r(y) := y²+1`、`s(y) := √(r(y))`、`p(y) := y + s(y)`、`arcsinh = log ∘ p`）。
`arcsinh = log ∘ p` は `def_arcsinh` の具体版 `arsinh_eq_log_form`、値が正であることは
`sqrt_of_square_plus_one_is_positive`・`arcsinh_argument_is_positive`。微分の公式（`remark_real_analysis_facts_R3_R4`）は
mathlib の `HasDerivAt.mul`・`HasDerivAt.add_const`・`HasDerivAt.sqrt`・`HasDerivAt.add`・`HasDerivAt.log` で受ける。
mathlib の `Real.hasDerivAt_arsinh` は使わない。 -/
theorem hasDerivAt_arsinh_form (y : ℝ) :
    HasDerivAt Real.arsinh (1 / Real.sqrt (y ^ 2 + 1)) y := by
  have hs : Real.sqrt (y ^ 2 + 1) > 0 := (sqrt_of_square_plus_one_is_positive y).2
  have hp : y + Real.sqrt (y ^ 2 + 1) > 0 := arcsinh_argument_is_positive y
  -- r' の鎖: r = id·id + 1 に微分の公式の和・積と恒等関数の導関数 1、1·y + y·1 = 2y
  have hr0 : HasDerivAt (fun x : ℝ => x * x + 1) (1 * y + y * 1) y :=
    ((hasDerivAt_id' y).mul (hasDerivAt_id' y)).add_const 1
  have hr : HasDerivAt (fun x : ℝ => x ^ 2 + 1) (2 * y) y := by
    have e : (fun x : ℝ => x ^ 2 + 1) = (fun x : ℝ => x * x + 1) := by funext x; ring
    rw [e, show 2 * y = 1 * y + y * 1 by ring]
    exact hr0
  -- s' の鎖: 微分の公式の合成と平方根（r(y) = s(y)² ≠ 0）で (1/(2√r(y)))·r'(y) = 2y/(2√(y²+1))
  have hr_ne : y ^ 2 + 1 ≠ 0 := by
    rw [← Real.sq_sqrt (sqrt_of_square_plus_one_is_positive y).1]
    exact pow_ne_zero 2 (ne_of_gt hs)
  have hsd0 : HasDerivAt (fun x : ℝ => Real.sqrt (x ^ 2 + 1)) (2 * y / (2 * Real.sqrt (y ^ 2 + 1))) y :=
    hr.sqrt hr_ne
  have hsd : HasDerivAt (fun x : ℝ => Real.sqrt (x ^ 2 + 1)) (y / Real.sqrt (y ^ 2 + 1)) y := by
    rw [← mul_div_mul_left y (Real.sqrt (y ^ 2 + 1)) (two_ne_zero' ℝ)]   -- s' の鎖の最後: 2 で約分
    exact hsd0
  -- arcsinh' の鎖: p = id + s に微分の公式の和、log ∘ p に合成と log'(w) = 1/w（p(y) > 0）
  have hpd : HasDerivAt (fun x : ℝ => x + Real.sqrt (x ^ 2 + 1))
      (1 + y / Real.sqrt (y ^ 2 + 1)) y := (hasDerivAt_id' y).add hsd
  have hl : HasDerivAt (fun x : ℝ => Real.log (x + Real.sqrt (x ^ 2 + 1)))
      ((1 + y / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))) y :=
    hpd.log (ne_of_gt hp)
  have e : Real.arsinh = fun x : ℝ => Real.log (x + Real.sqrt (x ^ 2 + 1)) :=
    funext arsinh_eq_log_form                         -- `def_arcsinh`: arcsinh = log ∘ p
  have hval : (1 + y / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))
      = 1 / Real.sqrt (y ^ 2 + 1) :=
    calc (1 + y / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))
        = ((Real.sqrt (y ^ 2 + 1) + y) / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1)) := by
          rw [one_add_div (ne_of_gt hs)]               -- 通分（s(y) > 0）
      _ = ((y + Real.sqrt (y ^ 2 + 1)) / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1)) := by
          rw [add_comm (Real.sqrt (y ^ 2 + 1)) y]
      _ = ((y + Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))) / Real.sqrt (y ^ 2 + 1) :=
          div_right_comm _ _ _
      _ = 1 / Real.sqrt (y ^ 2 + 1) := by
          rw [div_self (ne_of_gt hp)]                 -- 約分（p(y) > 0）
  rw [e, ← hval]
  exact hl

/-- `t ≤ sinh t`（`t ≥ 0`）。本文 `kappa_of_K_basic` が証明せずに持ち込む `sinh 0.1`・`sinh 0.2` の数値の評価
（`ClaimKappaOfKBasic.lean` の `cosh_02_bounds`・`sinh_02_bounds`）だけが使う。本文の主張 `sinh_at_least_argument` の具体版は
`ClaimSinhAtLeastArgument.lean` にあり、`kappa_of_K_basic` はそれを引かないので、ここでは使わない。 -/
theorem self_le_sinh_of_nonneg {t : ℝ} (ht : 0 ≤ t) : t ≤ Real.sinh t :=
  Real.self_le_sinh_iff.2 ht

/-- `sinh t ≤ t cosh t`（`t ≥ 0`）。本文 `kappa_of_K_basic` が証明せずに持ち込む `sinh 0.1`・`sinh 0.2` の数値の評価
（`ClaimKappaOfKBasic.lean` の `cosh_02_bounds`・`sinh_02_bounds`）だけが使う。本文の主張 `sinh_at_most_argument_times_cosh` の
具体版は `ClaimSinhAtMostArgumentTimesCosh.lean` にあり、`kappa_of_K_basic` は本文の `sinh_zero` 以外のその根拠を引かないので、
ここでは `sinh_zero`・`sinh_derivative`・`cosh_monotone_on_nonnegative` を mathlib の `Real.sinh_zero`・`Real.hasDerivAt_sinh`・
`Real.cosh_le_cosh` で受ける。 -/
theorem sinh_le_mul_cosh_of_nonneg {t : ℝ} (ht : 0 ≤ t) : Real.sinh t ≤ t * Real.cosh t := by
  rcases ht.eq_or_lt with h0 | hpos
  · -- `t = 0`: `sinh_zero` より `sinh t = 0 = t cosh t`（`0 · cosh 0 = 0` は本文が書いていない段）
    rw [← h0, Real.sinh_zero, zero_mul]
  · have hcont : Continuous Real.cosh := Real.continuous_cosh
    calc Real.sinh t
        = Real.sinh t - 0 := (sub_zero (Real.sinh t)).symm  -- real_minus_zero_is_self（a → sinh t）を右辺から左辺へ
      _ = Real.sinh t - Real.sinh 0 := by rw [Real.sinh_zero]  -- sinh_zero
      _ = ∫ u in (0:ℝ)..t, Real.cosh u :=  -- (R4) を F = sinh に。sinh_derivative
          (intervalIntegral.integral_eq_sub_of_hasDerivAt (fun u _ => Real.hasDerivAt_sinh u)
            (hcont.intervalIntegrable _ _)).symm
      _ ≤ ∫ _u in (0:ℝ)..t, Real.cosh t :=  -- (R3) の単調性と、u ∈ [0,t] で cosh u ≤ cosh t（cosh_monotone_on_nonnegative）
          intervalIntegral.integral_mono_on hpos.le (hcont.intervalIntegrable _ _) intervalIntegrable_const
            (fun u hu => Real.cosh_le_cosh.2 (by
              -- |u| ≤ |t| へ読み替える段（0 ≤ u, 0 ≤ t で絶対値を外す）は本文に無い Lean だけの段
              rw [abs_of_nonneg hu.1, abs_of_nonneg hpos.le]
              exact hu.2))
      _ = t * Real.cosh t - 0 * Real.cosh t :=  -- (R4) を F(u) = u cosh t に。微分の公式で F' = cosh t
          intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun u => u * Real.cosh t)
            (fun u _ => by simpa using (hasDerivAt_id u).mul_const (Real.cosh t)) intervalIntegrable_const
      _ = t * Real.cosh t - 0 := by rw [zero_mul]  -- real_zero_times_is_zero（x → cosh t）
      _ = t * Real.cosh t := sub_zero (t * Real.cosh t)  -- real_minus_zero_is_self（a → t cosh t）

end Ising2D
