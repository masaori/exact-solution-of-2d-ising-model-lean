/-
# `ε` の成分を 1 行ぶんのスピン配置の番号で読む、`(ε_ℝu)_{ord(s)} = u_{ord(-s)}`

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`

* `maxeig_claim_epsilon_entries_in_row_configuration_numbering`（ラベル **`epsilon_entries_in_row_configuration_numbering`**）
* `maxeig_claim_epsilon_real_permutes_entries_by_spin_flip`（ラベル **`epsilon_real_permutes_entries_by_spin_flip`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `-s`（`def_negated_row_configuration`） | `negSpinConf`（`ClaimTraceEpsilonVPlusMatrixEntries.lean`。値は `coe_negSpinConf_apply`） |
| `ε` の成分: 準備の `s'(m) = -s(m)` の場合の 3 行 `⟹ s'(m) ≠ s(m) ⟹ i_m ≠ j_m ⟹ (σ^x)_{i_m j_m} = 1_ℂ` | `pauliX_configBasisIso_apply_of_eq_neg` の `hne`・`hij`・最後の段 |
| `ε` の成分: 準備の `s'(m) ≠ -s(m)` の場合の 3 行 `⟹ s'(m) = s(m) ⟹ i_m = j_m ⟹ (σ^x)_{i_m j_m} = 0_ℂ` | `pauliX_configBasisIso_apply_of_ne_neg` の `heq`・`hij`・最後の段 |
| `ε` の成分: `s' = -s` の 5 行の鎖 `ε_{ord(s),ord(s')} = ε_{ν(I),ν(J)} = (σ^x⊠⋯⊠σ^x)_{ν(I),ν(J)} = Π_m (σ^x)_{i_m j_m} = Π_m 1_ℂ = 1_ℂ` | `epsilon_entries_in_row_configuration_numbering` の `if_pos` の側の `calc` の 4 段（1 行目は下の注記） |
| `ε` の成分: `s' ≠ -s` の `s'(n) ≠ -s(n)` なる `n` と 4 行の鎖 `ε_{ord(s),ord(s')} = ⋯ = Π_m (σ^x)_{i_m j_m} = 0_ℂ` | 同じ定理の `if_neg` の側の `Function.ne_iff`・`hn0` と `calc` の 3 段 |
| 並べ替え: `l ≠ ord(-s)` の 5 行 `(y_l)_ℂ = ⋯ = 0_ℂ` | `epsilon_real_permutes_entries_by_spin_flip` の `hoff` の `calc` の 5 段 |
| 並べ替え: `l = ord(-s)` の 5 行 `(y_{ord(-s)})_ℂ = ⋯ = (u_{ord(-s)})_ℂ` | 同じ定理の `hon` の `calc` の 5 段 |
| 並べ替え: 5 行の鎖 `((ε_ℝu)_{ord(s)})_ℂ = ⋯ = (u_{ord(-s)})_ℂ` と `inclusion_rr_to_cc_is_injective` | 同じ定理の最後の `calc` の 5 段と単射性 |

- 人手の番号 `k ∈ {1,…,2^{M_col}}` で指す行・列・成分は、Lean では番号 `ν(I) = k`（`kroneckerNumbering`、`def_kronecker`）の
  添字 `I : Conf M` の行・列・成分である。主張の `ε_{ord(s),ord(s')}` は `ν(I) = ord(s)`・`ν(J) = ord(s')` の `ε I J` と述べる。
  人手の鎖の 1 行目 `ε_{ord(s),ord(s')} = ε_{ν(I),ν(J)}`（`I = ι(s)`）は、`I` を `ι(μ)` と書き（`configBasisIso_surjective_via_numbering`）、
  `ord(μ) = ν(ι(μ)) = ν(I) = ord(s)`（`config_numbering_equals_kronecker_numbering`）と `ord` の単射性
  （`row_configuration_numbering_bijective`）で `μ = s` とする段である。人手の `I = ι(s)` の第 `m` 成分 `i_m` は `configBasisIso M s m`、
  `-s` は `negSpinConf s`（`ClaimTraceEpsilonVPlusMatrixEntries.lean`）である。
- 番号から添字を取る段（番号 `ord(-s)` の成分 `u_{ord(-s)}` を読むところ）は `exists_index_with_kronecker_number`（`def_kronecker` の
  `ν` の全射の側）、添字の番号が `{1,…,2^{M_col}}` に入ることは `kroneckerNumbering_mem_Icc` である。
- 人手の `global_spin_flip_kronecker_form` は同名の具体定理、`def_kronecker` (2) は `siteProd_apply` である。
- 人手の `ε_ℝ` は `epsilonReal n`（人手の `M_col` は `n + 1`）、`def_epsilon_real` の `((ε_ℝ)_kl)_ℂ = ε_kl` は `ofReal_epsilonReal_apply`、
  `def_real_matrix_vector_product` は `*ᵥ`（成分は `dotProduct` で人手の式と `rfl`）である。
- `row_configuration_numbering_bijective` で `l = ord(t)` と書く段は、添字 `l` の番号 `ν(l)` に `ord` の全射性を当てて
  `ord(t) = ν(l)` の `t` を取る段である。
- `real_inclusion_preserves_product` は `real_inclusion_mul`、`real_inclusion_preserves_finite_sum` は `𝓘_M`（Lean の `Conf M`）の上の和へ当てた `real_inclusion_of_finite_sum_over_multi_indices`、
  `finite_sum_with_single_nonzero_term` は具体版 `finite_sum_with_single_nonzero_term_fintype`、`finite_product_of_complex_ones` は具体版 `finite_product_of_complex_ones`、
  `finite_product_with_zero_factor_is_zero` は具体版 `finite_product_with_zero_factor_is_zero`、`complex_zero_times_is_zero` は具体版 `complex_zero_times_is_zero`、
  `complex_numbers_form_a_field` の積の単位元は `one_mul` である（いずれも既存の慣行どおり）。

- 人手 `epsilon_entries_in_row_configuration_numbering` は `M_col ∈ ℤ_{≥1}` を置くので、Lean もその定理と証明の準備の 2 補題に
  `1 ≤ M` を仮定に取る（証明は使わない）。`epsilon_real_permutes_entries_by_spin_flip` は `M_col = n + 1` なので
  `Nat.le_add_left 1 n`（`1 ≤ n + 1`）を渡す。

必要十分版は置かない。`ε` の成分は具体的な行列 `σ^x` の成分と `{-1,1}` の場合分けの計算であり、並べ替えの主張は引いた主張
（`ε` の成分、包含が和と積を保つこと、一つの項のほかが 0 の和）を 1 回ずつ当てることに尽きる。置換行列の一般の性質は
`Ising2D/NecSuf/PermMatrix.lean` にある。人手と 1 対 1 なのは本ファイルの `epsilon_real_permutes_entries_by_spin_flip` である。
`M = 0` も含めて置いた `epsilonR_mulVec_apply` は `epsilonR` の成分表示から直接示し、置換行列の特殊化としての導出は
`ClaimEpsilonIsRealSymmetricFromNecSuf.lean` にある。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimTraceEpsilonVPlusMatrixEntries
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonRealFixedVectorIffInclusionInEvenEigenvectors
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimFiniteSumsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimConfigNumberingEqualsKroneckerNumbering

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 人手 `epsilon_entries_in_row_configuration_numbering` の証明の準備の `s'(m) = -s(m)` の場合の 3 行:
`s'(m) = -s(m) ⟹ s'(m) ≠ s(m) ⟹ i_m ≠ j_m ⟹ (σ^x)_{i_m j_m} = 1_ℂ`（`I = ι(s)`, `J = ι(s')`）。 -/
theorem pauliX_configBasisIso_apply_of_eq_neg (_hM : 1 ≤ M) (s s' : SpinConf M) (m : Fin M)
    (h : (s' m : ℝ) = -(s m : ℝ)) :
    pauliX (configBasisIso M s m) (configBasisIso M s' m) = 1 := by
  have hne : (s' m : ℝ) ≠ (s m : ℝ) := by                          -- `s(m) ∈ {-1,1}` なので `-s(m) ≠ s(m)`
    rw [h]
    rcases (s m).2 with hs | hs <;> rw [hs] <;> norm_num
  have hij : configBasisIso M s m ≠ configBasisIso M s' m := by    -- `def_config_basis_iso` の `i_m` の場合分け
    rw [configBasisIso_apply, configBasisIso_apply]
    rcases (s m).2 with hs | hs <;> rcases (s' m).2 with hs' | hs' <;>
      simp only [idxOfSpin, hs, hs'] at hne ⊢ <;>
      first | exact absurd rfl hne | norm_num
  -- `def_pauli_matrices` の `σ^x` の成分 `(σ^x)_{12} = (σ^x)_{21} = 1_ℂ`
  revert hij
  generalize configBasisIso M s m = a
  generalize configBasisIso M s' m = b
  intro hij
  fin_cases a <;> fin_cases b <;> simp_all [pauliX]

/-- 人手 `epsilon_entries_in_row_configuration_numbering` の証明の準備の `s'(m) ≠ -s(m)` の場合の 3 行:
`s'(m) ≠ -s(m) ⟹ s'(m) = s(m) ⟹ i_m = j_m ⟹ (σ^x)_{i_m j_m} = 0_ℂ`。 -/
theorem pauliX_configBasisIso_apply_of_ne_neg (_hM : 1 ≤ M) (s s' : SpinConf M) (m : Fin M)
    (h : (s' m : ℝ) ≠ -(s m : ℝ)) :
    pauliX (configBasisIso M s m) (configBasisIso M s' m) = 0 := by
  have heq : s' m = s m := by                                       -- `s'(m)` は 2 元の集合 `{-1,1} = {s(m), -s(m)}` の元
    apply Subtype.ext
    rcases (s m).2 with hs | hs <;> rcases (s' m).2 with hs' | hs' <;>
      simp only [hs, hs'] at h ⊢ <;>
      first | exact absurd rfl h | norm_num at h
  have hij : configBasisIso M s m = configBasisIso M s' m := by    -- `def_config_basis_iso` の `i_m` の場合分け
    rw [configBasisIso_apply, configBasisIso_apply, heq]
  -- `def_pauli_matrices` の `σ^x` の成分 `(σ^x)_{11} = (σ^x)_{22} = 0_ℂ`
  rw [← hij]
  generalize configBasisIso M s m = a
  fin_cases a <;> simp [pauliX]

/-- 本文の `d = 2^{M_col}` 次の数ベクトル・行列の番号 `{1,…,2^{M_col}}` の各元は、Lean の添字 `I : Conf M` の番号 `ν(I)` である
（`def_kronecker` の `ν` が `𝓘_M` から `{1,…,2^M}` への全単射であることの全射の側。`def_kronecker` の Lean はこの段を宣言にせず
`exists_inverse_of_kronecker_numbering` の証明の中に置くので、番号から添字を取る段のためにここで立てる。証明は同じ段と同じく、
元数の等しい有限集合の間の単射 `ν`（`kronecker_numbering_injective`、値域は `kroneckerNumbering_mem_Icc`）は全射であることによる）。 -/
theorem exists_index_with_kronecker_number {x : ℤ} (hx : x ∈ Set.Icc (1 : ℤ) (2 ^ M)) :
    ∃ I : Conf M, kroneckerNumbering I = x := by
  classical
  have hsub : Finset.univ.image (kroneckerNumbering (M := M)) ⊆ Finset.Icc 1 (2 ^ M) := by
    intro y hy
    obtain ⟨I, -, rfl⟩ := Finset.mem_image.mp hy
    exact Finset.mem_Icc.mpr (kroneckerNumbering_mem_Icc I)
  have hcardle : (Finset.Icc (1 : ℤ) (2 ^ M)).card
      ≤ (Finset.univ.image (kroneckerNumbering (M := M))).card := by
    rw [Finset.card_image_of_injective _ (fun I J h => kronecker_numbering_injective I J h), Finset.card_univ,
      Int.card_Icc]
    simp [Conf]
  have heqs := Finset.eq_of_subset_of_card_le hsub hcardle
  have hx' : x ∈ Finset.Icc (1 : ℤ) (2 ^ M) := Finset.mem_Icc.mpr hx
  rw [← heqs] at hx'
  obtain ⟨I, -, hI⟩ := Finset.mem_image.mp hx'
  exact ⟨I, hI⟩

/-- **人手 `epsilon_entries_in_row_configuration_numbering`**: 番号 `ord(s)` の行（Lean では番号 `ν(I) = ord(s)` の添字 `I`）と
番号 `ord(s')` の列（`ν(J) = ord(s')` の `J`）の `ε` の成分 `ε_{ord(s),ord(s')}` は、`s' = -s` のとき `1_ℂ`、そうでないとき `0_ℂ`。
人手は場合ごとに `ε_{ord(s),ord(s')}` から始まる 1 本の鎖を書き、Lean も共通の 3 行（2 段）を 2 つの場合の `calc` にそれぞれ書く。
鎖の 1 行目 `ε_{ord(s),ord(s')} = ε_{ν(I),ν(J)}`（`I = ι(s)`, `J = ι(s')`）は、番号 `ν(I)` の添字が `ι(s)` であることで、
`I` を `ι(μ)` と書き（`configBasisIso_surjective_via_numbering`）、`ord(μ) = ν(ι(μ)) = ν(I) = ord(s)`
（`config_numbering_equals_kronecker_numbering`）と `ord` の単射性（`row_configuration_numbering_bijective`）で `μ = s` とする。 -/
theorem epsilon_entries_in_row_configuration_numbering (hM : 1 ≤ M) (s s' : SpinConf M) (I J : Conf M)
    (hI : kroneckerNumbering I = rowConfigOrd s) (hJ : kroneckerNumbering J = rowConfigOrd s') :
    epsilon M I J = if s' = negSpinConf s then 1 else 0 := by
  -- 鎖の 1 行目: 番号 `ord(s)`・`ord(s')` の添字は `ι(s)`・`ι(s')`
  obtain ⟨μ, rfl⟩ := configBasisIso_surjective_via_numbering I
  obtain ⟨μ', rfl⟩ := configBasisIso_surjective_via_numbering J
  have hμ : μ = s := (row_configuration_numbering_bijective (M := M)).injOn (Set.mem_univ _) (Set.mem_univ _)
    (by rw [config_numbering_equals_kronecker_numbering μ, hI])   -- `config_numbering_equals_kronecker_numbering` と `ord` の単射性
  have hμ' : μ' = s' := (row_configuration_numbering_bijective (M := M)).injOn (Set.mem_univ _) (Set.mem_univ _)
    (by rw [config_numbering_equals_kronecker_numbering μ', hJ])  -- 同じく（`μ → s'`）
  rw [hμ, hμ']
  have hε : epsilon M = siteProd M (fun _ => pauliX) := by
    obtain ⟨n, rfl⟩ : ∃ n : ℕ, M = n + 1 := ⟨M - 1, by omega⟩
    exact global_spin_flip_kronecker_form n
  by_cases h : s' = negSpinConf s
  · -- `s' = -s`: すべての `m` で `s'(m) = -s(m)`
    rw [if_pos h]
    calc epsilon M (configBasisIso M s) (configBasisIso M s')
        = siteProd M (fun _ => pauliX) (configBasisIso M s) (configBasisIso M s') := by
          rw [hε]                                                   -- `global_spin_flip_kronecker_form`
      _ = ∏ m : Fin M, pauliX (configBasisIso M s m) (configBasisIso M s' m) := by
          rw [siteProd_apply]                                       -- `def_kronecker` (2)（`A_k → σ^x`）
      _ = ∏ _m : Fin M, (1 : ℂ) :=
          Finset.prod_congr rfl fun m _ =>
            pauliX_configBasisIso_apply_of_eq_neg hM s s' m (by rw [h, coe_negSpinConf_apply])
                                                                    -- 準備の `s'(m) = -s(m)` の場合を各因子へ同時に
      _ = 1 := finite_product_of_complex_ones M hM                 -- `finite_product_of_complex_ones`
  · -- `s' ≠ -s`: `s'(n) ≠ -s(n)` なる `n` が在り、準備より `(σ^x)_{i_n j_n} = 0_ℂ`
    rw [if_neg h]
    obtain ⟨n, hn⟩ := Function.ne_iff.mp h
    have hn0 : pauliX (configBasisIso M s n) (configBasisIso M s' n) = 0 :=
      pauliX_configBasisIso_apply_of_ne_neg hM s s' n
        (fun hc => hn (Subtype.ext (by rw [coe_negSpinConf_apply, hc])))
    calc epsilon M (configBasisIso M s) (configBasisIso M s')
        = siteProd M (fun _ => pauliX) (configBasisIso M s) (configBasisIso M s') := by
          rw [hε]                                                   -- `global_spin_flip_kronecker_form`
      _ = ∏ m : Fin M, pauliX (configBasisIso M s m) (configBasisIso M s' m) := by
          rw [siteProd_apply]                                       -- `def_kronecker` (2)（`A_k → σ^x`）
      _ = 0 := finite_product_with_zero_factor_is_zero M hM _ n hn0 -- `finite_product_with_zero_factor_is_zero`（`n → n`）

/-- **人手 `epsilon_real_permutes_entries_by_spin_flip`**: `(ε_ℝu)_{ord(s)} = u_{ord(-s)}`（人手の `M_col` は `n + 1`）。
人手の番号 `ord(s)`・`ord(-s)` の成分は、Lean では番号 `ν(I) = ord(s)`・`ν(J) = ord(-s)` の添字 `I`・`J` の成分である。人手の `y_l` は Lean の `r l`。 -/
theorem epsilon_real_permutes_entries_by_spin_flip (n : ℕ) (u : Conf (n + 1) → ℝ) (s : SpinConf (n + 1))
    (I J : Conf (n + 1)) (hI : kroneckerNumbering I = rowConfigOrd s)
    (hJ : kroneckerNumbering J = rowConfigOrd (negSpinConf s)) :
    (epsilonReal n *ᵥ u) I = u J := by
  -- `y_l := (ε_ℝ)_{ord(s),l} u_l`
  let r : Conf (n + 1) → ℝ := fun l => epsilonReal n I l * u l
  have hoff : ∀ l, l ≠ J → ((r l : ℝ) : ℂ) = 0 := by
    intro l hl
    obtain ⟨t, -, ht⟩ := (row_configuration_numbering_bijective (M := n + 1)).surjOn (kroneckerNumbering_mem_Icc l)
                                                                    -- `row_configuration_numbering_bijective`（`l = ord(t)`）
    have hneg : t ≠ negSpinConf s := fun hc =>
      hl (kronecker_numbering_injective _ _ (by rw [← ht, hc, hJ]))  -- `t = -s` なら `l = ord(-s)`
    calc ((r l : ℝ) : ℂ)
        = ((epsilonReal n I l * u l : ℝ) : ℂ) := rfl                -- `y_l` の置き方
      _ = ((epsilonReal n I l : ℝ) : ℂ) * ((u l : ℝ) : ℂ) :=
          (real_inclusion_mul _ _).symm                             -- `real_inclusion_preserves_product`（`a → (ε_ℝ)_{ord(s),l}`, `b → u_l`）を右辺から左辺へ
      _ = epsilon (n + 1) I l * ((u l : ℝ) : ℂ) := by
          rw [ofReal_epsilonReal_apply]                             -- `def_epsilon_real`
      _ = 0 * ((u l : ℝ) : ℂ) := by
          rw [epsilon_entries_in_row_configuration_numbering (Nat.le_add_left 1 n) s t I l hI ht.symm, if_neg hneg]
                                                                    -- `epsilon_entries_in_row_configuration_numbering`（`s' → t`）
      _ = 0 := complex_zero_times_is_zero _                         -- `complex_zero_times_is_zero`
  have hon : ((r J : ℝ) : ℂ) = ((u J : ℝ) : ℂ) :=
    calc ((r J : ℝ) : ℂ)
        = ((epsilonReal n I J * u J : ℝ) : ℂ) := rfl                -- `y_l` の置き方（`l → ord(-s)`）
      _ = ((epsilonReal n I J : ℝ) : ℂ) * ((u J : ℝ) : ℂ) :=
          (real_inclusion_mul _ _).symm                             -- `real_inclusion_preserves_product`（`a → (ε_ℝ)_{ord(s),l}`, `b → u_l`）を右辺から左辺へ
      _ = epsilon (n + 1) I J * ((u J : ℝ) : ℂ) := by
          rw [ofReal_epsilonReal_apply]                             -- `def_epsilon_real`
      _ = 1 * ((u J : ℝ) : ℂ) := by
          rw [epsilon_entries_in_row_configuration_numbering (Nat.le_add_left 1 n) s (negSpinConf s) I J hI hJ,
            if_pos rfl]                                             -- `epsilon_entries_in_row_configuration_numbering`（`s' → -s`）
      _ = ((u J : ℝ) : ℂ) := complex_numbers_form_a_field_one_mul _  -- `complex_numbers_form_a_field` の積の単位元
  apply inclusion_rr_to_cc_is_injective                             -- `a → (ε_ℝu)_{ord(s)}`, `b → u_{ord(-s)}`
  calc (((epsilonReal n *ᵥ u) I : ℝ) : ℂ)
      = ((∑ l, epsilonReal n I l * u l : ℝ) : ℂ) := rfl             -- `def_real_matrix_vector_product`（`i → ord(s)`）
    _ = ((∑ l, r l : ℝ) : ℂ) := rfl                                 -- `y_l` の置き方を `d` 個の項へ
    _ = ∑ l, ((r l : ℝ) : ℂ) := (real_inclusion_of_finite_sum_over_multi_indices _).symm -- `real_inclusion_preserves_finite_sum` を右辺から左辺へ
    _ = ((r J : ℝ) : ℂ) :=
        finite_sum_with_single_nonzero_term_fintype _ _
          (fun l hl => hoff l hl)                                  -- `finite_sum_with_single_nonzero_term`（`n → ord(-s)`）
    _ = ((u J : ℝ) : ℂ) := hon                                      -- 上で示した `(y_{ord(-s)})_ℂ = (u_{ord(-s)})_ℂ`

end Ising2D
