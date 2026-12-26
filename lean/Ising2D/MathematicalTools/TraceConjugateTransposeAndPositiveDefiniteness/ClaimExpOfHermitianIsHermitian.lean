/-
# エルミート行列の exp はエルミート（**具体版**）

対応する人手証明のラベル: `exp_of_hermitian_is_hermitian`
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_claim_exp_of_hermitian_is_hermitian`）。

**必要十分版**: `Ising2D/NecSuf/SeriesOfHermitianIsHermitian.lean`。具体版をその特殊化として導くのは
`ClaimExpOfHermitianIsHermitianFromNecSuf.lean`。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 冒頭の `I^* = I`（`identity_matrix_is_positive_definite` より `I` は正定値なのでエルミート） | `identity_matrix_is_positive_definite_tensorPow` の第 1 成分（`ClaimIdentityMatrixIsPositiveDefinite.lean`） |
| 準備 `SS^m = S^mS` の `m = 0` の 4 行と `m → m+1` の 4 行 | `tensorPow_mul_pow_comm`（`ClaimExpOfSymmetricIsSymmetric.lean`、同じ 8 行） |
| 準備 `(S^m)^* = S^m` の `m = 0` の 3 行と `m → m+1` の 6 行（`star_preserves_norm_and_limits` (1) の第 1 式） | `tensorPow_pow_conjTranspose_of_conjTranspose_eq` の 2 つの `calc` |
| 部分和 `E_N := Σ_{m=0}^{N}(1/m!)S^m` と成分の式 `(E_N)_{kl} = Σ_{m=0}^{N}(1/m!)_ℂ(S^m)_{kl}` | `expPartialSum`、`expPartialSum_apply`（`ClaimExpOfSymmetricIsSymmetric.lean`） |
| `((E_N)^*)_{kl}` の 8 行と「すべての `N` で `E_N^* = E_N`」 | `expPartialSum_conjTranspose_apply` の `calc` の 8 段、`expPartialSum_conjTranspose` |
| `def_exp` (1) の `E_N → exp(S)`、`star_preserves_norm_and_limits` (3) の `E_N^* → exp(S)^*`、`E_N^* = E_N` による書き換え、`matrix_norm_triangle_inequality` (4)（極限の一意性） | `matExp_conjTranspose_of_conjTranspose_eq` の `hE`・`hT`・書き換え・`matrix_limit_unique` |

* 行列は `TensorPow M`（添字 `Conf M`）で述べる。使う側（`exp_hermitian_is_positive_definite`・`W_is_real_symmetric_positive_definite` の Step 2）が
  `TensorPow M` の `matExp` だからである。人手の `n` は `2^{M_col}` にあたる。添字が `Conf M` なので、
  `star_preserves_norm_and_limits` (1) の第 1 式は `TensorPow M` の具体版 `conjTranspose_mul_tensorPow`
  （`ClaimTensorPowStarOfProductAndLinearCombination.lean`）を、(3) は `TensorPow M` の具体版
  `conjTranspose_tendsto_tensorPow`（`ClaimTensorPowStarPreservesNormAndLimits.lean`）を引く。
* 冒頭の `I^* = I` は、人手が `identity_matrix_is_positive_definite`（`I` は正定値なのでエルミート）を引いているので、その `TensorPow M` の
  具体版 `identity_matrix_is_positive_definite_tensorPow`（`ClaimIdentityMatrixIsPositiveDefinite.lean`）の第 1 成分を引く。
* このファイルの `identity_conjTranspose_tensorPow`（`I^* = I` の成分の 5 段）と `star_identity_entry_tensorPow` は、
  `check_number_operator_is_hermitian` の `Z_j^*` の鎖の空の積 `I`（`ClaimPositiveDefinite.lean` の `jwPrefix_conjTranspose`）などが使う。
* `def_matrix_power` の冪 `A^0 := I`・`A^{m+1} := A^mA` は、`TensorPow M` での一致の補題 `tensorPow_pow_zero_and_succ`
  （`DefinitionMatrixOperationsOverMultiIndices.lean`）の二つの式で引く。
* 部分和の係数 `(1/m!)_ℂ`（実数 `1/m!` の包含）は Lean では `((m! : ℂ))⁻¹` と書いてある（`expPartialSum`）。8 行のうち 5 行目の
  `complex_conjugate_of_real_inclusion` は、Lean の書き方の係数を人手の書き方 `((m! : ℝ)⁻¹)_ℂ` へ読み替えてから当てる
  （`star_inv_factorial`。読み替えは Lean の `⁻¹` の成分による `complex_ofReal_inv_components`（`DefinitionComplexInverse.lean`）と mathlib の `Complex.ofReal_natCast` で、人手の行ではない）。
* 複素共役の性質 `complex_conjugate_of_sum`・`complex_conjugate_of_product` は、和の具体版を添字 `0, …, N`（`Finset.range (N + 1)`）へ
  読み替えた `complex_conjugate_star_sum_range`（`N → N + 1`。`MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimComplexConjugateOfSumProductDifferenceStarForm.lean`）と、積の具体版 `complex_conjugate_of_product_eq`（`MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimComplexConjugateOfSumProductDifference.lean`）を引く。
* `def_exp` (1) の「部分和 `Σ_{m=0}^{N}` が `exp(S)` へ収束する」は、`def_exp` の具体版 `matrix_exp_eq_limit_of_partial_sums` で引く。ノルムは mathlib の Frobenius ノルムで、
  `def_matrix_norm` の行列ノルムと値が一致する。極限の段で `ℝ` へ脱出する（人手の主張に書いてある）。
* 極限の一意性（人手 `matrix_norm_triangle_inequality` (4)）は、具体版 `matrix_limit_unique` を引く。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifferenceStarForm
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimExpOfSymmetricIsSymmetric
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimIdentityMatrixIsPositiveDefinite
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowStarPreservesNormAndLimits
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowStarOfProductAndLinearCombination
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealSymmetricMatrixIsHermitian
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionConjugateTransposeAndHermitian
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionFactorial

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

variable {M : ℕ}

/-- 人手 `identity_matrix_is_positive_definite` のエルミート性の 3 行目:
`δ_{lk}` は `1_ℂ` か `0_ℂ` なので `\overline{δ_{lk}} = δ_{lk}`（`complex_conjugate_of_real_inclusion`）。 -/
theorem star_identity_entry_tensorPow (l k : Conf M) :
    star (if l = k then (1 : ℂ) else 0) = if l = k then (1 : ℂ) else 0 := by
  by_cases h : l = k
  · rw [if_pos h]                                                                -- `δ_{lk} = 1_ℂ`
    calc star (1 : ℂ)
        = star ((1 : ℝ) : ℂ) := rfl                                              -- `1_ℂ = (1)_ℂ`
      _ = ((1 : ℝ) : ℂ) := complex_conjugate_of_real_inclusion 1                 -- `complex_conjugate_of_real_inclusion`
      _ = 1 := rfl
  · rw [if_neg h]                                                                -- `δ_{lk} = 0_ℂ`
    calc star (0 : ℂ)
        = star ((0 : ℝ) : ℂ) := rfl                                              -- `0_ℂ = (0)_ℂ`
      _ = ((0 : ℝ) : ℂ) := complex_conjugate_of_real_inclusion 0                 -- `complex_conjugate_of_real_inclusion`
      _ = 0 := rfl

/-- 人手 冒頭の `I^* = I`（`identity_matrix_is_positive_definite` のエルミート性の成分の 5 行）。 -/
theorem identity_conjTranspose_tensorPow : (1 : TensorPow M)ᴴ = 1 :=
  Matrix.ext fun k l =>
    calc (1 : TensorPow M)ᴴ k l
        = star ((1 : TensorPow M) l k) := matrix_conf_conjTranspose_apply _ k l   -- `def_hermitian_positive_definite`
      _ = star (if l = k then (1 : ℂ) else 0) := by rw [Matrix.one_apply]       -- `def_identity_matrix`（`i → l`, `j → k`）
      _ = if l = k then (1 : ℂ) else 0 := star_identity_entry_tensorPow l k      -- `\overline{δ_{lk}} = δ_{lk}`
      _ = if k = l then (1 : ℂ) else 0 := by simp only [eq_comm]                -- `δ_{lk} = δ_{kl}`（`l = k ⟺ k = l`）
      _ = (1 : TensorPow M) k l := Matrix.one_apply.symm                         -- `def_identity_matrix`（`i → k`, `j → l`）

/-- 人手 準備: `S^* = S` なら、すべての `m` について `(S^m)^* = S^m`（`m` についての帰納法）。 -/
theorem tensorPow_pow_conjTranspose_of_conjTranspose_eq (hd : 1 ≤ Fintype.card (Conf M)) (S : TensorPow M)
    (hS : Sᴴ = S) (m : ℕ) :
    (S ^ m)ᴴ = S ^ m := by
  induction m with
  | zero =>
    calc (S ^ 0)ᴴ = (1 : TensorPow M)ᴴ := by rw [(tensorPow_pow_zero_and_succ S).1] -- `def_matrix_power` の `A^0 := I`
      _ = 1 := (identity_matrix_is_positive_definite_tensorPow hd).1                 -- `I^* = I`（`identity_matrix_is_positive_definite` より `I` はエルミート）
      _ = S ^ 0 := (tensorPow_pow_zero_and_succ S).1.symm                        -- `def_matrix_power` の `A^0 := I`
  | succ m ih =>
    calc (S ^ (m + 1))ᴴ = (S ^ m * S)ᴴ := by rw [(tensorPow_pow_zero_and_succ S).2 m] -- `def_matrix_power` の `A^{m+1} := A^mA`
      _ = Sᴴ * (S ^ m)ᴴ := conjTranspose_mul_tensorPow _ _                       -- `star_preserves_norm_and_limits` (1) の第 1 式（`A → S^m`, `B → S`）
      _ = S * (S ^ m)ᴴ := by rw [hS]                                             -- `S^* = S`
      _ = S * S ^ m := by rw [ih]                                                -- 帰納法の仮定
      _ = S ^ m * S := tensorPow_mul_pow_comm S m                                -- 準備の `SS^m = S^mS`
      _ = S ^ (m + 1) := ((tensorPow_pow_zero_and_succ S).2 m).symm              -- `def_matrix_power` の `A^{m+1} := A^mA`

/-- 部分和の係数 `(1/m!)_ℂ` は共役で動かない（`complex_conjugate_of_real_inclusion` の `r → 1/m!`）。
Lean の係数 `((m! : ℂ))⁻¹` を `((m! : ℝ)⁻¹)_ℂ` と書き直してから当てる。 -/
theorem star_inv_factorial (m : ℕ) : star ((m.factorial : ℂ))⁻¹ = ((m.factorial : ℂ))⁻¹ := by
  have h : ((m.factorial : ℂ))⁻¹ = (((m.factorial : ℝ))⁻¹ : ℝ) := by
    rw [← complex_ofReal_inv_components _ (Nat.cast_ne_zero.mpr m.factorial_ne_zero), Complex.ofReal_natCast]
                                                                               -- Lean の係数を `(1/m!)_ℂ` へ読み替える
  rw [h]
  exact complex_conjugate_of_real_inclusion _                                    -- `complex_conjugate_of_real_inclusion`

/-- 人手 `((E_N)^*)_{kl}` の 8 行。 -/
theorem expPartialSum_conjTranspose_apply (hd : 1 ≤ Fintype.card (Conf M)) (S : TensorPow M) (hS : Sᴴ = S)
    (N : ℕ) (k l : Conf M) :
    (expPartialSum S N)ᴴ k l = expPartialSum S N k l :=
  calc (expPartialSum S N)ᴴ k l
      = star (expPartialSum S N l k) := matrix_conf_conjTranspose_apply _ k l                -- `def_hermitian_positive_definite`
    _ = star (∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m) l k) := by
        rw [expPartialSum_apply]                                                             -- `(E_N)_{lk}` の成分の式
    _ = ∑ m ∈ Finset.range (N + 1), star (((m.factorial : ℂ))⁻¹ * (S ^ m) l k) :=
        complex_conjugate_star_sum_range (N + 1) (Nat.zero_lt_succ N) _                                           -- `complex_conjugate_of_sum` の `m = N+1`
    _ = ∑ m ∈ Finset.range (N + 1), star ((m.factorial : ℂ))⁻¹ * star ((S ^ m) l k) := by
        simp only [complex_conjugate_of_product_eq]                                               -- `complex_conjugate_of_product` を各項へ
    _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * star ((S ^ m) l k) := by
        simp only [star_inv_factorial]                                                       -- `complex_conjugate_of_real_inclusion` を各項へ
    _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m)ᴴ k l :=
        Finset.sum_congr rfl (fun m _ => by rw [matrix_conf_conjTranspose_apply])                                        -- `def_hermitian_positive_definite` を各項へ
    _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m) k l := by
        simp only [tensorPow_pow_conjTranspose_of_conjTranspose_eq hd S hS]                     -- 上で示した `(S^m)^* = S^m` を各項へ
    _ = expPartialSum S N k l := (expPartialSum_apply S N k l).symm                          -- `(E_N)_{kl}` の成分の式

/-- 人手「すべての `N` で `E_N^* = E_N`」。 -/
theorem expPartialSum_conjTranspose (hd : 1 ≤ Fintype.card (Conf M)) (S : TensorPow M) (hS : Sᴴ = S)
    (N : ℕ) :
    (expPartialSum S N)ᴴ = expPartialSum S N :=
  Matrix.ext (expPartialSum_conjTranspose_apply hd S hS N)

/-- **人手 `exp_of_hermitian_is_hermitian`**: `S^* = S` なら `exp(S)^* = exp(S)`。 -/
theorem matExp_conjTranspose_of_conjTranspose_eq (hd : 1 ≤ Fintype.card (Conf M)) (S : TensorPow M)
    (hS : Sᴴ = S) :
    (matExp S)ᴴ = matExp S := by
  -- `def_exp` (1): `E_N → exp(S)`（具体版 `matrix_exp_eq_limit_of_partial_sums`）
  have hE : Tendsto (fun N => expPartialSum S N) atTop (𝓝 (matExp S)) :=
    matrix_exp_eq_limit_of_partial_sums S
  -- `star_preserves_norm_and_limits` (3)（`A_N → E_N`, `A → exp(S)`）: `E_N^* → exp(S)^*`
  have hT := conjTranspose_tendsto_tensorPow (fun N => expPartialSum S N) (matExp S)
    (tendsto_iff_norm_sub_tendsto_zero.1 hE)
  -- `E_N^* = E_N` なので `E_N → exp(S)^*`
  simp only [expPartialSum_conjTranspose hd S hS] at hT
  -- `matrix_norm_triangle_inequality` (4)（極限の一意性）
  exact matrix_limit_unique _ _ _ hT (tendsto_iff_norm_sub_tendsto_zero.1 hE)

end Ising2D
