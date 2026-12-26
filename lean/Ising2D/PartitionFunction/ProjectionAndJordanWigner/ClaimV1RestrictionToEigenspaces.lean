/-
# `V_1` の `𝓕^{(+)}` への制限

対応する人手証明（正本は `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`）:

* `transfer_matrix_006_claim_V1_restriction_to_eigenspaces`
  （ラベル **`V1_restriction_to_eigenspaces`**）
  — `f ∈ 𝓕^{(+)}` なら `V_1 f = V_1^{(+)} f`（`Ising2D.V1_restriction_to_eigenspaces`。
  `V_1` は `def_transfer_matrix` の `V_1`、`V_1^{(+)}` は `def_V1_plus` の `V1plus`）

## 人手の Step との対応

* 記号の固定の `V_1 = exp(G)` → `Ising2D.V1_in_Z_Y_epsilon`（`PartitionFunction/ProjectionAndJordanWigner/ClaimV1InZYEpsilon.lean`）。
* Step 1（`ε` と `Z_m`, `Y_m` の反交換）→ 本文の主張 `epsilon_anticommutes_with_jordan_wigner_Z`・
  `epsilon_anticommutes_with_jordan_wigner_Y` の具体版 `epsilon_anticomm_Z`・`epsilon_anticomm_Y` を引く。
* Step 2（`ε` と `Y_aZ_b`, `εW`, `G`, `G^{(+)}` の可換性）→ `V1_restriction_epsilon_commute_YZ` の等号鎖、
  `V1_restriction_epsilon_commute_H1JordanWigner` と `V1fixed_generator_mulVec_mem_sector` の `G^{(+)}` の段。
* Step 3〜6 → 下の `mulVec_mem_sector_of_commute_epsilon` から `V1_mulVec_eq_V1pm` まで。Step 3 の主張（`W`, `G`, `G^{(+)}` の三つの不変性）は
  `V1_restriction_sector_invariance` にまとめる。
  Step 6 の `exp` への持ち上げは `end_preserves_matrix_exponential`（`Ising2D.end_preserves_matrix_exponential`）を `A = G`, `A = G^{(+)}` に当てる。

Step 3〜6 の補題は、`ε` の固有値 `η` と境界項の係数 `ηsign` を引数にもつ一般形で書いてある
（`η = 1`, `ηsign = -1` が人手の `𝓕^{(+)}` と `H_1^{(+)}`）。
人手の主張に対応する `V1_restriction_to_eigenspaces` は `η = 1` に特殊化した `(+)` だけの主張である。

人手は「両辺は `𝓕^{(+)}` から `𝓕` への写像として一致する」を `end` の制限の等号で述べる。
Lean では `def_end_iso` の `end`（`Ising2D.endMap`）の値の等号として、仮定 `f ∈ 𝓕^{(+)}`（`def_even_eigenvectors_of_epsilon` の
`Ising2D.evenEigenvectors`。定義は `εf = f`）のもとで述べる。人手 Step 3 の「`f ∈ 𝓕^{(+)}` すなわち `\hat{ε}f = f`」は、
`end_agrees_with_matrix_vector_product`（`Ising2D.endMap_eq_mulVec`）で `\hat{ε}f = εf` と読んで得る。
`end` の積・線型性は `end_is_algebra_isomorphism`（`Ising2D.end_is_algebra_isomorphism`）から読む。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimV1InZYEpsilon
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndIsAlgebraIsomorphism
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndAgreesWithMatrixVectorProduct
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndPreservesMatrixExponential
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.EvenEigenvectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne

namespace Ising2D

open Matrix Filter Topology

variable {M : ℕ}

/-! ## `V_1` の固有空間への制限

以下は人手本文 `V1_restriction_to_eigenspaces` の Step 2--6 を、同じ順序で
固有ベクトルへの `\hat{A} = end(A)` の作用として具体化する。冪の一致を射影子の一般定理へ委ねない。 -/

