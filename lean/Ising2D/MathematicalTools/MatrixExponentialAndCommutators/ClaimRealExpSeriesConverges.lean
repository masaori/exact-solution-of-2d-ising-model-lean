/-
# 非負実数の指数級数の収束（具体版）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_000a_claim_real_exp_series_converges`、ラベル **`real_exp_series_converges`**）

人手の主張: `a ∈ ℝ_{≥0}`、`E_N(a) := Σ_{m=0}^{N} a^m/m!` について
(1) `(E_N(a))_N` は単調非減少かつ上に有界であり、収束する（極限を `E(a)` と書く）。
(2) すべての `N` について `E_N(a) ≤ E(a)`。
(3) 剰余 `R_N(a) := E(a) − E_N(a)` は非負で `R_N(a) → 0`。`1 ≤ p ≤ q` について `Σ_{m=p}^{q} a^m/m! ≤ R_{p−1}(a)`。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 主張の `E_N(a)` | `realExpPartialSum a N`（和は `Finset.range (N + 1)`、`m!` は `def_factorial` の `Nat.factorial` の `ℝ` への像） |
| Step 1 の `E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)! ≥ 0` | `realExpPartialSum_succ_sub` と、主定理の (1) の単調性の段 |
| Step 2 の `a^{m+1}/(m+1)! = (a/(m+1))·(a^m/m!) ≤ (1/2)(a^m/m!)`（`m ≥ m_0 ≥ 2a`） | `real_exp_term_succ_le_half` |
| Step 2 の帰納法 `a^{m_0+k}/(m_0+k)! ≤ (1/2)^k a^{m_0}/m_0!` | `real_exp_term_le_geometric` |
| Step 2 の等比数列の和の公式 `Σ_{k=0}^{n}(1/2)^k = 2 − (1/2)^n` | `sum_range_succ_half_pow` |
| Step 2 の 3 行の鎖 `Σ_{m=m_0}^{N} a^m/m! ≤ 2a^{m_0}/m_0!` | `real_exp_tail_le_two_mul_term` |
| Step 2 の上界 `E_N(a) ≤ E_{m_0−1}(a) + 2a^{m_0}/m_0! =: C`（`N ≥ m_0` と `N < m_0` の場合分け） | 主定理の (1) の有界性の段 |
| Step 3（単調非減少で上に有界な実数列は収束する。`ℝ` の連続性） | 主定理の (1) の収束の段（mathlib の `tendsto_atTop_ciSup`。上限の存在が `ℝ` の連続性） |
| Step 4（単調非減少な収束列の極限は上界） | 主定理の (2)（`Monotone.ge_of_tendsto`） |
| Step 5 の `R_N(a) ≥ 0`・`R_N(a) → 0` と 3 行の鎖 | 主定理の (3) |

`Σ_{m=p}^{q}` は Lean の `Finset.Ico p (q + 1)` の和で書く。
`ℝ` を使うのは、主張がそもそも実数の級数の極限についてのものだからである（`ℝ` の連続性による極限の存在）。

実数の具体的な級数の主張で、取り除ける構造が無いので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecificLimits.Basic
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionFactorial

namespace Ising2D

open Filter Topology

/-- **人手 `real_exp_series_converges` の部分和 `E_N(a) := Σ_{m=0}^{N} a^m/m!`**。 -/
noncomputable def realExpPartialSum (a : ℝ) (N : ℕ) : ℝ :=
  ∑ m ∈ Finset.range (N + 1), a ^ m / (m.factorial : ℝ)

/-- 人手 Step 1: `E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)!`。 -/
theorem realExpPartialSum_succ_sub (a : ℝ) (N : ℕ) :
    realExpPartialSum a (N + 1) - realExpPartialSum a N = a ^ (N + 1) / ((N + 1).factorial : ℝ) := by
  rw [realExpPartialSum, realExpPartialSum, Finset.sum_range_succ]
  ring

