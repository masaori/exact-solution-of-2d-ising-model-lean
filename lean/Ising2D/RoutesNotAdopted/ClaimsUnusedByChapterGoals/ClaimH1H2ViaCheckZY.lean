/-
# `H_1^{(+)}, H_2` を `check(Z), check(Y)` で表す（**具体版**）

対応する人手証明のラベル: `H1_H2_via_check_Z_Y`
（`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts`（2026-10-31 に本文から参照用ノートへ退避した。この Lean は形式化の記録として残す）の
`evensector_007_claim_H1_H2_via_check_Z_Y`）

**必要十分版は無い。** 整数運動量版 `H1_H2_via_hatZ_hatY`（`RoutesNotAdopted/IntegerMomentum/ClaimH1H2ViaHatZHatY.lean`）
と同じ理由で、この等式は `check(Z), check(Y)` の**具体形（半整数運動量の離散フーリエ変換）**に
本質的に依存しており、抽象化する余地がない。本文の交換関係 `commutator_of_H_and_check_Z_Y`
（`Ising2D/EigenvalueProblem/ReductionToATheta/ClaimCommutatorHCheckZY.lean`）は、人手証明どおり
サイトごとの交換関係から出しており、本ファイルを使わない。

## 原文の主張

  `H_1^{(+)} = (1/M) ∑_{μ=1}^{M} check(Y)_μ check(Z)_{M+1-μ} e^{-iθ~_μ}`
  `H_2       = (1/M) ∑_{μ=1}^{M} check(Z)_{M+1-μ} check(Y)_μ`

## 形式化の方針

整数運動量版（`RoutesNotAdopted/IntegerMomentum/ClaimH1H2ViaHatZHatY.lean`）と同じ 3 段構成:

1. 2 つの和の積を `Y_{k₁} Z_{k₂}`（`Z_{k₁} Y_{k₂}`）の二重和へ展開する
2. `μ` の和を最内へ移し、反周期的指数和（`Ising2D.sum_checkPhase`）で潰す
3. `δ^M` により `k₂` が一意に決まる（`H_1` では `k₂ = nextSite k₁`、`H_2` では `k₂ = k₁`）

**原文が「境界項 `-Y_M Z_1` の符号は `(-1)^1` として自動的に出る」と述べている点**は、
Lean では `expPhase_nextSite`（`e^{-i(k₁-k₂+1)θ~} = lastSign (-1) k₁`）に対応する:
`k₁` が最終サイトのときだけ指数が `M` になり、反周期性 `expPhase (2M) M = -1` で
符号 `-1`（= `H_1^{(+)}` の最終項の係数）が出る。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimConjugateIndex
import Ising2D.RoutesNotAdopted.IntegerMomentum.ClaimH1H2ViaHatZHatY

namespace Ising2D

variable {M : ℕ}

/-- **(2)** の右辺 `e^{ij θ~_μ}` を `e^{-i(-j) θ~_μ} = checkPhase M (-j) μ` と読んだ形。 -/
theorem checkPhase_conj' (hM : M ≠ 0) (k μ : ℤ) :
    checkPhase M k ((M : ℤ) + 1 - μ) = checkPhase M (-k) μ := by
  calc checkPhase M k ((M : ℤ) + 1 - μ)
      = Complex.exp (Complex.I * (((k : ℝ) * thetaTilde M μ : ℝ) : ℂ)) := checkPhase_conj_exp hM k μ
    _ = checkPhase M (-k) μ := by
        rw [checkPhase_eq_exp hM, ← real_inclusion_mul, Complex.ofReal_intCast]
        congr 1
        have hk : ((-k : ℤ) : ℝ) = -(k : ℝ) := by
          calc
            ((-k : ℤ) : ℝ) = (((0 : ℤ) - k : ℤ) : ℝ) := by rw [zero_sub]
            _ = -(k : ℝ) := conj_index_int_neg_real_chain k
        have hkc : ((-k : ℤ) : ℂ) = -(k : ℂ) := by exact_mod_cast hk
        rw [hkc]
        ring

