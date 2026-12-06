/-
# 数演算子とその補の積のトレース（具体版を必要十分版から導く）

具体版 `ClaimTraceCheckNumberOperatorProduct.lean` の `CheckFermiSetup.trace_projFactor_finProdLeft`（人手 `trace_of_check_number_operator_product` の
帰納法と 1 対 1）を、必要十分版 `Ising2D/NecSuf/TraceOfNumberOperatorProductByLastFactor.lean` の `NecSuf.tau_finProdLeft_projFactor` の
`A := TensorPow M`（`= Mat(2^{M_col},ℂ)`）、`K := ℂ`、`τ := tr`、`half := 2_ℂ^{-1}`（`hhalf` は準備 4 の `inv_two_mul_two_prep4`）、`c := ψ̌^†`（`F.cre`）、`a := ψ̌_{M_col+1-·}`（`F.ann`）、`ι := 𝓜̌` の特殊化として得る。
渡す仮定は、`hlin` が `trace_basic_properties` (1)（`Mat(2^M, ℂ)` の場合の `tensorPow_trace_linear`）、`hcyc` が (2)（`Mat(2^M, ℂ)` の場合の `tensorPow_trace_cyclic`）、`hac` が `check_number_operator_idempotent` (2)
（`ann_mul_cre`）、`hcomm` が `check_number_operators_commute` (1) の第 2 式（`commute_ann_nOp`）、`hτ1` が基底段階（`trace_identity_base_case` と `|𝓜̌| = M_col`）である。

同じ主張を添字の集合 `S` と `Finset.noncommProd` で述べた `trace_projFactorProd`、`ň` だけの積の `trace_nOpProd_of_necSuf`（人手の「とくに」）も置く。
人手の帰納法と別の手順の必要十分版 `Ising2D/NecSuf/JointEigenspace.lean` の `NecSuf.two_pow_smul_tau_projOn`・
`Ising2D/NecSuf/PairedFermion.lean` の `NecSuf.two_pow_smul_tau_noncommProd` の特殊化である。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimTraceCheckNumberOperatorProduct
import Ising2D.NecSuf.TraceOfNumberOperatorProductByLastFactor
import Ising2D.NecSuf.JointEigenspace
import Ising2D.NecSuf.PairedFermion
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckNumberOperatorFromNecSuf

namespace Ising2D

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- `TensorPow M = Mat(Conf M, ℂ)` の添字集合の濃度が `2^M` なので `tr(I) = 2^M`（下の二つの特殊化が `tr(I)` を約分に使う形）。 -/
theorem trace_one_tensorPow_of_necSuf : (1 : TensorPow M).trace = ((2 ^ M : ℕ) : ℂ) := by
  rw [Matrix.trace_one]
  congr 1
  simp [Conf]

/-- `trace_projFactor_finProdLeft` を `NecSuf.tau_finProdLeft_projFactor` の特殊化として得る。 -/
theorem trace_projFactor_finProdLeft_of_necSuf (T : Finset (CheckIdx M)) (r : ℕ) (μ : Fin (r + 1) → CheckIdx M)
    (hμ : Function.Injective μ) :
    (NecSuf.finProdLeft r (fun j => NecSuf.projFactor F.nOp T (μ j))).trace = (2 : ℂ) ^ (M - (r + 1)) := by
  have hτ1 : (1 : TensorPow M).trace = (2 : ℂ) ^ (Fintype.card (CheckIdx M) - 0) := by
    rw [CheckIdx.card]; exact trace_identity_base_case
  have h := NecSuf.tau_finProdLeft_projFactor (A := TensorPow M) (K := ℂ) Matrix.trace
    (fun α β x y => tensorPow_trace_linear α β x y) (fun x y => tensorPow_trace_cyclic x y) (2 : ℂ)⁻¹ inv_two_mul_two_prep4
    F.cre F.ann F.ann_mul_cre (fun i j hij => F.commute_ann_nOp hij) hτ1 T r μ hμ
  rw [CheckIdx.card] at h
  exact h

/-- 相異なる添字の集合 `S` にわたる `ň_μ` の積（人手証明の `ň_{μ_1}⋯ň_{μ_k}`）。 -/
noncomputable def nOpProd (S : Finset (CheckIdx M)) : TensorPow M :=
  S.noncommProd F.nOp fun i _ j _ _ => F.commute_nOp_nOp i j

theorem nOpProd_eq (S : Finset (CheckIdx M)) :
    F.nOpProd S = S.noncommProd F.nOp fun i _ j _ _ => F.commute_nOp_nOp i j := rfl

@[simp]
theorem nOpProd_empty : F.nOpProd ∅ = 1 := Finset.noncommProd_empty _ _