/-- 人手 Step 2 の `ε(Y_aZ_b) = (Y_aZ_b)ε` の等号鎖。Step 1 の二つの反交換を順に使う。 -/
theorem V1_restriction_epsilon_commute_YZ (a b : Fin M) :
    Commute (epsilon M) (Y a * Z b) := by
  show epsilon M * (Y a * Z b) = (Y a * Z b) * epsilon M
  calc epsilon M * (Y a * Z b)
      = (epsilon M * Y a) * Z b := (mat_mult_associative_tensorPow _ _ _).symm
    _ = (-(Y a * epsilon M)) * Z b := by rw [epsilon_anticomm_Y a]
    _ = -((Y a * epsilon M) * Z b) := neg_mul_matrix_tensorPow _ _
    _ = -(Y a * (epsilon M * Z b)) := by rw [mat_mult_associative_tensorPow]
    _ = -(Y a * (-(Z b * epsilon M))) := by rw [epsilon_anticomm_Z b]
    _ = -(-(Y a * (Z b * epsilon M))) := by rw [mul_neg_matrix_tensorPow]
    _ = Y a * (Z b * epsilon M) := neg_neg_tensorPow _
    _ = (Y a * Z b) * epsilon M := (mat_mult_associative_tensorPow _ _ _).symm

/-- 人手本文 Step 2: `ε` は各 `Y_mZ_{m+1}`、`εW` と可換なので、`G` の括弧の中の `Σ Y_mZ_{m+1} − εW`
（Lean の `H1JordanWigner`）とも可換。 -/
theorem V1_restriction_epsilon_commute_H1JordanWigner : Commute (epsilon M) (H1JordanWigner M) := by
  cases M with
  | zero => exact commute_zero_matrix_by_components _          -- 本文の範囲外の `M = 0`: `Fin 0` の上の和は零行列
  | succ r =>
    rw [H1JordanWigner]
    exact commuting_with_finite_sum_tensorPow r (epsilon (r + 1)) _ fun m => by
      -- `ε(Y_aZ_b) = (Y_aZ_b)ε`（Step 1 を 2 回）
      have hYZ : Commute (epsilon (r + 1)) (Y m * Z (nextSite m)) :=
        V1_restriction_epsilon_commute_YZ m (nextSite m)
      split_ifs
      · -- `ε(εW) = ε(Wε) = (εW)ε`
        rw [mat_mult_associative_tensorPow (epsilon (r + 1)) (Y m) (Z (nextSite m))]
        calc
          epsilon (r + 1) * (-(epsilon (r + 1) * (Y m * Z (nextSite m))))
              = -(epsilon (r + 1) * (epsilon (r + 1) * (Y m * Z (nextSite m)))) :=
                mul_neg_matrix_tensorPow _ _
          _ = -(epsilon (r + 1) * ((Y m * Z (nextSite m)) * epsilon (r + 1))) := by
                rw [hYZ.eq]
          _ = -((epsilon (r + 1) * (Y m * Z (nextSite m))) * epsilon (r + 1)) := by
                exact congrArg Neg.neg
                  (mat_mult_associative_tensorPow _ _ _).symm
          _ = (-(epsilon (r + 1) * (Y m * Z (nextSite m)))) * epsilon (r + 1) :=
                (neg_mul_matrix_tensorPow _ _).symm
      · exact hYZ.eq

/-! ### `end` の性質の読み出し（`end_is_algebra_isomorphism`） -/

/-- 人手本文の「`\widehat{AB} = \hat{A}∘\hat{B}`」（`end_is_algebra_isomorphism` (2)）を値で書いたもの。 -/
theorem V1_restriction_endMap_mul_apply (A B : TensorPow M) (f : Conf M → ℂ) :
    endMap (A * B) f = endMap A (endMap B f) :=
  congrFun ((end_is_algebra_isomorphism M).2.1 A B) f

/-- 人手本文の「`A ↦ \hat{A}` は `ℂ`-線型」（`end_is_algebra_isomorphism` (1)）のスカラー倍を値で書いたもの。 -/
theorem V1_restriction_endMap_smul_apply (c : ℂ) (A : TensorPow M) (f : Conf M → ℂ) :
    endMap (c • A) f = c • endMap A f :=
  congrFun ((end_is_algebra_isomorphism M).1.2.1 c A) f

