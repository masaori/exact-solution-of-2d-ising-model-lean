/-
# 同時固有空間分解の直和形と `V̌'`・`V^{(+)}` の対角化可能性（導出: 具体版は必要十分版の特殊化である。本文から参照用ノートへ退避した主張の形式化の記録）

具体版 `ClaimDirectSumAndDiagonalization.lean`（参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した
`check_joint_eigenspace_decomposition` の (5)、`eigenvalues_of_check_Vprime` と `eigenvalues_of_V_plus` の対角化可能性の形式化の記録）の主張が、
必要十分版 `Ising2D/NecSuf/JointEigenspaceDecomposition.lean` の特殊化として得られることを述べる。
渡す仮定は、`Q̌_ε` の直交性 (1)（`Qproj_mul_Qproj_of_ne`）と和 (2)（`sum_Qproj`）、`V̌'`・`V^{(+)}` については射影の等式
`V̌' Q̌_ε = e^{ǧ(ε)} Q̌_ε`（`Vprime_mul_Qproj`）・`V^{(+)} Q̌_ε = Λ̌_ε Q̌_ε`（`VPlus_mul_Qproj`）である。

章 009（導出 `Ising2D/RoutesNotAdopted/IntegerMomentum/ClaimDirectSumAndDiagonalizationOfVFromNecSuf.lean`）と
**まったく同じ必要十分版の特殊化**であり、違いは同時固有空間の次元
（章 009 の `2^{M-m}` が `m = M` により `1` になる）だけである。
基底の構成の必要十分版 `NecSuf.exists_eigenBasis_of_matrix_proj` は、具体版 `exists_eigenBasis_VPlus_of_joint_eigenspaces` と同じ
`collectedBasis` の手順で、各成分が 1 次元であることは使わない。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimDirectSumAndDiagonalization
import Ising2D.NecSuf.JointEigenspaceDecomposition

namespace Ising2D

open Matrix
open Module (Basis)

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-! ## 原文 (5) の `DirectSum.IsInternal` 形 -/

