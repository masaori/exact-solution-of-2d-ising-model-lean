/-
# `0 ≤ θ − 2nπ < 2π` なる `n ∈ ℤ` の存在と一意性（**具体版**）

参照用ノート: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`
（`calc_formulae_016b_claim_angle_section_existence_uniqueness`、ラベル **`angle_section_existence_uniqueness`**）

人手の証明の段に 1 対 1 に対応させる。
- 存在の記号: `0 < 2π`（`pi_is_positive` の `0 < π` と `0 < 2`）、`t := θ/(2π)`、アルキメデス性で `N > t`・`M > −t`（mathlib の `exists_int_gt`）、
  `S := {m ∈ ℤ | −M ≤ m ≤ N ∧ m ≤ t}`（`Finset.Icc` を条件で絞ったもの）。
- 準備の第一 `−M < t`、第二 `n := max S`（`Finset.max'`。`−M ∈ S` で空でない）、第三 `n ≤ t`、第四 `t < n + 1`（背理法）。
- 下界・上界の鎖を `calc` で写す。
- 一意性: 下からと上からの評価で `−2π < 2(n' − n)π < 2π`、`2π` で割って `−1 < n' − n < 1`、整数なので `n' = n`。

必要十分版は置かない。主張は `ℝ` の特定の数 `π` についての整数の存在と一意性で、`ℝ` の順序体とアルキメデス性
（人手が明示した完備性からの帰結）をそのまま使う。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive

namespace Ising2D

open Real

/-- **人手 `angle_section_existence_uniqueness`**: `θ ∈ ℝ` について `0 ≤ θ − 2nπ < 2π` を満たす `n ∈ ℤ` がただ一つ存在する。 -/
theorem angle_section_existence_uniqueness (θ : ℝ) :
    ∃! n : ℤ, 0 ≤ θ - 2 * (n : ℝ) * π ∧ θ - 2 * (n : ℝ) * π < 2 * π := by
  -- 存在の記号
  have h2pi : 0 < 2 * π := mul_pos two_pos pi_is_positive      -- `pi_is_positive` の `0 < π` と `0 < 2`
  set t : ℝ := θ / (2 * π) with ht
  have hθ : θ = 2 * π * t := by rw [ht, mul_div_cancel₀ θ h2pi.ne']
  obtain ⟨N, hN⟩ := exists_int_gt t                         -- アルキメデス性（`a → t`）
  obtain ⟨M, hM⟩ := exists_int_gt (-t)                      -- アルキメデス性（`a → −t`）
  let S : Finset ℤ := (Finset.Icc (-M) N).filter (fun m => (m : ℝ) ≤ t)
  -- 準備の第一: `−M < t`
  have hMt : ((-M : ℤ) : ℝ) < t := by
    calc ((-M : ℤ) : ℝ) = -(M : ℝ) := Int.cast_neg M
      _ < -(-t) := neg_lt_neg hM                            -- `M > −t` の両辺に `−1` を掛ける
      _ = t := neg_neg t                                    -- `−(−t) = t`
  -- 準備の第二: `n := max S`
  have hS : (-M) ∈ S := by
    refine Finset.mem_filter.2 ⟨Finset.mem_Icc.2 ⟨le_refl _, ?_⟩, hMt.le⟩
    exact_mod_cast (lt_trans hMt hN).le
  set n : ℤ := S.max' ⟨_, hS⟩ with hn
  have hnS : n ∈ S := S.max'_mem _
  -- 準備の第三: `n ≤ t`
  have hnt : (n : ℝ) ≤ t := (Finset.mem_filter.1 hnS).2
  -- 準備の第四: `t < n + 1`
  have htn : t < (n : ℝ) + 1 := by
    by_contra h
    push Not at h
    have hIcc := Finset.mem_Icc.1 (Finset.mem_filter.1 hnS).1
    have hmem : n + 1 ∈ S := by
      refine Finset.mem_filter.2 ⟨Finset.mem_Icc.2 ⟨by omega, ?_⟩, by push_cast; exact h⟩
      have : ((n + 1 : ℤ) : ℝ) < N := by push_cast; exact lt_of_le_of_lt h hN
      exact_mod_cast this.le
    have := S.le_max' _ hmem
    omega
  -- 下界
  have hn1 : 0 ≤ θ - 2 * (n : ℝ) * π := by
    calc (0 : ℝ) = 2 * π * 0 := (mul_zero _).symm             -- `0` との積は `0`
      _ ≤ 2 * π * (t - n) := mul_le_mul_of_nonneg_left (sub_nonneg.2 hnt) h2pi.le
                                                              -- `n ≤ t` より `0 ≤ t − n`、`0 < 2π`
      _ = 2 * π * t - 2 * (n : ℝ) * π := by ring             -- 分配律
      _ = θ - 2 * (n : ℝ) * π := by rw [← hθ]                -- `θ = 2πt`
  -- 上界
  have hn2 : θ - 2 * (n : ℝ) * π < 2 * π := by
    calc θ - 2 * (n : ℝ) * π = 2 * π * t - 2 * (n : ℝ) * π := by rw [← hθ]   -- `θ = 2πt`
      _ = 2 * π * (t - n) := by ring                          -- 分配律
      _ < 2 * π * 1 := mul_lt_mul_of_pos_left (by linarith) h2pi
                                                              -- `t < n + 1` より `t − n < 1`、`0 < 2π`
      _ = 2 * π := mul_one _                                  -- `1` との積は変わらない
  refine ⟨n, ⟨hn1, hn2⟩, ?_⟩
  -- 一意性
  rintro n' ⟨h1, h2⟩
  have hlo : 2 * π * (-1) < 2 * π * ((n' : ℝ) - n) := by
    calc 2 * π * (-1) = 0 - 2 * π := by ring
      _ < (θ - 2 * (n : ℝ) * π) - (θ - 2 * (n' : ℝ) * π) := by linarith
                                                            -- `0 ≤ θ − 2nπ` と `θ − 2n'π < 2π`
      _ = 2 * π * ((n' : ℝ) - n) := by ring                -- 展開すると `2n'π − 2nπ`
  have hhi : 2 * π * ((n' : ℝ) - n) < 2 * π * 1 := by
    calc 2 * π * ((n' : ℝ) - n) = (θ - 2 * (n : ℝ) * π) - (θ - 2 * (n' : ℝ) * π) := by ring
      _ < 2 * π - 0 := by linarith      -- `θ − 2nπ < 2π` と `0 ≤ θ − 2n'π`
      _ = 2 * π * 1 := by ring
  -- `2π` で割って `−1 < n' − n < 1`。この範囲の整数は `0` だけ
  have hlo' : ((-1 : ℤ) : ℝ) < ((n' - n : ℤ) : ℝ) := by
    push_cast; exact lt_of_mul_lt_mul_left hlo h2pi.le
  have hhi' : ((n' - n : ℤ) : ℝ) < ((1 : ℤ) : ℝ) := by
    push_cast; exact lt_of_mul_lt_mul_left hhi h2pi.le
  have := Int.cast_lt.1 hlo'
  have := Int.cast_lt.1 hhi'
  omega

end Ising2D
