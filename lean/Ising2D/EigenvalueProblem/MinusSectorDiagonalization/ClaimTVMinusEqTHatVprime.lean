/-
本文 `T_V_minus_eq_T_hat_Vprime` の具体版。
両共役が整数運動量の Fourier 成分上で一致することから、復元公式で
Jordan–Wigner 行列に移し、和・スカラー倍・積で閉じる集合を作る。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimTVMinusEqTHatVprimeOnHatZY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRecoverZYFromHatZY
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimTVPlusEqTCheckVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesFiniteSum

namespace Ising2D
namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文 Step 1 の有限和への共役作用。 -/
private theorem TConj_sum_fin {M : ℕ} (hM : 1 ≤ M) (w : (TensorPow M)ˣ)
    (f : Fin M → TensorPow M) :
    TConj w (∑ μ, f μ) = ∑ μ, TConj w (f μ) := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 1 := ⟨M - 1, by omega⟩
  exact conj_finite_sum_tensorPow (w : TensorPow (r + 1))
    (((w⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1)))
    (Units.mul_inv w) (Units.inv_mul w) r f

/-- 本文 Step 1 の復元公式に共役を当てる等号の鎖。 -/
private theorem eq_on_recovered (hM : 1 ≤ M) (u v : (TensorPow M)ˣ)
    (c : ℂ) (a : Fin M → ℂ) (W : Fin M → TensorPow M) (U : TensorPow M)
    (hrec : c • (∑ μ, a μ • W μ) = U)
    (hW : ∀ μ, TConj u (W μ) = TConj v (W μ)) :
    TConj u U = TConj v U := by
  have hsmul (w : (TensorPow M)ˣ) (d : ℂ) (X : TensorPow M) :
      TConj w (d • X) = d • TConj w X := by
    simpa only [TConj_apply] using
      (conj_smul_tensorPow (w : TensorPow M) (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M))
        (Units.mul_inv w) (Units.inv_mul w) d X)
  calc
    TConj u U = TConj u (c • (∑ μ, a μ • W μ)) := by rw [hrec]
    _ = c • TConj u (∑ μ, a μ • W μ) := hsmul u c _
    _ = c • (∑ μ, TConj u (a μ • W μ)) := by rw [TConj_sum_fin hM u]
    _ = c • (∑ μ, a μ • TConj u (W μ)) := by
      congr 1
      apply Finset.sum_congr rfl
      intro μ _
      rw [hsmul]
    _ = c • (∑ μ, a μ • TConj v (W μ)) := by
      congr 1
      apply Finset.sum_congr rfl
      intro μ _
      rw [hW μ]
    _ = c • (∑ μ, TConj v (a μ • W μ)) := by
      congr 1
      apply Finset.sum_congr rfl
      intro μ _
      rw [hsmul]
    _ = c • TConj v (∑ μ, a μ • W μ) := by rw [TConj_sum_fin hM v]
    _ = TConj v (c • (∑ μ, a μ • W μ)) := (hsmul v c _).symm
    _ = TConj v U := by rw [hrec]

