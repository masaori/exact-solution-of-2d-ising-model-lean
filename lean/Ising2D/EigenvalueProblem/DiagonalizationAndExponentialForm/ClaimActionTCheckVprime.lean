/-
# `T_{(V̌')}` の `ψ̌` への作用

対応する人手証明のラベル: `action_of_T_check_Vprime_on_check_psi`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_006_claim_action_T_check_Vprime`）

**必要十分版**は 2 本ある（いずれも同じラベル）:

* `Ising2D/NecSuf/FermionLadder.lean` — Step 1, 1' と準備 5・Step 2, 2'（CAR から出る梯子作用）
* `Ising2D/NecSuf/ExpEigenvector.lean` — Step 3〜6（`ad X` の固有ベクトルは
  `exp` 共役の固有ベクトル）

`X̌` が必要十分版の `NecSuf.carHam` の特殊化であることは導出 `ClaimActionTCheckVprimeFromNecSuf.lean` が述べる。

## 人手証明の Step との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備 1〜5（`[X̌, W] = Σ_ν g_ν [P_ν, W]`） | `lie_checkX_eq_sum` |
| Step 1 | `lie_checkPsiDagPair_checkPsiDag` |
| Step 1' | `lie_checkPsiDagPair_checkPsi` |
| Step 2 | `lie_checkX_checkPsiDag` |
| Step 2' | `lie_checkX_checkPsi` |
| Step 3〜5（一般の `W`, `c`） | `matExp_mul_eq_mul_matExp_add_smul_one`（移項・冪の帰納法・部分和の極限） |
| Step 6（一般の `W`, `c`） | `matExp_conj_eigen_of_scalar_of_exp_product`（準備 8 は `add_smul_one_mul_neg_comm`・`add_smul_one_add_neg`、積公式は `theorem_exp_product` の具体版 `matrix_exp_product`） |
| 結論（`W → ψ̌`, `c → ±γ` の当てはめ） | `TCheckVprime_checkPsiDag` / `TCheckVprime_checkPsi` |

和 `Σ_{ν ∈ 𝓜̌}` は `Fin M` の上の和で、`ν = finIndexToZZ M j` と読む。`M+1-ν` は `Fin.rev j` にあたる
（`checkIdx_rev`）。

Step 3〜5 の極限は `matExp_hasSum` で読む。指数関数の級数の収束は本文の `def_exp` に対応する。
`action_of_T_check_Vprime_on_check_psi` の主の宣言 `TCheckVprime_checkPsi_pair`（`ClaimCheckFermiResultsUnconditional.lean`）は
`matExp_conj_eigen_of_scalar_of_exp_product` を通る。`matExp_conj_eigen`・`TCheckVprime_checkPsiDag`・`TCheckVprime_checkPsi` は
`TVPlus_eq_TCheckVprime_on_checkZY` が使う版で、Step 6 の積公式を mathlib の `Matrix.exp_add_of_commute` で受ける
`matExp_conj_eigen_of_scalar` を通る。

## 015 章への依存（**仮定として受け取る**）

* 重み `γ(θ̃_μ)` は任意の `g : ℤ → ℂ` として持つ（`Ising2D.checkX` の引数）。
* 人手証明が使う `γ` の性質は `periodicity_of_check_fermi` (3) の
  `γ(θ̃_{M+1-μ}) = γ(θ̃_μ)` ただ 1 つで、仮定 `hgconj` として明示する。
* `gamma_2_theta_tilde_nonzero`（015 章）は仮定 `hga` として明示する。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixPlusDifferenceCancels
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct

namespace Ising2D

open NormedSpace

variable {M : ℕ}

/-! ## Step 3〜6: `ad X` の固有ベクトルは `exp` 共役の固有ベクトル（具体版） -/

set_option backward.isDefEq.respectTransparency false in
/-- 人手証明の Step 3〜5（一般の `W`, `c`）: `[X, a] = c a ⟹ exp(X) a = a exp(X + cI)`。 -/
theorem matExp_mul_eq_mul_matExp_add_smul_one {X a : TensorPow M} {c : ℂ}
    (h : X * a - a * X = c • a) :
    matExp X * a = a * matExp (X + c • (1 : TensorPow M)) := by
  letI : NormedRing (TensorPow M) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (TensorPow M) := Matrix.frobeniusNormedAlgebra
  let Y : TensorPow M := X + c • 1
  -- Step 3: 交換子の等式を `Xa = a(X + cI)` に移項する。
  have hmove : X * a = a * Y := by
    change X * a = a * (X + c • 1)
    calc
      X * a = a * X + (X * a - a * X) := (add_sub_cancel_tensorPow (a * X) (X * a)).symm
      _ = a * X + c • a := by rw [h]
      _ = a * X + c • (a * 1) := by rw [mul_one]
      _ = a * X + a * (c • 1) := by rw [mul_smul_matrix_tensorPow]
      _ = a * (X + c • 1) := (mul_add_matrix_tensorPow a X (c • 1)).symm
  -- Step 4: 同じ等式を冪について帰納する。
  have hpow : ∀ n : ℕ, X ^ n * a = a * Y ^ n := by
    intro n
    induction n with
    | zero =>
        calc
          X ^ 0 * a = (1 : TensorPow M) * a := by rw [pow_zero]
          _ = a := identity_matrix_mul_tensorPow a
          _ = a * (1 : TensorPow M) := (mul_identity_matrix_tensorPow a).symm
          _ = a * Y ^ 0 := by rw [pow_zero]
    | succ n ih =>
        calc
          X ^ (n + 1) * a = (X ^ n * X) * a := by rw [pow_succ]
          _ = X ^ n * (X * a) := mat_mult_associative_tensorPow _ _ _
          _ = X ^ n * (a * Y) := by rw [hmove]
          _ = (X ^ n * a) * Y := (mat_mult_associative_tensorPow _ _ _).symm
          _ = (a * Y ^ n) * Y := by rw [ih]
          _ = a * (Y ^ n * Y) := mat_mult_associative_tensorPow _ _ _
          _ = a * Y ^ (n + 1) := by rw [pow_succ]
  -- Step 5: 部分和の等式とその両辺の極限。
  have hsum_mul (N : ℕ) (f : ℕ → TensorPow M) :
      (∑ n ∈ Finset.range N, f n) * a = ∑ n ∈ Finset.range N, f n * a := by
    induction N with
    | zero => simp
    | succ N ih =>
        rw [Finset.sum_range_succ, Finset.sum_range_succ]
        calc
          ((∑ n ∈ Finset.range N, f n) + f N) * a
              = (∑ n ∈ Finset.range N, f n) * a + f N * a := add_mul_matrix_tensorPow _ _ _
          _ = (∑ n ∈ Finset.range N, f n * a) + f N * a := by rw [ih]
  have hmul_sum (N : ℕ) (f : ℕ → TensorPow M) :
      a * (∑ n ∈ Finset.range N, f n) = ∑ n ∈ Finset.range N, a * f n := by
    induction N with
    | zero => simp
    | succ N ih =>
        rw [Finset.sum_range_succ, Finset.sum_range_succ]
        calc
          a * ((∑ n ∈ Finset.range N, f n) + f N)
              = a * (∑ n ∈ Finset.range N, f n) + a * f N := mul_add_matrix_tensorPow _ _ _
          _ = (∑ n ∈ Finset.range N, a * f n) + a * f N := by rw [ih]
  have hpartial (N : ℕ) :
      (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a =
        a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) := by
    calc
      (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a
          = ∑ n ∈ Finset.range N, (((n.factorial : ℂ))⁻¹ • X ^ n) * a := hsum_mul N _
      _ = ∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (X ^ n * a) := by
          apply Finset.sum_congr rfl
          intro n _
          exact smul_mul_matrix_tensorPow _ _ _
      _ = ∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (a * Y ^ n) := by
          apply Finset.sum_congr rfl
          intro n _
          rw [hpow]
      _ = ∑ n ∈ Finset.range N, a * (((n.factorial : ℂ))⁻¹ • Y ^ n) := by
          apply Finset.sum_congr rfl
          intro n _
          exact (mul_smul_matrix_tensorPow _ _ _).symm
      _ = a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) := (hmul_sum N _).symm
  have hX := (matExp_hasSum X).tendsto_sum_nat
  have hY := (matExp_hasSum Y).tendsto_sum_nat
  have hlimX : Filter.Tendsto
      (fun N => (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a)
      Filter.atTop (nhds (matExp X * a)) := by
    have hn := (tendsto_iff_norm_sub_tendsto_zero).mp hX
    apply (tendsto_iff_norm_sub_tendsto_zero).mpr
    have hb (N : ℕ) :
        ‖(∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a - matExp X * a‖ ≤
          ‖(∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) - matExp X‖ * ‖a‖ := by
      rw [← Matrix.sub_mul]
      exact Matrix.frobenius_norm_mul _ _
    have hzero := hn.mul_const ‖a‖
    simpa using squeeze_zero (fun N => norm_nonneg _) hb (by simpa using hzero)
  have hlimY : Filter.Tendsto
      (fun N => a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n))
      Filter.atTop (nhds (a * matExp Y)) := by
    have hn := (tendsto_iff_norm_sub_tendsto_zero).mp hY
    apply (tendsto_iff_norm_sub_tendsto_zero).mpr
    have hb (N : ℕ) :
        ‖a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) - a * matExp Y‖ ≤
          ‖a‖ * ‖(∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) - matExp Y‖ := by
      rw [← Matrix.mul_sub]
      exact Matrix.frobenius_norm_mul _ _
    have hzero := hn.const_mul ‖a‖
    simpa using squeeze_zero (fun N => norm_nonneg _) hb (by simpa using hzero)
  apply tendsto_nhds_unique hlimX
  exact hlimY.congr' (Filter.Eventually.of_forall fun N => (hpartial N).symm)

/-- 人手証明の Step 6 の準備 8 の可換性: `(X + cI)(-X) = (-X)(X + cI)`。 -/
theorem add_smul_one_mul_neg_comm (X : TensorPow M) (c : ℂ) :
    (X + c • (1 : TensorPow M)) * (-X) = (-X) * (X + c • 1) := by
  have hscalarcomm : (c • (1 : TensorPow M)) * (-X) = (-X) * (c • 1) := by
    calc
      (c • (1 : TensorPow M)) * (-X) = c • ((1 : TensorPow M) * (-X)) := smul_mul_matrix_tensorPow _ _ _
      _ = c • (-X) := by rw [identity_matrix_mul_tensorPow]
      _ = c • ((-X) * (1 : TensorPow M)) := by rw [mul_identity_matrix_tensorPow]
      _ = (-X) * (c • (1 : TensorPow M)) := (mul_smul_matrix_tensorPow _ _ _).symm
  calc
    (X + c • 1) * (-X) = X * (-X) + (c • 1) * (-X) := add_mul_matrix_tensorPow _ _ _
    _ = -(X * X) + (c • 1) * (-X) := by rw [mul_neg_matrix_tensorPow]
    _ = -(X * X) + (-X) * (c • 1) := by rw [hscalarcomm]
    _ = (-X) * X + (-X) * (c • 1) := by rw [← neg_mul_matrix_tensorPow X X]
    _ = (-X) * (X + c • 1) := (mul_add_matrix_tensorPow _ _ _).symm

/-- 人手証明の Step 6 の準備 8 の和: `(X + cI) + (-X) = cI`。 -/
theorem add_smul_one_add_neg (X : TensorPow M) (c : ℂ) :
    (X + c • (1 : TensorPow M)) + -X = c • (1 : TensorPow M) := by
  calc
    (X + c • 1) + -X = -X + (X + c • 1) := add_comm_tensorPow _ _
    _ = -X + (c • 1 + X) := by rw [add_comm_tensorPow X (c • 1)]
    _ = -X + (c • 1 + -(-X)) := by rw [neg_neg_tensorPow]
    _ = -X + (c • 1 - (-X)) := by rw [sub_eq_add_neg_tensorPow]
    _ = c • 1 := add_sub_cancel_tensorPow (-X) (c • 1)

set_option backward.isDefEq.respectTransparency false in
/-- **人手証明の Step 3〜6（一般の `W`, `c`）の具体版**: `[X, a] = c a ⟹ exp(X) a exp(-X) = e^c a`。
Step 6 の `exp(X + cI)exp(-X) = exp((X + cI) + (-X))` は `theorem_exp_product` の具体版 `matrix_exp_product`。 -/
theorem matExp_conj_eigen_of_scalar_of_exp_product {X a : TensorPow M} {c : ℂ}
    (h : X * a - a * X = c • a)
    (hscalar : matExp (c • (1 : TensorPow M)) = Complex.exp c • 1) :
    matExp X * a * matExp (-X) = Complex.exp c • a := by
  calc
    matExp X * a * matExp (-X) = (a * matExp (X + c • 1)) * matExp (-X) := by rw [matExp_mul_eq_mul_matExp_add_smul_one h]
    _ = a * (matExp (X + c • 1) * matExp (-X)) := mat_mult_associative_tensorPow _ _ _
    _ = a * matExp ((X + c • 1) + -X) := by
      congr 1
      -- `theorem_exp_product`（`A → X + cI`、`B → -X`）と準備 8 の可換性
      exact matrix_exp_product (X + c • 1) (-X) (add_smul_one_mul_neg_comm X c)
    _ = a * matExp (c • (1 : TensorPow M)) := by rw [add_smul_one_add_neg]
    _ = a * (Complex.exp c • (1 : TensorPow M)) := by rw [hscalar]
    _ = Complex.exp c • (a * (1 : TensorPow M)) := mul_smul_matrix_tensorPow _ _ _
    _ = Complex.exp c • a := by rw [mul_identity_matrix_tensorPow]

set_option backward.isDefEq.respectTransparency false in
/-- Step 3〜6 の、Step 6 の積公式を mathlib の `Matrix.exp_add_of_commute` で受ける版（`matExp_conj_eigen` が使う）。 -/
theorem matExp_conj_eigen_of_scalar {X a : TensorPow M} {c : ℂ}
    (h : X * a - a * X = c • a)
    (hscalar : matExp (c • (1 : TensorPow M)) = Complex.exp c • 1) :
    matExp X * a * matExp (-X) = Complex.exp c • a := by
  calc
    matExp X * a * matExp (-X) = (a * matExp (X + c • 1)) * matExp (-X) := by rw [matExp_mul_eq_mul_matExp_add_smul_one h]
    _ = a * (matExp (X + c • 1) * matExp (-X)) := mat_mult_associative_tensorPow _ _ _
    _ = a * matExp ((X + c • 1) + -X) := by
      congr 1
      exact (Matrix.exp_add_of_commute (X + c • 1) (-X) (add_smul_one_mul_neg_comm X c)).symm
    _ = a * matExp (c • (1 : TensorPow M)) := by rw [add_smul_one_add_neg]
    _ = a * (Complex.exp c • (1 : TensorPow M)) := by rw [hscalar]
    _ = Complex.exp c • (a * (1 : TensorPow M)) := mul_smul_matrix_tensorPow _ _ _
    _ = Complex.exp c • a := by rw [mul_identity_matrix_tensorPow]

set_option backward.isDefEq.respectTransparency false in
/-- 汎用のスカラー行列指数を級数の冪・部分和・極限から得る版。 -/
theorem matExp_conj_eigen {X a : TensorPow M} {c : ℂ} (h : X * a - a * X = c • a) :
    matExp X * a * matExp (-X) = Complex.exp c • a := by
  letI : NormedRing (TensorPow M) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (TensorPow M) := Matrix.frobeniusNormedAlgebra
  have hscalar : matExp (c • (1 : TensorPow M)) = Complex.exp c • (1 : TensorPow M) := by
    have hpowScalar (n : ℕ) : (c • (1 : TensorPow M)) ^ n = c ^ n • (1 : TensorPow M) := by
      induction n with
      | zero =>
          calc
            (c • (1 : TensorPow M)) ^ 0 = (1 : TensorPow M) := pow_zero _
            _ = (1 : ℂ) • (1 : TensorPow M) := (one_smul_tensorPow _).symm
            _ = c ^ 0 • (1 : TensorPow M) := by rw [pow_zero]
      | succ n ih =>
          calc
            (c • (1 : TensorPow M)) ^ (n + 1)
                = (c • (1 : TensorPow M)) ^ n * (c • 1) := pow_succ _ _
            _ = (c ^ n • (1 : TensorPow M)) * (c • 1) := by rw [ih]
            _ = c ^ n • ((1 : TensorPow M) * (c • 1)) := smul_mul_matrix_tensorPow _ _ _
            _ = c ^ n • (c • (1 : TensorPow M)) := by rw [identity_matrix_mul_tensorPow]
            _ = (c ^ n * c) • (1 : TensorPow M) := scalar_multiple_is_associative_tensorPow _ _ _
            _ = c ^ (n + 1) • (1 : TensorPow M) := by rw [pow_succ]
    have hpartialScalar (N : ℕ) :
        (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (c • (1 : TensorPow M)) ^ n) =
          (∑ n ∈ Finset.range N, c ^ n / (n.factorial : ℂ)) • (1 : TensorPow M) := by
      calc
        (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (c • (1 : TensorPow M)) ^ n)
            = ∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (c ^ n • (1 : TensorPow M)) := by
                apply Finset.sum_congr rfl
                intro n _
                rw [hpowScalar]
        _ = ∑ n ∈ Finset.range N, (((n.factorial : ℂ))⁻¹ * c ^ n) • (1 : TensorPow M) := by
              apply Finset.sum_congr rfl
              intro n _
              exact scalar_multiple_is_associative_tensorPow _ _ _
        _ = ∑ n ∈ Finset.range N, (c ^ n / (n.factorial : ℂ)) • (1 : TensorPow M) := by
              apply Finset.sum_congr rfl
              intro n _
              rw [inv_mul_eq_div]
        _ = (∑ n ∈ Finset.range N, c ^ n / (n.factorial : ℂ)) • (1 : TensorPow M) := by
              rw [Finset.sum_smul]
    have hmatrix := (matExp_hasSum (c • (1 : TensorPow M))).tendsto_sum_nat
    have hcomplex : Filter.Tendsto
        (fun N => ∑ n ∈ Finset.range N, c ^ n / (n.factorial : ℂ))
        Filter.atTop (nhds (Complex.exp c)) := by
      have h := NormedSpace.expSeries_div_hasSum_exp c
      rw [← Complex.exp_eq_exp_ℂ] at h
      exact h.tendsto_sum_nat
    exact tendsto_nhds_unique
      (hmatrix.congr' (Filter.Eventually.of_forall hpartialScalar))
      (hcomplex.smul_const (1 : TensorPow M))
  exact matExp_conj_eigen_of_scalar h hscalar

/-! ## 準備 5: `X̌` との交換子の展開 -/

variable (K : IsingConst) (g : ℤ → ℂ)

/-- **人手証明の準備 5**: `[X̌, W] = Σ_ν g_ν [P_ν, W]`（`P_ν = ψ̌_ν^† ψ̌_{M+1-ν}`、和は `ν ∈ 𝓜̌`）。 -/
theorem lie_checkX_eq_sum (W : TensorPow M) :
    checkX K M g * W - W * checkX K M g
      = ∑ j : Fin M, g (finIndexToZZ M j) •
          ((checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)) * W
            - W * (checkPsiDag K M (finIndexToZZ M j)
                * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))) := by
  set U : TensorPow M := (1 / 2 : ℂ) • (1 : TensorPow M) with hU
  -- 準備 1: `U W = W U`
  have hUW : U * W = W * U := by
    calc U * W = (1 / 2 : ℂ) • ((1 : TensorPow M) * W) := smul_mul_matrix_tensorPow _ _ _
      _ = (1 / 2 : ℂ) • W := by rw [identity_matrix_mul_tensorPow]
      _ = (1 / 2 : ℂ) • (W * (1 : TensorPow M)) := by rw [mul_identity_matrix_tensorPow]
      _ = W * U := (mul_smul_matrix_tensorPow _ _ _).symm
  -- `[C_ν, W] = g_ν [P_ν, W]`（`C_ν = g_ν (P_ν - U)`）
  have hterm : ∀ (c : ℂ) (P : TensorPow M),
      (c • (P - U)) * W - W * (c • (P - U)) = c • (P * W - W * P) := by
    intro c P
    calc (c • (P - U)) * W - W * (c • (P - U))
        = c • ((P - U) * W) - W * (c • (P - U)) := by
          rw [smul_mul_matrix_tensorPow]                  -- `scalar_multiple_factors_out_of_left_factor`
      _ = c • ((P - U) * W) - c • (W * (P - U)) := by
          rw [mul_smul_matrix_tensorPow]                  -- `scalar_multiple_factors_out_of_right_factor`
      _ = c • (P * W - U * W) - c • (W * (P - U)) := by
          rw [Matrix.sub_mul]                             -- 準備 2 の第 1 式
      _ = c • (P * W - U * W) - c • (W * P - W * U) := by
          rw [Matrix.mul_sub]                             -- 準備 2 の第 2 式
      _ = c • (P * W - U * W) - c • (W * P - U * W) := by
          rw [hUW]                                        -- 準備 1 を右辺から左辺へ
      _ = c • ((P * W - U * W) - (W * P - U * W)) := by
          exact (smul_sub_tensorPow _ _ _).symm           -- `scalar_multiple_distributes_over_matrix_difference`
      _ = c • (P * W - W * P) := by
          rw [sub_sub_sub_cancel_right]                   -- 準備 3
  calc checkX K M g * W - W * checkX K M g
      = (∑ j : Fin M, g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) * W
          - W * (∑ j : Fin M, g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) :=
        rfl                                               -- `def_check_Vprime` の `X̌` を 2 か所へ同時適用
    _ = (∑ j : Fin M, (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) * W)
          - W * (∑ j : Fin M, g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) := by
        rw [Finset.sum_mul]                               -- `finite_sum_of_matrices_distributes_in_left_factor`
    _ = (∑ j : Fin M, (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) * W)
          - (∑ j : Fin M, W * (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U))) := by
        rw [Finset.mul_sum]                               -- `finite_sum_of_matrices_distributes_in_right_factor`
    _ = ∑ j : Fin M, ((g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) * W
          - W * (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U))) := by
        rw [Finset.sum_sub_distrib]                       -- 準備 4 を右辺から左辺へ
    _ = _ := Finset.sum_congr rfl fun j _ => hterm _ _    -- `[C_ν, W]` の式を各項へ同時適用

/-! ## Step 1 / Step 1': 1 項ぶんの交換子 -/

/-- **人手証明の Step 1**: `[P_ν, ψ̌_μ^†] = δ_{μ,ν} ψ̌_ν^†`（`μ = finIndexToZZ M j₀`、`ν = finIndexToZZ M j`）。 -/
theorem lie_checkPsiDagPair_checkPsiDag (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0) (j j₀ : Fin M) :
    (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))
          * checkPsiDag K M (finIndexToZZ M j₀)
        - checkPsiDag K M (finIndexToZZ M j₀)
          * (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))
      = (if j = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j) := by
  set a := checkPsiDag K M (finIndexToZZ M j)
  set b := checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)
  set c := checkPsiDag K M (finIndexToZZ M j₀)
  -- `δ_{M+1-ν, M+1-μ} = δ_{μ,ν}`
  have hiff : ((M : ℤ) + 1 - finIndexToZZ M j = (M : ℤ) + 1 - finIndexToZZ M j₀) ↔ (j = j₀) := by
    rw [checkIdx_rev, checkIdx_eq_rev_iff]
    exact ⟨fun hh => Fin.rev_injective hh, fun hh => by rw [hh]⟩
  have hcb : acomm c b = (if j = j₀ then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := acomm_checkPsiDag_checkPsi K hM (checkIndex_checkIdx M j₀)
      (show CheckIndex M ((M : ℤ) + 1 - finIndexToZZ M j) by
        rw [checkIdx_rev]; exact checkIndex_checkIdx M (Fin.rev j))
      (hga _ (checkIndex_checkIdx M j₀))
    exact h.trans (by rw [if_congr hiff rfl rfl])
  have hac : acomm a c = 0 :=
    acomm_checkPsiDag_checkPsiDag K hM (checkIndex_checkIdx M j) (checkIndex_checkIdx M j₀)
      (hga _ (checkIndex_checkIdx M j))
  calc (a * b) * c - c * (a * b)
      = a * acomm b c - acomm a c * b := by
        simp only [acomm_def, Matrix.mul_add, Matrix.add_mul, Matrix.mul_assoc]; abel
                                                          -- `commutator_via_anticommutators`
    _ = a * acomm c b - acomm a c * b := by
        rw [acomm_comm b c]                               -- `def_matrix_anticommutator` と `matrix_sum_is_commutative`
    _ = a * ((if j = j₀ then (1 : ℂ) else 0) • (1 : TensorPow M)) - acomm a c * b := by
        rw [hcb]                                          -- `anticommutator_of_check_psi` の第 2 式
    _ = a * ((if j = j₀ then (1 : ℂ) else 0) • (1 : TensorPow M)) - 0 * b := by
        rw [hac]                                          -- `anticommutator_of_check_psi` の第 1 式
    _ = a * ((if j = j₀ then (1 : ℂ) else 0) • (1 : TensorPow M)) - 0 := by
        rw [zero_matrix_mul_tensorPow]                    -- `zero_matrix_is_left_zero_of_mat_mult`
    _ = a * ((if j = j₀ then (1 : ℂ) else 0) • (1 : TensorPow M)) := by
        rw [matrix_sub_zero_matrix_tensorPow]             -- `matrix_minus_zero_matrix`
    _ = (if j = j₀ then (1 : ℂ) else 0) • (a * (1 : TensorPow M)) := by
        rw [mul_smul_matrix_tensorPow]                    -- `scalar_multiple_factors_out_of_right_factor`
    _ = (if j = j₀ then (1 : ℂ) else 0) • a := by
        rw [mul_identity_matrix_tensorPow]                -- `identity_matrix_is_right_unit_of_mat_mult`

/-- **人手証明の Step 1'**: `[P_ν, ψ̌_μ] = -(δ_{μ,M+1-ν} ψ̌_{M+1-ν})`
（`μ = finIndexToZZ M j₀`、`ν = finIndexToZZ M j`。`μ = M+1-ν` は `j = Fin.rev j₀` と同値）。 -/
theorem lie_checkPsiDagPair_checkPsi (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0) (j j₀ : Fin M) :
    (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))
          * checkPsi K M (finIndexToZZ M j₀)
        - checkPsi K M (finIndexToZZ M j₀)
          * (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))
      = -((if j = Fin.rev j₀ then (1 : ℂ) else 0)
          • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)) := by
  set a := checkPsiDag K M (finIndexToZZ M j)
  set b := checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)
  set c := checkPsi K M (finIndexToZZ M j₀)
  have hmem : CheckIndex M ((M : ℤ) + 1 - finIndexToZZ M j) := by
    rw [checkIdx_rev]; exact checkIndex_checkIdx M (Fin.rev j)
  have hiff : (finIndexToZZ M j₀ = (M : ℤ) + 1 - finIndexToZZ M j) ↔ (j = Fin.rev j₀) := by
    rw [checkIdx_eq_rev_iff]
    constructor
    · intro hh; rw [hh, Fin.rev_rev]
    · intro hh; rw [hh, Fin.rev_rev]
  have hbc : acomm b c = 0 :=
    acomm_checkPsi_checkPsi K hM hmem (checkIndex_checkIdx M j₀) (hga _ hmem)
  have hac : acomm a c = (if j = Fin.rev j₀ then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := acomm_checkPsiDag_checkPsi K hM (checkIndex_checkIdx M j)
      (checkIndex_checkIdx M j₀) (hga _ (checkIndex_checkIdx M j))
    exact h.trans (by rw [if_congr hiff rfl rfl])
  calc (a * b) * c - c * (a * b)
      = a * acomm b c - acomm a c * b := by
        simp only [acomm_def, Matrix.mul_add, Matrix.add_mul, Matrix.mul_assoc]; abel
                                                          -- `commutator_via_anticommutators`
    _ = a * 0 - acomm a c * b := by rw [hbc]              -- `anticommutator_of_check_psi` の第 3 式
    _ = 0 - acomm a c * b := by
        rw [zero_matrix_is_right_zero_tensorPow]          -- `zero_matrix_is_right_zero_of_mat_mult`
    _ = 0 - ((if j = Fin.rev j₀ then (1 : ℂ) else 0) • (1 : TensorPow M)) * b := by
        rw [hac]                                          -- `anticommutator_of_check_psi` の第 2 式
    _ = 0 - (if j = Fin.rev j₀ then (1 : ℂ) else 0) • ((1 : TensorPow M) * b) := by
        rw [smul_mul_matrix_tensorPow]                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = 0 - (if j = Fin.rev j₀ then (1 : ℂ) else 0) • b := by
        rw [identity_matrix_mul_tensorPow]                -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = 0 + -((if j = Fin.rev j₀ then (1 : ℂ) else 0) • b) := by
        rw [sub_eq_add_neg_tensorPow]                     -- `matrix_difference_is_sum_with_negation`
    _ = -((if j = Fin.rev j₀ then (1 : ℂ) else 0) • b) := by
        rw [zero_matrix_plus_matrix_tensorPow]            -- `zero_matrix_plus_matrix`

/-! ## Step 2 / Step 2': `X̌` との交換子 -/

/-- **人手証明の準備 5 と Step 2**: `[X̌, ψ̌_μ^†] = γ(θ̃_μ) ψ̌_μ^†`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。 -/
theorem lie_checkX_checkPsiDag (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0) (j₀ : Fin M) :
    checkX K M g * checkPsiDag K M (finIndexToZZ M j₀)
        - checkPsiDag K M (finIndexToZZ M j₀) * checkX K M g
      = g (finIndexToZZ M j₀) • checkPsiDag K M (finIndexToZZ M j₀) := by
  calc checkX K M g * checkPsiDag K M (finIndexToZZ M j₀)
        - checkPsiDag K M (finIndexToZZ M j₀) * checkX K M g
      = ∑ j : Fin M, g (finIndexToZZ M j) •
          ((checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))
              * checkPsiDag K M (finIndexToZZ M j₀)
            - checkPsiDag K M (finIndexToZZ M j₀)
              * (checkPsiDag K M (finIndexToZZ M j)
                * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))) :=
        lie_checkX_eq_sum K g _                           -- 準備 5（`W → ψ̌_μ^†`）
    _ = ∑ j : Fin M, g (finIndexToZZ M j) •
          ((if j = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j)) :=
        Finset.sum_congr rfl fun j _ => by
          rw [lie_checkPsiDagPair_checkPsiDag K hM hga j j₀]   -- Step 1 を各項へ同時適用
    _ = g (finIndexToZZ M j₀) •
          ((if j₀ = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j₀)) := by
        refine finite_sum_of_matrices_with_single_nonzero_term
          (fun j : Fin M => g (finIndexToZZ M j) •
            ((if j = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j))) j₀ fun j hj => ?_
        rw [if_neg hj, zero_smul_tensorPow, smul_zero]
                                                          -- `finite_sum_of_matrices_with_single_nonzero_term`
    _ = g (finIndexToZZ M j₀) • ((1 : ℂ) • checkPsiDag K M (finIndexToZZ M j₀)) := by
        rw [if_pos rfl]                                   -- `def_kronecker_delta`
    _ = g (finIndexToZZ M j₀) • checkPsiDag K M (finIndexToZZ M j₀) := by
        rw [one_smul_tensorPow]                           -- `scalar_multiple_by_one`

/-- **人手証明の準備 5 と Step 2'**: `[X̌, ψ̌_μ] = -γ(θ̃_μ) ψ̌_μ`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。

`γ(θ̃_{M+1-μ}) = γ(θ̃_μ)`（人手証明の `periodicity_of_check_fermi` (3)）を仮定 `hgconj` として使う。 -/
theorem lie_checkX_checkPsi (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ) (j₀ : Fin M) :
    checkX K M g * checkPsi K M (finIndexToZZ M j₀)
        - checkPsi K M (finIndexToZZ M j₀) * checkX K M g
      = (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
  have hrr : (M : ℤ) + 1 - finIndexToZZ M (Fin.rev j₀) = finIndexToZZ M j₀ := by
    rw [checkIdx_rev, Fin.rev_rev]
  have hg : g (finIndexToZZ M (Fin.rev j₀)) = g (finIndexToZZ M j₀) := by
    rw [← checkIdx_rev]; exact hgconj _ (checkIndex_checkIdx M j₀)
  calc checkX K M g * checkPsi K M (finIndexToZZ M j₀)
        - checkPsi K M (finIndexToZZ M j₀) * checkX K M g
      = ∑ j : Fin M, g (finIndexToZZ M j) •
          ((checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))
              * checkPsi K M (finIndexToZZ M j₀)
            - checkPsi K M (finIndexToZZ M j₀)
              * (checkPsiDag K M (finIndexToZZ M j)
                * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))) :=
        lie_checkX_eq_sum K g _                           -- 準備 5（`W → ψ̌_μ`）
    _ = ∑ j : Fin M, g (finIndexToZZ M j) •
          (-((if j = Fin.rev j₀ then (1 : ℂ) else 0)
            • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))) :=
        Finset.sum_congr rfl fun j _ => by
          rw [lie_checkPsiDagPair_checkPsi K hM hga j j₀]      -- Step 1' を各項へ同時適用
    _ = g (finIndexToZZ M (Fin.rev j₀)) •
          (-((if Fin.rev j₀ = Fin.rev j₀ then (1 : ℂ) else 0)
            • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M (Fin.rev j₀)))) := by
        refine finite_sum_of_matrices_with_single_nonzero_term
          (fun j : Fin M => g (finIndexToZZ M j) •
            (-((if j = Fin.rev j₀ then (1 : ℂ) else 0)
              • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)))) (Fin.rev j₀) fun j hj => ?_
        rw [if_neg hj, zero_smul_tensorPow, neg_zero, smul_zero]
                                                          -- `finite_sum_of_matrices_with_single_nonzero_term`
    _ = g (finIndexToZZ M (Fin.rev j₀)) •
          (-((if Fin.rev j₀ = Fin.rev j₀ then (1 : ℂ) else 0) • checkPsi K M (finIndexToZZ M j₀))) := by
        rw [hrr]                                          -- ℤ で `M+1-(M+1-μ) = μ`
    _ = g (finIndexToZZ M (Fin.rev j₀)) • (-((1 : ℂ) • checkPsi K M (finIndexToZZ M j₀))) := by
        rw [if_pos rfl]                                   -- `def_kronecker_delta`
    _ = g (finIndexToZZ M (Fin.rev j₀)) • (-checkPsi K M (finIndexToZZ M j₀)) := by
        rw [one_smul_tensorPow]                           -- `scalar_multiple_by_one`
    _ = -(g (finIndexToZZ M (Fin.rev j₀)) • checkPsi K M (finIndexToZZ M j₀)) := by
        rw [smul_neg_matrix_tensorPow]                    -- `scalar_multiple_of_negated_matrix`
    _ = -(g (finIndexToZZ M j₀) • checkPsi K M (finIndexToZZ M j₀)) := by
        rw [hg]                                           -- `periodicity_of_check_fermi` (3)
    _ = (-1 : ℂ) • (g (finIndexToZZ M j₀) • checkPsi K M (finIndexToZZ M j₀)) := by
        rw [neg_eq_neg_one_smul_tensorPow]                -- `negation_is_scalar_multiple_by_minus_one`
    _ = ((-1 : ℂ) * g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
        rw [scalar_multiple_is_associative_tensorPow]     -- `scalar_multiple_is_associative`
    _ = (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
        rw [neg_one_mul]                                  -- `multiply_by_minus_one`

/-! ## 人手証明 `action_of_T_check_Vprime_on_check_psi` の結論 -/

/-- **主張の第 1 式**: `T_{(V̌')}(ψ̌_μ^†) = e^{+γ(θ̃_μ)} ψ̌_μ^†`。 -/
theorem TCheckVprime_checkPsiDag (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0) (j₀ : Fin M) :
    TConj (checkVprimeUnits K M g) (checkPsiDag K M (finIndexToZZ M j₀))
      = Complex.exp (g (finIndexToZZ M j₀)) • checkPsiDag K M (finIndexToZZ M j₀) := by
  rw [TConj_apply, checkVprimeUnits_val, checkVprimeUnits_inv, checkVprime]
  exact matExp_conj_eigen (lie_checkX_checkPsiDag K g hM hga j₀)

/-- **主張の第 2 式**: `T_{(V̌')}(ψ̌_μ) = e^{-γ(θ̃_μ)} ψ̌_μ`。 -/
theorem TCheckVprime_checkPsi (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ) (j₀ : Fin M) :
    TConj (checkVprimeUnits K M g) (checkPsi K M (finIndexToZZ M j₀))
      = Complex.exp (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
  rw [TConj_apply, checkVprimeUnits_val, checkVprimeUnits_inv, checkVprime]
  exact matExp_conj_eigen (lie_checkX_checkPsi K g hM hga hgconj j₀)

end Ising2D
