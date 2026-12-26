/-
# 数の exp の指数法則と `exp(0) = 1`（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* `exp_linear_map_008_claim_scalar_exp_product`（ラベル **`scalar_exp_product`**）: `x, y ∈ K` について `exp(x)exp(y) = exp(x+y)`
* `exp_linear_map_009_claim_scalar_exp_zero`（ラベル **`scalar_exp_zero`**）: `exp(0) = 1`

本文の `K := ℝ` と `K := ℂ` の二つの場合を、別々の宣言に立てる（`real_*`・`complex_*`）。

## 本文の定義との対応

* `def_one_by_one_matrix` の `[x]_K ∈ Mat(1,K)` は `oneByOneReal x`・`oneByOneComplex x`（`ClaimScalarLimitIsUnique.lean`）。
  「1 行 1 列の行列は成分だけで決まる」は `oneByOneReal_eq_of_entry`・`oneByOneComplex_eq_of_entry`（`A = [A_{11}]_K`）。添字 `1` は Lean の `0 : Fin 1` である。
* `def_exp` の行列の exp は mathlib の `NormedSpace.exp`（`Representation.lean` の `matExp` と同じ）。
* `def_scalar_exp` の `exp(x) := (exp([x]_K))_{11}` は、Lean の数の exp（mathlib の `Real.exp`・`Complex.exp`。ほかの具体版が
  数の exp をこれで書く）がこの式を満たすことの補題 `real_exp_eq_oneByOne_exp_entry`・`complex_exp_eq_oneByOne_exp_entry` で受ける。
  補題の証明は本文の段ではなく、`exp_one_by_one_entry`（`DefinitionScalarExp.lean`）と mathlib の `Real.exp_eq_exp_ℝ`・`Complex.exp_eq_exp_ℂ`
  による読み替えである。

## 人手証明との対応

| 人手の段 | Lean |
| --- | --- |
| `scalar_exp_product` の準備 `(AB)_{11} = Σ_{j=1}^{1} A_{1j}B_{j1} = A_{11}B_{11}` | `oneByOne_mul_apply_real`・`oneByOne_mul_apply_complex` |
| 同じく `[x]_K[y]_K = [y]_K[x]_K` の 5 行と 3 行の鎖 | `oneByOneReal_mul_comm`・`oneByOneComplex_mul_comm` |
| 同じく `[x]_K + [y]_K = [x+y]_K` の 3 行 | `oneByOneReal_add`・`oneByOneComplex_add` |
| `scalar_exp_product` の結びの 5 行 | `real_scalar_exp_product`・`complex_scalar_exp_product` の `calc` の 5 段 |
| `scalar_exp_zero` の準備 `[0]_K^m = O`（`m ≥ 1`）の 5 行と 3 行 | `oneByOneReal_zero_pow_succ`・`oneByOneComplex_zero_pow_succ` |
| 同じく `S_0([0]_K) = [1]_K` と `S_N([0]_K) = [1]_K`（`N ≥ 1`） | `oneByOne_zero_partial_exp_sum_real`・`oneByOne_zero_partial_exp_sum_complex` の `zero`・`succ` の枝 |
| 同じく `S_N([0]_K) → [1]_K`、`S_N([0]_K) → exp([0]_K)`、極限の一意性 | `oneByOne_exp_zero_real`・`oneByOne_exp_zero_complex` |
| `scalar_exp_zero` の結びの 3 行 | `real_scalar_exp_zero`・`complex_scalar_exp_zero` の `calc` の 3 段 |

* `theorem_exp_product`（可換行列の exp の積公式）は具体版 `matrix_exp_product`（`TheoremExpProduct.lean`）を引く。
* `matrix_exp_series_converges` の部分和 `S_N(A) = Σ_{m=0}^{N} (1/m!) A^m` は、Lean では `Finset.range (N + 1)` の上の和で、
  係数を `(m! : K)⁻¹` と書く。`S_N([0]_K) → exp([0]_K)`（`def_exp` (1)）は具体版 `matrix_exp_series_converges` (1)
  （`ClaimMatrixExpSeriesConverges.lean`）を `A → [0]_K` で引く。
* 本文の `‖S_N([0]_K) − [1]_K‖ = ‖[1]_K − [1]_K‖ = ‖O‖ = 0` の 3 行は `oneByOne_exp_zero_real`・`_complex` の `hnorm` の
  `calc` の 3 段で、ノルムは `def_matrix_norm` の Frobenius ノルム（`Matrix.frobeniusNormedRing`）。値が 0 の定数の実数列の収束から
  行列の列の収束へは `tendsto_iff_norm_sub_tendsto_zero`（収束の定義の読み替え）。極限の一意性
  （`matrix_norm_triangle_inequality` (4)）は具体版 `matrix_limit_unique`。
