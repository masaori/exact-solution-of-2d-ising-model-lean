/-
# 行列の exp 級数はノルム収束する（具体版）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_000b_claim_matrix_exp_series_converges`、ラベル **`matrix_exp_series_converges`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `S_N(A) := ∑_{m=0}^{N} (1/m!)A^m` | `matrixExpPartialSum`（係数 `(1/m!)_K` は `((m! : 𝕂))⁻¹`） |
| Step 1 `m ≥ 1` で `‖A^m‖ ≤ ‖A‖^m`（`m` についての帰納法の 4 行） | `norm_matrix_pow_le` |
| Step 2 の項の等式 `‖(1/m!)A^m‖ = (1/m!)‖A^m‖`（`matrix_norm_triangle_inequality` (2)） | `norm_matrix_exp_term` |
| Step 2 の 6 行の鎖 `∑_{m=0}^{N}‖(1/m!)A^m‖ ≤ ⋯ ≤ M_A` | `sum_norm_matrix_exp_term_le` の 6 段 |
| Step 2 の「非負項の部分和は単調で上に有界なので収束する」 | `summable_norm_matrix_exp_term` |
| `def_exp` (1) の `exp(A) := Σ_{m=0}^{∞} (1/m!)A^m` | `matrix_exp_eq_tsum` |
| Step 3 (1)（`matrix_completeness` (2) の絶対収束判定）と `def_exp` (1) の `exp(A)` | `matrix_exp_series_converges` の (1) |
| Step 4 (2) の有限和と無限和の評価 | `matrix_exp_series_converges` の (2) |

- 行列は添字の有限集合 `n` の上の行列 `Matrix n n 𝕂` で述べる（人手の `Mat(n, K)` の `n` 個の添字）。人手の `K = ℝ` または `ℂ` は、
  Lean では `RCLike 𝕂`（`ℝ` と `ℂ` をまとめて受ける型クラス）の `𝕂` である。使う側は `Mat(2^M, ℂ)`（`TensorPow M`。`commuting_matrix_commutes_with_exp`・`conjugation_commutes_with_matrix_exp`・
  `eigenvalues_of_check_Vprime`）、`Mat(2, ℂ)`（`two_by_two_transfer_identity` の `exp(τσ^x)`）、
  `Mat(1, ℂ)`（`scalar_exp_is_limit_of_partial_sums`）、`Mat(1, ℝ)`・`Mat(1, ℂ)`（`scalar_exp_zero`）、
  任意の `Mat(n, K)`（`theorem_exp_product`）である。人手の `n ≥ 1` は証明に使わないので仮定に置かない。
- ノルムは `def_matrix_norm` の行列のノルムで、Lean の Frobenius ノルム（局所インスタンス `Matrix.frobeniusNormedAddCommGroup`）。
  収束は `def_matrix_norm` の収束で、Lean の `Tendsto … atTop (𝓝 …)` の行列の位相は Frobenius ノルムの与える位相と定義として同じ
  （`tensorPow_sequence_tendsto_iff`）。劣乗法性 `matrix_norm_submultiplicativity` は具体版 `matrix_norm_submultiplicativity`、
  `matrix_norm_triangle_inequality` (2)(3) は `matrix_norm_smul`・`matrix_norm_add_le`、`matrix_completeness` (2) は具体版 `matrix_completeness` である。
- 人手の (1) は「極限が存在する」で、`def_exp` (1) はその極限を `exp(A)` と定める。Lean の `exp(A)` は mathlib の
  `NormedSpace.exp A`（級数 `∑' (m!)⁻¹A^m` の和。`def_exp` の具体版 `matrix_exp_eq_tsum`。`TensorPow M` の `matExp A` はこれの名前）なので、
  (1) を「`S_N(A) → exp(A)`」の形で述べる。
  人手の `lim` と Lean の和が同じ行列であることは、Step 3 の絶対収束から得る和 `∑'` が部分和の極限であること（`HasSum.tendsto_sum_nat`）で示す。
