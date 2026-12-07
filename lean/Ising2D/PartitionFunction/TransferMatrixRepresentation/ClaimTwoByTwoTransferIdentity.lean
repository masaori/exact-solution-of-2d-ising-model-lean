/-
# 2×2 の転送行列の恒等式

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `bridge_005_claim_two_by_two_transfer_identity`（ラベル **`two_by_two_transfer_identity`**）

原文の主張（`K_2 > 0`、`K_2^* = -(1/2) log(tanh K_2)`、`s_2 = sinh 2K_2`）:

  `A = !![e^{K_2}, e^{-K_2}; e^{-K_2}, e^{K_2}] = (2 s_2)^{1/2} exp(K_2^* σ^x)`

## 人手証明の中間目標との対応

人手の中間目標は「`B_τ` の冪」「指数級数の各項の成分」「部分和の成分」「部分和の成分の極限」（ここまでで
`exp(τσ^x) = !![(cosh τ)_ℂ, (sinh τ)_ℂ; (sinh τ)_ℂ, (cosh τ)_ℂ]`）、「`τ = K_2^*` として」の鎖、
「`exp(±K_2^*)` を `r` で書く」「前因子 `q/(2r) = cosh K_2`」「示すべき 2 つの等式」「結論」である
（`q := (2s_2)^{1/2}`、`r := (tanh K_2)^{1/2}`）。

人手と 1 対 1 の段:

* 「`τ = K_2^*` として」の鎖の 2〜4 行（`q_ℂ exp(B_{K_2^*})` の成分を `(q cosh K_2^*)_ℂ` などにする）→
  `sqrt_two_s2_smul_exp_Kstar_pauliX` の `calc` の 3 段。1 行目（`q` の定義と主張の記法の約束）は Lean では書き方そのもので段は無い。
  `q_ℂ(cosh K_2^*)_ℂ = (q cosh K_2^*)_ℂ` は `real_inclusion_preserves_product` の具体版 `real_inclusion_mul`。
* 「結論」の 3 行 → `two_by_two_transfer_identity` の `calc` の 3 段。1 行目の `A` の成分の読み方
  `A_{ij} = (exp(K_2(ς_iς_j)))_ℂ` は `twoByTwo_apply_eq_real_inclusion`、行列の形は `twoByTwo_eq_real_inclusion`。
* 「`exp(±K_2^*)` を `r` で書く」の後半 → `cosh_Kstar_eq`・`sinh_Kstar_eq`（`cosh K_2^* = (1±t)/(2r)` の 4 行ずつ）、
  `one_add_tanh_eq`・`one_sub_tanh_eq`（`1 ± t = exp(±K_2)/cosh K_2` の 3 行ずつ）。
* 「前因子 `q/(2r) = cosh K_2`」→ `sqrt_two_s2_div_two_sqrt_tanh`。準備の `q > 0` は人手どおり
  `indexed_hyperbolic_abbreviations_positive`（`indexedHyperbolicAbbreviations_pos`）の `s_2 > 0` から出す。
  最後の段の `cosh_sinh_basic_properties` (4)（正の数の二乗の一致から等号）は具体版が無いので mathlib の `pow_left_inj₀`。
* 「示すべき 2 つの等式」→ `sqrt_two_s2_mul_cosh_Kstar`・`sqrt_two_s2_mul_sinh_Kstar`（5 行ずつ）。

人手と 1 対 1 でない段（Lean 独自の手順。状態台帳の残りの件）:

* `exp(τσ^x)` の成分の形（人手の「`B_τ` の冪」から「部分和の成分の極限」まで）→ `exp_real_smul_pauliX`。
  Lean は `t ∈ ℂ` について、`(σ^x)^2 = I` から `(σ^x)^{2p} = I`・`(σ^x)^{2p+1} = σ^x`（`pauliX_sq`・`pauliX_pow_two_mul`・
  `pauliX_pow_two_mul_add_one`）、級数を偶数項と奇数項に分けて
  `cosh`・`sinh` の級数（`Complex.hasSum_cosh`・`Complex.hasSum_sinh`）と比べ `HasSum.even_add_odd` で足し直し、
  部分和の四つの成分の極限（`exp(tσ^x)` の側は `exp_converges` (1b)）へ `scalar_limit_is_unique`（`complex_scalar_limit_is_unique`）を当てる段（`exp_smul_pauliX_eq_cosh_add_sinh`）、成分の書き下し（`exp_smul_pauliX`）を経て、`t = τ_ℂ` を代入し
  `Complex.ofReal_cosh`・`Complex.ofReal_sinh` で読み替える。