* 本文で `K = ℝ` の場合に根拠を挙げない演算（零行列のスカラー倍・零行列の和・零行列を足すこと）は mathlib の
  `smul_zero`・`Finset.sum_const_zero`・`add_zero` で受ける。`K = ℂ` の場合は本文が引く具体版
  `matrix_smul_zero_matrix`・`matrix_add_zero_matrix`・`finite_sum_of_zero_matrices` を引く。`finite_sum_of_zero_matrices` は
  和の添字を `Fin (r + 1)` に取るので、`Finset.range` の上の和を `Finset.sum_range` で `Fin` の上の和に読んでから引く。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.SpecialFunctions.Exponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Topology.Instances.Matrix
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarLimitIsUnique
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero

namespace Ising2D

open Filter Topology

/-- 本文の「1 行 1 列の行列は成分だけで決まる」（`K = ℝ`）: `A = [A_{11}]_ℝ`。 -/
theorem oneByOneReal_eq_of_entry (A : Matrix (Fin 1) (Fin 1) ℝ) : A = oneByOneReal (A 0 0) := by
  ext i j
  rw [Subsingleton.elim i 0, Subsingleton.elim j 0]
  rfl

/-- 本文の「1 行 1 列の行列は成分だけで決まる」（`K = ℂ`）: `A = [A_{11}]_ℂ`。 -/
theorem oneByOneComplex_eq_of_entry (A : Matrix (Fin 1) (Fin 1) ℂ) : A = oneByOneComplex (A 0 0) := by
  ext i j
  rw [Subsingleton.elim i 0, Subsingleton.elim j 0]
  rfl

/-! ## `K = ℝ` -/

/-- **`def_scalar_exp`**（`K = ℝ`）: Lean の数の exp `Real.exp` は `exp(x) = (exp([x]_ℝ))_{11}` を満たす。 -/
theorem real_exp_eq_oneByOne_exp_entry (x : ℝ) :
    Real.exp x = (NormedSpace.exp (oneByOneReal x)) 0 0 := by
  rw [Real.exp_eq_exp_ℝ]
  exact (exp_one_by_one_entry x).symm

/-- 本文 `scalar_exp_product` の準備（`K = ℝ`）: `(AB)_{11} = A_{11}B_{11}`。 -/
theorem oneByOne_mul_apply_real (A B : Matrix (Fin 1) (Fin 1) ℝ) : (A * B) 0 0 = A 0 0 * B 0 0 :=
  calc (A * B) 0 0
      = ∑ j, A 0 j * B j 0 := Matrix.mul_apply        -- 行列の積の成分（`mat_mult`）
    _ = A 0 0 * B 0 0 := Fin.sum_univ_one _           -- 和は `j = 1` の 1 項だけ

/-- 本文 `scalar_exp_product` の準備（`K = ℝ`）: `[x]_ℝ[y]_ℝ = [y]_ℝ[x]_ℝ`。 -/
theorem oneByOneReal_mul_comm (x y : ℝ) :
    oneByOneReal x * oneByOneReal y = oneByOneReal y * oneByOneReal x := by
  have h : (oneByOneReal x * oneByOneReal y) 0 0 = (oneByOneReal y * oneByOneReal x) 0 0 :=
    calc (oneByOneReal x * oneByOneReal y) 0 0
        = (oneByOneReal x) 0 0 * (oneByOneReal y) 0 0 := oneByOne_mul_apply_real _ _
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
      _ = x * y := rfl                                -- `def_one_by_one_matrix`
      _ = y * x := mul_comm x y                       -- `K` の積の可換性
      _ = (oneByOneReal y) 0 0 * (oneByOneReal x) 0 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = (oneByOneReal y * oneByOneReal x) 0 0 := (oneByOne_mul_apply_real _ _).symm
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
  calc oneByOneReal x * oneByOneReal y
      = oneByOneReal ((oneByOneReal x * oneByOneReal y) 0 0) := oneByOneReal_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneReal ((oneByOneReal y * oneByOneReal x) 0 0) := by rw [h]
                                                      -- 上の鎖
    _ = oneByOneReal y * oneByOneReal x := (oneByOneReal_eq_of_entry _).symm
                                                      -- 1 行 1 列の行列は成分だけで決まる

