/-
# `c(M) ≤ 2c_+(M)` を必要十分版の記録の特殊化として述べる（形式化の記録）

対応する人手の主張は `c_between_Lambda_half_and_twice_Lambda_half` の Step 2
（正本 `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）。

本ファイルの宣言 `onsager_step3_c_le_two_c_plus` は、必要十分版の記録 `NecSuf.rayleighSup_le_two_mul_evenSectorRayleighSup`
（`NecSuf/EvenSectorUpperBound.lean`。人手の Step 2 が `W_ℝ`・`ε_ℝ` で書き直される前の形の形式化で、今の Step 2 の必要十分版ではない）を
`ε = epsilonR M`（成分ごとに `NecSuf.permMat flipConf` に等しい）で特殊化し、成分が正で `ε` と可換な実対称行列 `W` 一般について述べたものである。
人手の鎖と 1 対 1 ではない。人手の鎖と 1 対 1 の具体版は `TheoremOnsagerExactSolution.lean` の `c_le_twice_c_plus_physical` で、
通しの定理はそちらを引き、本ファイルを使わない。

記録は `c(M)`・`c_+(M)` を必要十分版の側の同じ式の定義 `NecSuf.rayleighSup'`・`evenSectorRayleighSup'` で述べる。
`onsager_step3_c_le_two_c_plus` はそれを具体版の `rayleighSup`・`evenSectorRayleighSup` の主張として受け取る（同じ式なので
定義を開けば一致する。一致を述べる補題は導出 `DefinitionSectorRayleighSupFromNecSuf.lean` にある）。
-/
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerExactSolution
import Ising2D.NecSuf.EvenSectorUpperBound

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 人手 `c_between_Lambda_half_and_twice_Lambda_half` Step 2 の主張を、成分が正で `ε` と可換な実対称行列 `W` 一般について
記録 `NecSuf.rayleighSup_le_two_mul_evenSectorRayleighSup`（Step 2 の前の形の形式化。今の Step 2 の必要十分版ではない）から
`ε = epsilonR M`（成分ごとに `permMat flipConf` に等しい）で特殊化したもの（形式化の記録）。
人手の鎖と 1 対 1 の具体版は `c_le_twice_c_plus_physical`（`TheoremOnsagerExactSolution.lean`）で、通しの定理はそちらを引く。 -/
theorem onsager_step3_c_le_two_c_plus {W : Matrix (Conf M) (Conf M) ℝ} (hW : W.IsSymm)
    (hpos : ∀ k l, 0 < W k l)
    (hcomm : epsilonR M * W = W * epsilonR M) :
    rayleighSup (card_conf_is_at_least_one M) W
      ≤ 2 * evenSectorRayleighSup (card_conf_is_at_least_one M) W (epsilonR M) := by
  have h : epsilonR M = NecSuf.permMat (flipConf (M := M)) :=
    Matrix.ext fun l k => by rw [epsilonR_apply, NecSuf.permMat_apply]
  rw [h] at hcomm ⊢
  -- `π∘π = id`（具体版 `flipConf_involutive` は通しの証明が使わないので `RoutesNotAdopted` にある。ここでは直接示す）
  have hinv : Function.Involutive (flipConf (M := M)) := fun s =>
    funext fun m => by rw [flipConf_apply, flipConf_apply]; generalize s m = i; fin_cases i <;> rfl
  exact NecSuf.rayleighSup_le_two_mul_evenSectorRayleighSup hW (fun k l => (hpos k l).le)
    hinv hcomm

end Ising2D
