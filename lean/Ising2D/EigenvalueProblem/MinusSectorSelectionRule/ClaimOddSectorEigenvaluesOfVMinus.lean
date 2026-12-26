/-
# `𝓔^{(−)} = {(Λ̂_ε)_ℂ ∣ η̂_ε = −1}`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_odd_sector_eigenvalues_of_V_minus`、ラベル **`odd_sector_eigenvalues_of_V_minus`**）

具体版は本文の鎖を、`HatFermiSetup`（`Q̂_ε` は `Qproj`、`Λ̂_ε` は `minusLambda`、`η̂_ε` は `eta`）の上に一行ずつ置く。人手の
`ε ∈ {0,1}^{𝓜̂}` は Lean の `T`（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）で、`|ε|` は `T.card` である。人手の `𝓔^{(−)}`
（`def_odd_sector_eigenvalues_of_V_minus`）は `oddSectorEigenvaluesOfVMinus`、`V^{(−)}`（`def_V_minus`）は `VMinusOfTransfer (r + 2) K1 K2`、
`𝓕^{(−)}`（`def_odd_eigenvectors_of_epsilon`）は `oddEigenvectors`、`e(0)`（`def_zero_mode_energy`）は `zeroModeEnergy P` である。
前置きの `K_1, K_2 ∈ ℝ_{>0}` は `HatFermiSetup` の `P`（`IsingParam`）が、`M_col ∈ ℤ_{≥2}` は Lean の `r + 2` が持つ
（`eigenvalues_of_V_minus` の仮定なしの具体版 `eigenvalues_VMinus_of_setup` と同じ置き方）。
数ベクトル `ℂ^{2^{M_col}}` は `Conf (r + 2) → ℂ`、零ベクトル `O`（`def_zero_matrix`）は `0`、スカラー倍（`def_matrix_scalar_multiple`）は `•` である。
(2) の冪 `(−1)^{M_col−|ε|}`（`def_power_of_complex_number`）は `ℂ` の自然数冪 `(-1 : ℂ) ^ ((r + 2) - T.card)` で、
`selection_rule_of_V_minus_off_critical_point` の具体版と同じ形である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備（`y ≠ O`、`ay = by` なら `a = b` の 7 行の鎖） | `complex_eq_of_smul_vec_eq_of_ne_zero` |
| (1) の `⊇` | `hatLambda_mem_oddSectorEigenvalues_of_eta_eq_neg_one` |
| (1) の `⊆` の Step 1（5 行の鎖） | `hatLambda_smul_Qproj_mulVec_of_eigen` |
| (1) の `⊆` の Step 2（5 行の鎖と背理法） | `exists_Qproj_mulVec_ne_zero` |
| (1) の `⊆` の Step 4（二つの鎖と準備） | `eta_eq_neg_one_of_Qproj_mulVec_of_odd` |
| (1) の `⊆`（Step 1〜4 をまとめる） | `exists_hatLambda_eq_of_mem_oddSectorEigenvalues` |
| (1)(2)(3) | `Ising2D.HatFermiSetup.odd_sector_eigenvalues_of_V_minus`（主の宣言） |

- Step 2 の鎖の 3〜4 行目は、数ベクトルを列が全て等しい行列 `C` として読み、`numberedMatrix` で有限行列へ写す。
  `binaryWordMatrixSum_mul` と `binaryWordMatrixSum_eq_of_eq_zero` を順に当て、等しい列を読み戻す。
- (3) が引く `selection_rule_of_V_minus_at_critical_point` (4) は、その具体版の欄の宣言 `exists_odd_image_with_same_minusLambda`
  （(4) を述べた宣言）を使う。

必要十分版は置かない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.DefinitionOddSectorEigenvaluesOfVMinus
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEachHatLambdaIsEigenvalueOfVMinus
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremSelectionRuleOfVMinusOffCriticalPoint
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimSelectionRuleOfVMinusAtCriticalPoint
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords

namespace Ising2D

open Matrix