/-- 本文 `scalar_exp_product` の準備（`K = ℝ`）: `[x]_ℝ + [y]_ℝ = [x+y]_ℝ`。 -/
theorem oneByOneReal_add (x y : ℝ) :
    oneByOneReal x + oneByOneReal y = oneByOneReal (x + y) :=
  calc oneByOneReal x + oneByOneReal y
      = oneByOneReal ((oneByOneReal x + oneByOneReal y) 0 0) := oneByOneReal_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneReal ((oneByOneReal x) 0 0 + (oneByOneReal y) 0 0) := rfl
                                                      -- 行列の和は成分ごと
    _ = oneByOneReal (x + y) := rfl                 -- `def_one_by_one_matrix`

/-- **`scalar_exp_product`**（`K = ℝ`）: `exp(x)exp(y) = exp(x+y)`。本文の結びの 5 行と 1 対 1。 -/
theorem real_scalar_exp_product (x y : ℝ) : Real.exp x * Real.exp y = Real.exp (x + y) :=
  calc Real.exp x * Real.exp y
      = (NormedSpace.exp (oneByOneReal x)) 0 0 * (NormedSpace.exp (oneByOneReal y)) 0 0 := by
        rw [real_exp_eq_oneByOne_exp_entry x, real_exp_eq_oneByOne_exp_entry y]
                                                      -- `def_scalar_exp`
    _ = (NormedSpace.exp (oneByOneReal x) * NormedSpace.exp (oneByOneReal y)) 0 0 :=
        (oneByOne_mul_apply_real _ _).symm            -- 準備の `(AB)_{11} = A_{11}B_{11}`
    _ = (NormedSpace.exp (oneByOneReal x + oneByOneReal y)) 0 0 := by
        rw [matrix_exp_product _ _ (oneByOneReal_mul_comm x y)]
                                                      -- `[x][y] = [y][x]` と `theorem_exp_product`
    _ = (NormedSpace.exp (oneByOneReal (x + y))) 0 0 := by rw [oneByOneReal_add]
                                                      -- `[x] + [y] = [x+y]`
    _ = Real.exp (x + y) := (real_exp_eq_oneByOne_exp_entry (x + y)).symm
                                                      -- `def_scalar_exp`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: `O = [0]_ℝ`。 -/
