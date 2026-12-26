/-
# `H_1^{(+)}`, `H_2` の定義、`V_1^{(+)}` の定義、`V_2` の指数表示の右辺

対応する人手証明（正本は `structured-latex/content/*.ts`）:

* `structured-latex/content/partition_function_transfer_matrix_representation.ts`
  * `transfer_matrix_000m_definition_indexed_hyperbolic_abbreviations`
    — `c_i`, `s_i`, `c_i^*`, `s_i^*` の定義
* `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`
  * `transfer_matrix_000n_claim_indexed_hyperbolic_abbreviations_positive`
    （ラベル `indexed_hyperbolic_abbreviations_positive`）
    — `c_i`, `s_i`, `c_i^*`, `s_i^*` の正値性
  * `transfer_matrix_007_definition_V1_pm`（ラベル `def_V1_plus`）
    — `V_1^{(+)} := exp(√-1 K_1 (Y_1 Z_2 + ⋯ + Y_{M-1} Z_M - Y_M Z_1))`（`Ising2D.V1plus`）
  * `transfer_matrix_003a_claim_V2_in_Z_Y`（ラベル `V2_in_Z_Y`）
    — `V_2 = (2s_2)^{M/2} exp(√-1 K_2^* (Z_1Y_1 + ⋯ + Z_MY_M))` の右辺（`V2FromJordanWigner`）と
      Step 2 の直後の等式の有限和版（`I_smul_H2_eq_sum_sigmaX`）
  * `transfer_matrix_011a_definition_H1_pm`（ラベル `def_H1_plus`）
    — `H_1^{(+)} := Y_1 Z_2 + ⋯ + Y_{M-1} Z_M - Y_M Z_1`（`Ising2D.H1plus`）
  * `transfer_matrix_011b_definition_H2`（ラベル `def_H2`）
    — `H_2 := Z_1 Y_1 + ⋯ + Z_M Y_M`
  * `transfer_matrix_011c_claim_V1_pm_exponential_representation`
    （ラベル `V1_plus_exponential_representation`）
    — `V_1^{(+)} = exp(√-1 K_1 H_1^{(+)})`（`Ising2D.V1plus_exponential_representation`）
  * `transfer_matrix_011d_claim_V2_exponential_representation`
    （ラベル `V2_exponential_representation`）
    — `V_2 = (2 s_2)^{M/2} exp(√-1 K_2^* H_2)` の右辺（`V2H2Form`）
  * 人手の `V_2`（`def_transfer_matrix`）そのものについての主張 `V2_in_Z_Y`・
    `V2_exponential_representation` は `PartitionFunction/ProjectionAndJordanWigner/ClaimV2InZY.lean` にある。
（旧 Typst の対応ファイルは `_old/typst/parts/004_転送行列/006, 010`。）

## 符号引数つきの一般形（補助）

人手の本文は `(+)` セクターの `H_1^{(+)}`, `V_1^{(+)}` だけを定義する（`(−)` セクターは参照用ノート
`structured-latex/notes/minus_sector_not_adopted.ts` へ退避済み）。Lean では、境界項の係数を
引数 `η` に持たせた一般形 `H1 M η` / `V1pm M K1 η` を**補助**として残す。`η = -1` が `(+)`、`η = +1` が `(−)` である。
一般形を使うのは、両符号に共通な計算（`H1_transpose` など）である。
人手のラベルに対応する `(+)` の定義は `H1plus` / `V1plus` で、
一般形との一致 `V1plus_eq_V1pm` は定義からただちに従う（`rfl`）。

## 形式化の方針

### 添字の巡回（`m + 1` の `M` での巻き戻り）

原文の site 添字は `1, …, M` で、`H_1^{(+)}` の第 `m` 項は `Y_m Z_{m+1}`、
最終項だけ `m = M` で `Z_{M+1} = Z_1` へ巻き戻る（`def_transfer_matrix_symbols` の
`Z_{M+1} := Z_1` がこの巻き戻しの規約）。

