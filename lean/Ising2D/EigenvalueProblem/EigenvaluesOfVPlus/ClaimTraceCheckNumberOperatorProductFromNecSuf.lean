/-
# 数演算子とその補の積のトレース（具体版を必要十分版から導く）

具体版 `ClaimTraceCheckNumberOperatorProduct.lean` の `CheckFermiSetup.trace_projFactor_finProdLeft`（人手 `trace_of_check_number_operator_product` の
帰納法と 1 対 1）を、必要十分版 `Ising2D/NecSuf/TraceOfNumberOperatorProductByLastFactor.lean` の `NecSuf.tau_finProdLeft_projFactor` の
`A := TensorPow M`（`= Mat(2^{M_col},ℂ)`）、`K := ℂ`、`τ := tr`、`half := 2_ℂ^{-1}`（`hhalf` は準備 4 の `inv_two_mul_two_prep4`）、`c := ψ̌^†`（`F.cre`）、`a := ψ̌_{M_col+1-·}`（`F.ann`）、`ι := 𝓜̌` の特殊化として得る。
渡す仮定は、`hlin` が `trace_basic_properties` (1)（`Mat(2^M, ℂ)` の場合の `tensorPow_trace_linear`）、`hcyc` が (2)（`Mat(2^M, ℂ)` の場合の `tensorPow_trace_cyclic`）、`hac` が `check_number_operator_idempotent` (2)
（`ann_mul_cre`）、`hcomm` が `check_number_operators_commute` (1) の第 2 式（`commute_ann_nOp`）、`hτ1` が基底段階（`trace_identity_base_case` と `|𝓜̌| = M_col`）である。
具体版の有限積 `finiteMatrixProduct` は `finiteMatrixProduct_eq_finProdLeft` で必要十分版の `NecSuf.finProdLeft` へ、
具体版の因子 `projFactor` は `projFactor_eq_of_necSuf` で必要十分版の `NecSuf.projFactor` へ移す。

人手の主張の「とくに」（`e_1 = ⋯ = e_k = 1` の `ň` だけの積）の具体版 `trace_nOpProd`・`trace_nOp`・`trace_nOpProd_univ` も、
同じ特殊化を `T := 𝓜̌` で使って同じ形で得る（`trace_nOp_finProdLeft_of_necSuf`・`trace_nOp_of_necSuf`・`trace_nOp_finProdLeft_all_of_necSuf`）。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimTraceCheckNumberOperatorProduct
import Ising2D.NecSuf.TraceOfNumberOperatorProductByLastFactor
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatricesFromNecSuf

namespace Ising2D

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- 具体版の因子 `projFactor`（人手の `R_μ^{(e)}`）は、必要十分版 `NecSuf.projFactor` の `n := ň`（`F.nOp`）の場合である。 -/
theorem projFactor_eq_of_necSuf (T : Finset (CheckIdx M)) : F.projFactor T = NecSuf.projFactor F.nOp T := rfl

/-- `trace_projFactor_finProdLeft` を `NecSuf.tau_finProdLeft_projFactor` の特殊化として得る。 -/
theorem trace_projFactor_finProdLeft_of_necSuf (T : Finset (CheckIdx M)) (r : ℕ) (μ : Fin (r + 1) → CheckIdx M)
    (hμ : Function.Injective μ) :
    tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.projFactor T (μ j))) = (2 : ℂ) ^ (M - (r + 1)) := by
  have hτ1 : tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M) = (2 : ℂ) ^ (Fintype.card (CheckIdx M) - 0) := by
    rw [CheckIdx.card]; exact trace_identity_base_case
  have h := NecSuf.tau_finProdLeft_projFactor (A := TensorPow M) (K := ℂ)
    (tensorPowTrace (card_conf_is_at_least_one M))
    (fun α β x y => tensorPow_trace_linear _ α β x y) (fun x y => tensorPow_trace_cyclic _ x y) (2 : ℂ)⁻¹ inv_two_mul_two_prep4
    F.cre F.ann F.ann_mul_cre (fun i j hij => F.commute_ann_nOp hij) hτ1 T r μ hμ
  rw [CheckIdx.card] at h
  rw [finiteMatrixProduct_eq_finProdLeft, F.projFactor_eq_of_necSuf]
  exact h

/-- 具体版 `trace_nOpProd`（人手の「とくに」）: 相異なる `μ_1,…,μ_k ∈ 𝓜̌` について `tr(ň_{μ_1}⋯ň_{μ_k}) = 2^{M_col-k}`（`k ≥ 1`、人手の `k` が Lean の `r + 1`）。
`trace_projFactor_finProdLeft_of_necSuf` を `T := 𝓜̌`（`e_1 = ⋯ = e_k = 1`）で使う。 -/
theorem trace_nOp_finProdLeft_of_necSuf (r : ℕ) (μ : Fin (r + 1) → CheckIdx M) (hμ : Function.Injective μ) :
    tensorPowTrace (card_conf_is_at_least_one M) (finiteMatrixProduct r (fun j => F.nOp (μ j))) = (2 : ℂ) ^ (M - (r + 1)) := by
  have h := F.trace_projFactor_finProdLeft_of_necSuf Finset.univ r μ hμ
  have he : (fun j => F.projFactor Finset.univ (μ j)) = fun j => F.nOp (μ j) :=
    funext fun j => F.projFactor_of_mem (Finset.mem_univ _)
  rwa [he] at h

/-- 具体版 `trace_nOp`（人手の「とくに」）: `tr(ň_μ) = 2^{M_col-1}`（`k = 1`）。 -/
theorem trace_nOp_of_necSuf (i : CheckIdx M) : tensorPowTrace (card_conf_is_at_least_one M) (F.nOp i) = (2 : ℂ) ^ (M - 1) := by
  have h := F.trace_nOp_finProdLeft_of_necSuf 0 (fun _ => i) (fun a b _ => Fin.ext (by omega))
  rwa [finiteMatrixProduct_zero] at h

/-- 具体版 `trace_nOpProd_univ`（人手の「とくに」）: `k = M_col` のとき `tr(ň_1⋯ň_{M_col}) = 1`（人手の `M_col` が Lean の `r + 1`、相異なる `M_col` 個の添字は単射 `μ`）。 -/
theorem trace_nOp_finProdLeft_all_of_necSuf {r : ℕ} (F : CheckFermiSetup (r + 1)) (μ : Fin (r + 1) → CheckIdx (r + 1))
    (hμ : Function.Injective μ) : tensorPowTrace (card_conf_is_at_least_one (r + 1)) (finiteMatrixProduct r (fun j => F.nOp (μ j))) = 1 := by
  rw [F.trace_nOp_finProdLeft_of_necSuf r μ hμ, Nat.sub_self, pow_zero]

end CheckFermiSetup

end Ising2D
