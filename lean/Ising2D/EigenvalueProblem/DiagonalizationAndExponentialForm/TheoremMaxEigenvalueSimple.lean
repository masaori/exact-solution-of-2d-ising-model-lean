/-
# `Λ̌_max = Λ^{(1/2)}_M` であり単純固有値（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`max_eigenvalue_of_V_plus_simple`（`evenEigen_011_theorem_...`）。
(2) が引く章「A(θ~_μ) の対角化と V^{(+)} の指数表示」の `gamma_theta_tilde_mu_positive`（`γ(θ~_μ) > 0`）の具体版
`gammaFn_thetaTilde_pos` は `ClaimGammaThetaTildeMuPositive.lean` にある。

**必要十分版**は `Ising2D/NecSuf/SimpleEigenvalue.lean`:
- (2) の狭義最大性 → `NecSuf.sum_weight_lt_of_ne_univ`（人手の (2) の鎖と 1 対 1 の具体版は `gval_lt_gval_univ`・
  `checkBigLambda_lt_checkBigLambda_univ`。必要十分版の特殊化は `TheoremMaxEigenvalueSimpleFromNecSuf.lean` の `checkBigLambda_lt_checkBigLambda_univ_of_necSuf`）
- (3) の固有空間の同定 → `NecSuf.eq_proj_of_eigen`（人手の順の具体版は `Qproj_mulVec_eq_zero_of_eigen`・`eq_Qproj_univ_mulVec_of_eigen`）、
  逆向き → `NecSuf.act_eq_smul_of_proj_fixed`（具体版は `VPlus_mulVec_of_mem_range_Qproj_univ`）
  （(3) の集合の等号 `{x | V^{(+)}x = Λ̌_max x} = im Q̌_{(1,…,1)}` そのものは、二つの包含の具体版を合わせた
  `eigenspace_VPlus_max_eq_range_Qproj_univ`）

(3) が引く `eigenvalues_of_V_plus` (1) の `V^{(+)}Q̌_ε = Λ̌_εQ̌_ε`・`Q̌_εV^{(+)} = Λ̌_εQ̌_ε` は、(3) の具体版が `CheckFermiSetup` の一般の
`Q̌_ε` について述べるので仮定 `hR`・`hL` で受け取る。具体的な `V^{(+)}` について述べた
`eigenspace_VPlus_max_eq_range_Qproj_univ_checkFermiSetupOf`（`TheoremMaxEigenvectorInEvenSector.lean`）は、二つを
`eigenvalues_of_V_plus` (1) の具体版 `VPlus_mul_Qproj_checkFermiSetupOf` で埋める。

人手 `def_simple_eigenvalue`（`structured-latex/content/000_calculation_formulae_45_46.ts` の
`finite_matrix_definition_simple_eigenvalue`）の `E_λ(A)` は `eigenSubspace`、単純固有値は `IsSimpleEigenvalue` である。
人手の `ℂ^n` の添字 `1, …, n` に対し、`A` の行と列の添字の有限集合 `ι` をそのまま使う（`V^{(+)}` は `Conf M` で添字付ける）。
(3) の結論「`Λ̌_max` は `V^{(+)}` の単純固有値」は `isSimpleEigenvalue_VPlus_max`。

## `γ(θ~_μ) > 0`（半整数運動量に固有の点）

章 009 は `γ(θ_μ) ≥ 0` しか持てず（臨界点で `γ(θ_M) = 0` になりうる）、
最大固有値の単純性を言えなかった。半整数運動量では

  `cos θ~_μ < 1`（`0 < θ~_μ < 2π` による）  かつ  `sinh 2K_1 · sinh 2K_2^* > 0`

から `γ_1(θ~_μ) > cosh(2K_1 - 2K_2^*) ≥ 1` が**すべての `μ ∈ 𝓜̌`、
すべての `K_1, K_2 > 0`（臨界点を含む）で**成り立ち、人手 `gamma_theta_tilde_mu_positive` の背理法の鎖
（`ClaimGammaThetaTildeMuPositive.lean` の `gammaFn_thetaTilde_pos`。必要十分版 `NecSuf.arcosh_pos_of_one_lt` も同じ手順）により
`γ(θ~_μ) > 0` が従う。これが本章の最終結論を可能にしている。

## 依存

`Ising2D.LambdaM`（`EigenvalueProblem/EigenvaluesOfVPlus/TheoremOnsagerFreeEnergy.lean`、形式化済み）は
人手証明 `def_Lambda_delta_M` の `Λ^{(δ)}_M` そのものである。
`Ising2D.gammaFn`（`EigenvalueProblem/DiagonalizationAndExponentialForm/ClaimGamma1LowerBound.lean`）が
`def_gamma_theta` の `γ(θ) = arccosh(γ_1(θ))` である。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlus
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGammaThetaTildeMuPositive
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimColVecEqQprojMulOfZero
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremOnsagerFreeEnergy
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAtLeastOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpStrictlyIncreasing
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC

namespace Ising2D

open Matrix
open scoped ComplexOrder

/-! ## 添字の付け替え（`𝓜̌ ↔ {1,…,M}`） -/

section Reindex

/-- 代表点の一致: `t^{(M)}_μ` を `δ = 1/2` で取ったものが `θ~_μ` である
（人手の `θ~_μ = θ^{(1/2)}_{M,μ}`。`def_Theta_delta_M` と `antiperiodic_exp_sum` の `θ~_μ` の定義。Lean では `ℕ` と `ℤ` の添字の実数への包含と、分母の `(M : ℝ)`（`tagPoint`）と `((inclusionNNtoZZ M : ℤ) : ℝ)`（`thetaTilde`）を付け替える）。 -/
theorem tagPoint_half_eq_thetaTilde (M : ℕ) (j : Fin M) :
    tagPoint (1 / 2) M ((j : ℕ) + 1) = thetaTilde M (finIndexToZZ M j) := by
  unfold tagPoint thetaTilde finIndexToZZ
  simp only [inclusionNNtoZZ_eq_natCast]                -- `ι_{ℕ→ℤ}` を Lean の `Nat.cast` へ（添字と分母の 2 か所。Lean だけの段）
  rw [Int.cast_natCast M, show (((j : ℕ) : ℤ) + 1) = (((j : ℕ) + 1 : ℕ) : ℤ) from rfl, Int.cast_natCast]
                                                        -- `ι_{ℤ→ℝ}(ι_{ℕ→ℤ}(n))` を `ι_{ℕ→ℝ}(n)` へ（Lean だけの段）

