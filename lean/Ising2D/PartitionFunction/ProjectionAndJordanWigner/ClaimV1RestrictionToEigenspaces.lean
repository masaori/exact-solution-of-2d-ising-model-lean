/-
# `V_1` の `𝓕^{(+)}` への制限

対応する人手証明（正本は `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`）:

* `transfer_matrix_006_claim_V1_restriction_to_eigenspaces`
  （ラベル **`V1_restriction_to_eigenspaces`**）
  — `f ∈ 𝓕^{(+)}` なら `V_1 f = V_1^{(+)} f`（`Ising2D.V1_restriction_to_eigenspaces`。
  `V_1` は `def_transfer_matrix` の `V_1`、`V_1^{(+)}` は `def_V1_plus` の `V1plus`）

## 人手の Step との対応

* 記号の固定の `V_1 = exp(G)` → `Ising2D.V1_in_Z_Y_epsilon`（`PartitionFunction/ProjectionAndJordanWigner/ClaimV1InZYEpsilon.lean`）。
* Step 1（`ε` と `Z_m`, `Y_m` の反交換）→ 下の `V1_restriction_epsilon_anticomm_Z` / `V1_restriction_epsilon_anticomm_Y`
  （`tensor_anticommutation_from_single_site` の具体版 `Ising2D.siteProd_anticomm_of_single_site` を `X = ε`, `Y = Z_m`（`Y_m`）に）。
  `ε` のクロネッカー積の表示は `V1_in_Z_Y_epsilon` の証明 Step 1 と同じ有限帰納法 `epsilon_eq_siteProd_pauliX_by_induction`、
  `Z_m`, `Y_m` のクロネッカー積の表示は Lean の `Z`, `Y` の定義そのものである。
* Step 2（`ε` と `Y_aZ_b`, `εW`, `G`, `G^{(+)}` の可換性）→ `V1_restriction_epsilon_commute_H1JordanWigner` と、
  `V1fixed_generator_mulVec_mem_sector` の証明の中の `G^{(+)}` の段（`Y_aZ_b` との可換性は `commute_of_two_anticomm`）。
* Step 3〜6 → 下の `mulVec_mem_sector_of_commute_epsilon` から `V1_mulVec_eq_V1pm` まで。Step 3 の主張（`W`, `G`, `G^{(+)}` の三つの不変性）は
  `V1_restriction_sector_invariance` にまとめる。
  Step 6 の `exp` への持ち上げは `end_preserves_matrix_exponential`（`Ising2D.end_preserves_matrix_exponential`）を `A = G`, `A = G^{(+)}` に当てる。

Step 3〜6 の補題は、`ε` の固有値 `η` と境界項の係数 `ηsign` を引数にもつ一般形で書いてある
（`η = 1`, `ηsign = -1` が人手の `𝓕^{(+)}` と `H_1^{(+)}`）。一般形のまま残すのは、人手の本文から
参照用ノート `structured-latex/notes/minus_sector_not_adopted.ts` へ退避した `(−)` セクターの議論
（`RoutesNotAdopted/MinusSector/ClaimSectorReplacementOfV1.lean`）の形式化の記録も同じ補題を使うためである。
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

namespace Ising2D

open Matrix Filter Topology

variable {M : ℕ}

/-! ## `V_1` の固有空間への制限

以下は人手本文 `V1_restriction_to_eigenspaces` の Step 3--6 を、同じ順序で
固有ベクトルへの `\hat{A} = end(A)` の作用として具体化する。冪の一致を射影子の一般定理へ委ねない。 -/

