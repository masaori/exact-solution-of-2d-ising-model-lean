/-
# `V^{(+)}` の固有値はどれもある `(Λ̌_ε)_ℂ` に等しい（具体版）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`eigenvalues_of_V_plus`（`evenEigen_010_theorem_...`）の (1) の「`V^{(+)}` の固有値はどれも、ある `ε` の `(Λ̌_ε)_ℂ` に等しい」と、
証明の段落「固有値がどれもある `(Λ̌_ε)_ℂ` に等しいこと」。

人手の 5 行の鎖は `checkBigLambda_smul_Qproj_mulVec_of_eigenvalue`、`d_ε(Q̌_εx) = O` の 4 行と `Q̌_εx = O` の 5 行は
`Qproj_mulVec_eq_zero_of_ne_eigenvalue`、背理法と `x = Q̌_{(1,…,1)}x` の鎖による結びは `exists_checkBigLambda_eq_of_eigenvalue` である。
固有値の鎖の必要十分版は置いていない。鎖は `NecSuf.eq_proj_of_eigen` の中の `hchain` と同じ行で、
`λ` を一般にした形と背理法の段を `NecSuf` に足すかは状態台帳に残した。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlus
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimColVecEqQprojMulOfZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNonzeroKernelIffDetZeroTwoByTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix

namespace Ising2D

open Matrix

section EigenVPlus

variable {M : ℕ}

private theorem smul_sub_smul_confVec_from_matrix (a b : ℂ) (v : Conf M → ℂ) :
    (a - b) • v = a • v - b • v := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (smul_sub_smul_matrix a b vν)
  simpa only [vν, vecToColumn, Matrix.sub_apply, Matrix.smul_apply,
    Pi.sub_apply, Pi.smul_apply] using hi.symm

private theorem one_smul_confVec_from_matrix (v : Conf M → ℂ) :
    (1 : ℂ) • v = v := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (matrix_one_smul vν)
  simpa only [vν, vecToColumn, Matrix.smul_apply, Pi.smul_apply] using hi

private theorem mulVec_smul_confVec_from_matrix (a : ℂ) (A : TensorPow M) (v : Conf M → ℂ) :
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

private theorem smul_zero_confVec_from_matrix (a : ℂ) :
    a • (0 : Conf M → ℂ) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  have hi := congrArg (fun B : Matrix (Fin n) (Fin 1) ℂ => B i 0)
    (matrix_smul_zero_matrix (m := n) (n := 1) a)
  simpa only [Matrix.smul_apply, Pi.smul_apply, Pi.zero_apply,
    matrix_zero_apply] using hi

