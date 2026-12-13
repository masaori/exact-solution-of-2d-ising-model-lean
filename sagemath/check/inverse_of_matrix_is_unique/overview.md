# SageMath Check: inverse_of_matrix_is_unique（行列の逆行列はただ一つであること）

## 対象

**対象ラベル**: `inverse_of_matrix_is_unique` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/000_calculation_formulae_00_09.ts`
  （ブロック `calc_formulae_claim_inverse_of_matrix_is_unique`）
- 範囲: 証明の鎖 h = hI = h(gk) = (hg)k = Ik = k（5 行）。

## チェック一覧

| ファイル | 検証内容 | ステータス | 結果 |
|---------|---------|-----------|------|
| check_uniqueness_chain.sage | 非可換の自由代数 `QQ<g,h,k>` で、単位元・結合律の行は差が 0、仮定 gk = I・hg = I を使う行は差がその仮定の倍であること（仮定なしでは差が 0 でないことを対照に）。n = 1..4 の有理数の可逆行列で鎖の全ての行が一致すること | PASS | 全行が厳密に一致 |

## 備考

- 浮動小数点は使っていない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh inverse_of_matrix_is_unique
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
