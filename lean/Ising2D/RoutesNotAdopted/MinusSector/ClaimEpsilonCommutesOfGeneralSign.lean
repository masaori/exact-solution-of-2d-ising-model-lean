/-
# 符号引数つきの一般形と `ε`・`(I + ηε)/2` の可換性（形式化の記録。人手の本文からは退避済み）

人手の本文は `(+)` セクターの `H_1^{(+)}`, `V_1^{(+)}`, `(V_1^{(+)})^{1/2}`, `P^{(+)}` だけを扱う。境界項の係数を引数 `η` に持たせた
一般形 `H1 M η`・`V1pm M K1 η`・`V1pmHalf M K1 η` と `ε` の可換性、および `V_1`・`V_2`・一般形と一般形の射影子
`epsProj M η = (I + ηε)/2` の可換性は、本文から参照用ノート `structured-latex/notes/minus_sector_not_adopted.ts` へ退避した
`(−)` セクターの議論（本フォルダの `ClaimSectorReplacementOfV1.lean`・`ClaimPartitionFunctionSectorDecomposition.lean`・
`TheoremCEqualsCPlus.lean`・`ClaimSectorReplacementFromNecSuf.lean`）の形式化の記録だけが使う。本文の主張の Lean は本ファイルに依存しない。

証明は `(+)` の具体版（`PartitionFunction/ProjectionAndJordanWigner/ClaimEpsilonCommutes.lean` の
`epsilon_commute_H1plus`・`commute_epsProj_of_commute_epsilon`）と同じ手順である。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.RoutesNotAdopted.IntegerMomentum.DefinitionV1pmHalfOfGeneralSign
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimEpsilonAndProjectorCommuteWithV1AndV1Plus

namespace Ising2D

variable {M : ℕ}

/-- 一般形 `H1 M η` についての `ε H1 M η = H1 M η ε`（各項が `Y·Z` の形）。 -/
theorem epsilon_commute_H1 (η : ℂ) : Commute (epsilon M) (H1 M η) := by
  rw [H1]
  refine Commute.sum_right _ _ _ fun m _ => ?_
  exact (commute_of_two_anticomm (epsilon_anticomm_Y m)
    (epsilon_anticomm_Z (nextSite m))).smul_right _

/-- 一般形 `V1pm` についての可換性。 -/
theorem epsilon_commute_V1pm (K1 η : ℂ) : Commute (epsilon M) (V1pm M K1 η) := by
  rw [V1pm, matExp]
  exact ((epsilon_commute_H1 η).smul_right _).exp_right

/-- 一般形 `V1pmHalf` についての可換性。 -/
theorem epsilon_commute_V1pmHalf (K1 η : ℂ) : Commute (epsilon M) (V1pmHalf M K1 η) := by
  rw [V1pmHalf, matExp]
  exact ((epsilon_commute_H1 η).smul_right _).exp_right

/-- 一般形 `epsProj M η` と `V_1` の可換性。 -/
theorem commute_V1_epsProj (K1 : ℝ) (η : ℂ) : Commute (V1 M K1) (epsProj M η) :=
  commute_epsProj_of_commute_epsilon η (epsilon_commute_V1 K1).symm

/-- 一般形 `epsProj M η` と `V_2` の可換性。 -/
theorem commute_V2_epsProj {K2 : ℝ} (hK2 : 0 < K2) (η : ℂ) : Commute (V2 M K2) (epsProj M η) :=
  commute_epsProj_of_commute_epsilon η (epsilon_commute_V2 hK2).symm

/-- 一般形 `epsProj M η` と一般形 `V1pm` の可換性。 -/
theorem commute_V1pm_epsProj (K1 ηsign η : ℂ) : Commute (V1pm M K1 ηsign) (epsProj M η) :=
  commute_epsProj_of_commute_epsilon η (epsilon_commute_V1pm K1 ηsign).symm

/-- 一般形 `epsProj M η` と一般形 `V1pmHalf` の可換性。 -/
theorem commute_V1pmHalf_epsProj (K1 ηsign η : ℂ) : Commute (V1pmHalf M K1 ηsign) (epsProj M η) :=
  commute_epsProj_of_commute_epsilon η (epsilon_commute_V1pmHalf K1 ηsign).symm

end Ising2D
