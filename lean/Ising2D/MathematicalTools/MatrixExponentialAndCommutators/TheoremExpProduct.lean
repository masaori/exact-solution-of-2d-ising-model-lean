/-
# 可換行列の exp 積公式 `exp(A)exp(B) = exp(A+B)`（**具体版**）

対応する人手証明のラベル: `theorem_exp_product`
（`structured-latex/content/003_exp_linear_map.ts` の `exp_linear_map_003_theorem_exp_product_formula_commuting_matrices`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| Step 1: `AB^m = B^mA`（`m` の帰納法） | `matrix_mul_pow_comm_of_mul_comm` |
| Step 2: 二項定理 `(A+B)^k = Σ_j C(k,j) A^jB^{k-j}`（`k` の帰納法と Pascal の関係式） | `matrix_add_pow_of_mul_comm` |
| Step 3: `C(k,j)/k! = 1/(j!(k-j)!)` | `inv_factorial_mul_choose` |
| Step 3: `C_N = Σ_{(j,l) ∈ D_N} (1/(j!l!))A^jB^l` の 3 行 | `matrix_exp_partial_sum_add_eq_sum_triangle` |
| Step 3: `S_NT_N = Σ_{(j,l) ∈ Q_N} (1/(j!l!))A^jB^l` の 2 行、`D_N ⊆ Q_N`、`S_NT_N - C_N = Σ_{Q_N \ D_N}` | `matrix_exp_partial_sum_mul_eq_sum_square`・`expProductTriangle_subset_square`・`matrix_exp_partial_sums_sub_eq_sum_sdiff` |
| Step 4: `‖I‖ ≥ 1`、`‖A^j‖ ≤ ‖I‖a^j`、項のノルムの 3 行の鎖 | `one_le_norm_one_matrix`・`norm_matrix_pow_le_norm_one_mul`・`norm_expProductTerm_le` |
| Step 5: 添字集合の包含、6 行の鎖、`‖S_NT_N - C_N‖ → 0` | `expProductSquare_sdiff_triangle_subset`・`sum_sdiff_triangle_le`・`norm_matrix_exp_partial_sums_sub_le`・`tendsto_norm_matrix_exp_partial_sums_sub` |
| Step 6: 4 行の鎖と `S_NT_N → exp(A)exp(B)` | `norm_matrix_exp_partial_sums_mul_sub_le`・`tendsto_norm_matrix_exp_partial_sums_mul_sub` |
| Step 7・Step 8: `C_N → exp(A+B)`、3 行の鎖とノルム零 | `matrix_exp_product` |

- 行列の `exp` は `def_exp` (1) の級数で、Lean は mathlib の `NormedSpace.exp` である。`S_N`・`T_N`・`C_N` は
  `matrix_exp_series_converges` の具体版の部分和 `matrixExpPartialSum`（`A`・`B`・`A+B`）である。
- 添字集合 `D_N`・`Q_N` は `expProductTriangle`・`expProductSquare`、和の項 `(1/(j!l!))A^jB^l` は `expProductTerm` である。
  Step 5 の `P_N`（`P_N ≥ (N+1)/2` を満たす最小の整数）は、自然数の切り捨ての割り算で `N / 2 + 1` と書く。
- Step 2・Step 3 の二項係数（`def_binomial_coefficient` の `C(k,j) := k!/(j!(k-j)!)`）と
  `binomial_coefficient_pascal_rule` の関係式は、
  `TheoremAdBinomialPascalRule.lean` の `ad_binomial_choose_eq_factorial_div`・`ad_binomial_choose_eq_zero_of_lt`・
  `ad_binomial_pascal`・`ad_binomial_pascal_zero` を引く。
- 本文が引く `real_exp_series_converges` (2)(3) と `matrix_exp_series_converges` (1)(2) は、それぞれの具体版
  `real_exp_series_converges`・`matrix_exp_series_converges` を引く。Step 4 の `matrix_exp_series_converges` の Step 1 は、
  その具体版の Step 1 の補題 `norm_matrix_pow_le` を引く。
- 本文が引く `matrix_norm_submultiplicativity` は、その具体版 `matrix_norm_submultiplicativity` を引く。
  `matrix_norm_triangle_inequality` (1)(2)(3) は具体版の `matrix_norm_nonneg_and_eq_zero_iff`・
  `matrix_norm_smul`・`matrix_norm_add_le` を引く。ノルムは本文の `def_matrix_norm` と同じ Frobenius ノルムである。
- 本文の `n ≥ 1` は Step 4 の `‖I‖ ≥ 1` で使う。Lean の添字の有限集合 `m` が空のときは `Mat` の元が一つしかないので、
  主張はそのまま成り立つ（`matrix_exp_product` の冒頭の場合分け）。
- 本文の `K = ℝ` または `ℂ` は、Lean では `RCLike 𝕂`（`ℝ` と `ℂ` をまとめて受ける型クラス）の `𝕂` である。
  行列の添字は `Fin n` に限らず有限集合 `m` とし、`Mat(2^M, ℂ)` の添字（スピン配置）もそのまま受ける。
