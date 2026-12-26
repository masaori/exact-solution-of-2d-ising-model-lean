/-
# `c_+(M) = Λ^{(1/2)}_M` の準備（具体版）

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`closing_009_theorem_c_plus_equals_Lambda_half`、
ラベル **`c_plus_equals_Lambda_half_integer`**）

本ファイルは、人手 `c_plus_equals_Lambda_half_integer` の準備 2・準備 4 の道具と、それが引く
`check_number_operator_is_hermitian` の `x^*Q̌_εx = ‖Q̌_εx‖²` を置く。人手の準備 1 の `ι^n`
（`def_real_vector_inclusion` の `ι^n_{ℝ→ℂ}` の略記）は `cvec` である。
定理本体 `c_plus_eq_LambdaM_half_physical` とその Step ごとの補題は、具体的な `W`（`physicalSymTransferR`）について
`TheoremOnsagerUnconditional.lean` に置く。

必要十分版は置かない。理由は章 011 の `ThermodynamicLimit/RowLimitAndMaxEigenvalue/DefinitionRayleighSup.lean` と同じで、
`sSup` は ℝ の完備性そのものであり、ほどく余地がないこと。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.DefinitionSectorRayleighSup
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealVectorInclusion
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealSymmetricMatrixIsHermitian
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateTimesSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifference

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 実ベクトルの複素化 -/

/-! 実ベクトルの複素化 `cvec` は人手 `def_real_vector_inclusion` の `ι^n_{ℝ→ℂ}`
（`MathematicalTools/KroneckerProductAndMultiFactorBasis/ClaimRealVectorInclusion.lean`）。 -/

/-- 人手 `c_plus_equals_Lambda_half_integer` の準備 2 の 4 行目: `\overline{(x_k)_ℂ} = (x_k)_ℂ` を各成分 `k` へ
（`complex_conjugate_of_real_inclusion`（`r → x_k`））。 -/
theorem star_cvec {n : Type*} (x : n → ℝ) : star (cvec x) = cvec x := by
  funext k
  exact complex_conjugate_of_real_inclusion (x k)

theorem cvec_mulVec {n : Type*} [Fintype n] (A : Matrix n n ℝ) (x : n → ℝ) :
    (A.map (fun r : ℝ => (r : ℂ))) *ᵥ cvec x = cvec (A *ᵥ x) := by
  funext k
  simp only [Matrix.mulVec, dotProduct, Matrix.map_apply, cvec]
  rw [← real_inclusion_of_finite_sum_fintype_or_empty]
  exact Finset.sum_congr rfl fun j _ => real_inclusion_mul _ _

theorem cvec_dotProduct {n : Type*} [Fintype n] (x y : n → ℝ) :
    cvec x ⬝ᵥ cvec y = ((x ⬝ᵥ y : ℝ) : ℂ) := by
  simp only [dotProduct, cvec]
  rw [← real_inclusion_of_finite_sum_fintype_or_empty]
  exact Finset.sum_congr rfl fun j _ => real_inclusion_mul _ _

