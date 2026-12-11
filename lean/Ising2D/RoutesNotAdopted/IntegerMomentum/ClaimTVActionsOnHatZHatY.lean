/-
# 具体版: `T_{(V_1^{(±)})^{1/2}}`, `T_{V_2}`, `T_{(V)}` の `hat(Z)^{(-)}, hat(Y)` への作用

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/integer_momentum_route_not_adopted.ts` へ
退避した次のものである（整数運動量の経路を本文から外したため）。本ファイルはその形式化の記録として残す。

* もと `TV1_hatZ_hatY_012_claim_TV1_TV2_actions`（ラベル `ホロノミック量子場_p142下段_1`）
  — `T_{(V_1^{(±)})^{1/2}}`, `T_{V_2}` の `hat(Z)_μ^{(-)}, hat(Y)_μ` への作用の 4 式
* もと `TV1_hatZ_hatY_018_claim_T_V_action`（ラベル `T_V_hatZ_hatY`）
  — `(T_{(V)}(hat(Z)_μ^{(-)}), T_{(V)}(hat(Y)_μ)) = (hat(Z)_μ^{(-)}, hat(Y)_μ) A(2πμ/M)`

## ノート `ホロノミック量子場_p142下段_1` との対応

4 式は、ノートの各式の鎖の行を `calc` の段に対応させて示す（`TConj_V1pmHalf_hatZMinus` ほか）。

| ノートの行の根拠 | Lean |
| --- | --- |
| 共役写像 `T` の定義 | `TConj_apply` |
| `V_1^{(±)}` の指数表示と、指数行列の平方根 `exp((1/2)iK_1H_1^{(±)})` | `V1pmHalfUnits`（`matExpUnits` の値）の展開 |
| 指数行列の逆元 `exp(X)^{-1} = exp(-X)` | `matExpUnits_inv_eq_matExp_neg` |
| `V_2` の指数表示 `(2s_2)^{M/2}exp(iK_2^*H_2)` | `V2H2FormUnits`（`smulUnits` の値）の展開 |
| スカラー倍の行列の逆元 `(cA)^{-1} = c^{-1}A^{-1}` | `smulUnits` の逆元の展開と `matExpUnits_inv_eq_matExp_neg` |
| スカラーは任意の元と可換（準備の第一） | `smul_mul_matrix_tensorPow` を 2 回・`mul_smul_matrix_tensorPow`・`scalar_multiple_is_associative_tensorPow` |
| スカラーとその逆元の積は `1`（準備の第二） | `mul_inv_cancel₀`（ℂ）・`one_smul_tensorPow` |
| exp 共役の級数展開（`exp_X_Y_exp_-X`） | `matExp_conj_eq_tsum` |
| テイラー係数の抽出（`extract_taylor_coefficient_of_Z_Y`） | `ClaimExtractTaylorHatZHatY.lean` の `extract_taylor_*` |
| 行ベクトルと列ベクトルの積の定義 | `ActsBy` の定義（`actsBy_TConj_V1pmHalf`・`actsBy_TConj_V2H2Form`） |

ノートは `extract_taylor_coefficient_of_Z_Y` の (h1.z)(h1.y) の `±` に `-` を選ぶ（`H_1^{(-)}` と `hat(Z)_μ^{(-)}` の組）。
Lean の記法では `hat(Z)^{(-)} = hatZ M 1 μ`（`hatZMinus M μ`）、`H_1^{(-)} = H1 M 1` なので、一貫して `η = 1` を使う。
ノートは `K_1, K_2^* ∈ ℝ` と置くので、4 式とそれを使う定理は `K1 K2star : ℝ` で立て、`B_1`, `B_2` の成分には像 `(K1 : ℂ)` を渡す。
Lean の `B1mat`・`B2mat` の成分は複素数の `cosh`・`sinh` で、ノートの実数の `cosh(K_1)` の像と定義が違う。
その読み替えは `Complex.ofReal_cosh`・`Complex.ofReal_sinh` の段で行う（ノートの行ではない）。

複素数の `K_1, K_2^*` についての同じ主張と、必要十分版 `Ising2D/NecSuf/TVAction.lean`・`Ising2D/NecSuf/TVActionSandwich.lean` の
特殊化としての導出は、導出 `RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatYFromNecSuf.lean` にある。

## `T_V_hatZ_hatY` の鎖

`T_{(V)} = T_{g_1} ∘ T_{g_2} ∘ T_{g_1}` の作用を、作用行列の合成則 `ActsBy.comp` で `B_1(θ_μ) B_2 B_1(θ_μ)` とし、
`B_1(θ_μ) B_2 B_1(θ_μ) = A(θ_μ)`（`B1_mul_B2_mul_B1_eq_AMat`）へ帰着させる。
仮定つき版 `TV_hatZ_hatY_of_action` / `TV_hatZ_hatY_of_action'` と
`RoutesNotAdopted/IntegerMomentum/DefinitionFermiPsi.lean` の `TV_psiDag_of_action` / `TV_psi_of_action` は
`ActsBy`（ノートの行ベクトル記法）を明示的な仮定に取り、本ファイルはその仮定を
`actsBy_TConj_V1pmHalf`・`actsBy_TConj_V2H2Form` で埋めて、`TV_hatZ_hatY`（`T_V_hatZ_hatY`）と
`TV_psiDag` / `TV_psi`（`commutation_V_psi`）を無条件の定理として与える。

