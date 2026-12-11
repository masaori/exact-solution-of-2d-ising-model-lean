# 採用しなかった整数運動量の経路の形式化の片付け

`Ising2D/RoutesNotAdopted/IntegerMomentum/` は、本文から参照用ノート `integer_momentum_route_not_adopted.ts` へ退避した整数運動量の経路の形式化の記録だった。
本文の (−) セクターの章（`EigenvalueProblem/MinusSectorDiagonalization/`・`EigenvalueProblem/MinusSectorSelectionRule/`）が同じ内容を具体版として持つので、2026-12-11 に、内容が重なるファイルと、それを必要十分版の特殊化として得る導出を削除した。
本文に無い内容を持つファイルだけを残した。

削除したファイルは名前だけを書く（拡張子 `.lean` を付けない）。導出（名前が `FromNecSuf` で終わるもの）に対応する新しい章の導出は無く、特殊化の元の必要十分版（`NecSuf/` の下）は残っている。

## 残したファイル

| ファイル | 残した理由（本文に無いブロック） |
| --- | --- |
| `RoutesNotAdopted/IntegerMomentum/DefinitionHatZHatY.lean` | 符号を引数に持つ `hat(Z)^{(±)}`（ノートの `def_hatZ_pm`）。本文が定義するのは `(−)` の側だけ（`DefinitionIntegerMomentumFourier.lean` の `integerHatZ`・`integerHatY`）で、`(+)` の側は本文に無い。下の 2 ファイルが使う |
| `RoutesNotAdopted/IntegerMomentum/ClaimH1H2ViaHatZHatY.lean` | `H_1`・`H_2` を `hat(Z)^{(±)}, hat(Y)` の和で表す主張（ノートの `H1_H2_via_hatZ_hatY`）。本文に無い。`ClaimsUnusedByChapterGoals/ClaimH1H2ViaCheckZY.lean` が使う |
| `RoutesNotAdopted/IntegerMomentum/ClaimWhyIntegerMomentumOnlyMinusSector.lean` | 整数運動量の経路が `(−)` セクターにしか効かない理由（ノートの `why_008_applies_only_to_minus_sector`）。`[H_2, hat(Z)^{(+)}_μ]` に余分な項が出ることは本文に無い |

## 削除したファイルと、同じ内容を持つ新しい章の宣言