theorem oneByOneReal_zero : oneByOneReal (0 : ℝ) = 0 := by
  ext i j
  rfl

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: `m ∈ ℤ_{≥1}` について `[0]_ℝ^m = O`（Lean は `m = n + 1`）。 -/
theorem oneByOneReal_zero_pow_succ (n : ℕ) : (oneByOneReal (0 : ℝ)) ^ (n + 1) = 0 := by
  have h : ((oneByOneReal (0 : ℝ)) ^ (n + 1)) 0 0 = 0 :=
    calc ((oneByOneReal (0 : ℝ)) ^ (n + 1)) 0 0
        = ((oneByOneReal (0 : ℝ)) ^ n * oneByOneReal (0 : ℝ)) 0 0 := by rw [pow_succ]
                                                      -- 行列の冪の定義 `A^m := A^{m-1}A`（`def_exp`）
      _ = ((oneByOneReal (0 : ℝ)) ^ n) 0 0 * (oneByOneReal (0 : ℝ)) 0 0 :=
          oneByOne_mul_apply_real _ _                 -- 行列の積の成分、和は `j = 1` の 1 項だけ
      _ = ((oneByOneReal (0 : ℝ)) ^ n) 0 0 * 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = 0 := real_times_zero_is_zero _              -- `real_times_zero_is_zero`
  calc (oneByOneReal (0 : ℝ)) ^ (n + 1)
      = oneByOneReal (((oneByOneReal (0 : ℝ)) ^ (n + 1)) 0 0) := oneByOneReal_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneReal 0 := by rw [h]                 -- 上の鎖
    _ = 0 := oneByOneReal_zero                 -- 上の `O = [0]_ℝ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: 単位行列 `I = [1]_ℝ`。 -/
theorem one_eq_oneByOneReal_one : (1 : Matrix (Fin 1) (Fin 1) ℝ) = oneByOneReal 1 :=
  calc (1 : Matrix (Fin 1) (Fin 1) ℝ)
      = oneByOneReal ((1 : Matrix (Fin 1) (Fin 1) ℝ) 0 0) := oneByOneReal_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneReal 1 := by rw [Matrix.one_apply_eq]
                                                      -- 単位行列の対角成分は `1`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: 部分和 `S_N([0]_ℝ) = [1]_ℝ`。 -/
private theorem one_by_one_real_one_smul (A : Matrix (Fin 1) (Fin 1) ℝ) : (1 : ℝ) • A = A := by
  ext i j
  rw [Matrix.smul_apply, smul_eq_mul, one_mul]

/-- 実行列の零行列の和とスカラー倍（成分は実数の `r · 0 = 0` と `x + 0 = x`）。 -/
private theorem one_by_one_real_smul_zero (r : ℝ) : r • (0 : Matrix (Fin 1) (Fin 1) ℝ) = 0 := by
  ext i j
  rw [Matrix.smul_apply, smul_eq_mul, Matrix.zero_apply, real_times_zero_is_zero]

private theorem one_by_one_real_add_zero (A : Matrix (Fin 1) (Fin 1) ℝ) : A + 0 = A := by
  ext i j
  rw [Matrix.add_apply, Matrix.zero_apply, add_zero]

private theorem one_by_one_real_sum_of_zero (r : ℕ) :
    ∑ _m ∈ Finset.range (r + 1), (0 : Matrix (Fin 1) (Fin 1) ℝ) = 0 := by
  induction r with
  | zero => rw [Finset.sum_range_one]
  | succ r ih => rw [Finset.sum_range_succ, ih, one_by_one_real_add_zero]

private theorem one_by_one_real_sub_self (A : Matrix (Fin 1) (Fin 1) ℝ) : A - A = 0 := by
  ext i j
  rw [Matrix.sub_apply, Matrix.zero_apply, sub_self]

theorem oneByOne_zero_partial_exp_sum_real (N : ℕ) :
    ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ m
      = oneByOneReal 1 := by
  cases N with
  | zero =>
    calc ∑ m ∈ Finset.range (0 + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ m
        = ((Nat.factorial 0 : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ 0 := Finset.sum_range_one _
                                                      -- 1 項だけの和はその項
      _ = ((Nat.factorial 0 : ℝ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℝ) := by rw [pow_zero]
                                                      -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 := by rw [Nat.factorial_zero, inclusion_zz_to_rr_of_one, inv_one, one_by_one_real_one_smul]
                                                      -- `0! = 1`
      _ = oneByOneReal 1 := one_eq_oneByOneReal_one
                                                      -- `I = [I_{11}]_ℝ = [1]_ℝ`
  | succ n =>
    calc ∑ m ∈ Finset.range (n + 1 + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ m
        = ((Nat.factorial 0 : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ 0
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ (m + 1) := by
          rw [Finset.range_eq_Ico, Finset.sum_eq_sum_Ico_succ_bot (Nat.succ_pos _), Finset.sum_Ico_eq_sum_range]
          simp only [Nat.zero_add, Nat.succ_sub_one, Nat.add_comm 1]  -- 第 0 項を分ける
      _ = ((Nat.factorial 0 : ℝ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℝ)
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ (m + 1) := by
          rw [pow_zero]                               -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ (m + 1) := by
          rw [Nat.factorial_zero, inclusion_zz_to_rr_of_one, inv_one, one_by_one_real_one_smul]
                                                      -- `0! = 1`
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (0 : Matrix (Fin 1) (Fin 1) ℝ) := by
          simp_rw [oneByOneReal_zero_pow_succ] -- 上の `[0]_ℝ^m = O`（`m ≥ 1`）
      _ = 1 + ∑ _m ∈ Finset.range (n + 1), (0 : Matrix (Fin 1) (Fin 1) ℝ) := by
          simp_rw [one_by_one_real_smul_zero]         -- 零行列のスカラー倍は零行列
      _ = 1 + 0 := by rw [one_by_one_real_sum_of_zero n] -- 零行列どうしの和は零行列
      _ = 1 := one_by_one_real_add_zero _             -- 零行列は行列の加法の単位元
      _ = oneByOneReal 1 := one_eq_oneByOneReal_one
                                                      -- `I = [I_{11}]_ℝ = [1]_ℝ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: `exp([0]_ℝ) = [1]_ℝ`。`S_N([0]_ℝ) → [1]_ℝ` と `S_N([0]_ℝ) → exp([0]_ℝ)` と