/-- 人手本文の「`A ↦ \hat{A}` は `ℂ`-線型」（`end_is_algebra_isomorphism` (1)）の和を、有限和へ繰り返したもの。
本文の和は `m=1,…,M`（`M ≥ 2`）で空にならないので、空でない有限和について一点の和から帰納する。 -/
theorem V1_restriction_endMap_sum_apply {ι : Type*} (s : Finset ι) (hs : s.Nonempty)
    (A : ι → TensorPow M) (f : Conf M → ℂ) :
    endMap (∑ i ∈ s, A i) f = ∑ i ∈ s, endMap (A i) f := by
  induction hs using Finset.Nonempty.cons_induction with
  | singleton a =>
      rw [Finset.sum_singleton, Finset.sum_singleton]
  | cons a s ha _ ih =>
      rw [Finset.sum_cons, Finset.sum_cons,
        congrFun ((end_is_algebra_isomorphism M).1.1 _ _) f, ← ih]
      rfl                                                  -- 写像の和の値

/-- 人手本文 Step 3: `εA=Aε` なら、`\hat{A}` は `η`-固有空間を保つ。
`\hat{ε}(\hat{A}f) = \widehat{εA}f = \widehat{Aε}f = \hat{A}(\hat{ε}f) = \hat{A}(ηf) = η\hat{A}f`
（`end` が積を保つこと（`end_is_algebra_isomorphism` (2)）、Step 2 の `εA = Aε`、`f` は固有ベクトル、`\hat{A}` の線型性）。 -/
theorem mulVec_mem_sector_of_commute_epsilon {A : TensorPow M} {η : ℂ}
    (hA : Commute (epsilon M) A) {f : Conf M → ℂ}
    (hf : endMap (epsilon M) f = η • f) :
    endMap (epsilon M) (endMap A f) = η • endMap A f := by
  calc
    endMap (epsilon M) (endMap A f) = endMap (epsilon M * A) f :=
          (V1_restriction_endMap_mul_apply _ _ _).symm      -- `end` が積を保つこと
    _ = endMap (A * epsilon M) f := by rw [hA.eq]           -- Step 2 の `εA = Aε`
    _ = endMap A (endMap (epsilon M) f) :=
          V1_restriction_endMap_mul_apply _ _ _             -- `end` が積を保つこと
    _ = endMap A (η • f) := by rw [hf]
    _ = η • endMap A f := endMap_apply_smul _ _ _           -- `\hat{A}` の線型性

/-- 人手本文 Step 3 の `W`: 各 `Y_m Z_{m+1}` は `η`-固有空間を保つ。 -/
theorem Y_mul_Z_next_mulVec_mem_sector (m : Fin M) {η : ℂ} {f : Conf M → ℂ}
    (hf : endMap (epsilon M) f = η • f) :
    endMap (epsilon M) (endMap (Y m * Z (nextSite m)) f)
      = η • endMap (Y m * Z (nextSite m)) f := by
  exact mulVec_mem_sector_of_commute_epsilon
    (V1_restriction_epsilon_commute_YZ m (nextSite m)) hf

/-- 人手本文 Step 3 の `G`: Jordan--Wigner 生成子は `η`-固有空間を保つ。 -/
theorem V1JordanWigner_generator_mulVec_mem_sector {K1 η : ℂ} (_hM : 2 ≤ M)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap (epsilon M) (endMap ((Complex.I * K1) • H1JordanWigner M) f)
      = η • endMap ((Complex.I * K1) • H1JordanWigner M) f :=
  -- Step 2 の `εG = Gε`（`ε` と可換な元のスカラー倍）
  mulVec_mem_sector_of_commute_epsilon
    (mul_smul_comm_of_commute_tensorPow (Complex.I * K1) _ _
      V1_restriction_epsilon_commute_H1JordanWigner.eq) hf