/-- **本文 `odd_sector_eigenvalues_of_V_minus`** の準備: `y ∈ ℂ^{2^{M_col}}`、`y ≠ O`、`a, b ∈ ℂ` が `ay = by` を満たすなら `a = b`。
`y_i ≠ 0_ℂ` を満たす `i` を取り（`def_zero_matrix`）、第 `i` 成分の `ay_i = by_i`（`def_matrix_scalar_multiple`）から 7 行の鎖で示す。 -/
theorem complex_eq_of_smul_vec_eq_of_ne_zero {M : ℕ} {y : Conf M → ℂ} (hy : y ≠ 0) {a b : ℂ}
    (h : a • y = b • y) : a = b := by
  obtain ⟨i, hi⟩ : ∃ i, y i ≠ 0 := by
    by_contra hc
    push Not at hc
    exact hy (funext hc)                                -- `def_zero_matrix`: `y ≠ O` なので `y_i ≠ 0_ℂ` の `i` がある
  have hab : a * y i = b * y i := by
    have := congrFun h i
    simpa only [Pi.smul_apply, smul_eq_mul] using this  -- `def_matrix_scalar_multiple` の第 `i` 成分
  calc a = a * 1 := (complex_numbers_form_a_field_mul_one a).symm
                                                        -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）を右辺から左辺へ
    _ = a * (y i * (y i)⁻¹) := by rw [complex_mul_inv_cancel _ hi]
                                                        -- `y_i` の乗法の逆元 `y_iy_i^{-1} = 1_ℂ` を右辺から左辺へ
    _ = (a * y i) * (y i)⁻¹ := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                                        -- `ℂ` の乗法の結合律（`complex_numbers_form_a_field`）
    _ = (b * y i) * (y i)⁻¹ := by rw [hab]               -- `ay_i = by_i`
    _ = b * (y i * (y i)⁻¹) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                        -- `ℂ` の乗法の結合律（`complex_numbers_form_a_field`）
    _ = b * 1 := by rw [complex_mul_inv_cancel _ hi]             -- `y_i` の乗法の逆元 `y_iy_i^{-1} = 1_ℂ`
    _ = b := complex_numbers_form_a_field_mul_one b     -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）

namespace HatFermiSetup

variable {r : ℕ} (F : HatFermiSetup (r + 2))

/-- **本文 `odd_sector_eigenvalues_of_V_minus` (1) の `⊇`**: `η̂_ε = −1` なら `(Λ̂_ε)_ℂ ∈ 𝓔^{(−)}`。
`each_hat_Lambda_is_eigenvalue_of_V_minus` の `q`（`q ≠ O`、`Q̂_ε q = q`、`V^{(−)}q = (Λ̂_ε)_ℂ q`）が、
`q = Q̂_ε q ∈ im Q̂_ε` と `hat_Q_image_sector_by_eta` (1) で `𝓕^{(−)}` に入る。 -/
theorem hatLambda_mem_oddSectorEigenvalues_of_eta_eq_neg_one {T : Finset (HatIdx (r + 2))} (heta : F.eta T = -1) :
    ((F.minusLambda F.P.K2 T : ℝ) : ℂ) ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 := by
  obtain ⟨q, ⟨hq0, hQq, hVq⟩, _⟩ := F.each_hat_Lambda_is_eigenvalue_of_V_minus T
                                                        -- `each_hat_Lambda_is_eigenvalue_of_V_minus`
  have hqim : q ∈ {y : Conf (r + 2) → ℂ | ∃ x, y = F.Qproj T *ᵥ x} := ⟨q, hQq.symm⟩
                                                        -- `q = Q̂_ε q ∈ im Q̂_ε`
  have hqodd : q ∈ oddEigenvectors (r + 2) F.one_le := (F.hat_Q_image_sector_by_eta T).1.2 heta hqim
                                                        -- `hat_Q_image_sector_by_eta` (1) と `η̂_ε = −1` より `im Q̂_ε ⊆ 𝓕^{(−)}`
  exact ⟨q, hqodd, hq0, hVq⟩                            -- `def_odd_sector_eigenvalues_of_V_minus`（`x → q`）

