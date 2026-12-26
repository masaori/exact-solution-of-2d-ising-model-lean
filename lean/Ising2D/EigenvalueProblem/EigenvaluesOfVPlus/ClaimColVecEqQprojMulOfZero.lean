/-
# 射影分解から一つの射影成分への等式（具体版）

`max_eigenvalue_of_V_plus_simple` と `eigenvalues_of_V_plus` の
両方で使う `x = Q̌_{ε₀}x` の計算を共有する。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords

namespace Ising2D

open Matrix

/-- 本文にブロックの無い補助: `2^M` 行 1 列の行列 `x`（Lean の `Matrix (Conf M) (Fin 1) ℂ`）を番号 `ν^{-1}`（`σ`）で読んだ行列
`(x_{ik})_{i,k} := (x (σ i) k)_{i,k}`（`numberedMatrix` の 1 列の行列の版）。 -/
def numberedColumn {M n : ℕ} (σ : Fin n → Conf M) (x : Matrix (Conf M) (Fin 1) ℂ) : Matrix (Fin n) (Fin 1) ℂ :=
  Matrix.of fun i k => x (σ i) k

/-- 本文にブロックの無い補助: 番号で読んだ 1 列の行列が等しければ、もとの行列も等しい。
`σ` の全射は `ν` の単射から（`kronecker_numbering_injective`）。 -/
theorem numberedColumn_injective {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) {x y : Matrix (Conf M) (Fin 1) ℂ}
    (h : numberedColumn σ x = numberedColumn σ y) : x = y :=
  Matrix.ext fun I k => by
    obtain ⟨i, hi⟩ := hord I
    have hσI : σ i = I := kronecker_numbering_injective _ _ (by rw [hσ, hi])
    rw [← hσI]
    exact congrArg (fun X => X i k) h

/-- 本文にブロックの無い補助: 語の上の和を番号で読むと、番号で読んだ 1 列の行列の語の上の和である。 -/
theorem numberedColumn_sum {M n r : ℕ} (σ : Fin n → Conf M) (B : (Fin (r + 1) → Fin 2) → Matrix (Conf M) (Fin 1) ℂ) :
    numberedColumn σ (∑ ε, B ε) = ∑ ε, numberedColumn σ (B ε) := by
  have hsum (s : Finset (Fin (r + 1) → Fin 2)) :
      numberedColumn σ (s.sum B) = s.sum fun ε => numberedColumn σ (B ε) := by
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty]; rfl
    | @insert ε s hε ih => rw [Finset.sum_insert hε, Finset.sum_insert hε, ← ih]; rfl
  exact hsum Finset.univ

private theorem numberedColumn_mul {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k)
    (A : TensorPow M) (x : Matrix (Conf M) (Fin 1) ℂ) :
    numberedColumn σ (A * x) = numberedMatrix σ A * numberedColumn σ x := by
  apply Matrix.ext
  intro i k
  fin_cases k
  calc (numberedColumn σ (A * x)) i 0
      = (A *ᵥ fun I => x I 0) (σ i) := rfl
    _ = ∑ j : Fin n, A (σ i) (σ j) * x (σ j) 0 :=
      tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ A _ i
    _ = (numberedMatrix σ A * numberedColumn σ x) i 0 := by
      rw [matrix_mul_apply_sum]
      rfl

private theorem numberedMatrix_sum_binary {M n r : ℕ} (σ : Fin n → Conf M)
    (B : (Fin (r + 1) → Fin 2) → TensorPow M) :
    numberedMatrix σ (∑ ε, B ε) = ∑ ε, numberedMatrix σ (B ε) := by
  have hsum (s : Finset (Fin (r + 1) → Fin 2)) :
      numberedMatrix σ (s.sum B) = s.sum fun ε => numberedMatrix σ (B ε) := by
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty]; rfl
    | @insert ε s hε ih => rw [Finset.sum_insert hε, Finset.sum_insert hε, ← ih]; rfl
  exact hsum Finset.univ

