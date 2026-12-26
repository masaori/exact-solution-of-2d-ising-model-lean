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
| `= x`（和とスカラー倍の成分で `½(x_k+x_k)=x_k`） | 同 3 行目 |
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
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremCPlusEqualsLambda
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalPartitionFunctionSandwich
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonIsRealSymmetric
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonRealFixedVectorIffInclusionInEvenEigenvectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 人手 Step 0 -/

private def constantColumnsForEvenSector {M : ℕ} (f : Conf M → ℂ) : TensorPow M :=
  fun i _ => f i

private theorem productColumnForEvenSector {M : ℕ} (A : TensorPow M) (f : Conf M → ℂ)
    (i : Conf M) :
    (A * constantColumnsForEvenSector f) i default = (A *ᵥ f) i := by
  simp [Matrix.mul_apply, Matrix.mulVec, constantColumnsForEvenSector, dotProduct]

/-- 本文の行列和と数ベクトルの積を、一列行列の積として読む。 -/
private theorem add_mulVec_from_matrix_distrib {M : ℕ} (A B : TensorPow M)
    (f : Conf M → ℂ) : (A + B) *ᵥ f = A *ᵥ f + B *ᵥ f := by
  funext i
  calc
    ((A + B) *ᵥ f) i = ((A + B) * constantColumnsForEvenSector f) i default :=
      (productColumnForEvenSector (A + B) f i).symm
    _ = (A * constantColumnsForEvenSector f + B * constantColumnsForEvenSector f) i default :=
      congrArg (fun C : TensorPow M => C i default)
        (add_mul_matrix_tensorPow A B (constantColumnsForEvenSector f))
    _ = (A *ᵥ f) i + (B *ᵥ f) i := by
      rw [tensorPow_add_apply, productColumnForEvenSector, productColumnForEvenSector]
    _ = (A *ᵥ f + B *ᵥ f) i := rfl

/-- **人手 `c_plus_equals_Lambda_half_integer` Step 0 の前半**: `x ∈ 𝓕^{(+)}` なら `P^{(+)}x = x`。 -/
theorem epsProjPlus_mulVec_of_even {f : Conf M → ℂ} (hf : epsilon M *ᵥ f = f) :
    epsProjPlus M *ᵥ f = f :=
  calc epsProjPlus M *ᵥ f
      = (1 / 2 : ℂ) • ((1 + epsilon M) *ᵥ f) := by
        rw [epsProjPlus, smul_mulVec_tensorPow]
      _ = (1 / 2 : ℂ) • ((1 : TensorPow M) *ᵥ f + epsilon M *ᵥ f) := by
        rw [add_mulVec_from_matrix_distrib]
      _ = (1 / 2 : ℂ) • (f + epsilon M *ᵥ f) := by
        rw [identity_matrix_mulVec_tensorPow]
      _ = (1 / 2 : ℂ) • (f + f) := by
        -- `x ∈ 𝓕^{(+)}` より `εx = x`（`def_even_eigenvectors_of_epsilon`）
        rw [hf]
      _ = f := by
        funext i
        change (1 / 2 : ℂ) * (f i + f i) = f i
        rw [← real_inclusion_half_by_components]
        complex_by_components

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
