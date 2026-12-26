/-
本文 `T_actions_on_hat_Z_Y` に使う Fourier 和と具体的な共役計算。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimTActionsOnCheck
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimVMinusInvertibilityAndConjugation
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma1LowerBound
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimExtractTaylorInteger
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimFactorizationATheta
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimPairTimesMatrixTimesColumnAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.RealInclusionOfCoshSinh

namespace Ising2D

open Matrix

/-- 本文 `T_actions_on_hat_Z_Y` の第一式。 -/
theorem TConj_V1minusHalf_integerHatZ (M : ℕ) (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) :
    TConj (V1minusHalfUnits M K1) (integerHatZ M μ)
      = Complex.cosh (K1 : ℂ) • integerHatZ M μ
        + (Complex.I * Complex.exp (-Complex.I * (thetaInteger M μ : ℂ)) *
            Complex.sinh (K1 : ℂ)) • integerHatY M μ := by
  let X : TensorPow M := (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M)
  have hu : V1minusHalfUnits M K1 = matExpUnitsOfExpProduct X := by
    apply Units.ext
    rw [show ((V1minusHalfUnits M K1 : (TensorPow M)ˣ) : TensorPow M) =
      V1minusHalf M K1 from (isUnit_V1minusHalf (M := M) K1).unit_spec]
    change matExp (((Complex.I / 2) * (K1 : ℂ)) • H1minus M) = matExp X
    congr 1
    change ((Complex.I / 2) * (K1 : ℂ)) • H1minus M =
      ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M
    apply congrArg (fun c : ℂ => c • H1minus M)
    rw [complex_div_two_by_components, ← real_inclusion_half_by_components]
  calc
    TConj (V1minusHalfUnits M K1) (integerHatZ M μ)
        = matExp X * integerHatZ M μ * matExp (-X) := by rw [hu]; rfl
    _ = linMapExpSum (fun Z => X * Z - Z * X) (integerHatZ M μ) :=
      (matrix_exp_conjugation X (integerHatZ M μ)).2.1
    _ = adSeriesSum X (integerHatZ M μ) :=
      exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum X (integerHatZ M μ)
    _ = Complex.cosh (K1 : ℂ) • integerHatZ M μ +
          (Complex.I * Complex.exp (-Complex.I * (thetaInteger M μ : ℂ)) *
            Complex.sinh (K1 : ℂ)) • integerHatY M μ := by
      rw [show X = ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M from rfl,
        (extract_taylor_H1_hatZ_integer hM K1 μ).2,
        real_inclusion_cosh, real_inclusion_sinh]

/-- 本文 `T_actions_on_hat_Z_Y` の第二式。 -/
theorem TConj_V1minusHalf_integerHatY (M : ℕ) (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) :
    TConj (V1minusHalfUnits M K1) (integerHatY M μ)
      = (-Complex.I * Complex.exp (Complex.I * (thetaInteger M μ : ℂ)) *
            Complex.sinh (K1 : ℂ)) • integerHatZ M μ
        + Complex.cosh (K1 : ℂ) • integerHatY M μ := by
  let X : TensorPow M := (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M)
  have hu : V1minusHalfUnits M K1 = matExpUnitsOfExpProduct X := by
    apply Units.ext
    rw [show ((V1minusHalfUnits M K1 : (TensorPow M)ˣ) : TensorPow M) =
      V1minusHalf M K1 from (isUnit_V1minusHalf (M := M) K1).unit_spec]
    change matExp (((Complex.I / 2) * (K1 : ℂ)) • H1minus M) = matExp X
    congr 1
    change ((Complex.I / 2) * (K1 : ℂ)) • H1minus M =
      ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M
    apply congrArg (fun c : ℂ => c • H1minus M)
    rw [complex_div_two_by_components, ← real_inclusion_half_by_components]
  calc
    TConj (V1minusHalfUnits M K1) (integerHatY M μ)
        = matExp X * integerHatY M μ * matExp (-X) := by rw [hu]; rfl
    _ = linMapExpSum (fun Z => X * Z - Z * X) (integerHatY M μ) :=
      (matrix_exp_conjugation X (integerHatY M μ)).2.1
    _ = adSeriesSum X (integerHatY M μ) :=
      exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum X (integerHatY M μ)
    _ = (-Complex.I * Complex.exp (Complex.I * (thetaInteger M μ : ℂ)) *
          Complex.sinh (K1 : ℂ)) • integerHatZ M μ +
          Complex.cosh (K1 : ℂ) • integerHatY M μ := by
      rw [show X = ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M from rfl,
        (extract_taylor_H1_hatY_integer hM K1 μ).2,
        real_inclusion_cosh, real_inclusion_sinh]

