/-
# 具体版: `exp(X) Y exp(-X)` の級数展開（`Mat(2,ℂ)^{⊗M}` 上）

対応する人手証明のラベル: **`<matrix_exp_conjugation>`**（`structured-latex/content/005_exp_conjugation_proof.ts` の
`exp_conjugation_proof_010_theorem_matrix_exp_conjugation`）と `<exp_X_Y_exp_-X>`
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の `TV1_hatZ_hatY_006_claim_exp_conjugation`）。
入れ子交換子の二項展開は同じファイルの `<ad_binomial>`。

`<matrix_exp_conjugation>` の証明を `K = ℂ`, `n = 2^M` で、同じ段のまま追う。本文の `<matrix_exp_conjugation>`・`<ad_binomial>` は
任意の `n` の `Mat(n,K)` についての主張で、Lean の宣言は `Mat(2^M,ℂ)`（`TensorPow M`）に限る。使う側が `Mat(2^M,ℂ)` だけだからである。
ノルムは本文 `def_matrix_norm` のノルム（成分の絶対値の二乗和の平方根。Lean の Frobenius ノルム）で、収束 `A_N → A` は
`‖A_N − A‖ → 0` と書く。ノルムの性質は本文の `<matrix_norm_triangle_inequality>`・`<matrix_norm_submultiplicativity>` の具体版
（`matrix_norm_add_le`・`matrix_norm_smul`・`matrix_limit_unique`・`matrix_norm_submultiplicativity`）を引く。
必要十分版 `Ising2D/NecSuf/ExpConjugation.lean` は使わない。本ファイルの主張が必要十分版の特殊化としても得られることは
導出 `ClaimExpConjugationFromNecSuf.lean` が述べる。

人手証明との対応:

| 人手証明 | 本ファイル |
| --- | --- |
| `ad_X^0(Y) = Y`, `ad_X^{m+1}(Y) = [X, ad_X^m(Y)]`（`<ad_binomial>` の再帰） | `Ising2D.adPow` |
| `<ad_binomial>` の第 1 の等号 `[X,[X,…,[X,Y]…]] = ad_X^m(Y)` | `Ising2D.nestedComm_eq_adPow` |
| `<ad_binomial>` の証明の準備 `(-X)^l X = -(-X)^{l+1}` | `Ising2D.neg_pow_mul_self` |
| `<ad_binomial>` の `ad_X^m(Y) = Σ_k C(m,k) X^k Y (-X)^{m-k}`（帰納法とパスカルの公式。パスカルの公式は `Ising2D.ad_binomial_pascal`） | `Ising2D.adPow_eq_sum_choose` |
| `def_ad_X_matrix` (1) の `ad_X` とその反復、(2) の `Ad_g` | `Ising2D.adPow`・`Ising2D.adConj` |
| `<matrix_exp_conjugation>` の証明の冒頭 `S_N(X) → exp(X)`（`matrix_exp_series_converges` (1)） | `Ising2D.matExpPartialSum` / `matExpPartialSum_tendsto` |
| 同 Step 1 の `ad_X` の線型性と `exp(ad_X)(Y) = lim P_N`（`exp_converges` (2c)） | `Ising2D.matrix_exp_conjugation` の証明の前半 |
| 同 Step 1 の `P_N` | `Ising2D.adPartialSum` |
| 同 Step 2（積の同時収束。三角不等式と劣乗法性による評価を 2 回） | `Ising2D.tendsto_norm_mul_sub_of_tendsto` / `matExpPartialSum_conj_tendsto_of_series` |
| 同 Step 3（`Q_N` と `P_N` の有限和表示、`Q_N - P_N` を `D_N` 上の和へ） | `Ising2D.matExpPartialSum_conj_eq` / `adPartialSum_eq` / `matExpPartialSum_conj_sub_adPartialSum` |
| 同 Step 4（項ごとのノルム評価 `‖X^p Y (-X)^q‖ ≤ a^{p+q} ‖Y‖`） | `Ising2D.norm_matrix_pow_le` / `norm_neg_pow_le` / `norm_pow_mul_le` / `norm_mul_neg_pow_le` / `norm_pow_mul_mul_neg_pow_le` |
| 同 Step 5（`D_N ⊂ A_N ∪ B_N` と `‖Q_N - P_N‖ ≤ 2‖Y‖E(a)R_L(a) → 0`。`real_exp_series_converges` (2)(3)） | `Ising2D.matrix_norm_finset_sum_le` / `sum_corner_le` / `matExpPartialSum_conj_sub_adPartialSum_tendsto_zero_of_tail` |
| 同 Step 6（`P_N → exp(X) Y exp(-X)`、極限の一意性で `= exp(ad_X)(Y)`） | `Ising2D.adPartialSum_tendsto` と `matrix_exp_conjugation` |
| 同 Step 7（`exp(X) exp(-X) = I = exp(-X) exp(X)`。`theorem_exp_product` と `theorem_exp_zero`） | `Ising2D.matExp_mul_matExp_neg` |
| 同 Step 7 の「逆行列の定義により `exp(X)` は正則で `exp(X)^{-1} = exp(-X)`」 | `Ising2D.matExpUnitsOfExpProduct` |
| 同 Step 7 の `Ad_{exp(X)}(Y) = exp(X) Y exp(X)^{-1} = exp(X) Y exp(-X) = exp(ad_X)(Y)`（(3)） | `Ising2D.matrix_exp_conjugation` の 4 つ目 |
| `<exp_X_Y_exp_-X>` の第 1 の等号（Step 3 の鎖を右辺から左辺へ） | `Ising2D.exp_X_Y_exp_neg_X_eq_adConj` |
| `<exp_X_Y_exp_-X>` の第 2 の等号（Step 3 の鎖と Step 1 の鎖） | `Ising2D.exp_X_Y_exp_neg_X_adConj_eq_exp_ad` |
| `<exp_X_Y_exp_-X>` の第 3 の等号（Step 2） | `Ising2D.exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum` |
| `<exp_X_Y_exp_-X>` の等式の両端 | `Ising2D.matExp_conj_eq_adSeriesSum` |

`<exp_X_Y_exp_-X>` の証明は正則性と級数の収束を `matrix_exp_conjugation` (3)・(1) から引く。
もと主張として述べていた正則性・部分和の収束・級数の和（`HasSum`）の宣言は、最終定理の証明が使わないので
`RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimExpOfXIsRegularAndConjugationSeriesConverges.lean` へ移した。

本文 Step 2 の「`‖C_N‖` は有界だから右辺は 0 に収束する」は、`‖C_N‖ ≤ ‖C‖ + ‖C_N − C‖` の右辺の列の収束で受ける。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixAndComplexSequenceConvergence
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixDifferenceZeroIffEqual
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremAdBinomialPascalRule
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpZero
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionIteratedMatrixCommutator
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixPlusDifferenceCancels
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open NormedSpace Nat

-- mathlib の `Matrix.exp_add_of_commute` 等と同じ事情。行列のノルムの
-- 加法・位相の instance は既定の `Matrix` のものと定義的に等しいが、その照合には
-- instance-reducible な定義を展開させる必要がある。
set_option backward.isDefEq.respectTransparency false

variable {M : ℕ}

/-- 人手証明 `def_ad_X_matrix` (1) の `ad_X(Y) = [X, Y] = XY - YX`（`X, Y ∈ M(n, ℂ)`）と、その反復 `ad_X^k(Y)`。
`iteratedMatrixCommutator` の別名で、`Mat(2,ℂ)^{⊗M}` では `n := Conf M` として使う。

`adPow X 0 A = A`、`adPow X (k+1) A = [X, adPow X k A] = X (adPow X k A) - (adPow X k A) X`。 -/
noncomputable abbrev adPow {n : Type*} [Fintype n] [Nonempty n]
    (X : Matrix n n ℂ) : ℕ → Matrix n n ℂ → Matrix n n ℂ :=
  iteratedMatrixCommutator X

