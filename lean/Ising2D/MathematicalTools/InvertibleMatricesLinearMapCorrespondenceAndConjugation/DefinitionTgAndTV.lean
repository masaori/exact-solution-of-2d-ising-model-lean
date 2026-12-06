/-
# 共役作用 `T_g` と `T_{(V)}`、行ベクトル記法、行列 `B_1(θ)`, `B_2` と `B_1(θ) B_2 B_1(θ) = A(θ)`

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
    — 本ファイルはその証明の行列の計算 `B_1(θ) B_2 B_1(θ) = A(θ)`（`B1_mul_B2_mul_B1_eq_AMat`）だけを持つ。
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
  この記法のもとで合成則は「`ActsBy T z y P`、`ActsBy S z y Q`、`S` の ℂ-線型性 から `ActsBy (S ∘ T) z y (Q * P)`」
  となる（`ActsBy.comp`）。原文が `T_{(V)} = T_{V_1^{1/2}} ∘ T_{V_2} ∘ T_{V_1^{1/2}}` の
  作用を `B_1 B_2 B_1` と計算しているのはこの合成則そのものである。
* 行ベクトルと `2×2` 行列の積 `(z, y) G` を `rowMul`、行ベクトルへの作用 `(T z, T y)` を `rowApply` とする
  （`calc_of_TxT_check_Z_Y` の定め方。`ActsBy T z y B` は `rowApply T (z, y) = rowMul (z, y) B` と同値で、
  それが `actsBy_iff_rowApply_eq_rowMul`）。`commutation_V_plus_check_psi` の準備 2（結合律）と準備 3 がこの 2 つの上で述べられる。

## `T_{(V)}` の `hat(Z)^{(-)}, hat(Y)` への作用の置き場

`hat(Z)^{(-)}, hat(Y)` は整数運動量の経路の量なので、その作用の主張（仮定つきの
`TV_hatZ_hatY_of_action` / `TV_hatZ_hatY_of_action'` と無条件版 `TV_hatZ_hatY`）は
`RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatY.lean` に置く。本ファイルは運動量の取り方に依らない
`T_g`・`T_{(V)}`・`ActsBy`（合成則 `ActsBy.comp`・整数運動量の経路が使う固有ベクトルの移送 `ActsBy.eigen` を含む）・`rowMul`・`rowApply` と、
行列 `B1mat`・`B2mat` の定義と等式 `B_1(θ) B_2 B_1(θ) = A(θ)` を持つ。

## 形式化の過程で見つかった原文の問題

* `def_A_theta` の `A(θ)` の非対角成分には `c_2`（`= cosh 2K_2`）が現れるが、
  `B_1(θ) B_2 B_1(θ)` を素朴に計算すると同じ位置に現れるのは `c_2^*`（`= cosh 2K_2^*`）
  である。両者が一致するには**双対関係から従う等式 `c_2^* = s_2^* c_2` が必要**
  （`sinh 2K_2 · sinh 2K_2^* = 1` より `s_2^* = 1/s_2`、`c_2^* = coth 2K_2 = c_2/s_2 = s_2^* c_2`）。
  原文はこの等式を `def_A_theta` でも `T_V_hatZ_hatY` の証明でも明示していない。
  本ファイルでは `B1_mul_B2_mul_B1_eq_AMat` の仮定 `hdual : s_2^* c_2 = c_2^*` として明示する。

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

/-- **合成則**: `(z,y)` に `P` で作用する `T` のあとに `Q` で作用する `S` を施すと `Q P` で作用する。
原文が `T_{(V)}` の作用を `B_1 B_2 B_1` と計算しているのはこれ。`S` の ℂ 線型性 `hSlin` を使う。 -/
theorem ActsBy.comp {S T : A → A} {z y : A} {P Q : Matrix (Fin 2) (Fin 2) ℂ}
    (hT : ActsBy T z y P) (hS : ActsBy S z y Q) (hSlin : PreservesLinComb S) :
    ActsBy (S ∘ T) z y (Q * P) := by
  constructor
  · show S (T z) = _
    rw [hT.1, hSlin, hS.1, hS.2]
    match_scalars <;> simp [Matrix.mul_apply, Fin.sum_univ_two] <;> ring
  · show S (T y) = _
    rw [hT.2, hSlin, hS.1, hS.2]
    match_scalars <;> simp [Matrix.mul_apply, Fin.sum_univ_two] <;> ring

/-- **固有ベクトルの移送**（整数運動量の経路 `RoutesNotAdopted/IntegerMomentum/DefinitionFermiPsi.lean` が使う）。

`(T z, T y) = (z, y) B` のとき、`B` の固有ベクトル `v`（固有値 `lam`）に対して
`v_0 z + v_1 y` は `T` の固有値 `lam` の固有ベクトルである。`T` の ℂ 線型性 `hTlin` を使う。 -/
theorem ActsBy.eigen {T : A → A} {z y : A} {B : Matrix (Fin 2) (Fin 2) ℂ}
    (h : ActsBy T z y B) (hTlin : PreservesLinComb T) {v : Fin 2 → ℂ} {lam : ℂ}
    (hv : B.mulVec v = lam • v) :
    T (v 0 • z + v 1 • y) = lam • (v 0 • z + v 1 • y) := by
  have h0 : B 0 0 * v 0 + B 0 1 * v 1 = lam * v 0 := by
    have := congrFun hv 0
    simpa [Matrix.mulVec, dotProduct, Fin.sum_univ_two] using this
  have h1 : B 1 0 * v 0 + B 1 1 * v 1 = lam * v 1 := by
    have := congrFun hv 1
    simpa [Matrix.mulVec, dotProduct, Fin.sum_univ_two] using this
  rw [hTlin, h.1, h.2]
  match_scalars
  · linear_combination h0
  · linear_combination h1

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

