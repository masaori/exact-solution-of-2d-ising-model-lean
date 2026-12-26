/-
# 等間隔点の平均は積分に収束する（★実数解析への移行点）

人手証明（正本は `structured-latex/content/012_free_energy.ts`）:
- `freeenergy_004_theorem_riemann_sum_to_integral`（ラベル `riemann_sum_to_integral`）

**具体版**（人手証明と同じ抽象度: 区間 `[0,2π]`、`ℝ` 上の連続関数（周期性は仮定しない）、`δ ∈ [0,1]`）。
連続度 `ω(h)`、分点 `x_ν`、代表点 `t^{(M)}_μ` は人手の定義どおりに本ファイルで定め、証明は人手の Step 0〜6 を
同じ順に書く。和は人手と同じく `μ ∈ {1,…,M}`（`Finset.Icc 1 M`）の上で取る。
必要十分版（`Ising2D/NecSuf/RiemannSum.lean`）からの特殊化は導出のファイル
`TheoremRiemannSumToIntegralFromNecSuf.lean` だけが述べ、本ファイルはそれを import しない。

区間長 `2π > 0` は本文の `pi_is_positive` の具体版を使う。

**本証明で実数解析（Riemann 積分）へ移行するのはこの主張だけである。**
人手証明が外部前提（一様連続性）と積分の基本性質として挙げた事実に対応する mathlib の補題:

| 人手証明 | mathlib |
| --- | --- |
| 外部前提: 有界閉区間上の連続実関数は一様連続 | `IsCompact.uniformContinuousOn_of_continuous`（`isCompact_Icc` と併用）、`Metric.uniformContinuousOn_iff_le` |
| 積分の基本性質: 連続関数の Riemann 可積分性 | `Continuous.intervalIntegrable` |
| 積分の基本性質: 区間加法性 | `intervalIntegral.sum_integral_adjacent_intervals` |
| 積分の基本性質: 線型性 | `intervalIntegral.integral_sub` |
| 積分の基本性質: 定数の積分 `∫_a^b λ dt = λ(b-a)` | `intervalIntegral.integral_const` |
| 積分の基本性質: `|∫_I f| ≤ len(I) sup_I |f|` | `intervalIntegral.norm_integral_le_of_norm_le_const` |
| `ℝ` の完備性（上限の存在） | `le_csSup`・`csSup_le` |
| `ℝ` のアルキメデス性 | `exists_nat_ge`・`Nat.lt_floor_add_one` |

Lean の `Tendsto` は `dist < ε` の形なので、Step 6 の結論（`≤ ε`）は人手の議論を `ε/2` で行って `< ε` へ移す。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarLimitIsUnique
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Topology.UniformSpace.HeineCantor
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive

namespace Ising2D

open Set Filter MeasureTheory
open scoped Topology

/-- 人手証明の代表点 `t^{(M)}_μ := 2π(μ-δ)/M`。 -/
noncomputable def tagPoint (δ : ℝ) (M : ℕ) (μ : ℕ) : ℝ := 2 * Real.pi * ((μ : ℝ) - δ) / M

/-- 添字の付け替え `μ = k+1`（`Finset.Icc 1 M` ↔ `Finset.range M`）。 -/
theorem sum_Icc_one_eq_sum_range (f : ℕ → ℝ) (M : ℕ) :
    ∑ μ ∈ Finset.Icc 1 M, f μ = ∑ k ∈ Finset.range M, f (k + 1) := by
  induction M with
  | zero => simp
  | succ n ih =>
    rw [Finset.sum_range_succ, ← ih, ← Finset.Ico_add_one_right_eq_Icc,
      ← Finset.Ico_add_one_right_eq_Icc, Finset.sum_Ico_succ_top (by omega)]

/-- 人手の `Σ_{μ=1}^{M}` を `Fin M` の上の和（`μ = k+1`）で読む。 -/
theorem sum_Icc_one_eq_sum_fin (f : ℕ → ℝ) (M : ℕ) :
    ∑ μ ∈ Finset.Icc 1 M, f μ = ∑ k : Fin M, f (k + 1) :=
  (sum_Icc_one_eq_sum_range f M).trans (Finset.sum_range _)

/-- 人手証明 Step 0 の分点 `x_ν := 2πν/M`（`ν ∈ {0,…,M}`）。 -/
noncomputable def riemannNode (M : ℕ) (ν : ℕ) : ℝ := 2 * Real.pi * ν / M

/-- 人手証明の連続度 `ω(h)` の定義の集合 `{|g(s)-g(t)| | s,t ∈ [0,2π], |s-t| ≤ h}`。 -/
def continuityModulusSet (g : ℝ → ℝ) (h : ℝ) : Set ℝ :=
  {r : ℝ | ∃ s ∈ Icc 0 (2 * Real.pi), ∃ t ∈ Icc 0 (2 * Real.pi), |s - t| ≤ h ∧ r = |g s - g t|}

