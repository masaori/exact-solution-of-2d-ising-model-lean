/-
# 転送行列の全固有値と重複度を、mathlib の固有空間の次元と `0`・`1` の列の個数で述べる（導出）

本文 `full_spectrum_of_symmetrized_transfer_matrix`・`trace_of_eigenprojector_of_W_is_multiplicity`・
`eigenspace_of_W_is_image_of_eigenprojector`・`value_of_max_odd_sector_eigenvalue_of_V_minus` が与える
`W = V_1^{1/2}V_2V_1^{1/2}` の固有値と重複度を、セクターの重みや固有射影の記号を使わずに述べ直す。
主張に現れる定義は、`RowTransferMatrixAndEnergies.lean` の `rowTransferMatrix`・`gammaEnergy`・`evenEnergy`・`oddEnergy`、
このファイルの冒頭の `spinReversal`・`occupationEigenvalue` と、双対結合定数 `Kstar K2 = -(1/2) log tanh K2` だけである。

* 行の配位は `s : Fin M → ℤˣ`（各成分は `1` か `-1`）。全スピンの反転は `-s`。
* 励起の列は `n : Fin M → Fin 2`。`n = 0` が全ての励起の無い状態で、`|n| = Σ n_μ` が励起の数である。
  本文の語 `ε` とは `ε_μ = 1 - n_μ` で対応する（`complementWord`）。
* 添字 `μ : Fin M` は `0, …, M-1` を動き、本文の添字 `1, …, M` の `μ + 1` に当たる。

証明は、必要十分版 `Ising2D/NecSuf/JointEigenspaceDimension.lean` を、本文の `Q̌_ε`・`Q̂_ε` を配位 `Fin M → ℤˣ` へ
付け替えた族へ当てる。奇のベクトルの側で `η̂_{(1,…,1)} = 1` が使えるのは臨界線の外だけなので、臨界線の上では、
`n_M`（零運動量の成分）を反転しても固有値が変わらないことで個数を数え直す（`ncard_odd_words_eq`）。
-/
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.RowTransferMatrixAndEnergies
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TheoremFullSpectrumOfSymmetrizedTransferMatrix
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremValueOfMaxOddSectorEigenvalueOfVMinus
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimPhysicalWHasPositiveEntries
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonIsRealSymmetric
import Ising2D.NecSuf.JointEigenspaceDimension
import Mathlib.LinearAlgebra.Trace

namespace Ising2D

open Matrix Module Module.End

variable {M : ℕ}

/-! ## 主張に現れる定義 -/

/-- 全スピンの反転 `(x_s)_s ↦ (x_{-s})_s`。固有値 `1` のベクトルが偶、`-1` のベクトルが奇である。

English: The reversal of all spins of a row, as a linear map on vectors indexed by configurations. -/
def spinReversal (M : ℕ) : Module.End ℂ ((Fin M → ℤˣ) → ℂ) :=
  LinearMap.funLeft ℂ ℂ fun s => -s

/-- エネルギーの列 `E` と励起の列 `n` が定める固有値 `(2 sinh 2K₂)^{M/2} exp Σ_μ E_μ (1/2 - n_μ)`。

English: The number `(2 sinh 2K2)^(M/2) exp Σ E_μ (1/2 - n_μ)` for the occupation numbers `n` and the energies `E`. -/
noncomputable def occupationEigenvalue (K2 : ℝ) (E : Fin M → ℝ) (n : Fin M → Fin 2) : ℝ :=
  (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) * Real.exp (∑ μ, E μ * (1 / 2 - (n μ : ℕ)))

theorem unitConfEquiv_neg (s : Fin M → ℤˣ) :
    unitConfEquiv M (-s) = flipConf (unitConfEquiv M s) := by
  funext m
  change idxOfSpin (unitSpinEquiv (-s m)) = flipIdx (idxOfSpin (unitSpinEquiv (s m)))
  rcases Int.units_eq_one_or (s m) with h | h <;> rw [h] <;>
    norm_num [unitSpinEquiv, idxOfSpin, flipIdx]

