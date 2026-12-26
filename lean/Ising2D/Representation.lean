/-
# `Mat(2, ℂ)^{⊗M}` の Kronecker 表現の土台

人手証明で `Mat(2, CC)^(times.o M)` と書かれている対象は、具体的な行列
`TensorPow M = Matrix (Conf M) (Conf M) ℂ`（スピン配置で添字づけた行列環 = Kronecker 表現。`Ising2D/Basic.lean`）で表す。
本ファイルは、各サイトの行列の成分の有限積 `siteProd`（人手 `def_kronecker` (2)）、
行列単位 `E`、行列指数関数 `matExp`（人手 `def_exp`）を置く。`matExp` の級数表示 `matExp_hasSum` は、収束の主張
`matrix_exp_series_converges` を使うので `MathematicalTools/MatrixExponentialAndCommutators/MatExpAsSeriesSum.lean` に置く。

抽象テンソル冪 `⨂[ℂ] (_ : Fin M), Mat(2, ℂ)` は本文に出さない（README 2 節）。それとの ℂ-代数同型
`tensorPowAlgEquiv` は mathlib の抽象テンソル積の一般論で述べるので、導出のファイル
`MathematicalTools/KroneckerProductAndMultiFactorBasis/TheoremTensorBasisFromNecSuf.lean` に置く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Data.Matrix.Basis
import Mathlib.LinearAlgebra.Multilinear.Basic
import Mathlib.LinearAlgebra.PiTensorProduct.Basis
import Mathlib.LinearAlgebra.Matrix.StdBasis
import Ising2D.Basic
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerProductSumFactorization
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor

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
  rw [siteProd_apply, Matrix.one_apply]
  show ∏ i : Fin (m + 1), (1 : Matrix (Fin 2) (Fin 2) ℂ) (s i) (t i) = _
  by_cases hst : s = t
  · subst t
    calc ∏ i : Fin (m + 1), (1 : Matrix (Fin 2) (Fin 2) ℂ) (s i) (s i)
        = ∏ _i : Fin (m + 1), (1 : ℂ) :=
          Finset.prod_congr rfl fun i _ => Matrix.one_apply_eq (s i)   -- 単位行列の成分
      _ = 1 := finite_product_of_complex_ones (m + 1) (Nat.succ_pos m)  -- `finite_product_of_complex_ones`
      _ = if s = s then 1 else 0 := (if_pos rfl).symm
  · have hdiff : ∃ k : Fin (m + 1), s k ≠ t k := by
      by_contra h
      apply hst
      funext k
      by_contra hk
      exact h ⟨k, hk⟩
    obtain ⟨k, hk⟩ := hdiff
    rw [if_neg hst]
    exact finite_product_with_zero_factor_is_zero (m + 1) (Nat.succ_pos m)
      (fun i => (1 : Matrix (Fin 2) (Fin 2) ℂ) (s i) (t i)) k (Matrix.one_apply_ne hk)
                                                                        -- `finite_product_with_zero_factor_is_zero`

/-- 空の因子列も含めた `siteProd_one_positive`。 -/
theorem siteProd_one : siteProd M 1 = 1 := by
  cases M with
  | zero =>
      ext s t
      have hst : s = t := funext fun k => k.elim0
      subst t
      rw [siteProd_apply, Matrix.one_apply_eq]
      exact Fin.prod_univ_zero _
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
      rw [Matrix.mul_apply, Fintype.sum_unique]
      simp only [siteProd_apply, Fin.prod_univ_zero]
      complex_by_components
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

end Exponential

end Ising2D