/-- (2) を `2M` 乗根の位相因子で書いた形: `e^{-ij θ~_{M+1-μ}} = exp(2π√-1 · j(2μ-1)/(2M))`。
`(2)` の右辺 `checkPhase M (-j) μ` を `checkPhase` の定義で開いたものである。 -/
theorem checkPhase_conj (hM : M ≠ 0) (k μ : ℤ) :
    checkPhase M k ((M : ℤ) + 1 - μ) = expPhase (2 * M) (-(k * (2 * μ - 1))) := by
  rw [checkPhase_conj' hM, checkPhase_eq_expPhase hM]
  congr 1
  ring

/-- 参照用の指数位相経路で使う `expPhase (2M) M = -1`。 -/
theorem expPhase_two_mul_half (hM : M ≠ 0) : expPhase (2 * M) (M : ℤ) = -1 := by
  have hMC : ((M : ℕ) : ℂ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  have harg : -(2 * (Real.pi : ℂ) * Complex.I * (((M : ℤ) : ℂ))) / ((2 * M : ℕ) : ℂ)
      = -((Real.pi : ℂ) * Complex.I) := by
    push_cast
    field_simp
  rw [expPhase, harg, Complex.exp_neg, Complex.exp_pi_mul_I]
  norm_num

/-- 参照用の指数位相経路で使う `expPhase (2M) (-M) = -1`。 -/
theorem expPhase_two_mul_neg_half (hM : M ≠ 0) : expPhase (2 * M) (-(M : ℤ)) = -1 := by
  rw [show (-(M : ℤ)) = (-1 : ℤ) * (M : ℤ) by ring, expPhase_zpow, expPhase_two_mul_half hM]
  norm_num

/-- 共役添字での `check(Z)` の展開（参照用ノートへ退避した `H1_H2_via_check_Z_Y` の証明の 1 行目）:
`check(Z)_{M+1-μ} = ∑_{k=1}^{M} Z_k e^{ik θ~_μ}`。この退避した経路の記録だけが使う。 -/
theorem checkZ_conj_eq (hM : M ≠ 0) (μ : ℤ) :
    checkZ M ((M : ℤ) + 1 - μ)
      = ∑ k : Fin M, expPhase (2 * M) (-(finIndexToZZ M k * (2 * μ - 1))) • Z k :=
  Finset.sum_congr rfl fun k _ => by rw [checkPhase_conj hM]

/-- 本文から退避した経路の記録の中だけで使う読み替え: `dvd_sub_iff_eq` の人手の添字の差を、Lean の添字の値の差へ戻した形。 -/
private theorem dvd_sub_iff_eq_valInH1H2ViaCheckZY {M : ℕ} (j m : Fin M) :
    ((M : ℤ) ∣ ((j : ℕ) : ℤ) - ((m : ℕ) : ℤ)) ↔ j = m := by
  have h := dvd_sub_iff_eq j m
  simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast, add_sub_add_right_eq_sub] at h
  exact h

/-! ## 本文から退避した経路の記録の中だけで使う、反周期的指数和の閉形式

本文 `antiperiodic_exp_sum` は和を「`k = lM_col` なら `(M_col)_ℂ(-1_ℂ)^l`、`M_col ∤ k` なら `0_ℂ`」と場合分けで述べ、
本文の章の具体版はその二つの場合と「とくに」（`ClaimAntiperiodicExpSum.lean`）だけを使う。下の三つは、場合分けをせずに
定数位相を括り出した閉形式 `∑_{μ=1}^{M} e^{ikθ~_μ} = e^{-iπk/M} M δ^M_{(k,0)}` とその補助で、本文に対応する主張が無く、
この記録の `μ` の和を潰す段だけが使うので、ここに置く。 -/

/-- `∑_{μ=0}^{M-1} exp(-2π√-1 μ k/M) = M δ^M_{(k,0)}`。

`expPhase_sum`（`∑_{μ=1}^{M}`）と値が等しいこと（`μ=0` の項と `μ=M` の項が
どちらも `1`）を、位相因子を 1 つずらして示す。 -/
theorem expPhase_sum_zero_based (hM : M ≠ 0) (k : ℤ) :
    ∑ μ : Fin M, expPhase M (((μ : ℕ) : ℤ) * k) = (M : ℂ) * deltaMod M k 0 := by
  have hterm : ∀ μ : Fin M,
      expPhase M (((μ : ℕ) : ℤ) * k)
        = expPhase M (finIndexToZZ M μ * k) * expPhase M (-k) := by
    intro μ
    rw [← expPhase_add]
    congr 1
    simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    ring
  rw [Finset.sum_congr rfl fun μ _ => hterm μ, ← Finset.sum_mul, expPhase_sum hM]
  by_cases hd : (M : ℤ) ∣ k
  · rw [deltaMod, sub_zero, if_pos hd, mul_one,
      (expPhase_eq_one_iff hM (-k)).2 ((dvd_neg).2 hd), mul_one]
  · rw [deltaMod, sub_zero, if_neg hd, mul_zero, zero_mul]

/-- 反周期的指数和の、定数位相を括り出した閉形式:

  `∑_{μ=1}^{M} e^{i k θ~_μ} = e^{-iπk/M} · M δ^M_{(k,0)}`

（左辺の `e^{ikθ~_μ}` は `checkPhase M (-k) (finIndexToZZ M μ)`。） -/
theorem antiperiodic_exp_sum_closed_form (hM : M ≠ 0) (k : ℤ) :
    ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ)
      = expPhase (2 * M) (-k) * ((M : ℂ) * deltaMod M k 0) := by
  have hterm : ∀ μ : Fin M,
      checkPhase M (-k) (finIndexToZZ M μ)
        = expPhase (2 * M) (-k) * expPhase M (((μ : ℕ) : ℤ) * (-k)) := by
    intro μ
    rw [checkPhase_eq_expPhase hM, ← expPhase_two_mul hM (((μ : ℕ) : ℤ) * (-k)), ← expPhase_add]
    congr 1
    rw [finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    ring
  rw [Finset.sum_congr rfl fun μ _ => hterm μ, ← Finset.mul_sum,
    expPhase_sum_zero_based hM (-k)]
  congr 2
  rw [deltaMod, deltaMod, sub_zero, sub_zero]
  simp only [dvd_neg]

/-- `antiperiodic_exp_sum_closed_form` を、周波数をそのまま（符号を反転せずに）書いた形。 -/
theorem sum_checkPhase (hM : M ≠ 0) (n : ℤ) :
    ∑ μ : Fin M, checkPhase M n (finIndexToZZ M μ)
      = expPhase (2 * M) n * ((M : ℂ) * deltaMod M n 0) := by
  have h := antiperiodic_exp_sum_closed_form hM (-n)
  rw [neg_neg] at h
  rw [h]
  congr 2
  rw [deltaMod, deltaMod, sub_zero, sub_zero]
  simp only [dvd_neg]

/-- 本文から退避した経路の記録の中だけで使う読み替え: `sum_checkPhase` の和の添字の人手の像 `finIndexToZZ M μ` を、Lean の添字の値に 1 を足した形へ戻した形。 -/
private theorem sum_checkPhase_valInH1H2ViaCheckZY (hM : M ≠ 0) (n : ℤ) :
    ∑ μ : Fin M, checkPhase M n (((μ : ℕ) : ℤ) + 1)
      = expPhase (2 * M) n * ((M : ℂ) * deltaMod M n 0) := by
  have h := sum_checkPhase hM n
  simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast] at h
  exact h