- 本文を引く側が `n = 1` で使う形（`K = ℝ` の `exp(a+b) = exp(a)exp(b)` と `K = ℂ` の同じ式）は、`Mat(1, K)` の対角行列
  `diag(a)`・`diag(b)` に `matrix_exp_product` を当てて `(1,1)` 成分を読む `scalar_exp_add_of_exp_product` から、
  `real_exp_add_of_exp_product`・`complex_exp_add_of_exp_product` として出す。有限和へ繰り返し当てる形は
  `real_exp_finset_sum_of_exp_product`（有限集合の元の数についての帰納法）である。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.SpecialFunctions.Exponential
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremAdBinomialPascalRule
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

open Matrix Finset Filter Topology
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
            ad_binomial_choose_eq_zero_of_lt (Nat.lt_succ_self k), Nat.cast_zero, zero_smul, add_zero]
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

section Frobenius

-- 行列のノルムは `def_matrix_norm` のノルム（Frobenius ノルム）
attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

omit [DecidableEq m] in
private theorem matrix_norm_sub_triangle (X Y Z : Matrix m m 𝕂) :
    ‖X - Z‖ ≤ ‖X - Y‖ + ‖Y - Z‖ := by
  have h : X - Z = (X - Y) + (Y - Z) := by abel
  rw [h]
  exact matrix_norm_add_le _ _

omit [DecidableEq m] in
private theorem matrix_norm_sum_le {α : Type*} [DecidableEq α] (s : Finset α)
    (f : α → Matrix m m 𝕂) : ‖∑ i ∈ s, f i‖ ≤ ∑ i ∈ s, ‖f i‖ := by
  induction s using Finset.induction_on with
  | empty => simp
  | @insert a s ha ih =>
    simp only [sum_insert ha]
    exact (matrix_norm_add_le _ _).trans (add_le_add_right ih _)

omit [DecidableEq m] in
private theorem matrix_norm_sub_rev (X Y : Matrix m m 𝕂) : ‖X - Y‖ = ‖Y - X‖ := by
  have h : X - Y = (-1 : 𝕂) • (Y - X) := by simp [sub_eq_add_neg]; abel
  rw [h, matrix_norm_smul]
  simp

/-- 人手の Step 3 の和の項 `(1/(j! l!)) A^jB^l`（`(j,l) ∈ ℤ_{≥0}²`）。 -/
noncomputable def expProductTerm (A B : Matrix m m 𝕂) (p : ℕ × ℕ) : Matrix m m 𝕂 :=
  (((p.1 ! : 𝕂)⁻¹) * ((p.2 ! : 𝕂)⁻¹)) • (A ^ p.1 * B ^ p.2)

/-- 人手の Step 3 の添字集合 `D_N := {(j,l) ∈ ℤ_{≥0}² | j + l ≤ N}`（`j + l = k` の組を `k = 0, …, N` について合わせたもの）。 -/
def expProductTriangle (N : ℕ) : Finset (ℕ × ℕ) :=
  (range (N + 1)).biUnion antidiagonal

/-- 人手の Step 3 の添字集合 `Q_N := {0,1,…,N}²`。 -/
def expProductSquare (N : ℕ) : Finset (ℕ × ℕ) :=
  range (N + 1) ×ˢ range (N + 1)

/-- 人手の Step 3 の `D_N` の元は `j + l ≤ N` を満たす組である。 -/
theorem mem_expProductTriangle {N : ℕ} {p : ℕ × ℕ} : p ∈ expProductTriangle N ↔ p.1 + p.2 ≤ N := by
  simp only [expProductTriangle, mem_biUnion, mem_range, mem_antidiagonal]
  constructor
  · rintro ⟨k, hk, hp⟩
    omega
  · intro hp
    exact ⟨p.1 + p.2, by omega, rfl⟩

/-- 人手の Step 3 の `C(k,j)/k! = 1/(j!(k-j)!)`（`def_binomial_coefficient` の定義 `C(k,j) = k!/(j!(k-j)!)`）。 -/
theorem inv_factorial_mul_choose (k j : ℕ) (hjk : j ≤ k) :
    ((k ! : 𝕂)⁻¹) * ((k.choose j : ℕ) : 𝕂) = ((j ! : 𝕂)⁻¹) * (((k - j) ! : 𝕂)⁻¹) := by
  have hq := congrArg (fun q : ℚ => (q : 𝕂)) (ad_binomial_choose_eq_factorial_div hjk)
  push_cast at hq
  have h0 : (k ! : 𝕂) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero k
  have h1 : (j ! : 𝕂) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero j
  have h2 : ((k - j) ! : 𝕂) ≠ 0 := by exact_mod_cast nat_factorial_ne_zero (k - j)
  rw [hq]
  field_simp