/-- 人手本文 Step 1: `ε Z_m = -Z_m ε`。`tensor_anticommutation_from_single_site` を `X = ε = σ^x⊠⋯⊠σ^x`,
`Y = Z_m = σ^x⊠⋯⊠σ^x⊠σ^z⊠I⊠⋯⊠I` に当てる。 -/
theorem V1_restriction_epsilon_anticomm_Z (m : Fin M) : epsilon M * Z m = -(Z m * epsilon M) := by
  -- 第 `m` 因子の組 `(σ^x, σ^z)`: `pauli_matrix_products` の `σ^zσ^x = -σ^xσ^z` より反可換
  have hj : jwFamily m pauliZ m * pauliX = -(pauliX * jwFamily m pauliZ m) := by
    rw [jwFamily_self, pauliZ_mul_pauliX]
  -- 第 `k` 因子（`k ≠ m`）の組: `k < m` なら `(σ^x, σ^x)`、`k > m` なら `(σ^x, I)` で可換
  have hcomm : ∀ i, i ≠ m → jwFamily m pauliZ i * pauliX = pauliX * jwFamily m pauliZ i := by
    intro i hi
    rcases Nat.lt_or_gt_of_ne (fun hv => hi (Fin.ext hv)) with h | h
    · rw [jwFamily_of_lt h]                                    -- `σ^xσ^x = σ^xσ^x`
    · rw [jwFamily_of_gt h, Matrix.one_mul, Matrix.mul_one]    -- `Iσ^x = σ^xI`
  have h := siteProd_anticomm_of_single_site (fun _ => pauliX) (jwFamily m pauliZ) m hj hcomm
                                                               -- `tensor_anticommutation_from_single_site`
  rw [epsilon_eq_siteProd_pauliX_by_induction, Z]              -- `ε`, `Z_m` のクロネッカー積の表示
  linear_combination (norm := module) h                        -- `[ε, Z_m]_+ = 0` すなわち `εZ_m = -Z_mε`

/-- 人手本文 Step 1: `ε Y_m = -Y_m ε`（第 `m` 因子の組が `(σ^x, σ^y)` で、`pauli_matrix_products` の `σ^yσ^x = -σ^xσ^y`）。 -/
theorem V1_restriction_epsilon_anticomm_Y (m : Fin M) : epsilon M * Y m = -(Y m * epsilon M) := by
  have hj : jwFamily m pauliY m * pauliX = -(pauliX * jwFamily m pauliY m) := by
    rw [jwFamily_self, pauliY_mul_pauliX]
  have hcomm : ∀ i, i ≠ m → jwFamily m pauliY i * pauliX = pauliX * jwFamily m pauliY i := by
    intro i hi
    rcases Nat.lt_or_gt_of_ne (fun hv => hi (Fin.ext hv)) with h | h
    · rw [jwFamily_of_lt h]                                    -- `σ^xσ^x = σ^xσ^x`
    · rw [jwFamily_of_gt h, Matrix.one_mul, Matrix.mul_one]    -- `Iσ^x = σ^xI`
  have h := siteProd_anticomm_of_single_site (fun _ => pauliX) (jwFamily m pauliY) m hj hcomm
                                                               -- `tensor_anticommutation_from_single_site`
  rw [epsilon_eq_siteProd_pauliX_by_induction, Y]              -- `ε`, `Y_m` のクロネッカー積の表示
  linear_combination (norm := module) h

/-- 人手本文 Step 2: `ε` は各 `Y_mZ_{m+1}`、`εW` と可換なので、`G` の括弧の中の `Σ Y_mZ_{m+1} − εW`
（Lean の `H1JordanWigner`）とも可換。 -/
theorem V1_restriction_epsilon_commute_H1JordanWigner : Commute (epsilon M) (H1JordanWigner M) := by
  rw [H1JordanWigner]
  refine Commute.sum_right _ _ _ fun m _ => ?_
  -- `ε(Y_aZ_b) = (Y_aZ_b)ε`（Step 1 を 2 回）
  have hYZ : Commute (epsilon M) (Y m * Z (nextSite m)) :=
    commute_of_two_anticomm (V1_restriction_epsilon_anticomm_Y m)
      (V1_restriction_epsilon_anticomm_Z (nextSite m))
  split_ifs
  · -- `ε(εW) = ε(Wε) = (εW)ε`
    rw [mul_assoc]
    exact ((Commute.refl (epsilon M)).mul_right hYZ).neg_right
  · exact hYZ

/-! ### `end` の性質の読み出し（`end_is_algebra_isomorphism`） -/

/-- 人手本文の「`\widehat{AB} = \hat{A}∘\hat{B}`」（`end_is_algebra_isomorphism` (2)）を値で書いたもの。 -/
theorem V1_restriction_endMap_mul_apply (A B : TensorPow M) (f : Conf M → ℂ) :
    endMap (A * B) f = endMap A (endMap B f) :=
  congrFun ((end_is_algebra_isomorphism M).2.1 A B) f