Lean では site 添字を `Fin M`（`0, …, M-1`）で表し、原文の `m` は `(m : ℕ) + 1` に対応する。
巻き戻しは **`Fin M` の `Add` インスタンス（`NeZero M` を要求する）を使わず**、
`nextSite m := ⟨((m : ℕ) + 1) % M, _⟩` という自前の定義で書く。理由:

* `Fin M` の加法は `NeZero M` インスタンスを要求するため、`M` を一般の自然数のまま扱えない。
  `nextSite` は `m : Fin M` が存在する時点で `0 < M` が従う（`Fin.pos`）ので、
  `M` に追加の仮定を置かずに書ける。他のファイル（整数運動量の経路の記録 `RoutesNotAdopted/IntegerMomentum/DefinitionHatZHatY.lean` 等）も
  `M` に `NeZero` を課さない流儀なので、それに揃える。
* 原文の「最終項だけ符号が付く」は `lastSign η m := if (m : ℕ) + 1 = M then η else 1`
  で表す（原文の `m = M` が Lean の `(m : ℕ) + 1 = M`）。

### 境界項の符号

`H_1^{(+)}` の最終項 `-Y_M Z_1` の係数 `-1` は `lastSign (-1) m` で書く。一般形の `H1 M η` では
この係数を引数 `η : ℂ` として持たせる（`hatZ M η μ`（`RoutesNotAdopted/IntegerMomentum/DefinitionHatZHatY.lean`）
が整数運動量の経路で `∓1` を `η` で持たせている流儀と同じ）。

### `(2 s_2)^{M/2}`

`M` が奇数のとき指数 `M/2` は整数でないので、`Real.rpow`（`(2 * s2) ^ ((M : ℝ) / 2)`）を使う。
`Real.rpow` は底が正のときにのみ通常の意味を持つので、`s2 > 0`（原文
`def_transfer_matrix_symbols` の「`K_i, K_i^* > 0` より `c_i, s_i, c_i^*, s_i^* > 0`」）
を可逆性の証明で明示的な仮定として置く。

## `√-1 H_2 = ∑_m σ^x_m`

人手 `V2_in_Z_Y` の Step 2 の直後の等式 `σ^x_m = √-1 Z_m Y_m`（`Ising2D.Z_mul_Y_same` から従う）を
全サイトで足し合わせたものが `I_smul_H2_eq_sum_sigmaX` である。人手 `V2_in_Z_Y` の Step 3 は
これを指数の肩の等式として使う。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimSitePauliPrefixProductKroneckerForm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN
import Ising2D.Representation
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Analysis.SpecialFunctions.Trigonometric.DerivHyp
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive

namespace Ising2D

variable {M : ℕ}

/-! ## site 添字の巡回と端点 -/

/-- 原文の `m ↦ m + 1`（`m = M` のときは `1` へ巻き戻る）。
Lean の `Fin M` は `0` 始まりなので、`(m : ℕ) + 1` を `M` で割った余りをとる。 -/
def nextSite (m : Fin M) : Fin M := ⟨((m : ℕ) + 1) % M, Nat.mod_lt _ m.pos⟩

theorem nextSite_val_of_lt {m : Fin M} (h : (m : ℕ) + 1 < M) :
    ((nextSite m : Fin M) : ℕ) = (m : ℕ) + 1 := by
  simp [nextSite, Nat.mod_eq_of_lt h]

theorem nextSite_val_of_last {m : Fin M} (h : (m : ℕ) + 1 = M) :
    ((nextSite m : Fin M) : ℕ) = 0 := by
  simp [nextSite, ← h]

