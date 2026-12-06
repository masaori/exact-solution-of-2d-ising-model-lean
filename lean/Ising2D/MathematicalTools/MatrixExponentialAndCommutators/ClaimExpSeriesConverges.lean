/-
# 非負実数の指数級数の収束と、行列の exp 級数のノルム収束（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* `exp_linear_map_000a_claim_real_exp_series_converges`（ラベル `real_exp_series_converges`）
* `exp_linear_map_000b_claim_matrix_exp_series_converges`（ラベル `matrix_exp_series_converges`）

## 人手証明との対応

| 人手の段 | Lean |
| --- | --- |
| `E_N(a) := Σ_{m=0}^{N} a^m/m!` | `realExpPartialSum` |
| `real_exp_series_converges` の Step 1（単調非減少） | `realExpPartialSum_monotone` |
| 同 Step 2 の `a^{m+1}/(m+1)! ≤ (1/2) a^m/m!`（`m ≥ m₀ ≥ 2a`）と `k` の帰納法 | `real_exp_term_succ_le`・`real_exp_term_shift_le` |
| 同 Step 2 の上界 `C = E_{m₀-1}(a) + 2a^{m₀}/m₀!`（等比数列の和） | `realExpPartialSum_bddAbove` |
| 同 Step 3〜5（極限 `E(a)`、`E_N ≤ E`、剰余） | `real_exp_series_converges` |
| `matrix_exp_series_converges` の Step 1（`‖A^m‖ ≤ ‖A‖^m`） | `matrix_exp_series_norm_pow_le` |
| 同 Step 2 の各項の評価と部分和の上界 `M_A` | `matrix_exp_series_term_norm_le`・`matrix_exp_series_norm_sum_le` |
| 同 Step 2 の実数級数の収束 | `matrix_exp_series_norm_summable` |
| 同 Step 3・Step 4 | `matrix_exp_series_converges` |

- 本文の `E(a)` は単調非減少で上に有界な列の極限で、Step 3・Step 4 のとおりそれは上限である。Lean では上限
  `⨆ N, E_N(a)` で置き（`realExpSeriesSum`）、Step 3 で列がそこへ収束することを `tendsto_atTop_ciSup` で示す。
- 行列のノルムは `def_matrix_norm` の Frobenius ノルム（`Matrix.frobeniusNormedRing`）で、主張の中では `letI` で入れる。
  行列の列の収束（主張 (1)）は成分ごとの位相で述べ、これは Frobenius ノルムの与える位相と定義として同じである。
- 本文の `K = ℝ` または `ℂ` は `RCLike 𝕂` の `𝕂` で、行列の添字は有限集合 `m` である。
- 主張 (1) の極限は `def_exp` (1) の `exp(A)`（mathlib の `NormedSpace.exp`、`NormedSpace.exp_eq_tsum`）と書く。
  Step 3 の絶対収束判定（`matrix_completeness` (2)）は `Summable.of_norm`、(2) の無限和の評価（同 (2) の後半）は
  `norm_tsum_le_tsum_norm` である。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Analysis.RCLike.Basic
import Mathlib.Topology.Algebra.InfiniteSum.Real

namespace Ising2D

open Filter Topology Finset
open scoped Nat

set_option backward.isDefEq.respectTransparency false

/-! ## 非負実数の指数級数 -/

/-- 本文 `real_exp_series_converges` の `E_N(a) := Σ_{m=0}^{N} a^m/m!`。 -/
noncomputable def realExpPartialSum (a : ℝ) (N : ℕ) : ℝ :=
  ∑ m ∈ range (N + 1), a ^ m / (m ! : ℝ)

/-- 本文 `real_exp_series_converges` (1) の極限 `E(a)`（Step 3・Step 4 のとおり上限）。 -/
noncomputable def realExpSeriesSum (a : ℝ) : ℝ :=
  ⨆ N, realExpPartialSum a N

/-- 本文 `real_exp_series_converges` の Step 1: `E_{N+1}(a) - E_N(a) = a^{N+1}/(N+1)! ≥ 0`。 -/
theorem realExpPartialSum_monotone {a : ℝ} (ha : 0 ≤ a) : Monotone (realExpPartialSum a) := by
  refine monotone_nat_of_le_succ fun N => ?_
  have hdiff : realExpPartialSum a (N + 1) - realExpPartialSum a N = a ^ (N + 1) / ((N + 1) ! : ℝ) := by
    rw [realExpPartialSum, realExpPartialSum, sum_range_succ _ (N + 1)]
    ring
  have hterm : 0 ≤ a ^ (N + 1) / ((N + 1) ! : ℝ) := by positivity   -- `a ≥ 0` より各項 `≥ 0`
  linarith