/-- 人手本文 Step 3 の `G^{(+)}`（境界符号を一般の `ηsign` にした形）: 境界符号を固定した生成子も
`η`-固有空間を保つ。 -/
theorem V1fixed_generator_mulVec_mem_sector {K1 ηsign η : ℂ}
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap (epsilon M) (endMap ((Complex.I * K1) • H1 M ηsign) f)
      = η • endMap ((Complex.I * K1) • H1 M ηsign) f := by
  -- Step 2: `ε` は `G^{(+)}` の括弧の中（境界符号を一般の `ηsign` にした `Σ lastSign ηsign m • Y_mZ_{m+1}`）とも可換
  have hH1 : Commute (epsilon M) (H1 M ηsign) := by
    cases M with
    | zero => exact commute_zero_matrix_by_components _          -- 本文の範囲外の `M = 0`: `Fin 0` の上の和は零行列
    | succ r =>
      rw [H1]
      exact commuting_with_finite_sum_tensorPow r (epsilon (r + 1)) _ fun m =>
        mul_smul_comm_of_commute_tensorPow _ _ _
          (V1_restriction_epsilon_commute_YZ m (nextSite m)).eq
  exact mulVec_mem_sector_of_commute_epsilon
    (mul_smul_comm_of_commute_tensorPow (Complex.I * K1) _ _ hH1.eq) hf

/-- 人手本文 Step 3 の主張そのもの: `\hat{W}`, `\hat{G}`, `\hat{G}^{(+)}`（境界符号を一般の `ηsign` にした形）の三つが
そろって `η`-固有空間を保つ。`W` の段は `W` の各項 `Y_mZ_{m+1}` について述べる（境界項 `W = Y_{M}Z_1` はその `m = M` の場合）。
Step 5 は `G` の段をここから取り出して使う（Step 4 は `W` の段 `Y_mul_Z_next_mulVec_mem_sector` を直接引く）。 -/
theorem V1_restriction_sector_invariance {K1 ηsign η : ℂ} (hM : 2 ≤ M)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    (∀ m : Fin M, endMap (epsilon M) (endMap (Y m * Z (nextSite m)) f)
        = η • endMap (Y m * Z (nextSite m)) f) ∧
      endMap (epsilon M) (endMap ((Complex.I * K1) • H1JordanWigner M) f)
        = η • endMap ((Complex.I * K1) • H1JordanWigner M) f ∧
      endMap (epsilon M) (endMap ((Complex.I * K1) • H1 M ηsign) f)
        = η • endMap ((Complex.I * K1) • H1 M ηsign) f :=
  ⟨fun m => Y_mul_Z_next_mulVec_mem_sector m hf,
    V1JordanWigner_generator_mulVec_mem_sector hM hf,
    V1fixed_generator_mulVec_mem_sector hf⟩