/-- 人手本文の「`A ↦ \hat{A}` は `ℂ`-線型」（`end_is_algebra_isomorphism` (1)）のスカラー倍を値で書いたもの。 -/
theorem V1_restriction_endMap_smul_apply (c : ℂ) (A : TensorPow M) (f : Conf M → ℂ) :
    endMap (c • A) f = c • endMap A f :=
  congrFun ((end_is_algebra_isomorphism M).1.2.1 c A) f

/-- 人手本文の「`A ↦ \hat{A}` は `ℂ`-線型」（`end_is_algebra_isomorphism` (1)）の和を、有限和へ繰り返したもの。 -/
theorem V1_restriction_endMap_sum_apply {ι : Type*} (s : Finset ι) (A : ι → TensorPow M)
    (f : Conf M → ℂ) : endMap (∑ i ∈ s, A i) f = ∑ i ∈ s, endMap (A i) f := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      -- `\hat{0} = \widehat{0·0} = 0·\hat{0} = 0`
      rw [Finset.sum_empty, Finset.sum_empty, ← zero_smul ℂ (0 : TensorPow M),
        V1_restriction_endMap_smul_apply, zero_smul]
  | insert a s ha ih =>
      rw [Finset.sum_insert ha, Finset.sum_insert ha,
        congrFun ((end_is_algebra_isomorphism M).1.1 _ _) f, Pi.add_apply, ih]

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
    (commute_of_two_anticomm (V1_restriction_epsilon_anticomm_Y m)
      (V1_restriction_epsilon_anticomm_Z (nextSite m))) hf

/-- 人手本文 Step 3 の `G`: Jordan--Wigner 生成子は `η`-固有空間を保つ。 -/
theorem V1JordanWigner_generator_mulVec_mem_sector {K1 η : ℂ} (_hM : 2 ≤ M)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap (epsilon M) (endMap ((Complex.I * K1) • H1JordanWigner M) f)
      = η • endMap ((Complex.I * K1) • H1JordanWigner M) f :=
  -- Step 2 の `εG = Gε`（`ε` と可換な元のスカラー倍）
  mulVec_mem_sector_of_commute_epsilon
    (V1_restriction_epsilon_commute_H1JordanWigner.smul_right (Complex.I * K1)) hf

/-- 人手本文 Step 3 の `G^{(+)}`（境界符号を一般の `ηsign` にした形）: 境界符号を固定した生成子も
`η`-固有空間を保つ。 -/
theorem V1fixed_generator_mulVec_mem_sector {K1 ηsign η : ℂ}
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap (epsilon M) (endMap ((Complex.I * K1) • H1 M ηsign) f)
      = η • endMap ((Complex.I * K1) • H1 M ηsign) f := by
  -- Step 2: `ε` は `G^{(+)}` の括弧の中（境界符号を一般の `ηsign` にした `Σ lastSign ηsign m • Y_mZ_{m+1}`）とも可換
  have hH1 : Commute (epsilon M) (H1 M ηsign) := by
    rw [H1]
    refine Commute.sum_right _ _ _ fun m _ => ?_
    exact (commute_of_two_anticomm (V1_restriction_epsilon_anticomm_Y m)
      (V1_restriction_epsilon_anticomm_Z (nextSite m))).smul_right _
  exact mulVec_mem_sector_of_commute_epsilon (hH1.smul_right (Complex.I * K1)) hf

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
theorem H1JordanWigner_mulVec_eq_H1 {ηsign η : ℂ} (hηsign : ηsign = -η)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap (H1JordanWigner M) f = endMap (H1 M ηsign) f := by
  rw [H1JordanWigner, H1, V1_restriction_endMap_sum_apply, V1_restriction_endMap_sum_apply]
  refine Finset.sum_congr rfl fun m _ => ?_
  by_cases hm : (m : ℕ) + 1 = M
  · rw [if_pos hm, lastSign_of_last hm, hηsign]
    have hWf := Y_mul_Z_next_mulVec_mem_sector m hf
    calc
      endMap (-(epsilon M * Y m * Z (nextSite m))) f
          = endMap ((-1 : ℂ) • (epsilon M * (Y m * Z (nextSite m)))) f := by
              rw [neg_one_smul, mul_assoc]
      _ = (-1 : ℂ) • endMap (epsilon M) (endMap (Y m * Z (nextSite m)) f) := by
              rw [V1_restriction_endMap_smul_apply, V1_restriction_endMap_mul_apply]  -- `end` の線型性と積の保存
      _ = (-1 : ℂ) • (η • endMap (Y m * Z (nextSite m)) f) := by rw [hWf]          -- Step 3
      _ = (-η) • endMap (Y m * Z (nextSite m)) f := by rw [smul_smul, neg_one_mul]
      _ = endMap ((-η) • (Y m * Z (nextSite m))) f :=
              (V1_restriction_endMap_smul_apply _ _ _).symm                          -- `end` の線型性
  · rw [if_neg hm, lastSign_of_not_last hm, one_smul]

