/-
# `eigenvalues_of_V_minus` を `HatFermiSetup` の結合定数について仮定なしで述べた形（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`（ラベル **`eigenvalues_of_V_minus`**）

本文の `eigenvalues_of_V_minus` は仮定なしに `V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε` と `Q̂_εV^{(−)} = (Λ̂_ε)_ℂQ̂_ε` を述べ、二つの鎖の 1 行目で
`constant_c_value_odd_sector` の `V^{(−)} = ((2 sinh 2K_2)^{M_col/2})_ℂ V̂'` を引く。具体版の `eigenvalues_VMinus_of_prefactor` は
その等式を仮定に取る形なので、ここで `constant_c_value_odd_sector` の具体版を当てる。宣言は `eigenvalues_of_V_minus` の欄に置く。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEveryEigenvalueVMinus

namespace Ising2D

open Matrix

namespace HatFermiSetup

/-- **本文 `eigenvalues_of_V_minus`** を `HatFermiSetup` の結合定数について仮定なしで述べた形:
`V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε` かつ `Q̂_εV^{(−)} = (Λ̂_ε)_ℂQ̂_ε`。二つの鎖の 1 行目が引く `constant_c_value_odd_sector` の
`V^{(−)} = ((2 sinh 2K_2)^{M_col/2})_ℂ V̂'` を受け取り、残りの行は `eigenvalues_VMinus_of_prefactor` が受け持つ。 -/
theorem eigenvalues_VMinus_of_setup {r : ℕ} (F : HatFermiSetup (r + 2)) (T : Finset (HatIdx (r + 2))) :
    VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj T = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T ∧
    F.Qproj T * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T :=
  F.eigenvalues_VMinus_of_prefactor F.P.K1 F.P.K2
    (constant_c_value_odd_sector F).2                   -- `constant_c_value_odd_sector` の `V^{(−)} = a_ℂ V̂'`
    T

end HatFermiSetup

end Ising2D
