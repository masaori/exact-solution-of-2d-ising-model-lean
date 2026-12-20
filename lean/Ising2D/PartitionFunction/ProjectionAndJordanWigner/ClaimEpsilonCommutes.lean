/-
# `ε` は `V_2, V_1^{(+)}, (V_1^{(+)})^{1/2}` と可換、`P^{(+)}` は `V_2, (V_1^{(+)})^{1/2}` と可換

対応する人手証明（正本は `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`）:

* 旧 `bridge_010_claim_epsilon_commutes`（1 ブロック 1 主張に分けた後のラベル **`epsilon_commutes_with_site_sigma_x`**・**`epsilon_anticommutes_with_site_sigma_z`**・**`epsilon_anticommutes_with_jordan_wigner_Z`**・**`epsilon_anticommutes_with_jordan_wigner_Y`**・**`epsilon_commutes_with_bond_sum`**・**`epsilon_commutes_with_V2`**・**`epsilon_commutes_with_H1_plus`**・**`epsilon_commutes_with_V1_plus`**・**`epsilon_commutes_with_V1_plus_square_root`**）
* 旧 `bridge_claim_epsilon_projectors_commute_with_transfer_matrices`（1 ブロック 1 主張に分けた後のラベル
  **`epsilon_projector_commutes_with_epsilon_commuting_matrix`**・
  **`epsilon_projector_commutes_with_V2`**・
  **`epsilon_projector_commutes_with_V1_plus_square_root`**）

