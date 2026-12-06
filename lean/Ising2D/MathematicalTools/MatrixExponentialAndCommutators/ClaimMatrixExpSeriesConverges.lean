/-
# 行列の exp 級数はノルム収束する（具体版）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_000b_claim_matrix_exp_series_converges`、ラベル **`matrix_exp_series_converges`**）

人手の主張: `A ∈ Mat(n, K)`、`S_N(A) := Σ_{m=0}^{N} (1/m!) A^m` について
(1) `Σ_{m=0}^{∞} (1/m!) A^m := lim_{N→∞} S_N(A)` は `Mat(n, K)` に存在する。
(2) `M_A := ‖I‖ + E(‖A‖)`（`E` は `real_exp_series_converges` の極限）とおくと、すべての `N` で `‖S_N(A)‖ ≤ M_A` であり、
    `‖Σ_{m=0}^{∞} (1/m!) A^m‖ ≤ M_A`。

Lean の具体版は `K = ℂ`、`n = 2^{M_col}`（`TensorPow M`）の場合である（使う箇所が `Mat(2^{M_col}, ℂ)` だけのため）。
係数 `1/m!` は `ℂ` の元 `((m! : ℂ))⁻¹`（`def_exp` の具体版 `matExp_hasSum` と同じ書き方）で書く。
ノルムは mathlib の Frobenius ノルム（成分の絶対値の二乗和の `1/2` 乗）で、`def_matrix_norm` の行列ノルム（二乗和の平方根）と値が一致する。
劣乗法性 `Matrix.frobenius_norm_mul` は、値が一致するこのノルムでの人手 `matrix_norm_submultiplicativity` と同じ主張である。
収束は成分ごとの位相（Frobenius ノルムの与える位相と定義として同じ）の `Tendsto` で書く（`def_matrix_norm` の収束との一致は
`tensorPow_sequence_tendsto_iff`）。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 主張の `S_N(A)` | `matExpSeriesPartialSum A N`（和は `Finset.range (N + 1)`） |
| Step 1 の帰納法 `‖A^m‖ ≤ ‖A‖^m`（`m ≥ 1`。`matrix_norm_submultiplicativity`） | `matrix_norm_pow_le_norm_pow` |
| Step 2 の `‖(1/m!)A^m‖ = (1/m!)‖A^m‖`（`matrix_norm_triangle_inequality` (2)） | `matrix_norm_exp_term` |
| Step 2 の 6 行の鎖 `Σ_{m=0}^{N}‖(1/m!)A^m‖ ≤ M_A`（`real_exp_series_converges` の `E_N` の定義と (2)） | `matrix_exp_norm_partial_sum_le` |
| Step 2 の最後の文（非負項で上に有界な実数級数は収束する。`ℝ` の連続性） | 主定理の `hsumm`（mathlib の `summable_of_sum_range_le`） |
| Step 3（`matrix_completeness` (2) の絶対収束判定） | 主定理の (1)（mathlib の `Summable.of_norm`。`Mat(2^M, ℂ)` は完備） |
| Step 4 の有限和の鎖（`matrix_norm_triangle_inequality` (3) を繰り返す、Step 2 の評価） | 主定理の (2) の前半（`norm_sum_le`） |
| Step 4 の無限和の鎖（`matrix_completeness` (2) の後半、Step 2 の評価） | 主定理の (2) の後半（`norm_tsum_le_tsum_norm`・`tsum_le_of_sum_range_le`） |

`ℝ` を使うのは、ノルムが実数で、収束が実数列 `‖·‖` の `0` への収束だからである（`def_matrix_norm`）。

具体的な行列の級数の主張で、使う構造は行列の積・和・スカラー倍とノルムの劣乗法性・完備性だけである。
同じ手順の一般のノルム環での主張は mathlib の指数級数の収束そのものなので、必要十分版は置かない。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpSeriesConverges
import Ising2D.Basic
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.Normed.Ring.InfiniteSum

namespace Ising2D

open Filter Topology

section MatrixExpSeries

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

variable {M : ℕ}

/-- **人手 `matrix_exp_series_converges` の部分和 `S_N(A) := Σ_{m=0}^{N} (1/m!) A^m`**（`K = ℂ`、`n = 2^{M_col}`）。 -/
noncomputable def matExpSeriesPartialSum (A : TensorPow M) (N : ℕ) : TensorPow M :=
  ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • A ^ m

