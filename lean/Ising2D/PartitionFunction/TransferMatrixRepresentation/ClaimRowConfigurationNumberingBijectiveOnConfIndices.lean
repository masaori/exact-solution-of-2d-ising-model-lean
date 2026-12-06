/-
# 1 行ぶんのスピン配置の番号付けの全単射を、Lean の行列の添字で読んだ形

正本: `structured-latex/content/partition_function_transfer_matrix_representation.ts`

* `partition_function_2d_ising_claim_row_configuration_numbering_bijective`（ラベル **`row_configuration_numbering_bijective`**）

本文は `Mat(2^{M_col}, ℝ)` の行と列を `{1,…,2^{M_col}}` の番号で数え、`ord(s)` 番目の成分と書く。
Lean の行列とベクトルの添字は `Conf M`（`def_config_basis_iso` の `𝓘`）で、本文の `ord(s)` 番目の成分は
添字 `configBasisIso M s`（人手の `ι(s)`）の成分である（`ClaimEpsilonRealPermutesEntriesBySpinFlip.lean` 冒頭と同じ扱い）。
本ファイルは、本文が `row_configuration_numbering_bijective` から引く「各 `k` に `ord(s) = k` を満たす `s` がただ一つ在り、
`ord(ord^{-1}(k)) = k`・`ord^{-1}(ord(t)) = t`」を、この添字で述べる。`ord : 𝔐 → {1,…,2^{M_col}}` そのものの全単射性は
`ClaimRowConfigurationNumberingBijective.lean` の `row_configuration_numbering_bijective` にある。

必要十分版は置かない。添字の読み替えであり、取り払える構造が無い。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso

namespace Ising2D

/-- **人手 `row_configuration_numbering_bijective`** を Lean の添字 `Conf M` で読んだ形:
`ord^{-1}(k) := ι^{-1}(k)` について `ord(ord^{-1}(k)) = k`（`k ∈ 𝓘`）と `ord^{-1}(ord(t)) = t`（`t ∈ 𝔐`）。
本文の `ord(s)` 番目の成分は Lean の添字 `ι(s)` の成分なので、`ord` の全単射性はこの二つの等式として使われる。 -/
theorem row_configuration_numbering_bijective_on_conf_indices (M : ℕ) :
    (∀ k : Conf M, configBasisIso M ((configBasisIso M).symm k) = k)
      ∧ ∀ t : SpinConf M, (configBasisIso M).symm (configBasisIso M t) = t :=
  ⟨(configBasisIso M).apply_symm_apply, (configBasisIso M).symm_apply_apply⟩

end Ising2D
