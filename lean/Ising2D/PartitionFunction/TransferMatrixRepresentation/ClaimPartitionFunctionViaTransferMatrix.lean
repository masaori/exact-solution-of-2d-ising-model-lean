/-
# 転送行列による分配関数の表式 `(Z(K_1,K_2))_ℂ = tr((V_1V_2)^{N_row})`

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `partition_function_2d_ising_004_claim_partition_function_via_transfer_matrix`
  （ラベル **`partition_function_via_transfer_matrix`**）

`V_1, V_2` は人手 `def_transfer_matrix` の成分定義（`Ising2D.V1`, `Ising2D.V2`）そのものである。

## 人手証明との対応

* Lean の行列の添字型は `Conf M` で、添字 `I` の番号は `ν(I)`（`def_kronecker`）である。人手の「番号 `ord(μ)` の行・列」は、
  番号が `ord(μ)` に等しい添字 `ordIndex μ`（`DefinitionTransferMatrixByRowNumbering.lean`）である。
  人手の `def_transfer_matrix` の成分 `(V_1)_{ord(μ),ord(μ')}`・`(V_2)_{ord(μ),ord(μ')}` は `V1_apply_ordIndex`・`V2_apply_ordIndex`。
* 準備 (R)（行列の添字の和を `ord` の全単射で `𝔐` 上の和へ付け替える）→ 証明の中の `hR`。`ordIndex` が全単射であることを
  `row_configuration_numbering_bijective`（`ord` の単射性と全射性）と `ν` の単射性で示し、有限和の添字を付け替える。
* 中間目標「転送行列の積の成分」→ `V1_mul_V2_apply`（`mat_mult`・(R)・`def_transfer_matrix`・`δ` の和・`theorem_exp_product`・分配律の 6 行）。
* 中間目標「行列の冪の成分」(*) → 証明の中の `hpow`（`r` についての帰納法。人手の `r ∈ ℤ_{≥1}` は Lean の `r + 1`、
  中間の組 `(μ^{(2)},…,μ^{(r)}) ∈ 𝔐^{r-1}` は `p : Fin r → SpinConf M`、道 `(μ^{(1)},…,μ^{(r+1)})` は `Fin.snoc (Fin.cons μ p) μ'`）。
* 中間目標「トレースの展開」→ 証明の中の `htrace`。人手の行方向の周期規約 `μ^{(N_row+1)} := μ^{(1)}` は、
  行の添字 `Fin N_row` の上の `nextSite`（`def_transfer_matrix` の周期規約と同じ巡回後者）で書く。
  「トレースの展開」と同じ等式を必要十分版 `Ising2D.NecSuf.trace_pow_succ`（任意の可換半環上の行列）の特殊化として得ることは
  `ClaimPartitionFunctionViaTransferMatrixFromNecSuf.lean` が述べる。
* 中間目標「指数の積を指数の和へ」→ `real_exp_finset_sum_of_exp_product`（`theorem_exp_product` を `n = 1`、`K = ℝ` で有限和へ繰り返し当てる帰納法）。
  「転送行列の積の成分」の鎖の `theorem_exp_product`（`n = 1`、`K = ℝ`）は `real_exp_add_of_exp_product`。
* 実数の値の包含（人手 `inclusion_rr_to_cc`）を積の外へ出す段は具体版で書く。「転送行列の積の成分」の鎖の 5 行目の
  `(exp(…))_ℂ(exp(…))_ℂ = (exp(…)exp(…))_ℂ` は `real_inclusion_mul`（人手 `real_inclusion_preserves_product`）、
  「指数の積を指数の和へ」の鎖の 2 行目の `Π_{k=1}^{N_row}(exp(…))_ℂ = (Π_{k=1}^{N_row} exp(…))_ℂ` は
  `real_inclusion_preserves_finite_product`（`m → N_row`）である。mathlib の `Complex.ofReal_mul`・`Complex.ofReal_prod` は使わない。
* 中間目標「`𝔐^{N_row}` と `𝔖` の全単射」→ `rowsToLattice`（行ごとの配置の組 `(μ^{(1)},…,μ^{(N_row)})` から `s(i,j) := μ^{(i)}(j)` への `Φ`）。
  周期規約の整合 (P) は、両方向とも同じ `nextSite` で書いていることから定義どおりに成り立つ。
* 中間目標「分配関数との一致」→ `partition_function_via_transfer_matrix`。
  有限集合 `{1,…,N_row}×{1,…,M_col}` 上の和と二重和の書き直しは `Fintype.sum_prod_type`。