/-- **`def_site_pauli_periodic_extension`**: 人手の添字 `m ∈ {1,…,M}`（`finIndexToZZ M m`。`def_index_set_from_one_to_n`）が
`ι_{ℕ→ℤ}(M)` より小さければ、次のサイトの人手の添字は `m + 1_ℤ` である。周期的な延長を使わない側で、`nextSite`（このブロックの具体版）の値が
ℤ の加法と一致することを述べる（Lean だけの段の補題。仮定は Lean の `Fin M` の元の値 `m.val + 1 < M` で書く）。 -/
theorem finIndexToZZ_nextSite_of_lt {m : Fin M} (h : (m : ℕ) + 1 < M) :
    finIndexToZZ M (nextSite m) = finIndexToZZ M m + 1 :=
  calc finIndexToZZ M (nextSite m)
      = inclusionNNtoZZ (nextSite m : ℕ) + 1 := rfl                 -- `finIndexToZZ` の定義 `i ↦ ι_{ℕ→ℤ}(i.val) + 1_ℤ`
    _ = inclusionNNtoZZ ((m : ℕ) + 1) + 1 := by rw [nextSite_val_of_lt h]
                                                                    -- `nextSite` の値は `m.val + 1`（`m.val + 1 < M`）
    _ = (inclusionNNtoZZ (m : ℕ) + 1) + 1 := rfl                    -- `inclusion_nn_to_zz` の `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（`k → m.val`）
    _ = finIndexToZZ M m + 1 := rfl                                 -- `ι_{ℕ→ℤ}(m.val) + 1_ℤ` を `finIndexToZZ` の定義で `finIndexToZZ M m` に畳む

/-- **`def_site_pauli_periodic_extension`**: 人手の添字 `m ∈ {1,…,M}`（`finIndexToZZ M m`）が `M` なら、
次のサイトの人手の添字は `1_ℤ` である（`nextSite` の定義の剰余で `M % M = 0`。Lean だけの段の補題）。 -/
theorem finIndexToZZ_nextSite_of_last {m : Fin M} (h : (m : ℕ) + 1 = M) :
    finIndexToZZ M (nextSite m) = 1 :=
  calc finIndexToZZ M (nextSite m)
      = inclusionNNtoZZ (nextSite m : ℕ) + 1 := rfl                 -- `finIndexToZZ` の定義 `i ↦ ι_{ℕ→ℤ}(i.val) + 1_ℤ`
    _ = inclusionNNtoZZ 0 + 1 := by rw [nextSite_val_of_last h]     -- `nextSite` の値は `0`（定義の剰余で `(m.val + 1) % M = M % M = 0`）
    _ = 0 + 1 := rfl                                                -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
    _ = 1 := zero_add 1                                             -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）

/-- 原文の site 添字 `1`（Lean の `Fin M` では `0`）。 -/
def firstSite (M : ℕ) (hM : M ≠ 0) : Fin M := ⟨0, Nat.pos_of_ne_zero hM⟩

/-- 原文の site 添字 `M`（Lean の `Fin M` では `M - 1`）。 -/
def lastSite (M : ℕ) (hM : M ≠ 0) : Fin M :=
  ⟨M - 1, Nat.sub_lt (Nat.pos_of_ne_zero hM) Nat.one_pos⟩

/-- 本文にブロックの無い補助（Lean の `Fin n` と添字の集合 `{1,…,n} ⊂ ℤ` の対応）: 原文のサイト `1`（`firstSite`）の人手の添字 `finIndexToZZ M (firstSite M hM)` は `1_ℤ` である（Lean だけの段の補題）。 -/
theorem finIndexToZZ_firstSite (hM : M ≠ 0) : finIndexToZZ M (firstSite M hM) = 1 :=
  calc finIndexToZZ M (firstSite M hM)
      = inclusionNNtoZZ (firstSite M hM : ℕ) + 1 := rfl             -- `finIndexToZZ` の定義 `i ↦ ι_{ℕ→ℤ}(i.val) + 1_ℤ`
    _ = inclusionNNtoZZ 0 + 1 := rfl                                -- `firstSite` の定義（値 `0`）
    _ = 0 + 1 := rfl                                                -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
    _ = 1 := zero_add 1                                             -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）

/-- 本文にブロックの無い補助（Lean の `Fin n` と添字の集合 `{1,…,n} ⊂ ℤ` の対応）: 原文のサイト `M`（`lastSite`）の人手の添字 `finIndexToZZ M (lastSite M hM)` は `ι_{ℕ→ℤ}(M)` である（Lean だけの段の補題）。 -/
theorem finIndexToZZ_lastSite (hM : M ≠ 0) : finIndexToZZ M (lastSite M hM) = inclusionNNtoZZ M :=
  calc finIndexToZZ M (lastSite M hM)
      = inclusionNNtoZZ (lastSite M hM : ℕ) + 1 := rfl              -- `finIndexToZZ` の定義 `i ↦ ι_{ℕ→ℤ}(i.val) + 1_ℤ`
    _ = inclusionNNtoZZ (M - 1) + 1 := rfl                          -- `lastSite` の定義（値 `M − 1`）
    _ = inclusionNNtoZZ (M - 1 + 1) := rfl                          -- `inclusion_nn_to_zz` の `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（`k → M − 1`）を右辺から左辺へ
    _ = inclusionNNtoZZ M := by rw [Nat.sub_add_cancel (Nat.pos_of_ne_zero hM)]
                                                                    -- `hM : M ≠ 0` から `0 < M`（`Nat.pos_of_ne_zero`。ℕ の `<` の定義で `1 ≤ M` と同じ値）、ℕ の `(M − 1) + 1 = M`（`Nat.sub_add_cancel`）。
                                                                    -- ℕ の引き算は 0 で止まるので要る、Lean だけの段

