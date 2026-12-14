/-
本文 `sign_flip_conjugation_minus` の具体版。
`U` とその逆、および一因子ごとの作用は正セクターと同じものを使う。
境界項を含め、`H₁⁽⁻⁾` の和の各項で符号が反転する鎖を示す。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimSignFlipConjugation
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionH1Minus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimVMinusPositiveDefinite
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum

namespace Ising2D

/-- 本文 Step 3: `U H₁⁽⁻⁾ U⁻¹ = -H₁⁽⁻⁾`。 -/
theorem Uflip_conj_H1minus (r : ℕ) :
    Uflip (r + 2) * H1minus (r + 2) * UflipInv (r + 2) = -(H1minus (r + 2)) := by
  let A : TensorPow (r + 2) :=
    ∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)
  let B : TensorPow (r + 2) := Y (Fin.last (r + 1)) * Z 0
  calc
    Uflip (r + 2) * H1minus (r + 2) * UflipInv (r + 2)
        = Uflip (r + 2) * (A + B) * UflipInv (r + 2) := by
            rw [H1minus_eq_add]
    _ = Conjugation.T (UflipUnit (r + 2)) (A + B) := rfl
    _ = Conjugation.T (UflipUnit (r + 2)) A +
          Conjugation.T (UflipUnit (r + 2)) B :=
            conj_add_tensorPow (Uflip (r + 2)) (UflipInv (r + 2))
              Uflip_mul_inv UflipInv_mul A B
    _ = (∑ m : Fin (r + 1),
          Conjugation.T (UflipUnit (r + 2)) (Y (Fin.castSucc m) * Z (Fin.succ m))) +
          Conjugation.T (UflipUnit (r + 2)) B := by
            exact congrArg (· + Conjugation.T (UflipUnit (r + 2)) B)
              (conj_finite_sum_tensorPow (Uflip (r + 2)) (UflipInv (r + 2))
                Uflip_mul_inv UflipInv_mul r _)
    _ = (∑ m : Fin (r + 1),
          Uflip (r + 2) * (Y (Fin.castSucc m) * Z (Fin.succ m)) * UflipInv (r + 2)) +
          Uflip (r + 2) * B * UflipInv (r + 2) := rfl
    _ = (∑ m : Fin (r + 1), -(Y (Fin.castSucc m) * Z (Fin.succ m))) +
          (-(Y (Fin.last (r + 1)) * Z 0)) := by
            rw [Finset.sum_congr rfl fun m _ => Uflip_conj_YZ (Fin.castSucc m) (Fin.succ m)]
            exact congrArg (fun C : TensorPow (r + 2) =>
              (∑ m : Fin (r + 1), -(Y (Fin.castSucc m) * Z (Fin.succ m))) + C)
              (Uflip_conj_YZ (Fin.last (r + 1)) 0)
    _ = (-A) + (-B) := by
          rw [show A = ∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m) from rfl,
            neg_finite_sum_tensorPow r]
    _ = -(A + B) := (neg_add_tensorPow A B).symm
    _ = -(H1minus (r + 2)) := by rw [H1minus_eq_add]

/-- 本文 Step 4: `U S₁⁽⁻⁾ U⁻¹ = -S₁⁽⁻⁾` と `U` の可逆性。 -/
theorem sign_flip_conjugation_minus (r : ℕ) (K1 : ℝ) :
    (Uflip (r + 2) * UflipInv (r + 2) = 1 ∧
      UflipInv (r + 2) * Uflip (r + 2) = 1) ∧
    Uflip (r + 2) * ((Complex.I * (K1 : ℂ)) • H1minus (r + 2)) *
        UflipInv (r + 2) = -((Complex.I * (K1 : ℂ)) • H1minus (r + 2)) := by
  have hF : Fflip (r + 2) * Fflip (r + 2) = 1 :=
    calc
      Fflip (r + 2) * Fflip (r + 2)
          = siteProd (r + 2) (fun _ => pauliZ) *
              siteProd (r + 2) (fun _ => pauliZ) := rfl
      _ = siteProd (r + 2) (fun _ => pauliZ * pauliZ) :=
            (siteProd_mul (r + 2) _ _).symm
      _ = siteProd (r + 2) (fun _ => (1 : Matrix (Fin 2) (Fin 2) ℂ)) := by
            rw [pauliZ_mul_pauliZ]
      _ = 1 := siteProd_one (r + 2)
  have hE : Eflip (r + 2) * Eflip (r + 2) = 1 :=
    calc
      Eflip (r + 2) * Eflip (r + 2)
          = siteProd (r + 2) (eFlipFam (r + 2)) *
              siteProd (r + 2) (eFlipFam (r + 2)) := rfl
      _ = siteProd (r + 2)
            (fun i => eFlipFam (r + 2) i * eFlipFam (r + 2) i) :=
              (siteProd_mul (r + 2) _ _).symm
      _ = siteProd (r + 2) (fun _ => (1 : Matrix (Fin 2) (Fin 2) ℂ)) := by
            simp only [eFlipFam_mul_self]
      _ = 1 := siteProd_one (r + 2)
  have hU : Uflip (r + 2) * UflipInv (r + 2) = 1 :=
    calc
      Uflip (r + 2) * UflipInv (r + 2)
          = (Eflip (r + 2) * Fflip (r + 2)) *
              (Fflip (r + 2) * Eflip (r + 2)) := rfl
      _ = 1 := invertible_product_right_inverse_tensorPow hE hF
  have hUinv : UflipInv (r + 2) * Uflip (r + 2) = 1 :=
    calc
      UflipInv (r + 2) * Uflip (r + 2)
          = (Fflip (r + 2) * Eflip (r + 2)) *
              (Eflip (r + 2) * Fflip (r + 2)) := rfl
      _ = 1 := invertible_product_left_inverse_tensorPow hE hF
  constructor
  · exact ⟨hU, hUinv⟩
  · calc
      Uflip (r + 2) * ((Complex.I * (K1 : ℂ)) • H1minus (r + 2)) *
          UflipInv (r + 2)
          = ((Complex.I * (K1 : ℂ)) • (Uflip (r + 2) * H1minus (r + 2))) *
              UflipInv (r + 2) := by rw [mul_smul_matrix_tensorPow]
      _ = (Complex.I * (K1 : ℂ)) •
            (Uflip (r + 2) * H1minus (r + 2) * UflipInv (r + 2)) :=
              smul_mul_matrix_tensorPow _ _ _
      _ = (Complex.I * (K1 : ℂ)) • (-(H1minus (r + 2))) := by
            rw [Uflip_conj_H1minus]
      _ = -((Complex.I * (K1 : ℂ)) • H1minus (r + 2)) :=
            smul_neg_matrix_tensorPow _ _

end Ising2D