/-- 本文にブロックの無い補助: `{0,1}` の上の `Finset.sum` を、`def_sum_over_binary_words` と同じく `1` の項から書き並べる
（`Finset.sum` は足す順を持たない）。 -/
private theorem sum_fin_two_from_one {m n : ℕ} (f : Fin 2 → Matrix (Fin m) (Fin n) ℂ) :
    ∑ e, f e = f 1 + f 0 := by
  have huniv : (Finset.univ : Finset (Fin 2)) = {1, 0} :=
    (Finset.eq_univ_iff_forall.mpr fun e => by fin_cases e <;> simp).symm
  rw [huniv, Finset.sum_pair (by decide)]

/-- `{0,1}^{r+1}` の上の和 `binaryWordMatrixSum` は、語の上の `Finset.sum` に等しい（Lean だけの読み替え。人手の証明の行ではない。
`binaryWordMatrixSum_tensorPow_eq_sum` の `Mat(m,n,ℂ)` の版）。語の長さについての帰納法で、末尾の文字を分ける付け替えは mathlib の `Fin.snocEquiv`。 -/
theorem binaryWordMatrixSum_eq_sum {m n : ℕ} :
    ∀ (r : ℕ) (B : (Fin (r + 1) → Fin 2) → Matrix (Fin m) (Fin n) ℂ), binaryWordMatrixSum r B = ∑ ε, B ε
  | 0, B => by
    rw [binaryWordMatrixSum_zero, ← sum_fin_two_from_one (fun e => B (fun _ => e))]
    exact Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)).symm _ _ (fun _ => rfl)
  | r + 1, B => by
    rw [binaryWordMatrixSum_succ, binaryWordMatrixSum_eq_sum r]
    calc ∑ ε' : Fin (r + 1) → Fin 2,
          (B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))
        = ∑ ε' : Fin (r + 1) → Fin 2, ∑ e : Fin 2, B (Fin.snoc (α := fun _ => Fin 2) ε' e) := by
          refine Finset.sum_congr rfl (fun ε' _ => ?_)
          rw [sum_fin_two_from_one]
      _ = ∑ p : (Fin (r + 1) → Fin 2) × Fin 2, B (Fin.snoc (α := fun _ => Fin 2) p.1 p.2) :=
          (Fintype.sum_prod_type (fun p : (Fin (r + 1) → Fin 2) × Fin 2 =>
            B (Fin.snoc (α := fun _ => Fin 2) p.1 p.2))).symm
      _ = ∑ ε : Fin (r + 2) → Fin 2, B ε :=
          Fintype.sum_equiv ((Equiv.prodComm _ _).trans (Fin.snocEquiv (fun _ => Fin 2))) _ _ (fun _ => rfl)

private theorem identity_matrix_mul_colVec_concrete {M : ℕ}
    (x : Matrix (Conf M) (Fin 1) ℂ) : (1 : TensorPow M) * x = x := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedColumn_injective hord hσ
  calc numberedColumn σ ((1 : TensorPow M) * x)
      = numberedMatrix σ (1 : TensorPow M) * numberedColumn σ x :=
        numberedColumn_mul hord hσ _ _
    _ = (1 : Matrix (Fin n) (Fin n) ℂ) * numberedColumn σ x := by
        rw [numberedMatrix_one hσ]
    _ = numberedColumn σ x := identity_matrix_mul _

private theorem binaryWord_sum_mul_colVec_concrete {r : ℕ}
    (B : (Fin (r + 1) → Fin 2) → TensorPow (r + 1))
    (x : Matrix (Conf (r + 1)) (Fin 1) ℂ) :
    (∑ ε, B ε) * x = ∑ ε, B ε * x := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering (r + 1)
  apply numberedColumn_injective hord hσ
  calc numberedColumn σ ((∑ ε, B ε) * x)
      = numberedMatrix σ (∑ ε, B ε) * numberedColumn σ x :=
        numberedColumn_mul hord hσ _ _
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (B ε)) * numberedColumn σ x := by
        rw [numberedMatrix_sum_binary, binaryWordMatrixSum_eq_sum]
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (B ε) * numberedColumn σ x) :=
        binaryWordMatrixSum_mul r _ _
    _ = ∑ ε, numberedColumn σ (B ε * x) := by
        rw [binaryWordMatrixSum_eq_sum]
        apply Finset.sum_congr rfl
        intro ε _
        exact (numberedColumn_mul hord hσ (B ε) x).symm
    _ = numberedColumn σ (∑ ε, B ε * x) := (numberedColumn_sum σ _).symm