/-- `V_2` の指数表示で、共役のスカラー因子を相殺する。 -/
private theorem TConj_V2_as_matExp_integer (M : ℕ) {K2 : ℝ}
    (hK2 : 0 < K2) (X : TensorPow M) :
    TConj (V2Units M hK2) X =
      matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M) * X *
        matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)) := by
  let s2 := Real.sinh (2 * K2)
  let a : ℝ := (2 * s2) ^ ((M : ℝ) / 2)
  let c : ℂ := ((a : ℝ) : ℂ)
  let d : ℂ := ((a⁻¹ : ℝ) : ℂ)
  have ha : a ≠ 0 := ne_of_gt (V2_prefactor_pos hK2 M)
  let Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M
  have hu : (isUnit_V2 (M := M) hK2).unit = V2Units M hK2 := by
    apply Units.ext
    exact (isUnit_V2 (M := M) hK2).unit_spec
  calc
    TConj (V2Units M hK2) X
        = TConj (isUnit_V2 (M := M) hK2).unit X := by rw [hu]
    _ = V2 M K2 * X * (((V2Units M hK2)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
      rw [hu, TConj_apply]
      rfl
    _ = (c • matExp Y) * X * (d • matExp (-Y)) := by
      rw [V2_exponential_representation hK2, V2Units_inv_val]
      rfl
    _ = (c • (matExp Y * X)) * (d • matExp (-Y)) := by
      rw [smul_mul_matrix_tensorPow]
    _ = c • ((matExp Y * X) * (d • matExp (-Y))) :=
      smul_mul_matrix_tensorPow _ _ _
    _ = c • (d • ((matExp Y * X) * matExp (-Y))) := by
      rw [mul_smul_matrix_tensorPow]
    _ = (c * d) • ((matExp Y * X) * matExp (-Y)) :=
      scalar_multiple_is_associative_tensorPow _ _ _
    _ = (((a * a⁻¹ : ℝ) : ℂ)) • ((matExp Y * X) * matExp (-Y)) := by
      rw [show c * d = ((a * a⁻¹ : ℝ) : ℂ) from real_inclusion_mul a a⁻¹]  -- `real_inclusion_preserves_product`
    _ = (((1 : ℝ) : ℂ)) • ((matExp Y * X) * matExp (-Y)) := by
      rw [mul_inv_cancel₀ ha]                         -- `ℝ` で `a a⁻¹ = 1`
    _ = (1 : ℂ) • ((matExp Y * X) * matExp (-Y)) := rfl
    _ = (matExp Y * X) * matExp (-Y) := one_smul_tensorPow _
    _ = matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M) * X *
          matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)) := rfl

/-- 本文 `T_actions_on_hat_Z_Y` の第三式。 -/
theorem TConj_V2_integerHatZ (M : ℕ) (hM : 2 ≤ M)
    {K2 : ℝ} (hK2 : 0 < K2) (μ : ℤ) :
    TConj (V2Units M hK2) (integerHatZ M μ)
      = ((Real.cosh (2 * Kstar K2) : ℝ) : ℂ) • integerHatZ M μ
        + (-Complex.I * ((Real.sinh (2 * Kstar K2) : ℝ) : ℂ)) • integerHatY M μ := by
  let Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M
  calc
    TConj (V2Units M hK2) (integerHatZ M μ)
        = matExp Y * integerHatZ M μ * matExp (-Y) :=
          TConj_V2_as_matExp_integer M hK2 _
    _ = linMapExpSum (fun Z => Y * Z - Z * Y) (integerHatZ M μ) :=
      (matrix_exp_conjugation Y (integerHatZ M μ)).2.1
    _ = adSeriesSum Y (integerHatZ M μ) :=
      exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum Y (integerHatZ M μ)
    _ = ((Real.cosh (2 * Kstar K2) : ℝ) : ℂ) • integerHatZ M μ +
          (-Complex.I * ((Real.sinh (2 * Kstar K2) : ℝ) : ℂ)) • integerHatY M μ :=
      (extract_taylor_H2_hatZMinus_integer hM (Kstar K2) μ).2

/-- 本文 `T_actions_on_hat_Z_Y` の第四式。 -/
theorem TConj_V2_integerHatY (M : ℕ) (hM : 2 ≤ M)
    {K2 : ℝ} (hK2 : 0 < K2) (μ : ℤ) :
    TConj (V2Units M hK2) (integerHatY M μ)
      = (Complex.I * ((Real.sinh (2 * Kstar K2) : ℝ) : ℂ)) • integerHatZ M μ
        + ((Real.cosh (2 * Kstar K2) : ℝ) : ℂ) • integerHatY M μ := by
  let Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M
  calc
    TConj (V2Units M hK2) (integerHatY M μ)
        = matExp Y * integerHatY M μ * matExp (-Y) :=
          TConj_V2_as_matExp_integer M hK2 _
    _ = linMapExpSum (fun Z => Y * Z - Z * Y) (integerHatY M μ) :=
      (matrix_exp_conjugation Y (integerHatY M μ)).2.1
    _ = adSeriesSum Y (integerHatY M μ) :=
      exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum Y (integerHatY M μ)
    _ = (Complex.I * ((Real.sinh (2 * Kstar K2) : ℝ) : ℂ)) • integerHatZ M μ +
          ((Real.cosh (2 * Kstar K2) : ℝ) : ℂ) • integerHatY M μ :=
      (extract_taylor_H2_hatY_integer hM (Kstar K2) μ).2

