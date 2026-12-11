/-
# `𝓔^{(−)}` の最大元は `(Λ̂_{(1,…,1,0)})_ℂ`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_theorem_max_odd_sector_eigenvalue_of_V_minus`、ラベル **`max_odd_sector_eigenvalue_of_V_minus`**）

具体版は本文の鎖を、`HatFermiSetup`（`Λ̂_ε` は `minusLambda`、`ĝ` は `gval`、`η̂_ε` は `eta`）の上に一行ずつ置く。人手の
`ε ∈ {0,1}^{𝓜̂}` は Lean の `T`（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）で、成分 `ε_μ ∈ {0,1} ⊂ ℝ` は `if μ ∈ T then 1 else 0`、
`|ε|` は `T.card`、`(1,…,1)` は `Finset.univ` である。人手の `ε° = (1,…,1,0)` は `hatOddSectorMaxWord`（`μ ≠ M_col` の `μ ∈ 𝓜̂` の集合）である。
人手の `𝓔^{(−)}`（`def_odd_sector_eigenvalues_of_V_minus`）は `oddSectorEigenvaluesOfVMinus`、`ε̂_μ`（`def_hat_epsilon`）は `hatEpsilon`、
`γ`（`def_gamma_theta`）は `gammaFn`、`θ_μ`（`def_theta_integer_momentum`）は `thetaInteger`、`e(0)`（`def_zero_mode_energy`）は `zeroModeEnergy` である。
前置きの `K_1, K_2 ∈ ℝ_{>0}` は `HatFermiSetup` の `P` が、`M_col ∈ ℤ_{≥2}` は Lean の `r + 2` が持つ。
人手の和 `Σ_{μ=1}^{M_col}` の添字 `μ` は写像の像 `hatIdxOfFin j`（`j : Fin (r + 2)`）で、`Σ_{μ=1}^{M_col−1}` の添字は
`hatIdxOfFin (Fin.castSucc j)`（`j : Fin (r + 1)`）、零モード `μ = M_col` は `hatIdxOfFin (Fin.last (r + 1))` である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 前置きの `ε°` | `hatOddSectorMaxWord`（定義）・`hatOddSectorMaxWord_eq_image` |
| 和の添字 `μ ∈ 𝓜̂°` と零モード `μ = M_col` の値、`ε̂_μ` のそれぞれの値（`def_hat_epsilon`） | `hatIdxOfFin_castSucc_val_eq`・`hatIdxOfFin_last_val_eq`・`nonzeroIndex_hatIdxOfFin_castSucc`・`hatEpsilon_hatIdxOfFin_castSucc`・`hatEpsilon_hatIdxOfFin_last`・`hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord`・`hatIdxOfFin_last_notMem_hatOddSectorMaxWord` |
| 準備の `|ε°| = M_col − 1` | `card_hatOddSectorMaxWord` |
| 準備の `ĝ` を `μ = 1,…,M_col` の和で書いたもの（`eigenvalues_of_hat_Vprime` の `ĝ` の定義） | `hatGval_eq_sum_fin` |
| 準備の `Λ̂_δ = P exp(ĝ(δ))` | `minusLambda_eq_prefactor_mul_exp_gval` |
| 準備の `P ∈ ℝ_{>0}` | `prefactor_minus_pos` |
| (1)（`(−1)^{M_col−|ε°|} = −1` の 4 行の鎖と、`e(0) ≠ 0`・`e(0) = 0` の場合分け） | `neg_one_pow_sub_card_hatOddSectorMaxWord`・`hatLambda_hatOddSectorMaxWord_mem_oddSectorEigenvalues` |
| (2) の準備（`a_μ ≥ 0`、`S° ≥ a_k`、`S° ≥ 0`） | `one_sub_bit_nonneg`・`sum_gamma_one_sub_bit_ge_term`・`sum_gamma_one_sub_bit_nonneg` |
| (2) の Step 1（11 行の鎖） | `gval_hatOddSectorMaxWord_sub_gval` |
| (2) の Step 2（三つの場合） | `gval_le_gval_hatOddSectorMaxWord_of_eta_eq_neg_one` |
| (2) の Step 3（`exp` の単調性と 3 行の鎖） | `minusLambda_le_minusLambda_hatOddSectorMaxWord` |
| (1)(2) | `Ising2D.HatFermiSetup.max_odd_sector_eigenvalue_of_V_minus`（主の宣言） |

