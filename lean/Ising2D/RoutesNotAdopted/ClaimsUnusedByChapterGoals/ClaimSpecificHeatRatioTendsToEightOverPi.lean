/-
# `lim_{K→K_c} f''(K)/log(1/|K-K_c|) = 8/π`（比熱の対数発散の係数。**具体版**）

対応する人手証明: `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の
`note_critical_012_theorem_specific_heat_log_divergence_ratio_tends_to_eight_over_pi_unused_by_chapter_goals`
（2026-12-01 に、本文 `specific_heat_log_divergence` の「とくに両側の評価と、係数 8/π の対数発散」の側と証明の Step 8 を
参照用ノートへ退避した。この Lean は形式化の記録として残す）。

本文の到達点の証明は、どれもこの主張を引かない（臨界点の主張は `specific_heat_log_divergence` の 49 の評価だけを使う）。
- `Ising2D.fSecond_ge`: 45 の評価の片側を取った下からの評価（ノートの両側の評価そのものではない）。
- `Ising2D.tendsto_log_inv_dist_atTop`・`Ising2D.specific_heat_ratio_tendsto`: ノートの Step 8。
必要十分版は置かない（本文の評価の片側を取ることと、49 の評価を正の分母で割ってはさむことだけである）。
-/
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.TheoremSpecificHeatLogDivergence

namespace Ising2D

open Real Filter
open scoped Topology

/-- **45 の評価の下側**（`specific_heat_log_divergence` から）:
`d²f/dK² ≥ (8/π)log(1/|κ(K)|) - 45`。`K → K_c` で `|κ(K)| → 0` なので右辺は `+∞` に発散する。 -/
theorem fSecond_ge {K : ℝ} (hK : K ∈ Dnbhd) (hKc : K ≠ Kc) :
    (8 / Real.pi) * Real.log (1 / |kappaK K|) - 45 ≤ deriv (deriv fFun) K := by
  have h := (specific_heat_log_divergence hK hKc).2.2.2.2
  linarith [(abs_le.1 h).1]

/-- `K → K_c`（`K ≠ K_c`）のとき `log(1/|K-K_c|) → +∞`。 -/
theorem tendsto_log_inv_dist_atTop :
    Tendsto (fun K : ℝ => Real.log (1 / |K - Kc|)) (𝓝[≠] Kc) atTop := by
  have habs : Tendsto (fun K : ℝ => |K - Kc|) (𝓝[≠] Kc) (𝓝[>] 0) := by
    rw [tendsto_nhdsWithin_iff]
    constructor
    · have hs : Tendsto (fun K : ℝ => K - Kc) (𝓝 Kc) (𝓝 0) := by
        have h := (Filter.tendsto_id (x := 𝓝 Kc)).sub
          (tendsto_const_nhds (x := Kc) (f := 𝓝 Kc))
        simpa using h
      have h2 : Tendsto (fun K : ℝ => K - Kc) (𝓝[≠] Kc) (𝓝 0) :=
        hs.mono_left (nhdsWithin_le_nhds (s := {Kc}ᶜ))
      simpa using h2.abs
    · filter_upwards [self_mem_nhdsWithin] with K hK
      exact abs_pos.2 (sub_ne_zero.2 hK)
  have hinv : Tendsto (fun x : ℝ => 1 / x) (𝓝[>] (0:ℝ)) atTop := by
    simpa [one_div] using tendsto_inv_nhdsGT_zero
  exact Real.tendsto_log_atTop.comp (hinv.comp habs)

/-- **ノートの Step 8**（対数発散の係数）:

  `lim_{K → K_c} (d²f/dK²)(K) / log(1/|K-K_c|) = 8/π`。

台は `D \ {K_c}`（`D = [K_c - 1/10, K_c + 1/10]`）に制限する。 -/
theorem specific_heat_ratio_tendsto :
    Tendsto (fun K : ℝ => deriv (deriv fFun) K / Real.log (1 / |K - Kc|))
      (𝓝[Dnbhd \ {Kc}] Kc) (𝓝 (8 / Real.pi)) := by
  have hsub : 𝓝[Dnbhd \ {Kc}] Kc ≤ 𝓝[≠] Kc :=
    nhdsWithin_mono _ (fun x hx => hx.2)
  have hlog : Tendsto (fun K : ℝ => Real.log (1 / |K - Kc|)) (𝓝[Dnbhd \ {Kc}] Kc) atTop :=
    tendsto_log_inv_dist_atTop.mono_left hsub
  -- |ratio - 8/π| ≤ 49 / log(1/|K-K_c|)（log > 0 の範囲で）
  have hbound : ∀ᶠ K in 𝓝[Dnbhd \ {Kc}] Kc,
      |deriv (deriv fFun) K / Real.log (1 / |K - Kc|) - 8 / Real.pi|
        ≤ 49 / Real.log (1 / |K - Kc|) := by
    filter_upwards [self_mem_nhdsWithin, hlog.eventually_gt_atTop 0] with K hK hpos
    have hKD : K ∈ Dnbhd := hK.1
    have hKc : K ≠ Kc := hK.2
    have h49 := specific_heat_log_divergence_dist hKD hKc
    set L : ℝ := Real.log (1 / |K - Kc|) with hL
    have hdiff : deriv (deriv fFun) K / L - 8 / Real.pi
        = (deriv (deriv fFun) K - (8 / Real.pi) * L) / L := by
      field_simp
    rw [hdiff, abs_div, abs_of_pos hpos]
    gcongr
  have hzero : Tendsto (fun K : ℝ => (49:ℝ) / Real.log (1 / |K - Kc|))
      (𝓝[Dnbhd \ {Kc}] Kc) (𝓝 0) := by
    have h0 : Tendsto (fun K : ℝ => (Real.log (1 / |K - Kc|))⁻¹)
        (𝓝[Dnbhd \ {Kc}] Kc) (𝓝 0) := hlog.inv_tendsto_atTop
    have h1 := h0.const_mul (49:ℝ)
    rw [mul_zero] at h1
    exact h1.congr (fun K => (div_eq_mul_inv (49:ℝ) _).symm)
  rw [← tendsto_sub_nhds_zero_iff]
  exact squeeze_zero_norm' (by simpa [Real.norm_eq_abs] using hbound) hzero

/-- Step 8 の準備: `|K-K_c| ≤ exp(-b)` なら `log(1/|K-K_c|) ≥ b`。 -/
private theorem log_inv_dist_ge_of_le_exp_neg {K b : ℝ}
    (hpos : 0 < |K - Kc|) (hsmall : |K - Kc| ≤ Real.exp (-b)) :
    b ≤ Real.log (1 / |K - Kc|) := by
  have hprod : Real.exp b * Real.exp (-b) = 1 := by
    rw [real_scalar_exp_product, add_neg_cancel, real_scalar_exp_zero]
  have hle : Real.exp b ≤ 1 / |K - Kc| := by
    rw [le_div_iff₀ hpos]
    calc Real.exp b * |K - Kc|
        ≤ Real.exp b * Real.exp (-b) :=
          mul_le_mul_of_nonneg_left hsmall (real_exp_positive b).le
      _ = 1 := hprod
  calc b = Real.log (Real.exp b) := (Real.log_exp b).symm
    _ ≤ Real.log (1 / |K - Kc|) := by
      rcases eq_or_lt_of_le hle with heq | hlt
      · rw [← heq]
      · exact (real_log_strictly_increasing (real_exp_positive b)
          (one_div_pos.2 hpos) hlt).le

/-- **人手 `specific_heat_log_divergence` Step 8**: 係数 `8/π` の極限と `f'' → +∞` を、本文の `ε`・`η` と `M`・`η` で述べる。 -/
theorem specific_heat_log_divergence_limits :
    (∀ ε : ℝ, 0 < ε → ∃ η : ℝ, 0 < η ∧
      ∀ K : ℝ, 0 < |K - Kc| → |K - Kc| ≤ η →
        0 < Real.log (1 / |K - Kc|) ∧
        |deriv (deriv fFun) K / Real.log (1 / |K - Kc|) - 8 / Real.pi| ≤ ε) ∧
    (∀ M : ℝ, ∃ η : ℝ, 0 < η ∧
      ∀ K : ℝ, 0 < |K - Kc| → |K - Kc| ≤ η →
        M ≤ deriv (deriv fFun) K) := by
  constructor
  · intro ε hε
    let η : ℝ := min (1/10) (Real.exp (-(49 / ε)))
    refine ⟨η, lt_min (by norm_num) (real_exp_positive _), ?_⟩
    intro K hpos hη
    have hD : K ∈ Dnbhd := by
      have hsmall : |K - Kc| ≤ (1/10 : ℝ) := hη.trans (min_le_left _ _)
      rcases abs_le.mp hsmall with ⟨hl, hu⟩
      exact ⟨by linarith, by linarith⟩
    have hKc : K ≠ Kc := by
      intro heq
      simp [heq] at hpos
    have hLge : 49 / ε ≤ Real.log (1 / |K - Kc|) :=
      log_inv_dist_ge_of_le_exp_neg hpos (hη.trans (min_le_right _ _))
    set L : ℝ := Real.log (1 / |K - Kc|) with hL
    have hLpos : 0 < L := lt_of_lt_of_le (div_pos (by norm_num) hε) hLge
    refine ⟨hLpos, ?_⟩
    have h49 := specific_heat_log_divergence_dist hD hKc
    have hInv : 0 < (1 / L : ℝ) := by
      simpa [one_div] using real_inverse_of_positive_is_positive L hLpos
    calc |deriv (deriv fFun) K / L - 8 / Real.pi|
        = |(1 / L) * (deriv (deriv fFun) K - (8 / Real.pi) * L)| := by
          congr 1
          field_simp
      _ = |1 / L| * |deriv (deriv fFun) K - (8 / Real.pi) * L| :=
          real_abs_of_product _ _
      _ = (1 / L) * |deriv (deriv fFun) K - (8 / Real.pi) * L| := by
          rw [abs_of_pos hInv]
      _ = |deriv (deriv fFun) K - (8 / Real.pi) * L| / L := by ring
      _
        ≤ 49 / L := (div_le_div_of_nonneg_right h49 hLpos.le)
      _ ≤ 49 / (49 / ε) := by
        rw [div_le_div_iff₀ hLpos (div_pos (by norm_num) hε)]
        nlinarith [hLge]
      _ = ε := by field_simp
  · intro M
    let b : ℝ := Real.pi * (M + 49) / 8
    let η : ℝ := min (1/10) (Real.exp (-b))
    refine ⟨η, lt_min (by norm_num) (real_exp_positive _), ?_⟩
    intro K hpos hη
    have hD : K ∈ Dnbhd := by
      have hsmall : |K - Kc| ≤ (1/10 : ℝ) := hη.trans (min_le_left _ _)
      rcases abs_le.mp hsmall with ⟨hl, hu⟩
      exact ⟨by linarith, by linarith⟩
    have hKc : K ≠ Kc := by
      intro heq
      simp [heq] at hpos
    have hLge : b ≤ Real.log (1 / |K - Kc|) :=
      log_inv_dist_ge_of_le_exp_neg hpos (hη.trans (min_le_right _ _))
    have h49 := specific_heat_log_divergence_dist hD hKc
    have hlow : (8 / Real.pi) * Real.log (1 / |K - Kc|) - 49
        ≤ deriv (deriv fFun) K := by linarith [(abs_le.mp h49).1]
    have hcoefpos : 0 < (8:ℝ) / Real.pi :=
      div_pos (by norm_num) pi_is_positive
    calc M = (8 / Real.pi) * b - 49 := by
          dsimp [b]
          field_simp
          ring
      _ ≤ (8 / Real.pi) * Real.log (1 / |K - Kc|) - 49 := by
          nlinarith [hLge]
      _ ≤ deriv (deriv fFun) K := hlow

end Ising2D
