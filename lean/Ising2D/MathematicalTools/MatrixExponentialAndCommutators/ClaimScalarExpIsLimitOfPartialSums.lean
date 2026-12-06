/-
# 数の exp は部分和の極限（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* ラベル **`scalar_exp_is_limit_of_partial_sums`**

原文の主張: `K ∈ {ℝ, ℂ}`、`x ∈ K` について `Σ_{m=0}^{N} x^m/m! → exp(x)`（`N → ∞`）。

| 人手 | Lean |
| --- | --- |
| `K = ℂ` | `CheckFermiSetup.complex_exp_partial_sum_tendsto` |
| `K = ℝ` | `real_exp_partial_sum_tendsto` |

## 人手証明との対応

二つの宣言は同じ段を `K = ℂ`・`K = ℝ` でたどる。人手の `[x]_K ∈ Mat(1, K)`（`def_one_by_one_matrix`）は
`Matrix (Fin 1) (Fin 1) K` の行列 `Matrix.of fun _ _ => x` で、人手の添字 `1` は Lean の `0 : Fin 1` である。

| 人手 | Lean |
| --- | --- |
| Step 1 の `m = 0` の 4 行 | `hpow` の `zero` の枝の `calc` の 4 段 |
| Step 1 の `m + 1` の成分の 6 行と、行列へ戻す 2 行 | `hpow` の `succ` の枝の `h11` の `calc` の 6 段と、続く `calc` の 2 段 |
| Step 2 の 3 行 | `hS` の `calc` の 3 段（最後の段の後に、本文が四則として省いた `(1/m!) x^m = x^m/m!` の書き換えを 1 段置く） |
| Step 3 の `(S_N([x]_K))_{11} → (exp([x]_K))_{11}`（`exp_converges` (1b)、`def_exp` (1)） | `hE`・`hE11` |
| Step 3 の `(exp([x]_K))_{11} = exp(x)`（`def_scalar_exp`） | `hdef` |
| Step 3 の `Σ_{m=0}^{N} x^m/m! = (S_N([x]_K))_{11}`（Step 2）と、それが `def_matrix_norm` の `K` の列の収束であること | 最後の `Tendsto.congr` |

* 行列の冪 `A^0 := I`・`A^{m+1} := A^m A`（`def_exp`）は mathlib の `pow_zero`・`pow_succ`、数の冪の約束 `x^0 := 1`・
  `x^{m+1} := x^m x` も `pow_zero`・`pow_succ` である。行列の積の成分（`mat_mult`）は `Matrix.mul_apply`、和が 1 項だけであることは
  `Fin.sum_univ_one`、単位行列の対角成分（`def_identity_matrix`）は `Matrix.one_apply_eq`、行列の和とスカラー倍が成分ごとであることは
  `Matrix.sum_apply`・`Matrix.smul_apply` である（`mat_mult`・`def_identity_matrix` の具体版は添字が `Fin n` の `ℂ` の行列か `Conf M` に限るので、
  `K = ℝ` と揃えて定義そのものの補題で開く）。部分和の係数は、本文の実数 `1/m!` を Lean では `(m! : K)⁻¹` と置く
  （`Representation.lean` の `matExp_hasSum` の係数と同じ形）。
* 1 行 1 列の行列が成分だけで決まること（`def_one_by_one_matrix`）は、`Fin 1` の添字が `0` だけであることによる成分の等号
  （`Matrix.ext` と `Subsingleton.elim`）である。
* Step 3 の `exp_converges` (1b) と `def_exp` (1) は Lean の具体版が無い。部分和の極限は `Representation.lean` の `matExp_hasSum` と
  同じく Frobenius ノルムを入れた mathlib の `NormedSpace.exp_series_hasSum_exp'` から（完備性は直積 `Fin 1 → Fin 1 → K` のもの）、
  成分ごとの収束は `Pi.hasSum` から得る（この段だけを mathlib で受ける）。
* `def_scalar_exp` は数の exp を `exp(x) := (exp([x]_K))_{11}` と定める。Lean の数の exp は mathlib の `Complex.exp`・`Real.exp` なので、
  この定義の段は、1 行 1 列の行列 `[x]_K` が対角行列 `diagonal (fun _ => x)` であることと、mathlib の `Matrix.exp_diagonal`・
  `Pi.coe_exp`・`Complex.exp_eq_exp_ℂ`・`Real.exp_eq_exp_ℝ` で受ける（定義の読み替えであり、人手の行ではない）。
* 収束の向き: 人手の `|…| → 0` は Lean の `Tendsto … (𝓝 exp(x))` で、両者は `tendsto_iff_norm_sub_tendsto_zero` で行き来する
  （収束の定義の読み替え）。Lean の部分和は `Finset.range (N + 1)` の上の和で、人手の `Σ_{m=0}^{N}` に当たる。
