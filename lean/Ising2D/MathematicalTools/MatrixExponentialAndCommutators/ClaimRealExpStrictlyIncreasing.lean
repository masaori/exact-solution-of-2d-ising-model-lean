/-
# 非負実数の指数級数の収束と、実数の exp の狭義単調増加（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* `exp_linear_map_000a_claim_real_exp_series_converges`（ラベル **`real_exp_series_converges`**）
* `exp_linear_map_007_claim_scalar_exp_is_limit_of_partial_sums`（ラベル **`scalar_exp_is_limit_of_partial_sums`**）の `K := ℝ` の場合
* `exp_linear_map_011_claim_real_exp_strictly_increasing`（ラベル **`real_exp_strictly_increasing`**）

| 人手の段 | Lean |
| --- | --- |
| `real_exp_series_converges` の `E_N(a)`・`E(a) := lim E_N(a)` | `realExpPartialSum`・`realExpSeriesLimit` |
| `real_exp_series_converges` Step 1（単調非減少） | `realExpPartialSum_monotone` |
| `real_exp_series_converges` Step 2（`a^{m+1}/(m+1)! ≤ (1/2) a^m/m!`・帰納法・等比数列の和・上界 `C`） | `real_exp_term_succ_le_half`・`real_exp_term_le_geometric`・`real_exp_tail_sum_le`・`realExpPartialSum_bddAbove` |
| `real_exp_series_converges` Step 3（(1)） | `real_exp_series_converges_1` |
| `real_exp_series_converges` Step 4（(2)） | `real_exp_series_converges_2` |
| `real_exp_series_converges` Step 5（(3)） | `real_exp_series_converges_3` |
| `scalar_exp_is_limit_of_partial_sums`（`K := ℝ`） | `real_exp_partial_sum_tendsto` |
| `real_exp_strictly_increasing` Step 1（`a > 0` なら `exp(a) > 1`） | `real_exp_gt_one_of_pos` |
| `real_exp_strictly_increasing` Step 2 の鎖 | `real_exp_strictly_increasing` |

人手の `exp : ℝ → ℝ` は `def_scalar_exp` で、Lean はこれを mathlib の `Real.exp` で表す（`def_scalar_exp` との一致は
`real_exp_eq_oneByOne_exp_entry`）。人手の `real_exp_strictly_increasing` Step 1 は、`E_N(a) → E(a)` と `E_N(a) → exp(a)` を
1 行 1 列の行列 `[·]_ℝ` の `def_matrix_norm` の収束に読み替え、`‖[u]_ℝ − [v]_ℝ‖ = |u − v|` を経て
`matrix_norm_triangle_inequality` (4)（極限の一意性）で `E(a) = exp(a)` を出す。`‖[u]_ℝ − [v]_ℝ‖ = |u − v|` により
その収束は ℝ の列の収束そのものなので、Lean は ℝ の列の極限の一意性（mathlib の `tendsto_nhds_unique`。
`matrix_norm_triangle_inequality` は演算律の章の主張で、Lean の具体版は無い）で受ける。
-/
import Mathlib.Analysis.SpecialFunctions.Exp
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Analysis.SpecialFunctions.Exponential
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpPositive

namespace Ising2D

open Filter Topology

/-- 人手 `real_exp_series_converges` の `E_N(a) := Σ_{m=0}^{N} a^m/m!`（`a^0 := 1`、`0! := 1`）。 -/
noncomputable def realExpPartialSum (a : ℝ) (N : ℕ) : ℝ :=
  ∑ m ∈ Finset.range (N + 1), a ^ m / (m.factorial : ℝ)

/-- 人手 `real_exp_series_converges` (1) の `E(a) := lim_{N→∞} E_N(a)`。 -/
noncomputable def realExpSeriesLimit (a : ℝ) : ℝ :=
  limUnder atTop (realExpPartialSum a)

