/-
# 同時固有空間分解の直和形と `V^{(+)}` の対角化可能性（具体版。本文から参照用ノートへ退避した主張の形式化の記録）

**本文には採用しなかった。** 次の主張は、本文から参照用ノート
`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した
（理由: 本文のどのブロックもこれらを根拠として引かない。後段が使うのは射影の等式
`V̌' Q̌_ε = Q̌_ε V̌' = e^{ǧ(ε)} Q̌_ε`・`V^{(+)} Q̌_ε = Q̌_ε V^{(+)} = Λ̌_ε Q̌_ε` と、`Λ̌_max`・`Λ̌_min` の式だけである）。
- `check_joint_eigenspace_decomposition` の (5)（`ℂ^{2^{M_col}} = ⊕_ε im Q̌_ε`）とその証明の Step 5
  （Step 5 の鎖の具体版は `colVec_eq_sum_Qproj_mul_step5` ほか。もとは `ClaimCheckJointEigenspace.lean` にあった）
- `eigenvalues_of_check_Vprime` の「`V̌'` は対角化可能で、固有値は重複度を込めて `exp(ǧ(ε))` で尽くされ、すべて正の実数」
- `eigenvalues_of_V_plus` の (1) の「`V^{(+)}` は対角化可能」と、
  (2) の「`Λ̌_ε > 0`」「固有値はどれも正の実数 `Λ̌_ε` を `ℂ` へ移した元」

このファイルはその具体版の形式化の記録として残す。(5) は `isInternal_range_Qproj`・`iSup_range_Qproj_eq_top`・`iSupIndep_range_Qproj`（Step 5 の鎖から運ぶ）である。
`V̌'`・`V^{(+)}` の対角化可能性は `exists_eigenBasis_Vprime`・`exists_conj_diagonal_Vprime`・`exists_eigenBasis_VPlus`・`exists_conj_diagonal_VPlus`
で、(5) の直和と (4) の `dim im Q̌_ε = 1` から基底を作る `exists_eigenBasis_of_mul_Qproj`・`exists_conj_diagonal_of_mul_Qproj` に射影の等式を渡す。
必要十分版 `Ising2D/NecSuf/JointEigenspaceDecomposition.lean` の特殊化（それぞれの `*_of_necSuf`）は、導出 `ClaimDirectSumAndDiagonalizationFromNecSuf.lean` に置く。
このファイルはそれを引かない。

半整数運動量では `tr(Q̌_ε) = 1` なので、直和成分はすべて 1 次元であり、
固有ベクトルからなる基底は「各 `ε` にちょうど 1 本」という形になる
（`EigenvalueProblem/EigenvaluesOfVPlus/ClaimCheckJointEigenspace.lean` の `trace_Qproj` 参照）。

`V^{(+)}` の対角化可能性の段落と 1 対 1 の具体版は `exists_eigenBasis_VPlus_of_joint_eigenspaces`（段落の中の
`im Q̌_ε` の元が固有ベクトルであることの鎖は `VPlus_mulVec_of_mem_range`）、
(1) の「固有値はどれもある `(Λ̌_ε)_ℂ` に等しい」は本文に残したので、その具体版
（`checkBigLambda_smul_Qproj_mulVec_of_eigenvalue`・`Qproj_mulVec_eq_zero_of_ne_eigenvalue`・`exists_checkBigLambda_eq_of_eigenvalue`）は
`EigenvalueProblem/EigenvaluesOfVPlus/ClaimEveryEigenvalueOfVPlusIsCheckLambda.lean` に置く。
`Λ̌_ε > 0` は `checkBigLambda_pos`（`exp(ǧ(ε)) > 0` は `CheckFermiSetup.exp_gval_pos`）、
「固有値はどれも正の実数 `Λ̌_ε` を `ℂ` へ移した元」は `eigenvalue_VPlus_eq_positive_real` である。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlus
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimEveryEigenvalueOfVPlusIsCheckLambda
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.TheoremMaxEigenvalueSimple
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
namespace Ising2D

open Matrix
open Module (Basis)

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- **原文 `eigenvalues_of_check_Vprime` 最後**: 固有値はすべて正の実数。
人手の最後の段落「`ǧ(ε) ∈ ℝ` なので `real_exp_positive`（`x → ǧ(ε)`）より `exp(ǧ(ε)) > 0`」と同じく、
`real_exp_positive` の具体版を `x := ǧ(ε)`（`F.gval g T : ℝ`）で引く。 -/
theorem exp_gval_pos (g : CheckIdx M → ℝ) (T : Finset (CheckIdx M)) :
    0 < Real.exp (F.gval g T) := real_exp_positive (F.gval g T)

/-! ## 原文 Step 5（(5) の証明）