/-- 人手証明の連続度 `ω(h) := sup{|g(s)-g(t)| | s,t ∈ [0,2π], |s-t| ≤ h}`（`ℝ` の上限）。 -/
noncomputable def continuityModulus (g : ℝ → ℝ) (h : ℝ) : ℝ := sSup (continuityModulusSet g h)

/-- 人手証明の外部前提（有界閉区間 `[0,2π]` 上の連続実関数の一様連続性）を、人手の書き方
（任意の `ε > 0` に `η > 0` があり、`s,t ∈ [0,2π]`、`|s-t| ≤ η` なら `|g(s)-g(t)| ≤ ε`）で述べたもの。 -/
theorem uniform_continuity_on_zero_two_pi {g : ℝ → ℝ} (hg : Continuous g) {ε : ℝ} (hε : 0 < ε) :
    ∃ η : ℝ, 0 < η ∧ ∀ s ∈ Icc 0 (2 * Real.pi), ∀ t ∈ Icc 0 (2 * Real.pi),
      |s - t| ≤ η → |g s - g t| ≤ ε := by
  obtain ⟨η, hη, h⟩ := Metric.uniformContinuousOn_iff_le.1
    ((isCompact_Icc (a := (0 : ℝ)) (b := 2 * Real.pi)).uniformContinuousOn_of_continuous
      hg.continuousOn) ε hε
  refine ⟨η, hη, fun s hs t ht hst => ?_⟩
  have := h s hs t ht (by rwa [Real.dist_eq])
  rwa [Real.dist_eq] at this

