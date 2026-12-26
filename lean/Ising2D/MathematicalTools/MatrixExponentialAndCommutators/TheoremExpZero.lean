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
  `matrix_exp_eq_tsum`（級数 `Σ (n!)⁻¹ Oⁿ` の和）で、2 行目の「収束級数」は、準備の `O^k = O` と
  `scalar_multiple_of_zero_matrix` により第 0 項以外が零行列であることから、有限和の極限として示す（`exp_zero_hasSum_of_tail_zero`）。ノルムは `def_matrix_norm` の Frobenius ノルム
  （`Matrix.frobeniusNormedAddCommGroup`）である。
- 鎖の 6 行目の実数の級数 `Σ_{n≥1} 1/n!` の収束は、本文の主張の指示どおり `real_exp_series_converges` を引数 `1` に当てた
  (2) の `E_N(1) ≤ E(1)` から、非負の項の部分和が上に有界であることで受ける（`summable_inv_factorial_succ`）。
- 零行列の積は添字 `m` を `Fin (Fintype.card m)` へ読み替えて `matrix_mul_zero_matrix` を引く。
  スカラー倍と和は、各成分で `matrix_smul_zero_matrix_apply`・`matrix_add_zero_matrix_apply` を引く。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroMatrixIsRightZeroOfMatMult
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix

namespace Ising2D

open Filter Topology
open scoped Nat

variable {m : Type*} [Fintype m] [DecidableEq m]

/-- **`theorem_exp_zero`** の準備: `k ∈ ℤ_{≥1}` について `O^k = O`（Lean は `k = j + 1`）。 -/
theorem zero_matrix_pow_succ (j : ℕ) : (0 : Matrix m m ℂ) ^ (j + 1) = 0 :=
  calc (0 : Matrix m m ℂ) ^ (j + 1)
      = (0 : Matrix m m ℂ) ^ j * 0 := pow_succ _ _                      -- `def_exp` (1) の `A^{m+1} := A^m A`
    _ = 0 := by
      let e := Fintype.equivFin m
      ext i k
      -- 添字に番号を付けて `zero_matrix_is_right_zero_of_mat_mult` を引く
      have h := congrFun (congrFun (matrix_mul_zero_matrix (m := Fintype.card m) (n := Fintype.card m) (p := Fintype.card m)
        fun a b => ((0 : Matrix m m ℂ) ^ j) (e.symm a) (e.symm b)) (e i)) (e k)
      rw [Matrix.mul_apply] at h ⊢
      refine Eq.trans (Fintype.sum_equiv e _ _ fun l => ?_) h
      rw [e.symm_apply_apply, e.symm_apply_apply]
      rfl