/-- **`real_exp_series_converges`** Step 1: `a ≥ 0` なら `E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)! ≥ 0`、すなわち単調非減少。 -/
theorem realExpPartialSum_monotone (a : ℝ) (ha : 0 ≤ a) : Monotone (realExpPartialSum a) := by
  refine monotone_nat_of_le_succ fun N => ?_
  have h : realExpPartialSum a (N + 1) - realExpPartialSum a N = a ^ (N + 1) / ((N + 1).factorial : ℝ) := by
    simp only [realExpPartialSum]
    rw [Finset.sum_range_succ _ (N + 1)]
    ring                                                -- `E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)!`
  have h0 : 0 ≤ a ^ (N + 1) / ((N + 1).factorial : ℝ) := by positivity
                                                        -- 各項 `a^m/m! ≥ 0`（`a ≥ 0`）
  linarith

/-- **`real_exp_series_converges`** Step 2 の 2 行の鎖: `m ≥ m_0 ≥ 2a` なら `a^{m+1}/(m+1)! ≤ (1/2)·a^m/m!`。 -/
theorem real_exp_term_succ_le_half (a : ℝ) (ha : 0 ≤ a) (m₀ : ℕ) (hm₀ : 2 * a ≤ m₀) (m : ℕ) (hm : m₀ ≤ m) :
    a ^ (m + 1) / ((m + 1).factorial : ℝ) ≤ 1 / 2 * (a ^ m / (m.factorial : ℝ)) := by
  have hpos : (0 : ℝ) < (m : ℝ) + 1 := by positivity
  have hle : a / ((m : ℝ) + 1) ≤ 1 / 2 := by
    rw [div_le_iff₀ hpos]
    have : (m₀ : ℝ) ≤ m := by exact_mod_cast hm
    linarith                                            -- `m + 1 > m_0 ≥ 2a`
  calc a ^ (m + 1) / ((m + 1).factorial : ℝ)
      = a / ((m : ℝ) + 1) * (a ^ m / (m.factorial : ℝ)) := by
        rw [Nat.factorial_succ, pow_succ]; push_cast; field_simp
                                                        -- `(m+1)! = (m+1)·m!`
    _ ≤ 1 / 2 * (a ^ m / (m.factorial : ℝ)) :=
        mul_le_mul_of_nonneg_right hle (by positivity)  -- `a/(m+1) ≤ 1/2` と `a^m/m! ≥ 0`

/-- **`real_exp_series_converges`** Step 2 の帰納法: `a^{m_0+k}/(m_0+k)! ≤ (1/2)^k·a^{m_0}/m_0!`。 -/
theorem real_exp_term_le_geometric (a : ℝ) (ha : 0 ≤ a) (m₀ : ℕ) (hm₀ : 2 * a ≤ m₀) (k : ℕ) :
    a ^ (m₀ + k) / ((m₀ + k).factorial : ℝ) ≤ (1 / 2) ^ k * (a ^ m₀ / (m₀.factorial : ℝ)) := by
  induction k with
  | zero => simp                                        -- `k = 0` は等号
  | succ k ih =>
    calc a ^ (m₀ + (k + 1)) / ((m₀ + (k + 1)).factorial : ℝ)
        ≤ 1 / 2 * (a ^ (m₀ + k) / ((m₀ + k).factorial : ℝ)) :=
          real_exp_term_succ_le_half a ha m₀ hm₀ (m₀ + k) (Nat.le_add_right _ _)
                                                        -- 上の不等式を `m = m_0 + k` に
      _ ≤ 1 / 2 * ((1 / 2) ^ k * (a ^ m₀ / (m₀.factorial : ℝ))) :=
          mul_le_mul_of_nonneg_left ih (by norm_num)    -- 帰納法の仮定
      _ = (1 / 2) ^ (k + 1) * (a ^ m₀ / (m₀.factorial : ℝ)) := by ring

