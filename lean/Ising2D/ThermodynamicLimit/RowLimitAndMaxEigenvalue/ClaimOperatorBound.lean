/-
# `‖W_ℝx‖ ≤ c(M)‖x‖`（具体版）

正本: `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`
（`maxeig_007_claim_operator_bound`、ラベル **`rayleigh_bounds_operator_norm`**）

必要十分版: `Ising2D.NecSuf.IsPsdPair.rayleigh_bounds_operator_norm`
（`Ising2D/NecSuf/RayleighMoments.lean`）

具体版 `rayleigh_bounds_operator_norm`・`rayleigh_bounds_operator_norm_pow` は、人手証明の鎖を同じ順に書いた証明である。
人手の `W_ℝ`（`def_W_real`）は、ここでは仮定 `RealMatrixIsSymmetric hn W`（人手 `W_real_is_symmetric`）と半正定値性 `hpsd`
（人手 `W_real_is_positive_semidefinite`）と `c(M_col) > 0`（人手 `def_rayleigh_sup`）を持つ実行列 `W : Matrix n n ℝ` で表す。
本文の `W_ℝ` に当てたものは `PhysicalPartitionFunctionSandwich.lean` の `rayleigh_bounds_operator_norm_pow_physical` である。

人手の主張の冒頭の `d := 2_ℤ^{M_col}`（行列の大きさ・ベクトルの次元・有限和の上端）は、ここでは任意の有限型の添字 `n` で受ける。
`d ∈ ℤ_{≥1}`（`def_real_bilinear_value`・`def_rayleigh_sup` の前提）は `hn : 1 ≤ Fintype.card n` で受け、`x^⊤W_ℝy` は前提つきの
`realBilinearValue hn x W y`、`c(M_col)` は `rayleighSup hn W` と書く。
具体的な `W` に当てるときの添字は `Conf M` で、`d = 2_ℤ^M` に当たるのは `ℕ` の等式 `card_conf_nat`、`d ∈ ℤ_{≥1}` は人手 `power_of_two_in_integers_is_at_least_one` である。

人手の行と Lean の対応:

| 人手の段 | Lean |
| --- | --- |
| `W_real_is_positive_semidefinite`（`u ≠ 0` は `W_real_is_positive_definite`、`u = 0` は 5 行の鎖） | `PhysicalPartitionFunctionSandwich.lean` の `W_real_is_positive_semidefinite` |
| 一つ目の鎖 6 行 `‖W_ℝx‖^2 = … = y^⊤W_ℝx` | `vecNorm_mulVec_sq_eq_bilinear` |
| 二つ目の鎖 6 行 `‖W_ℝx‖^4 ≤ … = c^2‖x‖^2‖W_ℝx‖^2` | `rayleigh_bounds_operator_norm` の `h4` |
| 場合分けと割り算・平方の 3 行 | `rayleigh_bounds_operator_norm` の後半 |
| `k = 0` の 3 行、帰納法の 5 行 | `rayleigh_bounds_operator_norm_pow` |

人手の行列とベクトルの積 `def_real_matrix_vector_product` は Lean の `*ᵥ`（成分は `dotProduct` で、人手の式と `rfl`）である。
人手の `x^⊤W_ℝx ≤ c‖x‖^2`（`def_rayleigh_sup`）は `quad_le_rayleighSup_mul`（`‖x‖^2` を `vecNormSq` で書く）を `vecNorm_sq` で読み替えて引く。
具体版が必要十分版の特殊化として得られることの記録は、導出のファイル `ClaimOperatorBoundFromNecSuf.lean` に置く。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.DefinitionRayleighSup
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealMatrixVectorProductAssociativityAndIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimProductOfRealPowersIsPowerOfProduct

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n] [Nonempty n]

