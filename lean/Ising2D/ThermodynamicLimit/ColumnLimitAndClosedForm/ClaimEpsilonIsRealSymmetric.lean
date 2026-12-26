/-
# `ε^⊤ = ε`（全スピン反転行列は実対称）と、実行列としての `ε`

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`maxeig_claim_epsilon_is_real_symmetric`、ラベル **`epsilon_is_real_symmetric`**）

人手の主張: `ε` の成分はすべて実数であり、`ε^⊤ = ε`。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 成分の実性: `ε = σ^x⊠⋯⊠σ^x`（`global_spin_flip_kronecker_form`）、`pauli_x_has_real_entries`、`kronecker_of_real_entry_matrices_has_real_entries`（`A_k → σ^x`） | `epsilon_hasRealEntries`（`global_spin_flip_kronecker_form` → `siteProd_hasRealEntries` → `pauliX_hasRealEntries`） |
| `ε^⊤ = (σ^x⊠⋯⊠σ^x)^⊤ = (σ^x)^⊤⊠⋯⊠(σ^x)^⊤ = σ^x⊠⋯⊠σ^x = ε` | `epsilon_transpose`（`global_spin_flip_kronecker_form` → `siteProd_transpose`（`kronecker_transpose`）→ `pauliX_transpose`（`transpose_of_pauli_x` を各因子へ）） |
| 主張 | `epsilon_is_real_symmetric`（人手の `M_col` は Lean の `n + 1`） |

## 実行列としての `ε`（`epsilonR`）を置く理由

章 011 の Rayleigh 商（`Ising2D.rayleighSup` / `evenSectorRayleighSup`）は実行列と実ベクトルの上で
述べる（人手 `def_rayleigh_sup` が実ベクトルで上限を取っているため）。`epsilonR M` は人手 `def_epsilon_real` の
`ε_ℝ := ϱ_{ℂ→ℝ}(ε)`（`realMatrixOfRealEntries`）を、人手の範囲外の `M = 0` も含む全ての `M` で置いたものである
（`evenSectorSet` が `M = 0` も受け取るため。`M ≥ 1` で人手の `epsilonReal` と同じ行列であることは
`epsilonR_eq_epsilonReal`）。成分の実性は `ε` の成分表示 `epsilon_apply`（成分は `0` か `1`）から全ての `M` で示す
（`epsilon_hasRealEntries_allSizes`）。成分は `δ_{k, π(l)}`（`epsilonR_apply`）で、`epsilonR_mulVec_apply` などの
置換行列としての性質はこの成分表示から直接示す。これは人手 `trace_of_epsilon_V_plus` の証明 Step 3 の (b)
（`ε` は各基底ベクトルを別の基底ベクトルへ写す置換行列）であり、`M = 0` の `ε_ℝx^{(+)} = x^{(+)}`
（`epsilonR_zero_mulVec_evenUnit`）が使う。
ただし基底ベクトルへの作用 `εf_I = f_{π(I)}`（`epsilon_mulVec_basisVec`）は、人手 `trace_of_epsilon_V_plus` の Step 3 (b) の
理由のとおり、`ε = σ_1^x ⋯ σ_{M_col}^x`（`def_global_spin_flip_matrix`）の各因子 `σ_m^x` が第 `m` 成分だけを入れ替えること
（`sigmaX_mulVec_basisVec`）を接頭積について積み上げて示す（`sigmaXPrefixProduct_mulVec_basisVec`）。成分表示 `epsilon_apply` は
クロネッカー積の表示 `global_spin_flip_kronecker_form` を経るが、Step 3 (b) はそれを引かないからである。

`flipConf`・`epsilon_apply`・`epsilonR` とその置換行列としての性質は、もと
`RoutesNotAdopted/MinusSector/ClaimEpsilonIsSignFlipPermutation.lean`（章 019 ごとノートへ退避）にあった。

