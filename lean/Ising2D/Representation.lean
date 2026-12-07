/-
# `Mat(2, ℂ)^{⊗M}` の Kronecker 表現の土台

人手証明で `Mat(2, CC)^(times.o M)` と書かれている対象は、具体的な行列
`TensorPow M = Matrix (Conf M) (Conf M) ℂ`（スピン配置で添字づけた行列環 = Kronecker 表現。`Ising2D/Basic.lean`）で表す。
本ファイルは、各サイトの行列の成分の有限積 `siteProd`（人手 `def_kronecker` (2)）、添字を `Fin (2^M)` に付け替える
`toFinPowAlgEquiv`、行列単位 `E`、行列指数関数 `matExp` とその級数表示 `matExp_hasSum`（人手 `def_exp`）を置く。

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

/-- `siteProd` は単位元を単位元に送る。 -/
theorem siteProd_one : siteProd M 1 = 1 := by
  ext s t
  simp only [siteProd_apply, Pi.one_apply, Matrix.one_apply]
  rw [Finset.prod_boole]
  simp [funext_iff]

/-- `siteProd` は積を保つ。証明の要は `Finset.prod_univ_sum`
（積と和の入れ替えで、行列積の添字和がスピン配置全体の和になる）。 -/
theorem siteProd_mul (x y : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (x * y) = siteProd M x * siteProd M y := by
  ext s t
  simp only [siteProd_apply, Pi.mul_apply, Matrix.mul_apply]
  rw [Finset.prod_univ_sum, Fintype.piFinset_univ]
  exact Finset.sum_congr rfl fun u _ => Finset.prod_mul_distrib

/-- 添字を `Fin (2^M)` にした Kronecker 表現 `Matrix (Fin (2^M)) (Fin (2^M)) ℂ` は、
`TensorPow M` の**添字の付け替えにすぎない**（`finFunctionFinEquiv : (Fin M → Fin 2) ≃ Fin (2^M)`）。

したがって「`Fin (2^M)` 添字」と「スピン配置添字」は表現力として同じであり、
サイト局所演算子を書くのに添字変換が要らない分だけ後者が扱いやすい、という差だけになる。 -/
noncomputable def toFinPowAlgEquiv :
    TensorPow M ≃ₐ[ℂ] Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ :=
  Matrix.reindexAlgEquiv ℂ ℂ finFunctionFinEquiv

end Bridge

section MatrixUnits

variable {M : ℕ}

/-- 人手証明 `parts/002_線型空間の一般論/003_lemma_全行列と可換な行列はスカラー.typ` Step 1 の
行列単位 `E_{IJ}`（推奨表現 `TensorPow M` の側）。 -/
noncomputable abbrev E (I J : Conf M) : TensorPow M := Matrix.single I J (1 : ℂ)

/-- 人手証明 `centralizer_is_scalar` Step 2 の積公式 `E_{IJ} E_{KL} = δ_{JK} E_{IL}`。

成分 `(P, Q)` を `mat_mult` の和 `Σ_R (E_{IJ})_{PR} (E_{KL})_{RQ}` で計算する。
本文の Step 2 は `E_{IJ}` をクロネッカー積 `E_{i_1 j_1} ⊠ ⋯ ⊠ E_{i_M j_M}` として定め、
`kronecker_product_rule` (1) と `kronecker_multilinear` で示すが、Lean の `E` は `Conf M` で添字づけた
行列の単位（`Matrix.single`）として定めてあるので、その鎖を辿れない（定義の食い違いは未定義の記号の観点の件）。
必要十分版 `Ising2D.NecSuf.single_mul_single_eq_ite` の特殊化としての導出は
`MathematicalTools/FiniteMatricesPauliMatricesAndCommutators/LemmaCentralizerIsScalarFromNecSuf.lean` の
`E_mul_E_of_necSuf` にある。 -/
theorem E_mul_E (I J K L : Conf M) :
    E I J * E K L = if J = K then E I L else 0 := by
  have hE : ∀ A B P Q : Conf M, E A B P Q = if A = P ∧ B = Q then 1 else 0 :=
    fun A B P Q => Matrix.single_apply A B 1 P Q
  ext P Q
  rw [Matrix.mul_apply]
  by_cases h : J = K
  · rw [if_pos h, Finset.sum_eq_single J]
    · rw [hE, hE, hE, ← h]
      by_cases hP : I = P <;> by_cases hQ : L = Q <;> simp [hP, hQ]
    · intro R _ hR
      rw [hE, if_neg (fun hc => hR hc.2.symm), zero_mul]
    · intro hJ; exact absurd (Finset.mem_univ J) hJ
  · rw [if_neg h, Matrix.zero_apply]
    refine Finset.sum_eq_zero fun R _ => ?_
    rw [hE, hE]
    by_cases hR : J = R
    · have h2 : ¬(K = R ∧ L = Q) := fun hc => h (hR.trans hc.1.symm)
      rw [if_neg h2, mul_zero]
    · rw [if_neg (fun hc => hR hc.2), zero_mul]

/-- 人手証明 `centralizer_is_scalar` Step 2 の単位元の展開 `I = Σ_P E_{PP}`。

成分 `(P, Q)` を、和の成分（`finite_sum_of_matrices_entrywise`）と単位行列の成分で計算する。
本文はクロネッカー積の積の規則と多重線型性で示すが、`E_mul_E` と同じ理由でその鎖を辿れない。
必要十分版 `Ising2D.NecSuf.one_eq_sum_single` の特殊化としての導出は `one_eq_sum_E_of_necSuf`
（`LemmaCentralizerIsScalarFromNecSuf.lean`）にある。 -/
theorem one_eq_sum_E : (1 : TensorPow M) = ∑ P : Conf M, E P P := by
  have hE : ∀ A B P Q : Conf M, E A B P Q = if A = P ∧ B = Q then 1 else 0 :=
    fun A B P Q => Matrix.single_apply A B 1 P Q
  ext P Q
  rw [Matrix.sum_apply, Matrix.one_apply, Finset.sum_eq_single P]
  · rw [hE]
    by_cases h : P = Q <;> simp [h]
  · intro R _ hR
    rw [hE, if_neg (fun hc => hR hc.1)]
  · intro hP; exact absurd (Finset.mem_univ P) hP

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