/-- 人手本文 Step 4: 二つの指数生成子は `η`-固有ベクトルへの作用が一致する（`\hat{G}f = \hat{G}^{(+)}f`）。 -/
theorem V1_generators_mulVec_eq {K1 ηsign η : ℂ} (hηsign : ηsign = -η)
    {f : Conf M → ℂ} (hf : endMap (epsilon M) f = η • f) :
    endMap ((Complex.I * K1) • H1JordanWigner M) f
      = endMap ((Complex.I * K1) • H1 M ηsign) f := by
  rw [V1_restriction_endMap_smul_apply, V1_restriction_endMap_smul_apply,
    H1JordanWigner_mulVec_eq_H1 hηsign hf]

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
      have hABf : endMap A f = endMap B f := V1_generators_mulVec_eq hηsign hf   -- Step 4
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
    end_preserves_matrix_exponential A f
  -- `end_preserves_matrix_exponential`（`A = G^{(+)}`）と Step 5 の `S_N^{(+)} = S_N`: `‖S_N − β‖ → 0`
  have hβ : Tendsto (fun N => ‖WithLp.toLp 2 (S N - β)‖) atTop (𝓝 0) :=
    (end_preserves_matrix_exponential B f).congr fun N => by
      simp only [S]
      rw [V1_generator_partialSums_mulVec_eq hM hηsign hf N]
  -- `0 ≤ ‖α−β‖ ≤ ‖α−S_N‖ + ‖S_N−β‖ → 0`
  have hle : ∀ N, ‖WithLp.toLp 2 (α - β)‖ ≤ ‖WithLp.toLp 2 (S N - α)‖ + ‖WithLp.toLp 2 (S N - β)‖ := fun N =>
    calc ‖WithLp.toLp 2 (α - β)‖
        = ‖WithLp.toLp 2 ((α - S N) + (S N - β))‖ := by
          rw [sub_add_sub_cancel]                          -- `α − β = (α − S_N) + (S_N − β)`
      _ ≤ ‖WithLp.toLp 2 (α - S N)‖ + ‖WithLp.toLp 2 (S N - β)‖ := vector_norm_add_le _ _
                                                           -- 三角不等式（`matrix_norm_triangle_inequality` の `K^d` の (3)）
      _ = ‖WithLp.toLp 2 (S N - α)‖ + ‖WithLp.toLp 2 (S N - β)‖ := by
          -- `matrix_norm_triangle_inequality` の `K^d` の (2) を `c = −1` に取り、`|−1| = 1`
          rw [show α - S N = (-1 : ℂ) • (S N - α) by rw [neg_one_smul, neg_sub], vector_norm_smul,
            norm_neg, norm_one, one_mul]
  have hzero : ‖WithLp.toLp 2 (α - β)‖ = 0 :=
    le_antisymm (ge_of_tendsto' (by simpa using hα.add hβ) hle)
      (vector_norm_nonneg_and_eq_zero_iff _).1             -- `S_N → α` かつ `S_N → β`、ノルムの非負性
  -- ノルムの非退化性（`matrix_norm_triangle_inequality` の `K^d` の (1)）: `α − β = 0`、すなわち `α = β`
  have hαβ : α = β := sub_eq_zero.mp ((vector_norm_nonneg_and_eq_zero_iff _).2.1 hzero)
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
    rw [endMap_eq_mulVec, one_smul]
    exact hf
  rw [V1plus_eq_V1pm]
  exact V1_mulVec_eq_V1pm (η := 1) hM rfl hε

end Ising2D
