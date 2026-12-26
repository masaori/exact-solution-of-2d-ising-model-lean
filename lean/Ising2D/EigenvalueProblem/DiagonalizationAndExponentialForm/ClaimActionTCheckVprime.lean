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
| 準備 1〜5（`[X̌, W] = Σ_ν g_ν [P_ν, W]`） | `lie_checkX_eq_sum`（準備 1 は `ClaimTensorPowScalarIdentityCommutes.lean` の `scalar_identity_commutes_tensorPow` と `matrix_sub_eq_zero_iff_tensorPow`） |
| Step 1 | `lie_checkPsiDagPair_checkPsiDag`（1 段目の `commutator_via_anticommutators` は `ClaimTensorPowCommutatorViaAnticommutators.lean` の `matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow`） |
| Step 1' | `lie_checkPsiDagPair_checkPsi`（1 段目は Step 1 と同じ） |
| Step 2 | `lie_checkX_checkPsiDag` |
| Step 2' | `lie_checkX_checkPsi` |
| Step 3〜5（一般の `W`, `c`） | `matExp_mul_eq_mul_matExp_add_smul_one`（移項・冪の帰納法・部分和の極限） |
| Step 6（一般の `W`, `c`） | `matExp_conj_eigen_of_scalar`（準備 8 は `add_smul_one_mul_neg_comm`・`add_smul_one_add_neg`、積公式は `theorem_exp_product` の具体版 `matrix_exp_product`） |
| 結論（`W → ψ̌`, `c → ±γ` の当てはめ） | `TCheckVprime_checkPsiDag` / `TCheckVprime_checkPsi` |

和 `Σ_{ν ∈ 𝓜̌}` は `Fin M` の上の和で、`ν = finIndexToZZ M j` と読む。`M+1-ν` は `Fin.rev j` にあたる
（`checkIdx_rev`）。

Step 3〜5 の極限は本文の `def_exp` (1) の具体版 `matrix_exp_eq_limit_of_partial_sums` で読む。
Step 5 の積の極限は、本文が引く `matrix_multiplication_continuity`・`matrix_multiplication_continuity_in_right_factor` の
`Mat(2^{M_col}, ℂ)` の場合 `mul_right_tendsto_tensorPow`・`mul_left_tendsto_tensorPow` を引く。
`action_of_T_check_Vprime_on_check_psi` の主の宣言 `TCheckVprime_checkPsi_pair`（`ClaimCheckFermiActionsUnconditional.lean`）と、
一般の `g` で述べた `TCheckVprime_checkPsiDag`・`TCheckVprime_checkPsi`（`TVPlus_eq_TCheckVprime_on_checkZY` が引く）は、
どちらも `matExp_conj_eigen_of_scalar` を通る。

## 反交換関係の受け渡し

* 重み `γ(θ̃_μ)` は任意の `g : ℤ → ℂ` として持つ（`Ising2D.checkX` の引数）。
* 人手証明が使う `γ` の性質は `periodicity_of_check_fermi` (2) の
  `γ(θ̃_{M+1-μ}) = γ(θ̃_μ)` ただ 1 つで、仮定 `hgconj` として明示する。