/-- `B1mat` の成分は `exp(-iθ)` を `exp((-θ) i)` と書く。Lean の書き方の読み替えで、本文の行ではない。 -/
private theorem exp_neg_I_mul_eq_B1mat_form (θ : ℂ) :
    Complex.exp (-Complex.I * θ) = Complex.exp (-θ * Complex.I) := by
  congr 1
  complex_by_components

/-- `B1mat` の成分は `exp(iθ)` を `exp(θ i)` と書く。Lean の書き方の読み替えで、本文の行ではない。 -/
private theorem exp_I_mul_eq_B1mat_form (θ : ℂ) :
    Complex.exp (Complex.I * θ) = Complex.exp (θ * Complex.I) := by
  congr 1
  complex_by_components

/-- 本文 `calc_of_TxT_hat_Z_Y` の第一式。 -/
theorem actsBy_TConj_V1minusHalf_integer (M : ℕ) (hM : 2 ≤ M)
    (K1 : ℝ) (μ : ℤ) :
    ActsBy (TConj (V1minusHalfUnits M K1)) (integerHatZ M μ) (integerHatY M μ)
      (B1mat (K1 : ℂ) ((thetaInteger M μ : ℝ) : ℂ)) := by
  constructor
  · rw [TConj_V1minusHalf_integerHatZ M hM K1 μ,
      B1mat_zero_zero, B1mat_one_zero, exp_neg_I_mul_eq_B1mat_form]
  · rw [TConj_V1minusHalf_integerHatY M hM K1 μ,
      B1mat_zero_one, B1mat_one_one, exp_I_mul_eq_B1mat_form]

/-- 本文 `calc_of_TxT_hat_Z_Y` の第二式。 -/
theorem actsBy_TConj_V2_integer (M : ℕ) (hM : 2 ≤ M)
    {K2 : ℝ} (hK2 : 0 < K2) (μ : ℤ) :
    ActsBy (TConj (V2Units M hK2)) (integerHatZ M μ) (integerHatY M μ)
      (B2mat ((Kstar K2 : ℝ) : ℂ)) := by
  constructor
  · rw [TConj_V2_integerHatZ M hM hK2 μ, B2mat_ofReal]
    rfl
  · rw [TConj_V2_integerHatY M hM hK2 μ, B2mat_ofReal]
    rfl