- `M_A := ‖I‖ + E(‖A‖)` の `E` は `real_exp_series_converges` の `realExpSeriesSum`、`E_N` は `realExpPartialSum`。

必要十分版は置かない。主張は完備なノルム空間での絶対収束判定と劣乗法的なノルムの評価で、
`Mat(n, K)` から取り払ってよい構造（行列であること）を外しても、証明の手順は変わらず新しい情報を与えない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpSeriesConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixCompleteness
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.RCLike.Basic
import Mathlib.Topology.Algebra.InfiniteSum.Real

namespace Ising2D

open Filter Topology

variable {𝕂 : Type*} [RCLike 𝕂] {n : Type*} [Fintype n] [DecidableEq n]

/-- **`def_exp`** (1)（`K = ℝ` または `ℂ`、添字の有限集合 `n`）: mathlib の `NormedSpace.exp A` は、本文の定義の式
`exp(A) := Σ_{m=0}^{∞} (1/m!)A^m`（`A^0 := I`、`A^{m+1} := A^mA`）の級数の和 `∑' (m!)⁻¹A^m` である。
この和が部分和 `S_N(A)` の極限であることは `matrix_exp_series_converges` (1) である。 -/
theorem matrix_exp_eq_tsum (A : Matrix n n 𝕂) :
    NormedSpace.exp A = ∑' m : ℕ, ((Nat.factorial m : 𝕂))⁻¹ • A ^ m :=
  congrFun (NormedSpace.exp_eq_tsum 𝕂) A                  -- mathlib の `NormedSpace.exp` の定義を開く

/-- 人手 `matrix_exp_series_converges` の部分和 `S_N(A) := ∑_{m=0}^{N} (1/m!)A^m`（`A^0 := I`）。 -/
noncomputable def matrixExpPartialSum (A : Matrix n n 𝕂) (N : ℕ) : Matrix n n 𝕂 :=
  ∑ m ∈ Finset.range (N + 1), ((Nat.factorial m : 𝕂))⁻¹ • A ^ m

/-- **人手 `def_matrix_exp_partial_sum`**（`K = ℂ`）: 非空の有限添字集合で表した複素正方行列の部分和。 -/
noncomputable def matrixExpPartialSumComplex {d : Type*} [Fintype d] [DecidableEq d]
    [Nonempty d] (A : Matrix d d ℂ) (N : ℕ) : Matrix d d ℂ :=
  ∑ m ∈ Finset.range (N + 1), ((Nat.factorial m : ℂ))⁻¹ • A ^ m

/-- **人手 `def_matrix_exp_partial_sum`**（`K = ℝ`）: 非空の有限添字集合で表した実正方行列の部分和。 -/
noncomputable def matrixExpPartialSumReal {d : Type*} [Fintype d] [DecidableEq d]
    [Nonempty d] (A : Matrix d d ℝ) (N : ℕ) : Matrix d d ℝ :=
  ∑ m ∈ Finset.range (N + 1), ((Nat.factorial m : ℝ))⁻¹ • A ^ m

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

omit [DecidableEq n] in
/-- `i` 以外の項が全て `0` なら、`K` の有限和は `i` の項に等しい（項の個数の帰納法）。 -/
private theorem real_or_complex_sum_with_single_nonzero_term (f : n → 𝕂) (i : n) (h : ∀ k, k ≠ i → f k = 0) :
    ∑ k, f k = f i := by
  classical
  have hzero : ∀ s : Finset n, (∀ k ∈ s, f k = 0) → ∑ k ∈ s, f k = 0 := by
    intro s
    induction s using Finset.induction_on with
    | empty => intro _; rw [Finset.sum_empty]
    | insert a t ha ih =>
        intro hs
        rw [Finset.sum_insert ha, hs a (Finset.mem_insert_self a t), ih fun k hk => hs k (Finset.mem_insert_of_mem hk)]
        real_or_complex_by_components
  rw [← Finset.add_sum_erase Finset.univ f (Finset.mem_univ i), hzero _ fun k hk => h k (Finset.ne_of_mem_erase hk)]
  real_or_complex_by_components

