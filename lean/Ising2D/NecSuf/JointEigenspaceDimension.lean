import Mathlib.LinearAlgebra.Eigenspace.Basic
import Mathlib.LinearAlgebra.FiniteDimensional.Lemmas
import Mathlib.Data.Set.Card

/-!
# 二つの作用素の同時固有空間の次元を、ランク 1 の冪等元の個数として数えるための必要十分な構造

具体版は本文 `trace_of_eigenprojector_of_W_is_multiplicity` と `eigenspace_of_W_is_image_of_eigenprojector`
（`W` の固有空間が固有射影の像であり、その次元が重み 1 の語の個数であること）である。具体版と同じ手順
（単位元の分解 `1 = Σ Q_i` を掛ける、セクターの重みが 0 の項を落とす、固有値が合わない項を落とす、残った項を数える）を、
体 `K` 上のベクトル空間の線型写像について書く。導出は
`Ising2D/EigenvalueProblem/FullSpectrumOfTransferMatrix/SpectrumByCountingFromNecSuf.lean` である。

何が効いているか:

* `Q_i Q_j = 0`（`i ≠ j`）・`Q_i Q_i = Q_i`・`Σ Q_i = 1`。
* `U Q_i = u_i Q_i` が全ての `i` で成り立つこと。`Q_i` と `U` の可換性は、これと `Σ Q_i = 1` から出るので仮定しない。
* `A Q_i = a_i Q_i` が `u_i = ν` の `i` だけで成り立つこと。ほかの `i` では `A` の作用を何も仮定しない。
* `im Q_i` の次元が 1 であること（個数と次元を結ぶ段だけで使う）。
* 体であること。`(u - u_i) Q_i x = 0` から `Q_i x = 0` を出す段と、次元を数える段で使う。

何が効いていないか: 空間全体の有限次元性、`A`・`U` の対角化可能性、`U² = 1`、係数の標数・順序・ノルム。
-/

namespace Ising2D.NecSuf

open Module Module.End

variable {K V ι : Type*} [Field K] [AddCommGroup V] [Module K V] [Fintype ι]
  {A U : Module.End K V} {Q : ι → Module.End K V} {a u : ι → K} {μ ν : K}

/-- 単位元の分解から `x = Σ Q_i x`。 -/
theorem sum_projections_apply (hsum : ∑ i, Q i = 1) (x : V) : ∑ i, Q i x = x := by
  rw [← LinearMap.sum_apply, hsum, Module.End.one_apply]

/-- `Q_j (Σ Q_i y_i) = Q_j y_j`。 -/
theorem projection_apply_sum (horth : ∀ i j, i ≠ j → Q i * Q j = 0) (hidem : ∀ i, Q i * Q i = Q i)
    (y : ι → V) (j : ι) : Q j (∑ i, Q i (y i)) = Q j (y j) := by
  rw [map_sum, Finset.sum_eq_single j]
  · rw [← Module.End.mul_apply, hidem]
  · intro i _ hij
    rw [← Module.End.mul_apply, horth j i hij.symm, LinearMap.zero_apply]
  · intro h
    exact absurd (Finset.mem_univ j) h

/-- `B Q_i = b_i Q_i` が、`x` の成分 `Q_i x` が消えない `i` で成り立てば、`Q_j (B x) = b_j Q_j x`。 -/
theorem projection_apply_eigen (horth : ∀ i j, i ≠ j → Q i * Q j = 0) (hidem : ∀ i, Q i * Q i = Q i)
    (hsum : ∑ i, Q i = 1) {B : Module.End K V} {b : ι → K} {x : V}
    (hB : ∀ i, Q i x = 0 ∨ B * Q i = b i • Q i) (j : ι) : Q j (B x) = b j • Q j x := by
  have hBx : B x = ∑ i, Q i (b i • x) := by
    conv_lhs => rw [← sum_projections_apply hsum x, map_sum]
    refine Finset.sum_congr rfl fun i _ => ?_
    rcases hB i with h | h
    · rw [h, map_zero, map_smul, h, smul_zero]
    · rw [← Module.End.mul_apply, h, LinearMap.smul_apply, map_smul]
  rw [hBx, projection_apply_sum horth hidem, map_smul]