/-- 人手 Step 2 の 2 行の鎖: `m ≥ m_0`、`m_0 ≥ 2a` なら `a^{m+1}/(m+1)! = (a/(m+1))·(a^m/m!) ≤ (1/2)(a^m/m!)`。 -/
theorem real_exp_term_succ_le_half {a : ℝ} (ha : 0 ≤ a) {m₀ m : ℕ} (hm₀ : 2 * a ≤ (m₀ : ℝ)) (hm : m₀ ≤ m) :
    a ^ (m + 1) / ((m + 1).factorial : ℝ) ≤ (1 / 2) * (a ^ m / (m.factorial : ℝ)) := by
  have hfac : (0 : ℝ) < (m.factorial : ℝ) := by exact_mod_cast Nat.factorial_pos m
  have hm1 : (0 : ℝ) < (m : ℝ) + 1 := by positivity
  have hterm : 0 ≤ a ^ m / (m.factorial : ℝ) := div_nonneg (pow_nonneg ha m) hfac.le
  -- `m + 1 > m_0 ≥ 2a` すなわち `a/(m+1) ≤ 1/2`
  have hratio : a / ((m : ℝ) + 1) ≤ 1 / 2 := by
    rw [div_le_iff₀ hm1]
    have : (m₀ : ℝ) ≤ (m : ℝ) := by exact_mod_cast hm
    linarith
  calc a ^ (m + 1) / ((m + 1).factorial : ℝ)
      = a / ((m : ℝ) + 1) * (a ^ m / (m.factorial : ℝ)) := by
        -- `(m + 1)! = (m + 1)·m!`（`def_factorial`）
        rw [(nat_factorial_zero_and_succ).2 m]
        push_cast
        field_simp
        ring
    _ ≤ (1 / 2) * (a ^ m / (m.factorial : ℝ)) :=
        -- `a/(m+1) ≤ 1/2` と `a^m/m! ≥ 0`
        mul_le_mul_of_nonneg_right hratio hterm

/-- 人手 Step 2 の帰納法: `a^{m_0+k}/(m_0+k)! ≤ (1/2)^k a^{m_0}/m_0!`（`k = 0` は等号、`k → k+1` は
`real_exp_term_succ_le_half` を `m = m_0 + k` に当てる）。 -/
theorem real_exp_term_le_geometric {a : ℝ} (ha : 0 ≤ a) {m₀ : ℕ} (hm₀ : 2 * a ≤ (m₀ : ℝ)) (k : ℕ) :
    a ^ (m₀ + k) / ((m₀ + k).factorial : ℝ) ≤ (1 / 2) ^ k * (a ^ m₀ / (m₀.factorial : ℝ)) := by
  induction k with
  | zero => simp
  | succ k ih =>
    calc a ^ (m₀ + (k + 1)) / ((m₀ + (k + 1)).factorial : ℝ)
        = a ^ (m₀ + k + 1) / ((m₀ + k + 1).factorial : ℝ) := by rw [← add_assoc]
      _ ≤ (1 / 2) * (a ^ (m₀ + k) / ((m₀ + k).factorial : ℝ)) :=
          real_exp_term_succ_le_half ha hm₀ (Nat.le_add_right m₀ k)
      _ ≤ (1 / 2) * ((1 / 2) ^ k * (a ^ m₀ / (m₀.factorial : ℝ))) :=
          mul_le_mul_of_nonneg_left ih (by norm_num)
      _ = (1 / 2) ^ (k + 1) * (a ^ m₀ / (m₀.factorial : ℝ)) := by ring

/-- 人手 Step 2 の等比数列の和の公式: `Σ_{k=0}^{n} (1/2)^k = 2 − (1/2)^n`。 -/
theorem sum_range_succ_half_pow (n : ℕ) :
    ∑ k ∈ Finset.range (n + 1), ((1 : ℝ) / 2) ^ k = 2 - (1 / 2) ^ n := by
  induction n with
  | zero => norm_num
  | succ n ih =>
    rw [Finset.sum_range_succ, ih, pow_succ]
    ring