/-- `H_1^{(+)}` の最終項の係数 `-1` を一般の `η` にしたもの（`(+)` は `η = -1`）。
Lean の添字は 0 始まりなので、原文の `m = M` は `(m : ℕ) + 1 = M`。 -/
def lastSign (η : ℂ) (m : Fin M) : ℂ := if (m : ℕ) + 1 = M then η else 1

@[simp]
theorem lastSign_of_last {η : ℂ} {m : Fin M} (h : (m : ℕ) + 1 = M) : lastSign η m = η := by
  simp [lastSign, h]

@[simp]
theorem lastSign_of_not_last {η : ℂ} {m : Fin M} (h : (m : ℕ) + 1 ≠ M) : lastSign η m = 1 := by
  simp [lastSign, h]

/-! ## `H_1^{(+)}` と `H_2` -/

/-- **人手本文 `def_H1_plus` の `H_1^{(+)} = Y_1 Z_2 + Y_2 Z_3 + ⋯ + Y_{M-1} Z_M - Y_M Z_1`**。
Lean の添字は 0 始まりなので、最終項 `m = M` は `(m : ℕ) + 1 = M`、その係数 `-1` が `lastSign (-1) m`。 -/
noncomputable def H1plus (M : ℕ) : TensorPow M :=
  ∑ m : Fin M, lastSign (-1) m • (Y m * Z (nextSite m))

/-- 補助: 境界項の係数を一般の `η` にした `∑_m lastSign η m • Y_m Z_{m+1}`（`H1plus` は `η = -1`）。 -/
noncomputable def H1 (M : ℕ) (η : ℂ) : TensorPow M :=
  ∑ m : Fin M, lastSign η m • (Y m * Z (nextSite m))