`π∘π = id`（`flipConf_involutive`）と、それから従う `epsilonR_isSymm`・`epsilonR_mul_self`・`epsilonR_mulVec_single` は、
通しの証明が使わないので `RoutesNotAdopted/MinusSector/ClaimEpsilonIsSignFlipPermutation.lean` に置く
（本文の対合は行の配置の `negated_row_configuration_is_involutive` で、Lean では `negSpinConf_negSpinConf`）。

必要十分版は置かない。置換行列の一般的な性質（対称性・対合性）は `Ising2D/NecSuf/PermMatrix.lean`
にあり、`epsilonR_isSymm`・`epsilonR_mul_self`・`epsilonR_mulVec_apply`・`epsilonR_mulVec_single` がその特殊化として
得られることは導出 `ClaimEpsilonIsRealSymmetricFromNecSuf.lean` に書く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormVectorBound
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPositiveDefinite
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerOfRealEntryMatricesHasRealEntries
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimPauliMatricesHaveRealEntries
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimSitePauliPrefixProductKroneckerForm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## スピン配置の符号反転 `π` -/

/-- 1 サイトの符号反転（`Fin 2` の 2 元の入れ替え）。
人手証明の `μ(m) ↦ -μ(m)` を、`def_config_basis_iso` の同一視
（`+1 ↦ 0`, `-1 ↦ 1`）で読み替えたもの。 -/
def flipIdx : Fin 2 → Fin 2 := fun i => if i = 0 then 1 else 0

@[simp] theorem flipIdx_zero : flipIdx 0 = 1 := rfl
@[simp] theorem flipIdx_one : flipIdx 1 = 0 := rfl

/-- **人手証明の `π`**: スピン配置 `s` を `-s` へ写す写像（全成分の符号反転）。 -/
def flipConf (s : Conf M) : Conf M := fun m => flipIdx (s m)

@[simp] theorem flipConf_apply (s : Conf M) (m : Fin M) : flipConf s m = flipIdx (s m) := rfl

/-! ## 複素行列 `ε` との一致（成分が実数であること） -/

/-- `σ^x` の成分は `1` サイトの符号反転の置換行列である。 -/
theorem pauliX_apply_eq_ite (a b : Fin 2) :
    pauliX a b = if b = flipIdx a then 1 else 0 := by
  fin_cases a <;> fin_cases b <;> simp [pauliX, flipIdx]

/-- **人手証明 (1) の成分表示** `ε_{l,k} = δ_{k, π(l)}`。

`ε = σ^x_1 ⋯ σ^x_M` の成分は `∏_m (σ^x)_{l_m k_m}` であり、
これが `0` でないのは全サイトで `k_m ≠ l_m`、すなわち `k = π(l)` のときに限る。 -/
theorem epsilon_apply (l k : Conf M) :
    epsilon M l k = if k = flipConf l then 1 else 0 := by
  rw [epsilon_eq_siteProd, siteProd_apply]
  by_cases h : k = flipConf l
  · rw [if_pos h]
    by_cases hM : M = 0
    · subst M
      simp
    · have hMpos : 1 ≤ M := Nat.one_le_iff_ne_zero.mpr hM
      calc
        ∏ m : Fin M, pauliX (l m) (k m) = ∏ _m : Fin M, (1 : ℂ) :=
          Finset.prod_congr rfl fun m _ => by
            rw [pauliX_apply_eq_ite, if_pos (by rw [h, flipConf_apply])]
        _ = 1 := finite_product_of_complex_ones M hMpos
  · rw [if_neg h]
    have hm : ∃ m : Fin M, k m ≠ flipIdx (l m) := by
      by_contra hc
      exact h (funext fun m => by
        rw [flipConf_apply, not_ne_iff.mp (not_exists.mp hc m)])
    obtain ⟨m, hmne⟩ := hm
    have hMpos : 1 ≤ M := by have := m.isLt; omega
    apply finite_product_with_zero_factor_is_zero M hMpos _ m
    rw [pauliX_apply_eq_ite, if_neg hmne]

