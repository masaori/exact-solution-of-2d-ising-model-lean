/-
# 数の exp の指数法則と `exp(0) = 1`（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* `exp_linear_map_008_claim_scalar_exp_product`（ラベル **`scalar_exp_product`**）: `x, y ∈ K` について `exp(x)exp(y) = exp(x+y)`
* `exp_linear_map_009_claim_scalar_exp_zero`（ラベル **`scalar_exp_zero`**）: `exp(0) = 1`

本文の `K := ℝ` と `K := ℂ` の二つの場合を、別々の宣言に立てる（`real_*`・`complex_*`）。

## 本文の定義との対応

* `def_one_by_one_matrix` の `[x]_K ∈ Mat(1,K)` は `oneByOneMatrix x`。「1 行 1 列の行列は成分だけで決まる」は
  `oneByOneMatrix_eq_of_entry`（`A = [A_{11}]_K`）。添字 `1` は Lean の `0 : Fin 1` である。
* `def_exp` の行列の exp は mathlib の `NormedSpace.exp`（`Representation.lean` の `matExp` と同じ）。
* `def_scalar_exp` の `exp(x) := (exp([x]_K))_{11}` は、Lean の数の exp（mathlib の `Real.exp`・`Complex.exp`。ほかの具体版が
  数の exp をこれで書く）がこの式を満たすことの補題 `real_exp_eq_oneByOne_exp_entry`・`complex_exp_eq_oneByOne_exp_entry` で受ける。
  補題の証明は本文の段ではなく、mathlib の `Matrix.exp_diagonal`・`Pi.coe_exp`・`Real.exp_eq_exp_ℝ`・`Complex.exp_eq_exp_ℂ`
  による読み替えである。

## 人手証明との対応

| 人手の段 | Lean |
| --- | --- |
| `scalar_exp_product` の準備 `(AB)_{11} = Σ_{j=1}^{1} A_{1j}B_{j1} = A_{11}B_{11}` | `oneByOne_mul_apply_real`・`oneByOne_mul_apply_complex` |
| 同じく `[x]_K[y]_K = [y]_K[x]_K` の 5 行と 3 行の鎖 | `oneByOneMatrix_mul_comm_real`・`oneByOneMatrix_mul_comm_complex` |
| 同じく `[x]_K + [y]_K = [x+y]_K` の 3 行 | `oneByOneMatrix_add_real`・`oneByOneMatrix_add_complex` |
| `scalar_exp_product` の結びの 5 行 | `real_scalar_exp_product`・`complex_scalar_exp_product` の `calc` の 5 段 |
| `scalar_exp_zero` の準備 `[0]_K^m = O`（`m ≥ 1`）の 5 行と 3 行 | `oneByOneMatrix_zero_pow_succ_real`・`oneByOneMatrix_zero_pow_succ_complex` |
| 同じく `S_0([0]_K) = [1]_K` と `S_N([0]_K) = [1]_K`（`N ≥ 1`） | `oneByOne_zero_partial_exp_sum_real`・`oneByOne_zero_partial_exp_sum_complex` の `zero`・`succ` の枝 |
| 同じく `S_N([0]_K) → [1]_K`、`S_N([0]_K) → exp([0]_K)`、極限の一意性 | `oneByOne_exp_zero_real`・`oneByOne_exp_zero_complex` |
| `scalar_exp_zero` の結びの 3 行 | `real_scalar_exp_zero`・`complex_scalar_exp_zero` の `calc` の 3 段 |

* `theorem_exp_product`（可換行列の exp の積公式）は Lean の具体版が無く、ほかの具体版と同じく mathlib の
  `Matrix.exp_add_of_commute` を引く。
* `matrix_exp_series_converges` の部分和 `S_N(A) = Σ_{m=0}^{N} (1/m!) A^m` は、Lean では `Finset.range (N + 1)` の上の和で、
  係数を `(m! : K)⁻¹` と書く（`Representation.lean` の `matExp_hasSum` と同じ形）。`S_N([0]_K) → exp([0]_K)`（`def_exp` (1)）は
  `matExp_hasSum` と同じく Frobenius ノルムを入れた `NormedSpace.exp_series_hasSum_exp'` から得る（完備性は直積のもの）。
  `matrix_exp_series_converges` も Lean の具体版が無い。
