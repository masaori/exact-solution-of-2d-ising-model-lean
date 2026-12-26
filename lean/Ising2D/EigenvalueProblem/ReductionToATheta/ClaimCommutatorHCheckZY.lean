/-
# `H_1^{(+)}, H_2` と `check(Z)_μ, check(Y)_μ` の交換関係（**具体版**）

対応する人手証明のラベル: `commutator_of_H_and_check_Z_Y`
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensector_004_claim_commutator_H_check_Z_Y`）

## 原文の主張（`μ ∈ 𝓜̌`）

  (A) `[H_1^{(+)}, check(Z)_μ] = 2 e^{-iθ~_μ} check(Y)_μ`
  (B) `[H_1^{(+)}, check(Y)_μ] = -2 e^{iθ~_μ} check(Z)_μ`
  (C) `[H_2, check(Z)_μ]       = -2 check(Y)_μ`
  (D) `[H_2, check(Y)_μ]       = 2 check(Z)_μ`

## 人手証明との対応

* Step 1（サイトごとの交換関係）: 相異なる添字の項が消える 4 式
  （`lie_ZY_Z_of_ne`・`lie_ZY_Y_of_ne`・`lie_YZ_Z_of_ne`・`lie_YZ_Y_of_ne`）、
  同じ添字を含む項の 4 式（`lie_ZY_Z_self`・`lie_ZY_Y_self`・`lie_YZ_Z_right`・`lie_YZ_Y_left`）、
  それらを和へまとめた 4 式（`lie_H2_Z`・`lie_H2_Y`・`lie_H1Plus_Z`・`lie_H1Plus_Y`）。
  人手の境界項 `[-Y_M Z_1, Z_1]`・`[-Y_M Z_1, Y_M]` は、交換子の第 1 引数の線型性で
  `lie_YZ_Z_right`・`lie_YZ_Y_left` の `a = M, b = 1` に帰着させている（人手の鎖の第 1 行と同じ）。
  反周期的な延長 `Y♭_l`・`Z♭_l` は `Yflat`・`Zflat`。
* Step 2（(C)(D)）: `lie_H2_checkZ`・`lie_H2_checkY`（`M ≠ 0` は人手の `M_col ≥ 2` から出る）。
* Step 3（(A)）: 境界の二項の等式 `checkPhase_smul_Yflat_boundary` と `lie_H1Plus_checkZ`。
* Step 4（(B)）: 境界の二項の等式 `checkPhase_smul_Zflat_boundary` と `lie_H1Plus_checkY`。

人手 `anticommutator_of_Z_and_Y` は `anticomm_Z_Z`・`anticomm_Z_Y`・`anticomm_Y_Y`
（`ClaimAnticommutatorZY.lean`）。同じ添字の二乗は、この三式から本文の準備どおりに導く。

必要十分版は `NecSuf/CommutatorSiteSum.lean`（同じ手順を、`R`-代数の族 `z, y` の反交換関係 5 つと
位相の加法性・`p(0) = 1`・境界の符号と位相の一周の関係だけで書いたもの）。この 4 式をその特殊化として導く系は
`ClaimCommutatorHCheckZYFromNecSuf.lean`。`NecSuf/CommutatorClifford.lean` は `H` を `check(Z), check(Y)` の和で表してから
計算する別の経路（参照用ノートへ退避した `H1_H2_via_check_Z_Y` を使う）の一般化で、この証明とは対応しない。

## 和の段の対応

* `lie_H2_Z`・`lie_H2_Y` は `a = j` の項を残余和から分け、残余の各項を零行列へ直し、
  零行列の和を消した後、`matrix_add_zero_matrix_tensorPow`（`matrix_plus_zero_matrix`）を当てる。
* `lie_H1Plus_Z_nonfirst`・`lie_H1Plus_Y_nonlast` は `H1plus_eq_sub` で本文の「和−境界項」を取り、
  境界の交換子を零行列へ直し、`matrix_sub_zero_matrix_tensorPow`（`matrix_minus_zero_matrix`）を当てる。
  残る和も、主項と零行列の和に分け、`matrix_add_zero_matrix_tensorPow` で閉じる。
* 境界の二つの場合は、和を主項と残余に分ける。残余の零行列の和を
  `finite_sum_of_zero_matrices` の `Mat(2^M, ℂ)` の場合へ移し、
  `zero_matrix_plus_matrix_tensorPow`（`zero_matrix_plus_matrix`）を当てる。
  任意の有限添字集合の零行列の和は、その集合と同じ要素数の `Fin` へ全単射で移す。
* Step 3 の添字の付け替え `l = j - 1` と Step 4 の `l = j + 1` は、人手の `j_ℤ` に当たる像 `finIndexToZZ M j` のまま、位相の添字を
  `finIndexToZZ M j - 1_ℤ`・`finIndexToZZ M j + 1_ℤ` と書き、`checkPhase_add_left`（`theorem_exp_product` の `n = 1`、`K = ℂ`）と同じ行で行う（像の定義を開かない）。
* 人手の項を分ける準備（`hsumM`・`hsum0`・`hsumLast`・`hsumFirst`）は、人手の位相の添字 `l ∈ {1,…,M}` を像 `finIndexToZZ (n+1) k`、
  `l ∈ {0,…,M-1}` を `finIndexToZZ (n+1) k - 1_ℤ`、分けた残りの `l ∈ {1,…,M-1}` を像 `finIndexToZZ n i` で書く
  （`l = j + 1` の形は像に `1_ℤ` を足す）。`Fin (n+1)` の和を `Fin n` の和と端の元に分ける `Fin.sum_univ_castSucc`・`Fin.sum_univ_succ` の後に、
  端の元の像（最初の元は `finIndexToZZ_firstSite` の `1_ℤ`（`hsum0` では `1_ℤ` を引いて `0_ℤ`）、最後の元は `finIndexToZZ_lastSite` の `ι_{ℕ→ℤ}(M)`）と残りの元の像の対応を
  証明の中で示す段は Lean だけの段である。最後の段（`def_half_integer_checkY`・`def_half_integer_checkZ`）では像の定義を開かない。
* 人手の「分配律」の行では、`2` と `e^{∓iθ~_μ}` を 1 つのスカラーにまとめる。
  人手の最後の 2 行（`1 ≤ l ≤ M` で延長を外す行と `def_half_integer_checkY`・`def_half_integer_checkZ` の行）は 1 行にまとめる。

## 単位行列と差の段

* Step 1 の `identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult`・
  `matrix_difference_zero_iff_equal` の `⟸` の段は、`identity_matrix_mul_tensorPow`・`mul_identity_matrix_tensorPow`
  （具体版。`ClaimIdentityAndScalarMultipleInTensorPowProduct.lean`）・`matrix_sub_eq_zero_iff_tensorPow`
  （具体版。`ClaimTensorPowMatrixDifferenceZeroIffEqual.lean`）で閉じる。

## 添字の扱い

site 添字は `Fin M` で、人手の添字 `j ∈ {1,…,M}` は `finIndexToZZ M k = j`（`def_index_set_from_one_to_n`）を満たす `k : Fin M` である。
`lie_H1Plus_Z`・`lie_H1Plus_Y` の場合分け（人手の `j = 1` と `2 ≤ j ≤ M`、`j = M` と `1 ≤ j ≤ M-1`）は、この像を `1_ℤ`・`ι_{ℕ→ℤ}(M)` と ℤ で比べて行う。
人手の `m = j - 1`・`j + 1` のサイトは全単射の補題 `finIndexToZZ_bijective_onto_index_set` の全射で取り、サイトの等号はその単射で得る。
人手のサイト `1`・`M` は `firstSite`・`lastSite`、次のサイトの像は `finIndexToZZ_nextSite_of_lt`・`finIndexToZZ_nextSite_of_last` で求める。
Lean の定義 `lastSign`・`nextSite` の仮定（値の `m.val + 1 = M` など）へは `finIndexToZZ_eq_iff_val_add_one_eq` で移す。
延長 `Y♭_l`（`l = 0, …, M`）・`Z♭_l`（`l = 1, …, M+1`）は人手と同じ自然数の添字 `l` で持つ。定義の場合分けは延長の添字 `l` どうしの ℕ の比較で、
本文の添字と `Fin M` の元の行き来ではない。行き来は定義の中の `Y ⟨l - 1, _⟩`・`Z ⟨l - 1, _⟩` で、これを写像経由にするには `finIndexToZZ` の逆写像に
名前を付けて置く必要があるので、この定義は残す。人手の添字から `l` へ移る段は `finIndexToZZ_eq_inclusion_add_one_iff_val_eq`（像が `ι_{ℕ→ℤ}(l) + 1_ℤ`
であることと値が `l` であることの同値）で行い、境界の `Y♭_0 = -Y_M`・`Z♭_{M+1} = -Z_1` の右辺は `lastSite`・`firstSite` で書く。
モード添字 `μ` は `ℤ` のまま扱う（4 式とも `μ ∈ ℤ` で成り立つ）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixEqualsNegationIfSumIsZero
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimAnticommutatorCheckZY
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixDifferenceZeroIffEqual
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

variable {M : ℕ}

/-- 本文の `Σ_{m=1}^{r+1} O = O` を `Mat(2^M, ℂ)` の番号で読んだ成分へ移した形。 -/
private theorem finite_sum_of_zero_tensorPow (M r : ℕ) :
    ∑ _j : Fin (r + 1), (0 : TensorPow M) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  rw [numberedMatrix_finite_sum]
  exact finite_sum_of_zero_matrices (m := n) (n := n) r

private theorem finite_sum_of_zero_tensorPow_all (M n : ℕ) :
    ∑ _j : Fin n, (0 : TensorPow M) = 0 := by
  cases n with
  | zero => exact Fin.sum_univ_zero _
  | succ r => exact finite_sum_of_zero_tensorPow M r

private theorem finite_sum_of_zero_tensorPow_finset {ι : Type*} [DecidableEq ι]
    (M : ℕ) (s : Finset ι) : (∑ _i ∈ s, (0 : TensorPow M)) = 0 := by
  classical
  let e := Fintype.equivFin {i // i ∈ s}
  calc
    (∑ _i ∈ s, (0 : TensorPow M)) = ∑ _i : {i // i ∈ s}, (0 : TensorPow M) := by
      simpa only [Finset.attach_eq_univ] using
        (Finset.sum_attach s (fun _ : ι => (0 : TensorPow M))).symm
    _ = ∑ _i : Fin (Fintype.card {i // i ∈ s}), (0 : TensorPow M) :=
      Fintype.sum_equiv e _ _ (fun _ => rfl)
    _ = 0 := finite_sum_of_zero_tensorPow_all M _

/-- `finite_sum_of_scalar_multiples` を、空の和も含む `Fin n` の和で読む。 -/
private theorem finite_sum_smul_tensorPow_all (c : ℂ) {n : ℕ} (X : Fin n → TensorPow M) :
    ∑ j, c • X j = c • ∑ j, X j := by
  cases n with
  | zero =>
      -- 空の和（人手の和は 1 項以上なので、Lean だけの場合）
      rw [Fin.sum_univ_zero, Fin.sum_univ_zero]
      ext i j
      exact (complex_times_zero_is_zero c).symm
  | succ r => exact finite_sum_smul_tensorPow c r X

/-! ## 準備: 交換子の線型性 -/

/-- `(a + b) + (c + d) = (a + c) + (b + d)` を成分の複素数の四則で示す（人手の準備の鎖の `complex_numbers_form_a_field` の行）。 -/
private theorem add_add_add_swap_tensorPow (P Q R S : TensorPow M) :
    (P + Q) + (R + S) = (P + R) + (Q + S) := by
  ext i j
  simp only [Matrix.add_apply]
  calc (P i j + Q i j) + (R i j + S i j)
      = P i j + (Q i j + (R i j + S i j)) := complex_numbers_form_a_field_add_assoc _ _ _
    _ = P i j + ((Q i j + R i j) + S i j) := by rw [complex_numbers_form_a_field_add_assoc (Q i j)]
    _ = P i j + ((R i j + Q i j) + S i j) := by rw [complex_numbers_form_a_field_add_comm (Q i j)]
    _ = P i j + (R i j + (Q i j + S i j)) := by rw [complex_numbers_form_a_field_add_assoc (R i j)]
    _ = (P i j + R i j) + (Q i j + S i j) := (complex_numbers_form_a_field_add_assoc _ _ _).symm

/-- 交換子の第 1 引数についての加法性。 -/
private theorem lie_add_left' (A B C : TensorPow M) :
    ⁅A + B, C⁆ = ⁅A, C⁆ + ⁅B, C⁆ := by
  calc ⁅A + B, C⁆
      = (A + B) * C - C * (A + B) := Ring.lie_def _ _
    _ = (A * C + B * C) - C * (A + B) := by rw [add_mul_matrix_tensorPow]
    _ = (A * C + B * C) - (C * A + C * B) := by rw [mul_add_matrix_tensorPow]
    _ = (A * C + B * C) + -(C * A + C * B) := sub_eq_add_neg_tensorPow _ _
    _ = (A * C + B * C) + (-(C * A) + -(C * B)) := by rw [neg_add_tensorPow]
    _ = (A * C + -(C * A)) + (B * C + -(C * B)) := add_add_add_swap_tensorPow _ _ _ _
    _ = (A * C - C * A) + (B * C - C * B) := by
          rw [← sub_eq_add_neg_tensorPow, ← sub_eq_add_neg_tensorPow]
    _ = ⁅A, C⁆ + ⁅B, C⁆ := by rw [Ring.lie_def, Ring.lie_def]

/-- 交換子の第 2 引数についての加法性。 -/
private theorem lie_add_right' (A B C : TensorPow M) :
    ⁅C, A + B⁆ = ⁅C, A⁆ + ⁅C, B⁆ := by
  calc ⁅C, A + B⁆
      = C * (A + B) - (A + B) * C := Ring.lie_def _ _
    _ = (C * A + C * B) - (A + B) * C := by rw [mul_add_matrix_tensorPow]
    _ = (C * A + C * B) - (A * C + B * C) := by rw [add_mul_matrix_tensorPow]
    _ = (C * A + C * B) + -(A * C + B * C) := sub_eq_add_neg_tensorPow _ _
    _ = (C * A + C * B) + (-(A * C) + -(B * C)) := by rw [neg_add_tensorPow]
    _ = (C * A + -(A * C)) + (C * B + -(B * C)) := add_add_add_swap_tensorPow _ _ _ _
    _ = (C * A - A * C) + (C * B - B * C) := by
          rw [← sub_eq_add_neg_tensorPow, ← sub_eq_add_neg_tensorPow]
    _ = ⁅C, A⁆ + ⁅C, B⁆ := by rw [Ring.lie_def, Ring.lie_def]

/-- 交換子の第 1 引数の符号反転。 -/
private theorem lie_neg_left' (A C : TensorPow M) :
    ⁅-A, C⁆ = -⁅A, C⁆ := by
  calc ⁅-A, C⁆
      = (-A) * C - C * (-A) := Ring.lie_def _ _
    _ = -(A * C) - C * (-A) := by rw [neg_mul_matrix_tensorPow]
    _ = -(A * C) - -(C * A) := by rw [mul_neg_matrix_tensorPow]
    _ = -(A * C - C * A) := neg_sub_neg_tensorPow _ _
    _ = -⁅A, C⁆ := by rw [Ring.lie_def]

/-- 交換子の第 1 引数の差。 -/
private theorem lie_sub_left' (A B C : TensorPow M) :
    ⁅A - B, C⁆ = ⁅A, C⁆ - ⁅B, C⁆ := by
  rw [sub_eq_add_neg_tensorPow, lie_add_left', lie_neg_left', ← sub_eq_add_neg_tensorPow]

/-- 交換子の第 2 引数のスカラー倍。 -/
private theorem lie_smul_right' (c : ℂ) (A C : TensorPow M) :
    ⁅C, c • A⁆ = c • ⁅C, A⁆ := by
  calc ⁅C, c • A⁆
      = C * (c • A) - (c • A) * C := Ring.lie_def _ _
    _ = c • (C * A) - (c • A) * C := by rw [mul_smul_matrix_tensorPow]
    _ = c • (C * A) - c • (A * C) := by rw [smul_mul_matrix_tensorPow]
    _ = c • (C * A - A * C) := (smul_sub_tensorPow _ _ _).symm
    _ = c • ⁅C, A⁆ := by rw [Ring.lie_def]

/-- 交換子の第 1 引数のスカラー倍。 -/
private theorem lie_smul_left' (c : ℂ) (A C : TensorPow M) :
    ⁅c • A, C⁆ = c • ⁅A, C⁆ := by
  calc ⁅c • A, C⁆
      = (c • A) * C - C * (c • A) := Ring.lie_def _ _
    _ = c • (A * C) - C * (c • A) := by rw [smul_mul_matrix_tensorPow]
    _ = c • (A * C) - c • (C * A) := by rw [mul_smul_matrix_tensorPow]
    _ = c • (A * C - C * A) := (smul_sub_tensorPow _ _ _).symm
    _ = c • ⁅A, C⁆ := by rw [Ring.lie_def]

/-! ## 準備: `anticommutator_of_Z_and_Y` から従う関係式 -/

/-- `j ≠ k` なら `Z_j Z_k = -Z_k Z_j`。 -/
theorem Z_mul_Z_of_ne {j k : Fin M} (h : j ≠ k) : Z j * Z k = -(Z k * Z j) := by
  have := anticomm_Z_Z j k
  rw [acomm, deltaM_of_ne h, complex_times_zero_is_zero, zero_smul_tensorPow] at this
  exact eq_neg_of_add_eq_zero_tensorPow _ _ this

/-- `j ≠ k` なら `Y_j Y_k = -Y_k Y_j`。 -/
theorem Y_mul_Y_of_ne {j k : Fin M} (h : j ≠ k) : Y j * Y k = -(Y k * Y j) := by
  have := anticomm_Y_Y j k
  rw [acomm, deltaM_of_ne h, complex_times_zero_is_zero, zero_smul_tensorPow] at this
  exact eq_neg_of_add_eq_zero_tensorPow _ _ this

/-- 任意の `j, k` で `Z_j Y_k = -Y_k Z_j`。 -/
theorem Z_mul_Y_anticomm (j k : Fin M) : Z j * Y k = -(Y k * Z j) := by
  have := anticomm_Z_Y j k
  rw [acomm] at this
  exact eq_neg_of_add_eq_zero_tensorPow _ _ this

/-- 任意の `j, k` で `Y_j Z_k = -Z_k Y_j`。 -/
theorem Y_mul_Z_anticomm (j k : Fin M) : Y j * Z k = -(Z k * Y j) := by
  have := anticomm_Z_Y k j
  rw [acomm, add_comm_tensorPow] at this
  exact eq_neg_of_add_eq_zero_tensorPow _ _ this

/-- 人手の準備の「両辺を `2` で割る」段: `X + X = 2I` なら `X = I`。 -/
private theorem eq_one_of_add_self_eq_two_smul_one {X : TensorPow M}
    (h : X + X = (2 : ℂ) • (1 : TensorPow M)) : X = 1 := by
  -- `2^{-1}` は実数 `1/2` の像で、`2^{-1}·2 = 1` は成分の計算
  let y : ℂ := ((1 / 2 : ℝ) : ℂ)
  have hy : y * 2 = 1 :=
    Complex.ext (show (1 / 2 : ℝ) * 2 - 0 * 0 = 1 by norm_num) (show (1 / 2 : ℝ) * 0 + 0 * 2 = 0 by norm_num)
  calc X = (1 : ℂ) • X := (one_smul_tensorPow X).symm
    _ = (y * 2) • X := by rw [hy]
    _ = y • ((2 : ℂ) • X) := (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = y • (X + X) := by rw [matrix_two_smul_by_components]
    _ = y • ((2 : ℂ) • (1 : TensorPow M)) := by rw [h]
    _ = (y * 2) • (1 : TensorPow M) := scalar_multiple_is_associative_tensorPow _ _ _
    _ = (1 : ℂ) • (1 : TensorPow M) := by rw [hy]
    _ = 1 := one_smul_tensorPow _

/-- 人手の準備の `2Z_jZ_j = 2I` から得る `Z_jZ_j = I`。 -/
theorem Z_mul_self_from_anticomm (j : Fin M) : Z j * Z j = 1 := by
  have h := anticomm_Z_Z j j
  rw [acomm, deltaM_self, complex_numbers_form_a_field_mul_one] at h
  exact eq_one_of_add_self_eq_two_smul_one h

/-- 人手の準備の `2Y_jY_j = 2I` から得る `Y_jY_j = I`。 -/
theorem Y_mul_self_from_anticomm (j : Fin M) : Y j * Y j = 1 := by
  have h := anticomm_Y_Y j j
  rw [acomm, deltaM_self, complex_numbers_form_a_field_mul_one] at h
  exact eq_one_of_add_self_eq_two_smul_one h

/-! ## Step 1: 相異なる添字の項が消える -/

/-- `a ≠ j` なら `[Z_a Y_a, Z_j] = 0`。 -/
theorem lie_ZY_Z_of_ne {a j : Fin M} (h : a ≠ j) : ⁅Z a * Y a, Z j⁆ = 0 := by
  calc ⁅Z a * Y a, Z j⁆
      = (Z a * Y a) * Z j - Z j * (Z a * Y a) := Ring.lie_def _ _
    _ = Z a * (Y a * Z j) - Z j * (Z a * Y a) := by rw [mat_mult_associative_tensorPow]
    _ = Z a * (-(Z j * Y a)) - Z j * (Z a * Y a) := by rw [Y_mul_Z_anticomm]
    _ = -((Z a * Z j) * Y a) - Z j * (Z a * Y a) := by rw [mul_neg_matrix_tensorPow, mat_mult_associative_tensorPow]
    _ = -((-(Z j * Z a)) * Y a) - Z j * (Z a * Y a) := by rw [Z_mul_Z_of_ne h]
    _ = (Z j * Z a) * Y a - Z j * (Z a * Y a) := by rw [neg_mul_matrix_tensorPow, neg_neg_tensorPow]
    _ = Z j * (Z a * Y a) - Z j * (Z a * Y a) := by rw [mat_mult_associative_tensorPow]
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl  -- `matrix_difference_zero_iff_equal` の `⟸`

/-- `a ≠ j` なら `[Z_a Y_a, Y_j] = 0`。 -/
theorem lie_ZY_Y_of_ne {a j : Fin M} (h : a ≠ j) : ⁅Z a * Y a, Y j⁆ = 0 := by
  calc ⁅Z a * Y a, Y j⁆
      = (Z a * Y a) * Y j - Y j * (Z a * Y a) := Ring.lie_def _ _
    _ = Z a * (Y a * Y j) - Y j * (Z a * Y a) := by rw [mat_mult_associative_tensorPow]
    _ = Z a * (-(Y j * Y a)) - Y j * (Z a * Y a) := by rw [Y_mul_Y_of_ne h]
    _ = -((Z a * Y j) * Y a) - Y j * (Z a * Y a) := by rw [mul_neg_matrix_tensorPow, mat_mult_associative_tensorPow]
    _ = -((-(Y j * Z a)) * Y a) - Y j * (Z a * Y a) := by rw [Z_mul_Y_anticomm]
    _ = (Y j * Z a) * Y a - Y j * (Z a * Y a) := by rw [neg_mul_matrix_tensorPow, neg_neg_tensorPow]
    _ = Y j * (Z a * Y a) - Y j * (Z a * Y a) := by rw [mat_mult_associative_tensorPow]
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl  -- `matrix_difference_zero_iff_equal` の `⟸`

/-- `b ≠ j` なら `[Y_a Z_b, Z_j] = 0`。 -/
theorem lie_YZ_Z_of_ne (a : Fin M) {b j : Fin M} (h : b ≠ j) : ⁅Y a * Z b, Z j⁆ = 0 := by
  calc ⁅Y a * Z b, Z j⁆
      = (Y a * Z b) * Z j - Z j * (Y a * Z b) := Ring.lie_def _ _
    _ = Y a * (Z b * Z j) - Z j * (Y a * Z b) := by rw [mat_mult_associative_tensorPow]
    _ = Y a * (-(Z j * Z b)) - Z j * (Y a * Z b) := by rw [Z_mul_Z_of_ne h]
    _ = -((Y a * Z j) * Z b) - Z j * (Y a * Z b) := by rw [mul_neg_matrix_tensorPow, mat_mult_associative_tensorPow]
    _ = -((-(Z j * Y a)) * Z b) - Z j * (Y a * Z b) := by rw [Y_mul_Z_anticomm]
    _ = (Z j * Y a) * Z b - Z j * (Y a * Z b) := by rw [neg_mul_matrix_tensorPow, neg_neg_tensorPow]
    _ = Z j * (Y a * Z b) - Z j * (Y a * Z b) := by rw [mat_mult_associative_tensorPow]
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl  -- `matrix_difference_zero_iff_equal` の `⟸`

/-- `a ≠ j` なら `[Y_a Z_b, Y_j] = 0`。 -/
theorem lie_YZ_Y_of_ne {a j : Fin M} (b : Fin M) (h : a ≠ j) : ⁅Y a * Z b, Y j⁆ = 0 := by
  calc ⁅Y a * Z b, Y j⁆
      = (Y a * Z b) * Y j - Y j * (Y a * Z b) := Ring.lie_def _ _
    _ = Y a * (Z b * Y j) - Y j * (Y a * Z b) := by rw [mat_mult_associative_tensorPow]
    _ = Y a * (-(Y j * Z b)) - Y j * (Y a * Z b) := by rw [Z_mul_Y_anticomm]
    _ = -((Y a * Y j) * Z b) - Y j * (Y a * Z b) := by rw [mul_neg_matrix_tensorPow, mat_mult_associative_tensorPow]
    _ = -((-(Y j * Y a)) * Z b) - Y j * (Y a * Z b) := by rw [Y_mul_Y_of_ne h]
    _ = (Y j * Y a) * Z b - Y j * (Y a * Z b) := by rw [neg_mul_matrix_tensorPow, neg_neg_tensorPow]
    _ = Y j * (Y a * Z b) - Y j * (Y a * Z b) := by rw [mat_mult_associative_tensorPow]
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl  -- `matrix_difference_zero_iff_equal` の `⟸`

/-! ## Step 1: 同じ添字を含む項 -/

/-- 本文の「同類項をまとめる」「スカラー倍の符号の整理」の段の `(−c)X = −(cX)`（`multiply_by_minus_one`・
`scalar_multiple_is_associative`・`negation_is_scalar_multiple_by_minus_one`）。 -/
theorem negated_scalar_smul_tensorPow (c : ℂ) (X : TensorPow M) : (-c) • X = -(c • X) :=
  calc (-c) • X
      = ((-1) * c) • X := by
        rw [show (-c) = (-1) * c by simpa only [Complex.ofReal_neg, Complex.ofReal_one] using complex_neg_eq_ofReal_neg_one_mul c]
    _ = (-1 : ℂ) • (c • X) := (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = -(c • X) := (neg_eq_neg_one_smul_tensorPow _).symm

/-- `[Z_j Y_j, Z_j] = -2 Y_j`。 -/
theorem lie_ZY_Z_self (j : Fin M) : ⁅Z j * Y j, Z j⁆ = (-2 : ℂ) • Y j := by
  calc ⁅Z j * Y j, Z j⁆
      = (Z j * Y j) * Z j - Z j * (Z j * Y j) := Ring.lie_def _ _
    _ = Z j * (Y j * Z j) - (Z j * Z j) * Y j := by rw [mat_mult_associative_tensorPow, mat_mult_associative_tensorPow]
    _ = Z j * (-(Z j * Y j)) - (Z j * Z j) * Y j := by rw [Y_mul_Z_anticomm]
    _ = -((Z j * Z j) * Y j) - (Z j * Z j) * Y j := by rw [mul_neg_matrix_tensorPow, mat_mult_associative_tensorPow]
    _ = -(1 * Y j) - 1 * Y j := by rw [Z_mul_self_from_anticomm]
    _ = -Y j - Y j := by rw [identity_matrix_mul_tensorPow]  -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = -Y j + -Y j := sub_eq_add_neg_tensorPow _ _
    _ = -(Y j + Y j) := (neg_add_tensorPow _ _).symm
    _ = (-2 : ℂ) • Y j := by rw [negated_scalar_smul_tensorPow, matrix_two_smul_by_components]

/-- `[Z_j Y_j, Y_j] = 2 Z_j`。 -/
theorem lie_ZY_Y_self (j : Fin M) : ⁅Z j * Y j, Y j⁆ = (2 : ℂ) • Z j := by
  calc ⁅Z j * Y j, Y j⁆
      = (Z j * Y j) * Y j - Y j * (Z j * Y j) := Ring.lie_def _ _
    _ = Z j * (Y j * Y j) - (Y j * Z j) * Y j := by rw [mat_mult_associative_tensorPow, mat_mult_associative_tensorPow]
    _ = Z j * 1 - (Y j * Z j) * Y j := by rw [Y_mul_self_from_anticomm]
    _ = Z j - (Y j * Z j) * Y j := by rw [mul_identity_matrix_tensorPow]  -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = Z j - (-(Z j * Y j)) * Y j := by rw [Y_mul_Z_anticomm]
    _ = Z j + Z j * (Y j * Y j) := by rw [neg_mul_matrix_tensorPow, sub_eq_add_neg_tensorPow, neg_neg_tensorPow, mat_mult_associative_tensorPow]
    _ = Z j + Z j * 1 := by rw [Y_mul_self_from_anticomm]
    _ = Z j + Z j := by rw [mul_identity_matrix_tensorPow]  -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (2 : ℂ) • Z j := (matrix_two_smul_by_components _).symm

/-- `[Y_a Z_b, Z_b] = 2 Y_a`（人手の `[Y_m Z_{m+1}, Z_{m+1}] = 2Y_m` と、境界項 `[Y_M Z_1, Z_1]` の内側）。 -/
theorem lie_YZ_Z_right (a b : Fin M) : ⁅Y a * Z b, Z b⁆ = (2 : ℂ) • Y a := by
  calc ⁅Y a * Z b, Z b⁆
      = (Y a * Z b) * Z b - Z b * (Y a * Z b) := Ring.lie_def _ _
    _ = Y a * (Z b * Z b) - (Z b * Y a) * Z b := by rw [mat_mult_associative_tensorPow, mat_mult_associative_tensorPow]
    _ = Y a * 1 - (Z b * Y a) * Z b := by rw [Z_mul_self_from_anticomm]
    _ = Y a - (Z b * Y a) * Z b := by rw [mul_identity_matrix_tensorPow]  -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = Y a - (-(Y a * Z b)) * Z b := by rw [Z_mul_Y_anticomm]
    _ = Y a + Y a * (Z b * Z b) := by rw [neg_mul_matrix_tensorPow, sub_eq_add_neg_tensorPow, neg_neg_tensorPow, mat_mult_associative_tensorPow]
    _ = Y a + Y a * 1 := by rw [Z_mul_self_from_anticomm]
    _ = Y a + Y a := by rw [mul_identity_matrix_tensorPow]  -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (2 : ℂ) • Y a := (matrix_two_smul_by_components _).symm

/-- `[Y_a Z_b, Y_a] = -2 Z_b`（人手の `[Y_m Z_{m+1}, Y_m] = -2Z_{m+1}` と、境界項 `[Y_M Z_1, Y_M]` の内側）。 -/
theorem lie_YZ_Y_left (a b : Fin M) : ⁅Y a * Z b, Y a⁆ = (-2 : ℂ) • Z b := by
  calc ⁅Y a * Z b, Y a⁆
      = (Y a * Z b) * Y a - Y a * (Y a * Z b) := Ring.lie_def _ _
    _ = Y a * (Z b * Y a) - (Y a * Y a) * Z b := by rw [mat_mult_associative_tensorPow, mat_mult_associative_tensorPow]
    _ = Y a * (-(Y a * Z b)) - (Y a * Y a) * Z b := by rw [Z_mul_Y_anticomm]
    _ = -((Y a * Y a) * Z b) - (Y a * Y a) * Z b := by rw [mul_neg_matrix_tensorPow, mat_mult_associative_tensorPow]
    _ = -(1 * Z b) - 1 * Z b := by rw [Y_mul_self_from_anticomm]
    _ = -Z b - Z b := by rw [identity_matrix_mul_tensorPow]  -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = -Z b + -Z b := sub_eq_add_neg_tensorPow _ _
    _ = -(Z b + Z b) := (neg_add_tensorPow _ _).symm
    _ = (-2 : ℂ) • Z b := by rw [negated_scalar_smul_tensorPow, matrix_two_smul_by_components]

/-! ## Step 1: 反周期的な延長 `Y♭_l`, `Z♭_l` -/

/-- 人手 Step 1 の `Y♭_l`（`l = 0, …, M`）: `Y♭_0 := -Y_M`、`1 ≤ l ≤ M` で `Y♭_l := Y_l`。
範囲外の `l` では `0` と置く（使わない）。 -/
noncomputable def Yflat (M : ℕ) (l : ℕ) : TensorPow M :=
  if h : 1 ≤ l ∧ l ≤ M then Y ⟨l - 1, by omega⟩
  else if h0 : l = 0 ∧ 0 < M then -Y ⟨M - 1, by omega⟩ else 0

/-- 人手 Step 1 の `Z♭_l`（`l = 1, …, M+1`）: `Z♭_{M+1} := -Z_1`、`1 ≤ l ≤ M` で `Z♭_l := Z_l`。
範囲外の `l` では `0` と置く（使わない）。 -/
noncomputable def Zflat (M : ℕ) (l : ℕ) : TensorPow M :=
  if h : 1 ≤ l ∧ l ≤ M then Z ⟨l - 1, by omega⟩
  else if h0 : l = M + 1 ∧ 0 < M then -Z ⟨0, by omega⟩ else 0

/-- `1 ≤ l ≤ M` では `Y♭_l = Y_l`（Lean の添字では `Yflat M (k+1) = Y k`）。 -/
theorem Yflat_succ (k : Fin M) : Yflat M ((k : ℕ) + 1) = Y k := by
  rw [Yflat, dif_pos ⟨by omega, k.isLt⟩]
  congr 1

/-- `Y♭_0 = -Y_M`（人手のサイト `M` は `lastSite`）。 -/
theorem Yflat_zero (hM : M ≠ 0) : Yflat M 0 = -Y (lastSite M hM) := by
  rw [Yflat, dif_neg (by omega), dif_pos ⟨rfl, Nat.pos_of_ne_zero hM⟩]
  rfl

/-- `1 ≤ l ≤ M` では `Z♭_l = Z_l`（Lean の添字では `Zflat M (k+1) = Z k`）。 -/
theorem Zflat_succ (k : Fin M) : Zflat M ((k : ℕ) + 1) = Z k := by
  rw [Zflat, dif_pos ⟨by omega, k.isLt⟩]
  congr 1

/-- `Z♭_{M+1} = -Z_1`（人手のサイト `1` は `firstSite`）。 -/
theorem Zflat_last (hM : M ≠ 0) : Zflat M (M + 1) = -Z (firstSite M hM) := by
  rw [Zflat, dif_neg (by omega), dif_pos ⟨rfl, Nat.pos_of_ne_zero hM⟩]
  rfl

/-! ## Step 1: 和へまとめる -/

/-- 交換子の第 1 引数についての加法性（有限和）。加法性を項の数だけ繰り返す。
本文の和は項を一つ以上持つ。 -/
theorem sum_lie' {ι : Type*} [Fintype ι] [Nonempty ι] (x : ι → TensorPow M) (w : TensorPow M) :
    ⁅∑ i, x i, w⁆ = ∑ i, ⁅x i, w⁆ := by
  have h : ∀ s : Finset ι, s.Nonempty → ⁅∑ i ∈ s, x i, w⁆ = ∑ i ∈ s, ⁅x i, w⁆ := by
    intro s hs
    induction hs using Finset.Nonempty.cons_induction with
    | singleton i => rw [Finset.sum_singleton, Finset.sum_singleton]
    | cons i s hi _ ih => rw [Finset.sum_cons, Finset.sum_cons, lie_add_left', ih]
  exact h Finset.univ Finset.univ_nonempty

/-- 交換子の第 1 引数についての線型性（有限和とスカラー倍）。 -/
theorem lie_sum_smul_left' {ι : Type*} [Fintype ι] [Nonempty ι] (c : ι → ℂ) (x : ι → TensorPow M)
    (w : TensorPow M) : ⁅∑ i, c i • x i, w⁆ = ∑ i, c i • ⁅x i, w⁆ := by
  rw [sum_lie']
  exact Finset.sum_congr rfl fun i _ => lie_smul_left' _ _ _

/-- 交換子の第 2 引数についての線型性（有限和とスカラー倍）。加法性を項の数だけ繰り返し、各項のスカラーを外へ出す。 -/
theorem lie_sum_smul_right' {ι : Type*} [Fintype ι] [Nonempty ι] (c : ι → ℂ) (x : ι → TensorPow M)
    (w : TensorPow M) : ⁅w, ∑ i, c i • x i⁆ = ∑ i, c i • ⁅w, x i⁆ := by
  have h : ∀ s : Finset ι, s.Nonempty → ⁅w, ∑ i ∈ s, c i • x i⁆ = ∑ i ∈ s, c i • ⁅w, x i⁆ := by
    intro s hs
    induction hs using Finset.Nonempty.cons_induction with
    | singleton i => rw [Finset.sum_singleton, Finset.sum_singleton, lie_smul_right']
    | cons i s hi _ ih =>
        rw [Finset.sum_cons, Finset.sum_cons, lie_add_right', lie_smul_right', ih]
  exact h Finset.univ Finset.univ_nonempty

/-- **Step 1 の第 1 式** `[H_2, Z_j] = -2 Y_j`。 -/
theorem lie_H2_Z (j : Fin M) : ⁅H2 M, Z j⁆ = (-2 : ℂ) • Y j := by
  haveI : Nonempty (Fin M) := ⟨j⟩
  calc ⁅H2 M, Z j⁆
      = ⁅∑ a : Fin M, Z a * Y a, Z j⁆ := rfl
    _ = ∑ a : Fin M, ⁅Z a * Y a, Z j⁆ := sum_lie' _ _
    _ = ⁅Z j * Y j, Z j⁆ + ∑ a ∈ (Finset.univ : Finset (Fin M)).erase j,
          ⁅Z a * Y a, Z j⁆ := by
          exact (Finset.add_sum_erase Finset.univ (fun a => ⁅Z a * Y a, Z j⁆)
            (Finset.mem_univ j)).symm
    _ = ⁅Z j * Y j, Z j⁆ + ∑ _a ∈ (Finset.univ : Finset (Fin M)).erase j,
          (0 : TensorPow M) := by
          congr 1
          apply Finset.sum_congr rfl
          intro a ha
          exact lie_ZY_Z_of_ne (Finset.mem_erase.mp ha).1
    _ = ⁅Z j * Y j, Z j⁆ + 0 := by rw [finite_sum_of_zero_tensorPow_finset]
    _ = ⁅Z j * Y j, Z j⁆ := matrix_add_zero_matrix_tensorPow _
    _ = (-2 : ℂ) • Y j := lie_ZY_Z_self j

/-- **Step 1 の第 2 式** `[H_2, Y_j] = 2 Z_j`。 -/
theorem lie_H2_Y (j : Fin M) : ⁅H2 M, Y j⁆ = (2 : ℂ) • Z j := by
  haveI : Nonempty (Fin M) := ⟨j⟩
  calc ⁅H2 M, Y j⁆
      = ⁅∑ a : Fin M, Z a * Y a, Y j⁆ := rfl
    _ = ∑ a : Fin M, ⁅Z a * Y a, Y j⁆ := sum_lie' _ _
    _ = ⁅Z j * Y j, Y j⁆ + ∑ a ∈ (Finset.univ : Finset (Fin M)).erase j,
          ⁅Z a * Y a, Y j⁆ := by
          exact (Finset.add_sum_erase Finset.univ (fun a => ⁅Z a * Y a, Y j⁆)
            (Finset.mem_univ j)).symm
    _ = ⁅Z j * Y j, Y j⁆ + ∑ _a ∈ (Finset.univ : Finset (Fin M)).erase j,
          (0 : TensorPow M) := by
          congr 1
          apply Finset.sum_congr rfl
          intro a ha
          exact lie_ZY_Y_of_ne (Finset.mem_erase.mp ha).1
    _ = ⁅Z j * Y j, Y j⁆ + 0 := by rw [finite_sum_of_zero_tensorPow_finset]
    _ = ⁅Z j * Y j, Y j⁆ := matrix_add_zero_matrix_tensorPow _
    _ = (2 : ℂ) • Z j := lie_ZY_Y_self j

/-- `2 ≤ j ≤ M` の本文の鎖。境界の項が零になった後、零行列を引く段を保つ。 -/
private theorem lie_H1Plus_Z_nonfirst (r : ℕ) (k : Fin (r + 2))
    (hk : finIndexToZZ (r + 2) k ≠ 1) :
    ⁅H1plus (r + 2), Z k⁆ = (2 : ℂ) • Yflat (r + 2) (k : ℕ) := by
  have hk0 : k ≠ 0 := by
    intro h
    apply hk
    rw [h]
    exact finIndexToZZ_firstSite (Nat.succ_ne_zero (r + 1))
  let i : Fin (r + 1) := k.pred hk0
  have hki : Fin.succ i = k := Fin.succ_pred k hk0
  calc
    ⁅H1plus (r + 2), Z k⁆
        = ⁅(∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) -
              Y (Fin.last (r + 1)) * Z 0, Z k⁆ := by rw [H1plus_eq_sub]
    _ = (∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Z k⁆) -
          ⁅Y (Fin.last (r + 1)) * Z 0, Z k⁆ := by
          rw [lie_sub_left', sum_lie']
    _ = (∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Z k⁆) - 0 := by
          rw [lie_YZ_Z_of_ne _ hk0.symm]
    _ = ∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Z k⁆ :=
          matrix_sub_zero_matrix_tensorPow _
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Z k⁆ +
          ∑ m ∈ (Finset.univ : Finset (Fin (r + 1))).erase i,
            ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Z k⁆ := by
          exact (Finset.add_sum_erase Finset.univ _ (Finset.mem_univ i)).symm
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Z k⁆ +
          ∑ _m ∈ (Finset.univ : Finset (Fin (r + 1))).erase i,
            (0 : TensorPow (r + 2)) := by
          congr 1
          apply Finset.sum_congr rfl
          intro m hm
          have hne : Fin.succ m ≠ k := by
            intro he
            apply (Finset.mem_erase.mp hm).1
            apply Fin.ext
            have hmv := congrArg Fin.val he
            have hiv := congrArg Fin.val hki
            simp only [Fin.val_succ] at hmv hiv
            omega
          exact lie_YZ_Z_of_ne _ hne
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Z k⁆ + 0 := by
          rw [finite_sum_of_zero_tensorPow_finset]
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Z k⁆ :=
          matrix_add_zero_matrix_tensorPow _
    _ = (2 : ℂ) • Y (Fin.castSucc i) := by rw [hki, lie_YZ_Z_right]
    _ = (2 : ℂ) • Yflat (r + 2) (k : ℕ) := by
          have hkval : (k : ℕ) = ((Fin.castSucc i : Fin (r + 2)) : ℕ) + 1 := by
            have hiv := congrArg Fin.val hki
            simpa only [Fin.val_succ, Fin.val_castSucc] using hiv.symm
          rw [hkval, Yflat_succ]

/-- Step 1 の `j=1` の鎖: 内側の和から境界項を引いた形で計算する。 -/
private theorem lie_H1Plus_Z_first (r : ℕ) (k : Fin (r + 2))
    (hk : finIndexToZZ (r + 2) k = 1) :
    ⁅H1plus (r + 2), Z k⁆ = (2 : ℂ) • Yflat (r + 2) (k : ℕ) := by
  have hkval : (k : ℕ) = 0 :=
    (finIndexToZZ_eq_inclusion_add_one_iff_val_eq (r + 2) k 0).1
      (by rw [hk]; exact (zero_add (1 : ℤ)).symm)
  have hk0 : k = 0 := Fin.ext hkval
  have hlast : lastSite (r + 2) (Nat.succ_ne_zero (r + 1)) = Fin.last (r + 1) := by
    apply Fin.ext
    simp [lastSite]
  calc
    ⁅H1plus (r + 2), Z k⁆
        = ⁅(∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) -
              Y (Fin.last (r + 1)) * Z 0, Z k⁆ := by rw [H1plus_eq_sub]
    _ = (∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Z k⁆) +
          ⁅-(Y (Fin.last (r + 1)) * Z 0), Z k⁆ := by
          rw [sub_eq_add_neg_tensorPow, lie_add_left', sum_lie']
    _ = (∑ _m : Fin (r + 1), (0 : TensorPow (r + 2))) +
          ⁅-(Y (Fin.last (r + 1)) * Z 0), Z k⁆ := by
          congr 1
          apply Finset.sum_congr rfl
          intro m _
          exact lie_YZ_Z_of_ne _ (by rw [hk0]; exact Fin.succ_ne_zero m)
    _ = 0 + ⁅-(Y (Fin.last (r + 1)) * Z 0), Z k⁆ := by
          rw [finite_sum_of_zero_tensorPow]
    _ = ⁅-(Y (Fin.last (r + 1)) * Z 0), Z k⁆ :=
          zero_matrix_plus_matrix_tensorPow _
    _ = -⁅Y (Fin.last (r + 1)) * Z 0, Z k⁆ := lie_neg_left' _ _
    _ = -((2 : ℂ) • Y (Fin.last (r + 1))) := by rw [hk0, lie_YZ_Z_right]
    _ = (2 : ℂ) • Yflat (r + 2) (k : ℕ) := by
          rw [hkval, Yflat_zero (Nat.succ_ne_zero (r + 1))]
          rw [hlast, smul_neg_matrix_tensorPow]

/-- **Step 1 の第 3 式** `[H_1^{(+)}, Z_j] = 2 Y♭_{j-1}`。人手の添字 `j` は `finIndexToZZ M k`（`def_index_set_from_one_to_n`）で、
延長の自然数の添字 `ι_{ℕ→ℤ}(k.val) = finIndexToZZ M k − 1_ℤ` が人手の `j − 1` である。

人手は `2 ≤ j ≤ M` と `j = 1` に分ける。Lean は `finIndexToZZ M k = 1`（`j = 1`）とその否定（`2 ≤ j ≤ M`）で分けるので、
二つの場合の並びは人手と逆である。どちらも、`Z_j` を右因子に持つただ 1 つの項（`2 ≤ j ≤ M` なら `m = j - 1`、`j = 1` なら境界項 `-Y_M Z_1`）以外は
`[Y_a Z_b, Z_j] = 0 (b ≠ j)` で消える。 -/
theorem lie_H1Plus_Z (k : Fin M) : ⁅H1plus M, Z k⁆ = (2 : ℂ) • Yflat M (k : ℕ) := by
  have hM : 0 < M := Fin.pos k
  -- 人手の添字 `j ∈ {1,…,M}` は `finIndexToZZ M k`、和の添字 `m` は `finIndexToZZ M m`（`def_index_set_from_one_to_n`）。
  -- 場合分けはこの像の ℤ の比較で行い、分けた後のサイトの等号は全単射の補題の単射で、`m = j - 1` のサイトは全射で得る
  have hinj := (finIndexToZZ_bijective_onto_index_set M).1
  have hrange := (finIndexToZZ_bijective_onto_index_set M).2.1
  have hsurj := (finIndexToZZ_bijective_onto_index_set M).2.2
  by_cases hk : finIndexToZZ M k = 1
  · -- `M = 1` は本文の仮定外。`M ≥ 2` は本文の境界の鎖を使う。
    by_cases hM1 : M = 1
    ·
      haveI : Nonempty (Fin M) := ⟨k⟩
      rw [H1plus, lie_sum_smul_left']
      set last : Fin M := lastSite M hM.ne'
      have hlastZ : finIndexToZZ M last = inclusionNNtoZZ M := finIndexToZZ_lastSite hM.ne'
      have hlast : (last : ℕ) + 1 = M := (finIndexToZZ_eq_iff_val_add_one_eq M last).1 hlastZ
      have hnext : nextSite last = k := hinj _ _ (by rw [finIndexToZZ_nextSite_of_last hlast, hk])
      -- 延長 `Y♭` の添字（ℕ）へ移す: 人手の `j - 1 = 0`（`inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ` と ℤ の `0 + 1 = 1`）
      have hk0 : (k : ℕ) = 0 :=
        (finIndexToZZ_eq_inclusion_add_one_iff_val_eq M k 0).1 (by rw [hk]; exact (zero_add (1 : ℤ)).symm)
      calc
        (∑ m : Fin M, lastSign (-1) m • ⁅Y m * Z (nextSite m), Z k⁆)
            = (∑ m ∈ (Finset.univ : Finset (Fin M)).erase last,
                  lastSign (-1) m • ⁅Y m * Z (nextSite m), Z k⁆) +
                lastSign (-1) last • ⁅Y last * Z (nextSite last), Z k⁆ := by
                exact (Finset.sum_erase_add Finset.univ _ (Finset.mem_univ last)).symm
        _ = (∑ _m ∈ (Finset.univ : Finset (Fin M)).erase last,
                (0 : TensorPow M)) +
                lastSign (-1) last • ⁅Y last * Z (nextSite last), Z k⁆ := by
                congr 1
                apply Finset.sum_congr rfl
                intro m hm
                have hne : nextSite m ≠ k := by
                  intro he
                  apply (Finset.mem_erase.mp hm).1
                  by_cases hmlast : finIndexToZZ M m = inclusionNNtoZZ M
                  · exact hinj _ _ (by rw [hmlast, hlastZ])
                  · have hlt : (m : ℕ) + 1 < M := by
                      have := (finIndexToZZ_eq_iff_val_add_one_eq M m).not.1 hmlast
                      have := m.isLt
                      omega
                    have h1 := finIndexToZZ_nextSite_of_lt hlt
                    rw [he, hk] at h1
                    have := (hrange m).1
                    omega
                exact absurd (Fin.ext (by have := m.isLt; have := k.isLt; omega)) (Finset.mem_erase.mp hm).1
        _ = 0 + lastSign (-1) last • ⁅Y last * Z (nextSite last), Z k⁆ := by
                rw [finite_sum_of_zero_tensorPow_finset]
        _ = lastSign (-1) last • ⁅Y last * Z (nextSite last), Z k⁆ :=
                zero_matrix_plus_matrix_tensorPow _
        _ = (2 : ℂ) • Yflat M (k : ℕ) := by
                rw [lastSign_of_last hlast, hnext, lie_YZ_Z_right, hk0, Yflat_zero hM.ne',
                  scalar_multiple_is_associative_tensorPow, smul_neg_matrix_tensorPow, ← negated_scalar_smul_tensorPow]
                congr 1
                complex_by_components
    · have hM2 : 2 ≤ M := by omega
      obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
      exact lie_H1Plus_Z_first r k hk
  · -- `2 ≤ j ≤ M`: 本文の「有限和−境界項」の鎖を使う
    have hM2 : 2 ≤ M := by
      have hkpos : 0 < (k : ℕ) := by
        by_contra h
        have hkzero : k = firstSite M hM.ne' := by
          apply Fin.ext
          simp only [firstSite, Fin.val_mk]
          omega
        apply hk
        rw [hkzero]
        exact finIndexToZZ_firstSite hM.ne'
      have := k.isLt
      omega
    obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
    exact lie_H1Plus_Z_nonfirst r k hk

/-- `1 ≤ j ≤ M-1` の本文の鎖。境界の項が零になった後、零行列を引く段を保つ。 -/
private theorem lie_H1Plus_Y_nonlast (r : ℕ) (k : Fin (r + 2))
    (hk : finIndexToZZ (r + 2) k ≠ inclusionNNtoZZ (r + 2)) :
    ⁅H1plus (r + 2), Y k⁆ = (-2 : ℂ) • Zflat (r + 2) ((k : ℕ) + 2) := by
  have hkLast : k ≠ Fin.last (r + 1) := by
    intro h
    apply hk
    rw [h]
    exact finIndexToZZ_lastSite (Nat.succ_ne_zero (r + 1))
  let i : Fin (r + 1) := k.castPred hkLast
  have hki : Fin.castSucc i = k := Fin.castSucc_castPred k hkLast
  calc
    ⁅H1plus (r + 2), Y k⁆
        = ⁅(∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) -
              Y (Fin.last (r + 1)) * Z 0, Y k⁆ := by rw [H1plus_eq_sub]
    _ = (∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Y k⁆) -
          ⁅Y (Fin.last (r + 1)) * Z 0, Y k⁆ := by
          rw [lie_sub_left', sum_lie']
    _ = (∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Y k⁆) - 0 := by
          rw [lie_YZ_Y_of_ne _ hkLast.symm]
    _ = ∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Y k⁆ :=
          matrix_sub_zero_matrix_tensorPow _
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Y k⁆ +
          ∑ m ∈ (Finset.univ : Finset (Fin (r + 1))).erase i,
            ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Y k⁆ := by
          exact (Finset.add_sum_erase Finset.univ _ (Finset.mem_univ i)).symm
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Y k⁆ +
          ∑ _m ∈ (Finset.univ : Finset (Fin (r + 1))).erase i,
            (0 : TensorPow (r + 2)) := by
          congr 1
          apply Finset.sum_congr rfl
          intro m hm
          have hne : Fin.castSucc m ≠ k := by
            intro he
            apply (Finset.mem_erase.mp hm).1
            apply Fin.ext
            have hmv := congrArg Fin.val he
            have hiv := congrArg Fin.val hki
            simp only [Fin.val_castSucc] at hmv hiv
            omega
          exact lie_YZ_Y_of_ne _ hne
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Y k⁆ + 0 := by
          rw [finite_sum_of_zero_tensorPow_finset]
    _ = ⁅Y (Fin.castSucc i) * Z (Fin.succ i), Y k⁆ :=
          matrix_add_zero_matrix_tensorPow _
    _ = (-2 : ℂ) • Z (Fin.succ i) := by rw [hki, lie_YZ_Y_left]
    _ = (-2 : ℂ) • Zflat (r + 2) ((k : ℕ) + 2) := by
          have hkval : (k : ℕ) + 2 = ((Fin.succ i : Fin (r + 2)) : ℕ) + 1 := by
            have hiv := congrArg Fin.val hki
            simpa only [Fin.val_succ, Fin.val_castSucc] using congrArg (· + 2) hiv.symm
          rw [hkval, Zflat_succ]

/-- Step 1 の `j=M` の鎖: 内側の和から境界項を引いた形で計算する。 -/
private theorem lie_H1Plus_Y_last (r : ℕ) (k : Fin (r + 2))
    (hk : finIndexToZZ (r + 2) k = inclusionNNtoZZ (r + 2)) :
    ⁅H1plus (r + 2), Y k⁆ = (-2 : ℂ) • Zflat (r + 2) ((k : ℕ) + 2) := by
  have hkval : (k : ℕ) + 1 = r + 2 :=
    (finIndexToZZ_eq_iff_val_add_one_eq (r + 2) k).1 hk
  have hklast : k = Fin.last (r + 1) := by
    apply Fin.ext
    simp only [Fin.val_last]
    omega
  have hindex : (k : ℕ) + 2 = (r + 2) + 1 := by omega
  have hfirst : firstSite (r + 2) (Nat.succ_ne_zero (r + 1)) = (0 : Fin (r + 2)) := by
    apply Fin.ext
    rfl
  calc
    ⁅H1plus (r + 2), Y k⁆
        = ⁅(∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) -
              Y (Fin.last (r + 1)) * Z 0, Y k⁆ := by rw [H1plus_eq_sub]
    _ = (∑ m : Fin (r + 1), ⁅Y (Fin.castSucc m) * Z (Fin.succ m), Y k⁆) +
          ⁅-(Y (Fin.last (r + 1)) * Z 0), Y k⁆ := by
          rw [sub_eq_add_neg_tensorPow, lie_add_left', sum_lie']
    _ = (∑ _m : Fin (r + 1), (0 : TensorPow (r + 2))) +
          ⁅-(Y (Fin.last (r + 1)) * Z 0), Y k⁆ := by
          congr 1
          apply Finset.sum_congr rfl
          intro m _
          exact lie_YZ_Y_of_ne _ (by rw [hklast]; exact Fin.castSucc_ne_last m)
    _ = 0 + ⁅-(Y (Fin.last (r + 1)) * Z 0), Y k⁆ := by
          rw [finite_sum_of_zero_tensorPow]
    _ = ⁅-(Y (Fin.last (r + 1)) * Z 0), Y k⁆ :=
          zero_matrix_plus_matrix_tensorPow _
    _ = -⁅Y (Fin.last (r + 1)) * Z 0, Y k⁆ := lie_neg_left' _ _
    _ = -((-2 : ℂ) • Z (0 : Fin (r + 2))) := by rw [hklast, lie_YZ_Y_left]
    _ = (-2 : ℂ) • Zflat (r + 2) ((k : ℕ) + 2) := by
          rw [hindex, Zflat_last (Nat.succ_ne_zero (r + 1)), hfirst, smul_neg_matrix_tensorPow]

/-- **Step 1 の第 4 式** `[H_1^{(+)}, Y_j] = -2 Z♭_{j+1}`。人手の添字 `j` は `finIndexToZZ M k`（`def_index_set_from_one_to_n`）で、
延長の自然数の添字 `ι_{ℕ→ℤ}(k.val + 2) = finIndexToZZ M k + 1_ℤ` が人手の `j + 1` である。

人手は `1 ≤ j ≤ M-1` と `j = M` に分ける。Lean は `finIndexToZZ M k = ι_{ℕ→ℤ}(M)`（`j = M`）とその否定（`1 ≤ j ≤ M-1`）で分けるので、
二つの場合の並びは人手と逆である。どちらも、`Y_j` を左因子に持つただ 1 つの項
（`m = j`。`j = M` なら境界項 `-Y_M Z_1`）以外は `[Y_a Z_b, Y_j] = 0 (a ≠ j)` で消える。 -/
theorem lie_H1Plus_Y (k : Fin M) : ⁅H1plus M, Y k⁆ = (-2 : ℂ) • Zflat M ((k : ℕ) + 2) := by
  have hM : 0 < M := Fin.pos k
  -- 人手の添字 `j ∈ {1,…,M}` は `finIndexToZZ M k`（`def_index_set_from_one_to_n`）。
  -- 場合分けはこの像と `ι_{ℕ→ℤ}(M)` の比較で行い、人手の `j + 1` のサイトは全単射の補題の全射で、その等号は単射で得る
  have hinj := (finIndexToZZ_bijective_onto_index_set M).1
  have hrange := (finIndexToZZ_bijective_onto_index_set M).2.1
  have hsurj := (finIndexToZZ_bijective_onto_index_set M).2.2
  by_cases hkZ : finIndexToZZ M k = inclusionNNtoZZ M
  · -- `M = 1` は本文の仮定外。`M ≥ 2` は本文の境界の鎖を使う。
    by_cases hM1 : M = 1
    ·
      haveI : Nonempty (Fin M) := ⟨k⟩
      rw [H1plus, lie_sum_smul_left']
      have hk : (k : ℕ) + 1 = M := (finIndexToZZ_eq_iff_val_add_one_eq M k).1 hkZ
      have hnext : nextSite k = firstSite M hM.ne' :=
        hinj _ _ (by rw [finIndexToZZ_nextSite_of_last hk, finIndexToZZ_firstSite])
      calc
        (∑ m : Fin M, lastSign (-1) m • ⁅Y m * Z (nextSite m), Y k⁆)
            = (∑ m ∈ (Finset.univ : Finset (Fin M)).erase k,
                  lastSign (-1) m • ⁅Y m * Z (nextSite m), Y k⁆) +
                lastSign (-1) k • ⁅Y k * Z (nextSite k), Y k⁆ := by
                exact (Finset.sum_erase_add Finset.univ _ (Finset.mem_univ k)).symm
        _ = (∑ _m ∈ (Finset.univ : Finset (Fin M)).erase k,
                (0 : TensorPow M)) +
                lastSign (-1) k • ⁅Y k * Z (nextSite k), Y k⁆ := by
                congr 1
                apply Finset.sum_congr rfl
                intro m hm
                exact absurd (Fin.ext (by have := m.isLt; have := k.isLt; omega)) (Finset.mem_erase.mp hm).1
        _ = 0 + lastSign (-1) k • ⁅Y k * Z (nextSite k), Y k⁆ := by
                rw [finite_sum_of_zero_tensorPow_finset]
        _ = lastSign (-1) k • ⁅Y k * Z (nextSite k), Y k⁆ :=
                zero_matrix_plus_matrix_tensorPow _
        _ = (-2 : ℂ) • Zflat M ((k : ℕ) + 2) := by
                rw [lastSign_of_last hk, lie_YZ_Y_left, scalar_multiple_is_associative_tensorPow,
                  show (k : ℕ) + 2 = M + 1 by omega, Zflat_last hM.ne', smul_neg_matrix_tensorPow,
                  ← negated_scalar_smul_tensorPow, hnext]
                congr 1
                complex_by_components
    · have hM2 : 2 ≤ M := by omega
      obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
      exact lie_H1Plus_Y_last r k hkZ
  · -- `1 ≤ j ≤ M - 1`: 本文の「有限和−境界項」の鎖を使う
    have hM2 : 2 ≤ M := by
      have hnotLast : (k : ℕ) + 1 ≠ M := by
        intro h
        exact hkZ ((finIndexToZZ_eq_iff_val_add_one_eq M k).2 h)
      have := k.isLt
      omega
    obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
    exact lie_H1Plus_Y_nonlast r k hkZ

/-! ## Step 2: (C)(D) -/

/-- **原文 (C) の形式化**: `[H_2, check(Z)_μ] = -2 check(Y)_μ`。 -/
theorem lie_H2_checkZ (hM : M ≠ 0) (ν : ℤ) :
    ⁅H2 M, checkZ M ν⁆ = (-2 : ℂ) • checkY M ν := by
  haveI : Nonempty (Fin M) := ⟨firstSite M hM⟩
  calc ⁅H2 M, checkZ M ν⁆
      = ⁅H2 M, ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • Z j⁆ := rfl
    _ = ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • ⁅H2 M, Z j⁆ := lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • ((-2 : ℂ) • Y j) := by
          simp only [lie_H2_Z]
    _ = (-2 : ℂ) • ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • Y j := by
          rw [← finite_sum_smul_tensorPow_all]
          exact Finset.sum_congr rfl fun j _ => matrix_smul_comm_by_components _ _ _
    _ = (-2 : ℂ) • checkY M ν := rfl

/-- **原文 (D) の形式化**: `[H_2, check(Y)_μ] = 2 check(Z)_μ`。 -/
theorem lie_H2_checkY (hM : M ≠ 0) (ν : ℤ) :
    ⁅H2 M, checkY M ν⁆ = (2 : ℂ) • checkZ M ν := by
  haveI : Nonempty (Fin M) := ⟨firstSite M hM⟩
  calc ⁅H2 M, checkY M ν⁆
      = ⁅H2 M, ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • Y j⁆ := rfl
    _ = ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • ⁅H2 M, Y j⁆ := lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • ((2 : ℂ) • Z j) := by
          simp only [lie_H2_Y]
    _ = (2 : ℂ) • ∑ j : Fin M, checkPhase M (finIndexToZZ M j) ν • Z j := by
          rw [← finite_sum_smul_tensorPow_all]
          exact Finset.sum_congr rfl fun j _ => matrix_smul_comm_by_components _ _ _
    _ = (2 : ℂ) • checkZ M ν := rfl

/-- 有限和の最後の項を分ける（`linear_combination_splits_off_last_term`）。 -/
private theorem sum_eq_sum_add_last_tensorPow {n : ℕ} (c : Fin (n + 1) → ℂ) (x : Fin (n + 1) → TensorPow M) :
    ∑ k, c k • x k = ∑ i : Fin n, c (Fin.castSucc i) • x (Fin.castSucc i) + c (Fin.last n) • x (Fin.last n) := by
  have h := linear_combination_splits_off_last_term c x
  simpa only [matLinComb] using h

/-! ## Step 3: (A) -/

/-- **Step 3 の境界の二項の等式**: `e^{-i·0·θ~_μ} Y♭_0 = e^{-iMθ~_μ} Y♭_M`。 -/
theorem checkPhase_smul_Yflat_boundary (hM : M ≠ 0) (ν : ℤ) :
    checkPhase M 0 ν • Yflat M 0 = checkPhase M (inclusionNNtoZZ M) ν • Yflat M M := by
  have hM0 : 0 < M := Nat.pos_of_ne_zero hM
  calc checkPhase M 0 ν • Yflat M 0
      = (1 : ℂ) • Yflat M 0 := by rw [checkPhase_zero_left]
    _ = (1 : ℂ) • (-Y (lastSite M hM)) := by rw [Yflat_zero hM]
    _ = -Y (lastSite M hM) := one_smul_tensorPow _
    _ = (-1 : ℂ) • Y (lastSite M hM) := neg_eq_neg_one_smul_tensorPow _
    _ = checkPhase M (inclusionNNtoZZ M) ν • Y (lastSite M hM) := by rw [checkPhase_antiperiodic hM]
    _ = checkPhase M (inclusionNNtoZZ M) ν • Yflat M M := by
          rw [Yflat, dif_pos ⟨hM0, le_refl M⟩]
          rfl

/-- **原文 (A) の形式化**: `[H_1^{(+)}, check(Z)_μ] = 2 e^{-iθ~_μ} check(Y)_μ`。 -/
theorem lie_H1Plus_checkZ (hM : M ≠ 0) (ν : ℤ) :
    ⁅H1plus M, checkZ M ν⁆ = (2 * checkPhase M 1 ν) • checkY M ν := by
  haveI : Nonempty (Fin M) := ⟨firstSite M hM⟩
  obtain ⟨n, rfl⟩ : ∃ n, M = n + 1 := Nat.exists_eq_succ_of_ne_zero hM
  -- 人手の `∑_{l=1}^{M} e^{-ilθ~} Y♭_l` を、最後の項 `l = M` を分けた形で。人手の `l ∈ {1,…,M}` は像 `finIndexToZZ (n+1) k`、
  -- 分けた残りの `l ∈ {1,…,M-1}` は像 `finIndexToZZ n i`（`def_index_set_from_one_to_n`）。延長の自然数の添字は値 `k.val + 1`
  have hsumM : ∑ k : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) k) ν • Yflat (n + 1) ((k : ℕ) + 1)
      = ∑ i : Fin n, checkPhase (n + 1) (finIndexToZZ n i) ν • Yflat (n + 1) ((i : ℕ) + 1)
        + checkPhase (n + 1) (inclusionNNtoZZ (n + 1)) ν • Yflat (n + 1) (n + 1) := by
    rw [sum_eq_sum_add_last_tensorPow]
    -- Lean だけの段: `Fin (n+1)` の和を `Fin n` の和と最後の元に分けたときの像の対応
    -- （`castSucc i` の像は `i` の像、最後の元の像は `ι_{ℕ→ℤ}(n+1)`）
    have hcast : ∀ i : Fin n, finIndexToZZ (n + 1) (Fin.castSucc i) = finIndexToZZ n i := fun _ => rfl
    have hlast : finIndexToZZ (n + 1) (Fin.last n) = inclusionNNtoZZ (n + 1) :=
      finIndexToZZ_lastSite (M := n + 1) (Nat.succ_ne_zero n)
    simp only [hcast, hlast, Fin.val_castSucc, Fin.val_last]
  -- 人手の `∑_{l=0}^{M-1} e^{-ilθ~} Y♭_l` を、最初の項 `l = 0` を分けた形で。人手の `l ∈ {0,…,M-1}` は `finIndexToZZ (n+1) k - 1_ℤ`、
  -- 分けた残りの `l ∈ {1,…,M-1}` は像 `finIndexToZZ n i`（`def_index_set_from_one_to_n`）。延長の自然数の添字は値 `k.val`
  have hsum0 : ∑ k : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) k - 1) ν • Yflat (n + 1) (k : ℕ)
      = checkPhase (n + 1) 0 ν • Yflat (n + 1) 0
        + ∑ i : Fin n, checkPhase (n + 1) (finIndexToZZ n i) ν • Yflat (n + 1) ((i : ℕ) + 1) := by
    rw [Fin.sum_univ_succ]
    -- Lean だけの段: 最初の元の像から `1_ℤ` を引くと `0_ℤ`、`succ i` の像から `1_ℤ` を引くと `i` の像
    have hzero : finIndexToZZ (n + 1) 0 - 1 = 0 := by
      have h1 : finIndexToZZ (n + 1) 0 = 1 := finIndexToZZ_firstSite (M := n + 1) (Nat.succ_ne_zero n)
      rw [h1]; ring
    -- `succ i` の像は `ι_{ℕ→ℤ}(i.val + 1_ℕ) + 1_ℤ` で、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ` により
    -- `i` の像に `1_ℤ` を足したもの（定義どおり）。そこから `1_ℤ` を引くと `i` の像（ℤ の `(a + 1) - 1 = a`）
    have hsucc : ∀ i : Fin n, finIndexToZZ (n + 1) (Fin.succ i) - 1 = finIndexToZZ n i := fun i =>
      add_sub_cancel_right (finIndexToZZ n i) 1
    simp only [hzero, hsucc]
    simp only [Fin.val_zero, Fin.val_succ]
  calc ⁅H1plus (n + 1), checkZ (n + 1) ν⁆
      = ⁅H1plus (n + 1), ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν • Z j⁆ := rfl
    _ = ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν • ⁅H1plus (n + 1), Z j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν •
          ((2 : ℂ) • Yflat (n + 1) (j : ℕ)) := by simp only [lie_H1Plus_Z]
    _ = (2 : ℂ) • ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν •
          Yflat (n + 1) (j : ℕ) := by
          rw [← finite_sum_smul_tensorPow_all]
          exact Finset.sum_congr rfl fun j _ => matrix_smul_comm_by_components _ _ _
    -- 人手の添字の付け替え `l = j - 1` と `theorem_exp_product`: 人手の `j_ℤ` は像 `finIndexToZZ (n+1) j`
    -- （`def_index_set_from_one_to_n`）で、人手の `l = j - 1` は Lean の `finIndexToZZ (n+1) j - 1_ℤ`
    _ = (2 : ℂ) • ∑ j : Fin (n + 1),
          (checkPhase (n + 1) 1 ν * checkPhase (n + 1) (finIndexToZZ (n + 1) j - 1) ν) •
          Yflat (n + 1) (j : ℕ) := by
          congr 1
          refine Finset.sum_congr rfl fun j _ => ?_
          rw [← checkPhase_add_left]
          congr 2
          ring
    _ = (2 * checkPhase (n + 1) 1 ν) • ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j - 1) ν •
          Yflat (n + 1) (j : ℕ) := by
          rw [← scalar_multiple_is_associative_tensorPow (2 : ℂ)]
          congr 1
          rw [← finite_sum_smul_tensorPow_all]
          exact Finset.sum_congr rfl fun j _ => (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = (2 * checkPhase (n + 1) 1 ν) • ∑ k : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) k) ν •
          Yflat (n + 1) ((k : ℕ) + 1) := by
          rw [hsum0, hsumM, checkPhase_smul_Yflat_boundary hM]
          congr 1
          exact add_comm_tensorPow _ _
    -- 人手の最後の 2 行（`1 ≤ l ≤ M` で延長を外す行と `def_half_integer_checkY`）。和の添字 `k` の人手の値は像
    -- `finIndexToZZ (n+1) k`（`def_index_set_from_one_to_n`）
    _ = (2 * checkPhase (n + 1) 1 ν) • checkY (n + 1) ν := by
          simp only [Yflat_succ, checkY]