/-- 人手証明 Step 1 の前半: `K η_1 ≥ 2π` となる `K ∈ ℤ_{≥1}` を取り、`[0,2π]` の 2 点 `s,t` を
`K` 個の刻み `u_j` でつないで、`|g(t)-g(s)| ≤ K` を示す。 -/
theorem abs_sub_le_of_steps_on_zero_two_pi {g : ℝ → ℝ} (hg : Continuous g) :
    ∃ K : ℕ, ∀ s ∈ Icc 0 (2 * Real.pi), ∀ t ∈ Icc 0 (2 * Real.pi), |g t - g s| ≤ K := by
  have hpi : (0 : ℝ) < 2 * Real.pi := real_product_of_positives_is_positive _ _ (by norm_num) pi_is_positive
  -- 一様連続性を `ε = 1` で適用して `η_1` を取る
  obtain ⟨η₁, hη₁, hη₁g⟩ := uniform_continuity_on_zero_two_pi hg real_zero_less_than_one
  -- `ℝ` のアルキメデス性より `K η_1 ≥ 2π` となる `K` を取る（`2π/η_1 ≤ K`）
  obtain ⟨K, hK⟩ := exists_nat_ge (2 * Real.pi / η₁)
  have hKpos : (0 : ℝ) < K := lt_of_lt_of_le (div_real_pos hpi hη₁) hK
  have hKη : 2 * Real.pi ≤ K * η₁ := by
    rw [div_le_iff₀ hη₁] at hK
    exact hK
  refine ⟨K, fun s hs t ht => ?_⟩
  -- `|t-s| ≤ 2π`（`s ≤ t` と `t < s` に分ける）
  have hts : |t - s| ≤ 2 * Real.pi := by
    rcases le_or_gt s t with hst | hst
    · calc |t - s| = t - s := abs_of_nonneg (by linarith)        -- `t-s ≥ 0`
        _ ≤ 2 * Real.pi - s := by linarith [ht.2]                 -- `t ≤ 2π`
        _ ≤ 2 * Real.pi - 0 := by linarith [hs.1]                 -- `0 ≤ s`
        _ = 2 * Real.pi := by ring                                -- `ℝ` の四則
    · calc |t - s| = s - t := by rw [(real_abs_of_nonneg_and_of_neg _).2.1 (by linarith)]; ring  -- `t-s < 0`
        _ ≤ 2 * Real.pi - t := by linarith [hs.2]                     -- `s ≤ 2π`
        _ ≤ 2 * Real.pi - 0 := by linarith [ht.1]                     -- `0 ≤ t`
        _ = 2 * Real.pi := by ring                                    -- `ℝ` の四則
  -- `u_j := (1 - j/K) s + (j/K) t`
  set u : ℕ → ℝ := fun j => (1 - (j : ℝ) / K) * s + (j : ℝ) / K * t with hu
  -- `u_j ∈ [0,2π]`（`j ∈ {0,…,K}`）
  have humem : ∀ j, j ≤ K → u j ∈ Icc 0 (2 * Real.pi) := by
    intro j hj
    have hjK : (j : ℝ) ≤ K := inclusion_zz_to_rr_is_monotone_natCast _ _ hj
    have ha : 0 ≤ 1 - (j : ℝ) / K := by
      rw [sub_nonneg, div_le_one hKpos]; exact hjK
    have hb : 0 ≤ (j : ℝ) / K :=
      div_nonneg (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 j (Nat.zero_le _))) hKpos.le
    -- 準備: 各辺に非負の数を掛ける
    have p1l : (1 - (j : ℝ) / K) * 0 ≤ (1 - (j : ℝ) / K) * s := mul_le_mul_of_nonneg_left hs.1 ha
    have p1r : (1 - (j : ℝ) / K) * s ≤ (1 - (j : ℝ) / K) * (2 * Real.pi) :=
      mul_le_mul_of_nonneg_left hs.2 ha
    have p2l : (j : ℝ) / K * 0 ≤ (j : ℝ) / K * t := mul_le_mul_of_nonneg_left ht.1 hb
    have p2r : (j : ℝ) / K * t ≤ (j : ℝ) / K * (2 * Real.pi) := mul_le_mul_of_nonneg_left ht.2 hb
    refine ⟨?_, ?_⟩
    · calc (0 : ℝ) = (1 - (j : ℝ) / K) * 0 + (j : ℝ) / K * 0 := by ring      -- `ℝ` の四則
        _ ≤ (1 - (j : ℝ) / K) * s + (j : ℝ) / K * 0 := by linarith          -- 準備の第一の左
        _ ≤ (1 - (j : ℝ) / K) * s + (j : ℝ) / K * t := by linarith          -- 準備の第二の左
        _ = u j := rfl                                                       -- `u_j` の定義
    · calc u j = (1 - (j : ℝ) / K) * s + (j : ℝ) / K * t := rfl             -- `u_j` の定義
        _ ≤ (1 - (j : ℝ) / K) * (2 * Real.pi) + (j : ℝ) / K * t := by linarith  -- 準備の第一の右
        _ ≤ (1 - (j : ℝ) / K) * (2 * Real.pi) + (j : ℝ) / K * (2 * Real.pi) := by linarith
                                                                              -- 準備の第二の右
        _ = 2 * Real.pi := by ring                                            -- `ℝ` の四則
  -- `|u_{j+1} - u_j| ≤ η_1`（`j ∈ {0,…,K-1}`）
  have hustep : ∀ j, |u (j + 1) - u j| ≤ η₁ := by
    intro j
    have hKne : (K : ℝ) ≠ 0 := ne_of_gt hKpos
    calc |u (j + 1) - u j| = |(t - s) / K| := by
            congr 1; simp only [hu]; rw [inclusion_zz_to_rr_succ]; field_simp; ring  -- `u_j` の定義と `ℝ` の四則
      _ = |t - s| / K := real_abs_div_of_pos _ hKpos          -- `real_abs_of_product`（`b → 1/K`、`K > 0`）
      _ ≤ 2 * Real.pi / K := div_le_div_of_nonneg_right hts hKpos.le  -- `|t-s| ≤ 2π` を `K` で割る
      _ ≤ η₁ := by rw [div_le_iff₀ hKpos]; linarith                -- `2π ≤ K η_1` を `K` で割る
  have hu0 : u 0 = s := by
    simp only [hu]
    rw [Nat.cast_zero, zero_div, real_minus_zero_is_self, one_mul, real_zero_times_is_zero, add_zero]
  have huK : u K = t := by
    simp only [hu]
    rw [div_self (ne_of_gt hKpos), sub_self, real_zero_times_is_zero, one_mul, zero_add]
  -- 隣り合う項が打ち消し合う和と三角不等式
  calc |g t - g s| = |∑ j ∈ Finset.range K, (g (u (j + 1)) - g (u j))| := by
          rw [Finset.sum_range_sub (fun j => g (u j)) K, hu0, huK]  -- 隣り合う項が打ち消し合う和
    _ ≤ ∑ j ∈ Finset.range K, |g (u (j + 1)) - g (u j)| := by
          rw [Finset.sum_range, Finset.sum_range]
          exact finite_sum_of_real_numbers_triangle_inequality K _   -- `finite_sum_of_real_numbers_triangle_inequality`
    _ ≤ ∑ _j ∈ Finset.range K, (1 : ℝ) := by
          rw [Finset.sum_range, Finset.sum_range]
          refine finite_sum_of_real_numbers_is_monotone K _ _ fun j => ?_
          have hjK : (j : ℕ) + 1 ≤ K := j.2
          exact hη₁g _ (humem _ hjK) _ (humem _ (Nat.le_of_succ_le hjK)) (hustep j)
                                                                     -- `η_1` の取り方
    _ = K := by
          rw [Finset.sum_range, finite_sum_of_constant_real_number K 1 (by exact_mod_cast hKpos), Int.cast_natCast,
            mul_one]                                         -- `1` の `K` 個の和