/-- 人手の Step 3 の 3 行の鎖: `C_N = Σ_{(j,l) ∈ D_N} (1/(j! l!)) A^jB^l`。 -/
theorem matrix_exp_partial_sum_add_eq_sum_triangle (A B : Matrix m m 𝕂) (h : A * B = B * A) (N : ℕ) :
    matrixExpPartialSum (A + B) N = ∑ p ∈ expProductTriangle N, expProductTerm A B p := by
  calc matrixExpPartialSum (A + B) N
      = ∑ k ∈ range (N + 1), ((k ! : 𝕂)⁻¹) • (A + B) ^ k := rfl               -- `C_N` の置き方
    _ = ∑ k ∈ range (N + 1), ((k ! : 𝕂)⁻¹) •
          ∑ j ∈ range (k + 1), ((k.choose j : ℕ) : 𝕂) • (A ^ j * B ^ (k - j)) :=
        sum_congr rfl fun k _ => by rw [matrix_add_pow_of_mul_comm A B h k]  -- Step 2 を各 `k` へ当てる
    _ = ∑ k ∈ range (N + 1), ∑ j ∈ range (k + 1),
          (((j ! : 𝕂)⁻¹) * (((k - j) ! : 𝕂)⁻¹)) • (A ^ j * B ^ (k - j)) := by
        -- `C(k,j)/k! = 1/(j!(k-j)!)`
        refine sum_congr rfl fun k _ => ?_
        rw [smul_sum]
        refine sum_congr rfl fun j hj => ?_
        rw [smul_smul, inv_factorial_mul_choose k j (Nat.lt_succ_iff.mp (mem_range.mp hj))]
    _ = ∑ k ∈ range (N + 1), ∑ p ∈ antidiagonal k, expProductTerm A B p :=
        -- `l := k - j` と置く
        sum_congr rfl fun k _ =>
          (Finset.Nat.sum_antidiagonal_eq_sum_range_succ_mk (expProductTerm A B) k).symm
    _ = ∑ p ∈ expProductTriangle N, expProductTerm A B p := by
        -- 添字は `D_N` を走る（`j + l = k` の組は `k` ごとに互いに交わらない）
        rw [expProductTriangle, sum_biUnion]
        intro k _ k' _ hkk'
        rw [Function.onFun, Finset.disjoint_left]
        intro p hp hp'
        rw [mem_antidiagonal] at hp hp'
        exact hkk' (hp.symm.trans hp')

/-- 人手の Step 3 の 2 行の鎖: `S_NT_N = Σ_{(j,l) ∈ Q_N} (1/(j! l!)) A^jB^l`。 -/
theorem matrix_exp_partial_sum_mul_eq_sum_square (A B : Matrix m m 𝕂) (N : ℕ) :
    matrixExpPartialSum A N * matrixExpPartialSum B N
      = ∑ p ∈ expProductSquare N, expProductTerm A B p := by
  calc matrixExpPartialSum A N * matrixExpPartialSum B N
      = (∑ j ∈ range (N + 1), ((j ! : 𝕂)⁻¹) • A ^ j)
          * (∑ l ∈ range (N + 1), ((l ! : 𝕂)⁻¹) • B ^ l) := rfl             -- `S_N`、`T_N` の置き方
    _ = ∑ j ∈ range (N + 1), ∑ l ∈ range (N + 1),
          (((j ! : 𝕂)⁻¹) • A ^ j) * (((l ! : 𝕂)⁻¹) • B ^ l) :=
        sum_mul_sum _ _ _ _                                                 -- 積の分配律
    _ = ∑ p ∈ expProductSquare N, (((p.1 ! : 𝕂)⁻¹) • A ^ p.1) * (((p.2 ! : 𝕂)⁻¹) • B ^ p.2) :=
        by rw [expProductSquare, sum_product]                               -- 添字は `Q_N` を走る
    _ = ∑ p ∈ expProductSquare N, expProductTerm A B p :=
        sum_congr rfl fun _ _ => smul_mul_smul_comm _ _ _ _                 -- スカラー倍を前へ出す

/-- 人手の Step 3 の `D_N ⊆ Q_N`（`(j,l) ∈ D_N` なら `j ≤ j + l ≤ N` かつ `l ≤ N`）。 -/
theorem expProductTriangle_subset_square (N : ℕ) : expProductTriangle N ⊆ expProductSquare N := by
  intro p hp
  rw [mem_expProductTriangle] at hp
  rw [expProductSquare, mem_product, mem_range, mem_range]
  omega

/-- 人手の Step 3 の結論: `S_NT_N - C_N = Σ_{(j,l) ∈ Q_N \ D_N} (1/(j! l!)) A^jB^l`。 -/
theorem matrix_exp_partial_sums_sub_eq_sum_sdiff (A B : Matrix m m 𝕂) (h : A * B = B * A) (N : ℕ) :
    matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N
      = ∑ p ∈ expProductSquare N \ expProductTriangle N, expProductTerm A B p := by
  rw [matrix_exp_partial_sum_mul_eq_sum_square, matrix_exp_partial_sum_add_eq_sum_triangle A B h,
    ← sum_sdiff (expProductTriangle_subset_square N), add_sub_cancel_right]

/-- 人手の Step 4 の `‖I‖ ≥ 1`（`def_matrix_norm` より `‖I‖ = √n`、`n ≥ 1`）。 -/
theorem one_le_norm_one_matrix [Nonempty m] : 1 ≤ ‖(1 : Matrix m m 𝕂)‖ := by
  have hI : ‖(1 : Matrix m m 𝕂)‖ = Real.sqrt (Fintype.card m) * ‖(1 : 𝕂)‖ := by
    have := congrArg NNReal.toReal (Matrix.frobenius_nnnorm_one (n := m) (α := 𝕂))
    simpa [Real.coe_sqrt] using this
  rw [hI, norm_one, mul_one]
  exact Real.one_le_sqrt.mpr (by exact_mod_cast Fintype.card_pos)