end Reindex

/-! ## 単純固有値（`def_simple_eigenvalue`） -/

section SimpleEigenvalue

variable {ι : Type*} [Fintype ι] [Nonempty ι] [DecidableEq ι]

/-- `E_λ(A) := {x ∈ ℂ^n | Ax = λx}`（`def_simple_eigenvalue`）。
ベクトルは `n` 行 `1` 列の複素行列として持つ。 -/
def eigenSubspace (A : Matrix ι ι ℂ) (lam : ℂ) : Set (Matrix ι (Fin 1) ℂ) :=
  {x | A * x = lam • x}

/-- `def_simple_eigenvalue`: `dim_ℂ E_λ(A) = 1` のとき、`λ` を `A` の単純固有値と呼ぶ。 -/
def IsSimpleEigenvalue (A : Matrix ι ι ℂ) (lam : ℂ) : Prop :=
  matDim (eigenSubspace A lam) (eigenvalue_equation_solution_set_is_subspace A lam) = 1

end SimpleEigenvalue

/-! ## 本体 -/

section MaxSimple

variable {M : ℕ}

private theorem smul_sub_smul_confVec_max (a b : ℂ) (v : Conf M → ℂ) :
    (a - b) • v = a • v - b • v := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (smul_sub_smul_matrix a b vν)
  simpa only [vν, vecToColumn, Matrix.sub_apply, Matrix.smul_apply,
    Pi.sub_apply, Pi.smul_apply] using hi.symm

private theorem one_smul_confVec_max (v : Conf M → ℂ) :
    (1 : ℂ) • v = v := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (matrix_one_smul vν)
  simpa only [vν, vecToColumn, Matrix.smul_apply, Pi.smul_apply] using hi

private theorem smul_zero_confVec_max (a : ℂ) :
    a • (0 : Conf M → ℂ) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (matrix_smul_zero_matrix (m := n) (n := 1) a)
  simpa only [Matrix.smul_apply, Pi.smul_apply, Pi.zero_apply,
    matrix_zero_apply] using hi

private theorem mulVec_smul_confVec_max (a : ℂ) (A : TensorPow M) (v : Conf M → ℂ) :
    A *ᵥ (a • v) = a • (A *ᵥ v) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => A (σ i) (σ j)
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  calc (A *ᵥ (a • v)) (σ i)
      = (Aν * (a • vν)) i 0 := by
        rw [tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ, matrix_mul_apply_sum]
        simp only [Aν, vν, Matrix.smul_apply, Matrix.of_apply, vecToColumn,
          Pi.smul_apply]
    _ = (a • (Aν * vν)) i 0 := congrArg (fun B => B i 0) (mul_smul_matrix a Aν vν)
    _ = (a • (A *ᵥ v)) (σ i) := by
        simp only [matrix_smul_apply, matrix_mul_apply_sum, Pi.smul_apply, smul_eq_mul,
          Aν, vν, Matrix.of_apply, vecToColumn,
          tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ]

/-- `def_Lambda_delta_M` の添字 `μ = 1, …, M_col` の和を、人手の有限和の Lean での書き方（`Fin M` の上の和、`μ` は写像の像 `finIndexToZZ M j`。
`ClaimFiniteSumsOfRealNumbers.lean` の冒頭）へ付け替える。`LambdaM` は `Finset.Icc 1 M` の上の和で書いてあるので、
その読み替えの段で、人手の鎖の行ではない。 -/
theorem sum_Icc_one_gammaFn_tagPoint_eq_sum_fin (P : IsingParam) (δ : ℝ) (M : ℕ) :
    ∑ μ ∈ Finset.Icc 1 M, gammaFn P (tagPoint δ M μ)
      = ∑ j : Fin M, gammaFn P (tagPoint δ M ((j : ℕ) + 1)) := by
  rw [Ising2D.sum_Icc_one_eq_sum_range, Finset.sum_range (fun k => gammaFn P (tagPoint δ M (k + 1)))]

/-- **原文 `max_eigenvalue_of_V_plus_simple` (1)**: `Λ̌_max = Λ^{(1/2)}_M`。人手の 4 行の鎖と 1 対 1 の calc。