/-! ## Step 4: (B) -/

/-- **Step 4 の境界の二項の等式**: `e^{-i(M+1)θ~_μ} Z♭_{M+1} = e^{-i·1·θ~_μ} Z♭_1`。 -/
theorem checkPhase_smul_Zflat_boundary (hM : M ≠ 0) (ν : ℤ) :
    checkPhase M (inclusionNNtoZZ M + 1) ν • Zflat M (M + 1) = checkPhase M 1 ν • Zflat M 1 := by
  calc checkPhase M (inclusionNNtoZZ M + 1) ν • Zflat M (M + 1)
      = (checkPhase M (inclusionNNtoZZ M) ν * checkPhase M 1 ν) • Zflat M (M + 1) := by
          rw [checkPhase_add_left]
    _ = (checkPhase M (inclusionNNtoZZ M) ν * checkPhase M 1 ν) • (-Z (firstSite M hM)) := by rw [Zflat_last hM]
    _ = ((-1) * checkPhase M 1 ν) • (-Z (firstSite M hM)) := by rw [checkPhase_antiperiodic hM]
    _ = checkPhase M 1 ν • Z (firstSite M hM) := by
          rw [smul_neg_matrix_tensorPow, ← negated_scalar_smul_tensorPow]; congr 1; complex_by_components
    _ = checkPhase M 1 ν • Zflat M 1 := by
          rw [show (1 : ℕ) = ((firstSite M hM : Fin M) : ℕ) + 1 from rfl, Zflat_succ]

