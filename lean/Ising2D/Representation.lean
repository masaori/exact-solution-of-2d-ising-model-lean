/-
# `Mat(2, ℂ)^{⊗M}` の 2 通りの表現とその一致

人手証明で `Mat(2, CC)^(times.o M)` と書かれている対象を Lean で表す方法として、
本ファイルでは

* `AbstractTensorPow M = ⨂[ℂ] (_ : Fin M), Matrix (Fin 2) (Fin 2) ℂ`（抽象テンソル冪）
* `TensorPow M = Matrix (Conf M) (Conf M) ℂ`（スピン配置で添字づけた行列環 = Kronecker 表現）

の 2 つを実際に構成し、両者が **ℂ-代数として同型**であることを証明する
（`Ising2D.tensorPowAlgEquiv`）。

同型を作ってあるので、どちらの表現で述べた命題も他方へ移送できる。
そのうえで、以降の証明の土台としては `TensorPow M` を推奨する。理由は
`Ising2D/Basic.lean` の docstring および `lean/README.md` を参照。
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

/-- 多重添字 `p : Fin M → Fin 2 × Fin 2` と行列単位の添字対 `(I, J) : Conf M × Conf M` の対応。 -/
def confPairEquiv : (Fin M → Fin 2 × Fin 2) ≃ Conf M × Conf M :=
  Equiv.arrowProdEquivProdArrow _ _ _

/-- **`Mat(2, ℂ)^{⊗M}` の 2 通りの表現は ℂ-代数として同型**。

抽象テンソル冪 `⨂[ℂ] (_ : Fin M), Mat(2, ℂ)` と、スピン配置で添字づけた行列環
`Matrix (Conf M) (Conf M) ℂ` は ℂ-代数同型である。
同型写像は `⨂ₜ x ↦ [ (s,t) ↦ ∏_i (x_i)_{s(i)t(i)} ]`（= Kronecker 積）。

