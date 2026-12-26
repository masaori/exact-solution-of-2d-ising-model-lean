/- 本文 `kronecker_product_rule` の準備: 多重添字の和を各因子の和の積へ直す。 -/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.Basic
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Fin.Tuple.Basic

namespace Ising2D

/-- `kronecker_product_rule` (1)・(3) の複素数の積の組み替え。
各添字で結合律と可換律を一度ずつ使う。 -/
theorem complex_product_mul_pairwise {n : ℕ} (a b : Fin n → ℂ) :
    (∏ k, a k) * (∏ k, b k) = ∏ k, a k * b k := by
  have hprod : ∀ s : Finset (Fin n),
      s.prod a * s.prod b = s.prod (fun k => a k * b k) := by
    intro s
    induction s using Finset.induction_on with
    | empty =>
      rw [Finset.prod_empty, Finset.prod_empty, Finset.prod_empty, complex_numbers_form_a_field_mul_one]
    | @insert k s hk ih =>
      simp only [Finset.prod_insert hk]
      calc (a k * s.prod a) * (b k * s.prod b)
          = a k * (s.prod a * (b k * s.prod b)) :=
            complex_numbers_form_a_field_mul_assoc _ _ _
        _ = a k * ((s.prod a * b k) * s.prod b) := by
            rw [← complex_numbers_form_a_field_mul_assoc (s.prod a) (b k) (s.prod b)]
        _ = a k * ((b k * s.prod a) * s.prod b) := by
            rw [complex_numbers_form_a_field_mul_comm (s.prod a) (b k)]
        _ = a k * (b k * (s.prod a * s.prod b)) := by
            rw [complex_numbers_form_a_field_mul_assoc (b k) (s.prod a) (s.prod b)]
        _ = (a k * b k) * (s.prod a * s.prod b) :=
            (complex_numbers_form_a_field_mul_assoc _ _ _).symm
        _ = (a k * b k) * s.prod (fun k => a k * b k) := by rw [ih]
  exact hprod Finset.univ

/-- 人手の準備の `M → M+1` の 1・2 行目（最後の成分で有限和を分けることと、
`def_finite_product_of_complex_numbers` の帰納の式で最後の因子を分ける段）:
`Σ_{(t_1,…,t_{M+1}) ∈ 𝓘_{M+1}} Π_{k=1}^{M+1} c_k(t_k) = Σ_{t=1}^{2} Σ_{K ∈ 𝓘_M} (Π_{k=1}^{M} c_k(t_k)) c_{M+1}(t)`
（人手の `M` は Lean の `M + 1`）。 -/
theorem sum_conf_succ_eq_sum_last_sum_init (M : ℕ) (c : Fin (M + 2) → Fin 2 → ℂ) :
    ∑ K : Conf (M + 2), ∏ k, c k (K k)
      = ∑ t : Fin 2, ∑ K : Conf (M + 1),
          (∏ k : Fin (M + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (M + 1)) t :=
  calc ∑ K : Conf (M + 2), ∏ k, c k (K k)
      = ∑ t : Fin 2, ∑ K : Conf (M + 1), ∏ k, c k ((Fin.snoc K t : Conf (M + 2)) k) :=
        calc ∑ K : Conf (M + 2), ∏ k, c k (K k)
            = ∑ p : Fin 2 × Conf (M + 1),
                ∏ k, c k ((Fin.snoc p.2 p.1 : Conf (M + 2)) k) :=
              (Fintype.sum_equiv (Fin.snocEquiv (fun _ => Fin 2)) _ _ (fun _ => rfl)).symm
          _ = ∑ t : Fin 2, ∑ K : Conf (M + 1),
                ∏ k, c k ((Fin.snoc K t : Conf (M + 2)) k) :=
              Fintype.sum_prod_type _
                                                                                -- 最後の成分で有限和を分割
    _ = ∑ t : Fin 2, ∑ K : Conf (M + 1),
          (∏ k : Fin (M + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (M + 1)) t :=
        Finset.sum_congr rfl fun t _ => Finset.sum_congr rfl fun K _ => by
          rw [Fin.prod_univ_castSucc]
          simp only [Fin.snoc_castSucc, Fin.snoc_last]                           -- `def_finite_product_of_complex_numbers` の帰納の式（最後の因子を分ける）

/-- **人手 `kronecker_product_rule` の証明の準備**（多重添字の和を各因子ごとの和の積へ直すこと）:
`Σ_{K ∈ 𝓘_M} Π_{k=1}^{M} c_k(t_k) = Π_{k=1}^{M} (Σ_{t=1}^{2} c_k(t))`（人手の `M` は Lean の `M + 1`）。 -/
theorem sum_over_multi_index_of_product_eq_product_of_sums :
    ∀ (M : ℕ) (c : Fin (M + 1) → Fin 2 → ℂ),
      ∑ K : Conf (M + 1), ∏ k, c k (K k) = ∏ k, ∑ t : Fin 2, c k t
  | 0, c =>
    calc ∑ K : Conf 1, ∏ k, c k (K k)
        = c 0 0 + c 0 1 := by                                                 -- 左辺は `c_1(1) + c_1(2)`
          rw [Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)) _ (fun t => c 0 t)
            (fun K => Fin.prod_univ_one _)]
          exact Fin.sum_univ_two _
      _ = ∏ k, ∑ t : Fin 2, c k t := by                                       -- 右辺も `c_1(1) + c_1(2)`
          rw [Fin.prod_univ_one, Fin.sum_univ_two]
  | M + 1, c =>
    calc ∑ K : Conf (M + 2), ∏ k, c k (K k)
        = ∑ t : Fin 2, ∑ K : Conf (M + 1),
            (∏ k : Fin (M + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (M + 1)) t :=
          sum_conf_succ_eq_sum_last_sum_init M c                              -- 最後の成分で場合分けした有限和の分割
      _ = (∑ K : Conf (M + 1), ∏ k : Fin (M + 1), c (Fin.castSucc k) (K k))
            * ∑ t : Fin 2, c (Fin.last (M + 1)) t := by
          rw [complex_mul_finite_sum]                                         -- 分配律
          refine Finset.sum_congr rfl fun t _ => ?_
          rw [← (Fintype.equivFin (Conf (M + 1))).symm.sum_comp fun K => ∏ k : Fin (M + 1), c (Fin.castSucc k) (K k),
            ← (Fintype.equivFin (Conf (M + 1))).symm.sum_comp fun K =>
              (∏ k : Fin (M + 1), c (Fin.castSucc k) (K k)) * c (Fin.last (M + 1)) t]
          exact (finite_sum_complex_mul _ _).symm
      _ = (∏ k : Fin (M + 1), ∑ s : Fin 2, c (Fin.castSucc k) s)
            * ∑ t : Fin 2, c (Fin.last (M + 1)) t := by
          rw [sum_over_multi_index_of_product_eq_product_of_sums M (fun k => c (Fin.castSucc k))]
                                                                              -- 帰納法の仮定
      _ = ∏ k, ∑ t : Fin 2, c k t :=
          (Fin.prod_univ_castSucc (fun k => ∑ t : Fin 2, c k t)).symm         -- 有限積の最後の因子を戻した（積の定義）

end Ising2D
