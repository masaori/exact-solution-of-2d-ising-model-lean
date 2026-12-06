/-
# 射影の像の次元を mathlib の数ベクトルで読む導出

具体版 `ClaimCheckJointEigenspace.lean` は、本文の `dim_ℂ` に対応する `matDim` で示す。
参照用の経路が `Module.finrank` を使うときだけ、この一致を使う。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.DimensionAgreesWithFinrankFromNecSuf

namespace Ising2D

variable {M : ℕ}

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
