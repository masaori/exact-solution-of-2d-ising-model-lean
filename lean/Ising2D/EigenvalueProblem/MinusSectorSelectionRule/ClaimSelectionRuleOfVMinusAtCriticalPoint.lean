/-
# `e(0) = 0` での (−) の側の選択則（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_selection_rule_of_V_minus_at_critical_point`、
ラベル **`selection_rule_of_V_minus_at_critical_point`**）

人手の `ε ∈ {0,1}^{𝓜̂}` は Lean の `T`（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）で、零モードの添字 `M_col ∈ 𝓜̂` は `zeroIdx`、
`ε_{M_col} = 0` は `zeroIdx ∉ T`、`ε^♯ := ε[M_col→1]` は `insert zeroIdx T` である（`epsilon_eigenvalue_on_hat_Q` の具体版と同じ読み方）。
人手の `Λ̂_ε`（`eigenvalues_of_V_minus`）は `minusLambda K2 T`、`η̂_ε`（`epsilon_eigenvalue_on_hat_Q`）は `eta T`、
`im Q̂_ε` は `{y | ∃ x, y = Q̂_ε x}`、`𝓕^{(−)}`（`def_odd_eigenvectors_of_epsilon`）は `oddEigenvectors`、`e(0)`（`def_zero_mode_energy`）は
`zeroModeEnergy P` である。前置きの `K_1, K_2 ∈ ℝ_{>0}` は `IsingParam` が、`M_col ≥ 2` は `HatFermiSetup` が持つ。
人手の和 `Σ_{μ=1}^{M_col}` の添字 `μ` は写像の像 `hatIdxOfFin j`（`j : Fin M`）であり、`minusLambda_eq_explicit_sum` がこの形で `Λ̂_ε` を述べる。
(3) の「ちょうど一方が成り立つ」は `Xor`、(4) の「`ε'` と第 `M_col` 成分だけが違うか `ε'` 自身」は
「`M_col` 以外の全ての `μ` で `ε''_μ = ε'_μ`」である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 前置きの添字 `M_col ∈ 𝓜̂` と、和の最後の添字が `M_col` であること・それ以外の添字が `M_col` でないこと | `zeroIdx`・`hatIdxOfFin_last_eq_zeroIdx`・`hatIdxOfFin_castSucc_ne_zeroIdx` |
| (1) の `g(ε^♯) = g(ε)` の 11 行の鎖 | `explicit_sum_insert_zeroIdx_eq` |
| (1) の `Λ̂_{ε^♯} = Λ̂_ε` の 3 行の鎖 | `minusLambda_insert_zeroIdx_eq` |
| (2) | `eta_insert_zeroIdx` |
| (3) の場合分け（`η̂_ε = −1` の側の 3 行の鎖と `1_ℂ ≠ −1_ℂ`、`η̂_ε = +1` の側の 2 行の鎖） | `one_ne_neg_one_complex`・`xor_image_subset_odd_insert_zeroIdx` |
| (4) の `ε'_{M_col} = 0` と `ε'_{M_col} = 1` の場合分け | `exists_odd_image_with_same_minusLambda` |
| 主張の全部 | `Ising2D.HatFermiSetup.selection_rule_of_V_minus_at_critical_point`（主の宣言） |

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatQImageSectorByEta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEveryEigenvalueVMinus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatEpsilon
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- **本文 `selection_rule_of_V_minus_at_critical_point`** の零モードの添字 `M_col ∈ 𝓜̂ = {1,…,M_col}`（`M_col ≥ 2` から `1 ≤ M_col`）。 -/
def zeroIdx : HatIdx M :=
  ⟨(M : ℤ), by
    refine mem_hatIdxFinset.2 ⟨?_, le_refl _⟩
    have := F.hM
    omega⟩

/-- **本文 `selection_rule_of_V_minus_at_critical_point`** の (1) の和の最後の添字: `Fin (m + 1)` の最後の元の像は `M_col = m + 1`。 -/
theorem hatIdxOfFin_last_eq_zeroIdx {m : ℕ} (F : HatFermiSetup (m + 1)) :
    hatIdxOfFin (Fin.last m) = F.zeroIdx := by
  apply Subtype.ext
  show finIndexToZZ (m + 1) (Fin.last m) = ((m + 1 : ℕ) : ℤ)
  rw [← inclusionNNtoZZ_eq_natCast]
  exact (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) (Fin.last m)).2 (by simp)
                                                        -- `finIndexToZZ` の定義 `j ↦ ι_{ℕ→ℤ}(j) + 1_ℤ`（`j → m`）