/-- 人手 `trace_of_check_number_operator_product` の「とくに」（`ň` だけの積）を、人手と別の手順の必要十分版 `NecSuf.two_pow_smul_tau_noncommProd` の特殊化として得る:
相異なる `μ_1,…,μ_k ∈ 𝓜̌` について `tr(ň_{μ_1}⋯ň_{μ_k}) = 2^{M-k}`。 -/
theorem trace_nOpProd_of_necSuf (S : Finset (CheckIdx M)) :
    (F.nOpProd S).trace = ((2 ^ (M - S.card) : ℕ) : ℂ) := by
  have h : ((2 ^ S.card : ℕ) : ℂ) * (F.nOpProd S).trace = ((2 ^ M : ℕ) : ℂ) := by
    have h0 := NecSuf.two_pow_smul_tau_noncommProd F.cre F.ann F.commute_nOp_nOp
      (Matrix.trace : TensorPow M → ℂ) (fun x y => Matrix.trace_add x y)
      (fun x y => Matrix.trace_mul_comm x y) F.acomm_cre_ann_self
      (fun i j hij => F.commute_cre_nOp hij) (fun i j hij => F.commute_ann_nOp hij) S
    rw [trace_one_tensorPow_of_necSuf, nsmul_eq_mul] at h0
    exact h0
  have hle : S.card ≤ M := by
    have := Finset.card_le_univ S
    rwa [CheckIdx.card] at this
  have hsplit : ((2 ^ M : ℕ) : ℂ)
      = ((2 ^ S.card : ℕ) : ℂ) * ((2 ^ (M - S.card) : ℕ) : ℂ) := by
    rw [← Nat.cast_mul, ← pow_add]
    congr 2
    omega
  have hne : ((2 ^ S.card : ℕ) : ℂ) ≠ 0 := by simp
  exact mul_left_cancel₀ hne (h.trans hsplit)

/-- **原文 `trace_of_check_number_operator_product`**（因子の混在を許す主張そのもの）:
相異なる `μ_1,…,μ_k ∈ 𝓜̌` と `e_1,…,e_k ∈ {0,1}` について `tr(R_{μ_1}^{(e_1)}⋯R_{μ_k}^{(e_k)}) = 2^{M_col-k}`
（`R_μ^{(1)} = ň_μ`、`R_μ^{(0)} = I - ň_μ`）。
人手の `{μ_1,…,μ_k}` が Lean の `S`（`k = |S|`）、`e_i = 1` が `μ_i ∈ T`、`R_μ^{(e)}` が `NecSuf.projFactor F.nOp T μ` で、
積は `NecSuf.projOn`（`Finset.noncommProd`。人手の「積の順序に依らない」）である。右辺の `2^{M_col-k}` は `ℂ` の冪
（`def_power_of_complex_number`）で、指数は `ℕ` の差（`k ≤ M_col` なので切り捨ては起きない）である。
必要十分版 `NecSuf.two_pow_smul_tau_projOn` の特殊化で、`2^k · tr(R_{μ_1}^{(e_1)}⋯) = tr(I) = 2^{M_col}` から `2^k` を約分する。
人手の証明（`k` についての帰納法）と 1 対 1 の具体版は、積を `def_finite_product_of_matrices` の形で書いた具体版
`trace_projFactor_finProdLeft`（`ClaimTraceCheckNumberOperatorProduct.lean`）である。 -/
theorem trace_projFactorProd (S T : Finset (CheckIdx M)) :
    (NecSuf.projOn F.nOp F.commute_nOp_nOp S T).trace = (2 : ℂ) ^ (M - S.card) := by
  have h : (2 : ℂ) ^ S.card * (NecSuf.projOn F.nOp F.commute_nOp_nOp S T).trace = (2 : ℂ) ^ M := by
    have h0 := NecSuf.two_pow_smul_tau_projOn F.cre F.ann F.commute_nOp_nOp
      (Matrix.trace : TensorPow M → ℂ) (fun x y => Matrix.trace_add x y)
      (fun x y => Matrix.trace_mul_comm x y) F.acomm_cre_ann_self
      (fun i j hij => F.commute_cre_nOp hij) (fun i j hij => F.commute_ann_nOp hij) S T
    rw [trace_one_tensorPow_of_necSuf, nsmul_eq_mul] at h0
    push_cast at h0
    exact h0
  have hle : S.card ≤ M := by
    have := Finset.card_le_univ S
    rwa [CheckIdx.card] at this
  have hsplit : (2 : ℂ) ^ M = (2 : ℂ) ^ S.card * (2 : ℂ) ^ (M - S.card) := by
    rw [← pow_add]
    congr 1
    omega
  have hne : (2 : ℂ) ^ S.card ≠ 0 := pow_ne_zero _ two_ne_zero
  exact mul_left_cancel₀ hne (h.trans hsplit)

/-- 人手の「とくに」を `trace_nOpProd_of_necSuf` から得る: `tr(ň_μ) = 2^{M-1}`。 -/
theorem trace_nOp_of_necSuf (i : CheckIdx M) : (F.nOp i).trace = ((2 ^ (M - 1) : ℕ) : ℂ) := by
  have h := F.trace_nOpProd_of_necSuf {i}
  rw [Finset.card_singleton] at h
  have he : F.nOpProd {i} = F.nOp i := by
    simp [nOpProd, CheckFermiSetup.nOp]
  rwa [he] at h

/-- 人手の「とくに」を `trace_nOpProd_of_necSuf` から得る: `k = M` のとき `tr(ň_1⋯ň_M) = 1`。
章 009 では `|I| = M` が言えないのでこの形にはならない。 -/
theorem trace_nOpProd_univ_of_necSuf :
    (F.nOpProd (Finset.univ : Finset (CheckIdx M))).trace = 1 := by
  have h := F.trace_nOpProd_of_necSuf Finset.univ
  rwa [Finset.card_univ, CheckIdx.card, Nat.sub_self, pow_zero, Nat.cast_one] at h

end CheckFermiSetup

end Ising2D