/-- `ε` の成分はすべて実数（人手の範囲外の `M = 0` も含む全ての `M`）。成分表示 `epsilon_apply` の
`1_ℂ = (1_ℝ)_ℂ`・`0_ℂ = (0_ℝ)_ℂ` による。 -/
theorem epsilon_hasRealEntries_allSizes (M : ℕ) :
    MatrixHasRealEntries (card_conf_is_at_least_one M) (card_conf_is_at_least_one M) (epsilon M) := by
  intro l k
  by_cases h : k = flipConf l
  · exact ⟨1, by rw [epsilon_apply, if_pos h, ← complex_one_eq_ofReal_one]⟩
  · exact ⟨0, by rw [epsilon_apply, if_neg h, ← complex_zero_eq_ofReal_zero]⟩

/-! ## 実行列としての `ε` -/

/-- **人手 `def_epsilon_real` の `ε_ℝ := ϱ_{ℂ→ℝ}(ε)`** を、人手の範囲外の `M = 0` も含む全ての `M` で置いたもの
（`M ≥ 1` で `epsilonReal` と同じ行列であることは `epsilonR_eq_epsilonReal`）。成分の実性は、本文の
`epsilon_is_real_symmetric`（クロネッカー積の経路。`M_col ≥ 1`）ではなく、`M = 0` を含めるため成分表示 `epsilon_apply` から示す
（`epsilon_hasRealEntries_allSizes`）。人手と 1 対 1 なのは `epsilonReal`。 -/
noncomputable def epsilonR (M : ℕ) : Matrix (Conf M) (Conf M) ℝ :=
  realMatrixOfRealEntries (epsilon M) (epsilon_hasRealEntries_allSizes M)

/-- **複素行列 `ε` と実行列 `ε` の成分の一致**（`def_real_matrix_of_real_entry_matrix` の `((B_ℝ)_pq)_ℂ = B_pq`）。 -/
theorem epsilon_eq_ofReal_epsilonR (l k : Conf M) :
    epsilon M l k = ((epsilonR M l k : ℝ) : ℂ) :=
  (ofReal_realMatrixOfRealEntries_apply _ _ l k).symm

/-- 実行列 `ε` の成分表示 `(ε_ℝ)_{lk} = δ_{k, π(l)}`（`def_real_matrix_of_real_entry_matrix` の一意性の段に
`epsilon_apply` を当てる）。 -/
theorem epsilonR_apply (l k : Conf M) :
    epsilonR M l k = if k = flipConf l then 1 else 0 := by
  by_cases h : k = flipConf l
  · rw [if_pos h]
    exact realMatrixOfRealEntries_apply_eq _ _ (by rw [epsilon_apply, if_pos h, ← complex_one_eq_ofReal_one])
  · rw [if_neg h]
    exact realMatrixOfRealEntries_apply_eq _ _ (by rw [epsilon_apply, if_neg h, ← complex_zero_eq_ofReal_zero])

/-- **人手証明 (3) `(εx)_k = x_{π(k)}`**（和のうち `l = π(k)` の項だけが残る）。 -/
theorem epsilonR_mulVec_apply (x : Conf M → ℝ) (k : Conf M) :
    (epsilonR M *ᵥ x) k = x (flipConf k) := by
  rw [Matrix.mulVec, dotProduct, sum_over_index_with_single_nonzero_term _ (flipConf k)]
  · rw [epsilonR_apply, if_pos rfl, one_mul]
  · intro l hl
    rw [epsilonR_apply, if_neg hl, real_zero_times_is_zero]