- (2) の Step 2 の第 3 の場合の `1_ℂ ≠ −1_ℂ` は、本文どおり `complex_one_ne_negative_complex_one` を引く。
- 準備の `ĝ` は `eigenvalues_of_hat_Vprime` の主張の中で定める記号で、Lean では `ClaimEigenvaluesHatVprime.lean` の定義 `gval` である。
- (2) の Step 2 の第 3 の場合が引く `selection_rule_of_V_minus_off_critical_point` (1) は、その欄の宣言のうち (1) だけを述べる
  `eta_univ_eq_one_of_zeroModeEnergy_ne_zero` を使う（主の宣言から (1) を取り出すと、証明の項に (3) の `Q̂_ε`・`𝓕^{(±)}` が入り、
  本文がこの主張で引かない `hat_joint_eigenspace_decomposition`・`hat_Q_image_sector_by_eta` を使ったことになるため）。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimOddSectorEigenvaluesOfVMinus
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimGammaThetaIntegerMomentumExceedsAbsZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGammaIntegerMomentumPositive
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpStrictlyIncreasing
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimSecondTransferMatrixPauliForm
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimComplexOneNeNegativeComplexOne

namespace Ising2D

open Matrix HatFermiSetup

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の前置きの `ε° ∈ {0,1}^{𝓜̂}`: `ε°_μ := 1`（`μ ∈ 𝓜̂°`）、`ε°_{M_col} := 0`
（`ε° = (1,…,1,0)`）。`𝓜̂ = 𝓜̂° ∪ {M_col}`（`def_hat_index_set`）なので、`ε°_μ = 1` となる `μ ∈ 𝓜̂` の集合は `μ ≠ M_col` の `μ` の全体である。 -/
def hatOddSectorMaxWord (M : ℕ) : Finset (HatIdx M) :=
  Finset.univ.filter (fun i => i.1 ≠ (M : ℤ))

