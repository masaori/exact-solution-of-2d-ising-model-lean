/-
# `eigenvalues_of_V_minus` を `HatFermiSetup` の結合定数について仮定なしで述べた形（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`（ラベル **`eigenvalues_of_V_minus`**）

本文の `eigenvalues_of_V_minus` は仮定なしに `V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε` と `Q̂_εV^{(−)} = (Λ̂_ε)_ℂQ̂_ε` を述べる。
具体版では本文が引く `constant_c_value_odd_sector` の定数倍の式を取り、
`eigenvalues_VMinus` で両側の等式を示す。宣言は `eigenvalues_of_V_minus` の欄に置く。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEveryEigenvalueVMinus

namespace Ising2D

open Matrix

namespace HatFermiSetup

/-- **本文 `eigenvalues_of_V_minus`** を `HatFermiSetup` の結合定数について仮定なしで述べた形:
`V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε` かつ `Q̂_εV^{(−)} = (Λ̂_ε)_ℂQ̂_ε`。
定数倍の式を `constant_c_value_odd_sector` から取り、`eigenvalues_VMinus` に代入する。 -/
theorem eigenvalues_VMinus_of_setup {r : ℕ} (F : HatFermiSetup (r + 2)) (T : Finset (HatIdx (r + 2))) :
    VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj T = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T ∧
    F.Qproj T * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T := by
  exact F.eigenvalues_VMinus F.P.K1 F.P.K2_pos (constant_c_value_odd_sector F).2 T

end HatFermiSetup

end Ising2D
