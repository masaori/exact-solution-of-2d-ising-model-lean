/-
# エルミート性・正定値性と `V` の正定値性（具体版）

対応する人手証明（`structured-latex/content/009_eigenvalues_of_V.ts`）:
- `def_hermitian_positive_definite`（`eigenvalues_of_V_011_definition_...`）
- `star_preserves_norm_and_limits`（`eigenvalues_of_V_012_claim_...`。具体版は `ClaimStarPreservesNormAndLimits.lean` にあり、ここには置かない）
- `exp_hermitian_is_positive_definite`（`eigenvalues_of_V_013_claim_...`）
- `check_number_operator_is_hermitian`（正本 `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）の (1) の証明の中の、
  クロネッカー積の共役転置の成分の鎖（`siteProd_conjTranspose_apply`）
  と `(σ_k^a)^* = σ_k^a` の鎖（`siteOp_conjTranspose_of_conjTranspose_eq`）と `Z_j^*` の鎖（`jw_conjTranspose_of_siteOp_conjTranspose_eq`。`Z_conjTranspose`・`Y_conjTranspose`）

原文の「共役転置 `A^*`」「エルミート」は mathlib の `Matrix.conjTranspose` / `Matrix.IsHermitian` と同じものである。
「正定値」は本文の定義どおりの述語 `IsPositiveDefiniteTensorPow`（`ClaimTraceOfPositiveDefiniteIsPositive.lean`）で述べる。

## `star_preserves_norm_and_limits` と `exp` のエルミート性の置き場

原文 `star_preserves_norm_and_limits` の (1)(2)(3) の具体版は、人手の鎖と 1 対 1 に
`ClaimStarPreservesNormAndLimits.lean` に置いた。`posDef_exp_of_isHermitian` の `T^* = T` は、人手 `exp_of_hermitian_is_hermitian` の
具体版 `matExp_conjTranspose_of_conjTranspose_eq`（`ClaimExpOfHermitianIsHermitian.lean`）を引く。`matExp_conjTranspose_of_conjTranspose_eq` は `TensorPow M` で述べてあるので、`posDef_exp_of_isHermitian` も
`TensorPow M` で述べる（使う側はすべて `TensorPow M` である）。

## `S_1`・`S_2` のエルミート性の置き場

人手 `iH_is_real_symmetric` の主張の具体版は `EigenvalueProblem/EigenvaluesOfVPlus/ClaimIHPauliForm.lean` にある。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAnticommutatorZY
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfPositiveDefiniteIsPositive
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerTranspose
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowStarOfProductAndLinearCombination
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimExpOfHermitianIsHermitian
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimIdentityMatrixIsPositiveDefinite
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealMultipleOfHermitianIsHermitian
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimConjugateTransposeOfPauliMatrices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifferenceStarForm
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma
import Mathlib.LinearAlgebra.Matrix.PosDef
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

open Matrix
open scoped ComplexOrder

section Herm

variable {M : ℕ}

/-! ## Pauli 行列の共役転置

Pauli 行列と 2 次の単位行列の共役転置 `pauliX_conjTranspose`・`pauliZ_conjTranspose`・`pauliY_conjTranspose`・
`identity_matrix_two_conjTranspose` は、人手 `conjugate_transpose_of_pauli_x` ほかと 1 対 1 の鎖として
`ClaimConjugateTransposeOfPauliMatrices.lean` に置いた。 -/

/-! ## `siteProd` の共役転置

転置 `siteProd_transpose`（人手 `kronecker_transpose`）は、人手の成分の鎖と 1 対 1 の `calc` として
`MathematicalTools/KroneckerProductAndMultiFactorBasis/ClaimKroneckerTranspose.lean` に置いた。
共役転置は、人手 `check_number_operator_is_hermitian`（正本 `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）の
(1) の証明の中の成分の鎖（5 行）と 1 対 1 である。人手のクロネッカー積 `A_1⊠⋯⊠A_M` は Lean の `siteProd M x` で、添字は
`Conf M` なので番号付け `ν` は現れない（`siteProd_transpose_apply` と同じ）。人手は `M_col ≥ 2` で述べるが、鎖はどの `M` でも同じである
（`M = 1` の段は `complex_conjugate_star_finite_prod` の中にある）。 -/

