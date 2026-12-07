/-
# `𝓕^{(+)}` の複素部分加群 — 具体版を必要十分版の特殊化として導出する

対応する人手の主張のラベル: `even_eigenspace_is_complex_subspace`（2026-12-07 に本文から参照用ノート
`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した。このファイルは形式化の記録として残す）。

具体版の集合 `Ising2D.evenEigenvectors` は `Ising2D/PartitionFunction/ProjectionAndJordanWigner/EvenEigenvectors.lean`、
零・和・複素スカラー倍の閉性 `zero_mem_evenEigenvectors`・`add_mem_evenEigenvectors`・`smul_mem_evenEigenvectors` は
`Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimEvenEigenspaceIsComplexSubspace.lean` にあり、必要十分版
`Ising2D.NecSuf.fixedSubmodule`（閉性は `NecSuf.zero_mem_fixedVectors`・`NecSuf.add_mem_fixedVectors`・
`NecSuf.smul_mem_fixedVectors`）は `Ising2D/NecSuf/FixedVectorsSubmodule.lean` にある。
両版の零・和・スカラー倍の段は同じ順に対応する。
-/
import Ising2D.NecSuf.FixedVectorsSubmodule
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimEvenEigenspaceIsComplexSubspace

namespace Ising2D

/-- 具体版の集合 `evenEigenvectors` は、必要十分版の部分加群 `NecSuf.fixedSubmodule` を `R=ℂ`、`ι=Conf M`、`A=epsilon M`
とした特殊化の台集合である。 -/
theorem evenEigenvectors_eq_fixedSubmodule_carrier (M : ℕ) (hM : 1 ≤ M) :
    evenEigenvectors M hM = ((NecSuf.fixedSubmodule (epsilon M) : Submodule ℂ (Conf M → ℂ)) : Set (Conf M → ℂ)) :=
  rfl

end Ising2D