/-- 人手の Step 4 の `‖A^j‖ ≤ ‖I‖ a^j`（`j ≥ 1` は `matrix_exp_series_converges` の Step 1 と `‖I‖ ≥ 1`、`j = 0` は `‖A^0‖ = ‖I‖`）。 -/
theorem norm_matrix_pow_le_norm_one_mul [Nonempty m] (A : Matrix m m 𝕂) (j : ℕ) :
    ‖A ^ j‖ ≤ ‖(1 : Matrix m m 𝕂)‖ * ‖A‖ ^ j := by
  rcases Nat.eq_zero_or_pos j with rfl | hj
  · rw [pow_zero, pow_zero, mul_one]                                       -- `A^0 = I`、`a^0 = 1`
  · calc ‖A ^ j‖
        ≤ ‖A‖ ^ j := norm_matrix_pow_le A j hj                              -- `matrix_exp_series_converges` の Step 1
      _ = 1 * ‖A‖ ^ j := (one_mul _).symm
      _ ≤ ‖(1 : Matrix m m 𝕂)‖ * ‖A‖ ^ j :=
          mul_le_mul_of_nonneg_right one_le_norm_one_matrix (pow_nonneg (norm_nonneg A) j)  -- `‖I‖ ≥ 1`

/-- 人手の Step 4 の 3 行の鎖: `‖(1/(j! l!)) A^jB^l‖ ≤ ‖I‖² (a^j/j!)(b^l/l!)`。 -/
theorem norm_expProductTerm_le [Nonempty m] (A B : Matrix m m 𝕂) (p : ℕ × ℕ) :
    ‖expProductTerm A B p‖
      ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))) := by
  have hj : (0 : ℝ) < (p.1 ! : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero (nat_factorial_ne_zero p.1)
  have hl : (0 : ℝ) < (p.2 ! : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero (nat_factorial_ne_zero p.2)
  calc ‖expProductTerm A B p‖
      = ‖A ^ p.1 * B ^ p.2‖ / ((p.1 ! : ℝ) * (p.2 ! : ℝ)) := by
        -- ノルムのスカラー倍についての等式（`matrix_norm_triangle_inequality` (2)）と `1/(j! l!) > 0`
        rw [expProductTerm, matrix_norm_smul, norm_mul, norm_inv, norm_inv, RCLike.norm_natCast,
          RCLike.norm_natCast]
        field_simp
    _ ≤ ‖A ^ p.1‖ * ‖B ^ p.2‖ / ((p.1 ! : ℝ) * (p.2 ! : ℝ)) := by
        -- 行列ノルムの劣乗法性（`matrix_norm_submultiplicativity`）と `1/(j! l!) > 0`
        gcongr
        exact matrix_norm_submultiplicativity _ _
    _ ≤ (‖(1 : Matrix m m 𝕂)‖ * ‖A‖ ^ p.1) * (‖(1 : Matrix m m 𝕂)‖ * ‖B‖ ^ p.2)
          / ((p.1 ! : ℝ) * (p.2 ! : ℝ)) := by
        -- `‖A^j‖ ≤ ‖I‖ a^j` と `‖B^l‖ ≤ ‖I‖ b^l`
        gcongr
        · exact norm_matrix_pow_le_norm_one_mul A p.1
        · exact norm_matrix_pow_le_norm_one_mul B p.2
    _ = ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))) := by
        field_simp                                                          -- 因子を並べ替えた

/-- 人手の Step 5 の添字集合の包含: `Q_N \ D_N ⊆ ({P_N,…,N} × {0,…,N}) ∪ ({0,…,N} × {P_N,…,N})`。
`P_N` は `P_N ≥ (N+1)/2` を満たす最小の整数で、Lean では `N / 2 + 1`（`/` は自然数の切り捨ての割り算）と書く。 -/
theorem expProductSquare_sdiff_triangle_subset (N : ℕ) :
    expProductSquare N \ expProductTriangle N
      ⊆ (Icc (N / 2 + 1) N ×ˢ range (N + 1)) ∪ (range (N + 1) ×ˢ Icc (N / 2 + 1) N) := by
  intro p hp
  rw [Finset.mem_sdiff, expProductSquare, mem_product, mem_range, mem_range, mem_expProductTriangle] at hp
  rw [mem_union, mem_product, mem_product, mem_Icc, mem_Icc, mem_range, mem_range]
  -- `j + l > N` なので `2j > N` か `2l > N`（`2j ≤ N` かつ `2l ≤ N` なら `j + l ≤ N` で矛盾）。
  -- 整数 `j` について `2j > N` は `j ≥ P_N` と同値
  by_cases h2j : N < 2 * p.1
  · left
    omega
  · right
    omega