/-- **`riemann_sum_to_integral` の主張「`ω(h)` は `ℝ_{≥0}` の元として定まる」**（人手証明 Step 1）:
`h > 0` について、`ω(h)` の定義の集合は上に有界で空でなく（よって上限 `ω(h) ∈ ℝ` が定まり）、`0 ≤ ω(h)` である。 -/
theorem continuityModulus_well_defined_nonneg {g : ℝ → ℝ} (hg : Continuous g) {h : ℝ}
    (hh : 0 < h) :
    BddAbove (continuityModulusSet g h) ∧ (continuityModulusSet g h).Nonempty ∧
      0 ≤ continuityModulus g h := by
  have hpi : (0 : ℝ) ≤ 2 * Real.pi := (real_product_of_positives_is_positive _ _ (by norm_num) pi_is_positive).le
  have h0mem : (0 : ℝ) ∈ Icc 0 (2 * Real.pi) := ⟨le_refl 0, hpi⟩
  -- Step 1 の前半: 集合は上に `K` で抑えられる
  obtain ⟨K, hK⟩ := abs_sub_le_of_steps_on_zero_two_pi hg
  have hbdd : BddAbove (continuityModulusSet g h) := by
    refine ⟨K, ?_⟩
    rintro r ⟨s, hs, t, ht, -, rfl⟩
    rw [abs_sub_comm]
    exact hK s hs t ht
  -- `s = t = 0` のとき `|g(0)-g(0)| = 0` なので、集合は `0` を元に持つ
  have hzero : (0 : ℝ) ∈ continuityModulusSet g h :=
    ⟨0, h0mem, 0, h0mem, by simpa using hh.le, by simp⟩
  -- 上限は元以上
  exact ⟨hbdd, ⟨0, hzero⟩, le_csSup hbdd hzero⟩

