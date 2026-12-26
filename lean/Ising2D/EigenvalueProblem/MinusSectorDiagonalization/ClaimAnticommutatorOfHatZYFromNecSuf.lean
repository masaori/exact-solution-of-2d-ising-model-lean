/-
# 整数運動量の `Ẑ, Ŷ` の反交換関係を必要十分版から導出する

対応する人手証明のラベル: `anticommutator_of_hat_Z_Y`

具体版（直接証明）は `ClaimAnticommutatorOfHatZY.lean`、必要十分版は `Ising2D/NecSuf/FourierClifford.lean` の
`Ising2D.NecSuf.acomm_fourier_clifford` である。

半整数運動量の側（`ClaimAnticommutatorCheckZYFromNecSuf.lean`）と同じ `NecSuf.acomm_fourier_clifford_weights` の特殊化で、
違うのは渡す 1 の冪根と指数だけである。整数運動量では原始 `M` 乗根 `e^{-2πi/M}` の `jμ` 乗、半整数運動量では原始 `2M` 乗根 `e^{-πi/M}` の
`j(2μ-1)` 乗を渡す。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimAnticommutatorOfHatZY
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAntiperiodicExpSumFromNecSuf
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorViaAnticommutatorsFromNecSuf
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAnticommutatorZYFromNecSuf
import Ising2D.NecSuf.FourierClifford

namespace Ising2D

variable {M : ℕ}

/-- 位相 `exp(-i j θ_μ)`（`θ_μ = 2πμ/M`）は、1 の原始 `M` 乗根 `expPhase M 1` の `jμ` 乗である。 -/
theorem integerPhase_eq_zpow_of_necSuf (hM : M ≠ 0) (μ : ℤ) (j : Fin M) :
    Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
      = 1 * (expPhase M 1) ^ ((((j : ℕ) : ℤ) + 1) * μ) := by
  have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  rw [one_mul, ← expPhase_eq_zpow_one, expPhase, thetaInteger, finIndexToZZ, inclusionNNtoZZ_eq_natCast,
    inclusionNNtoZZ_eq_natCast]
  congr 1
  push_cast
  field_simp

/-- `Ẑ_μ` を必要十分版の形（1 の原始 `M` 乗根の冪を係数とする和）に書き直す。 -/
theorem integerHatZ_eq_zpow_sum_of_necSuf (hM : M ≠ 0) (μ : ℤ) :
    integerHatZ M μ = ∑ j : Fin M, (1 * (expPhase M 1) ^ ((((j : ℕ) : ℤ) + 1) * μ)) • Z j := by
  rw [integerHatZ]
  exact Finset.sum_congr rfl fun j _ => by rw [integerPhase_eq_zpow_of_necSuf hM μ j]

/-- `Ŷ_μ` を必要十分版の形（1 の原始 `M` 乗根の冪を係数とする和）に書き直す。 -/
theorem integerHatY_eq_zpow_sum_of_necSuf (hM : M ≠ 0) (μ : ℤ) :
    integerHatY M μ = ∑ j : Fin M, (1 * (expPhase M 1) ^ ((((j : ℕ) : ℤ) + 1) * μ)) • Y j := by
  rw [integerHatY]
  exact Finset.sum_congr rfl fun j _ => by rw [integerPhase_eq_zpow_of_necSuf hM μ j]

/-- `[Ẑ_μ, Ẑ_ν]₊ = 2M δ^M_{(μ+ν,0)} I` を必要十分版の系として導いたもの。 -/
theorem acomm_integerHatZ_integerHatZ_of_necSuf (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  rw [acomm_eq_acomm_necSuf, integerHatZ_eq_zpow_sum_of_necSuf hM μ, integerHatZ_eq_zpow_sum_of_necSuf hM ν,
    NecSuf.acomm_fourier_clifford (K := ℂ) hM (isPrimitiveRoot_expPhase_one hM) Z Z acomm_Z_Z_clifford
      (fun _ => 1) (fun _ => 1) (fun _ => one_mul 1) μ ν, deltaMod, sub_zero]

/-- `[Ŷ_μ, Ŷ_ν]₊ = 2M δ^M_{(μ+ν,0)} I` を必要十分版の系として導いたもの。 -/
theorem acomm_integerHatY_integerHatY_of_necSuf (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  rw [acomm_eq_acomm_necSuf, integerHatY_eq_zpow_sum_of_necSuf hM μ, integerHatY_eq_zpow_sum_of_necSuf hM ν,
    NecSuf.acomm_fourier_clifford (K := ℂ) hM (isPrimitiveRoot_expPhase_one hM) Y Y acomm_Y_Y_clifford
      (fun _ => 1) (fun _ => 1) (fun _ => one_mul 1) μ ν, deltaMod, sub_zero]

/-- 本文の第 1 式 `[Ẑ_μ, Ẑ_ν]₊ = 2M δ_{ν, μ̄} I`（`μ, ν ∈ 𝓜̂`）を必要十分版の系として導いたもの。 -/
theorem acomm_integerHatZ_integerHatZ_of_mem_of_necSuf (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0))
          • (1 : TensorPow M) := by
  rw [acomm_integerHatZ_integerHatZ_of_necSuf (by omega), integerMomentum_delta_pair hM hμ hν]

/-- 本文の第 3 式 `[Ŷ_μ, Ŷ_ν]₊ = 2M δ_{ν, μ̄} I`（`μ, ν ∈ 𝓜̂`）を必要十分版の系として導いたもの。 -/
theorem acomm_integerHatY_integerHatY_of_mem_of_necSuf (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0))
          • (1 : TensorPow M) := by
  rw [acomm_integerHatY_integerHatY_of_necSuf (by omega), integerMomentum_delta_pair hM hμ hν]

end Ising2D