/-- **人手 `rayleigh_bounds_operator_norm` の一つ目の鎖 6 行**: `y := W_ℝx` について `‖W_ℝx‖^2 = y^⊤W_ℝx`。 -/
theorem vecNorm_mulVec_sq_eq_bilinear (hn : 1 ≤ Fintype.card n) (W : Matrix n n ℝ) (x : n → ℝ) :
    vecNorm (W *ᵥ x) ^ 2 = realBilinearValue hn (W *ᵥ x) W x := by
  set y := W *ᵥ x with hy                                                     -- 置き方 `y := W_ℝx`（成分 `y_k = Σ_l (W_ℝ)_kl x_l`、`def_real_matrix_vector_product`）
  calc vecNorm (W *ᵥ x) ^ 2
      = vecNorm y ^ 2 := rfl                                                  -- 1 行目: `y := W_ℝx`
    _ = ∑ k, y k ^ 2 := by rw [vecNorm_sq, vecNormSq_eq_sum]                  -- 2 行目: `def_matrix_norm` と `(√a)^2 = a`
                                                                              -- （Lean の `vecNormSq` は `Σ y_k^2` で、人手の `|y_k|^2` の `|·|` は現れない）
    _ = ∑ k, y k * y k := by simp only [square_of_real_number_is_product]                                   -- 3 行目: `y_k ∈ ℝ` なので `|y_k|^2 = y_ky_k`
    _ = ∑ k, y k * ∑ l, W k l * x l := by rw [hy]; rfl                        -- 4 行目: `y = W_ℝx` の成分（`def_real_matrix_vector_product`）
    _ = ∑ k, ∑ l, y k * W k l * x l := by
        simp only [← finite_sum_of_real_scalar_multiples_fintype, mul_assoc]  -- 5 行目: 分配律と乗法の結合律
    _ = realBilinearValue hn y W x := (realBilinearValue_apply hn y x W).symm  -- 6 行目: `def_real_bilinear_value`（`x → y`、`y → x`）

/-- **`‖W_ℝx‖ ≤ c(M)‖x‖`**（人手証明 `rayleigh_bounds_operator_norm` の前半。鎖を人手と同じ順に書いた具体版）。 -/
theorem rayleigh_bounds_operator_norm {W : Matrix n n ℝ}
    {hn : 1 ≤ Fintype.card n} (hW : RealMatrixIsSymmetric hn W)
    (hpsd : ∀ u : n → ℝ, 0 ≤ realBilinearValue hn u W u) (hc : 0 < rayleighSup hn W) (x : n → ℝ) :
    vecNorm (W *ᵥ x) ≤ rayleighSup hn W * vecNorm x := by
  set c := rayleighSup hn W with hcdef                                           -- `c := c(M_col) ∈ ℝ_{>0}`（`def_rayleigh_sup`。仮定 `hc`）
  set y := W *ᵥ x with hy                                                     -- `y := W_ℝx`
  have hRx : realBilinearValue hn x W x ≤ c * vecNorm x ^ 2 := by
    rw [vecNorm_sq]; exact quad_le_rayleighSup_mul x                          -- `def_rayleigh_sup` の `x^⊤W_ℝx ≤ c‖x‖^2`
  have hRy : realBilinearValue hn y W y ≤ c * vecNorm y ^ 2 := by
    rw [vecNorm_sq]; exact quad_le_rayleighSup_mul y                          -- 同じ評価（`x → y`）
  have h4 : vecNorm y ^ 4 ≤ c ^ 2 * vecNorm x ^ 2 * vecNorm y ^ 2 :=
    calc vecNorm y ^ 4
        = (vecNorm y ^ 2) ^ 2 := by rw [← pow_mul]                            -- 1 行目: 冪の指数法則
      _ = (realBilinearValue hn y W x) ^ 2 := by rw [vecNorm_mulVec_sq_eq_bilinear hn]          -- 2 行目: 一つ目の鎖
      _ ≤ (realBilinearValue hn x W x) * (realBilinearValue hn y W y) := psd_cauchy_schwarz hW hpsd x y     -- 3 行目: `psd_cauchy_schwarz`（`P → W_ℝ`）
      _ ≤ (c * vecNorm x ^ 2) * (realBilinearValue hn y W y) :=
          mul_le_mul_of_nonneg_right hRx (hpsd y)                             -- 4 行目: `x^⊤W_ℝx ≤ c‖x‖^2` と `0 ≤ y^⊤W_ℝy`
      _ ≤ (c * vecNorm x ^ 2) * (c * vecNorm y ^ 2) :=
          mul_le_mul_of_nonneg_left hRy
            (mul_nonneg hc.le (sq_nonneg _))                                  -- 5 行目: `y^⊤W_ℝy ≤ c‖y‖^2` と `0 ≤ c‖x‖^2`
      _ = c ^ 2 * vecNorm x ^ 2 * vecNorm y ^ 2 := by ring                    -- 6 行目: `ℝ` の乗法の可換律・結合律
  rcases eq_or_lt_of_le (vecNorm_nonneg y) with h0 | hpos
  · rw [← h0]                                                                 -- `‖W_ℝx‖ = 0` の側: 左辺 0、右辺 `c‖x‖ ≥ 0`
    exact mul_nonneg hc.le (vecNorm_nonneg x)
  · have hpos2 : 0 < vecNorm y ^ 2 := pow_pos hpos 2
    have h2 : vecNorm y ^ 2 ≤ c ^ 2 * vecNorm x ^ 2 := by
      have h4' : vecNorm y ^ 2 * vecNorm y ^ 2 ≤ (c ^ 2 * vecNorm x ^ 2) * vecNorm y ^ 2 := by
        rw [← pow_add]; exact h4
      exact le_of_mul_le_mul_right h4' hpos2                                  -- 両辺を `‖W_ℝx‖^2 > 0` で割る
    have h3 : vecNorm y ^ 2 ≤ (c * vecNorm x) ^ 2 := by
      rw [← product_of_real_powers_is_power_of_product 2 c (vecNorm x)]
      exact h2                                                                -- `product_of_real_powers_is_power_of_product`（`m → 2`）
    exact nonnegative_real_order_from_squares (vecNorm_nonneg y)
      (mul_nonneg hc.le (vecNorm_nonneg x)) h3                                -- `nonnegative_real_order_from_squares`（`u → ‖W_ℝx‖`、`v → c‖x‖`）