/-- **人手証明 `riemann_sum_to_integral` の誤差評価そのもの**:
`|(1/M)Σ_{μ=1}^{M} g(t^{(M)}_μ) - (1/2π)∫_0^{2π} g| ≤ ω(2π/M)`（人手証明 Step 0〜5）。 -/
theorem riemann_sum_to_integral_error
    {g : ℝ → ℝ} (hg : Continuous g) {δ : ℝ} (hδ0 : 0 ≤ δ) (hδ1 : δ ≤ 1)
    {M : ℕ} (hM : M ≠ 0) :
    |1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)
      - 1 / (2 * Real.pi) * ∫ t in (0:ℝ)..(2 * Real.pi), g t|
      ≤ continuityModulus g (2 * Real.pi / M) := by
  have hpi : (0 : ℝ) < 2 * Real.pi := real_product_of_positives_is_positive _ _ (by norm_num) pi_is_positive
  have hMpos : (0 : ℝ) < M := by exact_mod_cast Nat.pos_of_ne_zero hM
  have hMne : (M : ℝ) ≠ 0 := ne_of_gt hMpos
  have hL : (0 : ℝ) < 2 * Real.pi / M := div_real_pos hpi hMpos
  set x := riemannNode M with hxdef
  set ω := continuityModulus g (2 * Real.pi / M) with hωdef
  -- Step 0: 分点の両端と区間の長さ
  have hx0 : x 0 = 0 := by
    change 2 * Real.pi * ((0 : ℕ) : ℝ) / M = 0
    rw [Nat.cast_zero, real_times_zero_is_zero, zero_div]                       -- `x_ν` の定義と四則
  have hxM : x M = 2 * Real.pi := by
    simp only [hxdef, riemannNode]; generalize 2 * Real.pi = L; field_simp                                -- `x_ν` の定義と四則
  have hxstep : ∀ μ, 1 ≤ μ → x μ - x (μ - 1) = 2 * Real.pi / M := by
    intro μ hμ
    simp only [hxdef, riemannNode]
    rw [inclusion_zz_to_rr_preserves_difference_natCast _ _ hμ, inclusion_zz_to_rr_of_one]
    generalize 2 * Real.pi = L
    field_simp
    ring                                                                      -- `x_ν` の定義と四則
  -- Step 0: 積分を区間ごとに分ける（積分の基本性質の区間加法性）
  have hsplit : ∫ t in (0:ℝ)..(2 * Real.pi), g t
      = ∑ μ ∈ Finset.Icc 1 M, ∫ t in (x (μ - 1))..(x μ), g t := by
    have h := intervalIntegral.sum_integral_adjacent_intervals
      (f := g) (μ := volume) (a := x) (n := M) (fun k _ => hg.intervalIntegrable _ _)
    rw [hx0, hxM] at h
    rw [← h, sum_Icc_one_eq_sum_range]
    simp only [Nat.add_sub_cancel]
  -- Step 0: `I_μ ⊂ [0,2π]`
  have hIsub : ∀ μ ∈ Finset.Icc 1 M, 0 ≤ x (μ - 1) ∧ x μ ≤ 2 * Real.pi := by
    intro μ hμ
    obtain ⟨h1, h2⟩ := Finset.mem_Icc.1 hμ
    refine ⟨?_, ?_⟩
    · calc (0 : ℝ) = 2 * Real.pi / M * 0 := by ring                          -- `ℝ` の四則
        _ ≤ 2 * Real.pi / M * ((μ - 1 : ℕ) : ℝ) :=
            mul_le_mul_of_nonneg_left (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 _ (Nat.zero_le _))) hL.le              -- `0 ≤ μ-1` に `2π/M` を掛ける
        _ = x (μ - 1) := by simp only [hxdef, riemannNode]; ring              -- `x_ν` の定義
    · calc x μ = 2 * Real.pi / M * (μ : ℝ) := by
            simp only [hxdef, riemannNode]; ring                              -- `x_ν` の定義
        _ ≤ 2 * Real.pi / M * (M : ℝ) :=
            mul_le_mul_of_nonneg_left (inclusion_zz_to_rr_is_monotone_natCast _ _ h2) hL.le           -- `μ ≤ M` に `2π/M` を掛ける
        _ = 2 * Real.pi := by generalize 2 * Real.pi = L; field_simp                                      -- `ℝ` の四則
  -- Step 2: 代表点が区間に入ること
  have htag : ∀ μ ∈ Finset.Icc 1 M,
      x (μ - 1) ≤ tagPoint δ M μ ∧ tagPoint δ M μ ≤ x μ := by
    intro μ hμ
    have h1 : 1 ≤ μ := (Finset.mem_Icc.1 hμ).1
    -- 準備: `0 ≤ (2π/M)(1-δ) ≤ 2π/M`
    have q1 : 0 ≤ 2 * Real.pi / M * (1 - δ) := mul_nonneg hL.le (by linarith)
    have q2 : 2 * Real.pi / M * (1 - δ) ≤ 2 * Real.pi / M := by
      have := mul_le_mul_of_nonneg_left (show 1 - δ ≤ 1 by linarith) hL.le
      rwa [mul_one] at this
    have hdecomp : tagPoint δ M μ = x (μ - 1) + 2 * Real.pi / M * (1 - δ) := by
      simp only [tagPoint, hxdef, riemannNode]
      rw [inclusion_zz_to_rr_preserves_difference_natCast _ _ h1, inclusion_zz_to_rr_of_one]
      generalize 2 * Real.pi = L
      field_simp
      ring                                                                    -- 定義と `ℝ` の四則
    refine ⟨?_, ?_⟩
    · rw [hdecomp]; linarith                                                  -- 準備の第一の不等式
    · rw [hdecomp]; linarith [hxstep μ h1]                                    -- 準備の第二と Step 0
  -- Step 3: 各区間での誤差
  have hterm : ∀ μ ∈ Finset.Icc 1 M,
      |(∫ t in (x (μ - 1))..(x μ), g t) - 2 * Real.pi / M * g (tagPoint δ M μ)|
        ≤ 2 * Real.pi / M * ω := by
    intro μ hμ
    have h1 : 1 ≤ μ := (Finset.mem_Icc.1 hμ).1
    obtain ⟨hlo, hhi⟩ := hIsub μ hμ
    obtain ⟨hc1, hc2⟩ := htag μ hμ
    have hlen : x μ - x (μ - 1) = 2 * Real.pi / M := hxstep μ h1
    have hle : x (μ - 1) ≤ x μ := by linarith
    -- Step 2: `t^{(M)}_μ ∈ [0,2π]`
    have hcmem : tagPoint δ M μ ∈ Icc 0 (2 * Real.pi) := ⟨by linarith, by linarith⟩
    obtain ⟨hbdd, -, -⟩ := continuityModulus_well_defined_nonneg hg hL
    -- `t ∈ I_μ` なら `|g(t) - g(t^{(M)}_μ)|` は `ω(2π/M)` の定義の集合の元で、`ω(2π/M)` 以下
    have hinω : ∀ t ∈ Icc (x (μ - 1)) (x μ), |g t - g (tagPoint δ M μ)| ≤ ω := by
      intro t ht
      have htmem : t ∈ Icc 0 (2 * Real.pi) := ⟨by linarith [ht.1], by linarith [ht.2]⟩
      -- Step 2: `|t - t^{(M)}_μ| ≤ 2π/M`（`t ≥ t^{(M)}_μ` と `t < t^{(M)}_μ` に分ける）
      have hdist : |t - tagPoint δ M μ| ≤ 2 * Real.pi / M := by
        rcases le_or_gt (tagPoint δ M μ) t with h | h
        · calc |t - tagPoint δ M μ| = t - tagPoint δ M μ := abs_of_nonneg (by linarith)
            _ ≤ x μ - tagPoint δ M μ := by linarith [ht.2]                     -- `t ≤ x_μ`
            _ ≤ x μ - x (μ - 1) := by linarith                                 -- `x_{μ-1} ≤ t^{(M)}_μ`
            _ = 2 * Real.pi / M := hlen                                        -- Step 0
        · calc |t - tagPoint δ M μ| = tagPoint δ M μ - t := by
                rw [(real_abs_of_nonneg_and_of_neg _).2.1 (by linarith)]; ring
            _ ≤ x μ - t := by linarith                                         -- `t^{(M)}_μ ≤ x_μ`
            _ ≤ x μ - x (μ - 1) := by linarith [ht.1]                          -- `x_{μ-1} ≤ t`
            _ = 2 * Real.pi / M := hlen                                        -- Step 0
      exact le_csSup hbdd ⟨t, htmem, tagPoint δ M μ, hcmem, hdist, rfl⟩        -- 上限は元以上
    -- 集合 `{|g(t) - g(t^{(M)}_μ)| | t ∈ I_μ}` とその上限 `sup_{t∈I_μ}|g(t) - g(t^{(M)}_μ)|`
    set S : Set ℝ := {r | ∃ t ∈ Icc (x (μ - 1)) (x μ), |g t - g (tagPoint δ M μ)| = r} with hSdef
    -- `t = t^{(M)}_μ ∈ I_μ` のとき値は `0` なので、集合は空でない
    have hSne : S.Nonempty := ⟨0, tagPoint δ M μ, ⟨hc1, hc2⟩, by simp⟩
    -- 集合は `ω(2π/M)` を上界に持つ
    have hSbdd : BddAbove S := ⟨ω, by rintro r ⟨t, ht, rfl⟩; exact hinω t ht⟩
    -- 上限の存在: `sup_{t∈I_μ}|g(t) - g(t^{(M)}_μ)| ∈ ℝ`
    set s := sSup S with hsdef
    -- 上限は上界以下: `sup_{t∈I_μ}|g(t) - g(t^{(M)}_μ)| ≤ ω(2π/M)`
    have hsω : s ≤ ω := csSup_le hSne (by rintro r ⟨t, ht, rfl⟩; exact hinω t ht)
    -- `t ∈ I_μ` なら `|g(t) - g(t^{(M)}_μ)| ≤ sup_{t∈I_μ}|g(t) - g(t^{(M)}_μ)|`（上限は元以上）
    have hbound : ∀ t ∈ Set.uIoc (x (μ - 1)) (x μ), ‖g t - g (tagPoint δ M μ)‖ ≤ s := by
      intro t ht
      rw [Set.uIoc_of_le hle] at ht
      exact le_csSup hSbdd ⟨t, ⟨ht.1.le, ht.2⟩, rfl⟩
    have hnorm : |∫ t in (x (μ - 1))..(x μ), (g t - g (tagPoint δ M μ))| ≤ s * |x μ - x (μ - 1)| :=
      intervalIntegral.norm_integral_le_of_norm_le_const hbound
    rw [hlen, abs_of_pos hL] at hnorm
    calc |(∫ t in (x (μ - 1))..(x μ), g t) - 2 * Real.pi / M * g (tagPoint δ M μ)|
        = |(∫ t in (x (μ - 1))..(x μ), g t)
            - ∫ _t in (x (μ - 1))..(x μ), g (tagPoint δ M μ)| := by
          rw [intervalIntegral.integral_const, hlen, smul_eq_mul]           -- 積分の基本性質 の定数の積分
      _ = |∫ t in (x (μ - 1))..(x μ), (g t - g (tagPoint δ M μ))| := by
          rw [intervalIntegral.integral_sub (hg.intervalIntegrable _ _)
            intervalIntegrable_const]                                        -- 積分の線型性
      _ ≤ s * (2 * Real.pi / M) := hnorm                                     -- 積分の基本性質 `|∫_I f| ≤ len(I) sup_I |f|`
      _ = 2 * Real.pi / M * s := by ring
      _ ≤ 2 * Real.pi / M * ω := mul_le_mul_of_nonneg_left hsω hL.le         -- 上限は上界以下
  -- Step 4: 総和
  have htotal : |(∫ t in (0:ℝ)..(2 * Real.pi), g t)
      - 2 * Real.pi / M * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)| ≤ 2 * Real.pi * ω := by
    calc |(∫ t in (0:ℝ)..(2 * Real.pi), g t)
          - 2 * Real.pi / M * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)|
        = |(∑ μ ∈ Finset.Icc 1 M, ∫ t in (x (μ - 1))..(x μ), g t)
            - 2 * Real.pi / M * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)| := by
          rw [hsplit]                                                        -- Step 0 の分けた式
      _ = |(∑ μ ∈ Finset.Icc 1 M, ∫ t in (x (μ - 1))..(x μ), g t)
            - ∑ μ ∈ Finset.Icc 1 M, 2 * Real.pi / M * g (tagPoint δ M μ)| := by
          rw [sum_Icc_one_eq_sum_fin (fun μ => 2 * Real.pi / M * g (tagPoint δ M μ)),
            sum_Icc_one_eq_sum_fin (fun μ => g (tagPoint δ M μ)), finite_sum_of_real_scalar_multiples]
                                            -- 分配法則
      _ = |∑ μ ∈ Finset.Icc 1 M, ((∫ t in (x (μ - 1))..(x μ), g t)
            - 2 * Real.pi / M * g (tagPoint δ M μ))| := by
          rw [sum_Icc_one_eq_sum_fin (fun μ => ∫ t in (x (μ - 1))..(x μ), g t),
            sum_Icc_one_eq_sum_fin (fun μ => 2 * Real.pi / M * g (tagPoint δ M μ)),
            sum_Icc_one_eq_sum_fin (fun μ => (∫ t in (x (μ - 1))..(x μ), g t)
              - 2 * Real.pi / M * g (tagPoint δ M μ)), finite_sum_of_real_differences]
                                    -- 和の差は差の和
      _ ≤ ∑ μ ∈ Finset.Icc 1 M, |(∫ t in (x (μ - 1))..(x μ), g t)
            - 2 * Real.pi / M * g (tagPoint δ M μ)| := by
          rw [sum_Icc_one_eq_sum_fin, sum_Icc_one_eq_sum_fin]
          exact finite_sum_of_real_numbers_triangle_inequality M _           -- `finite_sum_of_real_numbers_triangle_inequality`
      _ ≤ ∑ _μ ∈ Finset.Icc 1 M, 2 * Real.pi / M * ω := by
          rw [sum_Icc_one_eq_sum_fin, sum_Icc_one_eq_sum_fin]
          exact finite_sum_of_real_numbers_is_monotone M _ _ fun k =>
            hterm (k + 1) (Finset.mem_Icc.2 ⟨Nat.le_add_left 1 k, k.2⟩)
                                      -- Step 3 の評価
      _ = M * (2 * Real.pi / M * ω) := by
          rw [sum_Icc_one_eq_sum_fin, finite_sum_of_constant_real_number M _ (Nat.pos_of_ne_zero hM),
            Int.cast_natCast]
          -- 同一の項の `M` 個の和
      _ = 2 * Real.pi * ω := by generalize 2 * Real.pi = L; field_simp                                   -- `ℝ` の四則
  -- Step 5: 主張の評価
  set S := ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ) with hS
  set I := ∫ t in (0:ℝ)..(2 * Real.pi), g t with hI
  have hpine : (2 : ℝ) * Real.pi ≠ 0 := ne_of_gt hpi
  calc |1 / (M : ℝ) * S - 1 / (2 * Real.pi) * I|
      = |1 / (2 * Real.pi) * (2 * Real.pi / M) * S - 1 / (2 * Real.pi) * I| := by
        congr 2; generalize 2 * Real.pi = L at hpine ⊢; field_simp                                                  -- `1/M = (1/2π)(2π/M)`
    _ = |1 / (2 * Real.pi) * (2 * Real.pi / M * S - I)| := by ring_nf        -- 分配法則
    _ = 1 / (2 * Real.pi) * |2 * Real.pi / M * S - I| := by
        rw [real_abs_of_product, abs_of_pos (one_div_real_pos hpi)]  -- `|cy| = c|y|`
    _ = 1 / (2 * Real.pi) * |I - 2 * Real.pi / M * S| := by rw [abs_sub_comm]  -- `|-y| = |y|`
    _ ≤ 1 / (2 * Real.pi) * (2 * Real.pi * ω) :=
        mul_le_mul_of_nonneg_left htotal (one_div_real_pos hpi).le                     -- Step 4 に `1/2π` を掛ける
    _ = ω := by generalize 2 * Real.pi = L at hpine ⊢; field_simp                                                   -- `ℝ` の四則