/-- **原文 `check_joint_eigenspace_decomposition` (5)** を必要十分版 `NecSuf.isInternal_range_matrix_proj` の特殊化として得る（具体版は `isInternal_range_Qproj`）:
`ℂ^{2^M} = ⊕_ε im Q̌_ε`（`Submodule` の族としての内部直和）。 -/
theorem isInternal_range_Qproj_of_necSuf :
    DirectSum.IsInternal fun T : Finset (CheckIdx M) =>
      LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) :=
  NecSuf.isInternal_range_matrix_proj
    (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj

/-- 原文 (5) 前半（`im Q̌_ε` たちが全体を張る）を `Submodule` の言葉で述べた版。 -/
theorem iSup_range_Qproj_eq_top_of_necSuf :
    (⨆ T : Finset (CheckIdx M), LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) = ⊤ :=
  NecSuf.iSup_range_proj_eq_top
    (p := fun T : Finset (CheckIdx M) => Matrix.toLinAlgEquiv' (F.Qproj T))
    (by rw [← map_sum, F.sum_Qproj, map_one])

/-- 原文 (5) 後半（直和性）を `Submodule` の言葉で述べた版。 -/
theorem iSupIndep_range_Qproj_of_necSuf :
    iSupIndep fun T : Finset (CheckIdx M) =>
      LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) :=
  NecSuf.iSupIndep_range_proj
    (p := fun T : Finset (CheckIdx M) => Matrix.toLinAlgEquiv' (F.Qproj T))
    (fun _ _ h => by rw [← map_mul, F.Qproj_mul_Qproj_of_ne h, map_zero])
    (by rw [← map_sum, F.sum_Qproj, map_one])

/-! ## `V̌'` の対角化可能性（原文 `eigenvalues_of_check_Vprime`） -/

/-- **原文 `eigenvalues_of_check_Vprime` の「`V̌'` は対角化可能」**（具体版 `exists_eigenBasis_Vprime` を必要十分版の特殊化として得る）:
`V̌'` の固有ベクトルからなる `ℂ^{2^M}` の基底が存在し、表現行列は対角行列である。 -/
theorem exists_eigenBasis_Vprime_of_necSuf (g : CheckIdx M → ℝ) :
    ∃ (b : Basis (Conf M) ℂ (Conf M → ℂ)) (lam : Conf M → ℂ),
      (∀ a, ∃ T : Finset (CheckIdx M), lam a = ((Real.exp (F.gval g T) : ℝ) : ℂ)) ∧
      (∀ a, (F.Vprime g).mulVec (b a) = lam a • b a) ∧
      LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' (F.Vprime g)) = Matrix.diagonal lam :=
  NecSuf.exists_eigenBasis_of_matrix_proj
    (A := F.Vprime g) (Q := F.Qproj) (c := fun T => ((Real.exp (F.gval g T) : ℝ) : ℂ))
    (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj (F.Vprime_mul_Qproj g)

/-- **原文 `eigenvalues_of_check_Vprime` の「相似変換で対角化できる」形**（具体版 `exists_conj_diagonal_Vprime` の特殊化）。 -/
theorem exists_conj_diagonal_Vprime_of_necSuf (g : CheckIdx M → ℝ) :
    ∃ (P P' : TensorPow M) (lam : Conf M → ℂ),
      P * P' = 1 ∧ P' * P = 1 ∧ P' * F.Vprime g * P = Matrix.diagonal lam :=
  NecSuf.exists_conj_diagonal_of_matrix_proj
    (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj (F.Vprime_mul_Qproj g)

end CheckFermiSetup

section EigenVPlus

variable {M : ℕ}

/-- **原文 `eigenvalues_of_V_plus` の「`V^{(+)}` は対角化可能」**（必要十分版
`NecSuf.exists_eigenBasis_of_matrix_proj` の特殊化）:
`V^{(+)}` の固有ベクトルからなる基底が存在し、固有値は `Λ̌_ε` である。
具体版は `ClaimDirectSumAndDiagonalization.lean` の `exists_eigenBasis_VPlus`（人手の段落と 1 対 1 の形は `exists_eigenBasis_VPlus_of_joint_eigenspaces`）である。 -/
theorem exists_eigenBasis_VPlus_of_necSuf (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus M s2 K1 K2star = c • F.Vprime g) :
    ∃ (b : Basis (Conf M) ℂ (Conf M → ℂ)) (lam : Conf M → ℂ),
      (∀ a, ∃ T : Finset (CheckIdx M), lam a = ((checkBigLambda F g s2 T : ℝ) : ℂ)) ∧
      (∀ a, (VPlus M s2 K1 K2star).mulVec (b a) = lam a • b a) ∧
      LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' (VPlus M s2 K1 K2star))
        = Matrix.diagonal lam :=
  NecSuf.exists_eigenBasis_of_matrix_proj
    (A := VPlus M s2 K1 K2star) (Q := F.Qproj)
    (c := fun T => ((checkBigLambda F g s2 T : ℝ) : ℂ))
    (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj
    (VPlus_mul_Qproj F g hK1 hK2 hs2 hVeq)

/-- **原文 `eigenvalues_of_V_plus` の「相似変換で対角化できる」形**（具体版 `exists_conj_diagonal_VPlus` の特殊化）。 -/
theorem exists_conj_diagonal_VPlus_of_necSuf (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus M s2 K1 K2star = c • F.Vprime g) :
    ∃ (P P' : TensorPow M) (lam : Conf M → ℂ),
      P * P' = 1 ∧ P' * P = 1 ∧
        P' * VPlus M s2 K1 K2star * P = Matrix.diagonal lam :=
  NecSuf.exists_conj_diagonal_of_matrix_proj
    (Q := F.Qproj) (c := fun T => ((checkBigLambda F g s2 T : ℝ) : ℂ))
    (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj
    (VPlus_mul_Qproj F g hK1 hK2 hs2 hVeq)

end EigenVPlus

end Ising2D
