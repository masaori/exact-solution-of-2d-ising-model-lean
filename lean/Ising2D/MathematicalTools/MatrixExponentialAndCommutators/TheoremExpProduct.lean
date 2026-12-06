/-
# 可換行列の exp 積公式 `exp(A)exp(B) = exp(A+B)`（**具体版**）

対応する人手証明のラベル: `theorem_exp_product`
（`structured-latex/content/003_exp_linear_map.ts` の `exp_linear_map_003_theorem_exp_product_formula_commuting_matrices`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| Step 1: `AB^m = B^mA`（`m` の帰納法） | `matrix_mul_pow_comm_of_mul_comm` |
| Step 2: 二項定理 `(A+B)^k = Σ_j C(k,j) A^jB^{k-j}`（`k` の帰納法と Pascal の関係式） | `matrix_add_pow_of_mul_comm` |
| Step 3: `C_N` の各項 `(1/k!)(A+B)^k = Σ_{j+l=k} (1/(j!l!)) A^jB^l` | `matrix_exp_term_add_eq_sum_antidiagonal` |
| Step 4–6: 各項のノルム評価と、`S_NT_N - C_N → 0`・`S_NT_N → exp(A)exp(B)` | `theorem_exp_product` の `calc` の 2 段目 |

- 行列の `exp` は `def_exp` (1) の級数で、Lean は mathlib の `NormedSpace.exp`（項 `(m!)⁻¹ • A^m` の級数の和。
  `NormedSpace.exp_eq_tsum`）である。
- Step 2 の二項係数と Pascal の関係式は、本文の指示どおり `ad_binomial` の証明の準備の具体版
  `ad_binomial_pascal`・`ad_binomial_pascal_zero`（`TheoremAdBinomialPascalRule.lean`）を引く。
- Step 4–5 の各項のノルムの評価（`matrix_exp_series_converges` の Step 1 の `‖A^m‖ ≤ ‖A‖^m`）と、その和が
  `‖I‖ + E(‖A‖)` で抑えられること（`real_exp_series_converges` の `E_N` の定義と (2)）は、`matrix_exp_series_norm_summable`
  （`ClaimExpSeriesConverges.lean`。Step 1 の具体版 `matrix_exp_series_norm_pow_le` と `real_exp_series_converges` を引く）で受ける。
  そこから先の、二つの絶対収束する級数の積が添字 `j + l = k` の和の級数に等しいこと（本文の `Q_N \ D_N` の評価と
  Step 6–8 の結論）は mathlib の `tsum_mul_tsum_eq_tsum_sum_antidiagonal_of_summable_norm` で受け、本文の段とは一対一でない。
  ノルムは本文の `def_matrix_norm` と同じ Frobenius ノルム（`Matrix.frobeniusNormedRing`）を使う。
- 本文の `K = ℝ` または `ℂ` は、Lean では `RCLike 𝕂`（`ℝ` と `ℂ` をまとめて受ける型クラス）の `𝕂` である。
  行列の添字は `Fin n` に限らず有限集合 `m` とし、`Mat(2^M, ℂ)` の添字（スピン配置）もそのまま受ける。
- 本文を引く側が `n = 1` で使う形（`K = ℝ` の `exp(a+b) = exp(a)exp(b)` と `K = ℂ` の同じ式）は、`Mat(1, K)` の対角行列
  `diag(a)`・`diag(b)` に `matrix_exp_product` を当てて `(1,1)` 成分を読む `scalar_exp_add_of_exp_product` から、
  `real_exp_add_of_exp_product`・`complex_exp_add_of_exp_product` として出す。有限和へ繰り返し当てる形は
  `real_exp_finset_sum_of_exp_product`（有限集合の元の数についての帰納法）である。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Normed.Ring.InfiniteSum
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.SpecialFunctions.Exponential
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremAdBinomialPascalRule

namespace Ising2D

open Matrix Finset
open scoped Nat

variable {𝕂 : Type*} [RCLike 𝕂] {m : Type*} [Fintype m] [DecidableEq m]