* `K = ℂ` の宣言の名前は、これを最初に使った章「V̌' の固有値」の置き場の名前空間 `CheckFermiSetup` のまま持つ。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.SpecialFunctions.Exponential
import Mathlib.Topology.Instances.Matrix

namespace Ising2D

open Filter Topology

/-- **`scalar_exp_is_limit_of_partial_sums`**（`K = ℂ`）: `Σ_{m=0}^{N} z^m/m! → exp(z)`。
本文の Step 1〜3 を `[z]_ℂ ∈ Mat(1, ℂ)` の上で証明の中の `have` で順にたどる。 -/
theorem CheckFermiSetup.complex_exp_partial_sum_tendsto (z : ℂ) :
    Tendsto (fun K => ∑ k ∈ Finset.range (K + 1), z ^ k / (k.factorial : ℂ)) atTop (𝓝 (Complex.exp z)) := by
  -- `[z]_ℂ`（`def_one_by_one_matrix`）
  set X : Matrix (Fin 1) (Fin 1) ℂ := Matrix.of fun _ _ => z with hX
  -- 1 行 1 列の行列は成分だけで決まる（`def_one_by_one_matrix`）
  have hone : ∀ A : Matrix (Fin 1) (Fin 1) ℂ, A = Matrix.of fun _ _ => A 0 0 := fun A => by
    ext i j
    rw [Subsingleton.elim i 0, Subsingleton.elim j 0, Matrix.of_apply]
  -- Step 1: `[z]^m = [z^m]`（`m` についての帰納法）
  have hpow : ∀ m : ℕ, X ^ m = Matrix.of fun _ _ => z ^ m := by
    intro m
    induction m with
    | zero =>
      calc X ^ 0
          = (1 : Matrix (Fin 1) (Fin 1) ℂ) := pow_zero X                       -- 行列の冪の定義 `A^0 := I`（`def_exp`）
        _ = Matrix.of fun _ _ => (1 : Matrix (Fin 1) (Fin 1) ℂ) 0 0 := hone 1  -- 1 行 1 列の行列は成分だけで決まる
        _ = Matrix.of fun _ _ => (1 : ℂ) := by rw [Matrix.one_apply_eq]        -- 単位行列の対角成分は `1`
        _ = Matrix.of fun _ _ => z ^ 0 := by rw [pow_zero]                     -- 主張の約束 `x^0 := 1`
    | succ m ih =>
      have h11 : (X ^ (m + 1)) 0 0 = z ^ (m + 1) :=
        calc (X ^ (m + 1)) 0 0
            = (X ^ m * X) 0 0 := by rw [pow_succ]                              -- 行列の冪の定義 `A^{m+1} := A^m A`（`def_exp`）
          _ = ∑ j, (X ^ m) 0 j * X j 0 := Matrix.mul_apply                     -- 行列の積の成分（`mat_mult`）
          _ = (X ^ m) 0 0 * X 0 0 := Fin.sum_univ_one _                        -- 和は `j = 1` の 1 項だけ
          _ = (Matrix.of fun _ _ => z ^ m : Matrix (Fin 1) (Fin 1) ℂ) 0 0 * X 0 0 := by
              rw [ih]                                                          -- 帰納法の仮定
          _ = z ^ m * z := rfl                                                 -- `def_one_by_one_matrix`
          _ = z ^ (m + 1) := (pow_succ z m).symm                               -- 主張の約束 `x^{m+1} := x^m x`
      calc X ^ (m + 1)
          = Matrix.of fun _ _ => (X ^ (m + 1)) 0 0 := hone _                   -- 1 行 1 列の行列は成分だけで決まる
        _ = Matrix.of fun _ _ => z ^ (m + 1) := by rw [h11]                    -- 上の鎖
  -- 部分和 `S_N([z]) := Σ_{m=0}^{N} (1/m!) [z]^m`（`matrix_exp_series_converges`）
  set S : ℕ → Matrix (Fin 1) (Fin 1) ℂ :=
    fun N => ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • X ^ m with hSdef
  -- Step 2: 部分和の成分
  have hS : ∀ N : ℕ, S N 0 0 = ∑ m ∈ Finset.range (N + 1), z ^ m / (m.factorial : ℂ) := fun N =>
    calc S N 0 0
        = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (X ^ m) 0 0 := by
          simp only [hSdef, Matrix.sum_apply, Matrix.smul_apply, smul_eq_mul]  -- 行列の和とスカラー倍は成分ごと
      _ = ∑ m ∈ Finset.range (N + 1),
            ((m.factorial : ℂ))⁻¹ * (Matrix.of fun _ _ => z ^ m : Matrix (Fin 1) (Fin 1) ℂ) 0 0 := by
          simp only [hpow]                                                     -- Step 1 を各項へ適用
      _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * z ^ m := rfl    -- `def_one_by_one_matrix`
      _ = ∑ m ∈ Finset.range (N + 1), z ^ m / (m.factorial : ℂ) := by
          simp only [inv_mul_eq_div]                                           -- `(1/m!) z^m = z^m/m!` を各項へ（本文は四則として省く）
  -- Step 3: `S_N([z]) → exp([z])`（`exp_converges` (1b)、`def_exp` (1)。具体版が無いので mathlib で受ける）
  have hE : HasSum (fun m : ℕ => ((m.factorial : ℂ))⁻¹ • X ^ m) (NormedSpace.exp X) := by
    letI : NormedRing (Matrix (Fin 1) (Fin 1) ℂ) := Matrix.frobeniusNormedRing
    letI : NormedAlgebra ℂ (Matrix (Fin 1) (Fin 1) ℂ) := Matrix.frobeniusNormedAlgebra
    have hc : CompleteSpace (Matrix (Fin 1) (Fin 1) ℂ) := inferInstanceAs (CompleteSpace (Fin 1 → Fin 1 → ℂ))
    exact @NormedSpace.exp_series_hasSum_exp' ℂ (Matrix (Fin 1) (Fin 1) ℂ) _ _ _ _ _ hc X
  -- 成分 `i = j = 1` の収束 `(S_N([z]))_{11} → (exp([z]))_{11}`
  have hE11 : Tendsto (fun N => S N 0 0) atTop (𝓝 (NormedSpace.exp X 0 0)) := by
    refine (((Pi.hasSum.mp (Pi.hasSum.mp hE 0) 0).tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)).congr fun N => ?_
    simp only [Function.comp_apply, hSdef, Matrix.sum_apply]
  -- `(exp([z]))_{11} = exp(z)`（`def_scalar_exp`。Lean の数の exp は `Complex.exp` なので定義の読み替え）
  have hdef : NormedSpace.exp X 0 0 = Complex.exp z := by
    have hdiag : X = Matrix.diagonal fun _ => z := by
      ext i j
      rw [Subsingleton.elim i 0, Subsingleton.elim j 0, Matrix.diagonal_apply_eq, hX, Matrix.of_apply]
    rw [hdiag, Matrix.exp_diagonal, Matrix.diagonal_apply_eq, Pi.coe_exp, Complex.exp_eq_exp_ℂ]
  -- `Σ_{m=0}^{N} z^m/m! = (S_N([z]))_{11}`（Step 2）なので、これが `def_matrix_norm` の `ℂ` の列の収束
  rw [← hdef]
  exact hE11.congr hS