/-- `ε°_μ = 1` となる添字集合は `def_hat_Vprime` (3) の非零モードの添字集合である。 -/
theorem hatOddSectorMaxWord_eq_nonzeroHatIdxFinset (r : ℕ) :
    hatOddSectorMaxWord (r + 2) = HatFermiSetup.nonzeroHatIdxFinset (r := r + 1) := by
  ext i
  rw [HatFermiSetup.mem_nonzeroHatIdxFinset]
  simp only [hatOddSectorMaxWord, Finset.mem_filter, Finset.mem_univ, true_and]
  have hi := HatIdx.prop' i
  dsimp [IntegerMomentumIndex] at hi
  dsimp [IntegerMomentumNonzeroIndex]
  omega

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の和の添字 `μ ∈ 𝓜̂°`: `hatIdxOfFin (Fin.castSucc j)` の整数は `j + 1`。 -/
theorem hatIdxOfFin_castSucc_val_eq {r : ℕ} (j : Fin (r + 1)) :
    (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1 = ((j : ℕ) : ℤ) + 1 := by
  change finIndexToZZ (r + 2) (Fin.castSucc j) = ((j : ℕ) : ℤ) + 1
  unfold finIndexToZZ
  rw [inclusionNNtoZZ_eq_natCast, Fin.val_castSucc]

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の零モードの添字: `hatIdxOfFin (Fin.last (r + 1))` の整数は `M_col = r + 2`。 -/
theorem hatIdxOfFin_last_val_eq (r : ℕ) :
    (hatIdxOfFin (Fin.last (r + 1)) : HatIdx (r + 2)).1 = ((r + 2 : ℕ) : ℤ) := by
  change finIndexToZZ (r + 2) (Fin.last (r + 1)) = ((r + 2 : ℕ) : ℤ)
  unfold finIndexToZZ
  rw [inclusionNNtoZZ_eq_natCast, Fin.val_last]
  push_cast
  ring

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の和の添字: `hatIdxOfFin (Fin.castSucc j)` は `𝓜̂° = {1,…,M_col−1}` の元。 -/
theorem nonzeroIndex_hatIdxOfFin_castSucc {r : ℕ} (j : Fin (r + 1)) :
    IntegerMomentumNonzeroIndex (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1 := by
  rw [hatIdxOfFin_castSucc_val_eq]
  have hj := j.isLt
  constructor <;> push_cast <;> omega

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の `def_hat_epsilon` の `μ ∈ 𝓜̂°` の場合: `ε̂_μ = γ(θ_μ)`。 -/
theorem hatEpsilon_hatIdxOfFin_castSucc (P : IsingParam) {r : ℕ} (j : Fin (r + 1)) :
    hatEpsilon P (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1
      = gammaFn P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1) := by
  unfold hatEpsilon
  rw [if_neg (nonzero_index_ne_zero_mode (nonzeroIndex_hatIdxOfFin_castSucc j))]
                                                        -- `def_hat_epsilon` の `μ ∈ 𝓜̂°` の場合

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の `def_hat_epsilon` の零モード `μ = M_col` の場合: `ε̂_{M_col} = e(0)`。 -/
theorem hatEpsilon_hatIdxOfFin_last (P : IsingParam) (r : ℕ) :
    hatEpsilon P (r + 2) (hatIdxOfFin (Fin.last (r + 1)) : HatIdx (r + 2)).1 = zeroModeEnergy P := by
  unfold hatEpsilon
  rw [if_pos (hatIdxOfFin_last_val_eq r)]               -- `def_hat_epsilon` の `μ = M_col` の場合

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の `ε°` の定義: `μ ∈ 𝓜̂°` で `ε°_μ = 1`。 -/
theorem hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord {r : ℕ} (j : Fin (r + 1)) :
    hatIdxOfFin (Fin.castSucc j) ∈ hatOddSectorMaxWord (r + 2) := by
  rw [hatOddSectorMaxWord_eq_nonzeroHatIdxFinset, HatFermiSetup.mem_nonzeroHatIdxFinset]
  exact nonzeroIndex_hatIdxOfFin_castSucc j

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の `ε°` の定義: `ε°_{M_col} = 0`。 -/
theorem hatIdxOfFin_last_notMem_hatOddSectorMaxWord (r : ℕ) :
    hatIdxOfFin (Fin.last (r + 1)) ∉ hatOddSectorMaxWord (r + 2) := by
  rw [hatOddSectorMaxWord_eq_nonzeroHatIdxFinset]
  have hzero : (hatIdxOfFin (Fin.last (r + 1)) : HatIdx (r + 2)) =
      HatFermiSetup.zeroHatIdx := Subtype.ext (hatIdxOfFin_last_val_eq r)
  rw [hzero]
  simp [HatFermiSetup.nonzeroHatIdxFinset]

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の `ε°`: `ε°_μ = 1` の `μ` は `𝓜̂° = {1,…,M_col−1}` の元 `hatIdxOfFin (Fin.castSucc j)` の全体。 -/
theorem hatOddSectorMaxWord_eq_image (r : ℕ) :
    hatOddSectorMaxWord (r + 2) = Finset.univ.image (fun j : Fin (r + 1) => hatIdxOfFin (Fin.castSucc j)) := by
  ext i
  simp only [Finset.mem_image, Finset.mem_univ, true_and]
  constructor
  · intro hi
    obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective i
    induction j using Fin.lastCases with
    | last => exact absurd hi (hatIdxOfFin_last_notMem_hatOddSectorMaxWord r)
    | cast j => exact ⟨j, rfl⟩
  · rintro ⟨j, rfl⟩
    exact hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord j

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の準備: `ε°` の成分のうち `1` は `M_col − 1` 個なので `|ε°| = M_col − 1`。 -/
theorem card_hatOddSectorMaxWord (r : ℕ) : (hatOddSectorMaxWord (r + 2)).card = r + 1 := by
  rw [hatOddSectorMaxWord_eq_image, Finset.card_image_of_injective _
    (fun a b h => Fin.castSucc_injective _ (hatIdxOfFin_injective h)), Finset.card_univ, Fintype.card_fin]

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の準備の `ĝ`（`eigenvalues_of_hat_Vprime` の `ĝ` の定義）を、
和の添字 `μ = 1,…,M_col`（写像の像 `hatIdxOfFin j`）で書いたもの:
`ĝ(ε) = Σ_{μ=1}^{M_col} ε̂_μ(ε_μ − ½)`。 -/
theorem hatGval_eq_sum_fin (T : Finset (HatIdx M)) :
    F.gval T = ∑ j : Fin M, hatEpsilon F.P M (hatIdxOfFin j).1 * ((if hatIdxOfFin j ∈ T then (1 : ℝ) else 0) - 1 / 2) := by
  rw [gval]                                             -- `eigenvalues_of_hat_Vprime` の `ĝ` の定義
  exact (Fintype.sum_bijective hatIdxOfFin ⟨hatIdxOfFin_injective, hatIdxOfFin_surjective⟩ _ _ (fun _ => rfl)).symm
                                                        -- 和の添字 `μ ∈ 𝓜̂` を `μ = 1,…,M_col` と読む（`def_hat_index_set`）

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の準備: `ĝ`（`eigenvalues_of_hat_Vprime`）と `Λ̂_δ`（`eigenvalues_of_V_minus`）の定義より、
全ての `δ ∈ {0,1}^{𝓜̂}` で `Λ̂_δ = P exp(ĝ(δ))`（`P := (2 sinh 2K_2)^{M_col/2}`）。 -/
theorem minusLambda_eq_prefactor_mul_exp_gval (K2 : ℝ) (T : Finset (HatIdx M)) :
    F.minusLambda K2 T = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) * Real.exp (F.gval T) := by
  rw [F.minusLambda_eq_explicit_sum K2 T]               -- `eigenvalues_of_V_minus` の `Λ̂_δ` の定義
  rw [F.hatGval_eq_sum_fin T]                           -- `eigenvalues_of_hat_Vprime` の `ĝ` の定義

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の準備: `s_2 = sinh 2K_2`（`def_indexed_hyperbolic_abbreviations`（`i → 2`））と
`def_second_transfer_matrix_prefactor` より `P := (2 sinh 2K_2)^{M_col/2} ∈ ℝ_{>0}`。 -/
theorem prefactor_minus_pos : 0 < (2 * Real.sinh (2 * F.P.K2)) ^ ((M : ℝ) / 2) :=
  Real.rpow_pos_of_pos (secondTransferPrefactor_base_pos F.P.K2_pos) _
                                                        -- `def_second_transfer_matrix_prefactor` の底 `2s_2 > 0` の実冪

end HatFermiSetup

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (2) の準備: `ε_μ ∈ {0,1}` より `1 − ε_μ ∈ {0,1}` なので `1 − ε_μ ≥ 0`。 -/
theorem one_sub_bit_nonneg {M : ℕ} (T : Finset (HatIdx M)) (i : HatIdx M) :
    0 ≤ 1 - (if i ∈ T then (1 : ℝ) else 0) := by
  split_ifs <;> norm_num

namespace HatFermiSetup

variable {r : ℕ} (F : HatFermiSetup (r + 2))

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (2) の準備: `a_μ := γ(θ_μ)(1 − ε_μ) ≥ 0`（`μ ∈ 𝓜̂°`）と、
`finite_sum_of_nonnegative_reals_is_at_least_each_term`（`m → M_col − 1`）による `S° := Σ_{μ=1}^{M_col−1} a_μ ≥ a_k`。 -/
theorem sum_gamma_one_sub_bit_ge_term (T : Finset (HatIdx (r + 2))) (k : Fin (r + 1)) :
    (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
        * (1 - (if hatIdxOfFin (Fin.castSucc j) ∈ T then (1 : ℝ) else 0)))
      ≥ gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc k) : HatIdx (r + 2)).1)
        * (1 - (if hatIdxOfFin (Fin.castSucc k) ∈ T then (1 : ℝ) else 0)) := by
  have ha : ∀ j : Fin (r + 1),
      0 ≤ gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
        * (1 - (if hatIdxOfFin (Fin.castSucc j) ∈ T then (1 : ℝ) else 0)) := fun j =>
    mul_nonneg
      (le_of_lt (gammaFn_thetaInteger_pos F.P (r + 2) F.hM _ (nonzeroIndex_hatIdxOfFin_castSucc j)))
                                                        -- `gamma_theta_integer_momentum_positive` の `γ(θ_μ) > 0`
      (one_sub_bit_nonneg T _)                          -- `1 − ε_μ ∈ {0,1}`
  exact finite_sum_of_nonnegative_reals_ge_term_fintype _ ha k
                                                        -- `finite_sum_of_nonnegative_reals_is_at_least_each_term`（`m → M_col − 1`）

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (2) の準備: `S° ≥ a_1 ≥ 0`。 -/
theorem sum_gamma_one_sub_bit_nonneg (T : Finset (HatIdx (r + 2))) :
    0 ≤ ∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
        * (1 - (if hatIdxOfFin (Fin.castSucc j) ∈ T then (1 : ℝ) else 0)) :=
  le_trans
    (mul_nonneg
      (le_of_lt (gammaFn_thetaInteger_pos F.P (r + 2) F.hM _ (nonzeroIndex_hatIdxOfFin_castSucc 0)))
                                                        -- `gamma_theta_integer_momentum_positive` の `γ(θ_1) > 0`
      (one_sub_bit_nonneg T _))                         -- `a_1 ≥ 0`
    (F.sum_gamma_one_sub_bit_ge_term T 0)               -- `S° ≥ a_1`

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (2) の Step 1: `ĝ(ε°) − ĝ(ε) = S° − e(0)ε_{M_col}`（11 行の鎖）。 -/
theorem gval_hatOddSectorMaxWord_sub_gval (T : Finset (HatIdx (r + 2))) :
    F.gval (hatOddSectorMaxWord (r + 2)) - F.gval T
      = (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
          * (1 - (if hatIdxOfFin (Fin.castSucc j) ∈ T then (1 : ℝ) else 0)))
        - zeroModeEnergy F.P * (if hatIdxOfFin (Fin.last (r + 1)) ∈ T then (1 : ℝ) else 0) := by
  set W := hatOddSectorMaxWord (r + 2)
  set e : Fin (r + 2) → ℝ := fun j => hatEpsilon F.P (r + 2) (hatIdxOfFin j).1
  set b : Finset (HatIdx (r + 2)) → Fin (r + 2) → ℝ := fun S j => if hatIdxOfFin j ∈ S then (1 : ℝ) else 0
  calc F.gval W - F.gval T
      = (∑ j, e j * (b W j - 1 / 2)) - ∑ j, e j * (b T j - 1 / 2) := by
          rw [F.hatGval_eq_sum_fin W, F.hatGval_eq_sum_fin T]
                                                        -- `eigenvalues_of_hat_Vprime` の `ĝ` の定義を 2 か所へ同時適用
    _ = ∑ j, (e j * (b W j - 1 / 2) - e j * (b T j - 1 / 2)) :=
          (finite_sum_of_real_differences _ _ _).symm   -- `finite_sum_of_real_differences`（`m → M_col`）を右辺から左辺へ
    _ = ∑ j, e j * ((b W j - 1 / 2) - (b T j - 1 / 2)) := by
          simp only [mul_sub]                           -- ℝ の分配律を各項へ同時適用（`set_and_algebra_notation`）
    _ = ∑ j, e j * (b W j - b T j) := by
          simp only [sub_sub_sub_cancel_right]          -- ℝ で `(p − ½) − (r − ½) = p − r` を各項へ同時適用（`set_and_algebra_notation`）
    _ = (∑ j : Fin (r + 1), e (Fin.castSucc j) * (b W (Fin.castSucc j) - b T (Fin.castSucc j)))
          + e (Fin.last (r + 1)) * (b W (Fin.last (r + 1)) - b T (Fin.last (r + 1))) :=
          Fin.sum_univ_castSucc _                       -- `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）
    _ = (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
            * (b W (Fin.castSucc j) - b T (Fin.castSucc j)))
          + zeroModeEnergy F.P * (b W (Fin.last (r + 1)) - b T (Fin.last (r + 1))) := by
          simp only [e, hatEpsilon_hatIdxOfFin_castSucc, hatEpsilon_hatIdxOfFin_last]
                                                        -- `def_hat_epsilon` を各項へ同時適用
    _ = (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
            * (1 - b T (Fin.castSucc j)))
          + zeroModeEnergy F.P * (0 - b T (Fin.last (r + 1))) := by
          simp only [b, W, if_pos (hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord _),
            if_neg (hatIdxOfFin_last_notMem_hatOddSectorMaxWord r)]
                                                        -- `ε°` の定義を各項へ同時適用
    _ = (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
            * (1 - b T (Fin.castSucc j)))
          + (-(zeroModeEnergy F.P * b T (Fin.last (r + 1)))) := by
          rw [zero_sub, mul_neg]                        -- ℝ で `e(0)(0 − p) = −(e(0)p)`（`p → ε_{M_col}`。`set_and_algebra_notation`）
    _ = (∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
            * (1 - b T (Fin.castSucc j)))
          - zeroModeEnergy F.P * b T (Fin.last (r + 1)) := (sub_eq_add_neg _ _).symm
                                                        -- `def_real_difference`（`y → S°, z → e(0)ε_{M_col}`）を右辺から左辺へ

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (2) の Step 2: `η̂_ε = −1` なら `ĝ(ε) ≤ ĝ(ε°)`。
`D := ĝ(ε°) − ĝ(ε) ≥ 0` を `ε_{M_col} = 0`、`ε_{M_col} = 1` かつ `e(0) ≤ 0`、`ε_{M_col} = 1` かつ `e(0) > 0` の三つの場合に分けて示す。 -/
theorem gval_le_gval_hatOddSectorMaxWord_of_eta_eq_neg_one {T : Finset (HatIdx (r + 2))} (heta : F.eta T = -1) :
    F.gval T ≤ F.gval (hatOddSectorMaxWord (r + 2)) := by
  set S := ∑ j : Fin (r + 1), gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j) : HatIdx (r + 2)).1)
      * (1 - (if hatIdxOfFin (Fin.castSucc j) ∈ T then (1 : ℝ) else 0)) with hSdef
  have hS0 : 0 ≤ S := F.sum_gamma_one_sub_bit_nonneg T  -- 準備の `S° ≥ 0`
  have hD := F.gval_hatOddSectorMaxWord_sub_gval T      -- Step 1
  rw [← hSdef] at hD
  suffices h : 0 ≤ F.gval (hatOddSectorMaxWord (r + 2)) - F.gval T by linarith
                                                        -- `D ≥ 0` の両辺に `ĝ(ε)` を加える
  by_cases hz : hatIdxOfFin (Fin.last (r + 1)) ∈ T
  · by_cases he : zeroModeEnergy F.P ≤ 0
    · -- `ε_{M_col} = 1` かつ `e(0) ≤ 0` の場合
      calc 0 ≤ -zeroModeEnergy F.P := neg_nonneg.2 he  -- `e(0) ≤ 0` の両辺に `−1 < 0` を掛ける。向きが変わる
        _ = 0 + (-zeroModeEnergy F.P) := (zero_add _).symm
                                                        -- `0` は ℝ の加法の単位元（`set_and_algebra_notation`）を右辺から左辺へ
        _ = 0 - zeroModeEnergy F.P := (sub_eq_add_neg _ _).symm
                                                        -- `def_real_difference`（`y → 0, z → e(0)`）を右辺から左辺へ
        _ ≤ S - zeroModeEnergy F.P := sub_le_sub_right hS0 _
                                                        -- 準備の `S° ≥ 0` の両辺から `e(0)` を引く
        _ = S - zeroModeEnergy F.P * 1 := by rw [mul_one]
                                                        -- `1` は ℝ の乗法の単位元（`set_and_algebra_notation`）を右辺から左辺へ
        _ = S - zeroModeEnergy F.P * (if hatIdxOfFin (Fin.last (r + 1)) ∈ T then (1 : ℝ) else 0) := by
              rw [if_pos hz]                            -- `ε_{M_col} = 1`
        _ = F.gval (hatOddSectorMaxWord (r + 2)) - F.gval T := hD.symm
                                                        -- Step 1
    · -- `ε_{M_col} = 1` かつ `e(0) > 0` の場合
      have hepos : 0 < zeroModeEnergy F.P := lt_of_not_ge he
      have huniv : F.eta Finset.univ = 1 :=
        F.eta_univ_eq_one_of_zeroModeEnergy_ne_zero (ne_of_gt hepos)
                                                        -- `selection_rule_of_V_minus_off_critical_point` (1) の `η̂_{(1,…,1)} = +1`
      have hTne : T ≠ Finset.univ := by
        intro hT
        rw [hT, huniv] at heta
        exact complex_one_ne_negative_complex_one heta  -- `η̂_{(1,…,1)} = +1 ≠ −1`（`complex_one_ne_negative_complex_one`）
      -- `ε ≠ (1,…,1)` なので `ε_{μ_0} = 0` を満たす `μ_0 ∈ 𝓜̂` があり、`ε_{M_col} = 1` より `μ_0 ∈ 𝓜̂°`
      obtain ⟨μ0, hμ0⟩ : ∃ μ0, μ0 ∉ T := by
        by_contra hc
        push Not at hc
        exact hTne (Finset.eq_univ_of_forall hc)
      obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective μ0
      induction j using Fin.lastCases with
      | last => exact absurd hz hμ0
      | cast j0 =>
        have hgt := (gammaFn_thetaInteger_gt_abs_zeroModeEnergy F.P (r + 2) F.hM _
          (nonzeroIndex_hatIdxOfFin_castSucc j0)).1    -- `gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`（`μ → μ_0`）
        have hge := F.sum_gamma_one_sub_bit_ge_term T j0 -- 準備の `S° ≥ a_{μ_0}`
        rw [← hSdef] at hge
        refine le_of_lt ?_
        calc (0 : ℝ) = zeroModeEnergy F.P + (-zeroModeEnergy F.P) := (add_neg_cancel _).symm
                                                        -- ℝ の加法の逆元（`set_and_algebra_notation`）を右辺から左辺へ
          _ = zeroModeEnergy F.P - zeroModeEnergy F.P := (sub_eq_add_neg _ _).symm
                                                        -- `def_real_difference`（`y → e(0), z → e(0)`）を右辺から左辺へ
          _ = |zeroModeEnergy F.P| - zeroModeEnergy F.P := by rw [abs_of_pos hepos]
                                                        -- `def_real_absolute_value` の `q ≥ 0` の場合（`q → e(0)`）を右辺から左辺へ
          _ < gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j0) : HatIdx (r + 2)).1)
                - zeroModeEnergy F.P := sub_lt_sub_right hgt _
                                                        -- `γ(θ_{μ_0}) > |e(0)|` の両辺から `e(0)` を引く
          _ = gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j0) : HatIdx (r + 2)).1) * 1
                - zeroModeEnergy F.P := by rw [mul_one]
                                                        -- `1` は ℝ の乗法の単位元（`set_and_algebra_notation`）を右辺から左辺へ
          _ = gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j0) : HatIdx (r + 2)).1) * (1 - 0)
                - zeroModeEnergy F.P := by rw [sub_zero]
                                                        -- `real_minus_zero_is_self`（`a → 1`）を右辺から左辺へ
          _ = gammaFn F.P (thetaInteger (r + 2) (hatIdxOfFin (Fin.castSucc j0) : HatIdx (r + 2)).1)
                * (1 - (if hatIdxOfFin (Fin.castSucc j0) ∈ T then (1 : ℝ) else 0)) - zeroModeEnergy F.P := by
                rw [if_neg hμ0]                         -- `ε_{μ_0} = 0`
          _ ≤ S - zeroModeEnergy F.P := sub_le_sub_right hge _
                                                        -- 準備の `S° ≥ a_{μ_0}` の両辺から `e(0)` を引く
          _ = S - zeroModeEnergy F.P * 1 := by rw [mul_one]
                                                        -- `1` は ℝ の乗法の単位元を右辺から左辺へ
          _ = S - zeroModeEnergy F.P * (if hatIdxOfFin (Fin.last (r + 1)) ∈ T then (1 : ℝ) else 0) := by
                rw [if_pos hz]                          -- `ε_{M_col} = 1`
          _ = F.gval (hatOddSectorMaxWord (r + 2)) - F.gval T := hD.symm
                                                        -- Step 1
  · -- `ε_{M_col} = 0` の場合
    calc 0 ≤ S := hS0                                   -- 準備の `S° ≥ 0`
      _ = S - 0 := (real_minus_zero_is_self S).symm     -- `real_minus_zero_is_self`（`a → S°`）を右辺から左辺へ
      _ = S - zeroModeEnergy F.P * 0 := by rw [real_times_zero_is_zero]
                                                        -- `real_times_zero_is_zero`（`x → e(0)`）を右辺から左辺へ
      _ = S - zeroModeEnergy F.P * (if hatIdxOfFin (Fin.last (r + 1)) ∈ T then (1 : ℝ) else 0) := by
            rw [if_neg hz]                              -- `ε_{M_col} = 0`
      _ = F.gval (hatOddSectorMaxWord (r + 2)) - F.gval T := hD.symm
                                                        -- Step 1

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (2) の Step 3: `η̂_ε = −1` なら `Λ̂_ε ≤ Λ̂_{ε°}`。
`exp(ĝ(ε)) ≤ exp(ĝ(ε°))`（`real_exp_strictly_increasing` と等号の場合）と、準備の `Λ̂_δ = P exp(ĝ(δ))` の 3 行の鎖による。 -/
theorem minusLambda_le_minusLambda_hatOddSectorMaxWord {T : Finset (HatIdx (r + 2))} (heta : F.eta T = -1) :
    F.minusLambda F.P.K2 T ≤ F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) := by
  have hexp : Real.exp (F.gval T) ≤ Real.exp (F.gval (hatOddSectorMaxWord (r + 2))) := by
    rcases lt_or_eq_of_le (F.gval_le_gval_hatOddSectorMaxWord_of_eta_eq_neg_one heta) with hlt | heq
    · exact le_of_lt (real_exp_strictly_increasing _ _ hlt)
                                                        -- `real_exp_strictly_increasing`（`x → ĝ(ε), y → ĝ(ε°)`）
    · rw [heq]                                          -- `ĝ(ε) = ĝ(ε°)` なら `exp(ĝ(ε)) = exp(ĝ(ε°))`
  calc F.minusLambda F.P.K2 T
      = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) * Real.exp (F.gval T) :=
        F.minusLambda_eq_prefactor_mul_exp_gval F.P.K2 T
                                                        -- 準備の `Λ̂_δ = P exp(ĝ(δ))`（`δ → ε`）
    _ ≤ (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) * Real.exp (F.gval (hatOddSectorMaxWord (r + 2))) :=
        mul_le_mul_of_nonneg_left hexp (le_of_lt F.prefactor_minus_pos)
                                                        -- `exp(ĝ(ε)) ≤ exp(ĝ(ε°))` の両辺に `P > 0` を掛ける
    _ = F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) :=
        (F.minusLambda_eq_prefactor_mul_exp_gval F.P.K2 _).symm
                                                        -- 準備の `Λ̂_δ = P exp(ĝ(δ))`（`δ → ε°`）を右辺から左辺へ

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** の (1) の 4 行の鎖: `|ε°| = M_col − 1` より `(−1)^{M_col−|ε°|} = −1`。 -/
theorem neg_one_pow_sub_card_hatOddSectorMaxWord :
    (-1 : ℂ) ^ ((r + 2) - (hatOddSectorMaxWord (r + 2)).card) = -1 :=
  calc (-1 : ℂ) ^ ((r + 2) - (hatOddSectorMaxWord (r + 2)).card)
      = (-1 : ℂ) ^ 1 := by rw [card_hatOddSectorMaxWord, show r + 2 - (r + 1) = 1 by omega]
                                                        -- `|ε°| = M_col − 1`
    _ = (-1 : ℂ) ^ 0 * (-1) := pow_succ _ _             -- `def_power_of_complex_number` の帰納の段
    _ = 1 * (-1) := by rw [pow_zero]                    -- `def_power_of_complex_number` の `z^0 := 1_ℂ`
    _ = -1 := complex_numbers_form_a_field_one_mul _    -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus` (1)**: `(Λ̂_{ε°})_ℂ ∈ 𝓔^{(−)}`。`e(0) ≠ 0` なら `odd_sector_eigenvalues_of_V_minus` (2)、