/-- **`riemann_sum_to_integral` の主張「`ω(h) → 0 (h → +0)`」**（人手証明 Step 6 の前半）:
任意の `ε > 0` に `η > 0` があり、`0 < h ≤ η` なら `0 ≤ ω(h) ≤ ε`。 -/
theorem continuityModulus_tendsto_zero {g : ℝ → ℝ} (hg : Continuous g) {ε : ℝ} (hε : 0 < ε) :
    ∃ η : ℝ, 0 < η ∧ ∀ h : ℝ, 0 < h → h ≤ η →
      0 ≤ continuityModulus g h ∧ continuityModulus g h ≤ ε := by
  -- 一様連続性を `ε` で適用して `η_0` を取る
  obtain ⟨η₀, hη₀, hη₀g⟩ := uniform_continuity_on_zero_two_pi hg hε
  refine ⟨η₀, hη₀, fun h hh hhη => ?_⟩
  obtain ⟨-, hne, hnn⟩ := continuityModulus_well_defined_nonneg hg hh         -- Step 1
  refine ⟨hnn, csSup_le hne ?_⟩                                               -- 上限は上界以下
  rintro r ⟨s, hs, t, ht, hst, rfl⟩
  exact hη₀g s hs t ht (le_trans hst hhη)                                     -- `|s-t| ≤ h ≤ η_0`

