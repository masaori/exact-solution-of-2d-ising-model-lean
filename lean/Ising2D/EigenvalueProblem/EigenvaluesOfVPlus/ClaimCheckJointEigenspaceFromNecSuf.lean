/-
# 数演算子の同時固有空間分解（導出: 具体版は必要十分版の特殊化である）

具体版 `ClaimCheckJointEigenspace.lean`（人手 `check_joint_eigenspace_decomposition`）の (1)〜(4) の主張が、必要十分版
`Ising2D/NecSuf/JointEigenspace.lean`（台が環で `n_i` が互いに可換な冪等元であること、トレースについては加法的かつ巡回的な汎関数と CAR）の
`n := ň`（`F.nOp`）、`ι := 𝓜̌` の特殊化として得られることを述べる。章 009 の
`Ising2D/RoutesNotAdopted/IntegerMomentum/ClaimJointEigenspaceDecompositionFromNecSuf.lean` と同じ作りである。

具体版の `Q̌_ε`（`Qproj`）は人手の定義どおり左から掛ける有限積 `finiteMatrixProduct` で置いてあるので、まず
`Qproj_eq_projOn_of_necSuf` で必要十分版の `NecSuf.projOn`（`Finset.noncommProd`）に等しいことを示す。`M_col = r + 1` では、具体版の
`Qproj_eq_finProdLeft`（人手の証明の冒頭）、`finiteMatrixProduct_eq_finProdLeft`、因子の `projFactor_eq_of_necSuf` で必要十分版の
左から掛ける積 `NecSuf.finProdLeft` へ移し、必要十分版 `NecSuf.finProdLeft_eq_noncommProd_image`（`Ising2D/NecSuf/FiniteProductLeftAsNoncommProd.lean`）と
`𝓜̌` 全体が `checkIdxOfFin` の像であること（全射）で添字集合を付け替える。`M_col = 0` は両辺とも空の積 `I` である。
具体版の証明は人手の鎖をたどり、本ファイルを使わない。

参照用の経路が `Module.finrank` を使うときだけ、(4) 後半の `matDim` の等式を数ベクトルの `LinearMap.range` の次元として読む（`finrank_range_Qproj_of_necSuf`）。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimTraceCheckNumberOperatorProductFromNecSuf
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckNumberOperatorFromNecSuf
import Ising2D.NecSuf.JointEigenspace
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.DimensionAgreesWithFinrankFromNecSuf
import Ising2D.NecSuf.FiniteProductLeftAsNoncommProd
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatricesFromNecSuf

namespace Ising2D

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- `Q̌_ε` が必要十分版 `NecSuf.projOn`（`s := 𝓜̌`）の特殊化であること（`R_μ^{(e)}` は `NecSuf.projFactor`）。 -/
theorem Qproj_eq_projOn_of_necSuf (T : Finset (CheckIdx M)) :
    F.Qproj T = NecSuf.projOn F.nOp F.commute_nOp_nOp Finset.univ T := by
  match M, F, T with
  | 0, F, T =>
    have huniv : (Finset.univ : Finset (CheckIdx 0)) = ∅ :=
      Finset.eq_empty_of_forall_notMem fun μ _ => checkIdx_zero_elim μ
    rw [Qproj_zero, huniv, NecSuf.projOn_empty]
  | r + 1, F, T =>
    calc F.Qproj T
        = NecSuf.finProdLeft r (fun j => NecSuf.projFactor F.nOp T (checkIdxOfFin j)) := by
          rw [Qproj_eq_finProdLeft F T, finiteMatrixProduct_eq_finProdLeft, F.projFactor_eq_of_necSuf]
      _ = ((Finset.univ : Finset (Fin (r + 1))).image checkIdxOfFin).noncommProd
            (NecSuf.projFactor F.nOp T)
            (fun i _ j _ _ => NecSuf.commute_projFactor F.commute_nOp_nOp T T i j) :=
          NecSuf.finProdLeft_eq_noncommProd_image (NecSuf.projFactor F.nOp T)
            (fun i j => NecSuf.commute_projFactor F.commute_nOp_nOp T T i j) r
            checkIdxOfFin checkIdxOfFin_injective
      _ = NecSuf.projOn F.nOp F.commute_nOp_nOp Finset.univ T :=
          Finset.noncommProd_congr (Finset.image_univ_of_surjective checkIdxOfFin_surjective)
            (fun _ _ => rfl) _

/-- (1) 後半 `Qproj_mul_self` を必要十分版 `NecSuf.projOn_mul_self` の特殊化として得る。 -/
theorem Qproj_mul_self_of_necSuf (T : Finset (CheckIdx M)) : F.Qproj T * F.Qproj T = F.Qproj T := by
  rw [F.Qproj_eq_projOn_of_necSuf]
  exact NecSuf.projOn_mul_self F.nOp_mul_self _ _

