# SageMath Check: binomial_coefficient_pascal_rule（二項係数の Pascal の法則）

## 対象

**対象ラベル**: `binomial_coefficient_pascal_rule` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/005_exp_conjugation_proof.ts`
  （ブロック `exp_conjugation_proof_claim_binomial_coefficient_pascal_rule`）
- 範囲: 証明の 4 つの場合の全て。$1 \le k \le m$ の鎖（6 行）、$k = 0$ の鎖（4 行）、$k = m+1$ の鎖（4 行）、$k < 0$ または $k > m+1$ で 3 つの二項係数が 0 であること。あわせて主張そのものと、定義の値域（$0 \le k \le m$ で $\mathbb{Z}_{\ge 1}$）。

## チェック一覧

| ファイル | 検証内容 | 判定数 | ステータス |
|---------|---------|-------|-----------|
| check_pascal_rule_chains.sage | 二項係数を `def_binomial_coefficient` のとおり階乗の比（範囲外は 0）で `QQ` に持ち、$m = 0, \dots, 40$ と各場合の $k$ について、鎖の隣り合う行が厳密に等しいこと。範囲外の $k$ は $k = -5, \dots, -1$ と $k = m+2, \dots, m+6$。否定の対照 1 件（右辺を $\binom{m+1}{k+1}$ にずらすと破れる） | 7831 | **PASS** |

## 備考

- 浮動小数点は使っていない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh binomial_coefficient_pascal_rule
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存してある。