/-- 人手 Step 1: `m ≥ 1` について `‖A^m‖ ≤ ‖A‖^m`（`m` についての帰納法。`m = 1` は等号、
帰納段階は `A^{m+1} = A^mA` と `matrix_norm_submultiplicativity`）。 -/
theorem matrix_norm_pow_le_norm_pow (A : TensorPow M) : ∀ m : ℕ, 1 ≤ m → ‖A ^ m‖ ≤ ‖A‖ ^ m := by
  intro m hm
  induction m, hm using Nat.le_induction with
  | base => rw [pow_one, pow_one]
  | succ m hm ih =>
    calc ‖A ^ (m + 1)‖
        = ‖A ^ m * A‖ := by rw [pow_succ]                   -- `A^{m+1} = A^mA`
      _ ≤ ‖A ^ m‖ * ‖A‖ := Matrix.frobenius_norm_mul _ _      -- ノルムの劣乗法性
      _ ≤ ‖A‖ ^ m * ‖A‖ := mul_le_mul_of_nonneg_right ih (norm_nonneg _)  -- 帰納法の仮定
      _ = ‖A‖ ^ (m + 1) := by rw [pow_succ]                  -- 冪の定義

/-- 人手 Step 2: `‖(1/m!)A^m‖ = (1/m!)‖A^m‖`（`matrix_norm_triangle_inequality` (2)。`1/m! > 0` なので `|1/m!| = 1/m!`）。 -/
theorem matrix_norm_exp_term (A : TensorPow M) (m : ℕ) :
    ‖((m.factorial : ℂ))⁻¹ • A ^ m‖ = ‖A ^ m‖ / (m.factorial : ℝ) := by
  rw [norm_smul, norm_inv, Complex.norm_natCast, inv_mul_eq_div]