## 原文の符号の選択について

`commutator_of_H_and_Z_Y` のうち偽であることが判明している (2)(5)
（`RoutesNotAdopted/IntegerMomentum/ClaimCommutatorHAndHatZHatY.lean` 冒頭参照）は
`hat(Z)^{(∓)}` すなわち逆符号の組についての式なので、本ファイルの経路では使わない。

## 残っている仮定について

`B_1 B_2 B_1 = A(θ)` には双対関係の帰結 `s_2^* c_2 = c_2^*` が要る（原文はこれを
明示していない。`Ising2D/MathematicalTools/InvertibleMatricesLinearMapCorrespondenceAndConjugation/DefinitionTgAndTV.lean` 冒頭「原文の問題」参照）。これは
数学的に必要な仮定なので、`hdual` として残す。
同様に `c_1 = cosh 2K_1` 等の `IsingConst` の成分と `K_1, K_2^*` の関係も仮定として持つ。
-/
import Ising2D.RoutesNotAdopted.IntegerMomentum.ClaimExtractTaylorHatZHatY
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimTActionsOnCheck
import Ising2D.RoutesNotAdopted.IntegerMomentum.ClaimCommutatorHAndHatZHatY
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpConjugation
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV
import Ising2D.RoutesNotAdopted.IntegerMomentum.DefinitionFermiPsi
import Ising2D.RoutesNotAdopted.IntegerMomentum.DefinitionV1pmHalfOfGeneralSign
import Ising2D.RoutesNotAdopted.IntegerMomentum.DefinitionV2H2FormUnits

namespace Ising2D

variable {M : ℕ}