/-- **原文 (B) の形式化**: `[H_1^{(+)}, check(Y)_μ] = -2 e^{iθ~_μ} check(Z)_μ`
（`e^{iθ~_μ} = checkPhase M (-1) μ`）。 -/
theorem lie_H1Plus_checkY (hM : M ≠ 0) (ν : ℤ) :
    ⁅H1plus M, checkY M ν⁆ = (-2 * checkPhase M (-1) ν) • checkZ M ν := by
  haveI : Nonempty (Fin M) := ⟨firstSite M hM⟩
  obtain ⟨n, rfl⟩ : ∃ n, M = n + 1 := Nat.exists_eq_succ_of_ne_zero hM
  -- 人手の `∑_{l=2}^{M+1} e^{-ilθ~} Z♭_l` を、最後の項 `l = M+1` を分けた形で。人手の `l = j + 1`（`j ∈ {1,…,M}`）は
  -- 像 `finIndexToZZ (n+1) k + 1_ℤ`、分けた残りの `l = j + 1`（`j ∈ {1,…,M-1}`）は `finIndexToZZ n i + 1_ℤ`（`def_index_set_from_one_to_n`）。
  -- 延長の自然数の添字は値 `k.val + 2`
  have hsumLast : ∑ k : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) k + 1) ν • Zflat (n + 1) ((k : ℕ) + 2)
      = ∑ i : Fin n, checkPhase (n + 1) (finIndexToZZ n i + 1) ν • Zflat (n + 1) ((i : ℕ) + 2)
        + checkPhase (n + 1) (inclusionNNtoZZ (n + 1) + 1) ν • Zflat (n + 1) (n + 1 + 1) := by
    rw [sum_eq_sum_add_last_tensorPow]
    -- Lean だけの段: `castSucc i` の像は `i` の像、最後の元の像は `ι_{ℕ→ℤ}(n+1)`
    have hcast : ∀ i : Fin n, finIndexToZZ (n + 1) (Fin.castSucc i) = finIndexToZZ n i := fun _ => rfl
    have hlast : finIndexToZZ (n + 1) (Fin.last n) = inclusionNNtoZZ (n + 1) :=
      finIndexToZZ_lastSite (M := n + 1) (Nat.succ_ne_zero n)
    simp only [hcast, hlast, Fin.val_castSucc, Fin.val_last]
  -- 人手の `∑_{l=1}^{M} e^{-ilθ~} Z♭_l` を、最初の項 `l = 1` を分けた形で。人手の `l ∈ {1,…,M}` は像 `finIndexToZZ (n+1) k`、
  -- 分けた残りの `l = j + 1`（`j ∈ {1,…,M-1}`）は `finIndexToZZ n i + 1_ℤ`（`def_index_set_from_one_to_n`）
  have hsumFirst : ∑ k : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) k) ν • Zflat (n + 1) ((k : ℕ) + 1)
      = checkPhase (n + 1) 1 ν • Zflat (n + 1) 1
        + ∑ i : Fin n, checkPhase (n + 1) (finIndexToZZ n i + 1) ν • Zflat (n + 1) ((i : ℕ) + 2) := by
    rw [Fin.sum_univ_succ]
    -- Lean だけの段: 最初の元の像は `1_ℤ`、`succ i` の像は `i` の像に `1_ℤ` を足したもの
    have hzero : finIndexToZZ (n + 1) 0 = 1 := finIndexToZZ_firstSite (M := n + 1) (Nat.succ_ne_zero n)
    -- （`succ i` の像は `ι_{ℕ→ℤ}(i.val + 1_ℕ) + 1_ℤ` で、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ` により定義どおり）
    have hsucc : ∀ i : Fin n, finIndexToZZ (n + 1) (Fin.succ i) = finIndexToZZ n i + 1 := fun _ => rfl
    simp only [hzero, hsucc, Fin.val_zero, Fin.val_succ]
  calc ⁅H1plus (n + 1), checkY (n + 1) ν⁆
      = ⁅H1plus (n + 1), ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν • Y j⁆ := rfl
    _ = ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν • ⁅H1plus (n + 1), Y j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν •
          ((-2 : ℂ) • Zflat (n + 1) ((j : ℕ) + 2)) := by simp only [lie_H1Plus_Y]
    _ = (-2 : ℂ) • ∑ j : Fin (n + 1), checkPhase (n + 1) (finIndexToZZ (n + 1) j) ν •
          Zflat (n + 1) ((j : ℕ) + 2) := by
          rw [← finite_sum_smul_tensorPow_all]
          exact Finset.sum_congr rfl fun j _ => matrix_smul_comm_by_components _ _ _
    -- 人手の添字の付け替え `l = j + 1` と `theorem_exp_product`: 人手の `j_ℤ` は像 `finIndexToZZ (n+1) j`
    -- （`def_index_set_from_one_to_n`）で、人手の `l = j + 1` は Lean の `finIndexToZZ (n+1) j + 1_ℤ`
    _ = (-2 : ℂ) • ∑ j : Fin (n + 1),
          (checkPhase (n + 1) (-1) ν * checkPhase (n + 1) (finIndexToZZ (n + 1) j + 1) ν) •
          Zflat (n + 1) ((j : ℕ) + 2) := by
          congr 1
          refine Finset.sum_congr rfl fun j _ => ?_
          rw [← checkPhase_add_left]
          congr 2
          ring
    _ = (-2 * checkPhase (n + 1) (-1) ν) • ∑ j : Fin (n + 1),
          checkPhase (n + 1) (finIndexToZZ (n + 1) j + 1) ν • Zflat (n + 1) ((j : ℕ) + 2) := by
          rw [← scalar_multiple_is_associative_tensorPow (-2 : ℂ)]
          congr 1
          rw [← finite_sum_smul_tensorPow_all]
          exact Finset.sum_congr rfl fun j _ => (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = (-2 * checkPhase (n + 1) (-1) ν) • ∑ k : Fin (n + 1),
          checkPhase (n + 1) (finIndexToZZ (n + 1) k) ν • Zflat (n + 1) ((k : ℕ) + 1) := by
          rw [hsumLast, hsumFirst, checkPhase_smul_Zflat_boundary hM]
          congr 1
          exact add_comm_tensorPow _ _
    -- 人手の最後の 2 行（`1 ≤ l ≤ M` で延長を外す行と `def_half_integer_checkZ`）。和の添字 `k` の人手の値は像
    -- `finIndexToZZ (n+1) k`（`def_index_set_from_one_to_n`）
    _ = (-2 * checkPhase (n + 1) (-1) ν) • checkZ (n + 1) ν := by
          simp only [Zflat_succ, checkZ]

end Ising2D