/-- **人手本文 `def_H1_plus` の式そのもの**: `M_col = r + 2 ≥ 2` のとき
`H_1^{(+)} = Σ_{m=1}^{M_col-1} Y_m Z_{m+1} - Y_{M_col} Z_1`。
Lean の `H1plus` は境界項の係数 `-1` を `lastSign (-1)` に持たせた `Fin M` の上の一つの和なので、
人手の差の形とはこの補題でつなぐ。Lean の添字は 0 始まりなので、人手の `m ∈ {1, …, M_col-1}` は
`Fin.castSucc m`（`m : Fin (r + 1)`）、`m + 1` は `Fin.succ m`、`M_col` は `Fin.last (r + 1)`、`1` は `0` である。
同じ式を、和を `Fin (M - 1)` の上に取りサイトへ `Fin.castLE` で移して述べた `H1plus_eq_bulk_sub_boundary`（`ClaimH1PlusInSigmaZForm.lean`）もある。
こちらは和を `Fin (r + 1)` の上に取るので、項の個数 `r + 1`（人手の `M_col - 1`）の有限和を `Fin (r + 1)` の上の和として述べた
有限和の主張の系（`conj_finite_sum_tensorPow`・`neg_finite_sum_tensorPow`）へそのまま渡せる。 -/
theorem H1plus_eq_sub (r : ℕ) :
    H1plus (r + 2)
      = (∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) - Y (Fin.last (r + 1)) * Z 0 := by
  have hsplit := linear_combination_splits_off_last_term
    (fun m : Fin (r + 2) => lastSign (-1) m) (fun m : Fin (r + 2) => Y m * Z (nextSite m))
  simp only [matLinComb] at hsplit
  rw [H1plus, hsplit, sub_eq_add_neg_tensorPow]
  congr 1
  · refine Finset.sum_congr rfl fun m _ => ?_
    have hlt : ((Fin.castSucc m : Fin (r + 2)) : ℕ) + 1 < r + 2 := by
      simp only [Fin.val_castSucc]; omega
    have hnext : nextSite (Fin.castSucc m) = Fin.succ m :=
      Fin.ext (by rw [nextSite_val_of_lt hlt]; simp)
    rw [lastSign_of_not_last (Nat.ne_of_lt hlt), one_smul_tensorPow, hnext]
  · have hlast : ((Fin.last (r + 1) : Fin (r + 2)) : ℕ) + 1 = r + 2 := by simp
    have hnext : nextSite (Fin.last (r + 1)) = 0 :=
      Fin.ext (by rw [nextSite_val_of_last hlast]; rfl)
    rw [lastSign_of_last hlast, hnext, ← neg_eq_neg_one_smul_tensorPow]

/-- **人手本文 `def_H2` の `H_2 = Z_1 Y_1 + Z_2 Y_2 + ⋯ + Z_M Y_M`**。 -/
noncomputable def H2 (M : ℕ) : TensorPow M := ∑ m : Fin M, Z m * Y m

/-- 原文 `V2_in_Z_Y` の Step 0–2 に対応する等式。

Step 0–2 の単一サイト計算とクロネッカー積への持ち上げは
`Ising2D.Z_prefix_kronecker_form`・`Ising2D.Y_prefix_kronecker_form` で有限積表示を
クロネッカー積表示に直した後、`Ising2D.Z_mul_Y_same` が担い、本定理が各サイトの等式を有限和へ持ち上げる。
これにより `second_transfer_matrix_pauli_form` の `V_2` の指数
`K_2^*(σ^x_1 + ⋯)` と `V2_exponential_representation` の指数
`√-1 K_2^* H_2` が一致する（人手 `V2_in_Z_Y` Step 3）。

`Z_m Y_m = -√-1 σ^x_m`（`Ising2D.Z_mul_Y_same`）より `√-1 H_2 = ∑_m σ^x_m`。 -/
theorem I_smul_H2_eq_sum_sigmaX :
    (Complex.I • H2 M) = ∑ m : Fin M, sigmaX m := by
  -- 人手 Step 2 の直後の鎖 `σ^x_m = i Z_m Y_m`
  have hterm : ∀ m : Fin M, sigmaX m = Complex.I • (Z m * Y m) := fun m => by
    have hsite : Z m * Y m = (-Complex.I) • sigmaX m :=
      calc Z m * Y m
          = siteProd M (jwFamily m pauliZ) * siteProd M (jwFamily m pauliY) := by
            rw [Z_prefix_kronecker_form, Y_prefix_kronecker_form]
        _ = (-Complex.I) • sigmaX m := by
          simpa only [Z_eq_siteProd, Y_eq_siteProd] using Z_mul_Y_same m
    calc sigmaX m
        = (1 : ℂ) • sigmaX m := (one_smul_tensorPow _).symm    -- `scalar_multiple_by_one`
      _ = ((-Complex.I) * Complex.I) • sigmaX m := by
          rw [complex_neg_I_mul_I]                             -- `negative_i_times_i_is_one_in_cc`
      _ = (Complex.I * (-Complex.I)) • sigmaX m := by
          rw [complex_numbers_form_a_field_mul_comm Complex.I] -- 積の可換律（`complex_numbers_form_a_field`）
      _ = Complex.I • ((-Complex.I) • sigmaX m) :=
          (scalar_multiple_is_associative_tensorPow _ _ _).symm -- `scalar_multiple_is_associative`
      _ = Complex.I • (Z m * Y m) := by rw [hsite]             -- Step 2
  rw [H2, Finset.sum_congr rfl fun m _ => hterm m]
  cases M with
  | zero => ext I J; exact complex_times_zero_is_zero _      -- 本文の範囲外の `M = 0`: 項の無い和の成分は `0`
  | succ r => exact (finite_sum_smul_tensorPow Complex.I r _).symm -- `finite_sum_of_scalar_multiples`

