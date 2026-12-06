/-
# スピン配置の番号付けはクロネッカー積の番号付けと一致する

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `transfer_matrix_claim_config_numbering_equals_kronecker_numbering`
  （ラベル **`config_numbering_equals_kronecker_numbering`**）

主張: 任意の `μ ∈ 𝔐` で `ord(μ) = ν(ι(μ))`。

## Lean の行列の添字との関係

人手の `def_kronecker` は多重添字 `I ∈ 𝓘 = {1,2}^M` を行番号・列番号 `ν(I)` と同一視して使う。
Lean の `TensorPow M = Matrix (Conf M) (Conf M) ℂ` は添字型が `Conf M`（= `𝓘`）そのものであり、
この同一視を**添字型の選択として**実現している。したがって人手の成分 `A_{ν(I),ν(J)}` は
Lean の `A I J` であり、本主張により人手の成分 `A_{ord(μ),ord(μ')}` は Lean の
`A (ι μ) (ι μ')` である。`def_transfer_matrix` の `V_1, V_2`（`PartitionFunction/TransferMatrixRepresentation/DefinitionTransferMatrix.lean`）
をこの添字で定義しているのは、この主張による。

`ν` 自体は `def_kronecker`（002 章）の定義で、Lean では `kroneckerNumbering`
（`MathematicalTools/KroneckerProductAndMultiFactorBasis/DefinitionKroneckerNumbering.lean`。`ν` が全単射であることの
`def_kronecker` の証明と逆写像 `ν^{-1}` も同じファイル）である。

## 人手証明との対応

人手証明は `i_m - 1 = (1-μ(m))/2`（`idxOfSpin_val_eq_spinBit`）を各項へ代入する一段である。

## 本文が番号 `ord(μ)` で行・列を指す段の Lean での形

本文は行列の行・列を番号 `{1,…,2^{M_col}}` で指し、`ord` の全単射性（`row_configuration_numbering_bijective`）と
この主張から「`𝔐 ∋ μ ↦ ν(ι(μ)) = ord(μ)` は全単射」と読む（人手 `W_has_positive_entries` の最後の段がこの形で書く）。
Lean の行列の添字は `Conf M` で、添字 `I` の番号は `ν(I)` である。そこで本文の次の二つの段を、Lean の添字について述べる:

* 「`ord(μ) = ord(μ') ⟺ μ = μ'`」（`ord` の単射性）→ `configBasisIso_injective_via_numbering`
  （`ι(μ) = ι(μ')` なら `ord(μ) = ν(ι(μ)) = ν(ι(μ')) = ord(μ')`、`ord` の単射性で `μ = μ'`）。
* 「すべての行・列番号は `ord(μ)` の形に書ける」（`ord` の全射性）→ `configBasisIso_surjective_via_numbering`
  （添字 `I` の番号 `ν(I) ∈ {1,…,2^{M_col}}` は `ord` の全射性で `ord(μ)` と書け、`ν(ι(μ)) = ord(μ) = ν(I)` と
  `ν` の単射性（`def_kronecker` の証明 Step 3）で `ι(μ) = I`）。
  番号 `ν(I)` の値域（`def_kronecker` の証明 Step 2）は `kroneckerNumbering_mem_Icc`。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionRowConfigurationNumbering
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimRowConfigurationNumberingBijective
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionKroneckerNumbering

namespace Ising2D

variable {M : ℕ}

/-- 人手証明の `i_m - 1 = (1 - μ(m))/2`（`ι` の定義による）。 -/
theorem idxOfSpin_val_eq_spinBit (s : SpinVal) :
    ((((idxOfSpin s : Fin 2) : ℕ)) : ℤ) = spinBit s := by
  by_cases h : (s : ℝ) = 1
  · rw [idxOfSpin, if_pos h, spinBit, if_pos h]; rfl
  · rw [idxOfSpin, if_neg h, spinBit, if_neg h]; rfl

/-- **人手 `config_numbering_equals_kronecker_numbering`: `ord(μ) = ν(ι(μ))`。** -/
theorem config_numbering_equals_kronecker_numbering (μ : SpinConf M) :
    rowConfigOrd μ = kroneckerNumbering (configBasisIso M μ) := by
  rw [kroneckerNumbering, rowConfigOrd]
  congr 1
  refine Finset.sum_congr rfl fun m _ => ?_
  rw [configBasisIso_apply, idxOfSpin_val_eq_spinBit]

