/-
# 行列表示と線型写像表示は指数関数を保つ（具体版）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_005c_claim_end_preserves_matrix_exponential`、ラベル **`end_preserves_matrix_exponential`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 中間目標「冪の保存」`end(A^n) = end(A)^n`（`n = 0` の 3 行、`n → n+1` の 4 行） | `end_preserves_matrix_exponential` の `hpow` の `zero`・`succ` の枝の `calc` |
| 中間目標「部分和の書き換え」`S_N • f = Σ_{n=0}^{N}(1/n!)(end(A)^n)(f)` の 5 行 | `hpartial` の `calc` の 5 段 |
| 主張の式変形の 5 行 | 最後の 2 行（1〜3 行目の `(end(exp(A)))(f) = exp(A) • f` は `end_agrees_with_matrix_vector_product`（`endMap_eq_mulVec`）、4 行目は `exp_converges` (1a)、5 行目は各 `N` での部分和の書き換え `hpartial`） |
| `w = lim w_N` の一意性（`matrix_norm_triangle_inequality` (4) の `K^d` 版） | `end_preserves_matrix_exponential_unique_limit` の後半。数ベクトルを対角行列に写して `matrix_limit_unique` を適用する |

- `end(A)^0 := id_𝓕`、`end(A)^{n+1} := end(A)^n ∘ end(A)` は Lean の `(endMap A)^[n]`（`Function.iterate_succ`）である。
- 行列の冪 `A^0 := I`、`A^{n+1} := A^nA`（`def_exp` (1)）は mathlib の `pow_zero`・`pow_succ`。
- `mat_mult` の積 `B • f` は Lean の `B *ᵥ f`。係数の実数 `1/n!` の ℂ への包含（`inclusion_rr_to_cc`）は `((n! : ℂ))⁻¹`
  （`matrix_exp_series_converges` の部分和 `matrixExpPartialSum` と同じ形）。
- 人手の `lim_{N→∞}` は、`def_matrix_norm` の `ℂ^{2^M}` のノルム（成分の平方和の平方根。Lean の `‖WithLp.toLp 2 ·‖`）で
  `‖w_N − w‖ → 0` と述べ、極限の一意性もこの主張で示す。
- `exp(A)` は Lean の `NormedSpace.exp A`（`def_exp` (1) の級数の和。`matrix_exp_series_converges` (1) の極限）。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndIsAlgebraIsomorphism
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndAgreesWithMatrixVectorProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality

namespace Ising2D

open Filter Topology Matrix

variable {M : ℕ}

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- `end_preserves_matrix_exponential` の数ベクトルの収束部分。 -/
private theorem end_preserves_matrix_exponential_converges (A : TensorPow M) (f : Conf M → ℂ) :
    Tendsto (fun N => ‖WithLp.toLp 2 (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
      - endMap (NormedSpace.exp A) f)‖) atTop (𝓝 0) := by
  have hiso := end_is_algebra_isomorphism M
  -- 中間目標: 冪の保存 `end(A^n) = end(A)^n`
  have hpow : ∀ n : ℕ, endMap (A ^ n) = (endMap A)^[n] := by
    intro n
    induction n with
    | zero =>
      calc endMap (A ^ 0)
          = endMap (1 : TensorPow M) := by rw [pow_zero]   -- `A^0 := I`（`def_exp` (1)）
        _ = id := hiso.2.2                                 -- `end_is_algebra_isomorphism` (3)
        _ = (endMap A)^[0] := rfl                          -- `end(A)^0 := id_𝓕`（主張の約束）
    | succ n ih =>
      calc endMap (A ^ (n + 1))
          = endMap (A ^ n * A) := by rw [pow_succ]         -- `A^{n+1} := A^nA`（`def_exp` (1)）
        _ = endMap (A ^ n) ∘ endMap A := hiso.2.1 _ _      -- `end_is_algebra_isomorphism` (2)
        _ = (endMap A)^[n] ∘ endMap A := by rw [ih]        -- 帰納法の仮定
        _ = (endMap A)^[n + 1] := (Function.iterate_succ _ _).symm  -- `end(A)^{n+1} := end(A)^n ∘ end(A)`（主張の約束）
  -- `end` の `ℂ`-線型性（`end_is_algebra_isomorphism` (1)）を有限和へ繰り返したもの
  have hsum : ∀ N : ℕ, endMap (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • A ^ n)
      = ∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • endMap (A ^ n) := by
    intro N
    let endHom : TensorPow M →+ ((Conf M → ℂ) → (Conf M → ℂ)) := AddMonoidHom.mk' endMap hiso.1.1
    change endHom _ = _
    rw [map_sum]
    exact Finset.sum_congr rfl fun n _ => hiso.1.2.1 _ _
  -- 中間目標: 部分和の書き換え
  have hpartial : ∀ N : ℕ, matrixExpPartialSum A N *ᵥ f
      = ∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f := by
    intro N
    calc matrixExpPartialSum A N *ᵥ f
        = endMap (matrixExpPartialSum A N) f := (endMap_eq_mulVec _ _).symm  -- `end_agrees_with_matrix_vector_product`
      _ = endMap (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • A ^ n) f := rfl  -- `S_N` の定義
      _ = (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • endMap (A ^ n)) f := by
          rw [hsum]                                        -- `end` の `ℂ`-線型性（`end_is_algebra_isomorphism` (1)）
      _ = (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n]) f := by
          simp only [hpow]                                 -- 上の冪の保存を各 `n` へ適用
      _ = ∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f := by
          simp only [Finset.sum_apply, Pi.smul_apply]      -- 線型写像の有限和とスカラー倍の値の定義
  -- 主張の式変形。`(end(exp(A)))(f) = exp(A) • f`（`end_agrees_with_matrix_vector_product`）と
  -- `exp_converges` (1a)（行列の次数 `2^M`、`K := ℂ`、`v := f`）
  refine ((exp_converges A).1 f).congr fun N => ?_
  rw [endMap_eq_mulVec, hpartial]

