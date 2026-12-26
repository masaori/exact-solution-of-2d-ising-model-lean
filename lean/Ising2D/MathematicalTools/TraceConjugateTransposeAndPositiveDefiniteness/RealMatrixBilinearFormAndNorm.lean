/-
# 実行列 `W` の上の議論の共通の道具（人手の章「N→∞ の極限と最大固有値 c(M)」「M→∞ の極限と閉形式」と 011 の章で使う）

正本: `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`、`structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts` と `structured-latex/content/011_max_eigenvalue.ts`

この章は実行列 `W ∈ Mat(2^M, ℝ)` と実ベクトル空間 `ℝ^{2^M}` の上での議論なので、
`TensorPow M = Matrix (Conf M) (Conf M) ℂ` ではなく実行列
`Matrix n n ℝ`（`n` は有限添字型。Ising の場合は `n = Conf M`、`Fintype.card n = 2^M`）
を土台にする。

ここでは以下を用意する。

* `Ising2D.realBilinearValue` — 人手 `def_real_bilinear_value` の `x^⊤Py` の具体版。本文の定義の前提 `n ∈ ℤ_{≥1}` を、
  添字の型の元の個数が 1 以上であることの証明として引数に取る。値は mathlib の `x ⬝ᵥ P *ᵥ y` である
* `Ising2D.dotProduct_mulVec_eq_real_bilinear_value`・`Ising2D.realBilinearValue_apply` — Lean の `x ⬝ᵥ P *ᵥ y`・`realBilinearValue` を
  人手 `def_real_bilinear_value` の和の形へ開く
* `Ising2D.vecNormSq` / `Ising2D.vecNorm` — `‖x‖²` と `‖x‖`
  （`n → ℝ` に mathlib が入れている既定のノルムは sup ノルムなので、
  ユークリッドノルムは自前で定義する）

必要十分版（`Ising2D/NecSuf/RayleighMoments.lean`）の `IsPsdPair` / `IsPdPair` を実対称（半）正定値行列から作る橋渡し
（`matBilin`・`isPsdPair_of_matrix`・`isPdPair_of_matrix`）は導出のファイル `RealMatrixBilinearFormAndNormFromNecSuf.lean` に置く。
本ファイルは必要十分版を取り込まない。

## 他章への依存について

この章の `W` は章 010 の `V_1`, `V_2` から作られるが、章 010 の Lean 形式化は
本タスクの担当外なので、**`W` の作り方によらない部分（旧 `Part011` の主要な不等式）は
`W : Matrix n n ℝ` とその対称性・正定値性だけを仮定して述べる**。
`W = V_1^{1/2} V_2 V_1^{1/2}` という具体形は
`Ising2D/PartitionFunction/ProjectionAndJordanWigner/DefinitionSymmetrizedTransferMatrix.lean` で扱う。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimProductOfRealPowersIsPowerOfProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealOneIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealAbsoluteValueAndOfRealSum
import Mathlib.LinearAlgebra.Matrix.Symmetric
import Mathlib.LinearAlgebra.Matrix.ToLin
import Mathlib.LinearAlgebra.Matrix.Trace
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Analysis.SpecialFunctions.Sqrt
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n]

omit [DecidableEq n] in
/-- 人手 `def_real_bilinear_value` の行: Lean の `x ⬝ᵥ P *ᵥ y`（`Σ_k x_k (Σ_l P_kl y_l)`）を、人手の `Σ_kΣ_l (x_kP_kl)y_l` へ開く。
mathlib の `⬝ᵥ`・`*ᵥ` の定義を開き（`dotProduct`・`mulVec`）、`x_k` を内側の和へ入れ（`finite_sum_of_real_scalar_multiples`）、積の括弧を付け替える（`mul_assoc`）。 -/
theorem dotProduct_mulVec_eq_real_bilinear_value (x y : n → ℝ) (P : Matrix n n ℝ) :
    x ⬝ᵥ P *ᵥ y = ∑ k, ∑ l, x k * P k l * y l :=
  calc x ⬝ᵥ P *ᵥ y
      = ∑ k, x k * ∑ l, P k l * y l := rfl                                    -- `⬝ᵥ`・`*ᵥ` の定義を開く
    _ = ∑ k, ∑ l, x k * (P k l * y l) :=                                      -- `x_k` を内側の和へ入れる
        Finset.sum_congr rfl fun k _ => (finite_sum_of_real_scalar_multiples_fintype (x k) fun l => P k l * y l).symm
    _ = ∑ k, ∑ l, x k * P k l * y l := by simp only [mul_assoc]                -- 積の括弧を付け替える

/-- **`def_real_bilinear_value`**（添字が一般の有限型 `n` の場合。本文の前提 `n ∈ ℤ_{≥1}` は、添字の型の元の個数が 1 以上であることの
証明 `_hd` を引数に取って持つ）: 実数の双線型値 `x^⊤Py` である。値は Lean の `x ⬝ᵥ P *ᵥ y` で、本文の右辺 `Σ_kΣ_l (x_kP_kl)y_l` に
等しいことは `realBilinearValue_apply` が述べる。添字が `2^M` 個の行配位 `Conf M` のときは、`_hd` を
`card_conf_is_at_least_one`（`power_of_two_in_integers_is_at_least_one`）で満たし、成分を番号へ移した形は
`realMatrix_conf_bilinear_value_eq_def_real_bilinear_value`（`DefinitionRealMatrixOperationsOverMultiIndices.lean`）が述べる。 -/
def realBilinearValue {n : Type*} [Fintype n] (_hd : 1 ≤ Fintype.card n) (x : n → ℝ)
    (P : Matrix n n ℝ) (y : n → ℝ) : ℝ :=
  x ⬝ᵥ P *ᵥ y