極限の一意性から。 -/
theorem oneByOne_exp_zero_real : NormedSpace.exp (oneByOneReal (0 : ℝ)) = oneByOneReal 1 := by
  -- `def_matrix_norm` の行列のノルム（Frobenius ノルム。完備性は成分ごとの直積 `Fin 1 → Fin 1 → ℝ` のもの）
  letI : NormedRing (Matrix (Fin 1) (Fin 1) ℝ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℝ (Matrix (Fin 1) (Fin 1) ℝ) := Matrix.frobeniusNormedAlgebra
  set S : ℕ → Matrix (Fin 1) (Fin 1) ℝ :=
    fun N => ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneReal (0 : ℝ)) ^ m with hS
  -- すべての `N ∈ ℤ_{≥0}` で `‖S_N([0]_ℝ) − [1]_ℝ‖ = 0`
  have hnorm : ∀ N : ℕ, ‖S N - oneByOneReal (1 : ℝ)‖ = 0 := fun N =>
    calc ‖S N - oneByOneReal (1 : ℝ)‖
        = ‖oneByOneReal (1 : ℝ) - oneByOneReal 1‖ :=
          congrArg (fun A => ‖A - oneByOneReal (1 : ℝ)‖) (oneByOne_zero_partial_exp_sum_real N)
                                                      -- `N = 0` と `N ≥ 1` の部分和の鎖
      _ = ‖(0 : Matrix (Fin 1) (Fin 1) ℝ)‖ := by
          rw [one_by_one_real_sub_self]               -- 行列の差は成分ごと
      _ = 0 := (matrix_norm_nonneg_and_eq_zero_iff _).2.mpr rfl
                                                      -- `matrix_norm_triangle_inequality` (1)
  -- 値が 0 の定数の実数列は 0 に収束するので、`def_matrix_norm` の意味で `S_N([0]_ℝ) → [1]_ℝ`
  have hC : Tendsto S atTop (𝓝 (oneByOneReal (1 : ℝ))) := by
    refine tendsto_iff_norm_sub_tendsto_zero.mpr ?_
    simp only [hnorm]
    exact tendsto_const_nhds
  -- `S_N([0]_ℝ) → exp([0]_ℝ)`（`def_exp` (1)）
  have hE : Tendsto S atTop (𝓝 (NormedSpace.exp (oneByOneReal (0 : ℝ)))) := by
    exact (matrix_exp_series_converges (oneByOneReal (0 : ℝ))).1  -- `matrix_exp_series_converges` (1)
  exact matrix_limit_unique S _ _
    (tendsto_iff_norm_sub_tendsto_zero.mp hE)
    (tendsto_iff_norm_sub_tendsto_zero.mp hC)
                                                      -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）

/-- **`scalar_exp_zero`**（`K = ℝ`）: `exp(0) = 1`。本文の結びの 3 行と 1 対 1。 -/
theorem real_scalar_exp_zero : Real.exp 0 = 1 :=
  calc Real.exp 0
      = (NormedSpace.exp (oneByOneReal (0 : ℝ))) 0 0 := real_exp_eq_oneByOne_exp_entry 0
                                                      -- `def_scalar_exp`
    _ = (oneByOneReal (1 : ℝ)) 0 0 := by rw [oneByOne_exp_zero_real]
                                                      -- 上の `exp([0]_ℝ) = [1]_ℝ`
    _ = 1 := rfl                                      -- `def_one_by_one_matrix`

/-- `theorem_exp_product` を `n = 1`、`K = ℝ` で有限和へ繰り返し当てる: `exp(Σ_{i∈s} x_i) = Π_{i∈s} exp(x_i)`。
本文と同じく 1 項の和から始める帰納法で示す。項の無い和は本文の範囲外で、`exp(0)exp(0) = exp(0 + 0) = exp(0)` を
`exp(0)` で割って閉じる。 -/
theorem real_exp_finset_sum_of_exp_product {ι : Type*} (s : Finset ι) (x : ι → ℝ) :
    Real.exp (∑ i ∈ s, x i) = ∏ i ∈ s, Real.exp (x i) := by
  rcases s.eq_empty_or_nonempty with rfl | hs
  · have h : Real.exp 0 * Real.exp 0 = Real.exp 0 * 1 := by
      rw [← real_exp_add_of_exp_product, add_zero, mul_one]
    rw [Finset.sum_empty, Finset.prod_empty]
    have h0 : Real.exp 0 ≠ 0 := fun h0 => by
      have h1 := Real.exp_log real_zero_less_than_one        -- `exp(log 1) = 1`（`def_real_logarithm_positive`）
      rw [← add_zero (Real.log 1), real_exp_add_of_exp_product, h0, mul_zero] at h1
      exact zero_ne_one h1
    exact mul_left_cancel₀ h0 h                -- 本文の範囲外（項の無い和）
  · induction hs using Finset.Nonempty.cons_induction with
    | singleton a => rw [Finset.sum_singleton, Finset.prod_singleton]   -- 1 項の和は両辺とも `exp(x_a)`
    | cons a s ha hs ih =>
      rw [Finset.sum_cons, Finset.prod_cons, real_exp_add_of_exp_product, ih]

/-! ## `K = ℂ` -/

/-- **`def_scalar_exp`**（`K = ℂ`）: Lean の数の exp `Complex.exp` は `exp(x) = (exp([x]_ℂ))_{11}` を満たす。 -/
theorem complex_exp_eq_oneByOne_exp_entry (x : ℂ) :
    Complex.exp x = (NormedSpace.exp (oneByOneComplex x)) 0 0 := by
  rw [Complex.exp_eq_exp_ℂ]
  exact (exp_one_by_one_entry x).symm

