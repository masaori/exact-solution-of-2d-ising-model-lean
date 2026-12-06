/-
# 符号引数つきの射影子の性質を必要十分版の特殊化として導く（形式化の記録）

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/minus_sector_not_adopted.ts` へ
退避した `(−)` セクターの議論が使う `P^{(-)}` の性質である。

具体版は `ClaimEpsilonProjectorsOfGeneralSign.lean` の `epsProj_sq`・`epsProj_add_epsProj_neg`。
ここでは同じ主張を、必要十分版 `NecSuf/Projector.lean` の対合から作る射影子 `invProj e = ⅟2 (1 + e)` を
`R = Mat(2^{M_col}, ℂ)`、`e = ηε` に特殊化して導く（`epsProj M η = NecSuf.invProj (ηε)` は
`PartitionFunction/ProjectionAndJordanWigner/ClaimEpsilonProjectorsFromNecSuf.lean` の `epsProj_eq_invProj`）。
-/
import Ising2D.RoutesNotAdopted.MinusSector.ClaimEpsilonProjectorsOfGeneralSign
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonProjectorsFromNecSuf

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 具体版 `epsProj_sq` の必要十分版 `NecSuf.invProj_sq` からの導出。 -/
theorem epsProj_sq_of_necSuf {η : ℂ} (hη : η * η = 1) :
    epsProj M η * epsProj M η = epsProj M η := by
  rw [epsProj_eq_invProj]
  exact NecSuf.invProj_sq (eta_smul_epsilon_sq hη)

/-- 具体版 `epsProj_add_epsProj_neg` の必要十分版 `NecSuf.invProj_add_invProj_neg` からの導出。 -/
theorem epsProj_add_epsProj_neg_of_necSuf (η : ℂ) :
    epsProj M η + epsProj M (-η) = 1 := by
  have h : epsProj M (-η) = NecSuf.invProj (-(η • epsilon M)) := by
    rw [epsProj_eq_invProj, neg_smul]
  rw [epsProj_eq_invProj, h]
  exact NecSuf.invProj_add_invProj_neg _

end Ising2D
