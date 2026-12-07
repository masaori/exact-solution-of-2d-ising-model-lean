/-
# 零行列の exp は単位行列 `exp(O) = I`（**具体版**）

対応する人手証明のラベル: `theorem_exp_zero`
（`structured-latex/content/003_exp_linear_map.ts` の `exp_linear_map_004_theorem_exp_zero_is_identity`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| 準備 `O^k = O^{k-1}O = O`（`k ≥ 1`。Lean は `k = j + 1`） | `zero_matrix_pow_succ` の `calc` の 2 段 |
| 本体の鎖の 8 行 | `matrix_exp_zero` の `calc` の 8 段 |

- 行列は添字の有限集合 `m` の上の複素行列 `Matrix m m ℂ` で述べる（人手の `Mat(d, ℂ)` の `d` 個の添字。`Mat(2^M, ℂ)` の
  `TensorPow M` もそのまま受ける）。人手の `d ≥ 1` は証明に使わないので仮定に置かない。
- 行列の `exp` は `def_exp` (1) の級数で、Lean は mathlib の `NormedSpace.exp`。鎖の 1 行目の「exp の定義」は
  `NormedSpace.exp_eq_tsum`（級数 `Σ (n!)⁻¹ Oⁿ` の和）で、2 行目の「収束級数」の収束は `matrix_exp_series_converges` の
  Step 2 の結論 `summable_norm_matrix_exp_term`（項のノルムの級数の収束）から絶対収束判定で受ける。ノルムは `def_matrix_norm` の Frobenius ノルム（`Matrix.frobeniusNormedRing`）で、完備性は成分ごとの位相の積のもの
  （`ClaimMatrixExpSeriesConverges.lean` と同じく明示する）。
- 鎖の 6 行目の実数の級数 `Σ_{n≥1} 1/n!` の収束は、本文の主張の指示どおり `real_exp_series_converges` を引数 `1` に当てた
  (2) の `E_N(1) ≤ E(1)` から、非負の項の部分和が上に有界であることで受ける（`summable_inv_factorial_succ`）。
- 零行列の積・スカラー倍・和（演算律の章の `zero_matrix_is_right_zero_of_mat_mult`・`scalar_multiple_of_zero_matrix`・
  `matrix_plus_zero_matrix`）は、具体版が添字 `Fin n` に限るので、mathlib の `mul_zero`・`smul_zero`・`add_zero` で受ける。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges

namespace Ising2D

open Filter Topology
open scoped Nat

variable {m : Type*} [Fintype m] [DecidableEq m]

/-- **`theorem_exp_zero`** の準備: `k ∈ ℤ_{≥1}` について `O^k = O`（Lean は `k = j + 1`）。 -/
theorem zero_matrix_pow_succ (j : ℕ) : (0 : Matrix m m ℂ) ^ (j + 1) = 0 :=
  calc (0 : Matrix m m ℂ) ^ (j + 1)
      = (0 : Matrix m m ℂ) ^ j * 0 := pow_succ _ _                      -- `def_exp` (1) の `A^{m+1} := A^m A`
    _ = 0 := mul_zero _                                                 -- `zero_matrix_is_right_zero_of_mat_mult`

/-- **`theorem_exp_zero`** の鎖の 6 行目の実数の級数 `Σ_{n≥1} 1/n!` は収束する（`real_exp_series_converges` を引数 `1` に当てた
(2) の `E_N(1) ≤ E(1)` で、非負の項の部分和は上に有界）。 -/
theorem summable_inv_factorial_succ : Summable fun n : ℕ => (((n + 1) ! : ℝ))⁻¹ := by
  have hE := (real_exp_series_converges (zero_le_one' ℝ)).2.1           -- `real_exp_series_converges` (2)（`a → 1`）
  refine summable_of_sum_range_le (c := realExpSeriesSum 1)
    (fun n => inv_nonneg.mpr (Nat.cast_nonneg _)) fun k => ?_
  calc ∑ n ∈ Finset.range k, (((n + 1) ! : ℝ))⁻¹
      ≤ ∑ n ∈ Finset.range k, (((n + 1) ! : ℝ))⁻¹ + 1 := le_add_of_nonneg_right zero_le_one
    _ = realExpPartialSum 1 k := by
        -- `E_k(1)` の第 0 項 `1^0/0! = 1` を分ける
        rw [realExpPartialSum, Finset.sum_range_succ']
        simp
    _ ≤ realExpSeriesSum 1 := hE k

set_option backward.isDefEq.respectTransparency false in
/-- **人手 `theorem_exp_zero`**: 零行列 `O` について `exp(O) = I`。 -/
theorem matrix_exp_zero : NormedSpace.exp (0 : Matrix m m ℂ) = 1 := by
  -- 収束は `def_matrix_norm` の行列ノルム（Frobenius ノルム）で述べる
  letI : NormedRing (Matrix m m ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix m m ℂ) := Matrix.frobeniusNormedAlgebra
  have hsum : Summable fun n : ℕ => ((n ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ n :=
    @Summable.of_norm ℕ (Matrix m m ℂ) _ (Pi.complete fun _ : m => m → ℂ) _
      (summable_norm_matrix_exp_term 0)
  have hr := summable_inv_factorial_succ
  calc NormedSpace.exp (0 : Matrix m m ℂ)
      = ∑' n, ((n ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ n := by
        rw [NormedSpace.exp_eq_tsum ℂ]                                  -- exp の定義（`def_exp`）
    _ = ((0 ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ 0
          + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1) :=
        -- 収束級数の第 0 項を分ける
        hsum.tsum_eq_zero_add
    _ = ((0 ! : ℂ)⁻¹) • (1 : Matrix m m ℂ)
          + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1) := by
        rw [pow_zero]                                                   -- `def_exp` (1) の `A^0 := I`
    _ = ((0 ! : ℂ)⁻¹) • (1 : Matrix m m ℂ) + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) := by
        simp_rw [zero_matrix_pow_succ]                                  -- 準備の `O^k = O` を `n ≥ 1` の各項へ
    _ = 1 + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) := by
        rw [Nat.factorial_zero, Nat.cast_one, inv_one, one_smul]         -- `0! = 1`
    _ = 1 + ((∑' n, (((n + 1) ! : ℝ))⁻¹ : ℝ) : ℂ) • (0 : Matrix m m ℂ) := by
        -- 収束級数のスカラー倍は各項のスカラー倍の和。実数の係数は `inclusion_rr_to_cc` の記法で `ℂ` へ移す
        congr 1
        have hc : Summable fun n : ℕ => (((((n + 1) ! : ℝ))⁻¹ : ℝ) : ℂ) := Complex.summable_ofReal.mpr hr
        rw [Complex.ofReal_tsum, ← hc.tsum_smul_const]
        congr 1
        funext n
        push_cast
        rfl
    _ = 1 + 0 := by rw [smul_zero]                                      -- `scalar_multiple_of_zero_matrix`
    _ = 1 := add_zero _                                                 -- `matrix_plus_zero_matrix`

end Ising2D