* 「`exp(±K_2^*)` を `r` で書く」→ `exp_neg_Kstar`（`e^{-K_2^*} = r`）・`exp_Kstar`（`e^{K_2^*} = 1/r`）。
  `exp_neg_Kstar` は人手の `exp(-2K_2^*) = t` と平方根の一意性の段ではなく、`Real.rpow_def_of_pos` と `ring_nf` で閉じる。
  `exp_Kstar` は人手の鎖 `exp(K_2^*) r = exp(K_2^*)exp(-K_2^*) = exp(0) = 1` を `scalar_exp_product`・`scalar_exp_zero` の
  具体版で引く。

## 双対関係が効いていること

原文が注意しているとおり、この等式が成り立つのは
`K_2^* = -(1/2) log(tanh K_2)`（双対関係）だからである。Lean では `Kstar` の定義に
その式をそのまま置いており、`exp_neg_Kstar : e^{-K_2^*} = √(tanh K_2)` が
双対関係を使う唯一の場所である。

`exp(tσ^x)` の偶奇分解が使うのは `(σ^x)^2 = I` と、スカラー倍・和と極限の交換だけなので、
必要十分版 `NecSuf/ExpOfInvolution.lean` の `NecSuf.exp_series_sum_of_sq_eq_one` を使い、
`exp_smul_pauliX_eq_cosh_add_sinh` をその系として `ClaimTwoByTwoTransferIdentityFromNecSuf.lean` で導く。
残りの段（「`exp(±K_2^*)` を `r` で書く」・前因子・示すべき 2 つの等式・「`τ = K_2^*` として」・結論）は `Real.tanh`, `Real.sinh` の
具体的な恒等式そのものであり、取り払える構造が無いので必要十分版を置かない。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionSecondDualCouplingConstant
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Analysis.SpecialFunctions.Trigonometric.DerivHyp
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Series
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarLimitIsUnique
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpConverges

namespace Ising2D

open NormedSpace

/-! ## `exp(t σ^x)` の閉じた形 -/

/-- 人手の `(σ^x)^2 = I`（`pauli_matrix_products`）。 -/
theorem pauliX_sq : pauliX ^ 2 = 1 := by
  rw [sq, pauliX_mul_pauliX]

/-- `(σ^x)^{2p} = ((σ^x)^2)^p = I^p = I`（Lean 独自の手順の段。必要十分版の `NecSuf.pow_two_mul_of_sq_eq_one` に当たる）。 -/
theorem pauliX_pow_two_mul (p : ℕ) : pauliX ^ (2 * p) = 1 := by
  rw [pow_mul, pauliX_sq, one_pow]

/-- `(σ^x)^{2p+1} = (σ^x)^{2p}σ^x = Iσ^x = σ^x`（Lean 独自の手順の段。必要十分版の `NecSuf.pow_two_mul_add_one_of_sq_eq_one` に当たる）。 -/
theorem pauliX_pow_two_mul_add_one (p : ℕ) : pauliX ^ (2 * p + 1) = pauliX := by
  rw [pow_succ, pauliX_pow_two_mul p, one_mul]

/-- **`exp(t σ^x) = cosh(t) I + sinh(t) σ^x`（Lean 独自の手順。人手の「`B_τ` の冪」〜「部分和の成分の極限」と 1 対 1 でない）。**