/-- **原文 `eigenvalues_of_V_plus` (1) の「固有値はどれもある `(Λ̌_ε)_ℂ` に等しい」の最初の鎖**:
`V^{(+)}x = λx` なら `(Λ̌_ε)_ℂ(Q̌_εx) = λ(Q̌_εx)`。人手の 5 行と 1 対 1 の calc
（`max_eigenvalue_of_V_plus_simple` (3) の `checkBigLambda_smul_Qproj_mulVec_of_eigen` の `Λ̌_max` を一般の `λ ∈ ℂ` にしたもの）。
Lean の数ベクトルは 1 列の行列ではなく `Conf M → ℂ` なので、`q → 1`・`p → 1` で引く人手の主張は
数ベクトルの具体版 `smul_mulVec_tensorPow`・`mulVec_smul_confVec_from_matrix` で書き、`mat_mult_associative`（`q → 1`）は具体版 `mat_mult_associative_mulVec_tensorPow` を引く。 -/
theorem checkBigLambda_smul_Qproj_mulVec_of_eigenvalue (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℝ} {s2 : ℝ} {c : ℂ}
    (hs2 : 0 < s2)
    (hVeq : VPlus M s2 (K1 : ℂ) (K2star : ℂ) = c • F.Vprime g) (hcne : c ≠ 0)
    {lam : ℂ} {x : Conf M → ℂ} (hx : (VPlus M s2 (K1 : ℂ) (K2star : ℂ)).mulVec x = lam • x)
    (T : Finset (CheckIdx M)) :
    ((checkBigLambda F g s2 T : ℝ) : ℂ) • (F.Qproj T).mulVec x = lam • (F.Qproj T).mulVec x :=
  calc ((checkBigLambda F g s2 T : ℝ) : ℂ) • (F.Qproj T).mulVec x
      = (((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T).mulVec x :=
        (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`p → 1`）を右辺から左辺へ
    _ = (F.Qproj T * VPlus M s2 (K1 : ℂ) (K2star : ℂ)).mulVec x := by
        rw [Qproj_mul_VPlus F g hs2 hVeq hcne T]
                                                        -- (1) の第二の鎖を右辺から左辺へ
    _ = (F.Qproj T).mulVec ((VPlus M s2 (K1 : ℂ) (K2star : ℂ)).mulVec x) :=
        mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`（`q → 1`）
    _ = (F.Qproj T).mulVec (lam • x) := by rw [hx]     -- `V^{(+)}x = λx`
    _ = lam • (F.Qproj T).mulVec x := mulVec_smul_confVec_from_matrix _ _ _
                                                        -- `scalar_multiple_factors_out_of_right_factor`（`p → 1`）

/-- **原文 `eigenvalues_of_V_plus` (1) の `d_ε(Q̌_εx) = O` の 4 行と `Q̌_εx = O` の 5 行**:
`(Λ̌_ε)_ℂ ≠ λ` なら `Q̌_εx = O`。`d_ε := (Λ̌_ε)_ℂ − λ ≠ 0` は人手と同じく加法の群構造（主張から取り出した和の結合律・可換律・零元・逆元と、`def_complex_difference` の `sub_eq_add_neg`）から出す。
`max_eigenvalue_of_V_plus_simple` (3) の `Qproj_mulVec_eq_zero_of_eigen` と同じ行で、`d ≠ 0` の出どころだけが違う
（あちらは (2) の狭義の不等号、ここは仮定 `(Λ̌_ε)_ℂ ≠ λ`）。
`scalar_multiple_is_associative`（`n → 1`）は数ベクトルの具体版 `scalar_multiple_is_associative_confVec` を使う。
`difference_of_scalar_multiples_of_one_matrix`・`scalar_multiple_by_one`・`scalar_multiple_of_zero_matrix`（いずれも `n → 1`）は
有限行列の具体版を一列行列へ適用する。 -/
theorem Qproj_mulVec_eq_zero_of_ne_eigenvalue (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℝ} {s2 : ℝ} {c : ℂ}
    (hs2 : 0 < s2)
    (hVeq : VPlus M s2 (K1 : ℂ) (K2star : ℂ) = c • F.Vprime g) (hcne : c ≠ 0)
    {lam : ℂ} {x : Conf M → ℂ} (hx : (VPlus M s2 (K1 : ℂ) (K2star : ℂ)).mulVec x = lam • x)
    {T : Finset (CheckIdx M)} (hne : ((checkBigLambda F g s2 T : ℝ) : ℂ) ≠ lam) :
    (F.Qproj T).mulVec x = 0 := by
  have hchain := checkBigLambda_smul_Qproj_mulVec_of_eigenvalue F g hs2 hVeq hcne hx T
                                                        -- 上の鎖の両端の等式 `(Λ̌_ε)_ℂ(Q̌_εx) = λ(Q̌_εx)`
  set a : ℂ := ((checkBigLambda F g s2 T : ℝ) : ℂ)
  set v : Conf M → ℂ := (F.Qproj T).mulVec x
  set d : ℂ := a - lam with hd_def                      -- `d_ε := (Λ̌_ε)_ℂ − λ`（`def_complex_difference`）
  have hd : d ≠ 0 := fun h => hne (                         -- `complex_numbers_form_a_field` の加法の群構造: `d = 0` なら左辺 `= d + 右辺 = 右辺`
    calc a
        = a + 0 := (complex_numbers_form_a_field_add_zero _).symm                -- 零元を右辺から左辺へ
      _ = a + (lam + -lam) := by rw [complex_numbers_form_a_field_add_neg]        -- 加法の逆元を右辺から左辺へ
      _ = a + (-lam + lam) := by rw [complex_numbers_form_a_field_add_comm lam]   -- 和の可換律
      _ = (a + -lam) + lam := (complex_numbers_form_a_field_add_assoc _ _ _).symm  -- 和の結合律を右辺から左辺へ
      _ = (a - lam) + lam := by rw [sub_eq_add_neg]      -- `def_complex_difference` を右辺から左辺へ
      _ = 0 + lam := by rw [← hd_def, h]                    -- `d` の置き方と `d = 0`
      _ = lam + 0 := complex_numbers_form_a_field_add_comm _ _                       -- 和の可換律
      _ = lam := complex_numbers_form_a_field_add_zero _)                            -- 零元
  have hdv : d • v = 0 :=
    calc d • v
        = (a - lam) • v := by rw [hd_def]               -- `d_ε` の置き方
      _ = a • v - lam • v := smul_sub_smul_confVec_from_matrix _ _ _
                                                        -- `difference_of_scalar_multiples_of_one_matrix`（一列行列）
      _ = lam • v - lam • v := by rw [hchain]           -- 上の鎖の両端の等式
      _ = 0 := (vec_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の逆向き（一列行列）
  calc v
      = (1 : ℂ) • v := (one_smul_confVec_from_matrix v).symm
                                                        -- `scalar_multiple_by_one`（一列行列）
    _ = (d⁻¹ * d) • v := by rw [complex_inv_mul_cancel d hd]     -- `d_ε^{-1}d_ε = 1_ℂ`（`complex_numbers_form_a_field` の逆元）を右辺から左辺へ
    _ = d⁻¹ • (d • v) := (scalar_multiple_is_associative_confVec _ _ _).symm
                                                        -- `scalar_multiple_is_associative`（`n → 1`。数ベクトルの具体版）を右辺から左辺へ
    _ = d⁻¹ • (0 : Conf M → ℂ) := by rw [hdv]          -- 上の鎖 `d_ε(Q̌_εx) = O`
    _ = 0 := smul_zero_confVec_from_matrix _
                                                        -- `scalar_multiple_of_zero_matrix`（一列行列）

/-- **原文 `eigenvalues_of_V_plus` (1) の「`V^{(+)}` の固有値はどれも、ある `ε` の `(Λ̌_ε)_ℂ` に等しい」**:
`λ` が `V^{(+)}` の固有値（`def_eigenvalue` の `IsEigenvalue`）なら、`(Λ̌_ε)_ℂ = λ` を満たす `ε` がある。
人手と同じく、`λ` に属する固有ベクトル `x`（`def_eigenvector` の `IsEigenvector`。`x ≠ O` かつ `V^{(+)}x = λx`）を取り、全ての `ε` で `(Λ̌_ε)_ℂ ≠ λ` と仮定し、`Qproj_mulVec_eq_zero_of_ne_eigenvalue` で全ての `Q̌_εx = O` を出し、
`x = Ix = (Σ_ε Q̌_ε)x = Σ_ε Q̌_εx = Q̌_{(1,…,1)}x` の 4 行（`max_eigenvalue_of_V_plus_simple` (3) と同じ calc
`colVec_eq_Qproj_mul_of_zero`）と最後の `= O` で `x = O` を導いて矛盾させる。
4 行の calc へは、`eq_Qproj_univ_mulVec_of_eigen` と同じく、数ベクトルを 1 列の行列へ送る単射 `Matrix.replicateCol (Fin 1)` と
語から部分集合への全単射 `finsetOfBinWord` で運ぶ（運ぶ段は人手の証明の行ではない）。人手の `M_col` が Lean の `r + 1`。 -/
theorem exists_checkBigLambda_eq_of_eigenvalue {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) {K1 K2star : ℝ} {s2 : ℝ} {c : ℂ}
    (hs2 : 0 < s2)
    (hVeq : VPlus (r + 1) s2 (K1 : ℂ) (K2star : ℂ) = c • F.Vprime g) (hcne : c ≠ 0)
    {lam : ℂ} (hlam : IsEigenvalue (VPlus (r + 1) s2 (K1 : ℂ) (K2star : ℂ)) lam) :
    ∃ T : Finset (CheckIdx (r + 1)), ((checkBigLambda F g s2 T : ℝ) : ℂ) = lam := by
  obtain ⟨x, hx0, hx⟩ := hlam                            -- `λ` に属する固有ベクトル `x`（`def_eigenvalue`・`def_eigenvector`）
  by_contra hall
  push Not at hall                                      -- 全ての `ε` について `(Λ̌_ε)_ℂ ≠ λ` と仮定する
  have hz : ∀ T : Finset (CheckIdx (r + 1)), (F.Qproj T).mulVec x = 0 :=
    fun T => Qproj_mulVec_eq_zero_of_ne_eigenvalue F g hs2 hVeq hcne hx (hall T)
                                                        -- 全ての `ε` について `Q̌_εx = O`
  obtain ⟨ε₀, hε₀⟩ := CheckFermiSetup.finsetOfBinWord_bijective.2 (Finset.univ : Finset (CheckIdx (r + 1)))
                                                        -- 人手の `(1,…,1)` に当たる語 `ε₀`（運ぶ段）
  apply hx0
  apply Matrix.replicateCol_injective (ι := Fin 1)
  calc Matrix.replicateCol (Fin 1) x
      = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * Matrix.replicateCol (Fin 1) x := by
        refine colVec_eq_Qproj_mul_of_zero F ε₀ _ (fun ε _ => ?_)
        rw [← Matrix.replicateCol_mulVec, hz _]
        ext a b
        simp
                                                        -- 1 列の行列へ送り（運ぶ段）、人手の 4 行の calc を使う
    _ = Matrix.replicateCol (Fin 1) ((F.Qproj Finset.univ).mulVec x) := by
        rw [hε₀, Matrix.replicateCol_mulVec]           -- 数ベクトルへ戻す（運ぶ段）
    _ = Matrix.replicateCol (Fin 1) (0 : Conf (r + 1) → ℂ) := by rw [hz Finset.univ]
                                                        -- 上で示した `Q̌_εx = O`（`ε → (1,…,1)`）

end EigenVPlus

end Ising2D