/-- 本文 `scalar_exp_product` の準備（`K = ℂ`）: `(AB)_{11} = A_{11}B_{11}`。 -/
theorem oneByOne_mul_apply_complex (A B : Matrix (Fin 1) (Fin 1) ℂ) :
    (A * B) 0 0 = A 0 0 * B 0 0 :=
  calc (A * B) 0 0
      = ∑ j, A 0 j * B j 0 := matrix_mul_apply_sum A B 0 0
                                                      -- 行列の積の成分（`mat_mult`）
    _ = A 0 0 * B 0 0 := Fin.sum_univ_one _           -- 和は `j = 1` の 1 項だけ

/-- 本文 `scalar_exp_product` の準備（`K = ℂ`）: `[x]_ℂ[y]_ℂ = [y]_ℂ[x]_ℂ`。 -/
theorem oneByOneComplex_mul_comm (x y : ℂ) :
    oneByOneComplex x * oneByOneComplex y = oneByOneComplex y * oneByOneComplex x := by
  have h : (oneByOneComplex x * oneByOneComplex y) 0 0 = (oneByOneComplex y * oneByOneComplex x) 0 0 :=
    calc (oneByOneComplex x * oneByOneComplex y) 0 0
        = (oneByOneComplex x) 0 0 * (oneByOneComplex y) 0 0 := oneByOne_mul_apply_complex _ _
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
      _ = x * y := rfl                                -- `def_one_by_one_matrix`
      _ = y * x := complex_numbers_form_a_field_mul_comm x y                       -- `K` の積の可換性
      _ = (oneByOneComplex y) 0 0 * (oneByOneComplex x) 0 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = (oneByOneComplex y * oneByOneComplex x) 0 0 := (oneByOne_mul_apply_complex _ _).symm
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
  calc oneByOneComplex x * oneByOneComplex y
      = oneByOneComplex ((oneByOneComplex x * oneByOneComplex y) 0 0) := oneByOneComplex_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneComplex ((oneByOneComplex y * oneByOneComplex x) 0 0) := by rw [h]
                                                      -- 上の鎖
    _ = oneByOneComplex y * oneByOneComplex x := (oneByOneComplex_eq_of_entry _).symm
                                                      -- 1 行 1 列の行列は成分だけで決まる

/-- 本文 `scalar_exp_product` の準備（`K = ℂ`）: `[x]_ℂ + [y]_ℂ = [x+y]_ℂ`。 -/
theorem oneByOneComplex_add (x y : ℂ) :
    oneByOneComplex x + oneByOneComplex y = oneByOneComplex (x + y) :=
  calc oneByOneComplex x + oneByOneComplex y
      = oneByOneComplex ((oneByOneComplex x + oneByOneComplex y) 0 0) := oneByOneComplex_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneComplex ((oneByOneComplex x) 0 0 + (oneByOneComplex y) 0 0) := rfl
                                                      -- 行列の和は成分ごと
    _ = oneByOneComplex (x + y) := rfl                 -- `def_one_by_one_matrix`

/-- **`scalar_exp_product`**（`K = ℂ`）: `exp(x)exp(y) = exp(x+y)`。本文の結びの 5 行と 1 対 1。 -/
theorem complex_scalar_exp_product (x y : ℂ) : Complex.exp x * Complex.exp y = Complex.exp (x + y) :=
  calc Complex.exp x * Complex.exp y
      = (NormedSpace.exp (oneByOneComplex x)) 0 0 * (NormedSpace.exp (oneByOneComplex y)) 0 0 := by
        rw [complex_exp_eq_oneByOne_exp_entry x, complex_exp_eq_oneByOne_exp_entry y]
                                                      -- `def_scalar_exp`
    _ = (NormedSpace.exp (oneByOneComplex x) * NormedSpace.exp (oneByOneComplex y)) 0 0 :=
        (oneByOne_mul_apply_complex _ _).symm         -- 準備の `(AB)_{11} = A_{11}B_{11}`
    _ = (NormedSpace.exp (oneByOneComplex x + oneByOneComplex y)) 0 0 := by
        rw [matrix_exp_product _ _ (oneByOneComplex_mul_comm x y)]
                                                      -- `[x][y] = [y][x]` と `theorem_exp_product`
    _ = (NormedSpace.exp (oneByOneComplex (x + y))) 0 0 := by rw [oneByOneComplex_add]
                                                      -- `[x] + [y] = [x+y]`
    _ = Complex.exp (x + y) := (complex_exp_eq_oneByOne_exp_entry (x + y)).symm
                                                      -- `def_scalar_exp`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: `O = [0]_ℂ`。 -/