/-- 本文 `real_exp_series_converges` の Step 2 の比の評価:
`m + 1 ≥ 2a` なら `a^{m+1}/(m+1)! = (a/(m+1)) · a^m/m! ≤ (1/2) a^m/m!`。 -/
theorem real_exp_term_succ_le {a : ℝ} (ha : 0 ≤ a) {m : ℕ} (hm : 2 * a ≤ (m : ℝ) + 1) :
    a ^ (m + 1) / ((m + 1) ! : ℝ) ≤ (1 / 2) * (a ^ m / (m ! : ℝ)) := by
  have hm1 : (0 : ℝ) < (m : ℝ) + 1 := by positivity
  have hmf : (0 : ℝ) < (m ! : ℝ) := by exact_mod_cast Nat.factorial_pos m
  have hterm : 0 ≤ a ^ m / (m ! : ℝ) := by positivity
  calc a ^ (m + 1) / ((m + 1) ! : ℝ)
      = (a / ((m : ℝ) + 1)) * (a ^ m / (m ! : ℝ)) := by
        -- `(m+1)! = (m+1) · m!`
        rw [Nat.factorial_succ, Nat.cast_mul, pow_succ]
        push_cast
        field_simp
    _ ≤ (1 / 2) * (a ^ m / (m ! : ℝ)) := by
        -- `a/(m+1) ≤ 1/2` と `a^m/m! ≥ 0`
        apply mul_le_mul_of_nonneg_right _ hterm
        rw [div_le_iff₀ hm1]
        linarith

/-- 本文 `real_exp_series_converges` の Step 2 の `k` の帰納法:
`m₀ ≥ 2a` なら `a^{m₀+k}/(m₀+k)! ≤ (1/2)^k a^{m₀}/m₀!`。 -/
theorem real_exp_term_shift_le {a : ℝ} (ha : 0 ≤ a) {m₀ : ℕ} (hm₀ : 2 * a ≤ (m₀ : ℝ)) (k : ℕ) :
    a ^ (m₀ + k) / ((m₀ + k) ! : ℝ) ≤ (1 / 2) ^ k * (a ^ m₀ / (m₀ ! : ℝ)) := by
  induction k with
  | zero => simp                                       -- `k = 0` は等号
  | succ k ih =>
    have hm : 2 * a ≤ ((m₀ + k : ℕ) : ℝ) + 1 := by
      push_cast
      linarith [(Nat.cast_nonneg k : (0 : ℝ) ≤ k)]
    calc a ^ (m₀ + (k + 1)) / ((m₀ + (k + 1)) ! : ℝ)
        = a ^ ((m₀ + k) + 1) / (((m₀ + k) + 1) ! : ℝ) := rfl
      _ ≤ (1 / 2) * (a ^ (m₀ + k) / ((m₀ + k) ! : ℝ)) := real_exp_term_succ_le ha hm
                                                        -- 比の評価を `m = m₀ + k` に
      _ ≤ (1 / 2) * ((1 / 2) ^ k * (a ^ m₀ / (m₀ ! : ℝ))) := by gcongr   -- 帰納法の仮定
      _ = (1 / 2) ^ (k + 1) * (a ^ m₀ / (m₀ ! : ℝ)) := by ring

