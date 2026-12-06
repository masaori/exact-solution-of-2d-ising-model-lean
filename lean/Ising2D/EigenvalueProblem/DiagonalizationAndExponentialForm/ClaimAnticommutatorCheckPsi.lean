/-
# `ψ̌` の反交換関係（半整数運動量の CAR）

対応する人手証明のラベル: `anticommutator_of_check_psi`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_003_claim_anticommutator`）

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備（`ψ̌_λ^† = u^-_λ Ž_λ + h Y̌_λ`、`ψ̌_λ = u^+_λ Ž_λ + h Y̌_λ`） | `checkPsiDag`・`checkPsi` の定義（`checkP`・`checkPPlus`・`checkQ`） |
| 準備 1（`[Y̌_μ, Ž_ν]₊ = O`） | `acomm_checkY_checkZ` |
| 準備 2（係数を残した展開） | `acomm_checkZY_lincomb` |
| 準備 3（`δ = 0` の場合） | `checkPsi_car` の場合分けの `δ = 0` の枝 |
| 準備 4・5（`ν = M+1-μ` の場合の係数） | `checkQ_mul_checkQ`・`checkP_mul_checkP_conj` と、`checkPsi_car` の `hdd`・`hpp`・`hdp` |
| 第 1 式・第 3 式・第 2 式 | `checkPsi_car` の 3 つの成分 |

人手の準備 5 は `u^∓_μ u^∓_ν` を `d_μ^{-1} d_ν^{-1}` から求める。Lean は `u^-_μ u^-_ν = -1/(4M)`
（`checkP_mul_checkP_conj`）と `h h = 1/(4M)`（`checkQ_mul_checkQ`）を先に示し、`u^+ = -u^-`
（`checkPPlus_eq_neg_checkP`）で `u^+_μ u^+_ν`・`u^-_μ u^+_ν` へ移す。

係数は `r_μ = |γ_2(θ̃_μ)|`（非負実数）で、`checkR_sq`（`(r:ℂ)^2 = -(γ_2(θ̃_μ)γ_2(-θ̃_μ))`）と
`checkR_conj`（`r_{M+1-μ} = r_μ`）は無条件に成り立つので、平方根の分枝についての仮定は現れない。

## 残っている仮定

`hga : gamma2 K (thetaTilde M μ) ≠ 0` — `gamma_2_theta_tilde_nonzero`。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckFermi
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimAnticommutatorCheckZY
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative

namespace Ising2D

variable {M : ℕ}

/-! ## 準備 5: 係数についてのスカラー恒等式 -/

/-- **人手証明の準備 5 の係数**: `h h = 1/(4M)`。 -/
theorem checkQ_mul_checkQ (hM : M ≠ 0) : checkQ M * checkQ M = 1 / (4 * (M : ℂ)) := by
  have hs : sqrtM M ≠ 0 := sqrtM_ne_zero hM
  have hs2 : sqrtM M ^ 2 = (M : ℂ) := sqrtM_sq M
  rw [checkQ, div_mul_div_comm, one_mul]
  rw [show (2 * sqrtM M) * (2 * sqrtM M) = 4 * sqrtM M ^ 2 by ring, hs2]

/-- **人手証明の準備 5 の係数**: `u^-_μ u^-_{M+1-μ} = -1/(4M)`。

`b_{M+1-μ} = a_μ`（`gamma2_neg_thetaTilde_conj`）、`r_{M+1-μ} = r_μ`（`checkR_conj`）、
`a_μ b_μ = -r_μ^2`（`checkR_sq`）の 3 つだけを使う。 -/
theorem checkP_mul_checkP_conj (K : IsingConst) (hM : M ≠ 0) {μ : ℤ}
    (hga : gamma2 K (thetaTilde M μ) ≠ 0) :
    checkP K M μ * checkP K M ((M : ℤ) + 1 - μ) = -(1 / (4 * (M : ℂ))) := by
  have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.2 hM
  have hs : sqrtM M ≠ 0 := sqrtM_ne_zero hM
  have hs2 : sqrtM M ^ 2 = (M : ℂ) := sqrtM_sq M
  have hr : ((checkR K M μ : ℝ) : ℂ) ≠ 0 := checkR_ne_zero K M hga
  have hr2 : ((checkR K M μ : ℝ) : ℂ) ^ 2
      = -(gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)) := checkR_sq K M μ
  have hab : gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)
      = -(((checkR K M μ : ℝ) : ℂ) ^ 2) := by rw [hr2, neg_neg]
  have hgb : gamma2 K (-thetaTilde M μ) ≠ 0 := by
    intro hz
    have hprod : gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ) ≠ 0 := by
      rw [hab]
      exact neg_ne_zero.mpr (pow_ne_zero 2 hr)
    exact hprod (by rw [hz, mul_zero])
  rw [checkP, checkP, gamma2_neg_thetaTilde_conj K hM μ, checkR_conj K hM μ]
  rw [div_mul_div_comm]
  rw [show (-((checkR K M μ : ℝ) : ℂ)) * (-((checkR K M μ : ℝ) : ℂ))
      = ((checkR K M μ : ℝ) : ℂ) ^ 2 by ring]
  rw [show (2 * sqrtM M * gamma2 K (-thetaTilde M μ)) * (2 * sqrtM M * gamma2 K (thetaTilde M μ))
      = 4 * sqrtM M ^ 2 * (gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)) by ring]
  rw [hs2, hab, hr2, neg_neg]
  field_simp

/-! ## 準備 2: 係数を残した展開 -/

/-- **人手証明の準備 2**: `μ, ν ∈ 𝓜̌`、`u, u', h ∈ ℂ` について
`[u Ž_μ + h Y̌_μ, u' Ž_ν + h Y̌_ν]₊ = ((u u' + h h) ω) I`（`ω = 2M δ_{ν,M+1-μ}`）。 -/
theorem acomm_checkZY_lincomb (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν) (u u' h : ℂ) :
    acomm (u • checkZ M μ + h • checkY M μ) (u' • checkZ M ν + h • checkY M ν)
      = ((u * u' + h * h) * (2 * (M : ℂ) * (if ν = (M : ℤ) + 1 - μ then 1 else 0)))
          • (1 : TensorPow M) := by
  set ω : ℂ := 2 * (M : ℂ) * (if ν = (M : ℤ) + 1 - μ then 1 else 0) with hω
  calc acomm (u • checkZ M μ + h • checkY M μ) (u' • checkZ M ν + h • checkY M ν)
      = acomm (∑ j : Fin 2, ![u, h] j • ![checkZ M μ, checkY M μ] j)
          (∑ k : Fin 2, ![u', h] k • ![checkZ M ν, checkY M ν] k) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- `def_finite_sum_of_matrices` を 2 箇所へ同時適用
    _ = ∑ j : Fin 2, ∑ k : Fin 2, (![u, h] j * ![u', h] k)
          • acomm (![checkZ M μ, checkY M μ] j) (![checkZ M ν, checkY M ν] k) :=
        acomm_sum_smul _ _ _ _        -- `anticommutator_of_finite_sums_of_scalar_multiples`（`r = s = 2`）
    _ = ((u * u') • acomm (checkZ M μ) (checkZ M ν) + (u * h) • acomm (checkZ M μ) (checkY M ν))
          + ((h * u') • acomm (checkY M μ) (checkZ M ν) + (h * h) • acomm (checkY M μ) (checkY M ν)) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- `def_finite_sum_of_matrices` を内側の 2 つと外側の 1 つへ同時適用
    _ = ((u * u') • (ω • (1 : TensorPow M)) + (u * h) • (0 : TensorPow M))
          + ((h * u') • acomm (checkY M μ) (checkZ M ν) + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [acomm_checkZ_checkZ_of_mem hM hμ hν, acomm_checkZ_checkY μ ν,
          acomm_checkY_checkY_of_mem hM hμ hν]
                                      -- `anticommutator_of_check_Z_Y` を 3 箇所へ同時適用
    _ = ((u * u') • (ω • (1 : TensorPow M)) + (u * h) • (0 : TensorPow M))
          + ((h * u') • (0 : TensorPow M) + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [acomm_checkY_checkZ μ ν]  -- 準備 1
    _ = ((u * u') • (ω • (1 : TensorPow M)) + 0) + (0 + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [smul_zero, smul_zero]     -- `scalar_multiple_of_zero_matrix` を 2 箇所へ同時適用
    _ = (u * u') • (ω • (1 : TensorPow M)) + (0 + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [matrix_add_zero_matrix_tensorPow]        -- `matrix_plus_zero_matrix`
    _ = (u * u') • (ω • (1 : TensorPow M)) + (h * h) • (ω • (1 : TensorPow M)) := by
        rw [zero_matrix_plus_matrix_tensorPow]       -- `zero_matrix_plus_matrix`
    _ = ((u * u') * ω) • (1 : TensorPow M) + ((h * h) * ω) • (1 : TensorPow M) := by
        rw [scalar_multiple_is_associative_tensorPow, scalar_multiple_is_associative_tensorPow]
                                      -- `scalar_multiple_is_associative` を 2 箇所へ同時適用
    _ = ((u * u') * ω + (h * h) * ω) • (1 : TensorPow M) := (add_smul _ _ _).symm
                                      -- `finite_sum_of_scalar_multiples_of_one_matrix`（`r = 2`）
    _ = ((u * u' + h * h) * ω) • (1 : TensorPow M) := by
        rw [add_mul]                  -- ℂ の分配法則

/-! ## CAR（原文 `anticommutator_of_check_psi`） -/

/-- **原文 `anticommutator_of_check_psi` の 3 式**。 -/
theorem checkPsi_car (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hga : gamma2 K (thetaTilde M μ) ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsiDag K M ν) = 0
      ∧ acomm (checkPsiDag K M μ) (checkPsi K M ν)
          = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (checkPsi K M μ) (checkPsi K M ν) = 0 := by
  set δ : ℂ := if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0 with hδ
  -- 準備 3（`δ = 0`）と準備 5（`δ = 1`）: `(u^-_μ u^-_ν + h h) ω = 0`
  have hdd : (checkP K M μ * checkP K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = 0 := by
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      rw [hδ, if_pos rfl, checkP_mul_checkP_conj K hM hga, checkQ_mul_checkQ hM]
      ring
    · rw [hδ, if_neg h]; ring
  -- 準備 3 と準備 5: `(u^-_μ u^+_ν + h h) ω = δ`
  have hdp : (checkP K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = δ := by
    rw [checkPPlus_eq_neg_checkP, mul_neg]
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.2 hM
      rw [hδ, if_pos rfl, checkP_mul_checkP_conj K hM hga, checkQ_mul_checkQ hM]
      field_simp
      norm_num
    · rw [hδ, if_neg h]; ring
  -- 準備 3 と準備 5: `(u^+_μ u^+_ν + h h) ω = 0`
  have hpp : (checkPPlus K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = 0 := by
    rw [checkPPlus_eq_neg_checkP, checkPPlus_eq_neg_checkP, neg_mul_neg]
    exact hdd
  refine ⟨?_, ?_, ?_⟩
  · -- 第 1 式
    calc acomm (checkPsiDag K M μ) (checkPsiDag K M ν)
        = acomm (checkP K M μ • checkZ M μ + checkQ M • checkY M μ)
            (checkP K M ν • checkZ M ν + checkQ M • checkY M ν) := rfl
                                      -- `def_check_fermi` を 2 箇所へ同時適用
      _ = ((checkP K M μ * checkP K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ))
            • (1 : TensorPow M) := acomm_checkZY_lincomb hM hμ hν _ _ _   -- 準備 2
      _ = (0 : ℂ) • (1 : TensorPow M) := by rw [hdd]
      _ = 0 := zero_smul_tensorPow _  -- `zero_scalar_multiple_is_zero_matrix`
  · -- 第 2 式
    calc acomm (checkPsiDag K M μ) (checkPsi K M ν)
        = acomm (checkP K M μ • checkZ M μ + checkQ M • checkY M μ)
            (checkPPlus K M ν • checkZ M ν + checkQ M • checkY M ν) := rfl
                                      -- `def_check_fermi` を 2 箇所へ同時適用
      _ = ((checkP K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ))
            • (1 : TensorPow M) := acomm_checkZY_lincomb hM hμ hν _ _ _   -- 準備 2
      _ = δ • (1 : TensorPow M) := by rw [hdp]
  · -- 第 3 式
    calc acomm (checkPsi K M μ) (checkPsi K M ν)
        = acomm (checkPPlus K M μ • checkZ M μ + checkQ M • checkY M μ)
            (checkPPlus K M ν • checkZ M ν + checkQ M • checkY M ν) := rfl
                                      -- `def_check_fermi` を 2 箇所へ同時適用
      _ = ((checkPPlus K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ))
            • (1 : TensorPow M) := acomm_checkZY_lincomb hM hμ hν _ _ _   -- 準備 2
      _ = (0 : ℂ) • (1 : TensorPow M) := by rw [hpp]
      _ = 0 := zero_smul_tensorPow _  -- `zero_scalar_multiple_is_zero_matrix`

/-- **原文第 1 式**: `[ψ̌_μ^†, ψ̌_ν^†]₊ = 0`。 -/
theorem acomm_checkPsiDag_checkPsiDag (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hga : gamma2 K (thetaTilde M μ) ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsiDag K M ν) = 0 :=
  (checkPsi_car K hM hμ hν hga).1

/-- **原文第 2 式**: `[ψ̌_μ^†, ψ̌_ν]₊ = δ_{ν, M+1-μ} I`。 -/
theorem acomm_checkPsiDag_checkPsi (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hga : gamma2 K (thetaTilde M μ) ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsi K M ν)
      = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M) :=
  (checkPsi_car K hM hμ hν hga).2.1

/-- **原文第 3 式**: `[ψ̌_μ, ψ̌_ν]₊ = 0`。 -/
theorem acomm_checkPsi_checkPsi (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hga : gamma2 K (thetaTilde M μ) ≠ 0) :
    acomm (checkPsi K M μ) (checkPsi K M ν) = 0 :=
  (checkPsi_car K hM hμ hν hga).2.2

end Ising2D
