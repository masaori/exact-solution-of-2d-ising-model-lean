import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2IntegerMomentumNonzero

namespace Ising2D

variable (P : IsingParam)

/-- **人手証明 `gamma_2_theta_integer_momentum_nonzero` の Step 1**: `a(θ) ≠ 0_ℂ`。 -/
theorem gamma2_integer_step1_a_ne_zero (θ : ℝ) :
    Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ) ≠ 0 := by
  intro ha
  have h10 : (1 : ℂ) = 0 :=
    calc (1 : ℂ)
        = (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ)) *
            ((-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * ((P.const.s2star⁻¹ : ℝ) : ℂ)) :=
          (gamma2_integer_step1_a_mul_b P θ).symm
      _ = 0 * ((-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * ((P.const.s2star⁻¹ : ℝ) : ℂ)) := by
          rw [ha]
      _ = 0 := complex_zero_times_is_zero _
  exact complex_numbers_form_a_field_chain_one_ne_zero h10

end Ising2D
