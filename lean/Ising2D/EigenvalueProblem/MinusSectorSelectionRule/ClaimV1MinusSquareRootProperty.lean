/-
# `((V_1^{(-)})^{1/2})^2 = V_1^{(-)}`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_V1_minus_square_root_property`、ラベル **`V1_minus_square_root_property`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `κ := (K_1)_ℂ`、`c := (i/2)κ = (i·2_ℂ^{-1})κ`、`X := cH_1^{(-)}` | `V1_minus_square_root_property` の冒頭の `obtain`（`κ` は Lean の `(K1 : ℂ)`）と、`i/2 = i·2_ℂ^{-1}` の読みの補題 `V1minusHalf_coeff_eq` |
| 準備の `XX = XX`（等号の反射律） | `rfl` |
| 準備の `c + c = iκ` の 10 行 | `c_add_c_eq_I_mul_for_minus`（本文の 10 行をそのまま置く） |
| 主張の 9 行 `((V_1^{(-)})^{1/2})^2 = ⋯ = V_1^{(-)}` | `V1_minus_square_root_property` の `calc` の 9 段 |

- 人手の `c`・`X`・`c_1, c_2` は、`c = (i·2_ℂ^{-1})κ`・`X = cH_1^{(-)}` の等式を持つ変数として置き、「`c` の定義」「`X` の定義」の行を
  その等式による書き換えの段にした。`c_1, c_2` は `![c, c] : Fin 2 → ℂ` の 2 つの成分で、`c_1 = c_2 = c` は定義から（`rfl`）出る。
- 主張の 2 行目の `def_V1_minus_square_root` は、Lean の定義の係数 `(i/2)·(K_1)_ℂ` を人手の読み `(i·2_ℂ^{-1})κ` へ直す
  `V1minusHalf_coeff_eq` を通す（`i/2 = i·2_ℂ^{-1}` は `def_complex_quotient`（`z→i, w→2_ℂ`）の具体版 `complex_div_eq_mul_inv`、
  `2_ℂ := (2_ℝ)_ℂ` は `def_V1_plus_square_root` の定めで Lean の `complex_two_eq_ofReal_two`、`2_ℂ ∈ ℂ^×` は `real_inclusion_two_ne_zero`）。
- `theorem_exp_product` はその具体版 `matrix_exp_product` を引く。
- `def_finite_sum_of_matrices` の `r = 1` と `r + 1 = 2` の段は `finset_sum_fin_matrix_succ`・`Fin.sum_univ_one` で、
  `finite_sum_of_scalar_multiples_of_one_matrix`（`r → 2`）は `Mat(2^M, ℂ)` の場合の具体版 `finite_sum_smul_one_tensorPow`（人手の `r` は Lean の `r + 1`）で、
  `def_finite_sum_of_complex_numbers` の `m = 1` と `m + 1 = 2` の段は `finset_sum_fin_complex_eq_finite_sum_of_complex_numbers` で出す
  （人手の添字 `1, 2` は Lean の `0, 1`）。いずれも (+) の側の `V1_plus_square_root_property` と同じ段の書き方である。
- 最後の行の `def_V1_minus` は、Lean の定義 `V1minus M K1 = exp((i·(K_1)_ℂ)H_1^{(-)})` を展開するだけである（指数表示そのものが定義）。
- 人手の主張の前置き `M_col ≥ 2` は証明で使わないので、Lean の主張は `M` に条件を付けない。

必要十分版は置かない（(+) の側の `V1_plus_square_root_property` と同じ判断。核の「可換な `X, X` について `exp X exp X = exp(X+X)`」は
`theorem_exp_product` の具体版 `matrix_exp_product` そのものであり、残りは具体的な二つの数 `c + c` の計算と二項の有限和の展開で、ほどく構造が無い）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteSumOfMatrices
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionV1PlusSquareRoot
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1Minus
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC

namespace Ising2D

variable {M : ℕ}

/-- `def_V1_minus_square_root` の `i/2` の読み `i·2_ℂ^{-1}`: Lean の定義の係数 `(i/2)·(K_1)_ℂ` を人手の `(i·2_ℂ^{-1})κ`（`κ := (K_1)_ℂ`）へ直す。
`2_ℂ := (2_ℝ)_ℂ`（`complex_two_eq_ofReal_two`）と、`def_complex_quotient` の商（`z→i, w→2_ℂ`）を引く。 -/
theorem V1minusHalf_coeff_eq (K1 : ℝ) :
    Complex.I / 2 * (K1 : ℂ) = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) :=
  calc Complex.I / 2 * (K1 : ℂ)
      = Complex.I / ((2 : ℝ) : ℂ) * (K1 : ℂ) := by
        rw [complex_two_eq_ofReal_two]                  -- `2_ℂ := (2_ℝ)_ℂ`（`def_V1_plus_square_root`）
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) := by
        have h2 : ((2 : ℝ) : ℂ) ≠ 0 := by
          intro h
          have hre := congrArg Complex.re h
          norm_num at hre
        rw [complex_div_eq_mul_inv Complex.I ((2 : ℝ) : ℂ) h2]
                                                        -- `def_complex_quotient`（`z → i`、`w → 2_ℂ`）

