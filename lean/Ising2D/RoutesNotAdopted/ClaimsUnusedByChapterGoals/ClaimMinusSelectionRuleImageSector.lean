/-
# 参照用: 非臨界点での負セクター選択則から像の所属を得る式

本文から参照用ノートへ移した主張。
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremSelectionRuleOfVMinusOffCriticalPoint
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatQImageSectorByEta

namespace Ising2D
open Matrix
namespace HatFermiSetup

variable {M : ℕ}

/-- 参照用ノートの主張: `im Q̂_ϵ ⊆ 𝓕^{(−)} ⟺ (−1)^{M_col−|ϵ|} = −1`、`im Q̂_ϵ ⊆ 𝓕^{(+)} ⟺ (−1)^{M_col−|ϵ|} = +1`。 -/
theorem image_sector_iff_neg_one_pow_of_eta_univ (F : HatFermiSetup M) (heta : F.eta Finset.univ = 1)
    (T : Finset (HatIdx M)) :
    ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le ↔ (-1 : ℂ) ^ (M - T.card) = -1) ∧
    ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ evenEigenvectors M F.one_le ↔ (-1 : ℂ) ^ (M - T.card) = 1) := by
  rw [← F.eta_eq_neg_one_pow_of_eta_univ heta T]        -- (2) で右辺を `η̂_ϵ` に戻す
  exact F.hat_Q_image_sector_by_eta T                   -- `hat_Q_image_sector_by_eta` (1)(2)

end HatFermiSetup
end Ising2D