/-- 人手の Step 1: `AB = BA` なら、すべての `p ∈ ℤ_{≥0}` について `AB^p = B^pA`。 -/
theorem matrix_mul_pow_comm_of_mul_comm (A B : Matrix m m 𝕂) (h : A * B = B * A) (p : ℕ) :
    A * B ^ p = B ^ p * A := by
  induction p with
  | zero =>
    calc A * B ^ 0
        = A * 1 := by rw [pow_zero]                                            -- `def_exp` (1) の `B^0 := I`
      _ = A := Matrix.mul_one A                                                -- `I` は単位行列
      _ = 1 * A := (Matrix.one_mul A).symm                                     -- `I` は単位行列
      _ = B ^ 0 * A := by rw [pow_zero]                                        -- `def_exp` (1) の `B^0 := I`
  | succ p ih =>
    calc A * B ^ (p + 1)
        = A * (B ^ p * B) := by rw [pow_succ]                                  -- `B^{p+1} = B^pB`
      _ = (A * B ^ p) * B := (Matrix.mul_assoc _ _ _).symm                      -- 積の結合律
      _ = (B ^ p * A) * B := by rw [ih]                                        -- 帰納法の仮定
      _ = B ^ p * (A * B) := Matrix.mul_assoc _ _ _                            -- 積の結合律
      _ = B ^ p * (B * A) := by rw [h]                                         -- `AB = BA`
      _ = (B ^ p * B) * A := (Matrix.mul_assoc _ _ _).symm                      -- 積の結合律
      _ = B ^ (p + 1) * A := by rw [pow_succ]                                  -- `B^pB = B^{p+1}`

/-- 人手の Step 2（二項定理）: `AB = BA` なら `(A+B)^k = Σ_{j=0}^{k} C(k,j) A^jB^{k-j}`。 -/
theorem matrix_add_pow_of_mul_comm (A B : Matrix m m 𝕂) (h : A * B = B * A) (k : ℕ) :
    (A + B) ^ k = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j)) := by
  induction k with
  | zero =>
    -- `k = 0` のときは両辺とも `I`
    simp
  | succ k ih =>
    -- 第 2 和の各項 `A^jB^{k-j}B = A^jB^{k+1-j}`（`j ≤ k`）
    have hB : ∀ j ∈ range (k + 1), A ^ j * B ^ (k - j) * B = A ^ j * B ^ (k + 1 - j) := by
      intro j hj
      have hjk : j ≤ k := Nat.lt_succ_iff.mp (mem_range.mp hj)
      rw [Matrix.mul_assoc, ← pow_succ, Nat.sub_add_comm hjk]
    -- 第 1 和の各項 `A^jB^{k-j}A = A^{j+1}B^{k-j}`（Step 1）
    have hA : ∀ j ∈ range (k + 1), A ^ j * B ^ (k - j) * A = A ^ (j + 1) * B ^ (k - j) := by
      intro j _
      rw [Matrix.mul_assoc, ← matrix_mul_pow_comm_of_mul_comm A B h (k - j), ← Matrix.mul_assoc,
        ← pow_succ]
    calc (A + B) ^ (k + 1)
        = (A + B) ^ k * (A + B) := pow_succ _ _                                 -- 冪の定義
      _ = (∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j))) * (A + B) := by
          rw [ih]                                                              -- 帰納法の仮定
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j) * A)
          + ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j) * B) := by
          -- 積の分配律
          rw [Matrix.mul_add, Finset.sum_mul, Finset.sum_mul]
          simp only [Matrix.smul_mul]
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k - j))
          + ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j)) := by
          -- Step 1 を第 1 和の各項へ当てる
          congr 1
          · exact Finset.sum_congr rfl (fun j hj => by rw [hA j hj])
          · exact Finset.sum_congr rfl (fun j hj => by rw [hB j hj])
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + (∑ j ∈ range (k + 1), ((k.choose (j + 1) : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
            + ((k.choose 0 : ℕ) : 𝕂) • (A ^ 0 * B ^ (k + 1 - 0))) := by
          -- 第 1 和で `j → j-1` と添字を付け替え、第 2 和に `C(k,k+1) := 0` の項を足して `j = 0` の項を分けた
          rw [← Finset.sum_range_succ' (fun j => ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j))),
            Finset.sum_range_succ (fun j => ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j))) (k + 1),
            Nat.choose_succ_self, Nat.cast_zero, zero_smul, add_zero]
          simp only [Nat.add_sub_add_right]
      _ = ∑ j ∈ range (k + 1), (((k.choose j : ℕ) : 𝕂) + ((k.choose (j + 1) : ℕ) : 𝕂))
              • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + ((k.choose 0 : ℕ) : 𝕂) • (A ^ 0 * B ^ (k + 1 - 0)) := by
          -- 和をまとめた
          rw [← add_assoc, ← Finset.sum_add_distrib]
          simp only [add_smul]
      _ = ∑ j ∈ range (k + 1), (((k + 1).choose (j + 1) : ℕ) : 𝕂) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + (((k + 1).choose 0 : ℕ) : 𝕂) • (A ^ 0 * B ^ (k + 1 - 0)) := by
          -- Pascal の関係式 `C(k,j) + C(k,j+1) = C(k+1,j+1)` と `C(k,0) = 1 = C(k+1,0)`（`ad_binomial` の Step 1）
          simp only [← Nat.cast_add, ad_binomial_pascal]
          rw [ad_binomial_pascal_zero k]
      _ = ∑ j ∈ range (k + 1 + 1), (((k + 1).choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j)) :=
          -- `j = 0` の項を和へ戻した
          (Finset.sum_range_succ' (fun j => (((k + 1).choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k + 1 - j)))
            (k + 1)).symm

