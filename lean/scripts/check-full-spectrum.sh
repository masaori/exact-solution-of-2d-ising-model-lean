#!/usr/bin/env bash
# 全固有値、重複度、固有射影、有限格子の四項式を結合定数の正値性だけから得る最終定理の型を固定する。
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v lake >/dev/null 2>&1; then
  PATH="$HOME/.elan/bin:$PATH"
  export PATH
fi
out=$(lake env lean --stdin 2>&1 <<'EOF'
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TransferMatrixFullSpectrumEndToEnd
open Ising2D Matrix
example (P : IsingParam) (r Nrow : ℕ)
    (hN : 1 ≤ Nrow) :
    (∀ lam : ℂ,
      IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam ↔
        (∃ ε : Fin (r + 2) → Fin 2,
          plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
              (CheckFermi.finsetOfWord ε) = 1 ∧
          lam = ((checkLambda
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
            (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) ∨
        (∃ ε : Fin (r + 2) → Fin 2,
          minusSectorWeight (⟨P, by omega⟩ : HatFermiSetup (r + 2))
              (HatFermiSetup.finsetOfBinWord ε) = 1 ∧
          lam = (((⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
            (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)))
    ∧ (∀ lam : ℂ,
      (eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam).trace =
        multiplicityOfWEigenvalueBySectorWeights
          (checkFermiOf P (by omega : r + 2 ≠ 0))
          (⟨P, by omega⟩ : HatFermiSetup (r + 2))
          (fun ε => checkLambda
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
            (CheckFermi.finsetOfWord ε))
          (fun ε => (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
            (HatFermiSetup.finsetOfBinWord ε)) lam)
    ∧ (∀ lam : ℂ,
      {x : Conf (r + 2) → ℂ |
        physicalSymTransferC (r + 2) P.K1 P.K2 *ᵥ x = lam • x} =
      Set.range (fun x : Conf (r + 2) → ℂ =>
        eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam *ᵥ x))
    ∧ (∀ lam : ℂ,
      eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam *
          eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam =
        eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam)
    ∧ (∃ s : Finset ℂ,
        s.Nonempty ∧
        (∀ lam : ℂ, lam ∈ s ↔
          IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam) ∧
        (∑ lam ∈ s,
          multiplicityOfWEigenvalueBySectorWeights
            (checkFermiOf P (by omega : r + 2 ≠ 0))
            (⟨P, by omega⟩ : HatFermiSetup (r + 2))
            (fun ε => checkLambda
              (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
              (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
              (CheckFermi.finsetOfWord ε))
            (fun ε => (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
              (HatFermiSetup.finsetOfBinWord ε)) lam) =
          ((2 : ℝ) ^ (r + 2) : ℂ))
    ∧ partitionFunction Nrow (r + 2) P.K1 P.K2 =
      fourTermValue (r + 2) Nrow
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1) :=
  Ising2D.transfer_matrix_full_spectrum_end_to_end P r Nrow hN

example (P : Ising2D.IsingParam) (r Nrow : ℕ) (hN : 1 ≤ Nrow) :
    Ising2D.partitionFunction Nrow (r + 2) P.K1 P.K2 =
      (1 / 2 : ℝ) *
      ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)) ^ Nrow *
      ((∏ i : Fin (r + 2), 2 * Real.cosh ((Nrow : ℝ) * Ising2D.checkGam P (r + 2) i / 2)) +
       (∏ i : Fin (r + 2), 2 * Real.sinh ((Nrow : ℝ) * Ising2D.checkGam P (r + 2) i / 2)) +
       (∏ i : Fin (r + 2), 2 * Real.cosh ((Nrow : ℝ) *
         Ising2D.hatEpsilon P (r + 2) (Ising2D.HatFermiSetup.hatIdxOfFin i).1 / 2)) -
       (∏ i : Fin (r + 2), 2 * Real.sinh ((Nrow : ℝ) *
         Ising2D.hatEpsilon P (r + 2) (Ising2D.HatFermiSetup.hatIdxOfFin i).1 / 2))) := by
  simpa only [Ising2D.fourTermValue] using
    (Ising2D.transfer_matrix_full_spectrum_end_to_end P r Nrow hN).2.2.2.2.2

#print axioms Ising2D.transfer_matrix_full_spectrum_end_to_end
EOF
) || { echo "$out"; echo "NG: 全固有値の最終定理が無いか、主張の型が一致しない" >&2; exit 1; }
echo "$out"
if echo "$out" | grep -q 'error'; then
  echo "NG: 全固有値の最終定理が無いか、主張の型が一致しない" >&2
  exit 1
fi
if echo "$out" | grep -q 'sorryAx'; then
  echo "NG: 全固有値の最終定理が sorry に依存している" >&2
  exit 1
fi
echo "OK: 全固有値、重複度、固有射影、有限格子の四項式が結合定数の正値性だけから従う"