* `anticommutator_of_check_psi` の三式を仮定 `hcar` として受け取り、Step 1・1′ で直接使う。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckVprime
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfDiagonalMatrix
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
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutatorViaAnticommutators
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowMatrixMultiplicationContinuity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfNegatedMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarIdentityCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixDifferenceZeroIffEqual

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
      _ = a * X + c • (a * 1) := by rw [mul_identity_matrix_tensorPow]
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
      (∑ n ∈ Finset.range (N + 1), f n) * a = ∑ n ∈ Finset.range (N + 1), f n * a := by
    simpa only [← Fin.sum_univ_eq_sum_range] using
      finite_sum_mul_of_matrices_tensorPow a N (fun n : Fin (N + 1) => f n)
  have hmul_sum (N : ℕ) (f : ℕ → TensorPow M) :
      a * (∑ n ∈ Finset.range (N + 1), f n) = ∑ n ∈ Finset.range (N + 1), a * f n := by
    simpa only [← Fin.sum_univ_eq_sum_range] using
      mul_finite_sum_of_matrices_tensorPow a N (fun n : Fin (N + 1) => f n)
  have hpartial (N : ℕ) :
      (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • X ^ n) * a =
        a * (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • Y ^ n) := by
    calc
      (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • X ^ n) * a
          = ∑ n ∈ Finset.range (N + 1), (((n.factorial : ℂ))⁻¹ • X ^ n) * a := hsum_mul N _
      _ = ∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • (X ^ n * a) := by
          apply Finset.sum_congr rfl
          intro n _
          exact smul_mul_matrix_tensorPow _ _ _
      _ = ∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • (a * Y ^ n) := by
          apply Finset.sum_congr rfl
          intro n _
          rw [hpow]
      _ = ∑ n ∈ Finset.range (N + 1), a * (((n.factorial : ℂ))⁻¹ • Y ^ n) := by
          apply Finset.sum_congr rfl
          intro n _
          exact (mul_smul_matrix_tensorPow _ _ _).symm
      _ = a * (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • Y ^ n) := (hmul_sum N _).symm
  -- `def_exp` (1) の `exp(X) = lim_{N→∞} S_N(X)`（具体版 `matrix_exp_eq_limit_of_partial_sums`）
  have hX : Filter.Tendsto (fun N => ∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • X ^ n)
      Filter.atTop (nhds (matExp X)) :=
    matrix_exp_eq_limit_of_partial_sums X
  have hY : Filter.Tendsto (fun N => ∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • Y ^ n)
      Filter.atTop (nhds (matExp Y)) :=
    matrix_exp_eq_limit_of_partial_sums Y
  -- `S_N(X)W → exp(X)W`（`matrix_multiplication_continuity` の `n → 2^{M_col}`。`A_N → S_N(X)`、`A → exp(X)`、`B → W`）
  have hlimX : Filter.Tendsto
      (fun N => (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • X ^ n) * a)
      Filter.atTop (nhds (matExp X * a)) :=
    (tendsto_iff_norm_sub_tendsto_zero).mpr
      (mul_right_tendsto_tensorPow a _ (matExp X) ((tendsto_iff_norm_sub_tendsto_zero).mp hX))
  -- `WS_N(X + cI) → W exp(X + cI)`（`matrix_multiplication_continuity_in_right_factor` の `n → 2^{M_col}`。
  -- `A_N → S_N(X + cI)`、`A → exp(X + cI)`、`B → W`）
  have hlimY : Filter.Tendsto
      (fun N => a * (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • Y ^ n))
      Filter.atTop (nhds (a * matExp Y)) :=
    (tendsto_iff_norm_sub_tendsto_zero).mpr
      (mul_left_tendsto_tensorPow a _ (matExp Y) ((tendsto_iff_norm_sub_tendsto_zero).mp hY))
  have hlimY' : Filter.Tendsto
      (fun N => (∑ n ∈ Finset.range (N + 1), ((n.factorial : ℂ))⁻¹ • X ^ n) * a)
      Filter.atTop (nhds (a * matExp Y)) :=
    hlimY.congr' (Filter.Eventually.of_forall fun N => (hpartial N).symm)
  exact matrix_limit_unique _ _ _
    ((tendsto_iff_norm_sub_tendsto_zero).mp hlimX)
    ((tendsto_iff_norm_sub_tendsto_zero).mp hlimY')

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
theorem matExp_conj_eigen_of_scalar {X a : TensorPow M} {c : ℂ}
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
/-- 汎用のスカラー行列指数を級数の冪・部分和・極限から得る版。 -/
theorem matExp_conj_eigen {X a : TensorPow M} {c : ℂ} (h : X * a - a * X = c • a) :
    matExp X * a * matExp (-X) = Complex.exp c • a := by
  have scalar_one_eq_diagonal (z : ℂ) :
      z • (1 : TensorPow M) = Matrix.diagonal (fun _ => z) := by
    ext i j
    rw [Matrix.smul_apply, Matrix.one_apply, Matrix.diagonal_apply]
    by_cases hij : i = j
    · simp only [hij, ↓reduceIte]
      change z * 1 = z
      exact complex_numbers_form_a_field_mul_one z
    · simp only [hij, ↓reduceIte]
      change z * 0 = 0
      exact complex_times_zero_is_zero z
  have hscalar : matExp (c • (1 : TensorPow M)) = Complex.exp c • (1 : TensorPow M) := by
    rw [scalar_one_eq_diagonal c]
    rw [matExp_diagonal]
    exact (scalar_one_eq_diagonal (Complex.exp c)).symm
  exact matExp_conj_eigen_of_scalar h hscalar

/-! ## 準備 5: `X̌` との交換子の展開 -/

variable (K : IsingConst) (g : ℤ → ℂ)

private theorem smul_zero_tensorPow_concrete (c : ℂ) : c • (0 : TensorPow M) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  calc
    numberedMatrix σ (c • (0 : TensorPow M)) = c • numberedMatrix σ (0 : TensorPow M) :=
      numberedMatrix_smul c 0
    _ = c • (0 : Matrix (Fin n) (Fin n) ℂ) := rfl
    _ = 0 := matrix_smul_zero_matrix c
    _ = numberedMatrix σ (0 : TensorPow M) := rfl

private theorem sub_sub_sub_cancel_right_tensorPow (A B C : TensorPow M) :
    (A - B) - (C - B) = A - C := by
  ext i k
  change (A i k - B i k) - (C i k - B i k) = A i k - C i k
  calc
    (A i k - B i k) - (C i k - B i k)
        = (A i k - B i k) + -(C i k - B i k) := sub_eq_add_neg _ _
    _ = (A i k - B i k) + (B i k - C i k) := by
      rw [← complex_reversed_difference]
    _ = (A i k + -B i k) + (B i k + -C i k) := by
      rw [sub_eq_add_neg, sub_eq_add_neg]
    _ = A i k + (-B i k + (B i k + -C i k)) :=
      complex_numbers_form_a_field_add_assoc _ _ _
    _ = A i k + ((-B i k + B i k) + -C i k) := by
      rw [← complex_numbers_form_a_field_add_assoc (-B i k) (B i k) (-C i k)]
    _ = A i k + (0 + -C i k) := by rw [neg_add_self_complex]
    _ = A i k + -C i k := by rw [complex_zero_plus_is_original]
    _ = A i k - C i k := (sub_eq_add_neg _ _).symm

private theorem sub_mul_tensorPow_expanded (A B C : TensorPow M) :
    (A - B) * C = A * C - B * C := by
  calc
    (A - B) * C = (A + -B) * C := by rw [sub_eq_add_neg_tensorPow]
    _ = A * C + (-B) * C := add_mul_matrix_tensorPow _ _ _
    _ = A * C + -(B * C) := by rw [neg_mul_matrix_tensorPow]
    _ = A * C - B * C := (sub_eq_add_neg_tensorPow _ _).symm

private theorem mul_sub_tensorPow_expanded (A B C : TensorPow M) :
    C * (A - B) = C * A - C * B := by
  calc
    C * (A - B) = C * (A + -B) := by rw [sub_eq_add_neg_tensorPow]
    _ = C * A + C * (-B) := mul_add_matrix_tensorPow _ _ _
    _ = C * A + -(C * B) := by rw [mul_neg_matrix_tensorPow]
    _ = C * A - C * B := (sub_eq_add_neg_tensorPow _ _).symm

private theorem sum_mul_tensorPow_all (hM : M ≠ 0) (C : TensorPow M) (A : Fin M → TensorPow M) :
    (∑ j, A j) * C = ∑ j, A j * C := by
  cases M with
  | zero => exact absurd rfl hM
  | succ r => exact finite_sum_mul_of_matrices_tensorPow C r A

private theorem mul_sum_tensorPow_all (hM : M ≠ 0) (C : TensorPow M) (A : Fin M → TensorPow M) :
    C * (∑ j, A j) = ∑ j, C * A j := by
  cases M with
  | zero => exact absurd rfl hM
  | succ r => exact mul_finite_sum_of_matrices_tensorPow C r A

private theorem sum_sub_tensorPow_all (A B : Fin M → TensorPow M) :
    (∑ j, (A j - B j)) = (∑ j, A j) - (∑ j, B j) := by
  cases M with
  | zero =>
      simp only [Finset.univ_eq_empty, Finset.sum_empty]
      exact ((matrix_sub_eq_zero_iff_tensorPow (0 : TensorPow 0) 0).2 rfl).symm
  | succ r =>
      calc
        (∑ j, (A j - B j)) = ∑ j, (A j + -B j) := by
          apply Finset.sum_congr rfl
          intro j _
          exact sub_eq_add_neg_tensorPow _ _
        _ = (∑ j, A j) + (∑ j, -B j) := by
          ext i k
          calc
            (∑ j, (A j + -B j)) i k = ∑ j, (A j + -B j) i k :=
              finite_sum_of_matrices_entrywise r _ i k
            _ = ∑ j, (A j i k + (-B j) i k) := by simp only [Matrix.add_apply]
            _ = (∑ j, A j i k) + (∑ j, (-B j) i k) :=
              finite_sum_of_complex_sums (r + 1) _ _
            _ = (∑ j, A j) i k + (∑ j, -B j) i k := by
              rw [finite_sum_of_matrices_entrywise r A i k,
                finite_sum_of_matrices_entrywise r (fun j => -B j) i k]
            _ = ((∑ j, A j) + (∑ j, -B j)) i k := (Matrix.add_apply _ _ i k).symm
        _ = (∑ j, A j) + -(∑ j, B j) := by rw [neg_finite_sum_tensorPow r B]
        _ = (∑ j, A j) - (∑ j, B j) := (sub_eq_add_neg_tensorPow _ _).symm

/-- 本文 `anticommutator_of_check_psi` の三式を、Step 1・1′ へ渡す形。 -/
def CheckPsiCAR (K : IsingConst) (M : ℕ) : Prop :=
  ∀ μ ν : ℤ, CheckIndex M μ → CheckIndex M ν →
    acomm (checkPsiDag K M μ) (checkPsiDag K M ν) = 0
      ∧ acomm (checkPsiDag K M μ) (checkPsi K M ν)
          = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (checkPsi K M μ) (checkPsi K M ν) = 0

/-- **人手証明の準備 5**: `[X̌, W] = Σ_ν g_ν [P_ν, W]`（`P_ν = ψ̌_ν^† ψ̌_{M+1-ν}`、和は `ν ∈ 𝓜̌`）。 -/
theorem lie_checkX_eq_sum (hM : M ≠ 0) (W : TensorPow M) :
    checkX K M g * W - W * checkX K M g
      = ∑ j : Fin M, g (finIndexToZZ M j) •
          ((checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)) * W
            - W * (checkPsiDag K M (finIndexToZZ M j)
                * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))) := by
  set U : TensorPow M := (1 / 2 : ℂ) • (1 : TensorPow M) with hU
  -- 準備 1: `U W = W U`（`c → 1/2`）。`(cI)W − W(cI) = [cI, W] = O` と `matrix_difference_zero_iff_equal` の `⟹`
  have hUW : U * W = W * U :=
    (matrix_sub_eq_zero_iff_tensorPow (U * W) (W * U)).mp
      (scalar_identity_commutes_tensorPow (1 / 2 : ℂ) W)   -- `def_ad_X_matrix`、`scalar_identity_commutes`（`n → 2^{M_col}`, `A → W`）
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
          rw [sub_mul_tensorPow_expanded]                  -- 準備 2 の第 1 式
      _ = c • (P * W - U * W) - c • (W * P - W * U) := by
          rw [mul_sub_tensorPow_expanded]                  -- 準備 2 の第 2 式
      _ = c • (P * W - U * W) - c • (W * P - U * W) := by
          rw [hUW]                                        -- 準備 1 を右辺から左辺へ
      _ = c • ((P * W - U * W) - (W * P - U * W)) := by
          exact (smul_sub_tensorPow _ _ _).symm           -- `scalar_multiple_distributes_over_matrix_difference`
      _ = c • (P * W - W * P) := by
          rw [sub_sub_sub_cancel_right_tensorPow]         -- 準備 3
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
        rw [sum_mul_tensorPow_all hM]                     -- `finite_sum_of_matrices_distributes_in_left_factor`
    _ = (∑ j : Fin M, (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) * W)
          - (∑ j : Fin M, W * (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U))) := by
        rw [mul_sum_tensorPow_all hM]                     -- `finite_sum_of_matrices_distributes_in_right_factor`
    _ = ∑ j : Fin M, ((g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U)) * W
          - W * (g (finIndexToZZ M j) •
            (checkPsiDag K M (finIndexToZZ M j) * checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j) - U))) := by
        rw [sum_sub_tensorPow_all]                        -- 準備 4 を右辺から左辺へ
    _ = _ := Finset.sum_congr rfl fun j _ => hterm _ _    -- `[C_ν, W]` の式を各項へ同時適用

