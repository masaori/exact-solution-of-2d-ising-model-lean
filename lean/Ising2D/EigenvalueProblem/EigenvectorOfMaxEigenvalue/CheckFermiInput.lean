/-
# 章 018 の設定（章 014–017 からの入力を「仮定」として明示する）

正本: `structured-latex/content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`（`epsilon_anticommutes_with_check_Z_Y` から `max_eigenvector_in_even_sector` まで）と `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`（`check_number_operator_is_hermitian` 以降）。

## なぜ仮定を置くのか（一次情報）

章 018 は半整数運動量のフェルミオン `ψ̌_μ^†, ψ̌_μ`（原文 `def_check_fermi`）、
個数演算子 `ň_μ`（`def_check_number_operator`）、同時固有射影 `Q̌_ε`
（`check_joint_eigenspace_decomposition`）、`V^{(+)}` の固有値
（`eigenvalues_of_V_plus`）の上に立つ。これらは**章 014–017 の内容**である。
本ファイルが章 017 の具体版 `EigenvalueProblem/EigenvaluesOfVPlus/DefinitionCheckNumberOperator.lean` から
使うのは、`check_number_operator_idempotent`・`check_number_operators_commute` の具体版（`CheckFermiSetup.cre_sq`・`ann_mul_cre`・`nOp_sq`・
`commute_cre_nOp`・`commute_ann_nOp`・`nOp_mul_nOp_of_ne`）である。`CheckFermi` から `CheckFermiSetup` を作る `CheckFermi.toSetup` を通して運ぶ。

本ファイルは**章 014–017 から受け取る入力だけを束ねた構造 `Ising2D.CheckFermi`** を置き、
章 018 の主張はすべてそこからの帰結として証明する。仮定の内訳は次のとおりで、
**いずれも章 014–017 の主張そのままである**。

| `CheckFermi` の場 | 原文の主張 | 章 |
| --- | --- | --- |
| `hcre` / `hann` | `ψ̌_μ^†, ψ̌_μ` は `Ž_μ, Y̌_μ` の ℂ 係数 1 次結合（`def_check_fermi`） | 016 |
| `P`・`cre_eq`・`ann_eq` | `cre`・`ann` が結合定数 `P` の `ψ̌`（`def_check_fermi` の具体版 `checkPsiDag`・`checkPsi`）であること | 016 |

`ψ̌` の正準反交換関係（`anticommutator_of_check_psi`）と `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}`（`check_number_operator_is_hermitian` (3)）は場に置かない。
前者は、それを引く `check_number_operator_idempotent`・`check_number_operators_commute` の具体版を `CheckFermiSetup` から運ぶときに
その具体版の中で使われ、後者は `check_number_operator_is_hermitian` の具体版 `Ising2D.CheckFermi.hstar`
（`ThermodynamicLimit/ColumnLimitAndClosedForm/ClaimCheckFermiFromDiagonalizationAndExponentialForm.lean`）が場 `cre_eq`・`ann_eq` から示す。

**`ε` が `Ž, Y̌` と反可換であること（原文 (1)(2)）は仮定していない。**
それは章 004・010・013 の形式化済みの定理から**無条件に**従う
（`Ising2D/EigenvalueProblem/EigenvectorOfMaxEigenvalue/ClaimEpsilonAnticommutesWithCheckZY.lean`）。

`V^{(+)}` の固有値は別途 `Ising2D.VPlusData`（`ClaimTraceEpsilonVPlusViaCheckEigenvalues.lean` 冒頭）で受け取る。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimEpsilonAnticommutesWithCheckZY
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckNumberOperator
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPositiveDefinite
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowProductOfAnticommutingMatricesCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteProductsOfCommutingMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMovingOneFactorOfFiniteProductToTheEnd
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixDifferenceZeroIffEqual
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixPlusDifferenceCancels
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsLinear
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsCyclic
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimTraceCheckNumberOperatorProduct
import Mathlib.Logic.Equiv.Fin.Basic

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 章 014–017 からの入力 -/

/-- **章 014–017 から受け取る入力**（上表を参照）。

添字型は `Fin M`（原文の `𝓜̌ = {1,…,M}` に 1 対 1 で対応する）。
`ann i` は原文の `ψ̌_{M+1-μ_i}` にあたる（したがって `n_μ = ψ̌_μ^† ψ̌_{M+1-μ}`）。 -/
structure CheckFermi (M : ℕ) where
  /-- `ψ̌_μ^†` -/
  cre : Fin M → TensorPow M
  /-- `ψ̌_{M+1-μ}` -/
  ann : Fin M → TensorPow M
  hcre : ∀ i, IsCheckMode (cre i)
  hann : ∀ i, IsCheckMode (ann i)
  /-- `ψ̌` を決める結合定数 -/
  P : IsingParam
  /-- `cre j` は本文 `def_check_fermi` の `ψ̌_μ^†`（`μ = finIndexToZZ M j`） -/
  cre_eq : ∀ j, cre j = checkPsiDag P.const M (finIndexToZZ M j)
  /-- `ann j` は本文 `def_check_fermi` の `ψ̌_{M+1-μ}`（`μ = finIndexToZZ M j`） -/
  ann_eq : ∀ j, ann j = checkPsi P.const M ((M : ℤ) + 1 - finIndexToZZ M j)

namespace CheckFermi

variable (F : CheckFermi M)

/-- **原文 `def_check_number_operator`**: `ň_μ := ψ̌_μ^† ψ̌_{M+1-μ}`。 -/
noncomputable def nOp (i : Fin M) : TensorPow M := F.cre i * F.ann i

theorem nOp_def (i : Fin M) : F.nOp i = F.cre i * F.ann i := rfl

/-! ## `ψ̌` の 2 乗・`ň_μ` の冪等性と可換性（原文 `check_number_operator_idempotent`・`check_number_operators_commute`）を章 017 の具体版から運ぶ

人手の `check_number_operator_idempotent`・`check_number_operators_commute` の鎖の具体版は、章 017 の `CheckFermiSetup`（添字 `𝓜̌ = CheckIdx M`）の
上にある（`DefinitionCheckNumberOperator.lean`）。本章の `CheckFermi`（添字 `Fin M`）の `cre`・`ann` は同じ `ψ̌`（場 `cre_eq`・`ann_eq`）なので、
`CheckFermi` の結合定数 `P` から `CheckFermiSetup` を作り（`toSetup`）、添字 `j : Fin M` を写像の像 `finIndexToZZ M j ∈ 𝓜̌`（`idx`。`def_index_set_from_one_to_n`）へ送って、
章 017 の主張をそのまま運ぶ。運ぶ段は添字の付け替えだけで、人手の証明の行ではない。 -/

/-- 添字 `j : Fin M` を、写像の像 `finIndexToZZ M j ∈ 𝓜̌ = {1, …, M_col}`（`def_index_set_from_one_to_n`・`def_check_index_set`）へ送る。 -/
def idx (j : Fin M) : CheckIdx M :=
  ⟨finIndexToZZ M j, Finset.mem_image.2 ⟨j, Finset.mem_range.2 j.2, rfl⟩⟩

theorem idx_injective : Function.Injective (idx (M := M)) :=
  fun j k h => (finIndexToZZ_bijective_onto_index_set M).1 j k (congrArg Subtype.val h)

/-- 運ぶ段: `CheckFermi` の `ψ̌` を決める結合定数から章 017 の `CheckFermiSetup` を作る。 -/
noncomputable def toSetup (hM : M ≠ 0) : CheckFermiSetup M where
  P := F.P
  hM := hM

theorem toSetup_cre (hM : M ≠ 0) (j : Fin M) : (F.toSetup hM).cre (idx j) = F.cre j :=
  (F.cre_eq j).symm

theorem toSetup_ann (hM : M ≠ 0) (j : Fin M) : (F.toSetup hM).ann (idx j) = F.ann j :=
  (F.ann_eq j).symm

theorem toSetup_nOp (hM : M ≠ 0) (j : Fin M) : (F.toSetup hM).nOp (idx j) = F.nOp j := by
  rw [CheckFermiSetup.nOp_def, toSetup_cre, toSetup_ann, nOp_def]

