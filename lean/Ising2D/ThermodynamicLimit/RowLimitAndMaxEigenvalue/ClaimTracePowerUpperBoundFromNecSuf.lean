/-
# `Σ_k ((W_ℝ)^n)_kk ≤ 2^{M_col} c(M_col)^n` を必要十分版から得る

正本: `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`
（`maxeig_008a_claim_trace_power_upper_bound`、ラベル **`trace_power_upper_bound`**）

具体版 `Ising2D.trace_power_upper_bound`（`ClaimTracePowerUpperBound.lean`）と同じ型の主張を、各 `k` の評価を必要十分版
`Ising2D.NecSuf.IsPsdPair.moment_le_pow` の特殊化で得る `trace_pow_le` から得る。
具体版が必要十分版の特殊化として得られることの記録で、具体版の証明と通しの証明には使わない。
必要十分版の側では `W_ℝ` の正定値性は要らず、半正定値性（`x = 0` なら値が `0`、`x ≠ 0` なら正定値性から出す）で足りる。
-/
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimTracePowerUpperBound
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimOperatorBoundFromNecSuf

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

section RealMatrix

variable {n : Type*} [Fintype n] [DecidableEq n] [Nonempty n]

/-- 標準基底ベクトルによる成分の取り出し `e_iᵀ A e_j = A_ij`。 -/
theorem single_dotProduct_mulVec_single (A : Matrix n n ℝ) (i j : n) :
    (Pi.single i (1 : ℝ)) ⬝ᵥ A *ᵥ (Pi.single j (1 : ℝ)) = A i j := by
  simp [Matrix.mulVec_single_one, single_one_dotProduct]

/-- **必要十分版の特殊化**: 対称で半正定値な任意の実数の行列 `W` と `N ≥ 0` について `Σ_k (W^N)_kk ≤ (dim) c(W)^N`。
各 `k` の評価 `e_k^⊤W^Ne_k ≤ c^N` を `NecSuf.IsPsdPair.moment_le_pow` の特殊化で得る。 -/
theorem trace_pow_le (hd : 1 ≤ Fintype.card n) {W : Matrix n n ℝ} (hW : W.IsSymm)
    (hpsd : ∀ x : n → ℝ, 0 ≤ x ⬝ᵥ W *ᵥ x) (N : ℕ) :
    (W ^ N).trace ≤ (Fintype.card n : ℝ) * rayleighSup hd W ^ N := by
  have hpair := isPsdPair_of_matrix hW hpsd
  have hdiag : ∀ i : n, (W ^ N) i i ≤ rayleighSup hd W ^ N := by
    intro i
    have h := hpair.moment_le_pow (rayleighSup_nonneg hd hpsd)
      (necSuf_rayleigh_hyp hd (W := W)) (Pi.single i 1) N
    rw [matBilin_one_mulVecLin_pow, single_dotProduct_mulVec_single] at h
    have he : matBilin (1 : Matrix n n ℝ) (Pi.single i 1) (Pi.single i 1) = 1 := by
      simp
    rwa [he, mul_one] at h
  calc (W ^ N).trace = ∑ i, (W ^ N) i i := rfl
    _ ≤ ∑ _i : n, rayleighSup hd W ^ N := Finset.sum_le_sum fun i _ => hdiag i
    _ = (Fintype.card n : ℝ) * rayleighSup hd W ^ N := by
        rw [Finset.sum_const, Finset.card_univ, nsmul_eq_mul]

end RealMatrix

variable {M : ℕ}

/-- **人手 `trace_power_upper_bound` を必要十分版から得たもの**（具体版 `trace_power_upper_bound` と同じ結論。仮定は実対称性と正定値性で、本文の経路に合わせて作用素の評価を仮定に取る具体版とは仮定の形が違う）。 -/
theorem trace_power_upper_bound_of_necSuf {hd : 1 ≤ Fintype.card (Conf M)} (W : TensorPow M) (hW : MatrixIsRealSymmetric hd W)
    (hWRsymm : (realMatrixOfRealEntries W hW.1).IsSymm)
    (hpd : ∀ x : Conf M → ℝ, x ≠ 0 → 0 < x ⬝ᵥ realMatrixOfRealEntries W hW.1 *ᵥ x)
    {n : ℕ} (_hn : 1 ≤ n) :
    ∑ k, (realMatrixOfRealEntries W hW.1 ^ n) k k
      ≤ 2 ^ M * rayleighSup hd (realMatrixOfRealEntries W hW.1) ^ n := by
  haveI : Nonempty (Conf M) := ⟨fun _ => 0⟩
  have hpsd : ∀ x : Conf M → ℝ, 0 ≤ x ⬝ᵥ realMatrixOfRealEntries W hW.1 *ᵥ x := fun x => by
    rcases eq_or_ne x 0 with rfl | hx
    · simp
    · exact (hpd x hx).le
  have h := trace_pow_le hd hWRsymm hpsd n
  rw [card_conf_nat, Nat.cast_pow, Nat.cast_ofNat] at h
  exact h

end Ising2D