/-- 本文 `real_exp_series_converges` の Step 2: `(E_N(a))` は上に有界
（Archimedes の原理で `m₀ ≥ 2a` をとり、`m ≥ m₀` の項を等比数列で抑える）。 -/
theorem realExpPartialSum_bddAbove {a : ℝ} (ha : 0 ≤ a) :
    BddAbove (Set.range (realExpPartialSum a)) := by
  obtain ⟨m₀, hm₀⟩ := exists_nat_ge (2 * a)            -- Archimedes の原理
  have hnn : ∀ m : ℕ, 0 ≤ a ^ m / (m ! : ℝ) := fun m => by positivity
  have hc : 0 ≤ a ^ m₀ / (m₀ ! : ℝ) := hnn m₀
  refine ⟨∑ m ∈ range m₀, a ^ m / (m ! : ℝ) + 2 * (a ^ m₀ / (m₀ ! : ℝ)), ?_⟩
  rintro _ ⟨N, rfl⟩
  calc realExpPartialSum a N
      = ∑ m ∈ range (N + 1), a ^ m / (m ! : ℝ) := rfl
    _ ≤ ∑ m ∈ range (m₀ + (N + 1)), a ^ m / (m ! : ℝ) :=
        -- 非負の項を付け加えても和は増えるだけ
        sum_le_sum_of_subset_of_nonneg (range_mono (by omega)) (fun m _ _ => hnn m)
    _ = ∑ m ∈ range m₀, a ^ m / (m ! : ℝ) + ∑ k ∈ range (N + 1), a ^ (m₀ + k) / ((m₀ + k) ! : ℝ) :=
        sum_range_add _ _ _                             -- `m < m₀` と `m = m₀ + k` に分ける
    _ ≤ ∑ m ∈ range m₀, a ^ m / (m ! : ℝ) + ∑ k ∈ range (N + 1), (1 / 2) ^ k * (a ^ m₀ / (m₀ ! : ℝ)) := by
        gcongr with k _
        exact real_exp_term_shift_le ha hm₀ k           -- 各項へ直前の評価を適用
    _ = ∑ m ∈ range m₀, a ^ m / (m ! : ℝ) + (∑ k ∈ range (N + 1), (1 / (2 : ℝ)) ^ k) * (a ^ m₀ / (m₀ ! : ℝ)) := by
        rw [sum_mul]
    _ ≤ ∑ m ∈ range m₀, a ^ m / (m ! : ℝ) + 2 * (a ^ m₀ / (m₀ ! : ℝ)) := by
        gcongr
        exact sum_geometric_two_le _                    -- 等比数列の和 `≤ 2`

/-- **`real_exp_series_converges`**: `a ∈ ℝ_{≥0}` について、(1) `(E_N(a))` は単調非減少かつ上に有界で `E(a)` に収束し、
(2) すべての `N` で `E_N(a) ≤ E(a)`、(3) 剰余 `R_N(a) := E(a) - E_N(a)` は非負で `0` に収束し、`1 ≤ p ≤ q` について
`Σ_{m=p}^{q} a^m/m! ≤ R_{p-1}(a)`。 -/
theorem real_exp_series_converges {a : ℝ} (ha : 0 ≤ a) :
    (Monotone (realExpPartialSum a) ∧ BddAbove (Set.range (realExpPartialSum a))
        ∧ Tendsto (realExpPartialSum a) atTop (𝓝 (realExpSeriesSum a)))
      ∧ (∀ N, realExpPartialSum a N ≤ realExpSeriesSum a)
      ∧ ((∀ N, 0 ≤ realExpSeriesSum a - realExpPartialSum a N)
        ∧ Tendsto (fun N => realExpSeriesSum a - realExpPartialSum a N) atTop (𝓝 0)
        ∧ ∀ p q : ℕ, 1 ≤ p → p ≤ q →
            ∑ m ∈ Ico p (q + 1), a ^ m / (m ! : ℝ) ≤ realExpSeriesSum a - realExpPartialSum a (p - 1)) := by
  have hmono := realExpPartialSum_monotone ha           -- Step 1
  have hbdd := realExpPartialSum_bddAbove ha            -- Step 2
  -- Step 3: 単調非減少かつ上に有界な実数列は収束する（`ℝ` の連続性）
  have hlim : Tendsto (realExpPartialSum a) atTop (𝓝 (realExpSeriesSum a)) :=
    tendsto_atTop_ciSup hmono hbdd
  -- Step 4: 単調非減少な収束列の極限はその上限
  have hle : ∀ N, realExpPartialSum a N ≤ realExpSeriesSum a := fun N => le_ciSup hbdd N
  refine ⟨⟨hmono, hbdd, hlim⟩, hle, fun N => sub_nonneg.2 (hle N), ?_, ?_⟩
  · -- Step 5: `E_N(a) → E(a)` より `R_N(a) → 0`
    simpa using (tendsto_const_nhds (x := realExpSeriesSum a)).sub hlim
  · -- Step 5: `Σ_{m=p}^{q} a^m/m! = E_q(a) - E_{p-1}(a) ≤ E(a) - E_{p-1}(a)`
    intro p q hp hpq
    calc ∑ m ∈ Ico p (q + 1), a ^ m / (m ! : ℝ)
        = realExpPartialSum a q - realExpPartialSum a (p - 1) := by
          rw [sum_Ico_eq_sub _ (by omega), realExpPartialSum, realExpPartialSum, Nat.sub_add_cancel hp]
      _ ≤ realExpSeriesSum a - realExpPartialSum a (p - 1) := by linarith [hle q]