/-- **人手 `check_number_operator_is_hermitian` の (1) の成分の鎖**: `((A_1⊠⋯⊠A_M)^*)_{I,J} = (A_1^*⊠⋯⊠A_M^*)_{I,J}`。 -/
theorem siteProd_conjTranspose_apply (hM : 0 < M) (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (s t : Conf M) :
    (siteProd M x)ᴴ s t = siteProd M (fun k => (x k)ᴴ) s t :=
  calc (siteProd M x)ᴴ s t
      = star (siteProd M x t s) := matrix_conf_conjTranspose_apply _ s t     -- `def_hermitian_positive_definite`
    _ = star (∏ k : Fin M, x k (t k) (s k)) := by
        rw [siteProd_apply]                                                 -- `def_kronecker` (2)
    _ = ∏ k : Fin M, star (x k (t k) (s k)) :=
        complex_conjugate_star_finite_prod M hM _                           -- `complex_conjugate_of_product` の反復適用
    _ = ∏ k : Fin M, (x k)ᴴ (s k) (t k) :=
        Finset.prod_congr rfl (fun k _ => (matrix_fin_conjTranspose_apply _ _ _).symm)                        -- `def_hermitian_positive_definite` を各因子へ
    _ = siteProd M (fun k => (x k)ᴴ) s t :=
        (siteProd_apply M (fun k => (x k)ᴴ) s t).symm                      -- `def_kronecker` (2)

/-- **人手 `check_number_operator_is_hermitian` の (1) の `(A_1⊠⋯⊠A_M)^* = A_1^*⊠⋯⊠A_M^*`**（全ての成分が等しい）。 -/
theorem siteProd_conjTranspose (hM : 0 < M) (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    (siteProd M x)ᴴ = siteProd M (fun k => (x k)ᴴ) :=
  Matrix.ext (siteProd_conjTranspose_apply hM x)   -- 両辺のすべての成分が一致する

/-! ## `σ_k^a` の共役転置

人手 `check_number_operator_is_hermitian`（正本 `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）の
(1) の `(σ_k^a)^* = σ_k^a` の 5 行の鎖と 1 対 1 である。人手の因子の並び `I⊠⋯⊠σ^a⊠⋯⊠I` は、`sigmaX_transpose`
（`EigenvalueProblem/EigenvaluesOfVPlus/ClaimIHPauliForm.lean`）と同じく `siteProd` に入れる因子の族を `ite` で書く。
`def_site_pauli_matrices`（`siteOp`）は `Function.update` で書いてあるので、`siteProd_conjTranspose` の段と最後の段で
因子の族の書き方（`Function.update` と `ite`）を揃える（等式の変形ではなく書き方の違いだけ）。
人手の 4 行目は「`a` に応じて `conjugate_transpose_of_pauli_x`・`_y`・`_z` のどれか 1 つ」なので、鎖は第 `k` 因子 `A` と
その共役転置の等式 `hA : A^* = A` について 1 回だけ書き、`a = x, y, z` の 3 つは `hA` にそれぞれの主張を渡して得る。 -/

/-- **人手 `check_number_operator_is_hermitian` の (1) の `(σ_k^a)^* = σ_k^a` の 5 行の鎖**（人手の `k ∈ {1, …, M_col}` は Lean の 0 始まりの `k : Fin M`。第 `k` 因子 `A` で、`A^* = A` を 4 行目に使う）。 -/
theorem siteOp_conjTranspose_of_conjTranspose_eq (k : Fin M) {A : Matrix (Fin 2) (Fin 2) ℂ} (hA : Aᴴ = A) :
    (siteOp k A)ᴴ = siteOp k A := by
  have hM : 0 < M := lt_of_le_of_lt (Nat.zero_le k.val) k.isLt
  have hform : ∀ B : Matrix (Fin 2) (Fin 2) ℂ,
      Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) k B = fun l => if l = k then B else 1 := by
    intro B
    funext l
    by_cases h : l = k
    · rw [h, Function.update_self, if_pos rfl]
    · rw [Function.update_of_ne h, if_neg h]; rfl
  calc
    (siteOp k A)ᴴ
        = (siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) k A))ᴴ := rfl
                                                        -- `def_site_pauli_matrices`
    _ = siteProd M (fun l => if l = k then Aᴴ else (1 : Matrix (Fin 2) (Fin 2) ℂ)ᴴ) := by
      rw [siteProd_conjTranspose hM, hform]             -- 直前の式（`siteProd_conjTranspose`。`M → M_col`, `A_k → A`, `A_l → I`（`l ≠ k`））
      congr 1
      funext l
      dsimp only
      by_cases h : l = k
      · rw [if_pos h, if_pos h]
      · rw [if_neg h, if_neg h]
    _ = siteProd M (fun l => if l = k then Aᴴ else 1) := by
      rw [identity_matrix_two_conjTranspose]            -- `conjugate_transpose_of_identity_matrix_of_order_two`（第 `k` 因子以外の因子へ同時に）
    _ = siteProd M (fun l => if l = k then A else 1) := by
      rw [hA]                                           -- `a` に応じて `conjugate_transpose_of_pauli_x`・`_y`・`_z` のどれか 1 つ
    _ = siteOp k A := by
      rw [← hform]; rfl                                 -- `def_site_pauli_matrices`

/-- 人手 `check_number_operator_is_hermitian` の (1) の `(σ_k^x)^* = σ_k^x`（`a = x`）。 -/
theorem sigmaX_conjTranspose (k : Fin M) : (sigmaX k)ᴴ = sigmaX k :=
  siteOp_conjTranspose_of_conjTranspose_eq k pauliX_conjTranspose   -- 4 行目は `conjugate_transpose_of_pauli_x`

/-- 人手 `check_number_operator_is_hermitian` の (1) の `(σ_k^y)^* = σ_k^y`（`a = y`）。 -/
theorem sigmaY_conjTranspose (k : Fin M) : (sigmaY k)ᴴ = sigmaY k :=
  siteOp_conjTranspose_of_conjTranspose_eq k pauliY_conjTranspose   -- 4 行目は `conjugate_transpose_of_pauli_y`

/-- 人手 `check_number_operator_is_hermitian` の (1) の `(σ_k^z)^* = σ_k^z`（`a = z`）。 -/
theorem sigmaZ_conjTranspose (k : Fin M) : (sigmaZ k)ᴴ = sigmaZ k :=
  siteOp_conjTranspose_of_conjTranspose_eq k pauliZ_conjTranspose   -- 4 行目は `conjugate_transpose_of_pauli_z`

/-! ## `Z_j^*`, `Y_j^*`

人手 `check_number_operator_is_hermitian`（正本 `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）の
(1) の `Z_j^*` の 5 行の鎖と 1 対 1 である。人手は `Y_j` を「`σ_j^z` を `σ_j^y` に替えた同じ計算」とするので、鎖は第 `j` サイトの
因子 `A` と `hA : (σ_j^A)^* = σ_j^A`（Lean の `siteOp j A`）について 1 回だけ書き（`jw_conjTranspose_of_siteOp_conjTranspose_eq`）、
`Z_j`・`Y_j` は `A → σ^z`・`A → σ^y` として得る。

人手の左から順の積 `σ_1^x⋯σ_{j-1}^x` は Lean の `jwPrefix M (j-1)`（`jwPrefix_succ` が `P_{r+1} = P_rσ_{r+1}^x`）、
`(XW)^* = W^*X^*` の反復適用で現れる逆順の積 `B_{j-1}⋯B_1` は `revSiteProduct B (j-1)`（`B` は人手のサイト `i+1` の因子を Lean の `i` に置く族）である。
反復適用は `r` についての帰納法（`jwPrefix_conjTranspose`）、`distinct_site_pauli_matrices_commute` の反復適用は
「人手の `σ_{i+1}^x`（Lean のサイト `i < r`）のどれとも可換な行列は `P_r` と可換」（`commute_jwPrefix_of_commute_sigmaX`）の帰納法で、それを人手の `σ_j^A`（Lean のサイト `j`）と
人手の `σ_{r+1}^x`（Lean のサイト `r`）に当てる（`siteOp_mul_jwPrefix`・`revSiteProduct_sigmaX_eq_jwPrefix`）。人手の `j ∈ {1, …, M_col}` は Lean の 0 始まりの `j : Fin M` で、人手の `j-1` が Lean の `(j : ℕ)` である。 -/

/-- 人手のサイト `i+1` の `σ^x`（Lean の 0 始まりのサイト `i`）。`i ≥ M` では使わない（`I` を置く）。 -/
noncomputable def sigmaXAt (M : ℕ) (i : ℕ) : TensorPow M :=
  if h : i < M then sigmaX ⟨i, h⟩ else 1

theorem sigmaXAt_of_lt {i : ℕ} (h : i < M) : sigmaXAt M i = sigmaX ⟨i, h⟩ := by
  rw [sigmaXAt, dif_pos h]

/-- 逆順の積 `B_r ⋯ B_1`（人手の 1 始まりの添字。Lean の族では `B (r-1) * ⋯ * B 0`）。空の積は `I`。 -/
noncomputable def revSiteProduct (B : ℕ → TensorPow M) : ℕ → TensorPow M
  | 0 => 1
  | r + 1 => B r * revSiteProduct B r

/-- **人手 `(σ_1^x⋯σ_r^x)^* = (σ_r^x)^*⋯(σ_1^x)^*`**: `star_preserves_norm_and_limits` (1) の `(XW)^* = W^*X^*` の反復適用（`r` の帰納法）。 -/
theorem jwPrefix_conjTranspose : ∀ r : ℕ, r ≤ M →
    (jwPrefix M r)ᴴ = revSiteProduct (fun i => (sigmaXAt M i)ᴴ) r
  | 0, _ =>
    calc (jwPrefix M 0)ᴴ
        = (1 : TensorPow M)ᴴ := by rw [jwPrefix_zero]           -- 空の積は `I`
      _ = 1 := identity_conjTranspose_tensorPow                  -- `I^* = I`
      _ = revSiteProduct (fun i => (sigmaXAt M i)ᴴ) 0 := rfl     -- 空の積は `I`
  | r + 1, h =>
    calc (jwPrefix M (r + 1))ᴴ
        = (jwPrefix M r * sigmaX ⟨r, h⟩)ᴴ := by rw [jwPrefix_succ r h]   -- `P_{r+1} = P_rσ_{r+1}^x`
      _ = (sigmaX ⟨r, h⟩)ᴴ * (jwPrefix M r)ᴴ :=
          conjTranspose_mul_tensorPow _ _                                -- `star_preserves_norm_and_limits` (1) の `(XW)^* = W^*X^*`
      _ = (sigmaXAt M r)ᴴ * revSiteProduct (fun i => (sigmaXAt M i)ᴴ) r := by
          rw [jwPrefix_conjTranspose r (Nat.le_of_succ_le h), sigmaXAt_of_lt h]   -- 帰納法の仮定
      _ = revSiteProduct (fun i => (sigmaXAt M i)ᴴ) (r + 1) := rfl

/-- 人手の「各因子へ `(σ_i^x)^* = σ_i^x`」（`sigmaX_conjTranspose` を逆順の積の全ての因子へ同時に。`r` の帰納法で因子を 1 つずつ書き換える）。 -/
theorem revSiteProduct_sigmaXAt_conjTranspose : ∀ r : ℕ, r ≤ M →
    revSiteProduct (fun i => (sigmaXAt M i)ᴴ) r = revSiteProduct (sigmaXAt M) r
  | 0, _ => rfl                                                              -- 空の積は `I`
  | r + 1, h =>
    calc revSiteProduct (fun i => (sigmaXAt M i)ᴴ) (r + 1)
        = (sigmaX ⟨r, h⟩)ᴴ * revSiteProduct (fun i => (sigmaXAt M i)ᴴ) r := by
          show (sigmaXAt M r)ᴴ * _ = _; rw [sigmaXAt_of_lt h]                -- 逆順の積の定義
      _ = sigmaX ⟨r, h⟩ * revSiteProduct (fun i => (sigmaXAt M i)ᴴ) r := by
          rw [sigmaX_conjTranspose]                       -- `(σ_k^a)^* = σ_k^a`（`a = x`）
      _ = sigmaX ⟨r, h⟩ * revSiteProduct (sigmaXAt M) r := by
          rw [revSiteProduct_sigmaXAt_conjTranspose r (Nat.le_of_succ_le h)]   -- 帰納法の仮定
      _ = revSiteProduct (sigmaXAt M) (r + 1) := by
          show _ = sigmaXAt M r * _; rw [sigmaXAt_of_lt h]                   -- 逆順の積の定義

/-- 人手 `distinct_site_pauli_matrices_commute` の反復適用の本体: `σ_{i+1}^x`（`i < r`）のどれとも可換な `A` は `P_r` と可換（`r` の帰納法）。 -/
theorem commute_jwPrefix_of_commute_sigmaX (A : TensorPow M) :
    ∀ r : ℕ, ∀ hr : r ≤ M, (∀ i : ℕ, ∀ hi : i < r, A * sigmaX ⟨i, by omega⟩ = sigmaX ⟨i, by omega⟩ * A) →
      A * jwPrefix M r = jwPrefix M r * A
  | 0, _, _ => by
    rw [jwPrefix_zero, mul_identity_matrix_tensorPow, identity_matrix_mul_tensorPow]
    -- `AI = A = IA`（`identity_matrix_is_right_unit_of_mat_mult`・`identity_matrix_is_left_unit_of_mat_mult`）。
    -- Lean は空の積 `P_0` を `I` と置くが、本文は空の積を定義せず `Z_1 = σ_1^z` から始めるので、この段は本文に無い Lean だけの段である。
  | r + 1, h, hc =>
    calc A * jwPrefix M (r + 1)
        = A * (jwPrefix M r * sigmaX ⟨r, h⟩) := by rw [jwPrefix_succ r h]   -- `P_{r+1} = P_rσ_{r+1}^x`
      _ = (A * jwPrefix M r) * sigmaX ⟨r, h⟩ := (mat_mult_associative_tensorPow _ _ _).symm      -- `mat_mult_associative` にあたる
      _ = (jwPrefix M r * A) * sigmaX ⟨r, h⟩ := by
          rw [commute_jwPrefix_of_commute_sigmaX A r (Nat.le_of_succ_le h)
            (fun i hi => hc i (Nat.lt_succ_of_lt hi))]                       -- 帰納法の仮定
      _ = jwPrefix M r * (A * sigmaX ⟨r, h⟩) := mat_mult_associative_tensorPow _ _ _               -- `mat_mult_associative` にあたる
      _ = jwPrefix M r * (sigmaX ⟨r, h⟩ * A) := by rw [hc r (Nat.lt_succ_self r)]   -- `A` と `σ_{r+1}^x` の可換性
      _ = (jwPrefix M r * sigmaX ⟨r, h⟩) * A := (mat_mult_associative_tensorPow _ _ _).symm      -- `mat_mult_associative` にあたる
      _ = jwPrefix M (r + 1) * A := by rw [jwPrefix_succ r h]                  -- `P_{r+1} = P_rσ_{r+1}^x`

/-- 人手の「`σ_j^a` を `σ_1^x⋯σ_{j-1}^x` の右へ移す」（人手の添字）: `distinct_site_pauli_matrices_commute`（Lean のサイト `j` と `i < j`。人手のサイト `j+1` と `i+1 ≤ j`）の反復適用。 -/
theorem siteOp_mul_jwPrefix (j : Fin M) (A : Matrix (Fin 2) (Fin 2) ℂ) :
    siteOp j A * jwPrefix M (j : ℕ) = jwPrefix M (j : ℕ) * siteOp j A := by
  -- 人手の添字 `finIndexToZZ M j` は `ι_{ℕ→ℤ}(M)` 以下（全単射の補題の値の範囲）なので、前に掛かる `σ^x` の個数 `j.val` は `M` 以下
  have hjM : (j : ℕ) ≤ M := Nat.le_of_lt ((finIndexToZZ_le_inclusion_iff_val_lt M j M).1
    ((finIndexToZZ_bijective_onto_index_set M).2.1 j).2)
  exact commute_jwPrefix_of_commute_sigmaX (siteOp j A) (j : ℕ) hjM
    (fun i hi => siteOp_mul_comm
      (fun he => absurd (congrArg (finIndexToZZ M) he)
        (ne_of_gt ((finIndexToZZ_lt_iff_val_lt M _ j).2 hi))) A pauliX)
                                                          -- `distinct_site_pauli_matrices_commute`（人手のサイト `i+1 < j+1` なので相異なる）

/-- 人手の「`σ_r^x⋯σ_1^x = σ_1^x⋯σ_r^x`」（人手の添字）: `distinct_site_pauli_matrices_commute`（Lean のサイト `r` と `i < r`。人手のサイト `r+1` と `i+1 ≤ r`）の反復適用（`r` の帰納法）。 -/
theorem revSiteProduct_sigmaX_eq_jwPrefix : ∀ r : ℕ, r ≤ M →
    revSiteProduct (sigmaXAt M) r = jwPrefix M r
  | 0, _ => by rw [jwPrefix_zero]; rfl                                        -- 空の積は `I`
  | r + 1, h =>
    calc revSiteProduct (sigmaXAt M) (r + 1)
        = sigmaX ⟨r, h⟩ * revSiteProduct (sigmaXAt M) r := by
          show sigmaXAt M r * _ = _; rw [sigmaXAt_of_lt h]                   -- 逆順の積の定義
      _ = sigmaX ⟨r, h⟩ * jwPrefix M r := by
          rw [revSiteProduct_sigmaX_eq_jwPrefix r (Nat.le_of_succ_le h)]     -- 帰納法の仮定
      _ = jwPrefix M r * sigmaX ⟨r, h⟩ :=
          commute_jwPrefix_of_commute_sigmaX (sigmaX ⟨r, h⟩) r (Nat.le_of_succ_le h)
            (fun i hi => siteOp_mul_comm
              (fun he => absurd (congrArg (finIndexToZZ M) he)
                (ne_of_gt ((finIndexToZZ_lt_iff_val_lt M _ ⟨r, h⟩).2 hi))) pauliX pauliX)
                                                          -- `distinct_site_pauli_matrices_commute`（人手のサイト `i+1 < r+1` なので相異なる）
      _ = jwPrefix M (r + 1) := (jwPrefix_succ r h).symm                       -- `P_{r+1} = P_rσ_{r+1}^x`

/-- **人手 `check_number_operator_is_hermitian` の (1) の `Z_j^*` の 5 行の鎖**（第 `j` サイトの因子 `A` と `(σ_j^A)^* = σ_j^A` について。
`Z_j` は `A → σ^z`、`Y_j` は `A → σ^y`）。 -/
theorem jw_conjTranspose_of_siteOp_conjTranspose_eq (j : Fin M) {A : Matrix (Fin 2) (Fin 2) ℂ}
    (hA : (siteOp j A)ᴴ = siteOp j A) :
    (jwPrefix M (j : ℕ) * siteOp j A)ᴴ = jwPrefix M (j : ℕ) * siteOp j A := by
  -- 人手の添字 `finIndexToZZ M j` は `ι_{ℕ→ℤ}(M)` 以下（全単射の補題の値の範囲）なので、前に掛かる `σ^x` の個数 `j.val` は `M` 以下
  have hjM : (j : ℕ) ≤ M := Nat.le_of_lt ((finIndexToZZ_le_inclusion_iff_val_lt M j M).1
    ((finIndexToZZ_bijective_onto_index_set M).2.1 j).2)
  calc (jwPrefix M (j : ℕ) * siteOp j A)ᴴ
      = (siteOp j A)ᴴ * revSiteProduct (fun i => (sigmaXAt M i)ᴴ) (j : ℕ) := by
        rw [conjTranspose_mul_tensorPow, jwPrefix_conjTranspose (j : ℕ) hjM]
                                                          -- `star_preserves_norm_and_limits` (1) の `(XW)^* = W^*X^*` の反復適用
    _ = siteOp j A * revSiteProduct (sigmaXAt M) (j : ℕ) := by
        rw [hA, revSiteProduct_sigmaXAt_conjTranspose (j : ℕ) hjM]   -- `(σ_k^a)^* = σ_k^a`
    _ = jwPrefix M (j : ℕ) * siteOp j A := by
        rw [revSiteProduct_sigmaX_eq_jwPrefix (j : ℕ) hjM, siteOp_mul_jwPrefix]
                                                          -- `distinct_site_pauli_matrices_commute` の反復適用

/-- **人手 `check_number_operator_is_hermitian` の (1) の `Z_j^* = Z_j`**。 -/
theorem Z_conjTranspose (m : Fin M) : (Z m)ᴴ = Z m :=
  calc (Z m)ᴴ
      = (jwPrefix M (m : ℕ) * siteOp m pauliZ)ᴴ := by rw [Z]; rfl   -- `def_jordan_wigner_Z_matrices`
    _ = jwPrefix M (m : ℕ) * siteOp m pauliZ :=
        jw_conjTranspose_of_siteOp_conjTranspose_eq m (sigmaZ_conjTranspose m)     -- 2〜4 行目（`A → σ^z`）
    _ = Z m := by rw [Z]; rfl                                       -- `def_jordan_wigner_Z_matrices`

/-- **人手 `check_number_operator_is_hermitian` の (1) の `Y_j^* = Y_j`**（`σ_j^z` を `σ_j^y` に替えた同じ計算）。 -/
theorem Y_conjTranspose (m : Fin M) : (Y m)ᴴ = Y m :=
  calc (Y m)ᴴ
      = (jwPrefix M (m : ℕ) * siteOp m pauliY)ᴴ := by rw [Y]; rfl   -- `def_jordan_wigner_Y_matrices`
    _ = jwPrefix M (m : ℕ) * siteOp m pauliY :=
        jw_conjTranspose_of_siteOp_conjTranspose_eq m (sigmaY_conjTranspose m)     -- 2〜4 行目（`A → σ^y`）
    _ = Y m := by rw [Y]; rfl                                       -- `def_jordan_wigner_Y_matrices`

end Herm

/-! ## `exp` の正定値性（原文 `exp_hermitian_is_positive_definite`） -/

section PosDef

/-- **原文 `exp_hermitian_is_positive_definite`**: エルミート行列の `exp` はエルミートかつ正定値。

原文は `T := exp(S/2)` について `exp(S) = T^*(IT)` と書き、`I` が正定値であること（`identity_matrix_is_positive_definite`）と
`T' := exp(-S/2)` が `T'T = I` を満たすこと（`exp_of_negative_is_left_inverse`）から `congruence_preserves_positive_definite` で示す。
Lean も同じ段で示す: `I` の正定値は `identity_matrix_is_positive_definite_tensorPow`、`T'T = I` は `matExp_neg_mul_matExp_tensorPow`、
合同は `congruence_preserves_positive_definite_tensorPow`（`A → I`, `B → T`, `B' → T'`）を引く。
人手の `H+H=S` の成分の鎖は `hdouble` の8段で、複素数の分配律と乗法の単位元を
`complex_numbers_form_a_field_add_mul`・`complex_numbers_form_a_field_one_mul` で引く。人手の `H := (1/2)_ℂ S` の `H^* = H`（`real_multiple_of_hermitian_is_hermitian` の `α = 1/2`）と、`T^* = T`（`exp_of_hermitian_is_hermitian` を
`H` に当てはめる）は、それぞれの具体版 `real_multiple_isHermitian_tensorPow`・`matExp_conjTranspose_of_conjTranspose_eq` を引き、
人手の `exp(H)exp(H) = exp(H+H)`（`theorem_exp_product` の `K = ℂ`）はその具体版 `matrix_exp_product` を引く。 -/
theorem posDef_exp_of_isHermitian {M : ℕ} (hd : 1 ≤ Fintype.card (Conf M)) {S : TensorPow M} (hS : S.IsHermitian) :
    IsPositiveDefiniteTensorPow hd (NormedSpace.exp S) := by
  -- 人手の `H := (1/2)_ℂ S`（`inclusion_rr_to_cc`）
  set X : TensorPow M := ((1 / 2 : ℝ) : ℂ) • S with hX
  -- 人手の `H^* = H`（`real_multiple_of_hermitian_is_hermitian` の `α = 1/2`）
  have hhalf : X.IsHermitian := real_multiple_isHermitian_tensorPow (1 / 2) hS
  have hdouble : X + X = S := by
    apply Matrix.ext
    intro i j
    calc
      (X + X) i j = X i j + X i j := Matrix.add_apply _ _ _ _
      _ = (((1 / 2 : ℝ) : ℂ) * S i j) + (((1 / 2 : ℝ) : ℂ) * S i j) := by
        simp only [hX, Matrix.smul_apply, smul_eq_mul]
      _ = ((((1 / 2 : ℝ) : ℂ) + ((1 / 2 : ℝ) : ℂ)) * S i j) :=
        (complex_numbers_form_a_field_add_mul _ _ _).symm
      _ = ((⟨(1 / 2 : ℝ), 0⟩ : ℂ) + ⟨(1 / 2 : ℝ), 0⟩) * S i j := rfl
      _ = (⟨(1 / 2 : ℝ) + (1 / 2 : ℝ), 0 + 0⟩ : ℂ) * S i j := by
        rw [complex_mk_add_mk]
      _ = (⟨(1 : ℝ), 0⟩ : ℂ) * S i j := by norm_num
      _ = (1 : ℂ) * S i j := rfl
      _ = S i j := complex_numbers_form_a_field_one_mul _
  set T : TensorPow M := NormedSpace.exp X with hTdef
  -- 人手 `T^* = T`（`exp_of_hermitian_is_hermitian`、`S → H = S/2`）
  have hT : Tᴴ = T := by
    rw [hTdef]
    exact matExp_conjTranspose_of_conjTranspose_eq hd X hhalf
  -- 人手 `T'T = I`（`exp_of_negative_is_left_inverse` を `H` に当てはめる。`T' := exp(-H)`）
  have hT' : matExp (-X) * T = 1 := by
    rw [hTdef]
    exact matExp_neg_mul_matExp_tensorPow X
  -- 人手の主の鎖 `exp(S) = exp(H+H) = exp(H)exp(H) = TT = T^*T = T^*(IT)`
  have hchain : NormedSpace.exp S = Tᴴ * (1 * T) :=
    calc NormedSpace.exp S
        = NormedSpace.exp (X + X) := by rw [hdouble]                -- `H+H = S`
      _ = NormedSpace.exp X * NormedSpace.exp X :=
        (matrix_exp_product X X rfl).symm                       -- `theorem_exp_product`
      _ = T * T := by rw [hTdef]                                -- `T` の定義
      _ = Tᴴ * T := by rw [hT]                                   -- `T^* = T`
      _ = Tᴴ * (1 * T) := by rw [identity_matrix_mul_tensorPow] -- `identity_matrix_is_left_unit_of_mat_mult`
  -- 人手 `identity_matrix_is_positive_definite` より `I` は正定値、`T'T = I` なので
  -- `congruence_preserves_positive_definite`（`A = I`, `B = T`, `B' = T'`）より `T^*(IT)` は正定値
  rw [hchain]
  exact congruence_preserves_positive_definite_tensorPow (identity_matrix_is_positive_definite_tensorPow hd) hT'

end PosDef

end Ising2D
