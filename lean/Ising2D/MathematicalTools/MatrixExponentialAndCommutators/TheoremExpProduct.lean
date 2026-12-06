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
- Step 4–6 の極限の段（級数の収束 `matrix_exp_series_converges`・`real_exp_series_converges` と、二つの級数の積が
  対角線の和の級数になること）は、本文のこれらの主張に Lean の具体版が無いので、mathlib の解析の補題で受ける:
  各項のノルムの級数の収束は `NormedSpace.norm_expSeries_summable'`、二つの絶対収束する級数の積が添字 `j + l = k` の
  和の級数に等しいこと（本文の `Q_N \ D_N` の評価の結論）は `tsum_mul_tsum_eq_tsum_sum_antidiagonal_of_summable_norm`。
  ノルムは本文の `def_matrix_norm` と同じ Frobenius ノルム（`Matrix.frobeniusNormedRing`）を使う。
- 本文の `K = ℝ` または `ℂ` のうち、Lean は `ℂ` の場合を述べる（本文を引く行列はすべて複素行列である）。
  行列の添字は `Fin n` に限らず有限集合 `m` とし、`Mat(2^M, ℂ)` の添字（スピン配置）もそのまま受ける。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Normed.Ring.InfiniteSum
import Mathlib.Analysis.Matrix.Normed

namespace Ising2D

open Matrix Finset
open scoped Nat

variable {m : Type*} [Fintype m] [DecidableEq m]

/-- 人手の Step 1: `AB = BA` なら、すべての `p ∈ ℤ_{≥0}` について `AB^p = B^pA`。 -/
theorem matrix_mul_pow_comm_of_mul_comm (A B : Matrix m m ℂ) (h : A * B = B * A) (p : ℕ) :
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
theorem matrix_add_pow_of_mul_comm (A B : Matrix m m ℂ) (h : A * B = B * A) (k : ℕ) :
    (A + B) ^ k = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k - j)) := by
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
      _ = (∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k - j))) * (A + B) := by
          rw [ih]                                                              -- 帰納法の仮定
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k - j) * A)
          + ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k - j) * B) := by
          -- 積の分配律
          rw [Matrix.mul_add, Finset.sum_mul, Finset.sum_mul]
          simp only [Matrix.smul_mul]
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ (j + 1) * B ^ (k - j))
          + ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k + 1 - j)) := by
          -- Step 1 を第 1 和の各項へ当てる
          rw [Finset.sum_congr rfl (fun j hj => by rw [hA j hj]),
            Finset.sum_congr rfl (fun j hj => by rw [hB j hj])]
      _ = ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + (∑ j ∈ range (k + 1), ((k.choose (j + 1) : ℕ) : ℂ) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
            + ((k.choose 0 : ℕ) : ℂ) • (A ^ 0 * B ^ (k + 1 - 0))) := by
          -- 第 1 和で `j → j-1` と添字を付け替え、第 2 和に `C(k,k+1) := 0` の項を足して `j = 0` の項を分けた
          rw [← Finset.sum_range_succ' (fun j => ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k + 1 - j))),
            Finset.sum_range_succ (fun j => ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k + 1 - j))) (k + 1),
            Nat.choose_succ_self, Nat.cast_zero, zero_smul, add_zero]
          simp only [Nat.add_sub_add_right]
      _ = ∑ j ∈ range (k + 1), (((k.choose j : ℕ) : ℂ) + ((k.choose (j + 1) : ℕ) : ℂ))
              • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + ((k.choose 0 : ℕ) : ℂ) • (A ^ 0 * B ^ (k + 1 - 0)) := by
          -- 和をまとめた
          rw [← add_assoc, ← Finset.sum_add_distrib]
          simp only [add_smul]
      _ = ∑ j ∈ range (k + 1), (((k + 1).choose (j + 1) : ℕ) : ℂ) • (A ^ (j + 1) * B ^ (k + 1 - (j + 1)))
          + (((k + 1).choose 0 : ℕ) : ℂ) • (A ^ 0 * B ^ (k + 1 - 0)) := by
          -- Pascal の関係式 `C(k,j) + C(k,j+1) = C(k+1,j+1)` と `C(k,0) = 1 = C(k+1,0)`
          simp only [Nat.choose_succ_succ, Nat.cast_add, Nat.choose_zero_right]
      _ = ∑ j ∈ range (k + 1 + 1), (((k + 1).choose j : ℕ) : ℂ) • (A ^ j * B ^ (k + 1 - j)) :=
          -- `j = 0` の項を和へ戻した
          (Finset.sum_range_succ' (fun j => (((k + 1).choose j : ℕ) : ℂ) • (A ^ j * B ^ (k + 1 - j)))
            (k + 1)).symm

