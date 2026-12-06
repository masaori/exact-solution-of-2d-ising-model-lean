/-
# 可換な行列は exp とも可換 `A exp(B) = exp(B) A`（**具体版**）

対応する人手証明のラベル: `commuting_matrix_commutes_with_exp`
（`structured-latex/content/003_exp_linear_map.ts` の `exp_linear_map_claim_commuting_matrix_commutes_with_exp`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| 準備: 部分和 `S_N → E := exp(B)`（`def_exp` (1)・`matrix_exp_series_converges` (1)） | `hE` |
| Step 1: `AB^p = B^pA` | `matrix_mul_pow_comm_of_mul_comm`（`TheoremExpProduct.lean` の Step 1 と同じ補題） |
| Step 2: `AS_N = S_NA`（各項 `A(c_pB^p) = (c_pB^p)A` を足し上げる） | `hterm` |
| Step 3: `AS_N → AE` | `h3` |
| Step 4: `S_NA → EA` と極限の一意性 | `h4` と `HasSum.unique` |

- 級数の収束（`matrix_exp_series_converges`）は本文に Lean の具体版が無いので、mathlib の
  `NormedSpace.exp_series_hasSum_exp'` で受ける。ノルムは本文の `def_matrix_norm` と同じ Frobenius ノルムである。
- Lean の級数の和（`HasSum`）は部分和の極限なので、Step 2 の部分和の等式は各項の等式から従い、
  Step 3・Step 4 の極限の段は、収束する級数に左右から同じ行列を掛けても収束すること（`HasSum.mul_left`・`HasSum.mul_right`）で受ける。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct

namespace Ising2D

open Matrix
open scoped Nat

variable {m : Type*} [Fintype m] [DecidableEq m]

/-- **人手 `commuting_matrix_commutes_with_exp`**: `AB = BA` なら `A exp(B) = exp(B) A`。 -/
theorem matrix_mul_exp_comm_of_mul_comm (A B : Matrix m m ℂ) (h : A * B = B * A) :
    A * NormedSpace.exp B = NormedSpace.exp B * A := by
  -- 収束は `def_matrix_norm` の行列ノルム（Frobenius ノルム）で述べる
  letI : NormedRing (Matrix m m ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix m m ℂ) := Matrix.frobeniusNormedAlgebra
  -- 準備: 部分和 `S_N` は `E = exp(B)` に収束する（`def_exp` (1)・`matrix_exp_series_converges` (1)）
  have hE : HasSum (fun p => ((p ! : ℂ)⁻¹) • B ^ p) (NormedSpace.exp B) :=
    NormedSpace.exp_series_hasSum_exp' (𝕂 := ℂ) B
  -- Step 2: 各項 `A(c_pB^p) = (c_pB^p)A`（Step 1 と、スカラー倍を積の外へ出すこと）
  have hterm : ∀ p : ℕ, A * (((p ! : ℂ)⁻¹) • B ^ p) = (((p ! : ℂ)⁻¹) • B ^ p) * A := fun p => by
    rw [Matrix.mul_smul, matrix_mul_pow_comm_of_mul_comm A B h p, Matrix.smul_mul]
  -- Step 3: `AS_N → AE`
  have h3 : HasSum (fun p => A * (((p ! : ℂ)⁻¹) • B ^ p)) (A * NormedSpace.exp B) :=
    hE.mul_left A
  -- Step 4: `S_NA → EA`
  have h4 : HasSum (fun p => (((p ! : ℂ)⁻¹) • B ^ p) * A) (NormedSpace.exp B * A) :=
    hE.mul_right A
  -- Step 2 より二つの級数は同じ列で、極限は一意である
  exact h3.unique ((funext hterm) ▸ h4)

end Ising2D
