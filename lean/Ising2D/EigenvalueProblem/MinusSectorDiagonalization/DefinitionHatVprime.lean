/-
本文 `def_hat_Vprime` の具体版。

`𝓜̂ = {1,…,M_col}` の全添字（零モードを含む）で和を取り、係数は
`def_hat_epsilon` の符号つきの値を用いる。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatNumberOperator
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatEpsilon
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation

namespace Ising2D

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文 `def_hat_Vprime` の `X̂`。
各項の第二因子は `ψ̂_μ† ψ̂_{μ̄} − ½I` とそのまま書く。 -/
noncomputable def Xop : TensorPow M :=
  ∑ i : HatIdx M, ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
    (F.psiDag i.1 * F.psi (integerMomentumConjugateIndex M i.1)
      - (1 / 2 : ℂ) • (1 : TensorPow M))

/-- 本文 `def_hat_Vprime` の `V̂' := exp(X̂)`。 -/
noncomputable def Vprime : TensorPow M := matExp F.Xop

/-- 本文 `hat_X_in_number_operators`: `n̂_μ := ψ̂_μ† ψ̂_{μ̄}` を各項へ代入する。 -/
theorem Xop_eq_sum_nOp :
    F.Xop = ∑ i : HatIdx M, ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
      (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M)) := rfl

/-- 本文 (2) の `V̂′ exp(-X̂) = I` の三行。 -/
theorem Vprime_mul_exp_neg_Xop : F.Vprime * matExp (-F.Xop) = 1 :=
  calc F.Vprime * matExp (-F.Xop)
      = matExp F.Xop * matExp (-F.Xop) := rfl
    _ = matExp (-(-F.Xop)) * matExp (-F.Xop) := by rw [neg_neg_tensorPow]
    _ = 1 := matExp_neg_mul_matExp_tensorPow (-F.Xop)

/-- 本文 (2) の `exp(-X̂) V̂′ = I` の二行。 -/
theorem exp_neg_Xop_mul_Vprime : matExp (-F.Xop) * F.Vprime = 1 :=
  calc matExp (-F.Xop) * F.Vprime
      = matExp (-F.Xop) * matExp F.Xop := rfl
    _ = 1 := matExp_neg_mul_matExp_tensorPow F.Xop

/-- 本文 `def_hat_Vprime` (2): `V̂'` の可逆性。 -/
noncomputable def VprimeUnits : (TensorPow M)ˣ :=
  ⟨F.Vprime, matExp (-F.Xop), F.Vprime_mul_exp_neg_Xop, F.exp_neg_Xop_mul_Vprime⟩

@[simp] theorem VprimeUnits_val : ((F.VprimeUnits : (TensorPow M)ˣ) : TensorPow M) = F.Vprime := rfl

@[simp] theorem VprimeUnits_inv : (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = matExp (-F.Xop) := rfl

/-- 本文 `def_hat_index_set` の零モードの添字 `M_col`。 -/
def zeroHatIdx {r : ℕ} : HatIdx (r + 1) :=
  ⟨((r + 1 : ℕ) : ℤ), mem_hatIdxFinset.2 (by
    dsimp [IntegerMomentumIndex]; omega)⟩

/-- 本文 `def_hat_index_set` の非零モードの添字集合。 -/
def nonzeroHatIdxFinset {r : ℕ} : Finset (HatIdx (r + 1)) :=
  Finset.univ.erase zeroHatIdx

theorem mem_nonzeroHatIdxFinset {r : ℕ} (i : HatIdx (r + 1)) :
    i ∈ nonzeroHatIdxFinset ↔ IntegerMomentumNonzeroIndex (r + 1) i.1 := by
  rw [nonzeroHatIdxFinset, Finset.mem_erase]
  have hi := HatIdx.prop' i
  constructor
  · rintro ⟨hne, _⟩
    have hval : i.1 ≠ ((r + 1 : ℕ) : ℤ) := by
      intro h
      apply hne
      apply Subtype.ext
      exact h
    dsimp [IntegerMomentumNonzeroIndex]
    dsimp [IntegerMomentumIndex] at hi
    omega
  · intro hi'
    constructor
    · intro h
      have hval := nonzero_index_ne_zero_mode hi'
      exact hval (congrArg Subtype.val h)
    · exact Finset.mem_univ i

end HatFermiSetup

end Ising2D