/-- `σ_m^x f_I = f_{I'}`（`I'` は `I` の第 `m` 成分だけを入れ替えた多重添字）。人手 `trace_of_epsilon_V_plus` の
Step 3 (b) の理由「`kronecker_product_rule` より `σ_m^x` は第 `m` 因子にだけ `σ^x` を作用させ、`σ^xe_1 = e_2`、
`σ^xe_2 = e_1` なので `σ_m^xf_I` は第 `m` 成分だけを入れ替える」の一段。`σ_m^x` は `def_site_pauli_matrices` の
クロネッカー積で、成分は `def_kronecker` の因子ごとの積（`siteProd_apply`）である。 -/
theorem sigmaX_mulVec_basisVec (m : Fin M) (I : Conf M) :
    sigmaX m *ᵥ basisVec I = basisVec (Function.update I m (flipIdx (I m))) := by
  funext l
  rw [Matrix.mulVec, dotProduct, basisVec, finite_sum_with_single_nonzero_term_fintype _ I]
  · rw [Pi.single_eq_same, complex_numbers_form_a_field_mul_one, sigmaX, siteOp_apply, siteProd_apply, basisVec, Pi.single_apply]
    -- 因子ごとに: 第 `m` 因子は `σ^x`（`e_1 ↦ e_2`、`e_2 ↦ e_1`）、ほかの因子は `I`
    have hf : ∀ i : Fin M, Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) m pauliX i (l i) (I i)
        = if l i = Function.update I m (flipIdx (I m)) i then 1 else 0 := by
      intro i
      by_cases him : i = m
      · subst him
        rw [Function.update_self, Function.update_self, pauliX_apply_eq_ite]
        generalize l i = a
        generalize I i = b
        fin_cases a <;> fin_cases b <;> rfl
      · rw [Function.update_of_ne him, Function.update_of_ne him, Pi.one_apply, Matrix.one_apply]
    rw [Finset.prod_congr rfl fun i _ => hf i, complex_finset_prod_indicator_by_components]
    simp only [Finset.mem_univ, true_implies, funext_iff]
  · intro j hj
    rw [Pi.single_eq_of_ne hj, complex_times_zero_is_zero]

/-- 多重添字 `I` の第 `1, …, k` 成分（Lean の添字 `0, …, k − 1`）だけを入れ替えたもの。 -/
def flipBelow (k : ℕ) (I : Conf M) : Conf M := fun m => if (m : ℕ) < k then flipIdx (I m) else I m

/-- `ε` の定義の接頭積 `P_k := σ_1^x ⋯ σ_k^x`（`def_global_spin_flip_matrix`。Lean の `sigmaXPrefixProduct M k`）について
`P_kf_I = f_{I'}`（`I'` は第 `1, …, k` 成分を入れ替えたもの）。`k` についての帰納法で、各段は `sigmaX_mulVec_basisVec`。 -/
theorem sigmaXPrefixProduct_mulVec_basisVec :
    ∀ (k : ℕ), k ≤ M → ∀ I : Conf M, sigmaXPrefixProduct M k *ᵥ basisVec I = basisVec (flipBelow k I)
  | 0, _, I => by
    rw [sigmaXPrefixProduct, identity_matrix_mulVec_tensorPow]
    exact congrArg basisVec (funext fun m => by simp [flipBelow])
  | k + 1, hk, I => by
    have hkM : k < M := by omega
    rw [sigmaXPrefixProduct, dif_pos hkM, mat_mult_associative_mulVec_tensorPow, sigmaX_mulVec_basisVec,
      sigmaXPrefixProduct_mulVec_basisVec k (by omega)]
    congr 1
    funext m
    simp only [flipBelow, Function.update_apply]
    rcases lt_trichotomy (m : ℕ) k with h | h | h
    · have hne : m ≠ ⟨k, hkM⟩ := fun hc => by rw [hc] at h; exact lt_irrefl _ h
      rw [if_pos h, if_neg hne, if_pos (by omega)]
    · have heq : m = ⟨k, hkM⟩ := Fin.ext h
      rw [if_neg (by omega), if_pos heq, if_pos (by omega), heq]
    · have hne : m ≠ ⟨k, hkM⟩ := fun hc => by rw [hc] at h; exact lt_irrefl _ h
      rw [if_neg (by omega), if_neg hne, if_neg (by omega)]