/-- 人手の Step 3: `C_N` の第 `k` 項 `(1/k!)(A+B)^k` は、`j + l = k` を満たす `(j,l)` についての
`(1/(j! l!)) A^jB^l` の和である（`binom(k,j)/k! = 1/(j!(k-j)!)` と、添字 `l := k - j`）。 -/
theorem matrix_exp_term_add_eq_sum_antidiagonal (A B : Matrix m m ℂ) (h : A * B = B * A)
    (k : ℕ) :
    ((k ! : ℂ)⁻¹) • (A + B) ^ k
      = ∑ jl ∈ antidiagonal k, (((jl.1 ! : ℂ)⁻¹) • A ^ jl.1) * (((jl.2 ! : ℂ)⁻¹) • B ^ jl.2) := by
  calc ((k ! : ℂ)⁻¹) • (A + B) ^ k
      = ((k ! : ℂ)⁻¹) • ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : ℂ) • (A ^ j * B ^ (k - j)) := by
        rw [matrix_add_pow_of_mul_comm A B h k]                                -- Step 2 を各 `k` へ当てる
    _ = ∑ j ∈ range (k + 1), (((j ! : ℂ)⁻¹) * (((k - j) ! : ℂ)⁻¹)) • (A ^ j * B ^ (k - j)) := by
        -- `binom(k,j)/k! = 1/(j!(k-j)!)`
        rw [Finset.smul_sum]
        refine Finset.sum_congr rfl (fun j hj => ?_)
        have hjk : j ≤ k := Nat.lt_succ_iff.mp (mem_range.mp hj)
        rw [smul_smul]
        congr 1
        have hc : ((k.choose j : ℕ) : ℂ) * (j ! : ℂ) * ((k - j) ! : ℂ) = (k ! : ℂ) := by
          exact_mod_cast Nat.choose_mul_factorial_mul_factorial hjk
        have h1 : (j ! : ℂ) ≠ 0 := by exact_mod_cast Nat.factorial_ne_zero j
        have h2 : ((k - j) ! : ℂ) ≠ 0 := by exact_mod_cast Nat.factorial_ne_zero (k - j)
        rw [← hc]
        field_simp
    _ = ∑ jl ∈ antidiagonal k, (((jl.1 ! : ℂ)⁻¹) * ((jl.2 ! : ℂ)⁻¹)) • (A ^ jl.1 * B ^ jl.2) :=
        -- `l := k - j` と置くと添字は `j + l = k` を走る
        (Finset.Nat.sum_antidiagonal_eq_sum_range_succ_mk
          (fun jl => (((jl.1 ! : ℂ)⁻¹) * ((jl.2 ! : ℂ)⁻¹)) • (A ^ jl.1 * B ^ jl.2)) k).symm
    _ = ∑ jl ∈ antidiagonal k, (((jl.1 ! : ℂ)⁻¹) • A ^ jl.1) * (((jl.2 ! : ℂ)⁻¹) • B ^ jl.2) :=
        -- スカラー倍を左右の因子へ分ける
        Finset.sum_congr rfl (fun jl _ => (smul_mul_smul_comm _ _ _ _).symm)

/-- **人手 `theorem_exp_product`**（`K = ℂ`）: `AB = BA` なら `exp(A)exp(B) = exp(A+B)`。 -/
theorem matrix_exp_product (A B : Matrix m m ℂ) (h : A * B = B * A) :
    NormedSpace.exp A * NormedSpace.exp B = NormedSpace.exp (A + B) := by
  -- 収束は `def_matrix_norm` の行列ノルム（Frobenius ノルム）で述べる
  letI : NormedRing (Matrix m m ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix m m ℂ) := Matrix.frobeniusNormedAlgebra
  calc NormedSpace.exp A * NormedSpace.exp B
      = (∑' j, ((j ! : ℂ)⁻¹) • A ^ j) * (∑' l, ((l ! : ℂ)⁻¹) • B ^ l) := by
        -- `def_exp` (1): `exp` は部分和 `S_N`・`T_N` の極限
        rw [NormedSpace.exp_eq_tsum ℂ]
    _ = ∑' k, ∑ jl ∈ antidiagonal k, (((jl.1 ! : ℂ)⁻¹) • A ^ jl.1) * (((jl.2 ! : ℂ)⁻¹) • B ^ jl.2) :=
        -- Step 4–6: 各項のノルムの級数は収束し（`matrix_exp_series_converges`・`real_exp_series_converges`）、
        -- `S_NT_N` と `C_N` の差は 0 へ行く（二つの絶対収束する級数の積は対角線の和の級数）
        tsum_mul_tsum_eq_tsum_sum_antidiagonal_of_summable_norm
          (NormedSpace.norm_expSeries_summable' (𝕂 := ℂ) A)
          (NormedSpace.norm_expSeries_summable' (𝕂 := ℂ) B)
    _ = ∑' k, ((k ! : ℂ)⁻¹) • (A + B) ^ k :=
        -- Step 3 を各 `k` へ当てる
        tsum_congr (fun k => (matrix_exp_term_add_eq_sum_antidiagonal A B h k).symm)
    _ = NormedSpace.exp (A + B) := by
        -- `def_exp` (1): `exp(A+B)` は部分和 `C_N` の極限
        rw [NormedSpace.exp_eq_tsum ℂ]

end Ising2D
