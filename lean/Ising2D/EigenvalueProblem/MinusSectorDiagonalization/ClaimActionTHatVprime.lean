/-
本文 `action_of_T_hat_Vprime_on_hat_psi` の具体版。
Step 1・1′ は反交換関係から一項の交換子を計算し、Step 2・2′ は
有限和のうち一致する添字だけを残す。指数共役の Step 3〜6 は
複素行列の級数で示した `matExp_conj_eigen` を使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutatorViaAnticommutators
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimActionTCheckVprime
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimPeriodicityOfHatFermi
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument

namespace Ising2D
namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文の準備 5: `[X̂,W]` を各数演算子との交換子の和へ展開する。 -/
theorem lie_Xop_eq_sum (W : TensorPow M) :
    F.Xop * W - W * F.Xop =
      ∑ i : HatIdx M, ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
        ((F.nOp i * W) - (W * F.nOp i)) := by
  let U : TensorPow M := (1 / 2 : ℂ) • 1
  have hUW : U * W = W * U := by
    simp [U]
  have hterm (c : ℂ) (A : TensorPow M) :
      (c • (A - U)) * W - W * (c • (A - U)) = c • (A * W - W * A) := by
    simp only [smul_mul_assoc, mul_smul_comm, sub_mul, mul_sub, smul_sub]
    rw [hUW]
    abel
  unfold Xop
  rw [Finset.sum_mul, Finset.mul_sum, ← Finset.sum_sub_distrib]
  apply Finset.sum_congr rfl
  intro i _
  exact hterm _ _

