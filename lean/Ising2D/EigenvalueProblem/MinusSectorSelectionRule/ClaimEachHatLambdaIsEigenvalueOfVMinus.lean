/-
# `Λ̂_ε` は `im Q̂_ε` に固有ベクトルを持つ `V^{(−)}` の固有値（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_each_hat_Lambda_is_eigenvalue_of_V_minus`、ラベル **`each_hat_Lambda_is_eigenvalue_of_V_minus`**）

具体版は本文の鎖を、`HatFermiSetup`（`Q̂_ε` は `Qproj`、`Λ̂_ε` は `minusLambda`）の上に一行ずつ置く。人手の `ε ∈ {0,1}^{𝓜̂}` は Lean の `T`
（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）である。人手の `V^{(−)}`（`def_V_minus`）は `VMinusOfTransfer (r + 2) K1 K2` で、結合定数 `K_1, K_2 ∈ ℝ_{>0}` は
`HatFermiSetup` の `P`（`P.K1`・`P.K2`）、`M_col ∈ ℤ_{≥2}` は Lean の `r + 2` である（`eigenvalues_of_V_minus` の具体版と同じ置き方）。
数ベクトル `ℂ^{2^{M_col}}` は `Conf (r + 2) → ℂ`、行列とベクトルの積は `*ᵥ`、零ベクトル `O`（`def_zero_matrix`）は `0`、
固有値・固有ベクトル（`def_eigenvalue`・`def_eigenvector`）は `IsEigenvalue`・`IsEigenvector` である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 冒頭の段落（`dim_ℂ im Q̂_ε = 1` なので `q ≠ O`, `q ∈ im Q̂_ε` が取れ、`q = Q̂_ε x` なる `x` が取れる） | `exists_ne_zero_mem_image_Qproj` |
| `Q̂_ε q = q` の 4 行の鎖 | `Qproj_mulVec_eq_self_of_image_of_hat_Lambda` |
| `V^{(−)}q = (Λ̂_ε)_ℂ q` の 5 行の鎖 | `VMinus_mulVec_of_Qproj_mulVec_eq_self` |
| 結びの段落（`def_eigenvector` の条件を満たし、`def_eigenvalue` より固有値） | `each_hat_Lambda_is_eigenvalue_of_V_minus`（主の宣言） |

- `eigenvalues_of_V_minus` の具体版の主の宣言 `eigenvalues_VMinus` は、`V^{(−)} = cV̂'` を満たす `c` を仮定に取る形である。本文の
  `eigenvalues_of_V_minus` は仮定なしに `V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε` を述べ、その証明の 1 行目で `constant_c_value_odd_sector` を引くので、
  その形を `HatFermiSetup` の結合定数について仮定なしで述べた `eigenvalues_VMinus_of_setup`（`eigenvalues_of_V_minus` の欄の宣言。`ClaimEigenvaluesVMinusOfSetup.lean`）を使う。
- 冒頭の段落の「`dim_ℂ im Q̂_ε = 1` なので零でない元が取れる」は、`hat_joint_eigenspace_decomposition` (4) の具体版 `finrank_range_Qproj`
  （本文の `dim_ℂ` は `matDim`）から、`def_dimension` の具体版 `matDim_spec` で 1 元の基底を取り、`linearly_independent_family_has_no_zero_element`
  でその元が零でないことを出す（`epsilon_eigenvalue_on_hat_Q` の具体版の冒頭と同じ読み方。mathlib の次元の一般論は使わない）。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusOfSetup
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNonzeroKernelIffDetZeroTwoByTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {r : ℕ} (F : HatFermiSetup (r + 2))

/-- **本文 `each_hat_Lambda_is_eigenvalue_of_V_minus`** の証明の冒頭: `hat_joint_eigenspace_decomposition` (4) より
`dim_ℂ im Q̂_ε = 1` なので、`q ≠ O` を満たす `q ∈ im Q̂_ε` が取れ、`q = Q̂_ε x` を満たす `x` が取れる。
`dim = 1` から `matDim_spec` で 1 元の基底を取り、線型独立性（`linearly_independent_family_has_no_zero_element`）からその元が零でないことを示す。
基底の元は `2^{M_col}` 行 1 列の行列（`mat_mult`）で、`q` はその列を数ベクトルとして読んだものである。 -/
theorem exists_ne_zero_mem_image_Qproj (T : Finset (HatIdx (r + 2))) :
    ∃ q x : Conf (r + 2) → ℂ, q ≠ 0 ∧ F.Qproj T *ᵥ x = q := by
  let U : Set (Matrix (Conf (r + 2)) (Fin 1) ℂ) :=
    {y | ∃ x : Matrix (Conf (r + 2)) (Fin 1) ℂ, y = F.Qproj T * x}
  have hU : IsSubspaceMat U := image_of_matrix_is_subspace (F.Qproj T)
  have hdim : matDim U hU = 1 := F.finrank_range_Qproj T
                                                        -- `hat_joint_eigenspace_decomposition` (4) の `dim_ℂ im Q̂_ε = 1`
  have hspec := matDim_spec U hU                        -- `def_dimension`: 基底の元の個数
  rw [hdim] at hspec
  obtain ⟨b, hb⟩ := hspec
  let q : Conf (r + 2) → ℂ := fun i => b 0 i 0
  have hq0 : q ≠ 0 := by
    intro hq
    have hb0 : b 0 ≠ 0 := linearly_independent_family_has_no_zero_element hb.2 0
                                                        -- 基底の元は零でない
    apply hb0
    ext i j
    have hj : j = 0 := Subsingleton.elim j 0
    subst j
    simpa only [q, Pi.zero_apply, Matrix.zero_apply] using congrFun hq i
  -- `q ∈ im Q̂_ε` なので `q = Q̂_ε x` を満たす `x` が取れる
  obtain ⟨xcol, hxcol⟩ : ∃ x : Matrix (Conf (r + 2)) (Fin 1) ℂ, b 0 = F.Qproj T * x := hb.1.1 0
  let x : Conf (r + 2) → ℂ := fun i => xcol i 0
  have hx : F.Qproj T *ᵥ x = q := by
    ext i
    have hi := congrArg (fun A : Matrix (Conf (r + 2)) (Fin 1) ℂ => A i 0) hxcol
    simpa only [q, x, Matrix.mul_apply, Matrix.mulVec_apply_eq_sum] using hi.symm
  exact ⟨q, x, hq0, hx⟩