人手の `Λ̌_max` は Lean の `checkBigLambda … Finset.univ`（`ε = (1,…,1)`）である。1 行目の `eigenvalues_of_V_plus` (2) の表式は、
具体版 `checkBigLambda_max_eq` で出す。
人手の `Σ_{μ=1}^{M_col}` は `Fin M` の上の和（`μ` は写像の像 `finIndexToZZ M j`）、`γ(θ~_μ)` は仮定 `hg` の `g`（`gammaFn P (thetaTilde M μ)`）である。
最後の行は `LambdaM` の定義と、その和の添字の付け替え `sum_Icc_one_gammaFn_tagPoint_eq_sum_fin`（人手の鎖の行ではない）。 -/
theorem checkBigLambda_univ_eq_LambdaM (F : CheckFermiSetup M) (P : IsingParam)
    (g : CheckIdx M → ℝ) (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1)) :
    checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ = LambdaM P (1 / 2) M :=
  calc checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ
      = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)
          * Real.exp (1 / 2 * ∑ j : Fin M, g (CheckFermiSetup.checkIdxOfFin j)) :=
        checkBigLambda_max_eq F g _
                                                        -- `eigenvalues_of_V_plus` (2) の `Λ̌_max` の表式
    _ = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)
          * Real.exp (1 / 2 * ∑ j : Fin M, gammaFn P (thetaTilde M (finIndexToZZ M j))) := by
        simp_rw [hg]
        rfl
                                                        -- 重み `g` を `γ(θ̃_μ)` に付け替える
    _ = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)
          * Real.exp (1 / 2 * ∑ j : Fin M,
              gammaFn P (2 * Real.pi * (((finIndexToZZ M j : ℤ) : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ))) := rfl
                                                        -- `antiperiodic_exp_sum` の `θ~_μ` の定義を各項へ同時適用
    _ = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)
          * Real.exp (1 / 2 * ∑ j : Fin M, gammaFn P (tagPoint (1 / 2) M ((j : ℕ) + 1))) := by
        have h : ∀ j : Fin M, gammaFn P (2 * Real.pi * (((finIndexToZZ M j : ℤ) : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ))
            = gammaFn P (tagPoint (1 / 2) M ((j : ℕ) + 1)) := fun j => by
          rw [tagPoint_half_eq_thetaTilde M j]
          rfl
        simp only [h]
                                                        -- `def_Theta_delta_M`（`δ → 1/2`）を右辺から左辺へ、各項へ同時適用
                                                        -- （人手の `μ ∈ ℤ` の包含 `μ_ℝ` と、`tagPoint` の `ℕ` の添字の包含と分母の像の付け替えは `tagPoint_half_eq_thetaTilde`）
    _ = LambdaM P (1 / 2) M := by
        rw [LambdaM, sum_Icc_one_gammaFn_tagPoint_eq_sum_fin]
                                                        -- `def_Lambda_delta_M`（`δ → 1/2`）を右辺から左辺へ

open CheckFermiSetup in
/-- **原文 `max_eigenvalue_of_V_plus_simple` (2) の `ǧ(1,…,1) − ǧ(ε)` の鎖**: `γ(θ~_μ) > 0` かつ `ε ≠ (1,…,1)` なら
`ǧ(ε) < ǧ(1,…,1)`。人手の行と 1 対 1 の calc（人手の `ε(μ)` は Lean の `binOfMem T μ`、`ε = (1,…,1)` は `T = univ`、`h` は `halfSign`）。
人手の `a_μ` は `let a` で置き、「`a_μ` の置き方」の 2 行は `rfl` の段にした。`a_μ ≥ 0` の前置きの二つの場合の鎖は
`halfSign_one_sub_nonneg`（`ε(μ) = 0` の 4 行は `halfSign_one_sub_halfSign_zero`）。最後の「移項」は `sub_pos`。
必要十分版 `NecSuf.sum_weight_lt_of_ne_univ` は同じ並びの calc である。 -/
theorem gval_lt_gval_univ (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) (hgpos : ∀ i, 0 < g i)
    {T : Finset (CheckIdx M)} (hT : T ≠ Finset.univ) :
    F.gval g T < F.gval g Finset.univ := by
  obtain ⟨i₀, hi₀⟩ : ∃ i₀ : CheckIdx M, i₀ ∉ T := by
    by_contra hc
    exact hT (Finset.eq_univ_of_forall fun i => not_not.1 fun hi => hc ⟨i, hi⟩)
                                                        -- 人手の「ある `μ_0` で `ε(μ_0) = 0`」
  obtain ⟨j₀, rfl⟩ := checkIdxOfFin_surjective i₀
  let a : Fin M → ℝ := fun j => g (checkIdxOfFin j) * (halfSign 1 - halfSign (binOfMem T (checkIdxOfFin j)))
                                                        -- 人手の `a_μ := γ(θ~_μ)(h(1) - h(ε(μ)))`
  have ha : ∀ j : Fin M, 0 ≤ a j := fun j =>
    mul_nonneg (le_of_lt (hgpos _)) (halfSign_one_sub_nonneg _)
                                                        -- 人手の `a_μ ≥ 0`（正の実数と `0` 以上の実数の積）
  have hchain : F.gval g Finset.univ - F.gval g T > 0 :=
    calc F.gval g Finset.univ - F.gval g T
        = (∑ i : CheckIdx M, g i * halfSign (binOfMem Finset.univ i))
            - ∑ i : CheckIdx M, g i * halfSign (binOfMem T i) := rfl
                                                        -- `eigenvalues_of_check_Vprime` の `ǧ` の定義を 2 か所へ同時適用
      _ = (∑ i : CheckIdx M, g i * halfSign 1) - ∑ i : CheckIdx M, g i * halfSign (binOfMem T i) := by
          simp only [binOfMem, Finset.mem_univ, if_true]
                                                        -- `def_binary_assignments_on_check_index_set` の `(1,…,1)(μ) = 1` を各項へ同時適用
      _ = (∑ j : Fin M, g (checkIdxOfFin j) * halfSign 1)
            - ∑ j : Fin M, g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j)) := by
          rw [sum_checkIdx_eq_sum_fin_real (fun i => g i * halfSign 1),
            sum_checkIdx_eq_sum_fin_real (fun i => g i * halfSign (binOfMem T i))]
                                                        -- `def_sum_over_check_index_set` を 2 か所へ同時適用
      _ = ∑ j : Fin M, (g (checkIdxOfFin j) * halfSign 1
            - g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j))) :=
          (finite_sum_of_real_differences M _ _).symm
                                                        -- `finite_sum_of_real_differences`（`m → M_col`）を右辺から左辺へ
      _ = ∑ j : Fin M, g (checkIdxOfFin j) * (halfSign 1 - halfSign (binOfMem T (checkIdxOfFin j))) :=
          Finset.sum_congr rfl fun j _ => (mul_sub _ _ _).symm
                                                        -- ℝ の分配律を各項へ同時適用
      _ = ∑ j : Fin M, a j := rfl
                                                        -- `a_μ` の置き方
      _ ≥ a j₀ := finite_sum_of_nonnegative_reals_ge_term M a ha j₀
                                                        -- `finite_sum_of_nonnegative_reals_is_at_least_each_term`（`m → M_col`、`k → μ_0`）
      _ = g (checkIdxOfFin j₀) * (halfSign 1 - halfSign (binOfMem T (checkIdxOfFin j₀))) := rfl
                                                        -- `a_μ` の置き方
      _ = g (checkIdxOfFin j₀) * 1 := by
          rw [binOfMem_of_not_mem hi₀, halfSign_one_sub_halfSign_zero]
                                                        -- 上の `ε(μ) = 0` の鎖 `h(1) - h(ε(μ)) = h(1) - h(0) = 1`（`μ → μ_0`）。`ε(μ_0) = 0`
      _ = g (checkIdxOfFin j₀) := mul_one _
                                                        -- `1` は ℝ の積の単位元
      _ > 0 := hgpos _
                                                        -- `gamma_theta_tilde_mu_positive`
  exact sub_pos.1 hchain