`e(0) = 0` なら同 (3) による。 -/
theorem hatLambda_hatOddSectorMaxWord_mem_oddSectorEigenvalues :
    ((F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) : ℝ) : ℂ)
      ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 := by
  by_cases h0 : zeroModeEnergy F.P = 0
  · rw [(F.odd_sector_eigenvalues_of_V_minus).2.2 h0]  -- `odd_sector_eigenvalues_of_V_minus` (3)
    exact ⟨hatOddSectorMaxWord (r + 2), rfl⟩
  · rw [(F.odd_sector_eigenvalues_of_V_minus).2.1 h0]  -- `odd_sector_eigenvalues_of_V_minus` (2)
    exact ⟨hatOddSectorMaxWord (r + 2), neg_one_pow_sub_card_hatOddSectorMaxWord (r := r), rfl⟩

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`**（主の宣言）: `K_1, K_2 ∈ ℝ_{>0}`（`F.P`）、`M_col = r + 2 ≥ 2`、
`ε° = (1,…,1,0)` について (1) `(Λ̂_{ε°})_ℂ ∈ 𝓔^{(−)}`、
(2) `λ ∈ 𝓔^{(−)}` なら `η̂_ε = −1`、`λ = (Λ̂_ε)_ℂ`、`Λ̂_ε ≤ Λ̂_{ε°}` を満たす `ε ∈ {0,1}^{𝓜̂}` がある。
臨界点 `e(0) = 0` を含む全ての `K_1, K_2 ∈ ℝ_{>0}` で成り立つ。 -/
theorem max_odd_sector_eigenvalue_of_V_minus :
    ((F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) : ℝ) : ℂ)
        ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 ∧
    ∀ lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2,
      ∃ T : Finset (HatIdx (r + 2)), F.eta T = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) ∧
        F.minusLambda F.P.K2 T ≤ F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) := by
  refine ⟨F.hatLambda_hatOddSectorMaxWord_mem_oddSectorEigenvalues, ?_⟩
  intro lam hlam
  rw [(F.odd_sector_eigenvalues_of_V_minus).1] at hlam -- `odd_sector_eigenvalues_of_V_minus` (1)
  obtain ⟨T, heta, hT⟩ := hlam
  exact ⟨T, heta, hT, F.minusLambda_le_minusLambda_hatOddSectorMaxWord heta⟩
                                                        -- Step 1〜3

/-- **本文 `max_odd_sector_eigenvalue_of_V_minus`** を「`(Λ̂_{ε°})_ℂ` が `𝓔^{(−)}` の最大」とだけ読んだ形: `(Λ̂_{ε°})_ℂ ∈ 𝓔^{(−)}` で、
`𝓔^{(−)}` のどの元も `Λ̂_{ε°}` 以下の実数の像である（`η̂_ε` を述べない）。 -/
theorem max_odd_sector_eigenvalue_of_V_minus_is_max :
    ((F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) : ℝ) : ℂ)
        ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 ∧
    ∀ lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2,
      ∃ t : ℝ, lam = (t : ℂ) ∧ t ≤ F.minusLambda F.P.K2 (hatOddSectorMaxWord (r + 2)) := by
  refine ⟨F.max_odd_sector_eigenvalue_of_V_minus.1, fun lam hlam => ?_⟩
  obtain ⟨T, _, hT, hle⟩ := F.max_odd_sector_eigenvalue_of_V_minus.2 lam hlam
  exact ⟨F.minusLambda F.P.K2 T, hT, hle⟩

end HatFermiSetup

end Ising2D