指数級数を偶数次の項 `t^{2p}/(2p)! · I` と奇数次の項 `t^{2p+1}/(2p+1)! · σ^x` に分け、
それぞれの和が `cosh t`・`sinh t` であることを代入する。偶数次の項・奇数次の項・足し直しと極限の一意性の 3 段は、
必要十分版 `NecSuf.exp_series_sum_of_sq_eq_one` の手順 1・手順 2・手順 3 に当たる。最後の極限の一意性は、人手の
「部分和の成分の極限」の結論の行どおり、四つの成分へ `scalar_limit_is_unique` の `K = ℂ` の具体版
`complex_scalar_limit_is_unique` を当てて読む（必要十分版は行列の列の極限の一意性で読む）。 -/
theorem exp_smul_pauliX_eq_cosh_add_sinh (t : ℂ) :
    exp (t • pauliX) = Complex.cosh t • (1 : Matrix (Fin 2) (Fin 2) ℂ)
      + Complex.sinh t • pauliX := by
  -- 偶数次の項: `((2p)!)^{-1}(tσ^x)^{2p} = (t^{2p}/(2p)!) I`
  have heven : HasSum (fun p : ℕ => (((2 * p).factorial : ℂ))⁻¹ • (t • pauliX) ^ (2 * p))
      (Complex.cosh t • (1 : Matrix (Fin 2) (Fin 2) ℂ)) := by
    refine ((Complex.hasSum_cosh t).smul_const (1 : Matrix (Fin 2) (Fin 2) ℂ)).congr_fun
      fun p => ?_
    rw [smul_pow, pauliX_pow_two_mul p, smul_smul, div_eq_inv_mul]
  -- 奇数次の項: `((2p+1)!)^{-1}(tσ^x)^{2p+1} = (t^{2p+1}/(2p+1)!) σ^x`
  have hodd : HasSum (fun p : ℕ => (((2 * p + 1).factorial : ℂ))⁻¹ • (t • pauliX) ^ (2 * p + 1))
      (Complex.sinh t • pauliX) := by
    refine ((Complex.hasSum_sinh t).smul_const pauliX).congr_fun fun p => ?_
    rw [smul_pow, pauliX_pow_two_mul_add_one p, smul_smul, div_eq_inv_mul]
  -- 偶数次と奇数次を足し直す
  have hall := HasSum.even_add_odd
    (f := fun k : ℕ => ((k.factorial : ℂ))⁻¹ • (t • pauliX) ^ k) heven hodd
  -- 人手の「部分和の成分の極限」の結論の行: 部分和 `S_N` の `(i,j)` 成分は、`exp_converges` (1b) より `exp(tσ^x)_{ij}` へ、
  -- 上の足し直しより右辺の `(i,j)` 成分へ収束するので、四つの成分へ `scalar_limit_is_unique`（`K = ℂ`）を同時に適用する。
  -- 行列は成分で定まる
  ext i j
  exact complex_scalar_limit_is_unique
    ((exp_converges (t • pauliX)).2.1 i j)
    (((Pi.hasSum.mp (Pi.hasSum.mp hall i) j).tendsto_sum_nat.comp (Filter.tendsto_add_atTop_nat 1)).congr fun N => by
      simp only [Function.comp_apply, matrixExpPartialSum, Matrix.sum_apply])

/-- `exp(t σ^x) = !![cosh t, sinh t; sinh t, cosh t]`（`I, σ^x` の成分を書き下す。Lean 独自の手順の段）。 -/
theorem exp_smul_pauliX (t : ℂ) :
    exp (t • pauliX) =
      !![Complex.cosh t, Complex.sinh t; Complex.sinh t, Complex.cosh t] := by
  rw [exp_smul_pauliX_eq_cosh_add_sinh]
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp [pauliX]

/-! ## `cosh K_2^*, sinh K_2^*` を `K_2` で書く -/