/-- **本文 `selection_rule_of_V_minus_at_critical_point`** の (1) の `μ ∈ {1,…,M_col − 1}`: その添字は `M_col` でない。 -/
theorem hatIdxOfFin_castSucc_ne_zeroIdx {m : ℕ} (F : HatFermiSetup (m + 1)) (i : Fin m) :
    hatIdxOfFin (Fin.castSucc i) ≠ F.zeroIdx := by
  rw [← F.hatIdxOfFin_last_eq_zeroIdx]
  intro h
  exact (Fin.castSucc_lt_last i).ne (hatIdxOfFin_injective h)
                                                        -- `μ ≤ M_col − 1 < M_col` と `hatIdxOfFin` の単射性

/-- **本文 `selection_rule_of_V_minus_at_critical_point` (1)** の `g(ε^♯) = g(ε)` の 11 行の鎖
（`g(δ) := Σ_{μ=1}^{M_col} ε̂_μ(δ_μ − 1/2)`、`R := Σ_{μ=1}^{M_col−1} ε̂_μ(ε_μ − 1/2)`）。 -/
theorem explicit_sum_insert_zeroIdx_eq (h0 : zeroModeEnergy F.P = 0) {T : Finset (HatIdx M)}
    (hT : F.zeroIdx ∉ T) :
    (∑ j : Fin M, hatEpsilon F.P M (hatIdxOfFin j).1 *
        ((if hatIdxOfFin j ∈ insert F.zeroIdx T then (1 : ℝ) else 0) - 1 / 2)) =
      ∑ j : Fin M, hatEpsilon F.P M (hatIdxOfFin j).1 *
        ((if hatIdxOfFin j ∈ T then (1 : ℝ) else 0) - 1 / 2) := by
  obtain ⟨m, rfl⟩ : ∃ m, M = m + 1 := ⟨M - 1, by have := F.hM; omega⟩
  have hm : 1 ≤ m := by have := F.hM; omega               -- `M_col − 1 ≥ 1`
  -- 帰納の段の前提: `Fin m` の `i` と `Fin (m+1)` の `j` が同じ人手の添字なら `j` は `i` の像
  have hcast : ∀ (i : Fin m) (j : Fin (m + 1)), finIndexToZZ m i = finIndexToZZ (m + 1) j →
      Fin.castSucc i = j := by
    intro i j h
    simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast] at h
    exact Fin.ext (by simp only [Fin.val_castSucc]; omega)
  have hl : finIndexToZZ (m + 1) (Fin.last m) = inclusionNNtoZZ (m + 1) :=
    (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) (Fin.last m)).2 (by simp)
  -- `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）を `δ` の和に当てたもの
  have hstep : ∀ δ : Finset (HatIdx (m + 1)),
      (∑ j : Fin (m + 1), hatEpsilon F.P (m + 1) (hatIdxOfFin j).1 *
          ((if hatIdxOfFin j ∈ δ then (1 : ℝ) else 0) - 1 / 2)) =
        (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ δ then (1 : ℝ) else 0) - 1 / 2)) +
        hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 *
          ((if hatIdxOfFin (Fin.last m) ∈ δ then (1 : ℝ) else 0) - 1 / 2) := fun δ =>
    (finset_sum_fin_real_eq_finite_sum_of_real_numbers).2.2 m hm
      (fun j => hatEpsilon F.P (m + 1) (hatIdxOfFin j).1 *
        ((if hatIdxOfFin j ∈ δ then (1 : ℝ) else 0) - 1 / 2))
      (fun i => hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
        ((if hatIdxOfFin (Fin.castSucc i) ∈ δ then (1 : ℝ) else 0) - 1 / 2))
      (fun i j h => by simp only [hcast i j h]) (Fin.last m) hl
  have hlast := F.hatIdxOfFin_last_eq_zeroIdx
  -- `ε̂_{M_col} = e(0) = 0`（`def_hat_epsilon` と仮定）
  have hε : hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 = 0 := by
    rw [hlast]
    show hatEpsilon F.P (m + 1) ((m + 1 : ℕ) : ℤ) = 0
    rw [hatEpsilon_zero_mode, h0]
  calc (∑ j : Fin (m + 1), hatEpsilon F.P (m + 1) (hatIdxOfFin j).1 *
          ((if hatIdxOfFin j ∈ insert F.zeroIdx T then (1 : ℝ) else 0) - 1 / 2))
      = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ insert F.zeroIdx T then (1 : ℝ) else 0) - 1 / 2)) +
        hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 *
          ((if hatIdxOfFin (Fin.last m) ∈ insert F.zeroIdx T then (1 : ℝ) else 0) - 1 / 2) :=
          hstep _
                                                        -- `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 *
          ((if hatIdxOfFin (Fin.last m) ∈ insert F.zeroIdx T then (1 : ℝ) else 0) - 1 / 2) := by
          congr 1
          refine Finset.sum_congr rfl (fun i _ => ?_)
          have hiff : hatIdxOfFin (Fin.castSucc i) ∈ insert F.zeroIdx T ↔ hatIdxOfFin (Fin.castSucc i) ∈ T := by
            rw [Finset.mem_insert, or_iff_right (F.hatIdxOfFin_castSucc_ne_zeroIdx i)]
          simp only [hiff]
                                                        -- `μ < M_col` で `ε^♯_μ = ε_μ` を各項へ同時に（以下、第 1 項が `R`）
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 * (1 - 1 / 2) := by
          rw [hlast, if_pos (Finset.mem_insert_self _ _)]
                                                        -- `ε^♯_{M_col} = 1`
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        0 * (1 - 1 / 2) := by rw [hε]                   -- `ε̂_{M_col} = 0`
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        0 := by rw [real_zero_times_is_zero]           -- `real_zero_times_is_zero`（`x → 1 − 1/2`）
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        0 * (0 - 1 / 2) := by rw [real_zero_times_is_zero]
                                                        -- `real_zero_times_is_zero`（`x → 0 − 1/2`）を右辺から左辺へ
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 * (0 - 1 / 2) := by rw [hε]
                                                        -- `ε̂_{M_col} = 0` を右辺から左辺へ
    _ = (∑ i : Fin m, hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.castSucc i)).1 *
          ((if hatIdxOfFin (Fin.castSucc i) ∈ T then (1 : ℝ) else 0) - 1 / 2)) +
        hatEpsilon F.P (m + 1) (hatIdxOfFin (Fin.last m)).1 *
          ((if hatIdxOfFin (Fin.last m) ∈ T then (1 : ℝ) else 0) - 1 / 2) := by
          rw [hlast, if_neg hT]                         -- 仮定 `ε_{M_col} = 0` を右辺から左辺へ
    _ = ∑ j : Fin (m + 1), hatEpsilon F.P (m + 1) (hatIdxOfFin j).1 *
          ((if hatIdxOfFin j ∈ T then (1 : ℝ) else 0) - 1 / 2) :=
          (hstep _).symm
                                                        -- `def_finite_sum_of_real_numbers` の帰納の段（`m → M_col − 1`）

