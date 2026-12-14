/-
# 一般の環での共役写像の合成則

本文の行列についての合成則は、複素行列の具体的な積と逆行列の計算から示す。
この一般の環への拡張は最終定理の証明では使わない。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV
import Mathlib.Tactic.NoncommRing

namespace Ising2D

variable {A : Type*} [Ring A]

/-- 合成則 `T_g ∘ T_h = T_{g h}`（原文 `conjugation_is_ring_homomorphism` (3) の言い換え）。
`(gh)^{-1} = h^{-1}g^{-1}` と行列の積の結合律による。 -/
theorem TConj_trans (g h : Aˣ) : TConj g ∘ TConj h = TConj (g * h) := by
  funext x
  change TConj g (TConj h x) = TConj (g * h) x
  rw [TConj_apply, TConj_apply, TConj_apply]
  rw [show (g * h)⁻¹ = h⁻¹ * g⁻¹ by simp]
  simp only [Units.val_mul]
  noncomm_ring

end Ising2D
