/-
# 行列式の補足等式を必要十分版から導く（参照用）

本文から移した主張の項目は `structured-latex/notes/claim_items_unused_by_final_theorems.ts` の
`note_Athetatilde_006_claim_det_A_unused_equalities` にある。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimDetATildeUnusedEqualities
import Ising2D.NecSuf.GammaDetIdentity

namespace Ising2D

variable (P : IsingParam)

/-- **必要十分版からの導出**（同じ主張の別証明）: `det A(θ~_μ) = 1` は
`NecSuf.gamma_det_identity`（任意の可換環の多項式恒等式）を ℂ に特殊化したものである。 -/
theorem det_AMat_thetaTilde_eq_one_of_necSuf
    (hdual : P.const.c2 * P.const.s2star = P.const.c2star) (M : ℕ) (μ : ℤ) :
    (AMat P.const (thetaTilde M μ)).det = 1 := by
  set θ := thetaTilde M μ with hθ
  have H1 : (P.const.c1 : ℂ) ^ 2 - (P.const.s1 : ℂ) ^ 2 = 1 := P.c1_sq_sub_s1_sq_inclusion
  have H2 : (P.const.c2star : ℂ) ^ 2 - (P.const.s2star : ℂ) ^ 2 = 1 :=
    P.c2star_sq_sub_s2star_sq_inclusion
  have H3 : (P.const.c2 : ℂ) * (P.const.s2star : ℂ) = (P.const.c2star : ℂ) :=
    c2_mul_s2star_inclusion P.const hdual
  have HPy : (Real.cos θ : ℂ) ^ 2 + (Real.sin θ : ℂ) ^ 2 = 1 := by
    rw [real_inclusion_sq_via_product, real_inclusion_sq_via_product, real_inclusion_add,
      Real.cos_sq_add_sin_sq, Complex.ofReal_one]
      -- 準備の像の読み方の和: `real_inclusion_preserves_sum`
  rw [det_AMat_eq_gamma1_sq_add, gamma2_mul_gamma2_neg_sin_form P.const θ _ rfl, gamma1_eq_inclusion_form]
  linear_combination
    NecSuf.gamma_det_identity (P.const.c1 : ℂ) (P.const.s1 : ℂ) (P.const.c2 : ℂ)
      (P.const.c2star : ℂ) (P.const.s2star : ℂ) (Real.cos θ : ℂ) (Real.sin θ : ℂ)
      HPy H1 H2 H3


end Ising2D