/-- 人手の Step 5 の鎖の 3 行目: 添字集合の包含と、非負項を付け加えても和は増えるだけであること。 -/
theorem sum_sdiff_triangle_le (a b : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) (N : ℕ) :
    ∑ p ∈ expProductSquare N \ expProductTriangle N, (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ))
      ≤ (∑ j ∈ Icc (N / 2 + 1) N, a ^ j / (j ! : ℝ)) * (∑ l ∈ range (N + 1), b ^ l / (l ! : ℝ))
        + (∑ j ∈ range (N + 1), a ^ j / (j ! : ℝ)) * (∑ l ∈ Icc (N / 2 + 1) N, b ^ l / (l ! : ℝ)) := by
  have hnn : ∀ p : ℕ × ℕ, 0 ≤ (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)) := fun p =>
    mul_nonneg (real_exp_term_nonneg ha p.1) (real_exp_term_nonneg hb p.2)
  have hinter := sum_union_inter (s₁ := Icc (N / 2 + 1) N ×ˢ range (N + 1))
    (s₂ := range (N + 1) ×ˢ Icc (N / 2 + 1) N)
    (f := fun p : ℕ × ℕ => (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)))
  have hinter0 := sum_nonneg (s := (Icc (N / 2 + 1) N ×ˢ range (N + 1)) ∩ (range (N + 1) ×ˢ Icc (N / 2 + 1) N))
    fun p _ => hnn p
  calc ∑ p ∈ expProductSquare N \ expProductTriangle N, (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ))
      ≤ ∑ p ∈ (Icc (N / 2 + 1) N ×ˢ range (N + 1)) ∪ (range (N + 1) ×ˢ Icc (N / 2 + 1) N),
          (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)) :=
        -- 添字集合の包含と、非負項を付け加えても和は増えるだけであること
        sum_le_sum_of_subset_of_nonneg (expProductSquare_sdiff_triangle_subset N) fun p _ _ => hnn p
    _ ≤ ∑ p ∈ Icc (N / 2 + 1) N ×ˢ range (N + 1), (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ))
        + ∑ p ∈ range (N + 1) ×ˢ Icc (N / 2 + 1) N, (a ^ p.1 / (p.1 ! : ℝ)) * (b ^ p.2 / (p.2 ! : ℝ)) := by
        -- 二つの長方形が重なる部分の和は非負
        linarith
    _ = (∑ j ∈ Icc (N / 2 + 1) N, a ^ j / (j ! : ℝ)) * (∑ l ∈ range (N + 1), b ^ l / (l ! : ℝ))
        + (∑ j ∈ range (N + 1), a ^ j / (j ! : ℝ)) * (∑ l ∈ Icc (N / 2 + 1) N, b ^ l / (l ! : ℝ)) := by
        -- 長方形の上の和は二つの有限和の積（積の分配律）
        rw [sum_mul_sum, sum_mul_sum, sum_product, sum_product]

