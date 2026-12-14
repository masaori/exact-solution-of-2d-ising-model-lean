/- `Matrix.single` で作る行列単位の成分証明。本文はクロネッカー積の行列単位を用いる。 -/
import Ising2D.Representation

namespace Ising2D

variable {M : ℕ}

/-- 参照用: `Matrix.single` の行列単位の積公式。 -/
theorem E_mul_E (I J K L : Conf M) :
    E I J * E K L = if J = K then E I L else 0 := by
  have hE : ∀ A B P Q : Conf M, E A B P Q = if A = P ∧ B = Q then 1 else 0 :=
    fun A B P Q => Matrix.single_apply A B 1 P Q
  ext P Q
  rw [Matrix.mul_apply]
  by_cases h : J = K
  · rw [if_pos h, Finset.sum_eq_single J]
    · rw [hE, hE, hE, ← h]
      by_cases hP : I = P <;> by_cases hQ : L = Q <;> simp [hP, hQ]
    · intro R _ hR
      rw [hE, if_neg (fun hc => hR hc.2.symm), zero_mul]
    · intro hJ; exact absurd (Finset.mem_univ J) hJ
  · rw [if_neg h, Matrix.zero_apply]
    refine Finset.sum_eq_zero fun R _ => ?_
    rw [hE, hE]
    by_cases hR : J = R
    · have h2 : ¬(K = R ∧ L = Q) := fun hc => h (hR.trans hc.1.symm)
      rw [if_neg h2, mul_zero]
    · rw [if_neg (fun hc => hR hc.2), zero_mul]

/-- 参照用: `Matrix.single` の行列単位による単位行列の展開。 -/
theorem one_eq_sum_E : (1 : TensorPow M) = ∑ P : Conf M, E P P := by
  have hE : ∀ A B P Q : Conf M, E A B P Q = if A = P ∧ B = Q then 1 else 0 :=
    fun A B P Q => Matrix.single_apply A B 1 P Q
  ext P Q
  rw [Matrix.sum_apply, Matrix.one_apply, Finset.sum_eq_single P]
  · rw [hE]
    by_cases h : P = Q <;> simp [h]
  · intro R _ hR
    rw [hE, if_neg (fun hc => hR hc.1)]
  · intro hP; exact absurd (Finset.mem_univ P) hP

end Ising2D