/-- 人手 Step 2 の 6 行の鎖: `Σ_{m=0}^{N}‖(1/m!)A^m‖ ≤ ‖I‖ + E(‖A‖) = M_A`（`E` は `real_exp_series_converges` の極限）。 -/
theorem matrix_exp_norm_partial_sum_le (A : TensorPow M) {E : ℝ}
    (hE : Tendsto (realExpPartialSum ‖A‖) atTop (𝓝 E)) (N : ℕ) :
    ∑ m ∈ Finset.range (N + 1), ‖((m.factorial : ℂ))⁻¹ • A ^ m‖ ≤ ‖(1 : TensorPow M)‖ + E := by
  have hreal := (real_exp_series_converges (norm_nonneg A)).2 E hE
  calc ∑ m ∈ Finset.range (N + 1), ‖((m.factorial : ℂ))⁻¹ • A ^ m‖
      = ‖(1 : TensorPow M)‖ + ∑ m ∈ Finset.range N, ‖A ^ (m + 1)‖ / ((m + 1).factorial : ℝ) := by
        -- `m = 0` の項は `‖A^0‖ = ‖I‖`、他の項は上の等式
        rw [Finset.sum_range_succ', add_comm]
        simp only [matrix_norm_exp_term, pow_zero, Nat.factorial_zero, Nat.cast_one, div_one]
    _ ≤ ‖(1 : TensorPow M)‖ + ∑ m ∈ Finset.range N, ‖A‖ ^ (m + 1) / ((m + 1).factorial : ℝ) := by
        -- Step 1
        gcongr with m hm
        exact matrix_norm_pow_le_norm_pow A (m + 1) (Nat.succ_pos m)
    _ = ‖(1 : TensorPow M)‖ + (realExpPartialSum ‖A‖ N - 1) := by
        -- `real_exp_series_converges` の `E_N(a)` の定義（`a → ‖A‖`）で `m = 0` の項は `‖A‖^0/0! = 1`
        rw [realExpPartialSum, Finset.sum_range_succ']
        simp
    _ ≤ ‖(1 : TensorPow M)‖ + realExpPartialSum ‖A‖ N := by
        -- `1 ≥ 0` より `E_N(‖A‖) − 1 ≤ E_N(‖A‖)`
        linarith
    _ ≤ ‖(1 : TensorPow M)‖ + E := by
        -- `real_exp_series_converges` (2)（`a → ‖A‖`）
        linarith [hreal.1 N]

/-- **人手 `matrix_exp_series_converges`**（`K = ℂ`、`n = 2^{M_col}`）:
(1) `S_N(A)` は `Mat(2^{M_col}, ℂ)` で収束する。
(2) `E` を `real_exp_series_converges` の `E_N(‖A‖)` の極限とし `M_A := ‖I‖ + E` とおくと、すべての `N` で `‖S_N(A)‖ ≤ M_A`、
    `S_N(A)` の極限 `L` について `‖L‖ ≤ M_A`。 -/
theorem matrix_exp_series_converges (A : TensorPow M) :
    (∃ L : TensorPow M, Tendsto (matExpSeriesPartialSum A) atTop (𝓝 L))
    ∧ ∀ E : ℝ, Tendsto (realExpPartialSum ‖A‖) atTop (𝓝 E) →
      (∀ N, ‖matExpSeriesPartialSum A N‖ ≤ ‖(1 : TensorPow M)‖ + E)
      ∧ ∀ L : TensorPow M, Tendsto (matExpSeriesPartialSum A) atTop (𝓝 L) → ‖L‖ ≤ ‖(1 : TensorPow M)‖ + E := by
  -- `real_exp_series_converges` (1)（`a → ‖A‖`）: 極限 `E(‖A‖)` が存在する
  obtain ⟨E₀, hE₀⟩ := (real_exp_series_converges (norm_nonneg A)).1.2.2
  -- Step 2 の最後の文: 実数級数 `Σ‖(1/m!)A^m‖` は非負項で `M_A` で上に有界なので収束する（`ℝ` の連続性）
  have hbound : ∀ E : ℝ, Tendsto (realExpPartialSum ‖A‖) atTop (𝓝 E) →
      ∀ n : ℕ, ∑ m ∈ Finset.range n, ‖((m.factorial : ℂ))⁻¹ • A ^ m‖ ≤ ‖(1 : TensorPow M)‖ + E := by
    intro E hE n
    calc ∑ m ∈ Finset.range n, ‖((m.factorial : ℂ))⁻¹ • A ^ m‖
        ≤ ∑ m ∈ Finset.range (n + 1), ‖((m.factorial : ℂ))⁻¹ • A ^ m‖ :=
          Finset.sum_le_sum_of_subset_of_nonneg (Finset.range_subset_range.2 (Nat.le_succ n))
            (fun _ _ _ => norm_nonneg _)
      _ ≤ ‖(1 : TensorPow M)‖ + E := matrix_exp_norm_partial_sum_le A hE n
  have hsumm : Summable (fun m : ℕ => ‖((m.factorial : ℂ))⁻¹ • A ^ m‖) :=
    summable_of_sum_range_le (fun _ => norm_nonneg _) (hbound E₀ hE₀)
  -- Step 3: `matrix_completeness` (2)（絶対収束判定）
  have hS : Summable (fun m : ℕ => ((m.factorial : ℂ))⁻¹ • A ^ m) := hsumm.of_norm
  have htend : Tendsto (matExpSeriesPartialSum A) atTop (𝓝 (∑' m, ((m.factorial : ℂ))⁻¹ • A ^ m)) :=
    (tendsto_add_atTop_iff_nat 1).2 hS.hasSum.tendsto_sum_nat
  refine ⟨⟨_, htend⟩, fun E hE => ⟨fun N => ?_, fun L hL => ?_⟩⟩
  · -- Step 4 の有限和の鎖
    calc ‖matExpSeriesPartialSum A N‖
        ≤ ∑ m ∈ Finset.range (N + 1), ‖((m.factorial : ℂ))⁻¹ • A ^ m‖ :=
          norm_sum_le _ _                                    -- `matrix_norm_triangle_inequality` (3) を繰り返し用いる
      _ ≤ ‖(1 : TensorPow M)‖ + E := matrix_exp_norm_partial_sum_le A hE N  -- Step 2 の評価
  · -- Step 4 の無限和の鎖（`L` は (1) の極限 `Σ_{m=0}^{∞}(1/m!)A^m`。極限の一意性）
    rw [tendsto_nhds_unique hL htend]
    calc ‖∑' m, ((m.factorial : ℂ))⁻¹ • A ^ m‖
        ≤ ∑' m, ‖((m.factorial : ℂ))⁻¹ • A ^ m‖ :=
          norm_tsum_le_tsum_norm hsumm                       -- `matrix_completeness` (2) の後半
      _ ≤ ‖(1 : TensorPow M)‖ + E :=
          tsum_le_of_sum_range_le (fun _ => norm_nonneg _) (hbound E hE)  -- Step 2 の評価

end MatrixExpSeries

end Ising2D
