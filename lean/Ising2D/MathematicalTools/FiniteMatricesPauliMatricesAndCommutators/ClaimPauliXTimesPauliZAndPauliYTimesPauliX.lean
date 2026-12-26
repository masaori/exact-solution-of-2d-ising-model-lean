/-
# `σ^yσ^x = (-i)σ^z` と `σ^xσ^z = (-i)σ^y`（具体版）

正本: `structured-latex/content/006_Z_Y_anticommutation.ts`
- `Z_Y_anticommutation_claim_pauli_y_times_pauli_x`（ラベル **`pauli_y_times_pauli_x`**）
- `Z_Y_anticommutation_claim_pauli_x_times_pauli_z`（ラベル **`pauli_x_times_pauli_z`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `pauli_y_times_pauli_x` の 7 行の鎖 | `pauli_y_times_pauli_x` の `calc` の 7 段 |
| その 5 行目の `ℂ` で `(-i)·(-1) = i`（`definition_of_cc` の積） | `negI_mul_negOne_eq_I` |
| `pauli_x_times_pauli_z` の 7 行の鎖 | `pauli_x_times_pauli_z` の `calc` の 7 段 |
| その 4 行目の `ℂ` で `(-i)·(-i) = -1`、5 行目の `(-i)·i = 1`（`definition_of_cc` の積） | `negI_mul_negI_eq_negOne`・`negI_mul_I_eq_one_by_complex_mk` |

`ℂ` の 3 つの積は、人手の `ℂ = ℝ²` の積 `(a,b)·(c,d) = (ac − bd, ad + bc)` を `complex_mk_mul_mk` で当て、
成分の `ℝ` の計算を `norm_num` で閉じる。`-z` は `ℂ` の否定 `(a,b) ↦ (-a,-b)` で、`i = (0,1)`（`complex_I_eq_mk`）・
`1_ℂ = (1,0)` から `-i = (-0,-1)`・`-1 = (-1,-0)` は定義として等しい。

具体的な 2×2 複素行列の等式で、主張に固有なのは成分の計算だけなので、必要十分版は置かない。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTwoSidedInverseOfTwoByTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers

namespace Ising2D

open Matrix

/-- 人手 `pauli_y_times_pauli_x` の 5 行目の根拠 `ℂ` で `(-i)·(-1) = i`（`definition_of_cc` の積）。 -/
theorem negI_mul_negOne_eq_I : (-Complex.I) * (-1) = Complex.I :=
  calc (-Complex.I) * (-1)
      = (⟨-0, -1⟩ : ℂ) * ⟨-1, -0⟩ := rfl                                   -- `def_imaginary_unit` の `i = (0,1)` と `1_ℂ = (1,0)` の否定
    _ = ⟨(-0) * (-1) - (-1) * (-0), (-0) * (-0) + (-1) * (-1)⟩ :=
        complex_mk_mul_mk _ _ _ _                                           -- `definition_of_cc` の積
    _ = ⟨0, 1⟩ := by rw [complex_mk_eq_mk_iff]; constructor <;> norm_num   -- ℝ の成分の計算
    _ = Complex.I := (complex_I_eq_mk).symm                                 -- `def_imaginary_unit`

/-- 人手 `pauli_x_times_pauli_z` の 4 行目の根拠 `ℂ` で `(-i)·(-i) = -1`（`definition_of_cc` の積）。 -/
theorem negI_mul_negI_eq_negOne : (-Complex.I) * (-Complex.I) = -1 :=
  calc (-Complex.I) * (-Complex.I)
      = (⟨-0, -1⟩ : ℂ) * ⟨-0, -1⟩ := rfl                                   -- `def_imaginary_unit` の `i = (0,1)` の否定
    _ = ⟨(-0) * (-0) - (-1) * (-1), (-0) * (-1) + (-1) * (-0)⟩ :=
        complex_mk_mul_mk _ _ _ _                                           -- `definition_of_cc` の積
    _ = ⟨-1, -0⟩ := by rw [complex_mk_eq_mk_iff]; constructor <;> norm_num  -- ℝ の成分の計算
    _ = -1 := rfl                                                           -- `1_ℂ = (1,0)` の否定

/-- 人手 `pauli_x_times_pauli_z` の 5 行目の根拠 `ℂ` で `(-i)·i = 1`（`definition_of_cc` の積）。 -/
theorem negI_mul_I_eq_one_by_complex_mk : (-Complex.I) * Complex.I = 1 :=
  calc (-Complex.I) * Complex.I
      = (⟨-0, -1⟩ : ℂ) * ⟨0, 1⟩ := rfl                                     -- `def_imaginary_unit` の `i = (0,1)` と、その否定
    _ = ⟨(-0) * 0 - (-1) * 1, (-0) * 1 + (-1) * 0⟩ :=
        complex_mk_mul_mk _ _ _ _                                           -- `definition_of_cc` の積
    _ = ⟨1, 0⟩ := by rw [complex_mk_eq_mk_iff]; constructor <;> norm_num    -- ℝ の成分の計算
    _ = 1 := rfl                                                            -- `1_ℂ = (1,0)`