/-- **`c := (i·2_ℂ^{-1})κ` について `c + c = iκ` の 10 行**: 本文 `V1_minus_square_root_property` の準備。 -/
theorem c_add_c_eq_I_mul_for_minus (κ c : ℂ) (hc : c = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * κ) :
    c + c = Complex.I * κ :=
  calc c + c
      = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * κ + (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * κ := by
        rw [hc]                                         -- `c` の定義を 2 箇所へ
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ + κ) := (complex_numbers_form_a_field_mul_add _ _ _).symm
                                                        -- 分配律
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ * 1 + κ * 1) := by
        rw [complex_numbers_form_a_field_mul_one]       -- `1_ℂ` は積の単位元。2 箇所へ
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ * (1 + 1)) := by
        rw [complex_numbers_form_a_field_mul_add κ]     -- 分配律
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (κ * ((2 : ℝ) : ℂ)) := by
        rw [complex_one_add_one_eq_ofReal_two]          -- `one_plus_one_is_two_in_cc`（`2_ℂ` は `def_V1_plus_square_root` の `(2_ℝ)_ℂ`）
    _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (((2 : ℝ) : ℂ) * κ) := by
        rw [complex_numbers_form_a_field_mul_comm κ]    -- 積の可換律
    _ = Complex.I * (((2 : ℝ) : ℂ)⁻¹ * (((2 : ℝ) : ℂ) * κ)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                        -- 積の結合律
    _ = Complex.I * ((((2 : ℝ) : ℂ)⁻¹ * ((2 : ℝ) : ℂ)) * κ) := by
        rw [complex_numbers_form_a_field_mul_assoc]     -- 積の結合律
    _ = Complex.I * (1 * κ) := by
        have hz : (⟨(2 : ℝ), 0⟩ : ℂ) ≠ 0 := by
          intro h
          have hre := congrArg Complex.re h
          norm_num at hre
        have h : ((2 : ℝ) : ℂ)⁻¹ * ((2 : ℝ) : ℂ) = 1 := by
          have hgroup := (multiplicative_group_of_cc_chain_inverse 2 0 hz).2.1
          rw [← multiplicative_group_of_cc_chain_inv_eq 2 0 hz] at hgroup
          simpa only [complex_ofReal_eq_mk] using hgroup
        rw [h]
                                                        -- `multiplicative_group_of_cc` の逆元の存在とその式
    _ = Complex.I * κ := by
        rw [complex_numbers_form_a_field_one_mul]       -- `1_ℂ` は積の単位元

/-- **人手本文 `V1_minus_square_root_property`**: `((V_1^{(-)})^{1/2})^2 = V_1^{(-)}`（`A^2 := AA`）。
人手の主張の 9 行と 1 対 1 の `calc`（対応はファイル冒頭の表）。 -/
theorem V1_minus_square_root_property (K1 : ℝ) :
    V1minusHalf M K1 ^ 2 = V1minus M K1 := by
  -- 準備: `κ := (K_1)_ℂ`（Lean の `(K1 : ℂ)`）、`c := (i·2_ℂ^{-1})κ`、`X := cH_1^{(-)}`、`c_1 := c`、`c_2 := c`
  obtain ⟨c, hc⟩ : ∃ c : ℂ, c = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) := ⟨_, rfl⟩
  obtain ⟨X, hX⟩ : ∃ X : TensorPow M, X = c • H1minus M := ⟨_, rfl⟩
  -- 準備の `XX = XX`（等号の反射律）
  have hXX : X * X = X * X := rfl
  calc V1minusHalf M K1 ^ 2
      = V1minusHalf M K1 * V1minusHalf M K1 := sq _     -- `A^2 := AA`
    _ = matExp X * matExp X := by
        rw [V1minusHalf, V1minusHalf_coeff_eq, ← hc, ← hX]
                                                        -- `def_V1_minus_square_root`（係数の読み `i/2 = i·2_ℂ^{-1}` は `V1minusHalf_coeff_eq`）と `X` の定義を 2 箇所へ
    _ = matExp (X + X) := matrix_exp_product X X hXX
                                                        -- `theorem_exp_product`（`n → 2^{M_col}`、`K → ℂ`、`A, B → X`）と準備の `XX = XX`
    _ = matExp (c • H1minus M + c • H1minus M) := by
        rw [hX]                                         -- `X` の定義を 2 箇所へ
    _ = matExp (∑ j : Fin 2, (![c, c] j) • H1minus M) := by
        rw [finset_sum_fin_matrix_succ 0, Fin.sum_univ_one]; rfl
                                                        -- `c_1 = c_2 = c` と `def_finite_sum_of_matrices`（`r → 1`、`X_j → c_jH_1^{(-)}`）の `r = 1` と `r + 1 = 2` の段
    _ = matExp ((∑ j : Fin 2, ![c, c] j) • H1minus M) := by
        rw [finite_sum_smul_one_tensorPow 1]            -- `finite_sum_of_scalar_multiples_of_one_matrix`（`m, n → 2^{M_col}`、`r → 2`、`A → H_1^{(-)}`）
    _ = matExp ((c + c) • H1minus M) := by
        rw [finset_sum_fin_complex_eq_finite_sum_of_complex_numbers.2.2 1 le_rfl (![c, c])
            (fun i => ![c, c] (Fin.castSucc i))
            (fun i j h => congrArg (![c, c]) ((finIndexToZZ_bijective_onto_index_set 2).1 (Fin.castSucc i) j h))
            1 ((finIndexToZZ_eq_iff_val_add_one_eq _ _).2 rfl),
          finset_sum_fin_complex_eq_finite_sum_of_complex_numbers.2.1 _ 0 rfl]; rfl
                                                        -- `def_finite_sum_of_complex_numbers`（`m → 1`、`z_j → c_j`）の `m = 1` と `m + 1 = 2` の段と `c_1 = c_2 = c`
    _ = matExp ((Complex.I * (K1 : ℂ)) • H1minus M) := by
        rw [c_add_c_eq_I_mul_for_minus (K1 : ℂ) c hc]             -- 準備の `c + c = iκ`
    _ = V1minus M K1 := rfl                             -- `def_V1_minus`

end Ising2D