/-- **本文 `selection_rule_of_V_minus_at_critical_point` (1)**: `Λ̂_{ε^♯} = Λ̂_ε`（3 行の鎖）。 -/
theorem minusLambda_insert_zeroIdx_eq (h0 : zeroModeEnergy F.P = 0) (K2 : ℝ) {T : Finset (HatIdx M)}
    (hT : F.zeroIdx ∉ T) :
    F.minusLambda K2 (insert F.zeroIdx T) = F.minusLambda K2 T :=
  calc F.minusLambda K2 (insert F.zeroIdx T)
      = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) *
          Real.exp (∑ j : Fin M, hatEpsilon F.P M (hatIdxOfFin j).1 *
            ((if hatIdxOfFin j ∈ insert F.zeroIdx T then (1 : ℝ) else 0) - 1 / 2)) :=
          F.minusLambda_eq_explicit_sum K2 _           -- `eigenvalues_of_V_minus` の `Λ̂_δ` と `g` の置き方（`δ → ε^♯`）
    _ = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) *
          Real.exp (∑ j : Fin M, hatEpsilon F.P M (hatIdxOfFin j).1 *
            ((if hatIdxOfFin j ∈ T then (1 : ℝ) else 0) - 1 / 2)) := by
          rw [F.explicit_sum_insert_zeroIdx_eq h0 hT]  -- 直前の鎖
    _ = F.minusLambda K2 T := (F.minusLambda_eq_explicit_sum K2 T).symm
                                                        -- `eigenvalues_of_V_minus` の `Λ̂_δ` と `g` の置き方（`δ → ε`）を右辺から左辺へ

/-- **本文 `selection_rule_of_V_minus_at_critical_point` (2)**: `η̂_{ε^♯} = −η̂_ε`
（`epsilon_eigenvalue_on_hat_Q` (2) に `μ → M_col` と仮定 `ε_{M_col} = 0` を当てる）。 -/
theorem eta_insert_zeroIdx {T : Finset (HatIdx M)} (hT : F.zeroIdx ∉ T) :
    F.eta (insert F.zeroIdx T) = -F.eta T :=
  F.epsilon_eigenvalue_on_hat_Q.2.1 T F.zeroIdx hT