/-- 人手の中間目標「`exp(±K_2^*)` を `r` で書く」の `e^{-K_2^*} = r = (tanh K_2)^{1/2}`。
人手の 2 本の鎖（`exp(-2K_2^*) = t`、`(exp(-K_2^*))^2 = t`）と、`real_exp_positive` による非負性と平方根の一意性の段に対応する。 -/
theorem exp_neg_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.exp (-(Kstar K2)) = Real.sqrt (Real.tanh K2) := by
  have ht := tanh_pos h
  -- 人手の中間目標「`exp(±K_2^*)` を `r` で書く」の 1 本目の鎖: `exp(-2K_2^*) = t`
  have h2 : Real.exp (-2 * Kstar K2) = Real.tanh K2 :=
    calc Real.exp (-2 * Kstar K2)
        = Real.exp (-2 * (-(1 / 2) * Real.log (Real.tanh K2))) := by rw [Kstar]
                                                    -- `def_second_dual_coupling_constant`
      _ = Real.exp (Real.log (Real.tanh K2)) := by ring_nf
                                                    -- `-2·(-1/2) = 1`
      _ = Real.tanh K2 := Real.exp_log ht           -- `def_real_logarithm_positive` の `exp(log y) = y`
  -- 2 本目の鎖: `(exp(-K_2^*))^2 = exp(-K_2^*)exp(-K_2^*) = exp(-2K_2^*) = t`
  have hsq : Real.exp (-(Kstar K2)) ^ 2 = Real.tanh K2 :=
    calc Real.exp (-(Kstar K2)) ^ 2
        = Real.exp (-(Kstar K2)) * Real.exp (-(Kstar K2)) := sq _
                                                    -- 実数の二乗
      _ = Real.exp (-2 * Kstar K2) := by rw [← Real.exp_add]; ring_nf
                                                    -- `scalar_exp_product`（Lean は mathlib の `Real.exp_add`）
      _ = Real.tanh K2 := h2                        -- 直前の式
  -- `real_exp_positive` より `exp(-K_2^*) ≥ 0` で、その二乗は `t` なので、
  -- `sqrt_nonnegative_existence_uniqueness` の一意性と `definition_of_sqrt_r_positive` より `exp(-K_2^*) = r`
  rw [← hsq, Real.sqrt_sq (real_exp_positive _).le]

/-- 同じ中間目標の `e^{K_2^*} = 1/r`。人手の鎖 `exp(K_2^*) r = exp(K_2^*)exp(-K_2^*) = exp(0) = 1` と 1 対 1
（`exp(K_2^*)exp(-K_2^*) = exp(0)` の行は、Lean では `scalar_exp_product` の段と `K_2^* + (-K_2^*) = 0` の段に分かれる）。
`exp(K_2^*) r = 1` から `exp(K_2^*) = 1/r` へは `r = exp(-K_2^*) > 0`（`real_exp_positive`）で割る。 -/
theorem exp_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.exp (Kstar K2) = 1 / Real.sqrt (Real.tanh K2) := by
  have hr : Real.exp (Kstar K2) * Real.sqrt (Real.tanh K2) = 1 :=
    calc Real.exp (Kstar K2) * Real.sqrt (Real.tanh K2)
        = Real.exp (Kstar K2) * Real.exp (-(Kstar K2)) := by rw [exp_neg_Kstar h]
                                        -- `exp(-K_2^*) = r`
      _ = Real.exp (Kstar K2 + -(Kstar K2)) := real_scalar_exp_product _ _
                                        -- `scalar_exp_product`
      _ = Real.exp 0 := by rw [add_neg_cancel]
                                        -- `K_2^* + (-K_2^*) = 0`
      _ = 1 := real_scalar_exp_zero     -- `scalar_exp_zero`
  have hr0 : Real.sqrt (Real.tanh K2) ≠ 0 := by
    rw [← exp_neg_Kstar h]
    exact ne_of_gt (real_exp_positive _)
  exact (eq_div_iff hr0).2 hr

/-! ## `cosh K_2^*, sinh K_2^*` を `r` で、`1 ± t` を `exp(±K_2)` で書く -/

