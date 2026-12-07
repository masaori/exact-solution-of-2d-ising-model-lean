/-
# `εW = Wε`

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`maxeig_010b_claim_epsilon_commutes_with_W`、ラベル **`epsilon_commutes_with_W`**）

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| `ε` は `V_1^{1/2} = exp(½K_1D)` と可換（`epsilon_commutes_with_bond_sum`・`commuting_with_scalar_multiple`・`commuting_matrix_commutes_with_exp`） | `Ising2D.epsilon_commute_V1PauliForm`（結合定数 `K_1/2`） |
| `ε` は `V_2` と可換（同 Step 2） | `Ising2D.epsilon_commute_V2` |
| `εW = ε((SV_2)S) = …= ((SV_2)S)ε = Wε` の 11 行（`mat_mult_associative` は `Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow`） | `epsilon_commute_physicalSymTransferC` |

人手の `W` と `ε` は複素行列で、本ファイルも複素行列の等式 `εW = Wε` を示す。実行列 `ε_ℝ`・`W_ℝ` どうしの可換性は
人手 `epsilon_real_commutes_with_W_real`（`ClaimEpsilonRealCommutesWithWRealAndWRealHasPositiveEntries.lean`）が別に述べる。
人手の後半「`W` は `𝓕^{(+)}` を保つ」の具体版は無い（最終定理の経路はこれを使わない）。

必要十分版は置かない。可換性の鎖は結合律と準備の二つの可換性だけで、置き換えた構造は章 010 の
`epsilon_anticommutes_with_site_sigma_z`・`epsilon_commutes_with_bond_sum`（Pauli 行列の具体的な反交換関係）が担う。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonIsRealSymmetric
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 人手の等式鎖 `εW = Wε`（複素行列 `W = (SV_2)S`、`S = V_1^{1/2}`、`K_2 > 0`）。人手の本体の 11 行と同じ段の calc で示す。
準備の `εS = Sε` は `epsilon_commute_V1PauliForm`（結合定数 `K_1/2`）、`εV_2 = V_2ε` は `epsilon_commute_V2`。 -/
theorem epsilon_commute_physicalSymTransferC (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    Commute (epsilon M) (physicalSymTransferC M K1 K2) := by
  have hS : epsilon M * physicalV1halfC M K1 = physicalV1halfC M K1 * epsilon M :=
    Commute.eq (a := epsilon M) (b := physicalV1halfC M K1)
      (epsilon_commute_V1PauliForm _)                                           -- 準備の `εS = Sε`（`S = exp(½K_1D)` に `epsilon_commutes_with_bond_sum`・`commuting_with_scalar_multiple`・`commuting_matrix_commutes_with_exp`）
  have hV : epsilon M * V2 M K2 = V2 M K2 * epsilon M := (epsilon_commute_V2 hK2).eq -- 準備の `εV_2 = V_2ε`
  show epsilon M * physicalSymTransferC M K1 K2 = physicalSymTransferC M K1 K2 * epsilon M
  calc epsilon M * physicalSymTransferC M K1 K2
      = epsilon M * ((physicalV1halfC M K1 * V2 M K2) * physicalV1halfC M K1) := rfl -- `def_symmetrized_transfer_matrix`
    _ = (epsilon M * (physicalV1halfC M K1 * V2 M K2)) * physicalV1halfC M K1 :=
        (mat_mult_associative_tensorPow _ _ _).symm                             -- `mat_mult_associative`
    _ = ((epsilon M * physicalV1halfC M K1) * V2 M K2) * physicalV1halfC M K1 := by
        rw [mat_mult_associative_tensorPow (epsilon M) (physicalV1halfC M K1) (V2 M K2)] -- `mat_mult_associative`
    _ = ((physicalV1halfC M K1 * epsilon M) * V2 M K2) * physicalV1halfC M K1 := by
        rw [hS]                                                                 -- `εS = Sε`
    _ = (physicalV1halfC M K1 * (epsilon M * V2 M K2)) * physicalV1halfC M K1 := by
        rw [mat_mult_associative_tensorPow (physicalV1halfC M K1) (epsilon M) (V2 M K2)] -- `mat_mult_associative`
    _ = (physicalV1halfC M K1 * (V2 M K2 * epsilon M)) * physicalV1halfC M K1 := by
        rw [hV]                                                                 -- `εV_2 = V_2ε`
    _ = ((physicalV1halfC M K1 * V2 M K2) * epsilon M) * physicalV1halfC M K1 := by
        rw [mat_mult_associative_tensorPow (physicalV1halfC M K1) (V2 M K2) (epsilon M)] -- `mat_mult_associative`
    _ = (physicalV1halfC M K1 * V2 M K2) * (epsilon M * physicalV1halfC M K1) :=
        mat_mult_associative_tensorPow _ _ _                                    -- `mat_mult_associative`
    _ = (physicalV1halfC M K1 * V2 M K2) * (physicalV1halfC M K1 * epsilon M) := by
        rw [hS]                                                                 -- `εS = Sε`
    _ = ((physicalV1halfC M K1 * V2 M K2) * physicalV1halfC M K1) * epsilon M :=
        (mat_mult_associative_tensorPow _ _ _).symm                             -- `mat_mult_associative`
    _ = physicalSymTransferC M K1 K2 * epsilon M := rfl                         -- `def_symmetrized_transfer_matrix`

end Ising2D