/-- **本文 `selection_rule_of_V_minus_at_critical_point` (3)** の `1_ℂ ≠ −1_ℂ`（実部の `1 ≠ −1` による）。 -/
theorem one_ne_neg_one_complex : (1 : ℂ) ≠ -1 := by
  intro h
  have hre := congrArg Complex.re h                     -- 実部を取る
  norm_num at hre                                       -- 実部は `1` と `−1` で、`1 ≠ −1`

/-- **本文 `selection_rule_of_V_minus_at_critical_point` (3)**: `im Q̂_ε ⊆ 𝓕^{(−)}` と `im Q̂_{ε^♯} ⊆ 𝓕^{(−)}` のちょうど一方が成り立つ。 -/
theorem xor_image_subset_odd_insert_zeroIdx {T : Finset (HatIdx M)} (hT : F.zeroIdx ∉ T) :
    Xor ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le)
      ({y : Conf M → ℂ | ∃ x, y = F.Qproj (insert F.zeroIdx T) *ᵥ x} ⊆ oddEigenvectors M F.one_le) := by
  rcases (F.epsilon_eigenvalue_on_hat_Q.1 T).2.1 with h1 | hm1
                                                        -- `η̂_ε ∈ {+1, −1}`（`epsilon_eigenvalue_on_hat_Q` (1)）で場合を分ける
  · -- `η̂_ε = +1` の場合
    have hne : F.eta T ≠ -1 := by rw [h1]; exact one_ne_neg_one_complex
    have hsharp : F.eta (insert F.zeroIdx T) = -1 :=
      calc F.eta (insert F.zeroIdx T)
          = -F.eta T := F.eta_insert_zeroIdx hT         -- (2)
        _ = -1 := by rw [h1]                            -- `η̂_ε = 1_ℂ`
    refine Or.inr ⟨(F.hat_Q_image_sector_by_eta (insert F.zeroIdx T)).1.2 hsharp, fun hA => hne ?_⟩
                                                        -- `hat_Q_image_sector_by_eta` (1) より `im Q̂_{ε^♯} ⊆ 𝓕^{(−)}`
    exact (F.hat_Q_image_sector_by_eta T).1.1 hA        -- `hat_Q_image_sector_by_eta` (1) より `im Q̂_ε ⊆ 𝓕^{(−)}` は成り立たない
  · -- `η̂_ε = −1` の場合
    have hsharp : F.eta (insert F.zeroIdx T) = 1 :=
      calc F.eta (insert F.zeroIdx T)
          = -F.eta T := F.eta_insert_zeroIdx hT         -- (2)
        _ = -(-1 : ℂ) := by rw [hm1]                    -- `η̂_ε = −1_ℂ`
        _ = 1 := complex_double_negation 1              -- `double_negation_in_cc`
    refine Or.inl ⟨(F.hat_Q_image_sector_by_eta T).1.2 hm1, fun hB => one_ne_neg_one_complex ?_⟩
                                                        -- `hat_Q_image_sector_by_eta` (1) より `im Q̂_ε ⊆ 𝓕^{(−)}`
    exact hsharp.symm.trans ((F.hat_Q_image_sector_by_eta (insert F.zeroIdx T)).1.1 hB)
                                                        -- `1_ℂ ≠ −1_ℂ` と `hat_Q_image_sector_by_eta` (1) より `im Q̂_{ε^♯} ⊆ 𝓕^{(−)}` は成り立たない