本文のどのブロックからも引かれない `epsilon_anticommutes_with_site_sigma_y`・`epsilon_commutes_with_V1`・
`epsilon_projector_commutes_with_V1`・`epsilon_projector_commutes_with_V1_plus` は、主張と証明ごと参照用ノート
`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した。その具体版は
`Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimEpsilonAnticommutesWithSiteSigmaY.lean` と
`Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimEpsilonAndProjectorCommuteWithV1AndV1Plus.lean` にある。

## 原文の Step との対応

* Step 1（`ε σ^x_k = σ^x_k ε`, `ε σ^z_k = -σ^z_k ε`）
  → `epsilon_commute_sigmaX` / `epsilon_anticomm_sigmaZ`。
  「1 サイトだけ反可換ならテンソル積は反交換」は既存の
  `Ising2D.siteProd_anticomm_of_single_site`（`EigenvalueProblem/ReductionToATheta/ClaimAnticommutatorZY.lean`）。
* Step 2（`V_2` との可換性）→ 右辺の式についての `epsilon_commute_V2PauliForm` と、
  人手の `V_2`（`def_transfer_matrix`）についての `epsilon_commute_V2`。人手の鎖の第 1 行・最終行で
  `second_transfer_matrix_pauli_form` を引く段が、後者の証明の書き換えにあたる。
  `V_1` の右辺の式についての `epsilon_commute_V1PauliForm` は、`epsilon_commutes_with_W` の具体版が使う。
  「可換なら `exp` とも可換」は本文 `commuting_matrix_commutes_with_exp` の具体版
  （`MathematicalTools/MatrixExponentialAndCommutators/ClaimCommutingMatrixCommutesWithExp.lean`）を引く。
* Step 4（`V_1^{(+)}` と `(V_1^{(+)})^{1/2}`）→ `epsilon_commute_H1plus` から
  `epsilon_commute_V1plus` / `epsilon_commute_V1plusHalf`。
* `epsilon_projector_commutes_with_epsilon_commuting_matrix`（`P^{(+)}`）→
  `commute_epsProjPlus_of_commute_epsilon`（一般形 `commute_epsProj_of_commute_epsilon` の `η = 1`）と、
  その `V_2, (V_1^{(+)})^{1/2}` への適用 `commute_V2_epsProjPlus` / `commute_V1plusHalf_epsProjPlus`
  （人手の `epsilon_projector_commutes_with_V2` / `_V1_plus_square_root`）。
  人手の一般の主張は 9 行の鎖（分配律・単位行列・スカラー倍の出し入れを 1 行ずつ）である。
  `commute_epsProjPlus_of_commute_epsilon` は一般形 `commute_epsProj_of_commute_epsilon` の `η = 1` で、
  一般形はその鎖を `ε` を `ηε` に替えて同じ順に辿り、`η` を出し入れする 2 行だけが鎖に無い。
  `P^{(+)} = (1/2)(I + 1ε)` と読む段（`scalar_multiple_by_one`）も鎖に無い。

`(−)` セクターの `ε`・`P^{(-)}` の可換性（本文 `epsilon_commutes_with_H1_minus`・
`epsilon_minus_projector_commutes_with_epsilon_commuting_matrix` ほか）の具体版は
`EigenvalueProblem/MinusSectorDiagonalization/ClaimEpsilonCommutesWithH1Minus.lean`・
`EigenvalueProblem/MinusSectorDiagonalization/ClaimMinusProjectorCommutes.lean` にある。

必要十分版は射影子との可換性の部分だけ（`Ising2D/NecSuf/Projector.lean`。特殊化としての導出は
`ClaimEpsilonProjectorsFromNecSuf.lean`）。Step 1〜4 は
`ε` と Pauli 行列の具体的な反交換関係の計算であり、取り払える構造が無い。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonProjectors
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionV1PlusSquareRoot
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimFirstTransferMatrixPauliForm
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimSecondTransferMatrixPauliForm
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAnticommutatorZY
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimSitePauliPrefixProductKroneckerForm
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimTensorCommutationFromAllSites
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimCommutingMatrixCommutesWithExp
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithFiniteSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixEqualsNegationIfSumIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowProductOfAnticommutingMatricesCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithScalarMultiple

namespace Ising2D

open NormedSpace

variable {M : ℕ}

/-! ## Step 1: サイト演算子との関係 -/

/-- `ε = σ^x_1 ⋯ σ^x_M` は全サイトに `σ^x` を置いたクロネッカー積である（人手 `global_spin_flip_kronecker_form`）。
人手の `M_col ∈ ℤ_{≥1}` は `global_spin_flip_kronecker_form`（人手の 2 行の鎖と 1 対 1）で、空のサイト集合の場合は定義から示す。 -/
theorem epsilon_eq_siteProd : ∀ M : ℕ, epsilon M = siteProd M (fun _ => pauliX)
  | 0 => by
      ext s t
      have hst : s = t := funext fun k => k.elim0
      subst t
      simp [epsilon, sigmaXPrefixProduct, siteProd_apply]
  | n + 1 => global_spin_flip_kronecker_form n

/-- ただ 1 サイトで反可換なら `ε` と反交換する、の形にした補助補題。 -/
theorem epsilon_anticomm_sum_of_single_site (y : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (j : Fin M)
    (hj : y j * pauliX = -(pauliX * y j))
    (hcomm : ∀ i, i ≠ j → y i * pauliX = pauliX * y i) :
    epsilon M * siteProd M y + siteProd M y * epsilon M = 0 := by
  have h := siteProd_anticomm_of_single_site (fun _ => pauliX) y j hj hcomm
  rw [epsilon_eq_siteProd]
  exact h

/-- **人手 `epsilon_commutes_with_site_sigma_x`**: `ε σ^x_k = σ^x_k ε`。

人手の 3 行の鎖と同じ順の `calc` である（人手の `M_col ∈ ℤ_{≥1}` は、`k : Fin M` があることから `M = n + 1`）。
準備の「全ての `i` で `y_ix_i = x_iy_i`」は `hsite`: `i ≠ k` では人手の 4 行（`identity_matrix_mul`・`mul_identity_matrix`）、
`i = k` では `y_kx_k = σ^xσ^x = x_ky_k`（両辺が同じ積）。 -/
theorem epsilon_commute_sigmaX (k : Fin M) : Commute (epsilon M) (sigmaX k) := by
  obtain ⟨n, rfl⟩ : ∃ n, M = n + 1 := ⟨M - 1, by have := k.pos; omega⟩
  have hsite : ∀ i, Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) k pauliX i * pauliX
      = pauliX * Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) k pauliX i := by
    intro i
    by_cases hik : i = k
    · rw [hik, Function.update_self]                    -- `y_kx_k = σ^xσ^x = x_ky_k`
    · rw [Function.update_of_ne hik, Pi.one_apply]
      calc (1 : Matrix (Fin 2) (Fin 2) ℂ) * pauliX
          = pauliX := identity_matrix_mul pauliX       -- `identity_matrix_is_left_unit_of_mat_mult`
        _ = pauliX * (1 : Matrix (Fin 2) (Fin 2) ℂ) := (mul_identity_matrix pauliX).symm
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
  calc epsilon (n + 1) * sigmaX k
      = siteProd (n + 1) (fun _ => pauliX)
          * siteProd (n + 1) (Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) k pauliX) := by
        rw [global_spin_flip_kronecker_form, sigmaX, siteOp_apply]
                                                        -- `global_spin_flip_kronecker_form` と `def_site_pauli_matrices`
    _ = siteProd (n + 1) (Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) k pauliX)
          * siteProd (n + 1) (fun _ => pauliX) :=
        siteProd_commute_of_sitewise_commute _ _ hsite  -- `tensor_commutation_from_all_sites`（`X → ε`, `Y → σ_k^x`）
    _ = sigmaX k * epsilon (n + 1) := by
        rw [global_spin_flip_kronecker_form, sigmaX, siteOp_apply]
                                                        -- `def_site_pauli_matrices` と `global_spin_flip_kronecker_form`

/-- 原文 Step 1 の `ε σ^z_k = -σ^z_k ε`。 -/
theorem epsilon_anticomm_sigmaZ (k : Fin M) :
    epsilon M * sigmaZ k = -(sigmaZ k * epsilon M) := by
  apply eq_neg_of_add_eq_zero_tensorPow
  rw [sigmaZ, siteOp_apply]
  refine epsilon_anticomm_sum_of_single_site _ k ?_ ?_
  · simp only [Function.update_self]
    exact pauliZ_mul_pauliX
  · intro i hi
    rw [Function.update_of_ne hi, Pi.one_apply, identity_matrix_mul, mul_identity_matrix]

/-- 原文 Step 4 の `ε Z_m = -Z_m ε`。 -/
theorem epsilon_anticomm_Z (m : Fin M) : epsilon M * Z m = -(Z m * epsilon M) := by
  -- 人手の `Z_m` の 4 行の鎖（人手の添字 `m` は `finIndexToZZ M m`。`def_index_set_from_one_to_n`）
  have hZ : Z m = siteProd M (jwFamily m pauliZ) :=
    calc Z m = finiteMatrixProduct (m : ℕ) (jwFactor m pauliZ) :=
          Z_eq_finiteMatrixProduct m                             -- `def_jordan_wigner_Z_matrices`（Lean の `Z` の定義（クロネッカー積）を人手の定義（有限積）へ読み替える橋渡しの段）
      _ = siteProd M (jwFamily m pauliZ) :=
          finiteMatrixProduct_jwFactor_kronecker_form m pauliZ       -- (k)・`site_pauli_prefix_product_kronecker_form`・`a_j` の定義
  rw [hZ]
  apply eq_neg_of_add_eq_zero_tensorPow
  refine epsilon_anticomm_sum_of_single_site _ m ?_ ?_
  · rw [jwFamily_self, pauliZ_mul_pauliX]
  · -- 人手の添字 `finIndexToZZ M i, finIndexToZZ M m ∈ {1,…,M}`（`def_index_set_from_one_to_n`）を ℤ の順序で比べ、
    -- `i < m` で `σ^x`、`i > m` で `I` の因子（人手の `v_i`）。像が等しければ単射性で `i = m`（`Fin M` の元）となり、仮定 `hi` に反する
    intro i hi
    rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M m) with h | h | h
    · rw [jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt M i m).1 h)]
    · exact absurd ((finIndexToZZ_bijective_onto_index_set M).1 i m h) hi
    · rw [jwFamily_of_gt ((finIndexToZZ_lt_iff_val_lt M m i).1 h), identity_matrix_mul, mul_identity_matrix]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult`（`A → σ^x`）