## 仮定について

人手は `N_row ∈ ℤ_{≥1}` を仮定しているので、Lean でも `1 ≤ Nrow` を仮定する
（`N_row = 0` では `tr(I) = 2^{M_col}` と `Z = 1`（空積の和）が一致しないので、この仮定は必要）。
人手は `K_1, K_2 ∈ ℝ_{>0}` を置く（`def_partition_function_2d_ising` の `Z` の定義域）。Lean の `partitionFunction` は
`ℝ × ℝ` の上で定義され、証明は `K_1, K_2 > 0` を使わないが、主張を人手どおりにするため `_hK1`・`_hK2` で受ける
（先例 `partition_function_sandwich_and_limit_in_N_row` の `_hK1`）。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionTransferMatrixByRowNumbering
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteProduct
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionPartitionFunction
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension

namespace Ising2D

variable {M : ℕ}

/-- 人手の準備 (R): 行列の添字 `{1,…,2^{M_col}}` 上の有限和は、`ord` の全単射（`row_configuration_numbering_bijective`）で
`𝔐` 上の和へ付け替えられる。Lean の行列の添字 `I` は番号 `ν(I)` を表すので、番号 `ord(μ)` の添字 `ordIndex μ` で付け替える。 -/
theorem sum_index_eq_sum_ordIndex (g : Conf M → ℂ) : ∑ I : Conf M, g I = ∑ μ : SpinConf M, g (ordIndex μ) := by
  have hbij : Function.Bijective (ordIndex (M := M)) := by
    refine ⟨fun μ μ' h => ?_, fun I => ?_⟩
    · -- `ord(μ) = ν(ordIndex μ) = ν(ordIndex μ') = ord(μ')` と `ord` の単射性
      refine (row_configuration_numbering_bijective (M := M)).injOn (Set.mem_univ _) (Set.mem_univ _) ?_
      rw [← kroneckerNumbering_ordIndex, h, kroneckerNumbering_ordIndex]
    · -- 添字 `I` の番号 `ν(I) ∈ {1,…,2^{M_col}}` は `ord` の全射性で `ord(μ)` と書け、`ν` の単射性で `ordIndex μ = I`
      obtain ⟨μ, -, hμ⟩ := (row_configuration_numbering_bijective (M := M)).surjOn (kroneckerNumbering_mem_Icc I)
      exact ⟨μ, kronecker_numbering_injective _ _ (by rw [kroneckerNumbering_ordIndex, hμ])⟩
  exact (Fintype.sum_bijective _ hbij (fun μ => g (ordIndex μ)) g fun _ => rfl).symm

/-- `finite_sum_of_real_scalar_multiples`（人手の `M_col` は Lean の `r + 1`）を、Lean の主張が含む本文の範囲外の
`M = 0`（項の無い和）も込めて述べた形。 -/
theorem real_scalar_multiple_of_row_sum (c : ℝ) (x : Fin M → ℝ) : ∑ m, c * x m = c * ∑ m, x m := by
  cases M with
  | zero => rw [Fin.sum_univ_zero, Fin.sum_univ_zero]; ring  -- 本文の範囲外の `M = 0`: 項の無い和
  | succ r => exact finite_sum_of_real_scalar_multiples_succ r c x

/-- `finite_sum_of_complex_numbers_times_complex_number` を、`𝔐^r` の元に番号を付けて `𝔐^r` の上の和へ当てた形。 -/
theorem sum_over_row_configuration_tuples_mul {r : ℕ} (y : (Fin r → SpinConf M) → ℂ) (w : ℂ) :
    ∑ p, y p * w = (∑ p, y p) * w := by
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card (Fin r → SpinConf M) = m + 1 :=
    Nat.exists_eq_succ_of_ne_zero (Fintype.card_ne_zero (α := Fin r → SpinConf M))
  let e := Fintype.equivFinOfCardEq hm
  calc ∑ p, y p * w
      = ∑ j : Fin (m + 1), y (e.symm j) * w := (e.symm.sum_comp (fun p => y p * w)).symm   -- `𝔐^r` の元に番号を付ける
    _ = (∑ j : Fin (m + 1), y (e.symm j)) * w :=
        finite_sum_of_complex_numbers_times_complex_number m (fun j => y (e.symm j)) w
    _ = (∑ p, y p) * w := by rw [e.symm.sum_comp y]                                         -- 番号を外す

