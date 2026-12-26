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
  `NormedSpace.exp_eq_tsum`（級数 `Σ (n!)⁻¹ Oⁿ` の和）で、2 行目の「収束級数」は、準備の `O^k = O` と
  `scalar_multiple_of_zero_matrix` により第 0 項以外が零であることから示す。ノルムは `def_matrix_norm` の Frobenius ノルム
  （`Matrix.frobeniusNormedRing`）である。
- 鎖の 6 行目の実数の級数 `Σ_{n≥1} 1/n!` の収束は、本文の主張の指示どおり `real_exp_series_converges` を引数 `1` に当てた
  (2) の `E_N(1) ≤ E(1)` から、非負の項の部分和が上に有界であることで受ける（`summable_inv_factorial_succ`）。
- 零行列の積は添字 `m` を `Fin (Fintype.card m)` へ読み替えて `matrix_mul_zero_matrix` を引く。
  スカラー倍と和は、各成分で `matrix_smul_zero_matrix_apply`・`matrix_add_zero_matrix_apply` を引く。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroMatrixIsRightZeroOfMatMult
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Mathlib.LinearAlgebra.Matrix.Reindex

namespace Ising2D

open Filter Topology
open scoped Nat

variable {m : Type*} [Fintype m] [DecidableEq m]

/-- **`theorem_exp_zero`** の準備: `k ∈ ℤ_{≥1}` について `O^k = O`（Lean は `k = j + 1`）。 -/
theorem zero_matrix_pow_succ (j : ℕ) : (0 : Matrix m m ℂ) ^ (j + 1) = 0 :=
  calc (0 : Matrix m m ℂ) ^ (j + 1)
      = (0 : Matrix m m ℂ) ^ j * 0 := pow_succ _ _                      -- `def_exp` (1) の `A^{m+1} := A^m A`
    _ = 0 := by
      let e := Matrix.reindexRingEquiv ℂ (Fintype.equivFin m)
      apply e.injective
      rw [map_mul, map_zero]
      exact matrix_mul_zero_matrix (e ((0 : Matrix m m ℂ) ^ j))          -- `zero_matrix_is_right_zero_of_mat_mult`

/-- **`theorem_exp_zero`** の鎖の 6 行目の実数の級数 `Σ_{n≥1} 1/n!` は収束する（`real_exp_series_converges` を引数 `1` に当てた
(2) の `E_N(1) ≤ E(1)` で、非負の項の部分和は上に有界）。 -/
theorem summable_inv_factorial_succ : Summable fun n : ℕ => (((n + 1) ! : ℝ))⁻¹ := by
  have hE := (real_exp_series_converges real_zero_less_than_one.le).2.1           -- `real_exp_series_converges` (2)（`a → 1`）
  refine summable_of_sum_range_le (c := realExpSeriesSum 1)
    (fun n => inv_nonneg.mpr (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 _ (Nat.zero_le _)))) fun k => ?_
  calc ∑ n ∈ Finset.range k, (((n + 1) ! : ℝ))⁻¹
      ≤ ∑ n ∈ Finset.range k, (((n + 1) ! : ℝ))⁻¹ + 1 := le_add_of_nonneg_right real_zero_less_than_one.le
    _ = realExpPartialSum 1 k := by
        -- `E_k(1)` の第 0 項 `1^0/0! = 1` を分ける
        rw [realExpPartialSum, Finset.sum_range_succ', pow_zero, Nat.factorial_zero, inclusion_zz_to_rr_of_one, div_one]
        simp only [power_of_real_one_is_one, one_div]                   -- `power_of_real_one_is_one`
    _ ≤ realExpSeriesSum 1 := hE k

set_option backward.isDefEq.respectTransparency false in
/-- **人手 `theorem_exp_zero`**: 零行列 `O` について `exp(O) = I`。 -/
theorem matrix_exp_zero : NormedSpace.exp (0 : Matrix m m ℂ) = 1 := by
  -- 収束は `def_matrix_norm` の行列ノルム（Frobenius ノルム）で述べる
  letI : NormedRing (Matrix m m ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix m m ℂ) := Matrix.frobeniusNormedAlgebra
  have hzero_smul (a : ℂ) : a • (0 : Matrix m m ℂ) = 0 := by
    apply Matrix.ext
    intro i j
    simpa only [Matrix.smul_apply, Matrix.zero_apply] using
      (matrix_smul_zero_matrix_apply a (Fintype.equivFin m i) (Fintype.equivFin m j))
  have hone_smul (A : Matrix m m ℂ) : (1 : ℂ) • A = A := by
    apply Matrix.ext
    intro i j
    exact matrix_one_smul_apply (fun _ _ => A i j : Matrix (Fin (Fintype.card m)) (Fin (Fintype.card m)) ℂ)
      (Fintype.equivFin m i) (Fintype.equivFin m j)
  have hsum : Summable fun n : ℕ => ((n ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ n := by
    apply (summable_nat_add_iff 1).1
    have htail : (fun n : ℕ => (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1)) =
        fun _ => 0 := by
      funext n
      rw [zero_matrix_pow_succ, hzero_smul]
    simpa only [htail] using (summable_zero : Summable fun _ : ℕ => (0 : Matrix m m ℂ))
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
        rw [Nat.factorial_zero, ← Complex.ofReal_natCast 1, inclusion_zz_to_rr_of_one, ← complex_one_eq_ofReal_one,
          inv_one, hone_smul]        -- `0! = 1` と `scalar_multiple_by_one`
    _ = 1 + ((∑' n, (((n + 1) ! : ℝ))⁻¹ : ℝ) : ℂ) • (0 : Matrix m m ℂ) := by
        -- 収束級数のスカラー倍は各項のスカラー倍の和。実数の係数は `inclusion_rr_to_cc` の記法で `ℂ` へ移す
        congr 1
        have hc : Summable fun n : ℕ => (((((n + 1) ! : ℝ))⁻¹ : ℝ) : ℂ) := Complex.summable_ofReal.mpr hr
        rw [Complex.ofReal_tsum, ← hc.tsum_smul_const]
        congr 1
        funext n
        rw [← Complex.ofReal_natCast]
        exact congrArg (· • (0 : Matrix m m ℂ)) (map_inv₀ Complex.ofRealHom _).symm
    _ = 1 + 0 := by rw [hzero_smul]                                      -- `scalar_multiple_of_zero_matrix`
    _ = 1 := by
        apply Matrix.ext
        intro i j
        simpa only [Matrix.add_apply, Matrix.zero_apply] using
          (matrix_add_zero_matrix_apply
            (fun _ _ => (1 : Matrix m m ℂ) i j : Matrix (Fin (Fintype.card m)) (Fin (Fintype.card m)) ℂ)
            (Fintype.equivFin m i) (Fintype.equivFin m j))              -- `matrix_plus_zero_matrix`

end Ising2D
