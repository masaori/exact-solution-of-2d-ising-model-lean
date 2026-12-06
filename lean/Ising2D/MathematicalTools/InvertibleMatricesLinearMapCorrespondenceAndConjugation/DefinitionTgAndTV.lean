/-
# 共役作用 `T_g` と `T_{(V)}`、行ベクトル記法、行列 `B_1(θ)`, `B_2`

対応する人手証明:

* `structured-latex/content/008_TV1_hatZ_hatY_part1.ts`（本文の正本）
  * `TV1_hatZ_hatY_011_definition_T_g`（ラベル `def_T_g`）
    — `g ∈ (Mat(2^M,ℂ))^×` に対し `T_g : h ↦ g h g⁻¹`（`TConj`・`TConj_apply`）
  * `TV1_hatZ_hatY_015_claim_linearity_of_T`（ラベル `linearity_of_T`）
    — `T` の ℂ-線型性。本文の 6 行の鎖と 1 対 1 の具体版は `ClaimTActionsOnCheck.lean` の `linearity_of_T_on_check`
  * `TV1_hatZ_hatY_017_definition_A_theta`（ラベル `def_A_theta`）— `A(θ)`。
    章立ての組み直しで `structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` へ移った
* 参照用ノート `structured-latex/notes/integer_momentum_route_not_adopted.ts`（整数運動量の経路。本文から退避した）
  * `TV1_hatZ_hatY_016_definition_T_V`（ラベル `def_T_V`）
    — `T_{(V)}(X) := T_{(V_1^{(±)})^{1/2}}(T_{V_2}(T_{(V_1^{(±)})^{1/2}}(X)))`
  * `TV1_hatZ_hatY_018_claim_T_V_action`（ラベル `T_V_hatZ_hatY`）
    — その証明の行列の計算 `B_1(θ) B_2 B_1(θ) = A(θ)`（`B1_mul_B2_mul_B1_eq_AMat`）と
      `hat(Z)^{(-)}, hat(Y)` への作用の主張は `RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatY.lean` にある
  * `TV1_hatZ_hatY_012_claim_TV1_TV2_actions`（ラベル `ホロノミック量子場_p142下段_1`）
    — `T_{(V_1^{(±)})^{1/2}}`, `T_{V_2}` の `hat(Z)^{(-)}, hat(Y)` への作用（行列 `B_1(θ)`, `B_2`）。
      行列 `B1mat`・`B2mat` の定義だけを本ファイルに置く

## 形式化の方針

* `T_g` は本文 `def_T_g` どおり、行列の積で定めた写像 `TConj g : A → A`（`h ↦ g h g⁻¹`）とする。
  線型写像・代数の自己同型という mathlib の一般論の構造は持たせない。ℂ-線型性は本文 `linearity_of_T` の
  具体版 `linearity_of_T_on_check` が人手の鎖どおりに示し、それを述語 `PreservesLinComb`
  （`T(aX + bW) = a T(X) + b T(W)`）の形で使う。`T_{(V)}` も同じく写像 `TV g1 g2 : A → A` とする。
* 原文の行ベクトル記法 `(T z, T y) = (z, y) B` を述語 `ActsBy T z y B` として定義する。
  合成則 `ActsBy.comp` と固有ベクトルの移送 `ActsBy.eigen` は整数運動量の経路だけが使うので、
  `RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatY.lean`・`RoutesNotAdopted/IntegerMomentum/DefinitionFermiPsi.lean` に置く。
* 行ベクトルと `2×2` 行列の積 `(z, y) G` を `rowMul`、行ベクトルへの作用 `(T z, T y)` を `rowApply` とする
  （`calc_of_TxT_check_Z_Y` の定め方。`ActsBy T z y B` は `rowApply T (z, y) = rowMul (z, y) B` と同値で、
  それが `actsBy_iff_rowApply_eq_rowMul`）。`commutation_V_plus_check_psi` の準備 2（結合律）と準備 3 がこの 2 つの上で述べられる。