/-- 人手本文 Step 4: 固有ベクトル上では Jordan--Wigner 生成子の境界行列 `ε` を
固有値 `η` へ置き換えられる（`\widehat{εW} = \hat{ε}∘\hat{W}`、Step 3 の `\hat{W}f ∈ 𝓕^{(η)}`、`end` の線型性）。 -/
theorem H1JordanWigner_mulVec_eq_H1 {ηsign η : ℂ} (hM : 2 ≤ M) (hηsign : ηsign = -η)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap (H1JordanWigner M) f = endMap (H1 M ηsign) f := by
  have hne : (Finset.univ : Finset (Fin M)).Nonempty :=
    ⟨⟨0, by omega⟩, Finset.mem_univ _⟩
  rw [H1JordanWigner, H1,
    V1_restriction_endMap_sum_apply _ hne,
    V1_restriction_endMap_sum_apply _ hne]
  refine Finset.sum_congr rfl fun m _ => ?_
  by_cases hm : (m : ℕ) + 1 = M
  · rw [if_pos hm, lastSign_of_last hm, hηsign]
    have hWf := Y_mul_Z_next_mulVec_mem_sector m hf
    calc
      endMap (-(epsilon M * Y m * Z (nextSite m))) f
          = endMap ((-1 : ℂ) • (epsilon M * (Y m * Z (nextSite m)))) f := by
              rw [neg_eq_neg_one_smul_tensorPow, mat_mult_associative_tensorPow]
                                                        -- `negation_is_scalar_multiple_by_minus_one`・`mat_mult_associative`
      _ = (-1 : ℂ) • endMap (epsilon M) (endMap (Y m * Z (nextSite m)) f) := by
              rw [V1_restriction_endMap_smul_apply, V1_restriction_endMap_mul_apply]  -- `end` の線型性と積の保存
      _ = (-1 : ℂ) • (η • endMap (Y m * Z (nextSite m)) f) := by rw [hWf]          -- Step 3
      _ = (-η) • endMap (Y m * Z (nextSite m)) f := by rw [vec_smul_smul_by_components, neg_one_mul]
      _ = endMap ((-η) • (Y m * Z (nextSite m))) f :=
              (V1_restriction_endMap_smul_apply _ _ _).symm                          -- `end` の線型性
  · -- 境界でない項は両辺で同じ。係数 `lastSign ηsign m = 1` は Lean だけの書き方で、`end` の線型性で外へ出して消す
    rw [if_neg hm, lastSign_of_not_last hm, V1_restriction_endMap_smul_apply, vec_one_smul_by_components]

/-- 人手本文 Step 4: 二つの指数生成子は `η`-固有ベクトルへの作用が一致する（`\hat{G}f = \hat{G}^{(+)}f`）。 -/
theorem V1_generators_mulVec_eq {K1 ηsign η : ℂ} (hM : 2 ≤ M) (hηsign : ηsign = -η)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap ((Complex.I * K1) • H1JordanWigner M) f
      = endMap ((Complex.I * K1) • H1 M ηsign) f := by
  rw [V1_restriction_endMap_smul_apply, V1_restriction_endMap_smul_apply,
    H1JordanWigner_mulVec_eq_H1 hM hηsign hf]

/-- 人手本文 Step 5: 固有空間の不変性（Step 3）と Step 4 を使い、`\hat{G}^n f = (\hat{G}^{(+)})^n f` を `n` の帰納法で示す。
写像の冪は `\hat{G}^0 := id`、`\hat{G}^{n+1} := \hat{G}^n ∘ \hat{G}`（Lean の `(endMap A)^[n]`、`Function.iterate_succ_apply`）。 -/
theorem V1_generators_pow_mulVec_eq {K1 ηsign η : ℂ} (hM : 2 ≤ M)
    (hηsign : ηsign = -η) {f : Conf M → ℂ}
    (hf : endMap (epsilon M) f = η • f) (n : ℕ) :
    (endMap ((Complex.I * K1) • H1JordanWigner M))^[n] f
      = (endMap ((Complex.I * K1) • H1 M ηsign))^[n] f := by
  let A : TensorPow M := (Complex.I * K1) • H1JordanWigner M
  let B : TensorPow M := (Complex.I * K1) • H1 M ηsign
  change (endMap A)^[n] f = (endMap B)^[n] f
  induction n generalizing f with
  | zero => rfl
  | succ n ih =>
      have hAf : endMap (epsilon M) (endMap A f) = η • endMap A f :=
        (V1_restriction_sector_invariance (K1 := K1) (ηsign := ηsign) hM hf).2.1  -- Step 3: `g := \hat{G}f ∈ 𝓕^{(η)}`
      have hABf : endMap A f = endMap B f := V1_generators_mulVec_eq hM hηsign hf   -- Step 4
      calc (endMap A)^[n + 1] f
          = (endMap A)^[n] (endMap A f) := Function.iterate_succ_apply _ _ _  -- 写像の冪の定義
        _ = (endMap B)^[n] (endMap A f) := ih hAf                    -- 帰納法の仮定を `g ∈ 𝓕^{(η)}` に適用
        _ = (endMap B)^[n] (endMap B f) := by rw [hABf]              -- Step 4 の `g = \hat{G}^{(+)}f`
        _ = (endMap B)^[n + 1] f := (Function.iterate_succ_apply _ _ _).symm  -- 写像の冪の定義