`PiTensorProduct.liftAlgHom` は多重線型写像を要求するので、`siteProd M` の各因子についての
加法性・スカラー倍を成分の有限積の計算（第 `j` 因子とそれ以外への分解）で示し、この定義の中でだけ
多重線型写像に組む。全単射であることは、逆向きの対応
`X ↦ Σ_{(s,t)} X_{st} • (⨂ᵢ E_{s(i) t(i)})` を成分の計算で両側の逆として確かめて示す
（`siteProd` は各サイトに行列単位を載せた積を行列単位へ送る。逆向きは、各因子を `2 × 2` の行列単位で
成分展開し、多重線型性で和を外へ出す）。基底の一般論は使わない。 -/
noncomputable def tensorPowAlgEquiv : AbstractTensorPow M ≃ₐ[ℂ] TensorPow M := by
  let f : AbstractTensorPow M →ₐ[ℂ] TensorPow M := PiTensorProduct.liftAlgHom
      { toFun := siteProd M
        map_update_add' := fun x j a b => by
          ext s t
          simp only [siteProd_apply, Matrix.add_apply]
          rw [← Finset.prod_erase_mul _ _ (Finset.mem_univ j),
            ← Finset.prod_erase_mul _ _ (Finset.mem_univ j),
            ← Finset.prod_erase_mul _ _ (Finset.mem_univ j)]
          simp only [Function.update_self, Matrix.add_apply, mul_add]
          congr 2 <;> exact Finset.prod_congr rfl fun k hk => by
            rw [Function.update_of_ne (Finset.ne_of_mem_erase hk),
              Function.update_of_ne (Finset.ne_of_mem_erase hk)]
        map_update_smul' := fun x j c a => by
          ext s t
          simp only [siteProd_apply, Matrix.smul_apply, smul_eq_mul]
          rw [← Finset.prod_erase_mul _ _ (Finset.mem_univ j),
            ← Finset.prod_erase_mul _ _ (Finset.mem_univ j)]
          simp only [Function.update_self, Matrix.smul_apply, smul_eq_mul]
          rw [mul_left_comm]
          congr 2
          exact Finset.prod_congr rfl fun k hk => by
            rw [Function.update_of_ne (Finset.ne_of_mem_erase hk),
              Function.update_of_ne (Finset.ne_of_mem_erase hk)] }
      (siteProd_one M) (siteProd_mul M)
  have htprod : ∀ x : Fin M → Matrix (Fin 2) (Fin 2) ℂ, f (⨂ₜ[ℂ] i, x i) = siteProd M x :=
    fun x => by simp [f]
  -- 正方行列の成分展開 `X = Σ_{(a,b)} X_{ab} • E_{ab}`（成分ごとの計算）。
  have hexpand : ∀ {n : Type} [Fintype n] [DecidableEq n] (X : Matrix n n ℂ),
      X = ∑ ab : n × n, X ab.1 ab.2 • Matrix.single ab.1 ab.2 (1 : ℂ) := by
    intro n _ _ X
    ext a b
    rw [Matrix.sum_apply, Finset.sum_eq_single (a, b)]
    · simp
    · rintro ⟨c, d⟩ _ hcd
      rw [Matrix.smul_apply, Matrix.single_apply, if_neg, smul_zero]
      rintro ⟨rfl, rfl⟩
      exact hcd rfl
    · intro h; exact absurd (Finset.mem_univ _) h
  -- 各サイトに行列単位を載せた積は行列単位（クロネッカー積の成分の計算）。
  have hsingle : ∀ s t : Conf M,
      siteProd M (fun i => Matrix.single (s i) (t i) (1 : ℂ)) = Matrix.single s t (1 : ℂ) := by
    intro s t
    ext a b
    simp only [siteProd_apply, Matrix.single_apply]
    rw [Finset.prod_boole]
    simp [funext_iff, forall_and]
  -- 逆向きの対応。
  let g : TensorPow M → AbstractTensorPow M := fun X =>
    ∑ st : Conf M × Conf M, X st.1 st.2 • ⨂ₜ[ℂ] i, Matrix.single (st.1 i) (st.2 i) (1 : ℂ)
  have hg_add : ∀ X Y : TensorPow M, g (X + Y) = g X + g Y := by
    intro X Y
    simp only [g, Matrix.add_apply, add_smul, Finset.sum_add_distrib]
  have hg_smul : ∀ (c : ℂ) (X : TensorPow M), g (c • X) = c • g X := by
    intro c X
    simp only [g, Matrix.smul_apply, smul_eq_mul, mul_smul, Finset.smul_sum]
  have hright : Function.RightInverse g f := by
    intro X
    simp only [g, map_sum, map_smul, htprod, hsingle]
    exact (hexpand X).symm
  have hg_tprod : ∀ x : Fin M → Matrix (Fin 2) (Fin 2) ℂ,
      g (siteProd M x) = ⨂ₜ[ℂ] i, x i := by
    intro x
    have hx : (⨂ₜ[ℂ] i, x i) = ⨂ₜ[ℂ] i,
        ∑ ab : Fin 2 × Fin 2, x i ab.1 ab.2 • Matrix.single ab.1 ab.2 (1 : ℂ) :=
      congrArg _ (funext fun i => hexpand (x i))
    rw [hx, MultilinearMap.map_sum]
    simp only [MultilinearMap.map_smul_univ, g]
    refine Fintype.sum_equiv (confPairEquiv M).symm _ _ fun st => ?_
    simp [confPairEquiv, Equiv.arrowProdEquivProdArrow, siteProd_apply]
  have hleft : Function.LeftInverse g f := by
    intro z
    induction z using PiTensorProduct.induction_on with
    | smul_tprod r x =>
      rw [map_smul, htprod, hg_smul, hg_tprod]
    | add z w hz hw =>
      rw [map_add, hg_add, hz, hw]
  exact AlgEquiv.ofBijective f ⟨hleft.injective, hright.surjective⟩

@[simp]
theorem tensorPowAlgEquiv_tprod (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    tensorPowAlgEquiv M (⨂ₜ[ℂ] i, x i) = siteProd M x := by
  show PiTensorProduct.lift _ (⨂ₜ[ℂ] i, x i) = siteProd M x
  exact PiTensorProduct.lift.tprod x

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
収束は `def_matrix_norm` の行列ノルム（成分の絶対値の二乗和の平方根）で述べられているので、
ここでも同じノルムを入れて引く。 -/
theorem matExp_hasSum {M : ℕ} (X : TensorPow M) :
    HasSum (fun k : ℕ => ((k.factorial : ℂ))⁻¹ • X ^ k) (matExp X) := by
  letI : NormedRing (TensorPow M) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (TensorPow M) := Matrix.frobeniusNormedAlgebra
  exact NormedSpace.exp_series_hasSum_exp' (𝕂 := ℂ) X

end Exponential

end Ising2D
