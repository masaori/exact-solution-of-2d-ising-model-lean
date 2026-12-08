# SageMath Check: sign_flip_conjugation_minus

## 対象

**対象ラベル**: `sign_flip_conjugation_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_sign_flip_conjugation_minus`（US_1^{(−)}U^{-1} = −S_1^{(−)}（UH_1^{(−)}U^{-1} = −H_1^{(−)}））

## 証明の行との対応

`check_exact.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 0 | FF = EE = I、U^{-1} = FE | **PASS** |
| Step 1 | 全 k で Uσ_k^xU^{-1} = −σ_k^x、Uσ_k^zU^{-1}・Uσ_k^yU^{-1} の符号は k の偶奇で決まる | **PASS** |
| Step 2 | UY_mU^{-1} = Y_m、UZ_mU^{-1} = −Z_m（全 m） | **PASS** |
| Step 3 | 全 j, k で U(Y_jZ_k)U^{-1} = −Y_jZ_k、境界項 Y_MZ_1 も M_col の偶奇によらず反転、UH_1^{(−)}U^{-1} の鎖の各行が等しい | **PASS** |
| Step 4 | K_1 を 1 と 3/7 に置いた S_1^{(−)} で US_1^{(−)}U^{-1} = −S_1^{(−)} | **PASS** |
| 対照 | UH_1^{(−)}U^{-1} ≠ H_1^{(−)}（反転は自明な等式ではない） | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `eigenvalues_of_V_minus/_prelude.sage`（その中で `def_hat_Vprime/_prelude.sage` の `HatSetting` を読む）。
- **浮動小数点は使わない**。QQ(i) の行列で厳密に判定する。範囲は M_col = 2, 3, 4, 5。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh sign_flip_conjugation_minus
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