/-- 本文の Step 2・3: Fourier 成分で一致する二つの共役は全行列で一致する。 -/
theorem TVMinus_eq_TVprime (x : TensorPow M) :
    TVMinus M F.P.K2_pos F.P.K1 x = TConj F.VprimeUnits x := by
  let u := VMinusOfTransferUnits M F.P.K2_pos F.P.K1
  let v := F.VprimeUnits
  have hT : TVMinus M F.P.K2_pos F.P.K1 = TConj u :=
    TVMinus_eq_TConj F.P.K2_pos F.P.K1
  let E : Set (TensorPow M) := {y | TConj u y = TConj v y}
  have hMpos : 1 ≤ M := by have := F.hM; omega
  have hone (w : (TensorPow M)ˣ) : TConj w 1 = 1 := by
    exact Conjugation.conj_one_tensorPow (w : TensorPow M)
      (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M)) (Units.mul_inv w) (Units.inv_mul w)
  have hadd (w : (TensorPow M)ˣ) (a b : TensorPow M) :
      TConj w (a + b) = TConj w a + TConj w b := by
    simpa only [TConj_apply] using
      (conj_add_tensorPow (w : TensorPow M) (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M))
        (Units.mul_inv w) (Units.inv_mul w) a b)
  have hsmul (w : (TensorPow M)ˣ) (c : ℂ) (a : TensorPow M) :
      TConj w (c • a) = c • TConj w a := by
    simpa only [TConj_apply] using
      (conj_smul_tensorPow (w : TensorPow M)
        (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M))
        (Units.mul_inv w) (Units.inv_mul w) c a)
  have hmul (w : (TensorPow M)ˣ) (a b : TensorPow M) :
      TConj w (a * b) = TConj w a * TConj w b := by
    exact Conjugation.conj_mul_tensorPow (w : TensorPow M)
      (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M)) (Units.mul_inv w) (Units.inv_mul w) a b
  have hE : MatrixClosed M E := {
    containsOne := by
      change TConj u 1 = TConj v 1
      rw [hone u, hone v]
    closedAdd := by
      intro a b ha hb
      change TConj u (a + b) = TConj v (a + b)
      calc TConj u (a + b) = TConj u a + TConj u b := hadd u a b
        _ = TConj v a + TConj v b := by rw [ha, hb]
        _ = TConj v (a + b) := (hadd v a b).symm
    closedSmul := by
      intro c a ha
      change TConj u (c • a) = TConj v (c • a)
      calc TConj u (c • a) = c • TConj u a := hsmul u c a
        _ = c • TConj v a := by rw [ha]
        _ = TConj v (c • a) := (hsmul v c a).symm
    closedMul := by
      intro a b ha hb
      change TConj u (a * b) = TConj v (a * b)
      calc TConj u (a * b) = TConj u a * TConj u b := hmul u a b
        _ = TConj v a * TConj v b := by rw [ha, hb]
        _ = TConj v (a * b) := (hmul v a b).symm }
  have hZ (m : Fin M) : Z m ∈ E := by
    change TConj u (Z m) = TConj v (Z m)
    apply eq_on_recovered hMpos u v ((M : ℂ)⁻¹)
      (fun μ => Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
        * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)))
      (fun μ => integerHatZ M (finIndexToZZ M μ)) (Z m)
      (Z_eq_inverse_dft_integer F.hM m)
    intro μ
    let i : HatIdx M := ⟨finIndexToZZ M μ,
      Finset.mem_image.2 ⟨μ, Finset.mem_range.2 μ.2, rfl⟩⟩
    change TConj u (integerHatZ M i.1) = TConj v (integerHatZ M i.1)
    rw [← hT]
    exact (F.TVMinus_eq_TVprime_on_hatZY i).1
  have hY (m : Fin M) : Y m ∈ E := by
    change TConj u (Y m) = TConj v (Y m)
    apply eq_on_recovered hMpos u v ((M : ℂ)⁻¹)
      (fun μ => Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
        * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)))
      (fun μ => integerHatY M (finIndexToZZ M μ)) (Y m)
      (Y_eq_inverse_dft_integer F.hM m)
    intro μ
    let i : HatIdx M := ⟨finIndexToZZ M μ,
      Finset.mem_image.2 ⟨μ, Finset.mem_range.2 μ.2, rfl⟩⟩
    change TConj u (integerHatY M i.1) = TConj v (integerHatY M i.1)
    rw [← hT]
    exact (F.TVMinus_eq_TVprime_on_hatZY i).2
  have hZY : ZYClosed M E := { hE with containsZ := hZ, containsY := hY }
  have hAll : E = Set.univ := by
    apply Set.eq_univ_of_forall
    intro y
    have hy : y ∈ ZYGenerated M := by rw [Z_Y_generate_algebra]; trivial
    exact hy E hZY
  have hx : x ∈ E := by rw [hAll]; trivial
  change TConj u x = TConj v x at hx
  rw [hT]
  exact hx

end HatFermiSetup
end Ising2D