/-- 本文 `pauli_y_times_pauli_x`: `σ^yσ^x = (-i)σ^z`。人手の 7 行の鎖と `calc` の 7 段が 1 対 1 に対応する。 -/
theorem pauli_y_times_pauli_x : pauliY * pauliX = (-Complex.I) • pauliZ := by
  calc
    -- 1 行目 `def_pauli_matrices`
    pauliY * pauliX = !![0, -Complex.I; Complex.I, 0] * !![0, 1; 1, 0] := rfl
    -- 2 行目 `mat_mult`
    _ = !![-Complex.I, 0; 0, Complex.I] := by
      ext i j
      fin_cases i <;> fin_cases j
      · refine (mul_two_apply _ _ 0 0).trans (show (0 : ℂ) * 0 + -Complex.I * 1 = -Complex.I from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_add_comm,
          complex_numbers_form_a_field_add_zero]
      · refine (mul_two_apply _ _ 0 1).trans (show (0 : ℂ) * 1 + -Complex.I * 0 = 0 from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_add_zero]
      · refine (mul_two_apply _ _ 1 0).trans (show Complex.I * 0 + (0 : ℂ) * 1 = 0 from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_add_zero]
      · refine (mul_two_apply _ _ 1 1).trans (show Complex.I * 1 + (0 : ℂ) * 0 = Complex.I from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_add_zero]
    -- 3 行目 `1_ℂ` は積の単位元（`complex_numbers_form_a_field` を右辺から左辺へ）
    _ = !![(-Complex.I) * 1, 0; 0, Complex.I] := by
      rw [complex_numbers_form_a_field_mul_one]
    -- 4 行目 `complex_times_zero_is_zero` を 2 箇所へ右辺から左辺へ同時適用
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0; (-Complex.I) * 0, Complex.I] := by
      rw [complex_times_zero_is_zero]
    -- 5 行目 `ℂ` で `(-i)·(-1) = i`（`definition_of_cc` の積）
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0; (-Complex.I) * 0, (-Complex.I) * (-1)] := by
      rw [negI_mul_negOne_eq_I]
    -- 6 行目 `def_matrix_scalar_multiple`
    _ = (-Complex.I) • !![1, 0; 0, -1] := by
      ext i j
      rw [matrix_smul_apply]
      fin_cases i <;> fin_cases j <;> rfl
    -- 7 行目 `def_pauli_matrices`
    _ = (-Complex.I) • pauliZ := rfl

/-- 本文 `pauli_x_times_pauli_z`: `σ^xσ^z = (-i)σ^y`。人手の 7 行の鎖と `calc` の 7 段が 1 対 1 に対応する。 -/
theorem pauli_x_times_pauli_z : pauliX * pauliZ = (-Complex.I) • pauliY := by
  calc
    -- 1 行目 `def_pauli_matrices`
    pauliX * pauliZ = !![0, 1; 1, 0] * !![1, 0; 0, -1] := rfl
    -- 2 行目 `mat_mult`
    _ = !![0, -1; 1, 0] := by
      ext i j
      fin_cases i <;> fin_cases j
      · refine (mul_two_apply _ _ 0 0).trans (show (0 : ℂ) * 1 + 1 * 0 = 0 from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_add_zero]
      · refine (mul_two_apply _ _ 0 1).trans (show (0 : ℂ) * 0 + 1 * (-1) = -1 from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_one_mul, complex_numbers_form_a_field_add_comm,
          complex_numbers_form_a_field_add_zero]
      · refine (mul_two_apply _ _ 1 0).trans (show (1 : ℂ) * 1 + 0 * 0 = 1 from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_add_zero]
      · refine (mul_two_apply _ _ 1 1).trans (show (1 : ℂ) * 0 + 0 * (-1) = 0 from ?_)
        rw [complex_times_zero_is_zero, complex_numbers_form_a_field_mul_comm 0 (-1), complex_times_zero_is_zero,
          complex_numbers_form_a_field_add_zero]
    -- 3 行目 `complex_times_zero_is_zero` を 2 箇所へ右辺から左辺へ同時適用
    _ = !![(-Complex.I) * 0, -1; 1, (-Complex.I) * 0] := by
      rw [complex_times_zero_is_zero]
    -- 4 行目 `ℂ` で `(-i)·(-i) = -1`（`definition_of_cc` の積）
    _ = !![(-Complex.I) * 0, (-Complex.I) * (-Complex.I); 1, (-Complex.I) * 0] := by
      rw [negI_mul_negI_eq_negOne]
    -- 5 行目 `ℂ` で `(-i)·i = 1`（`definition_of_cc` の積）
    _ = !![(-Complex.I) * 0, (-Complex.I) * (-Complex.I); (-Complex.I) * Complex.I, (-Complex.I) * 0] := by
      rw [negI_mul_I_eq_one_by_complex_mk]
    -- 6 行目 `def_matrix_scalar_multiple`
    _ = (-Complex.I) • !![0, -Complex.I; Complex.I, 0] := by
      ext i j
      rw [matrix_smul_apply]
      fin_cases i <;> fin_cases j <;> rfl
    -- 7 行目 `def_pauli_matrices`
    _ = (-Complex.I) • pauliY := rfl

end Ising2D