/-- **`theorem_exp_zero`** の鎖の 6 行目の実数の級数 `Σ_{n≥1} 1/n!` は収束する（`real_exp_series_converges` を引数 `1` に当てた
(2) の `E_N(1) ≤ E(1)` で、非負の項の部分和は上に有界）。 -/
theorem summable_inv_factorial_succ : Summable fun n : ℕ => (((n + 1) ! : ℝ))⁻¹ := by
  have hE := (real_exp_series_converges real_zero_less_than_one.le).2.1           -- `real_exp_series_converges` (2)（`a → 1`）
  -- `(n+1)! ≥ 1 > 0`（`inclusion_zz_to_rr_is_monotone_on_nonnegatives`・`inclusion_zz_to_rr_of_one`・`real_zero_less_than_one`）
  have hpos : ∀ n : ℕ, (0 : ℝ) < ((n + 1) ! : ℝ) := fun n =>
    real_zero_less_than_one.trans_le
      (inclusion_zz_to_rr_of_one.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 1 _ (Nat.factorial_pos _)))
  refine summable_of_sum_range_le (c := realExpSeriesSum 1)
    (fun n => (real_inverse_of_positive_is_positive _ (hpos n)).le) fun k => ?_
  calc ∑ n ∈ Finset.range k, (((n + 1) ! : ℝ))⁻¹
      ≤ ∑ n ∈ Finset.range k, (((n + 1) ! : ℝ))⁻¹ + 1 := le_add_of_nonneg_right real_zero_less_than_one.le
    _ = realExpPartialSum 1 k := by
        -- `E_k(1)` の第 0 項 `1^0/0! = 1` を分ける
        rw [realExpPartialSum, Finset.sum_range_succ', pow_zero, Nat.factorial_zero, inclusion_zz_to_rr_of_one, div_one]
        simp only [power_of_real_one_is_one, one_div]                   -- `power_of_real_one_is_one`
    _ ≤ realExpSeriesSum 1 := hE k

section Series

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

omit [DecidableEq m] in
/-- 零行列のノルムは `0`（`def_matrix_norm` の式の各項が `0`）。 -/
private theorem exp_zero_norm_of_zero_matrix : ‖(0 : Matrix m m ℂ)‖ = 0 := by
  -- `|0_ℂ|² = 0·0 + 0·0 = 0`（`def_complex_absolute_value`）
  have h0 : ‖(0 : ℂ)‖ ^ 2 = 0 := by
    rw [Complex.norm_def, (real_sqrt_nonneg_and_sq _ (Complex.normSq_nonneg 0)).2]
    change (0 : ℝ) * 0 + 0 * 0 = 0
    ring
  have hS : ∑ i : m, ∑ j : m, ‖(0 : Matrix m m ℂ) i j‖ ^ 2 = 0 :=
    Finset.sum_eq_zero fun i _ => Finset.sum_eq_zero fun j _ => by rw [Matrix.zero_apply, h0]
  -- `√0` は、二乗して `0` になる非負の数（`definition_of_sqrt_r_positive`）
  rw [matrix_norm_eq_sqrt_sum_sq, hS]
  exact (pow_eq_zero_iff two_ne_zero).1 (real_sqrt_nonneg_and_sq 0 le_rfl).2

omit [DecidableEq m] in
/-- 第 0 項以外が零行列である行列の級数の和は第 0 項である（どの有限和も第 0 項を含めば第 0 項に等しい）。 -/
private theorem exp_zero_hasSum_of_tail_zero (F : ℕ → Matrix m m ℂ) (h : ∀ n, n ≠ 0 → F n = 0) : HasSum F (F 0) := by
  have hz : ∀ s : Finset ℕ, (∀ n ∈ s, F n = 0) → ∑ n ∈ s, F n = 0 := by
    intro s
    induction s using Finset.induction_on with
    | empty => intro _; rw [Finset.sum_empty]
    | insert a s ha ih =>
      intro hs
      rw [Finset.sum_insert ha, hs a (Finset.mem_insert_self a s), ih fun n hn => hs n (Finset.mem_insert_of_mem hn)]
      ext i k
      rw [Matrix.add_apply, Matrix.zero_apply]
      complex_by_components
  refine tendsto_iff_norm_sub_tendsto_zero.2 (Metric.tendsto_atTop.2 fun ε hε => ⟨{0}, fun s hs => ?_⟩)
  have hd : ∑ n ∈ s, F n - F 0 = 0 := by
    rw [← Finset.add_sum_erase s F (hs (Finset.mem_singleton_self 0)),
      hz (s.erase 0) fun n hn => h n (Finset.ne_of_mem_erase hn)]
    ext i k
    rw [Matrix.sub_apply, Matrix.add_apply, Matrix.zero_apply]
    complex_by_components
  rwa [hd, exp_zero_norm_of_zero_matrix, dist_self]

omit [DecidableEq m] in
/-- 収束級数のスカラー倍は各項のスカラー倍の和である（`Σ r_n = R` ならば `Σ (r_n)_ℂ O = R_ℂ O`）。有限和では `ℂ` の分配則を
項の数だけ繰り返し、差 `(Σ_{n∈s} r_n - R)_ℂ O` のノルムを `|Σ_{n∈s} r_n - R|` で抑える。 -/
private theorem exp_zero_hasSum_smul_zero (hsmul : ∀ a : ℂ, a • (0 : Matrix m m ℂ) = 0) {r : ℕ → ℝ} {R : ℝ}
    (hr : HasSum r R) : HasSum (fun n => ((r n : ℝ) : ℂ) • (0 : Matrix m m ℂ)) ((R : ℂ) • (0 : Matrix m m ℂ)) := by
  have hfin : ∀ s : Finset ℕ, ∑ n ∈ s, ((r n : ℝ) : ℂ) • (0 : Matrix m m ℂ) = ((∑ n ∈ s, r n : ℝ) : ℂ) • 0 := by
    intro s
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, hsmul]
    | insert a s ha ih =>
      have hadd : ((r a + ∑ n ∈ s, r n : ℝ) : ℂ) = (r a : ℂ) + ((∑ n ∈ s, r n : ℝ) : ℂ) := by complex_by_components
      rw [Finset.sum_insert ha, Finset.sum_insert ha, ih, hadd]
      ext i k
      rw [Matrix.add_apply, Matrix.smul_apply, Matrix.smul_apply, Matrix.smul_apply, smul_eq_mul, smul_eq_mul, smul_eq_mul]
      complex_by_components
  refine tendsto_iff_norm_sub_tendsto_zero.2 (squeeze_zero (fun s => matrix_norm_nonneg _) (fun s => ?_)
    (tendsto_iff_norm_sub_tendsto_zero.1 hr))
  have hd : ((∑ n ∈ s, r n : ℝ) : ℂ) • (0 : Matrix m m ℂ) - (R : ℂ) • 0 = ((∑ n ∈ s, r n - R : ℝ) : ℂ) • 0 := by
    ext i k
    rw [Matrix.sub_apply, Matrix.smul_apply, Matrix.smul_apply, Matrix.smul_apply, smul_eq_mul, smul_eq_mul, smul_eq_mul]
    complex_by_components
  rw [hfin s, hd, hsmul, exp_zero_norm_of_zero_matrix]
  exact norm_nonneg _