/-- **`‖(W_ℝ)^k x‖ ≤ c(M)^k ‖x‖`**（人手証明の帰納法の部分。`k = 0` の 3 行と帰納法の 5 行）。 -/
theorem rayleigh_bounds_operator_norm_pow {W : Matrix n n ℝ}
    {hn : 1 ≤ Fintype.card n} (hW : RealMatrixIsSymmetric hn W)
    (hpsd : ∀ u : n → ℝ, 0 ≤ realBilinearValue hn u W u) (hc : 0 < rayleighSup hn W) (k : ℕ) (x : n → ℝ) :
    vecNorm (W ^ k *ᵥ x) ≤ rayleighSup hn W ^ k * vecNorm x := by
  induction k generalizing x with
  | zero =>
      exact le_of_eq <|
        calc vecNorm (W ^ 0 *ᵥ x)
            = vecNorm ((1 : Matrix n n ℝ) *ᵥ x) := by rw [pow_zero]           -- 1 行目: `def_matrix_power` の `A^0 := I`（`def_real_identity_matrix`）
          _ = vecNorm x := by
              rw [real_identity_matrix_is_left_unit_of_real_matrix_vector_product x]
                                                                              -- 2 行目: `real_identity_matrix_is_left_unit_of_real_matrix_vector_product`
          _ = rayleighSup hn W ^ 0 * vecNorm x := by rw [pow_zero, one_mul]      -- 3 行目: `c^0 = 1`
  | succ k ih =>
      calc vecNorm (W ^ (k + 1) *ᵥ x)
          = vecNorm ((W ^ k * W) *ᵥ x) := by rw [pow_succ]                    -- 1 行目: `def_matrix_power` の `A^{m+1} := A^mA`（積は `def_real_matrix_product`）
        _ = vecNorm (W ^ k *ᵥ (W *ᵥ x)) := by
            rw [real_matrix_vector_product_is_associative (W ^ k) W x]       -- 2 行目: `real_matrix_vector_product_is_associative`（`P → (W_ℝ)^k`, `Q → W_ℝ`）
        _ ≤ rayleighSup hn W ^ k * vecNorm (W *ᵥ x) := ih (W *ᵥ x)               -- 3 行目: 帰納法の仮定を `W_ℝx` に適用
        _ ≤ rayleighSup hn W ^ k * (rayleighSup hn W * vecNorm x) :=
            mul_le_mul_of_nonneg_left (rayleigh_bounds_operator_norm hW hpsd hc x)
              (pow_nonneg hc.le k)                                            -- 4 行目: `‖W_ℝx‖ ≤ c‖x‖` と `c^k ≥ 0`
        _ = rayleighSup hn W ^ (k + 1) * vecNorm x := by ring                    -- 5 行目: 冪の指数法則と乗法の結合律

end Ising2D