/-- **`real_exp_series_converges`** Step 2 の等比数列の鎖: `N ≥ m_0` なら `Σ_{m=m_0}^{N} a^m/m! ≤ 2a^{m_0}/m_0!`。 -/
theorem real_exp_tail_sum_le (a : ℝ) (ha : 0 ≤ a) (m₀ : ℕ) (hm₀ : 2 * a ≤ m₀) (N : ℕ) (hN : m₀ ≤ N) :
    ∑ m ∈ Finset.Ico m₀ (N + 1), a ^ m / (m.factorial : ℝ) ≤ 2 * (a ^ m₀ / (m₀.factorial : ℝ)) := by
  have hgeom : ∑ k ∈ Finset.range (N - m₀ + 1), (1 / 2 : ℝ) ^ k = 2 - (1 / 2) ^ (N - m₀) := by
    rw [geom_sum_eq (by norm_num)]
    rw [pow_succ]
    ring
  have hc : 0 ≤ a ^ m₀ / (m₀.factorial : ℝ) := by positivity
  calc ∑ m ∈ Finset.Ico m₀ (N + 1), a ^ m / (m.factorial : ℝ)
      = ∑ k ∈ Finset.range (N - m₀ + 1), a ^ (m₀ + k) / ((m₀ + k).factorial : ℝ) := by
        rw [Finset.sum_Ico_eq_sum_range, show N + 1 - m₀ = N - m₀ + 1 by omega]
                                                        -- 添字を `m = m_0 + k` で送る
    _ ≤ ∑ k ∈ Finset.range (N - m₀ + 1), (1 / 2) ^ k * (a ^ m₀ / (m₀.factorial : ℝ)) :=
        Finset.sum_le_sum fun k _ => real_exp_term_le_geometric a ha m₀ hm₀ k
                                                        -- 各項へ直前の評価を適用した
    _ = (a ^ m₀ / (m₀.factorial : ℝ)) * ∑ k ∈ Finset.range (N - m₀ + 1), (1 / 2 : ℝ) ^ k := by
        rw [Finset.mul_sum]; exact Finset.sum_congr rfl fun k _ => mul_comm _ _
    _ = (a ^ m₀ / (m₀.factorial : ℝ)) * (2 - (1 / 2) ^ (N - m₀)) := by rw [hgeom]
                                                        -- 等比数列の和の公式
    _ ≤ 2 * (a ^ m₀ / (m₀.factorial : ℝ)) := by
        have : (0 : ℝ) ≤ (1 / 2) ^ (N - m₀) := by positivity
        nlinarith                                       -- `(1/2)^{N−m_0} ≥ 0`

/-- **`real_exp_series_converges`** Step 2: `(E_N(a))_N` は上に有界。 -/
theorem realExpPartialSum_bddAbove (a : ℝ) (ha : 0 ≤ a) : BddAbove (Set.range (realExpPartialSum a)) := by
  -- Archimedes の原理で `m_0 ∈ ℤ_{≥1}`、`m_0 ≥ 2a` をとる
  obtain ⟨n, hn⟩ := exists_nat_ge (2 * a)
  set m₀ := n + 1 with hm₀def
  have hm₀ : 2 * a ≤ m₀ := by rw [hm₀def]; push_cast; linarith
  set C := realExpPartialSum a n + 2 * (a ^ m₀ / (m₀.factorial : ℝ))
  refine ⟨C, ?_⟩
  rintro _ ⟨N, rfl⟩
  have hmono := realExpPartialSum_monotone a ha
  have hc : 0 ≤ a ^ m₀ / (m₀.factorial : ℝ) := by positivity
  rcases le_or_gt m₀ N with hN | hN
  · -- `N ≥ m_0` のとき `E_N(a) = E_{m_0−1}(a) + Σ_{m=m_0}^{N} ≤ C`
    have hsplit : realExpPartialSum a N
        = realExpPartialSum a n + ∑ m ∈ Finset.Ico m₀ (N + 1), a ^ m / (m.factorial : ℝ) := by
      simp only [realExpPartialSum]
      rw [Finset.sum_range_add_sum_Ico _ (by omega : n + 1 ≤ N + 1)]
    rw [hsplit]
    linarith [real_exp_tail_sum_le a ha m₀ hm₀ N hN]
  · -- `N < m_0` のときは Step 1 より `E_N(a) ≤ E_{m_0−1}(a) ≤ C`
    have : realExpPartialSum a N ≤ realExpPartialSum a n := hmono (by omega)
    linarith