/-- 人手本文 Step 6: Step 5 を各 `n ∈ {0,…,N}` に適用すると、部分和 `S_N := Σ_{n=0}^{N} (1/n!)\hat{G}^n f` と
`S_N^{(+)}` は一致する。 -/
theorem V1_generator_partialSums_mulVec_eq {K1 ηsign η : ℂ} (hM : 2 ≤ M)
    (hηsign : ηsign = -η) {f : Conf M → ℂ}
    (hf : endMap (epsilon M) f = η • f) (N : ℕ) :
    (∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ •
        (endMap ((Complex.I * K1) • H1JordanWigner M))^[n] f)
      = ∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ •
        (endMap ((Complex.I * K1) • H1 M ηsign))^[n] f := by
  apply Finset.sum_congr rfl
  intro n _
  rw [V1_generators_pow_mulVec_eq hM hηsign hf n]

/-- `(a − b) + (b − c) = a − c`（ベクトルの成分ごとの計算）。 -/
private theorem V1_restriction_vec_sub_add_sub_cancel {ι : Type*} (a b c : ι → ℂ) : (a - b) + (b - c) = a - c := by
  funext i
  show (a i - b i) + (b i - c i) = a i - c i
  complex_by_components

/-- `a − b = (−1)(b − a)`（ベクトルの成分ごとの計算）。 -/
private theorem V1_restriction_vec_sub_eq_neg_one_smul_sub {ι : Type*} (a b : ι → ℂ) : a - b = (-1 : ℂ) • (b - a) := by
  funext i
  show a i - b i = (-1) * (b i - a i)
  complex_by_components

/-- `|−1| = 1`（実数の絶対値へ戻す）。 -/
private theorem V1_restriction_abs_neg_one : ‖(-1 : ℂ)‖ = 1 := by
  rw [← Complex.ofReal_one, ← Complex.ofReal_neg, abs_basic_properties_ofReal, abs_neg, abs_one]