/-! ## 行列の exp 級数 -/

section MatrixExpSeries

variable {𝕂 : Type*} [RCLike 𝕂] {m : Type*} [Fintype m] [DecidableEq m]

/-- **`matrix_exp_series_converges`** の Step 1: `k ≥ 1` について `‖A^k‖ ≤ ‖A‖^k`（ノルムは `def_matrix_norm`）。 -/
theorem matrix_exp_series_norm_pow_le (A : Matrix m m 𝕂) (k : ℕ) (hk : 1 ≤ k) :
    letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
    ‖A ^ k‖ ≤ ‖A‖ ^ k := by
  letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
  induction k, hk using Nat.le_induction with
  | base => rw [pow_one, pow_one]                       -- `k = 1` は等号
  | succ k hk ih =>
    calc ‖A ^ (k + 1)‖
        = ‖A ^ k * A‖ := by rw [pow_succ]               -- `A^{k+1} = A^k A`
      _ ≤ ‖A ^ k‖ * ‖A‖ := norm_mul_le _ _              -- ノルムの劣乗法性（`matrix_norm_submultiplicativity`）
      _ ≤ ‖A‖ ^ k * ‖A‖ := by gcongr                    -- 帰納法の仮定
      _ = ‖A‖ ^ (k + 1) := (pow_succ _ _).symm          -- 冪の定義

/-- 本文 `matrix_exp_series_converges` の Step 2 の各項: `‖(1/k!)A^k‖ = (1/k!)‖A^k‖` で、`k = 0` の項は `‖I‖`、
`k ≥ 1` の項は Step 1 より `‖A‖^k/k!` 以下。 -/
theorem matrix_exp_series_term_norm_le (A : Matrix m m 𝕂) (k : ℕ) :
    letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
    ‖((k ! : 𝕂)⁻¹) • A ^ k‖ ≤ (if k = 0 then ‖(1 : Matrix m m 𝕂)‖ else 0) + ‖A‖ ^ k / (k ! : ℝ) := by
  letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra 𝕂 (Matrix m m 𝕂) := Matrix.frobeniusNormedAlgebra
  have hkf : (0 : ℝ) < (k ! : ℝ) := by exact_mod_cast Nat.factorial_pos k
  -- `‖(1/k!)A^k‖ = (1/k!)‖A^k‖`（`matrix_norm_triangle_inequality` (2)、`1/k! > 0`）
  have hsmul : ‖((k ! : 𝕂)⁻¹) • A ^ k‖ = ‖A ^ k‖ / (k ! : ℝ) := by
    rw [norm_smul, norm_inv, RCLike.norm_natCast, inv_mul_eq_div]
  rw [hsmul]
  rcases Nat.eq_zero_or_pos k with rfl | hk
  · -- `k = 0` の項は `‖A^0‖ = ‖I‖`
    simp only [pow_zero, Nat.factorial_zero, Nat.cast_one, div_one, if_true]
    linarith
  · -- `k ≥ 1` の項は Step 1
    rw [if_neg (Nat.pos_iff_ne_zero.1 hk), zero_add]
    exact div_le_div_of_nonneg_right (matrix_exp_series_norm_pow_le A k hk) hkf.le