/-! ## 双曲線関数の添字つき略記 -/

/-- 人手本文 `def_indexed_hyperbolic_abbreviations` の八つの実数値をまとめたもの。 -/
structure IndexedHyperbolicAbbreviations where
  c1 : ℝ
  s1 : ℝ
  c2 : ℝ
  s2 : ℝ
  c1star : ℝ
  s1star : ℝ
  c2star : ℝ
  s2star : ℝ

/-- 人手本文の
`c_i := cosh(2K_i)`, `s_i := sinh(2K_i)`,
`c_i^* := cosh(2K_i^*)`, `s_i^* := sinh(2K_i^*)`（`i ∈ {1,2}`）。 -/
noncomputable def indexedHyperbolicAbbreviations
    (K1 K2 K1star K2star : ℝ) : IndexedHyperbolicAbbreviations where
  c1 := Real.cosh (2 * K1)
  s1 := Real.sinh (2 * K1)
  c2 := Real.cosh (2 * K2)
  s2 := Real.sinh (2 * K2)
  c1star := Real.cosh (2 * K1star)
  s1star := Real.sinh (2 * K1star)
  c2star := Real.cosh (2 * K2star)
  s2star := Real.sinh (2 * K2star)

/-- 人手本文 `indexed_hyperbolic_abbreviations_positive` の具体版。
二組の結合定数と双対結合定数について、本文の略記定義を代入したうえで、
各添字の四つの正値性を本文と同じ順で示す。
解析関数そのものに固有の主張なので、不要な構造を除いた別の必要十分版は置かない。 -/
theorem indexedHyperbolicAbbreviations_pos
    {K1 K2 K1star K2star : ℝ}
    (hK1 : 0 < K1) (hK2 : 0 < K2) (hK1star : 0 < K1star) (hK2star : 0 < K2star) :
    0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c1 ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s1 ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c1star ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s1star ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c2 ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s2 ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c2star ∧
      0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s2star := by
  -- 人手本文の第1段: 正の結合定数を二倍しても正である。
  have h2K1 : 0 < 2 * K1 := real_product_of_positives_is_positive _ _ (by norm_num) hK1
  have h2K1star : 0 < 2 * K1star := real_product_of_positives_is_positive _ _ (by norm_num) hK1star
  have h2K2 : 0 < 2 * K2 := real_product_of_positives_is_positive _ _ (by norm_num) hK2
  have h2K2star : 0 < 2 * K2star := real_product_of_positives_is_positive _ _ (by norm_num) hK2star
  -- 人手本文の第2段: 各正の引数で `cosh x > sinh x > 0` を得る（`cosh_sinh_basic_properties` (3)）。
  have h3K1 := cosh_sinh_basic_properties_3 h2K1
  have h3K1star := cosh_sinh_basic_properties_3 h2K1star
  have h3K2 := cosh_sinh_basic_properties_3 h2K2
  have h3K2star := cosh_sinh_basic_properties_3 h2K2star
  have hSinhK1 : 0 < Real.sinh (2 * K1) := h3K1.2
  have hSinhK1star : 0 < Real.sinh (2 * K1star) := h3K1star.2
  have hSinhK2 : 0 < Real.sinh (2 * K2) := h3K2.2
  have hSinhK2star : 0 < Real.sinh (2 * K2star) := h3K2star.2
  have hSinhLtCoshK1 : Real.sinh (2 * K1) < Real.cosh (2 * K1) := h3K1.1
  have hSinhLtCoshK1star : Real.sinh (2 * K1star) < Real.cosh (2 * K1star) := h3K1star.1
  have hSinhLtCoshK2 : Real.sinh (2 * K2) < Real.cosh (2 * K2) := h3K2.1
  have hSinhLtCoshK2star : Real.sinh (2 * K2star) < Real.cosh (2 * K2star) := h3K2star.1
  -- 人手本文の第3段: 略記定義を代入して二つの連鎖不等式を得る。
  have hS1LtC1 :
      (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s1 <
        (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c1 := by
    simpa [indexedHyperbolicAbbreviations] using hSinhLtCoshK1
  have hS1starLtC1star :
      (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s1star <
        (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c1star := by
    simpa [indexedHyperbolicAbbreviations] using hSinhLtCoshK1star
  have hS2LtC2 :
      (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s2 <
        (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c2 := by
    simpa [indexedHyperbolicAbbreviations] using hSinhLtCoshK2
  have hS2starLtC2star :
      (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s2star <
        (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c2star := by
    simpa [indexedHyperbolicAbbreviations] using hSinhLtCoshK2star
  -- 人手本文の第4・第5段: `s_i`, `s_i^*` の正値性を定義から取り出す。
  have hS1 : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s1 := by
    simpa [indexedHyperbolicAbbreviations] using hSinhK1
  have hS1star : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s1star := by
    simpa [indexedHyperbolicAbbreviations] using hSinhK1star
  have hS2 : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s2 := by
    simpa [indexedHyperbolicAbbreviations] using hSinhK2
  have hS2star : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).s2star := by
    simpa [indexedHyperbolicAbbreviations] using hSinhK2star
  -- 人手本文の第6・第7段: 推移律で `c_i`, `c_i^*` の正値性を得る。
  have hC1 : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c1 :=
    lt_trans hS1 hS1LtC1
  have hC1star : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c1star :=
    lt_trans hS1star hS1starLtC1star
  have hC2 : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c2 :=
    lt_trans hS2 hS2LtC2
  have hC2star : 0 < (indexedHyperbolicAbbreviations K1 K2 K1star K2star).c2star :=
    lt_trans hS2star hS2starLtC2star
  exact ⟨hC1, hS1, hC1star, hS1star, hC2, hS2, hC2star, hS2star⟩

/-! ## `V_1^{(+)}` と、`V_2` の二つの指数表示の右辺

ここで定義する名前の整理:

* `V1plus M K1` は人手 `def_V1_plus` の `V_1^{(+)}`。人手 `def_transfer_matrix` の `V_1` とは
  別の行列であり、`V_1` は `Ising2D.V1`（`PartitionFunction/TransferMatrixRepresentation/DefinitionTransferMatrix.lean`）である。
  平方根 `(V_1^{(+)})^{1/2}`（人手 `def_V1_plus_square_root`、章 010）は
  `Ising2D.V1plusHalf`（`PartitionFunction/ProjectionAndJordanWigner/DefinitionV1PlusSquareRoot.lean`）。
* `V1pm M K1 η` は符号引数つきの補助の一般形。
* `V2FromJordanWigner M s2 K2star`, `V2H2Form M s2 K2star` は、人手 `V2_in_Z_Y`・
  `V2_exponential_representation` の**右辺の式**に名前を付けたもの。`s2`, `K2star` を
  独立な引数として持つ一般化であり、人手の `V_2`（`Ising2D.V2`）と一致するのは
  `s2 = sinh 2K_2`, `K2star = K_2^*` のとき（`PartitionFunction/ProjectionAndJordanWigner/ClaimV2InZY.lean` の
  `V2_in_Z_Y` / `V2_exponential_representation`）。
-/

/-- **人手本文 `def_V1_plus` の `V_1^{(+)} := exp(√-1 K_1 (Y_1 Z_2 + ⋯ + Y_{M-1} Z_M - Y_M Z_1))`**。
`H_1^{(+)}` という名前を使わず、境界項を含む有限和をそのまま指数へ入れる。 -/
noncomputable def V1plus (M : ℕ) (K1 : ℂ) : TensorPow M :=
  matExp ((Complex.I * K1) •
    (∑ m : Fin M, lastSign (-1) m • (Y m * Z (nextSite m))))

/-- **人手本文 `V1_plus_exponential_representation` の具体版** `V_1^{(+)} = exp(√-1 K_1 H_1^{(+)})`。
`def_V1_plus` の有限和を `def_H1_plus` の `H_1^{(+)}` へ置き換える一段に対応する。 -/
theorem V1plus_exponential_representation (M : ℕ) (K1 : ℂ) :
    V1plus M K1 = matExp ((Complex.I * K1) • H1plus M) := by
  rfl

/-- 補助: 符号引数つきの一般形 `exp(√-1 K_1 H1 M η)`（`V1plus` は `η = -1`）。 -/
noncomputable def V1pm (M : ℕ) (K1 η : ℂ) : TensorPow M :=
  matExp ((Complex.I * K1) • H1 M η)

/-- `V_1^{(+)}` は一般形 `V1pm` の `η = -1`。 -/
theorem V1plus_eq_V1pm (K1 : ℂ) : V1plus M K1 = V1pm M K1 (-1) := rfl

/-- 人手 `V2_in_Z_Y` の右辺の式 `(2s_2)^{M/2} exp(√-1 K_2^* (Z_1Y_1 + ⋯ + Z_MY_M))`
（有限和を省略しない表示。`s2`, `K2star` は独立な引数なので、主張 `V2_in_Z_Y` の具体版ではない）。 -/
noncomputable def V2FromJordanWigner
    (M : ℕ) (s2 : ℝ) (K2star : ℂ) : TensorPow M :=
  ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
    matExp ((Complex.I * K2star) • (∑ m : Fin M, Z m * Y m))

/-- 人手 `V2_exponential_representation` の右辺の式 `(2 s_2)^{M/2} exp(√-1 K_2^* H_2)`
（`s2`, `K2star` は独立な引数なので、主張 `V2_exponential_representation` の具体版ではない）。
`(2 s_2)^{M/2}` は `M` が奇数のとき実冪なので `Real.rpow` を使う。 -/
noncomputable def V2H2Form (M : ℕ) (s2 : ℝ) (K2star : ℂ) : TensorPow M :=
  ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) • matExp ((Complex.I * K2star) • H2 M)

/-- 人手 `V2_exponential_representation` の証明の第 2 段（`def_H2` で有限和を `H_2` に置き換える）を、
右辺の式どうしの等式として述べたもの。人手の `V_2` についての主張は
`Ising2D.V2_exponential_representation`（`PartitionFunction/ProjectionAndJordanWigner/ClaimV2InZY.lean`）。 -/
theorem V2FromJordanWigner_eq_V2H2Form (M : ℕ) (s2 : ℝ) (K2star : ℂ) :
    V2FromJordanWigner M s2 K2star = V2H2Form M s2 K2star := by
  rfl

/-! ## 可逆性 -/

/-- `exp X` を単元として取り出したもの（逆元は `exp (-X)`）。本文 `V1_plus_half_invertible`・`def_check_Vprime` (2) と同じく、
`exp_of_negative_is_left_inverse` を `A → -X` と `A → X` の二つの積に当て（前者は `matrix_double_negation` で `-(-X) = X` と読む）、
左右の逆の等式から単元を作る（`def_invertible_elements_of_R` の可逆の定義）。 -/
noncomputable def matExpUnits (A : TensorPow M) : (TensorPow M)ˣ where
  val := matExp A
  inv := matExp (-A)
  val_inv := by
    have h := matExp_neg_mul_matExp_tensorPow (-A)            -- `exp_of_negative_is_left_inverse`（`A → -X`）
    rw [neg_neg_tensorPow] at h                               -- `matrix_double_negation`（`A → X`）
    exact h
  inv_val := matExp_neg_mul_matExp_tensorPow A                -- `exp_of_negative_is_left_inverse`（`A → X`）

end Ising2D