/-- 原文 `check_number_operator_idempotent` (1): `ψ̌_μ^†ψ̌_μ^† = O`。章 017 の `CheckFermiSetup.cre_sq` を運ぶ。 -/
theorem cre_sq (i : Fin M) : F.cre i * F.cre i = 0 := by
  have h := (F.toSetup (Fin.pos i).ne').cre_sq (idx i)   -- `check_number_operator_idempotent` (1)
  rwa [toSetup_cre] at h

/-- 原文 `check_number_operator_idempotent` (2): `ψ̌_{M+1-μ} ψ̌_μ^† = I - ň_μ`。章 017 の `CheckFermiSetup.ann_mul_cre` を運ぶ。 -/
theorem ann_mul_cre (i : Fin M) : F.ann i * F.cre i = 1 - F.nOp i := by
  have h := (F.toSetup (Fin.pos i).ne').ann_mul_cre (idx i)   -- `check_number_operator_idempotent` (2)
  rwa [toSetup_cre, toSetup_ann, toSetup_nOp] at h

/-- 原文 `check_number_operators_commute` (1) 前半: `ψ̌_μ^† ň_ν = ň_ν ψ̌_μ^†`（`μ ≠ ν`）。章 017 の `CheckFermiSetup.commute_cre_nOp` を運ぶ。 -/
theorem commute_cre_nOp {i j : Fin M} (hij : i ≠ j) :
    Commute (F.cre i) (F.nOp j) := by
  have h := (F.toSetup (Fin.pos i).ne').commute_cre_nOp (fun he => hij (idx_injective he))
                                                        -- `check_number_operators_commute` (1)
  rwa [toSetup_cre, toSetup_nOp] at h

/-- 原文 `check_number_operators_commute` (1) 後半: `ψ̌_{M+1-μ} ň_ν = ň_ν ψ̌_{M+1-μ}`（`μ ≠ ν`）。章 017 の `CheckFermiSetup.commute_ann_nOp` を運ぶ。 -/
theorem commute_ann_nOp {i j : Fin M} (hij : i ≠ j) :
    Commute (F.ann i) (F.nOp j) := by
  have h := (F.toSetup (Fin.pos i).ne').commute_ann_nOp (fun he => hij (idx_injective he))
                                                        -- `check_number_operators_commute` (1)
  rwa [toSetup_ann, toSetup_nOp] at h

/-- 原文 `check_number_operators_commute` (2): `ň_μ ň_ν = ň_ν ň_μ`（`μ ≠ ν`）。章 017 の `CheckFermiSetup.nOp_mul_nOp_of_ne` を運ぶ。 -/
theorem nOp_mul_nOp_of_ne {i j : Fin M} (hij : i ≠ j) :
    F.nOp i * F.nOp j = F.nOp j * F.nOp i := by
  have h := (F.toSetup (Fin.pos i).ne').nOp_mul_nOp_of_ne (fun he => hij (idx_injective he))
                                                        -- `check_number_operators_commute` (2)
  rwa [toSetup_nOp, toSetup_nOp] at h

/-- 原文 `check_number_operators_commute` (2): `ň_μ ň_ν = ň_ν ň_μ`。
人手は `μ ≠ ν` について述べる。`μ = ν` は両辺が同じ行列なので自明（`Commute.refl`）で、使う側の型のために足している。 -/
theorem commute_nOp_nOp (i j : Fin M) : Commute (F.nOp i) (F.nOp j) := by
  by_cases hij : i = j
  · subst hij; exact Commute.refl _
  · exact F.nOp_mul_nOp_of_ne hij


/-! ## 同時固有射影 `Q̌_ε`（原文 `check_joint_eigenspace_decomposition`）

人手の `ε ∈ {0,1}^𝓜̌` を、Lean は `ε_μ = 1 ⟺ μ ∈ T` の部分集合 `T` で添字づける（下流の章が `T` で使う）。
人手の係数 `ε_μ ∈ ℂ` は `epsC T μ`、`ε_μ ∈ {0,1}` は `epsVal T μ : Fin 2`、人手の `R_μ^{(e)}` は `rFactor μ e` である。
人手の `M_col` は Lean の `r + 1` で、`moving_one_factor_of_finite_product_to_the_end` を引く Step 1・Step 3 の鎖は
人手の `M_col ≥ 2`（Lean の `r + 2`）で述べる。各行の右のコメントは、人手の鎖の同じ行の根拠である。 -/

/-- 人手の `ε ∈ {0,1}^𝓜̌`（`def_binary_assignments_on_check_index_set`）の値 `ε_ν ∈ {0,1}`（Lean の `Fin 2`）。 -/
def epsVal (T : Finset (Fin M)) (ν : Fin M) : Fin 2 := if ν ∈ T then 1 else 0

theorem epsVal_of_mem {T : Finset (Fin M)} {ν : Fin M} (h : ν ∈ T) : epsVal T ν = 1 := if_pos h

theorem epsVal_of_notMem {T : Finset (Fin M)} {ν : Fin M} (h : ν ∉ T) : epsVal T ν = 0 := if_neg h

/-- 人手の `Q̌_ε` の係数 `ε_ν`（`{0,1}` の元を `ℂ` の元として読んだもの）。 -/
noncomputable def epsC (T : Finset (Fin M)) (ν : Fin M) : ℂ := if ν ∈ T then 1 else 0

theorem epsC_of_mem {T : Finset (Fin M)} {ν : Fin M} (h : ν ∈ T) : epsC T ν = 1 := if_pos h

theorem epsC_of_notMem {T : Finset (Fin M)} {ν : Fin M} (h : ν ∉ T) : epsC T ν = 0 := if_neg h

/-- 人手の `R_ν^{(1)} := ň_ν`、`R_ν^{(0)} := I − ň_ν`（`trace_of_check_number_operator_product` の主張。`e ∈ {0,1}` は Lean の `Fin 2`）。 -/
noncomputable def rFactor (ν : Fin M) (e : Fin 2) : TensorPow M := if e = 1 then F.nOp ν else 1 - F.nOp ν

theorem rFactor_one (ν : Fin M) : F.rFactor ν 1 = F.nOp ν := if_pos rfl

theorem rFactor_zero (ν : Fin M) : F.rFactor ν 0 = 1 - F.nOp ν := if_neg (by decide)

/-- 人手の `Q̌_ε = ∏_{μ=1}^{M_col} R_μ^{(ε_μ)}`（証明の冒頭）の因子 `R_ν^{(ε_ν)}`。 -/
noncomputable def defFactor (T : Finset (Fin M)) (ν : Fin M) : TensorPow M := F.rFactor ν (epsVal T ν)

theorem defFactor_of_mem' {T : Finset (Fin M)} {ν : Fin M} (h : ν ∈ T) : F.defFactor T ν = F.nOp ν := by
  rw [defFactor, epsVal_of_mem h, rFactor_one]

theorem defFactor_of_notMem' {T : Finset (Fin M)} {ν : Fin M} (h : ν ∉ T) : F.defFactor T ν = 1 - F.nOp ν := by
  rw [defFactor, epsVal_of_notMem h, rFactor_zero]

/-- 人手の `Q̌_ε` の定義の因子 `ε_μň_μ + (1 − ε_μ)(I − ň_μ)`。 -/
noncomputable def coefFactor (T : Finset (Fin M)) (μ : Fin M) : TensorPow M :=
  epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ)

/-- **`check_joint_eigenspace_decomposition`** の `Q̌_ε := ∏_{μ=1}^{M_col}(ε_μň_μ + (1 − ε_μ)(I − ň_μ))`
（`def_finite_product_of_matrices`。人手の `M_col` が Lean の `r + 1`）。
人手の範囲の外の `M = 0` は空の積として `I` と置く（下流が `M` を限らないため）。 -/
noncomputable def Qproj : {M : ℕ} → CheckFermi M → Finset (Fin M) → TensorPow M
  | 0, _, _ => 1
  | r + 1, F, T => finiteMatrixProduct r (F.coefFactor T)

theorem Qproj_zero (F : CheckFermi 0) (T : Finset (Fin 0)) : F.Qproj T = 1 := rfl

/-- 証明の冒頭の `ε_μ = 1` の場合の 10 行: `ε_μň_μ + (1 − ε_μ)(I − ň_μ) = R_μ^{(ε_μ)}`。 -/
theorem coefFactor_of_mem {T : Finset (Fin M)} {μ : Fin M} (h : μ ∈ T) : F.coefFactor T μ = F.defFactor T μ :=
  calc F.coefFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := rfl
    _ = (1 : ℂ) • F.nOp μ + (1 - 1 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_mem h]
                                                        -- 場合の仮定 `ε_μ = 1`
    _ = (1 : ℂ) • F.nOp μ + (1 + -(1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → 1_ℂ`、`w → 1_ℂ`）
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 1) • (1 - F.nOp μ) := by rw [neg_one_mul]
                                                        -- `multiply_by_minus_one`（`z → 1_ℂ`）
    _ = (1 : ℂ) • F.nOp μ + (1 + (-1 : ℂ)) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_mul_one]
                                                        -- `complex_numbers_form_a_field` の乗法の単位元
    _ = (1 : ℂ) • F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_neg]
                                                        -- `complex_numbers_form_a_field` の加法の逆元
    _ = F.nOp μ + (0 : ℂ) • (1 - F.nOp μ) := by rw [one_smul_tensorPow]
                                                        -- `scalar_multiple_by_one`（`A → ň_μ`）
    _ = F.nOp μ + 0 := by rw [zero_smul_tensorPow]      -- `zero_scalar_multiple_is_zero_matrix`（`A → I − ň_μ`）
    _ = F.nOp μ := matrix_add_zero_matrix_tensorPow _   -- `matrix_plus_zero_matrix`（`X → ň_μ`）
    _ = F.rFactor μ 1 := (F.rFactor_one μ).symm         -- `R_μ^{(1)}` の定義（冒頭）
    _ = F.defFactor T μ := by rw [defFactor, epsVal_of_mem h]
                                                        -- 場合の仮定 `ε_μ = 1`

/-- 証明の冒頭の `ε_μ = 0` の場合の 10 行: `ε_μň_μ + (1 − ε_μ)(I − ň_μ) = R_μ^{(ε_μ)}`。 -/
theorem coefFactor_of_notMem {T : Finset (Fin M)} {μ : Fin M} (h : μ ∉ T) : F.coefFactor T μ = F.defFactor T μ :=
  calc F.coefFactor T μ
      = epsC T μ • F.nOp μ + (1 - epsC T μ) • (1 - F.nOp μ) := rfl
    _ = (0 : ℂ) • F.nOp μ + (1 - 0 : ℂ) • (1 - F.nOp μ) := by rw [epsC_of_notMem h]
                                                        -- 場合の仮定 `ε_μ = 0`
    _ = (0 : ℂ) • F.nOp μ + (1 + -(0 : ℂ)) • (1 - F.nOp μ) := by rw [complex_sub_eq_add_neg]
                                                        -- `def_complex_difference`（`z → 1_ℂ`、`w → 0_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 + (-1 : ℂ) * 0) • (1 - F.nOp μ) := by rw [neg_one_mul]
                                                        -- `multiply_by_minus_one`（`z → 0_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 + 0 : ℂ) • (1 - F.nOp μ) := by rw [complex_times_zero_is_zero]
                                                        -- `complex_times_zero_is_zero`（`z → −1_ℂ`）
    _ = (0 : ℂ) • F.nOp μ + (1 : ℂ) • (1 - F.nOp μ) := by rw [complex_numbers_form_a_field_add_zero]
                                                        -- `complex_numbers_form_a_field` の加法の単位元
    _ = 0 + (1 : ℂ) • (1 - F.nOp μ) := by rw [zero_smul_tensorPow]
                                                        -- `zero_scalar_multiple_is_zero_matrix`（`A → ň_μ`）
    _ = 0 + (1 - F.nOp μ) := by rw [one_smul_tensorPow] -- `scalar_multiple_by_one`（`A → I − ň_μ`）
    _ = 1 - F.nOp μ := zero_matrix_plus_matrix_tensorPow _
                                                        -- `zero_matrix_plus_matrix`（`X → I − ň_μ`）
    _ = F.rFactor μ 0 := (F.rFactor_zero μ).symm        -- `R_μ^{(0)}` の定義（冒頭）
    _ = F.defFactor T μ := by rw [defFactor, epsVal_of_notMem h]
                                                        -- 場合の仮定 `ε_μ = 0`

/-- 証明の冒頭の 2 行: `Q̌_ε = ∏_{μ=1}^{M_col}(ε_μň_μ + (1 − ε_μ)(I − ň_μ)) = ∏_{μ=1}^{M_col} R_μ^{(ε_μ)}`
（以下の鎖の「`Q̌_ε` の定義（冒頭）」）。 -/
theorem Qproj_succ {r : ℕ} (F : CheckFermi (r + 1)) (T : Finset (Fin (r + 1))) :
    F.Qproj T = finiteMatrixProduct r (F.defFactor T) :=
  calc F.Qproj T
      = finiteMatrixProduct r (F.coefFactor T) := rfl   -- `Q̌_ε` の定義（主張）
    _ = finiteMatrixProduct r (F.defFactor T) := by
        congr 1; funext μ
        by_cases h : μ ∈ T
        · exact F.coefFactor_of_mem h                    -- 直前の二つの場合を各因子へ同時に適用（`ε_μ = 1`）
        · exact F.coefFactor_of_notMem h                 -- 直前の二つの場合を各因子へ同時に適用（`ε_μ = 0`）

/-! ## 原文 Step 0（1 つの添字についての関係と、異なる添字の因子の可換性） -/

/-- 本文 `check_number_operator_idempotent` (3) の `ň_μ^2 = ň_μ`。章 017 の `CheckFermiSetup.nOp_sq` を運ぶ。 -/
theorem nOp_sq (i : Fin M) : (F.nOp i ^ 2 : TensorPow M) = F.nOp i := by
  have h := (F.toSetup (Fin.pos i).ne').nOp_sq (idx i)  -- `check_number_operator_idempotent` (3)
  rwa [toSetup_nOp] at h

/-- **原文 Step 0 の冒頭**: (3) の `ň_μ^2 = ň_μ` を積の形 `ň_μň_μ = ň_μ` にする 5 行。 -/
theorem nOp_mul_nOp_of_sq (i : Fin M) : F.nOp i * F.nOp i = F.nOp i :=
  calc F.nOp i * F.nOp i
      = (1 * F.nOp i) * F.nOp i := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ
    _ = (F.nOp i ^ 0 * F.nOp i) * F.nOp i := by rw [(tensorPow_pow_zero_and_succ (F.nOp i)).1]
                                                        -- `def_exp` (1) の `A^0 := I` を右辺から左辺へ
    _ = F.nOp i ^ 1 * F.nOp i := by rw [← (tensorPow_pow_zero_and_succ (F.nOp i)).2 0]
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 0`）を右辺から左辺へ
    _ = F.nOp i ^ 2 := ((tensorPow_pow_zero_and_succ (F.nOp i)).2 1).symm
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 1`）を右辺から左辺へ
    _ = F.nOp i := F.nOp_sq i                           -- `check_number_operator_idempotent` (3)

/-- **原文 Step 0** の `R_μ^{(1)}R_μ^{(0)} = 0` の定義の行の後の 7 行: `ň_μ(I − ň_μ) = 0`。 -/
theorem nOp_mul_one_sub_nOp (i : Fin M) : F.nOp i * (1 - F.nOp i) = 0 :=
  calc F.nOp i * (1 - F.nOp i)
      = F.nOp i * (1 + (-F.nOp i)) := by rw [sub_eq_add_neg_tensorPow]
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = F.nOp i * 1 + F.nOp i * (-F.nOp i) := mul_add_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = F.nOp i + F.nOp i * (-F.nOp i) := by rw [mul_identity_matrix_tensorPow]
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = F.nOp i + (-(F.nOp i * F.nOp i)) := by rw [mul_neg_matrix_tensorPow]
                                                        -- `negation_factors_out_of_right_factor`
    _ = F.nOp i - F.nOp i * F.nOp i := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = F.nOp i - F.nOp i := by rw [F.nOp_mul_nOp_of_sq i]
                                                        -- Step 0 冒頭の `ň_μň_μ = ň_μ`
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`

/-- **原文 Step 0** の `R_μ^{(0)}R_μ^{(1)} = 0` の定義の行の後の 7 行: `(I − ň_μ)ň_μ = 0`。 -/
theorem one_sub_nOp_mul_nOp (i : Fin M) : (1 - F.nOp i) * F.nOp i = 0 :=
  calc (1 - F.nOp i) * F.nOp i
      = (1 + (-F.nOp i)) * F.nOp i := by rw [sub_eq_add_neg_tensorPow]
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = 1 * F.nOp i + (-F.nOp i) * F.nOp i := add_mul_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = F.nOp i + (-F.nOp i) * F.nOp i := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = F.nOp i + (-(F.nOp i * F.nOp i)) := by rw [neg_mul_matrix_tensorPow]
                                                        -- `negation_factors_out_of_left_factor`
    _ = F.nOp i - F.nOp i * F.nOp i := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = F.nOp i - F.nOp i := by rw [F.nOp_mul_nOp_of_sq i]
                                                        -- Step 0 冒頭の `ň_μň_μ = ň_μ`
    _ = 0 := (matrix_sub_eq_zero_iff_tensorPow _ _).mpr rfl
                                                        -- `matrix_difference_zero_iff_equal` の `⟸`

/-- **原文 Step 0** の `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}` の定義の行の間の 7 行: `(I − ň_μ)(I − ň_μ) = I − ň_μ`。 -/
theorem one_sub_nOp_mul_self (i : Fin M) : (1 - F.nOp i) * (1 - F.nOp i) = 1 - F.nOp i :=
  calc (1 - F.nOp i) * (1 - F.nOp i)
      = (1 + (-F.nOp i)) * (1 - F.nOp i) :=
        congrArg (· * (1 - F.nOp i)) (sub_eq_add_neg_tensorPow _ _)
                                                        -- `matrix_difference_is_sum_with_negation`（左の因子）
    _ = 1 * (1 - F.nOp i) + (-F.nOp i) * (1 - F.nOp i) := add_mul_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = (1 - F.nOp i) + (-F.nOp i) * (1 - F.nOp i) := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = (1 - F.nOp i) + (-(F.nOp i * (1 - F.nOp i))) := by rw [neg_mul_matrix_tensorPow]
                                                        -- `negation_factors_out_of_left_factor`
    _ = (1 - F.nOp i) - F.nOp i * (1 - F.nOp i) := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ
    _ = (1 - F.nOp i) - 0 := by rw [F.nOp_mul_one_sub_nOp i]
                                                        -- 上の `R_μ^{(1)}R_μ^{(0)} = ň_μ(I − ň_μ) = 0`
    _ = 1 - F.nOp i := matrix_sub_zero_matrix_tensorPow _
                                                        -- `matrix_minus_zero_matrix`

/-- **原文 Step 0** の `R_μ^{(1)}R_μ^{(0)} = 0`（8 行）。 -/
theorem rFactor_one_mul_rFactor_zero (i : Fin M) : F.rFactor i 1 * F.rFactor i 0 = 0 :=
  calc F.rFactor i 1 * F.rFactor i 0
      = F.nOp i * (1 - F.nOp i) := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_μ^{(1)}, R_μ^{(0)}` の定義（冒頭）
    _ = 0 := F.nOp_mul_one_sub_nOp i                    -- 続く 7 行

/-- **原文 Step 0** の `R_μ^{(0)}R_μ^{(1)} = 0`（8 行）。 -/
theorem rFactor_zero_mul_rFactor_one (i : Fin M) : F.rFactor i 0 * F.rFactor i 1 = 0 :=
  calc F.rFactor i 0 * F.rFactor i 1
      = (1 - F.nOp i) * F.nOp i := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_μ^{(0)}, R_μ^{(1)}` の定義（冒頭）
    _ = 0 := F.one_sub_nOp_mul_nOp i                    -- 続く 7 行

/-- **原文 Step 0** の冪等性 `R_μ^{(1)}R_μ^{(1)} = R_μ^{(1)}`（3 行）。 -/
theorem rFactor_one_mul_self (i : Fin M) : F.rFactor i 1 * F.rFactor i 1 = F.rFactor i 1 :=
  calc F.rFactor i 1 * F.rFactor i 1
      = F.nOp i * F.nOp i := by rw [rFactor_one]        -- `R_μ^{(1)}` の定義（冒頭）
    _ = F.nOp i := F.nOp_mul_nOp_of_sq i                -- Step 0 冒頭の `ň_μň_μ = ň_μ`
    _ = F.rFactor i 1 := (F.rFactor_one i).symm         -- `R_μ^{(1)}` の定義（冒頭）

/-- **原文 Step 0** の冪等性 `R_μ^{(0)}R_μ^{(0)} = R_μ^{(0)}`（9 行）。 -/
theorem rFactor_zero_mul_self (i : Fin M) : F.rFactor i 0 * F.rFactor i 0 = F.rFactor i 0 :=
  calc F.rFactor i 0 * F.rFactor i 0
      = (1 - F.nOp i) * (1 - F.nOp i) := by rw [rFactor_zero]
                                                        -- `R_μ^{(0)}` の定義（冒頭）
    _ = 1 - F.nOp i := F.one_sub_nOp_mul_self i         -- 続く 7 行
    _ = F.rFactor i 0 := (F.rFactor_zero i).symm        -- `R_μ^{(0)}` の定義（冒頭）

/-- **原文 Step 0** の和 `R_μ^{(1)} + R_μ^{(0)} = I`（2 行）。 -/
theorem rFactor_one_add_rFactor_zero (i : Fin M) : F.rFactor i 1 + F.rFactor i 0 = 1 :=
  calc F.rFactor i 1 + F.rFactor i 0
      = F.nOp i + (1 - F.nOp i) := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_μ^{(1)}, R_μ^{(0)}` の定義（冒頭）
    _ = 1 := add_sub_cancel_tensorPow _ _               -- `matrix_plus_difference_cancels`（`A → ň_μ`、`B → I`）

/-- **原文 Step 0 の二つの冪等性**: 全ての `e ∈ {0,1}` で `R_μ^{(e)}R_μ^{(e)} = R_μ^{(e)}`。 -/
theorem rFactor_mul_self (i : Fin M) (e : Fin 2) : F.rFactor i e * F.rFactor i e = F.rFactor i e := by
  rcases binaryWord_fin_two_eq_one_or_zero e with h | h <;> rw [h]
  · exact F.rFactor_one_mul_self i
  · exact F.rFactor_zero_mul_self i

/-- **原文 Step 0** の `YI = IY`（人手は `Y ∈ {ň_ν, I − ň_ν}` について書く。2 行の鎖は `Y` に依らない）。 -/
theorem mul_identity_eq_identity_mul_step0 (Y : TensorPow M) : Y * 1 = 1 * Y :=
  calc Y * 1
      = Y := mul_identity_matrix_tensorPow Y            -- `identity_matrix_is_right_unit_of_mat_mult`（`A → Y`）
    _ = 1 * Y := (identity_matrix_mul_tensorPow Y).symm -- `identity_matrix_is_left_unit_of_mat_mult`（`A → Y`）を右辺から左辺へ

/-- **原文 Step 0** の `R_ν^{(1)}R_μ^{(1)} = R_μ^{(1)}R_ν^{(1)}`（`μ ≠ ν`、3 行）。 -/
theorem rFactor_one_comm_one_step0 {μ ν : Fin M} (h : μ ≠ ν) :
    F.rFactor ν 1 * F.rFactor μ 1 = F.rFactor μ 1 * F.rFactor ν 1 :=
  calc F.rFactor ν 1 * F.rFactor μ 1
      = F.nOp ν * F.nOp μ := by rw [rFactor_one, rFactor_one]
                                                        -- `R_ν^{(1)}, R_μ^{(1)}` の定義（冒頭）
    _ = F.nOp μ * F.nOp ν := F.nOp_mul_nOp_of_ne h.symm -- `check_number_operators_commute` (2)（`μ → ν`、`ν → μ`）
    _ = F.rFactor μ 1 * F.rFactor ν 1 := by rw [rFactor_one, rFactor_one]
                                                        -- `R_μ^{(1)}, R_ν^{(1)}` の定義（冒頭）

/-- **原文 Step 0** の `ň_ν(I − ň_μ) = (I − ň_μ)ň_ν`（`μ ≠ ν`）。`R_ν^{(1)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(1)}` の中の行。 -/
theorem nOp_mul_one_sub_nOp_comm_step0 {μ ν : Fin M} (h : μ ≠ ν) :
    F.nOp ν * (1 - F.nOp μ) = (1 - F.nOp μ) * F.nOp ν :=
  mul_sub_eq_sub_mul_of_commute_tensorPow (F.nOp ν) 1 (F.nOp μ)
    (mul_identity_eq_identity_mul_step0 (F.nOp ν)) (F.nOp_mul_nOp_of_ne h.symm)
                                                        -- `commuting_with_difference`（`G → ň_ν`、`X → I`、`W → ň_μ`）。
                                                        -- 前提は上の `ň_νI = Iň_ν` と `check_number_operators_commute` (2)（`μ → ν`、`ν → μ`）

/-- **原文 Step 0** の `R_ν^{(1)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(1)}`（`μ ≠ ν`、3 行）。 -/
theorem rFactor_one_comm_zero_step0 {μ ν : Fin M} (h : μ ≠ ν) :
    F.rFactor ν 1 * F.rFactor μ 0 = F.rFactor μ 0 * F.rFactor ν 1 :=
  calc F.rFactor ν 1 * F.rFactor μ 0
      = F.nOp ν * (1 - F.nOp μ) := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_ν^{(1)}, R_μ^{(0)}` の定義（冒頭）
    _ = (1 - F.nOp μ) * F.nOp ν := F.nOp_mul_one_sub_nOp_comm_step0 h
                                                        -- `commuting_with_difference`（上の補題）
    _ = F.rFactor μ 0 * F.rFactor ν 1 := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_μ^{(0)}, R_ν^{(1)}` の定義（冒頭）

/-- **原文 Step 0** の `R_ν^{(0)}R_μ^{(1)} = R_μ^{(1)}R_ν^{(0)}`（`μ ≠ ν`、3 行）。 -/
theorem rFactor_zero_comm_one_step0 {μ ν : Fin M} (h : μ ≠ ν) :
    F.rFactor ν 0 * F.rFactor μ 1 = F.rFactor μ 1 * F.rFactor ν 0 :=
  calc F.rFactor ν 0 * F.rFactor μ 1
      = (1 - F.nOp ν) * F.nOp μ := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_ν^{(0)}, R_μ^{(1)}` の定義（冒頭）
    _ = F.nOp μ * (1 - F.nOp ν) := (F.nOp_mul_one_sub_nOp_comm_step0 h.symm).symm
                                                        -- 直前の鎖の `ň_ν(I − ň_μ) = (I − ň_μ)ň_ν` を `(μ → ν, ν → μ)` で、右辺から左辺へ
    _ = F.rFactor μ 1 * F.rFactor ν 0 := by rw [rFactor_one, rFactor_zero]
                                                        -- `R_μ^{(1)}, R_ν^{(0)}` の定義（冒頭）

/-- **原文 Step 0** の `R_ν^{(0)}R_μ^{(0)} = R_μ^{(0)}R_ν^{(0)}`（`μ ≠ ν`、3 行）。 -/
theorem rFactor_zero_comm_zero_step0 {μ ν : Fin M} (h : μ ≠ ν) :
    F.rFactor ν 0 * F.rFactor μ 0 = F.rFactor μ 0 * F.rFactor ν 0 :=
  calc F.rFactor ν 0 * F.rFactor μ 0
      = (1 - F.nOp ν) * (1 - F.nOp μ) := by rw [rFactor_zero, rFactor_zero]
                                                        -- `R_ν^{(0)}, R_μ^{(0)}` の定義（冒頭）
    _ = (1 - F.nOp μ) * (1 - F.nOp ν) :=
        mul_sub_eq_sub_mul_of_commute_tensorPow (1 - F.nOp ν) 1 (F.nOp μ)
          (mul_identity_eq_identity_mul_step0 (1 - F.nOp ν))
          (F.nOp_mul_one_sub_nOp_comm_step0 h.symm).symm
                                                        -- `commuting_with_difference`（`G → I − ň_ν`、`X → I`、`W → ň_μ`）。
                                                        -- 前提は上の `(I − ň_ν)I = I(I − ň_ν)` と直前の鎖
    _ = F.rFactor μ 0 * F.rFactor ν 0 := by rw [rFactor_zero, rFactor_zero]
                                                        -- `R_μ^{(0)}, R_ν^{(0)}` の定義（冒頭）

/-- **原文 Step 0 の可換性**: `μ ≠ ν` と全ての `e, e' ∈ {0,1}` について `R_ν^{(e')}R_μ^{(e)} = R_μ^{(e)}R_ν^{(e')}`
（4 通りの組は上の 4 本の鎖）。 -/
theorem rFactor_comm_of_ne {μ ν : Fin M} (h : μ ≠ ν) (e' e : Fin 2) :
    F.rFactor ν e' * F.rFactor μ e = F.rFactor μ e * F.rFactor ν e' := by
  rcases binaryWord_fin_two_eq_one_or_zero e' with h' | h' <;>
    rcases binaryWord_fin_two_eq_one_or_zero e with he | he <;> rw [h', he]
  · exact F.rFactor_one_comm_one_step0 h
  · exact F.rFactor_one_comm_zero_step0 h
  · exact F.rFactor_zero_comm_one_step0 h
  · exact F.rFactor_zero_comm_zero_step0 h

/-- Step 0 の可換性を `Q̌_ε` の因子で述べたもの: `ν ≠ μ` なら `R_ν^{(ε'_ν)}R_μ^{(ε_μ)} = R_μ^{(ε_μ)}R_ν^{(ε'_ν)}`。 -/
theorem defFactor_comm_of_ne (T T' : Finset (Fin M)) {μ ν : Fin M} (h : ν ≠ μ) :
    F.defFactor T' ν * F.defFactor T μ = F.defFactor T μ * F.defFactor T' ν :=
  F.rFactor_comm_of_ne h.symm (epsVal T' ν) (epsVal T μ)

/-- Step 0 の二つの冪等性を `Q̌_ε` の因子で述べたもの。 -/
theorem defFactor_mul_self (T : Finset (Fin M)) (μ : Fin M) :
    F.defFactor T μ * F.defFactor T μ = F.defFactor T μ :=
  F.rFactor_mul_self μ (epsVal T μ)

/-! ## 原文 Step 1（(1) の証明） -/

/-- **原文 Step 1** の `ε = ε'` の鎖の 5〜8 行: `Q̌_εQ̌_ε = (∏R_μ^{(ε_μ)})(∏R_μ^{(ε_μ)}) = ∏(R_μ^{(ε_μ)}R_μ^{(ε_μ)}) = ∏R_μ^{(ε_μ)} = Q̌_ε`。 -/
theorem Qproj_mul_self_step1 {r : ℕ} (F : CheckFermi (r + 1)) (T : Finset (Fin (r + 1))) :
    F.Qproj T * F.Qproj T = F.Qproj T :=
  calc F.Qproj T * F.Qproj T
      = finiteMatrixProduct r (F.defFactor T) * finiteMatrixProduct r (F.defFactor T) := by
        rw [Qproj_succ]                                 -- `Q̌_ε` の定義（冒頭）を 2 か所
    _ = finiteMatrixProduct r (fun j => F.defFactor T j * F.defFactor T j) :=
        product_of_two_finite_products_of_matrices_tensorPow r _ _
          (fun i j hji => F.defFactor_comm_of_ne T T (Fin.ne_of_gt hji))
                                                        -- `product_of_two_finite_products_of_matrices`
                                                        -- （`r → M_col`、`A_j, B_j → R_j^{(ε_j)}`。前提は Step 0 の可換性）
    _ = finiteMatrixProduct r (F.defFactor T) := by
        congr 1; funext j; exact F.defFactor_mul_self T j
                                                        -- Step 0 の二つの冪等性を各因子へ同時に適用
    _ = F.Qproj T := (Qproj_succ F T).symm              -- `Q̌_ε` の定義（冒頭）

/-- **原文 (1) 後半**の積の形 `Q̌_εQ̌_ε = Q̌_ε`。人手の主張は `M_col ≥ 2` で、それは `M = r + 1` の場合 `Qproj_mul_self_step1` である。
`M = 0` は人手の主張の外で、`Q̌ = I` なので `II = I`（下流が `M` を限らないため）。 -/
theorem Qproj_mul_self : ∀ {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)), F.Qproj T * F.Qproj T = F.Qproj T
  | 0, F, T => by rw [Qproj_zero, identity_matrix_mul_tensorPow]
  | _ + 1, F, T => Qproj_mul_self_step1 F T

/-- **原文 Step 1** の `ε_ν ≠ ε'_ν` での `R_ν^{(ε_ν)}R_ν^{(ε'_ν)} = 0`（`(ε_ν, ε'_ν) = (1, 0)` なら Step 0 の `R_μ^{(1)}R_μ^{(0)} = 0`、
`(0, 1)` なら `R_μ^{(0)}R_μ^{(1)} = 0`。人手の `ε_ν ≠ ε'_ν` は Lean の `ν ∈ T ↔ ν ∈ T'` の否定）。 -/
theorem defFactor_mul_defFactor_eq_zero_step1 {ν : Fin M} {T T' : Finset (Fin M)} (hν : ¬(ν ∈ T ↔ ν ∈ T')) :
    F.defFactor T ν * F.defFactor T' ν = 0 := by
  by_cases hT : ν ∈ T
  · have hT' : ν ∉ T' := fun h' => hν ⟨fun _ => h', fun _ => hT⟩
    rw [defFactor, defFactor, epsVal_of_mem hT, epsVal_of_notMem hT']
    exact F.rFactor_one_mul_rFactor_zero ν
  · have hT' : ν ∈ T' := by
      by_contra h'
      exact hν ⟨fun h'' => absurd h'' hT, fun h'' => absurd h'' h'⟩
    rw [defFactor, defFactor, epsVal_of_notMem hT, epsVal_of_mem hT']
    exact F.rFactor_zero_mul_rFactor_one ν

/-- **原文 Step 1** の「`R_ν^{(ε_ν)}` は `Q̌_{ε'}` のどの因子 `R_μ^{(ε'_μ)}` とも可換」（`μ ≠ ν` は Step 0 の可換性、
`μ = ν` は 2 行 `R_ν^{(ε_ν)}R_ν^{(ε'_ν)} = 0 = R_ν^{(ε'_ν)}R_ν^{(ε_ν)}`）。 -/
theorem defFactor_comm_factor_step1 {ν : Fin M} {T T' : Finset (Fin M)} (hν : ¬(ν ∈ T ↔ ν ∈ T')) (μ : Fin M) :
    F.defFactor T ν * F.defFactor T' μ = F.defFactor T' μ * F.defFactor T ν := by
  by_cases h : μ = ν
  · subst h
    calc F.defFactor T μ * F.defFactor T' μ
        = 0 := F.defFactor_mul_defFactor_eq_zero_step1 hν
                                                        -- `R_μ^{(1)}R_μ^{(0)} = 0` か `R_μ^{(0)}R_μ^{(1)} = 0`（`μ → ν`）
      _ = F.defFactor T' μ * F.defFactor T μ :=
          (F.defFactor_mul_defFactor_eq_zero_step1 (fun h' => hν h'.symm)).symm
                                                        -- 同じ二つを右辺から左辺へ
  · exact F.defFactor_comm_of_ne T' T (Ne.symm h)       -- Step 0 の可換性（`e' → ε_ν`、`e → ε'_μ`）

/-- **原文 Step 1** の `ε ≠ ε'` の鎖（10 行、人手の `M_col ≥ 2` が Lean の `r + 2`）: `Q̌_εQ̌_{ε'} = 0`。 -/
theorem Qproj_mul_Qproj_of_ne_step1 {r : ℕ} (F : CheckFermi (r + 2)) {T T' : Finset (Fin (r + 2))}
    (ν : Fin (r + 2)) (hν : ¬(ν ∈ T ↔ ν ∈ T')) : F.Qproj T * F.Qproj T' = 0 :=
  calc F.Qproj T * F.Qproj T'
      = finiteMatrixProduct (r + 1) (F.defFactor T) * F.Qproj T' := by rw [Qproj_succ F T]
                                                        -- `Q̌_ε` の定義（冒頭）
    _ = (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * F.defFactor T ν) * F.Qproj T' := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (F.defFactor T)
          (fun j hj => F.defFactor_comm_of_ne T T (ne_of_lt hj))]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε_j)}`。前提は Step 0 の可換性）
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * (F.defFactor T ν * F.Qproj T') :=
        mat_mult_associative_tensorPow _ _ _            -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T)
          * (F.defFactor T ν * finiteMatrixProduct (r + 1) (F.defFactor T')) := by rw [Qproj_succ F T']
                                                        -- `Q̌_{ε'}` の定義（冒頭）
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T)
          * (finiteMatrixProduct (r + 1) (F.defFactor T') * F.defFactor T ν) := by
        rw [matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) (F.defFactor T ν)
          (F.defFactor T') (fun μ => F.defFactor_comm_factor_step1 hν μ)]
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`X → R_ν^{(ε_ν)}`、`A_j → R_j^{(ε'_j)}`。前提は直前の可換性）
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T)
          * ((finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T') * F.defFactor T' ν) * F.defFactor T ν) := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (F.defFactor T')
          (fun j hj => F.defFactor_comm_of_ne T' T' (ne_of_lt hj))]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（`A_j → R_j^{(ε'_j)}`。前提は Step 0 の可換性）
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T)
          * (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T') * (F.defFactor T' ν * F.defFactor T ν)) := by
        rw [mat_mult_associative_tensorPow (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T'))]
                                                        -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T)
          * (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T') * 0) := by
        rw [F.defFactor_mul_defFactor_eq_zero_step1 (fun h' => hν h'.symm)]
                                                        -- `R_μ^{(0)}R_μ^{(1)} = 0` か `R_μ^{(1)}R_μ^{(0)} = 0`（`μ → ν`）
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * 0 := by
        rw [zero_matrix_is_right_zero_tensorPow (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T'))]
                                                        -- `zero_matrix_is_right_zero_of_mat_mult`
    _ = 0 := zero_matrix_is_right_zero_tensorPow _      -- `zero_matrix_is_right_zero_of_mat_mult`

/-- **原文 (1) 前半**: `ε ≠ ε'` なら `Q̌_εQ̌_{ε'} = 0`。人手の主張は `M_col ≥ 2` で、それは `M = r + 2` の場合
`Qproj_mul_Qproj_of_ne_step1` である。人手の主張の外の `M = 0` は `T ≠ T'` が起きず、`M = 1` は `Q̌_ε = R_1^{(ε_1)}` なので
`R_ν^{(ε_ν)}R_ν^{(ε'_ν)} = 0` そのものである（下流が `M` を限らないため）。 -/
theorem Qproj_mul_Qproj_of_ne : ∀ {M : ℕ} (F : CheckFermi M) {T T' : Finset (Fin M)}, T ≠ T' →
    F.Qproj T * F.Qproj T' = 0
  | 0, _, T, T', h => absurd (Subsingleton.elim T T') h
  | 1, F, T, T', h => by
    obtain ⟨ν, hν⟩ : ∃ ν : Fin 1, ¬(ν ∈ T ↔ ν ∈ T') := by
      by_contra hc
      push Not at hc
      exact h (Finset.ext fun ν => hc ν)
    rw [Qproj_succ F T, Qproj_succ F T', finiteMatrixProduct_zero, finiteMatrixProduct_zero,
      show (0 : Fin 1) = ν from Subsingleton.elim _ _]
    exact F.defFactor_mul_defFactor_eq_zero_step1 hν
  | _ + 2, F, T, T', h => by
    obtain ⟨ν, hν⟩ : ∃ ν, ¬(ν ∈ T ↔ ν ∈ T') := by
      by_contra hc
      push Not at hc
      exact h (Finset.ext fun ν => hc ν)
    exact Qproj_mul_Qproj_of_ne_step1 F ν hν

/-- **原文 (1) 後半**: `Q̌_ε^2 = Q̌_ε`（人手の `ε = ε'` の鎖の 1〜4 行 `Q̌_ε^2 = Q̌_ε^1Q̌_ε = (Q̌_ε^0Q̌_ε)Q̌_ε = (IQ̌_ε)Q̌_ε = Q̌_εQ̌_ε` と、
続く 4 行 `Qproj_mul_self`）。 -/
theorem Qproj_sq {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)) : (F.Qproj T ^ 2 : TensorPow M) = F.Qproj T :=
  calc F.Qproj T ^ 2
      = F.Qproj T ^ 1 * F.Qproj T := (tensorPow_pow_zero_and_succ (F.Qproj T)).2 1
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 1`、`A → Q̌_ε`）
    _ = (F.Qproj T ^ 0 * F.Qproj T) * F.Qproj T := by rw [(tensorPow_pow_zero_and_succ (F.Qproj T)).2 0]
                                                        -- `def_exp` (1) の `A^{m+1} := A^m A`（`m → 0`、`A → Q̌_ε`）
    _ = (1 * F.Qproj T) * F.Qproj T := by rw [(tensorPow_pow_zero_and_succ (F.Qproj T)).1]
                                                        -- `def_exp` (1) の `A^0 := I`（`A → Q̌_ε`）
    _ = F.Qproj T * F.Qproj T := by rw [identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`（`A → Q̌_ε`）
    _ = F.Qproj T := Qproj_mul_self F T                -- 続く 4 行（`Qproj_mul_self`）

/-- **原文 `check_joint_eigenspace_decomposition` (1)**: `ε ≠ ε'` なら `Q̌_εQ̌_{ε'} = O`、`Q̌_ε^2 = Q̌_ε`。 -/
theorem Qproj_mul_Qproj {M : ℕ} (F : CheckFermi M) :
    (∀ {T T' : Finset (Fin M)}, T ≠ T' → F.Qproj T * F.Qproj T' = 0) ∧
      (∀ T : Finset (Fin M), (F.Qproj T ^ 2 : TensorPow M) = F.Qproj T) :=
  ⟨fun h => Qproj_mul_Qproj_of_ne F h, Qproj_sq F⟩

/-! ## 原文 Step 2（(2) の証明）

人手の和 `Σ_{ε∈{0,1}^𝓜̌}` は `def_sum_over_binary_words`（Lean の `binaryWordMatrixSum_tensorPow`）で、語 `ε` の成分 `ε_j` が
Lean の `ε j : Fin 2` である。語 `ε` の `Q̌_ε` は、`ε_j = 1` の添字の集合 `wordFinset ε` で添字づけた `Qproj` である。 -/

/-- 語 `ε ∈ {0,1}^{M_col}` の `ε_j = 1` の添字の集合（Lean の `Qproj` の添字への読み替え）。 -/
def wordFinset (ε : Fin M → Fin 2) : Finset (Fin M) := Finset.univ.filter fun j => ε j = 1

theorem epsVal_wordFinset (ε : Fin M → Fin 2) (j : Fin M) : epsVal (wordFinset ε) j = ε j := by
  rcases binaryWord_fin_two_eq_one_or_zero (ε j) with h | h
  · rw [epsVal_of_mem (by simp [wordFinset, h]), h]
  · rw [epsVal_of_notMem (by simp [wordFinset, h]), h]

theorem wordFinset_bijective : Function.Bijective (wordFinset (M := M)) := by
  constructor
  · intro ε δ h
    funext j
    rw [← epsVal_wordFinset ε j, ← epsVal_wordFinset δ j, h]
  · intro T
    refine ⟨epsVal T, Finset.ext fun j => ?_⟩
    by_cases hj : j ∈ T
    · simp [wordFinset, epsVal_of_mem hj, hj]
    · simp [wordFinset, epsVal_of_notMem hj, hj]

/-- 語 `ε` の `Q̌_ε` は `∏_{j} R_j^{(ε_j)}`（`Q̌_ε` の定義（冒頭）を語の添字で読んだもの）。 -/
theorem Qproj_wordFinset {r : ℕ} (F : CheckFermi (r + 1)) (ε : Fin (r + 1) → Fin 2) :
    F.Qproj (wordFinset ε) = finiteMatrixProduct r (fun j => F.rFactor j (ε j)) := by
  rw [Qproj_succ]
  congr 1; funext j
  show F.rFactor j (epsVal (wordFinset ε) j) = F.rFactor j (ε j)
  rw [epsVal_wordFinset]

/-- **原文 Step 2** の 4 行: `Σ_ε Q̌_ε = Σ_ε ∏R_μ^{(ε_μ)} = ∏(R_μ^{(1)} + R_μ^{(0)}) = ∏I = I`。 -/
theorem sum_Qproj_step2 {r : ℕ} (F : CheckFermi (r + 1)) :
    binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (wordFinset ε)) = 1 :=
  calc binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (wordFinset ε))
      = binaryWordMatrixSum_tensorPow r (fun ε => finiteMatrixProduct r (fun j => F.rFactor j (ε j))) := by
        congr 1; funext ε; exact Qproj_wordFinset F ε -- `Q̌_ε` の定義（冒頭）
    _ = finiteMatrixProduct r (fun j => F.rFactor j 1 + F.rFactor j 0) :=
        (tensorPow_expansion_of_finite_product_of_two_term_sums r (fun j e => F.rFactor j e)).symm
                                                        -- `expansion_of_finite_product_of_two_term_sums`（`A_j^{(e)} → R_j^{(e)}`）を右辺から左辺へ
    _ = finiteMatrixProduct r (fun _ => (1 : TensorPow (r + 1))) := by
        congr 1; funext j; exact F.rFactor_one_add_rFactor_zero j
                                                        -- Step 0 の和が単位行列であることを各因子へ同時に適用
    _ = 1 := tensorPow_finite_product_of_identity_matrices r
                                                        -- `finite_product_of_identity_matrices`（`r → M_col`）

/-- **原文 (2)**: `Σ_ε Q̌_ε = I`。Lean の和は `𝓜̌` の部分集合の上の `Finset.sum` で、`M = r + 1` では語の上の和
（`sum_Qproj_step2`）へ付け替える。`M = 0` は人手の主張の外で、和は `Q̌_∅ = I` の 1 項（下流が `M` を限らないため）。 -/
theorem sum_Qproj : ∀ {M : ℕ} (F : CheckFermi M), ∑ T : Finset (Fin M), F.Qproj T = 1
  | 0, F => by simp [Qproj_zero]
  | r + 1, F =>
    calc ∑ T : Finset (Fin (r + 1)), F.Qproj T
        = ∑ ε : Fin (r + 1) → Fin 2, F.Qproj (wordFinset ε) :=
          (Fintype.sum_bijective _ wordFinset_bijective _ _ (fun _ => rfl)).symm
      _ = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (wordFinset ε)) :=
          (binaryWordMatrixSum_tensorPow_eq_sum r _).symm
      _ = 1 := sum_Qproj_step2 F

/-! ## 原文 Step 3（(3) の証明） -/

/-- **原文 Step 3** の「`ň_ν` は `Q̌_ε` のどの因子 `R_μ^{(ε_μ)}` とも可換」の三つの場合
（`μ ≠ ν` の 3 行、`μ = ν`・`ε_ν = 1` の 2 行、`μ = ν`・`ε_ν = 0` の 4 行）。 -/
theorem nOp_comm_defFactor_step3 (ν μ : Fin M) (T : Finset (Fin M)) :
    F.nOp ν * F.defFactor T μ = F.defFactor T μ * F.nOp ν := by
  by_cases h : μ = ν
  · subst h
    by_cases hμ : μ ∈ T
    · calc F.nOp μ * F.defFactor T μ
          = F.nOp μ * F.nOp μ := by rw [F.defFactor_of_mem' hμ]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
        _ = F.defFactor T μ * F.nOp μ := by rw [F.defFactor_of_mem' hμ]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
    · calc F.nOp μ * F.defFactor T μ
          = F.rFactor μ 1 * F.rFactor μ 0 := by rw [rFactor_one, defFactor, epsVal_of_notMem hμ]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
        _ = 0 := F.rFactor_one_mul_rFactor_zero μ       -- Step 0 の `R_μ^{(1)}R_μ^{(0)} = 0`（`μ → ν`）
        _ = F.rFactor μ 0 * F.rFactor μ 1 := (F.rFactor_zero_mul_rFactor_one μ).symm
                                                        -- Step 0 の `R_μ^{(0)}R_μ^{(1)} = 0`（`μ → ν`）を右辺から左辺へ
        _ = F.defFactor T μ * F.nOp μ := by rw [rFactor_one, defFactor, epsVal_of_notMem hμ]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
  · calc F.nOp ν * F.defFactor T μ
        = F.rFactor ν 1 * F.defFactor T μ := by rw [rFactor_one]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
      _ = F.defFactor T μ * F.rFactor ν 1 := F.rFactor_comm_of_ne h 1 (epsVal T μ)
                                                        -- Step 0 の可換性（`e' → 1`、`e → ε_μ`）
      _ = F.defFactor T μ * F.nOp ν := by rw [rFactor_one]
                                                        -- `R_ν^{(1)}` の定義（冒頭）

/-- **原文 Step 3** の `ň_νR_ν^{(ε_ν)} = ε_νR_ν^{(ε_ν)}`（`ε_ν = 1` の 5 行、`ε_ν = 0` の 10 行）。 -/
theorem nOp_mul_defFactor_self_step3 (ν : Fin M) (T : Finset (Fin M)) :
    F.nOp ν * F.defFactor T ν = epsC T ν • F.defFactor T ν := by
  by_cases hν : ν ∈ T
  · calc F.nOp ν * F.defFactor T ν
        = F.nOp ν * F.nOp ν := by rw [F.defFactor_of_mem' hν]
                                                        -- `R_ν^{(1)}` の定義（冒頭）
      _ = F.nOp ν := F.nOp_mul_nOp_of_sq ν              -- Step 0 冒頭の `ň_μň_μ = ň_μ`（`μ → ν`）
      _ = F.rFactor ν 1 := (F.rFactor_one ν).symm       -- `R_ν^{(1)}` の定義（冒頭）
      _ = (1 : ℂ) • F.rFactor ν 1 := (one_smul_tensorPow _).symm
                                                        -- `scalar_multiple_by_one`（`A → R_ν^{(1)}`）を右辺から左辺へ
      _ = epsC T ν • F.defFactor T ν := by rw [epsC_of_mem hν, defFactor, epsVal_of_mem hν]
                                                        -- 場合の仮定 `ε_ν = 1`
  · calc F.nOp ν * F.defFactor T ν
        = F.nOp ν * (1 - F.nOp ν) := by rw [F.defFactor_of_notMem' hν]
                                                        -- `R_ν^{(0)}` の定義（冒頭）
      _ = 0 := F.nOp_mul_one_sub_nOp ν                  -- 続く 7 行（`nOp_mul_one_sub_nOp` の calc と同じ行）
      _ = (0 : ℂ) • F.rFactor ν 0 := (zero_smul_tensorPow _).symm
                                                        -- `zero_scalar_multiple_is_zero_matrix`（`A → R_ν^{(0)}`）を右辺から左辺へ
      _ = epsC T ν • F.defFactor T ν := by rw [epsC_of_notMem hν, defFactor, epsVal_of_notMem hν]
                                                        -- 場合の仮定 `ε_ν = 0`

/-- **原文 Step 3** の `ň_νQ̌_ε = ε_νQ̌_ε` の鎖（9 行、人手の `M_col ≥ 2` が Lean の `r + 2`）。 -/
theorem nOp_mul_Qproj_step3 {r : ℕ} (F : CheckFermi (r + 2)) (ν : Fin (r + 2)) (T : Finset (Fin (r + 2))) :
    F.nOp ν * F.Qproj T = epsC T ν • F.Qproj T :=
  calc F.nOp ν * F.Qproj T
      = F.nOp ν * finiteMatrixProduct (r + 1) (F.defFactor T) := by rw [Qproj_succ]
                                                        -- `Q̌_ε` の定義（冒頭）
    _ = finiteMatrixProduct (r + 1) (F.defFactor T) * F.nOp ν :=
        matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) _ _
          (fun μ => F.nOp_comm_defFactor_step3 ν μ T)
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`（`X → ň_ν`。前提は最初の三つの場合）
    _ = (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * F.defFactor T ν) * F.nOp ν := by
        rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (F.defFactor T)
          (fun j hj => F.defFactor_comm_of_ne T T (ne_of_lt hj))]
                                                        -- `moving_one_factor_of_finite_product_to_the_end`（前提は Step 0 の可換性）
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * (F.defFactor T ν * F.nOp ν) :=
        mat_mult_associative_tensorPow _ _ _            -- `mat_mult_associative`
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * (F.nOp ν * F.defFactor T ν) := by
        rw [F.nOp_comm_defFactor_step3 ν ν T]           -- 最初の三つの場合のうち `μ = ν` の二つを右辺から左辺へ
    _ = finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * (epsC T ν • F.defFactor T ν) := by
        rw [F.nOp_mul_defFactor_self_step3 ν T]         -- 直前の二つの場合
    _ = epsC T ν • (finiteMatrixProductOmitting_tensorPow r ν (F.defFactor T) * F.defFactor T ν) :=
        mul_smul_matrix_tensorPow _ _ _                 -- `scalar_multiple_factors_out_of_right_factor`
    _ = epsC T ν • finiteMatrixProduct (r + 1) (F.defFactor T) := by
        rw [← moving_one_factor_of_finite_product_to_the_end_tensorPow r ν (F.defFactor T)
          (fun j hj => F.defFactor_comm_of_ne T T (ne_of_lt hj))]
                                                        -- `moving_one_factor_of_finite_product_to_the_end` を右辺から左辺へ
    _ = epsC T ν • F.Qproj T := by rw [Qproj_succ]      -- `Q̌_ε` の定義（冒頭）

/-- **原文 Step 3** の右から掛けた側の 4 行: `Q̌_εň_ν = (∏R)ň_ν = ň_ν∏R = ň_νQ̌_ε = ε_νQ̌_ε`。 -/
theorem Qproj_mul_nOp_step3 {r : ℕ} (F : CheckFermi (r + 2)) (ν : Fin (r + 2)) (T : Finset (Fin (r + 2))) :
    F.Qproj T * F.nOp ν = epsC T ν • F.Qproj T :=
  calc F.Qproj T * F.nOp ν
      = finiteMatrixProduct (r + 1) (F.defFactor T) * F.nOp ν := by rw [Qproj_succ]
                                                        -- `Q̌_ε` の定義（冒頭）
    _ = F.nOp ν * finiteMatrixProduct (r + 1) (F.defFactor T) :=
        (matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow (r + 1) _ _
          (fun μ => F.nOp_comm_defFactor_step3 ν μ T)).symm
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product` を右辺から左辺へ
    _ = F.nOp ν * F.Qproj T := by rw [Qproj_succ]       -- `Q̌_ε` の定義（冒頭）
    _ = epsC T ν • F.Qproj T := nOp_mul_Qproj_step3 F ν T
                                                        -- 直前の鎖

/-- **原文 (3)** の左から掛けた側（係数の形）: `ň_νQ̌_ε = ε_νQ̌_ε`。人手の主張は `M_col ≥ 2` で、それは `M = r + 2` の場合
`nOp_mul_Qproj_step3` である。人手の主張の外の `M = 1` は `Q̌_ε = R_1^{(ε_1)}` なので Step 3 の 1 因子の計算そのもの、
`M = 0` は添字が無い（下流が `M` を限らないため）。 -/
theorem nOp_mul_Qproj : ∀ {M : ℕ} (F : CheckFermi M) (ν : Fin M) (T : Finset (Fin M)),
    F.nOp ν * F.Qproj T = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T
  | 0, _, ν, _ => ν.elim0
  | 1, F, ν, T => by
    rw [Qproj_succ, finiteMatrixProduct_zero, show (0 : Fin 1) = ν from Subsingleton.elim _ _]
    exact F.nOp_mul_defFactor_self_step3 ν T
  | _ + 2, F, ν, T => nOp_mul_Qproj_step3 F ν T

/-- **原文 (3)** の右から掛けた側（係数の形）: `Q̌_εň_ν = ε_νQ̌_ε`（`M` の場合分けは `nOp_mul_Qproj` と同じ）。 -/
theorem Qproj_mul_nOp : ∀ {M : ℕ} (F : CheckFermi M) (ν : Fin M) (T : Finset (Fin M)),
    F.Qproj T * F.nOp ν = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T
  | 0, _, ν, _ => ν.elim0
  | 1, F, ν, T => by
    rw [Qproj_succ, finiteMatrixProduct_zero, show (0 : Fin 1) = ν from Subsingleton.elim _ _,
      ← F.nOp_comm_defFactor_step3 ν ν T]
    exact F.nOp_mul_defFactor_self_step3 ν T
  | _ + 2, F, ν, T => Qproj_mul_nOp_step3 F ν T

/-- **原文 (3)**: `ň_νQ̌_ε = Q̌_εň_ν = ε_νQ̌_ε`（左から掛けた側と右から掛けた側）。 -/
theorem nOp_mul_Qproj_and_Qproj_mul_nOp {M : ℕ} (F : CheckFermi M) (ν : Fin M) (T : Finset (Fin M)) :
    F.nOp ν * F.Qproj T = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T ∧
      F.Qproj T * F.nOp ν = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T :=
  ⟨nOp_mul_Qproj F ν T, Qproj_mul_nOp F ν T⟩

/-- **原文 (3) の `ε_ν = 1` の場合**: `ň_νQ̌_ε = Q̌_ε`（`ε_ν = 1` は Lean の `ν ∈ T`）。 -/
theorem nOp_mul_Qproj_of_mem {ν : Fin M} {T : Finset (Fin M)} (hν : ν ∈ T) :
    F.nOp ν * F.Qproj T = F.Qproj T := by
  rw [(F.nOp_mul_Qproj_and_Qproj_mul_nOp ν T).1, if_pos hν, one_smul_tensorPow]

/-- **原文 (3) の `ε_ν = 0` の場合**: `ň_νQ̌_ε = O`（`ε_ν = 0` は Lean の `ν ∉ T`）。 -/
theorem nOp_mul_Qproj_of_notMem {ν : Fin M} {T : Finset (Fin M)} (hν : ν ∉ T) :
    F.nOp ν * F.Qproj T = 0 := by
  rw [(F.nOp_mul_Qproj_and_Qproj_mul_nOp ν T).1, if_neg hν, zero_smul_tensorPow]

/-! ## `trace_of_check_number_operator_product`（Step 4 が引く） -/

/-- **人手の準備 2** の単位行列との積の鎖（2 行）: `ψ̌_{M_col+1-μ_k} I = ψ̌_{M_col+1-μ_k} = I ψ̌_{M_col+1-μ_k}`。 -/
theorem ann_mul_identity_prep2 (ν : Fin M) : F.ann ν * 1 = 1 * F.ann ν :=
  calc F.ann ν * 1
      = F.ann ν := mul_identity_matrix_tensorPow _                  -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = 1 * F.ann ν := (identity_matrix_mul_tensorPow _).symm       -- `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ

/-- **人手の準備 2** の `e_j` ごとの鎖（各 3 行）: `μ_j ≠ μ_k` なら
`ψ̌_{M_col+1-μ_k} R_{μ_j}^{(e_j)} = R_{μ_j}^{(e_j)} ψ̌_{M_col+1-μ_k}`（人手の `μ_k` が `ν`、`μ_j` が `μ`）。 -/
theorem ann_mul_rFactor_prep2 {ν μ : Fin M} (h : ν ≠ μ) (e : Fin 2) :
    F.ann ν * F.rFactor μ e = F.rFactor μ e * F.ann ν := by
  rcases binaryWord_fin_two_eq_one_or_zero e with he | he <;> rw [he]
  · -- `e_j = 1`
    calc F.ann ν * F.rFactor μ 1
        = F.ann ν * F.nOp μ := by rw [rFactor_one]                 -- `R_{μ_j}^{(1)}` の定義（主張）
      _ = F.nOp μ * F.ann ν := (F.commute_ann_nOp h).eq            -- `check_number_operators_commute` (1) の第 2 式（`μ → μ_k`、`ν → μ_j`）
      _ = F.rFactor μ 1 * F.ann ν := by rw [rFactor_one]           -- `R_{μ_j}^{(1)}` の定義（主張）
  · -- `e_j = 0`
    calc F.ann ν * F.rFactor μ 0
        = F.ann ν * (1 - F.nOp μ) := by rw [rFactor_zero]          -- `R_{μ_j}^{(0)}` の定義（主張）
      _ = (1 - F.nOp μ) * F.ann ν :=
          mul_sub_eq_sub_mul_of_commute_tensorPow (F.ann ν) 1 (F.nOp μ)
            (F.ann_mul_identity_prep2 ν) (F.commute_ann_nOp h).eq  -- `commuting_with_difference`（`G → ψ̌_{M_col+1-μ_k}`、`X → I`、`W → ň_{μ_j}`）。前提は上の 2 つの鎖
      _ = F.rFactor μ 0 * F.ann ν := by rw [rFactor_zero]          -- `R_{μ_j}^{(0)}` の定義（主張）

/-- **人手の準備 3**（10 行）: `tr(P(I - ň_{μ_k})) = tr(P) - tr(Pň_{μ_k})`。 -/
theorem trace_mul_one_sub_nOp_prep3 (P : TensorPow M) (ν : Fin M) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν)) = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) :=
  calc tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν))
      = tensorPowTrace (card_conf_is_at_least_one M) (P * (1 + (-F.nOp ν))) := by rw [sub_eq_add_neg_tensorPow]
                                                          -- `matrix_difference_is_sum_with_negation`（`A → I`、`B → ň_{μ_k}`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P * 1 + P * (-F.nOp ν)) := by rw [mul_add_matrix_tensorPow]
                                                          -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P + P * (-F.nOp ν)) := by rw [mul_identity_matrix_tensorPow]
                                                          -- `identity_matrix_is_right_unit_of_mat_mult`（`A → P`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P + (-(P * F.nOp ν))) := by rw [mul_neg_matrix_tensorPow]
                                                          -- `negation_factors_out_of_right_factor`
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((1 : ℂ) • P + (-(P * F.nOp ν))) := by rw [one_smul_tensorPow]
                                                          -- `scalar_multiple_by_one`（`A → P`）を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((1 : ℂ) • P + (-1 : ℂ) • (P * F.nOp ν)) := by rw [← neg_eq_neg_one_smul_tensorPow]
                                                          -- `negation_is_scalar_multiple_by_minus_one`（`A → Pň_{μ_k}`）
    _ = 1 * tensorPowTrace (card_conf_is_at_least_one M) P + (-1) * tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) := tensorPow_trace_linear _ _ _ _ _
                                                          -- `trace_basic_properties` (1)（`α → 1_ℂ`、`β → -1_ℂ`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) P + (-1) * tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) := by rw [complex_numbers_form_a_field_one_mul]
                                                          -- `1_ℂ` は `ℂ` の積の単位元
    _ = tensorPowTrace (card_conf_is_at_least_one M) P + (-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν))) := by rw [neg_one_mul]
                                                          -- `multiply_by_minus_one` を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := (sub_eq_add_neg _ _).symm
                                                          -- `def_complex_difference` を右辺から左辺へ

/-- **人手の帰納段階**の `tr(Pň_{μ_k})` の鎖（8 行）: `tr(Pň_{μ_k}) = tr(P) - tr(Pň_{μ_k})`。前提 `hP` は準備 2。 -/
theorem trace_mul_nOp_chain (P : TensorPow M) (ν : Fin M) (hP : F.ann ν * P = P * F.ann ν) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) :=
  calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)
      = tensorPowTrace (card_conf_is_at_least_one M) (P * (F.cre ν * F.ann ν)) := by rw [F.nOp_def]     -- `def_check_number_operator`
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((P * F.cre ν) * F.ann ν) := by rw [mat_mult_associative_tensorPow]
                                                                  -- `mat_mult_associative` を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) (F.ann ν * (P * F.cre ν)) := tensorPow_trace_cyclic _ _ _ -- `trace_basic_properties` (2)
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((F.ann ν * P) * F.cre ν) := by rw [mat_mult_associative_tensorPow]
                                                                  -- `mat_mult_associative` を右辺から左辺へ
    _ = tensorPowTrace (card_conf_is_at_least_one M) ((P * F.ann ν) * F.cre ν) := by rw [hP]             -- 準備 2
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P * (F.ann ν * F.cre ν)) := by rw [mat_mult_associative_tensorPow]
                                                                  -- `mat_mult_associative`
    _ = tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν)) := by rw [F.ann_mul_cre]        -- `check_number_operator_idempotent` (2)（`μ → μ_k`）
    _ = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := F.trace_mul_one_sub_nOp_prep3 P ν
                                                                  -- 準備 3

/-- **人手の帰納段階**の `tr(Pň_{μ_k}) = 2_ℂ^{-1} tr(P)` の鎖（9 行）。 -/
theorem trace_mul_nOp_eq_half (P : TensorPow M) (ν : Fin M) (hP : F.ann ν * P = P * F.ann ν) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by
  have h := F.trace_mul_nOp_chain P ν hP
  calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)
      = (2 : ℂ)⁻¹ * (2 * tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := CheckFermiSetup.eq_inv_two_mul_two_mul_prep4 _
                                                                      -- 準備 4 の `w = 2_ℂ^{-1}(2_ℂ w)`
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := by rw [CheckFermiSetup.two_mul_eq_add_prep4]
                                                                      -- 準備 4 の `2_ℂ w = w + w`
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + (tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)))) := by rw [← h]
                                                                      -- 直前の鎖を 2 つ目の `tr(Pň_{μ_k})` へ
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + (tensorPowTrace (card_conf_is_at_least_one M) P + (-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν))))) := by
          rw [sub_eq_add_neg]                                         -- `def_complex_difference`
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + ((-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν))) + tensorPowTrace (card_conf_is_at_least_one M) P)) := by
          rw [complex_numbers_form_a_field_add_comm (tensorPowTrace (card_conf_is_at_least_one M) P)]          -- `complex_numbers_form_a_field` の和の可換律
    _ = (2 : ℂ)⁻¹ * ((tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) + (-(tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)))) + tensorPowTrace (card_conf_is_at_least_one M) P) := by
          rw [complex_numbers_form_a_field_add_assoc]                 -- `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = (2 : ℂ)⁻¹ * (0 + tensorPowTrace (card_conf_is_at_least_one M) P) := by rw [complex_numbers_form_a_field_add_neg]
                                                                      -- `complex_numbers_form_a_field` の加法の逆元
    _ = (2 : ℂ)⁻¹ * (tensorPowTrace (card_conf_is_at_least_one M) P + 0) := by rw [complex_numbers_form_a_field_add_comm (0 : ℂ)]
                                                                      -- `complex_numbers_form_a_field` の和の可換律
    _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by rw [complex_numbers_form_a_field_add_zero]
                                                                      -- `complex_numbers_form_a_field` の零元

/-- **人手の帰納段階**の二場合（`e_k = 1` の 2 行、`e_k = 0` の 8 行）: `tr(PR_{μ_k}^{(e_k)}) = 2_ℂ^{-1} tr(P)`。 -/
theorem trace_mul_rFactor_eq_half (P : TensorPow M) (ν : Fin M) (e : Fin 2)
    (hP : F.ann ν * P = P * F.ann ν) :
    tensorPowTrace (card_conf_is_at_least_one M) (P * F.rFactor ν e) = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by
  rcases binaryWord_fin_two_eq_one_or_zero e with he | he <;> rw [he]
  · calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.rFactor ν 1)
        = tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν) := by rw [rFactor_one]                   -- `R_{μ_k}^{(1)}` の定義（主張）
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := F.trace_mul_nOp_eq_half P ν hP         -- 直前の鎖
  · calc tensorPowTrace (card_conf_is_at_least_one M) (P * F.rFactor ν 0)
        = tensorPowTrace (card_conf_is_at_least_one M) (P * (1 - F.nOp ν)) := by rw [rFactor_zero]            -- `R_{μ_k}^{(0)}` の定義（主張）
      _ = tensorPowTrace (card_conf_is_at_least_one M) P - (tensorPowTrace (card_conf_is_at_least_one M) (P * F.nOp ν)) := F.trace_mul_one_sub_nOp_prep3 P ν
                                                                       -- 準備 3
      _ = tensorPowTrace (card_conf_is_at_least_one M) P - (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by rw [F.trace_mul_nOp_eq_half P ν hP]
                                                                       -- 直前の鎖
      _ = ((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P) - (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := by
          rw [← CheckFermiSetup.eq_inv_two_mul_add_inv_two_mul_prep4 (tensorPowTrace (card_conf_is_at_least_one M) P)]
                                                                       -- 準備 4 の `w = 2_ℂ^{-1} w + 2_ℂ^{-1} w` を 1 つ目の `tr(P)` へ
      _ = ((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P) + (-((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P)) := sub_eq_add_neg _ _
                                                                       -- `def_complex_difference`
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + ((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + (-((2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P))) :=
          complex_numbers_form_a_field_add_assoc _ _ _                 -- `complex_numbers_form_a_field` の和の結合律
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P + 0 := by rw [complex_numbers_form_a_field_add_neg]
                                                                       -- `complex_numbers_form_a_field` の加法の逆元
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) P := complex_numbers_form_a_field_add_zero _
                                                                       -- `complex_numbers_form_a_field` の零元

/-- **`trace_of_check_number_operator_product`**（`k ≥ 1`。人手の帰納法と 1 対 1）:
相異なる `μ_1, …, μ_k ∈ 𝓜̌` と `e_1, …, e_k ∈ {0,1}` について `tr(∏_{j=1}^{k} R_{μ_j}^{(e_j)}) = 2^{M_col-k}`。
人手の `k` が Lean の `r + 1`、「相異なる」が `μ` の単射性である。`r = 0`（人手の `k = 1`、`P := I`）と `r + 1`（人手の `k ≥ 2`、
`P := ∏_{j=1}^{k-1}`）の 2 つの節が帰納段階の 2 つの場合で、`k = 1` の帰納法の仮定は基底段階 `trace_identity_base_case` である。 -/
theorem trace_rFactor_prod :
    ∀ (r : ℕ) (μ : Fin (r + 1) → Fin M), Function.Injective μ → ∀ e : Fin (r + 1) → Fin 2,
      tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.rFactor (μ j) (e j))) = (2 : ℂ) ^ (M - (r + 1))
  | 0, μ, hμ, e => by
    have hle : 0 + 1 ≤ M := by
      simpa using Fintype.card_le_of_injective μ hμ              -- `k ≤ M_col`
    have hP : F.ann (μ 0) * 1 = 1 * F.ann (μ 0) :=
      F.ann_mul_identity_prep2 (μ 0)                           -- 準備 2（`k = 1`、`P := I`）
    calc tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct 0 (fun j => F.rFactor (μ j) (e j)))
        = tensorPowTrace (card_conf_is_at_least_one M) (F.rFactor (μ 0) (e 0)) := by rw [finiteMatrixProduct_zero]
                                                                -- 準備 1: `def_finite_product_of_matrices`
      _ = tensorPowTrace (card_conf_is_at_least_one M) (1 * F.rFactor (μ 0) (e 0)) := by rw [identity_matrix_mul_tensorPow]
                                                                -- 準備 1: `identity_matrix_is_left_unit_of_mat_mult` を右辺から左辺へ
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M) := F.trace_mul_rFactor_eq_half 1 (μ 0) (e 0) hP
                                                                -- 直前の二場合
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ (M - 0) := by rw [CheckFermiSetup.trace_identity_base_case]
                                                                -- 帰納法の仮定（`k = 0`）
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ ((M - (0 + 1)) + 1) := by
          rw [show M - 0 = (M - (0 + 1)) + 1 by omega]         -- `M_col - (k - 1) = (M_col - k) + 1`
      _ = (2 : ℂ)⁻¹ * ((2 : ℂ) ^ (M - (0 + 1)) * 2) := by
          rw [(complex_pow_zero_and_succ _).2]                 -- `def_power_of_complex_number`（`m → M_col - k`）
      _ = (2 : ℂ)⁻¹ * (2 * (2 : ℂ) ^ (M - (0 + 1))) := by
          rw [complex_numbers_form_a_field_mul_comm ((2 : ℂ) ^ (M - (0 + 1)))]
                                                                -- `complex_numbers_form_a_field` の積の可換律
      _ = ((2 : ℂ)⁻¹ * 2) * (2 : ℂ) ^ (M - (0 + 1)) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                                                -- `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
      _ = 1 * (2 : ℂ) ^ (M - (0 + 1)) := by rw [CheckFermiSetup.inv_two_mul_two_prep4]
                                                                -- 準備 4 の `2_ℂ^{-1} 2_ℂ = 1_ℂ`
      _ = (2 : ℂ) ^ (M - (0 + 1)) := complex_numbers_form_a_field_one_mul _
                                                                -- `complex_numbers_form_a_field` の積の単位元
  | r + 1, μ, hμ, e => by
    have hle : r + 1 + 1 ≤ M := by
      simpa using Fintype.card_le_of_injective μ hμ              -- `k ≤ M_col`
    have hIH := trace_rFactor_prod r (fun j => μ (Fin.castSucc j))
      (hμ.comp (Fin.castSucc_injective _)) (fun j => e (Fin.castSucc j))
                                                                -- 帰納法の仮定（`k → k - 1`）
    have hP : F.ann (μ (Fin.last (r + 1)))
          * finiteMatrixProduct r (fun j => F.rFactor (μ (Fin.castSucc j)) (e (Fin.castSucc j)))
        = finiteMatrixProduct r (fun j => F.rFactor (μ (Fin.castSucc j)) (e (Fin.castSucc j)))
          * F.ann (μ (Fin.last (r + 1))) :=
      matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r _ _ (fun j =>
        F.ann_mul_rFactor_prep2 (fun h => (Fin.castSucc_lt_last j).ne' (hμ h)) _)
                                                                -- 準備 2: `matrix_commuting_with_each_factor_commutes_with_finite_product`（`r → k - 1`）
    calc tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct (r + 1) (fun j => F.rFactor (μ j) (e j)))
        = tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.rFactor (μ (Fin.castSucc j)) (e (Fin.castSucc j)))
            * F.rFactor (μ (Fin.last (r + 1))) (e (Fin.last (r + 1)))) := by rw [finiteMatrixProduct_succ]
                                                                -- 準備 1: `def_finite_product_of_matrices`（`r → k - 1`）
      _ = (2 : ℂ)⁻¹ * tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r
            (fun j => F.rFactor (μ (Fin.castSucc j)) (e (Fin.castSucc j)))) :=
          F.trace_mul_rFactor_eq_half _ _ _ hP                  -- 直前の二場合
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ (M - (r + 1)) := by rw [hIH]   -- 帰納法の仮定
      _ = (2 : ℂ)⁻¹ * (2 : ℂ) ^ ((M - (r + 1 + 1)) + 1) := by
          rw [show M - (r + 1) = (M - (r + 1 + 1)) + 1 by omega] -- `M_col - (k - 1) = (M_col - k) + 1`
      _ = (2 : ℂ)⁻¹ * ((2 : ℂ) ^ (M - (r + 1 + 1)) * 2) := by
          rw [(complex_pow_zero_and_succ _).2]                 -- `def_power_of_complex_number`（`m → M_col - k`）
      _ = (2 : ℂ)⁻¹ * (2 * (2 : ℂ) ^ (M - (r + 1 + 1))) := by
          rw [complex_numbers_form_a_field_mul_comm ((2 : ℂ) ^ (M - (r + 1 + 1)))]
                                                                -- `complex_numbers_form_a_field` の積の可換律
      _ = ((2 : ℂ)⁻¹ * 2) * (2 : ℂ) ^ (M - (r + 1 + 1)) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                                                -- `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
      _ = 1 * (2 : ℂ) ^ (M - (r + 1 + 1)) := by rw [CheckFermiSetup.inv_two_mul_two_prep4]
                                                                -- 準備 4 の `2_ℂ^{-1} 2_ℂ = 1_ℂ`
      _ = (2 : ℂ) ^ (M - (r + 1 + 1)) := complex_numbers_form_a_field_one_mul _
                                                                -- `complex_numbers_form_a_field` の積の単位元

/-! ## 原文 Step 4（(4) の証明のうち `tr(Q̌_ε) = 1`） -/

/-- **原文 Step 4** の 3 行（人手の `M_col` が Lean の `r + 1`）: `tr(Q̌_ε) = 2^{M_col-M_col} = 2^0 = 1`
（`trace_of_check_number_operator_product` を `k = M_col`、`μ_j = j`、`e_j = ε_j` で適用）。 -/
theorem trace_Qproj_step4 {r : ℕ} (F : CheckFermi (r + 1)) (T : Finset (Fin (r + 1))) : tensorPowTrace (card_conf_is_at_least_one (r + 1)) (F.Qproj T) = 1 :=
  calc tensorPowTrace (card_conf_is_at_least_one (r + 1)) (F.Qproj T)
      = tensorPowTrace (card_conf_is_at_least_one (r + 1)) (finiteMatrixProduct r (fun j => F.rFactor (id j) (epsVal T j))) := by rw [Qproj_succ]; rfl
                                                        -- `Q̌_ε` の定義（冒頭）
    _ = (2 : ℂ) ^ ((r + 1) - (r + 1)) := F.trace_rFactor_prod r id Function.injective_id (epsVal T)
                                                        -- `trace_of_check_number_operator_product`（上の適用）
    _ = (2 : ℂ) ^ 0 := by rw [Nat.sub_self]             -- `M_col - M_col = 0`
    _ = 1 := (complex_pow_zero_and_succ 2).1            -- `def_power_of_complex_number` の `z^0 := 1_ℂ`（`z → 2`）

/-- **原文 (4) 前半**: `tr(Q̌_ε) = 1`。`M = r + 1` は `trace_Qproj_step4`。人手の主張の外の `M = 0` は `Q̌ = I` で、
`𝓘_0` の元が 1 個なので `tr(I) = 1`（下流が `M` を限らないため）。 -/
theorem trace_Qproj : ∀ {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)), tensorPowTrace (card_conf_is_at_least_one M) (F.Qproj T) = 1
  | 0, F, T => by
    rw [Qproj_zero]
    show (1 : TensorPow 0).trace = 1                     -- `tensorPowTrace` を開く（`def_trace`）
    rw [Matrix.trace_one]
    simp [Conf]
  | _ + 1, F, T => trace_Qproj_step4 F T

theorem Qproj_ne_zero (T : Finset (Fin M)) : F.Qproj T ≠ 0 := by
  intro h
  have : (F.Qproj T).trace = 1 := F.trace_Qproj T       -- `tensorPowTrace` を開く（`def_trace`）
  rw [h, Matrix.trace_zero] at this
  exact one_ne_zero this.symm

/-! ## `ε` との交換（原文 `epsilon_anticommutes_with_check_Z_Y` (3)(4)） -/

theorem epsilon_anticomm_cre (i : Fin M) :
    epsilon M * F.cre i = -(F.cre i * epsilon M) :=
  epsilon_anticomm_of_isCheckMode (F.hcre i)

theorem epsilon_anticomm_ann (i : Fin M) :
    epsilon M * F.ann i = -(F.ann i * epsilon M) :=
  epsilon_anticomm_of_isCheckMode (F.hann i)

/-- **原文 (4) 前半**: `ε ň_μ = ň_μ ε`。人手の 3 行の鎖と同じ calc である。
人手の前置き「`def_check_index_set` (2) より `M_col+1−μ ∈ 𝓜̌` なので、(3) は `εψ̌_μ^† = −(ψ̌_μ^†ε)` と
`εψ̌_{M_col+1−μ} = −(ψ̌_{M_col+1−μ}ε)` を与える」は、Lean では `ann i`（人手の `ψ̌_{M_col+1−μ}`）が `Ž, Y̌` の 1 次結合
（場 `hann`）であることから (3) を使う `epsilon_anticomm_cre`・`epsilon_anticomm_ann` である。 -/
theorem commute_epsilon_nOp (i : Fin M) : Commute (epsilon M) (F.nOp i) := by
  show epsilon M * F.nOp i = F.nOp i * epsilon M
  calc epsilon M * F.nOp i
      = epsilon M * (F.cre i * F.ann i) := rfl          -- `def_check_number_operator`
    _ = (F.cre i * F.ann i) * epsilon M :=
        mul_comm_of_anticomm_pair_tensorPow _ _ _ (F.epsilon_anticomm_cre i) (F.epsilon_anticomm_ann i)
                                                        -- `product_of_anticommuting_matrices_commutes`
                                                        -- （`G → ε`、`X → ψ̌_μ^†`、`Y → ψ̌_{M_col+1−μ}`。仮定は上の (3) の 2 式）
    _ = F.nOp i * epsilon M := rfl                      -- `def_check_number_operator`

/-- **原文 (4)** の `εI = Iε` の 2 行。 -/
theorem epsilon_mul_identity_eq_identity_mul_epsilon (M : ℕ) : epsilon M * 1 = 1 * epsilon M :=
  calc epsilon M * 1
      = epsilon M := mul_identity_matrix_tensorPow _    -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = 1 * epsilon M := (identity_matrix_mul_tensorPow _).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`

/-- **原文 (4)** の `εR_ν^{(ε(ν))} = R_ν^{(ε(ν))}ε`。前置きの 1 式 `ε(I − ň_ν) = (I − ň_ν)ε`（`have` の `h1`）と、
`ε(ν) = 1`（Lean の `ν ∈ T`）の場合の 5 行・`ε(ν) = 0`（`ν ∉ T`）の場合の 5 行の鎖である。 -/
theorem commute_epsilon_defFactor (T : Finset (Fin M)) (ν : Fin M) :
    epsilon M * F.defFactor T ν = F.defFactor T ν * epsilon M := by
  have hn : epsilon M * F.nOp ν = F.nOp ν * epsilon M := F.commute_epsilon_nOp ν
                                                        -- 上の `εň_ν = ň_νε`（`μ → ν`）
  have h1 : epsilon M * (1 - F.nOp ν) = (1 - F.nOp ν) * epsilon M :=
    mul_sub_eq_sub_mul_of_commute_tensorPow _ _ _ (epsilon_mul_identity_eq_identity_mul_epsilon M) hn
                                                        -- `commuting_with_difference`
                                                        -- （`G → ε`、`X → I`、`W → ň_ν`。仮定は `εI = Iε` と `εň_ν = ň_νε`）
  by_cases hν : ν ∈ T
  · calc epsilon M * F.defFactor T ν
        = epsilon M * F.rFactor ν 1 := by rw [defFactor, epsVal_of_mem hν]
                                                        -- `ε(ν) = 1`
      _ = epsilon M * F.nOp ν := by rw [rFactor_one]    -- `def_check_R_factor` の `R_ν^{(1)} := ň_ν`
      _ = F.nOp ν * epsilon M := hn                     -- 上の `εň_μ = ň_με`（`μ → ν`）
      _ = F.rFactor ν 1 * epsilon M := by rw [rFactor_one]
                                                        -- `def_check_R_factor` を右辺から左辺へ
      _ = F.defFactor T ν * epsilon M := by rw [defFactor, epsVal_of_mem hν]
                                                        -- `ε(ν) = 1`
  · calc epsilon M * F.defFactor T ν
        = epsilon M * F.rFactor ν 0 := by rw [defFactor, epsVal_of_notMem hν]
                                                        -- `ε(ν) = 0`
      _ = epsilon M * (1 - F.nOp ν) := by rw [rFactor_zero]
                                                        -- `def_check_R_factor` の `R_ν^{(0)} := I − ň_ν`
      _ = (1 - F.nOp ν) * epsilon M := h1               -- 上の `ε(I − ň_ν) = (I − ň_ν)ε`
      _ = F.rFactor ν 0 * epsilon M := by rw [rFactor_zero]
                                                        -- `def_check_R_factor` を右辺から左辺へ
      _ = F.defFactor T ν * epsilon M := by rw [defFactor, epsVal_of_notMem hν]
                                                        -- `ε(ν) = 0`

/-- **原文 (4) 後半**の `Q̌_ε` の鎖（人手の `M_col` が Lean の `r + 1`）。 -/
theorem commute_epsilon_Qproj_succ {r : ℕ} (F : CheckFermi (r + 1)) (T : Finset (Fin (r + 1))) :
    epsilon (r + 1) * F.Qproj T = F.Qproj T * epsilon (r + 1) :=
  calc epsilon (r + 1) * F.Qproj T
      = epsilon (r + 1) * finiteMatrixProduct r (fun ν => F.defFactor T ν) := by rw [Qproj_succ]
                                                        -- `Q̌_ε` の定義（冒頭）
    _ = finiteMatrixProduct r (fun ν => F.defFactor T ν) * epsilon (r + 1) :=
        matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r _ _
          fun ν => F.commute_epsilon_defFactor T ν
                                                        -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
                                                        -- （`n → 2^{M_col}`、`r → M_col`、`X → ε`、`A_j → R_j^{(ε(j))}`）
    _ = F.Qproj T * epsilon (r + 1) := by rw [Qproj_succ] -- `Q̌_ε` の定義（冒頭）を右辺から左辺へ

/-- **原文 (4) 後半**: `ε Q̌_ε = Q̌_ε ε`。人手の主張は `M_col ≥ 2` で、それは `M = r + 1` の場合
`commute_epsilon_Qproj_succ`（人手の鎖）である。`M = 0` は人手の主張の外で、`Q̌ = I` なので `εI = Iε`（下流が `M` を限らないため）。 -/
theorem commute_epsilon_Qproj : ∀ {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)),
    Commute (epsilon M) (F.Qproj T)
  | 0, F, T => by
    show epsilon 0 * F.Qproj T = F.Qproj T * epsilon 0
    rw [Qproj_zero]; exact epsilon_mul_identity_eq_identity_mul_epsilon 0
  | _ + 1, F, T => commute_epsilon_Qproj_succ F T

/-! ## エルミート性（原文 `check_number_operator_is_hermitian` (4)）の部品

`ψ̌^* = ψ̌^†` を使う `ann_conjTranspose`・`nOp_conjTranspose`・`defFactor_conjTranspose`・`Qproj_conjTranspose` は、
`check_number_operator_is_hermitian` (3) の具体版 `CheckFermi.hstar` と同じファイル
`ThermodynamicLimit/ColumnLimitAndClosedForm/ClaimCheckFermiFromDiagonalizationAndExponentialForm.lean` にある。 -/

/-- 各因子がエルミートで互いに可換なら、有限積もエルミート（`(XW)^* = W^*X^*` と `matrix_commuting_with_each_factor_commutes_with_finite_product`）。 -/
theorem finiteMatrixProduct_conjTranspose :
    ∀ (r : ℕ) (A : Fin (r + 1) → TensorPow M),
      (∀ j, (A j)ᴴ = A j) → (∀ i j, A i * A j = A j * A i) →
      (finiteMatrixProduct r A)ᴴ = finiteMatrixProduct r A
  | 0, A, hA, _ => by rw [finiteMatrixProduct_zero, hA]
  | r + 1, A, hA, hc => by
    rw [finiteMatrixProduct_succ, Matrix.conjTranspose_mul, hA,
      finiteMatrixProduct_conjTranspose r _ (fun j => hA _) (fun i j => hc _ _)]
    exact matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r _ _ (fun j => hc _ _)

/-- 原文 (4) 後半の 4 行目の因子の可換性: `R_ν^{(ε_ν)}R_μ^{(ε_μ)} = R_μ^{(ε_μ)}R_ν^{(ε_ν)}`。
`check_number_operators_commute` (2) の `ň_νň_μ = ň_μň_ν` と、分配律による `(I − ň_ν)ň_μ = ň_μ(I − ň_ν)` などから出す。 -/
theorem defFactor_comm_of_commute_nOp (T : Finset (Fin M)) (μ ν : Fin M) :
    F.defFactor T ν * F.defFactor T μ = F.defFactor T μ * F.defFactor T ν := by
  by_cases hνμ : ν = μ
  · rw [hνμ]
  have hc : Commute (F.nOp ν) (F.nOp μ) := F.nOp_mul_nOp_of_ne hνμ
                                      -- `check_number_operators_commute` (2)
  have hfac : ∀ κ : Fin M, F.defFactor T κ = F.nOp κ ∨ F.defFactor T κ = 1 - F.nOp κ := fun κ => by
    by_cases h : κ ∈ T
    · exact Or.inl (F.defFactor_of_mem' h)
    · exact Or.inr (F.defFactor_of_notMem' h)
  rcases hfac ν with hν | hν <;> rcases hfac μ with hμ | hμ <;> rw [hν, hμ]
  · exact hc.eq
  · exact ((Commute.one_right _).sub_right hc).eq
                                      -- 分配律: `ň_ν(I − ň_μ) = ň_ν − ň_νň_μ = ň_ν − ň_μň_ν = (I − ň_μ)ň_ν`
  · exact ((Commute.one_left _).sub_left hc).eq
                                      -- 分配律: `(I − ň_ν)ň_μ = ň_μ − ň_νň_μ = ň_μ − ň_μň_ν = ň_μ(I − ň_ν)`
  · exact ((Commute.one_right _).sub_right ((Commute.one_left _).sub_left hc)).eq
                                      -- 分配律を二度

end CheckFermi

end Ising2D
