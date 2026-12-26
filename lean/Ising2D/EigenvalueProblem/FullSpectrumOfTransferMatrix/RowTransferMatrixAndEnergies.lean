/-
# 隣り合う行の配位で成分を書いた転送行列、二つのセクターのエネルギー、分配関数の 4 項の式

対称化した転送行列 `W = V_1^{1/2}V_2V_1^{1/2}` と、偶・奇の側のエネルギーを、途中の記号を使わずに定義し直し、
このリポジトリの既存の記号と一致することを示す。そのうえで、分配関数が `W` の冪のトレースに等しいことと、
4 項の式を、これらの定義と mathlib の関数だけで述べる。

* 行の配位は `s : Fin M → ℤˣ`（各成分は `1` か `-1`）。
* 添字 `μ : Fin M` は `0, …, M-1` を動き、本文の添字 `1, …, M` の `μ + 1` に当たる。
-/
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TraceFormula
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimPhysicalWHasPositiveEntries

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 主張に現れる定義 -/

/-- 対称化した転送行列 `W`。`s`・`t` は隣り合う 2 行の配位で、`m + 1` は `M` を法とする。

English: The symmetrized transfer matrix, given by its entries. Rows and columns are indexed by the spin configurations of a row. The entries are real and are regarded as complex numbers. -/
noncomputable def rowTransferMatrix (M : ℕ) [NeZero M] (K1 K2 : ℝ) :
    Matrix (Fin M → ℤˣ) (Fin M → ℤˣ) ℂ := fun s t =>
  (Real.exp (K1 / 2 * ∑ m, (s m : ℝ) * s (m + 1) + K2 * ∑ m, (s m : ℝ) * t m
    + K1 / 2 * ∑ m, (t m : ℝ) * t (m + 1)) : ℂ)

/-- `cosh γ(θ) = cosh 2K₁ cosh 2K₂* - sinh 2K₁ sinh 2K₂* cos θ` を満たす `γ(θ) ≥ 0`。

English: The energy `γ(θ) ≥ 0` of a mode with momentum `θ`. -/
noncomputable def gammaEnergy (K1 K2 θ : ℝ) : ℝ :=
  Real.arcosh (Real.cosh (2 * K1) * Real.cosh (2 * Kstar K2)
    - Real.sinh (2 * K1) * Real.sinh (2 * Kstar K2) * Real.cos θ)

/-- 偶の側のエネルギー `γ_μ`（半整数の運動量）。

English: The energies of the even sector, with momenta `2π(μ - 1/2)/M`. The index starts from `0`. -/
noncomputable def evenEnergy (K1 K2 : ℝ) (μ : Fin M) : ℝ :=
  gammaEnergy K1 K2 (2 * Real.pi * (μ + 1 / 2) / M)

/-- 奇の側のエネルギー `ε_μ`（整数の運動量）。最後の添字が零運動量で、その値は `2(K₂* - K₁)` である。

English: The energies of the odd sector, with momenta `2πμ/M`. The last one belongs to the zero-momentum mode and is the signed number `2(K2* - K1)`. -/
noncomputable def oddEnergy (K1 K2 : ℝ) (μ : Fin M) : ℝ :=
  if (μ : ℕ) + 1 = M then 2 * (Kstar K2 - K1) else gammaEnergy K1 K2 (2 * Real.pi * (μ + 1) / M)

/-! ## 配位の付け替え `Fin M → ℤˣ` と `Conf M` -/

/-- `-1 ∈ ℤ` の像は `-1 ∈ ℝ` である。 -/
private theorem intCast_neg_one : ((-1 : ℤ) : ℝ) = -1 :=
  (inclusion_zz_to_rr_preserves_negation 1).trans
    (congrArg (fun x : ℝ => -x) inclusion_zz_to_rr_of_one_intCast)

/-- 添字 `μ + 1` の像は、`μ` の像と `1` の和である。 -/
private theorem intCast_index_add_one (μ : ℕ) : (((μ : ℤ) + 1 : ℤ) : ℝ) = (μ : ℝ) + 1 := by
  rw [inclusion_zz_to_rr_preserves_sum, inclusion_zz_to_rr_of_natCast,
    inclusion_zz_to_rr_of_one_intCast]

/-- `ℤˣ = {1, -1}` の元を `ℝ` の元として読む全単射。 -/
noncomputable def unitSpinEquiv : ℤˣ ≃ SpinVal where
  toFun u := ⟨((u : ℤ) : ℝ), by
    rcases Int.units_eq_one_or u with rfl | rfl
    · exact Or.inl inclusion_zz_to_rr_of_one_intCast
    · exact Or.inr intCast_neg_one⟩
  invFun r := if (r : ℝ) = 1 then 1 else -1
  left_inv u := by
    rcases Int.units_eq_one_or u with rfl | rfl
    · exact if_pos inclusion_zz_to_rr_of_one_intCast
    · exact if_neg fun h => absurd (intCast_neg_one.symm.trans h) (by norm_num)
  right_inv r := by
    obtain ⟨r, rfl | rfl⟩ := r
    · refine Subtype.ext ?_
      change (((if (1 : ℝ) = 1 then (1 : ℤˣ) else -1 : ℤˣ) : ℤ) : ℝ) = 1
      rw [if_pos rfl]
      exact inclusion_zz_to_rr_of_one_intCast
    · refine Subtype.ext ?_
      change (((if (-1 : ℝ) = 1 then (1 : ℤˣ) else -1 : ℤˣ) : ℤ) : ℝ) = -1
      rw [if_neg (by norm_num)]
      exact intCast_neg_one