theorem spinReversal_eq_toLin' :
    spinReversal M = toLin' ((epsilon M).submatrix (unitConfEquiv M) (unitConfEquiv M)) := by
  refine LinearMap.ext fun x => funext fun s => ?_
  change x (-s) = ∑ t, epsilon M (unitConfEquiv M s) (unitConfEquiv M t) * x t
  simp only [epsilon_apply, ← unitConfEquiv_neg, (unitConfEquiv M).injective.eq_iff, ite_mul,
    one_mul, zero_mul, Finset.sum_ite_eq', Finset.mem_univ, if_true]

/-- `Conf M` の上の行列を、配位 `Fin M → ℤˣ` の上の線型写像として読む。 -/
noncomputable def endOfMatrix (A : TensorPow M) : Module.End ℂ ((Fin M → ℤˣ) → ℂ) :=
  toLin' (A.submatrix (unitConfEquiv M) (unitConfEquiv M))

theorem endOfMatrix_mul (A B : TensorPow M) :
    endOfMatrix (A * B) = endOfMatrix A * endOfMatrix B := by
  rw [endOfMatrix, ← submatrix_mul_equiv A B _ (unitConfEquiv M) _, toLin'_mul]
  rfl

theorem endOfMatrix_smul (c : ℂ) (A : TensorPow M) : endOfMatrix (c • A) = c • endOfMatrix A := by
  exact map_smul toLin' c (A.submatrix (unitConfEquiv M) (unitConfEquiv M))

theorem endOfMatrix_zero : endOfMatrix (0 : TensorPow M) = 0 := by
  exact map_zero toLin'

theorem endOfMatrix_one : endOfMatrix (1 : TensorPow M) = 1 := by
  rw [endOfMatrix, submatrix_one_equiv, toLin'_one]
  rfl

theorem endOfMatrix_sum {ι : Type*} [Fintype ι] (A : ι → TensorPow M) :
    endOfMatrix (∑ i, A i) = ∑ i, endOfMatrix (A i) := by
  have h : (∑ i, A i).submatrix (unitConfEquiv M) (unitConfEquiv M) =
      ∑ i, (A i).submatrix (unitConfEquiv M) (unitConfEquiv M) := by
    ext s t
    simp only [submatrix_apply, Matrix.sum_apply]
  rw [endOfMatrix, h, map_sum]
  rfl

/-- トレースが 1 の冪等行列の像は 1 次元である。 -/
theorem finrank_range_endOfMatrix {A : TensorPow M} (hAA : A * A = A) (htr : A.trace = 1) :
    finrank ℂ (LinearMap.range (endOfMatrix A)) = 1 := by
  have hidem : IsIdempotentElem (endOfMatrix A) := by
    rw [IsIdempotentElem, ← endOfMatrix_mul, hAA]
  have h := (LinearMap.IsIdempotentElem.isProj_range _ hidem).trace
  have htr' : (A.submatrix (unitConfEquiv M) (unitConfEquiv M)).trace = A.trace :=
    (unitConfEquiv M).sum_comp fun k => A k k
  rw [endOfMatrix, trace_toLin'_eq, htr', htr] at h
  exact_mod_cast h.symm

/-! ## 励起の列と本文の語 -/

/-- 本文の語 `ε` に当たる `ε_μ = 1 - n_μ`。 -/
def complementWord (n : Fin M → Fin 2) : Fin M → Fin 2 := fun μ => 1 - n μ

theorem complementWord_bijective : Function.Bijective (complementWord (M := M)) :=
  Function.Involutive.bijective fun n => funext fun μ => by
    change 1 - (1 - n μ) = n μ
    generalize n μ = a
    fin_cases a <;> rfl

theorem sub_card_finsetOfWord_complementWord (n : Fin M → Fin 2) :
    M - (CheckFermi.finsetOfWord (complementWord n)).card = ∑ μ, (n μ : ℕ) := by
  have hcard : (CheckFermi.finsetOfWord (complementWord n)).card = ∑ μ, (1 - (n μ : ℕ)) := by
    rw [CheckFermi.finsetOfWord, Finset.card_filter]
    refine Finset.sum_congr rfl fun μ _ => ?_
    change (if 1 - n μ = 1 then 1 else 0) = _
    generalize n μ = a
    fin_cases a <;> rfl
  have hadd : ∑ μ, (1 - (n μ : ℕ)) + ∑ μ, (n μ : ℕ) = M := by
    rw [← Finset.sum_add_distrib]
    calc ∑ μ, (1 - (n μ : ℕ) + (n μ : ℕ)) = ∑ _μ : Fin M, 1 :=
          Finset.sum_congr rfl fun μ _ => Nat.sub_add_cancel (Nat.le_of_lt_succ (n μ).2)
      _ = M := by simp
  omega

private theorem occupation_sign (n : Fin M → Fin 2) (μ : Fin M) (p : Prop) [Decidable p]
    (hp : p ↔ complementWord n μ = 1) :
    ((if p then (1 : ℝ) else 0) - 1 / 2) = 1 / 2 - (n μ : ℕ) := by
  have hiff : p ↔ n μ = 0 := by
    rw [hp]
    change 1 - n μ = 1 ↔ n μ = 0
    generalize n μ = a
    fin_cases a <;> simp
  by_cases h : n μ = 0
  · rw [if_pos (hiff.2 h), h]
    norm_num
  · have h1 : n μ = 1 := by
      revert h
      generalize n μ = a
      fin_cases a <;> simp
    rw [if_neg (fun hq => h (hiff.1 hq)), h1]
    norm_num

theorem checkLambda_complementWord (P : IsingParam) (n : Fin M → Fin 2) :
    checkLambda ((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)) (checkGam P M)
        (CheckFermi.finsetOfWord (complementWord n)) =
      occupationEigenvalue P.K2 (evenEnergy P.K1 P.K2) n := by
  rw [checkLambda, occupationEigenvalue]
  congr 2
  refine Finset.sum_congr rfl fun μ _ => ?_
  rw [occupation_sign n μ _ (by simp [CheckFermi.finsetOfWord])]
  congr 1
  exact checkGam_eq_evenEnergy P μ

theorem minusLambda_complementWord (F : HatFermiSetup M) (n : Fin M → Fin 2) :
    F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord (complementWord n)) =
      occupationEigenvalue F.P.K2 (oddEnergy F.P.K1 F.P.K2) n := by
  rw [HatFermiSetup.minusLambda, occupationEigenvalue]
  congr 2
  refine Finset.sum_congr rfl fun μ _ => ?_
  rw [occupation_sign n μ _ (HatFermiSetup.hatIdxOfFin_mem_finsetOfBinWord _ _),
    hatEpsilon_eq_oddEnergy]

/-! ## 偶のベクトル -/

/-- `W` の固有値 `lam` の偶の固有ベクトルのなす空間の次元は、`|n|` が偶数で `λ⁺_n = lam` となる `n` の個数である。 -/
theorem finrank_even_eigenspace_eq_ncard [NeZero M] (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1)
    (hK2 : 0 < K2) (lam : ℂ) :
    finrank ℂ ↥(eigenspace (toLin' (rowTransferMatrix M K1 K2)) lam ⊓
        eigenspace (spinReversal M) 1) =
      {n : Fin M → Fin 2 | Even (∑ μ, (n μ : ℕ)) ∧
        (occupationEigenvalue K2 (evenEnergy K1 K2) n : ℂ) = lam}.ncard := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  let P : IsingParam := ⟨K1, K2, hK1, hK2⟩
  let F := checkFermiOf P (by omega : r + 2 ≠ 0)
  let T : (Fin (r + 2) → Fin 2) → Finset (Fin (r + 2)) :=
    fun n => CheckFermi.finsetOfWord (complementWord n)
  have hword : Function.Bijective (CheckFermi.finsetOfWord (M := r + 2)) := by
    refine (Fintype.bijective_iff_injective_and_card _).2 ⟨fun n n' h => funext fun μ => ?_, by simp⟩
    have hμ : n μ = 1 ↔ n' μ = 1 := by
      simpa [CheckFermi.finsetOfWord] using Finset.ext_iff.1 h μ
    generalize n μ = a at hμ
    generalize n' μ = b at hμ
    fin_cases a <;> fin_cases b <;> simp_all
  have hT : Function.Bijective T := hword.comp complementWord_bijective
  have heta (n) : F.eta (T n) = (-1 : ℂ) ^ (∑ μ, (n μ : ℕ)) := by
    rw [F.eta_eq_eta_univ_mul, (max_eigenvector_in_even_sector P hM).1, one_mul,
      sub_card_finsetOfWord_complementWord]
  have hetaEven (n) : F.eta (T n) = 1 ↔ Even (∑ μ, (n μ : ℕ)) := by
    rw [heta]
    exact neg_one_pow_eq_one_iff_even (by norm_num)
  rw [rowTransferMatrix_eq_submatrix, spinReversal_eq_toLin']
  have h := NecSuf.finrank_jointEigenspace_eq_ncard
    (A := endOfMatrix (physicalSymTransferC (r + 2) K1 K2)) (U := endOfMatrix (epsilon (r + 2)))
    (Q := fun n => endOfMatrix (F.Qproj (T n))) (u := fun n => F.eta (T n))
    (a := fun n => (occupationEigenvalue K2 (evenEnergy K1 K2) n : ℂ)) (μ := lam) (ν := 1)
    (fun n n' hne => by
      rw [← endOfMatrix_mul, F.Qproj_mul_Qproj_of_ne (hT.1.ne hne), endOfMatrix_zero])
    (fun n => by rw [← endOfMatrix_mul, F.Qproj_mul_self])
    (by
      rw [← endOfMatrix_sum, hT.sum_comp (fun S => F.Qproj S), F.sum_Qproj, endOfMatrix_one])
    (fun n => finrank_range_endOfMatrix (F.Qproj_mul_self _) (F.trace_Qproj _))
    (fun n => by rw [← endOfMatrix_mul, F.epsilon_mul_Qproj, endOfMatrix_smul])
    (fun n hn => by
      have hW := ((W_on_weighted_check_Q P r (T n)).2.2
        ((plus_sector_weight_by_value_of_eta F _).1 hn)).1
      rw [← endOfMatrix_mul]
      refine (congrArg endOfMatrix hW).trans ?_
      rw [endOfMatrix_smul]
      congr 2
      exact checkLambda_complementWord P n)
  refine h.trans ?_
  simp only [hetaEven]

/-! ## 奇のベクトル -/

/-- 零運動量の成分だけを反転した列。 -/
private def flipZeroMode {r : ℕ} (n : Fin (r + 2) → Fin 2) : Fin (r + 2) → Fin 2 :=
  Function.update n (Fin.last (r + 1)) (1 - n (Fin.last (r + 1)))

private theorem flipZeroMode_involutive {r : ℕ} :
    Function.Involutive (flipZeroMode (r := r)) := by
  intro n
  rw [flipZeroMode, flipZeroMode, Function.update_self, Function.update_idem]
  have h : 1 - (1 - n (Fin.last (r + 1))) = n (Fin.last (r + 1)) := by
    generalize n (Fin.last (r + 1)) = a
    fin_cases a <;> rfl
  rw [h, Function.update_eq_self]

private theorem sum_flipZeroMode {r : ℕ} (n : Fin (r + 2) → Fin 2) :
    Even (∑ μ, (flipZeroMode n μ : ℕ)) ↔ Odd (∑ μ, (n μ : ℕ)) := by
  rw [Fin.sum_univ_castSucc, Fin.sum_univ_castSucc (fun μ => (n μ : ℕ))]
  have h (i : Fin (r + 1)) : flipZeroMode n i.castSucc = n i.castSucc :=
    Function.update_of_ne (Fin.castSucc_lt_last i).ne _ _
  simp only [h]
  rw [flipZeroMode, Function.update_self]
  generalize n (Fin.last (r + 1)) = a
  fin_cases a
  · simp [Nat.even_add_one]
  · simp [Nat.odd_add_one]

private theorem occupationEigenvalue_flipZeroMode {r : ℕ} {K1 K2 : ℝ} (h0 : Kstar K2 - K1 = 0)
    (n : Fin (r + 2) → Fin 2) :
    occupationEigenvalue K2 (oddEnergy K1 K2) (flipZeroMode n) =
      occupationEigenvalue K2 (oddEnergy K1 K2) n := by
  rw [occupationEigenvalue, occupationEigenvalue]
  congr 2
  refine Finset.sum_congr rfl fun μ _ => ?_
  by_cases hμ : μ = Fin.last (r + 1)
  · have : oddEnergy K1 K2 μ = 0 := by
      rw [oddEnergy, if_pos (by rw [hμ, Fin.val_last]), h0, mul_zero]
    rw [this, zero_mul, zero_mul]
  · rw [flipZeroMode, Function.update_of_ne hμ]

/-- 奇のベクトルの側の数え直し: `η̂` の符号の約束 `c = ±1` が `-1` になり得るのは臨界線の上だけで、
そこでは零運動量の成分を反転しても固有値が変わらない。 -/
private theorem ncard_odd_words_eq {r : ℕ} {K1 K2 : ℝ} {c : ℂ} (hc : c = 1 ∨ c = -1)
    (hcrit : c = -1 → Kstar K2 - K1 = 0) (lam : ℂ) :
    {n : Fin (r + 2) → Fin 2 | c * (-1) ^ (∑ μ, (n μ : ℕ)) = -1 ∧
        (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ) = lam}.ncard =
      {n : Fin (r + 2) → Fin 2 | Odd (∑ μ, (n μ : ℕ)) ∧
        (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ) = lam}.ncard := by
  rcases hc with rfl | rfl
  · simp only [one_mul, neg_one_pow_eq_neg_one_iff_odd (show (-1 : ℂ) ≠ 1 by norm_num)]
  · simp only [neg_one_mul, neg_inj, neg_one_pow_eq_one_iff_even (show (-1 : ℂ) ≠ 1 by norm_num)]
    refine Set.ncard_congr (fun n _ => flipZeroMode n) ?_ ?_ ?_
    · rintro n ⟨hn, hlam⟩
      refine ⟨?_, by rw [occupationEigenvalue_flipZeroMode (hcrit rfl), hlam]⟩
      rwa [← sum_flipZeroMode, flipZeroMode_involutive]
    · intro n n' _ _ h
      exact flipZeroMode_involutive.injective h
    · rintro n ⟨hn, hlam⟩
      exact ⟨flipZeroMode n, ⟨(sum_flipZeroMode n).2 hn, by
        rw [occupationEigenvalue_flipZeroMode (hcrit rfl), hlam]⟩, flipZeroMode_involutive n⟩

/-- `W` の固有値 `lam` の奇の固有ベクトルのなす空間の次元は、`|n|` が奇数で `λ⁻_n = lam` となる `n` の個数である。 -/
theorem finrank_odd_eigenspace_eq_ncard [NeZero M] (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1)
    (hK2 : 0 < K2) (lam : ℂ) :
    finrank ℂ ↥(eigenspace (toLin' (rowTransferMatrix M K1 K2)) lam ⊓
        eigenspace (spinReversal M) (-1)) =
      {n : Fin M → Fin 2 | Odd (∑ μ, (n μ : ℕ)) ∧
        (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ) = lam}.ncard := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  let F : HatFermiSetup (r + 2) := ⟨⟨K1, K2, hK1, hK2⟩, hM⟩
  let T : (Fin (r + 2) → Fin 2) → Finset (HatIdx (r + 2)) :=
    fun n => HatFermiSetup.finsetOfBinWord (complementWord n)
  have hT : Function.Bijective T :=
    HatFermiSetup.finsetOfBinWord_bijective.comp complementWord_bijective
  have heta (n) : F.eta (T n) = F.eta Finset.univ * (-1 : ℂ) ^ (∑ μ, (n μ : ℕ)) := by
    rw [F.eta_eq_eta_univ_mul, HatFermiSetup.card_finsetOfBinWord,
      sub_card_finsetOfWord_complementWord]
  have hcrit : F.eta Finset.univ = -1 → Kstar K2 - K1 = 0 := by
    intro h
    by_contra h0
    have h1 := F.eta_univ_eq_one_of_zeroModeEnergy_ne_zero (mul_ne_zero two_ne_zero h0)
    rw [h1] at h
    norm_num at h
  rw [rowTransferMatrix_eq_submatrix, spinReversal_eq_toLin']
  have h := NecSuf.finrank_jointEigenspace_eq_ncard
    (A := endOfMatrix (physicalSymTransferC (r + 2) K1 K2)) (U := endOfMatrix (epsilon (r + 2)))
    (Q := fun n => endOfMatrix (F.Qproj (T n))) (u := fun n => F.eta (T n))
    (a := fun n => (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ)) (μ := lam) (ν := -1)
    (fun n n' hne => by
      rw [← endOfMatrix_mul, F.Qproj_mul_Qproj_of_ne (hT.1.ne hne), endOfMatrix_zero])
    (fun n => by rw [← endOfMatrix_mul, F.Qproj_mul_self])
    (by
      rw [← endOfMatrix_sum, hT.sum_comp (fun S => F.Qproj S), F.sum_Qproj, endOfMatrix_one])
    (fun n => finrank_range_endOfMatrix (F.Qproj_mul_self _) (F.trace_Qproj _))
    (fun n => by rw [← endOfMatrix_mul, F.epsilon_mul_Qproj, endOfMatrix_smul])
    (fun n hn => by
      have hW := ((W_on_weighted_hat_Q r F (T n)).2.2
        ((minus_sector_weight_by_value_of_hat_eta F _).1 hn)).1
      rw [← endOfMatrix_mul]
      refine (congrArg endOfMatrix hW).trans ?_
      rw [endOfMatrix_smul]
      congr 2
      exact minusLambda_complementWord F n)
  refine h.trans ?_
  simp only [heta]
  exact ncard_odd_words_eq (F.eta_mem _) hcrit lam

/-! ## 固有空間全体 -/

/-- `W` の固有空間の次元は、偶の側と奇の側の個数の和である。 -/
theorem finrank_eigenspace_eq_ncard_add_ncard [NeZero M] (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1)
    (hK2 : 0 < K2) (lam : ℂ) :
    finrank ℂ (eigenspace (toLin' (rowTransferMatrix M K1 K2)) lam) =
      {n : Fin M → Fin 2 | Even (∑ μ, (n μ : ℕ)) ∧
        (occupationEigenvalue K2 (evenEnergy K1 K2) n : ℂ) = lam}.ncard +
      {n : Fin M → Fin 2 | Odd (∑ μ, (n μ : ℕ)) ∧
        (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ) = lam}.ncard := by
  rw [← finrank_even_eigenspace_eq_ncard hM hK1 hK2, ← finrank_odd_eigenspace_eq_ncard hM hK1 hK2]
  refine NecSuf.finrank_eigenspace_eq_add_of_involution two_ne_zero ?_ ?_
  · refine LinearMap.ext fun x => funext fun s => ?_
    change x (- -s) = x s
    rw [neg_neg]
  · rw [rowTransferMatrix_eq_submatrix, spinReversal_eq_toLin']
    change endOfMatrix _ * endOfMatrix _ = endOfMatrix _ * endOfMatrix _
    rw [← endOfMatrix_mul, ← endOfMatrix_mul,
      (epsilon_commute_physicalSymTransferC K1 hK2).eq]

/-! ## 奇のベクトルの上の最大の固有値 -/

private theorem abs_zeroMode_lt_oddEnergy (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2)
    {μ : Fin M} (hμ : (μ : ℕ) + 1 ≠ M) : |2 * (Kstar K2 - K1)| < oddEnergy K1 K2 μ := by
  have hlt := μ.2
  have hidx : IntegerMomentumNonzeroIndex M (finIndexToZZ M μ) := by
    rw [IntegerMomentumNonzeroIndex, finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    omega
  have h := (gammaFn_thetaInteger_gt_abs_zeroModeEnergy ⟨K1, K2, hK1, hK2⟩ M hM _ hidx).1
  rw [← hatEpsilon_of_nonzero _ hidx] at h
  exact h.trans_eq (hatEpsilon_eq_oddEnergy ⟨K1, K2, hK1, hK2⟩ μ)

private theorem odd_eigenspace_ne_bot_iff [NeZero M] (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1)
    (hK2 : 0 < K2) (lam : ℝ) :
    eigenspace (toLin' (rowTransferMatrix M K1 K2)) (lam : ℂ) ⊓ eigenspace (spinReversal M) (-1) ≠ ⊥ ↔
      ∃ n : Fin M → Fin 2, Odd (∑ μ, (n μ : ℕ)) ∧
        occupationEigenvalue K2 (oddEnergy K1 K2) n = lam := by
  rw [ne_eq, ← Submodule.finrank_eq_zero (R := ℂ), finrank_odd_eigenspace_eq_ncard hM hK1 hK2,
    Set.ncard_eq_zero, ← ne_eq, ← Set.nonempty_iff_ne_empty]
  exact exists_congr fun n => and_congr_right fun _ => Complex.ofReal_inj

/-- `W` の奇のベクトルの上の最大の固有値は
`(2 sinh 2K₂)^{M/2} exp(½ Σ_{μ<M} ε_μ - ½ ε_M)`、`ε_M = 2(K₂* - K₁)` である（`n` が零運動量の成分だけ `1` のとき）。 -/
theorem isGreatest_odd_eigenvalue [NeZero M] (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1)
    (hK2 : 0 < K2) :
    IsGreatest {lam : ℝ | eigenspace (toLin' (rowTransferMatrix M K1 K2)) (lam : ℂ) ⊓
        eigenspace (spinReversal M) (-1) ≠ ⊥}
      ((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) *
        Real.exp (1 / 2 * ∑ μ ∈ Finset.Ico 1 M, gammaEnergy K1 K2 (2 * Real.pi * μ / M)
          - 1 / 2 * (2 * (Kstar K2 - K1)))) := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  set E : Fin (r + 2) → ℝ := oddEnergy K1 K2 with hE
  set e0 : ℝ := 2 * (Kstar K2 - K1) with he0
  have hlast : E (Fin.last (r + 1)) = e0 := by
    rw [hE, oddEnergy, if_pos (by rw [Fin.val_last])]
  have hlt (i : Fin (r + 1)) : |e0| < E i.castSucc :=
    abs_zeroMode_lt_oddEnergy hM hK1 hK2 (by have := i.2; simp only [Fin.val_castSucc]; omega)
  have hsum : ∑ μ ∈ Finset.Ico 1 (r + 2), gammaEnergy K1 K2 (2 * Real.pi * μ / (r + 2 : ℕ)) =
      ∑ i : Fin (r + 1), E i.castSucc := by
    rw [Finset.sum_Ico_eq_sum_range, show r + 2 - 1 = r + 1 from rfl, Finset.sum_range]
    refine Finset.sum_congr rfl fun i _ => ?_
    rw [hE, oddEnergy, if_neg (by have := i.2; rw [Fin.val_castSucc]; omega), Fin.val_castSucc,
      Nat.add_comm 1, Nat.cast_succ]
  have hpre : 0 ≤ (2 * Real.sinh (2 * K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) :=
    Real.rpow_nonneg (mul_nonneg zero_le_two (Real.sinh_nonneg_iff.2 (by linarith))) _
  rw [hsum]
  constructor
  · rw [Set.mem_setOf_eq, odd_eigenspace_ne_bot_iff hM hK1 hK2]
    refine ⟨Fin.snoc (fun _ => 0) 1, ?_, ?_⟩
    · rw [Fin.sum_univ_castSucc]
      simp
    · rw [occupationEigenvalue, Fin.sum_univ_castSucc]
      simp only [Fin.snoc_castSucc, Fin.snoc_last, ← hE, hlast]
      congr 2
      rw [Finset.mul_sum]
      congr 1
      · refine Finset.sum_congr rfl fun i _ => ?_
        simp
        ring
      · norm_num
        ring
  · intro lam hlam
    obtain ⟨n, hodd, rfl⟩ := (odd_eigenspace_ne_bot_iff hM hK1 hK2 lam).1 hlam
    rw [occupationEigenvalue]
    refine mul_le_mul_of_nonneg_left (Real.exp_le_exp.2 ?_) hpre
    rw [← hE, Fin.sum_univ_castSucc, hlast, Finset.mul_sum]
    have hterm (i : Fin (r + 1)) :
        E i.castSucc * (1 / 2 - (n i.castSucc : ℕ)) ≤ 1 / 2 * E i.castSucc := by
      have h1 : (0 : ℝ) ≤ (n i.castSucc : ℕ) := Nat.cast_nonneg _
      have h2 := (abs_nonneg e0).trans (hlt i).le
      nlinarith [mul_nonneg h2 h1]
    by_cases hn : n (Fin.last (r + 1)) = 1
    · have h := Finset.sum_le_sum fun i (_ : i ∈ Finset.univ) => hterm i
      rw [hn]
      norm_num at h ⊢
      linarith
    · have hn0 : n (Fin.last (r + 1)) = 0 := by
        revert hn
        generalize n (Fin.last (r + 1)) = a
        fin_cases a <;> simp
      obtain ⟨j, hj⟩ : ∃ j : Fin (r + 1), n j.castSucc = 1 := by
        by_contra hnone
        push Not at hnone
        have hz (i : Fin (r + 1)) : n i.castSucc = 0 := by
          have := hnone i
          revert this
          generalize n i.castSucc = a
          fin_cases a <;> simp
        rw [Fin.sum_univ_castSucc, hn0] at hodd
        simp [hz] at hodd
      have hjterm : E j.castSucc * (1 / 2 - (n j.castSucc : ℕ)) =
          1 / 2 * E j.castSucc - E j.castSucc := by
        rw [hj]
        norm_num
        ring
      have h := Finset.sum_le_sum fun i (_ : i ∈ Finset.univ.erase j) => hterm i
      rw [← Finset.add_sum_erase _ _ (Finset.mem_univ j),
        ← Finset.add_sum_erase _ (fun i : Fin (r + 1) => 1 / 2 * E i.castSucc) (Finset.mem_univ j),
        hjterm, hn0]
      have hj' := hlt j
      have habs := le_abs_self e0
      norm_num at h ⊢
      linarith

/-! ## まとめ -/

/-- **転送行列の全固有値と重複度**。`M ≥ 2`、`K₁, K₂ > 0` とする。臨界線 `sinh 2K₁ sinh 2K₂ = 1` を除外しない。

1. 偶のベクトルの上の `W` の固有値は、`|n|` が偶数の `λ⁺_n`（重複度は `n` の個数）。
2. 奇のベクトルの上の `W` の固有値は、`|n|` が奇数の `λ⁻_n`（重複度は `n` の個数）。
3. `W` の固有空間の次元は、この二つの個数の和。
4. 奇の固有ベクトルを持つ最大の固有値の値。固有値が全て実数であることは 1・2 の右辺から分かる。

English: All eigenvalues of the symmetrized transfer matrix with their multiplicities, separately for even and odd vectors, and the largest eigenvalue with an odd eigenvector. -/
theorem spectrum_of_rowTransferMatrix [NeZero M] (hM : 2 ≤ M) {K1 K2 : ℝ} (hK1 : 0 < K1)
    (hK2 : 0 < K2) :
    (∀ lam : ℂ,
      finrank ℂ ↥(eigenspace (toLin' (rowTransferMatrix M K1 K2)) lam ⊓
          eigenspace (spinReversal M) 1) =
        {n : Fin M → Fin 2 | Even (∑ μ, (n μ : ℕ)) ∧
          (occupationEigenvalue K2 (evenEnergy K1 K2) n : ℂ) = lam}.ncard) ∧
    (∀ lam : ℂ,
      finrank ℂ ↥(eigenspace (toLin' (rowTransferMatrix M K1 K2)) lam ⊓
          eigenspace (spinReversal M) (-1)) =
        {n : Fin M → Fin 2 | Odd (∑ μ, (n μ : ℕ)) ∧
          (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ) = lam}.ncard) ∧
    (∀ lam : ℂ,
      finrank ℂ (eigenspace (toLin' (rowTransferMatrix M K1 K2)) lam) =
        {n : Fin M → Fin 2 | Even (∑ μ, (n μ : ℕ)) ∧
          (occupationEigenvalue K2 (evenEnergy K1 K2) n : ℂ) = lam}.ncard +
        {n : Fin M → Fin 2 | Odd (∑ μ, (n μ : ℕ)) ∧
          (occupationEigenvalue K2 (oddEnergy K1 K2) n : ℂ) = lam}.ncard) ∧
    IsGreatest {lam : ℝ | eigenspace (toLin' (rowTransferMatrix M K1 K2)) (lam : ℂ) ⊓
        eigenspace (spinReversal M) (-1) ≠ ⊥}
      ((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) *
        Real.exp (1 / 2 * ∑ μ ∈ Finset.Ico 1 M, gammaEnergy K1 K2 (2 * Real.pi * μ / M)
          - 1 / 2 * (2 * (Kstar K2 - K1)))) :=
  ⟨finrank_even_eigenspace_eq_ncard hM hK1 hK2, finrank_odd_eigenspace_eq_ncard hM hK1 hK2,
    finrank_eigenspace_eq_ncard_add_ncard hM hK1 hK2, isGreatest_odd_eigenvalue hM hK1 hK2⟩

end Ising2D