* 本文の `‖S_N([0]_K) − [1]_K‖ = ‖[1]_K − [1]_K‖ = ‖O‖ = 0` の 3 行は `oneByOne_exp_zero_real`・`_complex` の `hnorm` の
  `calc` の 3 段で、ノルムは `def_matrix_norm` の Frobenius ノルム（`Matrix.frobeniusNormedRing`）。値が 0 の定数の実数列の収束から
  行列の列の収束へは `tendsto_iff_norm_sub_tendsto_zero`（収束の定義の読み替え）。極限の一意性
  （`matrix_norm_triangle_inequality` (4)）は mathlib の `tendsto_nhds_unique`。
* 本文で `K = ℝ` の場合に根拠を挙げない演算（零行列のスカラー倍・零行列の和・零行列を足すこと）は mathlib の
  `smul_zero`・`Finset.sum_const_zero`・`add_zero` で受ける。`K = ℂ` の場合は本文が引く具体版
  `matrix_smul_zero_matrix`・`matrix_add_zero_matrix` を引き、`finite_sum_of_zero_matrices` は和の添字が `Fin (r + 1)` に
  限るので、`Finset.range` の上の和を mathlib の `Finset.sum_const_zero` で受ける。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.SpecialFunctions.Exponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Topology.Instances.Matrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero

namespace Ising2D

open Filter Topology

/-- **`def_one_by_one_matrix`**: `x ∈ K` に対して、ただ一つの成分が `x` の 1 行 1 列の行列 `[x]_K`。 -/
def oneByOneMatrix {K : Type*} (x : K) : Matrix (Fin 1) (Fin 1) K := Matrix.of fun _ _ => x

/-- 本文の「1 行 1 列の行列は成分だけで決まる」: `A = [A_{11}]_K`。 -/
theorem oneByOneMatrix_eq_of_entry {K : Type*} (A : Matrix (Fin 1) (Fin 1) K) :
    A = oneByOneMatrix (A 0 0) := by
  ext i j
  rw [Subsingleton.elim i 0, Subsingleton.elim j 0]
  rfl

/-! ## `K = ℝ` -/

/-- 本文の `[x]_ℝ` は対角成分が `x` の対角行列（`def_scalar_exp` の読み替えにだけ使う）。 -/
theorem oneByOneMatrix_eq_diagonal_real (x : ℝ) :
    oneByOneMatrix x = Matrix.diagonal (fun _ : Fin 1 => x) := by
  ext i j
  rw [Subsingleton.elim i 0, Subsingleton.elim j 0, Matrix.diagonal_apply_eq]
  rfl

/-- **`def_scalar_exp`**（`K = ℝ`）: Lean の数の exp `Real.exp` は `exp(x) = (exp([x]_ℝ))_{11}` を満たす。 -/
theorem real_exp_eq_oneByOne_exp_entry (x : ℝ) :
    Real.exp x = (NormedSpace.exp (oneByOneMatrix x)) 0 0 := by
  rw [oneByOneMatrix_eq_diagonal_real, Matrix.exp_diagonal, Matrix.diagonal_apply_eq, Pi.coe_exp,
    Real.exp_eq_exp_ℝ]

/-- 本文 `scalar_exp_product` の準備（`K = ℝ`）: `(AB)_{11} = A_{11}B_{11}`。 -/
theorem oneByOne_mul_apply_real (A B : Matrix (Fin 1) (Fin 1) ℝ) : (A * B) 0 0 = A 0 0 * B 0 0 :=
  calc (A * B) 0 0
      = ∑ j, A 0 j * B j 0 := Matrix.mul_apply        -- 行列の積の成分（`mat_mult`）
    _ = A 0 0 * B 0 0 := Fin.sum_univ_one _           -- 和は `j = 1` の 1 項だけ