theorem oneByOneComplex_zero : oneByOneComplex (0 : ℂ) = 0 := by
  ext i j
  rfl

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: `m ∈ ℤ_{≥1}` について `[0]_ℂ^m = O`（Lean は `m = n + 1`）。 -/
theorem oneByOneComplex_zero_pow_succ (n : ℕ) : (oneByOneComplex (0 : ℂ)) ^ (n + 1) = 0 := by
  have h : ((oneByOneComplex (0 : ℂ)) ^ (n + 1)) 0 0 = 0 :=
    calc ((oneByOneComplex (0 : ℂ)) ^ (n + 1)) 0 0
        = ((oneByOneComplex (0 : ℂ)) ^ n * oneByOneComplex (0 : ℂ)) 0 0 := by rw [pow_succ]
                                                      -- 行列の冪の定義 `A^m := A^{m-1}A`（`def_exp`）
      _ = ((oneByOneComplex (0 : ℂ)) ^ n) 0 0 * (oneByOneComplex (0 : ℂ)) 0 0 :=
          oneByOne_mul_apply_complex _ _              -- 行列の積の成分、和は `j = 1` の 1 項だけ
      _ = ((oneByOneComplex (0 : ℂ)) ^ n) 0 0 * 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = 0 := complex_times_zero_is_zero _           -- `complex_times_zero_is_zero`
  calc (oneByOneComplex (0 : ℂ)) ^ (n + 1)
      = oneByOneComplex (((oneByOneComplex (0 : ℂ)) ^ (n + 1)) 0 0) := oneByOneComplex_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneComplex 0 := by rw [h]                 -- 上の鎖
    _ = 0 := oneByOneComplex_zero              -- 上の `O = [0]_ℂ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: 単位行列 `I = [1]_ℂ`。 -/
theorem one_eq_oneByOneComplex_one : (1 : Matrix (Fin 1) (Fin 1) ℂ) = oneByOneComplex 1 :=
  calc (1 : Matrix (Fin 1) (Fin 1) ℂ)
      = oneByOneComplex ((1 : Matrix (Fin 1) (Fin 1) ℂ) 0 0) := oneByOneComplex_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneComplex 1 := by rw [Matrix.one_apply_eq]
                                                      -- 単位行列の対角成分は `1`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: 部分和 `S_N([0]_ℂ) = [1]_ℂ`。 -/
theorem oneByOne_zero_partial_exp_sum_complex (N : ℕ) :
    ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ m
      = oneByOneComplex 1 := by
  cases N with
  | zero =>
    calc ∑ m ∈ Finset.range (0 + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ m
        = ((Nat.factorial 0 : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ 0 := Finset.sum_range_one _
                                                      -- 1 項だけの和はその項
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℂ) := by rw [pow_zero]
                                                      -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 := by rw [Nat.factorial_zero, ← Complex.ofReal_natCast 1,
            complex_ofReal_inv_components _ (Nat.cast_ne_zero.mpr Nat.one_ne_zero), inclusion_zz_to_rr_of_one, inv_one, ← complex_one_eq_ofReal_one, matrix_one_smul]
                                                      -- `0! = 1`
      _ = oneByOneComplex 1 := one_eq_oneByOneComplex_one
                                                      -- `I = [I_{11}]_ℂ = [1]_ℂ`
  | succ n =>
    calc ∑ m ∈ Finset.range (n + 1 + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ m
        = ((Nat.factorial 0 : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ 0
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ (m + 1) := by
          rw [Finset.range_eq_Ico, Finset.sum_eq_sum_Ico_succ_bot (Nat.succ_pos _), Finset.sum_Ico_eq_sum_range]
          simp only [Nat.zero_add, Nat.succ_sub_one, Nat.add_comm 1]  -- 第 0 項を分ける
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℂ)
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ (m + 1) := by
          rw [pow_zero]                               -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ (m + 1) := by
          rw [Nat.factorial_zero, ← Complex.ofReal_natCast 1,
            complex_ofReal_inv_components _ (Nat.cast_ne_zero.mpr Nat.one_ne_zero), inclusion_zz_to_rr_of_one, inv_one, ← complex_one_eq_ofReal_one, matrix_one_smul]
                                                      -- `0! = 1`
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (0 : Matrix (Fin 1) (Fin 1) ℂ) := by
          simp_rw [oneByOneComplex_zero_pow_succ]
                                                      -- 上の `[0]_ℂ^m = O`（`m ≥ 1`）
      _ = 1 + ∑ _m ∈ Finset.range (n + 1), (0 : Matrix (Fin 1) (Fin 1) ℂ) := by
          simp_rw [matrix_smul_zero_matrix]           -- `scalar_multiple_of_zero_matrix` を各項へ
      _ = 1 + ∑ _j : Fin (n + 1), (0 : Matrix (Fin 1) (Fin 1) ℂ) := by
          rw [Finset.sum_range (fun _ => (0 : Matrix (Fin 1) (Fin 1) ℂ))]
                                                      -- 添字 `m ∈ {1, …, N}` を番号 `Fin N` で読む
      _ = 1 + 0 := by rw [finite_sum_of_zero_matrices n]
                                                      -- `finite_sum_of_zero_matrices`（`m, n → 1`, `r → N`）
      _ = 1 := matrix_add_zero_matrix _               -- `matrix_plus_zero_matrix`（`X → I`）
      _ = oneByOneComplex 1 := one_eq_oneByOneComplex_one
                                                      -- `I = [I_{11}]_ℂ = [1]_ℂ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: `exp([0]_ℂ) = [1]_ℂ`。`S_N([0]_ℂ) → [1]_ℂ` と `S_N([0]_ℂ) → exp([0]_ℂ)` と