/-- **`x = Q̌_{ε₀}x` の鎖**（原文 `max_eigenvalue_of_V_plus_simple` (3) と `eigenvalues_of_V_plus` が共有する一般形）（4 行）を、人手と同じく
数ベクトルを 1 列の行列 `x : Matrix (Conf (r + 1)) (Fin 1) ℂ` にして書いた calc。人手の `M_col` が Lean の `r + 1`、
人手の `(1,…,1)` が Lean の語 `ε₀` である（Lean の添字 `finsetOfBinWord ε₀` が `Finset.univ` のもの）。
前提 `hzero` は上で示した `Q̌_εx = O`（`ε ≠ (1,…,1)`）。
`ε ∈ {0,1}^𝓜̌` の上の和（`def_sum_over_binary_words`）は、`Q̌_ε` の和では具体版 `binaryWordMatrixSum_tensorPow r`（`sum_Qproj_step2`）で、
1 列の行列の和では語の上の `Finset.sum` で書く（`def_sum_over_binary_words` の 1 列の行列 `Matrix (Conf M) (Fin 1) ℂ` の場合の具体版が無い）。
二つは `binaryWordMatrixSum_tensorPow_eq_sum` でつなぐ（運ぶ段。人手の行は無い）。同じ理由で、1 列の行列についての
`identity_matrix_is_left_unit_of_mat_mult`・`sum_over_binary_words_distributes_in_left_factor` の行は、
番号で読んだ行列について有限行列の具体版を引く。`sum_over_binary_words_with_one_nonzero_term` の行も、両辺を番号で読んだ
`Fin n` 行 1 列の行列（`numberedColumn`）にし、語の上の `Finset.sum` を `binaryWordMatrixSum` へ付け替えて（`numberedColumn_sum`・
`binaryWordMatrixSum_eq_sum`。運ぶ段）、具体版 `binaryWordMatrixSum_eq_of_eq_zero`（`m → 2^{M_col}`、`n → 1`）を引く。 -/
theorem colVec_eq_Qproj_mul_of_zero {r : ℕ} (F : CheckFermiSetup (r + 1)) (ε₀ : Fin (r + 1) → Fin 2)
    (x : Matrix (Conf (r + 1)) (Fin 1) ℂ)
    (hzero : ∀ ε, ε ≠ ε₀ → F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x = 0) :
    x = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x :=
  calc x
      = (1 : TensorPow (r + 1)) * x := (identity_matrix_mul_colVec_concrete x).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`A → x`）を右辺から左辺へ
    _ = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (CheckFermiSetup.finsetOfBinWord ε)) * x := by
        rw [CheckFermiSetup.sum_Qproj_step2 F]
                                                        -- `check_joint_eigenspace_decomposition` (2) を右辺から左辺へ
    _ = (∑ ε : Fin (r + 1) → Fin 2, F.Qproj (CheckFermiSetup.finsetOfBinWord ε)) * x := by
        rw [binaryWordMatrixSum_tensorPow_eq_sum]
                                                        -- 運ぶ段（人手の行は無い）: 同じ和の二つの表し方を付け替える
    _ = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x :=
        binaryWord_sum_mul_colVec_concrete _ x
                                                        -- `sum_over_binary_words_distributes_in_left_factor`
                                                        -- （`m,n → 2^{M_col}`、`p → 1`、`r → M_col`、`X_ε → Q̌_ε`、`C → x`）
    _ = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x := by
        obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering (r + 1)
        apply numberedColumn_injective hord hσ          -- `def_complex_matrices`
        calc numberedColumn σ (∑ ε : Fin (r + 1) → Fin 2, F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x)
            = binaryWordMatrixSum r (fun ε => numberedColumn σ (F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x)) := by
              rw [numberedColumn_sum, binaryWordMatrixSum_eq_sum]
                                                        -- 運ぶ段（人手の行は無い）: 番号で読み、同じ和の二つの表し方を付け替える
          _ = numberedColumn σ (F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x) :=
              binaryWordMatrixSum_eq_of_eq_zero r ε₀ _ (fun ε h => by rw [hzero ε h]; rfl)
                                                        -- `sum_over_binary_words_with_one_nonzero_term`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`r → M_col`、`ε' → (1,…,1)`、`B_ε → Q̌_εx`）。
                                                        -- 前提は上で示した `Q̌_εx = O`

end Ising2D