/-- 人手の Step 3: `C_N` の第 `k` 項 `(1/k!)(A+B)^k` は、`j + l = k` を満たす `(j,l)` についての
`(1/(j! l!)) A^jB^l` の和である（`binom(k,j)/k! = 1/(j!(k-j)!)` と、添字 `l := k - j`）。 -/
theorem matrix_exp_term_add_eq_sum_antidiagonal (A B : Matrix m m 𝕂) (h : A * B = B * A)
    (k : ℕ) :
    ((k ! : 𝕂)⁻¹) • (A + B) ^ k
      = ∑ jl ∈ antidiagonal k, (((jl.1 ! : 𝕂)⁻¹) • A ^ jl.1) * (((jl.2 ! : 𝕂)⁻¹) • B ^ jl.2) := by
  calc ((k ! : 𝕂)⁻¹) • (A + B) ^ k
      = ((k ! : 𝕂)⁻¹) • ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j)) := by
        rw [matrix_add_pow_of_mul_comm A B h k]                                -- Step 2 を各 `k` へ当てる
    _ = ∑ j ∈ range (k + 1), (((j ! : 𝕂)⁻¹) * (((k - j) ! : 𝕂)⁻¹)) • (A ^ j * B ^ (k - j)) := by
        -- `binom(k,j)/k! = 1/(j!(k-j)!)`
        rw [Finset.smul_sum]
        refine Finset.sum_congr rfl (fun j hj => ?_)
        have hjk : j ≤ k := Nat.lt_succ_iff.mp (mem_range.mp hj)
        rw [smul_smul]
        congr 1
        have hc : ((k.choose j : ℕ) : 𝕂) * (j ! : 𝕂) * ((k - j) ! : 𝕂) = (k ! : 𝕂) := by
          exact_mod_cast Nat.choose_mul_factorial_mul_factorial hjk
        have h1 : (j ! : 𝕂) ≠ 0 := by exact_mod_cast Nat.factorial_ne_zero j
        have h2 : ((k - j) ! : 𝕂) ≠ 0 := by exact_mod_cast Nat.factorial_ne_zero (k - j)
        have h3 : ((k.choose j : ℕ) : 𝕂) ≠ 0 := by exact_mod_cast (Nat.choose_pos hjk).ne'
        rw [← hc]
        field_simp
    _ = ∑ jl ∈ antidiagonal k, (((jl.1 ! : 𝕂)⁻¹) * ((jl.2 ! : 𝕂)⁻¹)) • (A ^ jl.1 * B ^ jl.2) :=
        -- `l := k - j` と置くと添字は `j + l = k` を走る
        (Finset.Nat.sum_antidiagonal_eq_sum_range_succ_mk
          (fun jl => (((jl.1 ! : 𝕂)⁻¹) * ((jl.2 ! : 𝕂)⁻¹)) • (A ^ jl.1 * B ^ jl.2)) k).symm
    _ = ∑ jl ∈ antidiagonal k, (((jl.1 ! : 𝕂)⁻¹) • A ^ jl.1) * (((jl.2 ! : 𝕂)⁻¹) • B ^ jl.2) :=
        -- スカラー倍を左右の因子へ分ける
        Finset.sum_congr rfl (fun jl _ => (smul_mul_smul_comm _ _ _ _).symm)