/-- 人手 Step 2 の 3 行の鎖: `N ≥ m_0` について `Σ_{m=m_0}^{N} a^m/m! ≤ 2a^{m_0}/m_0!`。 -/
theorem real_exp_tail_le_two_mul_term {a : ℝ} (ha : 0 ≤ a) {m₀ : ℕ} (hm₀ : 2 * a ≤ (m₀ : ℝ))
    {N : ℕ} (hN : m₀ ≤ N) :
    ∑ m ∈ Finset.Ico m₀ (N + 1), a ^ m / (m.factorial : ℝ) ≤ 2 * (a ^ m₀ / (m₀.factorial : ℝ)) := by
  have hterm : 0 ≤ a ^ m₀ / (m₀.factorial : ℝ) :=
    div_nonneg (pow_nonneg ha m₀) (by exact_mod_cast (Nat.factorial_pos m₀).le)
  have hlen : N + 1 - m₀ = (N - m₀) + 1 := by omega
  calc ∑ m ∈ Finset.Ico m₀ (N + 1), a ^ m / (m.factorial : ℝ)
      = ∑ k ∈ Finset.range ((N - m₀) + 1), a ^ (m₀ + k) / ((m₀ + k).factorial : ℝ) := by
        rw [Finset.sum_Ico_eq_sum_range, hlen]
    _ ≤ ∑ k ∈ Finset.range ((N - m₀) + 1), (1 / 2) ^ k * (a ^ m₀ / (m₀.factorial : ℝ)) :=
        -- 各項へ直前の評価 `a^{m_0+k}/(m_0+k)! ≤ (1/2)^k a^{m_0}/m_0!` を適用した
        Finset.sum_le_sum fun k _ => real_exp_term_le_geometric ha hm₀ k
    _ = (a ^ m₀ / (m₀.factorial : ℝ)) * (2 - (1 / 2) ^ (N - m₀)) := by
        -- 等比数列の和の公式
        rw [← Finset.sum_mul, sum_range_succ_half_pow, mul_comm]
    _ ≤ 2 * (a ^ m₀ / (m₀.factorial : ℝ)) := by
        -- `(1/2)^{N−m_0} ≥ 0`
        have : (0 : ℝ) ≤ (1 / 2) ^ (N - m₀) := by positivity
        nlinarith