/-- 人手 Step 1: `m ≥ 1` について `‖A^m‖ ≤ ‖A‖^m`（`m` についての帰納法）。 -/
theorem norm_matrix_pow_le (A : Matrix n n 𝕂) : ∀ m : ℕ, 1 ≤ m → ‖A ^ m‖ ≤ ‖A‖ ^ m
  | 0, h => absurd h (by norm_num)
  | 1, _ => by
    -- `m = 1` のときは `A^1 = A^0A = IA = A` で等号
    have h1 : A ^ 1 = A := by
      ext i j
      rw [pow_succ, pow_zero, Matrix.mul_apply, real_or_complex_sum_with_single_nonzero_term _ i]
      · rw [Matrix.one_apply_eq]; real_or_complex_by_components
      · intro k hk
        rw [Matrix.one_apply_ne hk.symm]; real_or_complex_by_components
    rw [h1, pow_one]
  | m + 2, _ =>
    calc ‖A ^ (m + 2)‖
        = ‖A ^ (m + 1) * A‖ := by rw [pow_succ A (m + 1)]  -- `A^{m+1} = A^mA`
      _ ≤ ‖A ^ (m + 1)‖ * ‖A‖ := matrix_norm_submultiplicativity _ _  -- ノルムの劣乗法性（`matrix_norm_submultiplicativity`）
      _ ≤ ‖A‖ ^ (m + 1) * ‖A‖ :=
          mul_le_mul_of_nonneg_right (norm_matrix_pow_le A (m + 1) (by omega)) (matrix_norm_nonneg _)  -- 帰納法の仮定
      _ = ‖A‖ ^ (m + 2) := (pow_succ _ _).symm               -- 冪の定義

/-- 実数 `x` の `K`（`ℝ` または `ℂ`）での値の絶対値は `|x|` である（`K = ℂ` は `abs_basic_properties` (5)）。 -/
private theorem real_or_complex_norm_of_real (x : ℝ) : ‖(x : 𝕂)‖ = |x| := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · exact RCLike.norm_ofReal x
  · calc ‖(x : 𝕂)‖ = ‖RCLike.complexRingEquiv hI (x : 𝕂)‖ := (RCLike.norm_to_complex (x : 𝕂)).symm
      _ = ‖(x : ℂ)‖ := by
          refine congrArg norm ((Complex.mk_eq_add_mul_I _ _).symm.trans ?_)
          rw [RCLike.ofReal_re, RCLike.ofReal_im]
          exact (complex_ofReal_eq_mk x).symm
      _ = |x| := abs_basic_properties_ofReal x