@[simp] theorem adPow_zero (X A : TensorPow M) : adPow X 0 A = A := rfl

@[simp] theorem adPow_succ (X A : TensorPow M) (n : ℕ) :
    adPow X (n + 1) A = X * adPow X n A - adPow X n A * X := rfl

/-- 人手証明 `def_ad_X_matrix` (2) の `Ad_g(Y) = g Y g^{-1}`（`g, Y ∈ M(n, ℂ)`）。正則な `g` は、`gh = hg = I` を満たす
`h = g^{-1}` と組にした単元 `(Matrix n n ℂ)ˣ` で受ける。 -/
def adConj {n : Type*} [Fintype n] [DecidableEq n] (g : (Matrix n n ℂ)ˣ) (Y : Matrix n n ℂ) : Matrix n n ℂ :=
  (g : Matrix n n ℂ) * Y * ((g⁻¹ : (Matrix n n ℂ)ˣ) : Matrix n n ℂ)

/-! ## 本文 `<ad_binomial>`: 入れ子交換子の二項展開 -/

/-- `finite_sum_of_matrices_distributes_in_left_factor` を、添字 `0, …, N` の和の形で述べたもの。 -/
private theorem finite_sum_mul_range_tensorPow (C : TensorPow M) (N : ℕ) (X : ℕ → TensorPow M) :
    (∑ p ∈ Finset.range (N + 1), X p) * C = ∑ p ∈ Finset.range (N + 1), X p * C := by
  calc (∑ p ∈ Finset.range (N + 1), X p) * C
      = (∑ p : Fin (N + 1), X p) * C := by rw [Fin.sum_univ_eq_sum_range]
    _ = ∑ p : Fin (N + 1), X p * C := finite_sum_mul_of_matrices_tensorPow C N _
    _ = ∑ p ∈ Finset.range (N + 1), X p * C :=
      Fin.sum_univ_eq_sum_range (fun p => X p * C) (N + 1)

/-- `finite_sum_of_matrices_distributes_in_right_factor` を、添字 `0, …, N` の和の形で述べたもの。 -/
private theorem mul_finite_sum_range_tensorPow (C : TensorPow M) (N : ℕ) (X : ℕ → TensorPow M) :
    C * (∑ p ∈ Finset.range (N + 1), X p) = ∑ p ∈ Finset.range (N + 1), C * X p := by
  calc C * (∑ p ∈ Finset.range (N + 1), X p)
      = C * (∑ p : Fin (N + 1), X p) := by rw [Fin.sum_univ_eq_sum_range]
    _ = ∑ p : Fin (N + 1), C * X p := mul_finite_sum_of_matrices_tensorPow C N _
    _ = ∑ p ∈ Finset.range (N + 1), C * X p :=
      Fin.sum_univ_eq_sum_range (fun p => C * X p) (N + 1)

/-- `finite_sum_of_scalar_multiples` を、添字 `0, …, N` の和の形で述べたもの。 -/
private theorem finite_sum_smul_range_tensorPow (c : ℂ) (N : ℕ) (X : ℕ → TensorPow M) :
    ∑ p ∈ Finset.range (N + 1), c • X p = c • ∑ p ∈ Finset.range (N + 1), X p := by
  calc ∑ p ∈ Finset.range (N + 1), c • X p
      = ∑ p : Fin (N + 1), c • X p := (Fin.sum_univ_eq_sum_range (fun p => c • X p) (N + 1)).symm
    _ = c • ∑ p : Fin (N + 1), X p := finite_sum_smul_tensorPow c N _
    _ = c • ∑ p ∈ Finset.range (N + 1), X p := by rw [Fin.sum_univ_eq_sum_range]

/-- 本文 `<ad_binomial>` の証明の準備 `(-X)^l X = -(-X)^{l+1}`。 -/
theorem neg_pow_mul_self (X : TensorPow M) (l : ℕ) : (-X) ^ l * X = -((-X) ^ (l + 1)) := by
  rw [_root_.pow_succ, mul_neg_matrix_tensorPow, neg_neg_tensorPow]

/-- `X^{k+1} = X X^k`（冪の再帰 `X^{k+1} = X^k X` と結合律による `k` についての帰納法）。 -/
private theorem matrix_pow_succ_left (X : TensorPow M) : ∀ k : ℕ, X ^ (k + 1) = X * X ^ k
  | 0 => by
      rw [_root_.pow_succ, pow_zero, identity_matrix_mul_tensorPow, mul_identity_matrix_tensorPow]
  | k + 1 => by
      calc X ^ (k + 1 + 1)
          = X ^ (k + 1) * X := _root_.pow_succ _ _
        _ = X * X ^ k * X := by rw [matrix_pow_succ_left X k]
        _ = X * (X ^ k * X) := mat_mult_associative_tensorPow _ _ _
        _ = X * X ^ (k + 1) := by rw [← _root_.pow_succ]

/-- `ι(a + b) = ι(a) + ι(b)`（自然数の `ℂ` への包含。実数の等式の像の成分ごとの計算）。 -/
private theorem complex_natCast_add_by_components (a b : ℕ) : ((a + b : ℕ) : ℂ) = (a : ℂ) + (b : ℂ) := by
  rw [← Complex.ofReal_natCast, ← Complex.ofReal_natCast, ← Complex.ofReal_natCast,
    inclusion_zz_to_rr_preserves_sum_of_nonnegatives]
  exact Complex.ext rfl (add_zero (0 : ℝ)).symm

section MatrixSums
variable {ι κ : Type*}

private theorem matrix_add_assoc_by_components (A B C : Matrix ι ι ℂ) : A + B + C = A + (B + C) := by
  ext i j
  simp only [Matrix.add_apply]
  complex_by_components

/-- `Σ (F_k + G_k) = Σ F_k + Σ G_k`（項を 1 つずつ足す帰納法と成分ごとの計算）。 -/
private theorem matrix_finset_sum_add_by_components (s : Finset κ) (F G : κ → Matrix ι ι ℂ) :
    ∑ k ∈ s, (F k + G k) = ∑ k ∈ s, F k + ∑ k ∈ s, G k := by
  classical
  induction s using Finset.induction_on with
  | empty =>
    rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]
    ext i j
    simp only [Matrix.add_apply, Matrix.zero_apply]
    complex_by_components
  | insert a s ha ih =>
    rw [Finset.sum_insert ha, Finset.sum_insert ha, Finset.sum_insert ha, ih]
    ext i j
    simp only [Matrix.add_apply]
    complex_by_components

/-- `Σ (F_k − G_k) = Σ F_k − Σ G_k`（項を 1 つずつ足す帰納法と成分ごとの計算）。 -/
private theorem matrix_finset_sum_sub_by_components (s : Finset κ) (F G : κ → Matrix ι ι ℂ) :
    ∑ k ∈ s, (F k - G k) = ∑ k ∈ s, F k - ∑ k ∈ s, G k := by
  classical
  induction s using Finset.induction_on with
  | empty =>
    rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]
    ext i j
    simp only [Matrix.sub_apply, Matrix.zero_apply]
    complex_by_components
  | insert a s ha ih =>
    rw [Finset.sum_insert ha, Finset.sum_insert ha, Finset.sum_insert ha, ih]
    ext i j
    simp only [Matrix.add_apply, Matrix.sub_apply]
    complex_by_components

private theorem matrix_add_sub_cancel_left_by_components (A B : Matrix ι ι ℂ) : A + B - A = B := by
  ext i j
  simp only [Matrix.add_apply, Matrix.sub_apply]
  complex_by_components

private theorem matrix_neg_sub_by_components (A B : Matrix ι ι ℂ) : -(A - B) = B - A := by
  ext i j
  simp only [Matrix.neg_apply, Matrix.sub_apply]
  complex_by_components

