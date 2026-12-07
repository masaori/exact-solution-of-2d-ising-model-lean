/-
# `𝓕^{(+)}` の上で `W` と `V^{(+)}` は一致する（具体版）

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`closing_009_theorem_c_plus_equals_Lambda_half`、ラベル **`c_plus_equals_Lambda_half_integer`**）の
Step 0「`𝓕^{(+)}` の上で `W` と `V^{(+)}` が一致すること」。

## 人手証明との対応

| 人手 Step 0 の行 | Lean |
| --- | --- |
| `P^{(+)}x = ½(x + εx)`（`def_epsilon_projectors` の `P^{(+)}` の定義） | `epsProjPlus_mulVec_of_even` の 1 行目 |
| `= ½(x + x)`（`x ∈ 𝓕^{(+)}` より `εx = x`、`def_even_eigenvectors_of_epsilon`） | 同 2 行目 |
| `= x`（スカラー倍を整理する） | 同 3 行目 |
| `Wx = WP^{(+)}x`（直前の `P^{(+)}x = x`） | `W_mulVec_eq_VPlus_mulVec_of_even` の 1 行目 |
| `= V^{(+)}P^{(+)}x`（`symmetrized_transfer_matrix_on_sectors` の `WP^{(+)} = V^{(+)}P^{(+)}`） | 同 2 行目 |
| `= V^{(+)}x`（直前の `P^{(+)}x = x`） | 同 3 行目 |

人手 Step 0 は複素ベクトル `x ∈ 𝓕^{(+)}`（`def_even_eigenvectors_of_epsilon`）と、本文 `def_symmetrized_transfer_matrix` の
複素行列 `W`（Lean の `physicalSymTransferC`）について述べる。人手 `c_plus_equals_Lambda_half_integer` の具体版
`c_plus_eq_LambdaM_half_physical` は、この複素ベクトルの形 `W_mulVec_eq_VPlus_mulVec_of_even` を引く。

必要十分版は `NecSuf/EvenSectorAgreement.lean` に置く（`NecSuf.invProj_smul_of_fixed`、`NecSuf.smul_eq_of_mul_proj_eq`）。
具体版 `epsProjPlus_mulVec_of_even`・`W_mulVec_eq_VPlus_mulVec_of_even` がその特殊化として得られることは、
導出 `ClaimWEqVPlusOnEvenSectorFromNecSuf.lean` の `epsProjPlus_mulVec_of_even_of_necSuf`・`W_mulVec_eq_VPlus_mulVec_of_even_of_necSuf` に書く
（行列 `A` を線型写像 `x ↦ A x` へ送り、`Conf M → ℂ` 上の線型写像の環の加群として作用させる）。
-/
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremCPlusEqualsLambda
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalPartitionFunctionSandwich
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonIsRealSymmetric
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonRealFixedVectorIffInclusionInEvenEigenvectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 人手 Step 0 -/

/-- **人手 `c_plus_equals_Lambda_half_integer` Step 0 の前半**: `x ∈ 𝓕^{(+)}` なら `P^{(+)}x = x`。 -/
theorem epsProjPlus_mulVec_of_even {f : Conf M → ℂ} (hf : epsilon M *ᵥ f = f) :
    epsProjPlus M *ᵥ f = f :=
  calc epsProjPlus M *ᵥ f
      = (1 / 2 : ℂ) • (f + epsilon M *ᵥ f) := by
        -- `def_epsilon_projectors` の `P^{(+)} := ½(I + ε)`
        rw [epsProjPlus, Matrix.smul_mulVec, Matrix.add_mulVec, Matrix.one_mulVec]
    _ = (1 / 2 : ℂ) • (f + f) := by
        -- `x ∈ 𝓕^{(+)}` より `εx = x`（`def_even_eigenvectors_of_epsilon`）
        rw [hf]
    _ = f := by
        -- スカラー倍を整理する
        rw [← two_smul ℂ f, smul_smul]
        norm_num

/-- **人手 `c_plus_equals_Lambda_half_integer` Step 0 の後半（複素ベクトル上）**:
`x ∈ 𝓕^{(+)}` なら `W x = V^{(+)} x`（`W` は `def_symmetrized_transfer_matrix` の `physicalSymTransferC`、
`V^{(+)}` は `def_V_plus` の `VPlusOfTransfer`）。 -/
theorem W_mulVec_eq_VPlus_mulVec_of_even {K2 : ℝ} (K1 : ℝ) (hM : 2 ≤ M) (hK2 : 0 < K2)
    {f : Conf M → ℂ} (hf : epsilon M *ᵥ f = f) :
    physicalSymTransferC M K1 K2 *ᵥ f
      = VPlusOfTransfer M K1 K2 *ᵥ f := by
  have hP : epsProjPlus M *ᵥ f = f := epsProjPlus_mulVec_of_even hf
  calc physicalSymTransferC M K1 K2 *ᵥ f
      = physicalSymTransferC M K1 K2 *ᵥ (epsProjPlus M *ᵥ f) := by
        -- 直前の `P^{(+)}x = x`
        rw [hP]
    _ = (physicalSymTransferC M K1 K2 * epsProjPlus M) *ᵥ f :=
        -- `mat_mult_associative`（`q → 1`）を右辺から左辺へ
        (mat_mult_associative_mulVec_tensorPow _ _ _).symm
    _ = (VPlusOfTransfer M K1 K2 * epsProjPlus M) *ᵥ f := by
        -- `symmetrized_transfer_matrix_on_sectors` の `WP^{(+)} = V^{(+)}P^{(+)}`
        rw [symmetrized_transfer_matrix_on_sectors K1 hM hK2]
    _ = VPlusOfTransfer M K1 K2 *ᵥ (epsProjPlus M *ᵥ f) :=
        -- `mat_mult_associative`（`q → 1`）
        mat_mult_associative_mulVec_tensorPow _ _ _
    _ = VPlusOfTransfer M K1 K2 *ᵥ f := by
        -- 直前の `P^{(+)}x = x`
        rw [hP]

end Ising2D