/-- **本文 `selection_rule_of_V_minus_at_critical_point` (4)**: どの `ε'` にも、`ε'` と第 `M_col` 成分だけが違うか `ε'` 自身である
`ε''` で、`Λ̂_{ε''} = Λ̂_{ε'}` かつ `im Q̂_{ε''} ⊆ 𝓕^{(−)}` を満たすものがある。 -/
theorem exists_odd_image_with_same_minusLambda (h0 : zeroModeEnergy F.P = 0) (K2 : ℝ)
    (T' : Finset (HatIdx M)) :
    ∃ T'' : Finset (HatIdx M), (∀ μ : HatIdx M, μ ≠ F.zeroIdx → (μ ∈ T'' ↔ μ ∈ T')) ∧
      F.minusLambda K2 T'' = F.minusLambda K2 T' ∧
      {y : Conf M → ℂ | ∃ x, y = F.Qproj T'' *ᵥ x} ⊆ oddEigenvectors M F.one_le := by
  by_cases hz : F.zeroIdx ∈ T'
  · -- `ε'_{M_col} = 1` の場合: `ε := ε'[M_col→0]` とすると `ε_{M_col} = 0`、`ε^♯ = ε'`
    have hε : F.zeroIdx ∉ T'.erase F.zeroIdx := Finset.notMem_erase _ _
    have hsharp : insert F.zeroIdx (T'.erase F.zeroIdx) = T' := Finset.insert_erase hz
    have hΛ := F.minusLambda_insert_zeroIdx_eq h0 K2 hε
                                                        -- (1)（`ε → ε'[M_col→0]`）
    rw [hsharp] at hΛ
    rcases F.xor_image_subset_odd_insert_zeroIdx hε with ⟨hA, _⟩ | ⟨hB, _⟩
                                                        -- (3) で `𝓕^{(−)}` に入るほうを `ε''` に取る
    · refine ⟨T'.erase F.zeroIdx, fun μ hμ => ?_, hΛ.symm, hA⟩
      rw [Finset.mem_erase, and_iff_right hμ]           -- `μ ≠ M_col` で `ε''_μ = ε'_μ`
    · rw [hsharp] at hB
      exact ⟨T', fun _ _ => Iff.rfl, rfl, hB⟩
  · -- `ε'_{M_col} = 0` の場合: `ε → ε'`
    have hΛ := F.minusLambda_insert_zeroIdx_eq h0 K2 hz
                                                        -- (1)（`ε → ε'`）
    rcases F.xor_image_subset_odd_insert_zeroIdx hz with ⟨hA, _⟩ | ⟨hB, _⟩
                                                        -- (3) で `𝓕^{(−)}` に入るほうを `ε''` に取る
    · exact ⟨T', fun _ _ => Iff.rfl, rfl, hA⟩
    · refine ⟨insert F.zeroIdx T', fun μ hμ => ?_, hΛ, hB⟩
      rw [Finset.mem_insert, or_iff_right hμ]           -- `μ ≠ M_col` で `ε''_μ = ε'_μ`

/-- **本文 `selection_rule_of_V_minus_at_critical_point`**（主の宣言）: `e(0) = 0`、`ε_{M_col} = 0`、`ε^♯ := ε[M_col→1]` のもとで
(1) `Λ̂_{ε^♯} = Λ̂_ε`、(2) `η̂_{ε^♯} = −η̂_ε`、(3) `im Q̂_ε ⊆ 𝓕^{(−)}` と `im Q̂_{ε^♯} ⊆ 𝓕^{(−)}` のちょうど一方が成り立つ、
(4) どの `ε'` にも、`ε'` と第 `M_col` 成分だけが違うか `ε'` 自身である `ε''` で `Λ̂_{ε''} = Λ̂_{ε'}` かつ `im Q̂_{ε''} ⊆ 𝓕^{(−)}` なるものがある。
`Λ̂` の係数 `(2 sinh 2K_2)^{M_col/2}` の `K_2` は引数 `K2` で受ける（(1)(4) はどの `K2` でも成り立つ）。 -/
theorem selection_rule_of_V_minus_at_critical_point (h0 : zeroModeEnergy F.P = 0) (K2 : ℝ)
    {T : Finset (HatIdx M)} (hT : F.zeroIdx ∉ T) :
    F.minusLambda K2 (insert F.zeroIdx T) = F.minusLambda K2 T ∧
    F.eta (insert F.zeroIdx T) = -F.eta T ∧
    Xor ({y : Conf M → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors M F.one_le)
      ({y : Conf M → ℂ | ∃ x, y = F.Qproj (insert F.zeroIdx T) *ᵥ x} ⊆ oddEigenvectors M F.one_le) ∧
    ∀ T' : Finset (HatIdx M), ∃ T'' : Finset (HatIdx M),
      (∀ μ : HatIdx M, μ ≠ F.zeroIdx → (μ ∈ T'' ↔ μ ∈ T')) ∧
      F.minusLambda K2 T'' = F.minusLambda K2 T' ∧
      {y : Conf M → ℂ | ∃ x, y = F.Qproj T'' *ᵥ x} ⊆ oddEigenvectors M F.one_le :=
  ⟨F.minusLambda_insert_zeroIdx_eq h0 K2 hT, F.eta_insert_zeroIdx hT,
    F.xor_image_subset_odd_insert_zeroIdx hT, F.exists_odd_image_with_same_minusLambda h0 K2⟩

end HatFermiSetup

end Ising2D