/-- 人手の中間目標「`exp(±K_2^*)` を `r` で書く」の後半の鎖: `cosh K_2^* = (1 + t)/(2r)`
（`t := tanh K_2`、`r := t^{1/2}`）。4 行の鎖と 1 対 1 である。 -/
theorem cosh_Kstar_eq {K2 : ℝ} (h : 0 < K2) :
    Real.cosh (Kstar K2) = (1 + Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
  have hr : 0 < Real.sqrt (Real.tanh K2) := Real.sqrt_pos.mpr (tanh_pos h)
  have hr2 : Real.sqrt (Real.tanh K2) ^ 2 = Real.tanh K2 := Real.sq_sqrt (tanh_pos h).le
  calc Real.cosh (Kstar K2)
      = (Real.exp (Kstar K2) + Real.exp (-(Kstar K2))) / 2 := Real.cosh_eq _
                                                    -- `def_cosh_sinh`
    _ = (1 / Real.sqrt (Real.tanh K2) + Real.sqrt (Real.tanh K2)) / 2 := by
        rw [exp_Kstar h, exp_neg_Kstar h]           -- `exp(K_2^*) = 1/r`、`exp(-K_2^*) = r` を同時に代入
    _ = (1 + Real.sqrt (Real.tanh K2) ^ 2) / (2 * Real.sqrt (Real.tanh K2)) := by
        field_simp                                  -- 分子・分母に `r` を掛ける
    _ = (1 + Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
        rw [hr2]                                    -- `r^2 = t`

/-- 同じ中間目標の `sinh K_2^* = (1 - t)/(2r)`。4 行の鎖と 1 対 1 である。 -/
theorem sinh_Kstar_eq {K2 : ℝ} (h : 0 < K2) :
    Real.sinh (Kstar K2) = (1 - Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
  have hr : 0 < Real.sqrt (Real.tanh K2) := Real.sqrt_pos.mpr (tanh_pos h)
  have hr2 : Real.sqrt (Real.tanh K2) ^ 2 = Real.tanh K2 := Real.sq_sqrt (tanh_pos h).le
  calc Real.sinh (Kstar K2)
      = (Real.exp (Kstar K2) - Real.exp (-(Kstar K2))) / 2 := Real.sinh_eq _
                                                    -- `def_cosh_sinh`
    _ = (1 / Real.sqrt (Real.tanh K2) - Real.sqrt (Real.tanh K2)) / 2 := by
        rw [exp_Kstar h, exp_neg_Kstar h]           -- `exp(K_2^*) = 1/r`、`exp(-K_2^*) = r` を同時に代入
    _ = (1 - Real.sqrt (Real.tanh K2) ^ 2) / (2 * Real.sqrt (Real.tanh K2)) := by
        field_simp                                  -- 分子・分母に `r` を掛ける
    _ = (1 - Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
        rw [hr2]                                    -- `r^2 = t`

/-- 同じ中間目標の `1 + t = exp(K_2)/cosh K_2`。3 行の鎖と 1 対 1 である
（`cosh K_2 > 0` は `cosh_sinh_basic_properties` (3)）。 -/
theorem one_add_tanh_eq {K2 : ℝ} (h : 0 < K2) :
    1 + Real.tanh K2 = Real.exp K2 / Real.cosh K2 := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc 1 + Real.tanh K2
      = 1 + Real.sinh K2 / Real.cosh K2 := by rw [Real.tanh_eq_sinh_div_cosh]
                                                    -- `def_positive_coupling_tanh`
    _ = (Real.cosh K2 + Real.sinh K2) / Real.cosh K2 := by
        field_simp                                  -- 通分
    _ = Real.exp K2 / Real.cosh K2 := by
        rw [(cosh_sinh_basic_properties_1 K2).2.1.1] -- `cosh_sinh_basic_properties` (1)

/-- 同じ中間目標の `1 - t = exp(-K_2)/cosh K_2`。3 行の鎖と 1 対 1 である。 -/
theorem one_sub_tanh_eq {K2 : ℝ} (h : 0 < K2) :
    1 - Real.tanh K2 = Real.exp (-K2) / Real.cosh K2 := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc 1 - Real.tanh K2
      = 1 - Real.sinh K2 / Real.cosh K2 := by rw [Real.tanh_eq_sinh_div_cosh]
                                                    -- `def_positive_coupling_tanh`
    _ = (Real.cosh K2 - Real.sinh K2) / Real.cosh K2 := by
        field_simp                                  -- 通分
    _ = Real.exp (-K2) / Real.cosh K2 := by
        rw [(cosh_sinh_basic_properties_1 K2).1.1]  -- `cosh_sinh_basic_properties` (1)

/-! ## 前因子 `q/(2r) = cosh K_2` -/

/-- 人手の中間目標「前因子 `q/(2r) = cosh K_2`」（`q := (2s_2)^{1/2}`、`r := (tanh K_2)^{1/2}`）。
準備の `q > 0` は、人手どおり `K_2^* > 0`（`def_second_dual_coupling_constant`）から
`indexed_hyperbolic_abbreviations_positive` を当てて得る `s_2 > 0` による。人手の 9 行の鎖は `hsq` の `calc`、
最後の段（`q/(2r) > 0`・`cosh K_2 > 0` と二乗の一致から等号。人手 `cosh_sinh_basic_properties` (4)。具体版が無いので
mathlib の `pow_left_inj₀`）は末尾の 1 行である。人手の `K_1` 側の略記はこの主張に現れないので、`K_1 := K_2` として当てる。 -/
theorem sqrt_two_s2_div_two_sqrt_tanh {K2 : ℝ} (h : 0 < K2) :
    Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2)) = Real.cosh K2 := by
  have hKs : 0 < Kstar K2 := Kstar_pos h            -- `def_second_dual_coupling_constant` の `K_2^* ∈ ℝ_{>0}`
  -- `indexed_hyperbolic_abbreviations_positive` より `s_2 > 0`
  have hs2 : 0 < Real.sinh (2 * K2) :=
    (indexedHyperbolicAbbreviations_pos h h hKs hKs).2.2.2.2.2.1
  have hq : 0 < Real.sqrt (2 * Real.sinh (2 * K2)) := Real.sqrt_pos.mpr (by linarith)
  have hq2 : Real.sqrt (2 * Real.sinh (2 * K2)) ^ 2 = 2 * Real.sinh (2 * K2) := Real.sq_sqrt (by linarith)
  have ht : 0 < Real.tanh K2 := tanh_pos h
  have hr : 0 < Real.sqrt (Real.tanh K2) := Real.sqrt_pos.mpr ht
  have hr2 : Real.sqrt (Real.tanh K2) ^ 2 = Real.tanh K2 := Real.sq_sqrt ht.le
  have h3 := cosh_sinh_basic_properties_3 h
  have hs : Real.sinh K2 ≠ 0 := h3.2.ne'
  have hc : 0 < Real.cosh K2 := h3.2.trans h3.1
  have hsq : (Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2))) ^ 2
      = Real.cosh K2 ^ 2 :=
    calc (Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2))) ^ 2
        = Real.sqrt (2 * Real.sinh (2 * K2)) ^ 2 / (4 * Real.sqrt (Real.tanh K2) ^ 2) := by
          ring                                      -- 分数の二乗
      _ = 2 * Real.sinh (2 * K2) / (4 * Real.sqrt (Real.tanh K2) ^ 2) := by
          rw [hq2]                                  -- `q^2 = 2s_2`
      _ = 2 * Real.sinh (2 * K2) / (4 * Real.tanh K2) := by
          rw [hr2]                                  -- `r^2 = t`
      _ = 2 * (2 * Real.sinh (2 * K2 / 2) * Real.cosh (2 * K2 / 2)) / (4 * Real.tanh K2) := by
          rw [← sinh_eq_two_sinh_half_mul_cosh_half] -- `sinh_double_angle_formula` を `x = 2K_2` へ当てた
      _ = 2 * (2 * Real.sinh K2 * Real.cosh K2) / (4 * Real.tanh K2) := by
          rw [show 2 * K2 / 2 = K2 by ring]         -- `2K_2/2 = K_2`
      _ = Real.sinh K2 * Real.cosh K2 / Real.tanh K2 := by
          ring                                      -- `2·2 = 4` で約分
      _ = Real.sinh K2 * Real.cosh K2 * (Real.cosh K2 / Real.sinh K2) := by
          rw [Real.tanh_eq_sinh_div_cosh, div_div_eq_mul_div, mul_div_assoc]
                                                    -- `def_positive_coupling_tanh` の `t = sinh K_2/cosh K_2`
      _ = Real.cosh K2 ^ 2 := by
          field_simp                                -- `sinh K_2 ≠ 0` で約分
  exact (pow_left_inj₀ (div_pos hq (by linarith)).le hc.le two_ne_zero).1 hsq
                                                    -- `cosh_sinh_basic_properties` (4)

