/-
# 具体版: `exp(X) Y exp(-X)` の級数展開（`Mat(2,ℂ)^{⊗M}` 上）

対応する人手証明のラベル: **`<matrix_exp_conjugation>`**（`structured-latex/content/005_exp_conjugation_proof.ts` の
`exp_conjugation_proof_010_theorem_matrix_exp_conjugation`）と `<exp_X_Y_exp_-X>`
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の `TV1_hatZ_hatY_006_claim_exp_conjugation`）。
入れ子交換子の二項展開は同じファイルの `<ad_binomial>`。

`<matrix_exp_conjugation>` の証明を `K = ℂ`, `n = 2^M` で、同じ段のまま追う。本文の `<matrix_exp_conjugation>`・`<ad_binomial>` は
任意の `n` の `Mat(n,K)` についての主張で、Lean の宣言は `Mat(2^M,ℂ)`（`TensorPow M`）に限る。使う側が `Mat(2^M,ℂ)` だけだからである。
ノルムは本文 `def_matrix_norm` のノルム（成分の絶対値の二乗和の平方根。Lean の Frobenius ノルム）で、収束 `A_N → A` は
`‖A_N − A‖ → 0` と書く。ノルムの性質は本文の `<matrix_norm_triangle_inequality>`・`<matrix_norm_submultiplicativity>` の具体版
（`matrix_norm_add_le`・`matrix_norm_smul`・`matrix_limit_unique`・`matrix_norm_submultiplicativity`）を引く。
必要十分版 `Ising2D/NecSuf/ExpConjugation.lean` は使わない。本ファイルの主張が必要十分版の特殊化としても得られることは
導出 `ClaimExpConjugationFromNecSuf.lean` が述べる。

人手証明との対応:

| 人手証明 | 本ファイル |
| --- | --- |
| `ad_X^0(Y) = Y`, `ad_X^{m+1}(Y) = [X, ad_X^m(Y)]`（`<ad_binomial>` の再帰） | `Ising2D.adPow` |
| `<ad_binomial>` の第 1 の等号 `[X,[X,…,[X,Y]…]] = ad_X^m(Y)` | `Ising2D.nestedComm_eq_adPow` |
| `<ad_binomial>` の証明の準備 `(-X)^l X = -(-X)^{l+1}` | `Ising2D.neg_pow_mul_self` |
| `<ad_binomial>` の `ad_X^m(Y) = Σ_k C(m,k) X^k Y (-X)^{m-k}`（帰納法とパスカルの公式。パスカルの公式は `Ising2D.ad_binomial_pascal`） | `Ising2D.adPow_eq_sum_choose` |
| `def_ad_X_matrix` (1) の `ad_X` とその反復、(2) の `Ad_g` | `Ising2D.adPow`・`Ising2D.adConj` |
| `<matrix_exp_conjugation>` の証明の冒頭 `S_N(X) → exp(X)`（`matrix_exp_series_converges` (1)） | `Ising2D.matExpPartialSum` / `matExpPartialSum_tendsto` |
| 同 Step 1 の `ad_X` の線型性と `exp(ad_X)(Y) = lim P_N`（`exp_converges` (2c)） | `Ising2D.matrix_exp_conjugation` の証明の前半 |
| 同 Step 1 の `P_N` | `Ising2D.adPartialSum` |
| 同 Step 2（積の同時収束。三角不等式と劣乗法性による評価を 2 回） | `Ising2D.tendsto_norm_mul_sub_of_tendsto` / `matExpPartialSum_conj_tendsto_of_series` |
| 同 Step 3（`Q_N` と `P_N` の有限和表示、`Q_N - P_N` を `D_N` 上の和へ） | `Ising2D.matExpPartialSum_conj_eq` / `adPartialSum_eq` / `matExpPartialSum_conj_sub_adPartialSum` |
| 同 Step 4（項ごとのノルム評価 `‖X^p Y (-X)^q‖ ≤ a^{p+q} ‖Y‖`） | `Ising2D.norm_pow_le_of_pos` / `norm_neg_pow` / `norm_pow_mul_le` / `norm_mul_neg_pow_le` / `norm_pow_mul_mul_neg_pow_le` |
| 同 Step 5（`D_N ⊂ A_N ∪ B_N` と `‖Q_N - P_N‖ ≤ 2‖Y‖E(a)R_L(a) → 0`。`real_exp_series_converges` (2)(3)） | `Ising2D.matrix_norm_finset_sum_le` / `sum_corner_le` / `matExpPartialSum_conj_sub_adPartialSum_tendsto_zero_of_tail` |
| 同 Step 6（`P_N → exp(X) Y exp(-X)`、極限の一意性で `= exp(ad_X)(Y)`） | `Ising2D.adPartialSum_tendsto` と `matrix_exp_conjugation` |
| 同 Step 7（`exp(X) exp(-X) = I = exp(-X) exp(X)`。`theorem_exp_product` と `theorem_exp_zero`） | `Ising2D.matExp_mul_matExp_neg` |
| 同 Step 7 の「逆行列の定義により `exp(X)` は正則で `exp(X)^{-1} = exp(-X)`」 | `Ising2D.matExpUnitsOfExpProduct` |
| 同 Step 7 の `Ad_{exp(X)}(Y) = exp(X) Y exp(X)^{-1} = exp(X) Y exp(-X) = exp(ad_X)(Y)`（(3)） | `Ising2D.matrix_exp_conjugation` の 4 つ目 |
| `Ising2D.matExpUnits X`（`def_V1_plus_square_root` などが使う単元）の逆元が `exp(-X)` であること | `Ising2D.matExpUnits_eq_matExpUnitsOfExpProduct` / `matExpUnits_inv_eq_matExp_neg` |
| `<exp_X_Y_exp_-X>` の主張の全部（Step 1 の収束、Step 3、Step 1、Step 2 の鎖） | `Ising2D.exp_X_Y_exp_neg_X` |
| `<exp_X_Y_exp_-X>` の等式の両端と級数の和 | `Ising2D.matExp_conj_eq_tsum` / `hasSum_matExp_conj` |

本文 Step 2 の「`‖C_N‖` は有界だから右辺は 0 に収束する」は、`‖C_N‖ ≤ ‖C‖ + ‖C_N − C‖` の右辺の列の収束で受ける。

Lean の `HasSum` は和の順序に依らない収束（無条件収束）なので、`hasSum_matExp_conj` は本文の「級数が収束する」
（部分和 `P_N` の収束、Step 6）に加えて、絶対収束 `‖(1/m!) ad_X^m(Y)‖ ≤ (2‖X‖)^m/m! ‖Y‖`（`Ising2D.norm_adPow_le`・
`summable_adPow_series`）を確かめて得る。この評価は人手の行ではない。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremAdBinomialPascalRule
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpZero
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity

namespace Ising2D

open NormedSpace Nat