/-- **本文 `odd_sector_eigenvalues_of_V_minus` (1) の `⊆` の Step 1**: `V^{(−)}x = λx` なら、各 `ε` で
`(Λ̂_ε)_ℂ(Q̂_εx) = λ(Q̂_εx)`（5 行の鎖）。 -/
theorem hatLambda_smul_Qproj_mulVec_of_eigen {lam : ℂ} {x : Conf (r + 2) → ℂ}
    (hx : VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ x = lam • x) (T : Finset (HatIdx (r + 2))) :
    ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • (F.Qproj T *ᵥ x) = lam • (F.Qproj T *ᵥ x) :=
  calc ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • (F.Qproj T *ᵥ x)
      = (((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T) *ᵥ x := (smul_mulVec_tensorPow _ _ _).symm
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`a → (Λ̂_ε)_ℂ, A → Q̂_ε, B → x`）を右辺から左辺へ
    _ = (F.Qproj T * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) *ᵥ x := by
          rw [(F.eigenvalues_VMinus_of_setup T).1.2]    -- `eigenvalues_of_V_minus` の `Q̂_εV^{(−)} = (Λ̂_ε)_ℂQ̂_ε` を右辺から左辺へ
    _ = F.Qproj T *ᵥ (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
    _ = F.Qproj T *ᵥ (lam • x) := by rw [hx]            -- `V^{(−)}x = λx`
    _ = lam • (F.Qproj T *ᵥ x) := by
          funext i
          have hi := congrArg (fun A : TensorPow (r + 2) => A i i)
            (mul_smul_matrix_tensorPow lam (F.Qproj T) (fun a _ => x a))
          simpa only [Matrix.mulVec_apply, dotProduct, Pi.smul_apply, smul_eq_mul,
            Matrix.mul_apply, Matrix.smul_apply, Matrix.row_apply] using hi
                                                        -- `scalar_multiple_factors_out_of_right_factor`（`a → λ, A → Q̂_ε, B → x`）

/-- **本文 `odd_sector_eigenvalues_of_V_minus` (1) の `⊆` の Step 2**: `x ≠ O` なら `Q̂_{ε_0}x ≠ O` を満たす `ε_0` がある。
全ての `ε` で `Q̂_εx = O` と仮定すると、`x = Ix = (Σ_εQ̂_ε)x = Σ_εQ̂_εx = O` となり `x ≠ O` に反する。 -/
theorem exists_Qproj_mulVec_ne_zero {x : Conf (r + 2) → ℂ} (hx0 : x ≠ 0) :
    ∃ T : Finset (HatIdx (r + 2)), F.Qproj T *ᵥ x ≠ 0 := by
  by_contra hc
  push Not at hc                                        -- 全ての `ε` で `Q̂_εx = O` と仮定する
  apply hx0
  let C : TensorPow (r + 2) := fun i _ => x i
  have hQC (T : Finset (HatIdx (r + 2))) : F.Qproj T * C = 0 := by
    ext i j
    have hi := congrFun (hc T) i
    simpa only [Matrix.mul_apply, Matrix.mulVec_apply, dotProduct,
      Matrix.row_apply, Matrix.zero_apply, Pi.zero_apply, C] using hi
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering (r + 2)
  have hsum : binaryWordMatrixSum_tensorPow (r + 1)
      (fun ε => F.Qproj (finsetOfBinWord ε)) * C = 0 := by
    apply numberedMatrix_injective hord hσ
    calc numberedMatrix σ
          (binaryWordMatrixSum_tensorPow (r + 1)
            (fun ε => F.Qproj (finsetOfBinWord ε)) * C)
        = binaryWordMatrixSum (r + 1)
            (fun ε => numberedMatrix σ (F.Qproj (finsetOfBinWord ε))) * numberedMatrix σ C := by
              rw [numberedMatrix_mul hord hσ, numberedMatrix_binaryWordMatrixSum]
      _ = binaryWordMatrixSum (r + 1)
            (fun ε => numberedMatrix σ (F.Qproj (finsetOfBinWord ε)) * numberedMatrix σ C) :=
            binaryWordMatrixSum_mul (r + 1) _ _
      _ = binaryWordMatrixSum (r + 1)
            (fun ε => numberedMatrix σ (F.Qproj (finsetOfBinWord ε) * C)) := by
              congr 1; funext ε; rw [numberedMatrix_mul hord hσ]
      _ = binaryWordMatrixSum (r + 1) (fun _ => (0 : Matrix (Fin n) (Fin n) ℂ)) := by
              congr 1; funext ε; rw [hQC]; rfl
      _ = 0 := by
            have hsingle := binaryWordMatrixSum_eq_of_eq_zero (r + 1)
              (fun _ => 1) (fun _ => (0 : Matrix (Fin n) (Fin n) ℂ))
              (by intros; rfl)
            simpa using hsingle
      _ = numberedMatrix σ (0 : TensorPow (r + 2)) := rfl
  have hC0 : C = 0 := by
    calc C = (1 : TensorPow (r + 2)) * C := (identity_matrix_mul_tensorPow C).symm
      _ = binaryWordMatrixSum_tensorPow (r + 1)
            (fun ε => F.Qproj (finsetOfBinWord ε)) * C := by
            rw [← F.sum_Qproj,
              sum_Qproj_eq_binWordSum F]
      _ = 0 := hsum
  funext i
  have hi := congrArg (fun A : TensorPow (r + 2) => A i i) hC0
  simpa only [C, Matrix.zero_apply, Pi.zero_apply] using hi

/-- **本文 `odd_sector_eigenvalues_of_V_minus` (1) の `⊆` の Step 4**: `x ∈ 𝓕^{(−)}`、`y := Q̂_{ε_0}x ≠ O` なら `η̂_{ε_0} = −1`。
`εy` を二通りに計算した鎖（`ε` と `Q̂_{ε_0}` の可換性で `(−1_ℂ)y`、`epsilon_eigenvalue_on_hat_Q` (1) で `η̂_{ε_0}y`）と準備による。 -/
theorem eta_eq_neg_one_of_Qproj_mulVec_of_odd {x : Conf (r + 2) → ℂ}
    (hxodd : x ∈ oddEigenvectors (r + 2) F.one_le) {T : Finset (HatIdx (r + 2))} (hy0 : F.Qproj T *ᵥ x ≠ 0) :
    F.eta T = -1 := by
  have h1 : epsilon (r + 2) *ᵥ (F.Qproj T *ᵥ x) = (-1 : ℂ) • (F.Qproj T *ᵥ x) :=
    calc epsilon (r + 2) *ᵥ (F.Qproj T *ᵥ x)
        = (epsilon (r + 2) * F.Qproj T) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
      _ = (F.Qproj T * epsilon (r + 2)) *ᵥ x := by rw [F.commute_epsilon_Qproj T]
                                                        -- `epsilon_anticommutes_with_hat_Z_Y` (4) の `εQ̂_ε = Q̂_εε`（`ε → ε_0`）
      _ = F.Qproj T *ᵥ (epsilon (r + 2) *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
                                                        -- `mat_mult_associative`
      _ = F.Qproj T *ᵥ (-x) := by rw [show epsilon (r + 2) *ᵥ x = -x from hxodd]
                                                        -- `x ∈ 𝓕^{(−)}` と `def_odd_eigenvectors_of_epsilon`
      _ = F.Qproj T *ᵥ ((-1 : ℂ) • x) := by
            congr 1
            funext i
            have hi := congrArg (fun A : TensorPow (r + 2) => A i i)
              (neg_eq_neg_one_smul_tensorPow (fun a _ => x a))
            simpa only [Pi.neg_apply, Pi.smul_apply, Matrix.neg_apply, Matrix.smul_apply, smul_eq_mul] using hi
                                                        -- `negation_is_scalar_multiple_by_minus_one`（`A → x`）
      _ = (-1 : ℂ) • (F.Qproj T *ᵥ x) := by
            funext i
            have hi := congrArg (fun A : TensorPow (r + 2) => A i i)
              (mul_smul_matrix_tensorPow (-1 : ℂ) (F.Qproj T) (fun a _ => x a))
            simpa only [Matrix.mulVec_apply, dotProduct, Pi.smul_apply, smul_eq_mul,
              Matrix.mul_apply, Matrix.smul_apply, Matrix.row_apply] using hi
                                                        -- `scalar_multiple_factors_out_of_right_factor`（`a → −1_ℂ, A → Q̂_{ε_0}, B → x`）
  have h2 : epsilon (r + 2) *ᵥ (F.Qproj T *ᵥ x) = F.eta T • (F.Qproj T *ᵥ x) :=
    calc epsilon (r + 2) *ᵥ (F.Qproj T *ᵥ x)
        = (epsilon (r + 2) * F.Qproj T) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
      _ = (F.eta T • F.Qproj T) *ᵥ x := by rw [F.epsilon_mul_Qproj T]
                                                        -- `epsilon_eigenvalue_on_hat_Q` (1)（`ε → ε_0`）
      _ = F.eta T • (F.Qproj T *ᵥ x) := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`a → η̂_{ε_0}, A → Q̂_{ε_0}, B → x`）
  exact complex_eq_of_smul_vec_eq_of_ne_zero hy0 (h2.symm.trans h1)
                                                        -- 二つの鎖の `η̂_{ε_0}y = (−1_ℂ)y` と準備（`a → η̂_{ε_0}, b → −1_ℂ`）

/-- **本文 `odd_sector_eigenvalues_of_V_minus` (1) の `⊆`**: `λ ∈ 𝓔^{(−)}` なら、`η̂_{ε_0} = −1` かつ `λ = (Λ̂_{ε_0})_ℂ` を満たす `ε_0` がある
（Step 1〜4）。 -/
theorem exists_hatLambda_eq_of_mem_oddSectorEigenvalues {lam : ℂ}
    (hlam : lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2) :
    ∃ T : Finset (HatIdx (r + 2)), F.eta T = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) := by
  obtain ⟨x, hxodd, hx0, hx⟩ := hlam                   -- `def_odd_sector_eigenvalues_of_V_minus` の `x`
  obtain ⟨T, hy0⟩ := F.exists_Qproj_mulVec_ne_zero hx0 -- Step 2
  -- Step 3: Step 1（`ε → ε_0`）の `(Λ̂_{ε_0})_ℂy = λy` と `y ≠ O` から準備で `(Λ̂_{ε_0})_ℂ = λ`
  have hlamT : ((F.minusLambda F.P.K2 T : ℝ) : ℂ) = lam :=
    complex_eq_of_smul_vec_eq_of_ne_zero hy0 (F.hatLambda_smul_Qproj_mulVec_of_eigen hx T)
  -- Step 4: `η̂_{ε_0} = −1`
  exact ⟨T, F.eta_eq_neg_one_of_Qproj_mulVec_of_odd hxodd hy0, hlamT.symm⟩

/-- **本文 `odd_sector_eigenvalues_of_V_minus`**（主の宣言）: `K_1, K_2 ∈ ℝ_{>0}`（`F.P`）、`M_col = r + 2 ≥ 2` について
(1) `𝓔^{(−)} = {(Λ̂_ε)_ℂ ∣ ε ∈ {0,1}^{𝓜̂}, η̂_ε = −1}`、
(2) `e(0) ≠ 0` なら `𝓔^{(−)} = {(Λ̂_ε)_ℂ ∣ ε ∈ {0,1}^{𝓜̂}, (−1)^{M_col−|ε|} = −1}`、
(3) `e(0) = 0` なら `𝓔^{(−)} = {(Λ̂_ε)_ℂ ∣ ε ∈ {0,1}^{𝓜̂}}`。 -/
theorem odd_sector_eigenvalues_of_V_minus :
    oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
        = {lam | ∃ T : Finset (HatIdx (r + 2)), F.eta T = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)} ∧
    (zeroModeEnergy F.P ≠ 0 →
      oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
        = {lam | ∃ T : Finset (HatIdx (r + 2)),
            (-1 : ℂ) ^ ((r + 2) - T.card) = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)}) ∧
    (zeroModeEnergy F.P = 0 →
      oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
        = {lam | ∃ T : Finset (HatIdx (r + 2)), lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)}) := by
  -- (1): `⊆` は Step 1〜4、`⊇` は `each_hat_Lambda_is_eigenvalue_of_V_minus` と `hat_Q_image_sector_by_eta` (1)
  have h1 : oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
      = {lam | ∃ T : Finset (HatIdx (r + 2)), F.eta T = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)} := by
    ext lam
    constructor
    · exact F.exists_hatLambda_eq_of_mem_oddSectorEigenvalues
    · rintro ⟨T, heta, rfl⟩
      exact F.hatLambda_mem_oddSectorEigenvalues_of_eta_eq_neg_one heta
  refine ⟨h1, ?_, ?_⟩
  · -- (2): `selection_rule_of_V_minus_off_critical_point` (2) の `η̂_ε = (−1)^{M_col−|ε|}` を (1) の右辺の条件に入れる
    intro h0
    rw [h1]
    ext lam
    simp only [Set.mem_setOf_eq, (F.selection_rule_of_V_minus_off_critical_point h0).2]
  · -- (3): `⊆` は (1) から従う。`⊇` は `selection_rule_of_V_minus_at_critical_point` (4) と `hat_Q_image_sector_by_eta` (1)
    intro h0
    rw [h1]
    ext lam
    constructor
    · rintro ⟨T, _, hT⟩
      exact ⟨T, hT⟩
    · rintro ⟨T', rfl⟩
      obtain ⟨T'', _, hL, hsub⟩ := F.exists_odd_image_with_same_minusLambda h0 F.P.K2 T'
                                                        -- `selection_rule_of_V_minus_at_critical_point` (4)（`ε' → T'`）の `ε''`
      have heta : F.eta T'' = -1 := (F.hat_Q_image_sector_by_eta T'').1.1 hsub
                                                        -- `hat_Q_image_sector_by_eta` (1) より `η̂_{ε''} = −1`
      exact ⟨T'', heta, by rw [hL]⟩                     -- (1) より `(Λ̂_{ε'})_ℂ = (Λ̂_{ε''})_ℂ ∈ 𝓔^{(−)}`

end HatFermiSetup

end Ising2D
