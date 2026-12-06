/-
# `√(y²+1) > 0`・`(y+√(y²+1))(√(y²+1)−y) = 1`・`y+√(y²+1) > 0`・`2y ≤ y+√(y²+1) ≤ 2y+1/(2y)`・`arcsinh'(y) = 1/√(y²+1)`（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sqrt_of_square_plus_one_is_positive`（ラベル `sqrt_of_square_plus_one_is_positive`）
- `critical_claim_arcsinh_argument_times_conjugate_is_one`（ラベル `arcsinh_argument_times_conjugate_is_one`）
- `critical_claim_arcsinh_argument_is_positive`（ラベル `arcsinh_argument_is_positive`）
- `critical_claim_arcsinh_argument_two_sided_bounds`（ラベル `arcsinh_argument_two_sided_bounds`）
- `critical_claim_arcsinh_derivative`（ラベル `arcsinh_derivative`）

人手の平方根 `definition_of_sqrt_r_positive` は Lean の `Real.sqrt` で、その二つの性質（`√x ≥ 0`・`(√x)² = x`）は
具体版 `real_sqrt_nonneg_and_sq` で引く。人手の `arcsinh`（`def_arcsinh`）は `Real.arsinh` で、`arcsinh(y) = log(y+√(y²+1))` は
`arsinh_eq_log_form` で引く。微分の公式（`remark_real_analysis_facts_R3_R4`）は mathlib の `HasDerivAt` の和・積・定数・合成・
平方根・対数の補題（`HasDerivAt.add`・`HasDerivAt.mul`・`HasDerivAt.add_const`・`HasDerivAt.sqrt`・`HasDerivAt.log`）で受ける。

必要十分版は置かない: どの主張も `ℝ` の順序と平方根・対数・微分の性質だけを使い、取り除ける構造が無い。
-/
import Mathlib.Analysis.SpecialFunctions.Sqrt
import Mathlib.Analysis.SpecialFunctions.Log.Deriv
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle

namespace Ising2D

/-- **人手 `sqrt_of_square_plus_one_is_positive`**: `y ∈ ℝ` について `y²+1 ≥ 0` であり、`√(y²+1) > 0`。
人手の `y²+1 ≥ 0+1 = 1 > 0` の鎖と、`s = 0` を仮定して `y²+1 = 0` を導く背理法と 1 対 1。 -/
theorem sqrt_of_square_plus_one_is_positive (y : ℝ) :
    y ^ 2 + 1 ≥ 0 ∧ Real.sqrt (y ^ 2 + 1) > 0 := by
  have hy2 : y ^ 2 ≥ 0 := sq_nonneg y                   -- 実数の平方は非負
  have h1 : y ^ 2 + 1 ≥ 1 :=
    calc y ^ 2 + 1
        ≥ 0 + 1 := add_le_add_left hy2 1               -- `y² ≥ 0` の両辺に `1` を加える
      _ = 1 := zero_add 1                              -- ℝ の四則
  have hpos : y ^ 2 + 1 > 0 := lt_of_lt_of_le one_pos h1
                                                        -- ℝ の順序
  have hnn : y ^ 2 + 1 ≥ 0 := le_of_lt hpos
  -- `s := √(y²+1)` について `s ≥ 0` かつ `s² = y²+1`（`definition_of_sqrt_r_positive`）
  obtain ⟨hs0, hs2⟩ := real_sqrt_nonneg_and_sq (y ^ 2 + 1) hnn
  -- `s = 0` と仮定すると `s² = 0`、`y²+1 = 0` となり `y²+1 ≥ 1` に反する
  have hne : Real.sqrt (y ^ 2 + 1) ≠ 0 := by
    intro h0
    have hsq0 : Real.sqrt (y ^ 2 + 1) ^ 2 = 0 := by
      rw [h0]; norm_num                                 -- `0² = 0`
    have hz : y ^ 2 + 1 = 0 := hs2 ▸ hsq0               -- `s² = y²+1`
    linarith                                            -- `y²+1 ≥ 1` に反する
  exact ⟨hnn, lt_of_le_of_ne hs0 (Ne.symm hne)⟩         -- `s ≥ 0` と `s ≠ 0` から `s > 0`