/-- 人手の中間目標「示すべき 2 つの等式」の 1 つ目 `q cosh K_2^* = e^{K_2}`。人手の 5 行の鎖と 1 対 1 である。 -/
theorem sqrt_two_s2_mul_cosh_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) = Real.exp K2 := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2)
      = Real.sqrt (2 * Real.sinh (2 * K2)) * ((1 + Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2))) := by
        rw [cosh_Kstar_eq h]                        -- `cosh K_2^* = (1+t)/(2r)`
    _ = Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2)) * (1 + Real.tanh K2) := by
        ring                                        -- 積の並べ替え
    _ = Real.cosh K2 * (1 + Real.tanh K2) := by
        rw [sqrt_two_s2_div_two_sqrt_tanh h]        -- `q/(2r) = cosh K_2`
    _ = Real.cosh K2 * (Real.exp K2 / Real.cosh K2) := by
        rw [one_add_tanh_eq h]                      -- `1+t = exp(K_2)/cosh K_2`
    _ = Real.exp K2 := by
        field_simp                                  -- `cosh K_2 ≠ 0` で約分

/-- 人手の中間目標「示すべき 2 つの等式」の 2 つ目 `q sinh K_2^* = e^{-K_2}`。人手の 5 行の鎖と 1 対 1 である。 -/
theorem sqrt_two_s2_mul_sinh_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) = Real.exp (-K2) := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2)
      = Real.sqrt (2 * Real.sinh (2 * K2)) * ((1 - Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2))) := by
        rw [sinh_Kstar_eq h]                        -- `sinh K_2^* = (1-t)/(2r)`
    _ = Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2)) * (1 - Real.tanh K2) := by
        ring                                        -- 積の並べ替え
    _ = Real.cosh K2 * (1 - Real.tanh K2) := by
        rw [sqrt_two_s2_div_two_sqrt_tanh h]        -- `q/(2r) = cosh K_2`
    _ = Real.cosh K2 * (Real.exp (-K2) / Real.cosh K2) := by
        rw [one_sub_tanh_eq h]                      -- `1-t = exp(-K_2)/cosh K_2`
    _ = Real.exp (-K2) := by
        field_simp                                  -- `cosh K_2 ≠ 0` で約分

