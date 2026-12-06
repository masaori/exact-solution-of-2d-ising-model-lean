/-
# `T_{(V^{(+)})} = T_{(V̌')}`

対応する人手証明のラベル: `T_V_plus_eq_T_check_Vprime`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_008_claim_T_eq`）

## 形式化の方針

原文 Step 1〜4（両者が単位的環準同型かつ線型 → `Z_m, Y_m` 上で一致 →
一致する元の集合 `ℰ` が部分代数 → `Z_Y_generate_algebra` で `ℰ = Mat(2^M,ℂ)`）は、
mathlib の `AlgHom.equalizer`（2 つの代数準同型が一致する部分代数。`T_g` はこの証明の中でだけ
代数の準同型として組む）と
013 章の `Ising2D.checkZ_checkY_generate_algebra`（`Ǎdjoin{Ž,Y̌} = ⊤`）で尽きる。

原文が `Z_m, Y_m` を経由している（Step 2 で `recover_Z_Y_from_check_Z_Y` を使う）のに対し、
本ファイルは `Ž_μ, Y̌_μ` の生成性を直接使う。013 章の
`checkZ_checkY_generate_algebra` が原文 Step 2 と Step 4 を合わせたものになっている
（その証明の中で復元公式を使っている）ので、内容は同じである。

**本ファイルは `V^{(+)}` の定義（014 章）に依存しない。**
「可逆元による共役どうしが `Ž, Y̌` 上で一致すれば全体で一致する」という形で述べており、
`V^{(+)}` はその特殊化にすぎない。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimTVPlusEqTCheckVprimeOnCheckZY
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRecoverZYFromCheckZY

namespace Ising2D

variable {M : ℕ}

/-- **原文 `T_V_plus_eq_T_check_Vprime`**（`V^{(+)}` に依存しない一般形）。

`Ž_μ, Y̌_μ`（`μ ∈ 𝓜̌`）の上で一致する 2 つの共役は、`Mat(2^M,ℂ)` の全体で一致する。 -/
theorem TConj_eq_of_eq_on_checkZY (hM : M ≠ 0) (u v : (TensorPow M)ˣ)
    (hZ : ∀ j : Fin M,
      TConj u (checkZ M (finIndexToZZ M j)) = TConj v (checkZ M (finIndexToZZ M j)))
    (hY : ∀ j : Fin M,
      TConj u (checkY M (finIndexToZZ M j)) = TConj v (checkY M (finIndexToZZ M j))) :
    ∀ x : TensorPow M, TConj u x = TConj v x := by
  -- 原文 Step 1: `T_w` は単位的環準同型かつ ℂ 線型（スカラーを固定する）。`AlgHom.equalizer` に渡すため、
  -- この証明の中でだけ `T_w` を ℂ 代数の準同型として組む。
  let conjAlgHom : (TensorPow M)ˣ → TensorPow M →ₐ[ℂ] TensorPow M := fun w =>
    { toFun := TConj w
      map_one' := by rw [TConj_apply, mul_one, Units.mul_inv]
      map_mul' := fun a b => by
        simp only [TConj_apply]
        rw [show (w : TensorPow M) * a * ((w⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
              ((w : TensorPow M) * b * ((w⁻¹ : (TensorPow M)ˣ) : TensorPow M))
            = (w : TensorPow M) * a * (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (w : TensorPow M)) *
              b * ((w⁻¹ : (TensorPow M)ˣ) : TensorPow M) by noncomm_ring,
          Units.inv_mul, mul_one, mul_assoc (w : TensorPow M) a b]
      map_zero' := by rw [TConj_apply, mul_zero, zero_mul]
      map_add' := fun a b => by simp only [TConj_apply, mul_add, add_mul]
      commutes' := fun r => by
        show (w : TensorPow M) * algebraMap ℂ (TensorPow M) r * ((w⁻¹ : (TensorPow M)ˣ) : TensorPow M)
          = algebraMap ℂ (TensorPow M) r
        rw [← Algebra.commutes, mul_assoc, Units.mul_inv, mul_one] }
  have hle : Algebra.adjoin ℂ (checkZYSet M)
      ≤ AlgHom.equalizer (conjAlgHom u) (conjAlgHom v) := by
    apply Algebra.adjoin_le
    rintro w (⟨j, rfl⟩ | ⟨j, rfl⟩)
    · exact hZ j
    · exact hY j
  rw [checkZ_checkY_generate_algebra hM] at hle
  intro x
  exact hle (Algebra.mem_top (R := ℂ) (x := x))

/-- **原文 `T_V_plus_eq_T_check_Vprime` そのもの**。

`T_{(V^{(+)})}` を可逆元 `uPlus` による共役として与え、014 章・015 章の内容を
`hT` / `hlamPlus` / `hlamMinus` として受け取る。 -/
theorem TVPlus_eq_TCheckVprime (P : IsingParam) (g : ℤ → ℂ) (hM : M ≠ 0)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ)
    (uPlus : (TensorPow M)ˣ)
    (hT : ∀ j : Fin M, ActsBy (TConj uPlus)
      (checkZ M (finIndexToZZ M j)) (checkY M (finIndexToZZ M j))
      (AMat P.const (thetaTilde M (finIndexToZZ M j))))
    (hlamPlus : ∀ j : Fin M,
      ((lambdaPlusR P.const (thetaTilde M (finIndexToZZ M j)) : ℝ) : ℂ) = Complex.exp (g (finIndexToZZ M j)))
    (hlamMinus : ∀ j : Fin M,
      ((lambdaMinusR P.const (thetaTilde M (finIndexToZZ M j)) : ℝ) : ℂ) = Complex.exp (-g (finIndexToZZ M j))) :
    ∀ x : TensorPow M, TConj uPlus x = TConj (checkVprimeUnits P.const M g) x :=
  TConj_eq_of_eq_on_checkZY hM uPlus (checkVprimeUnits P.const M g)
    (fun j => (TVPlus_eq_TCheckVprime_on_checkZY P g hM hgconj (TConj_preservesLinComb uPlus)
      hT hlamPlus hlamMinus j).1)
    (fun j => (TVPlus_eq_TCheckVprime_on_checkZY P g hM hgconj (TConj_preservesLinComb uPlus)
      hT hlamPlus hlamMinus j).2)

end Ising2D