/-- **人手 `arcsinh_argument_times_conjugate_is_one`**: `y ∈ ℝ` について `(y+√(y²+1))(√(y²+1)−y) = 1`。
平方根が定まること（`y²+1 ≥ 0`）は主張どおり `sqrt_of_square_plus_one_is_positive` で引き、人手の 4 行の鎖と 1 対 1 の `calc`。 -/
theorem arcsinh_argument_times_conjugate_is_one (y : ℝ) :
    (y + Real.sqrt (y ^ 2 + 1)) * (Real.sqrt (y ^ 2 + 1) - y) = 1 := by
  set s := Real.sqrt (y ^ 2 + 1) with hs_def
  have hsq : s ^ 2 = y ^ 2 + 1 :=
    (real_sqrt_nonneg_and_sq _ (sqrt_of_square_plus_one_is_positive y).1).2
                                                        -- `definition_of_sqrt_r_positive` の `s² = y²+1`
  calc (y + s) * (s - y)
      = y * s - y ^ 2 + s ^ 2 - s * y := by ring       -- 分配律
    _ = s ^ 2 - y ^ 2 := by ring                        -- `ys = sy` と項の並べ替え
    _ = (y ^ 2 + 1) - y ^ 2 := by rw [hsq]              -- `s² = y²+1`
    _ = 1 := by ring                                    -- ℝ の四則

/-- **人手 `arcsinh_argument_is_positive`**: `y ∈ ℝ` について `y + √(y²+1) > 0`。
人手の `p := y+s`, `q := s−y` の `p + q > 0` の 4 行の鎖と、`p ≤ 0` を仮定する背理法の 3 行の含意と 1 対 1。 -/
theorem arcsinh_argument_is_positive (y : ℝ) : y + Real.sqrt (y ^ 2 + 1) > 0 := by
  set s := Real.sqrt (y ^ 2 + 1) with hs_def
  have hconj : (y + s) * (s - y) = 1 := arcsinh_argument_times_conjugate_is_one y
                                                        -- `arcsinh_argument_times_conjugate_is_one` の `pq = 1`
  have hspos : s > 0 := (sqrt_of_square_plus_one_is_positive y).2
  have hpq : (y + s) + (s - y) > 0 :=
    calc (y + s) + (s - y)
        = (y + s) + (s - y) := rfl                      -- `p`, `q` の置き方
      _ = 2 * s := by ring                              -- ℝ の四則
      _ > 2 * 0 := by linarith                          -- `sqrt_of_square_plus_one_is_positive` の `s > 0` の両辺に `2 > 0` を掛ける
      _ = 0 := by ring                                  -- ℝ の四則
  by_contra hp
  -- `p ≤ 0 ∧ pq = 1 ⟹ p < 0`（`p = 0` なら `pq = 0 ≠ 1`）
  have hp' : y + s < 0 := by
    rcases lt_or_eq_of_le (not_lt.1 hp) with h | h
    · exact h
    · rw [h, zero_mul] at hconj; exact absurd hconj (by norm_num)
  -- `p < 0 ∧ pq = 1 ⟹ q < 0`（`q ≥ 0` なら `pq ≤ 0 < 1`）
  have hq : s - y < 0 := by
    by_contra hq
    have : (y + s) * (s - y) ≤ 0 := mul_nonpos_of_nonpos_of_nonneg hp'.le (not_lt.1 hq)
    linarith
  -- `p < 0 ∧ q < 0 ⟹ p + q < 0`（負の実数の和は負）で、`p + q > 0` に反する
  linarith