/-! ## 2×2 の転送行列 -/

/-- 原文の `A_{ij} = exp(K_2 ς_i ς_j)`（`ς_1 = +1, ς_2 = -1`）。 -/
noncomputable def twoByTwo (K2 : ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  Matrix.of fun i j => Complex.exp (K2 * sgnC i * sgnC j)

/-- 人手 `two_by_two_transfer_identity` の略記の取り決めでの `A` の成分 `A_{ij} = (exp(K_2(ς_iς_j)))_ℂ`
（複素行列の成分に書いた実数 `a` は `a_ℂ`）。Lean の `twoByTwo` は成分を `exp((K_2)_ℂ ς_i ς_j)`（`ς` は `sgnC`）と書くので、
その読み替え: `complex_exp_of_real_argument`（本文のこのブロックはこの主張を引かず、読み替えは本文の行ではないので、具体版 `complex_exp_of_real_argument` ではなく mathlib の `Complex.ofReal_exp` で受ける）と `real_inclusion_preserves_product`
（`real_inclusion_mul` を 2 回）。積の並べ方 `((K_2)_ℂ ς_i)ς_j = (K_2)_ℂ(ς_iς_j)` は ℂ の積の結合律。 -/
theorem twoByTwo_apply_eq_real_inclusion (K2 : ℝ) (i j : Fin 2) :
    twoByTwo (K2 : ℂ) i j = ((Real.exp (K2 * (sgn i * sgn j)) : ℝ) : ℂ) :=
  calc twoByTwo (K2 : ℂ) i j
      = Complex.exp ((K2 : ℂ) * ((sgn i : ℝ) : ℂ) * ((sgn j : ℝ) : ℂ)) := rfl -- `A` の成分（`ς` は `sgnC`）
    _ = Complex.exp ((K2 : ℂ) * (((sgn i : ℝ) : ℂ) * ((sgn j : ℝ) : ℂ))) := by
        rw [mul_assoc]                                                      -- ℂ の積の結合律
    _ = Complex.exp ((K2 : ℂ) * ((sgn i * sgn j : ℝ) : ℂ)) := by
        rw [real_inclusion_mul]                                             -- `real_inclusion_preserves_product`
    _ = Complex.exp (((K2 * (sgn i * sgn j) : ℝ) : ℂ)) := by
        rw [real_inclusion_mul]                                             -- `real_inclusion_preserves_product`
    _ = ((Real.exp (K2 * (sgn i * sgn j)) : ℝ) : ℂ) :=
        (Complex.ofReal_exp _).symm                                         -- `complex_exp_of_real_argument`

/-- 人手の中間目標「結論」の 1 行目: `A = !![(exp K_2)_ℂ, (exp(-K_2))_ℂ; (exp(-K_2))_ℂ, (exp K_2)_ℂ]`
（`A` の定義と主張の記法の約束）。成分の読み方は `twoByTwo_apply_eq_real_inclusion`、`ς_1ς_1 = ς_2ς_2 = 1`・
`ς_1ς_2 = ς_2ς_1 = -1` は実数の積。 -/
theorem twoByTwo_eq_real_inclusion (K2 : ℝ) :
    twoByTwo (K2 : ℂ)
      = !![((Real.exp K2 : ℝ) : ℂ), ((Real.exp (-K2) : ℝ) : ℂ);
           ((Real.exp (-K2) : ℝ) : ℂ), ((Real.exp K2 : ℝ) : ℂ)] := by
  ext i j
  rw [twoByTwo_apply_eq_real_inclusion]
  fin_cases i <;> fin_cases j <;> simp [sgn]

/-- 人手の「部分和の成分の極限」の後の式（`exp(τσ^x)` の成分の形）:
`exp(τσ^x) = !![(cosh τ)_ℂ, (sinh τ)_ℂ; (sinh τ)_ℂ, (cosh τ)_ℂ]`（`τ ∈ ℝ`）。
人手は部分和の成分の極限としてこの形を直接得る。Lean は `t ∈ ℂ` の `exp_smul_pauliX` に `t = τ_ℂ` を代入し、
`cosh(τ_ℂ) = (cosh τ)_ℂ`・`sinh(τ_ℂ) = (sinh τ)_ℂ`（`Complex.ofReal_cosh`・`Complex.ofReal_sinh`）で読み替える
（人手の手順と 1 対 1 でない）。 -/
theorem exp_real_smul_pauliX (τ : ℝ) :
    exp ((τ : ℂ) • pauliX)
      = !![((Real.cosh τ : ℝ) : ℂ), ((Real.sinh τ : ℝ) : ℂ);
           ((Real.sinh τ : ℝ) : ℂ), ((Real.cosh τ : ℝ) : ℂ)] := by
  rw [exp_smul_pauliX, Complex.ofReal_cosh, Complex.ofReal_sinh]

/-- 人手の「`τ = K_2^*` として」の 4 行の鎖:
`(2s_2)^{1/2} exp(K_2^*σ^x) = q_ℂ exp(B_{K_2^*}) = q_ℂ !![(cosh K_2^*)_ℂ, …] = !![q_ℂ(cosh K_2^*)_ℂ, …]
= !![(q cosh K_2^*)_ℂ, …]`（`q := (2s_2)^{1/2}`）。1 行目（主張の記法の約束）は Lean では書き方そのもので段は無い。 -/
theorem sqrt_two_s2_smul_exp_Kstar_pauliX (K2 : ℝ) :
    ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX)
      = !![((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ)] :=
  calc ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX)
      = ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) •
          !![((Real.cosh (Kstar K2) : ℝ) : ℂ), ((Real.sinh (Kstar K2) : ℝ) : ℂ);
             ((Real.sinh (Kstar K2) : ℝ) : ℂ), ((Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        rw [exp_real_smul_pauliX]                     -- 直前の式に `τ = K_2^*` を代入
    _ = !![((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        ext i j                                       -- `def_matrix_scalar_multiple`
        fin_cases i <;> fin_cases j <;> rfl
    _ = !![((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        rw [real_inclusion_mul, real_inclusion_mul]   -- `real_inclusion_preserves_product`

/-- **原文 `two_by_two_transfer_identity`。** 人手の中間目標「結論」の 3 行の鎖と 1 対 1 である。 -/
theorem two_by_two_transfer_identity {K2 : ℝ} (h : 0 < K2) :
    twoByTwo (K2 : ℂ)
      = ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX) :=
  calc twoByTwo (K2 : ℂ)
      = !![((Real.exp K2 : ℝ) : ℂ), ((Real.exp (-K2) : ℝ) : ℂ);
           ((Real.exp (-K2) : ℝ) : ℂ), ((Real.exp K2 : ℝ) : ℂ)] :=
        twoByTwo_eq_real_inclusion K2                 -- `A` の定義と主張の記法の約束
    _ = !![((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        rw [sqrt_two_s2_mul_cosh_Kstar h, sqrt_two_s2_mul_sinh_Kstar h]
                                                      -- 示すべき 2 つの等式を四つの成分へ同時に代入
    _ = ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX) :=
        (sqrt_two_s2_smul_exp_Kstar_pauliX K2).symm   -- 上で求めた `(2s_2)^{1/2}exp(K_2^*σ^x)` の成分

end Ising2D