/-- **原文 `max_eigenvalue_of_V_plus_simple` (2) の `Λ̌_ε` の鎖**: `γ(θ~_μ) > 0` かつ `ε ≠ (1,…,1)` なら `Λ̌_ε < Λ̌_max`。
人手の行と対応する calc。鎖の前の `exp(ǧ(ε)) < exp(ǧ(1,…,1))` は人手 `real_exp_strictly_increasing` の具体版
`real_exp_strictly_increasing`（`ClaimRealExpStrictlyIncreasing.lean`）、`(2s_2)^{M_col/2} > 0` は `Real.rpow_pos_of_pos`
（本文に実数冪を定めるブロックが無い）で出す。段にしない人手の行（`s_2` の略記の 2 行と最後の `Λ̌_{(1,…,1)} = Λ̌_max`）は calc の注記に書いた。 -/
theorem checkBigLambda_lt_checkBigLambda_univ (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    (hgpos : ∀ i, 0 < g i) {s2 : ℝ} (hs2 : 0 < s2) {T : Finset (CheckIdx M)}
    (hT : T ≠ Finset.univ) :
    checkBigLambda F g s2 T < checkBigLambda F g s2 Finset.univ := by
  have hexp : Real.exp (F.gval g T) < Real.exp (F.gval g Finset.univ) :=
    real_exp_strictly_increasing _ _ (gval_lt_gval_univ F g hgpos hT)
                                                        -- `real_exp_strictly_increasing`（`x → ǧ(ε)`、`y → ǧ(1,…,1)`）
  have hpow : 0 < (2 * s2) ^ ((M : ℝ) / 2) := Real.rpow_pos_of_pos (by linarith) _
                                                        -- `2s_2 > 0` の実数冪
  calc checkBigLambda F g s2 T
      = (2 * s2) ^ ((M : ℝ) / 2)
          * Real.exp (∑ i : CheckIdx M, g i * halfSign (binOfMem T i)) := rfl
                                                        -- `eigenvalues_of_V_plus` の `Λ̌_ε` の定義
                                                        -- （人手の次の行「`s_2 = sinh 2K_2`」は、Lean では `s2` を引数に取るので段にしない）
    _ = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g T) := rfl
                                                        -- `ǧ` の定義
    _ < (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g Finset.univ) :=
        mul_lt_mul_of_pos_left hexp hpow
                                                        -- 両辺に正の実数 `(2s_2)^{M_col/2}` を掛ける
    _ = (2 * s2) ^ ((M : ℝ) / 2)
          * Real.exp (∑ i : CheckIdx M, g i * halfSign (binOfMem (Finset.univ : Finset (CheckIdx M)) i)) := rfl
                                                        -- `ǧ` の定義（`ε → (1,…,1)`）。`s_2` の行は上と同じく段にしない
    _ = checkBigLambda F g s2 Finset.univ := rfl
                                                        -- `Λ̌_ε` の定義（`ε → (1,…,1)`）。人手の最後の行 `Λ̌_{(1,…,1)} = Λ̌_max`（`eigenvalues_of_V_plus` (2)）は、
                                                        -- Lean の `Λ̌_max` が `checkBigLambda F g s2 Finset.univ` そのものなので段にしない

