/-
# `Λ^{(0)}_{M_col}` を整数運動量の `γ(θ_μ)` と `|e(0)|` で書く（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_Lambda_zero_via_integer_momentum_energies`、
ラベル **`Lambda_zero_via_integer_momentum_energies`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備（`0 ∈ [0,1)` なので `δ → 0` で使える。`P`・`S°` の置き方） | `Lambda_zero_via_integer_momentum_energies` の冒頭のコメント |
| Step 1（`θ^{(0)}_{M_col,μ} = θ_μ` の 3 行） | `tagPoint_zero_eq_thetaInteger` |
| Step 2（主張の等式の 4 行） | `Lambda_zero_via_integer_momentum_energies`（主の宣言） |

- 人手の `Λ^{(δ)}_{M_col}`（`def_Lambda_delta_M`）は `LambdaM P δ M`、`θ^{(δ)}_{M_col,μ}`（`def_Theta_delta_M`）は `tagPoint δ M μ`、
  `θ_μ`（`def_theta_integer_momentum`）は `thetaInteger M μ`、`γ`（`def_gamma_theta`）は `gammaFn P`、`e(0)`（`def_zero_mode_energy`）は
  `zeroModeEnergy P` である。結合定数 `K_1, K_2 ∈ ℝ_{>0}` は `P : IsingParam`、`M_col ∈ ℤ_{≥2}` は `M : ℕ` と仮定 `2 ≤ M` で置く。
- `def_Lambda_delta_M` の具体版 `LambdaM` は、人手の `Σ_{μ=1}^{M_col}` を `ℕ` の添字の `Finset.Icc 1 M` の上の和で書き、`tagPoint` の `μ_ℝ`・
  `(M_col)_ℝ` は `ℕ` から `ℝ` への包含で取る。`thetaInteger` は添字を `ℤ` の元に取り、分母を `ι_{ℕ→ℤ}(M)` の `ℝ` への包含で取る。
  そこで主張の `Σ_{μ=1}^{M_col−1}γ(θ_μ)` は `Finset.Icc 1 (M − 1)` の上の和で、添字 `μ ∈ ℕ` を `ι_{ℕ→ℤ}(μ)`（`inclusionNNtoZZ μ`）として
  `thetaInteger` に入れる。Step 1 の最後の行で、`ℕ` から `ℝ` への包含と `ι_{ℕ→ℤ}` の後の `ℤ` から `ℝ` への包含が一致することを
  `inclusionNNtoZZ_eq_natCast` と `Int.cast_natCast` で受ける（Lean だけの段）。
- Step 2 の 3 行目の `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）は、`Finset.Icc 1 ((M − 1) + 1)` の上の和の最後の項を
  切り離す `Finset.sum_Icc_succ_top` で受ける（`M_col = (M_col − 1) + 1` は `2 ≤ M` から）。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremOnsagerFreeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeConsequences
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionInclusionOfNaturalNumbersIntoIntegers

namespace Ising2D

/-- **本文 `Lambda_zero_via_integer_momentum_energies`** の Step 1: `μ ∈ {1,…,M_col}` について `θ^{(0)}_{M_col,μ} = θ_μ`。
人手の `μ ∈ ℤ` は Lean の `μ : ℕ` の像 `ι_{ℕ→ℤ}(μ)` である。 -/
theorem tagPoint_zero_eq_thetaInteger (M μ : ℕ) :
    tagPoint 0 M μ = thetaInteger M (inclusionNNtoZZ μ) :=
  calc tagPoint 0 M μ
      = 2 * Real.pi * ((μ : ℝ) - 0) / (M : ℝ) := rfl   -- `def_Theta_delta_M`（`δ → 0`）
    _ = 2 * Real.pi * (μ : ℝ) / (M : ℝ) := by
          rw [real_minus_zero_is_self (μ : ℝ)]         -- `real_minus_zero_is_self`（`a → μ_ℝ`）
    _ = 2 * Real.pi * (((inclusionNNtoZZ μ : ℤ) : ℝ)) / (((inclusionNNtoZZ M : ℤ) : ℝ)) := by
          rw [inclusionNNtoZZ_eq_natCast μ, inclusionNNtoZZ_eq_natCast M,
            Int.cast_natCast, Int.cast_natCast]        -- Lean だけの段: `ℕ → ℝ` の包含と `ι_{ℕ→ℤ}` の後の `ℤ → ℝ` の包含は一致する
    _ = thetaInteger M (inclusionNNtoZZ μ) := rfl      -- `def_theta_integer_momentum` を右辺から左辺へ

/-- **本文 `Lambda_zero_via_integer_momentum_energies`**（主の宣言）: `K_1, K_2 ∈ ℝ_{>0}`（`P`）、`M_col ∈ ℤ_{≥2}` について
`Λ^{(0)}_{M_col} = (2 sinh 2K_2)^{M_col/2} exp((1/2)(Σ_{μ=1}^{M_col−1} γ(θ_μ) + |e(0)|))`。 -/
theorem Lambda_zero_via_integer_momentum_energies (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    LambdaM P 0 M = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
      Real.exp (1 / 2 * ((∑ μ ∈ Finset.Icc 1 (M - 1), gammaFn P (thetaInteger M (inclusionNNtoZZ μ)))
        + |zeroModeEnergy P|)) := by
  -- 準備: `0 ∈ [0,1)` なので `def_Theta_delta_M`・`def_Lambda_delta_M` を `δ → 0` で使える。
  -- `P := (2 sinh 2K_2)^{M_col/2}`、`S° := Σ_{μ=1}^{M_col−1} γ(θ_μ)`（`m → M_col − 1 ≥ 1`）は式の中にそのまま書く。
  have hMsucc : M = (M - 1) + 1 := by omega            -- `M_col = (M_col − 1) + 1`（`M_col ≥ 2`）
  calc LambdaM P 0 M
      = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (1 / 2 * ∑ μ ∈ Finset.Icc 1 M, gammaFn P (tagPoint 0 M μ)) := rfl
                                                        -- `def_Lambda_delta_M`（`δ → 0`）
    _ = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (1 / 2 * ∑ μ ∈ Finset.Icc 1 M, gammaFn P (thetaInteger M (inclusionNNtoZZ μ))) := by
          rw [Finset.sum_congr rfl (fun μ _ => by rw [tagPoint_zero_eq_thetaInteger M μ])]
                                                        -- Step 1 を各項へ同時に
    _ = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (1 / 2 * ((∑ μ ∈ Finset.Icc 1 (M - 1), gammaFn P (thetaInteger M (inclusionNNtoZZ μ)))
            + gammaFn P (thetaInteger M (inclusionNNtoZZ M)))) := by
          conv_lhs => rw [hMsucc]
          rw [Finset.sum_Icc_succ_top (by omega : 1 ≤ (M - 1) + 1), ← hMsucc]
                                                        -- `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）
    _ = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (1 / 2 * ((∑ μ ∈ Finset.Icc 1 (M - 1), gammaFn P (thetaInteger M (inclusionNNtoZZ μ)))
            + |zeroModeEnergy P|)) := by
          rw [(gamma_integer_zero_mode P M hM).2.2]    -- `gamma_at_zero_mode` の `γ(θ_{M_col}) = |e(0)|`

end Ising2D