/-- 単元 `Ising2D.matExpUnits X` の逆元は `exp(-X)`（`matExpUnits` の定義の `inv`）。 -/
theorem matExpUnits_inv_eq_matExp_neg (X : TensorPow M) :
    (((matExpUnits X)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = matExp (-X) := rfl

/-- ℂ-線型性を保つ写像の合成は ℂ-線型性を保つ（`S` と `T` の線型性を順に使う）。 -/
theorem PreservesLinComb.comp {A : Type*} [AddCommMonoid A] [Module ℂ A] {S T : A → A} (hS : PreservesLinComb S) (hT : PreservesLinComb T) :
    PreservesLinComb (S ∘ T) := fun a b X W => by
  show S (T (a • X + b • W)) = a • S (T X) + b • S (T W)
  rw [hT, hS]

/-- `T_{(V)} = T_{g_1} ∘ T_{g_2} ∘ T_{g_1}` の ℂ-線型性（3 つの `T_g` の線型性 `linearity_of_T_on_check` を順に使う）。 -/
theorem TV_preservesLinComb (g1 g2 : (TensorPow M)ˣ) : PreservesLinComb (TV g1 g2) :=
  (TConj_preservesLinComb g1).comp ((TConj_preservesLinComb g2).comp (TConj_preservesLinComb g1))


/-- **合成則**: `(z,y)` に `P` で作用する `T` のあとに `Q` で作用する `S` を施すと `Q P` で作用する。
原文が `T_{(V)}` の作用を `B_1 B_2 B_1` と計算しているのはこれ。`S` の ℂ 線型性 `hSlin` を使う。 -/
theorem ActsBy.comp {A : Type*} [AddCommMonoid A] [Module ℂ A] {S T : A → A} {z y : A} {P Q : Matrix (Fin 2) (Fin 2) ℂ}
    (hT : ActsBy T z y P) (hS : ActsBy S z y Q) (hSlin : PreservesLinComb S) :
    ActsBy (S ∘ T) z y (Q * P) := by
  constructor
  · show S (T z) = _
    rw [hT.1, hSlin, hS.1, hS.2]
    match_scalars <;> simp [Matrix.mul_apply, Fin.sum_univ_two] <;> ring
  · show S (T y) = _
    rw [hT.2, hSlin, hS.1, hS.2]
    match_scalars <;> simp [Matrix.mul_apply, Fin.sum_univ_two] <;> ring

/-! ## `B_1(θ) B_2 B_1(θ) = A(θ)` -/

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

/-! ## 位相因子と `θ_μ` -/

/-- `exp(-i 2πμ/M) = exp(-θ_μ i)`（`θ_μ = 2πμ/M`）。`M = 0` でも両辺 `1` で成り立つ。 -/
theorem expPhase_eq_exp_neg_thetaMu (M : ℕ) (μ : ℤ) :
    expPhase M μ = Complex.exp (-((thetaMu M μ : ℝ) : ℂ) * Complex.I) := by
  rw [expPhase, thetaMu]
  congr 1
  push_cast
  ring

/-- `exp(-i 2π(-μ)/M) = exp(θ_μ i)`。 -/
theorem expPhase_neg_eq_exp_thetaMu (M : ℕ) (μ : ℤ) :
    expPhase M (-μ) = Complex.exp (((thetaMu M μ : ℝ) : ℂ) * Complex.I) := by
  rw [expPhase, thetaMu]
  congr 1
  push_cast
  ring

/-! ## `T_{(V_1^{(-)})^{1/2}}` の作用（ノート `ホロノミック量子場_p142下段_1` の第 1・第 2 式） -/

/-- **ノートの第 1 式**: `T_{(V_1^{(±)})^{1/2}}(hat(Z)_μ^{(-)})
= cosh(K_1) hat(Z)_μ^{(-)} + i exp(-i2πμ/M) sinh(K_1) hat(Y)_μ`。 -/
theorem TConj_V1pmHalf_hatZMinus (hM : M ≠ 0) (K1 : ℝ) (μ : ℤ) :
    TConj (V1pmHalfUnits M (K1 : ℂ) 1) (hatZMinus M μ)
      = Complex.cosh (K1 : ℂ) • hatZMinus M μ
        + (Complex.I * expPhase M μ * Complex.sinh (K1 : ℂ)) • hatY M μ :=
  calc TConj (V1pmHalfUnits M (K1 : ℂ) 1) (hatZMinus M μ)
      -- 共役写像 `T` の定義
      = ((V1pmHalfUnits M (K1 : ℂ) 1 : (TensorPow M)ˣ) : TensorPow M) * hatZMinus M μ *
          (((V1pmHalfUnits M (K1 : ℂ) 1)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := TConj_apply _ _
      -- `V_1^{(±)}` の指数表示と指数行列の平方根（`hat(Z)_μ^{(-)}` は `hatZ M 1 μ`）
    _ = matExp (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1) * hatZ M 1 μ *
          (((matExpUnits (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1))⁻¹ : (TensorPow M)ˣ) :
            TensorPow M) := rfl
      -- 指数行列の逆元 `exp(X)^{-1} = exp(-X)`
    _ = matExp (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1) * hatZ M 1 μ *
          matExp (-(((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1)) := by
        rw [matExpUnits_inv_eq_matExp_neg]
      -- exp 共役の級数展開（`exp_X_Y_exp_-X`）
    _ = ∑' n : ℕ, ((n.factorial : ℂ))⁻¹ •
          adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1) n (hatZ M 1 μ) :=
        (matExp_conj_eq_tsum _ _).2
      -- テイラー係数の抽出 (h1.z)（`±` は `-`）
    _ = Complex.cosh (K1 : ℂ) • hatZMinus M μ
          + (Complex.I * expPhase M μ * Complex.sinh (K1 : ℂ)) • hatY M μ :=
        (extract_taylor_H1_hatZ hM (by norm_num) K1 μ).2.trans (by
          rw [Complex.ofReal_cosh, Complex.ofReal_sinh])
          -- 右の `rw` は値の像 `(cosh K_1)_ℂ` を複素数の `cosh` で書き直す段（ノートの行ではない）

/-- **ノートの第 2 式**: `T_{(V_1^{(±)})^{1/2}}(hat(Y)_μ)
= -i exp(i2πμ/M) sinh(K_1) hat(Z)_μ^{(-)} + cosh(K_1) hat(Y)_μ`。 -/
theorem TConj_V1pmHalf_hatY (hM : M ≠ 0) (K1 : ℝ) (μ : ℤ) :
    TConj (V1pmHalfUnits M (K1 : ℂ) 1) (hatY M μ)
      = (-Complex.I * expPhase M (-μ) * Complex.sinh (K1 : ℂ)) • hatZMinus M μ
        + Complex.cosh (K1 : ℂ) • hatY M μ :=
  calc TConj (V1pmHalfUnits M (K1 : ℂ) 1) (hatY M μ)
      -- 共役写像 `T` の定義
      = ((V1pmHalfUnits M (K1 : ℂ) 1 : (TensorPow M)ˣ) : TensorPow M) * hatY M μ *
          (((V1pmHalfUnits M (K1 : ℂ) 1)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := TConj_apply _ _
      -- `V_1^{(±)}` の指数表示と指数行列の平方根
    _ = matExp (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1) * hatY M μ *
          (((matExpUnits (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1))⁻¹ : (TensorPow M)ˣ) :
            TensorPow M) := rfl
      -- 指数行列の逆元 `exp(X)^{-1} = exp(-X)`
    _ = matExp (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1) * hatY M μ *
          matExp (-(((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1)) := by
        rw [matExpUnits_inv_eq_matExp_neg]
      -- exp 共役の級数展開（`exp_X_Y_exp_-X`）
    _ = ∑' n : ℕ, ((n.factorial : ℂ))⁻¹ •
          adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M 1) n (hatY M μ) :=
        (matExp_conj_eq_tsum _ _).2
      -- テイラー係数の抽出 (h1.y)（`±` は `-`）
    _ = (-Complex.I * expPhase M (-μ) * Complex.sinh (K1 : ℂ)) • hatZMinus M μ
          + Complex.cosh (K1 : ℂ) • hatY M μ :=
        (extract_taylor_H1_hatY hM (by norm_num) K1 μ).2.trans (by
          rw [Complex.ofReal_cosh, Complex.ofReal_sinh])
          -- 右の `rw` は値の像 `(cosh K_1)_ℂ` を複素数の `cosh` で書き直す段（ノートの行ではない）

/-- **ノート `ホロノミック量子場_p142下段_1` の第 1・第 2 式を 2 列に並べたもの**:
`(T_{(V_1^{(±)})^{1/2}}(hat(Z)_μ^{(-)}), T_{(V_1^{(±)})^{1/2}}(hat(Y)_μ)) = (hat(Z)_μ^{(-)}, hat(Y)_μ) B_1(θ_μ)`。
最後の行（行ベクトルと列ベクトルの積の定義）は `ActsBy` の定義で、`B_1(θ_μ)` の成分と突き合わせる。 -/
theorem actsBy_TConj_V1pmHalf (hM : M ≠ 0) (K1 : ℝ) (μ : ℤ) :
    ActsBy (TConj (V1pmHalfUnits M (K1 : ℂ) 1)) (hatZMinus M μ) (hatY M μ)
      (B1mat (K1 : ℂ) ((thetaMu M μ : ℝ) : ℂ)) := by
  constructor
  · rw [TConj_V1pmHalf_hatZMinus hM K1 μ, B1mat_zero_zero, B1mat_one_zero,
      expPhase_eq_exp_neg_thetaMu]
  · rw [TConj_V1pmHalf_hatY hM K1 μ, B1mat_zero_one, B1mat_one_one,
      expPhase_neg_eq_exp_thetaMu]

/-! ## `T_{V_2}` の作用（ノート `ホロノミック量子場_p142下段_1` の第 3・第 4 式） -/

/-- **ノートの第 3 式**: `T_{V_2}(hat(Z)_μ^{(-)}) = cosh(2K_2^*) hat(Z)_μ^{(-)} - i sinh(2K_2^*) hat(Y)_μ`。
`V_2` は指数表示 `(2s_2)^{M/2} exp(iK_2^*H_2)`（`V2H2FormUnits`）。 -/
theorem TConj_V2H2Form_hatZMinus (hM : M ≠ 0) {s2 : ℝ} (hs2 : 0 < s2) (K2star : ℝ) (μ : ℤ) :
    TConj (V2H2FormUnits M hs2 (K2star : ℂ)) (hatZMinus M μ)
      = ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatZMinus M μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatY M μ := by
  set c : ℂ := (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) with hc
  set Y : TensorPow M := (Complex.I * (K2star : ℂ)) • H2 M with hY
  have hcne : c ≠ 0 := rpow_two_s2_ne_zero hs2 M
  calc TConj (V2H2FormUnits M hs2 (K2star : ℂ)) (hatZMinus M μ)
      = ((V2H2FormUnits M hs2 (K2star : ℂ) : (TensorPow M)ˣ) : TensorPow M) * hatZMinus M μ *
          (((V2H2FormUnits M hs2 (K2star : ℂ))⁻¹ : (TensorPow M)ˣ) : TensorPow M) :=
        TConj_apply _ _                                    -- 共役写像 `T` の定義
    _ = (c • matExp Y) * hatZ M 1 μ * (((smulUnits c hcne (matExpUnits Y))⁻¹ : (TensorPow M)ˣ) :
          TensorPow M) := rfl                              -- `V_2` の指数表示
    _ = (c • matExp Y) * hatZ M 1 μ * (c⁻¹ • (((matExpUnits Y)⁻¹ : (TensorPow M)ˣ) : TensorPow M)) :=
        rfl                                                -- スカラー倍の行列の逆元 `(cA)^{-1} = c^{-1}A^{-1}`
    _ = (c • matExp Y) * hatZ M 1 μ * (c⁻¹ • matExp (-Y)) := by
        rw [matExpUnits_inv_eq_matExp_neg]                 -- 指数行列の逆元 `exp(Y)^{-1} = exp(-Y)`
    _ = (c • (matExp Y * hatZ M 1 μ)) * (c⁻¹ • matExp (-Y)) := by
        rw [smul_mul_matrix_tensorPow]                     -- スカラーは任意の元と可換（準備の第一）
    _ = c • ((matExp Y * hatZ M 1 μ) * (c⁻¹ • matExp (-Y))) :=
        smul_mul_matrix_tensorPow _ _ _                    -- スカラーは任意の元と可換（準備の第一）
    _ = c • (c⁻¹ • ((matExp Y * hatZ M 1 μ) * matExp (-Y))) := by
        rw [mul_smul_matrix_tensorPow]                     -- スカラーは任意の元と可換（準備の第一）
    _ = (c * c⁻¹) • ((matExp Y * hatZ M 1 μ) * matExp (-Y)) :=
        scalar_multiple_is_associative_tensorPow _ _ _     -- スカラー倍の結合律
    _ = (1 : ℂ) • ((matExp Y * hatZ M 1 μ) * matExp (-Y)) := by
        rw [mul_inv_cancel₀ hcne]                          -- スカラーとその逆元の積は `1`（準備の第二）
    _ = (matExp Y * hatZ M 1 μ) * matExp (-Y) :=
        one_smul_tensorPow _                               -- `1` はスカラー倍の単位元
    _ = ∑' n : ℕ, ((n.factorial : ℂ))⁻¹ • adPow Y n (hatZ M 1 μ) :=
        (matExp_conj_eq_tsum _ _).2                            -- exp 共役の級数展開（`exp_X_Y_exp_-X`）
    _ = ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatZMinus M μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatY M μ :=
        (extract_taylor_H2_hatZMinus hM K2star μ).2        -- テイラー係数の抽出 (h2.z−)

/-- **ノートの第 4 式**: `T_{V_2}(hat(Y)_μ) = i sinh(2K_2^*) hat(Z)_μ^{(-)} + cosh(2K_2^*) hat(Y)_μ`。
`TConj_V2H2Form_hatZMinus` と同じ段の分け方。 -/
theorem TConj_V2H2Form_hatY (hM : M ≠ 0) {s2 : ℝ} (hs2 : 0 < s2) (K2star : ℝ) (μ : ℤ) :
    TConj (V2H2FormUnits M hs2 (K2star : ℂ)) (hatY M μ)
      = (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatZMinus M μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatY M μ := by
  set c : ℂ := (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) with hc
  set Y : TensorPow M := (Complex.I * (K2star : ℂ)) • H2 M with hY
  have hcne : c ≠ 0 := rpow_two_s2_ne_zero hs2 M
  calc TConj (V2H2FormUnits M hs2 (K2star : ℂ)) (hatY M μ)
      = ((V2H2FormUnits M hs2 (K2star : ℂ) : (TensorPow M)ˣ) : TensorPow M) * hatY M μ *
          (((V2H2FormUnits M hs2 (K2star : ℂ))⁻¹ : (TensorPow M)ˣ) : TensorPow M) :=
        TConj_apply _ _                                    -- 共役写像 `T` の定義
    _ = (c • matExp Y) * hatY M μ * (((smulUnits c hcne (matExpUnits Y))⁻¹ : (TensorPow M)ˣ) :
          TensorPow M) := rfl                              -- `V_2` の指数表示
    _ = (c • matExp Y) * hatY M μ * (c⁻¹ • (((matExpUnits Y)⁻¹ : (TensorPow M)ˣ) : TensorPow M)) :=
        rfl                                                -- スカラー倍の行列の逆元 `(cA)^{-1} = c^{-1}A^{-1}`
    _ = (c • matExp Y) * hatY M μ * (c⁻¹ • matExp (-Y)) := by
        rw [matExpUnits_inv_eq_matExp_neg]                 -- 指数行列の逆元 `exp(Y)^{-1} = exp(-Y)`
    _ = (c • (matExp Y * hatY M μ)) * (c⁻¹ • matExp (-Y)) := by
        rw [smul_mul_matrix_tensorPow]                     -- スカラーは任意の元と可換（準備の第一）
    _ = c • ((matExp Y * hatY M μ) * (c⁻¹ • matExp (-Y))) :=
        smul_mul_matrix_tensorPow _ _ _                    -- スカラーは任意の元と可換（準備の第一）
    _ = c • (c⁻¹ • ((matExp Y * hatY M μ) * matExp (-Y))) := by
        rw [mul_smul_matrix_tensorPow]                     -- スカラーは任意の元と可換（準備の第一）
    _ = (c * c⁻¹) • ((matExp Y * hatY M μ) * matExp (-Y)) :=
        scalar_multiple_is_associative_tensorPow _ _ _     -- スカラー倍の結合律
    _ = (1 : ℂ) • ((matExp Y * hatY M μ) * matExp (-Y)) := by
        rw [mul_inv_cancel₀ hcne]                          -- スカラーとその逆元の積は `1`（準備の第二）
    _ = (matExp Y * hatY M μ) * matExp (-Y) :=
        one_smul_tensorPow _                               -- `1` はスカラー倍の単位元
    _ = ∑' n : ℕ, ((n.factorial : ℂ))⁻¹ • adPow Y n (hatY M μ) :=
        (matExp_conj_eq_tsum _ _).2                            -- exp 共役の級数展開（`exp_X_Y_exp_-X`）
    _ = (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatZMinus M μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatY M μ :=
        (extract_taylor_H2_hatY hM K2star μ).2             -- テイラー係数の抽出 (h2.y)

/-- **ノート `ホロノミック量子場_p142下段_1` の第 3・第 4 式を 2 列に並べたもの**:
`(T_{V_2}(hat(Z)_μ^{(-)}), T_{V_2}(hat(Y)_μ)) = (hat(Z)_μ^{(-)}, hat(Y)_μ) B_2`。 -/
theorem actsBy_TConj_V2H2Form (hM : M ≠ 0) {s2 : ℝ} (hs2 : 0 < s2) (K2star : ℝ) (μ : ℤ) :
    ActsBy (TConj (V2H2FormUnits M hs2 (K2star : ℂ))) (hatZMinus M μ) (hatY M μ)
      (B2mat (K2star : ℂ)) := by
  constructor
  · rw [TConj_V2H2Form_hatZMinus hM hs2 K2star μ, B2mat_zero_zero, B2mat_one_zero]
    -- `B2mat` の成分は複素数の `cosh`・`sinh` で、ノートの実数の `cosh(2K_2^*)` の像と定義が違う。
    -- その読み替えの段（ノートの行ではない）
    simp only [Complex.ofReal_cosh, Complex.ofReal_sinh, Complex.ofReal_mul, ← complex_two_eq_ofReal_two]
  · rw [TConj_V2H2Form_hatY hM hs2 K2star μ, B2mat_zero_one, B2mat_one_one]
    -- `B2mat` の成分の読み替えの段（上と同じ。ノートの行ではない）
    simp only [Complex.ofReal_cosh, Complex.ofReal_sinh, Complex.ofReal_mul, ← complex_two_eq_ofReal_two]

/-! ## `T_{(V)}` の `hat(Z)^{(-)}, hat(Y)` への作用（仮定つき） -/

/-- **原文 `T_V_hatZ_hatY`（仮定つきの形）**。

`hT1`, `hT2` はノート `ホロノミック量子場_p142下段_1` の内容で、ここでは仮定として受け取る。
仮定から先（合成則による `B_1 B_2 B_1` の計算と `B_1 B_2 B_1 = A(θ)`）をここで証明する。
仮定は上の `actsBy_TConj_V1pmHalf`・`actsBy_TConj_V2H2Form` で埋まり、無条件版が `TV_hatZ_hatY` である。 -/
theorem TV_hatZ_hatY_of_action (K : IsingConst) (μ : ℤ) (K1 K2star : ℂ) (θ : ℝ)
    (T1 T2 : TensorPow M → TensorPow M)
    (hT1lin : PreservesLinComb T1) (hT2lin : PreservesLinComb T2)
    (hT1 : ActsBy T1 (hatZMinus M μ) (hatY M μ) (B1mat K1 (θ : ℂ)))
    (hT2 : ActsBy T2 (hatZMinus M μ) (hatY M μ) (B2mat K2star))
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    ActsBy (T1 ∘ T2 ∘ T1) (hatZMinus M μ) (hatY M μ) (AMat K θ) := by
  have h := (hT1.comp hT2 hT2lin).comp hT1 hT1lin
  rw [← mul_assoc] at h
  rwa [B1_mul_B2_mul_B1_eq_AMat K K1 K2star θ hc1 hs1 hc2star hs2star hdual] at h

/-- 上を `T_{(V)} = T_{g_1} ∘ T_{g_2} ∘ T_{g_1}` の形で述べたもの。 -/
theorem TV_hatZ_hatY_of_action' (K : IsingConst) (μ : ℤ) (K1 K2star : ℂ) (θ : ℝ)
    (g1 g2 : (TensorPow M)ˣ)
    (hT1 : ActsBy (TConj g1) (hatZMinus M μ) (hatY M μ) (B1mat K1 (θ : ℂ)))
    (hT2 : ActsBy (TConj g2) (hatZMinus M μ) (hatY M μ) (B2mat K2star))
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    ActsBy (TV g1 g2) (hatZMinus M μ) (hatY M μ) (AMat K θ) := by
  have h := TV_hatZ_hatY_of_action K μ K1 K2star θ
    (TConj g1) (TConj g2) (TConj_preservesLinComb g1) (TConj_preservesLinComb g2)
    hT1 hT2 hc1 hs1 hc2star hs2star hdual
  exact h

/-! ## `T_{(V)}` の作用（原文 `<T_V_hatZ_hatY>`、無条件版） -/

/-- **原文 `<T_V_hatZ_hatY>`（無条件版）**:

  `(T_{(V)}(hat(Z)_μ^{(-)}), T_{(V)}(hat(Y)_μ)) = (hat(Z)_μ^{(-)}, hat(Y)_μ) A(θ_μ)`

上の `TV_hatZ_hatY_of_action'` の
`ActsBy` の仮定 `hT1`, `hT2` を、`actsBy_TConj_V1pmHalf` / `actsBy_TConj_V2H2Form` で埋めた形。

残る仮定は「`IsingConst` の成分が `K_1, K_2^*` の双曲線関数であること」と
双対関係の帰結 `hdual : s_2^* c_2 = c_2^*` だけで、いずれも**数学的に必要**な仮定である
（未形式化に由来する仮定は残っていない）。 -/
theorem TV_hatZ_hatY (hM : M ≠ 0) (K : IsingConst) (μ : ℤ) (K1 K2star : ℝ)
    {s2 : ℝ} (hs2 : 0 < s2)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * (K1 : ℂ)))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * (K1 : ℂ)))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * (K2star : ℂ)))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * (K2star : ℂ)))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    ActsBy (TV (V1pmHalfUnits M (K1 : ℂ) 1) (V2H2FormUnits M hs2 (K2star : ℂ)))
      (hatZMinus M μ) (hatY M μ) (AMat K (thetaMu M μ)) :=
  TV_hatZ_hatY_of_action' K μ (K1 : ℂ) (K2star : ℂ) (thetaMu M μ) _ _
    (actsBy_TConj_V1pmHalf hM K1 μ) (actsBy_TConj_V2H2Form hM hs2 K2star μ)
    hc1 hs1 hc2star hs2star hdual

/-! ## `ψ_μ^†`, `ψ_μ` が `T_{(V)}` の固有ベクトルであること（原文 `<commutation_V_psi>`、無条件版） -/

variable (K : IsingConst)

/-- **原文 `<commutation_V_psi>` 第 1 式（無条件版）**: `T_{(V)}(ψ_μ^†) = λ_{+,μ} ψ_μ^†`。

`RoutesNotAdopted/IntegerMomentum/DefinitionFermiPsi.lean` の `TV_psiDag_of_action` が持っていた
`ActsBy` の仮定 `hT` を `TV_hatZ_hatY` で埋めた形。 -/
theorem TV_psiDag (hM : M ≠ 0) (μ : ℤ) (t : ℂ) (K1 K2star : ℝ) {s2 : ℝ} (hs2 : 0 < s2)
    (ht : t ^ 2 = gamma2 K (thetaMu M μ) * gamma2 K (-thetaMu M μ))
    (hg : gamma2 K (thetaMu M μ) ≠ 0)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * (K1 : ℂ)))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * (K1 : ℂ)))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * (K2star : ℂ)))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * (K2star : ℂ)))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (TV (V1pmHalfUnits M (K1 : ℂ) 1) (V2H2FormUnits M hs2 (K2star : ℂ))) (psiDag K M μ t)
      = Dmat K (thetaMu M μ) t 0 0 • psiDag K M μ t :=
  TV_psiDag_of_action K hM μ t ht hg _ (TV_preservesLinComb _ _)
    (TV_hatZ_hatY hM K μ K1 K2star hs2 hc1 hs1 hc2star hs2star hdual)

