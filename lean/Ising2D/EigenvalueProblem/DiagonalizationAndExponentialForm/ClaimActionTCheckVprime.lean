/-
# `T_{(V̌')}` の `ψ̌` への作用

対応する人手証明のラベル: `action_of_T_check_Vprime_on_check_psi`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_006_claim_action_T_check_Vprime`）

**必要十分版**は 2 本ある（いずれも同じラベル）:

* `Ising2D/NecSuf/FermionLadder.lean` — Step 1, 1' と準備 5・Step 2, 2'（CAR から出る梯子作用）
* `Ising2D/NecSuf/ExpEigenvector.lean` — Step 3〜6（`ad X` の固有ベクトルは
  `exp` 共役の固有ベクトル）

本ファイルの具体版は、Step 1・2 に `NecSuf/FermionLadder.lean` を用い、
Step 3〜6 を人手証明の順に行列の計算で示す。

## 人手証明の Step との対応

| 人手証明 | 本ファイル |
| --- | --- |
| Step 1 | `NecSuf.lie_creAnn_cre`（`hed`, `hdd` を与えて適用） |
| Step 1' | `NecSuf.lie_creAnn_ann`（`hee`, `hde` を与えて適用） |
| 準備 5 と Step 2 | `lie_checkX_checkPsiDag` |
| 準備 5 と Step 2' | `lie_checkX_checkPsi` |
| Step 3〜6（一般の `W`, `c`） | `matExp_conj_eigen` の移項・冪の帰納法・部分和の極限・指数の積公式 |
| 結論（`W → ψ̌`, `c → ±γ` の当てはめ） | `TCheckVprime_checkPsiDag` / `TCheckVprime_checkPsi` |

`matExp_conj_eigen` の極限は `matExp_hasSum`、積公式は
`NormedSpace.exp_add_of_commute` で読む。指数関数の級数の収束と積公式の解析部分は
本文の `def_exp` と `theorem_exp_product` に対応する。

## 015 章への依存（**仮定として受け取る**）

* 重み `γ(θ̃_μ)` は任意の `g : ℤ → ℂ` として持つ（`Ising2D.checkX` の引数）。
* 人手証明が使う `γ` の性質は `periodicity_of_check_fermi` (3) の
  `γ(θ̃_{M+1-μ}) = γ(θ̃_μ)` ただ 1 つで、仮定 `hgconj` として明示する。
* `gamma_2_theta_tilde_nonzero`（015 章）は仮定 `hga` として明示する。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckVprime
import Ising2D.NecSuf.FermionLadder
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixPlusDifferenceCancels
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne

namespace Ising2D

open NormedSpace

variable {M : ℕ}

/-! ## Step 3〜6: `ad X` の固有ベクトルは `exp` 共役の固有ベクトル（具体版） -/

set_option backward.isDefEq.respectTransparency false in
/-- **人手証明の Step 3〜6（一般の `W`, `c`）の具体版**: `[X, a] = c a ⟹ exp(X) a exp(-X) = e^c a`。 -/
theorem matExp_conj_eigen_of_scalar {X a : TensorPow M} {c : ℂ}
    (h : X * a - a * X = c • a)
    (hscalar : matExp (c • (1 : TensorPow M)) = Complex.exp c • 1) :
    matExp X * a * matExp (-X) = Complex.exp c • a := by
  letI : NormedRing (TensorPow M) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (TensorPow M) := Matrix.frobeniusNormedAlgebra
  let Y : TensorPow M := X + c • 1
  -- Step 3: 交換子の等式を `Xa = a(X + cI)` に移項する。
  have hmove : X * a = a * Y := by
    change X * a = a * (X + c • 1)
    calc
      X * a = a * X + (X * a - a * X) := (add_sub_cancel_tensorPow (a * X) (X * a)).symm
      _ = a * X + c • a := by rw [h]
      _ = a * X + c • (a * 1) := by rw [mul_one]
      _ = a * X + a * (c • 1) := by rw [mul_smul_matrix_tensorPow]
      _ = a * (X + c • 1) := (mul_add_matrix_tensorPow a X (c • 1)).symm
  -- Step 4: 同じ等式を冪について帰納する。
  have hpow : ∀ n : ℕ, X ^ n * a = a * Y ^ n := by
    intro n
    induction n with
    | zero =>
        calc
          X ^ 0 * a = (1 : TensorPow M) * a := by rw [pow_zero]
          _ = a := identity_matrix_mul_tensorPow a
          _ = a * (1 : TensorPow M) := (mul_identity_matrix_tensorPow a).symm
          _ = a * Y ^ 0 := by rw [pow_zero]
    | succ n ih =>
        calc
          X ^ (n + 1) * a = (X ^ n * X) * a := by rw [pow_succ]
          _ = X ^ n * (X * a) := mat_mult_associative_tensorPow _ _ _
          _ = X ^ n * (a * Y) := by rw [hmove]
          _ = (X ^ n * a) * Y := (mat_mult_associative_tensorPow _ _ _).symm
          _ = (a * Y ^ n) * Y := by rw [ih]
          _ = a * (Y ^ n * Y) := mat_mult_associative_tensorPow _ _ _
          _ = a * Y ^ (n + 1) := by rw [pow_succ]
  -- Step 5: 部分和の等式とその両辺の極限。
  have hsum_mul (N : ℕ) (f : ℕ → TensorPow M) :
      (∑ n ∈ Finset.range N, f n) * a = ∑ n ∈ Finset.range N, f n * a := by
    induction N with
    | zero => simp
    | succ N ih =>
        rw [Finset.sum_range_succ, Finset.sum_range_succ]
        calc
          ((∑ n ∈ Finset.range N, f n) + f N) * a
              = (∑ n ∈ Finset.range N, f n) * a + f N * a := add_mul_matrix_tensorPow _ _ _
          _ = (∑ n ∈ Finset.range N, f n * a) + f N * a := by rw [ih]
  have hmul_sum (N : ℕ) (f : ℕ → TensorPow M) :
      a * (∑ n ∈ Finset.range N, f n) = ∑ n ∈ Finset.range N, a * f n := by
    induction N with
    | zero => simp
    | succ N ih =>
        rw [Finset.sum_range_succ, Finset.sum_range_succ]
        calc
          a * ((∑ n ∈ Finset.range N, f n) + f N)
              = a * (∑ n ∈ Finset.range N, f n) + a * f N := mul_add_matrix_tensorPow _ _ _
          _ = (∑ n ∈ Finset.range N, a * f n) + a * f N := by rw [ih]
  have hpartial (N : ℕ) :
      (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a =
        a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) := by
    calc
      (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a
          = ∑ n ∈ Finset.range N, (((n.factorial : ℂ))⁻¹ • X ^ n) * a := hsum_mul N _
      _ = ∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (X ^ n * a) := by
          apply Finset.sum_congr rfl
          intro n _
          exact smul_mul_matrix_tensorPow _ _ _
      _ = ∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (a * Y ^ n) := by
          apply Finset.sum_congr rfl
          intro n _
          rw [hpow]
      _ = ∑ n ∈ Finset.range N, a * (((n.factorial : ℂ))⁻¹ • Y ^ n) := by
          apply Finset.sum_congr rfl
          intro n _
          exact (mul_smul_matrix_tensorPow _ _ _).symm
      _ = a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) := (hmul_sum N _).symm
  have hX := (matExp_hasSum X).tendsto_sum_nat
  have hY := (matExp_hasSum Y).tendsto_sum_nat
  have hlimX : Filter.Tendsto
      (fun N => (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a)
      Filter.atTop (nhds (matExp X * a)) := by
    have hn := (tendsto_iff_norm_sub_tendsto_zero).mp hX
    apply (tendsto_iff_norm_sub_tendsto_zero).mpr
    have hb (N : ℕ) :
        ‖(∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) * a - matExp X * a‖ ≤
          ‖(∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • X ^ n) - matExp X‖ * ‖a‖ := by
      rw [← Matrix.sub_mul]
      exact Matrix.frobenius_norm_mul _ _
    have hzero := hn.mul_const ‖a‖
    simpa using squeeze_zero (fun N => norm_nonneg _) hb (by simpa using hzero)
  have hlimY : Filter.Tendsto
      (fun N => a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n))
      Filter.atTop (nhds (a * matExp Y)) := by
    have hn := (tendsto_iff_norm_sub_tendsto_zero).mp hY
    apply (tendsto_iff_norm_sub_tendsto_zero).mpr
    have hb (N : ℕ) :
        ‖a * (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) - a * matExp Y‖ ≤
          ‖a‖ * ‖(∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • Y ^ n) - matExp Y‖ := by
      rw [← Matrix.mul_sub]
      exact Matrix.frobenius_norm_mul _ _
    have hzero := hn.const_mul ‖a‖
    simpa using squeeze_zero (fun N => norm_nonneg _) hb (by simpa using hzero)
  have hseries : matExp X * a = a * matExp Y := by
    apply tendsto_nhds_unique hlimX
    exact hlimY.congr' (Filter.Eventually.of_forall fun N => (hpartial N).symm)
  -- Step 6: 可換な二つの指数を積にまとめ、スカラー行列の指数を読む。
  have hscalarcomm : (c • (1 : TensorPow M)) * (-X) = (-X) * (c • 1) := by
    calc
      (c • (1 : TensorPow M)) * (-X) = c • ((1 : TensorPow M) * (-X)) := smul_mul_matrix_tensorPow _ _ _
      _ = c • (-X) := by rw [identity_matrix_mul_tensorPow]
      _ = c • ((-X) * (1 : TensorPow M)) := by rw [mul_identity_matrix_tensorPow]
      _ = (-X) * (c • (1 : TensorPow M)) := (mul_smul_matrix_tensorPow _ _ _).symm
  have hcomm : Commute Y (-X) := by
    change (X + c • 1) * (-X) = (-X) * (X + c • 1)
    calc
      (X + c • 1) * (-X) = X * (-X) + (c • 1) * (-X) := add_mul_matrix_tensorPow _ _ _
      _ = -(X * X) + (c • 1) * (-X) := by rw [mul_neg_matrix_tensorPow]
      _ = -(X * X) + (-X) * (c • 1) := by rw [hscalarcomm]
      _ = (-X) * X + (-X) * (c • 1) := by rw [← neg_mul_matrix_tensorPow X X]
      _ = (-X) * (X + c • 1) := (mul_add_matrix_tensorPow _ _ _).symm
  have hsum : Y + -X = c • (1 : TensorPow M) := by
    change (X + c • 1) + -X = c • (1 : TensorPow M)
    calc
      (X + c • 1) + -X = -X + (X + c • 1) := add_comm_tensorPow _ _
      _ = -X + (c • 1 + X) := by rw [add_comm_tensorPow X (c • 1)]
      _ = -X + (c • 1 + -(-X)) := by rw [neg_neg_tensorPow]
      _ = -X + (c • 1 - (-X)) := by rw [sub_eq_add_neg_tensorPow]
      _ = c • 1 := add_sub_cancel_tensorPow (-X) (c • 1)
  calc
    matExp X * a * matExp (-X) = (a * matExp Y) * matExp (-X) := by rw [hseries]
    _ = a * (matExp Y * matExp (-X)) := mat_mult_associative_tensorPow _ _ _
    _ = a * matExp (Y + -X) := by
      congr 1
      exact (Matrix.exp_add_of_commute Y (-X) hcomm).symm
    _ = a * matExp (c • (1 : TensorPow M)) := by rw [hsum]
    _ = a * (Complex.exp c • (1 : TensorPow M)) := by rw [hscalar]
    _ = Complex.exp c • (a * (1 : TensorPow M)) := mul_smul_matrix_tensorPow _ _ _
    _ = Complex.exp c • a := by rw [mul_identity_matrix_tensorPow]


set_option backward.isDefEq.respectTransparency false in
/-- 汎用のスカラー行列指数を級数の冪・部分和・極限から得る版。 -/
theorem matExp_conj_eigen {X a : TensorPow M} {c : ℂ} (h : X * a - a * X = c • a) :
    matExp X * a * matExp (-X) = Complex.exp c • a := by
  letI : NormedRing (TensorPow M) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (TensorPow M) := Matrix.frobeniusNormedAlgebra
  have hscalar : matExp (c • (1 : TensorPow M)) = Complex.exp c • (1 : TensorPow M) := by
    have hpowScalar (n : ℕ) : (c • (1 : TensorPow M)) ^ n = c ^ n • (1 : TensorPow M) := by
      induction n with
      | zero =>
          calc
            (c • (1 : TensorPow M)) ^ 0 = (1 : TensorPow M) := pow_zero _
            _ = (1 : ℂ) • (1 : TensorPow M) := (one_smul_tensorPow _).symm
            _ = c ^ 0 • (1 : TensorPow M) := by rw [pow_zero]
      | succ n ih =>
          calc
            (c • (1 : TensorPow M)) ^ (n + 1)
                = (c • (1 : TensorPow M)) ^ n * (c • 1) := pow_succ _ _
            _ = (c ^ n • (1 : TensorPow M)) * (c • 1) := by rw [ih]
            _ = c ^ n • ((1 : TensorPow M) * (c • 1)) := smul_mul_matrix_tensorPow _ _ _
            _ = c ^ n • (c • (1 : TensorPow M)) := by rw [identity_matrix_mul_tensorPow]
            _ = (c ^ n * c) • (1 : TensorPow M) := scalar_multiple_is_associative_tensorPow _ _ _
            _ = c ^ (n + 1) • (1 : TensorPow M) := by rw [pow_succ]
    have hpartialScalar (N : ℕ) :
        (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (c • (1 : TensorPow M)) ^ n) =
          (∑ n ∈ Finset.range N, c ^ n / (n.factorial : ℂ)) • (1 : TensorPow M) := by
      calc
        (∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (c • (1 : TensorPow M)) ^ n)
            = ∑ n ∈ Finset.range N, ((n.factorial : ℂ))⁻¹ • (c ^ n • (1 : TensorPow M)) := by
                apply Finset.sum_congr rfl
                intro n _
                rw [hpowScalar]
        _ = ∑ n ∈ Finset.range N, (((n.factorial : ℂ))⁻¹ * c ^ n) • (1 : TensorPow M) := by
              apply Finset.sum_congr rfl
              intro n _
              exact scalar_multiple_is_associative_tensorPow _ _ _
        _ = ∑ n ∈ Finset.range N, (c ^ n / (n.factorial : ℂ)) • (1 : TensorPow M) := by
              apply Finset.sum_congr rfl
              intro n _
              rw [inv_mul_eq_div]
        _ = (∑ n ∈ Finset.range N, c ^ n / (n.factorial : ℂ)) • (1 : TensorPow M) := by
              rw [Finset.sum_smul]
    have hmatrix := (matExp_hasSum (c • (1 : TensorPow M))).tendsto_sum_nat
    have hcomplex : Filter.Tendsto
        (fun N => ∑ n ∈ Finset.range N, c ^ n / (n.factorial : ℂ))
        Filter.atTop (nhds (Complex.exp c)) := by
      have h := NormedSpace.expSeries_div_hasSum_exp c
      rw [← Complex.exp_eq_exp_ℂ] at h
      exact h.tendsto_sum_nat
    exact tendsto_nhds_unique
      (hmatrix.congr' (Filter.Eventually.of_forall hpartialScalar))
      (hcomplex.smul_const (1 : TensorPow M))
  exact matExp_conj_eigen_of_scalar h hscalar

/-! ## Step 2 / Step 2': `X̌` との交換子 -/

/-- `checkX` は必要十分版の `NecSuf.carHam` そのものである（橋渡し）。 -/
theorem checkX_eq_carHam (K : IsingConst) (M : ℕ) (g : ℤ → ℂ) :
    checkX K M g
      = NecSuf.carHam (fun j : Fin M => g (finIndexToZZ M j))
          (fun j : Fin M => checkPsiDag K M (finIndexToZZ M j))
          (fun j : Fin M => checkPsi K M (finIndexToZZ M j)) Fin.rev (1 / 2 : ℂ) := by
  rw [checkX, NecSuf.carHam]
  exact Finset.sum_congr rfl fun j _ => by rw [checkIdx_rev]

variable (K : IsingConst) (g : ℤ → ℂ)

/-- **人手証明の準備 5 と Step 2**: `[X̌, ψ̌_μ^†] = γ(θ̃_μ) ψ̌_μ^†`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。 -/
theorem lie_checkX_checkPsiDag (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0) (j₀ : Fin M) :
    checkX K M g * checkPsiDag K M (finIndexToZZ M j₀)
        - checkPsiDag K M (finIndexToZZ M j₀) * checkX K M g
      = g (finIndexToZZ M j₀) • checkPsiDag K M (finIndexToZZ M j₀) := by
  rw [checkX_eq_carHam]
  refine NecSuf.lie_carHam_cre (S := ℂ) _ _ _ _ _ j₀ ?_ ?_
  · intro ν
    have h := acomm_checkPsi_checkPsiDag K hM (checkIndex_checkIdx M j₀)
      (checkIndex_checkIdx M (Fin.rev ν)) (hga _ (checkIndex_checkIdx M j₀))
    have hiff : (finIndexToZZ M (Fin.rev ν) = (M : ℤ) + 1 - finIndexToZZ M j₀) ↔ (ν = j₀) := by
      rw [checkIdx_eq_rev_iff]
      exact ⟨fun hh => Fin.rev_injective hh, fun hh => by rw [hh]⟩
    exact h.trans (by rw [if_congr hiff rfl rfl])
  · intro ν
    exact acomm_checkPsiDag_checkPsiDag K hM (checkIndex_checkIdx M ν)
      (checkIndex_checkIdx M j₀) (hga _ (checkIndex_checkIdx M ν))

/-- **人手証明の準備 5 と Step 2'**: `[X̌, ψ̌_μ] = -γ(θ̃_μ) ψ̌_μ`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。

`γ(θ̃_{M+1-μ}) = γ(θ̃_μ)`（人手証明の `periodicity_of_check_fermi` (3)）を仮定 `hgconj` として使う。 -/
theorem lie_checkX_checkPsi (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ) (j₀ : Fin M) :
    checkX K M g * checkPsi K M (finIndexToZZ M j₀)
        - checkPsi K M (finIndexToZZ M j₀) * checkX K M g
      = (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
  rw [checkX_eq_carHam, neg_smul]
  refine NecSuf.lie_carHam_ann (S := ℂ) _ _ _ _ _ j₀ (Fin.rev_rev j₀) ?_ ?_ ?_
  · rw [← checkIdx_rev]
    exact hgconj _ (checkIndex_checkIdx M j₀)
  · intro ν
    exact acomm_checkPsi_checkPsi K hM (checkIndex_checkIdx M (Fin.rev ν))
      (checkIndex_checkIdx M j₀) (hga _ (checkIndex_checkIdx M (Fin.rev ν)))
  · intro ν
    have h := acomm_checkPsiDag_checkPsi K hM (checkIndex_checkIdx M ν)
      (checkIndex_checkIdx M j₀) (hga _ (checkIndex_checkIdx M ν))
    have hiff : (finIndexToZZ M j₀ = (M : ℤ) + 1 - finIndexToZZ M ν) ↔ (ν = Fin.rev j₀) := by
      rw [checkIdx_eq_rev_iff]
      constructor
      · intro hh; rw [hh, Fin.rev_rev]
      · intro hh; rw [hh, Fin.rev_rev]
    exact h.trans (by rw [if_congr hiff rfl rfl])

/-! ## 人手証明 `action_of_T_check_Vprime_on_check_psi` の結論 -/

/-- **主張の第 1 式**: `T_{(V̌')}(ψ̌_μ^†) = e^{+γ(θ̃_μ)} ψ̌_μ^†`。 -/
theorem TCheckVprime_checkPsiDag (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0) (j₀ : Fin M) :
    TConj (checkVprimeUnits K M g) (checkPsiDag K M (finIndexToZZ M j₀))
      = Complex.exp (g (finIndexToZZ M j₀)) • checkPsiDag K M (finIndexToZZ M j₀) := by
  rw [TConj_apply, checkVprimeUnits_val, checkVprimeUnits_inv, checkVprime]
  exact matExp_conj_eigen (lie_checkX_checkPsiDag K g hM hga j₀)

/-- **主張の第 2 式**: `T_{(V̌')}(ψ̌_μ) = e^{-γ(θ̃_μ)} ψ̌_μ`。 -/
theorem TCheckVprime_checkPsi (hM : M ≠ 0)
    (hga : ∀ μ : ℤ, CheckIndex M μ → gamma2 K (thetaTilde M μ) ≠ 0)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ) (j₀ : Fin M) :
    TConj (checkVprimeUnits K M g) (checkPsi K M (finIndexToZZ M j₀))
      = Complex.exp (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
  rw [TConj_apply, checkVprimeUnits_val, checkVprimeUnits_inv, checkVprime]
  exact matExp_conj_eigen (lie_checkX_checkPsi K g hM hga hgconj j₀)

end Ising2D