/-- **`real_exp_series_converges`** (1)（Step 3）: `(E_N(a))_N` は単調非減少かつ上に有界であり、`E(a)` へ収束する。
単調非減少かつ上に有界な実数列が収束すること（ℝ の連続性）は mathlib の `tendsto_atTop_ciSup`。 -/
theorem real_exp_series_converges_1 (a : ℝ) (ha : 0 ≤ a) :
    Monotone (realExpPartialSum a) ∧ BddAbove (Set.range (realExpPartialSum a)) ∧
      Tendsto (realExpPartialSum a) atTop (𝓝 (realExpSeriesLimit a)) := by
  refine ⟨realExpPartialSum_monotone a ha, realExpPartialSum_bddAbove a ha, ?_⟩
  have h := tendsto_atTop_ciSup (realExpPartialSum_monotone a ha) (realExpPartialSum_bddAbove a ha)
  rw [realExpSeriesLimit, h.limUnder_eq]
  exact h

/-- **`real_exp_series_converges`** (2)（Step 4）: 単調非減少な収束列の極限はその上限であるから `E_N(a) ≤ E(a)`。 -/
theorem real_exp_series_converges_2 (a : ℝ) (ha : 0 ≤ a) (N : ℕ) :
    realExpPartialSum a N ≤ realExpSeriesLimit a :=
  (realExpPartialSum_monotone a ha).ge_of_tendsto (real_exp_series_converges_1 a ha).2.2 N

/-- **`real_exp_series_converges`** (3)（Step 5）: 剰余 `R_N(a) := E(a) − E_N(a)` は非負で `0` へ収束し、
`1 ≤ p ≤ q` について `Σ_{m=p}^{q} a^m/m! ≤ R_{p−1}(a)`。 -/
theorem real_exp_series_converges_3 (a : ℝ) (ha : 0 ≤ a) :
    (∀ N, 0 ≤ realExpSeriesLimit a - realExpPartialSum a N) ∧
      Tendsto (fun N => realExpSeriesLimit a - realExpPartialSum a N) atTop (𝓝 0) ∧
      ∀ p q : ℕ, 1 ≤ p → p ≤ q →
        ∑ m ∈ Finset.Icc p q, a ^ m / (m.factorial : ℝ) ≤ realExpSeriesLimit a - realExpPartialSum a (p - 1) := by
  refine ⟨fun N => sub_nonneg.2 (real_exp_series_converges_2 a ha N), ?_, ?_⟩
  · -- `E_N(a) → E(a)` より `R_N(a) → 0`
    have h := (tendsto_const_nhds (x := realExpSeriesLimit a)).sub (real_exp_series_converges_1 a ha).2.2
    simpa only [sub_self] using h
  · intro p q hp hpq
    calc ∑ m ∈ Finset.Icc p q, a ^ m / (m.factorial : ℝ)
        = realExpPartialSum a q - realExpPartialSum a (p - 1) := by
          simp only [realExpPartialSum]
          rw [← Finset.sum_range_add_sum_Ico _ (by omega : p - 1 + 1 ≤ q + 1), Nat.sub_add_cancel hp,
            Finset.Ico_add_one_right_eq_Icc]
          ring                                          -- `E_N(a) = Σ_{m=0}^{N} a^m/m!` の差
      _ ≤ realExpSeriesLimit a - realExpPartialSum a (p - 1) := by
          linarith [real_exp_series_converges_2 a ha q] -- (2)

