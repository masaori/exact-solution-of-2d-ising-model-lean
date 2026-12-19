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
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Fin.Tuple.Basic
import Ising2D.Basic
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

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

private theorem sum_conf_succ_eq_sum_last_sum_init (N : ℕ)
    (c : Fin (N + 2) → Fin 2 → ℂ) :
    ∑ K : Conf (N + 2), ∏ k, c k (K k)
      = ∑ t : Fin 2, ∑ K : Conf (N + 1),
          (∏ k : Fin (N + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (N + 1)) t :=
  calc ∑ K : Conf (N + 2), ∏ k, c k (K k)
      = ∑ t : Fin 2, ∑ K : Conf (N + 1), ∏ k, c k ((Fin.snoc K t : Conf (N + 2)) k) :=
        calc ∑ K : Conf (N + 2), ∏ k, c k (K k)
            = ∑ p : Fin 2 × Conf (N + 1),
                ∏ k, c k ((Fin.snoc p.2 p.1 : Conf (N + 2)) k) :=
              (Fintype.sum_equiv (Fin.snocEquiv (fun _ => Fin 2)) _ _ (fun _ => rfl)).symm
          _ = ∑ t : Fin 2, ∑ K : Conf (N + 1),
                ∏ k, c k ((Fin.snoc K t : Conf (N + 2)) k) :=
              Fintype.sum_prod_type _
    _ = ∑ t : Fin 2, ∑ K : Conf (N + 1),
          (∏ k : Fin (N + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (N + 1)) t :=
        Finset.sum_congr rfl fun t _ => Finset.sum_congr rfl fun K _ => by
          rw [Fin.prod_univ_castSucc]
          simp only [Fin.snoc_castSucc, Fin.snoc_last]

/-- 多重添字の和を因子ごとの和の積へ直す、本文 `kronecker_product_rule` の帰納法。 -/
theorem sum_over_multi_index_of_product_eq_product_of_sums :
    ∀ (N : ℕ) (c : Fin (N + 1) → Fin 2 → ℂ),
      ∑ K : Conf (N + 1), ∏ k, c k (K k) = ∏ k, ∑ t : Fin 2, c k t
  | 0, c =>
    calc ∑ K : Conf 1, ∏ k, c k (K k)
        = c 0 0 + c 0 1 := by
          rw [Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)) _ (fun t => c 0 t)
            (fun K => Fin.prod_univ_one _)]
          exact Fin.sum_univ_two _
      _ = ∏ k, ∑ t : Fin 2, c k t := by
          rw [Fin.prod_univ_one, Fin.sum_univ_two]
  | N + 1, c =>
    calc ∑ K : Conf (N + 2), ∏ k, c k (K k)
        = ∑ t : Fin 2, ∑ K : Conf (N + 1),
            (∏ k : Fin (N + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (N + 1)) t :=
          sum_conf_succ_eq_sum_last_sum_init N c
      _ = (∑ K : Conf (N + 1), ∏ k : Fin (N + 1), c (Fin.castSucc k) (K k))
            * ∑ t : Fin 2, c (Fin.last (N + 1)) t := by
          rw [Finset.mul_sum]
          exact Finset.sum_congr rfl fun t _ => (Finset.sum_mul _ _ _).symm
      _ = (∏ k : Fin (N + 1), ∑ s : Fin 2, c (Fin.castSucc k) s)
            * ∑ t : Fin 2, c (Fin.last (N + 1)) t := by
          rw [sum_over_multi_index_of_product_eq_product_of_sums N
            (fun k => c (Fin.castSucc k))]
      _ = ∏ k, ∑ t : Fin 2, c k t :=
          (Fin.prod_univ_castSucc (fun k => ∑ t : Fin 2, c k t)).symm

private theorem prod_complex_mul {ι : Type*} [DecidableEq ι] (s : Finset ι)
    (a b : ι → ℂ) :
    s.prod a * s.prod b = s.prod (fun k => a k * b k) := by
  induction s using Finset.induction_on with
  | empty => simp
  | @insert k s hk ih =>
    simp only [Finset.prod_insert hk]
    calc (a k * s.prod a) * (b k * s.prod b)
        = a k * (s.prod a * (b k * s.prod b)) :=
          complex_numbers_form_a_field_mul_assoc _ _ _
      _ = a k * ((s.prod a * b k) * s.prod b) := by
          rw [← complex_numbers_form_a_field_mul_assoc (s.prod a) (b k) (s.prod b)]
      _ = a k * ((b k * s.prod a) * s.prod b) := by
          rw [complex_numbers_form_a_field_mul_comm (s.prod a) (b k)]
      _ = a k * (b k * (s.prod a * s.prod b)) := by
          rw [complex_numbers_form_a_field_mul_assoc (b k) (s.prod a) (s.prod b)]
      _ = (a k * b k) * (s.prod a * s.prod b) :=
          (complex_numbers_form_a_field_mul_assoc _ _ _).symm
      _ = (a k * b k) * s.prod (fun k => a k * b k) := by rw [ih]

/-- 本文 `kronecker_product_rule` (2)。各成分で、添字が一致するときだけ積が 1 になる。 -/
theorem siteProd_one : siteProd M 1 = 1 := by
  ext s t
  calc
    siteProd M 1 s t = ∏ i : Fin M, (if s i = t i then (1 : ℂ) else 0) := by
      simp only [siteProd_apply, Pi.one_apply, Matrix.one_apply]
    _ = if s = t then 1 else 0 := by
      by_cases h : s = t
      · subst t
        simp
      · have hdiff : ∃ i : Fin M, s i ≠ t i := by
          by_contra hn
          apply h
          funext i
          by_contra hi
          exact hn ⟨i, hi⟩
        obtain ⟨i, hi⟩ := hdiff
        simp only [if_neg h]
        exact Finset.prod_eq_zero (Finset.mem_univ i) (if_neg hi)
    _ = (1 : TensorPow M) s t := rfl

/-- 本文 `kronecker_product_rule` (1)。成分を開き、本文の多重添字和の帰納法を適用する。 -/
theorem siteProd_mul (x y : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (x * y) = siteProd M x * siteProd M y := by
  cases M with
  | zero =>
    ext s t
    simp [siteProd, Matrix.mul_apply]
  | succ N =>
    apply Eq.symm
    ext s t
    calc
      (siteProd (N + 1) x * siteProd (N + 1) y) s t
          = ∑ K : Conf (N + 1), siteProd (N + 1) x s K * siteProd (N + 1) y K t := rfl
      _ = ∑ K : Conf (N + 1),
            (∏ k : Fin (N + 1), x k (s k) (K k)) *
            (∏ k : Fin (N + 1), y k (K k) (t k)) := rfl
      _ = ∑ K : Conf (N + 1), ∏ k : Fin (N + 1),
            x k (s k) (K k) * y k (K k) (t k) :=
            Finset.sum_congr rfl fun K _ =>
              prod_complex_mul Finset.univ
                (fun k => x k (s k) (K k)) (fun k => y k (K k) (t k))
      _ = ∏ k : Fin (N + 1), ∑ u : Fin 2, x k (s k) u * y k u (t k) :=
            sum_over_multi_index_of_product_eq_product_of_sums N
              (fun k u => x k (s k) u * y k u (t k))
      _ = ∏ k : Fin (N + 1), (x k * y k) (s k) (t k) := rfl
      _ = siteProd (N + 1) (x * y) s t := rfl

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