private theorem matrix_add_sub_add_comm_by_components (A B C D : Matrix ι ι ℂ) :
    A + B - (C + D) = (A - C) + (B - D) := by
  ext i j
  calc (A i j + B i j) - (C i j + D i j)
      = (A i j + B i j) + (-C i j + -D i j) := by complex_by_components
    _ = A i j + (B i j + (-C i j + -D i j)) := complex_numbers_form_a_field_add_assoc _ _ _
    _ = A i j + ((B i j + -C i j) + -D i j) := by rw [complex_numbers_form_a_field_add_assoc (B i j)]
    _ = A i j + ((-C i j + B i j) + -D i j) := by rw [complex_numbers_form_a_field_add_comm (B i j)]
    _ = A i j + (-C i j + (B i j + -D i j)) := by rw [complex_numbers_form_a_field_add_assoc (-C i j)]
    _ = (A i j + -C i j) + (B i j + -D i j) := (complex_numbers_form_a_field_add_assoc _ _ _).symm
    _ = (A i j - C i j) + (B i j - D i j) := by complex_by_components

private theorem matrix_add_neg_self_and_neg_add_self_by_components (A : Matrix ι ι ℂ) :
    A + -A = 0 ∧ -A + A = 0 := by
  constructor <;>
  · ext i j
    simp only [Matrix.add_apply, Matrix.neg_apply, Matrix.zero_apply]
    complex_by_components

end MatrixSums

/-- 正の自然数の `ℂ` での逆数は、実数の逆数の像である。 -/
private theorem complex_natCast_inv (n : ℕ) (hn : n ≠ 0) : ((n : ℕ) : ℂ)⁻¹ = (((n : ℝ)⁻¹ : ℝ) : ℂ) := by
  rw [← Complex.ofReal_natCast, complex_ofReal_inv_components _ (Nat.cast_ne_zero.2 hn)]

/-- `(1/m!) C(m,k) = 1/(k!(m-k)!)` の `ℂ` での形（実数の等式を `real_inclusion_preserves_product` で写す）。 -/
private theorem complex_inv_factorial_mul_choose (m k : ℕ) (hkm : k ≤ m) :
    ((m ! : ℂ)⁻¹) * ((m.choose k : ℕ) : ℂ) = ((k ! : ℂ)⁻¹) * (((m - k) ! : ℂ)⁻¹) := by
  rw [complex_natCast_inv _ (Nat.factorial_ne_zero _), complex_natCast_inv _ (Nat.factorial_ne_zero _),
    complex_natCast_inv _ (Nat.factorial_ne_zero _), ← Complex.ofReal_natCast (m.choose k), real_inclusion_mul,
    real_inclusion_mul, real_inv_factorial_mul_choose m k hkm]

/-- `|−1| = 1`（実数の絶対値へ戻す）。 -/
private theorem complex_abs_neg_one : ‖(-1 : ℂ)‖ = 1 := by
  rw [← Complex.ofReal_one, ← Complex.ofReal_neg, abs_basic_properties_ofReal, abs_neg, abs_one]

