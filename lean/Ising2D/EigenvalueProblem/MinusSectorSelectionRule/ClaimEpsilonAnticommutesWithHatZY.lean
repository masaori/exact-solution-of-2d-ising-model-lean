/-
# `ε` は `Ẑ, Ŷ, ψ̂` と反可換（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_epsilon_anticommutes_with_hat_Z_Y`、ラベル **`epsilon_anticommutes_with_hat_Z_Y`**）

(+) の側の `epsilon_anticommutes_with_check_Z_Y` の具体版（`EigenvectorOfMaxEigenvalue/ClaimEpsilonAnticommutesWithCheckZY.lean`・
`CheckFermiInput.lean`）と同じ鎖を、(−) の側の `Ẑ_μ`・`Ŷ_μ`（`integerHatZ`・`integerHatY`）、`ψ̂_μ^†`・`ψ̂_μ`（`hatPsiDag`・`hatPsi`）、
`n̂_μ`（`HatFermiSetup.nOp`）、`Q̂_ε`（`HatFermiSetup.Qproj`）について置く。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| (1) `ε Z_j = -Z_j ε`, `ε Y_j = -Y_j ε` | `Ising2D.epsilon_anticomm_Z` / `epsilon_anticomm_Y`（`epsilon_anticommutes_with_jordan_wigner_Z`・`_Y` の具体版をそのまま引く） |
| (2) の 9 行の鎖（`(Ŵ_μ, W)` を `(Ẑ_μ, Z)`・`(Ŷ_μ, Y)` のどちらかとする） | `Ising2D.epsilon_anticomm_hat_phase_sum`（`M_col = r + 1`） |
| (2) `ε Ẑ_μ = -Ẑ_μ ε`, `ε Ŷ_μ = -Ŷ_μ ε` | `Ising2D.epsilon_anticomm_integerHatZ` / `epsilon_anticomm_integerHatY`（`_succ` が人手の鎖の 1 行目と 9 行目） |
| (3) の 9 行の鎖（`(Ψ, p, q)` を `def_hat_fermi` の二つの組のどちらかとする） | `Ising2D.epsilon_anticomm_hat_two_term` |
| (3) `ε ψ̂_μ^† = -ψ̂_μ^† ε`, `ε ψ̂_μ = -ψ̂_μ ε` | `Ising2D.epsilon_anticomm_hatPsiDag` / `epsilon_anticomm_hatPsi`（`HatFermiSetup` の `cre`・`ann` へは `HatFermiSetup.epsilon_anticomm_cre`・`epsilon_anticomm_ann`） |
| (4) `ε n̂_μ = n̂_μ ε`（3 行） | `Ising2D.HatFermiSetup.commute_epsilon_nOp` |
| (4) `εI = Iε`（2 行）・3 式・`εA_ν = A_νε`（5 行）・`εQ̂_ε = Q̂_εε`（3 行） | `HatFermiSetup.epsilon_mul_one_eq_one_mul_epsilon`・`commute_epsilon_coefFactor`・`commute_epsilon_Qproj_succ`・`commute_epsilon_Qproj`（人手の `A_ν` は `HatFermiSetup.coefFactor`） |
| 主張の全部 | `Ising2D.epsilon_anticommutes_with_hat_Z_Y`（主の宣言） |

