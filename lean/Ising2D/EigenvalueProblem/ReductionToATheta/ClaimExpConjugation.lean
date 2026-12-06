/-
# 具体版: `exp(X) A exp(-X)` の級数展開（`Mat(2,ℂ)^{⊗M}` 上）

対応する人手証明のラベル: **`<exp_X_Y_exp_-X>`**
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`TV1_hatZ_hatY_006_claim_exp_conjugation`。その証明が引く級数展開の本体は
`structured-latex/content/005_exp_conjugation_proof.ts` の `<matrix_exp_conjugation>`、
入れ子交換子の二項展開は同じファイルの `<ad_binomial>`）。

`<matrix_exp_conjugation>` の証明を `K = ℂ`, `n = 2^M` で、同じ段のまま追う。ノルムは本文 `def_matrix_norm` の
ノルム（成分の絶対値の二乗和の平方根）を入れる。必要十分版 `Ising2D/NecSuf/ExpConjugation.lean` は使わない。
本ファイルの主張が必要十分版の特殊化としても得られることは導出 `ClaimExpConjugationFromNecSuf.lean` が述べる。

人手証明との対応:

| 人手証明 | 本ファイル |
| --- | --- |
| `ad_X^0(Y) = Y`, `ad_X^{m+1}(Y) = [X, ad_X^m(Y)]`（`<ad_binomial>` の再帰） | `Ising2D.adPow` |
| `<ad_binomial>` の証明の準備 `(-X)^l X = -(-X)^{l+1}` | `Ising2D.neg_pow_mul_self` |
| `<ad_binomial>` の `ad_X^m(Y) = Σ_k C(m,k) X^k Y (-X)^{m-k}`（帰納法とパスカルの公式。パスカルの公式は `Ising2D.ad_binomial_pascal`） | `Ising2D.adPow_eq_sum_choose` |
| `<matrix_exp_conjugation>` の証明の冒頭 `S_N(X) → exp(X)` | `Ising2D.matExpPartialSum` / `matExpPartialSum_tendsto` |
| 同 Step 1 の `P_N` | `Ising2D.adPartialSum` |
| 同 Step 2（積の同時収束を 2 回: `Q_N = S_N(X) Y S_N(-X) → exp(X) Y exp(-X)`） | `Ising2D.matExpPartialSum_conj_tendsto` |
| 同 Step 3（`Q_N` と `P_N` の有限和表示、`Q_N - P_N` を `D_N` 上の和へ） | `Ising2D.matExpPartialSum_conj_eq` / `adPartialSum_eq` / `matExpPartialSum_conj_sub_adPartialSum` |
| 同 Step 4（項ごとのノルム評価 `‖X^p Y (-X)^q‖ ≤ a^{p+q} ‖Y‖`） | `Ising2D.norm_pow_le_of_pos` / `norm_neg_pow` / `norm_pow_mul_le` / `norm_mul_neg_pow_le` / `norm_pow_mul_mul_neg_pow_le` |
| 同 Step 5（`D_N ⊂ A_N` と `‖Q_N - P_N‖ ≤ 2‖Y‖E(a)R_L(a) → 0`） | `Ising2D.sum_corner_le` / `matExpPartialSum_conj_sub_adPartialSum_tendsto_zero` |
| 同 Step 6（`P_N → exp(X) Y exp(-X)`） | `Ising2D.adPartialSum_tendsto` |
| `<exp_X_Y_exp_-X>` の Step 1・Step 2（級数の収束と和） | `Ising2D.hasSum_matExp_conj` / `matExp_conj_eq_tsum` |
| `<exp_X_Y_exp_-X>` の Step 3（`Ad_{exp X}(Y) = exp(X) Y exp(-X)`） | `Ising2D.matExpUnits_conj_eq_tsum` |

Step 2 の「`C_N → C`, `D_N → D` ならば `C_N D_N → CD`」と Step 6 の差の収束は、行列の積と差の連続性
（`Filter.Tendsto.mul`・`Filter.Tendsto.sub`）で受ける。