/-- **`real_exp_series_converges`**: `a ∈ ℝ_{≥0}` について (1)・(2)・(3)。 -/
theorem real_exp_series_converges (a : ℝ) (ha : 0 ≤ a) :
    (Monotone (realExpPartialSum a) ∧ BddAbove (Set.range (realExpPartialSum a)) ∧
      Tendsto (realExpPartialSum a) atTop (𝓝 (realExpSeriesLimit a))) ∧
    (∀ N, realExpPartialSum a N ≤ realExpSeriesLimit a) ∧
    ((∀ N, 0 ≤ realExpSeriesLimit a - realExpPartialSum a N) ∧
      Tendsto (fun N => realExpSeriesLimit a - realExpPartialSum a N) atTop (𝓝 0) ∧
      ∀ p q : ℕ, 1 ≤ p → p ≤ q →
        ∑ m ∈ Finset.Icc p q, a ^ m / (m.factorial : ℝ) ≤ realExpSeriesLimit a - realExpPartialSum a (p - 1)) :=
  ⟨real_exp_series_converges_1 a ha, real_exp_series_converges_2 a ha, real_exp_series_converges_3 a ha⟩

/-- **`scalar_exp_is_limit_of_partial_sums`**（`K := ℝ`）: `Σ_{m=0}^{N} x^m/m! → exp(x)`。人手の証明の段の Lean は無く、
mathlib の `NormedSpace.expSeries_div_hasSum_exp`（`Real.exp_eq_exp_ℝ` で `Real.exp` へ読み替える）で閉じる。
`K := ℂ` の場合は `Ising2D.CheckFermiSetup.complex_exp_partial_sum_tendsto`。 -/
theorem real_exp_partial_sum_tendsto (x : ℝ) :
    Tendsto (fun N => ∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ)) atTop (𝓝 (Real.exp x)) := by
  have h := NormedSpace.expSeries_div_hasSum_exp x
  rw [← Real.exp_eq_exp_ℝ] at h
  exact (h.tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)

/-- **`real_exp_strictly_increasing`** Step 1: `a > 0` なら `exp(a) > 1`。 -/
theorem real_exp_gt_one_of_pos (a : ℝ) (ha : 0 < a) : Real.exp a > 1 := by
  -- `E_N(a) → E(a)`（`real_exp_series_converges` (1)）と `E_N(a) → exp(a)`（`scalar_exp_is_limit_of_partial_sums` を
  -- `K = ℝ`、`x = a` で）と極限の一意性（`matrix_norm_triangle_inequality` (4)）から `E(a) = exp(a)`
  have hE : realExpSeriesLimit a = Real.exp a :=
    tendsto_nhds_unique (real_exp_series_converges a ha.le).1.2.2 (real_exp_partial_sum_tendsto a)
  calc Real.exp a
      = realExpSeriesLimit a := hE.symm                 -- 上の `E(a) = exp(a)`
    _ ≥ realExpPartialSum a 1 := (real_exp_series_converges a ha.le).2.1 1
                                                        -- `real_exp_series_converges` (2)
    _ = 1 + a := by simp [realExpPartialSum, Finset.sum_range_succ]
                                                        -- `E_1(a) = a^0/0! + a^1/1!`
    _ > 1 := by linarith                                -- `a > 0`

/-- **`real_exp_strictly_increasing`**: `x, y ∈ ℝ`、`x < y` なら `exp(x) < exp(y)`。Step 2 の鎖と 1 対 1。 -/
theorem real_exp_strictly_increasing (x y : ℝ) (h : x < y) : Real.exp x < Real.exp y := by
  have h1 : Real.exp (y - x) > 1 := real_exp_gt_one_of_pos (y - x) (sub_pos.2 h)
                                                        -- Step 1 を `a := y − x` に
  have h2 : Real.exp y > Real.exp x :=
    calc Real.exp y
        = Real.exp (x + (y - x)) := by rw [add_sub_cancel]
                                                        -- `x + (y − x) = y`
      _ = Real.exp x * Real.exp (y - x) := (real_scalar_exp_product x (y - x)).symm
                                                        -- `scalar_exp_product`
      _ > Real.exp x * 1 := mul_lt_mul_of_pos_left h1 (real_exp_positive x)
                                                        -- `exp(y−x) > 1` の両辺に `exp(x) > 0`（`real_exp_positive`）を掛ける
      _ = Real.exp x := mul_one _                       -- 1 は乗法の単位元
  exact h2

end Ising2D