-- mathlib の `Matrix.exp_add_of_commute` 等と同じ事情。行列のノルムの
-- 加法・位相の instance は既定の `Matrix` のものと定義的に等しいが、その照合には
-- instance-reducible な定義を展開させる必要がある。
set_option backward.isDefEq.respectTransparency false

variable {M : ℕ}

/-- 人手証明 `def_ad_X_matrix` (1) の `ad_X(Y) = [X, Y] = XY - YX`（`X, Y ∈ M(n, ℂ)`）と、その反復 `ad_X^k(Y)`
（`<ad_binomial>` の再帰。`k` 重の入れ子交換子）。`adPow X 1 Y = XY - YX` が `ad_X(Y)` である。
`Mat(2,ℂ)^{⊗M}` では `n := Conf M` として使う。

`adPow X 0 A = A`、`adPow X (k+1) A = [X, adPow X k A] = X (adPow X k A) - (adPow X k A) X`。 -/
noncomputable def adPow {n : Type*} [Fintype n] (X : Matrix n n ℂ) : ℕ → Matrix n n ℂ → Matrix n n ℂ
  | 0, A => A
  | k + 1, A => X * adPow X k A - adPow X k A * X

@[simp] theorem adPow_zero (X A : TensorPow M) : adPow X 0 A = A := rfl

@[simp] theorem adPow_succ (X A : TensorPow M) (n : ℕ) :
    adPow X (n + 1) A = X * adPow X n A - adPow X n A * X := rfl

/-- 人手証明 `def_ad_X_matrix` (2) の `Ad_g(Y) = g Y g^{-1}`（`g, Y ∈ M(n, ℂ)`）。正則な `g` は、`gh = hg = I` を満たす
`h = g^{-1}` と組にした単元 `(Matrix n n ℂ)ˣ` で受ける。 -/
def adConj {n : Type*} [Fintype n] [DecidableEq n] (g : (Matrix n n ℂ)ˣ) (Y : Matrix n n ℂ) : Matrix n n ℂ :=
  (g : Matrix n n ℂ) * Y * ((g⁻¹ : (Matrix n n ℂ)ˣ) : Matrix n n ℂ)

/-! ## 本文 `<ad_binomial>`: 入れ子交換子の二項展開 -/

/-- 本文 `<ad_binomial>` の証明の準備 `(-X)^l X = -(-X)^{l+1}`。 -/
theorem neg_pow_mul_self (X : TensorPow M) (l : ℕ) : (-X) ^ l * X = -((-X) ^ (l + 1)) := by
  rw [_root_.pow_succ, mul_neg, neg_neg]