Lean の `HasSum` は和の順序に依らない収束（無条件収束）なので、本文の「級数が収束する」
（部分和 `P_N` の収束、Step 6）に加えて、絶対収束 `‖(1/m!) ad_X^m(Y)‖ ≤ (2‖X‖)^m/m! ‖Y‖`（`Ising2D.norm_adPow_le`）を
確かめてから、和を部分和の極限と一致させる。この評価は人手の行ではない。

## 原文について気づいたこと

`<exp_X_Y_exp_-X>` の statement には `exp(X)` の正則性が書かれているが、その逆行列が
`exp(-X)` であること（`Ad_{exp X}` の well-defined 性）は `<matrix_exp_conjugation>` (3) に
委ねられている。Lean 側では `Ising2D.matExpUnits`（`PartitionFunction/ProjectionAndJordanWigner/DefinitionH1H2V1V2.lean`）が
`exp X` を単元として与えており、その逆元が定義から `exp (-X)` なので、この点に穴は無い。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremAdBinomialPascalRule

namespace Ising2D

open NormedSpace Nat

-- mathlib の `Matrix.exp_add_of_commute` 等と同じ事情。行列のノルムの
-- 加法・位相の instance は既定の `Matrix` のものと定義的に等しいが、その照合には
-- instance-reducible な定義を展開させる必要がある。
set_option backward.isDefEq.respectTransparency false

variable {M : ℕ}

/-- 人手証明 `<ad_binomial>` / `<def_ad_X_matrix>` の `ad_X^n(Y)`（`n` 重の入れ子交換子）。

`adPow X 0 A = A`、`adPow X (n+1) A = [X, adPow X n A] = X (adPow X n A) - (adPow X n A) X`。 -/
noncomputable def adPow (X : TensorPow M) : ℕ → TensorPow M → TensorPow M
  | 0, A => A
  | n + 1, A => X * adPow X n A - adPow X n A * X

@[simp] theorem adPow_zero (X A : TensorPow M) : adPow X 0 A = A := rfl

@[simp] theorem adPow_succ (X A : TensorPow M) (n : ℕ) :
    adPow X (n + 1) A = X * adPow X n A - adPow X n A * X := rfl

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