/-- **人手の中間目標「転送行列の積の成分」**:
`(V_1V_2)_{ord(μ),ord(μ')} = exp(∑_m (K_1 μ(m)μ(m+1) + K_2 μ(m)μ'(m)))`。 -/
theorem V1_mul_V2_apply (K1 K2 : ℝ) (μ μ' : SpinConf M) :
    (V1 M K1 * V2 M K2) (ordIndex μ) (ordIndex μ')
      = ((Real.exp (∑ m : Fin M,
          (K1 * (μ m : ℝ) * (μ (nextSite m) : ℝ) + K2 * (μ m : ℝ) * (μ' m : ℝ))) : ℝ) : ℂ) := by
  classical
  calc (V1 M K1 * V2 M K2) (ordIndex μ) (ordIndex μ')
      = ∑ I : Conf M, V1 M K1 (ordIndex μ) I * V2 M K2 I (ordIndex μ') :=
        Matrix.mul_apply                                                    -- `mat_mult`
    _ = ∑ ν : SpinConf M, V1 M K1 (ordIndex μ) (ordIndex ν) * V2 M K2 (ordIndex ν) (ordIndex μ') :=
        sum_index_eq_sum_ordIndex _                                         -- (R)
    _ = ∑ ν : SpinConf M, (((if μ = ν then 1 else 0 : ℝ) *
            Real.exp (K1 * ∑ m : Fin M, (μ m : ℝ) * (μ (nextSite m) : ℝ)) : ℝ) : ℂ)
          * ((Real.exp (K2 * ∑ m : Fin M, (ν m : ℝ) * (μ' m : ℝ)) : ℝ) : ℂ) := by
        simp only [V1_apply_ordIndex, V2_apply_ordIndex]                    -- `def_transfer_matrix`
    _ = ((Real.exp (K1 * ∑ m : Fin M, (μ m : ℝ) * (μ (nextSite m) : ℝ)) : ℝ) : ℂ)
          * ((Real.exp (K2 * ∑ m : Fin M, (μ m : ℝ) * (μ' m : ℝ)) : ℝ) : ℂ) := by
        -- `δ_{μ=ν}` は `ν = μ` のときだけ `1` で他は `0`
        -- （`real_zero_times_is_zero`・`complex_zero_times_is_zero`・`finite_sum_with_single_nonzero_term`）
        rw [finite_sum_with_single_nonzero_term_fintype _ μ (fun ν hν => by
            rw [if_neg (Ne.symm hν), real_zero_times_is_zero, Complex.ofReal_zero,
              complex_zero_times_is_zero]), if_pos rfl, one_mul]
    _ = ((Real.exp (K1 * ∑ m : Fin M, (μ m : ℝ) * (μ (nextSite m) : ℝ)
          + K2 * ∑ m : Fin M, (μ m : ℝ) * (μ' m : ℝ)) : ℝ) : ℂ) := by
        rw [real_inclusion_mul,                                             -- `real_inclusion_preserves_product`
          ← real_exp_add_of_exp_product]                                    -- `theorem_exp_product`（`n = 1`、`K = ℝ`）
    _ = ((Real.exp (∑ m : Fin M,
          (K1 * (μ m : ℝ) * (μ (nextSite m) : ℝ) + K2 * (μ m : ℝ) * (μ' m : ℝ))) : ℝ) : ℂ) := by
        -- `finite_sum_of_real_scalar_multiples` を二つの和へ、続けて `finite_sum_of_real_sums`
        rw [← real_scalar_multiple_of_row_sum, ← real_scalar_multiple_of_row_sum, ← finite_sum_of_real_sums_fintype]
        congr 2
        exact Finset.sum_congr rfl fun m _ => by ring

/-- **人手の全単射 `Φ : 𝔐^{N_row} → 𝔖`**: `s(i,j) := μ^{(i)}(j)`。 -/
def rowsToLattice (Nrow M : ℕ) : (Fin Nrow → SpinConf M) ≃ (Fin Nrow × Fin M → SpinVal) :=
  (Equiv.curry (Fin Nrow) (Fin M) SpinVal).symm

/-- **人手 `partition_function_via_transfer_matrix`: `(Z(K_1,K_2))_ℂ = tr((V_1V_2)^{N_row})`。**
人手の `r_ℂ`（`inclusion_rr_to_cc`）は Lean の `((· : ℝ) : ℂ)`。人手の分配関数との一致の鎖の 3 行目
（包含を和の外へ出す `real_inclusion_preserves_finite_sum`）は、`real_inclusion_of_finite_sum_fintype`（添字の格子の配位の集合は空でない）。
トレースは **`def_trace`** の具体版 `tensorPowTrace` で、その前提 `2^{M_col} ∈ ℤ_{≥1}`（人手の主張の冒頭）を
`card_conf_is_at_least_one M`（`power_of_two_in_integers_is_at_least_one`）で満たす。 -/
theorem partition_function_via_transfer_matrix {K1 K2 : ℝ} (_hK1 : 0 < K1) (_hK2 : 0 < K2)
    {Nrow : ℕ} (hN : 1 ≤ Nrow) :
    ((partitionFunction Nrow M K1 K2 : ℝ) : ℂ)
      = tensorPowTrace (card_conf_is_at_least_one M) ((V1 M K1 * V2 M K2) ^ Nrow) := by
  obtain ⟨n, rfl⟩ : ∃ n, Nrow = n + 1 := ⟨Nrow - 1, by omega⟩
  -- 人手の `A := V_1 V_2`
  set A : Matrix (Conf M) (Conf M) ℂ := V1 M K1 * V2 M K2 with hA
  -- 中間目標「行列の冪の成分」(*)（`r` についての帰納法）
  have hpow : ∀ (r : ℕ) (μ μ' : SpinConf M), (A ^ (r + 1)) (ordIndex μ) (ordIndex μ')
      = ∑ p : Fin r → SpinConf M, ∏ k : Fin (r + 1),
          A (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (r + 1) → SpinConf M) μ' : Fin (r + 2) → SpinConf M) k.castSucc))
            (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (r + 1) → SpinConf M) μ' : Fin (r + 2) → SpinConf M) k.succ)) := by
    intro r
    induction r with
    | zero =>
      intro μ μ'
      calc (A ^ (0 + 1)) (ordIndex μ) (ordIndex μ')
          = A (ordIndex μ) (ordIndex μ') := by
              -- 行列の 1 乗はその行列自身である（`A^1 = A^0 A = IA = A`、`identity_matrix_is_left_unit_of_mat_mult`）
              rw [zero_add, show (1 : ℕ) = 0 + 1 from rfl, pow_succ, pow_zero, identity_matrix_mul_tensorPow]
        _ = ∏ k : Fin (0 + 1),
              A (ordIndex ((Fin.snoc (Fin.cons μ Fin.elim0 : Fin (0 + 1) → SpinConf M) μ' : Fin (0 + 2) → SpinConf M) k.castSucc))
                (ordIndex ((Fin.snoc (Fin.cons μ Fin.elim0 : Fin (0 + 1) → SpinConf M) μ' : Fin (0 + 2) → SpinConf M) k.succ)) := by
              -- 因子が 1 つの有限積はその因子である
              rw [Fin.prod_univ_one]
              rfl
        _ = ∑ p : Fin 0 → SpinConf M, ∏ k : Fin (0 + 1),
              A (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (0 + 1) → SpinConf M) μ' : Fin (0 + 2) → SpinConf M) k.castSucc))
                (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (0 + 1) → SpinConf M) μ' : Fin (0 + 2) → SpinConf M) k.succ)) := by
              -- `𝔐^0` は空列のみからなる 1 点集合である
              rw [Fintype.sum_unique]
              congr 3
    | succ r ih =>
      intro μ μ'
      calc (A ^ (r + 1 + 1)) (ordIndex μ) (ordIndex μ')
          = ∑ l : Conf M, (A ^ (r + 1)) (ordIndex μ) l * A l (ordIndex μ') := by
              rw [pow_succ, Matrix.mul_apply]                           -- `A^{r+1} = A^r A` と `mat_mult`
        _ = ∑ ν : SpinConf M, (A ^ (r + 1)) (ordIndex μ) (ordIndex ν) * A (ordIndex ν) (ordIndex μ') :=
              sum_index_eq_sum_ordIndex _                                -- (R)
        _ = ∑ ν : SpinConf M, (∑ p : Fin r → SpinConf M, ∏ k : Fin (r + 1),
              A (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (r + 1) → SpinConf M) ν : Fin (r + 2) → SpinConf M) k.castSucc))
                (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (r + 1) → SpinConf M) ν : Fin (r + 2) → SpinConf M) k.succ)))
              * A (ordIndex ν) (ordIndex μ') :=
              Finset.sum_congr rfl fun ν _ => by rw [ih μ ν]             -- 帰納法の仮定 (*)
        _ = ∑ ν : SpinConf M, ∑ p : Fin r → SpinConf M, (∏ k : Fin (r + 1),
              A (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (r + 1) → SpinConf M) ν : Fin (r + 2) → SpinConf M) k.castSucc))
                (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (r + 1) → SpinConf M) ν : Fin (r + 2) → SpinConf M) k.succ)))
              * A (ordIndex ν) (ordIndex μ') :=
              Finset.sum_congr rfl fun ν _ =>
                (sum_over_row_configuration_tuples_mul _ _).symm         -- `finite_sum_of_complex_numbers_times_complex_number`
        _ = ∑ q : Fin (r + 1) → SpinConf M, ∏ k : Fin (r + 1 + 1),
              A (ordIndex ((Fin.snoc (Fin.cons μ q : Fin (r + 2) → SpinConf M) μ' : Fin (r + 3) → SpinConf M) k.castSucc))
                (ordIndex ((Fin.snoc (Fin.cons μ q : Fin (r + 2) → SpinConf M) μ' : Fin (r + 3) → SpinConf M) k.succ)) := by
              -- `𝔐 × 𝔐^{r-1} → 𝔐^r` の全単射（`(μ^{(r+1)}, p) ↦ Fin.snoc p μ^{(r+1)}`）による添字の付け替えと、
              -- 末尾の因子を有限積へ入れること
              rw [← Fintype.sum_prod_type']
              refine Fintype.sum_equiv (Fin.snocEquiv (fun _ : Fin (r + 1) => SpinConf M)) _ _ fun νp => ?_
              obtain ⟨ν, p⟩ := νp
              show _ = ∏ k : Fin (r + 1 + 1),
                A (ordIndex ((Fin.snoc (Fin.cons μ (Fin.snoc p ν) : Fin (r + 2) → SpinConf M) μ' : Fin (r + 3) → SpinConf M) k.castSucc))
                  (ordIndex ((Fin.snoc (Fin.cons μ (Fin.snoc p ν) : Fin (r + 2) → SpinConf M) μ' : Fin (r + 3) → SpinConf M) k.succ))
              conv_rhs => rw [Fin.prod_univ_castSucc]
              rw [Fin.cons_snoc_eq_snoc_cons]
              congr 1
              · refine Finset.prod_congr rfl fun k _ => ?_
                simp only [Fin.snoc_castSucc, ← Fin.castSucc_succ]
              · rw [Fin.snoc_castSucc, Fin.succ_last, Fin.snoc_last, Fin.snoc_last]
  -- 人手の行方向の周期規約 `μ^{(N_row+1)} := μ^{(1)}` を、行の添字の上の `nextSite` で書く段
  have hnext : ∀ (s : Fin (n + 1) → SpinConf M) (k : Fin (n + 1)),
      (Fin.snoc s (s 0) : Fin (n + 2) → SpinConf M) k.succ = s (nextSite k) := by
    intro s k
    refine Fin.lastCases ?_ (fun k' => ?_) k
    · rw [Fin.succ_last, Fin.snoc_last]
      congr 1
      exact (Fin.ext (nextSite_val_of_last (by simp))).symm
    · rw [← Fin.castSucc_succ, Fin.snoc_castSucc]
      congr 1
      exact (Fin.ext (nextSite_val_of_lt (by simp))).symm
  -- 中間目標「トレースの展開」
  have htrace : tensorPowTrace (card_conf_is_at_least_one M) (A ^ (n + 1))
      = ∑ s : Fin (n + 1) → SpinConf M, ∏ k : Fin (n + 1), A (ordIndex (s k)) (ordIndex (s (nextSite k))) := by
    calc tensorPowTrace (card_conf_is_at_least_one M) (A ^ (n + 1))
        = ∑ I : Conf M, (A ^ (n + 1)) I I := rfl                        -- `def_trace`
      _ = ∑ μ : SpinConf M, (A ^ (n + 1)) (ordIndex μ) (ordIndex μ) :=
            sum_index_eq_sum_ordIndex _                                  -- (R)
      _ = ∑ μ : SpinConf M, ∑ p : Fin n → SpinConf M, ∏ k : Fin (n + 1),
            A (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (n + 1) → SpinConf M) μ : Fin (n + 2) → SpinConf M) k.castSucc))
              (ordIndex ((Fin.snoc (Fin.cons μ p : Fin (n + 1) → SpinConf M) μ : Fin (n + 2) → SpinConf M) k.succ)) :=
            Finset.sum_congr rfl fun μ _ => hpow n μ μ                   -- (*) を `r = N_row`、`μ^{(N_row+1)} = μ^{(1)}` として
      _ = ∑ s : Fin (n + 1) → SpinConf M, ∏ k : Fin (n + 1), A (ordIndex (s k)) (ordIndex (s (nextSite k))) := by
            -- `𝔐 × 𝔐^{N_row-1} → 𝔐^{N_row}` の全単射（`(μ^{(1)}, p) ↦ Fin.cons μ^{(1)} p`）による添字の付け替え。
            -- 3 行目で置いた `μ^{(N_row+1)} = μ^{(1)}` を、行方向の周期規約 `hnext` で `nextSite` の形にする
            rw [← Fintype.sum_prod_type']
            refine Fintype.sum_equiv (Fin.consEquiv (fun _ : Fin (n + 1) => SpinConf M)) _ _ fun μp => ?_
            obtain ⟨μ, p⟩ := μp
            show _ = ∏ k : Fin (n + 1), A (ordIndex ((Fin.cons μ p : Fin (n + 1) → SpinConf M) k))
              (ordIndex ((Fin.cons μ p : Fin (n + 1) → SpinConf M) (nextSite k)))
            refine Finset.prod_congr rfl fun k _ => ?_
            rw [Fin.snoc_castSucc, ← hnext (Fin.cons μ p) k, Fin.cons_zero]
  -- 中間目標「指数の積を指数の和へ」: 各 `(μ^{(1)},…,μ^{(N_row)})` で
  have hprod : ∀ w : Fin (n + 1) → SpinConf M,
      ∏ k : Fin (n + 1), A (ordIndex (w k)) (ordIndex (w (nextSite k)))
        = ((Real.exp (∑ p : Fin (n + 1) × Fin M,
            (K1 * (w p.1 p.2 : ℝ) * (w p.1 (nextSite p.2) : ℝ)
              + K2 * (w p.1 p.2 : ℝ) * (w (nextSite p.1) p.2 : ℝ))) : ℝ) : ℂ) := by
    intro w
    rw [Finset.prod_congr rfl fun k _ => V1_mul_V2_apply K1 K2 (w k) (w (nextSite k)),
                                                                        -- 上で示した転送行列の積の成分
      real_inclusion_preserves_finite_product n,                        -- `real_inclusion_preserves_finite_product`（`m → N_row`）
      ← real_exp_finset_sum_of_exp_product,                             -- 直前に示した指数の積の法則（`theorem_exp_product`）
      Fintype.sum_prod_type]                                            -- `{1,…,N_row}×{1,…,M_col}` 上の和を二重和として書き直す
  -- 中間目標「分配関数との一致」
  symm
  calc tensorPowTrace (card_conf_is_at_least_one M) (A ^ (n + 1))
      = ∑ w : Fin (n + 1) → SpinConf M, ((Real.exp (∑ p : Fin (n + 1) × Fin M,
            (K1 * (w p.1 p.2 : ℝ) * (w p.1 (nextSite p.2) : ℝ)
              + K2 * (w p.1 p.2 : ℝ) * (w (nextSite p.1) p.2 : ℝ))) : ℝ) : ℂ) := by
        rw [htrace]                                                     -- トレースの展開と、直前に示した積の表式
        exact Finset.sum_congr rfl fun w _ => hprod w
    _ = ∑ s : Fin (n + 1) × Fin M → SpinVal, ((Real.exp (∑ p : Fin (n + 1) × Fin M,
          (K1 * (s p : ℝ) * (s (p.1, nextSite p.2) : ℝ)
            + K2 * (s p : ℝ) * (s (nextSite p.1, p.2) : ℝ))) : ℝ) : ℂ) :=
        -- `Φ` が全単射であることによる添字の付け替えと (P)（両方向の周期規約はともに `nextSite` で、`Φ` の定義 `s(i,j) := μ^{(i)}(j)` どおり）
        Fintype.sum_equiv (rowsToLattice (n + 1) M) _ _ fun _ => rfl
    _ = ((partitionFunction (n + 1) M K1 K2 : ℝ) : ℂ) := by
        rw [real_inclusion_of_finite_sum_fintype]                       -- `real_inclusion_preserves_finite_sum`
        rfl                                                             -- `def_partition_function_2d_ising`

end Ising2D