/-- **原文 `<commutation_V_psi>` 第 2 式（無条件版）**: `T_{(V)}(ψ_μ) = λ_{-,μ} ψ_μ`。 -/
theorem TV_psi (hM : M ≠ 0) (μ : ℤ) (t : ℂ) (K1 K2star : ℝ) {s2 : ℝ} (hs2 : 0 < s2)
    (ht : t ^ 2 = gamma2 K (thetaMu M μ) * gamma2 K (-thetaMu M μ))
    (hg : gamma2 K (thetaMu M μ) ≠ 0)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * (K1 : ℂ)))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * (K1 : ℂ)))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * (K2star : ℂ)))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * (K2star : ℂ)))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (TV (V1pmHalfUnits M (K1 : ℂ) 1) (V2H2FormUnits M hs2 (K2star : ℂ))) (psi K M μ t)
      = Dmat K (thetaMu M μ) t 1 1 • psi K M μ t :=
  TV_psi_of_action K hM μ t ht hg _ (TV_preservesLinComb _ _)
    (TV_hatZ_hatY hM K μ K1 K2star hs2 hc1 hs1 hc2star hs2star hdual)

/-- 上の 2 式を原文の `λ_{±,μ} = γ_1(θ_μ) ∓ i t` の明示形で書いた無条件版。 -/
theorem TV_psiDag_psi (hM : M ≠ 0) (μ : ℤ) (t : ℂ) (K1 K2star : ℝ) {s2 : ℝ} (hs2 : 0 < s2)
    (ht : t ^ 2 = gamma2 K (thetaMu M μ) * gamma2 K (-thetaMu M μ))
    (hg : gamma2 K (thetaMu M μ) ≠ 0)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * (K1 : ℂ)))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * (K1 : ℂ)))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * (K2star : ℂ)))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * (K2star : ℂ)))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (TV (V1pmHalfUnits M (K1 : ℂ) 1) (V2H2FormUnits M hs2 (K2star : ℂ))) (psiDag K M μ t)
        = (gamma1 K (thetaMu M μ) - Complex.I * t) • psiDag K M μ t
      ∧ (TV (V1pmHalfUnits M (K1 : ℂ) 1) (V2H2FormUnits M hs2 (K2star : ℂ))) (psi K M μ t)
        = (gamma1 K (thetaMu M μ) + Complex.I * t) • psi K M μ t :=
  TV_psiDag_psi_of_action K hM μ t ht hg _ (TV_preservesLinComb _ _)
    (TV_hatZ_hatY hM K μ K1 K2star hs2 hc1 hs1 hc2star hs2star hdual)

end Ising2D
