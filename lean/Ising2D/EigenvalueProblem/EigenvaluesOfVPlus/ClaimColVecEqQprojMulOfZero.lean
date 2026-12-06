/-
# 射影分解から一つの射影成分への等式（具体版）

`max_eigenvalue_of_V_plus_simple` と `eigenvalues_of_V_plus` の
両方で使う `x = Q̌_{ε₀}x` の計算を共有する。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace

namespace Ising2D

open Matrix

/-- **`x = Q̌_{ε₀}x` の鎖**（原文 `max_eigenvalue_of_V_plus_simple` (3) と `eigenvalues_of_V_plus` が共有する一般形）（4 行）を、人手と同じく
数ベクトルを 1 列の行列 `x : Matrix (Conf (r + 1)) (Fin 1) ℂ` にして書いた calc。人手の `M_col` が Lean の `r + 1`、
人手の `(1,…,1)` が Lean の語 `ε₀` である（Lean の添字 `finsetOfBinWord ε₀` が `Finset.univ` のもの）。
前提 `hzero` は上で示した `Q̌_εx = O`（`ε ≠ (1,…,1)`）。
`ε ∈ {0,1}^𝓜̌` の上の和（`def_sum_over_binary_words`）は、`Q̌_ε` の和では具体版 `binaryWordMatrixSum_tensorPow r`（`sum_Qproj_step2`）で、
1 列の行列の和では語の上の `Finset.sum` で書く（`def_sum_over_binary_words` の 1 列の行列 `Matrix (Conf M) (Fin 1) ℂ` の場合の具体版が無い）。
二つは `binaryWordMatrixSum_tensorPow_eq_sum` でつなぐ（運ぶ段。人手の行は無い）。同じ理由で、1 列の行列についての
`identity_matrix_is_left_unit_of_mat_mult`・`sum_over_binary_words_distributes_in_left_factor`・`sum_over_binary_words_with_one_nonzero_term` の行は、
mathlib の `Matrix.one_mul`・`Matrix.sum_mul`・`Finset.sum_eq_single` で受ける。 -/
theorem colVec_eq_Qproj_mul_of_zero {r : ℕ} (F : CheckFermiSetup (r + 1)) (ε₀ : Fin (r + 1) → Fin 2)
    (x : Matrix (Conf (r + 1)) (Fin 1) ℂ)
    (hzero : ∀ ε, ε ≠ ε₀ → F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x = 0) :
    x = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x :=
  calc x
      = (1 : TensorPow (r + 1)) * x := (Matrix.one_mul x).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`A → x`）を右辺から左辺へ
    _ = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (CheckFermiSetup.finsetOfBinWord ε)) * x := by
        rw [CheckFermiSetup.sum_Qproj_step2 F]
                                                        -- `check_joint_eigenspace_decomposition` (2) を右辺から左辺へ
    _ = (∑ ε : Fin (r + 1) → Fin 2, F.Qproj (CheckFermiSetup.finsetOfBinWord ε)) * x := by
        rw [CheckFermiSetup.binaryWordMatrixSum_tensorPow_eq_sum]
                                                        -- 運ぶ段（人手の行は無い）: 同じ和の二つの表し方を付け替える
    _ = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x := Matrix.sum_mul _ _ x
                                                        -- `sum_over_binary_words_distributes_in_left_factor`
                                                        -- （`m,n → 2^{M_col}`、`p → 1`、`r → M_col`、`X_ε → Q̌_ε`、`C → x`）
    _ = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x :=
        Finset.sum_eq_single ε₀ (fun ε _ h => hzero ε h) (fun h => absurd (Finset.mem_univ ε₀) h)
                                                        -- `sum_over_binary_words_with_one_nonzero_term`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`r → M_col`、`ε' → (1,…,1)`、`B_ε → Q̌_εx`）。
                                                        -- 前提は上で示した `Q̌_εx = O`

end Ising2D