/-- **人手証明 `riemann_sum_to_integral` の結論**:
`(1/M)Σ_{μ=1}^{M} g(t^{(M)}_μ) → (1/2π)∫_0^{2π} g`（人手証明 Step 6）。

`δ ∈ [0,1]` は任意なので、整数運動量（`δ = 0`）でも半整数運動量（`δ = 1/2`）でも
極限は同じ値である（`riemann_sum_to_integral_indep_delta`）。 -/
theorem riemann_sum_to_integral
    {g : ℝ → ℝ} (hg : Continuous g) {δ : ℝ} (hδ0 : 0 ≤ δ) (hδ1 : δ ≤ 1) :
    Tendsto (fun M : ℕ => 1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ))
      atTop (𝓝 (1 / (2 * Real.pi) * ∫ t in (0:ℝ)..(2 * Real.pi), g t)) := by
  have hpi : (0 : ℝ) < 2 * Real.pi := real_product_of_positives_is_positive _ _ (by norm_num) pi_is_positive
  rw [Metric.tendsto_atTop]
  intro ε hε
  -- `ω(h) → 0` を `ε/2` で適用して `η_0` を取る（Lean の `Tendsto` は `< ε` の形なので `ε/2` で行う）
  obtain ⟨η₀, hη₀, hω⟩ := continuityModulus_tendsto_zero hg (half_pos hε)
  -- `N := ⌊2π/η_0⌋ + 1`（`ℝ` のアルキメデス性）
  refine ⟨⌊2 * Real.pi / η₀⌋₊ + 1, fun M hM => ?_⟩
  -- `M ≥ ⌊2π/η_0⌋ + 1 > 2π/η_0`
  have hMgt : 2 * Real.pi / η₀ < M :=
    lt_of_lt_of_le (Nat.lt_floor_add_one _) (by
      rw [← inclusion_zz_to_rr_succ]
      exact inclusion_zz_to_rr_is_monotone_natCast _ _ hM)
  have hMpos : (0 : ℝ) < M := lt_trans (div_real_pos hpi hη₀) hMgt
  have hM0 : M ≠ 0 := by
    intro h; rw [h, Nat.cast_zero] at hMpos; exact lt_irrefl _ hMpos
  -- `2π/M < η_0`
  have hlt : 2 * Real.pi / M < η₀ := by
    calc 2 * Real.pi / M = η₀ / M * (2 * Real.pi / η₀) := by generalize 2 * Real.pi = L; field_simp      -- `ℝ` の四則
      _ < η₀ / M * M := mul_lt_mul_of_pos_left hMgt (div_real_pos hη₀ hMpos)          -- `2π/η_0 < M` に `η_0/M` を掛ける
      _ = η₀ := by field_simp                                                -- `ℝ` の四則
  rw [Real.dist_eq]
  calc |1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ M μ)
        - 1 / (2 * Real.pi) * ∫ t in (0:ℝ)..(2 * Real.pi), g t|
      ≤ continuityModulus g (2 * Real.pi / M) :=
        riemann_sum_to_integral_error hg hδ0 hδ1 hM0                          -- Step 5 の評価
    _ ≤ ε / 2 := (hω _ (div_real_pos hpi hMpos) hlt.le).2                             -- 上の `ω` の評価
    _ < ε := half_lt_self hε

/-- 人手証明の「とくに `δ = 0` と `δ = 1/2` のどちらでも極限は同じ値である」。 -/
theorem riemann_sum_to_integral_indep_delta
    {g : ℝ → ℝ} (hg : Continuous g) {δ₁ δ₂ : ℝ}
    (h1 : 0 ≤ δ₁) (h1' : δ₁ ≤ 1) (h2 : 0 ≤ δ₂) (h2' : δ₂ ≤ 1) {L₁ L₂ : ℝ}
    (hL₁ : Tendsto (fun M : ℕ => 1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ₁ M μ))
      atTop (𝓝 L₁))
    (hL₂ : Tendsto (fun M : ℕ => 1 / (M : ℝ) * ∑ μ ∈ Finset.Icc 1 M, g (tagPoint δ₂ M μ))
      atTop (𝓝 L₂)) : L₁ = L₂ := by
  have e1 := real_scalar_limit_is_unique hL₁ (riemann_sum_to_integral hg h1 h1')
  have e2 := real_scalar_limit_is_unique hL₂ (riemann_sum_to_integral hg h2 h2')
  rw [e1, e2]

end Ising2D