/-- **原文 `max_eigenvalue_of_V_plus_simple` (2)**: `ε ≠ (1,…,1)` なら `Λ̌_ε < Λ̌_max`。 -/
theorem checkBigLambda_lt_max_of_gammaFn (F : CheckFermiSetup M) (P : IsingParam)
    (g : CheckIdx M → ℝ) (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1))
    {T : Finset (CheckIdx M)} (hT : T ≠ Finset.univ) :
    checkBigLambda F g (Real.sinh (2 * P.K2)) T
      < checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ := by
  have hgpos : ∀ i : CheckIdx M, 0 < g i := by
    intro i
    rw [hg i]
    exact gammaFn_thetaTilde_pos P F.hM (CheckIdx.prop' i)
  have hs2 : 0 < Real.sinh (2 * P.K2) := by           -- `(2s_2)^{M_col/2} ∈ ℝ_{>0}`（`def_second_transfer_matrix_prefactor`）の底の正値性
    have h := secondTransferPrefactor_base_pos P.K2_pos
    linarith
  exact checkBigLambda_lt_checkBigLambda_univ F g hgpos hs2 hT

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の固有方程式に左から `Q̌_{ε'}` を掛ける鎖**:
`V^{(+)}x = Λ̌_max x` なら `Λ̌_{ε'}(Q̌_{ε'}x) = Λ̌_max(Q̌_{ε'}x)`。人手の 5 行と 1 対 1 の calc。
Lean の数ベクトルは 1 列の行列ではなく `Conf M → ℂ` なので、`q → 1`・`p → 1` で引く人手の主張は
左因子のスカラー倍は具体版 `smul_mulVec_tensorPow`、右因子のスカラー倍は有限行列の具体版から得た
`mulVec_smul_confVec_max` を引き、`mat_mult_associative`（`q → 1`）は具体版 `mat_mult_associative_mulVec_tensorPow` を引く。
必要十分版 `NecSuf.eq_proj_of_eigen` の中の `hchain` が同じ 5 段の calc である。 -/
theorem checkBigLambda_smul_Qproj_mulVec_of_eigen (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℂ} {s2 : ℝ}
    (hL : ∀ T : Finset (CheckIdx M), F.Qproj T * VPlus M s2 K1 K2star
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T)
    {x : Conf M → ℂ}
    (hx : (VPlus M s2 K1 K2star).mulVec x
            = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • x)
    (T : Finset (CheckIdx M)) :
    ((checkBigLambda F g s2 T : ℝ) : ℂ) • (F.Qproj T).mulVec x
      = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • (F.Qproj T).mulVec x :=
  calc ((checkBigLambda F g s2 T : ℝ) : ℂ) • (F.Qproj T).mulVec x
      = (((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T).mulVec x :=
        (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`p → 1`）を右辺から左辺へ
    _ = (F.Qproj T * VPlus M s2 K1 K2star).mulVec x := by
        rw [hL T]
                                                        -- `eigenvalues_of_V_plus` (1) の `Q̌_ε V^{(+)} = Λ̌_ε Q̌_ε` を右辺から左辺へ
    _ = (F.Qproj T).mulVec ((VPlus M s2 K1 K2star).mulVec x) :=
        mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`（`q → 1`）
    _ = (F.Qproj T).mulVec (((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • x) := by rw [hx]
                                                        -- `V^{(+)}x = Λ̌_max x`
    _ = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • (F.Qproj T).mulVec x :=
        mulVec_smul_confVec_max _ _ _
                                                        -- `scalar_multiple_factors_out_of_right_factor`（`p → 1`）

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の `Q̌_{ε'}x = O` の 2 本の鎖**（`ε' ≠ (1,…,1)`）:
左から `Q̌_{ε'}` を掛ける鎖（`checkBigLambda_smul_Qproj_mulVec_of_eigen`）の両端の等式から、
`d := Λ̌_{ε'} − Λ̌_max` について `d(Q̌_{ε'}x) = O` の 4 行、`Q̌_{ε'}x = O` の 5 行を人手の順に示す。
`d ≠ 0` は人手と同じく (2)（`checkBigLambda_lt_checkBigLambda_univ`）と `ι_{ℝ→ℂ}` の単射性
（`inclusion_rr_to_cc_is_injective`）と加法の群構造（主張から取り出した和の結合律・可換律・零元・逆元と、`def_complex_difference` の `sub_eq_add_neg`）から出す。
Lean の数ベクトルは `Conf M → ℂ` で、零ベクトルは `0`。`scalar_multiple_is_associative`（`n → 1`）は
この型の具体版 `scalar_multiple_is_associative_confVec` を使う。`difference_of_scalar_multiples_of_one_matrix`・
`scalar_multiple_by_one`・`scalar_multiple_of_zero_matrix`（いずれも `n → 1`）は有限行列の具体版を一列行列へ適用する。 -/
theorem Qproj_mulVec_eq_zero_of_eigen (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    (hgpos : ∀ i, 0 < g i) {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2)
    (hL : ∀ T : Finset (CheckIdx M), F.Qproj T * VPlus M s2 K1 K2star
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T)
    {x : Conf M → ℂ}
    (hx : (VPlus M s2 K1 K2star).mulVec x
            = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • x)
    {T : Finset (CheckIdx M)} (hT : T ≠ Finset.univ) :
    (F.Qproj T).mulVec x = 0 := by
  have hchain := checkBigLambda_smul_Qproj_mulVec_of_eigen F g hL hx T
                                                        -- 上の鎖の両端の等式 `Λ̌_{ε'}(Q̌_{ε'}x) = Λ̌_max(Q̌_{ε'}x)`
  set a : ℂ := ((checkBigLambda F g s2 T : ℝ) : ℂ)
  set b : ℂ := ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ)
  set v : Conf M → ℂ := (F.Qproj T).mulVec x
  set d : ℂ := a - b with hd_def                        -- `d := Λ̌_{ε'} − Λ̌_max`（`def_complex_difference`）
  have hab : a ≠ b := fun hc =>
    ne_of_lt (checkBigLambda_lt_checkBigLambda_univ F g hgpos hs2 hT) (inclusion_rr_to_cc_is_injective hc)
                                                        -- (2) の `Λ̌_{ε'} < Λ̌_max` と、`(Λ̌, 0)` の第 1 成分が違うこと
  have hd : d ≠ 0 := fun h => hab (                         -- `complex_numbers_form_a_field` の加法の群構造: `d = 0` なら左辺 `= d + 右辺 = 右辺`
    calc a
        = a + 0 := (complex_numbers_form_a_field_add_zero _).symm                -- 零元を右辺から左辺へ
      _ = a + (b + -b) := by rw [complex_numbers_form_a_field_add_neg]        -- 加法の逆元を右辺から左辺へ
      _ = a + (-b + b) := by rw [complex_numbers_form_a_field_add_comm b]   -- 和の可換律
      _ = (a + -b) + b := (complex_numbers_form_a_field_add_assoc _ _ _).symm  -- 和の結合律を右辺から左辺へ
      _ = (a - b) + b := by rw [sub_eq_add_neg]      -- `def_complex_difference` を右辺から左辺へ
      _ = 0 + b := by rw [← hd_def, h]                    -- `d` の置き方と `d = 0`
      _ = b + 0 := complex_numbers_form_a_field_add_comm _ _                       -- 和の可換律
      _ = b := complex_numbers_form_a_field_add_zero _)                            -- 零元
  have hdv : d • v = 0 :=
    calc d • v
        = (a - b) • v := by rw [hd_def]                 -- `d` の置き方
      _ = a • v - b • v := smul_sub_smul_confVec_max _ _ _
                                                        -- `difference_of_scalar_multiples_of_one_matrix` を右辺から左辺へ
      _ = b • v - b • v := by rw [hchain]               -- 上の鎖の両端の等式
      _ = 0 := (vec_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`
  calc v
      = (1 : ℂ) • v := (one_smul_confVec_max v).symm
                                                        -- `scalar_multiple_by_one` を右辺から左辺へ
    _ = (d⁻¹ * d) • v := by
        rw [complex_numbers_form_a_field_mul_comm d⁻¹ d, multiplicative_group_of_cc_mul_inv_cancel d hd]
                                                           -- `d^{-1}d = 1_ℂ`（`complex_numbers_form_a_field` の逆元）を右辺から左辺へ
    _ = d⁻¹ • (d • v) := (scalar_multiple_is_associative_confVec _ _ _).symm
                                                        -- `scalar_multiple_is_associative`（`n → 1`。数ベクトルの具体版）を右辺から左辺へ
    _ = d⁻¹ • (0 : Conf M → ℂ) := by rw [hdv]          -- 上の鎖 `d(Q̌_{ε'}x) = O`
    _ = 0 := smul_zero_confVec_max _                    -- `scalar_multiple_of_zero_matrix`

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の `x ∈ im Q̌_{(1,…,1)}`**: 固有値 `Λ̌_max` の固有ベクトルは
`x = Q̌_{(1,…,1)}x` を満たす。
人手の範囲 `M_col ≥ 2` を含む正の幅 `M = r + 1` で、参照用へ退避した `check_joint_eigenspace_decomposition` (5) の `sum_Qproj_mulVec`（`RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimDirectSumAndDiagonalization.lean`）と同じく、
数ベクトルを 1 列の行列へ送る単射 `Matrix.replicateCol (Fin 1)` と、語から部分集合への全単射 `finsetOfBinWord` で
人手の 4 行の calc `colVec_eq_Qproj_mul_of_zero` へ運ぶ（運ぶ段は人手の証明の行ではない）。`Q̌_εx = O` は
`Qproj_mulVec_eq_zero_of_eigen`。
必要十分版 `NecSuf.eq_proj_of_eigen` の特殊化は `TheoremMaxEigenvalueSimpleFromNecSuf.lean` の `eq_Qproj_univ_mulVec_of_eigen_of_necSuf`。 -/
theorem eq_Qproj_univ_mulVec_of_eigen {r : ℕ} (F : CheckFermiSetup (r + 1)) (g : CheckIdx (r + 1) → ℝ)
    (hgpos : ∀ i, 0 < g i) {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2)
    (hL : ∀ T : Finset (CheckIdx (r + 1)), F.Qproj T * VPlus (r + 1) s2 K1 K2star
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T)
    {x : Conf (r + 1) → ℂ}
    (hx : (VPlus (r + 1) s2 K1 K2star).mulVec x
            = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • x) :
    x = (F.Qproj Finset.univ).mulVec x := by
  classical
  have hz : ∀ T : Finset (CheckIdx (r + 1)), T ≠ Finset.univ → (F.Qproj T).mulVec x = 0 :=
    fun T hT => Qproj_mulVec_eq_zero_of_eigen F g hgpos hs2 hL hx hT
  obtain ⟨ε₀, hε₀⟩ := CheckFermiSetup.finsetOfBinWord_bijective.2 (Finset.univ : Finset (CheckIdx (r + 1)))
                                                        -- 人手の `(1,…,1)` に当たる語 `ε₀`（運ぶ段）
  apply Matrix.replicateCol_injective (ι := Fin 1)
  calc Matrix.replicateCol (Fin 1) x
        = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * Matrix.replicateCol (Fin 1) x := by
          refine colVec_eq_Qproj_mul_of_zero F ε₀ _ (fun ε hε => ?_)
          have hT : CheckFermiSetup.finsetOfBinWord ε ≠ Finset.univ := fun h =>
            hε (CheckFermiSetup.finsetOfBinWord_bijective.1 (h.trans hε₀.symm))
          rw [← Matrix.replicateCol_mulVec, hz _ hT]
          ext a b
          simp
                                                        -- 1 列の行列へ送り（運ぶ段）、人手の 4 行の calc を使う
      _ = Matrix.replicateCol (Fin 1) ((F.Qproj Finset.univ).mulVec x) := by
          rw [hε₀, Matrix.replicateCol_mulVec]
                                                        -- 数ベクトルへ戻す（運ぶ段）

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の逆向きの鎖**: `im Q̌_{(1,…,1)}` の各元は固有値 `Λ̌_max` の固有ベクトル。
人手の `V^{(+)}y = Λ̌_max y` の 6 行と 1 対 1 の calc。`Q̌_{(1,…,1)}y = y` の 8 行は、人手と同じ行の
`check_joint_eigenspace_decomposition` (1) の `Qproj_sq_step1` を使ってこの鎖を直接書く。
人手の範囲 `M_col ≥ 2` を含む `M = r + 1` で述べる。
Lean の `Λ̌_max` は `checkBigLambda F g s2 univ` そのもの（`Λ̌_{(1,…,1)}` と同じ項）なので、
`eigenvalues_of_V_plus` (2) の行は `rfl` である。`mat_mult_associative`（`q → 1`）は具体版 `mat_mult_associative_mulVec_tensorPow` で受ける。
必要十分版 `NecSuf.act_eq_smul_of_proj_fixed` の特殊化は `TheoremMaxEigenvalueSimpleFromNecSuf.lean` の `VPlus_mulVec_of_mem_range_Qproj_univ_of_necSuf`。 -/
theorem VPlus_mulVec_of_mem_range_Qproj_univ {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) {K1 K2star : ℂ} {s2 : ℝ}
    (hR : ∀ T : Finset (CheckIdx (r + 1)), VPlus (r + 1) s2 K1 K2star * F.Qproj T
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T)
    {y : Conf (r + 1) → ℂ}
    (hy : ∃ z, y = (F.Qproj (Finset.univ : Finset (CheckIdx (r + 1)))).mulVec z) :
    (VPlus (r + 1) s2 K1 K2star).mulVec y
      = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • y := by
  obtain ⟨z, rfl⟩ := hy                                -- `y = Q̌_{(1,…,1)}z` を満たす `z` を取る（`im` の定義）
  set y := (F.Qproj Finset.univ).mulVec z
  have hQy : (F.Qproj Finset.univ).mulVec y = y :=
    calc (F.Qproj Finset.univ).mulVec y
        = (F.Qproj Finset.univ).mulVec ((F.Qproj Finset.univ).mulVec z) := rfl
      _ = (F.Qproj Finset.univ * F.Qproj Finset.univ).mulVec z :=
        (mat_mult_associative_mulVec_tensorPow _ _ _).symm
      _ = ((1 * F.Qproj Finset.univ) * F.Qproj Finset.univ).mulVec z := by
        rw [identity_matrix_mul_tensorPow]
      _ = ((F.Qproj Finset.univ ^ 0 * F.Qproj Finset.univ) * F.Qproj Finset.univ).mulVec z := by
        rw [pow_zero]
      _ = (F.Qproj Finset.univ ^ 1 * F.Qproj Finset.univ).mulVec z := by
        rw [← pow_succ]
      _ = (F.Qproj Finset.univ ^ 2).mulVec z := by
        rw [← pow_succ]
      _ = (F.Qproj Finset.univ).mulVec z := by
        rw [CheckFermiSetup.Qproj_sq_step1]
      _ = y := rfl
  calc (VPlus (r + 1) s2 K1 K2star).mulVec y
      = (VPlus (r + 1) s2 K1 K2star).mulVec ((F.Qproj Finset.univ).mulVec y) := by rw [hQy]
                                                        -- 上の等式 `Q̌_{(1,…,1)}y = y` を右辺から左辺へ
    _ = (VPlus (r + 1) s2 K1 K2star * F.Qproj Finset.univ).mulVec y := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`（`q → 1`）を右辺から左辺へ
    _ = (((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • F.Qproj Finset.univ).mulVec y := by
        rw [hR Finset.univ]
                                                        -- `eigenvalues_of_V_plus` (1) の `V^{(+)}Q̌_ε = Λ̌_εQ̌_ε`（`ε → (1,…,1)`）
    _ = (((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • F.Qproj Finset.univ).mulVec y := rfl
                                                        -- `eigenvalues_of_V_plus` (2) の `Λ̌_max = Λ̌_{(1,…,1)}`
    _ = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • (F.Qproj Finset.univ).mulVec y :=
        smul_mulVec_tensorPow _ _ _                     -- `scalar_multiple_factors_out_of_left_factor`（`p → 1`）
    _ = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • y := by rw [hQy]
                                                        -- 上の等式 `Q̌_{(1,…,1)}y = y`

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の集合の等号**を数ベクトルで読んだ形。 -/
theorem eigenspace_VPlus_max_eq_range_Qproj_univ {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) (hgpos : ∀ i, 0 < g i) {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2)
    (hR : ∀ T : Finset (CheckIdx (r + 1)), VPlus (r + 1) s2 K1 K2star * F.Qproj T
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T)
    (hL : ∀ T : Finset (CheckIdx (r + 1)), F.Qproj T * VPlus (r + 1) s2 K1 K2star
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T) :
    {x : Conf (r + 1) → ℂ |
        (VPlus (r + 1) s2 K1 K2star).mulVec x = ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • x}
      = {x : Conf (r + 1) → ℂ | ∃ z : Conf (r + 1) → ℂ,
          x = (F.Qproj (Finset.univ : Finset (CheckIdx (r + 1)))).mulVec z} := by
  ext x
  constructor
  · intro hx                                            -- `⊆`
    exact ⟨x, eq_Qproj_univ_mulVec_of_eigen F g hgpos hs2 hL hx⟩
  · intro hx                                            -- `⊇`
    obtain ⟨z, hz⟩ := hx
    exact VPlus_mulVec_of_mem_range_Qproj_univ F g hR ⟨z, hz⟩

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の最後**: 固有空間 `im Q̌_{(1,…,1)}` の次元は `1`
（`check_joint_eigenspace_decomposition` (4)）。 -/
theorem finrank_range_Qproj_univ (F : CheckFermiSetup M) :
    matDim (matImage (F.Qproj (Finset.univ : Finset (CheckIdx M))))
      (image_of_matrix_is_subspace (F.Qproj Finset.univ)) = 1 :=
  F.finrank_range_Qproj _

/-- **原文 `max_eigenvalue_of_V_plus_simple` (3) の結論**: `Λ̌_max` は `V^{(+)}` の単純固有値（`def_simple_eigenvalue`）。
人手の最後の文と同じく、固有空間が `im Q̌_{(1,…,1)}` に一致すること（行列成分で示す固有空間の一致）と、
その次元が `1` であること（`finrank_range_Qproj_univ`）から従う。 -/
theorem isSimpleEigenvalue_VPlus_max {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) (hgpos : ∀ i, 0 < g i) {K1 K2star : ℂ} {s2 : ℝ} (hs2 : 0 < s2)
    (hR : ∀ T : Finset (CheckIdx (r + 1)), VPlus (r + 1) s2 K1 K2star * F.Qproj T
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T)
    (hL : ∀ T : Finset (CheckIdx (r + 1)), F.Qproj T * VPlus (r + 1) s2 K1 K2star
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T) :
    IsSimpleEigenvalue (VPlus (r + 1) s2 K1 K2star) ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) := by
  have hE : eigenSubspace (VPlus (r + 1) s2 K1 K2star)
      ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) =
      matImage (F.Qproj (Finset.univ : Finset (CheckIdx (r + 1)))) := by
                                                        -- 右辺は `trace_of_idempotent` の `im Q̌_{(1,…,1)}`
    ext x
    constructor
    · intro hx                                            -- `⊆`
      have hvec : (VPlus (r + 1) s2 K1 K2star).mulVec (fun i => x i 0) =
          ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • (fun i => x i 0) := by
        funext i
        have hi := congrArg (fun y : Matrix (Conf (r + 1)) (Fin 1) ℂ => y i 0) hx
        simpa [eigenSubspace, Matrix.mul_apply, Matrix.mulVec, dotProduct, Matrix.smul_apply] using hi
      have hfixed := eq_Qproj_univ_mulVec_of_eigen F g hgpos hs2 hL hvec
      refine ⟨x, ?_⟩
      apply Matrix.ext
      intro i j
      have hj : j = 0 := Subsingleton.elim j 0
      subst j
      have hi := congrArg (fun y : Conf (r + 1) → ℂ => y i) hfixed
      simpa [Matrix.mul_apply, Matrix.mulVec, dotProduct] using hi
    · intro hx                                            -- `⊇`
      obtain ⟨z, hz⟩ := hx
      have hvec : (VPlus (r + 1) s2 K1 K2star).mulVec (fun i => x i 0) =
          ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • (fun i => x i 0) := by
        apply VPlus_mulVec_of_mem_range_Qproj_univ F g hR
        refine ⟨fun i => z i 0, ?_⟩
        funext i
        have hi := congrArg (fun y : Matrix (Conf (r + 1)) (Fin 1) ℂ => y i 0) hz
        simpa [Matrix.mul_apply, Matrix.mulVec, dotProduct] using hi
      change (VPlus (r + 1) s2 K1 K2star) * x =
        ((checkBigLambda F g s2 Finset.univ : ℝ) : ℂ) • x
      apply Matrix.ext
      intro i j
      have hj : j = 0 := Subsingleton.elim j 0
      subst j
      have hi := congrArg (fun y : Conf (r + 1) → ℂ => y i) hvec
      simpa [Matrix.mul_apply, Matrix.mulVec, dotProduct, Matrix.smul_apply] using hi

  unfold IsSimpleEigenvalue
  simpa only [hE] using finrank_range_Qproj_univ F

/-- **原文 `max_eigenvalue_of_V_plus_simple` の主張の全部**（主の宣言。人手の `M_col` が Lean の `r + 1`）:
(1) `Λ̌_max = Λ^{(1/2)}_{M_col}`、(2) `ε ≠ (1,…,1)` なら `Λ̌_ε < Λ̌_max`、
(3) `{x | V^{(+)}x = Λ̌_max x} = im Q̌_{(1,…,1)}` で、`Λ̌_max` は `V^{(+)}` の単純固有値。
(3) が引く `eigenvalues_of_V_plus` (1) の `V^{(+)}Q̌_ε = Λ̌_εQ̌_ε`・`Q̌_εV^{(+)} = Λ̌_εQ̌_ε` は仮定 `hR`・`hL` で受け取る。
`γ(θ~_μ) > 0` は `gamma_theta_tilde_mu_positive` の `gammaFn_thetaTilde_pos`、`2 sinh 2K_2 > 0` は
`def_second_transfer_matrix_prefactor` の底の正値性（`secondTransferPrefactor_base_pos`）。 -/
theorem max_eigenvalue_of_V_plus_simple {r : ℕ} (F : CheckFermiSetup (r + 1)) (P : IsingParam)
    (g : CheckIdx (r + 1) → ℝ) (hg : ∀ i : CheckIdx (r + 1), g i = gammaFn P (thetaTilde (r + 1) i.1))
    {K1 K2star : ℂ}
    (hR : ∀ T : Finset (CheckIdx (r + 1)), VPlus (r + 1) (Real.sinh (2 * P.K2)) K1 K2star * F.Qproj T
      = ((checkBigLambda F g (Real.sinh (2 * P.K2)) T : ℝ) : ℂ) • F.Qproj T)
    (hL : ∀ T : Finset (CheckIdx (r + 1)), F.Qproj T * VPlus (r + 1) (Real.sinh (2 * P.K2)) K1 K2star
      = ((checkBigLambda F g (Real.sinh (2 * P.K2)) T : ℝ) : ℂ) • F.Qproj T) :
    checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ = LambdaM P (1 / 2) (r + 1) ∧
    (∀ T : Finset (CheckIdx (r + 1)), T ≠ Finset.univ →
      checkBigLambda F g (Real.sinh (2 * P.K2)) T < checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ) ∧
    {x : Conf (r + 1) → ℂ |
        (VPlus (r + 1) (Real.sinh (2 * P.K2)) K1 K2star).mulVec x
          = ((checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ : ℝ) : ℂ) • x}
      = {x : Conf (r + 1) → ℂ | ∃ z : Conf (r + 1) → ℂ,
          x = (F.Qproj (Finset.univ : Finset (CheckIdx (r + 1)))).mulVec z} ∧
    IsSimpleEigenvalue (VPlus (r + 1) (Real.sinh (2 * P.K2)) K1 K2star)
      ((checkBigLambda F g (Real.sinh (2 * P.K2)) Finset.univ : ℝ) : ℂ) := by
  have hgpos : ∀ i : CheckIdx (r + 1), 0 < g i := by
    intro i
    rw [hg i]
    exact gammaFn_thetaTilde_pos P F.hM (CheckIdx.prop' i)
  have hs2 : 0 < Real.sinh (2 * P.K2) := by
    have h := secondTransferPrefactor_base_pos P.K2_pos
    linarith
  exact ⟨checkBigLambda_univ_eq_LambdaM F P g hg, fun T hT => checkBigLambda_lt_max_of_gammaFn F P g hg hT,
    eigenspace_VPlus_max_eq_range_Qproj_univ F g hgpos hs2 hR hL,
    isSimpleEigenvalue_VPlus_max F g hgpos hs2 hR hL⟩

end MaxSimple

end Ising2D