## `T_{(V)}` の `hat(Z)^{(-)}, hat(Y)` への作用の置き場

`hat(Z)^{(-)}, hat(Y)` は整数運動量の経路の量なので、その作用の主張（仮定つきの
`TV_hatZ_hatY_of_action` / `TV_hatZ_hatY_of_action'` と無条件版 `TV_hatZ_hatY`）は
`RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatY.lean` に置く。本ファイルは運動量の取り方に依らない
`T_g`・`T_{(V)}`・`ActsBy`・`rowMul`・`rowApply` と、行列 `B1mat`・`B2mat` の定義を持つ。

## 形式化の過程で見つかった原文の問題

* `def_A_theta` の `A(θ)` の非対角成分には `c_2`（`= cosh 2K_2`）が現れるが、
  `B_1(θ) B_2 B_1(θ)` を素朴に計算すると同じ位置に現れるのは `c_2^*`（`= cosh 2K_2^*`）
  である。両者が一致するには**双対関係から従う等式 `c_2^* = s_2^* c_2` が必要**
  （`sinh 2K_2 · sinh 2K_2^* = 1` より `s_2^* = 1/s_2`、`c_2^* = coth 2K_2 = c_2/s_2 = s_2^* c_2`）。
  原文はこの等式を `def_A_theta` でも `T_V_hatZ_hatY` の証明でも明示していない。
  `RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatY.lean` の `B1_mul_B2_mul_B1_eq_AMat` の仮定 `hdual : s_2^* c_2 = c_2^*` として明示する。

## `A(θ)` の定義の所在

`A(θ)` の定義は `EigenvalueProblem/ReductionToATheta/DefinitionThetaGamma.lean` の `Ising2D.AMat`
（`IsingConst` の 5 実数パラメータと実 `θ`）**ただ 1 つ**である。
以前は本ファイルにも 5 個の複素パラメータ版 `Ising2D.Amat` があり二重定義になっていたが、
`AMat` へ一本化して削除した（`lean/README.md` の該当節を参照）。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimConjugationIsRingHom
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma
import Mathlib.Tactic.NoncommRing
import Mathlib.Tactic.Module
import Mathlib.Tactic.LinearCombination
import Mathlib.LinearAlgebra.Matrix.Notation
import Mathlib.Analysis.Complex.Trigonometric

namespace Ising2D

/-! ## `T_g`（原文 `def_T_g`）: 共役作用を写像 `A → A` として -/

section Conj

variable {A : Type*} [Ring A]

/-- **原文 `def_T_g`**: `g` が可逆なとき `T_g : h ↦ g h g⁻¹`。

本文どおり、行列の積で定めた写像 `A → A` そのものとして置く（線型写像・代数の自己同型という構造は持たせない）。
ℂ 線型性は本文 `linearity_of_T` の具体版 `linearity_of_T_on_check` が人手の鎖どおりに示す。 -/
def TConj (g : Aˣ) : A → A := fun h => (g : A) * h * ((g⁻¹ : Aˣ) : A)

@[simp]
theorem TConj_apply (g : Aˣ) (x : A) : TConj g x = (g : A) * x * ((g⁻¹ : Aˣ) : A) := rfl

/-- 合成則 `T_g ∘ T_h = T_{g h}`（原文 `conjugation_is_ring_homomorphism` (3) の言い換え）。
`(gh)^{-1} = h^{-1}g^{-1}` と行列の積の結合律による。 -/
theorem TConj_trans (g h : Aˣ) : TConj g ∘ TConj h = TConj (g * h) := by
  funext x
  change TConj g (TConj h x) = TConj (g * h) x
  rw [TConj_apply, TConj_apply, TConj_apply]
  rw [show (g * h)⁻¹ = h⁻¹ * g⁻¹ by simp]
  simp only [Units.val_mul]
  noncomm_ring