/-! ## 行列 `B_1(θ)`, `B_2`, `A(θ)` -/

/-- 原文 `T_V_hatZ_hatY` の証明中の `B_1(θ)`
（`T_{(V_1^{(±)})^{1/2}}` の `(hat(Z)^{(-)}, hat(Y))` への作用行列）。 -/
noncomputable def B1mat (K1 θ : ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![Complex.cosh K1, -Complex.I * Complex.exp (θ * Complex.I) * Complex.sinh K1;
     Complex.I * Complex.exp (-θ * Complex.I) * Complex.sinh K1, Complex.cosh K1]

/-- 原文 `T_V_hatZ_hatY` の証明中の `B_2`（`T_{V_2}` の作用行列）。 -/
noncomputable def B2mat (K2star : ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![Complex.cosh (2 * K2star), Complex.I * Complex.sinh (2 * K2star);
     -Complex.I * Complex.sinh (2 * K2star), Complex.cosh (2 * K2star)]

set_option maxHeartbeats 2000000 in
/-- **`B_1(θ) B_2 B_1(θ)` の明示計算**（原文 `T_V_hatZ_hatY` の最後の一行）。

右辺は原文 `def_A_theta` の `A(θ)` を 5 個の複素パラメータで書き下したものである
（`A(θ)` の定義そのものは `Ising2D.AMat` ただ 1 つで、こちらは実パラメータ版。
両者をつなぐのが次の `B1_mul_B2_mul_B1_eq_AMat`）。

`hdual` は双対関係 `sinh 2K_2 · sinh 2K_2^* = 1` から従う等式 `c_2^* = s_2^* c_2`。
原文はこれを明示していない（ファイル冒頭「原文の問題」参照）。 -/
theorem B1_mul_B2_mul_B1_eq_explicit (K1 K2star θ c1 s1 c2 c2star s2star : ℂ)
    (hc1 : c1 = Complex.cosh (2 * K1)) (hs1 : s1 = Complex.sinh (2 * K1))
    (hc2star : c2star = Complex.cosh (2 * K2star))
    (hs2star : s2star = Complex.sinh (2 * K2star))
    (hdual : s2star * c2 = c2star) :
    B1mat K1 θ * B2mat K2star * B1mat K1 θ =
      !![c1 * c2star - s1 * s2star * Complex.cos θ,
         Complex.I * Complex.exp (θ * Complex.I) * s2star *
           (c1 * Complex.cos θ - Complex.I * Complex.sin θ - s1 * c2);
         -Complex.I * Complex.exp (-θ * Complex.I) * s2star *
           (c1 * Complex.cos θ + Complex.I * Complex.sin θ - s1 * c2),
         c1 * c2star - s1 * s2star * Complex.cos θ] := by
  subst hc1; subst hs1; subst hc2star; subst hs2star
  -- 先に行列を展開してから双対関係を使い、`cosh 2K_2^*` を左右とも `s_2^* c_2` に揃える。
  simp only [B1mat, B2mat]
  rw [← hdual]
  have hu : Complex.exp K1 ≠ 0 := Complex.exp_ne_zero _
  have hq : Complex.exp K2star ≠ 0 := Complex.exp_ne_zero _
  have hw : Complex.exp (θ * Complex.I) ≠ 0 := Complex.exp_ne_zero _
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp [Matrix.mul_apply, Fin.sum_univ_two,
      Complex.cosh, Complex.sinh, Complex.cos, Complex.sin,
      neg_mul, Complex.exp_neg, two_mul, Complex.exp_add] <;>
    field_simp <;>
    ring_nf <;>
    (try simp only [Complex.I_sq]) <;>
    (try ring)

/-- **`B_1(θ) B_2 B_1(θ) = A(θ)`**（原文 `T_V_hatZ_hatY` の最後の一行、`AMat` 版）。

原文の `c_1, s_1, c_2, c_2^*, s_2^*` はすべて実数、`θ = θ_μ = 2πμ/M` も実数なので、
`B1_mul_B2_mul_B1_eq_explicit` の複素パラメータへ `IsingConst` の実数を coe すれば
`AMat`（`EigenvalueProblem/ReductionToATheta/DefinitionThetaGamma.lean`、`A(θ)` の唯一の定義）に一致する。 -/
theorem B1_mul_B2_mul_B1_eq_AMat (K : IsingConst) (K1 K2star : ℂ) (θ : ℝ)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    B1mat K1 (θ : ℂ) * B2mat K2star * B1mat K1 (θ : ℂ) = AMat K θ := by
  rw [B1_mul_B2_mul_B1_eq_explicit K1 K2star (θ : ℂ)
    (K.c1 : ℂ) (K.s1 : ℂ) (K.c2 : ℂ) (K.c2star : ℂ) (K.s2star : ℂ)
    hc1 hs1 hc2star hs2star hdual]
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp [AMat, Complex.ofReal_cos, Complex.ofReal_sin, Complex.exp_mul_I,
      mul_comm (Complex.I : ℂ)]

end Ising2D
