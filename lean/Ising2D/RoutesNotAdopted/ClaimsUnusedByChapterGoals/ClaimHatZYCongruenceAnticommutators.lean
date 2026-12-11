/-
本文の主張に含まれない合同式版の反交換関係。後続の証明は添字集合上の具体版を使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimAnticommutatorOfHatZY

namespace Ising2D

variable {M : ℕ}

/-! ## 第 1・3 式の合同式版（`μ, ν ∈ ℤ`。本文の 1〜13 行目） -/

/-- **`anticommutator_of_hat_Z_Y`** 第 1 式（合同式版）: `[Ẑ_μ, Ẑ_ν]₊ = 2M δ^M_{(μ+ν,0)} I`。
本文の第 1 式の 1〜13 行目に 1 段ずつ対応し、最後の 2 段は本文の 15・16 行目を `δ^{(M_col)}_{(μ+ν,0)}` のまま当てたもの。 -/
theorem acomm_integerHatZ_integerHatZ (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  have hM0 : M ≠ 0 := hM
  calc acomm (integerHatZ M μ) (integerHatZ M ν)
      -- (∵ def_integer_momentum_hatZ を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j) (∑ k : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Z k) := by
        rw [integerHatZ, integerHatZ]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = N))
    _ = ∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • acomm (Z j) (Z k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 2Iδ を、2_ℂ I の δ 倍と書いた)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • (deltaM j k • ((2 : ℂ) • (1 : TensorPow M))) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        rw [anticomm_Z_Z, two_mul_smul_one_eq_smul_two_smul_one]
      -- (∵ scalar_multiple_is_associative を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          ((Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        exact scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 j へ同時適用)
    _ = ∑ j : Fin M,
          (∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix)
    _ = (∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k)
          • ((2 : ℂ) • (1 : TensorPow M)) :=
        finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_with_single_nonzero_term を各 j へ n = j で同時適用。k ≠ j の項は準備 1 の鎖で 0_ℂ)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j j) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_with_single_nonzero_term_fintype
          (fun k => (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) j
          (fun k hk => hatZY_index_diagonal_phase_mul_delta_of_ne μ ν (Ne.symm hk))
      -- (∵ 準備 1 を各 j へ同時適用)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * 1) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [hatZY_index_diagonal_delta_self j]
      -- (∵ 1_ℂ は積の単位元 (complex_numbers_form_a_field))
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_numbers_form_a_field_mul_one]
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = ((M : ℂ) * deltaMod M (-(μ + ν)) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [exp_sum_as_I_mul_real hM0]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * deltaMod M (μ + ν) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ scalar_multiple_is_associative)
    _ = (((M : ℂ) * (deltaMod M (μ + ν) 0)) * 2) • (1 : TensorPow M) :=
        scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ ℂ の積の結合律と交換律。complex_numbers_form_a_field)
    _ = (2 * (M : ℂ) * (deltaMod M (μ + ν) 0)) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm _ 2, ← complex_numbers_form_a_field_mul_assoc]

/-- **`anticommutator_of_hat_Z_Y`** 第 3 式（合同式版）: `[Ŷ_μ, Ŷ_ν]₊ = 2M δ^M_{(μ+ν,0)} I`。
本文の第 3 式の 1〜13 行目に 1 段ずつ対応し、最後の 2 段は本文の 15・16 行目を `δ^{(M_col)}_{(μ+ν,0)}` のまま当てたもの。 -/
theorem acomm_integerHatY_integerHatY (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  have hM0 : M ≠ 0 := hM
  calc acomm (integerHatY M μ) (integerHatY M ν)
      -- (∵ def_integer_momentum_hatY を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j) (∑ k : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Y k) := by
        rw [integerHatY, integerHatY]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = N))
    _ = ∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • acomm (Y j) (Y k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 2Iδ を、2_ℂ I の δ 倍と書いた)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • (deltaM j k • ((2 : ℂ) • (1 : TensorPow M))) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        rw [anticomm_Y_Y, two_mul_smul_one_eq_smul_two_smul_one]
      -- (∵ scalar_multiple_is_associative を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          ((Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        exact scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 j へ同時適用)
    _ = ∑ j : Fin M,
          (∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix)
    _ = (∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k)
          • ((2 : ℂ) • (1 : TensorPow M)) :=
        finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_with_single_nonzero_term を各 j へ n = j で同時適用。k ≠ j の項は準備 1 の鎖で 0_ℂ)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j j) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_with_single_nonzero_term_fintype
          (fun k => (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) j
          (fun k hk => hatZY_index_diagonal_phase_mul_delta_of_ne μ ν (Ne.symm hk))
      -- (∵ 準備 1 を各 j へ同時適用)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * 1) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [hatZY_index_diagonal_delta_self j]
      -- (∵ 1_ℂ は積の単位元 (complex_numbers_form_a_field))
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_numbers_form_a_field_mul_one]
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = ((M : ℂ) * deltaMod M (-(μ + ν)) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [exp_sum_as_I_mul_real hM0]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * deltaMod M (μ + ν) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ scalar_multiple_is_associative)
    _ = (((M : ℂ) * (deltaMod M (μ + ν) 0)) * 2) • (1 : TensorPow M) :=
        scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ ℂ の積の結合律と交換律。complex_numbers_form_a_field)
    _ = (2 * (M : ℂ) * (deltaMod M (μ + ν) 0)) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm _ 2, ← complex_numbers_form_a_field_mul_assoc]

end Ising2D
