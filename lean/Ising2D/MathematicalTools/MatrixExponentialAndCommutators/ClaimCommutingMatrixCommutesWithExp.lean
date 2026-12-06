/-
# 可換な行列は exp とも可換（具体版）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_claim_commuting_matrix_commutes_with_exp`、ラベル **`commuting_matrix_commutes_with_exp`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `S_N := ∑_{p=0}^{N}(1/p!)_ℂB^p`、`S_0 = c_0B^0`、`S_{N+1} = S_N + c_{N+1}B^{N+1}` | `matrixExpPartialSum`（`Finset.sum_range_one`・`Finset.sum_range_succ`） |
| 準備の `S_N → E := exp(B)`（`def_exp` (1) と `matrix_exp_series_converges` (1)） | `matrix_exp_series_converges` の (1) |
| Step 1 `AB^p = B^pA`（`p = 0` の 4 行、`p + 1` の 7 行） | `commuting_matrix_commutes_with_pow` |
| Step 2 `AS_N = S_NA`（`N = 0` の 5 行、`N + 1` の 8 行） | `commuting_matrix_commutes_with_exp_partial_sum` |
| Step 3 `AS_N → AE`（`AS_N − AE = A(S_N − E)` と `‖A(S_N − E)‖ ≤ ‖A‖‖S_N − E‖`） | `commuting_matrix_commutes_with_exp` の Step 3 |
| Step 4 `S_NA → EA`（`matrix_multiplication_continuity`）と極限の一意性 | `commuting_matrix_commutes_with_exp` の Step 4 と結論 |

- 行列は `TensorPow M`（添字 `Conf M`）で述べ、人手の `n` は `2^M` に限る。使う側（`ε` と `V_1`・`V_2`・`V_1^{(+)}`・
  `(V_1^{(+)})^{1/2}`・`W` の可換性、`tr(εV^{(+)})` の Step 2）が `TensorPow M` の行列だからである。
- 係数 `(1/p!)_ℂ` は `((p! : ℂ))⁻¹`。冪 `B^0 := I`・`B^{p+1} := B^pB` は `tensorPow_pow_zero_and_succ`、
  `mat_mult_associative`・単位行列・スカラー倍の出し入れ・分配律は `TensorPow M` での具体版
  （`mat_mult_associative_tensorPow` など）を引く。
- Step 3 の評価は人手の `η` の議論を、実数列 `‖A‖‖S_N − E‖ → 0` で上から抑える形（`squeeze_zero`）で書く。
  Step 4 の `matrix_multiplication_continuity`（`A_N → S_N`、`A → E`、`B → A`）の具体版は `Mat(n, ℂ)`（添字 `Fin n`）の
  `matrix_mul_right_tendsto` で、`TensorPow M` の場合は置いていないので、人手のその主張の 3 行の鎖
  `‖S_NA − EA‖ = ‖(S_N − E)A‖ ≤ ‖S_N − E‖‖A‖ → 0` を同じ形で書く。
  ノルムは `def_matrix_norm` の行列のノルム（Lean の Frobenius ノルム）、極限の一意性（`matrix_norm_triangle_inequality` (4)）は
  `tendsto_nhds_unique` である。

必要十分版は置かない。Step 1・2 は結合律・分配律・スカラー倍の出し入れだけの帰納法、Step 3・4 は劣乗法的なノルムでの
積の連続性で、`Mat(2^M, ℂ)` から取り払える構造を外しても証明の手順は変わらず、新しい情報を与えない。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum

namespace Ising2D

open Filter Topology

variable {M : ℕ}