/-- 人手の Step 5 の 6 行の鎖: `‖S_NT_N - C_N‖ ≤ ‖I‖²(R_{P_N-1}(a)E(b) + E(a)R_{P_N-1}(b))`。 -/
theorem norm_matrix_exp_partial_sums_sub_le [Nonempty m] (A B : Matrix m m 𝕂) (h : A * B = B * A)
    (N : ℕ) :
    ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
      ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
        ((realExpSeriesSum ‖A‖ - realExpPartialSum ‖A‖ (N / 2 + 1 - 1)) * realExpSeriesSum ‖B‖
          + realExpSeriesSum ‖A‖ * (realExpSeriesSum ‖B‖ - realExpPartialSum ‖B‖ (N / 2 + 1 - 1))) := by
  have hA := real_exp_series_converges (norm_nonneg A)                     -- `real_exp_series_converges`（`a → ‖A‖`）
  have hB := real_exp_series_converges (norm_nonneg B)                     -- `real_exp_series_converges`（`a → ‖B‖`）
  have hI : 0 ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 := pow_nonneg (norm_nonneg _) 2
  -- `E_N(·)` は非負の項の和で `≥ 0`
  have hENA : 0 ≤ realExpPartialSum ‖A‖ N := sum_nonneg fun j _ => real_exp_term_nonneg (norm_nonneg A) j
  have hENB : 0 ≤ realExpPartialSum ‖B‖ N := sum_nonneg fun l _ => real_exp_term_nonneg (norm_nonneg B) l
  -- `R_{P_N-1}(·) ≥ 0`（(3)）
  have hRA := hA.2.2.1 (N / 2 + 1 - 1)
  have hRB := hB.2.2.1 (N / 2 + 1 - 1)
  -- `Σ_{j=P_N}^{N} a^j/j! ≤ R_{P_N-1}(a)`: `N ≥ 1` なら `P_N ≤ N` で (3)（`p → P_N`, `q → N`）。
  -- `N = 0` なら `P_N = 1 > N` で和は空の和 `0` なので (3) の `R_{P_N-1} ≥ 0`
  have hIcc : ∀ x : ℝ, 0 ≤ x →
      ∑ j ∈ Icc (N / 2 + 1) N, x ^ j / (j ! : ℝ) ≤ realExpSeriesSum x - realExpPartialSum x (N / 2 + 1 - 1) := by
    intro x hx
    rcases Nat.eq_zero_or_pos N with hN | hN
    · rw [Icc_eq_empty (by omega), sum_empty]
      exact (real_exp_series_converges hx).2.2.1 (N / 2 + 1 - 1)
    · exact (real_exp_series_converges hx).2.2.2.2 (N / 2 + 1) N (by omega) (by omega)
  calc ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
      = ‖∑ p ∈ expProductSquare N \ expProductTriangle N, expProductTerm A B p‖ := by
        rw [matrix_exp_partial_sums_sub_eq_sum_sdiff A B h N]               -- Step 3
    _ ≤ ∑ p ∈ expProductSquare N \ expProductTriangle N, ‖expProductTerm A B p‖ :=
        -- 三角不等式（`matrix_norm_triangle_inequality` (3)）を有限個の項に繰り返し用いる
        matrix_norm_sum_le _ _
    _ ≤ ∑ p ∈ expProductSquare N \ expProductTriangle N,
          ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ((‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ))) :=
        sum_le_sum fun p _ => norm_expProductTerm_le A B p                  -- Step 4 を各項へ当てる
    _ = ‖(1 : Matrix m m 𝕂)‖ ^ 2 * ∑ p ∈ expProductSquare N \ expProductTriangle N,
          (‖A‖ ^ p.1 / (p.1 ! : ℝ)) * (‖B‖ ^ p.2 / (p.2 ! : ℝ)) :=
        (mul_sum _ _ _).symm                                                -- 定数 `‖I‖²` を和の外へ出す
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((∑ j ∈ Icc (N / 2 + 1) N, ‖A‖ ^ j / (j ! : ℝ)) * (∑ l ∈ range (N + 1), ‖B‖ ^ l / (l ! : ℝ))
            + (∑ j ∈ range (N + 1), ‖A‖ ^ j / (j ! : ℝ)) * (∑ l ∈ Icc (N / 2 + 1) N, ‖B‖ ^ l / (l ! : ℝ))) :=
        -- 上の添字集合の包含と、非負項を付け加えても和は増えるだけであること
        mul_le_mul_of_nonneg_left (sum_sdiff_triangle_le _ _ (norm_nonneg A) (norm_nonneg B) N) hI
    _ = ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((∑ j ∈ Icc (N / 2 + 1) N, ‖A‖ ^ j / (j ! : ℝ)) * realExpPartialSum ‖B‖ N
            + realExpPartialSum ‖A‖ N * (∑ l ∈ Icc (N / 2 + 1) N, ‖B‖ ^ l / (l ! : ℝ))) :=
        rfl                                     -- `real_exp_series_converges` の `E_N(b)`、`E_N(a)` の定義
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((realExpSeriesSum ‖A‖ - realExpPartialSum ‖A‖ (N / 2 + 1 - 1)) * realExpPartialSum ‖B‖ N
            + realExpPartialSum ‖A‖ N * (realExpSeriesSum ‖B‖ - realExpPartialSum ‖B‖ (N / 2 + 1 - 1))) :=
        -- (3) で `Σ_{P_N}^{N}` を `R_{P_N-1}` に替える。掛かる `E_N(·) ≥ 0`、`‖I‖² ≥ 0`
        mul_le_mul_of_nonneg_left
          (add_le_add (mul_le_mul_of_nonneg_right (hIcc _ (norm_nonneg A)) hENB)
            (mul_le_mul_of_nonneg_left (hIcc _ (norm_nonneg B)) hENA)) hI
    _ ≤ ‖(1 : Matrix m m 𝕂)‖ ^ 2 *
          ((realExpSeriesSum ‖A‖ - realExpPartialSum ‖A‖ (N / 2 + 1 - 1)) * realExpSeriesSum ‖B‖
            + realExpSeriesSum ‖A‖ * (realExpSeriesSum ‖B‖ - realExpPartialSum ‖B‖ (N / 2 + 1 - 1))) :=
        -- (2) で `E_N(·) ≤ E(·)` に替える。掛かる `R_{P_N-1}(·) ≥ 0`（(3)）、`‖I‖² ≥ 0`
        mul_le_mul_of_nonneg_left
          (add_le_add (mul_le_mul_of_nonneg_left (hB.2.1 N) hRA)
            (mul_le_mul_of_nonneg_right (hA.2.1 N) hRB)) hI

/-- 人手の Step 5 の結論: `‖S_NT_N - C_N‖ → 0`（`P_N - 1 → ∞` と (3) の `R_{P_N-1}(·) → 0`）。 -/
theorem tendsto_norm_matrix_exp_partial_sums_sub [Nonempty m] (A B : Matrix m m 𝕂) (h : A * B = B * A) :
    Tendsto (fun N => ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖)
      atTop (𝓝 0) := by
  -- `P_N ≥ (N+1)/2` より `P_N - 1 → ∞`
  have hP : Tendsto (fun N : ℕ => N / 2 + 1 - 1) atTop atTop :=
    tendsto_atTop_atTop.mpr fun b => ⟨2 * b, fun N hN => by omega⟩
  -- `real_exp_series_converges` (3) より `R_{P_N-1}(a) → 0`、`R_{P_N-1}(b) → 0`
  have hRA := (real_exp_series_converges (norm_nonneg A)).2.2.2.1.comp hP
  have hRB := (real_exp_series_converges (norm_nonneg B)).2.2.2.1.comp hP
  -- `‖I‖²`、`E(a)`、`E(b)` は `N` によらない定数
  have hbound := (tendsto_const_nhds (x := ‖(1 : Matrix m m 𝕂)‖ ^ 2)).mul
    ((hRA.mul (tendsto_const_nhds (x := realExpSeriesSum ‖B‖))).add
      ((tendsto_const_nhds (x := realExpSeriesSum ‖A‖)).mul hRB))
  rw [zero_mul, mul_zero, add_zero, mul_zero] at hbound
  exact squeeze_zero (fun _ => norm_nonneg _) (norm_matrix_exp_partial_sums_sub_le A B h) hbound