| 削除したファイル | 同じ内容を持つ新しい章の宣言（ファイル） |
| --- | --- |
| `ClaimAnticommutatorHatZHatY` | `acomm_integerHatZ_integerHatY` ほか（`MinusSectorDiagonalization/ClaimAnticommutatorOfHatZY.lean`） |
| `ClaimCommutatorHAndHatZHatY` | `commutator_H1minus_integerHatZ`・`commutator_H2_integerHatY` ほか（`MinusSectorDiagonalization/ClaimCommutatorOfHMinusAndHatZY.lean`）。`(+)` の側の値は残した `ClaimWhyIntegerMomentumOnlyMinusSector.lean` の `lie_H2_hatZPlus_eq` |
| `ClaimCoshSinhCoefficientConversionHatZHatY` | `conversion_H2_hatZMinus_odd_integer` ほか（`MinusSectorDiagonalization/ClaimCoefficientConversionInteger.lean`） |
| `ClaimExtractTaylorHatZHatY` | `extract_taylor_H2_hatZMinus_integer` ほか（`MinusSectorDiagonalization/ClaimExtractTaylorInteger.lean`） |
| `ClaimNestingCommutatorHatZHatY` | `nesting_H2_hatY_even_integer` ほか（`MinusSectorDiagonalization/ClaimNestedCommutatorInteger.lean`） |
| `ClaimHatZHatYPeriodicity` | `integerMomentum_phase_periodicity`（`MinusSectorDiagonalization/ClaimIntegerMomentumPhasePeriodicity.lean`） |
| `ClaimRecoverZYFromHatZHatY` | `Z_eq_inverse_dft_integer`・`Y_eq_inverse_dft_integer`（`MinusSectorDiagonalization/ClaimRecoverZYFromHatZY.lean`） |
| `ClaimTVActionsOnHatZHatY` | `TVMinus_eq_TVprime_on_hatZY`（`MinusSectorDiagonalization/ClaimTVMinusEqTHatVprimeOnHatZY.lean`）と `MinusSectorDiagonalization/ClaimTActionsOnIntegerFourier.lean` |
| `DefinitionFermiPsi` | `hatPsi_of_nonzero` ほか（`MinusSectorDiagonalization/DefinitionHatFermi.lean`）、`anticommutator_of_hat_psi`（`ClaimAnticommutatorOfHatPsi.lean`）、`TVMinus_hatPsi_pair`（`ClaimCommutationVMinusHatPsi.lean`） |
| `DefinitionNumberOperator` | `nOp`（`MinusSectorDiagonalization/DefinitionHatNumberOperator.lean`）、`hat_number_operator_idempotent`（`ClaimHatNumberOperatorIdempotent.lean`）、`hat_number_operators_commute`（`ClaimHatNumberOperatorsCommute.lean`） |
| `ClaimJointEigenspaceDecomposition` | `hat_joint_eigenspace_decomposition`（`MinusSectorDiagonalization/ClaimHatJointEigenspace.lean`）、`trace_of_hat_number_operator_product`（`ClaimTraceOfHatNumberOperatorProduct.lean`） |
| `ClaimEigenvaluesAndTraceOfVprime` | `eigenvalues_of_hat_Vprime`（`MinusSectorDiagonalization/ClaimEigenvaluesHatVprime.lean`）、`trace_of_hat_Vprime`（`ClaimTraceHatVprime.lean`） |
| `ClaimVIsPositiveDefinite` | `VMinus_posDef`・`trace_VMinus_pos`（`MinusSectorDiagonalization/ClaimVMinusPositiveDefinite.lean`） |
| `ClaimConstantCAndEigenvaluesOfV` | `constant_c_value_odd_sector`（`MinusSectorDiagonalization/ClaimConstantCOddSector.lean`）、`eigenvalues_VMinus_of_setup`（`ClaimEigenvaluesVMinusOfSetup.lean`） |
| `ClaimEigenvectorsAndDiagonalizationOfATheta` | `eigenvector_of_A_general_theta`（`MinusSectorDiagonalization/ClaimEigenvectorAGeneralTheta.lean`）、`diagonalization_P_D_general_theta`（`ClaimDiagonalizationPDGeneralTheta.lean`）、`det_A_general_theta`（`ClaimDetAGeneralTheta.lean`） |
| `ClaimGamma2NegEqZeroIff` | `gamma2_thetaInteger_ne_zero`（`MinusSectorDiagonalization/ClaimGamma2IntegerMomentumNonzero.lean`）。本文は `γ_2 ≠ 0` を直接示すので、`γ_2(-θ)=0` の場合分けが要らない |
| `DefinitionThetaMu` | `thetaInteger`（`MinusSectorDiagonalization/DefinitionIntegerMomentumFourier.lean`） |
| `DefinitionV1pmHalfOfGeneralSign` | `V1minusHalf`（`MinusSectorDiagonalization/DefinitionV1MinusSquareRoot.lean`） |
| `DefinitionV2H2FormUnits` | 宣言 `smulUnits`・`rpow_two_s2_ne_zero`・`V2H2FormUnits`・`V2Units_eq_V2H2FormUnits` は、唯一の利用者の導出 `ReductionToATheta/ClaimTActionsOnCheckFromNecSuf.lean` へ移した |
| `ClaimAnticommutatorHatZHatYFromNecSuf` | 導出。対応する新しい章の導出は無い |
| `ClaimAnticommutatorPsiFromNecSuf` | 同上 |
| `ClaimCommutatorHAndHatZHatYFromNecSuf` | 同上 |
| `ClaimDirectSumAndDiagonalizationOfVFromNecSuf` | 同上 |
| `ClaimHatZHatYPeriodicityFromNecSuf` | 同上 |
| `ClaimJointEigenspaceDecompositionFromNecSuf` | 同上 |
| `ClaimNestingCommutatorHatZHatYFromNecSuf` | 同上 |
| `ClaimRecoverZYFromHatZHatYFromNecSuf` | 同上 |
| `ClaimTVActionsOnHatZHatYFromNecSuf` | 同上 |
| `DefinitionNumberOperatorFromNecSuf` | 同上 |
