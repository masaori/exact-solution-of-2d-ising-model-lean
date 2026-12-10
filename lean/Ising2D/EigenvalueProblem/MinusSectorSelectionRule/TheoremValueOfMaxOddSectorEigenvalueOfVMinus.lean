/-
# `Λ̂_{(1,…,1,0)} = Λ^{(0)}_{M_col} exp(−½(e(0) + |e(0)|))`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_theorem_value_of_max_odd_sector_eigenvalue_of_V_minus`、
ラベル **`value_of_max_odd_sector_eigenvalue_of_V_minus`**）

具体版は本文の鎖を、`HatFermiSetup`（`Λ̂_ε` は `minusLambda`、`ĝ` は `gval`）の上に一行ずつ置く。人手の `ε° = (1,…,1,0)` は
`max_odd_sector_eigenvalue_of_V_minus` の具体版の `hatOddSectorMaxWord` である。人手の `Λ^{(δ)}_{M_col}`（`def_Lambda_delta_M`）は `LambdaM P δ M`、
`e(0)`（`def_zero_mode_energy`）は `zeroModeEnergy P`、`|·|`（`def_real_absolute_value`）は `|·|`、`γ`（`def_gamma_theta`）は `gammaFn`、
`θ_μ`（`def_theta_integer_momentum`）は `thetaInteger` である。前置きの `K_1, K_2 ∈ ℝ_{>0}` は `HatFermiSetup` の `P` が、
`M_col ∈ ℤ_{≥2}` は Lean の `r + 2` が持つ。`½` は `1 / 2` である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備の `S° := Σ_{μ=1}^{M_col−1} γ(θ_μ)` を、`Lambda_zero_via_integer_momentum_energies` の具体版と同じ `ℕ` の添字の和で書く | `sum_gamma_castSucc_eq_sum_Icc` |
| 準備の `Λ̂_{ε°} = P exp(ĝ(ε°))` | `minusLambda_hatOddSectorMaxWord_eq_prefactor_mul_exp_gval` |
| Step 1（`ĝ(ε°) = ½S° − ½e(0)` の 13 行の鎖） | `gval_hatOddSectorMaxWord_eq` |
| (1)（8 行の鎖） | `hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp` |
| (2) の `e(0) ≤ 0` の場合（`e(0) + |e(0)| = 0` の二つの鎖と 6 行の鎖） | `zeroModeEnergy_add_abs_eq_zero_of_nonpos`・`hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_of_nonpos` |
| (2) の `e(0) ≥ 0` の場合（7 行の鎖） | `hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp_neg_of_nonneg` |
| (1)(2) と、主張の最後の段落（`max_odd_sector_eigenvalue_of_V_minus` より (1) の値が `𝓔^{(−)}` の最大） | `Ising2D.HatFermiSetup.value_of_max_odd_sector_eigenvalue_of_V_minus`（主の宣言） |

- 準備の `S°` は、Lean では Step 1 の鎖の中では `Σ_{j : Fin (M_col − 1)} γ(θ_{j+1})`（`max_odd_sector_eigenvalue_of_V_minus` の具体版と同じ添字）で、
  (1) の鎖の「`S°` の置き方」の行で `Lambda_zero_via_integer_momentum_energies` の具体版の `Σ_{μ ∈ {1,…,M_col−1}}`（`ℕ` の添字 `μ` の像
  `ι_{ℕ→ℤ}(μ)`）へ付け替える（`sum_gamma_castSucc_eq_sum_Icc`。Lean だけの段）。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremMaxOddSectorEigenvalueOfVMinus
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimLambdaZeroViaIntegerMomentumEnergies
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealOneMinusHalfIsHalf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealSumOfTwoEqualTermsIsTwice
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwiceQuotientByTwoIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero

namespace Ising2D

