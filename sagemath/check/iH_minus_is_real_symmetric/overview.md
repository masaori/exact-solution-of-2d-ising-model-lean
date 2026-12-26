# SageMath Check: iH_minus_is_real_symmetric

## 対象

**対象ラベル**: `iH_minus_is_real_symmetric`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_iH_minus_is_real_symmetric`（S_1^{(−)} = (K_1)_C Σσ^z_mσ^z_{m+1} + (K_1)_C G は実対称でエルミート）

## 証明の行との対応

`check_exact.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 0 | (−i)i = 1、(−i)(−i) = −1、σ^yσ^x = (−i)σ^z、σ^xσ^z = (−i)σ^y、σ^xσ^x = I | **PASS** |
| Step 1 | Z_m・Y_m のクロネッカー積の表示（全 m） | **PASS** |
| Step 2 | σ^zσ^z と G のクロネッカー積の表示、Y_mZ_{m+1} = (−i)σ^z_mσ^z_{m+1}、Y_MZ_1 = (−i)G、iH_1^{(−)} = Σσ^zσ^z + G（係数の i(−i) = (−i)i = 1 の段を含む） | **PASS** |
| Step 3 | σ^zσ^z と G の転置不変、G = (−1)(R^y⊠σ^x⊠…⊠R^y)、成分の実性、iH_1^{(−)} の転置不変とエルミート性 | **PASS** |
| 対照 | iH_1^{(+)} = Σσ^zσ^z − G で、G の項の符号だけが違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `eigenvalues_of_V_minus/_prelude.sage`（その中で `def_hat_Vprime/_prelude.sage` の `HatSetting` を読む）。
- **浮動小数点は使わない**。QQ(i) の行列で厳密に判定する。範囲は M_col = 2, 3, 4, 5（境界の G の因子の個数が偶奇の両方になる）。
  S_1^{(−)} は iH_1^{(−)} の実数 K_1 倍で、実数倍は成分の実性と転置の対称性を保つので、判定は iH_1^{(−)} で行う。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh iH_minus_is_real_symmetric
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