/-- 本文 `T_V_minus_hat_Z_Y`。二つの列作用を順に合成し、
`B₁(θ) B₂ B₁(θ) = A(θ)` を代入する。 -/
theorem TVMinus_integerHatZ_integerHatY (M : ℕ) (hM : 2 ≤ M)
    (P : IsingParam) (μ : ℤ) :
    ActsBy (TVMinus M P.K2_pos P.K1)
      (integerHatZ M μ) (integerHatY M μ)
      (AMat P.const (thetaInteger M μ)) := by
  let B := V1minusHalfUnits M P.K1
  let C := (isUnit_V2 (M := M) P.K2_pos).unit
  let θ := thetaInteger M μ
  let B1 := B1mat (P.K1 : ℂ) (θ : ℂ)
  let B2 := B2mat (P.K2star : ℂ)
  have hB : ActsBy (TConj B) (integerHatZ M μ) (integerHatY M μ) B1 :=
    actsBy_TConj_V1minusHalf_integer M hM P.K1 μ
  have hCeq : C = V2Units M P.K2_pos := by
    apply Units.ext
    exact (isUnit_V2 (M := M) P.K2_pos).unit_spec
  have hC : ActsBy (TConj C) (integerHatZ M μ) (integerHatY M μ) B2 :=
    hCeq.symm ▸ actsBy_TConj_V2_integer M hM P.K2_pos μ
  let z := integerHatZ M μ
  let y := integerHatY M μ
  have hBz : TConj B z = rowMulCol (z, y) (fun i => B1 i 0) := by
    change TConj (V1minusHalfUnits M P.K1) (integerHatZ M μ) =
      B1mat (P.K1 : ℂ) ((thetaInteger M μ : ℝ) : ℂ) 0 0 • integerHatZ M μ +
      B1mat (P.K1 : ℂ) ((thetaInteger M μ : ℝ) : ℂ) 1 0 • integerHatY M μ
    rw [TConj_V1minusHalf_integerHatZ M hM P.K1 μ,
      B1mat_zero_zero, B1mat_one_zero, exp_neg_I_mul_eq_B1mat_form]
  have hBy : TConj B y = rowMulCol (z, y) (fun i => B1 i 1) := by
    change TConj (V1minusHalfUnits M P.K1) (integerHatY M μ) =
      B1mat (P.K1 : ℂ) ((thetaInteger M μ : ℝ) : ℂ) 0 1 • integerHatZ M μ +
      B1mat (P.K1 : ℂ) ((thetaInteger M μ : ℝ) : ℂ) 1 1 • integerHatY M μ
    rw [TConj_V1minusHalf_integerHatY M hM P.K1 μ,
      B1mat_zero_one, B1mat_one_one, exp_I_mul_eq_B1mat_form]
  have hlinB (v : Fin 2 → ℂ) :
      TConj B (rowMulCol (z, y) v) = rowMulCol (rowMul (z, y) B1) v := by
    change TConj B (v 0 • z + v 1 • y) =
      v 0 • (B1 0 0 • z + B1 1 0 • y) +
      v 1 • (B1 0 1 • z + B1 1 1 • y)
    rw [TConj_preservesLinComb B, hB.1, hB.2]
  have hlinC (v : Fin 2 → ℂ) :
      TConj C (rowMulCol (z, y) v) = rowMulCol (rowMul (z, y) B2) v := by
    change TConj C (v 0 • z + v 1 • y) =
      v 0 • (B2 0 0 • z + B2 1 0 • y) +
      v 1 • (B2 0 1 • z + B2 1 1 • y)
    rw [TConj_preservesLinComb C, hC.1, hC.2]
  have hchain (x : TensorPow M) (v : Fin 2 → ℂ)
      (hinner : TConj B x = rowMulCol (z, y) v) :
      TVMinus M P.K2_pos P.K1 x =
        rowMulCol (z, y) (B1 *ᵥ (B2 *ᵥ v)) := by
    calc
      TVMinus M P.K2_pos P.K1 x
          = TConj B (TConj C (TConj B x)) := by rw [hCeq]; rfl
      _ = TConj B (TConj C (rowMulCol (z, y) v)) := by rw [hinner]
      _ = TConj B (rowMulCol (rowMul (z, y) B2) v) := by rw [hlinC]
      _ = TConj B (rowMulCol (z, y) (B2 *ᵥ v)) := by
        rw [rowMulCol_rowMul_assoc]
      _ = rowMulCol (rowMul (z, y) B1) (B2 *ᵥ v) := hlinB _
      _ = rowMulCol (z, y) (B1 *ᵥ (B2 *ᵥ v)) := rowMulCol_rowMul_assoc _ _ _ _
  have hfactor : B1 * B2 * B1 = AMat P.const θ := by
    change B1mat (P.K1 : ℂ) (θ : ℂ) * B2mat ((Kstar P.K2 : ℝ) : ℂ) *
      B1mat (P.K1 : ℂ) (θ : ℂ) = AMat (factorizationConst P.K1 P.K2) θ
    exact factorization_of_A_theta_general_of_coupling P.K1 θ P.K2_pos
  have hpair : rowApply (TVMinus M P.K2_pos P.K1) (z, y) =
      rowMul (z, y) (AMat P.const θ) := by
    rw [← hfactor]
    apply Prod.ext
    · change TVMinus M P.K2_pos P.K1 z =
        rowMulCol (z, y) (fun i => (B1 * B2 * B1) i 0)
      calc
        TVMinus M P.K2_pos P.K1 z
            = rowMulCol (z, y) (B1 *ᵥ (B2 *ᵥ fun i => B1 i 0)) :=
                hchain z _ hBz
        _ = rowMulCol (z, y) ((B1 * B2) *ᵥ fun i => B1 i 0) := by
              rw [← mat_mult_associative_mulVec]
        _ = rowMulCol (z, y) (fun i => (B1 * B2 * B1) i 0) := rfl
    · change TVMinus M P.K2_pos P.K1 y =
        rowMulCol (z, y) (fun i => (B1 * B2 * B1) i 1)
      calc
        TVMinus M P.K2_pos P.K1 y
            = rowMulCol (z, y) (B1 *ᵥ (B2 *ᵥ fun i => B1 i 1)) :=
                hchain y _ hBy
        _ = rowMulCol (z, y) ((B1 * B2) *ᵥ fun i => B1 i 1) := by
              rw [← mat_mult_associative_mulVec]
        _ = rowMulCol (z, y) (fun i => (B1 * B2 * B1) i 1) := rfl
  exact actsBy_iff_rowApply_eq_rowMul.2 hpair

end Ising2D