/-- **`scalar_exp_is_limit_of_partial_sums`**（`K = ℝ`）: `Σ_{m=0}^{N} x^m/m! → exp(x)`。
`K = ℂ` の宣言と同じ Step 1〜3 を `[x]_ℝ ∈ Mat(1, ℝ)` の上でたどる。 -/
theorem real_exp_partial_sum_tendsto (x : ℝ) :
    Tendsto (fun N => ∑ k ∈ Finset.range (N + 1), x ^ k / (k.factorial : ℝ)) atTop (𝓝 (Real.exp x)) := by
  -- `[x]_ℝ`（`def_one_by_one_matrix`）
  set X : Matrix (Fin 1) (Fin 1) ℝ := Matrix.of fun _ _ => x with hX
  -- 1 行 1 列の行列は成分だけで決まる（`def_one_by_one_matrix`）
  have hone : ∀ A : Matrix (Fin 1) (Fin 1) ℝ, A = Matrix.of fun _ _ => A 0 0 := fun A => by
    ext i j
    rw [Subsingleton.elim i 0, Subsingleton.elim j 0, Matrix.of_apply]
  -- Step 1: `[x]^m = [x^m]`（`m` についての帰納法）
  have hpow : ∀ m : ℕ, X ^ m = Matrix.of fun _ _ => x ^ m := by
    intro m
    induction m with
    | zero =>
      calc X ^ 0
          = (1 : Matrix (Fin 1) (Fin 1) ℝ) := pow_zero X                       -- 行列の冪の定義 `A^0 := I`（`def_exp`）
        _ = Matrix.of fun _ _ => (1 : Matrix (Fin 1) (Fin 1) ℝ) 0 0 := hone 1  -- 1 行 1 列の行列は成分だけで決まる
        _ = Matrix.of fun _ _ => (1 : ℝ) := by rw [Matrix.one_apply_eq]        -- 単位行列の対角成分は `1`
        _ = Matrix.of fun _ _ => x ^ 0 := by rw [pow_zero]                     -- 主張の約束 `x^0 := 1`
    | succ m ih =>
      have h11 : (X ^ (m + 1)) 0 0 = x ^ (m + 1) :=
        calc (X ^ (m + 1)) 0 0
            = (X ^ m * X) 0 0 := by rw [pow_succ]                              -- 行列の冪の定義 `A^{m+1} := A^m A`（`def_exp`）
          _ = ∑ j, (X ^ m) 0 j * X j 0 := Matrix.mul_apply                     -- 行列の積の成分（`mat_mult`）
          _ = (X ^ m) 0 0 * X 0 0 := Fin.sum_univ_one _                        -- 和は `j = 1` の 1 項だけ
          _ = (Matrix.of fun _ _ => x ^ m : Matrix (Fin 1) (Fin 1) ℝ) 0 0 * X 0 0 := by
              rw [ih]                                                          -- 帰納法の仮定
          _ = x ^ m * x := rfl                                                 -- `def_one_by_one_matrix`
          _ = x ^ (m + 1) := (pow_succ x m).symm                               -- 主張の約束 `x^{m+1} := x^m x`
      calc X ^ (m + 1)
          = Matrix.of fun _ _ => (X ^ (m + 1)) 0 0 := hone _                   -- 1 行 1 列の行列は成分だけで決まる
        _ = Matrix.of fun _ _ => x ^ (m + 1) := by rw [h11]                    -- 上の鎖
  -- 部分和 `S_N([x]) := Σ_{m=0}^{N} (1/m!) [x]^m`（`matrix_exp_series_converges`）
  set S : ℕ → Matrix (Fin 1) (Fin 1) ℝ :=
    fun N => ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ • X ^ m with hSdef
  -- Step 2: 部分和の成分
  have hS : ∀ N : ℕ, S N 0 0 = ∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) := fun N =>
    calc S N 0 0
        = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ * (X ^ m) 0 0 := by
          simp only [hSdef, Matrix.sum_apply, Matrix.smul_apply, smul_eq_mul]  -- 行列の和とスカラー倍は成分ごと
      _ = ∑ m ∈ Finset.range (N + 1),
            ((m.factorial : ℝ))⁻¹ * (Matrix.of fun _ _ => x ^ m : Matrix (Fin 1) (Fin 1) ℝ) 0 0 := by
          simp only [hpow]                                                     -- Step 1 を各項へ適用
      _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℝ))⁻¹ * x ^ m := rfl    -- `def_one_by_one_matrix`
      _ = ∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) := by
          simp only [inv_mul_eq_div]                                           -- `(1/m!) x^m = x^m/m!` を各項へ（本文は四則として省く）
  -- Step 3: `S_N([x]) → exp([x])`（`exp_converges` (1b)、`def_exp` (1)。具体版が無いので mathlib で受ける）
  have hE : HasSum (fun m : ℕ => ((m.factorial : ℝ))⁻¹ • X ^ m) (NormedSpace.exp X) := by
    letI : NormedRing (Matrix (Fin 1) (Fin 1) ℝ) := Matrix.frobeniusNormedRing
    letI : NormedAlgebra ℝ (Matrix (Fin 1) (Fin 1) ℝ) := Matrix.frobeniusNormedAlgebra
    have hc : CompleteSpace (Matrix (Fin 1) (Fin 1) ℝ) := inferInstanceAs (CompleteSpace (Fin 1 → Fin 1 → ℝ))
    exact @NormedSpace.exp_series_hasSum_exp' ℝ (Matrix (Fin 1) (Fin 1) ℝ) _ _ _ _ _ hc X
  -- 成分 `i = j = 1` の収束 `(S_N([x]))_{11} → (exp([x]))_{11}`
  have hE11 : Tendsto (fun N => S N 0 0) atTop (𝓝 (NormedSpace.exp X 0 0)) := by
    refine (((Pi.hasSum.mp (Pi.hasSum.mp hE 0) 0).tendsto_sum_nat).comp (tendsto_add_atTop_nat 1)).congr fun N => ?_
    simp only [Function.comp_apply, hSdef, Matrix.sum_apply]
  -- `(exp([x]))_{11} = exp(x)`（`def_scalar_exp`。Lean の数の exp は `Real.exp` なので定義の読み替え）
  have hdef : NormedSpace.exp X 0 0 = Real.exp x := by
    have hdiag : X = Matrix.diagonal fun _ => x := by
      ext i j
      rw [Subsingleton.elim i 0, Subsingleton.elim j 0, Matrix.diagonal_apply_eq, hX, Matrix.of_apply]
    rw [hdiag, Matrix.exp_diagonal, Matrix.diagonal_apply_eq, Pi.coe_exp, Real.exp_eq_exp_ℝ]
  -- `Σ_{m=0}^{N} x^m/m! = (S_N([x]))_{11}`（Step 2）なので、これが `def_matrix_norm` の `ℝ` の列の収束
  rw [← hdef]
  exact hE11.congr hS

end Ising2D