人手は `μ ∈ 𝓜̂` について述べるが、(2)(3) の鎖は `μ` の範囲を使わないので、Lean は全ての `μ ∈ ℤ` について述べる。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatFermi
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfNegatedMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowProductOfAnticommutingMatricesCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithScalarMultiple
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteProductsOfCommutingMatrices

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (2) の鎖**（`M_col = r + 1`）。`(Ŵ_μ, W)` を `(Ẑ_μ, Z)` と `(Ŷ_μ, Y)` のどちらかとし、
`c_j` を位相因子 `exp(-i(j_ℝ θ_μ)_ℂ)` とする。人手の `W_{j_ℤ}` は Lean の `W j`（`j : Fin (r + 1)`、`j_ℤ = finIndexToZZ (r + 1) j`）である。
仮定 `hW` は人手の (1) である。calc の 7 段は人手の鎖の 2〜8 行目と同じ順に並ぶ。 -/
theorem epsilon_anticomm_hat_phase_sum (r : ℕ) (c : Fin (r + 1) → ℂ) (W : Fin (r + 1) → TensorPow (r + 1))
    (hW : ∀ j, epsilon (r + 1) * W j = -(W j * epsilon (r + 1))) :
    epsilon (r + 1) * (∑ j, c j • W j) = -((∑ j, c j • W j) * epsilon (r + 1)) := by
  calc epsilon (r + 1) * (∑ j, c j • W j)
      = ∑ j, epsilon (r + 1) * (c j • W j) := mul_finite_sum_of_matrices_tensorPow _ r _
                                                        -- `finite_sum_of_matrices_distributes_in_right_factor`（`C → ε`）
    _ = ∑ j, c j • (epsilon (r + 1) * W j) :=
        Finset.sum_congr rfl fun j _ => mul_smul_matrix_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_right_factor` を各項へ同時適用
    _ = ∑ j, c j • (-(W j * epsilon (r + 1))) :=
        Finset.sum_congr rfl fun j _ => by rw [hW j]
                                                        -- (1) を `j → j_ℤ` で各項へ同時適用
    _ = ∑ j, -(c j • (W j * epsilon (r + 1))) :=
        Finset.sum_congr rfl fun j _ => smul_neg_matrix_tensorPow _ _
                                                        -- `scalar_multiple_of_negated_matrix` を各項へ同時適用
    _ = ∑ j, -((c j • W j) * epsilon (r + 1)) :=
        Finset.sum_congr rfl fun j _ => by rw [smul_mul_matrix_tensorPow]
                                                        -- `scalar_multiple_factors_out_of_left_factor` を各項へ同時適用
    _ = -∑ j, (c j • W j) * epsilon (r + 1) := neg_finite_sum_tensorPow r _
                                                        -- `finite_sum_of_negated_matrices`
    _ = -((∑ j, c j • W j) * epsilon (r + 1)) := by rw [finite_sum_mul_of_matrices_tensorPow]
                                                        -- `finite_sum_of_matrices_distributes_in_left_factor`（`C → ε`）

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (2)**: `ε Ẑ_μ = -Ẑ_μ ε`（`M_col = r + 1`）。
calc の 1 段目と 3 段目は人手の鎖の 1 行目と 9 行目（`Ẑ_μ` の定義 `def_integer_momentum_hatZ`）、2 段目は人手の 2〜8 行目である。 -/
theorem epsilon_anticomm_integerHatZ_succ (r : ℕ) (μ : ℤ) :
    epsilon (r + 1) * integerHatZ (r + 1) μ = -(integerHatZ (r + 1) μ * epsilon (r + 1)) := by
  calc epsilon (r + 1) * integerHatZ (r + 1) μ
      = epsilon (r + 1) * (∑ j : Fin (r + 1), Complex.exp ((-Complex.I) *
          ((((finIndexToZZ (r + 1) j : ℤ) : ℝ) * thetaInteger (r + 1) μ : ℝ) : ℂ)) • Z j) := rfl
                                                        -- `Ẑ_μ` の定義（`def_integer_momentum_hatZ`）
    _ = -((∑ j : Fin (r + 1), Complex.exp ((-Complex.I) *
          ((((finIndexToZZ (r + 1) j : ℤ) : ℝ) * thetaInteger (r + 1) μ : ℝ) : ℂ)) • Z j) * epsilon (r + 1)) :=
        epsilon_anticomm_hat_phase_sum r _ _ fun j => epsilon_anticomm_Z j
                                                        -- 人手の鎖の 2〜8 行目
    _ = -(integerHatZ (r + 1) μ * epsilon (r + 1)) := rfl
                                                        -- `Ẑ_μ` の定義（`def_integer_momentum_hatZ`）

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (2)**: `ε Ŷ_μ = -Ŷ_μ ε`（`M_col = r + 1`。段の対応は `epsilon_anticomm_integerHatZ_succ` と同じ）。 -/
theorem epsilon_anticomm_integerHatY_succ (r : ℕ) (μ : ℤ) :
    epsilon (r + 1) * integerHatY (r + 1) μ = -(integerHatY (r + 1) μ * epsilon (r + 1)) := by
  calc epsilon (r + 1) * integerHatY (r + 1) μ
      = epsilon (r + 1) * (∑ j : Fin (r + 1), Complex.exp ((-Complex.I) *
          ((((finIndexToZZ (r + 1) j : ℤ) : ℝ) * thetaInteger (r + 1) μ : ℝ) : ℂ)) • Y j) := rfl
                                                        -- `Ŷ_μ` の定義（`def_integer_momentum_hatY`）
    _ = -((∑ j : Fin (r + 1), Complex.exp ((-Complex.I) *
          ((((finIndexToZZ (r + 1) j : ℤ) : ℝ) * thetaInteger (r + 1) μ : ℝ) : ℂ)) • Y j) * epsilon (r + 1)) :=
        epsilon_anticomm_hat_phase_sum r _ _ fun j => epsilon_anticomm_Y j
                                                        -- 人手の鎖の 2〜8 行目
    _ = -(integerHatY (r + 1) μ * epsilon (r + 1)) := rfl
                                                        -- `Ŷ_μ` の定義（`def_integer_momentum_hatY`）

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (2)**: `ε Ẑ_μ = -Ẑ_μ ε`。
人手の主張は `M_col ≥ 2` で、それは `M = r + 1` の場合 `epsilon_anticomm_integerHatZ_succ` である。
`M = 0` は人手の主張の外で、`Ẑ_μ` が空の和 `0` なので両辺とも `0` になる。 -/
theorem epsilon_anticomm_integerHatZ (M : ℕ) (μ : ℤ) :
    epsilon M * integerHatZ M μ = -(integerHatZ M μ * epsilon M) := by
  cases M with
  | zero => simp [integerHatZ]
  | succ r => exact epsilon_anticomm_integerHatZ_succ r μ

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (2)**: `ε Ŷ_μ = -Ŷ_μ ε`（場合の分け方は `epsilon_anticomm_integerHatZ` と同じ）。 -/
theorem epsilon_anticomm_integerHatY (M : ℕ) (μ : ℤ) :
    epsilon M * integerHatY M μ = -(integerHatY M μ * epsilon M) := by
  cases M with
  | zero => simp [integerHatY]
  | succ r => exact epsilon_anticomm_integerHatY_succ r μ

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (3) の鎖**。`(Ψ, p, q)` を `def_hat_fermi` の二つの組
`(ψ̂_μ^†, (P̂_μ)_{11}, (P̂_μ)_{21})`・`(ψ̂_μ, (P̂_μ)_{12}, (P̂_μ)_{22})` のどちらかとし、`Ψ = pẐ_μ + qŶ_μ` とする。
本補題の `X`・`Y` は人手の `Ẑ_μ`・`Ŷ_μ`、仮定 `hX`・`hY` は人手の (2) である。
calc の 7 段は人手の 9 行の鎖の 2〜8 行目と同じ順に並ぶ（1 行目と 9 行目は `Ψ` の定義で、
`epsilon_anticomm_hatPsiDag`・`epsilon_anticomm_hatPsi` が受け持つ）。 -/
theorem epsilon_anticomm_hat_two_term (p q : ℂ) (X Y : TensorPow M)
    (hX : epsilon M * X = -(X * epsilon M)) (hY : epsilon M * Y = -(Y * epsilon M)) :
    epsilon M * (p • X + q • Y) = -((p • X + q • Y) * epsilon M) := by
  calc epsilon M * (p • X + q • Y)
      = epsilon M * (p • X) + epsilon M * (q • Y) := mul_add_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = p • (epsilon M * X) + q • (epsilon M * Y) := by
        rw [mul_smul_matrix_tensorPow, mul_smul_matrix_tensorPow]
                                                        -- `scalar_multiple_factors_out_of_right_factor` を 2 項へ同時適用
    _ = p • (-(X * epsilon M)) + q • (-(Y * epsilon M)) := by rw [hX, hY]
                                                        -- (2) を 2 項へ同時適用
    _ = (-(p • (X * epsilon M))) + (-(q • (Y * epsilon M))) := by
        rw [smul_neg_matrix_tensorPow, smul_neg_matrix_tensorPow]
                                                        -- `scalar_multiple_of_negated_matrix` を 2 項へ同時適用
    _ = (-((p • X) * epsilon M)) + (-((q • Y) * epsilon M)) := by
        rw [smul_mul_matrix_tensorPow, smul_mul_matrix_tensorPow]
                                                        -- `scalar_multiple_factors_out_of_left_factor` を 2 項へ同時適用
    _ = -((p • X) * epsilon M + (q • Y) * epsilon M) := (neg_add_tensorPow _ _).symm
                                                        -- `negation_distributes_over_matrix_sum` を右辺から左辺へ
    _ = -((p • X + q • Y) * epsilon M) := by rw [add_mul_matrix_tensorPow]
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (3)**: `ε ψ̂_μ^† = −ψ̂_μ^† ε`。
calc の 1 段目と 3 段目は人手の鎖の 1 行目と 9 行目（`ψ̂_μ^†` の定義 `def_hat_fermi`。係数は `p = (P̂_μ)_{11}`、`q = (P̂_μ)_{21}`）、
2 段目は人手の 2〜8 行目（`epsilon_anticomm_hat_two_term`、仮定は (2)）である。零モードも同じ形で、場合に分けない。 -/
theorem epsilon_anticomm_hatPsiDag (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    epsilon M * hatPsiDag K M hM μ = -(hatPsiDag K M hM μ * epsilon M) := by
  calc epsilon M * hatPsiDag K M hM μ
      = epsilon M * (hatPmat K M hM μ 0 0 • integerHatZ M μ + hatPmat K M hM μ 1 0 • integerHatY M μ) := rfl
                                                        -- `def_hat_fermi`
    _ = -((hatPmat K M hM μ 0 0 • integerHatZ M μ + hatPmat K M hM μ 1 0 • integerHatY M μ) * epsilon M) :=
        epsilon_anticomm_hat_two_term _ _ _ _ (epsilon_anticomm_integerHatZ M μ) (epsilon_anticomm_integerHatY M μ)
                                                        -- 人手の鎖の 2〜8 行目
    _ = -(hatPsiDag K M hM μ * epsilon M) := rfl           -- `def_hat_fermi`

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (3)**: `ε ψ̂_μ = −ψ̂_μ ε`（係数は `p = (P̂_μ)_{12}`、`q = (P̂_μ)_{22}`。
段の対応は `epsilon_anticomm_hatPsiDag` と同じ）。 -/
theorem epsilon_anticomm_hatPsi (K : IsingConst) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    epsilon M * hatPsi K M hM μ = -(hatPsi K M hM μ * epsilon M) := by
  calc epsilon M * hatPsi K M hM μ
      = epsilon M * (hatPmat K M hM μ 0 1 • integerHatZ M μ + hatPmat K M hM μ 1 1 • integerHatY M μ) := rfl
                                                        -- `def_hat_fermi`
    _ = -((hatPmat K M hM μ 0 1 • integerHatZ M μ + hatPmat K M hM μ 1 1 • integerHatY M μ) * epsilon M) :=
        epsilon_anticomm_hat_two_term _ _ _ _ (epsilon_anticomm_integerHatZ M μ) (epsilon_anticomm_integerHatY M μ)
                                                        -- 人手の鎖の 2〜8 行目
    _ = -(hatPsi K M hM μ * epsilon M) := rfl              -- `def_hat_fermi`

namespace HatFermiSetup

variable (F : HatFermiSetup M)

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (3)** を `HatFermiSetup` の `cre μ = ψ̂_μ^†` へ当てたもの。 -/
theorem epsilon_anticomm_cre (i : HatIdx M) : epsilon M * F.cre i = -(F.cre i * epsilon M) :=
  epsilon_anticomm_hatPsiDag F.P.const M F.hM i.1             -- (3) の `ε ψ̂_μ^† = −ψ̂_μ^† ε`

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (3)** を `HatFermiSetup` の `ann μ = ψ̂_{μ̄}` へ当てたもの（(3) の `μ → μ̄`。
`def_hat_index_set` の共役添字の閉性で `μ̄ ∈ 𝓜̂`。Lean の (3) は `μ` の範囲を使わない）。 -/
theorem epsilon_anticomm_ann (i : HatIdx M) : epsilon M * F.ann i = -(F.ann i * epsilon M) :=
  epsilon_anticomm_hatPsi F.P.const M F.hM (hatConjIdx M i).1 -- (3) の `ε ψ̂_{μ̄} = −ψ̂_{μ̄} ε`

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (4)** の `ε n̂_μ = n̂_μ ε` の 3 行の鎖。2 行目の仮定は (3) の 2 式
（`epsilon_anticomm_cre`・`epsilon_anticomm_ann`）である。 -/
theorem commute_epsilon_nOp (i : HatIdx M) : epsilon M * F.nOp i = F.nOp i * epsilon M :=
  calc epsilon M * F.nOp i
      = epsilon M * (F.cre i * F.ann i) := rfl          -- `def_hat_number_operator`
    _ = (F.cre i * F.ann i) * epsilon M :=
        mul_comm_of_anticomm_pair_tensorPow _ _ _ (F.epsilon_anticomm_cre i) (F.epsilon_anticomm_ann i)
                                                        -- `product_of_anticommuting_matrices_commutes`
                                                        -- （`G → ε`、`X → ψ̂_μ^†`、`Y → ψ̂_{μ̄}`）
    _ = F.nOp i * epsilon M := rfl                      -- `def_hat_number_operator`

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (4)** の `εI = Iε` の 2 行の鎖。 -/
theorem epsilon_mul_one_eq_one_mul_epsilon (M : ℕ) : epsilon M * 1 = 1 * epsilon M :=
  calc epsilon M * 1
      = epsilon M := mul_identity_matrix_tensorPow _    -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = 1 * epsilon M := (identity_matrix_mul_tensorPow _).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (4)** の `εA_ν = A_νε`（人手の `A_ν := ε_νn̂_ν + (1 − ε_ν)(I − n̂_ν)` は
`hat_joint_eigenspace_decomposition` の `Q̂_ε` の定義の因子で、Lean の `coefFactor T ν`。`ε_ν` は `epsC T ν`）。
`have` の `h1`・`h2`・`h3` が人手の 3 式、続く calc が人手の 5 行の鎖である。 -/
theorem commute_epsilon_coefFactor (T : Finset (HatIdx M)) (ν : HatIdx M) :
    epsilon M * F.coefFactor T ν = F.coefFactor T ν * epsilon M := by
  have hn : epsilon M * F.nOp ν = F.nOp ν * epsilon M := F.commute_epsilon_nOp ν
                                                        -- 上の `εn̂_μ = n̂_με`（`μ → ν`）
  have h1 : epsilon M * (1 - F.nOp ν) = (1 - F.nOp ν) * epsilon M :=
    mul_sub_eq_sub_mul_of_commute_tensorPow _ _ _ (epsilon_mul_one_eq_one_mul_epsilon M) hn
                                                        -- `commuting_with_difference`（`G → ε`、`X → I`、`W → n̂_ν`）
  have h2 : epsilon M * (epsC T ν • F.nOp ν) = (epsC T ν • F.nOp ν) * epsilon M :=
    mul_smul_comm_of_commute_tensorPow _ _ _ hn
                                                        -- `commuting_with_scalar_multiple`（`G → ε`、`c → ε_ν`、`X → n̂_ν`）
  have h3 : epsilon M * ((1 - epsC T ν) • (1 - F.nOp ν)) = ((1 - epsC T ν) • (1 - F.nOp ν)) * epsilon M :=
    mul_smul_comm_of_commute_tensorPow _ _ _ h1
                                                        -- `commuting_with_scalar_multiple`（`c → 1 − ε_ν`、`X → I − n̂_ν`）
  calc epsilon M * F.coefFactor T ν
      = epsilon M * (epsC T ν • F.nOp ν + (1 - epsC T ν) • (1 - F.nOp ν)) := rfl
                                                        -- `A_ν` の置き方
    _ = epsilon M * (epsC T ν • F.nOp ν) + epsilon M * ((1 - epsC T ν) • (1 - F.nOp ν)) :=
        mul_add_matrix_tensorPow _ _ _                  -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = (epsC T ν • F.nOp ν) * epsilon M + ((1 - epsC T ν) • (1 - F.nOp ν)) * epsilon M := by
        rw [h2, h3]                                     -- 上の 3 式の 2 行目と 3 行目を 2 項へ同時適用
    _ = (epsC T ν • F.nOp ν + (1 - epsC T ν) • (1 - F.nOp ν)) * epsilon M :=
        (add_mul_matrix_tensorPow _ _ _).symm           -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = F.coefFactor T ν * epsilon M := rfl             -- `A_ν` の置き方

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (4)** の `εQ̂_ε = Q̂_εε` の 3 行の鎖（`M_col = r + 1`）。
`Q̂_ε = ∏_{ν=1}^{M_col}A_ν` は `hat_joint_eigenspace_decomposition` の `Q̂_ε` の定義（Lean の `Qproj`）である。 -/
theorem commute_epsilon_Qproj_succ {r : ℕ} (F : HatFermiSetup (r + 1)) (T : Finset (HatIdx (r + 1))) :
    epsilon (r + 1) * F.Qproj T = F.Qproj T * epsilon (r + 1) :=
  calc epsilon (r + 1) * F.Qproj T
      = epsilon (r + 1) * finiteMatrixProduct r (fun j => F.coefFactor T (hatIdxOfFin j)) := rfl
                                                        -- `hat_joint_eigenspace_decomposition` の `Q̂_ε` の定義と `A_ν` の置き方
    _ = finiteMatrixProduct r (fun j => F.coefFactor T (hatIdxOfFin j)) * epsilon (r + 1) :=
        matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r _ _
          (fun j => F.commute_epsilon_coefFactor T (hatIdxOfFin j))
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`r → M_col`、`X → ε`、`A_j → A_ν`）
    _ = F.Qproj T * epsilon (r + 1) := rfl              -- `hat_joint_eigenspace_decomposition` の `Q̂_ε` の定義と `A_ν` の置き方

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y` (4)**: `εQ̂_ε = Q̂_εε`。`M = r + 1` は 3 行の鎖 `commute_epsilon_Qproj_succ`。
`M = 0` は `M_col ≥ 2`（`HatFermiSetup.hM`）に反する。 -/
theorem commute_epsilon_Qproj (T : Finset (HatIdx M)) :
    epsilon M * F.Qproj T = F.Qproj T * epsilon M := by
  match M, F, T with
  | 0, F, _ => exact absurd F.hM (by omega)
  | r + 1, F, T => exact commute_epsilon_Qproj_succ F T