/-- **`ad_binomial`**（`K = ℂ`、`d = 2^M`）: `ad_X^m(Y) = Σ_{k=0}^{m} C(m,k) X^k Y (-X)^{m-k}`。
`m` についての帰納法で、`m+1` の段は `ad_X^{m+1}(Y) = X ad_X^m(Y) - ad_X^m(Y) X` に帰納法の仮定を入れ、
`(-X)^l X = -(-X)^{l+1}`（`neg_pow_mul_self`）とパスカルの公式 `C(m,k-1) + C(m,k) = C(m+1,k)`
（Step 1 の具体版 `ad_binomial_pascal`）で和を組み替える。 -/
theorem adPow_eq_sum_choose (X Y : TensorPow M) :
    ∀ m : ℕ, adPow X m Y
      = ∑ k ∈ Finset.range (m + 1), ((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m - k))
  | 0 => by
      rw [Finset.sum_range_one, Nat.choose_self, ← Complex.ofReal_natCast 1, inclusion_zz_to_rr_of_one, ← complex_one_eq_ofReal_one,
        one_smul_tensorPow, Nat.sub_zero, pow_zero, pow_zero,
        identity_matrix_mul_tensorPow, mul_identity_matrix_tensorPow]
      rfl
  | m + 1 => by
      rw [adPow_succ, adPow_eq_sum_choose X Y m, mul_finite_sum_range_tensorPow, finite_sum_mul_range_tensorPow,
        ← matrix_finset_sum_sub_by_components]
      -- 各項: `X (c X^k Y (-X)^{m-k}) - (c X^k Y (-X)^{m-k}) X = c X^{k+1} Y (-X)^{m-k} + c X^k Y (-X)^{m+1-k}`
      have hterm : ∀ k ∈ Finset.range (m + 1),
          X * (((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m - k)))
            - (((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m - k))) * X
          = ((m.choose k : ℕ) : ℂ) • (X ^ (k + 1) * Y * (-X) ^ (m - k))
            + ((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m + 1 - k)) := by
        intro k hk
        have hk' : m + 1 - k = m - k + 1 := by
          have := Finset.mem_range.1 hk; omega
        have h1 : X * (X ^ k * Y * (-X) ^ (m - k)) = X ^ (k + 1) * Y * (-X) ^ (m - k) := by
          rw [matrix_pow_succ_left, mat_mult_associative_tensorPow, mat_mult_associative_tensorPow,
            mat_mult_associative_tensorPow]
        have h2 : X ^ k * Y * (-X) ^ (m - k) * X = -(X ^ k * Y * (-X) ^ (m + 1 - k)) := by
          rw [mat_mult_associative_tensorPow, neg_pow_mul_self, mul_neg_matrix_tensorPow, hk']
        rw [mul_smul_matrix_tensorPow, smul_mul_matrix_tensorPow, h1, h2, smul_neg_matrix_tensorPow, sub_eq_add_neg_tensorPow, neg_neg_tensorPow]
      rw [Finset.sum_congr rfl hterm, matrix_finset_sum_add_by_components]
      -- 右辺を `k = 0` と `k + 1` に分け、パスカルの公式で 2 つの和に割る
      rw [Finset.sum_range_succ' _ (m + 1)]
      simp only [← ad_binomial_pascal, complex_natCast_add_by_components, matrix_add_smul_by_components,
        matrix_finset_sum_add_by_components]
      rw [Finset.sum_range_succ' (fun k => ((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m + 1 - k))),
        Finset.sum_range_succ (fun k => ((m.choose (k + 1) : ℕ) : ℂ) •
          (X ^ (k + 1) * Y * (-X) ^ (m + 1 - (k + 1))))]
      simp only [Nat.choose_succ_self, Nat.cast_zero, zero_smul_tensorPow, matrix_add_zero_matrix_tensorPow,
        Nat.choose_zero_right, Nat.sub_zero, Nat.add_sub_add_right]
      rw [matrix_add_assoc_by_components]

/-- 本文 `<ad_binomial>` の主張の第 1 の等号: `m` 重の入れ子交換子 `[X,[X,…,[X,Y]…]]`（写像 `Z ↦ XZ - ZX` の `m` 回の反復）は
`ad_X^m(Y)` に等しい（`m = 0` のときは括弧なしで `Y`）。`m` についての再帰を反復する。 -/
theorem nestedComm_eq_adPow (X Y : TensorPow M) :
    ∀ m : ℕ, (fun Z => X * Z - Z * X)^[m] Y = adPow X m Y
  | 0 => rfl                                                 -- `ad_X^0(Y) = Y`
  | m + 1 => by
      rw [Function.iterate_succ_apply', nestedComm_eq_adPow X Y m, adPow_succ]
                                                             -- `ad_X^{m+1}(Y) = [X, ad_X^m(Y)]`

/-! ## 本文 `<matrix_exp_conjugation>` の証明（`Mat(2,ℂ)^{⊗M}` 上） -/

section ExpConjugation

open scoped Matrix.Norms.Frobenius
open Filter Topology

/-- 本文 `<matrix_exp_conjugation>` の証明の `S_N(A) = Σ_{p=0}^{N} (1/p!) A^p`。 -/
noncomputable def matExpPartialSum (A : TensorPow M) (N : ℕ) : TensorPow M :=
  ∑ p ∈ Finset.range (N + 1), ((p ! : ℂ))⁻¹ • A ^ p

/-- 本文 `<matrix_exp_conjugation>` の証明の `P_N = Σ_{m=0}^{N} (1/m!) ad_X^m(Y)`。 -/
noncomputable def adPartialSum (X Y : TensorPow M) (N : ℕ) : TensorPow M :=
  ∑ m ∈ Finset.range (N + 1), ((m ! : ℂ))⁻¹ • adPow X m Y

/-- 本文の証明の冒頭: `S_N(A) → exp(A)`（`matrix_exp_series_converges` (1)）。 -/
theorem matExpPartialSum_tendsto (A : TensorPow M) :
    Tendsto (matExpPartialSum A) atTop (𝓝 (NormedSpace.exp A)) :=
  (matrix_exp_series_converges A).1

/-- 本文 Step 2: `C_N → C`、`D_N → D` ならば `C_N D_N → CD`（収束は `def_matrix_norm` の `‖C_N − C‖ → 0`）。
`‖C_N D_N − CD‖ ≤ ‖C_N‖ ‖D_N − D‖ + ‖C_N − C‖ ‖D‖`（三角不等式と劣乗法性）と `‖C_N‖ ≤ ‖C‖ + ‖C_N − C‖` による。 -/
theorem tendsto_norm_mul_sub_of_tendsto (C D : TensorPow M) (CN DN : ℕ → TensorPow M)
    (hC : Tendsto (fun N => ‖CN N - C‖) atTop (𝓝 0)) (hD : Tendsto (fun N => ‖DN N - D‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖CN N * DN N - C * D‖) atTop (𝓝 0) := by
  have hbound : ∀ N, ‖CN N * DN N - C * D‖ ≤ (‖C‖ + ‖CN N - C‖) * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖ :=
    fun N => by
      have hCN : ‖CN N‖ ≤ ‖C‖ + ‖CN N - C‖ :=
        calc ‖CN N‖
            = ‖C + (CN N - C)‖ := by rw [add_sub_cancel_tensorPow]      -- `C_N = C + (C_N − C)`
          _ ≤ ‖C‖ + ‖CN N - C‖ := matrix_norm_add_le _ _     -- 三角不等式（`matrix_norm_triangle_inequality`）
      calc ‖CN N * DN N - C * D‖
          = ‖CN N * DN N - CN N * D + (CN N * D - C * D)‖ := by rw [matrix_sub_add_sub_cancel_by_components]
                                                             -- 中間項 `C_N D` を引いて足した
        _ = ‖CN N * (DN N - D) + (CN N - C) * D‖ := by
            rw [sub_eq_add_neg_tensorPow (DN N) D, sub_eq_add_neg_tensorPow (CN N) C,
              mul_add_matrix_tensorPow, add_mul_matrix_tensorPow, mul_neg_matrix_tensorPow,
              neg_mul_matrix_tensorPow, ← sub_eq_add_neg_tensorPow, ← sub_eq_add_neg_tensorPow]
                                                             -- 行列の積の分配律（差を `A − B = A + (−B)` で書く）
        _ ≤ ‖CN N * (DN N - D)‖ + ‖(CN N - C) * D‖ := matrix_norm_add_le _ _
                                                             -- 三角不等式（`matrix_norm_triangle_inequality`）
        _ ≤ ‖CN N‖ * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖ :=
            add_le_add (matrix_norm_submultiplicativity _ _) (matrix_norm_submultiplicativity _ _)
                                                             -- 劣乗法性（`matrix_norm_submultiplicativity`）
        _ ≤ (‖C‖ + ‖CN N - C‖) * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖ :=
            add_le_add (mul_le_mul_of_nonneg_right hCN (matrix_norm_nonneg _)) le_rfl
  -- `‖C_N‖` を抑える列は有界で、`‖D_N − D‖ → 0`、`‖C_N − C‖ → 0` なので右辺は `0` に収束する
  have hlim : Tendsto (fun N => (‖C‖ + ‖CN N - C‖) * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖) atTop (𝓝 0) := by
    have h := (((tendsto_const_nhds (x := ‖C‖)).add hC).mul hD).add (hC.mul_const ‖D‖)
    rw [real_times_zero_is_zero, real_zero_times_is_zero, add_zero] at h
    exact h
  exact squeeze_zero (fun N => matrix_norm_nonneg _) hbound hlim

/-- 本文 Step 2: `Q_N := S_N(X) Y S_N(-X) → exp(X) Y exp(-X)`（積の同時収束を 2 回）。 -/
theorem matExpPartialSum_conj_tendsto_of_series (X Y : TensorPow M)
    (hSX : Tendsto (matExpPartialSum X) atTop (𝓝 (NormedSpace.exp X)))
    (hSnegX : Tendsto (matExpPartialSum (-X)) atTop (𝓝 (NormedSpace.exp (-X)))) :
    Tendsto (fun N => ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
      - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖) atTop (𝓝 0) := by
  have hS : ∀ A : TensorPow M, A = X ∨ A = -X →
      Tendsto (fun N => ‖matExpPartialSum A N - NormedSpace.exp A‖) atTop (𝓝 0) := by
    intro A hA
    rcases hA with rfl | rfl
    · exact tendsto_iff_norm_sub_tendsto_zero.1 hSX
    · exact tendsto_iff_norm_sub_tendsto_zero.1 hSnegX
  -- 1 回目: `C_N = S_N(X)`、`D_N = Y`（定数列）
  have h1 := tendsto_norm_mul_sub_of_tendsto (NormedSpace.exp X) Y (matExpPartialSum X) (fun _ => Y)
    (hS X (Or.inl rfl)) (by
      simp only [(matrix_sub_eq_zero_iff_tensorPow Y Y).2 rfl, (matrix_norm_nonneg_and_eq_zero_iff (0 : TensorPow M)).2.2 rfl]
      exact tendsto_const_nhds)
  -- 2 回目: `C_N = S_N(X) Y`、`D_N = S_N(-X)`
  exact tendsto_norm_mul_sub_of_tendsto _ _ _ _ h1 (hS (-X) (Or.inr rfl))

/-- 本文 Step 3 の `Q_N` の有限和表示:
`Q_N = Σ_{p=0}^{N} Σ_{q=0}^{N} (1/(p! q!)) X^p Y (-X)^q`（有限和の分配律を 2 度）。 -/
theorem matExpPartialSum_conj_eq (X Y : TensorPow M) (N : ℕ) :
    matExpPartialSum X N * Y * matExpPartialSum (-X) N
      = ∑ pq ∈ Finset.range (N + 1) ×ˢ Finset.range (N + 1),
          (((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2) := by
  rw [Finset.sum_product, matExpPartialSum, matExpPartialSum,
    finite_sum_mul_range_tensorPow, finite_sum_mul_range_tensorPow]
  refine Finset.sum_congr rfl fun p _ => ?_
  rw [mul_finite_sum_range_tensorPow]
  refine Finset.sum_congr rfl fun q _ => ?_
  rw [smul_mul_matrix_tensorPow, smul_mul_matrix_tensorPow, mul_smul_matrix_tensorPow,
    scalar_multiple_is_associative_tensorPow]

/-- 本文 Step 3 の `P_N` の有限和表示:
`P_N = Σ_{(p,q) ∈ T_N} (1/(p! q!)) X^p Y (-X)^q`、`T_N = {(p,q) | p + q ≤ N}`。
`ad_binomial`（`adPow_eq_sum_choose`）、`(1/m!) C(m,k) = 1/(k!(m-k)!)`、
添字の全単射 `(m,k) ↦ (k, m-k)`（逆写像 `(p,q) ↦ (p+q, p)`）の順に使う。 -/
theorem adPartialSum_eq (X Y : TensorPow M) (N : ℕ) :
    adPartialSum X Y N
      = ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => pq.1 + pq.2 ≤ N),
          (((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2) := by
  -- ad の二項展開と有限和の分配律、`(1/m!) C(m,k) = 1/(k!(m-k)!)`
  have h1 : adPartialSum X Y N
      = ∑ m ∈ Finset.range (N + 1), ∑ k ∈ Finset.range (m + 1),
          (((k ! : ℂ))⁻¹ * (((m - k) ! : ℂ))⁻¹) • (X ^ k * Y * (-X) ^ (m - k)) := by
    rw [adPartialSum]
    refine Finset.sum_congr rfl fun m _ => ?_
    rw [adPow_eq_sum_choose, ← finite_sum_smul_range_tensorPow]
    refine Finset.sum_congr rfl fun k hk => ?_
    rw [scalar_multiple_is_associative_tensorPow]
    congr 1
    have hkm : k ≤ m := Nat.lt_succ_iff.1 (Finset.mem_range.1 hk)
    exact complex_inv_factorial_mul_choose m k hkm             -- `(1/m!) C(m,k) = 1/(k!(m-k)!)`
  rw [h1, Finset.sum_sigma']
  -- 添字の全単射 `(m,k) ↦ (k, m-k)`（逆写像 `(p,q) ↦ (p+q, p)`）
  let e : ((Finset.range (N + 1)).sigma fun m => Finset.range (m + 1)) ≃
      ((Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq : ℕ × ℕ => pq.1 + pq.2 ≤ N)) :=
    { toFun := fun mk => ⟨(mk.1.2, mk.1.1 - mk.1.2), by
        have hmk := mk.2
        simp only [Finset.mem_sigma, Finset.mem_range] at hmk
        simp only [Finset.mem_filter, Finset.mem_product, Finset.mem_range]
        omega⟩
      invFun := fun pq => ⟨⟨pq.1.1 + pq.1.2, pq.1.1⟩, by
        have hpq := pq.2
        simp only [Finset.mem_filter, Finset.mem_product, Finset.mem_range] at hpq
        simp only [Finset.mem_sigma, Finset.mem_range]
        omega⟩
      left_inv := by
        rintro ⟨⟨m, k⟩, hmk⟩
        simp only [Finset.mem_sigma, Finset.mem_range] at hmk
        have h : k + (m - k) = m := by omega
        simp only [h]
      right_inv := by
        rintro ⟨⟨p, q⟩, hpq⟩
        simp only [Nat.add_sub_cancel_left] }
  rw [← Finset.sum_coe_sort ((Finset.range (N + 1)).sigma fun m => Finset.range (m + 1)),
    ← Finset.sum_coe_sort ((Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter
      (fun pq : ℕ × ℕ => pq.1 + pq.2 ≤ N))]
  exact Fintype.sum_equiv e _ _ fun _ => rfl

/-- 本文 Step 3 の最後: `Q_N - P_N = Σ_{(p,q) ∈ D_N} (1/(p! q!)) X^p Y (-X)^q`、
`D_N = {(p,q) | 0 ≤ p,q ≤ N, p + q > N}`（`T_N ⊂ {0,…,N}^2` による有限和の差）。 -/
theorem matExpPartialSum_conj_sub_adPartialSum (X Y : TensorPow M) (N : ℕ) :
    matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N
      = ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          (((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2) := by
  rw [matExpPartialSum_conj_eq, adPartialSum_eq, ← Finset.sum_filter_add_sum_filter_not _
    (fun pq : ℕ × ℕ => pq.1 + pq.2 ≤ N), matrix_add_sub_cancel_left_by_components]

/-- 本文 Step 4 の準備: `‖(-X)^l‖ ≤ ‖-X‖^l = ‖X‖^l`。 -/
theorem norm_neg_pow_le (X : TensorPow M) (l : ℕ) (hl : 1 ≤ l) :
    ‖(-X) ^ l‖ ≤ ‖X‖ ^ l := by
  have hneg : ‖-X‖ = ‖(-1 : ℂ)‖ * ‖X‖ := by
    rw [neg_eq_neg_one_smul_tensorPow X, matrix_norm_smul]
  calc ‖(-X) ^ l‖ ≤ ‖-X‖ ^ l := norm_matrix_pow_le (-X) l hl
    _ = (‖(-1 : ℂ)‖ * ‖X‖) ^ l := by rw [hneg]
    _ = ‖X‖ ^ l := by rw [complex_abs_neg_one, one_mul]

/-- 本文 Step 4 の `p = 0` と `p ≥ 1` の場合: `‖X^p Z‖ ≤ ‖X‖^p ‖Z‖`。 -/
theorem norm_pow_mul_le (X Z : TensorPow M) (p : ℕ) : ‖X ^ p * Z‖ ≤ ‖X‖ ^ p * ‖Z‖ := by
  rcases Nat.eq_zero_or_pos p with rfl | hp
  · rw [pow_zero, identity_matrix_mul_tensorPow, pow_zero, one_mul]
  · calc ‖X ^ p * Z‖ ≤ ‖X ^ p‖ * ‖Z‖ := matrix_norm_submultiplicativity _ _   -- 劣乗法性
      _ ≤ ‖X‖ ^ p * ‖Z‖ := mul_le_mul_of_nonneg_right (norm_matrix_pow_le X p hp) (matrix_norm_nonneg _)

/-- 本文 Step 4 の `q = 0` と `q ≥ 1` の場合: `‖Z (-X)^q‖ ≤ ‖Z‖ ‖X‖^q`。 -/
theorem norm_mul_neg_pow_le (X Z : TensorPow M) (q : ℕ) : ‖Z * (-X) ^ q‖ ≤ ‖Z‖ * ‖X‖ ^ q := by
  rcases Nat.eq_zero_or_pos q with rfl | hq
  · rw [pow_zero, mul_identity_matrix_tensorPow, pow_zero, mul_one]
  · calc ‖Z * (-X) ^ q‖ ≤ ‖Z‖ * ‖(-X) ^ q‖ := matrix_norm_submultiplicativity _ _  -- 劣乗法性
      _ ≤ ‖Z‖ * ‖X‖ ^ q := mul_le_mul_of_nonneg_left (norm_neg_pow_le X q hq) (matrix_norm_nonneg _)

/-- 本文 Step 4: `‖X^p Y (-X)^q‖ ≤ a^p a^q ‖Y‖`（`a = ‖X‖`）。 -/
theorem norm_pow_mul_mul_neg_pow_le (X Y : TensorPow M) (p q : ℕ) :
    ‖X ^ p * Y * (-X) ^ q‖ ≤ ‖X‖ ^ p * ‖X‖ ^ q * ‖Y‖ := by
  calc ‖X ^ p * Y * (-X) ^ q‖ ≤ ‖X ^ p * Y‖ * ‖X‖ ^ q := norm_mul_neg_pow_le X _ q
    _ ≤ (‖X‖ ^ p * ‖Y‖) * ‖X‖ ^ q :=
        mul_le_mul_of_nonneg_right (norm_pow_mul_le X Y p) (pow_nonneg (matrix_norm_nonneg _) _)
    _ = ‖X‖ ^ p * ‖X‖ ^ q * ‖Y‖ := by ring

/-- 本文 Step 5 の三角不等式を有限個の項に繰り返し用いたもの: `‖Σ_k B_k‖ ≤ Σ_k ‖B_k‖`。 -/
theorem matrix_norm_finset_sum_le {α : Type*} [DecidableEq α] (s : Finset α) (B : α → TensorPow M) :
    ‖∑ k ∈ s, B k‖ ≤ ∑ k ∈ s, ‖B k‖ := by
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.sum_empty, (matrix_norm_nonneg_and_eq_zero_iff (0 : TensorPow M)).2.2 rfl]
  | insert a s ha ih =>
      calc ‖∑ k ∈ insert a s, B k‖
          = ‖B a + ∑ k ∈ s, B k‖ := by rw [Finset.sum_insert ha]
        _ ≤ ‖B a‖ + ‖∑ k ∈ s, B k‖ := matrix_norm_add_le _ _   -- 三角不等式（`matrix_norm_triangle_inequality`）
        _ ≤ ‖B a‖ + ∑ k ∈ s, ‖B k‖ := by linarith
        _ = ∑ k ∈ insert a s, ‖B k‖ := by rw [Finset.sum_insert ha]

/-- 本文 Step 5 の実数側: `a ≥ 0`、`L := ⌊N/2⌋` のとき
`Σ_{(p,q) ∈ D_N} (a^p/p!)(a^q/q!) ≤ 2 E(a) R_L(a)`（`E(a)`・`E_L(a)` は `real_exp_series_converges` の記号、`R_L(a) = E(a) - E_L(a)`）。
`D_N ⊂ A_N ∪ B_N`（`p ≤ L` かつ `q ≤ L` なら `p + q ≤ N`）と、長方形の添字集合の和の積への分解、
`Σ_{p=L+1}^{N} a^p/p! ≤ R_L(a)`（`real_exp_series_converges` (3)）、`E_N(a) ≤ E(a)`（同 (2)）による。 -/
theorem sum_corner_le (a : ℝ) (ha : 0 ≤ a) (N : ℕ) :
    ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
        a ^ pq.1 / (pq.1 ! : ℝ) * (a ^ pq.2 / (pq.2 ! : ℝ))
      ≤ 2 * realExpSeriesSum a * (realExpSeriesSum a - realExpPartialSum a (N / 2)) := by
  have hconv := real_exp_series_converges ha
  have he0 : ∀ n : ℕ, 0 ≤ a ^ n / (n ! : ℝ) := fun n => div_nonneg (pow_nonneg ha n) (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 _ (Nat.zero_le _)))
  set e : ℕ → ℝ := fun n => a ^ n / (n ! : ℝ) with he
  set E := realExpSeriesSum a
  set L := N / 2
  set R := Finset.range (N + 1)
  set RL := R.filter (fun p => L < p)
  -- `Σ_{p=L+1}^{N} a^p/p! ≤ R_L(a)`（`real_exp_series_converges` (3)。`N = 0` のときは左辺が空の和）
  have htail : ∑ p ∈ RL, e p ≤ E - realExpPartialSum a L := by
    have hRL : RL = Finset.Icc (L + 1) N := by
      ext p; simp only [RL, R, L, Finset.mem_filter, Finset.mem_range, Finset.mem_Icc]; omega
    rw [hRL]
    by_cases hLN : L + 1 ≤ N
    · have h3 := hconv.2.2.2.2 (L + 1) N (by omega) hLN
      simpa using h3
    · rw [Finset.Icc_eq_empty (by omega), Finset.sum_empty]
      exact hconv.2.2.1 L
  -- `E_N(a) ≤ E(a)`（`real_exp_series_converges` (2)）
  have hpart : ∑ p ∈ R, e p ≤ E := hconv.2.1 N
  have hRL0 : 0 ≤ ∑ p ∈ RL, e p := Finset.sum_nonneg fun n _ => he0 n
  have hR0 : 0 ≤ ∑ p ∈ R, e p := Finset.sum_nonneg fun n _ => he0 n
  have hE0 : 0 ≤ E := hR0.trans hpart
  have hRL_nonneg : 0 ≤ E - realExpPartialSum a L := hconv.2.2.1 L
  -- `D_N ⊂ A_N ∪ B_N`
  have hsub : (R ×ˢ R).filter (fun pq => ¬ pq.1 + pq.2 ≤ N) ⊆ RL ×ˢ R ∪ R ×ˢ RL := by
    intro pq hpq
    simp only [RL, R, L, Finset.mem_filter, Finset.mem_product, Finset.mem_range,
      Finset.mem_union] at hpq ⊢
    omega
  have hnn : ∀ pq : ℕ × ℕ, 0 ≤ e pq.1 * e pq.2 := fun pq => mul_nonneg (he0 _) (he0 _)
  calc ∑ pq ∈ (R ×ˢ R).filter (fun pq => ¬ pq.1 + pq.2 ≤ N), e pq.1 * e pq.2
      ≤ ∑ pq ∈ RL ×ˢ R ∪ R ×ˢ RL, e pq.1 * e pq.2 :=
        Finset.sum_le_sum_of_subset_of_nonneg hsub fun pq _ _ => hnn pq   -- `D_N ⊂ A_N ∪ B_N`、各項 `≥ 0`
    _ ≤ ∑ pq ∈ RL ×ˢ R, e pq.1 * e pq.2 + ∑ pq ∈ R ×ˢ RL, e pq.1 * e pq.2 := by
        rw [← Finset.sum_union_inter]
        exact le_add_of_nonneg_right (Finset.sum_nonneg fun pq _ => hnn pq)
    _ = (∑ p ∈ RL, e p) * (∑ q ∈ R, e q) + (∑ p ∈ R, e p) * (∑ q ∈ RL, e q) := by
        rw [real_product_of_finite_sums, real_product_of_finite_sums, Finset.sum_product, Finset.sum_product]
                                                             -- 長方形の添字集合にわたる有限和の、積への分解
    _ ≤ (E - realExpPartialSum a L) * E + E * (E - realExpPartialSum a L) := by
        gcongr
    _ = 2 * E * (E - realExpPartialSum a L) := by ring

/-- 本文 Step 5: `‖Q_N - P_N‖ → 0`。 -/
theorem matExpPartialSum_conj_sub_adPartialSum_tendsto_zero_of_tail (X Y : TensorPow M)
    (htail : Tendsto (fun N => realExpSeriesSum ‖X‖ - realExpPartialSum ‖X‖ N) atTop (𝓝 0)) :
    Tendsto (fun N => ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖)
      atTop (𝓝 0) := by
  -- `R_L(a) → 0`（`real_exp_series_converges` (3)）と `⌊N/2⌋ → ∞`
  have hhalf : Tendsto (fun N : ℕ => N / 2) atTop atTop :=
    Filter.tendsto_atTop_atTop.2 fun b => ⟨2 * b, fun N hN => by omega⟩
  have hbound : Tendsto (fun N : ℕ =>
      ‖Y‖ * (2 * realExpSeriesSum ‖X‖ *
        (realExpSeriesSum ‖X‖ - realExpPartialSum ‖X‖ (N / 2)))) atTop (𝓝 0) := by
    have h := (((htail.comp hhalf).const_mul (2 * realExpSeriesSum ‖X‖)).const_mul ‖Y‖)
    rw [real_times_zero_is_zero, real_times_zero_is_zero] at h
    exact h
  refine squeeze_zero (fun N => matrix_norm_nonneg _) (fun N => ?_) hbound
  rw [matExpPartialSum_conj_sub_adPartialSum]
  calc _ ≤ ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          ‖(((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2)‖ :=
        matrix_norm_finset_sum_le _ _                        -- 三角不等式
    _ ≤ ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          ‖Y‖ * (‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ))) := by
        rw [← Finset.sum_coe_sort, ← Finset.sum_coe_sort _ (fun pq : ℕ × ℕ => ‖Y‖ * _)]
        refine finite_sum_of_real_numbers_is_monotone_fintype _ _ fun ⟨pq, _⟩ => ?_
        dsimp only
        rw [matrix_norm_smul]                                -- 斉次性（`matrix_norm_triangle_inequality`）
        have hc : ‖((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹‖ = ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ := by
          rw [abs_basic_properties_mul, complex_natCast_inv _ (Nat.factorial_ne_zero _),
            complex_natCast_inv _ (Nat.factorial_ne_zero _), abs_basic_properties_ofReal, abs_basic_properties_ofReal,
            (real_abs_of_nonneg_and_of_neg _).1 (real_inverse_of_positive_is_positive _ (Nat.cast_pos'.2 (Nat.factorial_pos _))).le,
            (real_abs_of_nonneg_and_of_neg _).1 (real_inverse_of_positive_is_positive _ (Nat.cast_pos'.2 (Nat.factorial_pos _))).le]
        rw [hc]
        calc ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ * ‖X ^ pq.1 * Y * (-X) ^ pq.2‖
            ≤ ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ * (‖X‖ ^ pq.1 * ‖X‖ ^ pq.2 * ‖Y‖) :=
              mul_le_mul_of_nonneg_left (norm_pow_mul_mul_neg_pow_le X Y _ _)
                (mul_nonneg (real_inverse_of_positive_is_positive _ (Nat.cast_pos'.2 (Nat.factorial_pos _))).le (real_inverse_of_positive_is_positive _ (Nat.cast_pos'.2 (Nat.factorial_pos _))).le)  -- Step 4
          _ = ‖Y‖ * (‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ))) := by ring
    _ = ‖Y‖ * ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter
          (fun pq => ¬ pq.1 + pq.2 ≤ N), ‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ)) := by
        rw [finite_sum_of_real_scalar_multiples_finset]
    _ ≤ _ := mul_le_mul_of_nonneg_left (sum_corner_le ‖X‖ (matrix_norm_nonneg X) N) (matrix_norm_nonneg Y)

/-- 本文 Step 6: `P_N → exp(X) Y exp(-X)`（`‖P_N − e‖ ≤ ‖Q_N − P_N‖ + ‖Q_N − e‖`、Step 5 と Step 2）。 -/
theorem adPartialSum_tendsto_of_series (X Y : TensorPow M)
    (hSX : Tendsto (matExpPartialSum X) atTop (𝓝 (NormedSpace.exp X)))
    (hSnegX : Tendsto (matExpPartialSum (-X)) atTop (𝓝 (NormedSpace.exp (-X))))
    (htail : Tendsto (fun N => realExpSeriesSum ‖X‖ - realExpPartialSum ‖X‖ N) atTop (𝓝 0)) :
    Tendsto (fun N => ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖)
      atTop (𝓝 0) := by
  have h5 := matExpPartialSum_conj_sub_adPartialSum_tendsto_zero_of_tail X Y htail
  have h2 := matExpPartialSum_conj_tendsto_of_series X Y hSX hSnegX
  have hbound : ∀ N, ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖
      ≤ ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖
        + ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
          - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖ := fun N =>
    calc ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖
        = ‖(adPartialSum X Y N - matExpPartialSum X N * Y * matExpPartialSum (-X) N)
            + (matExpPartialSum X N * Y * matExpPartialSum (-X) N
              - NormedSpace.exp X * Y * NormedSpace.exp (-X))‖ := by
          rw [matrix_sub_add_sub_cancel_by_components]                            -- 行列の和の結合律と `(-Q_N) + Q_N = O`
      _ ≤ ‖adPartialSum X Y N - matExpPartialSum X N * Y * matExpPartialSum (-X) N‖
            + ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
              - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖ := matrix_norm_add_le _ _
                                                             -- ノルムの三角不等式
      _ = ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖
            + ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
              - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖ := by
          rw [← matrix_neg_sub_by_components (matExpPartialSum X N * Y * matExpPartialSum (-X) N) (adPartialSum X Y N),
            neg_eq_neg_one_smul_tensorPow (matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N),
            matrix_norm_smul, complex_abs_neg_one, one_mul]   -- ノルムの斉次性を `c = -1` に取る
  have hsum := h5.add h2
  rw [add_zero] at hsum
  exact squeeze_zero (fun N => matrix_norm_nonneg _) hbound hsum    -- 左辺は非負

theorem adPartialSum_tendsto (X Y : TensorPow M) :
    Tendsto (fun N => ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖)
      atTop (𝓝 0) :=
  adPartialSum_tendsto_of_series X Y
    (matExpPartialSum_tendsto X) (matExpPartialSum_tendsto (-X))
    (real_exp_series_converges (matrix_norm_nonneg X)).2.2.2.1

/-- 本文 Step 7: `X` と `-X` は交換し、`exp(X) exp(-X) = I`、`exp(-X) exp(X) = I`
（`theorem_exp_product` と `theorem_exp_zero`）。 -/
theorem matExp_mul_matExp_neg (X : TensorPow M) :
    matExp X * matExp (-X) = 1 ∧ matExp (-X) * matExp X = 1 := by
  have hcomm : X * (-X) = (-X) * X := by
    rw [mul_neg_matrix_tensorPow, neg_mul_matrix_tensorPow]
  constructor
  · calc matExp X * matExp (-X)
        = NormedSpace.exp (X + -X) := matrix_exp_product X (-X) hcomm   -- `theorem_exp_product`
      _ = NormedSpace.exp (0 : TensorPow M) := by rw [(matrix_add_neg_self_and_neg_add_self_by_components X).1]     -- `X + (-X) = O`
      _ = 1 := matrix_exp_zero                                          -- `theorem_exp_zero`
  · calc matExp (-X) * matExp X
        = NormedSpace.exp (-X + X) := matrix_exp_product (-X) X hcomm.symm  -- `theorem_exp_product`
      _ = NormedSpace.exp (0 : TensorPow M) := by rw [(matrix_add_neg_self_and_neg_add_self_by_components X).2]       -- `(-X) + X = O`
      _ = 1 := matrix_exp_zero                                            -- `theorem_exp_zero`

/-- 本文 Step 7 の結び: 2 つの積 `exp(X) exp(-X)`・`exp(-X) exp(X)` がどちらも `I` なので（`matExp_mul_matExp_neg`）、
逆行列の定義により `exp(X)` は正則で `exp(X)^{-1} = exp(-X)`。その逆元を持つ単元。 -/
noncomputable def matExpUnitsOfExpProduct (X : TensorPow M) : (TensorPow M)ˣ where
  val := matExp X
  inv := matExp (-X)
  val_inv := (matExp_mul_matExp_neg X).1
  inv_val := (matExp_mul_matExp_neg X).2


/-- **`matrix_exp_conjugation`**（`K = ℂ`、`n = 2^M`）:
(1)(2) 部分和 `P_N = Σ_{m=0}^{N} (1/m!) ad_X^m(Y)` は `exp(X) Y exp(-X)` に収束し、`exp(X) Y exp(-X) = exp(ad_X)(Y)`。
(3) `exp(X) exp(-X) = I = exp(-X) exp(X)` で、`exp(X)` は正則で `exp(X)^{-1} = exp(-X)`（単元 `matExpUnitsOfExpProduct X`）、
`Ad_{exp(X)}(Y) = exp(X) Y exp(X)^{-1} = exp(ad_X)(Y)`。
`exp(ad_X)(Y)` は `def_exp` の行列への線型写像の exp（`linMapExpSum`。`ad_X` は写像 `Z ↦ XZ - ZX`）。 -/
theorem matrix_exp_conjugation (X Y : TensorPow M) :
    Tendsto (adPartialSum X Y) atTop (𝓝 (matExp X * Y * matExp (-X))) ∧
      matExp X * Y * matExp (-X) = linMapExpSum (fun Z => X * Z - Z * X) Y ∧
      (matExp X * matExp (-X) = 1 ∧ matExp (-X) * matExp X = 1) ∧
      adConj (matExpUnitsOfExpProduct X) Y = linMapExpSum (fun Z => X * Z - Z * X) Y := by
  have h6 := adPartialSum_tendsto X Y                        -- Step 6
  -- Step 1: `ad_X` は和と定数倍を保つ
  have hadd : ∀ Z W : TensorPow M,
      X * (Z + W) - (Z + W) * X = (X * Z - Z * X) + (X * W - W * X) := fun Z W => by
    rw [mul_add_matrix_tensorPow, add_mul_matrix_tensorPow]; exact matrix_add_sub_add_comm_by_components _ _ _ _                              -- 行列の積の分配律、加法の交換律と結合律
  have hsmul : ∀ (c : ℂ) (Z : TensorPow M), X * (c • Z) - (c • Z) * X = c • (X * Z - Z * X) :=
    fun c Z => by
      rw [mul_smul_matrix_tensorPow, smul_mul_matrix_tensorPow, smul_sub_tensorPow]
  -- `exp_converges` (2c): `T_N(Y) → exp(ad_X)(Y)`、`T_N(Y) = P_N`（`ad_binomial` の第 1 の等号）
  have hT := ((exp_converges X).2.2 (fun Z => X * Z - Z * X) hadd hsmul).2.2.1 Y
  have hP : linMapExpPartialSum (fun Z => X * Z - Z * X) Y = adPartialSum X Y := by
    funext N
    refine Finset.sum_congr rfl fun m _ => ?_
    rw [nestedComm_eq_adPow]
  rw [hP] at hT
  -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）
  have h2 : matExp X * Y * matExp (-X) = linMapExpSum (fun Z => X * Z - Z * X) Y :=
    matrix_limit_unique (adPartialSum X Y) _ _ h6 (tendsto_iff_norm_sub_tendsto_zero.1 hT)
  refine ⟨tendsto_iff_norm_sub_tendsto_zero.2 h6, h2, matExp_mul_matExp_neg X, ?_⟩
  -- Step 7: `Ad_{exp(X)}(Y) = exp(X) Y exp(X)^{-1}`（`Ad` の定義）`= exp(X) Y exp(-X)`（`exp(X)^{-1} = exp(-X)`）
  -- `= exp(ad_X)(Y)`（(2)）
  calc adConj (matExpUnitsOfExpProduct X) Y
      = ((matExpUnitsOfExpProduct X : (TensorPow M)ˣ) : TensorPow M) * Y *
          (((matExpUnitsOfExpProduct X)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := rfl   -- `def_ad_X_matrix` (2)
    _ = matExp X * Y * matExp (-X) := rfl
    _ = linMapExpSum (fun Z => X * Z - Z * X) Y := h2

end ExpConjugation

/-! ## 本文 `<exp_X_Y_exp_-X>` -/

open Filter Topology
open scoped Matrix.Norms.Frobenius

/-- **`<exp_X_Y_exp_-X>` の第 1 の等号**（本文 Step 3 の鎖を右辺から左辺へ）: `exp(X) A exp(-X) = Ad_{exp(X)}(A)`。
`exp(X)` が正則であること（逆元 `exp(-X)` を持つ単元 `matExpUnitsOfExpProduct X`）は、本文では主張の前提として
`matrix_exp_conjugation` (3) から引く。 -/
theorem exp_X_Y_exp_neg_X_eq_adConj (X A : TensorPow M) :
    matExp X * A * matExp (-X) = adConj (matExpUnitsOfExpProduct X) A :=
  calc matExp X * A * matExp (-X)
      = ((matExpUnitsOfExpProduct X : (TensorPow M)ˣ) : TensorPow M) * A *
          (((matExpUnitsOfExpProduct X)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := rfl   -- `matrix_exp_conjugation` (3): `exp(X)^{-1} = exp(-X)`
    _ = adConj (matExpUnitsOfExpProduct X) A := rfl   -- `Ad_g(Y) = gYg^{-1}` の定義

/-- **`<exp_X_Y_exp_-X>` の第 2 の等号**（本文 Step 3 の鎖に続けて Step 1 の鎖）: `Ad_{exp(X)}(A) = exp(ad_X)(A)`。 -/
theorem exp_X_Y_exp_neg_X_adConj_eq_exp_ad (X A : TensorPow M) :
    adConj (matExpUnitsOfExpProduct X) A = linMapExpSum (fun Z => X * Z - Z * X) A :=
  calc adConj (matExpUnitsOfExpProduct X) A
      = matExp X * A * matExp (-X) := (exp_X_Y_exp_neg_X_eq_adConj X A).symm         -- Step 3
    _ = linMapExpSum (fun Z => X * Z - Z * X) A := (matrix_exp_conjugation X A).2.1  -- Step 1（`matrix_exp_conjugation` (2)）

/-- 本文の級数の和 `Σ_{n=0}^{∞} (1/n!) [X,[X,…,[X,A]…]]`（`def_matrix_norm`: 部分和 `P_N`（`adPartialSum`）の極限）。
部分和が `L` に収束するときの値が `L` であることは極限の一意性による（`limUnder_matrix_eq_of_tendsto`）。 -/
noncomputable def adSeriesSum (X A : TensorPow M) : TensorPow M :=
  limUnder atTop (adPartialSum X A)

/-- **`<exp_X_Y_exp_-X>` の第 3 の等号**（本文 Step 2）: `exp(ad_X)(A) = Σ_n (1/n!) [X,[X,…,[X,A]…]]`。
`ad_X` の反復 `ad_X^n(A)` を `n` 重の交換子と読み（再帰の反復）、二つの級数の部分和を一致させる。
部分和 `P_N` は `exp(X) A exp(-X) = exp(ad_X)(A)` へ収束する（`matrix_exp_conjugation` (1)(2)）。 -/
theorem exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum (X A : TensorPow M) :
    linMapExpSum (fun Z => X * Z - Z * X) A = adSeriesSum X A := by
  have hiter (n : ℕ) : (fun Z => X * Z - Z * X)^[n] A = adPow X n A := by   -- `def_iterated_commutator` の再帰を反復
    induction n with
    | zero => rfl
    | succ n ih => rw [Function.iterate_succ_apply', ih, adPow_succ]
  have hpart (N : ℕ) : linMapExpPartialSum (fun Z => X * Z - Z * X) A N = adPartialSum X A N := by
    rw [linMapExpPartialSum, adPartialSum]
    exact Finset.sum_congr rfl fun n _ => by rw [hiter n]
  have h : Tendsto (linMapExpPartialSum (fun Z => X * Z - Z * X) A) atTop
      (𝓝 (linMapExpSum (fun Z => X * Z - Z * X) A)) := by
    rw [← (matrix_exp_conjugation X A).2.1, funext hpart]
    exact (matrix_exp_conjugation X A).1
  calc linMapExpSum (fun Z => X * Z - Z * X) A
      = limUnder atTop (linMapExpPartialSum (fun Z => X * Z - Z * X) A) :=
        (limUnder_matrix_eq_of_tendsto _ _ h).symm           -- 行列への線型写像 `ad_X` の exp は部分和の極限
    _ = adSeriesSum X A := by rw [funext hpart, adSeriesSum]  -- 再帰の反復

/-- 人手証明 `<exp_X_Y_exp_-X>` の等式の両端 `exp(X) A exp(-X) = Σ_n (1/n!) [X,[X,…,[X,A]…]]`（`Σ` は部分和の極限 `adSeriesSum`）。
主張の三つの等号をそのままつなぐ。 -/
theorem matExp_conj_eq_adSeriesSum (X A : TensorPow M) :
    matExp X * A * matExp (-X) = adSeriesSum X A :=
  calc matExp X * A * matExp (-X)
      = adConj (matExpUnitsOfExpProduct X) A := exp_X_Y_exp_neg_X_eq_adConj X A         -- 主張の第 1 の等号
    _ = linMapExpSum (fun Z => X * Z - Z * X) A := exp_X_Y_exp_neg_X_adConj_eq_exp_ad X A  -- 主張の第 2 の等号
    _ = adSeriesSum X A := exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum X A     -- 主張の第 3 の等号

end Ising2D