/-- (1) 前半 `Qproj_mul_Qproj_of_ne` を必要十分版 `NecSuf.projOn_mul_projOn_of_ne` の特殊化として得る。 -/
theorem Qproj_mul_Qproj_of_ne_of_necSuf {T T' : Finset (CheckIdx M)} (h : T ≠ T') :
    F.Qproj T * F.Qproj T' = 0 := by
  obtain ⟨ν, hν⟩ : ∃ ν : CheckIdx M, ¬(ν ∈ T ↔ ν ∈ T') := by
    by_contra hc
    push Not at hc
    exact h (Finset.ext fun ν => hc ν)
  rw [F.Qproj_eq_projOn_of_necSuf, F.Qproj_eq_projOn_of_necSuf]
  exact NecSuf.projOn_mul_projOn_of_ne F.nOp_mul_self (Finset.mem_univ ν) hν

/-- (2) `sum_Qproj` を必要十分版 `NecSuf.sum_projOn` の特殊化として得る。 -/
theorem sum_Qproj_of_necSuf : ∑ T : Finset (CheckIdx M), F.Qproj T = 1 := by
  have := NecSuf.sum_projOn (n := F.nOp) (hn := F.commute_nOp_nOp) Finset.univ
  rw [Finset.powerset_univ] at this
  rw [← this]
  exact Finset.sum_congr rfl fun T _ => F.Qproj_eq_projOn_of_necSuf T

/-- (3) の係数の形 `nOp_mul_Qproj` を必要十分版 `NecSuf.num_mul_projOn` の特殊化として得る。 -/
theorem nOp_mul_Qproj_of_necSuf (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    F.nOp ν * F.Qproj T = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T := by
  have h := NecSuf.num_mul_projOn (n := F.nOp) (hn := F.commute_nOp_nOp)
    F.nOp_mul_self (T := T) (Finset.mem_univ ν)
  rw [F.Qproj_eq_projOn_of_necSuf, h]
  by_cases hT : ν ∈ T <;> simp [hT]

/-- (3) の `commute_nOp_Qproj` を必要十分版 `NecSuf.commute_projOn` の特殊化として得る。 -/
theorem commute_nOp_Qproj_of_necSuf (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    Commute (F.nOp ν) (F.Qproj T) := by
  rw [F.Qproj_eq_projOn_of_necSuf]
  exact NecSuf.commute_projOn (n := F.nOp) (hn := F.commute_nOp_nOp)
    (fun i _ => F.commute_nOp_nOp ν i)

/-- (4) 前半 `trace_Qproj` を、必要十分版 `NecSuf.two_pow_smul_tau_projOn`（加法的かつ巡回的な汎関数 `τ = tr`）の
`s := 𝓜̌`（`|𝓜̌| = M_col`）の特殊化 `2^{M_col} tr(Q̌_ε) = tr(I) = 2^{M_col}` から `2^{M_col}` を約して得る。 -/
theorem trace_Qproj_of_necSuf (T : Finset (CheckIdx M)) : tensorPowTrace (card_conf_is_at_least_one M) (F.Qproj T) = 1 := by
  have h0 := NecSuf.two_pow_smul_tau_projOn F.cre F.ann F.commute_nOp_nOp
    (tensorPowTrace (card_conf_is_at_least_one M)) (fun x y => Matrix.trace_add x y)
    (fun x y => tensorPow_trace_cyclic _ x y) F.acomm_cre_ann_self
    (fun i j hij => F.commute_cre_nOp hij) (fun i j hij => F.commute_ann_nOp hij) Finset.univ T
  change (2 ^ (Finset.univ : Finset (CheckIdx M)).card) •
    tensorPowTrace (card_conf_is_at_least_one M) (NecSuf.projOn F.nOp F.commute_nOp_nOp Finset.univ T)
      = tensorPowTrace (card_conf_is_at_least_one M) (1 : TensorPow M) at h0
  rw [← F.Qproj_eq_projOn_of_necSuf, Finset.card_univ, CheckIdx.card, nsmul_eq_mul,
    trace_identity_base_case, Nat.sub_zero] at h0
  have hne : ((2 ^ M : ℕ) : ℂ) ≠ 0 := by simp
  refine mul_left_cancel₀ hne ?_
  rw [h0, mul_one]
  push_cast
  rfl

end CheckFermiSetup

/-- 列行列の像を数ベクトルの `LinearMap.range` として読む導出。 -/
theorem CheckFermiSetup.finrank_range_Qproj_of_necSuf (F : CheckFermiSetup M) (T : Finset (CheckIdx M)) :
    ((Module.finrank ℂ (LinearMap.range (Matrix.toLin' (F.Qproj T))) : ℕ) : ℂ) = 1 := by
  have hdim : Module.finrank ℂ (LinearMap.range (Matrix.toLin' (F.Qproj T)))
      = matDim {y : Matrix (Conf M) (Fin 1) ℂ | ∃ x : Matrix (Conf M) (Fin 1) ℂ, y = F.Qproj T * x}
          (image_of_matrix_is_subspace (F.Qproj T)) := by
    rw [matDim_eq_finrank]
    let e : Matrix (Conf M) (Fin 1) ℂ ≃ₗ[ℂ] (Conf M → ℂ) :=
      LinearEquiv.piCongrRight fun _ => LinearEquiv.funUnique (Fin 1) ℂ ℂ
    have hmap : (image_of_matrix_is_subspace (F.Qproj T)).toSubmodule.map
        (e : Matrix (Conf M) (Fin 1) ℂ →ₗ[ℂ] (Conf M → ℂ)) = LinearMap.range (Matrix.toLin' (F.Qproj T)) := by
      ext y
      rw [Submodule.mem_map, LinearMap.mem_range]
      constructor
      · rintro ⟨_, ⟨x, rfl⟩, rfl⟩
        exact ⟨fun k => x k 0, funext fun i => rfl⟩
      · rintro ⟨z, rfl⟩
        exact ⟨F.Qproj T * Matrix.of (fun k (_ : Fin 1) => z k), ⟨_, rfl⟩, funext fun i => rfl⟩
    rw [← hmap, (e.submoduleMap _).finrank_eq]
  rw [hdim, F.finrank_range_Qproj T]
  norm_num

end Ising2D