/-- **人手 `arcsinh_argument_two_sided_bounds`**: `y ∈ ℝ_{>0}` なら `2y ≤ y + √(y²+1) ≤ 2y + 1/(2y)`。
人手の準備の鎖 `s − y = 1/(y+s)`、下からの評価の 3 行、上からの評価の 3 行と 3 行の鎖と 1 対 1。 -/
theorem arcsinh_argument_two_sided_bounds {y : ℝ} (hy : 0 < y) :
    2 * y ≤ y + Real.sqrt (y ^ 2 + 1) ∧
      y + Real.sqrt (y ^ 2 + 1) ≤ 2 * y + 1 / (2 * y) := by
  set s := Real.sqrt (y ^ 2 + 1) with hs_def
  have hys : y + s > 0 := arcsinh_argument_is_positive y
                                                        -- `arcsinh_argument_is_positive` の `y + s > 0`
  have hconj : (y + s) * (s - y) = 1 := arcsinh_argument_times_conjugate_is_one y
                                                        -- `arcsinh_argument_times_conjugate_is_one`
  have hys0 : y + s ≠ 0 := ne_of_gt hys
  -- 準備の鎖
  have hsub : s - y = 1 / (y + s) :=
    calc s - y
        = (y + s) * (s - y) / (y + s) := by field_simp  -- `y + s ≠ 0` で約分の逆
      _ = 1 / (y + s) := by rw [hconj]                  -- `arcsinh_argument_times_conjugate_is_one`
  -- 下からの評価
  have hlow : y + s ≥ 2 * y :=
    calc y + s
        = 2 * y + (s - y) := by ring                    -- ℝ の四則
      _ = 2 * y + 1 / (y + s) := by rw [hsub]           -- 準備の鎖
      _ ≥ 2 * y := by
            have : 0 < 1 / (y + s) := by positivity
            linarith                                    -- `y + s > 0` より `1/(y+s) > 0`
  -- 上からの評価（`y + s ≥ 2y > 0`）
  have h2y : 0 < 2 * y := by positivity
  have hinv : 1 / (y + s) ≤ 1 / (2 * y) :=
    calc 1 / (y + s)
        = 2 * y * (1 / ((y + s) * (2 * y))) := by field_simp
                                                        -- ℝ の四則。`y+s ≠ 0`, `2y ≠ 0`
      _ ≤ (y + s) * (1 / ((y + s) * (2 * y))) :=
            mul_le_mul_of_nonneg_right hlow (by positivity)
                                                        -- `2y ≤ y+s` の両辺に正の数を掛ける
      _ = 1 / (2 * y) := by field_simp                  -- 約分
  have hhigh : y + s ≤ 2 * y + 1 / (2 * y) :=
    calc y + s
        = 2 * y + (s - y) := by ring                    -- ℝ の四則
      _ = 2 * y + 1 / (y + s) := by rw [hsub]           -- 準備の鎖
      _ ≤ 2 * y + 1 / (2 * y) := by linarith            -- `1/(y+s) ≤ 1/(2y)`
  exact ⟨hlow, hhigh⟩

