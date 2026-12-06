/-
# 共役作用 `T_g`・`T_{(V)}` と行ベクトル記法（必要十分版からの導出）

具体版 `DefinitionTgAndTV.lean` の `Ising2D.ActsBy`・`Ising2D.TConj`・`Ising2D.TV` と、必要十分版
`Ising2D/NecSuf/TVActionSandwich.lean` の `NecSuf.ActsBy'`・`NecSuf.TConj'`・`NecSuf.TV'` は、同じ式で定義した同じものである
（具体版の `TConj`・`TV`・`ActsBy` は写像 `A → A` の上の素の定義、必要十分版の `TConj'`・`TV'` は同じ式の ℂ 線型写像で、
必要十分版の側を写像として見て比べる）。必要十分版の主張（`NecSuf.actsBy_TV_sandwich`）から具体版を導くときは、この一致で読み替える。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV
import Ising2D.NecSuf.TVActionSandwich

namespace Ising2D

/-- 具体版の行ベクトル記法の述語は、必要十分版の述語と一致する（同じ式の定義）。 -/
theorem actsBy_iff_actsBy_necSuf {A : Type*} [AddCommMonoid A] [Module ℂ A]
    (T : A →ₗ[ℂ] A) (z y : A) (B : Matrix (Fin 2) (Fin 2) ℂ) :
    ActsBy (⇑T) z y B ↔ NecSuf.ActsBy' T z y B :=
  Iff.rfl

/-- 具体版の線型性の述語 `PreservesLinComb T` を満たす写像を、必要十分版が受け取る ℂ 線型写像として見たもの
（`T(X + W) = T(1X + 1W)`、`T(cX) = T(cX + 0X)` による）。 -/
def PreservesLinComb.toLinearMapNecSuf {A : Type*} [AddCommMonoid A] [Module ℂ A] {T : A → A}
    (hT : PreservesLinComb T) : A →ₗ[ℂ] A where
  toFun := T
  map_add' X W := by
    have h := hT 1 1 X W
    simpa only [one_smul] using h
  map_smul' c X := by
    have h := hT c 0 X X
    simpa only [zero_smul, add_zero, RingHom.id_apply] using h

@[simp]
theorem PreservesLinComb.toLinearMapNecSuf_apply {A : Type*} [AddCommMonoid A] [Module ℂ A] {T : A → A}
    (hT : PreservesLinComb T) (X : A) : hT.toLinearMapNecSuf X = T X := rfl

section Conj

variable {𝔸 : Type*} [Ring 𝔸] [Algebra ℂ 𝔸]

/-- 具体版の `T_g` は、必要十分版の `T_g` を写像として見たものと一致する（同じ式 `X ↦ g X g⁻¹`）。 -/
theorem TConj_eq_TConj_necSuf (g : 𝔸ˣ) :
    TConj g = ⇑(NecSuf.TConj' g) :=
  funext fun _ => rfl

/-- 具体版の `T_{(V)}` は、必要十分版の `T_{(V)}` を写像として見たものと一致する（同じ 3 つの合成）。 -/
theorem TV_eq_TV_necSuf (g₁ g₂ : 𝔸ˣ) :
    TV g₁ g₂ = ⇑(NecSuf.TV' g₁ g₂) :=
  funext fun _ => rfl

end Conj

end Ising2D