/-- 人手 `commuting_matrix_commutes_with_exp` の Step 1: `AB = BA` ならすべての `p` で `AB^p = B^pA`。 -/
theorem commuting_matrix_commutes_with_pow {A B : TensorPow M} (h : A * B = B * A) :
    ∀ p : ℕ, A * B ^ p = B ^ p * A
  | 0 =>
    calc A * B ^ 0
        = A * 1 := by rw [(tensorPow_pow_zero_and_succ B).1]          -- `def_exp` (1) の `B^0 := I`
      _ = A := mul_identity_matrix_tensorPow A                       -- `identity_matrix_is_right_unit_of_mat_mult`
      _ = 1 * A := (identity_matrix_mul_tensorPow A).symm            -- `identity_matrix_is_left_unit_of_mat_mult`
      _ = B ^ 0 * A := by rw [(tensorPow_pow_zero_and_succ B).1]      -- `def_exp` (1) の `B^0 := I`
  | p + 1 =>
    calc A * B ^ (p + 1)
        = A * (B ^ p * B) := by rw [(tensorPow_pow_zero_and_succ B).2 p]  -- `B^{p+1} := B^pB`
      _ = (A * B ^ p) * B := (mat_mult_associative_tensorPow _ _ _).symm  -- `mat_mult_associative`
      _ = (B ^ p * A) * B := by rw [commuting_matrix_commutes_with_pow h p]  -- 帰納法の仮定
      _ = B ^ p * (A * B) := mat_mult_associative_tensorPow _ _ _    -- `mat_mult_associative`
      _ = B ^ p * (B * A) := by rw [h]                               -- 仮定 `AB = BA`
      _ = (B ^ p * B) * A := (mat_mult_associative_tensorPow _ _ _).symm  -- `mat_mult_associative`
      _ = B ^ (p + 1) * A := by rw [(tensorPow_pow_zero_and_succ B).2 p]  -- `B^{p+1} := B^pB`

