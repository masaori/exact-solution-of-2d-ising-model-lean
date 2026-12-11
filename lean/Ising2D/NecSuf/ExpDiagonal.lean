/-
# 必要十分版: 対角行列の指数関数

対応する人手証明のラベル: **`exp_of_diagonal_matrix`**
（具体版は `Ising2D/MathematicalTools/MatrixExponentialAndCommutators/ClaimExpOfDiagonalMatrix.lean`。その段の一つを本ファイルの特殊化として述べる導出は同じフォルダの `ClaimExpOfDiagonalMatrixFromNecSuf.lean`）

## この主張に本質的に効いている構造は何か

人手証明（と具体版 `matrixExp_diagonal_apply`）は
「対角行列の積と冪（冪は成分ごとの冪）→ 指数級数の部分和（部分和の成分）→ 極限（成分ごとに収束し、極限は一意）」
という 3 つの中間目標で `exp(D)_{kk} = e^{d_k}`, `exp(D)_{kl} = 0 (k ≠ l)` を示している。
本ファイルの `map_exp_of_continuous` は、同じ 3 つの中間目標を、`D ↦ (D の成分)` に当たる写像 `f` について
一般にたどる。

1. **冪**（具体版の `hpow`）: `f(x^p) = f(x)^p`。`p` の帰納法で、`p = 0` は `f(1) = 1`、
   `p → p+1` は `f(x^p x) = f(x^p) f(x)`（具体版の「対角行列の積」`hmul_ne`・`hmul_eq`）。
   使うのは **`f` が `1` と積を保つこと**だけである。
2. **有限部分和**（具体版の `hS_eq`・`hS_ne`）: `f(Σ_{p∈s} (1/p!) x^p) = Σ_{p∈s} (1/p!) f(x)^p`。
   使うのは **`f` が有限和を保つこと**（加法的であること）と、そこから従う **`1/p!` 倍を保つこと**だけである。
3. **極限**（具体版の `hE_kl`・`hs_eq`・`hs_ne` と `scalar_limit_is_unique`）: 定義域の部分和が `exp x` へ
   収束することを `f` の**連続性**で終域へ運び、終域の `exp (f x)` が同じ部分和の極限であることと
   **極限の一意性**（終域がハウスドルフであること）で一致させる。

したがって「対角行列であること」も「行列であること」も本質ではない。行列のサイズ・複素数であること・
成分の具体形はどれも効いていない。

## 仮定とその理由

* 定義域 `𝔸`: `NormedRing`・`NormedAlgebra ℚ`・`CompleteSpace`。**指数級数が収束すること**（極限の段の出発点）に要る。
  具体版でこれに当たるのは `exp_converges` (1b)（行列の指数級数の収束）である。
* 終域 `𝔹`: 環・位相環・`Algebra ℚ`・`T2Space`。`Algebra ℚ` は `exp` が終域で級数の和として定まることに、
  `T2Space` は極限の一意性に要る。位相環であることは、mathlib の `exp` を終域で定める定義（級数の和 `tsum`）が要求する。**終域にノルムも完備性も要らない**: 終域の級数の収束は、
  定義域の収束を連続性で運んで得るからである（具体版でも、成分 `ℂ` の側の収束は `exp(D)` の収束から成分ごとに得ている）。
* `f`: 環準同型（`1`・積・和を保つ）で連続。環準同型であることは冪と部分和の段に、連続性は極限の段に要る。

部分和は、具体版の `S_N = Σ_{p=0}^{N}` ではなく任意の有限集合 `s` 上の和 `Σ_{p∈s}` で取る。mathlib の `exp` は
級数の和 `∑'`（有限部分和の網の極限）として定義されているので、その極限に合わせるためである。
`S_N` はその `s = {0, …, N}` の場合に当たる。
-/
import Mathlib.Analysis.Normed.Algebra.Exponential

namespace Ising2D.NecSuf

open NormedSpace Filter Topology

open scoped Nat

variable {𝔸 𝔹 : Type*} [NormedRing 𝔸] [NormedAlgebra ℚ 𝔸] [CompleteSpace 𝔸]
  [Ring 𝔹] [TopologicalSpace 𝔹] [IsTopologicalRing 𝔹] [T2Space 𝔹] [Algebra ℚ 𝔹]

/-- **連続な環準同型は指数関数と可換である**（人手証明 `exp_of_diagonal_matrix` の必要十分版）。