omit [DecidableEq n] in
/-- 人手 `def_real_bilinear_value` の行（前提つきの定義を開く）: `realBilinearValue hd x P y = Σ_kΣ_l (x_kP_kl)y_l`。
`realBilinearValue` の定義を開いて `dotProduct_mulVec_eq_real_bilinear_value` を当てる。 -/
theorem realBilinearValue_apply (hd : 1 ≤ Fintype.card n) (x y : n → ℝ) (P : Matrix n n ℝ) :
    realBilinearValue hd x P y = ∑ k, ∑ l, x k * P k l * y l :=
  dotProduct_mulVec_eq_real_bilinear_value x y P

/-! ## ユークリッドノルム -/

/-- `‖x‖² = xᵀx`。 -/
def vecNormSq (x : n → ℝ) : ℝ := x ⬝ᵥ x

/-- `‖x‖ = √(xᵀx)`。 -/
noncomputable def vecNorm (x : n → ℝ) : ℝ := Real.sqrt (vecNormSq x)

theorem vecNormSq_eq_sum (x : n → ℝ) : vecNormSq x = ∑ i, x i ^ 2 := by
  simp only [vecNormSq, dotProduct, square_of_real_number_is_product]

/-- Lean の `vecNorm x = √(x ⬝ᵥ x)` を、人手の `def_matrix_norm`（`K = ℝ`）の `‖w‖ = √(Σ_i|w_i|^2)` の形に書く（Lean だけの読み替え）。
人手の鎖では `def_matrix_norm` を引く 1 行に当たる。各段は Lean の定義を 1 つ開くか、1 つの主張を全ての項へ同時に当てる。 -/
theorem vecNorm_eq_sqrt_sum_abs_sq (x : n → ℝ) : vecNorm x = Real.sqrt (∑ i, |x i| ^ 2) :=
  calc vecNorm x
      = Real.sqrt (vecNormSq x) := rfl                -- Lean の `vecNorm` の定義
    _ = Real.sqrt (x ⬝ᵥ x) := rfl                     -- Lean の `vecNormSq` の定義
    _ = Real.sqrt (∑ i, x i * x i) := rfl             -- Lean の `dotProduct` の定義
    _ = Real.sqrt (∑ i, x i ^ 2) :=
        congrArg Real.sqrt (Finset.sum_congr rfl fun i _ => (square_of_real_number_is_product (x i)).symm)
                                                      -- `square_of_real_number_is_product`（`r → x_i`）を右辺から左辺へ、全ての項へ同時に
    _ = Real.sqrt (∑ i, |x i| ^ 2) :=
        congrArg Real.sqrt (Finset.sum_congr rfl fun i _ => (square_of_real_absolute_value (x i)).symm)
                                                      -- `square_of_real_absolute_value`（`q → x_i`）を右辺から左辺へ、全ての項へ同時に

theorem vecNormSq_nonneg (x : n → ℝ) : 0 ≤ vecNormSq x := by
  rw [vecNormSq_eq_sum]
  exact Finset.sum_nonneg fun i _ => sq_nonneg _

theorem vecNormSq_smul (c : ℝ) (x : n → ℝ) :
    vecNormSq (c • x) = c ^ 2 * vecNormSq x := by
  rw [vecNormSq_eq_sum, vecNormSq_eq_sum, ← finite_sum_of_real_scalar_multiples_fintype]
  exact Finset.sum_congr rfl fun i _ => (product_of_real_powers_is_power_of_product 2 c (x i)).symm

theorem vecNorm_nonneg (x : n → ℝ) : 0 ≤ vecNorm x :=
  (real_sqrt_nonneg_and_sq _ (vecNormSq_nonneg x)).1   -- `definition_of_sqrt_r_positive` の `y ≥ 0`

theorem vecNorm_sq (x : n → ℝ) : vecNorm x ^ 2 = vecNormSq x :=
  (real_sqrt_nonneg_and_sq _ (vecNormSq_nonneg x)).2   -- `definition_of_sqrt_r_positive` の `y^2 = x`

/-- `‖x‖^2 = 1` から `‖x‖ = √1 = 1`。人手の行ではない（`vecNormSq` で単位ベクトルを作る Lean の証明が、
人手の `𝓡`・`𝓡_+` の条件 `‖x‖ = 1`（`rayleighSet`・`evenSectorSet`）へ渡すための読み替え）。 -/
theorem vecNorm_eq_one_of_vecNormSq_eq_one {x : n → ℝ} (h : vecNormSq x = 1) : vecNorm x = 1 := by
  rw [vecNorm, h, sqrt_of_real_one_is_one]

/-- `‖x‖ = 1` から `‖x‖^2 = vecNormSq x = 1`。人手の行ではない（`vecNorm_eq_one_of_vecNormSq_eq_one` の逆向き）。 -/
theorem vecNormSq_eq_one_of_vecNorm_eq_one {x : n → ℝ} (h : vecNorm x = 1) : vecNormSq x = 1 := by
  rw [← vecNorm_sq, h, power_of_real_one_is_one]

end Ising2D