/-- **人手 `real_exp_series_converges`**（`a ∈ ℝ_{≥0}`）:
(1) `E_N(a)` は単調非減少かつ上に有界で、収束する。
(2) 極限 `E(a)` について、すべての `N` で `E_N(a) ≤ E(a)`。
(3) `R_N(a) := E(a) − E_N(a)` は非負で `R_N(a) → 0`、`1 ≤ p ≤ q` について `Σ_{m=p}^{q} a^m/m! ≤ R_{p−1}(a)`。
(2)(3) は (1) の極限 `E` を受け取って述べる。 -/
theorem real_exp_series_converges {a : ℝ} (ha : 0 ≤ a) :
    (Monotone (realExpPartialSum a)
      ∧ (∃ C : ℝ, ∀ N, realExpPartialSum a N ≤ C)
      ∧ ∃ E : ℝ, Tendsto (realExpPartialSum a) atTop (𝓝 E))
    ∧ ∀ E : ℝ, Tendsto (realExpPartialSum a) atTop (𝓝 E) →
      (∀ N, realExpPartialSum a N ≤ E)
      ∧ ((∀ N, 0 ≤ E - realExpPartialSum a N)
        ∧ Tendsto (fun N => E - realExpPartialSum a N) atTop (𝓝 0)
        ∧ ∀ p q : ℕ, 1 ≤ p → p ≤ q →
          ∑ m ∈ Finset.Ico p (q + 1), a ^ m / (m.factorial : ℝ) ≤ E - realExpPartialSum a (p - 1)) := by
  -- Step 1: 単調非減少（`E_{N+1}(a) − E_N(a) = a^{N+1}/(N+1)! ≥ 0`）
  have hmono : Monotone (realExpPartialSum a) := by
    refine monotone_nat_of_le_succ fun N => ?_
    have h := realExpPartialSum_succ_sub a N
    have hnn : 0 ≤ a ^ (N + 1) / ((N + 1).factorial : ℝ) :=
      div_nonneg (pow_nonneg ha _) (by exact_mod_cast (Nat.factorial_pos _).le)
    linarith
  -- Step 2: 上に有界（Archimedes の原理で `m_0 ≥ 2a`、`m_0 ≥ 1` を取る）
  have hbdd : ∃ C : ℝ, ∀ N, realExpPartialSum a N ≤ C := by
    obtain ⟨k, hk⟩ := exists_nat_ge (2 * a)
    set m₀ := k + 1 with hm₀def
    have hm₀ : 2 * a ≤ (m₀ : ℝ) := by
      rw [hm₀def]; push_cast; linarith
    refine ⟨realExpPartialSum a (m₀ - 1) + 2 * (a ^ m₀ / (m₀.factorial : ℝ)), fun N => ?_⟩
    have hterm : 0 ≤ a ^ m₀ / (m₀.factorial : ℝ) :=
      div_nonneg (pow_nonneg ha m₀) (by exact_mod_cast (Nat.factorial_pos m₀).le)
    by_cases hN : m₀ ≤ N
    · -- `N ≥ m_0`: `E_N(a) = E_{m_0−1}(a) + Σ_{m=m_0}^{N} a^m/m! ≤ C`
      have hsplit : realExpPartialSum a N
          = realExpPartialSum a (m₀ - 1) + ∑ m ∈ Finset.Ico m₀ (N + 1), a ^ m / (m.factorial : ℝ) := by
        rw [realExpPartialSum, realExpPartialSum, Nat.sub_add_cancel (by omega : 1 ≤ m₀)]
        exact (Finset.sum_range_add_sum_Ico _ (by omega : m₀ ≤ N + 1)).symm
      rw [hsplit]
      linarith [real_exp_tail_le_two_mul_term ha hm₀ hN]
    · -- `N < m_0`: Step 1 より `E_N(a) ≤ E_{m_0−1}(a) ≤ C`
      have := hmono (show N ≤ m₀ - 1 by omega)
      linarith
  -- Step 3: 単調非減少で上に有界な実数列は収束する（`ℝ` の連続性）
  have hconv : ∃ E : ℝ, Tendsto (realExpPartialSum a) atTop (𝓝 E) := by
    obtain ⟨C, hC⟩ := hbdd
    exact ⟨_, tendsto_atTop_ciSup hmono ⟨C, by rintro _ ⟨N, rfl⟩; exact hC N⟩⟩
  refine ⟨⟨hmono, hbdd, hconv⟩, fun E hE => ?_⟩
  -- Step 4: (2) 単調非減少な収束列の極限は上界
  have hle : ∀ N, realExpPartialSum a N ≤ E := fun N => hmono.ge_of_tendsto hE N
  refine ⟨hle, fun N => sub_nonneg.mpr (hle N), ?_, ?_⟩
  · -- Step 5: `R_N(a) → 0`
    have h := (tendsto_const_nhds (x := E)).sub hE
    simpa using h
  · -- Step 5 の 3 行の鎖
    intro p q hp hpq
    calc ∑ m ∈ Finset.Ico p (q + 1), a ^ m / (m.factorial : ℝ)
        = realExpPartialSum a q - realExpPartialSum a (p - 1) := by
          -- `E_N(a) = Σ_{m=0}^{N} a^m/m!` の差
          rw [realExpPartialSum, realExpPartialSum, Nat.sub_add_cancel hp,
            ← Finset.sum_range_add_sum_Ico _ (by omega : p ≤ q + 1)]
          ring
      _ ≤ E - realExpPartialSum a (p - 1) := by
          -- (2)
          linarith [hle q]

end Ising2D