人手は数ベクトル `x ∈ ℂ^{2^{M_col}}` を `mat_mult` のとおり `2^{M_col}` 行 1 列の行列として扱う。Lean の 1 列の行列は
`Matrix (Conf M) (Fin 1) ℂ` で、Lean の数ベクトル `Conf M → ℂ` とは別の型である。そこで Step 5 の鎖は 1 列の行列について
人手の行と 1 対 1 の calc で置き（`colVec_eq_sum_Qproj_mul_step5`・`Qproj_mul_colVec_of_ne_step5`・`Qproj_mul_colVec_self_step5`・
`eq_zero_of_sum_over_words_eq_zero_step5`）、(5) の `sum_Qproj_mulVec`・`eq_zero_of_sum_eq_zero`（数ベクトルの型、和は `𝓜̌` の部分集合の上の
`Finset.sum`）へは、数ベクトルを 1 列の行列へ送る mathlib の単射 `Matrix.replicateCol (Fin 1)` と、語から部分集合への全単射
`finsetOfBinWord` で運ぶ。運ぶ段は人手の証明の行ではない。
人手の `M_col` が Lean の `r + 1`、零ベクトル `O_{2^{M_col},1}` は Lean の `0` である。人手の和 `Σ_{ε∈{0,1}^𝓜̌}`（`def_sum_over_binary_words`）は、
正方行列の和では具体版 `binaryWordMatrixSum_tensorPow`（Step 2 の `sum_Qproj_step2`）で、1 列の行列の和では語の上の `Finset.sum` で書く
（`def_sum_over_binary_words` の 1 列の行列 `Matrix (Conf M) (Fin 1) ℂ` の場合の具体版が無いため。二つは `binaryWordMatrixSum_tensorPow_eq_sum` でつなぐ）。
同じ理由で、1 列の行列についての `mat_mult_associative`・`identity_matrix_is_left_unit_of_mat_mult`・`zero_matrix_is_left_zero_of_mat_mult`・
`zero_matrix_is_right_zero_of_mat_mult`・`sum_over_binary_words_distributes_in_left_factor`・`sum_over_binary_words_distributes_in_right_factor`・
`sum_over_binary_words_with_one_nonzero_term` の行は、mathlib の `Matrix.mul_assoc`・`Matrix.one_mul`・`Matrix.zero_mul`・`Matrix.mul_zero`・
`Matrix.sum_mul`・`Matrix.mul_sum`・`Finset.sum_eq_single` で受ける。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- **原文 Step 5** の前半の鎖（3 行）: `x = Ix = (Σ_ε Q̌_ε)x = Σ_ε Q̌_εx`。人手の `M_col` が Lean の `r + 1`、
人手の `x` が 1 列の行列 `x : Matrix (Conf (r + 1)) (Fin 1) ℂ` である。 -/
theorem colVec_eq_sum_Qproj_mul_step5 {r : ℕ} (F : CheckFermiSetup (r + 1))
    (x : Matrix (Conf (r + 1)) (Fin 1) ℂ) :
    x = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε) * x :=
  calc x
      = (1 : TensorPow (r + 1)) * x := (Matrix.one_mul x).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`A → x`）を右辺から左辺へ
    _ = (∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε)) * x := by
        rw [← binaryWordMatrixSum_tensorPow_eq_sum, sum_Qproj_step2 F]
                                                        -- Step 2 で示した (2) を右辺から左辺へ
    _ = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε) * x := Matrix.sum_mul _ _ x
                                                        -- `sum_over_binary_words_distributes_in_left_factor`
                                                        -- （`m,n → 2^{M_col}`、`p → 1`、`r → M_col`、`X_ε → Q̌_ε`、`C → x`）

