/-
# `Mat(2, ℂ)^{⊗M}` の Kronecker 表現の土台

人手証明で `Mat(2, CC)^(times.o M)` と書かれている対象は、具体的な行列
`TensorPow M = Matrix (Conf M) (Conf M) ℂ`（スピン配置で添字づけた行列環 = Kronecker 表現。`Ising2D/Basic.lean`）で表す。
本ファイルは、各サイトの行列の成分の有限積 `siteProd`（人手 `def_kronecker` (2)）、
行列単位 `E`、行列指数関数 `matExp` とその級数表示 `matExp_hasSum`（人手 `def_exp`）を置く。

抽象テンソル冪 `⨂[ℂ] (_ : Fin M), Mat(2, ℂ)` は本文に出さない（README 2 節）。それとの ℂ-代数同型
`tensorPowAlgEquiv` は mathlib の抽象テンソル積の一般論で述べるので、導出のファイル
`MathematicalTools/KroneckerProductAndMultiFactorBasis/TheoremTensorBasisFromNecSuf.lean` に置く。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Data.Matrix.Basis
import Mathlib.LinearAlgebra.Multilinear.Basic
import Mathlib.LinearAlgebra.PiTensorProduct.Basis
import Mathlib.LinearAlgebra.Matrix.StdBasis
import Ising2D.Basic
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerProductSumFactorization

open scoped TensorProduct
open Module

namespace Ising2D

section Bridge

variable (M : ℕ)

/-- 各サイトの行列を成分ごとに掛け合わせたクロネッカー積（人手 `def_kronecker` (2) の成分の式）

`(x_0, …, x_{M-1}) ↦ [ (s, t) ↦ ∏_{i} (x_i)_{s(i), t(i)} ]`。

これは Kronecker 積 `x_0 ⊗ₖ ⋯ ⊗ₖ x_{M-1}` を、添字を `Fin (2^M)` ではなく
スピン配置 `Conf M` で書いたものにほかならない。本文の定義どおり成分の有限積で定める、ただの関数である
（各因子についての線型性は本文 `kronecker_multilinear` の成分の計算で示す。
`MathematicalTools/KroneckerProductAndMultiFactorBasis/ClaimKroneckerMultilinear.lean`）。 -/
noncomputable def siteProd (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) : TensorPow M :=
  Matrix.of fun s t => ∏ i : Fin M, x i (s i) (t i)