/-- 人手 `c_plus_equals_Lambda_half_integer` の準備 4 の鎖: `∑_k \overline{u_k} u_k = (∑_k |u_k|²)_ℂ`（複素ベクトル）。 -/
theorem star_dotProduct_self {n : Type*} [Fintype n] (v : n → ℂ) :
    star v ⬝ᵥ v = ((∑ k, ‖v k‖ ^ 2 : ℝ) : ℂ) :=
  calc star v ⬝ᵥ v
      = ∑ k, star (v k) * v k := rfl
    _ = ∑ k, ((‖v k‖ ^ 2 : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun k _ => complex_conjugate_times_self (v k)
                                      -- 1 行目: `complex_conjugate_times_self` を各項へ
    _ = ((∑ k, ‖v k‖ ^ 2 : ℝ) : ℂ) := real_inclusion_of_finite_sum_fintype_or_empty _
                                      -- 2 行目: `real_inclusion_preserves_finite_sum`

/-- 人手 `c_plus_equals_Lambda_half_integer` の準備 4: 実ベクトルの包含は各成分の絶対値を保つ。 -/
theorem cvec_normSq_eq_vecNormSq {n : Type*} [Fintype n] [DecidableEq n] (x : n → ℝ) :
    (∑ k, ‖cvec x k‖ ^ 2) = vecNormSq x := by
  calc
    (∑ k, ‖cvec x k‖ ^ 2) = ∑ k, |x k| ^ 2 := Finset.sum_congr rfl fun k _ => by
      change ‖(x k : ℂ)‖ ^ 2 = |x k| ^ 2
      rw [abs_basic_properties_ofReal]
    _ = ∑ k, x k ^ 2 := Finset.sum_congr rfl fun k _ => by
      calc |x k| ^ 2 = ‖((x k : ℝ) : ℂ)‖ ^ 2 :=
          congrArg (fun t : ℝ => t ^ 2) (abs_basic_properties_ofReal (x k)).symm
        _ = (x k) ^ 2 + (0 : ℝ) ^ 2 := by
          simpa only [complex_ofReal_eq_mk] using abs_basic_properties_sq (x k) 0
        _ = (x k) ^ 2 + 0 * 0 := by rw [square_of_real_number_is_product 0]
        _ = (x k) ^ 2 + 0 := by rw [real_times_zero_is_zero 0]
        _ = (x k) ^ 2 := add_zero _
    _ = vecNormSq x := (vecNormSq_eq_sum x).symm

/-- 複素数の有限和の共役は共役の和（人手 `complex_conjugate_of_sum` の `\overline{z+w} = \bar z + \bar w` を項の数だけ繰り返す）。 -/
theorem star_finset_sum_of_complex {ι : Type*} (s : Finset ι) (f : ι → ℂ) :
    star (∑ i ∈ s, f i) = ∑ i ∈ s, star (f i) := by
  classical
  refine Finset.induction_on s ?_ ?_
  · rw [Finset.sum_empty, Finset.sum_empty]
    exact Complex.ext rfl (by ring : -(0 : ℝ) = 0)            -- `\overline{0_ℂ} = (0, -0) = 0_ℂ`
  · intro a s ha ih
    rw [Finset.sum_insert ha, Finset.sum_insert ha, complex_conjugate_of_add, ih]

/-- `\bar w^⊤ A^* = \overline{Aw}`: 第 `m` 成分は `∑_k \overline{A_{mk}}\,\overline{w_k} = \overline{∑_k A_{mk}w_k}`
（`complex_conjugate_of_product` を各項へ、`complex_conjugate_of_sum`）。 -/
theorem vecMul_conjTranspose_star {n : Type*} [Fintype n] (A : Matrix n n ℂ) (w : n → ℂ) :
    star w ᵥ* Aᴴ = star (A *ᵥ w) := by
  funext m
  calc (star w ᵥ* Aᴴ) m
      = ∑ k, star (w k) * star (A m k) := rfl
    _ = ∑ k, star (A m k) * star (w k) :=
        Finset.sum_congr rfl fun k _ => complex_numbers_form_a_field_mul_comm _ _
    _ = ∑ k, star (A m k * w k) :=
        Finset.sum_congr rfl fun k _ => (complex_conjugate_of_product_eq _ _).symm
    _ = star (∑ k, A m k * w k) := (star_finset_sum_of_complex _ _).symm
    _ = star (A *ᵥ w) m := rfl

/-- `∑_i u_i (∑_k B_{ik}w_k) = ∑_k (∑_i u_iB_{ik}) w_k`（分配律・積の結合律・二重和の順序の入れ替え）。 -/
private theorem dotProduct_mulVec_eq_vecMul_dotProduct {n : Type*} [Fintype n] [Nonempty n] (B : Matrix n n ℂ) (u w : n → ℂ) :
    u ⬝ᵥ (B *ᵥ w) = (u ᵥ* B) ⬝ᵥ w :=
  calc u ⬝ᵥ (B *ᵥ w)
      = ∑ i, u i * ∑ k, B i k * w k := rfl
    _ = ∑ i, ∑ k, u i * (B i k * w k) := Finset.sum_congr rfl fun i _ => complex_mul_finset_sum_by_components _ _ _
    _ = ∑ i, ∑ k, (u i * B i k) * w k :=
        Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun k _ =>
          (complex_numbers_form_a_field_mul_assoc _ _ _).symm
    _ = ∑ k, ∑ i, (u i * B i k) * w k := complex_finset_sum_comm_by_components _ _ _
    _ = ∑ k, (∑ i, u i * B i k) * w k := Finset.sum_congr rfl fun k _ => by
        obtain ⟨m, hm⟩ : ∃ m, Fintype.card n = m + 1 :=
          Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
        let e : n ≃ Fin (m + 1) := (Fintype.equivFin n).trans (finCongr hm)             -- 添字に番号を付けて `finite_sum_of_complex_numbers_times_complex_number` を当てる
        rw [← e.symm.sum_comp fun i => (u i * B i k) * w k, ← e.symm.sum_comp fun i => u i * B i k]
        exact finite_sum_of_complex_numbers_times_complex_number _ _ _
    _ = (u ᵥ* B) ⬝ᵥ w := rfl

/-- **人手 `check_number_operator_is_hermitian` の主張の最後の式**: `x^* Q̌_ε x = ‖Q̌_ε x‖²`（`x ∈ ℂ^{2^{M_col}}`）。
人手の `ε ∈ {0,1}^{M̌}` は Lean では `T := {μ ∈ M̌ ∣ ε(μ) = 1} : Finset (Fin M)` で表す。 -/
theorem CheckFermi.star_dotProduct_Qproj_mulVec (F : CheckFermi M) (T : Finset (Fin M)) (v : Conf M → ℂ) :
    star v ⬝ᵥ (F.Qproj T *ᵥ v) = ((∑ k, ‖(F.Qproj T *ᵥ v) k‖ ^ 2 : ℝ) : ℂ) :=
  calc star v ⬝ᵥ (F.Qproj T *ᵥ v)
      = star v ⬝ᵥ ((F.Qproj T * F.Qproj T) *ᵥ v) := by rw [F.Qproj_mul_self]
                                      -- 1 行目: `check_joint_eigenspace_decomposition` (1) の `Q̌_ε = Q̌_ε^2`
    _ = star v ⬝ᵥ (((F.Qproj T)ᴴ * F.Qproj T) *ᵥ v) := by rw [F.Qproj_conjTranspose]
                                      -- 2 行目: (4) の `Q̌_ε^* = Q̌_ε`
    _ = (star v ᵥ* (F.Qproj T)ᴴ) ⬝ᵥ (F.Qproj T *ᵥ v) := by
        rw [mat_mult_associative_mulVec_tensorPow, dotProduct_mulVec_eq_vecMul_dotProduct]
                                      -- 3〜5 行目: `def_conjugate_bilinear_value`・`mat_mult`・分配律と和の並べ替え
    _ = star (F.Qproj T *ᵥ v) ⬝ᵥ (F.Qproj T *ᵥ v) := by rw [vecMul_conjTranspose_star]
                                      -- 6〜8 行目: `complex_conjugate_of_product`・`complex_conjugate_of_sum` と `w = Q̌_ε x` の置き方
    _ = _ := star_dotProduct_self _
                                      -- 9〜12 行目: `complex_conjugate_times_self` を各項へ・`real_inclusion_preserves_finite_sum`

end Ising2D