/-- 本文にブロックの無い補助（共役 `T_g` を三つ合成した写像 `T_{(V)}` の定義）: `T_{(V)}(X) := T_{g_1}(T_{g_2}(T_{g_1}(X)))`
（`g_1 = (V_1^{(±)})^{1/2}`, `g_2 = V_2`）。 -/
def TV (g1 g2 : Aˣ) : A → A := fun X => TConj g1 (TConj g2 (TConj g1 X))

/-- `T_{(V)}` は単一の共役 `T_{g_1 g_2 g_1}` に等しい（合成則の帰結）。 -/
theorem TV_eq_TConj (g1 g2 : Aˣ) : TV g1 g2 = TConj (g1 * g2 * g1) := by
  rw [← TConj_trans, ← TConj_trans]
  rfl

end Conj

/-! ## 行ベクトル記法 `(T z, T y) = (z, y) B` -/

section ActsBy

variable {A : Type*} [AddCommMonoid A] [Module ℂ A]

/-- 写像 `T : A → A` が本文 `linearity_of_T` の形の ℂ 線型性
`T(aX + bW) = a T(X) + b T(W)` を持つこと。 -/
def PreservesLinComb (T : A → A) : Prop :=
  ∀ (a b : ℂ) (X W : A), T (a • X + b • W) = a • T X + b • T W

/-- 原文の行ベクトル記法 `(T z, T y) = (z, y) B` を述語にしたもの。

すなわち `T z = B_{00} z + B_{10} y` かつ `T y = B_{01} z + B_{11} y`
（`B` の**列**が `T z`, `T y` の `(z, y)` に関する係数）。 -/
def ActsBy (T : A → A) (z y : A) (B : Matrix (Fin 2) (Fin 2) ℂ) : Prop :=
  T z = B 0 0 • z + B 1 0 • y ∧ T y = B 0 1 • z + B 1 1 • y

/-- 人手の行ベクトルと `2×2` 行列の積 `(z, y) G`（`calc_of_TxT_check_Z_Y` の定め方）。
第 `l` 列は `G_{0l} z + G_{1l} y`。 -/
def rowMul (p : A × A) (G : Matrix (Fin 2) (Fin 2) ℂ) : A × A :=
  (G 0 0 • p.1 + G 1 0 • p.2, G 0 1 • p.1 + G 1 1 • p.2)

/-- 人手の行ベクトルへの作用 `(T z, T y)`（成分ごとに `T` を施す）。 -/
def rowApply (T : A → A) (p : A × A) : A × A := (T p.1, T p.2)

/-- `ActsBy T z y B` は行ベクトルの等式 `(T z, T y) = (z, y) B` そのものである。 -/
theorem actsBy_iff_rowApply_eq_rowMul {T : A → A} {z y : A}
    {B : Matrix (Fin 2) (Fin 2) ℂ} :
    ActsBy T z y B ↔ rowApply T (z, y) = rowMul (z, y) B := by
  simp only [ActsBy, rowApply, rowMul, Prod.mk.injEq]

end ActsBy

/-! ## 行列 `B_1(θ)`, `B_2` -/

/-- 原文 `T_V_hatZ_hatY` の証明中の `B_1(θ)`
（`T_{(V_1^{(±)})^{1/2}}` の `(hat(Z)^{(-)}, hat(Y))` への作用行列）。 -/
noncomputable def B1mat (K1 θ : ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![Complex.cosh K1, -Complex.I * Complex.exp (θ * Complex.I) * Complex.sinh K1;
     Complex.I * Complex.exp (-θ * Complex.I) * Complex.sinh K1, Complex.cosh K1]

/-- 原文 `T_V_hatZ_hatY` の証明中の `B_2`（`T_{V_2}` の作用行列）。 -/
noncomputable def B2mat (K2star : ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![Complex.cosh (2 * K2star), Complex.I * Complex.sinh (2 * K2star);
     -Complex.I * Complex.sinh (2 * K2star), Complex.cosh (2 * K2star)]

end Ising2D