/-- 同時固有空間の元は、`u_i = ν` かつ `a_i = μ` でない `i` の成分が消える。 -/
theorem projection_eq_zero_of_mem_jointEigenspace
    (horth : ∀ i j, i ≠ j → Q i * Q j = 0) (hidem : ∀ i, Q i * Q i = Q i) (hsum : ∑ i, Q i = 1)
    (hU : ∀ i, U * Q i = u i • Q i) (hA : ∀ i, u i = ν → A * Q i = a i • Q i)
    {x : V} (hx : x ∈ eigenspace A μ ⊓ eigenspace U ν) {i : ι} (hi : ¬(u i = ν ∧ a i = μ)) :
    Q i x = 0 := by
  obtain ⟨hxA, hxU⟩ := Submodule.mem_inf.1 hx
  rw [mem_eigenspace_iff] at hxA hxU
  have hzero (j : ι) (hj : u j ≠ ν) : Q j x = 0 := by
    have h := projection_apply_eigen horth hidem hsum (x := x) (fun k => Or.inr (hU k)) j
    rw [hxU, map_smul, ← sub_eq_zero, ← sub_smul] at h
    exact (smul_eq_zero.1 h).resolve_left (sub_ne_zero.2 hj.symm)
  by_cases hν : u i = ν
  · have h := projection_apply_eigen horth hidem hsum (B := A) (b := a) (x := x)
      (fun k => by
        by_cases hk : u k = ν
        · exact Or.inr (hA k hk)
        · exact Or.inl (hzero k hk)) i
    rw [hxA, map_smul, ← sub_eq_zero, ← sub_smul] at h
    exact (smul_eq_zero.1 h).resolve_left (sub_ne_zero.2 fun h' => hi ⟨hν, h'.symm⟩)
  · exact hzero i hν