/-- 本文の証明の冒頭: `S_N(A) → exp(A)`（`matrix_exp_series_converges`、`def_exp`）。 -/
theorem matExpPartialSum_tendsto (A : TensorPow M) :
    Tendsto (matExpPartialSum A) atTop (𝓝 (NormedSpace.exp A)) := by
  have h := (NormedSpace.exp_series_hasSum_exp' (𝕂 := ℂ) A).tendsto_sum_nat
  exact h.comp (tendsto_add_atTop_nat 1)

/-- 本文 Step 2: `Q_N := S_N(X) Y S_N(-X) → exp(X) Y exp(-X)`（積の同時収束を 2 回）。 -/
theorem matExpPartialSum_conj_tendsto (X Y : TensorPow M) :
    Tendsto (fun N => matExpPartialSum X N * Y * matExpPartialSum (-X) N) atTop
      (𝓝 (NormedSpace.exp X * Y * NormedSpace.exp (-X))) :=
  ((matExpPartialSum_tendsto X).mul tendsto_const_nhds).mul (matExpPartialSum_tendsto (-X))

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
      calc ‖X ^ (l + 2)‖ = ‖X ^ (l + 1) * X‖ := by rw [_root_.pow_succ]
        _ ≤ ‖X ^ (l + 1)‖ * ‖X‖ := norm_mul_le _ _
        _ ≤ ‖X‖ ^ (l + 1) * ‖X‖ :=
            mul_le_mul_of_nonneg_right (norm_pow_le_of_pos X (l + 1) (by omega)) (norm_nonneg _)
        _ = ‖X‖ ^ (l + 2) := by ring

/-- 本文 Step 4 の準備: `‖(-X)^l‖ = ‖X^l‖`（`(-X)^l = (-1)^l X^l` とノルムの斉次性、`|(-1)^l| = 1`）。 -/
theorem norm_neg_pow (X : TensorPow M) (l : ℕ) : ‖(-X) ^ l‖ = ‖X ^ l‖ := by
  rw [← neg_one_smul ℂ X, smul_pow, norm_smul, norm_pow, norm_neg, norm_one, one_pow, one_mul]

/-- 本文 Step 4 の `p = 0` と `p ≥ 1` の場合: `‖X^p Z‖ ≤ ‖X‖^p ‖Z‖`。 -/
theorem norm_pow_mul_le (X Z : TensorPow M) (p : ℕ) : ‖X ^ p * Z‖ ≤ ‖X‖ ^ p * ‖Z‖ := by
  rcases Nat.eq_zero_or_pos p with rfl | hp
  · rw [pow_zero, one_mul, pow_zero, one_mul]
  · calc ‖X ^ p * Z‖ ≤ ‖X ^ p‖ * ‖Z‖ := norm_mul_le _ _
      _ ≤ ‖X‖ ^ p * ‖Z‖ := mul_le_mul_of_nonneg_right (norm_pow_le_of_pos X p hp) (norm_nonneg _)

/-- 本文 Step 4 の `q = 0` と `q ≥ 1` の場合: `‖Z (-X)^q‖ ≤ ‖Z‖ ‖X‖^q`。 -/
theorem norm_mul_neg_pow_le (X Z : TensorPow M) (q : ℕ) : ‖Z * (-X) ^ q‖ ≤ ‖Z‖ * ‖X‖ ^ q := by
  rcases Nat.eq_zero_or_pos q with rfl | hq
  · rw [pow_zero, mul_one, pow_zero, mul_one]
  · calc ‖Z * (-X) ^ q‖ ≤ ‖Z‖ * ‖(-X) ^ q‖ := norm_mul_le _ _
      _ = ‖Z‖ * ‖X ^ q‖ := by rw [norm_neg_pow]
      _ ≤ ‖Z‖ * ‖X‖ ^ q := mul_le_mul_of_nonneg_left (norm_pow_le_of_pos X q hq) (norm_nonneg _)

/-- 本文 Step 4: `‖X^p Y (-X)^q‖ ≤ a^p a^q ‖Y‖`（`a = ‖X‖`）。 -/
theorem norm_pow_mul_mul_neg_pow_le (X Y : TensorPow M) (p q : ℕ) :
    ‖X ^ p * Y * (-X) ^ q‖ ≤ ‖X‖ ^ p * ‖X‖ ^ q * ‖Y‖ := by
  calc ‖X ^ p * Y * (-X) ^ q‖ ≤ ‖X ^ p * Y‖ * ‖X‖ ^ q := norm_mul_neg_pow_le X _ q
    _ ≤ (‖X‖ ^ p * ‖Y‖) * ‖X‖ ^ q :=
        mul_le_mul_of_nonneg_right (norm_pow_mul_le X Y p) (pow_nonneg (norm_nonneg _) _)
    _ = ‖X‖ ^ p * ‖X‖ ^ q * ‖Y‖ := by ring

/-- 本文 Step 5 の実数側: `a ≥ 0`、`L := ⌊N/2⌋` のとき
`Σ_{(p,q) ∈ D_N} (a^p/p!)(a^q/q!) ≤ 2 E(a) R_L(a)`（`E(a) = Σ_n a^n/n!`、`R_L(a) = E(a) - E_L(a)`）。
`D_N ⊂ A_N := {p > L} ∪ {q > L}`（`p ≤ L` かつ `q ≤ L` なら `p + q ≤ N`）と、
長方形の添字集合の和の積への分解、`Σ_{p=L+1}^{N} a^p/p! ≤ R_L(a)`、`E_N(a) ≤ E(a)` による。 -/
theorem sum_corner_le (a : ℝ) (ha : 0 ≤ a) (N : ℕ) :
    ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
        a ^ pq.1 / (pq.1 ! : ℝ) * (a ^ pq.2 / (pq.2 ! : ℝ))
      ≤ 2 * (∑' n, a ^ n / (n ! : ℝ)) *
          ((∑' n, a ^ n / (n ! : ℝ)) - ∑ p ∈ Finset.range (N / 2 + 1), a ^ p / (p ! : ℝ)) := by
  have he0 : ∀ n : ℕ, 0 ≤ a ^ n / (n ! : ℝ) := fun n => div_nonneg (pow_nonneg ha n) (Nat.cast_nonneg _)
  have hsum : Summable (fun n : ℕ => a ^ n / (n ! : ℝ)) := Real.summable_pow_div_factorial a
  set e : ℕ → ℝ := fun n => a ^ n / (n ! : ℝ) with he
  set E := ∑' n, e n
  set L := N / 2
  set R := Finset.range (N + 1)
  set RL := R.filter (fun p => L < p)
  -- `Σ_{p=L+1}^{N} e p ≤ R_L = E - E_L`
  have htail : ∑ p ∈ RL, e p ≤ E - ∑ p ∈ Finset.range (L + 1), e p := by
    have hsplit := Finset.sum_filter_add_sum_filter_not R (fun p => L < p) e
    have hlow : R.filter (fun p => ¬ L < p) = Finset.range (L + 1) := by
      ext p; simp only [R, L, Finset.mem_filter, Finset.mem_range]; omega
    rw [hlow] at hsplit
    have hle : ∑ p ∈ R, e p ≤ E := hsum.sum_le_tsum _ (fun n _ => he0 n)
    linarith
  have hpart : ∑ p ∈ R, e p ≤ E := hsum.sum_le_tsum _ (fun n _ => he0 n)
  -- `D_N ⊂ A_N`
  have hsub : (R ×ˢ R).filter (fun pq => ¬ pq.1 + pq.2 ≤ N) ⊆ RL ×ˢ R ∪ R ×ˢ RL := by
    intro pq hpq
    simp only [RL, R, L, Finset.mem_filter, Finset.mem_product, Finset.mem_range,
      Finset.mem_union] at hpq ⊢
    omega
  have hnn : ∀ pq : ℕ × ℕ, 0 ≤ e pq.1 * e pq.2 := fun pq => mul_nonneg (he0 _) (he0 _)
  have hRL0 : 0 ≤ ∑ p ∈ RL, e p := Finset.sum_nonneg fun n _ => he0 n
  have hR0 : 0 ≤ ∑ p ∈ R, e p := Finset.sum_nonneg fun n _ => he0 n
  have hE0 : 0 ≤ E := hR0.trans hpart
  calc ∑ pq ∈ (R ×ˢ R).filter (fun pq => ¬ pq.1 + pq.2 ≤ N), e pq.1 * e pq.2
      ≤ ∑ pq ∈ RL ×ˢ R ∪ R ×ˢ RL, e pq.1 * e pq.2 :=
        Finset.sum_le_sum_of_subset_of_nonneg hsub fun pq _ _ => hnn pq
    _ ≤ ∑ pq ∈ RL ×ˢ R, e pq.1 * e pq.2 + ∑ pq ∈ R ×ˢ RL, e pq.1 * e pq.2 := by
        rw [← Finset.sum_union_inter]
        exact le_add_of_nonneg_right (Finset.sum_nonneg fun pq _ => hnn pq)
    _ = (∑ p ∈ RL, e p) * (∑ q ∈ R, e q) + (∑ p ∈ R, e p) * (∑ q ∈ RL, e q) := by
        rw [Finset.sum_mul_sum, Finset.sum_mul_sum, Finset.sum_product, Finset.sum_product]
    _ ≤ (E - ∑ p ∈ Finset.range (L + 1), e p) * E + E * (E - ∑ p ∈ Finset.range (L + 1), e p) := by
        gcongr; linarith [htail, hpart, hRL0, hR0, hE0]
    _ = 2 * E * (E - ∑ p ∈ Finset.range (L + 1), e p) := by ring

/-- 本文 Step 5: `‖Q_N - P_N‖ → 0`。 -/
theorem matExpPartialSum_conj_sub_adPartialSum_tendsto_zero (X Y : TensorPow M) :
    Tendsto (fun N => ‖matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N‖)
      atTop (𝓝 0) := by
  have hsum : Summable (fun n : ℕ => ‖X‖ ^ n / (n ! : ℝ)) := Real.summable_pow_div_factorial ‖X‖
  -- `R_L(a) → 0`（`L → ∞`）と `⌊N/2⌋ → ∞`
  have hR : Tendsto (fun L => (∑' n, ‖X‖ ^ n / (n ! : ℝ)) -
      ∑ p ∈ Finset.range (L + 1), ‖X‖ ^ p / (p ! : ℝ)) atTop (𝓝 0) := by
    have h := (hsum.hasSum.tendsto_sum_nat.comp (tendsto_add_atTop_nat 1))
    simpa using (tendsto_const_nhds (x := ∑' n, ‖X‖ ^ n / (n ! : ℝ))).sub h
  have hhalf : Tendsto (fun N : ℕ => N / 2) atTop atTop :=
    Filter.tendsto_atTop_atTop.2 fun b => ⟨2 * b, fun N hN => by omega⟩
  have hbound : Tendsto (fun N : ℕ =>
      ‖Y‖ * (2 * (∑' n, ‖X‖ ^ n / (n ! : ℝ)) * ((∑' n, ‖X‖ ^ n / (n ! : ℝ)) -
        ∑ p ∈ Finset.range (N / 2 + 1), ‖X‖ ^ p / (p ! : ℝ)))) atTop (𝓝 0) := by
    simpa using (((hR.comp hhalf).const_mul (2 * ∑' n, ‖X‖ ^ n / (n ! : ℝ))).const_mul ‖Y‖)
  refine squeeze_zero (fun N => norm_nonneg _) (fun N => ?_) hbound
  rw [matExpPartialSum_conj_sub_adPartialSum]
  calc _ ≤ ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          ‖(((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹) • (X ^ pq.1 * Y * (-X) ^ pq.2)‖ := norm_sum_le _ _
    _ ≤ ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter (fun pq => ¬ pq.1 + pq.2 ≤ N),
          ‖Y‖ * (‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ))) := by
        refine Finset.sum_le_sum fun pq _ => ?_
        rw [norm_smul]
        have hc : ‖((pq.1 ! : ℂ))⁻¹ * ((pq.2 ! : ℂ))⁻¹‖ = ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ := by
          rw [norm_mul, norm_inv, norm_inv, Complex.norm_natCast, Complex.norm_natCast]
        rw [hc]
        calc ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ * ‖X ^ pq.1 * Y * (-X) ^ pq.2‖
            ≤ ((pq.1 ! : ℝ))⁻¹ * ((pq.2 ! : ℝ))⁻¹ * (‖X‖ ^ pq.1 * ‖X‖ ^ pq.2 * ‖Y‖) :=
              mul_le_mul_of_nonneg_left (norm_pow_mul_mul_neg_pow_le X Y _ _) (by positivity)
          _ = ‖Y‖ * (‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ))) := by ring
    _ = ‖Y‖ * ∑ pq ∈ (Finset.range (N + 1) ×ˢ Finset.range (N + 1)).filter
          (fun pq => ¬ pq.1 + pq.2 ≤ N), ‖X‖ ^ pq.1 / (pq.1 ! : ℝ) * (‖X‖ ^ pq.2 / (pq.2 ! : ℝ)) := by
        rw [Finset.mul_sum]
    _ ≤ _ := mul_le_mul_of_nonneg_left (sum_corner_le ‖X‖ (norm_nonneg X) N) (norm_nonneg Y)

/-- 本文 Step 6: `P_N → exp(X) Y exp(-X)`（`P_N = Q_N - (Q_N - P_N)`、Step 2 と Step 5）。 -/
theorem adPartialSum_tendsto (X Y : TensorPow M) :
    Tendsto (adPartialSum X Y) atTop (𝓝 (NormedSpace.exp X * Y * NormedSpace.exp (-X))) := by
  have h0 : Tendsto (fun N => matExpPartialSum X N * Y * matExpPartialSum (-X) N - adPartialSum X Y N)
      atTop (𝓝 0) := tendsto_zero_iff_norm_tendsto_zero.2
        (matExpPartialSum_conj_sub_adPartialSum_tendsto_zero X Y)
  simpa using (matExpPartialSum_conj_tendsto X Y).sub h0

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

/-- `Mat(2,ℂ)^{⊗M}` に本文 `def_matrix_norm` のノルムを入れた文脈で述べた版。
公開する `Ising2D.hasSum_matExp_conj` はこれをノルム非依存の形へ移したものである。 -/
private theorem hasSum_matExp_conj_frobenius (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A)
      (NormedSpace.exp X * A * NormedSpace.exp (-X)) := by
  have hs : Summable (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) := by
    refine Summable.of_norm_bounded
      ((Real.summable_pow_div_factorial (2 * ‖X‖)).mul_right ‖A‖) fun n => ?_
    rw [norm_smul, norm_inv, Complex.norm_natCast, div_eq_inv_mul, mul_assoc]
    exact mul_le_mul_of_nonneg_left (norm_adPow_le X A n) (by positivity)
  have hlim := (hs.hasSum.tendsto_sum_nat.comp (tendsto_add_atTop_nat 1))
  have heq : (∑' n, ((n ! : ℂ))⁻¹ • adPow X n A) = NormedSpace.exp X * A * NormedSpace.exp (-X) :=
    tendsto_nhds_unique hlim (adPartialSum_tendsto X A)
  rw [← heq]
  exact hs.hasSum

end ExpConjugation

set_option backward.isDefEq.respectTransparency false in
/-- **具体版の本体**（人手証明 `<exp_X_Y_exp_-X>`）:
`Mat(2,ℂ)^{⊗M}` において級数 `Σ_n (1/n!) ad_X^n(A)` は収束し、その和は
`exp(X) A exp(-X)` に等しい。 -/
theorem hasSum_matExp_conj (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) (matExp X * A * matExp (-X)) :=
  hasSum_matExp_conj_frobenius X A

set_option backward.isDefEq.respectTransparency false in
/-- 同じ主張を `tsum` で書いた版（人手証明 `<exp_X_Y_exp_-X>` の等式そのもの）。 -/
theorem matExp_conj_eq_tsum (X A : TensorPow M) :
    matExp X * A * matExp (-X) = ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A :=
  (hasSum_matExp_conj X A).tsum_eq.symm

set_option backward.isDefEq.respectTransparency false in
/-- 単元 `Ising2D.matExpUnits X` を使った `Ad_{exp X}` の形
（人手証明 `<exp_X_Y_exp_-X>` の `Ad_{exp(X)}(Y) = exp(ad_X)(Y)`）。 -/
theorem matExpUnits_conj_eq_tsum (X A : TensorPow M) :
    ((matExpUnits X : (TensorPow M)ˣ) : TensorPow M) * A *
        (((matExpUnits X)⁻¹ : (TensorPow M)ˣ) : TensorPow M)
      = ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A := by
  rw [matExpUnits_val, matExpUnits_inv]
  exact matExp_conj_eq_tsum X A

end Ising2D