@[simp]
theorem siteProd_apply (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (s t : Conf M) :
    siteProd M x s t = ∏ i : Fin M, x i (s i) (t i) := rfl

/-- **人手 `kronecker_product_rule` (2)**: `siteProd` は単位元を単位元に送る。 -/
theorem siteProd_one_positive (m : ℕ) : siteProd (m + 1) 1 = 1 := by
  ext s t
  simp only [siteProd_apply, Pi.one_apply, Matrix.one_apply]
  by_cases hst : s = t
  · subst t
    simp
  · have hdiff : ∃ k : Fin (m + 1), s k ≠ t k := by
      by_contra h
      apply hst
      funext k
      by_contra hk
      exact h ⟨k, hk⟩
    obtain ⟨k, hk⟩ := hdiff
    rw [if_neg hst]
    exact Finset.prod_eq_zero (Finset.mem_univ k) (by simp [hk])

/-- 空の因子列も含めた `siteProd_one_positive`。 -/
theorem siteProd_one : siteProd M 1 = 1 := by
  cases M with
  | zero =>
      ext s t
      have hst : s = t := funext fun k => k.elim0
      subst t
      simp [siteProd_apply]
  | succ m => exact siteProd_one_positive m

/-- **人手 `kronecker_product_rule` (1)**: `siteProd` は積を保つ。
行列積の成分、各因子の積の成分、多重添字の和の分解、各因子の行列積の成分の順に照合する。 -/
theorem siteProd_mul_positive (m : ℕ)
    (x y : Fin (m + 1) → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd (m + 1) (x * y) = siteProd (m + 1) x * siteProd (m + 1) y := by
  apply Eq.symm
  ext s t
  calc
    (siteProd (m + 1) x * siteProd (m + 1) y) s t
        = ∑ K : Conf (m + 1), siteProd (m + 1) x s K * siteProd (m + 1) y K t := rfl
    _ = ∑ K : Conf (m + 1),
          (∏ k : Fin (m + 1), x k (s k) (K k)) *
          (∏ k : Fin (m + 1), y k (K k) (t k)) := rfl
    _ = ∑ K : Conf (m + 1), ∏ k : Fin (m + 1),
          x k (s k) (K k) * y k (K k) (t k) := by
            apply Finset.sum_congr rfl
            intro K _
            exact complex_product_mul_pairwise
              (fun k => x k (s k) (K k)) (fun k => y k (K k) (t k))
    _ = ∏ k : Fin (m + 1), ∑ u : Fin 2, x k (s k) u * y k u (t k) :=
        sum_over_multi_index_of_product_eq_product_of_sums m
          (fun k u => x k (s k) u * y k u (t k))
    _ = ∏ k : Fin (m + 1), (x k * y k) (s k) (t k) := rfl
    _ = siteProd (m + 1) (x * y) s t := rfl

/-- 空の因子列も含めた `siteProd_mul_positive`。 -/
theorem siteProd_mul (x y : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (x * y) = siteProd M x * siteProd M y := by
  cases M with
  | zero =>
      ext s t
      simp [siteProd_apply, Matrix.mul_apply]
  | succ m => exact siteProd_mul_positive m x y

end Bridge

section MatrixUnits

variable {M : ℕ}

/-- 人手証明 `parts/002_線型空間の一般論/003_lemma_全行列と可換な行列はスカラー.typ` Step 1 の
行列単位 `E_{IJ}`（推奨表現 `TensorPow M` の側）。 -/
noncomputable abbrev E (I J : Conf M) : TensorPow M := Matrix.single I J (1 : ℂ)


end MatrixUnits

section Exponential

/-!
## 行列指数関数が使えること（表現選択の決め手）

人手証明の主対象である転送行列のパウリ行列表示
`V_1 = exp(K_1 (σ^z_1 σ^z_2 + ⋯))`（`first_transfer_matrix_pauli_form`）,
`V_2 = (2 sinh 2K_2)^{M/2} exp(K_2^* (σ^x_1 + ⋯))`（`second_transfer_matrix_pauli_form`）
と、`V_1^{(±)}` などの表式は指数関数を含む（`V_1, V_2` の定義そのものは成分による。
`PartitionFunction/TransferMatrixRepresentation/DefinitionTransferMatrix.lean`）。

`TensorPow M = Matrix (Conf M) (Conf M) ℂ` では mathlib の
`Mathlib.Analysis.Normed.Algebra.MatrixExponential` がそのまま適用できる。
一方 `AbstractTensorPow M` には `NormedRing` インスタンスが無いため
`NormedSpace.exp` を適用できない（`⨂[ℂ] i, A i` に入るのは
`Mathlib.Analysis.Normed.Module.PiTensorProduct.*` のセミノルムのみ）。
-/

/-- 推奨表現では行列指数関数がそのまま定義できる。 -/
noncomputable def matExp {M : ℕ} (A : TensorPow M) : TensorPow M := NormedSpace.exp A

/-- 人手 `def_exp`: `exp(X) = ∑_k (k!)^{-1}X^k`（級数の和として）。

収束は成分ごとに示す。`B = Σ_{P,Q} |X_{PQ}|` とおくと、行列の積の成分の和（`mat_mult`）と三角不等式から
`|(X^k)_{PQ}| ≤ B^k` が `k` についての帰納法で従う。よって `(X^k)_{PQ}/k!` の級数は、実数の級数 `Σ_k B^k/k!` で
上から抑えられて収束する。和が `matExp X` であることは、mathlib の `NormedSpace.exp` が同じ級数の和として
定義されていること（`NormedSpace.exp_eq_tsum`）による。行列のノルムや有限次元の空間の一般論は使わない。 -/
theorem matExp_hasSum {M : ℕ} (X : TensorPow M) :
    HasSum (fun k : ℕ => ((k.factorial : ℂ))⁻¹ • X ^ k) (matExp X) := by
  set B : ℝ := ∑ P : Conf M, ∑ Q : Conf M, ‖X P Q‖ with hB
  have hB0 : 0 ≤ B := Finset.sum_nonneg fun P _ => Finset.sum_nonneg fun Q _ => norm_nonneg _
  -- 成分の評価 `|(X^k)_{PQ}| ≤ B^k`。
  have hbound : ∀ k : ℕ, ∀ P Q : Conf M, ‖(X ^ k) P Q‖ ≤ B ^ k := by
    intro k
    induction k with
    | zero =>
      intro P Q
      rw [pow_zero, pow_zero, Matrix.one_apply]
      split_ifs <;> simp
    | succ k ih =>
      intro P Q
      rw [pow_succ, Matrix.mul_apply, pow_succ]
      calc ‖∑ R, (X ^ k) P R * X R Q‖
          ≤ ∑ R, ‖(X ^ k) P R * X R Q‖ := norm_sum_le _ _
        _ = ∑ R, ‖(X ^ k) P R‖ * ‖X R Q‖ := by simp_rw [norm_mul]
        _ ≤ ∑ R, B ^ k * ‖X R Q‖ :=
          Finset.sum_le_sum fun R _ => mul_le_mul_of_nonneg_right (ih P R) (norm_nonneg _)
        _ = B ^ k * ∑ R, ‖X R Q‖ := (Finset.mul_sum _ _ _).symm
        _ ≤ B ^ k * B := by
          refine mul_le_mul_of_nonneg_left ?_ (pow_nonneg hB0 k)
          exact Finset.sum_le_sum fun R _ =>
            Finset.single_le_sum (f := fun Q' => ‖X R Q'‖) (fun _ _ => norm_nonneg _)
              (Finset.mem_univ Q)
  -- 成分ごとの収束（実数の級数 `Σ_k B^k/k!` との比較）。
  have hsum : Summable (fun k : ℕ => ((k.factorial : ℂ))⁻¹ • X ^ k) := by
    refine Pi.summable.2 fun P => Pi.summable.2 fun Q => ?_
    refine Summable.of_norm_bounded (Real.summable_pow_div_factorial B) fun k => ?_
    have hk : ‖((k.factorial : ℂ))⁻¹‖ = ((k.factorial : ℝ))⁻¹ := by
      rw [norm_inv, Complex.norm_natCast]
    show ‖((k.factorial : ℂ))⁻¹ * (X ^ k) P Q‖ ≤ B ^ k / k.factorial
    rw [norm_mul, hk, div_eq_inv_mul]
    exact mul_le_mul_of_nonneg_left (hbound k P Q) (by positivity)
  have hexp : matExp X = ∑' k : ℕ, ((k.factorial : ℂ))⁻¹ • X ^ k :=
    congrFun (NormedSpace.exp_eq_tsum ℂ) X
  rw [hexp]
  exact hsum.hasSum

end Exponential

end Ising2D
