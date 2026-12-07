/-
# 第一の双対結合定数 `K_1^*`

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `transfer_matrix_000i_definition_first_dual_coupling_constant`
  （ラベル **`def_first_dual_coupling_constant`**）

人手の定義: `K_1 ∈ ℝ_{>0}` に対して `K_1^* := -(1/2) log(tanh K_1) ∈ ℝ_{>0}`。右辺の式は第二の双対結合定数
（`def_second_dual_coupling_constant`）の右辺の `K_2` を `K_1` に置いたものなので、Lean は同じ関数 `Kstar` を使い、
`K_1^*` を `Kstar K1` と書く。定義の後の確認（右辺が定まり `ℝ_{>0}` に属すること）を `first_dual_coupling_constant_pos` で述べる。

## 人手証明との対応

* `0 < tanh K_1 < 1`（`def_positive_coupling_tanh`）: `tanh_pos`・`positive_coupling_tanh_lt_one`。
* `log(tanh K_1) < 0`（`real_log_negative_below_one`）、`-1/2 < 0`、「負の実数二つの積は正」の三行は、証明の三段と 1 対 1。
* 所属の行（`tanh K_1 ∈ ℝ_{>0}`、`log(tanh K_1) ∈ ℝ`、`-1/2 ∈ ℝ`、積の閉性）は Lean では型が与えるので段は無い。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionSecondDualCouplingConstant

namespace Ising2D

/-- **`def_first_dual_coupling_constant`**: `K_1 ∈ ℝ_{>0}` に対して `K_1^* := -(1/2) log(tanh K_1)`（Lean の `Kstar K1`）は
`ℝ_{>0}` に属する。 -/
theorem first_dual_coupling_constant_pos {K1 : ℝ} (hK1 : 0 < K1) : 0 < Kstar K1 := by
  -- `K_1 ∈ ℝ_{>0} ⟹ 0 < tanh K_1 < 1`（`def_positive_coupling_tanh`）
  have htanh : 0 < Real.tanh K1 := tanh_pos hK1
  have htanh1 : Real.tanh K1 < 1 := positive_coupling_tanh_lt_one K1
  -- `0 < tanh K_1 < 1 ⟹ log(tanh K_1) < 0`（`real_log_negative_below_one`）
  have hlog : Real.log (Real.tanh K1) < 0 := real_log_negative_below_one htanh htanh1
  -- `-1/2 < 0`
  have hhalf : -(1 / 2 : ℝ) < 0 := by norm_num
  -- 負の実数二つの積は正
  exact mul_pos_of_neg_of_neg hhalf hlog

end Ising2D