/-- 本文 Step 1: `[ψ̂_ν† ψ̂_{ν̄}, ψ̂_μ†] = δ_{νμ} ψ̂_ν†`。 -/
theorem lie_nOp_psiDag (i k : HatIdx M) :
    F.nOp i * F.cre k - F.cre k * F.nOp i =
      (if i = k then (1 : ℂ) else 0) • F.cre i := by
  have hdelta : (integerMomentumConjugateIndex M i.1 = integerMomentumConjugateIndex M k.1) ↔ i = k := by
    constructor
    · intro h
      exact Subtype.ext ((hatConjIdx_injective M) (Subtype.ext h) |> congrArg Subtype.val)
    · intro h
      rw [h]
  have hca : F.ann i * F.cre k + F.cre k * F.ann i =
      (if i = k then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := F.hca k.1 (hatConjIdx M i).1 (HatIdx.prop' k) (HatIdx.prop' (hatConjIdx M i))
    simp only [ann, cre] at *
    rw [add_comm] at h
    exact h.trans (by rw [hatConjIdx_val, if_congr hdelta rfl rfl])
  have hcc : F.cre i * F.cre k + F.cre k * F.cre i = 0 :=
    F.hcc i.1 k.1 (HatIdx.prop' i) (HatIdx.prop' k)
  calc
    F.nOp i * F.cre k - F.cre k * F.nOp i
        = F.cre i * (F.ann i * F.cre k + F.cre k * F.ann i) -
          (F.cre i * F.cre k + F.cre k * F.cre i) * F.ann i := by
            exact matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow _ _ _
    _ = F.cre i * ((if i = k then (1 : ℂ) else 0) • (1 : TensorPow M)) - 0 * F.ann i := by
          rw [hca, hcc]
    _ = (if i = k then (1 : ℂ) else 0) • F.cre i := by simp

/-- 本文 Step 1′: `[ψ̂_ν† ψ̂_{ν̄}, ψ̂_μ] = -δ_{ν,μ̄} ψ̂_{ν̄}`。 -/
theorem lie_nOp_psi (i k : HatIdx M) :
    F.nOp i * F.psi k.1 - F.psi k.1 * F.nOp i =
      -((if i = hatConjIdx M k then (1 : ℂ) else 0) • F.ann i) := by
  have haa : F.ann i * F.psi k.1 + F.psi k.1 * F.ann i = 0 :=
    F.haa (hatConjIdx M i).1 k.1 (HatIdx.prop' (hatConjIdx M i)) (HatIdx.prop' k)
  have hca : F.cre i * F.psi k.1 + F.psi k.1 * F.cre i =
      (if i = hatConjIdx M k then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := F.hca i.1 k.1 (HatIdx.prop' i) (HatIdx.prop' k)
    have hiff : k.1 = integerMomentumConjugateIndex M i.1 ↔ i = hatConjIdx M k := by
      constructor
      · intro hki
        have heq : k = hatConjIdx M i := Subtype.ext hki
        calc i = hatConjIdx M (hatConjIdx M i) := (hatConjIdx_involutive M i).symm
          _ = hatConjIdx M k := by rw [← heq]
      · intro h
        have heq : k = hatConjIdx M i := by
          calc k = hatConjIdx M (hatConjIdx M k) := (hatConjIdx_involutive M k).symm
            _ = hatConjIdx M i := by rw [h]
        exact congrArg Subtype.val heq
    exact h.trans (by rw [if_congr hiff rfl rfl])
  calc
    F.nOp i * F.psi k.1 - F.psi k.1 * F.nOp i
        = F.cre i * (F.ann i * F.psi k.1 + F.psi k.1 * F.ann i) -
          (F.cre i * F.psi k.1 + F.psi k.1 * F.cre i) * F.ann i := by
            exact matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow _ _ _
    _ = F.cre i * 0 - ((if i = hatConjIdx M k then (1 : ℂ) else 0) • (1 : TensorPow M)) * F.ann i := by
          rw [haa, hca]
    _ = -((if i = hatConjIdx M k then (1 : ℂ) else 0) • F.ann i) := by
          simp

/-- 本文 Step 2: `[X̂, ψ̂_μ†] = ε̂_μ ψ̂_μ†`。 -/
theorem lie_Xop_psiDag (k : HatIdx M) :
    F.Xop * F.cre k - F.cre k * F.Xop =
      ((hatEpsilon F.P M k.1 : ℝ) : ℂ) • F.cre k := by
  rw [F.lie_Xop_eq_sum]
  simp_rw [F.lie_nOp_psiDag]
  rw [Finset.sum_eq_single k]
  · simp
  · intro i _ hik
    simp [hik]
  · intro h
    exact absurd (Finset.mem_univ k) h

/-- `periodicity_of_hat_fermi` から得る `ε̂_{μ̄} = ε̂_μ`。 -/
theorem hatEpsilon_conj (k : HatIdx M) :
    hatEpsilon F.P M (hatConjIdx M k).1 = hatEpsilon F.P M k.1 := by
  by_cases hzero : k.1 = (M : ℤ)
  · change hatEpsilon F.P M (integerMomentumConjugateIndex M k.1) =
        hatEpsilon F.P M k.1
    rw [hzero, integerMomentumConjugateIndex_zero]
  · have hnonzero : IntegerMomentumNonzeroIndex M k.1 := by
      have h := HatIdx.prop' k
      exact ⟨h.1, by have := h.2; omega⟩
    have hconj : IntegerMomentumNonzeroIndex M (hatConjIdx M k).1 :=
      integerMomentumConjugateIndex_nonzero hnonzero
    rw [hatEpsilon_of_nonzero F.P hconj, hatEpsilon_of_nonzero F.P hnonzero]
    exact (periodicity_of_hat_fermi F.P M F.hM (HatIdx.prop' k)).2.2.2

/-- 本文 Step 2′: `[X̂, ψ̂_μ] = -ε̂_μ ψ̂_μ`。 -/
theorem lie_Xop_psi (k : HatIdx M) :
    F.Xop * F.psi k.1 - F.psi k.1 * F.Xop =
      (-((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.psi k.1 := by
  rw [F.lie_Xop_eq_sum]
  simp_rw [F.lie_nOp_psi]
  rw [Finset.sum_eq_single (hatConjIdx M k)]
  · simp only [↓reduceIte, one_smul, ann, neg_smul]
    rw [F.hatEpsilon_conj k, hatConjIdx_involutive M k]
    simp
  · intro i _ hik
    simp [hik]
  · intro h
    exact absurd (Finset.mem_univ (hatConjIdx M k)) h

/-- 本文の結論: `T_{(V̂′)}` の二つの作用を符号つき `ε̂_μ` で表す。 -/
theorem TVprime_psi_pair (k : HatIdx M) :
    TConj F.VprimeUnits (F.psiDag k.1) =
        ((Real.exp (hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psiDag k.1 ∧
    TConj F.VprimeUnits (F.psi k.1) =
        ((Real.exp (-hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psi k.1 := by
  constructor
  · change F.Vprime * F.cre k * (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = _
    rw [F.VprimeUnits_inv]
    change matExp F.Xop * F.cre k * matExp (-F.Xop) =
      ((Real.exp (hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.cre k
    calc
      matExp F.Xop * F.cre k * matExp (-F.Xop) =
          Complex.exp (((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.cre k :=
        matExp_conj_eigen (F.lie_Xop_psiDag k)
      _ = ((Real.exp (hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.cre k := by
        rw [complex_exp_of_real_argument]
  · change F.Vprime * F.psi k.1 * (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = _
    rw [F.VprimeUnits_inv]
    change matExp F.Xop * F.psi k.1 * matExp (-F.Xop) =
      ((Real.exp (-hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psi k.1
    calc
      matExp F.Xop * F.psi k.1 * matExp (-F.Xop) =
          Complex.exp (-((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.psi k.1 :=
        matExp_conj_eigen (F.lie_Xop_psi k)
      _ = ((Real.exp (-hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psi k.1 := by
        rw [← Complex.ofReal_neg, complex_exp_of_real_argument]

end HatFermiSetup
end Ising2D