end HatFermiSetup

/-- **本文 `epsilon_anticommutes_with_hat_Z_Y`**（主の宣言）: (1) `εZ_j = −Z_jε`・`εY_j = −Y_jε`、(2) `εẐ_μ = −Ẑ_με`・`εŶ_μ = −Ŷ_με`、
(3) `εψ̂_μ^† = −ψ̂_μ^†ε`・`εψ̂_μ = −ψ̂_με`、(4) `εn̂_μ = n̂_με`・`εQ̂_ε = Q̂_εε`。
(3) の `ψ̂` は結合定数 `K` で決まる（`def_hat_fermi`）。(4) の `n̂_μ`・`Q̂_ε` は `HatFermiSetup`（結合定数と `M_col ≥ 2`）の上にある。 -/
theorem epsilon_anticommutes_with_hat_Z_Y (hM : 2 ≤ M) :
    (∀ j : Fin M, epsilon M * Z j = -(Z j * epsilon M) ∧ epsilon M * Y j = -(Y j * epsilon M)) ∧
    (∀ μ : ℤ, epsilon M * integerHatZ M μ = -(integerHatZ M μ * epsilon M) ∧
      epsilon M * integerHatY M μ = -(integerHatY M μ * epsilon M)) ∧
    (∀ (K : IsingConst) (μ : ℤ), epsilon M * hatPsiDag K M hM μ = -(hatPsiDag K M hM μ * epsilon M) ∧
      epsilon M * hatPsi K M hM μ = -(hatPsi K M hM μ * epsilon M)) ∧
    (∀ F : HatFermiSetup M, (∀ ν : HatIdx M, epsilon M * F.nOp ν = F.nOp ν * epsilon M) ∧
      ∀ T : Finset (HatIdx M), epsilon M * F.Qproj T = F.Qproj T * epsilon M) :=
  ⟨fun j => ⟨epsilon_anticomm_Z j, epsilon_anticomm_Y j⟩,
    fun μ => ⟨epsilon_anticomm_integerHatZ M μ, epsilon_anticomm_integerHatY M μ⟩,
    fun K μ => ⟨epsilon_anticomm_hatPsiDag K M hM μ, epsilon_anticomm_hatPsi K M hM μ⟩,
    fun F => ⟨F.commute_epsilon_nOp, F.commute_epsilon_Qproj⟩⟩

end Ising2D