end Series

set_option backward.isDefEq.respectTransparency false in
/-- **人手 `theorem_exp_zero`**: 零行列 `O` について `exp(O) = I`。 -/
theorem matrix_exp_zero : NormedSpace.exp (0 : Matrix m m ℂ) = 1 := by
  -- 収束は `def_matrix_norm` の行列ノルム（Frobenius ノルム）で述べる
  letI : NormedAddCommGroup (Matrix m m ℂ) := Matrix.frobeniusNormedAddCommGroup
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
  have hadd_zero (A : Matrix m m ℂ) : A + 0 = A := by
    apply Matrix.ext
    intro i j
    simpa only [Matrix.add_apply, Matrix.zero_apply] using
      (matrix_add_zero_matrix_apply
        (fun _ _ => A i j : Matrix (Fin (Fintype.card m)) (Fin (Fintype.card m)) ℂ)
        (Fintype.equivFin m i) (Fintype.equivFin m j))
  have hterm (n : ℕ) : (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1) = 0 := by
    rw [zero_matrix_pow_succ, hzero_smul]
  have hsum := exp_zero_hasSum_of_tail_zero (fun n : ℕ => ((n ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ n) fun n hn => by
    obtain ⟨j, rfl⟩ := Nat.exists_eq_succ_of_ne_zero hn
    exact hterm j
  have htail := exp_zero_hasSum_of_tail_zero (fun n : ℕ => (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1))
    fun n _ => hterm n
  have hr := summable_inv_factorial_succ
  calc NormedSpace.exp (0 : Matrix m m ℂ)
      = ∑' n, ((n ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ n := by
        exact matrix_exp_eq_tsum _                                  -- exp の定義（`def_exp`）
    _ = ((0 ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ 0
          + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1) :=
        -- 収束級数の第 0 項を分ける
        by rw [hsum.tsum_eq, htail.tsum_eq, hterm 0, hadd_zero]
    _ = ((0 ! : ℂ)⁻¹) • (1 : Matrix m m ℂ)
          + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) ^ (n + 1) := by
        rw [pow_zero]                                                   -- `def_exp` (1) の `A^0 := I`
    _ = ((0 ! : ℂ)⁻¹) • (1 : Matrix m m ℂ) + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) := by
        simp_rw [zero_matrix_pow_succ]                                  -- 準備の `O^k = O` を `n ≥ 1` の各項へ
    _ = 1 + ∑' n, (((n + 1) ! : ℂ)⁻¹) • (0 : Matrix m m ℂ) := by
        rw [Nat.factorial_zero, ← Complex.ofReal_natCast 1, inclusion_zz_to_rr_of_one,
          complex_ofReal_inv_components 1 real_zero_less_than_one.ne', inv_one, ← complex_one_eq_ofReal_one, hone_smul]        -- `0! = 1` と `scalar_multiple_by_one`
    _ = 1 + ((∑' n, (((n + 1) ! : ℝ))⁻¹ : ℝ) : ℂ) • (0 : Matrix m m ℂ) := by
        -- 収束級数のスカラー倍は各項のスカラー倍の和。実数の係数は `inclusion_rr_to_cc` の記法で `ℂ` へ移す
        congr 1
        rw [← (exp_zero_hasSum_smul_zero hzero_smul hr.hasSum).tsum_eq]
        congr 1
        funext n
        rw [← Complex.ofReal_natCast]
        exact congrArg (· • (0 : Matrix m m ℂ))
          (complex_ofReal_inv_components _ (Nat.cast_ne_zero.2 (nat_factorial_ne_zero (n + 1))))
    _ = 1 + 0 := by rw [hzero_smul]                                      -- `scalar_multiple_of_zero_matrix`
    _ = 1 := hadd_zero 1                                                -- `matrix_plus_zero_matrix`

end Ising2D