/-- **人手 `arcsinh_derivative`**: `arcsinh` は微分可能で、`y ∈ ℝ` について `arcsinh'(y) = 1/√(y²+1)`。
人手の準備（`r(y) := y²+1`、`s(y) := √(r(y))`、`p(y) := y + s(y)`、`arcsinh = log ∘ p`）と、`r'`・`s'`・`arcsinh'` の
3 つの鎖と 1 対 1。値が正であることは人手どおり `sqrt_of_square_plus_one_is_positive` と `arcsinh_argument_is_positive` で引く。 -/
theorem arcsinh_derivative (y : ℝ) :
    HasDerivAt Real.arsinh (1 / Real.sqrt (y ^ 2 + 1)) y := by
  -- 準備: 値が正であること
  have hspos : Real.sqrt (y ^ 2 + 1) > 0 := (sqrt_of_square_plus_one_is_positive y).2
  have hs0 : Real.sqrt (y ^ 2 + 1) ≠ 0 := ne_of_gt hspos
  have hr0 : y ^ 2 + 1 ≠ 0 := ne_of_gt (Real.sqrt_pos.1 hspos)
  have hp0 : y + Real.sqrt (y ^ 2 + 1) ≠ 0 := ne_of_gt (arcsinh_argument_is_positive y)
  -- 準備: `def_arcsinh` より `arcsinh = log ∘ p`
  have harsinh : Real.arsinh = fun t => Real.log (t + Real.sqrt (t ^ 2 + 1)) :=
    funext arsinh_eq_log_form
  -- `r'(y)` の鎖: `r = id·id + 1` に微分の公式の和と定数関数、積と恒等関数の導関数 `1`
  have hr' : HasDerivAt (fun t : ℝ => t * t + 1) (1 * y + y * 1) y :=
    ((hasDerivAt_id' y).mul (hasDerivAt_id' y)).add_const 1
  have hr : HasDerivAt (fun t : ℝ => t ^ 2 + 1) (2 * y) y := by
    have hfun : (fun t : ℝ => t ^ 2 + 1) = fun t => t * t + 1 := funext fun t => by ring
    rw [hfun]
    exact hr'.congr_deriv (by ring)                     -- `1·y + y·1 = 2y`（ℝ の四則）
  -- `s'(y)` の鎖: 微分の公式の合成と平方根（`r(y) > 0`）
  have hs' : HasDerivAt (fun t : ℝ => Real.sqrt (t ^ 2 + 1))
      (2 * y / (2 * Real.sqrt (y ^ 2 + 1))) y := hr.sqrt hr0
  have hsval : 2 * y / (2 * Real.sqrt (y ^ 2 + 1)) = y / Real.sqrt (y ^ 2 + 1) :=
    calc 2 * y / (2 * Real.sqrt (y ^ 2 + 1))
        = 1 / (2 * Real.sqrt (y ^ 2 + 1)) * (2 * y) := by ring
                                                        -- 微分の公式の平方根 `(√)'(r) = 1/(2√r)` の形
      _ = y / Real.sqrt (y ^ 2 + 1) := by field_simp    -- 約分
  have hs : HasDerivAt (fun t : ℝ => Real.sqrt (t ^ 2 + 1)) (y / Real.sqrt (y ^ 2 + 1)) y :=
    hs'.congr_deriv hsval
  -- `p = id + s` に微分の公式の和と恒等関数の導関数 `1`
  have hp : HasDerivAt (fun t : ℝ => t + Real.sqrt (t ^ 2 + 1))
      (1 + y / Real.sqrt (y ^ 2 + 1)) y := (hasDerivAt_id' y).add hs
  -- `arcsinh'(y)` の鎖: 微分の公式の合成と `log'(w) = 1/w`（`p(y) > 0`）
  have hl : HasDerivAt (fun t : ℝ => Real.log (t + Real.sqrt (t ^ 2 + 1)))
      ((1 + y / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))) y := hp.log hp0
  have hval : (1 + y / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))
      = 1 / Real.sqrt (y ^ 2 + 1) :=
    calc (1 + y / Real.sqrt (y ^ 2 + 1)) / (y + Real.sqrt (y ^ 2 + 1))
        = 1 / (y + Real.sqrt (y ^ 2 + 1)) * (1 + y / Real.sqrt (y ^ 2 + 1)) := by ring
                                                        -- `log'(p(y))·p'(y)` の形
      _ = 1 / (y + Real.sqrt (y ^ 2 + 1))
            * ((Real.sqrt (y ^ 2 + 1) + y) / Real.sqrt (y ^ 2 + 1)) := by
            rw [one_add_div hs0]                        -- 通分（`sqrt_of_square_plus_one_is_positive`）
      _ = 1 / Real.sqrt (y ^ 2 + 1) := by
            rw [add_comm (Real.sqrt (y ^ 2 + 1)) y]
            field_simp                                  -- 約分（`arcsinh_argument_is_positive`）
  rw [harsinh]
  exact hl.congr_deriv hval

end Ising2D