/-- **境界の符号が反周期性から出ることの中身**:

  `e^{-i(k₁ - nextSite(k₁) + 1)θ~} = (k₁ が最終サイトなら -1、そうでなければ 1)`

最終サイト以外では指数が `0`（位相因子は `1`）、最終サイトでは指数が `M` になり
反周期性 `expPhase (2M) M = -1` で `H_1^{(+)}` の最終項の係数 `-1` が出る。 -/
theorem expPhase_nextSite (hM : M ≠ 0) (m : Fin M) :
    expPhase (2 * M) (((m : ℕ) : ℤ) - (((nextSite m : Fin M) : ℕ) : ℤ) + 1)
      = lastSign (-1) m := by
  by_cases h : (m : ℕ) + 1 = M
  · rw [nextSite_val_of_last h, lastSign_of_last h,
      show ((m : ℕ) : ℤ) - ((0 : ℕ) : ℤ) + 1 = (M : ℤ) by push_cast; omega,
      expPhase_two_mul_half hM]
  · have hlt : (m : ℕ) + 1 < M := by have := m.isLt; omega
    rw [nextSite_val_of_lt hlt, lastSign_of_not_last h,
      show ((m : ℕ) : ℤ) - (((m : ℕ) + 1 : ℕ) : ℤ) + 1 = 0 by push_cast; ring,
      expPhase_zero]

