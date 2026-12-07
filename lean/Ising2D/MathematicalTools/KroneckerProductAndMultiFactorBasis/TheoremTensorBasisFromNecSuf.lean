/-
# `<tensor_basis>` の具体版を必要十分版から導く

対応する人手証明:
`parts/002_線型空間の一般論/000_theorem_テンソル積の基底は基底のテンソル積.typ` (`<tensor_basis>`)

必要十分版は `Ising2D/NecSuf/TensorPowerBasis.lean`。本ファイルは
リポジトリ直下の `README.md` 4 節の規約
「必要十分版から具体版が特殊化で得られる場合は、その導出を明示的に書く」に従って、
既存の宣言（抽象テンソル冪の基底 `Ising2D.tensorPowBasis` / `Ising2D.matTensorPowBasis` と
`Ising2D.matrixUnitBasis`）が必要十分版の特殊化であることを明示する。どれも本文の `tensor_basis` の具体版ではない。

`tensorPowBasis`・`matTensorPowBasis`・`matrixUnitBasis` は mathlib の `Module.Basis`（と抽象テンソル冪
`PiTensorProduct`）で述べた宣言で、本文に対応が無く、具体版のどこからも使われない
（`tensorPowAlgEquiv` の全単射性は、このファイルで逆向きの対応を成分の計算で確かめて示す）。
具体版は mathlib の線型代数の一般論を直接使わないので、これらは具体版のファイルに置かず、このファイルに置く。

## 何が具体で何が抽象か（判断の根拠）

本プロジェクトの本文は抽象テンソル積を使わず、`Mat(2,ℂ)^{⊗M}` を
**具体的な Kronecker 表現 `TensorPow M = Matrix (Conf M) (Conf M) ℂ`** で扱う（README 2 節）。
人手証明 `<tensor_basis>` (1) が使われるのは
`parts/002_線型空間の一般論/003_lemma_全行列と可換な行列はスカラー.typ` Step 1 の
「`cal(E) = { E_{IJ} }` は基底である」である。`Ising2D.matrixUnitBasis`（行列単位の族。mathlib の `Matrix.stdBasis`）は
族の元が `Matrix.single` で、本文 (1) のクロネッカー積の族とは型が違うので、その具体版ではない。
本ファイルではこれを、テンソル積を一切使わない必要十分版
`NecSuf.matrixUnitBasis` の特殊化として得る（`matrixUnitBasis_eq_necSuf`）。

抽象テンソル冪 `AbstractTensorPow M` 側の基底 `matTensorPowBasis` も、
基底の移送 `NecSuf.basisOfLinearEquiv` で Kronecker 表現へ運べる
（`kroneckerTensorPowBasis`）。もとの `<tensor_basis>` (2)（`Mat(2,ℂ)` の任意の基底のクロネッカー積の族。
参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ退避した）は、人手 Step 3 と 1 対 1 に
`RoutesNotAdopted/ClaimsUnusedByChapterGoals/TheoremTensorBasisKroneckerFamilyOfBasis.lean` で示す。
-/
import Ising2D.NecSuf.TensorPowerBasis
import Ising2D.Representation

open scoped TensorProduct
open Module

namespace Ising2D

/-! ## 抽象テンソル冪と Kronecker 表現の ℂ-代数同型（本文には出さない） -/

/-- 比較対象としての抽象テンソル冪表現 `⨂[ℂ] (i : Fin M), Mat(2, ℂ)`。本文には出さない（README 2 節）。

人手証明の記法に見た目は最も近いが、
- ノルム環の構造が入らない（`NormedSpace.exp` が使えない）
- 行列式・跡・固有値など行列固有の API が一切使えない
ため、本プロジェクトの主対象（`V_1, V_2` のパウリ行列表示 `exp(...)`、`V_1^{(±)} = exp(...)` など）を扱えない。 -/
abbrev AbstractTensorPow (M : ℕ) : Type := ⨂[ℂ] (_ : Fin M), Matrix (Fin 2) (Fin 2) ℂ