/-- **`ad_binomial`**（`K = ℂ`、`d = 2^M`）: `ad_X^m(Y) = Σ_{k=0}^{m} C(m,k) X^k Y (-X)^{m-k}`。
`m` についての帰納法で、`m+1` の段は `ad_X^{m+1}(Y) = X ad_X^m(Y) - ad_X^m(Y) X` に帰納法の仮定を入れ、
`(-X)^l X = -(-X)^{l+1}`（`neg_pow_mul_self`）とパスカルの公式 `C(m,k-1) + C(m,k) = C(m+1,k)`
（Step 1 の具体版 `ad_binomial_pascal`）で和を組み替える。 -/
theorem adPow_eq_sum_choose (X Y : TensorPow M) :
    ∀ m : ℕ, adPow X m Y
      = ∑ k ∈ Finset.range (m + 1), ((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m - k))
  | 0 => by simp
  | m + 1 => by
      rw [adPow_succ, adPow_eq_sum_choose X Y m, Finset.mul_sum, Finset.sum_mul,
        ← Finset.sum_sub_distrib]
      -- 各項: `X (c X^k Y (-X)^{m-k}) - (c X^k Y (-X)^{m-k}) X = c X^{k+1} Y (-X)^{m-k} + c X^k Y (-X)^{m+1-k}`
      have hterm : ∀ k ∈ Finset.range (m + 1),
          X * (((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m - k)))
            - (((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m - k))) * X
          = ((m.choose k : ℕ) : ℂ) • (X ^ (k + 1) * Y * (-X) ^ (m - k))
            + ((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m + 1 - k)) := by
        intro k hk
        have hk' : m + 1 - k = m - k + 1 := by
          have := Finset.mem_range.1 hk; omega
        have h1 : X * (X ^ k * Y * (-X) ^ (m - k)) = X ^ (k + 1) * Y * (-X) ^ (m - k) := by
          rw [_root_.pow_succ', mul_assoc, mul_assoc, mul_assoc]
        have h2 : X ^ k * Y * (-X) ^ (m - k) * X = -(X ^ k * Y * (-X) ^ (m + 1 - k)) := by
          rw [mul_assoc, neg_pow_mul_self, mul_neg, hk']
        rw [mul_smul_comm, smul_mul_assoc, h1, h2, smul_neg, sub_neg_eq_add]
      rw [Finset.sum_congr rfl hterm, Finset.sum_add_distrib]
      -- 右辺を `k = 0` と `k + 1` に分け、パスカルの公式で 2 つの和に割る
      rw [Finset.sum_range_succ' _ (m + 1)]
      simp only [← ad_binomial_pascal, Nat.cast_add, add_smul, Finset.sum_add_distrib]
      rw [Finset.sum_range_succ' (fun k => ((m.choose k : ℕ) : ℂ) • (X ^ k * Y * (-X) ^ (m + 1 - k))),
        Finset.sum_range_succ (fun k => ((m.choose (k + 1) : ℕ) : ℂ) •
          (X ^ (k + 1) * Y * (-X) ^ (m + 1 - (k + 1))))]
      simp only [Nat.choose_succ_self, Nat.cast_zero, zero_smul, add_zero, Nat.choose_zero_right,
        Nat.sub_zero, Nat.add_sub_add_right]
      abel

/-- 本文 `<ad_binomial>` の主張の第 1 の等号: `m` 重の入れ子交換子 `[X,[X,…,[X,Y]…]]`（写像 `Z ↦ XZ - ZX` の `m` 回の反復）は
`ad_X^m(Y)` に等しい（`m = 0` のときは括弧なしで `Y`）。`m` についての再帰を反復する。 -/
theorem nestedComm_eq_adPow (X Y : TensorPow M) :
    ∀ m : ℕ, (fun Z => X * Z - Z * X)^[m] Y = adPow X m Y
  | 0 => rfl                                                 -- `ad_X^0(Y) = Y`
  | m + 1 => by
      rw [Function.iterate_succ_apply', nestedComm_eq_adPow X Y m, adPow_succ]
                                                             -- `ad_X^{m+1}(Y) = [X, ad_X^m(Y)]`

/-! ## 本文 `<matrix_exp_conjugation>` の証明（`Mat(2,ℂ)^{⊗M}` 上） -/

section ExpConjugation

open scoped Matrix.Norms.Frobenius
open Filter Topology

/-- 本文 `<matrix_exp_conjugation>` の証明の `S_N(A) = Σ_{p=0}^{N} (1/p!) A^p`。 -/
noncomputable def matExpPartialSum (A : TensorPow M) (N : ℕ) : TensorPow M :=
  ∑ p ∈ Finset.range (N + 1), ((p ! : ℂ))⁻¹ • A ^ p

/-- 本文 `<matrix_exp_conjugation>` の証明の `P_N = Σ_{m=0}^{N} (1/m!) ad_X^m(Y)`。 -/
noncomputable def adPartialSum (X Y : TensorPow M) (N : ℕ) : TensorPow M :=
  ∑ m ∈ Finset.range (N + 1), ((m ! : ℂ))⁻¹ • adPow X m Y

/-- 本文の証明の冒頭: `S_N(A) → exp(A)`（`matrix_exp_series_converges` (1)）。 -/
theorem matExpPartialSum_tendsto (A : TensorPow M) :
    Tendsto (matExpPartialSum A) atTop (𝓝 (NormedSpace.exp A)) :=
  (matrix_exp_series_converges A).1

/-- 本文 Step 2: `C_N → C`、`D_N → D` ならば `C_N D_N → CD`（収束は `def_matrix_norm` の `‖C_N − C‖ → 0`）。
`‖C_N D_N − CD‖ ≤ ‖C_N‖ ‖D_N − D‖ + ‖C_N − C‖ ‖D‖`（三角不等式と劣乗法性）と `‖C_N‖ ≤ ‖C‖ + ‖C_N − C‖` による。 -/
theorem tendsto_norm_mul_sub_of_tendsto (C D : TensorPow M) (CN DN : ℕ → TensorPow M)
    (hC : Tendsto (fun N => ‖CN N - C‖) atTop (𝓝 0)) (hD : Tendsto (fun N => ‖DN N - D‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖CN N * DN N - C * D‖) atTop (𝓝 0) := by
  have hbound : ∀ N, ‖CN N * DN N - C * D‖ ≤ (‖C‖ + ‖CN N - C‖) * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖ :=
    fun N => by
      have hCN : ‖CN N‖ ≤ ‖C‖ + ‖CN N - C‖ :=
        calc ‖CN N‖
            = ‖C + (CN N - C)‖ := by rw [add_sub_cancel]      -- `C_N = C + (C_N − C)`
          _ ≤ ‖C‖ + ‖CN N - C‖ := matrix_norm_add_le _ _     -- 三角不等式（`matrix_norm_triangle_inequality`）
      calc ‖CN N * DN N - C * D‖
          = ‖CN N * DN N - CN N * D + (CN N * D - C * D)‖ := by rw [sub_add_sub_cancel]
                                                             -- 中間項 `C_N D` を引いて足した
        _ = ‖CN N * (DN N - D) + (CN N - C) * D‖ := by rw [mul_sub, sub_mul]  -- 行列の積の分配律
        _ ≤ ‖CN N * (DN N - D)‖ + ‖(CN N - C) * D‖ := matrix_norm_add_le _ _
                                                             -- 三角不等式（`matrix_norm_triangle_inequality`）
        _ ≤ ‖CN N‖ * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖ :=
            add_le_add (matrix_norm_submultiplicativity _ _) (matrix_norm_submultiplicativity _ _)
                                                             -- 劣乗法性（`matrix_norm_submultiplicativity`）
        _ ≤ (‖C‖ + ‖CN N - C‖) * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖ := by gcongr
  -- `‖C_N‖` を抑える列は有界で、`‖D_N − D‖ → 0`、`‖C_N − C‖ → 0` なので右辺は `0` に収束する
  have hlim : Tendsto (fun N => (‖C‖ + ‖CN N - C‖) * ‖DN N - D‖ + ‖CN N - C‖ * ‖D‖) atTop (𝓝 0) := by
    simpa using ((tendsto_const_nhds.add hC).mul hD).add (hC.mul_const ‖D‖)
  exact squeeze_zero (fun N => norm_nonneg _) hbound hlim

/-- 本文 Step 2: `Q_N := S_N(X) Y S_N(-X) → exp(X) Y exp(-X)`（積の同時収束を 2 回）。 -/
theorem matExpPartialSum_conj_tendsto_of_series (X Y : TensorPow M)
    (hSX : Tendsto (matExpPartialSum X) atTop (𝓝 (NormedSpace.exp X)))
    (hSnegX : Tendsto (matExpPartialSum (-X)) atTop (𝓝 (NormedSpace.exp (-X)))) :
    Tendsto (fun N => ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
      - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖) atTop (𝓝 0) := by
  have hS : ∀ A : TensorPow M, A = X ∨ A = -X →
      Tendsto (fun N => ‖matExpPartialSum A N - NormedSpace.exp A‖) atTop (𝓝 0) := by
    intro A hA
    rcases hA with rfl | rfl
    · exact tendsto_iff_norm_sub_tendsto_zero.1 hSX
    · exact tendsto_iff_norm_sub_tendsto_zero.1 hSnegX
  -- 1 回目: `C_N = S_N(X)`、`D_N = Y`（定数列）
  have h1 := tendsto_norm_mul_sub_of_tendsto (NormedSpace.exp X) Y (matExpPartialSum X) (fun _ => Y)
    (hS X (Or.inl rfl)) (by simp)
  -- 2 回目: `C_N = S_N(X) Y`、`D_N = S_N(-X)`
  exact tendsto_norm_mul_sub_of_tendsto _ _ _ _ h1 (hS (-X) (Or.inr rfl))

/-- 本文 Step 3 の `Q_N` の有限和表示:
`Q_N = Σ_{p=0}^{N} Σ_{q=0}^{N} (1/(p! q!)) X^p Y (-X)^q`（有限和の分配律を 2 度）。 -/
theorem matExpPartialSum_conj_eq (X Y : TensorPow M) (N : ℕ) :
    matExpPartialSum X N * Y * matExpPartialSum (-X) N
      = ∑ pq ∈ Finset.range (N + 1) ×ˢ Finset.range (N + 1),
          (((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2) := by
  rw [Finset.sum_product, matExpPartialSum, matExpPartialSum, Finset.sum_mul, Finset.sum_mul]
  refine Finset.sum_congr rfl fun p _ => ?_
  rw [Finset.mul_sum]
  refine Finset.sum_congr rfl fun q _ => ?_
  rw [smul_mul_assoc, smul_mul_smul_comm]

/-- 本文 Step 3 の `P_N` の有限和表示:
`P_N = Σ_{(p,q) ∈ T_N} (1/(p! q!)) X^p Y (-X)^q`、`T_N = {(p,q) | p + q ≤ N}`。
`ad_binomial`（`adPow_eq_sum_choose`）、`(1/m!) C(m,k) = 1/(k!(m-k)!)`、
添字の全単射 `(m,k) ↦ (k, m-k)`（逆写像 `(p,q) ↦ (p+q, p)`）の順に使う。 -/
theorem adPartialSum_eq (X Y : TensorPow M) (N : ℕ) :
    adPartialSum X Y N
      = ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => pq.1 + pq.2 ≤ N),
          (((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2) := by
  -- ad の二項展開と有限和の分配律、`(1/m!) C(m,k) = 1/(k!(m-k)!)`
  have h1 : adPartialSum X Y N
      = ∑ m ∈ Finset.range (N + 1), ∑ k ∈ Finset.range (m + 1),
          (((k ! : ℂ))⁻¹ * (((m - k) ! : ℂ))⁻¹) • (X ^ k * Y * (-X) ^ (m - k)) := by
    rw [adPartialSum]
    refine Finset.sum_congr rfl fun m _ => ?_
    rw [adPow_eq_sum_choose, Finset.smul_sum]
    refine Finset.sum_congr rfl fun k hk => ?_
    rw [smul_smul]
    congr 1
    have hkm : k ≤ m := Nat.lt_succ_iff.1 (Finset.mem_range.1 hk)
    have hk0 : ((k ! : ℕ) : ℂ) ≠ 0 := Nat.cast_ne_zero.2 (Nat.factorial_ne_zero k)
    have hmk0 : (((m - k) ! : ℕ) : ℂ) ≠ 0 := Nat.cast_ne_zero.2 (Nat.factorial_ne_zero _)
    have hm0 : ((m ! : ℕ) : ℂ) ≠ 0 := Nat.cast_ne_zero.2 (Nat.factorial_ne_zero m)
    have hfacC : ((m.choose k : ℕ) : ℂ) * (k ! : ℂ) * ((m - k) ! : ℂ) = (m ! : ℂ) := by
      exact_mod_cast Nat.choose_mul_factorial_mul_factorial hkm
    field_simp
    linear_combination hfacC
  rw [h1, Finset.sum_sigma']
  -- 添字の全単射 `(m,k) ↦ (k, m-k)`
  refine Finset.sum_nbij' (fun mk => (mk.2, mk.1 - mk.2)) (fun pq => ⟨pq.1 + pq.2, pq.1⟩)
    ?_ ?_ ?_ ?_ ?_
  · intro mk hmk
    simp only [Finset.mem_sigma, Finset.mem_range] at hmk
    simp only [Finset.mem_filter, Finset.mem_product, Finset.mem_range]
    omega
  · intro pq hpq
    simp only [Finset.mem_filter, Finset.mem_product, Finset.mem_range] at hpq
    simp only [Finset.mem_sigma, Finset.mem_range]
    omega
  · intro mk hmk
    simp only [Finset.mem_sigma, Finset.mem_range] at hmk
    obtain ⟨m, k⟩ := mk
    simp only at hmk ⊢
    have : k + (m - k) = m := by omega
    rw [this]
  · intro pq _
    simp
  · intro mk _
    rfl

/-- 本文 Step 3 の最後: `Q_N - P_N = Σ_{(p,q) ∈ D_N} (1/(p! q!)) X^p Y (-X)^q`、
`D_N = {(p,q) | 0 ≤ p,q ≤ N, p + q > N}`（`T_N ⊂ {0,…,N}^2` による有限和の差）。 -/
theorem matExpPartialSum_conj_sub_adPartialSum (X Y : TensorPow M) (N : ℕ) :
    matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N
      = ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          (((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2) := by
  rw [matExpPartialSum_conj_eq, adPartialSum_eq, ← Finset.sum_filter_add_sum_filter_not _
    (fun pq : ℕ × ℕ => pq.1 + pq.2 ≤ N), add_sub_cancel_left]

/-- 本文 Step 4 の準備: `l ≥ 1` について `‖X^l‖ ≤ ‖X‖^l`（`l` についての帰納法と劣乗法性）。 -/
theorem norm_pow_le_of_pos (X : TensorPow M) : ∀ l : ℕ, 1 ≤ l → ‖X ^ l‖ ≤ ‖X‖ ^ l
  | 0, h => absurd h (by norm_num)
  | 1, _ => by rw [pow_one, pow_one]
  | l + 2, _ => by
      calc ‖X ^ (l + 2)‖ = ‖X ^ (l + 1) * X‖ := by rw [_root_.pow_succ]   -- 行列の冪の定義
        _ ≤ ‖X ^ (l + 1)‖ * ‖X‖ := matrix_norm_submultiplicativity _ _   -- 劣乗法性
        _ ≤ ‖X‖ ^ (l + 1) * ‖X‖ :=
            mul_le_mul_of_nonneg_right (norm_pow_le_of_pos X (l + 1) (by omega)) (norm_nonneg _)
                                                             -- 帰納法の仮定
        _ = ‖X‖ ^ (l + 2) := by ring                         -- 指数法則

/-- 本文 Step 4 の準備: `‖(-X)^l‖ = ‖X^l‖`（`(-X)^l = (-1)^l X^l` とノルムの斉次性、`|(-1)^l| = 1`）。 -/
theorem norm_neg_pow (X : TensorPow M) (l : ℕ) : ‖(-X) ^ l‖ = ‖X ^ l‖ := by
  rw [← neg_one_smul ℂ X, smul_pow, matrix_norm_smul, norm_pow, norm_neg, norm_one, one_pow, one_mul]

/-- 本文 Step 4 の `p = 0` と `p ≥ 1` の場合: `‖X^p Z‖ ≤ ‖X‖^p ‖Z‖`。 -/
theorem norm_pow_mul_le (X Z : TensorPow M) (p : ℕ) : ‖X ^ p * Z‖ ≤ ‖X‖ ^ p * ‖Z‖ := by
  rcases Nat.eq_zero_or_pos p with rfl | hp
  · rw [pow_zero, one_mul, pow_zero, one_mul]
  · calc ‖X ^ p * Z‖ ≤ ‖X ^ p‖ * ‖Z‖ := matrix_norm_submultiplicativity _ _   -- 劣乗法性
      _ ≤ ‖X‖ ^ p * ‖Z‖ := mul_le_mul_of_nonneg_right (norm_pow_le_of_pos X p hp) (norm_nonneg _)

/-- 本文 Step 4 の `q = 0` と `q ≥ 1` の場合: `‖Z (-X)^q‖ ≤ ‖Z‖ ‖X‖^q`。 -/
theorem norm_mul_neg_pow_le (X Z : TensorPow M) (q : ℕ) : ‖Z * (-X) ^ q‖ ≤ ‖Z‖ * ‖X‖ ^ q := by
  rcases Nat.eq_zero_or_pos q with rfl | hq
  · rw [pow_zero, mul_one, pow_zero, mul_one]
  · calc ‖Z * (-X) ^ q‖ ≤ ‖Z‖ * ‖(-X) ^ q‖ := matrix_norm_submultiplicativity _ _  -- 劣乗法性
      _ = ‖Z‖ * ‖X ^ q‖ := by rw [norm_neg_pow]
      _ ≤ ‖Z‖ * ‖X‖ ^ q := mul_le_mul_of_nonneg_left (norm_pow_le_of_pos X q hq) (norm_nonneg _)

/-- 本文 Step 4: `‖X^p Y (-X)^q‖ ≤ a^p a^q ‖Y‖`（`a = ‖X‖`）。 -/
theorem norm_pow_mul_mul_neg_pow_le (X Y : TensorPow M) (p q : ℕ) :
    ‖X ^ p * Y * (-X) ^ q‖ ≤ ‖X‖ ^ p * ‖X‖ ^ q * ‖Y‖ := by
  calc ‖X ^ p * Y * (-X) ^ q‖ ≤ ‖X ^ p * Y‖ * ‖X‖ ^ q := norm_mul_neg_pow_le X _ q
    _ ≤ (‖X‖ ^ p * ‖Y‖) * ‖X‖ ^ q :=
        mul_le_mul_of_nonneg_right (norm_pow_mul_le X Y p) (pow_nonneg (norm_nonneg _) _)
    _ = ‖X‖ ^ p * ‖X‖ ^ q * ‖Y‖ := by ring

/-- 本文 Step 5 の三角不等式を有限個の項に繰り返し用いたもの: `‖Σ_k B_k‖ ≤ Σ_k ‖B_k‖`。 -/
theorem matrix_norm_finset_sum_le {α : Type*} [DecidableEq α] (s : Finset α) (B : α → TensorPow M) :
    ‖∑ k ∈ s, B k‖ ≤ ∑ k ∈ s, ‖B k‖ := by
  induction s using Finset.induction_on with
  | empty => simp
  | insert a s ha ih =>
      calc ‖∑ k ∈ insert a s, B k‖
          = ‖B a + ∑ k ∈ s, B k‖ := by rw [Finset.sum_insert ha]
        _ ≤ ‖B a‖ + ‖∑ k ∈ s, B k‖ := matrix_norm_add_le _ _   -- 三角不等式（`matrix_norm_triangle_inequality`）
        _ ≤ ‖B a‖ + ∑ k ∈ s, ‖B k‖ := by linarith
        _ = ∑ k ∈ insert a s, ‖B k‖ := by rw [Finset.sum_insert ha]

/-- 本文 Step 5 の実数側: `a ≥ 0`、`L := ⌊N/2⌋` のとき
`Σ_{(p,q) ∈ D_N} (a^p/p!)(a^q/q!) ≤ 2 E(a) R_L(a)`（`E(a)`・`E_L(a)` は `real_exp_series_converges` の記号、`R_L(a) = E(a) - E_L(a)`）。
`D_N ⊂ A_N ∪ B_N`（`p ≤ L` かつ `q ≤ L` なら `p + q ≤ N`）と、長方形の添字集合の和の積への分解、
`Σ_{p=L+1}^{N} a^p/p! ≤ R_L(a)`（`real_exp_series_converges` (3)）、`E_N(a) ≤ E(a)`（同 (2)）による。 -/
theorem sum_corner_le (a : ℝ) (ha : 0 ≤ a) (N : ℕ) :
    ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
        a ^ pq.1 / (pq.1 ! : ℝ) * (a ^ pq.2 / (pq.2 ! : ℝ))
      ≤ 2 * realExpSeriesSum a * (realExpSeriesSum a - realExpPartialSum a (N / 2)) := by
  have hconv := real_exp_series_converges ha
  have he0 : ∀ n : ℕ, 0 ≤ a ^ n / (n ! : ℝ) := fun n => div_nonneg (pow_nonneg ha n) (Nat.cast_nonneg _)
  set e : ℕ → ℝ := fun n => a ^ n / (n ! : ℝ) with he
  set E := realExpSeriesSum a
  set L := N / 2
  set R := Finset.range (N + 1)
  set RL := R.filter (fun p => L < p)
  -- `Σ_{p=L+1}^{N} a^p/p! ≤ R_L(a)`（`real_exp_series_converges` (3)。`N = 0` のときは左辺が空の和）
  have htail : ∑ p ∈ RL, e p ≤ E - realExpPartialSum a L := by
    have hRL : RL = Finset.Icc (L + 1) N := by
      ext p; simp only [RL, R, L, Finset.mem_filter, Finset.mem_range, Finset.mem_Icc]; omega
    rw [hRL]
    by_cases hLN : L + 1 ≤ N
    · have h3 := hconv.2.2.2.2 (L + 1) N (by omega) hLN
      simpa using h3
    · rw [Finset.Icc_eq_empty (by omega), Finset.sum_empty]
      exact hconv.2.2.1 L
  -- `E_N(a) ≤ E(a)`（`real_exp_series_converges` (2)）
  have hpart : ∑ p ∈ R, e p ≤ E := hconv.2.1 N
  have hRL0 : 0 ≤ ∑ p ∈ RL, e p := Finset.sum_nonneg fun n _ => he0 n
  have hR0 : 0 ≤ ∑ p ∈ R, e p := Finset.sum_nonneg fun n _ => he0 n
  have hE0 : 0 ≤ E := hR0.trans hpart
  have hRL_nonneg : 0 ≤ E - realExpPartialSum a L := hconv.2.2.1 L
  -- `D_N ⊂ A_N ∪ B_N`
  have hsub : (R ×ˢ R).filter (fun pq => ¬ pq.1 + pq.2 ≤ N) ⊆ RL ×ˢ R ∪ R ×ˢ RL := by
    intro pq hpq
    simp only [RL, R, L, Finset.mem_filter, Finset.mem_product, Finset.mem_range,
      Finset.mem_union] at hpq ⊢
    omega
  have hnn : ∀ pq : ℕ × ℕ, 0 ≤ e pq.1 * e pq.2 := fun pq => mul_nonneg (he0 _) (he0 _)
  calc ∑ pq ∈ (R ×ˢ R).filter (fun pq => ¬ pq.1 + pq.2 ≤ N), e pq.1 * e pq.2
      ≤ ∑ pq ∈ RL ×ˢ R ∪ R ×ˢ RL, e pq.1 * e pq.2 :=
        Finset.sum_le_sum_of_subset_of_nonneg hsub fun pq _ _ => hnn pq   -- `D_N ⊂ A_N ∪ B_N`、各項 `≥ 0`
    _ ≤ ∑ pq ∈ RL ×ˢ R, e pq.1 * e pq.2 + ∑ pq ∈ R ×ˢ RL, e pq.1 * e pq.2 := by
        rw [← Finset.sum_union_inter]
        exact le_add_of_nonneg_right (Finset.sum_nonneg fun pq _ => hnn pq)
    _ = (∑ p ∈ RL, e p) * (∑ q ∈ R, e q) + (∑ p ∈ R, e p) * (∑ q ∈ RL, e q) := by
        rw [Finset.sum_mul_sum, Finset.sum_mul_sum, Finset.sum_product, Finset.sum_product]
                                                             -- 長方形の添字集合にわたる有限和の、積への分解
    _ ≤ (E - realExpPartialSum a L) * E + E * (E - realExpPartialSum a L) := by
        gcongr
    _ = 2 * E * (E - realExpPartialSum a L) := by ring

/-- 本文 Step 5: `‖Q_N - P_N‖ → 0`。 -/
theorem matExpPartialSum_conj_sub_adPartialSum_tendsto_zero_of_tail (X Y : TensorPow M)
    (htail : Tendsto (fun N => realExpSeriesSum ‖X‖ - realExpPartialSum ‖X‖ N) atTop (𝓝 0)) :
    Tendsto (fun N => ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖)
      atTop (𝓝 0) := by
  -- `R_L(a) → 0`（`real_exp_series_converges` (3)）と `⌊N/2⌋ → ∞`
  have hhalf : Tendsto (fun N : ℕ => N / 2) atTop atTop :=
    Filter.tendsto_atTop_atTop.2 fun b => ⟨2 * b, fun N hN => by omega⟩
  have hbound : Tendsto (fun N : ℕ =>
      ‖Y‖ * (2 * realExpSeriesSum ‖X‖ *
        (realExpSeriesSum ‖X‖ - realExpPartialSum ‖X‖ (N / 2)))) atTop (𝓝 0) := by
    simpa using (((htail.comp hhalf).const_mul (2 * realExpSeriesSum ‖X‖)).const_mul ‖Y‖)
  refine squeeze_zero (fun N => norm_nonneg _) (fun N => ?_) hbound
  rw [matExpPartialSum_conj_sub_adPartialSum]
  calc _ ≤ ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          ‖(((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2)‖ :=
        matrix_norm_finset_sum_le _ _                        -- 三角不等式
    _ ≤ ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          ‖Y‖ * (‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ))) := by
        refine Finset.sum_le_sum fun pq _ => ?_
        rw [matrix_norm_smul]                                -- 斉次性（`matrix_norm_triangle_inequality`）
        have hc : ‖((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹‖ = ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ := by
          rw [norm_mul, norm_inv, norm_inv, Complex.norm_natCast, Complex.norm_natCast]
        rw [hc]
        calc ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ * ‖X ^ pq.1 * Y * (-X) ^ pq.2‖
            ≤ ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ * (‖X‖ ^ pq.1 * ‖X‖ ^ pq.2 * ‖Y‖) :=
              mul_le_mul_of_nonneg_left (norm_pow_mul_mul_neg_pow_le X Y _ _) (by positivity)  -- Step 4
          _ = ‖Y‖ * (‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ))) := by ring
    _ = ‖Y‖ * ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter
          (fun pq => ¬ pq.1 + pq.2 ≤ N), ‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ)) := by
        rw [Finset.mul_sum]
    _ ≤ _ := mul_le_mul_of_nonneg_left (sum_corner_le ‖X‖ (norm_nonneg X) N) (norm_nonneg Y)

/-- 本文 Step 6: `P_N → exp(X) Y exp(-X)`（`‖P_N − e‖ ≤ ‖Q_N − P_N‖ + ‖Q_N − e‖`、Step 5 と Step 2）。 -/
theorem adPartialSum_tendsto_of_series (X Y : TensorPow M)
    (hSX : Tendsto (matExpPartialSum X) atTop (𝓝 (NormedSpace.exp X)))
    (hSnegX : Tendsto (matExpPartialSum (-X)) atTop (𝓝 (NormedSpace.exp (-X))))
    (htail : Tendsto (fun N => realExpSeriesSum ‖X‖ - realExpPartialSum ‖X‖ N) atTop (𝓝 0)) :
    Tendsto (fun N => ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖)
      atTop (𝓝 0) := by
  have h5 := matExpPartialSum_conj_sub_adPartialSum_tendsto_zero_of_tail X Y htail
  have h2 := matExpPartialSum_conj_tendsto_of_series X Y hSX hSnegX
  have hbound : ∀ N, ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖
      ≤ ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖
        + ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
          - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖ := fun N =>
    calc ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖
        = ‖(adPartialSum X Y N - matExpPartialSum X N * Y * matExpPartialSum (-X) N)
            + (matExpPartialSum X N * Y * matExpPartialSum (-X) N
              - NormedSpace.exp X * Y * NormedSpace.exp (-X))‖ := by
          rw [sub_add_sub_cancel]                            -- 行列の和の結合律と `(-Q_N) + Q_N = O`
      _ ≤ ‖adPartialSum X Y N - matExpPartialSum X N * Y * matExpPartialSum (-X) N‖
            + ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
              - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖ := matrix_norm_add_le _ _
                                                             -- ノルムの三角不等式
      _ = ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖
            + ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N
              - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖ := by
          rw [← neg_sub (matExpPartialSum X N * Y * matExpPartialSum (-X) N), ← neg_one_smul ℂ,
            matrix_norm_smul, norm_neg, norm_one, one_mul]   -- ノルムの斉次性を `c = -1` に取る
  have hsum := h5.add h2
  rw [add_zero] at hsum
  exact squeeze_zero (fun N => norm_nonneg _) hbound hsum    -- 左辺は非負

theorem adPartialSum_tendsto (X Y : TensorPow M) :
    Tendsto (fun N => ‖adPartialSum X Y N - NormedSpace.exp X * Y * NormedSpace.exp (-X)‖)
      atTop (𝓝 0) :=
  adPartialSum_tendsto_of_series X Y
    (matExpPartialSum_tendsto X) (matExpPartialSum_tendsto (-X))
    (real_exp_series_converges (norm_nonneg X)).2.2.2.1

/-- 本文 Step 7: `X` と `-X` は交換し、`exp(X) exp(-X) = I`、`exp(-X) exp(X) = I`
（`theorem_exp_product` と `theorem_exp_zero`）。 -/
theorem matExp_mul_matExp_neg (X : TensorPow M) :
    matExp X * matExp (-X) = 1 ∧ matExp (-X) * matExp X = 1 := by
  have hcomm : X * (-X) = (-X) * X := by rw [mul_neg, neg_mul]   -- `X(-X) = -(XX) = (-X)X`
  constructor
  · calc matExp X * matExp (-X)
        = NormedSpace.exp (X + -X) := matrix_exp_product X (-X) hcomm   -- `theorem_exp_product`
      _ = NormedSpace.exp (0 : TensorPow M) := by rw [add_neg_cancel]     -- `X + (-X) = O`
      _ = 1 := matrix_exp_zero                                          -- `theorem_exp_zero`
  · calc matExp (-X) * matExp X
        = NormedSpace.exp (-X + X) := matrix_exp_product (-X) X hcomm.symm  -- `theorem_exp_product`
      _ = NormedSpace.exp (0 : TensorPow M) := by rw [neg_add_cancel]       -- `(-X) + X = O`
      _ = 1 := matrix_exp_zero                                            -- `theorem_exp_zero`

/-- 本文 Step 7 の結び: 2 つの積 `exp(X) exp(-X)`・`exp(-X) exp(X)` がどちらも `I` なので（`matExp_mul_matExp_neg`）、
逆行列の定義により `exp(X)` は正則で `exp(X)^{-1} = exp(-X)`。その逆元を持つ単元。 -/
noncomputable def matExpUnitsOfExpProduct (X : TensorPow M) : (TensorPow M)ˣ where
  val := matExp X
  inv := matExp (-X)
  val_inv := (matExp_mul_matExp_neg X).1
  inv_val := (matExp_mul_matExp_neg X).2


/-- **`matrix_exp_conjugation`**（`K = ℂ`、`n = 2^M`）:
(1)(2) 部分和 `P_N = Σ_{m=0}^{N} (1/m!) ad_X^m(Y)` は `exp(X) Y exp(-X)` に収束し、`exp(X) Y exp(-X) = exp(ad_X)(Y)`。
(3) `exp(X) exp(-X) = I = exp(-X) exp(X)` で、`exp(X)` は正則で `exp(X)^{-1} = exp(-X)`（単元 `matExpUnitsOfExpProduct X`）、
`Ad_{exp(X)}(Y) = exp(X) Y exp(X)^{-1} = exp(ad_X)(Y)`。
`exp(ad_X)(Y)` は `def_exp` の行列への線型写像の exp（`linMapExpSum`。`ad_X` は写像 `Z ↦ XZ - ZX`）。 -/
theorem matrix_exp_conjugation (X Y : TensorPow M) :
    Tendsto (adPartialSum X Y) atTop (𝓝 (matExp X * Y * matExp (-X))) ∧
      matExp X * Y * matExp (-X) = linMapExpSum (fun Z => X * Z - Z * X) Y ∧
      (matExp X * matExp (-X) = 1 ∧ matExp (-X) * matExp X = 1) ∧
      adConj (matExpUnitsOfExpProduct X) Y = linMapExpSum (fun Z => X * Z - Z * X) Y := by
  have h6 := adPartialSum_tendsto X Y                        -- Step 6
  -- Step 1: `ad_X` は和と定数倍を保つ
  have hadd : ∀ Z W : TensorPow M,
      X * (Z + W) - (Z + W) * X = (X * Z - Z * X) + (X * W - W * X) := fun Z W => by
    rw [mul_add, add_mul]; abel                              -- 行列の積の分配律、加法の交換律と結合律
  have hsmul : ∀ (c : ℂ) (Z : TensorPow M), X * (c • Z) - (c • Z) * X = c • (X * Z - Z * X) :=
    fun c Z => by rw [mul_smul_comm, smul_mul_assoc, smul_sub]
  -- `exp_converges` (2c): `T_N(Y) → exp(ad_X)(Y)`、`T_N(Y) = P_N`（`ad_binomial` の第 1 の等号）
  have hT := ((exp_converges X).2.2 (fun Z => X * Z - Z * X) hadd hsmul).2.2.1 Y
  have hP : linMapExpPartialSum (fun Z => X * Z - Z * X) Y = adPartialSum X Y := by
    funext N
    refine Finset.sum_congr rfl fun m _ => ?_
    rw [nestedComm_eq_adPow]
  rw [hP] at hT
  -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）
  have h2 : matExp X * Y * matExp (-X) = linMapExpSum (fun Z => X * Z - Z * X) Y :=
    matrix_limit_unique (adPartialSum X Y) _ _ h6 (tendsto_iff_norm_sub_tendsto_zero.1 hT)
  refine ⟨tendsto_iff_norm_sub_tendsto_zero.2 h6, h2, matExp_mul_matExp_neg X, ?_⟩
  -- Step 7: `Ad_{exp(X)}(Y) = exp(X) Y exp(X)^{-1}`（`Ad` の定義）`= exp(X) Y exp(-X)`（`exp(X)^{-1} = exp(-X)`）
  -- `= exp(ad_X)(Y)`（(2)）
  calc adConj (matExpUnitsOfExpProduct X) Y
      = ((matExpUnitsOfExpProduct X : (TensorPow M)ˣ) : TensorPow M) * Y *
          (((matExpUnitsOfExpProduct X)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := rfl   -- `def_ad_X_matrix` (2)
    _ = matExp X * Y * matExp (-X) := rfl
    _ = linMapExpSum (fun Z => X * Z - Z * X) Y := h2

/-- `Ising2D.matExpUnits X` は Step 7 の単元 `matExpUnitsOfExpProduct X` に等しい（値がどちらも `exp(X)`）。 -/
theorem matExpUnits_eq_matExpUnitsOfExpProduct (X : TensorPow M) :
    matExpUnits X = matExpUnitsOfExpProduct X :=
  Units.ext (matExpUnits_val X)

/-- 本文 `<matrix_exp_conjugation>` (3) の `exp(X)^{-1} = exp(-X)` を単元 `Ising2D.matExpUnits X` の逆元で読んだもの。 -/
theorem matExpUnits_inv_eq_matExp_neg (X : TensorPow M) :
    (((matExpUnits X)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = matExp (-X) := by
  rw [matExpUnits_eq_matExpUnitsOfExpProduct]               -- Step 7 の単元
  -- 逆行列の定義: `exp(X) exp(-X) = I`（`matrix_exp_conjugation` (3) の Step 7）なので `exp(X)^{-1} = exp(-X)`
  exact Units.inv_eq_of_mul_eq_one_right (matExp_mul_matExp_neg X).1

/-- Lean の `HasSum`（無条件収束）へ移すための絶対収束の評価 `‖ad_X^m(Y)‖ ≤ (2‖X‖)^m ‖Y‖`。
人手の行ではない（人手の「収束」は部分和 `P_N` の収束であり、Step 6 がそれを示す）。 -/
theorem norm_adPow_le (X Y : TensorPow M) : ∀ m : ℕ, ‖adPow X m Y‖ ≤ (2 * ‖X‖) ^ m * ‖Y‖
  | 0 => by simp
  | m + 1 => by
      rw [adPow_succ]
      calc ‖X * adPow X m Y - adPow X m Y * X‖
          ≤ ‖X * adPow X m Y‖ + ‖adPow X m Y * X‖ := norm_sub_le _ _
        _ ≤ ‖X‖ * ‖adPow X m Y‖ + ‖adPow X m Y‖ * ‖X‖ :=
            add_le_add (norm_mul_le _ _) (norm_mul_le _ _)
        _ = 2 * ‖X‖ * ‖adPow X m Y‖ := by ring
        _ ≤ 2 * ‖X‖ * ((2 * ‖X‖) ^ m * ‖Y‖) :=
            mul_le_mul_of_nonneg_left (norm_adPow_le X Y m) (by positivity)
        _ = (2 * ‖X‖) ^ (m + 1) * ‖Y‖ := by ring

/-- 級数 `Σ_n (1/n!) ad_X^n(A)` は Lean の `Summable`（無条件収束）の意味でも収束する（`norm_adPow_le` による絶対収束）。
人手の行ではない。 -/
theorem summable_adPow_series (X A : TensorPow M) :
    Summable (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) := by
  refine Summable.of_norm_bounded
    ((Real.summable_pow_div_factorial (2 * ‖X‖)).mul_right ‖A‖) fun n => ?_
  rw [norm_smul, norm_inv, Complex.norm_natCast, div_eq_inv_mul, mul_assoc]
  exact mul_le_mul_of_nonneg_left (norm_adPow_le X A n) (by positivity)

end ExpConjugation

/-! ## 本文 `<exp_X_Y_exp_-X>` -/

open Filter Topology
open scoped Matrix.Norms.Frobenius

/-- **原文 `exp_X_Y_exp_-X` の級数の収束**: 入れ子交換子の部分和が行列指数関数による共役へ収束することと、
その級数が無条件収束することから得る `HasSum`。 -/
theorem hasSum_matExp_conj (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) (matExp X * A * matExp (-X)) := by
  have hsum := (summable_adPow_series X A).hasSum
  have htsum : Tendsto (adPartialSum X A) atTop
      (𝓝 (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A)) := by
    convert ((tendsto_add_atTop_iff_nat 1).2 hsum.tendsto_sum_nat) using 1
    funext n
    rfl
  have hconj : Tendsto (adPartialSum X A) atTop
      (𝓝 (matExp X * A * matExp (-X))) :=
    tendsto_iff_norm_sub_tendsto_zero.2 (adPartialSum_tendsto X A)
  rw [tendsto_nhds_unique htsum hconj] at hsum
  exact hsum

/-- **原文 `exp_X_Y_exp_-X` の主張の全部**（主の宣言）: `Mat(2,ℂ)^{⊗M}` において
`exp(X)` は正則であり（逆元 `exp(-X)` を持つ単元 `Ising2D.matExpUnitsOfExpProduct X`）、級数 `Σ_m (1/m!) ad_X^m(A)` の部分和
`P_N` は収束し、`exp(X) A exp(-X) = Ad_{exp(X)}(A) = exp(ad_X)(A) = Σ_n (1/n!) [X,[X,…,[X,A]…]]`（`Σ` は `∑'`）。
`∧` の順に、本文 Step 1 の収束（`matrix_exp_conjugation` (1)）、主張の第 1 の等号（Step 3 の鎖を右辺から左辺へ）、
第 2 の等号（Step 3 の鎖と Step 1 の鎖）、第 3 の等号（Step 2）である。 -/
theorem exp_X_Y_exp_neg_X (X A : TensorPow M) :
    IsUnit (matExp X) ∧
      Filter.Tendsto (adPartialSum X A) Filter.atTop (nhds (matExp X * A * matExp (-X))) ∧
      matExp X * A * matExp (-X) = adConj (matExpUnitsOfExpProduct X) A ∧
      adConj (matExpUnitsOfExpProduct X) A = linMapExpSum (fun Z => X * Z - Z * X) A ∧
      linMapExpSum (fun Z => X * Z - Z * X) A = ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A := by
  have hseries : Filter.Tendsto (adPartialSum X A) Filter.atTop
      (nhds (matExp X * A * matExp (-X))) :=
    tendsto_iff_norm_sub_tendsto_zero.2 <|
      adPartialSum_tendsto_of_series X A
        (matrix_exp_series_converges X).1 (matrix_exp_series_converges (-X)).1
        (real_exp_series_converges (norm_nonneg X)).2.2.2.1
  -- Step 3: `Ad_{exp(X)}(A) = exp(X) A exp(X)^{-1} = exp(X) A exp(-X)`
  have h3 : adConj (matExpUnitsOfExpProduct X) A = matExp X * A * matExp (-X) :=
    calc adConj (matExpUnitsOfExpProduct X) A
        = ((matExpUnitsOfExpProduct X : (TensorPow M)ˣ) : TensorPow M) * A *
            (((matExpUnitsOfExpProduct X)⁻¹ : (TensorPow M)ˣ) : TensorPow M) := rfl   -- `Ad_g(Y) = gYg^{-1}` の定義
      _ = matExp X * A * matExp (-X) := rfl   -- `matrix_exp_conjugation` (3): `exp(X)^{-1} = exp(-X)`
  -- 正則性: `matrix_exp_conjugation` (3)（Step 7 の単元 `matExpUnitsOfExpProduct X` の値が `exp(X)`）
  refine ⟨⟨matExpUnitsOfExpProduct X, rfl⟩, hseries, h3.symm, ?_, ?_⟩
  · -- Step 3 の鎖に続けて Step 1 の鎖
    calc adConj (matExpUnitsOfExpProduct X) A
        = matExp X * A * matExp (-X) := h3                                  -- Step 3
      _ = linMapExpSum (fun Z => X * Z - Z * X) A := (matrix_exp_conjugation X A).2.1  -- Step 1（`matrix_exp_conjugation` (2)）
  · -- Step 2: 入れ子交換子と `ad_X^n(A)` の一致
    rw [linMapExpSum]                                        -- 行列への線型写像 `ad_X` の exp の定義
    refine tsum_congr fun n => ?_
    rw [nestedComm_eq_adPow]                                 -- `ad_binomial` の再帰の反復

/-- 人手証明 `<exp_X_Y_exp_-X>` の級数の収束と等式の両端
`exp(X) A exp(-X) = Σ_n (1/n!) [X,[X,…,[X,A]…]]`（`Σ` は `∑'`）。
第 1 成分は部分和の収束から得た級数の和、第 2 成分は主定理の三つの等号をそのままつなぐ。 -/
theorem matExp_conj_eq_tsum (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) (matExp X * A * matExp (-X))
      ∧ matExp X * A * matExp (-X) = ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A := by
  obtain ⟨-, -, h1, h2, h3⟩ := exp_X_Y_exp_neg_X X A
  refine ⟨hasSum_matExp_conj X A, ?_⟩
  calc matExp X * A * matExp (-X)
      = adConj (matExpUnitsOfExpProduct X) A := h1                       -- 主張の第 1 の等号
    _ = linMapExpSum (fun Z => X * Z - Z * X) A := h2        -- 主張の第 2 の等号
    _ = ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A := h3          -- 主張の第 3 の等号

end Ising2D