/-- **本文 `each_hat_Lambda_is_eigenvalue_of_V_minus`** の `Q̂_ε q = q` の 4 行の鎖。 -/
theorem Qproj_mulVec_eq_self_of_image_of_hat_Lambda {T : Finset (HatIdx (r + 2))} {q x : Conf (r + 2) → ℂ}
    (hx : F.Qproj T *ᵥ x = q) : F.Qproj T *ᵥ q = q :=
  calc F.Qproj T *ᵥ q
      = F.Qproj T *ᵥ (F.Qproj T *ᵥ x) := by rw [hx]    -- `q = Q̂_ε x` の取り方
    _ = (F.Qproj T * F.Qproj T) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = F.Qproj T *ᵥ x := by rw [F.Qproj_mul_self T]   -- `hat_joint_eigenspace_decomposition` (1) の `Q̂_ε^2 = Q̂_ε`
    _ = q := hx                                         -- `q = Q̂_ε x` の取り方

/-- **本文 `each_hat_Lambda_is_eigenvalue_of_V_minus`** の `V^{(−)}q = (Λ̂_ε)_ℂ q` の 5 行の鎖。 -/
theorem VMinus_mulVec_of_Qproj_mulVec_eq_self {T : Finset (HatIdx (r + 2))} {q : Conf (r + 2) → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) :
    VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ q = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • q :=
  calc VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ q
      = VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ (F.Qproj T *ᵥ q) := by rw [hqfix]
                                                        -- 直前の鎖の `Q̂_ε q = q` を右辺から左辺へ
    _ = (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj T) *ᵥ q :=
          (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T) *ᵥ q := by
          rw [(F.eigenvalues_VMinus_of_setup T).1]      -- `eigenvalues_of_V_minus` の `V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε`
    _ = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • (F.Qproj T *ᵥ q) := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`a → (Λ̂_ε)_ℂ, A → Q̂_ε, B → q`）
    _ = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • q := by rw [hqfix]
                                                        -- 直前の鎖の `Q̂_ε q = q`

/-- **本文 `each_hat_Lambda_is_eigenvalue_of_V_minus`**（主の宣言）: `K_1, K_2 ∈ ℝ_{>0}`（`F.P`）、`M_col = r + 2 ≥ 2`、
`ε ∈ {0,1}^{𝓜̂}`（`T`）について、`q ≠ O`、`Q̂_ε q = q`、`V^{(−)}q = (Λ̂_ε)_ℂ q` を満たす `q ∈ ℂ^{2^{M_col}}` があり、`q ∈ im Q̂_ε` である。
とくに `(Λ̂_ε)_ℂ` は `V^{(−)}` の固有値（`def_eigenvalue`）で、`q` はそれに属する固有ベクトル（`def_eigenvector`）である。 -/
theorem each_hat_Lambda_is_eigenvalue_of_V_minus (T : Finset (HatIdx (r + 2))) :
    ∃ q : Conf (r + 2) → ℂ,
      (q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧
        VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ q = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • q) ∧
      IsEigenvalue (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) ((F.minusLambda F.P.K2 T : ℝ) : ℂ) ∧
      (∃ x : Conf (r + 2) → ℂ, F.Qproj T *ᵥ x = q) ∧
      IsEigenvector (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) ((F.minusLambda F.P.K2 T : ℝ) : ℂ) q := by
  -- 冒頭の段落: `q ≠ O` を満たす `q ∈ im Q̂_ε` と、`q = Q̂_ε x` を満たす `x`
  obtain ⟨q, x, hq0, hx⟩ := F.exists_ne_zero_mem_image_Qproj T
  -- `Q̂_ε q = q` の 4 行の鎖
  have hqfix : F.Qproj T *ᵥ q = q := F.Qproj_mulVec_eq_self_of_image_of_hat_Lambda hx
  -- `V^{(−)}q = (Λ̂_ε)_ℂ q` の 5 行の鎖
  have hVq := F.VMinus_mulVec_of_Qproj_mulVec_eq_self hqfix
  -- 結び: `def_eigenvector` の条件 `q ≠ O`・`V^{(−)}q = (Λ̂_ε)_ℂ q` と、`def_eigenvalue`
  have hvec : IsEigenvector (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) ((F.minusLambda F.P.K2 T : ℝ) : ℂ) q :=
    ⟨hq0, hVq⟩
  exact ⟨q, ⟨hq0, hqfix, hVq⟩, ⟨q, hvec⟩, ⟨x, hx⟩, hvec⟩

end HatFermiSetup

end Ising2D