極限の一意性から。 -/
theorem oneByOne_exp_zero_complex : NormedSpace.exp (oneByOneComplex (0 : ℂ)) = oneByOneComplex 1 := by
  -- `def_matrix_norm` の行列のノルム（Frobenius ノルム。完備性は成分ごとの直積 `Fin 1 → Fin 1 → ℂ` のもの）
  letI : NormedRing (Matrix (Fin 1) (Fin 1) ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix (Fin 1) (Fin 1) ℂ) := Matrix.frobeniusNormedAlgebra
  set S : ℕ → Matrix (Fin 1) (Fin 1) ℂ :=
    fun N => ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneComplex (0 : ℂ)) ^ m with hS
  -- すべての `N ∈ ℤ_{≥0}` で `‖S_N([0]_ℂ) − [1]_ℂ‖ = 0`
  have hnorm : ∀ N : ℕ, ‖S N - oneByOneComplex (1 : ℂ)‖ = 0 := fun N =>
    calc ‖S N - oneByOneComplex (1 : ℂ)‖
        = ‖oneByOneComplex (1 : ℂ) - oneByOneComplex 1‖ :=
          congrArg (fun A => ‖A - oneByOneComplex (1 : ℂ)‖) (oneByOne_zero_partial_exp_sum_complex N)
                                                      -- `N = 0` と `N ≥ 1` の部分和の鎖
      _ = ‖(0 : Matrix (Fin 1) (Fin 1) ℂ)‖ := by
          rw [(matrix_sub_eq_zero_iff _ _).2 rfl]                             -- `matrix_difference_zero_iff_equal` の `⇐`（`A, B → [1]_ℂ`）
      _ = 0 := (matrix_norm_nonneg_and_eq_zero_iff _).2.mpr rfl
                                                      -- `matrix_norm_triangle_inequality` (1)
  -- 値が 0 の定数の実数列は 0 に収束するので、`def_matrix_norm` の意味で `S_N([0]_ℂ) → [1]_ℂ`
  have hC : Tendsto S atTop (𝓝 (oneByOneComplex (1 : ℂ))) := by
    refine tendsto_iff_norm_sub_tendsto_zero.mpr ?_
    simp only [hnorm]
    exact tendsto_const_nhds
  -- `S_N([0]_ℂ) → exp([0]_ℂ)`（`def_exp` (1)）
  have hE : Tendsto S atTop (𝓝 (NormedSpace.exp (oneByOneComplex (0 : ℂ)))) := by
    exact (matrix_exp_series_converges (oneByOneComplex (0 : ℂ))).1  -- `matrix_exp_series_converges` (1)
  exact matrix_limit_unique S _ _
    (tendsto_iff_norm_sub_tendsto_zero.mp hE)
    (tendsto_iff_norm_sub_tendsto_zero.mp hC)
                                                      -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）

/-- **`scalar_exp_zero`**（`K = ℂ`）: `exp(0) = 1`。本文の結びの 3 行と 1 対 1。 -/
theorem complex_scalar_exp_zero : Complex.exp 0 = 1 :=
  calc Complex.exp 0
      = (NormedSpace.exp (oneByOneComplex (0 : ℂ))) 0 0 := complex_exp_eq_oneByOne_exp_entry 0
                                                      -- `def_scalar_exp`
    _ = (oneByOneComplex (1 : ℂ)) 0 0 := by rw [oneByOne_exp_zero_complex]
                                                      -- 上の `exp([0]_ℂ) = [1]_ℂ`
    _ = 1 := rfl                                      -- `def_one_by_one_matrix`

end Ising2D