open Matrix HatFermiSetup

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus`** の準備の `S° := Σ_{μ=1}^{M_col−1} γ(θ_μ)` の二つの書き方の一致（Lean だけの段）:
添字 `j : Fin (M_col − 1)` の像 `hatIdxOfFin (Fin.castSucc j)`（整数 `j + 1`）の和と、`ℕ` の添字 `μ ∈ {1,…,M_col−1}` の像 `ι_{ℕ→ℤ}(μ)` の和。 -/
theorem sum_gamma_castSucc_eq_sum_Icc (P : IsingParam) (r : ℕ) :
    ∑ j : Fin (r + 1), gammaFn P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
      = ∑ μ ∈ Finset.Icc 1 ((r + 2) - 1), gammaFn P (thetaInteger (r + 2) (inclusionNNtoZZ μ)) := by
  have hval : ∀ j : Fin (r + 1),
      (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1 = inclusionNNtoZZ ((j : ℕ) + 1) := by
    intro j
    rw [hatIdxOfFin_castSucc_val_eq, inclusionNNtoZZ_eq_natCast]
    push_cast
    rfl
  simp only [hval]
  rw [Fin.sum_univ_eq_sum_range (fun k => gammaFn P (thetaInteger (r + 2) (inclusionNNtoZZ (k + 1)))) (r + 1),
    show (r + 2) - 1 = r + 1 by omega, Finset.range_eq_Ico,
    Finset.sum_Ico_add' (fun μ => gammaFn P (thetaInteger (r + 2) (inclusionNNtoZZ μ))) 0 (r + 1) 1, zero_add,
    Finset.Ico_add_one_right_eq_Icc]

namespace HatFermiSetup

variable {r : ℕ} (F : HatFermiSetup (r + 2))

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus`** の準備: `ĝ`（`eigenvalues_of_hat_Vprime`）と `Λ̂_δ`（`eigenvalues_of_V_minus`）の定義より
`Λ̂_{ε°} = P exp(ĝ(ε°))`（`P := (2 sinh 2K_2)^{M_col/2}`）。 -/
theorem minusLambda_hatOddSectorMaxWord_eq_prefactor_mul_exp_gval :
    F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2))
      = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) * Real.exp (F.gval (hatOddSectorMaxWord (r + 2))) := by
  rw [F.minusLambda_eq_explicit_sum F.P.K2 _]           -- `eigenvalues_of_V_minus` の `Λ̂_δ` の定義（`δ → ε°`）
  rw [F.hatGval_eq_sum_fin _]                           -- `eigenvalues_of_hat_Vprime` の `ĝ` の定義（`ε → ε°`）

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus`** の Step 1: `ĝ(ε°) = ½S° − ½e(0)`（13 行の鎖）。 -/
theorem gval_hatOddSectorMaxWord_eq :
    F.gval (hatOddSectorMaxWord (r + 2))
      = 1 / 2 * (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1))
        - 1 / 2 * zeroModeEnergy F.P := by
  set W := hatOddSectorMaxWord (r + 2)
  set e : Fin (r + 2) → ℝ := fun j => hatEpsilon F.P (r + 2) (hatIdxOfFin j).1
  set b : Fin (r + 2) → ℝ := fun j => if hatIdxOfFin j ∈ W then (1 : ℝ) else 0
  set γ : Fin (r + 1) → ℝ := fun j => gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
  calc F.gval W
      = ∑ j, e j * (b j - 1 / 2) := F.hatGval_eq_sum_fin W
                                                        -- `eigenvalues_of_hat_Vprime` の `ĝ` の定義
    _ = (∑ j : Fin (r + 1), e (Fin.castSucc j) * (b (Fin.castSucc j) - 1 / 2))
          + e (Fin.last (r + 1)) * (b (Fin.last (r + 1)) - 1 / 2) :=
          Fin.sum_univ_castSucc _                       -- `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）
    _ = (∑ j : Fin (r + 1), γ j * (b (Fin.castSucc j) - 1 / 2))
          + zeroModeEnergy F.P * (b (Fin.last (r + 1)) - 1 / 2) := by
          simp only [e, γ, hatEpsilon_hatIdxOfFin_castSucc, hatEpsilon_hatIdxOfFin_last]
                                                        -- `def_hat_epsilon` を各項へ同時に
    _ = (∑ j : Fin (r + 1), γ j * (1 - 1 / 2)) + zeroModeEnergy F.P * (0 - 1 / 2) := by
          simp only [b, W, if_pos (hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord _),
            if_neg (hatIdxOfFin_last_notMem_hatOddSectorMaxWord r)]
                                                        -- `ε°` の定義を各項へ同時に
    _ = (∑ j : Fin (r + 1), γ j * (1 / 2)) + zeroModeEnergy F.P * (0 - 1 / 2) := by
          rw [real_one_minus_half_is_half]              -- `real_one_minus_half_is_half` を各項へ同時に
    _ = (∑ j : Fin (r + 1), 1 / 2 * γ j) + zeroModeEnergy F.P * (0 - 1 / 2) := by
          simp only [mul_comm (γ _) (1 / 2 : ℝ)]        -- ℝ の乗法の交換律を各項へ同時に（`set_and_algebra_notation`）
    _ = 1 / 2 * (∑ j : Fin (r + 1), γ j) + zeroModeEnergy F.P * (0 - 1 / 2) := by
          rw [finite_sum_of_real_scalar_multiples_fintype]
                                                        -- `finite_sum_of_real_scalar_multiples`（`m → M_col − 1, c → ½`）
    _ = 1 / 2 * (∑ j : Fin (r + 1), γ j) + zeroModeEnergy F.P * (0 + (-(1 / 2))) := by
          rw [sub_eq_add_neg (0 : ℝ)]                   -- `def_real_difference`（`y → 0, z → ½`）
    _ = 1 / 2 * (∑ j : Fin (r + 1), γ j) + zeroModeEnergy F.P * (-(1 / 2)) := by
          rw [zero_add]                                 -- `0` は ℝ の加法の単位元（`set_and_algebra_notation`）
    _ = 1 / 2 * (∑ j : Fin (r + 1), γ j) + (-(zeroModeEnergy F.P * (1 / 2))) := by
          rw [real_times_negation_is_negation_of_product]
                                                        -- `real_times_negation_is_negation_of_product`（`x → e(0), t → ½`）
    _ = 1 / 2 * (∑ j : Fin (r + 1), γ j) + (-(1 / 2 * zeroModeEnergy F.P)) := by
          rw [mul_comm (zeroModeEnergy F.P)]            -- ℝ の乗法の交換律（`set_and_algebra_notation`）
    _ = 1 / 2 * (∑ j : Fin (r + 1), γ j) - 1 / 2 * zeroModeEnergy F.P := (sub_eq_add_neg _ _).symm
                                                        -- `def_real_difference`（`y → ½S°, z → ½e(0)`）を右辺から左辺へ

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus` (1)**: `Λ̂_{ε°} = Λ^{(0)}_{M_col} exp(−½(e(0) + |e(0)|))`（8 行の鎖）。 -/
theorem hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp :
    F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2))
      = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) := by
  set S := ∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
    with hSdef
  set P := (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  set e0 := zeroModeEnergy F.P
  calc F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2))
      = P * Real.exp (F.gval (hatOddSectorMaxWord (r + 2))) :=
        F.minusLambda_hatOddSectorMaxWord_eq_prefactor_mul_exp_gval
                                                        -- 準備
    _ = P * Real.exp (1 / 2 * S - 1 / 2 * e0) := by rw [F.gval_hatOddSectorMaxWord_eq]
                                                        -- Step 1
    _ = P * Real.exp (1 / 2 * (S + |e0|) + (-(1 / 2 * (e0 + |e0|)))) := by
        congr 2
        ring                                            -- ℝ の分配律・加法の結合律・交換律と `½|e(0)| + (−½|e(0)|) = 0`（`set_and_algebra_notation`）
    _ = P * (Real.exp (1 / 2 * (S + |e0|)) * Real.exp (-(1 / 2 * (e0 + |e0|)))) := by
        rw [real_scalar_exp_product]                    -- `scalar_exp_product`（`K → ℝ`）を右辺から左辺へ
    _ = (P * Real.exp (1 / 2 * (S + |e0|))) * Real.exp (-(1 / 2 * (e0 + |e0|))) := (mul_assoc _ _ _).symm
                                                        -- ℝ の乗法の結合律（`set_and_algebra_notation`）
    _ = ((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) *
            Real.exp (1 / 2 * ((∑ μ ∈ Finset.Icc 1 ((r + 2) - 1),
              gammaFn F.P (thetaInteger (r + 2) (inclusionNNtoZZ μ))) + |e0|)))
          * Real.exp (-(1 / 2 * (e0 + |e0|))) := by
        rw [hSdef, sum_gamma_castSucc_eq_sum_Icc]       -- `P`・`S°` の置き方（`S°` の和の添字の付け替えは Lean だけの段）
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (e0 + |e0|))) := by
        rw [Lambda_zero_via_integer_momentum_energies F.P (r + 2) F.hM]
                                                        -- `Lambda_zero_via_integer_momentum_energies` を右辺から左辺へ

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus` (2)** の `e(0) ≤ 0` の場合の前半: `e(0) + |e(0)| = 0`
（`e(0) < 0` と `e(0) = 0` の二つの鎖）。 -/
theorem zeroModeEnergy_add_abs_eq_zero_of_nonpos (P : IsingParam) (h : zeroModeEnergy P ≤ 0) :
    zeroModeEnergy P + |zeroModeEnergy P| = 0 := by
  rcases lt_or_eq_of_le h with hlt | heq
  · calc zeroModeEnergy P + |zeroModeEnergy P|
        = zeroModeEnergy P + (-zeroModeEnergy P) := by rw [abs_of_neg hlt]
                                                        -- `def_real_absolute_value`（`q < 0`）（`q → e(0)`）
      _ = 0 := add_neg_cancel _                         -- ℝ の加法の逆元（`set_and_algebra_notation`）
  · calc zeroModeEnergy P + |zeroModeEnergy P|
        = zeroModeEnergy P + zeroModeEnergy P := by rw [abs_of_nonneg (le_of_eq heq.symm)]
                                                        -- `def_real_absolute_value`（`q ≥ 0`）（`q → e(0)`）
      _ = 0 + 0 := by rw [heq]                          -- `e(0) = 0`
      _ = 0 := add_zero 0                               -- `0` は ℝ の加法の単位元（`set_and_algebra_notation`）

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus` (2)** の `e(0) ≤ 0` の場合: `Λ̂_{ε°} = Λ^{(0)}_{M_col}`（6 行の鎖）。 -/
theorem hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_of_nonpos (h : zeroModeEnergy F.P ≤ 0) :
    F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) = LambdaM F.P 0 (r + 2) :=
  calc F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2))
      = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) :=
        F.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp
                                                        -- (1)
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * 0)) := by
        rw [zeroModeEnergy_add_abs_eq_zero_of_nonpos F.P h]
                                                        -- `e(0) + |e(0)| = 0`
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-0) := by rw [real_times_zero_is_zero]
                                                        -- `real_times_zero_is_zero`（`x → ½`）
    _ = LambdaM F.P 0 (r + 2) * Real.exp 0 := by rw [real_negation_of_zero_is_zero]
                                                        -- `real_negation_of_zero_is_zero`
    _ = LambdaM F.P 0 (r + 2) * 1 := by rw [real_scalar_exp_zero]
                                                        -- `scalar_exp_zero`（`K → ℝ`）
    _ = LambdaM F.P 0 (r + 2) := mul_one _              -- `1` は ℝ の乗法の単位元（`set_and_algebra_notation`）

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus` (2)** の `e(0) ≥ 0` の場合: `Λ̂_{ε°} = Λ^{(0)}_{M_col} exp(−e(0))`（7 行の鎖）。 -/
theorem hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp_neg_of_nonneg (h : 0 ≤ zeroModeEnergy F.P) :
    F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) = LambdaM F.P 0 (r + 2) * Real.exp (-zeroModeEnergy F.P) :=
  calc F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2))
      = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) :=
        F.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp
                                                        -- (1)
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + zeroModeEnergy F.P))) := by
        rw [abs_of_nonneg h]                            -- `def_real_absolute_value`（`q ≥ 0`）（`q → e(0)`）
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (2 * zeroModeEnergy F.P))) := by
        rw [real_sum_of_two_equal_terms_is_twice]       -- `real_sum_of_two_equal_terms_is_twice`（`a → e(0)`）
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-((1 / 2 * 2) * zeroModeEnergy F.P)) := by
        rw [mul_assoc]                                  -- ℝ の乗法の結合律（`set_and_algebra_notation`）
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-((2 * (1 / 2)) * zeroModeEnergy F.P)) := by
        rw [mul_comm (1 / 2 : ℝ) 2]                     -- ℝ の乗法の交換律（`set_and_algebra_notation`）
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-(1 * zeroModeEnergy F.P)) := by
        rw [real_twice_quotient_by_two_is_original 1]   -- `real_twice_quotient_by_two_is_original`（`b → 1`）
    _ = LambdaM F.P 0 (r + 2) * Real.exp (-zeroModeEnergy F.P) := by rw [one_mul]
                                                        -- `1` は ℝ の乗法の単位元（`set_and_algebra_notation`）