/-- 人手の Step 6 の 4 行の鎖: `‖S_NT_N - exp(A)exp(B)‖ ≤ M_A‖T_N - exp(B)‖ + M_B‖S_N - exp(A)‖`
（`M_A := ‖I‖ + E(‖A‖)`、`M_B := ‖I‖ + E(‖B‖)`）。 -/
theorem norm_matrix_exp_partial_sums_mul_sub_le (A B : Matrix m m 𝕂) (N : ℕ) :
    ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
      ≤ (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖) * ‖matrixExpPartialSum B N - NormedSpace.exp B‖
        + (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖B‖) * ‖matrixExpPartialSum A N - NormedSpace.exp A‖ := by
  have hS := (matrix_exp_series_converges A).2.1 N                          -- `matrix_exp_series_converges` (2): `‖S_N‖ ≤ M_A`
  have hE := (matrix_exp_series_converges B).2.2                            -- `matrix_exp_series_converges` (2): `‖exp(B)‖ ≤ M_B`
  calc ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
      ≤ ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum A N * NormedSpace.exp B‖
        + ‖matrixExpPartialSum A N * NormedSpace.exp B - NormedSpace.exp A * NormedSpace.exp B‖ :=
        matrix_norm_sub_triangle _ _ _                             -- 三角不等式（`matrix_norm_triangle_inequality` (3)）
    _ = ‖matrixExpPartialSum A N * (matrixExpPartialSum B N - NormedSpace.exp B)‖
        + ‖(matrixExpPartialSum A N - NormedSpace.exp A) * NormedSpace.exp B‖ := by
        rw [Matrix.mul_sub, Matrix.sub_mul]                                 -- 積の分配律
    _ ≤ ‖matrixExpPartialSum A N‖ * ‖matrixExpPartialSum B N - NormedSpace.exp B‖
        + ‖matrixExpPartialSum A N - NormedSpace.exp A‖ * ‖NormedSpace.exp B‖ :=
        -- 行列ノルムの劣乗法性（`matrix_norm_submultiplicativity`）を 2 つの項へ当てる
        add_le_add (matrix_norm_submultiplicativity _ _) (matrix_norm_submultiplicativity _ _)
    _ ≤ (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖) * ‖matrixExpPartialSum B N - NormedSpace.exp B‖
        + (‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖B‖) * ‖matrixExpPartialSum A N - NormedSpace.exp A‖ := by
        -- `‖S_N‖ ≤ M_A` と `‖exp(B)‖ ≤ M_B`
        rw [mul_comm ‖matrixExpPartialSum A N - NormedSpace.exp A‖]
        exact add_le_add (mul_le_mul_of_nonneg_right hS (norm_nonneg _))
          (mul_le_mul_of_nonneg_right hE (norm_nonneg _))