/-- 同時固有空間は、`u_i = ν` かつ `a_i = μ` である `i` の `im Q_i` の直積と、`x ↦ (Q_i x)_i` で線型同型である。 -/
noncomputable def jointEigenspaceEquiv
    (horth : ∀ i j, i ≠ j → Q i * Q j = 0) (hidem : ∀ i, Q i * Q i = Q i) (hsum : ∑ i, Q i = 1)
    (hU : ∀ i, U * Q i = u i • Q i) (hA : ∀ i, u i = ν → A * Q i = a i • Q i) :
    ↥(eigenspace A μ ⊓ eigenspace U ν) ≃ₗ[K]
      ((i : {i : ι // u i = ν ∧ a i = μ}) → LinearMap.range (Q i.1)) := by
  classical
  refine LinearEquiv.ofBijective
    (LinearMap.pi fun i => (Q i.1).rangeRestrict ∘ₗ Submodule.subtype _) ⟨?_, ?_⟩
  · rw [injective_iff_map_eq_zero]
    intro x hx
    apply Subtype.ext
    rw [← sum_projections_apply hsum (x : V)]
    refine Finset.sum_eq_zero fun i _ => ?_
    by_cases hi : u i = ν ∧ a i = μ
    · exact congrArg Subtype.val (congrFun hx ⟨i, hi⟩)
    · exact projection_eq_zero_of_mem_jointEigenspace horth hidem hsum hU hA x.2 hi
  · intro y
    let z : ι → V := fun i => if hi : u i = ν ∧ a i = μ then (y ⟨i, hi⟩ : V) else 0
    have hz (i : {i : ι // u i = ν ∧ a i = μ}) : Q i.1 (z i.1) = y i := by
      obtain ⟨w, hw⟩ := (y i).2
      have hzi : z i.1 = y i := dif_pos i.2
      rw [hzi, ← hw, ← Module.End.mul_apply, hidem]
    have hz0 (i : ι) (hi : ¬(u i = ν ∧ a i = μ)) : z i = 0 := dif_neg hi
    refine ⟨⟨∑ i, Q i (z i), Submodule.mem_inf.2 ⟨?_, ?_⟩⟩, ?_⟩
    · rw [mem_eigenspace_iff, map_sum, Finset.smul_sum]
      refine Finset.sum_congr rfl fun i _ => ?_
      by_cases hi : u i = ν ∧ a i = μ
      · rw [← Module.End.mul_apply, hA i hi.1, LinearMap.smul_apply, hi.2]
      · rw [hz0 i hi, map_zero, map_zero, smul_zero]
    · rw [mem_eigenspace_iff, map_sum, Finset.smul_sum]
      refine Finset.sum_congr rfl fun i _ => ?_
      by_cases hi : u i = ν ∧ a i = μ
      · rw [← Module.End.mul_apply, hU i, LinearMap.smul_apply, hi.1]
      · rw [hz0 i hi, map_zero, map_zero, smul_zero]
    · funext i
      apply Subtype.ext
      change Q i.1 (∑ i, Q i (z i)) = y i
      rw [projection_apply_sum horth hidem, hz]

/-- **同時固有空間の次元は個数である**: `im Q_i` が全て 1 次元なら、
`{x | A x = μ x, U x = ν x}` の次元は `u_i = ν` かつ `a_i = μ` である `i` の個数に等しい。

English: The dimension of a joint eigenspace of `A` and `U` is the number of indices `i` with the given pair of eigenvalues, for a complete family of idempotents `Q i` onto lines on which `U` acts by scalars and `A` acts by scalars wherever `U` has the chosen eigenvalue. -/
theorem finrank_jointEigenspace_eq_ncard
    (horth : ∀ i j, i ≠ j → Q i * Q j = 0) (hidem : ∀ i, Q i * Q i = Q i) (hsum : ∑ i, Q i = 1)
    (hrank : ∀ i, finrank K (LinearMap.range (Q i)) = 1)
    (hU : ∀ i, U * Q i = u i • Q i) (hA : ∀ i, u i = ν → A * Q i = a i • Q i) :
    finrank K ↥(eigenspace A μ ⊓ eigenspace U ν) = {i : ι | u i = ν ∧ a i = μ}.ncard := by
  classical
  have (i : ι) : FiniteDimensional K (LinearMap.range (Q i)) :=
    FiniteDimensional.of_finrank_pos (by rw [hrank i]; exact one_pos)
  rw [(jointEigenspaceEquiv horth hidem hsum hU hA).finrank_eq, finrank_pi_fintype]
  simp only [hrank, Finset.sum_const, Finset.card_univ, smul_eq_mul, mul_one]
  rw [← Nat.card_eq_fintype_card]
  rfl

/-- **固有空間の、対合による二つの部分への分解**: `U² = 1`・`A U = U A` で 2 が可逆なら、`A` の固有空間の次元は、
`U` の固有値 `1` の部分と `-1` の部分の次元の和である。`x = ½(x + U x) + ½(x - U x)` を使う（2 の可逆性と、
次元の和を取るための固有空間の有限次元性は落とせない）。 -/
theorem finrank_eigenspace_eq_add_of_involution [FiniteDimensional K V] (h2 : (2 : K) ≠ 0)
    (hUU : U * U = 1) (hAU : A * U = U * A) :
    finrank K (eigenspace A μ) =
      finrank K ↥(eigenspace A μ ⊓ eigenspace U 1) +
        finrank K ↥(eigenspace A μ ⊓ eigenspace U (-1)) := by
  have hUUx (x : V) : U (U x) = x := by rw [← Module.End.mul_apply, hUU, Module.End.one_apply]
  have hAUx (x : V) : A (U x) = U (A x) := by
    rw [← Module.End.mul_apply, hAU, Module.End.mul_apply]
  have hinf : (eigenspace A μ ⊓ eigenspace U 1) ⊓ (eigenspace A μ ⊓ eigenspace U (-1)) = ⊥ := by
    rw [eq_bot_iff]
    intro x hx
    simp only [Submodule.mem_inf, mem_eigenspace_iff, one_smul, neg_smul] at hx
    have h : (2 : K) • x = 0 := by
      rw [two_smul]
      nth_rewrite 1 [← hx.1.2]
      rw [hx.2.2, neg_add_cancel]
    exact (smul_eq_zero.1 h).resolve_left h2
  have hsup : (eigenspace A μ ⊓ eigenspace U 1) ⊔ (eigenspace A μ ⊓ eigenspace U (-1)) =
      eigenspace A μ := by
    apply le_antisymm (sup_le inf_le_left inf_le_left)
    intro x hx
    rw [mem_eigenspace_iff] at hx
    refine Submodule.mem_sup.2 ⟨(2 : K)⁻¹ • (x + U x), ?_, (2 : K)⁻¹ • (x - U x), ?_, ?_⟩
    · simp only [Submodule.mem_inf, mem_eigenspace_iff, map_smul, map_add, hAUx, hUUx, hx, one_smul]
      exact ⟨by rw [← smul_add, smul_comm], by rw [add_comm]⟩
    · simp only [Submodule.mem_inf, mem_eigenspace_iff, map_smul, map_sub, hAUx, hUUx, hx, neg_smul,
        one_smul]
      exact ⟨by rw [← smul_sub, smul_comm], by rw [← smul_neg, neg_sub]⟩
    · rw [← smul_add, add_add_sub_cancel, ← two_smul K x, smul_smul, inv_mul_cancel₀ h2, one_smul]
  have h := Submodule.finrank_sup_add_finrank_inf_eq (eigenspace A μ ⊓ eigenspace U 1)
    (eigenspace A μ ⊓ eigenspace U (-1))
  rwa [hinf, hsup, finrank_bot, add_zero] at h

end Ising2D.NecSuf