人手証明の 3 つの中間目標（冪・有限部分和・極限）を証明の中の `have` で順にたどる。 -/
theorem map_exp_of_continuous {F : Type*} [FunLike F 𝔸 𝔹] [RingHomClass F 𝔸 𝔹]
    (f : F) (hf : Continuous f) (x : 𝔸) : f (exp x) = exp (f x) := by
  -- 中間目標: 冪（具体版の `hpow`。`p` に関する帰納法）
  have hpow : ∀ p : ℕ, f (x ^ p) = f x ^ p := by
    intro p
    induction p with
    | zero =>
      calc f (x ^ 0)
          = f 1 := by rw [pow_zero]                    -- `x^0 := 1`
        _ = 1 := map_one f                             -- `f` は `1` を保つ
        _ = f x ^ 0 := (pow_zero (f x)).symm           -- `f(x)^0 := 1`
    | succ p ih =>
      calc f (x ^ (p + 1))
          = f (x ^ p * x) := by rw [pow_succ]          -- `x^{p+1} := x^p x`
        _ = f (x ^ p) * f x := map_mul f _ _           -- `f` は積を保つ（具体版の「対角行列の積」）
        _ = f x ^ p * f x := by rw [ih]                -- 帰納法の仮定
        _ = f x ^ (p + 1) := (pow_succ (f x) p).symm   -- `f(x)^{p+1} := f(x)^p f(x)`
  -- 中間目標: 指数級数の有限部分和（具体版の `hS_eq`・`hS_ne`）
  have hS : ∀ s : Finset ℕ,
      f (∑ p ∈ s, ((p ! : ℚ))⁻¹ • x ^ p) = ∑ p ∈ s, ((p ! : ℚ))⁻¹ • f x ^ p := by
    intro s
    calc f (∑ p ∈ s, ((p ! : ℚ))⁻¹ • x ^ p)
        = ∑ p ∈ s, f (((p ! : ℚ))⁻¹ • x ^ p) := map_sum f _ s       -- `f` は有限和を保つ
      _ = ∑ p ∈ s, ((p ! : ℚ))⁻¹ • f (x ^ p) := by
          refine Finset.sum_congr rfl fun p _ => ?_
          exact map_inv_natCast_smul f ℚ ℚ (p !) (x ^ p)          -- 加法的な `f` は `1/p!` 倍を保つ（各項へ）
      _ = ∑ p ∈ s, ((p ! : ℚ))⁻¹ • f x ^ p := by
          refine Finset.sum_congr rfl fun p _ => ?_
          rw [hpow p]                                              -- 上の冪を各項へ
  -- 中間目標: 極限。定義域で部分和が `exp x` へ収束する（具体版の `exp_converges` (1b)）
  have hE : Tendsto (fun s : Finset ℕ => ∑ p ∈ s, ((p ! : ℚ))⁻¹ • x ^ p) atTop (𝓝 (exp x)) :=
    exp_series_hasSum_exp' (𝕂 := ℚ) x
  -- `f` の連続性で終域へ運ぶ: `f(部分和) → f(exp x)`
  have hfE : Tendsto (fun s : Finset ℕ => f (∑ p ∈ s, ((p ! : ℚ))⁻¹ • x ^ p)) atTop (𝓝 (f (exp x))) :=
    (hf.tendsto (exp x)).comp hE
  -- 上の有限部分和で書き換えると、`f x` の指数級数の部分和が `f(exp x)` へ収束する
  have hsum : HasSum (fun p : ℕ => ((p ! : ℚ))⁻¹ • f x ^ p) (f (exp x)) := by
    have h : (fun s : Finset ℕ => f (∑ p ∈ s, ((p ! : ℚ))⁻¹ • x ^ p))
        = fun s : Finset ℕ => ∑ p ∈ s, ((p ! : ℚ))⁻¹ • f x ^ p := funext hS
    rw [h] at hfE
    exact hfE
  -- 極限の一意性（具体版の `scalar_limit_is_unique`）: `exp (f x)` はこの級数の和なので `f(exp x)` に等しい
  calc f (exp x)
      = ∑' p : ℕ, ((p ! : ℚ))⁻¹ • f x ^ p := hsum.tsum_eq.symm
    _ = exp (f x) := by rw [exp_eq_tsum_rat]

end Ising2D.NecSuf