/-- **原文 Step 5** の `ε ≠ ε'` の鎖（4 行）: `Q̌_{ε'}y_ε = Q̌_{ε'}(Q̌_εx_ε) = (Q̌_{ε'}Q̌_ε)x_ε = O x_ε = O`。
`x_ε` の取り方 `y_ε = Q̌_εx_ε` を仮定 `hy` で受ける。 -/
theorem Qproj_mul_colVec_of_ne_step5 {r : ℕ} (F : CheckFermiSetup (r + 1)) {ε ε' : Fin (r + 1) → Fin 2}
    (h : ε ≠ ε') (y x : Matrix (Conf (r + 1)) (Fin 1) ℂ) (hy : y = F.Qproj (finsetOfBinWord ε) * x) :
    F.Qproj (finsetOfBinWord ε') * y = 0 :=
  calc F.Qproj (finsetOfBinWord ε') * y
      = F.Qproj (finsetOfBinWord ε') * (F.Qproj (finsetOfBinWord ε) * x) := by rw [hy]
                                                        -- `x_ε` の取り方
    _ = (F.Qproj (finsetOfBinWord ε') * F.Qproj (finsetOfBinWord ε)) * x := (Matrix.mul_assoc _ _ _).symm
                                                        -- `mat_mult_associative`（`m,n,p → 2^{M_col}`、`q → 1`、
                                                        -- `A → Q̌_{ε'}`、`B → Q̌_ε`、`C → x_ε`）を右辺から左辺へ
    _ = (0 : TensorPow (r + 1)) * x := by
        rw [F.Qproj_mul_Qproj_of_ne (fun hT => h (finsetOfBinWord_bijective.1 hT).symm)]
                                                        -- Step 1 で示した (1) の `Q̌_εQ̌_{ε'} = 0`（`ε → ε'`、`ε' → ε`）。
                                                        -- `ε ≠ ε'` を `finsetOfBinWord`（単射）で Lean の添字 `T ≠ T'` へ移すのは運ぶ段
    _ = 0 := Matrix.zero_mul x                          -- `zero_matrix_is_left_zero_of_mat_mult`（`m,n → 2^{M_col}`、`p → 1`、`B → x_ε`）

/-- **原文 Step 5** の `Q̌_{ε'}y_{ε'}` の鎖（4 行）: `Q̌_{ε'}y_{ε'} = Q̌_{ε'}(Q̌_{ε'}x_{ε'}) = (Q̌_{ε'}Q̌_{ε'})x_{ε'} = Q̌_{ε'}x_{ε'} = y_{ε'}`。 -/
theorem Qproj_mul_colVec_self_step5 {r : ℕ} (F : CheckFermiSetup (r + 1)) (ε' : Fin (r + 1) → Fin 2)
    (y x : Matrix (Conf (r + 1)) (Fin 1) ℂ) (hy : y = F.Qproj (finsetOfBinWord ε') * x) :
    F.Qproj (finsetOfBinWord ε') * y = y :=
  calc F.Qproj (finsetOfBinWord ε') * y
      = F.Qproj (finsetOfBinWord ε') * (F.Qproj (finsetOfBinWord ε') * x) := by rw [hy]
                                                        -- `x_{ε'}` の取り方
    _ = (F.Qproj (finsetOfBinWord ε') * F.Qproj (finsetOfBinWord ε')) * x := (Matrix.mul_assoc _ _ _).symm
                                                        -- `mat_mult_associative`（`m,n,p → 2^{M_col}`、`q → 1`、
                                                        -- `A,B → Q̌_{ε'}`、`C → x_{ε'}`）を右辺から左辺へ
    _ = F.Qproj (finsetOfBinWord ε') * x := by rw [Qproj_mul_self_step1 F]
                                                        -- Step 1 の `ε = ε'` の鎖で示した `Q̌_εQ̌_ε = Q̌_ε`（`ε → ε'`）
    _ = y := hy.symm                                    -- `x_{ε'}` の取り方

/-- **原文 Step 5** の直和の鎖（5 行）: `y_ε ∈ im Q̌_ε`（`trace_of_idempotent` の `im` の定義により `y_ε = Q̌_εx_ε` となる `x_ε` を取る）、
`Σ_ε y_ε = O` なら、各 `ε'` について
`y_{ε'} = Q̌_{ε'}y_{ε'} = Σ_ε Q̌_{ε'}y_ε = Q̌_{ε'}(Σ_ε y_ε) = Q̌_{ε'}O = O`。 -/
theorem eq_zero_of_sum_over_words_eq_zero_step5 {r : ℕ} (F : CheckFermiSetup (r + 1))
    (y : (Fin (r + 1) → Fin 2) → Matrix (Conf (r + 1)) (Fin 1) ℂ)
    (hy : ∀ ε, ∃ x : Matrix (Conf (r + 1)) (Fin 1) ℂ, y ε = F.Qproj (finsetOfBinWord ε) * x)
    (hsum : ∑ ε : Fin (r + 1) → Fin 2, y ε = 0) (ε' : Fin (r + 1) → Fin 2) : y ε' = 0 := by
  choose x hx using hy                                  -- `im` の定義により `x_ε` を取る
  calc y ε'
      = F.Qproj (finsetOfBinWord ε') * y ε' := (Qproj_mul_colVec_self_step5 F ε' (y ε') (x ε') (hx ε')).symm
                                                        -- `Q̌_{ε'}y_{ε'}` の鎖を右辺から左辺へ
    _ = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε') * y ε :=
        (Finset.sum_eq_single ε' (fun ε _ h => Qproj_mul_colVec_of_ne_step5 F h (y ε) (x ε) (hx ε))
          (fun h => absurd (Finset.mem_univ ε') h)).symm
                                                        -- `sum_over_binary_words_with_one_nonzero_term`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`r → M_col`、`B_ε → Q̌_{ε'}y_ε`）を右辺から左辺へ。
                                                        -- 前提は `ε ≠ ε'` の `Q̌_{ε'}y_ε` の鎖
    _ = F.Qproj (finsetOfBinWord ε') * ∑ ε : Fin (r + 1) → Fin 2, y ε := (Matrix.mul_sum _ _ _).symm
                                                        -- `sum_over_binary_words_distributes_in_right_factor`
                                                        -- （`m,n → 2^{M_col}`、`p → 1`、`r → M_col`、`C → Q̌_{ε'}`、`X_ε → y_ε`）を右辺から左辺へ
    _ = F.Qproj (finsetOfBinWord ε') * (0 : Matrix (Conf (r + 1)) (Fin 1) ℂ) := by rw [hsum]
                                                        -- `Σ_ε y_ε = O_{2^{M_col},1}`
    _ = 0 := Matrix.mul_zero _                          -- `zero_matrix_is_right_zero_of_mat_mult`（`m,n → 2^{M_col}`、`p → 1`、`A → Q̌_{ε'}`）

/-! ## 原文 (5): `ℂ^{2^M}` の直和分解

人手の範囲 `M_col ≥ 2`（`M = r + 1` に含まれる）では Step 5 の鎖から運ぶ。`M = 0` は人手の範囲外で、mathlib の
`Matrix.sum_mulVec`・`Matrix.one_mulVec`・`Matrix.mulVec_sum`・`Matrix.mulVec_zero` で閉じる。 -/

/-- 数ベクトルの族の `Finset.sum` を 1 列の行列へ送ると、1 列の行列の `Finset.sum` になる（運ぶ段。人手の行ではない）。 -/
theorem replicateCol_finset_sum {ι : Type*} (s : Finset ι) (v : ι → Conf M → ℂ) :
    Matrix.replicateCol (Fin 1) (∑ i ∈ s, v i) = ∑ i ∈ s, Matrix.replicateCol (Fin 1) (v i) := by
  ext a b
  simp [Matrix.sum_apply]

/-- **原文 (5) 前半**: 任意の `x` は `x = ∑_ε Q̌_ε x` と書ける（和が全体を張る）。
`M = r + 1` では、1 列の行列へ送って Step 5 の前半の鎖 `colVec_eq_sum_Qproj_mul_step5` から示す。 -/
theorem sum_Qproj_mulVec (x : Conf M → ℂ) :
    ∑ T : Finset (CheckIdx M), (F.Qproj T).mulVec x = x := by
  match M, F with
  | 0, F => rw [← Matrix.sum_mulVec, F.sum_Qproj, Matrix.one_mulVec]
  | r + 1, F =>
    apply Matrix.replicateCol_injective (ι := Fin 1)
    calc Matrix.replicateCol (Fin 1) (∑ T : Finset (CheckIdx (r + 1)), (F.Qproj T).mulVec x)
        = ∑ T : Finset (CheckIdx (r + 1)), F.Qproj T * Matrix.replicateCol (Fin 1) x := by
          rw [replicateCol_finset_sum]
          exact Finset.sum_congr rfl (fun T _ => Matrix.replicateCol_mulVec _ _)
                                                        -- 1 列の行列へ送る（運ぶ段）
      _ = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (finsetOfBinWord ε) * Matrix.replicateCol (Fin 1) x :=
          (Fintype.sum_bijective finsetOfBinWord finsetOfBinWord_bijective _ _ (fun _ => rfl)).symm
                                                        -- 語から部分集合への全単射で添字を付け替える（運ぶ段）
      _ = Matrix.replicateCol (Fin 1) x := (colVec_eq_sum_Qproj_mul_step5 F _).symm
                                                        -- Step 5 の前半の鎖を右辺から左辺へ

/-- **原文 (5) 後半**: `y_ε ∈ im Q̌_ε` かつ `∑_ε y_ε = 0` なら各 `y_ε = 0`（直和性）。
`M = r + 1` では、1 列の行列へ送って Step 5 の直和の鎖 `eq_zero_of_sum_over_words_eq_zero_step5` から示す。 -/
theorem eq_zero_of_sum_eq_zero (y : Finset (CheckIdx M) → Conf M → ℂ)
    (hy : ∀ T, ∃ x, y T = (F.Qproj T).mulVec x)
    (hsum : ∑ T : Finset (CheckIdx M), y T = 0) (T₀ : Finset (CheckIdx M)) : y T₀ = 0 := by
  classical
  match M, F, y, hy, hsum, T₀ with
  | 0, F, y, hy, hsum, T₀ =>
    have hfix : ∀ T, (F.Qproj T₀).mulVec (y T) = if T = T₀ then y T else 0 := by
      intro T
      obtain ⟨x, hx⟩ := hy T
      by_cases hT : T = T₀
      · subst hT
        rw [if_pos rfl, hx, Matrix.mulVec_mulVec, F.Qproj_mul_self]
      · rw [if_neg hT, hx, Matrix.mulVec_mulVec,
          F.Qproj_mul_Qproj_of_ne (Ne.symm hT), Matrix.zero_mulVec]
    have hkey : (F.Qproj T₀).mulVec (∑ T : Finset (CheckIdx 0), y T) = y T₀ := by
      rw [Matrix.mulVec_sum, Finset.sum_congr rfl (fun T _ => hfix T)]
      simp
    rw [hsum, Matrix.mulVec_zero] at hkey
    exact hkey.symm
  | r + 1, F, y, hy, hsum, T₀ =>
    obtain ⟨ε', rfl⟩ := finsetOfBinWord_bijective.2 T₀
    have hY : ∀ ε, ∃ X : Matrix (Conf (r + 1)) (Fin 1) ℂ,
        Matrix.replicateCol (Fin 1) (y (finsetOfBinWord ε)) = F.Qproj (finsetOfBinWord ε) * X := by
      intro ε
      obtain ⟨x, hx⟩ := hy (finsetOfBinWord ε)
      exact ⟨Matrix.replicateCol (Fin 1) x, by rw [hx, Matrix.replicateCol_mulVec]⟩
                                                        -- 1 列の行列へ送る（運ぶ段）
    have hsumY : ∑ ε : Fin (r + 1) → Fin 2, Matrix.replicateCol (Fin 1) (y (finsetOfBinWord ε)) = 0 :=
      calc ∑ ε : Fin (r + 1) → Fin 2, Matrix.replicateCol (Fin 1) (y (finsetOfBinWord ε))
          = ∑ T : Finset (CheckIdx (r + 1)), Matrix.replicateCol (Fin 1) (y T) :=
            Fintype.sum_bijective finsetOfBinWord finsetOfBinWord_bijective _ _ (fun _ => rfl)
                                                        -- 語から部分集合への全単射で添字を付け替える（運ぶ段）
        _ = Matrix.replicateCol (Fin 1) (∑ T : Finset (CheckIdx (r + 1)), y T) :=
            (replicateCol_finset_sum _ _).symm          -- 1 列の行列へ送る（運ぶ段）
        _ = 0 := by rw [hsum, Matrix.replicateCol_zero]
    exact (Matrix.replicateCol_eq_zero (ι := Fin 1) _).1
      (eq_zero_of_sum_over_words_eq_zero_step5 F _ hY hsumY ε')
                                                        -- Step 5 の直和の鎖

/-- **原文 `check_joint_eigenspace_decomposition` (5) 後半（直和性）**（具体版）を `Submodule` の言葉で述べた版:
`im Q̌_ε` たちは独立である。(5) 後半 `eq_zero_of_sum_eq_zero` から運ぶ（運ぶ段は人手の行ではない）。 -/
theorem iSupIndep_range_Qproj :
    iSupIndep fun T : Finset (CheckIdx M) =>
      LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) := by
  classical
  rw [iSupIndep_iff_finsetSum_eq_zero_imp_eq_zero]
  intro s v hv hv0 T hT
  have hy : ∀ T', ∃ x, (if T' ∈ s then v T' else 0) = (F.Qproj T').mulVec x := by
    intro T'
    by_cases h : T' ∈ s
    · obtain ⟨x, hx⟩ := hv T' h
      exact ⟨x, by rw [if_pos h, ← hx, Matrix.toLinAlgEquiv'_apply]⟩
    · exact ⟨0, by rw [if_neg h, Matrix.mulVec_zero]⟩
  have hsum : ∑ T' : Finset (CheckIdx M), (if T' ∈ s then v T' else 0) = 0 := by
    rw [Finset.sum_ite_mem, Finset.univ_inter, hv0]
  have h := F.eq_zero_of_sum_eq_zero _ hy hsum T
  rwa [if_pos hT] at h

/-- **原文 `check_joint_eigenspace_decomposition` (5) 前半（張ること）**（具体版）を `Submodule` の言葉で述べた版:
`im Q̌_ε` たちが全体を張る。(5) 前半 `sum_Qproj_mulVec` から運ぶ（運ぶ段は人手の行ではない）。 -/
theorem iSup_range_Qproj_eq_top :
    (⨆ T : Finset (CheckIdx M), LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) = ⊤ := by
  refine top_unique fun x _ => ?_
  rw [← F.sum_Qproj_mulVec x]
  exact Submodule.sum_mem _ fun T _ =>
    Submodule.mem_iSup_of_mem T ⟨x, by rw [Matrix.toLinAlgEquiv'_apply]⟩

/-- **原文 `check_joint_eigenspace_decomposition` (5)**（具体版）: `ℂ^{2^M} = ⊕_ε im Q̌_ε`（`Submodule` の族としての内部直和）。
人手は直和を本文で定めずに使っており、Lean はそれを mathlib の `DirectSum.IsInternal` で読む。張ること（`⨆ = ⊤`）は
`iSup_range_Qproj_eq_top`、直和性（`iSupIndep`）は `iSupIndep_range_Qproj` から運ぶ。 -/
theorem isInternal_range_Qproj :
    DirectSum.IsInternal fun T : Finset (CheckIdx M) =>
      LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) :=
  DirectSum.isInternal_submodule_of_iSupIndep_of_iSup_eq_top F.iSupIndep_range_Qproj F.iSup_range_Qproj_eq_top

/-! ## `V̌'` の対角化可能性（原文 `eigenvalues_of_check_Vprime`） -/

/-- 射影の等式 `A Q̌_ε = c_ε Q̌_ε` を満たす `A` について、(5) の直和 `isInternal_range_Qproj` の各成分 `im Q̌_ε` に
(4) の `dim im Q̌_ε = 1`（`finrank_range_Qproj`）から 1 本の基底を取り、それらを合わせた基底（`DirectSum.IsInternal.collectedBasis`）を
作る（`exists_eigenBasis_VPlus_of_joint_eigenspaces` と同じ手順）。`im Q̌_ε` の元 `y = Q̌_ε x` は `Ay = (AQ̌_ε)x = c_ε Q̌_ε x = c_ε y`
で固有ベクトルなので、その基底での表現行列は対角行列である。添字は次元の一致で `Conf M` へ付け替える。
人手は直和・基底・表現行列を本文で定めずに使っており、Lean はそれを mathlib の `DirectSum.IsInternal`・`Basis`・`LinearMap.toMatrix` で読む。 -/
theorem exists_eigenBasis_of_mul_Qproj (A : TensorPow M) (c : Finset (CheckIdx M) → ℂ)
    (hA : ∀ T, A * F.Qproj T = c T • F.Qproj T) :
    ∃ (b : Basis (Conf M) ℂ (Conf M → ℂ)) (lam : Conf M → ℂ),
      (∀ a, ∃ T : Finset (CheckIdx M), lam a = c T) ∧
      (∀ a, A.mulVec (b a) = lam a • b a) ∧
      LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' A) = Matrix.diagonal lam := by
  classical
  -- (4) の `dim_ℂ im Q̌_ε = 1`（`finrank_range_Qproj` は `ℂ` の元としての等式なので、自然数へ戻す）
  have hfin : ∀ T : Finset (CheckIdx M),
      Module.finrank ℂ (LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) = 1 := fun T => by
    have h := F.finrank_range_Qproj T
    exact_mod_cast h
  -- 各 `im Q̌_ε` の 1 本の基底
  let bT : ∀ T : Finset (CheckIdx M),
      Basis Unit ℂ (LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) :=
    fun T => Module.basisUnique Unit (hfin T)
  -- `im Q̌_ε` の元は固有値 `c_ε` の固有ベクトル: `A(Q̌_ε x) = (AQ̌_ε)x = (c_ε Q̌_ε)x = c_ε(Q̌_ε x)`
  have heig : ∀ (T : Finset (CheckIdx M)) (y : Conf M → ℂ),
      y ∈ LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) → A.mulVec y = c T • y := by
    rintro T _ ⟨x, rfl⟩
    rw [Matrix.toLinAlgEquiv'_apply, ← mat_mult_associative_mulVec_tensorPow, hA T, smul_mulVec_tensorPow]
  -- (5) の直和から、それらを合わせた `ℂ^{2^M}` の基底
  let B := F.isInternal_range_Qproj.collectedBasis bT
  have hB : ∀ i, A.mulVec (B i) = c i.1 • B i := fun i =>
    heig i.1 _ (by rw [DirectSum.IsInternal.collectedBasis_coe]; exact (bT i.1 i.2).2)
  let e := B.indexEquiv (Pi.basisFun ℂ (Conf M))
  refine ⟨B.reindex e, fun a => c (e.symm a).1, fun a => ⟨(e.symm a).1, rfl⟩, fun a => ?_, ?_⟩
  · rw [Basis.reindex_apply]
    exact hB _
  · ext a b
    rw [LinearMap.toMatrix_apply, Basis.reindex_apply, Matrix.toLinAlgEquiv'_apply, hB (e.symm b), map_smul,
      Finsupp.smul_apply, Basis.repr_reindex_apply, Basis.repr_self, Matrix.diagonal_apply]
    by_cases hab : a = b
    · subst hab; simp
    · have hne : e.symm b ≠ e.symm a := fun hc => hab (e.symm.injective hc).symm
      simp [hab]

/-- 相似変換で対角化できる形: `exists_eigenBasis_of_mul_Qproj` の基底 `b` と標準基底の間の基底の変換行列を `P`・`P'` に取る。 -/
theorem exists_conj_diagonal_of_mul_Qproj (A : TensorPow M) (c : Finset (CheckIdx M) → ℂ)
    (hA : ∀ T, A * F.Qproj T = c T • F.Qproj T) :
    ∃ (P P' : TensorPow M) (lam : Conf M → ℂ),
      P * P' = 1 ∧ P' * P = 1 ∧ P' * A * P = Matrix.diagonal lam := by
  classical
  obtain ⟨b, lam, _, _, hdiag⟩ := F.exists_eigenBasis_of_mul_Qproj A c hA
  refine ⟨(Pi.basisFun ℂ (Conf M)).toMatrix b, b.toMatrix (Pi.basisFun ℂ (Conf M)), lam,
    Basis.toMatrix_mul_toMatrix_flip _ _, Basis.toMatrix_mul_toMatrix_flip _ _, ?_⟩
  have hAe : LinearMap.toMatrix (Pi.basisFun ℂ (Conf M)) (Pi.basisFun ℂ (Conf M))
      (Matrix.toLinAlgEquiv' A) = A := by
    ext i j
    simp [Matrix.toLinAlgEquiv'_apply, Matrix.mulVec_single]
  calc b.toMatrix (Pi.basisFun ℂ (Conf M)) * A * (Pi.basisFun ℂ (Conf M)).toMatrix b
      = b.toMatrix (Pi.basisFun ℂ (Conf M))
          * LinearMap.toMatrix (Pi.basisFun ℂ (Conf M)) (Pi.basisFun ℂ (Conf M)) (Matrix.toLinAlgEquiv' A)
          * (Pi.basisFun ℂ (Conf M)).toMatrix b := by rw [hAe]
    _ = LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' A) :=
        _root_.basis_toMatrix_mul_linearMap_toMatrix_mul_basis_toMatrix
          (b := b) (b' := Pi.basisFun ℂ (Conf M)) (c := b) (c' := Pi.basisFun ℂ (Conf M)) _
    _ = Matrix.diagonal lam := hdiag

/-- **原文 `eigenvalues_of_check_Vprime` の「`V̌'` は対角化可能」**（具体版）:
`V̌'` の固有ベクトルからなる `ℂ^{2^M}` の基底が存在し、固有値は `exp(ǧ(ε))`、表現行列は対角行列である。
射影の等式 `V̌' Q̌_ε = e^{ǧ(ε)} Q̌_ε`（`Vprime_mul_Qproj`）を `exists_eigenBasis_of_mul_Qproj` に渡す。 -/
theorem exists_eigenBasis_Vprime (g : CheckIdx M → ℝ) :
    ∃ (b : Basis (Conf M) ℂ (Conf M → ℂ)) (lam : Conf M → ℂ),
      (∀ a, ∃ T : Finset (CheckIdx M), lam a = ((Real.exp (F.gval g T) : ℝ) : ℂ)) ∧
      (∀ a, (F.Vprime g).mulVec (b a) = lam a • b a) ∧
      LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' (F.Vprime g)) = Matrix.diagonal lam :=
  F.exists_eigenBasis_of_mul_Qproj (F.Vprime g) _ (F.Vprime_mul_Qproj g)

/-- **原文 `eigenvalues_of_check_Vprime` の「相似変換で対角化できる」形**（具体版）。 -/
theorem exists_conj_diagonal_Vprime (g : CheckIdx M → ℝ) :
    ∃ (P P' : TensorPow M) (lam : Conf M → ℂ),
      P * P' = 1 ∧ P' * P = 1 ∧ P' * F.Vprime g * P = Matrix.diagonal lam :=
  F.exists_conj_diagonal_of_mul_Qproj (F.Vprime g) _ (F.Vprime_mul_Qproj g)

end CheckFermiSetup

/-! ## `V^{(+)}` の対角化可能性（原文 `eigenvalues_of_V_plus`） -/

section EigenVPlus

variable {M : ℕ}

/-- **原文 `eigenvalues_of_V_plus` (1) の対角化可能性の段落の後の鎖**: `im Q̌_ε` の元は固有値 `Λ̌_ε` の固有ベクトル。
`y = Q̌_ε x` について、人手の 5 行 `V^{(+)}y = V^{(+)}(Q̌_εy) = (V^{(+)}Q̌_ε)y = ((Λ̌_ε)_ℂ Q̌_ε)y = (Λ̌_ε)_ℂ(Q̌_εy) = (Λ̌_ε)_ℂ y`
と 1 対 1 の calc。`Q̌_εy = y` は同じ段落の前の 8 行の鎖で、`eigenvalues_of_check_Vprime` Step 4 の同じ 8 行の具体版
`CheckFermiSetup.Qproj_mulVec_Qproj_mulVec` が受け持つ（範囲もそれに合わせて `M_col = r + 1` とする）。 -/
theorem VPlus_mulVec_of_mem_range {r : ℕ} (F : CheckFermiSetup (r + 1)) (g : CheckIdx (r + 1) → ℝ)
    {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus (r + 1) s2 K1 K2star = c • F.Vprime g) (T : Finset (CheckIdx (r + 1)))
    (x : Conf (r + 1) → ℂ) :
    (VPlus (r + 1) s2 K1 K2star).mulVec ((F.Qproj T).mulVec x)
      = ((checkBigLambda F g s2 T : ℝ) : ℂ) • ((F.Qproj T).mulVec x) := by
  set y := (F.Qproj T).mulVec x
  have hQy : (F.Qproj T).mulVec y = y := CheckFermiSetup.Qproj_mulVec_Qproj_mulVec F T x
                                                        -- 前の 8 行の鎖 `Q̌_εy = y`
  calc (VPlus (r + 1) s2 K1 K2star).mulVec y
      = (VPlus (r + 1) s2 K1 K2star).mulVec ((F.Qproj T).mulVec y) := by rw [hQy]
                                                        -- 上の等式 `Q̌_εy = y` を右辺から左辺へ
    _ = (VPlus (r + 1) s2 K1 K2star * F.Qproj T).mulVec y := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`（`m,n,p → 2^{M_col}`、`q → 1`、`A → V^{(+)}`、`B → Q̌_ε`、`C → y`）
                                                        -- を右辺から左辺へ。Lean の数ベクトルは 1 列の行列ではなく `Conf M → ℂ` なので、
                                                        -- 具体版 `mat_mult_associative_mulVec_tensorPow`（`Qproj_mulVec_Qproj_mulVec` の 1 行目と同じ）
    _ = (((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T).mulVec y := by
          rw [VPlus_mul_Qproj F g hK1 hK2 hs2 hVeq T]  -- (1) の第一の鎖
    _ = ((checkBigLambda F g s2 T : ℝ) : ℂ) • (F.Qproj T).mulVec y := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`m,n → 2^{M_col}`、`p → 1`、
                                                        -- `a → (Λ̌_ε)_ℂ`、`A → Q̌_ε`、`B → y`）
    _ = ((checkBigLambda F g s2 T : ℝ) : ℂ) • y := by rw [hQy]
                                                        -- 上の等式 `Q̌_εy = y`

/-- **原文 `eigenvalues_of_V_plus` (2) の正値性**: `Λ̌_ε > 0`。

人手の (2) の前置きの 2 つの不等号と 5 行の鎖と 1 対 1 である。前置きの `a > 0`（所属は `def_second_transfer_matrix_prefactor`）は
`hapos`、`exp(ǧ(ε)) > 0`（`real_exp_positive`（`x → ǧ(ε)`））は `eigenvalues_of_check_Vprime` 最後の具体版 `exp_gval_pos` を引く `hexp` である。
`hapos` は `constant_c_value_even_sector` の準備の `a ∈ ℝ_{>0}` と同じく、Lean の `a` が `(2s_2)^{M/2}`（`Real.rpow`）なので
`Real.rpow_pos_of_pos` で作る（Lean の `s2` は `K_2` から独立な正の引数で、`2s_2 > 0` は `hs2` から出る）。
鎖の 1・3・4 行目（`Λ̌_ε` の定義、`ǧ(ε)` の定義、`a` の置き方）は `checkBigLambda` の定義の展開 `rfl` の 1 段が受け持つ。
2 行目（`s_2 = sinh 2K_2`）に当たる段は `s2` が引数なので無い（`VPlus_mul_Qproj` の 8 行目と同じ）。5 行目は `real_product_of_positives_is_positive` である。 -/
theorem checkBigLambda_pos (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) {s2 : ℝ} (hs2 : 0 < s2)
    (T : Finset (CheckIdx M)) : 0 < checkBigLambda F g s2 T := by
  have hapos : 0 < (2 * s2) ^ ((M : ℝ) / 2) := Real.rpow_pos_of_pos (by linarith) _
                                                        -- 前置き: `a > 0`（所属は `def_second_transfer_matrix_prefactor`）
  have hexp : 0 < Real.exp (F.gval g T) := F.exp_gval_pos g T
                                                        -- 前置き: `real_exp_positive`（`x → ǧ(ε)`）
  calc checkBigLambda F g s2 T
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (F.gval g T) := rfl
                                                        -- 1・3・4 行目（`Λ̌_ε`・`ǧ(ε)` の定義、`a` の置き方）
    _ > 0 := real_product_of_positives_is_positive _ _ hapos hexp  -- `real_product_of_positives_is_positive`（`a → a`、`b → exp(ǧ(ε))`）

/-- **原文 `eigenvalues_of_V_plus` (1) の対角化可能性の段落（具体版）**: 人手の主張文のとおり、各 `ε` について
`im Q̌_ε` の 0 でない元 `v ε` を**どう取っても**、`v` は `V^{(+)}` の固有ベクトルからなる `ℂ^{2^{M_col}}` の基底であり
（`b ε = v ε` を満たす `Basis` がある）、`v ε` は `(Λ̌_ε)_ℂ` に属する。
人手の段落と 1 対 1 に、`check_joint_eigenspace_decomposition` (5) の直和 `isInternal_range_Qproj` の各成分 `im Q̌_ε` に、
(4) の `dim im Q̌_ε = 1`（`finrank_range_Qproj`）から `v ε` 1 本の基底（mathlib の `FiniteDimensional.basisSingleton`。1 次元の空間では
0 でない元 1 本が基底）を取り、それらを合わせた基底（`DirectSum.IsInternal.collectedBasis`。添字は `Σ ε, Unit` で、
`Equiv.sigmaPUnit` で `ε` の集合へ付け替える）を作る。固有ベクトルであることは段落の後の鎖 `VPlus_mulVec_of_mem_range`。
添字が `ε` の集合 `Finset (CheckIdx M)`（`{0,1}^𝓜̌` を `ε(μ) = 1` の `μ` の集合で表した Lean の型）そのものなので、
「各 `ε` が 1 本ずつ」はこの添字の付け方で、「`2^{M_col}` 本」は `card_eps_index` である。
人手の段落は直和と基底の言葉を本文で定めずに使っており、Lean はそれを mathlib の `DirectSum.IsInternal`・`Basis` で読む。 -/
theorem exists_eigenBasis_VPlus_of_joint_eigenspaces {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus (r + 1) s2 K1 K2star = c • F.Vprime g)
    (v : Finset (CheckIdx (r + 1)) → Conf (r + 1) → ℂ)
    (hvmem : ∀ T, v T ∈ LinearMap.range (Matrix.toLin' (F.Qproj T))) (hv0 : ∀ T, v T ≠ 0) :
    (∃ b : Basis (Finset (CheckIdx (r + 1))) ℂ (Conf (r + 1) → ℂ), ∀ T, b T = v T) ∧
      ∀ T, (VPlus (r + 1) s2 K1 K2star).mulVec (v T) = ((checkBigLambda F g s2 T : ℝ) : ℂ) • v T := by
  -- (4) の `dim_ℂ im Q̌_ε = 1`（`finrank_range_Qproj` は `ℂ` の元としての等式なので、自然数へ戻す）
  have hfin : ∀ T : Finset (CheckIdx (r + 1)),
      Module.finrank ℂ (LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) = 1 := fun T => by
    have h := F.finrank_range_Qproj T
    exact_mod_cast h
  -- 各 `im Q̌_ε` の、`v ε` 1 本の基底（1 次元なので 1 本）
  let w : ∀ T : Finset (CheckIdx (r + 1)), LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T)) :=
    fun T => ⟨v T, hvmem T⟩
  have hw0 : ∀ T, w T ≠ 0 := fun T h => hv0 T (congrArg Subtype.val h)
  let bT : ∀ T : Finset (CheckIdx (r + 1)),
      Basis Unit ℂ (LinearMap.range (Matrix.toLinAlgEquiv' (F.Qproj T))) :=
    fun T => FiniteDimensional.basisSingleton Unit (hfin T) (w T) (hw0 T)
  refine ⟨?_, fun T => ?_⟩
  · -- (5) の直和から、それらを合わせた `ℂ^{2^{M_col}}` の基底
    refine ⟨(F.isInternal_range_Qproj.collectedBasis bT).reindex (Equiv.sigmaPUnit _), fun T => ?_⟩
    simp [Basis.reindex_apply, Equiv.sigmaPUnit, DirectSum.IsInternal.collectedBasis_coe, bT, w]
  · -- 段落の後の鎖: `y = Q̌_ε x` と書いて `VPlus_mulVec_of_mem_range`
    obtain ⟨x, hx⟩ := hvmem T
    rw [← hx, Matrix.toLin'_apply]
    exact VPlus_mulVec_of_mem_range F g hK1 hK2 hs2 hVeq T x

/-- **原文 `eigenvalues_of_V_plus` (2) の最初の段落の結び**: `V^{(+)}` の固有値はどれも、正の実数 `Λ̌_ε` を
`inclusion_rr_to_cc` で `ℂ` へ移した `(Λ̌_ε)_ℂ` である。人手と同じく、(1) の「固有値はどれもある `(Λ̌_ε)_ℂ` に等しい」
（`exists_checkBigLambda_eq_of_eigenvalue`）と上の `checkBigLambda_pos` を合わせる。 -/
theorem eigenvalue_VPlus_eq_positive_real {r : ℕ} (F : CheckFermiSetup (r + 1))
    (g : CheckIdx (r + 1) → ℝ) {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus (r + 1) s2 K1 K2star = c • F.Vprime g)
    {lam : ℂ} {x : Conf (r + 1) → ℂ} (hx0 : x ≠ 0)
    (hx : (VPlus (r + 1) s2 K1 K2star).mulVec x = lam • x) :
    ∃ T : Finset (CheckIdx (r + 1)),
      0 < checkBigLambda F g s2 T ∧ ((checkBigLambda F g s2 T : ℝ) : ℂ) = lam := by
  obtain ⟨T, hT⟩ := exists_checkBigLambda_eq_of_eigenvalue F g hK1 hK2 hs2 hVeq hx0 hx
                                                        -- (1): 固有値はどれもある `(Λ̌_ε)_ℂ` に等しい
  exact ⟨T, checkBigLambda_pos F g hs2 T, hT⟩          -- 上の正値性（`ε → T`）

/-- 人手 (1) の「総個数 `2^{M_col}`」: 基底の添字（`ε` の集合）の個数。 -/
theorem card_eps_index (r : ℕ) : Fintype.card (Finset (CheckIdx (r + 1))) = 2 ^ (r + 1) := by
  rw [Fintype.card_finset, CheckIdx.card]


/-- **原文 `eigenvalues_of_V_plus` の「`V^{(+)}` は対角化可能」**（具体版）:
`V^{(+)}` の固有ベクトルからなる基底が存在し、固有値は `Λ̌_ε`、表現行列は対角行列である。
射影の等式 `V^{(+)} Q̌_ε = Λ̌_ε Q̌_ε`（`VPlus_mul_Qproj`）を `exists_eigenBasis_of_mul_Qproj` に渡す
（人手の段落と 1 対 1 の形は `exists_eigenBasis_VPlus_of_joint_eigenspaces`）。 -/
theorem exists_eigenBasis_VPlus (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus M s2 K1 K2star = c • F.Vprime g) :
    ∃ (b : Basis (Conf M) ℂ (Conf M → ℂ)) (lam : Conf M → ℂ),
      (∀ a, ∃ T : Finset (CheckIdx M), lam a = ((checkBigLambda F g s2 T : ℝ) : ℂ)) ∧
      (∀ a, (VPlus M s2 K1 K2star).mulVec (b a) = lam a • b a) ∧
      LinearMap.toMatrix b b (Matrix.toLinAlgEquiv' (VPlus M s2 K1 K2star))
        = Matrix.diagonal lam :=
  F.exists_eigenBasis_of_mul_Qproj (VPlus M s2 K1 K2star) _ (VPlus_mul_Qproj F g hK1 hK2 hs2 hVeq)

/-- **原文 `eigenvalues_of_V_plus` の「相似変換で対角化できる」形**（具体版）。 -/
theorem exists_conj_diagonal_VPlus (F : CheckFermiSetup M) (g : CheckIdx M → ℝ)
    {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus M s2 K1 K2star = c • F.Vprime g) :
    ∃ (P P' : TensorPow M) (lam : Conf M → ℂ),
      P * P' = 1 ∧ P' * P = 1 ∧
        P' * VPlus M s2 K1 K2star * P = Matrix.diagonal lam :=
  F.exists_conj_diagonal_of_mul_Qproj (VPlus M s2 K1 K2star) _ (VPlus_mul_Qproj F g hK1 hK2 hs2 hVeq)

end EigenVPlus

end Ising2D