/-- 行の配位の付け替え。 -/
noncomputable def unitConfEquiv (M : ℕ) : (Fin M → ℤˣ) ≃ Conf M :=
  (Equiv.piCongrRight fun _ => unitSpinEquiv).trans (configBasisIso M)

theorem rowTransferMatrix_eq_submatrix [NeZero M] (K1 K2 : ℝ) :
    rowTransferMatrix M K1 K2 =
      (physicalSymTransferC M K1 K2).submatrix (unitConfEquiv M) (unitConfEquiv M) := by
  ext s t
  have hnext (m : Fin M) : nextSite m = m + 1 := by
    apply Fin.ext
    rw [Fin.val_add, Fin.val_one', Nat.add_mod_mod]
    rfl
  refine Eq.trans ?_ (physicalSymTransferC_apply_configBasisIso K1 K2
    (fun m => unitSpinEquiv (s m)) (fun m => unitSpinEquiv (t m))).symm
  simp only [rowTransferMatrix, squareRootV1DiagonalEntry, secondTransferEntry,
    adjacentSpinProductSum, sameSiteSpinProductSum, hnext, ← real_exp_add_of_exp_product]
  congr 2

/-- 分配関数は `W` の冪のトレースに等しい。

English: The partition function is the trace of the `N`-th power of the symmetrized transfer matrix. -/
theorem partitionFunction_eq_trace_rowTransferMatrix_pow [NeZero M] {N : ℕ}
    (hN : 1 ≤ N) {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2) :
    (partitionFunction N M K1 K2 : ℂ) = (rowTransferMatrix M K1 K2 ^ N).trace := by
  have hpow (n : ℕ) : rowTransferMatrix M K1 K2 ^ n =
      (physicalSymTransferC M K1 K2 ^ n).submatrix (unitConfEquiv M) (unitConfEquiv M) := by
    induction n with
    | zero => rw [pow_zero, pow_zero, submatrix_one_equiv]
    | succ n ih => rw [pow_succ, pow_succ, ih, rowTransferMatrix_eq_submatrix, submatrix_mul_equiv]
  rw [hpow]
  exact (partition_function_eq_trace_physicalSymTransferC hK1 hK2 hN).trans
    ((unitConfEquiv M).sum_comp fun k => (physicalSymTransferC M K1 K2 ^ N) k k).symm

/-! ## エネルギーと既存の記号の一致 -/

theorem checkGam_eq_evenEnergy (P : IsingParam) (μ : Fin M) :
    checkGam P M μ = evenEnergy P.K1 P.K2 μ := by
  change gammaEnergy P.K1 P.K2 (thetaTilde M (finIndexToZZ M μ)) = _
  rw [evenEnergy, thetaTilde, finIndexToZZ, inclusionNNtoZZ_eq_natCast, inclusionNNtoZZ_eq_natCast]
  rw [intCast_index_add_one, inclusion_zz_to_rr_of_natCast]
  congr 2
  ring

theorem hatEpsilon_eq_oddEnergy (P : IsingParam) (μ : Fin M) :
    hatEpsilon P M (HatFermiSetup.hatIdxOfFin μ).1 = oddEnergy P.K1 P.K2 μ := by
  change (if finIndexToZZ M μ = (M : ℤ) then zeroModeEnergy P
    else gammaEnergy P.K1 P.K2 (thetaInteger M (finIndexToZZ M μ))) = _
  rw [oddEnergy, thetaInteger, finIndexToZZ, inclusionNNtoZZ_eq_natCast, inclusionNNtoZZ_eq_natCast]
  by_cases h : (μ : ℕ) + 1 = M
  · rw [if_pos h, if_pos (by exact_mod_cast h)]
    rfl
  · rw [if_neg h, if_neg (by exact_mod_cast h)]
    rw [intCast_index_add_one, inclusion_zz_to_rr_of_natCast]

/-! ## 4 項の式 -/

/-- **有限の格子の分配関数の 4 項の式**。`M ≥ 2`、`N ≥ 1`、`K₁, K₂ > 0` とする。
臨界線 `sinh 2K₁ sinh 2K₂ = 1` を除外しない。

English: Kaufman's formula for the partition function of a finite periodic lattice. -/
theorem partitionFunction_eq_four_products (hM : 2 ≤ M) {N : ℕ} (hN : 1 ≤ N) {K1 K2 : ℝ}
    (hK1 : 0 < K1) (hK2 : 0 < K2) :
    partitionFunction N M K1 K2 =
      1 / 2 * (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) * N / 2) *
        (∏ μ : Fin M, 2 * Real.cosh (N * evenEnergy K1 K2 μ / 2)
          + ∏ μ : Fin M, 2 * Real.sinh (N * evenEnergy K1 K2 μ / 2)
          + ∏ μ : Fin M, 2 * Real.cosh (N * oddEnergy K1 K2 μ / 2)
          - ∏ μ : Fin M, 2 * Real.sinh (N * oddEnergy K1 K2 μ / 2)) := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  let P : IsingParam := ⟨K1, K2, hK1, hK2⟩
  have hbase : 0 ≤ 2 * Real.sinh (2 * K2) := (two_sinh_pos P).le
  have hpow : ((2 * Real.sinh (2 * K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)) ^ N =
      (2 * Real.sinh (2 * K2)) ^ (((r + 2 : ℕ) : ℝ) * N / 2) := by
    rw [rpow_half_pow _ hbase, ← pow_mul, ← rpow_half_pow _ hbase,
      inclusion_zz_to_rr_preserves_product_natCast]
  refine (partition_function_four_term_formula r N P hN).trans ?_
  simp only [fourTermValue, checkGam_eq_evenEnergy, hatEpsilon_eq_oddEnergy]
  rw [← hpow]

end Ising2D