section Bridge

variable (M : ℕ)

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

end Bridge

/-! ## mathlib の基底で述べた宣言（本文の `tensor_basis` の具体版ではない） -/

section MathlibBases

variable {K : Type*} [CommSemiring K]
variable {V : Type*} [AddCommMonoid V] [Module K V]
variable {ι : Type*}

/-- **抽象テンソル冪の基底（一般形）**。本文の `tensor_basis`（行列単位のクロネッカー積の族が `Mat(2^M, ℂ)` の基底）の
具体版ではない（本文は抽象テンソル積を置かない）。

`b : Module.Basis ι K V` が `K`-加群 `V` の基底ならば、
`p ↦ b (p 0) ⊗ b (p 1) ⊗ ⋯ ⊗ b (p (M-1))`（`p : Fin M → ι`）は
テンソル冪 `V^{⊗M} = ⨂[K] (_ : Fin M), V` の基底である。

mathlib の `Basis.piTensorProduct` をテンソル**冪**（全成分が同一）へ特殊化しただけであり、
証明は mathlib の既存結果に完全に帰着する。 -/
noncomputable def tensorPowBasis (M : ℕ) (b : Basis ι K V) :
    Basis (Fin M → ι) K (⨂[K] (_ : Fin M), V) :=
  Basis.piTensorProduct fun _ => b

/-- `tensorPowBasis` の基底ベクトルが、実際に基底ベクトルのテンソル積になっていること。 -/
@[simp]
theorem tensorPowBasis_apply (M : ℕ) (b : Basis ι K V) (p : Fin M → ι) :
    tensorPowBasis M b p = ⨂ₜ[K] i, b (p i) :=
  Basis.piTensorProduct_apply _ _

/-- `tensorPowBasis` による座標表示。 -/
@[simp]
theorem tensorPowBasis_repr_tprod_apply (M : ℕ) (b : Basis ι K V)
    (x : Fin M → V) (p : Fin M → ι) :
    (tensorPowBasis M b).repr (⨂ₜ[K] i, x i) p = ∏ i : Fin M, b.repr (x i) (p i) :=
  Basis.piTensorProduct_repr_tprod_apply _ _ _

/-- **`tensorPowBasis` を `Mat(2, ℂ)` に適用した系**。本文の `tensor_basis` の具体版ではない。

`Mat(2, ℂ)` の標準基底（行列単位 `E_{ij}`）から作られる族
`p ↦ E_{p(0)} ⊗ ⋯ ⊗ E_{p(M-1)}` は `Mat(2, ℂ)^{⊗M}` の ℂ-基底である。 -/
noncomputable def matTensorPowBasis (M : ℕ) :
    Basis (Fin M → Fin 2 × Fin 2) ℂ (AbstractTensorPow M) :=
  tensorPowBasis M (Matrix.stdBasis ℂ (Fin 2) (Fin 2))

@[simp]
theorem matTensorPowBasis_apply (M : ℕ) (p : Fin M → Fin 2 × Fin 2) :
    matTensorPowBasis M p = ⨂ₜ[ℂ] i, Matrix.single (p i).1 (p i).2 (1 : ℂ) := by
  rw [matTensorPowBasis, tensorPowBasis_apply]
  exact congrArg _ (funext fun i => Matrix.stdBasis_eq_single ℂ (p i).1 (p i).2)

/-- `E_{IJ}` の族を mathlib の `Matrix.stdBasis` で `TensorPow M` の ℂ-基底として述べたもの
（本文の `tensor_basis` の具体版ではない。族の元が `Matrix.single` で、本文 (1) のクロネッカー積の族とは型が違う）。 -/
noncomputable def matrixUnitBasis (M : ℕ) : Basis (Conf M × Conf M) ℂ (TensorPow M) :=
  Matrix.stdBasis ℂ (Conf M) (Conf M)