/-! ## Step 1 / Step 1': 1 項ぶんの交換子 -/

/-- **人手証明の Step 1**: `[P_ν, ψ̌_μ^†] = δ_{μ,ν} ψ̌_ν^†`（`μ = finIndexToZZ M j₀`、`ν = finIndexToZZ M j`）。 -/
theorem lie_checkPsiDagPair_checkPsiDag
    (hcar : CheckPsiCAR K M) (j j₀ : Fin M) :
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
    have h := (hcar _ _ (checkIndex_checkIdx M j₀)
      (show CheckIndex M ((M : ℤ) + 1 - finIndexToZZ M j) by
        rw [checkIdx_rev]; exact checkIndex_checkIdx M (Fin.rev j))).2.1
    exact h.trans (by rw [if_congr hiff rfl rfl])
  have hac : acomm a c = 0 :=
    (hcar _ _ (checkIndex_checkIdx M j) (checkIndex_checkIdx M j₀)).1
  calc (a * b) * c - c * (a * b)
      = a * acomm b c - acomm a c * b :=
        matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow a b c
                                                          -- `commutator_via_anticommutators`（`a → ψ̌_ν^†`、`b → ψ̌_{M+1-ν}`）
    _ = a * acomm c b - acomm a c * b := by
        rw [acomm_comm_tensorPow b c]                               -- `def_matrix_anticommutator` と `matrix_sum_is_commutative`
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
theorem lie_checkPsiDagPair_checkPsi
    (hcar : CheckPsiCAR K M) (j j₀ : Fin M) :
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
    (hcar _ _ hmem (checkIndex_checkIdx M j₀)).2.2
  have hac : acomm a c = (if j = Fin.rev j₀ then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := (hcar _ _ (checkIndex_checkIdx M j)
      (checkIndex_checkIdx M j₀)).2.1
    exact h.trans (by rw [if_congr hiff rfl rfl])
  calc (a * b) * c - c * (a * b)
      = a * acomm b c - acomm a c * b :=
        matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow a b c
                                                          -- `commutator_via_anticommutators`（`a → ψ̌_ν^†`、`b → ψ̌_{M+1-ν}`）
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
theorem lie_checkX_checkPsiDag
    (hcar : CheckPsiCAR K M) (j₀ : Fin M) :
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
        lie_checkX_eq_sum K g (Nat.pos_iff_ne_zero.mp j₀.pos) _                     -- 準備 5（`W → ψ̌_μ^†`）
    _ = ∑ j : Fin M, g (finIndexToZZ M j) •
          ((if j = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j)) :=
        Finset.sum_congr rfl fun j _ => by
          rw [lie_checkPsiDagPair_checkPsiDag K hcar j j₀]   -- Step 1 を各項へ同時適用
    _ = g (finIndexToZZ M j₀) •
          ((if j₀ = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j₀)) := by
        refine finite_sum_of_matrices_with_single_nonzero_term
          (fun j : Fin M => g (finIndexToZZ M j) •
            ((if j = j₀ then (1 : ℂ) else 0) • checkPsiDag K M (finIndexToZZ M j))) j₀ fun j hj => ?_
        rw [if_neg hj, zero_smul_tensorPow, smul_zero_tensorPow_concrete]
                                                          -- `finite_sum_of_matrices_with_single_nonzero_term`
    _ = g (finIndexToZZ M j₀) • ((1 : ℂ) • checkPsiDag K M (finIndexToZZ M j₀)) := by
        rw [if_pos rfl]                                   -- `def_kronecker_delta`
    _ = g (finIndexToZZ M j₀) • checkPsiDag K M (finIndexToZZ M j₀) := by
        rw [one_smul_tensorPow]                           -- `scalar_multiple_by_one`

/-- **人手証明の準備 5 と Step 2'**: `[X̌, ψ̌_μ] = -γ(θ̃_μ) ψ̌_μ`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。

`γ(θ̃_{M+1-μ}) = γ(θ̃_μ)`（人手証明の `periodicity_of_check_fermi` (2)）を仮定 `hgconj` として使う。 -/
theorem lie_checkX_checkPsi
    (hcar : CheckPsiCAR K M)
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
        lie_checkX_eq_sum K g (Nat.pos_iff_ne_zero.mp j₀.pos) _                     -- 準備 5（`W → ψ̌_μ`）
    _ = ∑ j : Fin M, g (finIndexToZZ M j) •
          (-((if j = Fin.rev j₀ then (1 : ℂ) else 0)
            • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j))) :=
        Finset.sum_congr rfl fun j _ => by
          rw [lie_checkPsiDagPair_checkPsi K hcar j j₀]      -- Step 1' を各項へ同時適用
    _ = g (finIndexToZZ M (Fin.rev j₀)) •
          (-((if Fin.rev j₀ = Fin.rev j₀ then (1 : ℂ) else 0)
            • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M (Fin.rev j₀)))) := by
        refine finite_sum_of_matrices_with_single_nonzero_term
          (fun j : Fin M => g (finIndexToZZ M j) •
            (-((if j = Fin.rev j₀ then (1 : ℂ) else 0)
              • checkPsi K M ((M : ℤ) + 1 - finIndexToZZ M j)))) (Fin.rev j₀) fun j hj => ?_
        rw [if_neg hj, zero_smul_tensorPow, matrix_neg_zero_by_components, smul_zero_tensorPow_concrete]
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
        rw [hg]                                           -- `periodicity_of_check_fermi` (2)
    _ = (-1 : ℂ) • (g (finIndexToZZ M j₀) • checkPsi K M (finIndexToZZ M j₀)) := by
        rw [neg_eq_neg_one_smul_tensorPow]                -- `negation_is_scalar_multiple_by_minus_one`
    _ = ((-1 : ℂ) * g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
        rw [scalar_multiple_is_associative_tensorPow]     -- `scalar_multiple_is_associative`
    _ = (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
        rw [neg_one_mul]                                  -- `multiply_by_minus_one`

/-! ## 人手証明 `action_of_T_check_Vprime_on_check_psi` の結論 -/

/-- **`action_of_T_check_Vprime_on_check_psi` の第 1 式**（一般の `g`）: `T_{(V̌')}(ψ̌_μ^†) = e^{+γ(θ̃_μ)} ψ̌_μ^†`。 -/
theorem TCheckVprime_checkPsiDag
    (hcar : CheckPsiCAR K M) (j₀ : Fin M) :
    TConj (checkVprimeUnits K M g) (checkPsiDag K M (finIndexToZZ M j₀))
      = Complex.exp (g (finIndexToZZ M j₀)) • checkPsiDag K M (finIndexToZZ M j₀) := by
  rw [TConj_apply, checkVprimeUnits_val, checkVprimeUnits_inv, checkVprime]
  exact matExp_conj_eigen (lie_checkX_checkPsiDag K g hcar j₀)

/-- **`action_of_T_check_Vprime_on_check_psi` の第 2 式**（一般の `g`）: `T_{(V̌')}(ψ̌_μ) = e^{-γ(θ̃_μ)} ψ̌_μ`。 -/
theorem TCheckVprime_checkPsi
    (hcar : CheckPsiCAR K M)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ) (j₀ : Fin M) :
    TConj (checkVprimeUnits K M g) (checkPsi K M (finIndexToZZ M j₀))
      = Complex.exp (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
  rw [TConj_apply, checkVprimeUnits_val, checkVprimeUnits_inv, checkVprime]
  exact matExp_conj_eigen (lie_checkX_checkPsi K g hcar hgconj j₀)

end Ising2D
