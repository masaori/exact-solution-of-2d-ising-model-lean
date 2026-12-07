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
基底の構成の必要十分版 `NecSuf.exists_eigenBasis_of_matrix_proj` は、同じファイルの導出 `exists_eigenBasis_VPlus_of_joint_eigenspaces` と同じ
`collectedBasis` の手順で、各成分が 1 次元であることは使わない。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimDirectSumAndDiagonalization
import Ising2D.NecSuf.JointEigenspaceDecomposition
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspaceFromNecSuf

namespace Ising2D

open Matrix
open Module (Basis)

/-- **原文 `eigenvalues_of_V_plus` (1) の対角化可能性の段落（導出版）**: 人手の主張文のとおり、各 `ε` について
`im Q̌_ε` の 0 でない元 `v ε` を**どう取っても**、`v` は `V^{(+)}` の固有ベクトルからなる `ℂ^{2^{M_col}}` の基底であり
（`b ε = v ε` を満たす `Basis` がある）、`v ε` は `(Λ̌_ε)_ℂ` に属する。
この導出では、`check_joint_eigenspace_decomposition` (5) の直和 `isInternal_range_Qproj` の各成分 `im Q̌_ε` に、
(4) の `dim im Q̌_ε = 1`（`finrank_range_Qproj_of_necSuf`）から `v ε` 1 本の基底（mathlib の `FiniteDimensional.basisSingleton`。1 次元の空間では
0 でない元 1 本が基底）を取り、それらを合わせた基底（`DirectSum.IsInternal.collectedBasis`。添字は `Σ ε, Unit` で、
`Equiv.sigmaPUnit` で `ε` の集合へ付け替える）を作る。固有ベクトルであることは段落の後の鎖 `VPlus_mulVec_of_mem_range`。
添字が `ε` の集合 `Finset (CheckIdx M)`（`{0,1}^𝓜̌` を `ε(μ) = 1` の `μ` の集合で表した Lean の型）そのものなので、
「各 `ε` が 1 本ずつ」はこの添字の付け方で、「`2^{M_col}` 本」は `card_eps_index` である。
人手の段落は直和と基底の言葉を本文で定めずに使っており、Lean はそれを mathlib の `DirectSum.IsInternal`・`Basis` で読む。 -/
theorem exists_eigenBasis_VPlus_of_joint_eigenspaces {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus (r + 1) s2 K1 K2star = c • F.Vprime g)
    (v : Finset (CheckIdx (r + 1)) → Conf (r + 1) → ℂ)
    (hvmem : ∀ T, v T ∈ LinearMap.range (Matrix.toLin' (F.Qproj T))) (hv0 : ∀ T, v T ≠ 0) :
    (∃ b : Basis (Finset (CheckIdx (r + 1))) ℂ (Conf (r + 1) → ℂ), ∀ T, b T = v T) ∧
      ∀ T, (VPlus (r + 1) s2 K1 K2star).mulVec (v T) = ((checkBigLambda F g s2 T : ℝ) : ℂ) • v T := by
  -- (4) の `dim_ℂ im Q̌_ε = 1`（`finrank_range_Qproj_of_necSuf` は `ℂ` の元としての等式なので、自然数へ戻す）
  have hfin : ∀ T : Finset (CheckIdx (r + 1)),
      Module.finrank ℂ (LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) = 1 := fun T => by
    have h := F.finrank_range_Qproj_of_necSuf T
    exact_mod_cast h
  -- 各 `im Q̌_ε` の、`v ε` 1 本の基底（1 次元なので 1 本）
  let w : ∀ T : Finset (CheckIdx (r + 1)), LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) :=
    fun T => ⟨v T, hvmem T⟩
  have hw0 : ∀ T, w T ≠ 0 := fun T h => hv0 T (congrArg Subtype.val h)
  let bT : ∀ T : Finset (CheckIdx (r + 1)),
      Basis Unit ℂ (LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) :=
    fun T => FiniteDimensional.basisSingleton Unit (hfin T) (w T) (hw0 T)
  refine ⟨?_, fun T => ?_⟩
  · -- (5) の直和から、それらを合わせた `ℂ^{2^{M_col}}` の基底
    refine ⟨((NecSuf.isInternal_range_matrix_proj
      (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj).collectedBasis bT).reindex (Equiv.sigmaPUnit _), fun T => ?_⟩
    simp [Basis.reindex_apply, Equiv.sigmaPUnit, DirectSum.IsInternal.collectedBasis_coe, bT, w]
  · -- 段落の後の鎖: `y = Q̌_ε x` と書いて `VPlus_mulVec_of_mem_range`
    obtain ⟨x, hx⟩ := hvmem T
    rw [← hx, Matrix.toLin'_apply]
    exact VPlus_mulVec_of_mem_range F g hK1 hK2 hs2 hVeq T x
namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-! ## 原文 (5) の `DirectSum.IsInternal` 形 -/

/-- **原文 `check_joint_eigenspace_decomposition` (5)** を必要十分版 `NecSuf.isInternal_range_matrix_proj` の特殊化として得る（具体版は `sum_Qproj_mulVec` と `eq_zero_of_sum_eq_zero`）:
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

/-- **原文 `eigenvalues_of_check_Vprime` の「`V̌'` は対角化可能」**:
`V̌'` の固有ベクトルからなる `ℂ^{2^M}` の基底が存在し、表現行列は対角行列である。 -/
theorem exists_eigenBasis_Vprime (g : CheckIdx M → ℝ) :
    ∃ (b : Basis (Conf M) ℂ (Conf M → ℂ)) (lam : Conf M → ℂ),
      (∀ a, ∃ T : Finset (CheckIdx M), lam a = ((Real.exp (F.gval g T) : ℝ) : ℂ)) ∧
      (∀ a, (F.Vprime g).mulVec (b a) = lam a • b a) ∧
      LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' (F.Vprime g)) = Matrix.diagonal lam :=
  NecSuf.exists_eigenBasis_of_matrix_proj
    (A := F.Vprime g) (Q := F.Qproj) (c := fun T => ((Real.exp (F.gval g T) : ℝ) : ℂ))
    (fun _ _ h => F.Qproj_mul_Qproj_of_ne h) F.sum_Qproj (F.Vprime_mul_Qproj g)

/-- **原文 `eigenvalues_of_check_Vprime` の「相似変換で対角化できる」形**。 -/
theorem exists_conj_diagonal_Vprime (g : CheckIdx M → ℝ) :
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
人手の段落と 1 対 1 の具体版は `ClaimDirectSumAndDiagonalization.lean` の `exists_eigenBasis_VPlus_of_joint_eigenspaces` である。 -/
theorem exists_eigenBasis_VPlus (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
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

/-- **原文 `eigenvalues_of_V_plus` の「相似変換で対角化できる」形**。 -/
theorem exists_conj_diagonal_VPlus (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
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