/-- 本文 `matrix_exp_series_converges` の Step 2 の部分和の評価: `Σ_{k<n} ‖(1/k!)A^k‖ ≤ ‖I‖ + E(‖A‖) = M_A`
（`real_exp_series_converges` の `E_N(a)` の定義と (2) を `a → ‖A‖` で）。 -/
theorem matrix_exp_series_norm_sum_le (A : Matrix m m 𝕂) (n : ℕ) :
    letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
    ∑ k ∈ range n, ‖((k ! : 𝕂)⁻¹) • A ^ k‖ ≤ ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖ := by
  letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
  have hA : 0 ≤ ‖A‖ := norm_nonneg A
  have hnn : ∀ k : ℕ, 0 ≤ ‖A‖ ^ k / (k ! : ℝ) := fun k => by positivity
  calc ∑ k ∈ range n, ‖((k ! : 𝕂)⁻¹) • A ^ k‖
      ≤ ∑ k ∈ range n, ((if k = 0 then ‖(1 : Matrix m m 𝕂)‖ else 0) + ‖A‖ ^ k / (k ! : ℝ)) :=
        sum_le_sum fun k _ => matrix_exp_series_term_norm_le A k   -- 各項の評価
    _ = (∑ k ∈ range n, (if k = 0 then ‖(1 : Matrix m m 𝕂)‖ else 0))
          + ∑ k ∈ range n, ‖A‖ ^ k / (k ! : ℝ) := sum_add_distrib
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ + realExpPartialSum ‖A‖ n := by
        gcongr
        · -- `k = 0` の項だけが `‖I‖`
          rw [sum_ite_eq' (range n) 0 (fun _ => ‖(1 : Matrix m m 𝕂)‖)]
          split_ifs
          · exact le_rfl
          · exact norm_nonneg _
        · -- `E_n(‖A‖)` は `k ≤ n` の項の和（非負の項を付け加えた）
          exact sum_le_sum_of_subset_of_nonneg (range_mono (Nat.le_succ n)) (fun k _ _ => hnn k)
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖ := by
        gcongr
        exact (real_exp_series_converges hA).2.1 n      -- `real_exp_series_converges` (2)（`a → ‖A‖`）

/-- 本文 `matrix_exp_series_converges` の Step 2: 実数級数 `Σ_k ‖(1/k!)A^k‖` は収束する
（非負項で部分和が `M_A` で上に有界）。 -/
theorem matrix_exp_series_norm_summable (A : Matrix m m 𝕂) :
    letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
    Summable (fun k => ‖((k ! : 𝕂)⁻¹) • A ^ k‖) := by
  letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
  exact summable_of_sum_range_le (fun _ => norm_nonneg _) (matrix_exp_series_norm_sum_le A)

/-- **`matrix_exp_series_converges`**: (1) 部分和 `S_N(A) = Σ_{k=0}^{N} (1/k!)A^k` は `Mat(n,K)` で収束し、その極限が
`def_exp` (1) の `exp(A)` である。(2) `M_A := ‖I‖ + E(‖A‖)` について、すべての `N` で `‖S_N(A)‖ ≤ M_A`、かつ `‖exp(A)‖ ≤ M_A`。 -/
theorem matrix_exp_series_converges (A : Matrix m m 𝕂) :
    Tendsto (fun N => ∑ k ∈ range (N + 1), ((k ! : 𝕂)⁻¹) • A ^ k) atTop (𝓝 (NormedSpace.exp A))
      ∧ (letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
        (∀ N, ‖∑ k ∈ range (N + 1), ((k ! : 𝕂)⁻¹) • A ^ k‖ ≤ ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖)
          ∧ ‖NormedSpace.exp A‖ ≤ ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖) := by
  letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra 𝕂 (Matrix m m 𝕂) := Matrix.frobeniusNormedAlgebra
  haveI : CompleteSpace (Matrix m m 𝕂) := inferInstanceAs (CompleteSpace (m → m → 𝕂))
  have hsum := matrix_exp_series_norm_summable A        -- Step 2
  -- Step 3: 絶対収束する級数は収束し（`matrix_completeness` (2)）、その和が `exp(A)`（`def_exp` (1)）
  have hS : HasSum (fun k => ((k ! : 𝕂)⁻¹) • A ^ k) (NormedSpace.exp A) := by
    rw [NormedSpace.exp_eq_tsum 𝕂]
    exact hsum.of_norm.hasSum
  refine ⟨hS.tendsto_sum_nat.comp (tendsto_add_atTop_nat 1), fun N => ?_, ?_⟩
  · -- Step 4: 有限和は三角不等式（`matrix_norm_triangle_inequality` (3)）と Step 2 の評価
    exact (norm_sum_le _ _).trans (matrix_exp_series_norm_sum_le A (N + 1))
  · -- Step 4: 無限和は `matrix_completeness` (2) の後半と Step 2 の評価
    rw [← hS.tsum_eq]
    exact (norm_tsum_le_tsum_norm hsum).trans
      (Real.tsum_le_of_sum_range_le (fun _ => norm_nonneg _) (matrix_exp_series_norm_sum_le A))

end MatrixExpSeries

end Ising2D