set_option backward.isDefEq.respectTransparency false in
/-- **人手 `theorem_exp_product`**（`K = ℝ` または `ℂ`）: `AB = BA` なら `exp(A)exp(B) = exp(A+B)`。 -/
theorem matrix_exp_product (A B : Matrix m m 𝕂) (h : A * B = B * A) :
    NormedSpace.exp A * NormedSpace.exp B = NormedSpace.exp (A + B) := by
  -- 収束は `def_matrix_norm` の行列ノルム（Frobenius ノルム）で述べる
  letI : NormedRing (Matrix m m 𝕂) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra 𝕂 (Matrix m m 𝕂) := Matrix.frobeniusNormedAlgebra
  calc NormedSpace.exp A * NormedSpace.exp B
      = (∑' j, ((j ! : 𝕂)⁻¹) • A ^ j) * (∑' l, ((l ! : 𝕂)⁻¹) • B ^ l) := by
        -- `def_exp` (1): `exp` は部分和 `S_N`・`T_N` の極限
        rw [NormedSpace.exp_eq_tsum 𝕂]
    _ = ∑' k, ∑ jl ∈ antidiagonal k, (((jl.1 ! : 𝕂)⁻¹) • A ^ jl.1) * (((jl.2 ! : 𝕂)⁻¹) • B ^ jl.2) :=
        -- Step 4–5: 各項のノルムの級数は収束する（`matrix_exp_series_converges` の Step 1 と
        -- `real_exp_series_converges` (2)）。Step 6–8: `S_NT_N` と `C_N` の差は 0 へ行く（二つの絶対収束する級数の積は
        -- 対角線の和の級数）
        tsum_mul_tsum_eq_tsum_sum_antidiagonal_of_summable_norm
          (matrix_exp_series_norm_summable A) (matrix_exp_series_norm_summable B)
    _ = ∑' k, ((k ! : 𝕂)⁻¹) • (A + B) ^ k :=
        -- Step 3 を各 `k` へ当てる
        tsum_congr (fun k => (matrix_exp_term_add_eq_sum_antidiagonal A B h k).symm)
    _ = NormedSpace.exp (A + B) := by
        -- `def_exp` (1): `exp(A+B)` は部分和 `C_N` の極限
        rw [NormedSpace.exp_eq_tsum 𝕂]


/-- `theorem_exp_product` の `n = 1`: `Mat(1, K)` の対角行列 `diag(a)`・`diag(b)` に当てて `(1,1)` 成分を読む。 -/
theorem scalar_exp_add_of_exp_product (a b : 𝕂) :
    NormedSpace.exp (a + b) = NormedSpace.exp a * NormedSpace.exp b := by
  -- `diag(a) diag(b) = diag(b) diag(a)`（成分の積の可換律）
  have hcomm : Matrix.diagonal (fun _ : Fin 1 => a) * Matrix.diagonal (fun _ : Fin 1 => b)
      = Matrix.diagonal (fun _ : Fin 1 => b) * Matrix.diagonal (fun _ : Fin 1 => a) := by
    rw [Matrix.diagonal_mul_diagonal, Matrix.diagonal_mul_diagonal]
    congr 1
    funext _
    exact mul_comm a b
  -- `exp(diag(a)) exp(diag(b)) = exp(diag(a) + diag(b))`（`theorem_exp_product` の `n = 1`）
  have h := matrix_exp_product _ _ hcomm
  -- 対角行列の `exp`・積・和は成分ごとに読める
  rw [Matrix.diagonal_add, Matrix.exp_diagonal, Matrix.exp_diagonal, Matrix.exp_diagonal,
    Matrix.diagonal_mul_diagonal] at h
  have h00 := congrFun (congrFun h 0) 0
  simp only [Matrix.diagonal_apply_eq, Pi.coe_exp] at h00
  exact h00.symm

/-- **人手 `theorem_exp_product` の `n = 1`、`K = ℝ`**: `exp(a+b) = exp(a)exp(b)`（`a, b ∈ ℝ`）。 -/
theorem real_exp_add_of_exp_product (a b : ℝ) : Real.exp (a + b) = Real.exp a * Real.exp b := by
  rw [Real.exp_eq_exp_ℝ]
  exact scalar_exp_add_of_exp_product a b

/-- **人手 `theorem_exp_product` の `n = 1`、`K = ℂ`**: `exp(a+b) = exp(a)exp(b)`（`a, b ∈ ℂ`）。 -/
theorem complex_exp_add_of_exp_product (a b : ℂ) : Complex.exp (a + b) = Complex.exp a * Complex.exp b := by
  rw [Complex.exp_eq_exp_ℂ]
  exact scalar_exp_add_of_exp_product a b

/-- `theorem_exp_product` を `n = 1`、`K = ℝ` で有限和へ繰り返し当てる: `exp(Σ_{i∈s} x_i) = Π_{i∈s} exp(x_i)`
（`s` の元の数についての帰納法。空の和は `exp(0) = 1`）。 -/
theorem real_exp_finset_sum_of_exp_product {ι : Type*} (s : Finset ι) (x : ι → ℝ) :
    Real.exp (∑ i ∈ s, x i) = ∏ i ∈ s, Real.exp (x i) := by
  classical
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.prod_empty, Real.exp_zero]
  | insert a s ha ih =>
    rw [Finset.sum_insert ha, Finset.prod_insert ha, real_exp_add_of_exp_product, ih]

end Ising2D