theorem matrixUnitBasis_apply {M : ℕ} (IJ : Conf M × Conf M) :
    matrixUnitBasis M IJ = E IJ.1 IJ.2 :=
  Matrix.stdBasis_eq_single _ _ _

end MathlibBases

variable (M : ℕ)

/-! ## 本文が実際に使う基底: 人手証明と同じ成分比較で得られる -/

/-- **`<tensor_basis>` (1) を使う場所の具体版**
（行列単位 `E_{IJ}` の族が `TensorPow M` の基底であること）を、
必要十分版 `NecSuf.matrixUnitBasis`（人手証明 `<tensor_basis>` Step 2 と同じ成分比較で証明したもの。
係数は任意の可換環、添字は任意の有限型でよい）の特殊化として得る。 -/
noncomputable def EBasis : Basis (Conf M × Conf M) ℂ (TensorPow M) :=
  NecSuf.matrixUnitBasis ℂ (Conf M)

/-- 上の基底の元が、人手証明の記号 `E_{IJ}` そのものであること。 -/
@[simp]
theorem EBasis_apply (IJ : Conf M × Conf M) : EBasis M IJ = E IJ.1 IJ.2 :=
  NecSuf.matrixUnitBasis_apply IJ

/-- 既存の具体版 `Ising2D.matrixUnitBasis`（mathlib の `Matrix.stdBasis` を使ったもの）と、
人手証明の論法で作った `EBasis` が同じ族であることの確認。 -/
theorem coe_EBasis_eq_matrixUnitBasis : ⇑(EBasis M) = ⇑(matrixUnitBasis M) := by
  funext IJ
  rw [EBasis_apply, matrixUnitBasis_apply]

/-- 人手証明 `<tensor_basis>` Step 2 の成分比較そのもの（`A = Σ_{IJ} A_{IJ} E_{IJ}`）を、
本プロジェクトの記号で述べたもの。 -/
theorem matrix_eq_sum_E (A : TensorPow M) :
    A = ∑ IJ : Conf M × Conf M, A IJ.1 IJ.2 • E IJ.1 IJ.2 :=
  NecSuf.matrix_eq_sum_smul_single A

/-! ## 抽象テンソル冪側の基底を Kronecker 表現へ移す -/

/-- 抽象テンソル冪 `AbstractTensorPow M` の基底
（`<tensor_basis>` そのものの形）を ℂ-代数同型 `tensorPowAlgEquiv` で
Kronecker 表現 `TensorPow M` へ移した基底。

移送に使う事実は「基底は線型同型で移せる」`NecSuf.basisOfLinearEquiv` の 1 つだけ。 -/
noncomputable def kroneckerTensorPowBasis :
    Basis (Fin M → Fin 2 × Fin 2) ℂ (TensorPow M) :=
  NecSuf.basisOfLinearEquiv (matTensorPowBasis M) (tensorPowAlgEquiv M).toLinearEquiv

/-- 移送した基底の像は、各サイトに行列単位を載せた積 `siteProd` である
（人手 `Z_Y_generate_algebra` の Step 3 後半の `E_1 ⋯ E_M = e_1 ⊠ ⋯ ⊠ e_M` と形は同じだが、
ここでの各因子は行列単位で、人手の `{I, σ^x, σ^y, σ^z}` の元ではない）。 -/
@[simp]
theorem kroneckerTensorPowBasis_apply (p : Fin M → Fin 2 × Fin 2) :
    kroneckerTensorPowBasis M p
      = siteProd M (fun i => Matrix.single (p i).1 (p i).2 (1 : ℂ)) := by
  rw [kroneckerTensorPowBasis, NecSuf.basisOfLinearEquiv_apply]
  rw [matTensorPowBasis_apply]
  exact tensorPowAlgEquiv_tprod M _

end Ising2D