/-- 原文 Step 4 の `ε Y_m = -Y_m ε`。 -/
theorem epsilon_anticomm_Y (m : Fin M) : epsilon M * Y m = -(Y m * epsilon M) := by
  -- 人手の `Y_m` の 4 行の鎖（人手の添字 `m` は `finIndexToZZ M m`。`def_index_set_from_one_to_n`）
  have hY : Y m = siteProd M (jwFamily m pauliY) :=
    calc Y m = finiteMatrixProduct (m : ℕ) (jwFactor m pauliY) :=
          Y_eq_finiteMatrixProduct m                             -- `def_jordan_wigner_Y_matrices`（Lean の `Y` の定義（クロネッカー積）を人手の定義（有限積）へ読み替える橋渡しの段）
      _ = siteProd M (jwFamily m pauliY) :=
          finiteMatrixProduct_jwFactor_kronecker_form m pauliY       -- (k)・`site_pauli_prefix_product_kronecker_form`・`a_j` の定義
  rw [hY]
  apply eq_neg_of_add_eq_zero_tensorPow
  refine epsilon_anticomm_sum_of_single_site _ m ?_ ?_
  · rw [jwFamily_self, pauliY_mul_pauliX]
  · -- 人手の添字 `finIndexToZZ M i, finIndexToZZ M m ∈ {1,…,M}`（`def_index_set_from_one_to_n`）を ℤ の順序で比べ、
    -- `i < m` で `σ^x`、`i > m` で `I` の因子（人手の `v_i`）。像が等しければ単射性で `i = m`（`Fin M` の元）となり、仮定 `hi` に反する
    intro i hi
    rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M m) with h | h | h
    · rw [jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt M i m).1 h)]
    · exact absurd ((finIndexToZZ_bijective_onto_index_set M).1 i m h) hi
    · rw [jwFamily_of_gt ((finIndexToZZ_lt_iff_val_lt M m i).1 h), identity_matrix_mul, mul_identity_matrix]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult`（`A → σ^x`）

/-- 反交換する 2 つを掛けると可換になる（符号が 2 回反転する）。 -/
theorem commute_of_two_anticomm {a b c : TensorPow M}
    (hb : a * b = -(b * a)) (hc : a * c = -(c * a)) : Commute a (b * c) := by
  show a * (b * c) = (b * c) * a
  exact mul_comm_of_anticomm_pair_tensorPow a b c hb hc

/-! ## Step 2, 3: `V_1`, `V_2` との可換性 -/

/-- `ε` は `∑_m σ^z_m σ^z_{m+1}` と可換（`σ^z` が 2 個なので符号が戻る）。
人手の `ε σ^z_{m+1} = -(σ^z_{m+1} ε)` は、`m < M_col` なら `epsilon_anticommutes_with_site_sigma_z` を `k → m+1`（Lean の `nextSite m`）で、
`m = M_col` なら `def_site_pauli_periodic_extension` の `σ^z_{M_col+1} = σ^z_1`（`sigmaZ_nextSite_of_last`）と `k → 1` で引く。
人手の最後の鎖の 2 行目 `commuting_with_finite_sum`（`G → ε`、`X_m → σ^z_mσ^z_{m+1}`、`r → M_col`）は具体版
`commuting_with_finite_sum_tensorPow`（人手の `M_col` は Lean の `r + 1`）。Lean の主張は本文の範囲外の `M = 0`（項の無い和）も含み、
そこでは和が零行列なので可換である。 -/
theorem epsilon_commute_sum_sigmaZ_sigmaZ (M : ℕ) :
    Commute (epsilon M) (∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) := by
  cases M with
  | zero => exact Commute.zero_right _                     -- 本文の範囲外の `M = 0`: `Fin 0` の上の和は零行列
  | succ r =>
    have hnext : ∀ m : Fin (r + 1),
        epsilon (r + 1) * sigmaZ (nextSite m) = -(sigmaZ (nextSite m) * epsilon (r + 1)) := by
      intro m
      by_cases hlast : (m : ℕ) + 1 = r + 1
      · rw [sigmaZ_nextSite_of_last hlast]                -- 人手 `m = M_col`: `σ^z_{M_col+1} = σ^z_1`（`def_site_pauli_periodic_extension`）
        exact epsilon_anticomm_sigmaZ _                    -- `epsilon_anticommutes_with_site_sigma_z`（`k → 1`）
      · exact epsilon_anticomm_sigmaZ (nextSite m)         -- 人手 `m < M_col`: `epsilon_anticommutes_with_site_sigma_z`（`k → m+1`）
    exact commuting_with_finite_sum_tensorPow r (epsilon (r + 1)) (fun m => sigmaZ m * sigmaZ (nextSite m))
      (fun m => (commute_of_two_anticomm (epsilon_anticomm_sigmaZ m) (hnext m)).eq)
                                                        -- `commuting_with_finite_sum`（仮定は `product_of_anticommuting_matrices_commutes` を各 `m` へ）

/-- `ε` は `∑_m σ^x_m` と可換。人手の `commuting_with_finite_sum`（`G → ε`、`X_m → σ_m^x`、`r → M_col`）は具体版
`commuting_with_finite_sum_tensorPow`（人手の `M_col` は Lean の `r + 1`）。Lean の主張は本文の範囲外の `M = 0`（項の無い和）も含む。 -/
theorem epsilon_commute_sum_sigmaX (M : ℕ) :
    Commute (epsilon M) (∑ m : Fin M, sigmaX m) := by
  cases M with
  | zero => exact Commute.zero_right _                     -- 本文の範囲外の `M = 0`: `Fin 0` の上の和は零行列
  | succ r =>
    exact commuting_with_finite_sum_tensorPow r (epsilon (r + 1)) (fun m => sigmaX m)
      (fun m => (epsilon_commute_sigmaX m).eq)             -- `commuting_with_finite_sum`（仮定は `epsilon_commutes_with_site_sigma_x` を各 `m` へ）

/-- 人手 Step 3 の `ε exp(K_1 D) = exp(K_1 D) ε`（右辺の式 `V1PauliForm` について）。 -/
theorem epsilon_commute_V1PauliForm (K1 : ℂ) : Commute (epsilon M) (V1PauliForm M K1) :=
  commuting_matrix_commutes_with_exp                        -- `commuting_matrix_commutes_with_exp`（`A → ε`、`B → K_1D`）
    (mul_smul_comm_of_commute_tensorPow K1 _ _
      (epsilon_commute_sum_sigmaZ_sigmaZ M).eq)             -- `epsilon_commutes_with_bond_sum` と `commuting_with_scalar_multiple`

/-- 人手 Step 2 の `ε (2s_2)^{M/2}exp(R) = (2s_2)^{M/2}exp(R) ε`（右辺の式 `V2PauliForm` について）。 -/
theorem epsilon_commute_V2PauliForm (s2 : ℝ) (K2star : ℂ) :
    Commute (epsilon M) (V2PauliForm M s2 K2star) := by
  rw [V2PauliForm]
  have hR : Commute (epsilon M) (K2star • ∑ m : Fin M, sigmaX m) :=
    mul_smul_comm_of_commute_tensorPow K2star _ _ (epsilon_commute_sum_sigmaX M).eq
  have hExp : Commute (epsilon M) (NormedSpace.exp (K2star • ∑ m : Fin M, sigmaX m)) :=
    commuting_matrix_commutes_with_exp hR
  exact mul_smul_comm_of_commute_tensorPow _ _ _ hExp.eq

/-- **人手 Step 2: `ε V_2 = V_2 ε`**（`V_2` は `def_transfer_matrix` の `V_2`、`K_2 > 0`）。 -/
theorem epsilon_commute_V2 {K2 : ℝ} (hK2 : 0 < K2) : Commute (epsilon M) (V2 M K2) := by
  rw [second_transfer_matrix_pauli_form hK2]
  exact epsilon_commute_V2PauliForm _ _

/-! ## Step 4: `V_1^{(+)}` と `(V_1^{(+)})^{1/2}` -/

/-- **人手 Step 4: `ε H_1^{(+)} = H_1^{(+)} ε`**（各項が `Y·Z` の形で、`ε` と `Y_m`, `Z_{m'}` の
反可換性を一回ずつ使う）。 -/
theorem epsilon_commute_H1plus : Commute (epsilon M) (H1plus M) := by
  cases M with
  | zero => simp [H1plus]
  | succ n =>
    cases n with
    | zero =>
      have hH1 : H1plus 1 = -(Y (0 : Fin 1) * Z (nextSite 0)) := by
        simp [H1plus, lastSign]
      rw [hH1]
      have hYZ := (commute_of_two_anticomm (epsilon_anticomm_Y (0 : Fin 1))
        (epsilon_anticomm_Z (nextSite (0 : Fin 1)))).eq
      calc
        epsilon 1 * -(Y 0 * Z (nextSite 0))
            = -(epsilon 1 * (Y 0 * Z (nextSite 0))) := mul_neg_matrix_tensorPow _ _
        _ = -((Y 0 * Z (nextSite 0)) * epsilon 1) := by rw [hYZ]
        _ = -(Y 0 * Z (nextSite 0)) * epsilon 1 := (neg_mul_matrix_tensorPow _ _).symm
    | succ r =>
      rw [H1plus_eq_sub r]
      have hsum : epsilon (r + 2) *
          (∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) =
          (∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) * epsilon (r + 2) :=
        commuting_with_finite_sum_tensorPow r (epsilon (r + 2)) _ fun m =>
          mul_comm_of_anticomm_pair_tensorPow _ _ _
            (epsilon_anticomm_Y (Fin.castSucc m)) (epsilon_anticomm_Z (Fin.succ m))
      have hboundary : epsilon (r + 2) * (Y (Fin.last (r + 1)) * Z 0) =
          (Y (Fin.last (r + 1)) * Z 0) * epsilon (r + 2) :=
        mul_comm_of_anticomm_pair_tensorPow _ _ _
          (epsilon_anticomm_Y (Fin.last (r + 1))) (epsilon_anticomm_Z 0)
      exact mul_sub_eq_sub_mul_of_commute_tensorPow _ _ _ hsum hboundary

/-- **人手 Step 4: `ε V_1^{(+)} = V_1^{(+)} ε`**（`V1_plus_exponential_representation` で
`V_1^{(+)} = exp(iK_1H_1^{(+)})` と書いてから、Step 2 と同じ「可換なら `exp` とも可換」）。 -/
theorem epsilon_commute_V1plus (K1 : ℂ) : Commute (epsilon M) (V1plus M K1) := by
  rw [V1plus_exponential_representation]
  exact commuting_matrix_commutes_with_exp
    (mul_smul_comm_of_commute_tensorPow _ _ _ epsilon_commute_H1plus.eq)

/-- **人手 Step 4: `ε (V_1^{(+)})^{1/2} = (V_1^{(+)})^{1/2} ε`**（`def_V1_plus_square_root`）。 -/
theorem epsilon_commute_V1plusHalf (K1 : ℂ) : Commute (epsilon M) (V1plusHalf M K1) := by
  rw [V1plusHalf]
  exact commuting_matrix_commutes_with_exp
    (mul_smul_comm_of_commute_tensorPow _ _ _ epsilon_commute_H1plus.eq)

/-! ## 射影子との可換性 -/

/-- 補助: `ε` と可換な行列は一般形 `epsProj M η` とも可換。
本文 `epsilon_projector_commutes_with_epsilon_commuting_matrix` の鎖を `ε` を `ηε` に替えて辿る
（`η` を出し入れする 2 行だけが増え、そこでも本文が引く `scalar_multiple_factors_out_of_left_factor`・
`scalar_multiple_factors_out_of_right_factor` を使う）。 -/
theorem commute_epsProj_of_commute_epsilon {a : TensorPow M} (η : ℂ)
    (h : Commute a (epsilon M)) : Commute a (epsProj M η) := by
  show a * epsProj M η = epsProj M η * a
  symm
  calc epsProj M η * a
      = ((1 / 2 : ℂ) • (1 + η • epsilon M)) * a := rfl      -- `def_epsilon_projectors`
    _ = (1 / 2 : ℂ) • ((1 + η • epsilon M) * a) :=
          smul_mul_matrix_tensorPow _ _ _                   -- `scalar_multiple_factors_out_of_left_factor`
    _ = (1 / 2 : ℂ) • (1 * a + (η • epsilon M) * a) := by
          rw [add_mul_matrix_tensorPow]                     -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = (1 / 2 : ℂ) • (a + (η • epsilon M) * a) := by
          rw [identity_matrix_mul_tensorPow]                -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = (1 / 2 : ℂ) • (a + η • (epsilon M * a)) := by
          rw [smul_mul_matrix_tensorPow]                    -- `scalar_multiple_factors_out_of_left_factor`（`η` の出し入れ）
    _ = (1 / 2 : ℂ) • (a + η • (a * epsilon M)) := by
          rw [h.eq]                                         -- 仮定 `εX = Xε`
    _ = (1 / 2 : ℂ) • (a + a * (η • epsilon M)) := by
          rw [mul_smul_matrix_tensorPow]                    -- `scalar_multiple_factors_out_of_right_factor`（`η` の出し入れ）
    _ = (1 / 2 : ℂ) • (a * 1 + a * (η • epsilon M)) := by
          rw [mul_identity_matrix_tensorPow]                -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (1 / 2 : ℂ) • (a * (1 + η • epsilon M)) := by
          rw [mul_add_matrix_tensorPow]                     -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = a * ((1 / 2 : ℂ) • (1 + η • epsilon M)) :=
          (mul_smul_matrix_tensorPow _ _ _).symm            -- `scalar_multiple_factors_out_of_right_factor`
    _ = a * epsProj M η := rfl                              -- `def_epsilon_projectors`

/-- **人手 `epsilon_projector_commutes_with_epsilon_commuting_matrix`**:
`εX = Xε` なら `P^{(+)} X = X P^{(+)}`（一般形 `commute_epsProj_of_commute_epsilon` の `η = 1`。
一般形が本文の 9 行の鎖を辿り、`η` を出し入れする 2 行と `1ε = ε` の段だけが本文に無い）。 -/
theorem commute_epsProjPlus_of_commute_epsilon {a : TensorPow M}
    (h : Commute a (epsilon M)) : Commute a (epsProjPlus M) := by
  rw [epsProjPlus_eq_epsProj]
  exact commute_epsProj_of_commute_epsilon 1 h

/-- **人手 `epsilon_projector_commutes_with_V2`**: `V_2 P^{(+)} = P^{(+)} V_2`
（`K_2 > 0`）。 -/
theorem commute_V2_epsProjPlus {K2 : ℝ} (hK2 : 0 < K2) : Commute (V2 M K2) (epsProjPlus M) :=
  commute_epsProjPlus_of_commute_epsilon (epsilon_commute_V2 hK2).symm

/-- **人手 `epsilon_projector_commutes_with_V1_plus_square_root`**:
`(V_1^{(+)})^{1/2} P^{(+)} = P^{(+)} (V_1^{(+)})^{1/2}`。 -/
theorem commute_V1plusHalf_epsProjPlus (K1 : ℂ) : Commute (V1plusHalf M K1) (epsProjPlus M) :=
  commute_epsProjPlus_of_commute_epsilon (epsilon_commute_V1plusHalf K1).symm

end Ising2D