set_option backward.isDefEq.respectTransparency false in
/-- 人手の Step 6 の結論: `‖S_NT_N - exp(A)exp(B)‖ → 0`（`matrix_exp_series_converges` (1) より
`‖S_N - exp(A)‖ → 0`、`‖T_N - exp(B)‖ → 0`）。 -/
theorem tendsto_norm_matrix_exp_partial_sums_mul_sub (A B : Matrix m m 𝕂) :
    Tendsto (fun N => ‖matrixExpPartialSum A N * matrixExpPartialSum B N
      - NormedSpace.exp A * NormedSpace.exp B‖) atTop (𝓝 0) := by
  -- `matrix_exp_series_converges` (1)（収束は `def_matrix_norm` の意味で `‖S_N - exp(A)‖ → 0`）
  have hSA : Tendsto (fun N => ‖matrixExpPartialSum A N - NormedSpace.exp A‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp (matrix_exp_series_converges A).1
  have hTB : Tendsto (fun N => ‖matrixExpPartialSum B N - NormedSpace.exp B‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp (matrix_exp_series_converges B).1
  have hbound := ((tendsto_const_nhds (x := ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖A‖)).mul hTB).add
    ((tendsto_const_nhds (x := ‖(1 : Matrix m m 𝕂)‖ + realExpSeriesSum ‖B‖)).mul hSA)
  rw [mul_zero, mul_zero, add_zero] at hbound
  exact squeeze_zero (fun _ => norm_nonneg _) (norm_matrix_exp_partial_sums_mul_sub_le A B) hbound

set_option backward.isDefEq.respectTransparency false in
/-- **人手 `theorem_exp_product`**（`K = ℝ` または `ℂ`）: `AB = BA` なら `exp(A)exp(B) = exp(A+B)`。 -/
theorem matrix_exp_product (A B : Matrix m m 𝕂) (h : A * B = B * A) :
    NormedSpace.exp A * NormedSpace.exp B = NormedSpace.exp (A + B) := by
  -- 人手は `n ≥ 1`。添字の集合が空のときは `Mat` の元は一つしかないので両辺は等しい
  rcases isEmpty_or_nonempty m with hm | hm
  · exact Subsingleton.elim _ _
  -- Step 5: `‖S_NT_N - C_N‖ → 0`
  have h5 := tendsto_norm_matrix_exp_partial_sums_sub A B h
  -- Step 6: `‖S_NT_N - exp(A)exp(B)‖ → 0`
  have h6 := tendsto_norm_matrix_exp_partial_sums_mul_sub A B
  -- Step 7: `matrix_exp_series_converges` (1) を `A+B` に当てる。`C_N` は `exp(A+B)` の部分和列
  have h7 : Tendsto (fun N => ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp (matrix_exp_series_converges (A + B)).1
  -- Step 8 の 3 行の鎖（各 `N` について）
  have h8 : ∀ N, ‖NormedSpace.exp A * NormedSpace.exp B - NormedSpace.exp (A + B)‖
      ≤ ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
        + ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
        + ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖ := fun N =>
    calc ‖NormedSpace.exp A * NormedSpace.exp B - NormedSpace.exp (A + B)‖
        ≤ ‖NormedSpace.exp A * NormedSpace.exp B - matrixExpPartialSum A N * matrixExpPartialSum B N‖
          + ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp (A + B)‖ :=
          matrix_norm_sub_triangle _ _ _                           -- 三角不等式
      _ ≤ ‖NormedSpace.exp A * NormedSpace.exp B - matrixExpPartialSum A N * matrixExpPartialSum B N‖
          + (‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
            + ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖) :=
          add_le_add_right (matrix_norm_sub_triangle _ _ _) _      -- 第 2 項へもう一度三角不等式
      _ = ‖matrixExpPartialSum A N * matrixExpPartialSum B N - NormedSpace.exp A * NormedSpace.exp B‖
          + ‖matrixExpPartialSum A N * matrixExpPartialSum B N - matrixExpPartialSum (A + B) N‖
          + ‖matrixExpPartialSum (A + B) N - NormedSpace.exp (A + B)‖ := by
          -- `‖exp(A)exp(B) - S_NT_N‖ = ‖S_NT_N - exp(A)exp(B)‖`（`matrix_norm_triangle_inequality` (2) を `c = -1` に）
          rw [matrix_norm_sub_rev (NormedSpace.exp A * NormedSpace.exp B), add_assoc]
  -- 右辺は Step 5・Step 6・Step 7 より `0` に収束する
  have hlim := (h6.add h5).add h7
  rw [add_zero, add_zero] at hlim
  -- 左辺は `N` によらない非負定数なので `0`
  have hzero : ‖NormedSpace.exp A * NormedSpace.exp B - NormedSpace.exp (A + B)‖ = 0 :=
    le_antisymm (ge_of_tendsto' hlim h8) (norm_nonneg _)
  -- `matrix_norm_triangle_inequality` (1)（`‖X‖ = 0 ⟺ X = O`）
  exact sub_eq_zero.mp ((matrix_norm_nonneg_and_eq_zero_iff _).2.mp hzero)

end Frobenius

private theorem scalar_exp_add_of_exp_product_of_comm (a b : 𝕂) (hab : a * b = b * a) :
    NormedSpace.exp (a + b) = NormedSpace.exp a * NormedSpace.exp b := by
  -- `diag(a) diag(b) = diag(b) diag(a)`（成分の積の可換律）
  have hcomm : Matrix.diagonal (fun _ : Fin 1 => a) * Matrix.diagonal (fun _ : Fin 1 => b)
      = Matrix.diagonal (fun _ : Fin 1 => b) * Matrix.diagonal (fun _ : Fin 1 => a) := by
    rw [Matrix.diagonal_mul_diagonal, Matrix.diagonal_mul_diagonal]
    congr 1
    funext _
    exact hab
  -- `exp(diag(a)) exp(diag(b)) = exp(diag(a) + diag(b))`（`theorem_exp_product` の `n = 1`）
  have h := matrix_exp_product _ _ hcomm
  -- 対角行列の `exp`・積・和は成分ごとに読める
  rw [Matrix.diagonal_add, Matrix.exp_diagonal, Matrix.exp_diagonal, Matrix.exp_diagonal,
    Matrix.diagonal_mul_diagonal] at h
  have h00 := congrFun (congrFun h 0) 0
  simp only [Matrix.diagonal_apply_eq, Pi.coe_exp] at h00
  exact h00.symm

/-- `theorem_exp_product` の `n = 1`: `Mat(1, K)` の対角行列 `diag(a)`・`diag(b)` に当てて `(1,1)` 成分を読む。 -/
theorem scalar_exp_add_of_exp_product (a b : 𝕂) :
    NormedSpace.exp (a + b) = NormedSpace.exp a * NormedSpace.exp b :=
  scalar_exp_add_of_exp_product_of_comm a b (mul_comm a b)

/-- **人手 `theorem_exp_product` の `n = 1`、`K = ℝ`**: `exp(a+b) = exp(a)exp(b)`（`a, b ∈ ℝ`）。 -/
theorem real_exp_add_of_exp_product (a b : ℝ) : Real.exp (a + b) = Real.exp a * Real.exp b := by
  rw [Real.exp_eq_exp_ℝ]
  exact scalar_exp_add_of_exp_product a b

/-- **人手 `theorem_exp_product` の `n = 1`、`K = ℂ`**: `exp(a+b) = exp(a)exp(b)`（`a, b ∈ ℂ`）。 -/
theorem complex_exp_add_of_exp_product (a b : ℂ) : Complex.exp (a + b) = Complex.exp a * Complex.exp b := by
  rw [Complex.exp_eq_exp_ℂ]
  exact scalar_exp_add_of_exp_product_of_comm a b ((complex_numbers_form_a_field.2.1.1) a b).symm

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