/-- **人手証明 (1) `ε e_k = e_{π(k)}`**（`def_config_basis_iso` の標準基底 `f_I` で述べた版）。
人手 `trace_of_epsilon_V_plus` の Step 3 (b) の理由のとおり、`ε = σ_1^x ⋯ σ_{M_col}^x`（`def_global_spin_flip_matrix`）の
各因子が一つずつ成分を入れ替える（`sigmaXPrefixProduct_mulVec_basisVec`）ことから、すべての成分が入れ替わる。 -/
theorem epsilon_mulVec_basisVec (I : Conf M) :
    epsilon M *ᵥ basisVec I = basisVec (flipConf I) :=
  calc epsilon M *ᵥ basisVec I
      = sigmaXPrefixProduct M M *ᵥ basisVec I := rfl          -- `def_global_spin_flip_matrix`
    _ = basisVec (flipBelow M I) := sigmaXPrefixProduct_mulVec_basisVec M le_rfl I
    _ = basisVec (flipConf I) := by
        congr 1
        funext m
        simp [flipBelow, flipConf, m.isLt]

/-! ## `ε^⊤ = ε` -/

/-- **人手証明の転置の鎖** `ε^⊤ = (σ^x⊠⋯⊠σ^x)^⊤ = (σ^x)^⊤⊠⋯⊠(σ^x)^⊤ = σ^x⊠⋯⊠σ^x = ε`
（人手の `M_col` は `n + 1`）。人手の 4 行と同じ順の `calc` である。 -/
theorem epsilon_transpose (n : ℕ) : (epsilon (n + 1))ᵀ = epsilon (n + 1) :=
  calc (epsilon (n + 1))ᵀ
      = (siteProd (n + 1) (fun _ => pauliX))ᵀ := by
        rw [global_spin_flip_kronecker_form n]  -- `global_spin_flip_kronecker_form`
    _ = siteProd (n + 1) (fun _ => pauliXᵀ) := siteProd_transpose _
                                                              -- `kronecker_transpose`
    _ = siteProd (n + 1) (fun _ => pauliX) := by
        simp only [pauliX_transpose]                          -- `transpose_of_pauli_x` を各因子へ同時に
    _ = epsilon (n + 1) := (global_spin_flip_kronecker_form n).symm
                                                              -- `global_spin_flip_kronecker_form`

/-- **人手証明の成分の実性**: `ε = σ^x⊠⋯⊠σ^x`（`M_col = n + 1` 個の因子）の因子 `σ^x` の成分はすべて実数なので、
`kronecker_of_real_entry_matrices_has_real_entries`（`A_k → σ^x`）より `ε` の成分はすべて実数。 -/
theorem epsilon_hasRealEntries (n : ℕ) :
    MatrixHasRealEntries (card_conf_is_at_least_one (n + 1)) (card_conf_is_at_least_one (n + 1)) (epsilon (n + 1)) := by
  rw [global_spin_flip_kronecker_form n]  -- `global_spin_flip_kronecker_form`
  exact siteProd_hasRealEntries _ (card_conf_is_at_least_one (n + 1)) fun _ => pauliX_hasRealEntries
                                                        -- `kronecker_of_real_entry_matrices_has_real_entries`（`M → M_col`, `A_k → σ^x`）と `pauli_x_has_real_entries`

/-- **人手本文 `epsilon_is_real_symmetric`**: `ε` の成分はすべて実数（`def_matrix_with_real_entries`）であり、`ε^⊤ = ε`
（人手の `M_col` は `n + 1`）。実行列 `epsilonR` との関係は `epsilon_eq_ofReal_epsilonR` が与える。 -/
theorem epsilon_is_real_symmetric (n : ℕ) :
    MatrixHasRealEntries (card_conf_is_at_least_one (n + 1)) (card_conf_is_at_least_one (n + 1)) (epsilon (n + 1))
      ∧ (epsilon (n + 1))ᵀ = epsilon (n + 1) :=
  ⟨epsilon_hasRealEntries n, epsilon_transpose n⟩

end Ising2D