/-- **本文 `value_of_max_odd_sector_eigenvalue_of_V_minus`**（主の宣言）: `K_1, K_2 ∈ ℝ_{>0}`（`F.P`）、`M_col = r + 2 ≥ 2`、
`ε° = (1,…,1,0)`（`max_odd_sector_eigenvalue_of_V_minus` の `hatOddSectorMaxWord`）について
(1) `Λ̂_{ε°} = Λ^{(0)}_{M_col} exp(−½(e(0) + |e(0)|))`、
(2) `e(0) ≤ 0` なら `Λ̂_{ε°} = Λ^{(0)}_{M_col}`、`e(0) ≥ 0` なら `Λ̂_{ε°} = Λ^{(0)}_{M_col} exp(−e(0))`、
主張の最後の段落: `max_odd_sector_eigenvalue_of_V_minus` より、(1) の値が `𝓔^{(−)}`（`𝓕^{(−)}` に固有ベクトルを持つ `V^{(−)}` の固有値）の
最大である（`𝓔^{(−)}` の元であり、`𝓔^{(−)}` のどの元も (1) の値以下の実数の像である）。 -/
theorem value_of_max_odd_sector_eigenvalue_of_V_minus :
    F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2))
        = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) ∧
    (zeroModeEnergy F.P ≤ 0 → F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) = LambdaM F.P 0 (r + 2)) ∧
    (0 ≤ zeroModeEnergy F.P →
      F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) = LambdaM F.P 0 (r + 2) * Real.exp (-zeroModeEnergy F.P)) ∧
    (((LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) : ℝ) : ℂ)
        ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 ∧
      ∀ lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2,
        ∃ t : ℝ, lam = (t : ℂ) ∧
          t ≤ LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|)))) := by
  have h1 := F.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp
  refine ⟨h1, F.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_of_nonpos,
    F.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp_neg_of_nonneg, ?_⟩
  rw [← h1]                                             -- (1) の値を `Λ̂_{ε°}` に戻す
  exact F.max_odd_sector_eigenvalue_of_V_minus_is_max   -- `max_odd_sector_eigenvalue_of_V_minus` より最大である

end HatFermiSetup

end Ising2D
