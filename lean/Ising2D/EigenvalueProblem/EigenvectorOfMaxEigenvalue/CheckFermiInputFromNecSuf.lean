/-
# 章 018 の設定の主張を、必要十分版の特殊化として得る（**導出**）

具体版は `EigenvalueProblem/EigenvectorOfMaxEigenvalue/CheckFermiInput.lean`（このファイルを import しない）。
必要十分版は `Ising2D/NecSuf/ParityFermion.lean` ほか。

| 具体版 | 必要十分版の特殊化 |
| --- | --- |
| `CheckFermi.commute_epsilon_nOp`（`ε ň_μ = ň_μ ε`） | `commute_epsilon_nOp_of_necSuf`（`NecSuf.commute_parity_num`） |
| `CheckFermi.commute_epsilon_Qproj_succ`（`ε Q̌_ε = Q̌_ε ε`、`M_col = r + 1`） | `commute_epsilon_Qproj_succ_of_necSuf`（`NecSuf.commute_parity_finProdLeft_defFactor`。具体版の有限積は `finiteMatrixProduct_eq_finProdLeft` で移す） |
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.CheckFermiInput
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatricesFromNecSuf
import Ising2D.NecSuf.JointEigenspace
import Ising2D.NecSuf.ParityFermion

namespace Ising2D

namespace CheckFermi

variable {M : ℕ} (F : CheckFermi M)

/-- 原文 (4) 前半が必要十分版 `NecSuf.commute_parity_num` の特殊化として得られること。 -/
theorem commute_epsilon_nOp_of_necSuf (i : Fin M) : Commute (epsilon M) (F.nOp i) :=
  NecSuf.commute_parity_num F.cre F.ann (F.epsilon_anticomm_cre i) (F.epsilon_anticomm_ann i)

/-- 原文 (4) 後半の鎖が、同じ並びの必要十分版 `NecSuf.commute_parity_finProdLeft_defFactor` の特殊化として得られること
（`M_col = r + 1`。具体版の有限積 `finiteMatrixProduct` を `finiteMatrixProduct_eq_finProdLeft` で必要十分版の積へ移す）。 -/
theorem commute_epsilon_Qproj_succ_of_necSuf {r : ℕ} (F : CheckFermi (r + 1)) (T : Finset (Fin (r + 1))) :
    epsilon (r + 1) * F.Qproj T = F.Qproj T * epsilon (r + 1) := by
  rw [Qproj_succ, finiteMatrixProduct_eq_finProdLeft]
  exact NecSuf.commute_parity_finProdLeft_defFactor (fun x y => sub_eq_add_neg x y) r F.cre F.ann
    F.epsilon_anticomm_cre F.epsilon_anticomm_ann (fun ν => epsVal T ν = 1)

end CheckFermi

end Ising2D
