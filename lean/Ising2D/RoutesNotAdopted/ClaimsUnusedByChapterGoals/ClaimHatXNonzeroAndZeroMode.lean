/-
参照用ノート「X̂ を 𝓜̂° の項と零モードの項に分けた表示」の具体版。
本文の最終定理の証明では使用しない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatVprime

namespace Ising2D
namespace HatFermiSetup


theorem Xop_nonzero_and_zero_mode {r : ℕ} (F : HatFermiSetup (r + 1)) :
    F.Xop =
      (∑ i ∈ (nonzeroHatIdxFinset (r := r)),
        ((gammaFn F.P (thetaInteger (r + 1) i.1) : ℝ) : ℂ) •
          (F.psiDag i.1 * F.psi (integerMomentumConjugateIndex (r + 1) i.1) -
            (1 / 2 : ℂ) • (1 : TensorPow (r + 1)))) +
      ((zeroModeEnergy F.P : ℝ) : ℂ) •
        (F.psiDag ((r + 1 : ℕ) : ℤ) * F.psi ((r + 1 : ℕ) : ℤ) -
          (1 / 2 : ℂ) • (1 : TensorPow (r + 1))) := by
  let B : HatIdx (r + 1) → TensorPow (r + 1) := fun i =>
    F.psiDag i.1 * F.psi (integerMomentumConjugateIndex (r + 1) i.1) -
      (1 / 2 : ℂ) • (1 : TensorPow (r + 1))
  calc F.Xop
      = ∑ i : HatIdx (r + 1), ((hatEpsilon F.P (r + 1) i.1 : ℝ) : ℂ) • B i := rfl
    _ = (∑ i ∈ (nonzeroHatIdxFinset (r := r)),
          ((hatEpsilon F.P (r + 1) i.1 : ℝ) : ℂ) • B i) +
        ((hatEpsilon F.P (r + 1) (zeroHatIdx : HatIdx (r + 1)).1 : ℝ) : ℂ) •
          B zeroHatIdx := by
          simpa [nonzeroHatIdxFinset] using
            (Finset.sum_erase_add (Finset.mem_univ (zeroHatIdx : HatIdx (r + 1)))
              (fun i : HatIdx (r + 1) => ((hatEpsilon F.P (r + 1) i.1 : ℝ) : ℂ) • B i)).symm
    _ = (∑ i ∈ (nonzeroHatIdxFinset (r := r)),
          ((gammaFn F.P (thetaInteger (r + 1) i.1) : ℝ) : ℂ) • B i) +
        ((hatEpsilon F.P (r + 1) (zeroHatIdx : HatIdx (r + 1)).1 : ℝ) : ℂ) •
          B zeroHatIdx := by
          congr 1
          apply Finset.sum_congr rfl
          intro i hi
          rw [hatEpsilon_of_nonzero F.P ((mem_nonzeroHatIdxFinset i).mp hi)]
    _ = (∑ i ∈ (nonzeroHatIdxFinset (r := r)),
          ((gammaFn F.P (thetaInteger (r + 1) i.1) : ℝ) : ℂ) • B i) +
        ((zeroModeEnergy F.P : ℝ) : ℂ) • B zeroHatIdx := by
          rw [zeroHatIdx, hatEpsilon_zero_mode]
    _ = (∑ i ∈ (nonzeroHatIdxFinset (r := r)),
          ((gammaFn F.P (thetaInteger (r + 1) i.1) : ℝ) : ℂ) • B i) +
        ((zeroModeEnergy F.P : ℝ) : ℂ) •
          (F.psiDag ((r + 1 : ℕ) : ℤ) * F.psi ((r + 1 : ℕ) : ℤ) -
            (1 / 2 : ℂ) • (1 : TensorPow (r + 1))) := by
          rw [show B zeroHatIdx =
            F.psiDag ((r + 1 : ℕ) : ℤ) *
              F.psi (integerMomentumConjugateIndex (r + 1) ((r + 1 : ℕ) : ℤ)) -
                (1 / 2 : ℂ) • (1 : TensorPow (r + 1)) from rfl,
            integerMomentumConjugateIndex_zero]
    _ = _ := rfl

end HatFermiSetup

end Ising2D