/-! ## `H_2` -/

/-- **原文第 2 式の形式化**: `H_2 = (1/M) ∑_{μ=1}^{M} check(Z)_{M+1-μ} check(Y)_μ`。 -/
theorem H2_eq_check_sum (hM : M ≠ 0) :
    H2 M = ((M : ℂ))⁻¹ • ∑ μ : Fin M,
      (checkZ M ((M : ℤ) + 1 - (((μ : ℕ) : ℤ) + 1)) * checkY M (((μ : ℕ) : ℤ) + 1)) := by
  have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  have hterm : ∀ μ : Fin M,
      checkZ M ((M : ℤ) + 1 - (((μ : ℕ) : ℤ) + 1)) * checkY M (((μ : ℕ) : ℤ) + 1)
        = ∑ k₁ : Fin M, ∑ k₂ : Fin M,
            checkPhase M (((k₂ : ℕ) : ℤ) - ((k₁ : ℕ) : ℤ)) (((μ : ℕ) : ℤ) + 1) •
              (Z k₁ * Y k₂) := by
    intro μ
    rw [checkZ_conj_eq hM, checkY, sum_smul_mul_sum_smul]
    refine Finset.sum_congr rfl fun k₁ _ => ?_
    refine Finset.sum_congr rfl fun k₂ _ => ?_
    congr 1
    -- `checkZ`・`checkY` の位相の添字は人手の添字の像 `finIndexToZZ M k`。この退避した経路は値で書くので値へ戻す
    simp only [checkPhase_eq_expPhase hM, finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    rw [← expPhase_add]
    congr 1
    ring
  have hinner : ∀ k₁ k₂ : Fin M,
      ∑ μ : Fin M,
          checkPhase M (((k₂ : ℕ) : ℤ) - ((k₁ : ℕ) : ℤ)) (((μ : ℕ) : ℤ) + 1) • (Z k₁ * Y k₂)
        = (expPhase (2 * M) (((k₂ : ℕ) : ℤ) - ((k₁ : ℕ) : ℤ)) *
            ((M : ℂ) * deltaMod M (((k₂ : ℕ) : ℤ) - ((k₁ : ℕ) : ℤ)) 0)) • (Z k₁ * Y k₂) := by
    intro k₁ k₂
    rw [← Finset.sum_smul, sum_checkPhase_valInH1H2ViaCheckZY hM]
  have houter : ∀ k₁ : Fin M,
      ∑ k₂ : Fin M,
          (expPhase (2 * M) (((k₂ : ℕ) : ℤ) - ((k₁ : ℕ) : ℤ)) *
            ((M : ℂ) * deltaMod M (((k₂ : ℕ) : ℤ) - ((k₁ : ℕ) : ℤ)) 0)) • (Z k₁ * Y k₂)
        = (M : ℂ) • (Z k₁ * Y k₁) := by
    intro k₁
    rw [Finset.sum_eq_single_of_mem k₁ (Finset.mem_univ _)]
    · rw [sub_self, deltaMod, sub_zero, if_pos (dvd_zero _), mul_one, expPhase_zero, one_mul]
    · intro k₂ _ hk₂
      rw [deltaMod, sub_zero, if_neg (fun hd => hk₂ ((dvd_sub_iff_eq_valInH1H2ViaCheckZY k₂ k₁).1 hd)),
        mul_zero, mul_zero, zero_smul]
  symm
  rw [Finset.sum_congr rfl fun μ _ => hterm μ, Finset.sum_comm,
    Finset.sum_congr rfl fun k₁ (_ : k₁ ∈ Finset.univ) => Finset.sum_comm,
    Finset.sum_congr rfl fun k₁ (_ : k₁ ∈ Finset.univ) =>
      (Finset.sum_congr rfl fun k₂ (_ : k₂ ∈ Finset.univ) => hinner k₁ k₂).trans (houter k₁),
    ← Finset.smul_sum, smul_smul, inv_mul_cancel₀ hMC, one_smul, H2]

/-! ## `H_1^{(+)}` -/

/-- **原文第 1 式の形式化**:
`H_1^{(+)} = (1/M) ∑_{μ=1}^{M} check(Y)_μ check(Z)_{M+1-μ} e^{-iθ~_μ}`。 -/
theorem H1Plus_eq_check_sum (hM : M ≠ 0) :
    H1plus M = ((M : ℂ))⁻¹ • ∑ μ : Fin M,
      checkPhase M 1 (((μ : ℕ) : ℤ) + 1) •
        (checkY M (((μ : ℕ) : ℤ) + 1) *
          checkZ M ((M : ℤ) + 1 - (((μ : ℕ) : ℤ) + 1))) := by
  have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  have hterm : ∀ μ : Fin M,
      checkPhase M 1 (((μ : ℕ) : ℤ) + 1) •
          (checkY M (((μ : ℕ) : ℤ) + 1) *
            checkZ M ((M : ℤ) + 1 - (((μ : ℕ) : ℤ) + 1)))
        = ∑ k₁ : Fin M, ∑ k₂ : Fin M,
            checkPhase M (((k₁ : ℕ) : ℤ) - ((k₂ : ℕ) : ℤ) + 1) (((μ : ℕ) : ℤ) + 1) •
              (Y k₁ * Z k₂) := by
    intro μ
    rw [checkY, checkZ_conj_eq hM, sum_smul_mul_sum_smul, Finset.smul_sum]
    refine Finset.sum_congr rfl fun k₁ _ => ?_
    rw [Finset.smul_sum]
    refine Finset.sum_congr rfl fun k₂ _ => ?_
    rw [smul_smul]
    congr 1
    -- `checkZ`・`checkY` の位相の添字は人手の添字の像 `finIndexToZZ M k`。この退避した経路は値で書くので値へ戻す
    simp only [checkPhase_eq_expPhase hM, finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    rw [← expPhase_add, ← expPhase_add]
    congr 1
    ring
  have hinner : ∀ k₁ k₂ : Fin M,
      ∑ μ : Fin M,
          checkPhase M (((k₁ : ℕ) : ℤ) - ((k₂ : ℕ) : ℤ) + 1) (((μ : ℕ) : ℤ) + 1) •
            (Y k₁ * Z k₂)
        = (expPhase (2 * M) (((k₁ : ℕ) : ℤ) - ((k₂ : ℕ) : ℤ) + 1) *
            ((M : ℂ) * deltaMod M (((k₁ : ℕ) : ℤ) - ((k₂ : ℕ) : ℤ) + 1) 0)) •
              (Y k₁ * Z k₂) := by
    intro k₁ k₂
    rw [← Finset.sum_smul, sum_checkPhase_valInH1H2ViaCheckZY hM]
  have houter : ∀ k₁ : Fin M,
      ∑ k₂ : Fin M,
          (expPhase (2 * M) (((k₁ : ℕ) : ℤ) - ((k₂ : ℕ) : ℤ) + 1) *
            ((M : ℂ) * deltaMod M (((k₁ : ℕ) : ℤ) - ((k₂ : ℕ) : ℤ) + 1) 0)) • (Y k₁ * Z k₂)
        = (M : ℂ) • (lastSign (-1) k₁ • (Y k₁ * Z (nextSite k₁))) := by
    intro k₁
    rw [Finset.sum_eq_single_of_mem (nextSite k₁) (Finset.mem_univ _)]
    · rw [deltaMod, sub_zero,
        if_pos ((dvd_succ_sub_iff_eq_nextSite k₁ (nextSite k₁)).2 rfl), mul_one,
        expPhase_nextSite hM, smul_smul]
      congr 1
      ring
    · intro k₂ _ hk₂
      rw [deltaMod, sub_zero,
        if_neg (fun hd => hk₂ ((dvd_succ_sub_iff_eq_nextSite k₁ k₂).1 hd)),
        mul_zero, mul_zero, zero_smul]
  symm
  rw [Finset.sum_congr rfl fun μ _ => hterm μ, Finset.sum_comm,
    Finset.sum_congr rfl fun k₁ (_ : k₁ ∈ Finset.univ) => Finset.sum_comm,
    Finset.sum_congr rfl fun k₁ (_ : k₁ ∈ Finset.univ) =>
      (Finset.sum_congr rfl fun k₂ (_ : k₂ ∈ Finset.univ) => hinner k₁ k₂).trans (houter k₁),
    ← Finset.smul_sum, smul_smul, inv_mul_cancel₀ hMC, one_smul, H1plus]

end Ising2D