/-- 本文 `scalar_exp_product` の準備（`K = ℝ`）: `[x]_ℝ[y]_ℝ = [y]_ℝ[x]_ℝ`。 -/
theorem oneByOneMatrix_mul_comm_real (x y : ℝ) :
    oneByOneMatrix x * oneByOneMatrix y = oneByOneMatrix y * oneByOneMatrix x := by
  have h : (oneByOneMatrix x * oneByOneMatrix y) 0 0 = (oneByOneMatrix y * oneByOneMatrix x) 0 0 :=
    calc (oneByOneMatrix x * oneByOneMatrix y) 0 0
        = (oneByOneMatrix x) 0 0 * (oneByOneMatrix y) 0 0 := oneByOne_mul_apply_real _ _
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
      _ = x * y := rfl                                -- `def_one_by_one_matrix`
      _ = y * x := mul_comm x y                       -- `K` の積の可換性
      _ = (oneByOneMatrix y) 0 0 * (oneByOneMatrix x) 0 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = (oneByOneMatrix y * oneByOneMatrix x) 0 0 := (oneByOne_mul_apply_real _ _).symm
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
  calc oneByOneMatrix x * oneByOneMatrix y
      = oneByOneMatrix ((oneByOneMatrix x * oneByOneMatrix y) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix ((oneByOneMatrix y * oneByOneMatrix x) 0 0) := by rw [h]
                                                      -- 上の鎖
    _ = oneByOneMatrix y * oneByOneMatrix x := (oneByOneMatrix_eq_of_entry _).symm
                                                      -- 1 行 1 列の行列は成分だけで決まる

/-- 本文 `scalar_exp_product` の準備（`K = ℝ`）: `[x]_ℝ + [y]_ℝ = [x+y]_ℝ`。 -/
theorem oneByOneMatrix_add_real (x y : ℝ) :
    oneByOneMatrix x + oneByOneMatrix y = oneByOneMatrix (x + y) :=
  calc oneByOneMatrix x + oneByOneMatrix y
      = oneByOneMatrix ((oneByOneMatrix x + oneByOneMatrix y) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix ((oneByOneMatrix x) 0 0 + (oneByOneMatrix y) 0 0) := rfl
                                                      -- 行列の和は成分ごと
    _ = oneByOneMatrix (x + y) := rfl                 -- `def_one_by_one_matrix`

/-- **`scalar_exp_product`**（`K = ℝ`）: `exp(x)exp(y) = exp(x+y)`。本文の結びの 5 行と 1 対 1。 -/
theorem real_scalar_exp_product (x y : ℝ) : Real.exp x * Real.exp y = Real.exp (x + y) :=
  calc Real.exp x * Real.exp y
      = (NormedSpace.exp (oneByOneMatrix x)) 0 0 * (NormedSpace.exp (oneByOneMatrix y)) 0 0 := by
        rw [real_exp_eq_oneByOne_exp_entry x, real_exp_eq_oneByOne_exp_entry y]
                                                      -- `def_scalar_exp`
    _ = (NormedSpace.exp (oneByOneMatrix x) * NormedSpace.exp (oneByOneMatrix y)) 0 0 :=
        (oneByOne_mul_apply_real _ _).symm            -- 準備の `(AB)_{11} = A_{11}B_{11}`
    _ = (NormedSpace.exp (oneByOneMatrix x + oneByOneMatrix y)) 0 0 := by
        rw [Matrix.exp_add_of_commute _ _ (oneByOneMatrix_mul_comm_real x y)]
                                                      -- `[x][y] = [y][x]` と `theorem_exp_product`
    _ = (NormedSpace.exp (oneByOneMatrix (x + y))) 0 0 := by rw [oneByOneMatrix_add_real]
                                                      -- `[x] + [y] = [x+y]`
    _ = Real.exp (x + y) := (real_exp_eq_oneByOne_exp_entry (x + y)).symm
                                                      -- `def_scalar_exp`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: `O = [0]_ℝ`。 -/
theorem oneByOneMatrix_zero_real : oneByOneMatrix (0 : ℝ) = 0 := by
  ext i j
  rfl

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: `m ∈ ℤ_{≥1}` について `[0]_ℝ^m = O`（Lean は `m = n + 1`）。 -/
theorem oneByOneMatrix_zero_pow_succ_real (n : ℕ) : (oneByOneMatrix (0 : ℝ)) ^ (n + 1) = 0 := by
  have h : ((oneByOneMatrix (0 : ℝ)) ^ (n + 1)) 0 0 = 0 :=
    calc ((oneByOneMatrix (0 : ℝ)) ^ (n + 1)) 0 0
        = ((oneByOneMatrix (0 : ℝ)) ^ n * oneByOneMatrix (0 : ℝ)) 0 0 := by rw [pow_succ]
                                                      -- 行列の冪の定義 `A^m := A^{m-1}A`（`def_exp`）
      _ = ((oneByOneMatrix (0 : ℝ)) ^ n) 0 0 * (oneByOneMatrix (0 : ℝ)) 0 0 :=
          oneByOne_mul_apply_real _ _                 -- 行列の積の成分、和は `j = 1` の 1 項だけ
      _ = ((oneByOneMatrix (0 : ℝ)) ^ n) 0 0 * 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = 0 := real_times_zero_is_zero _              -- `real_times_zero_is_zero`
  calc (oneByOneMatrix (0 : ℝ)) ^ (n + 1)
      = oneByOneMatrix (((oneByOneMatrix (0 : ℝ)) ^ (n + 1)) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix 0 := by rw [h]                 -- 上の鎖
    _ = 0 := oneByOneMatrix_zero_real                 -- 上の `O = [0]_ℝ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: 単位行列 `I = [1]_ℝ`。 -/
theorem one_eq_oneByOneMatrix_one_real : (1 : Matrix (Fin 1) (Fin 1) ℝ) = oneByOneMatrix 1 :=
  calc (1 : Matrix (Fin 1) (Fin 1) ℝ)
      = oneByOneMatrix ((1 : Matrix (Fin 1) (Fin 1) ℝ) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix 1 := by rw [Matrix.one_apply_eq]
                                                      -- 単位行列の対角成分は `1`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: 部分和 `S_N([0]_ℝ) = [1]_ℝ`。 -/
theorem oneByOne_zero_partial_exp_sum_real (N : ℕ) :
    ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ m
      = oneByOneMatrix 1 := by
  cases N with
  | zero =>
    calc ∑ m ∈ Finset.range (0 + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ m
        = ((Nat.factorial 0 : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ 0 := Finset.sum_range_one _
                                                      -- 1 項だけの和はその項
      _ = ((Nat.factorial 0 : ℝ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℝ) := by rw [pow_zero]
                                                      -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 := by rw [Nat.factorial_zero, Nat.cast_one, inv_one, one_smul]
                                                      -- `0! = 1`
      _ = oneByOneMatrix 1 := one_eq_oneByOneMatrix_one_real
                                                      -- `I = [I_{11}]_ℝ = [1]_ℝ`
  | succ n =>
    calc ∑ m ∈ Finset.range (n + 1 + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ m
        = ((Nat.factorial 0 : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ 0
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ (m + 1) := by
          rw [Finset.sum_range_succ', add_comm]       -- 第 0 項を分ける
      _ = ((Nat.factorial 0 : ℝ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℝ)
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ (m + 1) := by
          rw [pow_zero]                               -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ (m + 1) := by
          rw [Nat.factorial_zero, Nat.cast_one, inv_one, one_smul]
                                                      -- `0! = 1`
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℝ))⁻¹ • (0 : Matrix (Fin 1) (Fin 1) ℝ) := by
          simp_rw [oneByOneMatrix_zero_pow_succ_real] -- 上の `[0]_ℝ^m = O`（`m ≥ 1`）
      _ = 1 + ∑ _m ∈ Finset.range (n + 1), (0 : Matrix (Fin 1) (Fin 1) ℝ) := by
          simp_rw [smul_zero]                         -- 零行列のスカラー倍は零行列
      _ = 1 + 0 := by rw [Finset.sum_const_zero]      -- 零行列どうしの和は零行列
      _ = 1 := add_zero _                             -- 零行列は行列の加法の単位元
      _ = oneByOneMatrix 1 := one_eq_oneByOneMatrix_one_real
                                                      -- `I = [I_{11}]_ℝ = [1]_ℝ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℝ`）: `exp([0]_ℝ) = [1]_ℝ`。`S_N([0]_ℝ) → [1]_ℝ` と `S_N([0]_ℝ) → exp([0]_ℝ)` と
極限の一意性から。 -/
theorem oneByOne_exp_zero_real : NormedSpace.exp (oneByOneMatrix (0 : ℝ)) = oneByOneMatrix 1 := by
  -- `def_matrix_norm` の行列のノルム（Frobenius ノルム。完備性は成分ごとの直積 `Fin 1 → Fin 1 → ℝ` のもの）
  letI : NormedRing (Matrix (Fin 1) (Fin 1) ℝ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℝ (Matrix (Fin 1) (Fin 1) ℝ) := Matrix.frobeniusNormedAlgebra
  set S : ℕ → Matrix (Fin 1) (Fin 1) ℝ :=
    fun N => ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ • (oneByOneMatrix (0 : ℝ)) ^ m with hS
  -- すべての `N ∈ ℤ_{≥0}` で `‖S_N([0]_ℝ) − [1]_ℝ‖ = 0`
  have hnorm : ∀ N : ℕ, ‖S N - oneByOneMatrix (1 : ℝ)‖ = 0 := fun N =>
    calc ‖S N - oneByOneMatrix (1 : ℝ)‖
        = ‖oneByOneMatrix (1 : ℝ) - oneByOneMatrix 1‖ :=
          congrArg (fun A => ‖A - oneByOneMatrix (1 : ℝ)‖) (oneByOne_zero_partial_exp_sum_real N)
                                                      -- `N = 0` と `N ≥ 1` の部分和の鎖
      _ = ‖(0 : Matrix (Fin 1) (Fin 1) ℝ)‖ := by
          rw [sub_self _]                             -- 行列の差は成分ごと
      _ = 0 := norm_zero                              -- `matrix_norm_triangle_inequality` (1)
  -- 値が 0 の定数の実数列は 0 に収束するので、`def_matrix_norm` の意味で `S_N([0]_ℝ) → [1]_ℝ`
  have hC : Tendsto S atTop (𝓝 (oneByOneMatrix (1 : ℝ))) := by
    refine tendsto_iff_norm_sub_tendsto_zero.mpr ?_
    simp only [hnorm]
    exact tendsto_const_nhds
  -- `S_N([0]_ℝ) → exp([0]_ℝ)`（`def_exp` (1)）
  have hE : Tendsto S atTop (𝓝 (NormedSpace.exp (oneByOneMatrix (0 : ℝ)))) := by
    have hc : CompleteSpace (Matrix (Fin 1) (Fin 1) ℝ) :=
      inferInstanceAs (CompleteSpace (Fin 1 → Fin 1 → ℝ))
    exact ((@NormedSpace.exp_series_hasSum_exp' ℝ (Matrix (Fin 1) (Fin 1) ℝ) _ _ _ _ _ hc
      (oneByOneMatrix (0 : ℝ))).tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)
  exact tendsto_nhds_unique hE hC                     -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）

/-- **`scalar_exp_zero`**（`K = ℝ`）: `exp(0) = 1`。本文の結びの 3 行と 1 対 1。 -/
theorem real_scalar_exp_zero : Real.exp 0 = 1 :=
  calc Real.exp 0
      = (NormedSpace.exp (oneByOneMatrix (0 : ℝ))) 0 0 := real_exp_eq_oneByOne_exp_entry 0
                                                      -- `def_scalar_exp`
    _ = (oneByOneMatrix (1 : ℝ)) 0 0 := by rw [oneByOne_exp_zero_real]
                                                      -- 上の `exp([0]_ℝ) = [1]_ℝ`
    _ = 1 := rfl                                      -- `def_one_by_one_matrix`

/-! ## `K = ℂ` -/

/-- 本文の `[x]_ℂ` は対角成分が `x` の対角行列（`def_scalar_exp` の読み替えにだけ使う）。 -/
theorem oneByOneMatrix_eq_diagonal_complex (x : ℂ) :
    oneByOneMatrix x = Matrix.diagonal (fun _ : Fin 1 => x) := by
  ext i j
  rw [Subsingleton.elim i 0, Subsingleton.elim j 0, Matrix.diagonal_apply_eq]
  rfl

/-- **`def_scalar_exp`**（`K = ℂ`）: Lean の数の exp `Complex.exp` は `exp(x) = (exp([x]_ℂ))_{11}` を満たす。 -/
theorem complex_exp_eq_oneByOne_exp_entry (x : ℂ) :
    Complex.exp x = (NormedSpace.exp (oneByOneMatrix x)) 0 0 := by
  rw [oneByOneMatrix_eq_diagonal_complex, Matrix.exp_diagonal, Matrix.diagonal_apply_eq, Pi.coe_exp,
    Complex.exp_eq_exp_ℂ]

/-- 本文 `scalar_exp_product` の準備（`K = ℂ`）: `(AB)_{11} = A_{11}B_{11}`。 -/
theorem oneByOne_mul_apply_complex (A B : Matrix (Fin 1) (Fin 1) ℂ) :
    (A * B) 0 0 = A 0 0 * B 0 0 :=
  calc (A * B) 0 0
      = ∑ j, A 0 j * B j 0 := matrix_mul_apply_sum A B 0 0
                                                      -- 行列の積の成分（`mat_mult`）
    _ = A 0 0 * B 0 0 := Fin.sum_univ_one _           -- 和は `j = 1` の 1 項だけ

/-- 本文 `scalar_exp_product` の準備（`K = ℂ`）: `[x]_ℂ[y]_ℂ = [y]_ℂ[x]_ℂ`。 -/
theorem oneByOneMatrix_mul_comm_complex (x y : ℂ) :
    oneByOneMatrix x * oneByOneMatrix y = oneByOneMatrix y * oneByOneMatrix x := by
  have h : (oneByOneMatrix x * oneByOneMatrix y) 0 0 = (oneByOneMatrix y * oneByOneMatrix x) 0 0 :=
    calc (oneByOneMatrix x * oneByOneMatrix y) 0 0
        = (oneByOneMatrix x) 0 0 * (oneByOneMatrix y) 0 0 := oneByOne_mul_apply_complex _ _
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
      _ = x * y := rfl                                -- `def_one_by_one_matrix`
      _ = y * x := mul_comm x y                       -- `K` の積の可換性
      _ = (oneByOneMatrix y) 0 0 * (oneByOneMatrix x) 0 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = (oneByOneMatrix y * oneByOneMatrix x) 0 0 := (oneByOne_mul_apply_complex _ _).symm
                                                      -- 準備の `(AB)_{11} = A_{11}B_{11}`
  calc oneByOneMatrix x * oneByOneMatrix y
      = oneByOneMatrix ((oneByOneMatrix x * oneByOneMatrix y) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix ((oneByOneMatrix y * oneByOneMatrix x) 0 0) := by rw [h]
                                                      -- 上の鎖
    _ = oneByOneMatrix y * oneByOneMatrix x := (oneByOneMatrix_eq_of_entry _).symm
                                                      -- 1 行 1 列の行列は成分だけで決まる

/-- 本文 `scalar_exp_product` の準備（`K = ℂ`）: `[x]_ℂ + [y]_ℂ = [x+y]_ℂ`。 -/
theorem oneByOneMatrix_add_complex (x y : ℂ) :
    oneByOneMatrix x + oneByOneMatrix y = oneByOneMatrix (x + y) :=
  calc oneByOneMatrix x + oneByOneMatrix y
      = oneByOneMatrix ((oneByOneMatrix x + oneByOneMatrix y) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix ((oneByOneMatrix x) 0 0 + (oneByOneMatrix y) 0 0) := rfl
                                                      -- 行列の和は成分ごと
    _ = oneByOneMatrix (x + y) := rfl                 -- `def_one_by_one_matrix`

/-- **`scalar_exp_product`**（`K = ℂ`）: `exp(x)exp(y) = exp(x+y)`。本文の結びの 5 行と 1 対 1。 -/
theorem complex_scalar_exp_product (x y : ℂ) : Complex.exp x * Complex.exp y = Complex.exp (x + y) :=
  calc Complex.exp x * Complex.exp y
      = (NormedSpace.exp (oneByOneMatrix x)) 0 0 * (NormedSpace.exp (oneByOneMatrix y)) 0 0 := by
        rw [complex_exp_eq_oneByOne_exp_entry x, complex_exp_eq_oneByOne_exp_entry y]
                                                      -- `def_scalar_exp`
    _ = (NormedSpace.exp (oneByOneMatrix x) * NormedSpace.exp (oneByOneMatrix y)) 0 0 :=
        (oneByOne_mul_apply_complex _ _).symm         -- 準備の `(AB)_{11} = A_{11}B_{11}`
    _ = (NormedSpace.exp (oneByOneMatrix x + oneByOneMatrix y)) 0 0 := by
        rw [Matrix.exp_add_of_commute _ _ (oneByOneMatrix_mul_comm_complex x y)]
                                                      -- `[x][y] = [y][x]` と `theorem_exp_product`
    _ = (NormedSpace.exp (oneByOneMatrix (x + y))) 0 0 := by rw [oneByOneMatrix_add_complex]
                                                      -- `[x] + [y] = [x+y]`
    _ = Complex.exp (x + y) := (complex_exp_eq_oneByOne_exp_entry (x + y)).symm
                                                      -- `def_scalar_exp`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: `O = [0]_ℂ`。 -/
theorem oneByOneMatrix_zero_complex : oneByOneMatrix (0 : ℂ) = 0 := by
  ext i j
  rfl

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: `m ∈ ℤ_{≥1}` について `[0]_ℂ^m = O`（Lean は `m = n + 1`）。 -/
theorem oneByOneMatrix_zero_pow_succ_complex (n : ℕ) : (oneByOneMatrix (0 : ℂ)) ^ (n + 1) = 0 := by
  have h : ((oneByOneMatrix (0 : ℂ)) ^ (n + 1)) 0 0 = 0 :=
    calc ((oneByOneMatrix (0 : ℂ)) ^ (n + 1)) 0 0
        = ((oneByOneMatrix (0 : ℂ)) ^ n * oneByOneMatrix (0 : ℂ)) 0 0 := by rw [pow_succ]
                                                      -- 行列の冪の定義 `A^m := A^{m-1}A`（`def_exp`）
      _ = ((oneByOneMatrix (0 : ℂ)) ^ n) 0 0 * (oneByOneMatrix (0 : ℂ)) 0 0 :=
          oneByOne_mul_apply_complex _ _              -- 行列の積の成分、和は `j = 1` の 1 項だけ
      _ = ((oneByOneMatrix (0 : ℂ)) ^ n) 0 0 * 0 := rfl
                                                      -- `def_one_by_one_matrix`
      _ = 0 := complex_times_zero_is_zero _           -- `complex_times_zero_is_zero`
  calc (oneByOneMatrix (0 : ℂ)) ^ (n + 1)
      = oneByOneMatrix (((oneByOneMatrix (0 : ℂ)) ^ (n + 1)) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix 0 := by rw [h]                 -- 上の鎖
    _ = 0 := oneByOneMatrix_zero_complex              -- 上の `O = [0]_ℂ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: 単位行列 `I = [1]_ℂ`。 -/
theorem one_eq_oneByOneMatrix_one_complex : (1 : Matrix (Fin 1) (Fin 1) ℂ) = oneByOneMatrix 1 :=
  calc (1 : Matrix (Fin 1) (Fin 1) ℂ)
      = oneByOneMatrix ((1 : Matrix (Fin 1) (Fin 1) ℂ) 0 0) := oneByOneMatrix_eq_of_entry _
                                                      -- 1 行 1 列の行列は成分だけで決まる
    _ = oneByOneMatrix 1 := by rw [Matrix.one_apply_eq]
                                                      -- 単位行列の対角成分は `1`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: 部分和 `S_N([0]_ℂ) = [1]_ℂ`。 -/
theorem oneByOne_zero_partial_exp_sum_complex (N : ℕ) :
    ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ m
      = oneByOneMatrix 1 := by
  cases N with
  | zero =>
    calc ∑ m ∈ Finset.range (0 + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ m
        = ((Nat.factorial 0 : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ 0 := Finset.sum_range_one _
                                                      -- 1 項だけの和はその項
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℂ) := by rw [pow_zero]
                                                      -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 := by rw [Nat.factorial_zero, Nat.cast_one, inv_one, one_smul]
                                                      -- `0! = 1`
      _ = oneByOneMatrix 1 := one_eq_oneByOneMatrix_one_complex
                                                      -- `I = [I_{11}]_ℂ = [1]_ℂ`
  | succ n =>
    calc ∑ m ∈ Finset.range (n + 1 + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ m
        = ((Nat.factorial 0 : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ 0
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ (m + 1) := by
          rw [Finset.sum_range_succ', add_comm]       -- 第 0 項を分ける
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (1 : Matrix (Fin 1) (Fin 1) ℂ)
            + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ (m + 1) := by
          rw [pow_zero]                               -- 行列の冪の定義 `A^0 := I`（`def_exp`）
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ (m + 1) := by
          rw [Nat.factorial_zero, Nat.cast_one, inv_one, one_smul]
                                                      -- `0! = 1`
      _ = 1 + ∑ m ∈ Finset.range (n + 1),
                (((m + 1).factorial : ℂ))⁻¹ • (0 : Matrix (Fin 1) (Fin 1) ℂ) := by
          simp_rw [oneByOneMatrix_zero_pow_succ_complex]
                                                      -- 上の `[0]_ℂ^m = O`（`m ≥ 1`）
      _ = 1 + ∑ _m ∈ Finset.range (n + 1), (0 : Matrix (Fin 1) (Fin 1) ℂ) := by
          simp_rw [matrix_smul_zero_matrix]           -- `scalar_multiple_of_zero_matrix` を各項へ
      _ = 1 + 0 := by rw [Finset.sum_const_zero]      -- 零行列どうしの和は零行列（`finite_sum_of_zero_matrices`）
      _ = 1 := matrix_add_zero_matrix _               -- `matrix_plus_zero_matrix`（`X → I`）
      _ = oneByOneMatrix 1 := one_eq_oneByOneMatrix_one_complex
                                                      -- `I = [I_{11}]_ℂ = [1]_ℂ`

/-- 本文 `scalar_exp_zero` の準備（`K = ℂ`）: `exp([0]_ℂ) = [1]_ℂ`。`S_N([0]_ℂ) → [1]_ℂ` と `S_N([0]_ℂ) → exp([0]_ℂ)` と
極限の一意性から。 -/
theorem oneByOne_exp_zero_complex : NormedSpace.exp (oneByOneMatrix (0 : ℂ)) = oneByOneMatrix 1 := by
  -- `def_matrix_norm` の行列のノルム（Frobenius ノルム。完備性は成分ごとの直積 `Fin 1 → Fin 1 → ℂ` のもの）
  letI : NormedRing (Matrix (Fin 1) (Fin 1) ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix (Fin 1) (Fin 1) ℂ) := Matrix.frobeniusNormedAlgebra
  set S : ℕ → Matrix (Fin 1) (Fin 1) ℂ :=
    fun N => ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • (oneByOneMatrix (0 : ℂ)) ^ m with hS
  -- すべての `N ∈ ℤ_{≥0}` で `‖S_N([0]_ℂ) − [1]_ℂ‖ = 0`
  have hnorm : ∀ N : ℕ, ‖S N - oneByOneMatrix (1 : ℂ)‖ = 0 := fun N =>
    calc ‖S N - oneByOneMatrix (1 : ℂ)‖
        = ‖oneByOneMatrix (1 : ℂ) - oneByOneMatrix 1‖ :=
          congrArg (fun A => ‖A - oneByOneMatrix (1 : ℂ)‖) (oneByOne_zero_partial_exp_sum_complex N)
                                                      -- `N = 0` と `N ≥ 1` の部分和の鎖
      _ = ‖(0 : Matrix (Fin 1) (Fin 1) ℂ)‖ := by
          rw [(matrix_sub_eq_zero_iff _ _).2 rfl]                             -- `matrix_difference_zero_iff_equal` の `⇐`（`A, B → [1]_ℂ`）
      _ = 0 := norm_zero                              -- `matrix_norm_triangle_inequality` (1)
  -- 値が 0 の定数の実数列は 0 に収束するので、`def_matrix_norm` の意味で `S_N([0]_ℂ) → [1]_ℂ`
  have hC : Tendsto S atTop (𝓝 (oneByOneMatrix (1 : ℂ))) := by
    refine tendsto_iff_norm_sub_tendsto_zero.mpr ?_
    simp only [hnorm]
    exact tendsto_const_nhds
  -- `S_N([0]_ℂ) → exp([0]_ℂ)`（`def_exp` (1)）
  have hE : Tendsto S atTop (𝓝 (NormedSpace.exp (oneByOneMatrix (0 : ℂ)))) := by
    have hc : CompleteSpace (Matrix (Fin 1) (Fin 1) ℂ) :=
      inferInstanceAs (CompleteSpace (Fin 1 → Fin 1 → ℂ))
    exact ((@NormedSpace.exp_series_hasSum_exp' ℂ (Matrix (Fin 1) (Fin 1) ℂ) _ _ _ _ _ hc
      (oneByOneMatrix (0 : ℂ))).tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)
  exact tendsto_nhds_unique hE hC                     -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）

/-- **`scalar_exp_zero`**（`K = ℂ`）: `exp(0) = 1`。本文の結びの 3 行と 1 対 1。 -/
theorem complex_scalar_exp_zero : Complex.exp 0 = 1 :=
  calc Complex.exp 0
      = (NormedSpace.exp (oneByOneMatrix (0 : ℂ))) 0 0 := complex_exp_eq_oneByOne_exp_entry 0
                                                      -- `def_scalar_exp`
    _ = (oneByOneMatrix (1 : ℂ)) 0 0 := by rw [oneByOne_exp_zero_complex]
                                                      -- 上の `exp([0]_ℂ) = [1]_ℂ`
    _ = 1 := rfl                                      -- `def_one_by_one_matrix`

end Ising2D