/-- 人手 `def_kronecker` の証明 Step 2（値域 `1 ≤ ν(I) ≤ 2^M`）。`def_kronecker` の Lean は主張の型に冪と区間を出さないよう
この段を宣言にしていない（`DefinitionKroneckerNumbering.lean` の `exists_inverse_of_kronecker_numbering` の `hrange`）ので、
本文が行・列番号を `{1,…,2^{M_col}}` の元として読む段のためにここで立てる。 -/
theorem kroneckerNumbering_mem_Icc (I : Conf M) :
    kroneckerNumbering I ∈ Set.Icc (1 : ℤ) (2 ^ M) := by
  have hlow : 0 ≤ ∑ m : Fin M, (((I m : Fin 2) : ℕ) : ℤ) * 2 ^ (M - 1 - (m : ℕ)) :=
    Finset.sum_nonneg fun m _ => mul_nonneg (Int.natCast_nonneg _) (by positivity)
                                                              -- 各項は `0 ≤ i_k - 1` と `2^{M-k} > 0` の積で非負
  have hup : ∑ m : Fin M, (((I m : Fin 2) : ℕ) : ℤ) * 2 ^ (M - 1 - (m : ℕ)) ≤ 2 ^ M - 1 :=
    calc ∑ m : Fin M, (((I m : Fin 2) : ℕ) : ℤ) * 2 ^ (M - 1 - (m : ℕ))
        ≤ ∑ m : Fin M, (2 : ℤ) ^ (M - 1 - (m : ℕ)) :=
          Finset.sum_le_sum fun m _ => by
            have : ((I m : ℕ) : ℤ) ≤ 1 := by have := (I m).isLt; omega
            have : (0 : ℤ) < 2 ^ (M - 1 - (m : ℕ)) := by positivity
            nlinarith                                         -- 各項で `i_k - 1 ≤ 1` かつ `2^{M-k} > 0`
      _ = ∑ t ∈ Finset.range M, (2 : ℤ) ^ t := sum_two_pow_rev M -- 添字の置き換え `t := M - k`
      _ = 2 ^ M - 1 := geom_sum_two M                         -- `Σ_{t=0}^{n-1} 2^t = 2^n - 1` を `n := M` で
  rw [kroneckerNumbering]
  exact ⟨by linarith, by linarith⟩

/-- 本文の「`ord(μ) = ord(μ') ⟺ μ = μ'`（`row_configuration_numbering_bijective` の単射性）」を Lean の添字で述べたもの:
`ι(μ) = ι(μ')` なら `μ = μ'`。`ord(μ) = ν(ι(μ))`（本主張）を両辺へ当て、`ord` の単射性で結ぶ。 -/
theorem configBasisIso_injective_via_numbering {μ μ' : SpinConf M}
    (h : configBasisIso M μ = configBasisIso M μ') : μ = μ' := by
  have hord : rowConfigOrd μ = rowConfigOrd μ' :=
    calc rowConfigOrd μ
        = kroneckerNumbering (configBasisIso M μ) :=
          config_numbering_equals_kronecker_numbering μ      -- `config_numbering_equals_kronecker_numbering`
      _ = kroneckerNumbering (configBasisIso M μ') := by rw [h]
      _ = rowConfigOrd μ' :=
          (config_numbering_equals_kronecker_numbering μ').symm -- `config_numbering_equals_kronecker_numbering`
  exact (row_configuration_numbering_bijective (M := M)).injOn (Set.mem_univ _) (Set.mem_univ _) hord
                                                              -- `row_configuration_numbering_bijective` の単射性

/-- 本文の「すべての行・列番号は `ord(μ)` の形に書ける（`row_configuration_numbering_bijective` の全射性）」を
Lean の添字で述べたもの: 添字 `I` は `ι(μ)` の形に書ける。`I` の番号 `ν(I)` を `ord` の全射性で `ord(μ)` と書き、
`ν(ι(μ)) = ord(μ)`（本主張）と `ν` の単射性（`def_kronecker` の証明 Step 3）で `ι(μ) = I`。 -/
theorem configBasisIso_surjective_via_numbering (I : Conf M) : ∃ μ : SpinConf M, configBasisIso M μ = I := by
  obtain ⟨μ, -, hμ⟩ := (row_configuration_numbering_bijective (M := M)).surjOn (kroneckerNumbering_mem_Icc I)
                                                              -- `row_configuration_numbering_bijective` の全射性
  refine ⟨μ, kronecker_numbering_injective _ _ ?_⟩            -- `def_kronecker` の `ν` の単射性
  calc kroneckerNumbering (configBasisIso M μ)
      = rowConfigOrd μ := (config_numbering_equals_kronecker_numbering μ).symm
                                                              -- `config_numbering_equals_kronecker_numbering`
    _ = kroneckerNumbering I := hμ

end Ising2D