/-- `|(1/m!)_K| = 1/m!`（`(1/m!)_K` は実数 `1/m! ≥ 0` の `K` での値）。 -/
theorem real_or_complex_norm_inv_factorial (m : ℕ) : ‖((Nat.factorial m : 𝕂))⁻¹‖ = ((Nat.factorial m : ℝ))⁻¹ := by
  have h0 : 0 < ((Nat.factorial m : ℝ))⁻¹ :=
    real_inverse_of_positive_is_positive _ (Nat.cast_pos'.2 (Nat.factorial_pos m))
  rw [← RCLike.ofReal_natCast, ← RCLike.ofReal_inv, real_or_complex_norm_of_real,
    (real_abs_of_nonneg_and_of_neg _).1 h0.le]

/-- 人手 Step 2 の項の等式: `‖(1/m!)A^m‖ = (1/m!)‖A^m‖`（`matrix_norm_triangle_inequality` (2)、`|1/m!| = 1/m!`）。 -/
theorem norm_matrix_exp_term (A : Matrix n n 𝕂) (m : ℕ) :
    ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ = ‖A ^ m‖ / (Nat.factorial m : ℝ) := by
  rw [matrix_norm_smul, real_or_complex_norm_inv_factorial, inv_mul_eq_div]

/-- 人手 Step 2 の 6 行の鎖: `∑_{m=0}^{N}‖(1/m!)A^m‖ ≤ ‖I‖ + E(‖A‖) = M_A`。 -/
theorem sum_norm_matrix_exp_term_le (A : Matrix n n 𝕂) (N : ℕ) :
    ∑ m ∈ Finset.range (N + 1), ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖
      ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖ := by
  have hE := (real_exp_series_converges (matrix_norm_nonneg A)).2.1 N  -- `real_exp_series_converges` (2)（`a → ‖A‖`）
  change realExpPartialSum ‖A‖ N ≤ realExpSeriesSum ‖A‖ at hE
  -- `E_N(‖A‖)` の `m = 0` の項は `‖A‖^0/0! = 1`
  have hEN : realExpPartialSum ‖A‖ N
      = ∑ m ∈ Finset.range N, ‖A‖ ^ (m + 1) / (Nat.factorial (m + 1) : ℝ) + 1 := by
    rw [realExpPartialSum, Finset.sum_range_succ']
    simp
  calc ∑ m ∈ Finset.range (N + 1), ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖
      = ∑ m ∈ Finset.range N, ‖A ^ (m + 1)‖ / (Nat.factorial (m + 1) : ℝ) + ‖(1 : Matrix n n 𝕂)‖ := by
        rw [Finset.sum_range_succ']                         -- `m = 0` の項は `‖A^0‖ = ‖I‖`、他の項は上の等式
        simp only [norm_matrix_exp_term]
        rw [pow_zero]
        simp
    _ ≤ ∑ m ∈ Finset.range N, ‖A‖ ^ (m + 1) / (Nat.factorial (m + 1) : ℝ) + ‖(1 : Matrix n n 𝕂)‖ := by
        refine add_le_add ?_ le_rfl                         -- Step 1
        rw [Finset.sum_range, Finset.sum_range]
        exact finite_sum_of_real_numbers_is_monotone _ _ _ fun m =>
          div_le_div_of_nonneg_right (norm_matrix_pow_le A (m + 1) (by omega)) (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 _ (Nat.zero_le _)))
    _ = ‖(1 : Matrix n n 𝕂)‖ + (realExpPartialSum ‖A‖ N - 1) := by
        rw [hEN]; ring                                      -- `real_exp_series_converges` の `E_N(a)` の定義（`a → ‖A‖`）
    _ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpPartialSum ‖A‖ N := by linarith  -- `1 ≥ 0`
    _ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖ := by linarith  -- `real_exp_series_converges` (2)

/-- 人手 Step 2 の結論: 実数級数 `∑_m ‖(1/m!)A^m‖` は収束する（非負項の部分和は単調で、`M_A` で上に有界）。 -/
theorem summable_norm_matrix_exp_term (A : Matrix n n 𝕂) :
    Summable fun m : ℕ => ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ := by
  refine summable_of_sum_range_le (c := ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖)
    (fun _ => matrix_norm_nonneg _) fun k => ?_
  calc ∑ m ∈ Finset.range k, ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖
      ≤ ∑ m ∈ Finset.range (k + 1), ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ :=
        Finset.sum_le_sum_of_subset_of_nonneg (Finset.range_subset_range.mpr (Nat.le_succ k))
          fun _ _ _ => matrix_norm_nonneg _
    _ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖ := sum_norm_matrix_exp_term_le A k

/-- **`matrix_exp_series_converges`**（`K = ℝ` または `ℂ`、添字の有限集合 `n`）:
(1) `S_N(A) → exp(A)`（`def_exp` (1) の `exp(A)` は、この極限）。
(2) `M_A := ‖I‖ + E(‖A‖)` について、すべての `N` で `‖S_N(A)‖ ≤ M_A`、かつ `‖exp(A)‖ ≤ M_A`。 -/
theorem matrix_exp_series_converges (A : Matrix n n 𝕂) :
    Tendsto (matrixExpPartialSum A) atTop (𝓝 (NormedSpace.exp A)) ∧
      (∀ N, ‖matrixExpPartialSum A N‖ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖) ∧
      ‖NormedSpace.exp A‖ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖ := by
  have hnorm := summable_norm_matrix_exp_term A             -- Step 2
  -- Step 3: `matrix_completeness` (2)（絶対収束判定）
  have hcompl := (matrix_completeness (𝕂 := 𝕂) (n := n)).2 _ hnorm
  have hsum : Summable fun m : ℕ => ((Nat.factorial m : 𝕂))⁻¹ • A ^ m := hcompl.1
  have hexp : NormedSpace.exp A = ∑' m : ℕ, ((Nat.factorial m : 𝕂))⁻¹ • A ^ m := by
    rw [matrix_exp_eq_tsum]                                 -- `def_exp` (1)
  refine ⟨?_, fun N => ?_, ?_⟩
  · -- (1): 和 `∑'` は部分和の極限
    rw [hexp]
    exact tendsto_iff_norm_sub_tendsto_zero.2 hcompl.2.1
  · -- Step 4 の有限和: `matrix_norm_triangle_inequality` (3) を繰り返し用いる、と Step 2 の評価
    have hfinite (s : Finset ℕ) :
        ‖∑ m ∈ s, ((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖
          ≤ ∑ m ∈ s, ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ := by
      classical
      induction s using Finset.induction_on with
      | empty => rw [Finset.sum_empty, Finset.sum_empty, matrix_norm_of_zero_matrix]
      | @insert m s hm ih =>
          simp only [Finset.sum_insert hm]
          exact (matrix_norm_add_le _ _).trans (add_le_add_right ih _)
    calc ‖matrixExpPartialSum A N‖
        ≤ ∑ m ∈ Finset.range (N + 1), ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ := by
          rw [matrixExpPartialSum]
          exact hfinite (Finset.range (N + 1))
      _ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖ := sum_norm_matrix_exp_term_le A N
  · -- Step 4 の無限和: `matrix_completeness` (2) の後半と Step 2 の評価
    calc ‖NormedSpace.exp A‖
        = ‖∑' m : ℕ, ((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ := by rw [hexp]
      _ ≤ ∑' m : ℕ, ‖((Nat.factorial m : 𝕂))⁻¹ • A ^ m‖ := hcompl.2.2   -- `matrix_completeness` (2) の後半
      _ ≤ ‖(1 : Matrix n n 𝕂)‖ + realExpSeriesSum ‖A‖ :=
          le_of_tendsto' hnorm.hasSum.tendsto_sum_nat fun k =>
            (Finset.sum_le_sum_of_subset_of_nonneg (Finset.range_subset_range.mpr (Nat.le_succ k))
              fun _ _ _ => matrix_norm_nonneg _).trans (sum_norm_matrix_exp_term_le A k)

/-- `def_exp` (1) の級数 `exp(A) = Σ_{m=0}^{∞} (1/m!)A^m` を Lean の収束する和で述べた形（`matrix_completeness` (2) を
`matrix_exp_series_converges` の Step 2 の級数へ当てる）。 -/
theorem matrix_exp_hasSum (A : Matrix n n 𝕂) :
    HasSum (fun m : ℕ => ((Nat.factorial m : 𝕂))⁻¹ • A ^ m) (NormedSpace.exp A) := by
  rw [matrix_exp_eq_tsum]
  exact ((matrix_completeness (𝕂 := 𝕂) (n := n)).2 _ (summable_norm_matrix_exp_term A)).1.hasSum

/-- **`def_exp`** (1) の `exp(A) := lim_{N→∞} S_N(A)`: 部分和 `S_N(A)` は `exp(A)` へ収束する。
本文はこの極限が在ることを `matrix_exp_series_converges` (1) で示すので、その (1) を引く。 -/
theorem matrix_exp_eq_limit_of_partial_sums (A : Matrix n n 𝕂) :
    Tendsto (matrixExpPartialSum A) atTop (𝓝 (NormedSpace.exp A)) :=
  (matrix_exp_series_converges A).1                         -- `matrix_exp_series_converges` (1)

end Frobenius

end Ising2D