/-- 本文の極限記法は、収束先が一つに定まることも含む。 -/
theorem end_preserves_matrix_exponential_unique_limit (A : TensorPow M) (f : Conf M → ℂ) :
    Tendsto (fun N => ‖WithLp.toLp 2 (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
      - endMap (NormedSpace.exp A) f)‖) atTop (𝓝 0) ∧
    ∀ w : Conf M → ℂ,
      Tendsto (fun N => ‖WithLp.toLp 2 (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
        - w)‖) atTop (𝓝 0) → w = endMap (NormedSpace.exp A) f := by
  classical
  let wN : ℕ → Conf M → ℂ := fun N =>
    ∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
  have htarget := end_preserves_matrix_exponential_converges A f
  refine ⟨htarget, fun w hw => ?_⟩
  have hdiag (v : Conf M → ℂ)
      (hv : Tendsto (fun N => ‖WithLp.toLp 2 (wN N - v)‖) atTop (𝓝 0)) :
      Tendsto (fun N => ‖Matrix.diagonal (wN N) - Matrix.diagonal v‖) atTop (𝓝 0) := by
    have hnorm (N : ℕ) :
        ‖Matrix.diagonal (wN N) - Matrix.diagonal v‖ = ‖WithLp.toLp 2 (wN N - v)‖ := by
      rw [Matrix.diagonal_sub, Matrix.frobenius_norm_diagonal]
      rfl
    simpa only [hnorm] using hv
  have hmatrix : Matrix.diagonal w = Matrix.diagonal (endMap (NormedSpace.exp A) f) :=
    matrix_limit_unique (fun N => Matrix.diagonal (wN N)) _ _ (hdiag w hw) (hdiag _ htarget)
  exact Matrix.diagonal_injective hmatrix

/-- **`end_preserves_matrix_exponential`**: `A ∈ Mat(2^M, ℂ)`、`f ∈ 𝓕` について
`(end(exp(A)))(f) = lim_{N→∞} Σ_{n=0}^{N} (1/n!)(end(A)^n)(f)`。
`𝓕` のノルムに関する収束と、その極限の一意性を述べる。 -/
theorem end_preserves_matrix_exponential (A : TensorPow M) (f : Conf M → ℂ) :
    Tendsto (fun N => ‖WithLp.toLp 2 (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
      - endMap (NormedSpace.exp A) f)‖) atTop (𝓝 0) ∧
    ∀ w : Conf M → ℂ,
      Tendsto (fun N => ‖WithLp.toLp 2 (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
        - w)‖) atTop (𝓝 0) → w = endMap (NormedSpace.exp A) f :=
  end_preserves_matrix_exponential_unique_limit A f

end Ising2D