/-- 人手本文 Step 6（`exp` への持ち上げ）。`end_preserves_matrix_exponential` を `A = G` と `A = G^{(+)}` に当てて
`(end(exp(G)))(f) = lim_N S_N`、`(end(exp(G^{(+)})))(f) = lim_N S_N^{(+)}` を得、Step 5 の `S_N = S_N^{(+)}` から、
同じ点列の二つの極限 `α, β` が等しいことを `matrix_norm_triangle_inequality` のノルムの非負性・三角不等式・非退化性
（`0 ≤ ‖α−β‖ ≤ ‖α−S_N‖ + ‖S_N−β‖ → 0`）で示す。ノルムは `def_matrix_norm` の `𝓕 = ℂ^{2^M}` のノルム
（Lean の `‖WithLp.toLp 2 ·‖`）である。`V_1 = exp(G)` は `V1_in_Z_Y_epsilon` による。 -/
theorem V1_mulVec_eq_V1pm {K1 : ℝ} {ηsign η : ℂ} (hM : 2 ≤ M)
    (hηsign : ηsign = -η) {f : Conf M → ℂ}
    (hf : endMap (epsilon M) f = η • f) :
    endMap (V1 M K1) f = endMap (V1pm M K1 ηsign) f := by
  let A : TensorPow M := (Complex.I * K1) • H1JordanWigner M
  let B : TensorPow M := (Complex.I * K1) • H1 M ηsign
  set α := endMap (NormedSpace.exp A) f
  set β := endMap (NormedSpace.exp B) f
  set S : ℕ → (Conf M → ℂ) := fun N =>
    ∑ n ∈ Finset.range (N + 1), ((Nat.factorial n : ℂ))⁻¹ • (endMap A)^[n] f
  -- `end_preserves_matrix_exponential`（`A = G`）: `‖S_N − α‖ → 0`
  have hα : Tendsto (fun N => ‖WithLp.toLp 2 (S N - α)‖) atTop (𝓝 0) :=
    (end_preserves_matrix_exponential A f).1
  -- `end_preserves_matrix_exponential`（`A = G^{(+)}`）と Step 5 の `S_N^{(+)} = S_N`: `‖S_N − β‖ → 0`
  have hβ : Tendsto (fun N => ‖WithLp.toLp 2 (S N - β)‖) atTop (𝓝 0) :=
    (end_preserves_matrix_exponential B f).1.congr fun N => by
      simp only [S]
      rw [V1_generator_partialSums_mulVec_eq hM hηsign hf N]
  -- `0 ≤ ‖α−β‖ ≤ ‖α−S_N‖ + ‖S_N−β‖ → 0`
  have hle : ∀ N, ‖WithLp.toLp 2 (α - β)‖ ≤ ‖WithLp.toLp 2 (S N - α)‖ + ‖WithLp.toLp 2 (S N - β)‖ := fun N =>
    calc ‖WithLp.toLp 2 (α - β)‖
        = ‖WithLp.toLp 2 ((α - S N) + (S N - β))‖ := by
          rw [V1_restriction_vec_sub_add_sub_cancel]                        -- `α − β = (α − S_N) + (S_N − β)`
      _ ≤ ‖WithLp.toLp 2 (α - S N)‖ + ‖WithLp.toLp 2 (S N - β)‖ := vector_norm_add_le _ _
                                                           -- 三角不等式（`matrix_norm_triangle_inequality` の `K^d` の (3)）
      _ = ‖WithLp.toLp 2 (S N - α)‖ + ‖WithLp.toLp 2 (S N - β)‖ := by
          -- `matrix_norm_triangle_inequality` の `K^d` の (2) を `c = −1` に取り、`|−1| = 1`
          rw [show α - S N = (-1 : ℂ) • (S N - α) from V1_restriction_vec_sub_eq_neg_one_smul_sub _ _,
            vector_norm_smul, V1_restriction_abs_neg_one, one_mul]
  have hzero : ‖WithLp.toLp 2 (α - β)‖ = 0 :=
    le_antisymm (ge_of_tendsto' (by simpa using hα.add hβ) hle)
      (vector_norm_nonneg_and_eq_zero_iff _).1             -- `S_N → α` かつ `S_N → β`、ノルムの非負性
  -- ノルムの非退化性（`matrix_norm_triangle_inequality` の `K^d` の (1)）: `α − β = 0`、すなわち `α = β`
  have hαβ : α = β := funext fun I =>
    (complex_sub_eq_zero_iff_by_components _ _).mp (congrFun ((vector_norm_nonneg_and_eq_zero_iff _).2.1 hzero) I)
  rw [V1_in_Z_Y_epsilon hM, V1pm]
  exact hαβ

/-- **人手本文 `V1_restriction_to_eigenspaces`**: `M_col ≥ 2` のとき、`f ∈ 𝓕^{(+)}`（`def_even_eigenvectors_of_epsilon`）なら
`(end(V_1))(f) = (end(V_1^{(+)}))(f)`（両辺は `𝓕^{(+)}` から `𝓕` への写像として一致する）。
Step 3〜6 の一般形を `η = 1`, `ηsign = -1` で使う。 -/
theorem V1_restriction_to_eigenspaces {K1 : ℝ} (hM : 2 ≤ M) {f : Conf M → ℂ}
    (hf : f ∈ evenEigenvectors M (by omega)) :
    endMap (V1 M K1) f = endMap (V1plus M K1) f := by
  -- 人手 Step 3 の「`f ∈ 𝓕^{(+)}` すなわち `\hat{ε}f = f`」: `𝓕^{(+)}` の定義の `εf = f` を
  -- `end_agrees_with_matrix_vector_product`（`\hat{ε}f = εf`）で読む
  have hε : endMap (epsilon M) f = (1 : ℂ) • f := by
    rw [endMap_eq_mulVec, vec_one_smul_by_components]
    exact hf
  rw [V1plus_eq_V1pm]
  exact V1_mulVec_eq_V1pm (η := 1) hM rfl hε

end Ising2D
