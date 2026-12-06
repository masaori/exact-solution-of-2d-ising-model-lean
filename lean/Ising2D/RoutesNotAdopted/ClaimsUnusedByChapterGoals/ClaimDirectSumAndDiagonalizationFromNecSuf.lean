/-
# 参照用経路の固有ベクトル基底の導出

複素行列の固有関係を、有限次元の基底の一般論で読む。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimDirectSumAndDiagonalization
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
    refine ⟨(F.isInternal_range_Qproj.collectedBasis bT).reindex (Equiv.sigmaPUnit _), fun T => ?_⟩
    simp [Basis.reindex_apply, Equiv.sigmaPUnit, DirectSum.IsInternal.collectedBasis_coe, bT, w]
  · -- 段落の後の鎖: `y = Q̌_ε x` と書いて `VPlus_mulVec_of_mem_range`
    obtain ⟨x, hx⟩ := hvmem T
    rw [← hx, Matrix.toLin'_apply]
    exact VPlus_mulVec_of_mem_range F g hK1 hK2 hs2 hVeq T x

end Ising2D