/-- 人手 `commuting_matrix_commutes_with_exp` の Step 2: `AB = BA` ならすべての `N` で `AS_N = S_NA`。 -/
theorem commuting_matrix_commutes_with_exp_partial_sum {A B : TensorPow M} (h : A * B = B * A) :
    ∀ N : ℕ, A * matrixExpPartialSum B N = matrixExpPartialSum B N * A
  | 0 => by
    have hS0 : matrixExpPartialSum B 0 = ((Nat.factorial 0 : ℂ))⁻¹ • B ^ 0 := by
      rw [matrixExpPartialSum, Finset.sum_range_one]                -- 準備の `S_0 = c_0B^0`
    calc A * matrixExpPartialSum B 0
        = A * (((Nat.factorial 0 : ℂ))⁻¹ • B ^ 0) := by rw [hS0]
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (A * B ^ 0) := mul_smul_matrix_tensorPow _ _ _
                                                                      -- `scalar_multiple_factors_out_of_right_factor`
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (B ^ 0 * A) := by rw [commuting_matrix_commutes_with_pow h 0]  -- Step 1 の `p = 0`
      _ = (((Nat.factorial 0 : ℂ))⁻¹ • B ^ 0) * A := (smul_mul_matrix_tensorPow _ _ _).symm
                                                                      -- `scalar_multiple_factors_out_of_left_factor`
      _ = matrixExpPartialSum B 0 * A := by rw [hS0]
  | N + 1 => by
    have hS : matrixExpPartialSum B (N + 1)
        = matrixExpPartialSum B N + ((Nat.factorial (N + 1) : ℂ))⁻¹ • B ^ (N + 1) := by
      rw [matrixExpPartialSum, Finset.sum_range_succ]; rfl         -- 準備の `S_{N+1} = S_N + c_{N+1}B^{N+1}`
    set c : ℂ := ((Nat.factorial (N + 1) : ℂ))⁻¹
    calc A * matrixExpPartialSum B (N + 1)
        = A * (matrixExpPartialSum B N + c • B ^ (N + 1)) := by rw [hS]
      _ = A * matrixExpPartialSum B N + A * (c • B ^ (N + 1)) := mul_add_matrix_tensorPow _ _ _
                                                                      -- `mat_mult_distributes_over_sum_in_right_factor`
      _ = matrixExpPartialSum B N * A + A * (c • B ^ (N + 1)) := by
          rw [commuting_matrix_commutes_with_exp_partial_sum h N]   -- 帰納法の仮定
      _ = matrixExpPartialSum B N * A + c • (A * B ^ (N + 1)) := by
          rw [mul_smul_matrix_tensorPow]                            -- `scalar_multiple_factors_out_of_right_factor`
      _ = matrixExpPartialSum B N * A + c • (B ^ (N + 1) * A) := by
          rw [commuting_matrix_commutes_with_pow h (N + 1)]         -- Step 1 の `p = N + 1`
      _ = matrixExpPartialSum B N * A + (c • B ^ (N + 1)) * A := by
          rw [smul_mul_matrix_tensorPow]                            -- `scalar_multiple_factors_out_of_left_factor`
      _ = (matrixExpPartialSum B N + c • B ^ (N + 1)) * A := (add_mul_matrix_tensorPow _ _ _).symm
                                                                      -- `mat_mult_distributes_over_sum_in_left_factor`
      _ = matrixExpPartialSum B (N + 1) * A := by rw [hS]

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- **`commuting_matrix_commutes_with_exp`**: `A, B ∈ Mat(2^M, ℂ)` が `AB = BA` を満たすなら `A exp(B) = exp(B) A`。 -/
theorem commuting_matrix_commutes_with_exp {A B : TensorPow M} (h : Commute A B) :
    Commute A (matExp B) := by
  -- 準備: `S_N → E`（`def_exp` (1) と `matrix_exp_series_converges` (1)）
  have hSE : Tendsto (matrixExpPartialSum B) atTop (𝓝 (matExp B)) := (matrix_exp_series_converges B).1
  have hSE0 : Tendsto (fun N => ‖matrixExpPartialSum B N - matExp B‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.mp hSE                      -- `def_matrix_norm` の収束
  -- Step 3: `AS_N → AE`
  have hL : Tendsto (fun N => A * matrixExpPartialSum B N) atTop (𝓝 (A * matExp B)) := by
    refine tendsto_iff_norm_sub_tendsto_zero.mpr ?_
    have hle : ∀ N, ‖A * matrixExpPartialSum B N - A * matExp B‖ ≤ ‖A‖ * ‖matrixExpPartialSum B N - matExp B‖ :=
      fun N =>
        calc ‖A * matrixExpPartialSum B N - A * matExp B‖
            = ‖A * (matrixExpPartialSum B N - matExp B)‖ := by rw [Matrix.mul_sub]  -- `AS_N − AE = A(S_N − E)` の鎖
          _ ≤ ‖A‖ * ‖matrixExpPartialSum B N - matExp B‖ := Matrix.frobenius_norm_mul _ _
                                                                      -- `matrix_norm_submultiplicativity`
    have h0 : Tendsto (fun N => ‖A‖ * ‖matrixExpPartialSum B N - matExp B‖) atTop (𝓝 0) := by
      simpa using hSE0.const_mul ‖A‖
    exact squeeze_zero (fun _ => norm_nonneg _) hle h0
  -- Step 4: `S_NA → EA`（`matrix_multiplication_continuity` の 3 行の鎖を `A_N → S_N`、`A → E`、`B → A` で）
  have hR : Tendsto (fun N => matrixExpPartialSum B N * A) atTop (𝓝 (matExp B * A)) := by
    refine tendsto_iff_norm_sub_tendsto_zero.mpr ?_
    have hle : ∀ N, ‖matrixExpPartialSum B N * A - matExp B * A‖ ≤ ‖matrixExpPartialSum B N - matExp B‖ * ‖A‖ :=
      fun N =>
        calc ‖matrixExpPartialSum B N * A - matExp B * A‖
            = ‖(matrixExpPartialSum B N - matExp B) * A‖ := by rw [Matrix.sub_mul]
          _ ≤ ‖matrixExpPartialSum B N - matExp B‖ * ‖A‖ := Matrix.frobenius_norm_mul _ _
                                                                      -- `matrix_norm_submultiplicativity`
    have h0 : Tendsto (fun N => ‖matrixExpPartialSum B N - matExp B‖ * ‖A‖) atTop (𝓝 0) := by
      simpa using hSE0.mul_const ‖A‖
    exact squeeze_zero (fun _ => norm_nonneg _) hle h0
  -- 結論: `C_N := AS_N` は Step 3 より `AE` に、Step 2 より `C_N = S_NA` なので `EA` にも収束する
  have hR' : Tendsto (fun N => A * matrixExpPartialSum B N) atTop (𝓝 (matExp B * A)) := by
    simpa only [commuting_matrix_commutes_with_exp_partial_sum h.eq] using hR
  exact tendsto_nhds_unique hL hR'                                -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）

end Frobenius

end Ising2D
