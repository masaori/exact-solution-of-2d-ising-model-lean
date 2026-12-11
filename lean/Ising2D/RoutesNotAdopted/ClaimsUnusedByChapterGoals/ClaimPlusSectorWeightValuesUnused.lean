/-
`count_of_plus_sector_weights` の重みの値を言い直した補助定理。
本文と後続の証明は `plus_sector_weight_by_value_of_eta` を直接引く。
-/
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimSectorWeightCounts

namespace Ising2D

theorem count_of_plus_sector_weights_values {r : ℕ} (F : CheckFermi (r + 2))
    (ε : Fin (r + 2) → Fin 2) :
    plusSectorWeight F (CheckFermi.finsetOfWord ε) = 0 ∨
      plusSectorWeight F (CheckFermi.finsetOfWord ε) = 1 := by
  rcases F.eta_mem (CheckFermi.finsetOfWord ε) with h | h
  · exact Or.inr ((plus_sector_weight_by_value_of_eta F _).1 h)
  · exact Or.inl ((plus_sector_weight_by_value_of_eta F _).2 h)

end Ising2D
