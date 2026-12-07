/-
# 定数 `c` の決定（偶セクター）を具体的な `V^{(+)}` について述べた形（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`constant_c_value_even_sector`（`evenEigen_009_claim_constant_c_value_even_sector`）。

人手の主張は、`V_plus_eq_c_check_Vprime` の `V^{(+)} = cV̌'` を満たす `c ∈ ℂ^×` が `((2s_2)^{M/2})_ℂ` であり、すなわち
`V^{(+)} = ((2 sinh 2K_2)^{M/2})_ℂ V̌'` であることを、具体的な `V^{(+)}` と `V̌'` について述べる。`constant_c_value_even_sector_checkFermiSetupOf` は
その形で、`c` を `V_plus_eq_c_check_Vprime` の具体版 `VPlus_eq_smul_checkVprime_of_dual` から取り、準備・Step 1〜5 を `CheckFermiSetup` の
一般の `V̌'` について書いた `constant_c_value_even_sector`（`ClaimConstantCEvenSector.lean`）を当てて `c = ((2s_2)^{M/2})_ℂ` を得たあと、
人手の最後の第二の鎖（`V^{(+)} = cV̌' = ((2 sinh 2K_2)^{M/2})_ℂ V̌'`）を書く。

`V̌'` は章「`A(θ~_μ)` の対角化と `V^{(+)}` の指数表示」の `ψ̌` から作った `CheckFermiSetup`（`checkFermiSetupOf`）の `Vprime` で、
`VPlus_eq_smul_checkVprime_of_dual` の `checkVprime` と同じ行列であること（`checkFermiSetupOf_Vprime`）で付け替える（運ぶ段。人手の証明の行ではない）。
人手の `s_2 = sinh 2K_2` は、Lean の `VPlus`・`V̌'` の引数 `s2` に `Real.sinh (2 * P.K2)` を渡すことで受け持つ。
`s_2 > 0` は `def_second_transfer_matrix_prefactor` の底の正値性 `secondTransferPrefactor_base_pos` から取る。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusDataFromEigenvaluesOfVPlus

namespace Ising2D

variable {M : ℕ}

/-- **人手 `constant_c_value_even_sector`** を具体的な `V^{(+)}` について述べた形: `V^{(+)} = ((2 sinh 2K_2)^{M/2})_ℂ V̌'`。 -/
theorem constant_c_value_even_sector_checkFermiSetupOf (P : IsingParam) (hM : M ≠ 0) :
    VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
      = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := by
  -- `s_2 > 0`（`def_second_transfer_matrix_prefactor` の底 `2s_2 > 0`）
  have hs2 : 0 < Real.sinh (2 * P.K2) := by
    have h := secondTransferPrefactor_base_pos P.K2_pos
    linarith
  -- 主張の `c`: `V_plus_eq_c_check_Vprime` の `V^{(+)} = cV̌'` を満たす `c ∈ ℂ^×`
  obtain ⟨c, -, hc⟩ := VPlus_eq_smul_checkVprime_of_dual P hM
  have hVeq : VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
      = c • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := by
    rw [hc, checkFermiSetupOf_Vprime]                   -- 運ぶ段（二つの `V̌'` は同じ行列）
  -- 準備・Step 1〜5: `c = ((2s_2)^{M/2})_ℂ`
  have hca : c = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) :=
    constant_c_value_even_sector (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1)
      (star_ofReal_self P.K1) (star_ofReal_self P.K2star) hs2 hVeq
  calc VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
      = c • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := hVeq
                                                        -- `V_plus_eq_c_check_Vprime`
    _ = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := by
        rw [hca]                                        -- 上の鎖（`c = ((2 sinh 2K_2)^{M/2})_ℂ`）

end Ising2D
