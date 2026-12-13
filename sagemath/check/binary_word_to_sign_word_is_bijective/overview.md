**対象ラベル**: `binary_word_to_sign_word_is_bijective`

# SageMath Check: binary_word_to_sign_word_is_bijective

## 対象

- ファイル: `structured-latex/content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`
- ブロック: `closing_005_claim_binary_word_to_sign_word_is_bijective`（ς(e) := 2e − 1 を成分ごとに当てた写像 {0,1}^r → {−1,1}^r が全単射）
- 範囲: 主張の ς の値、証明の全ての段と主張。

## 組み方

全て ZZ・QQ の厳密計算で、r = 1..10 の全ての元を列挙する。逆写像 τ ↦ (τ+1)/2 は QQ で計算する。

## 証明の段との対応

| 主張・証明の段 | 確かめ方 |
|---|---|
| ς(1) = 1、ς(0) = −1 | 値 |
| ς は全単射で、逆写像は τ ↦ (τ+1)/2 | 二元の全てで左右の逆、逆写像の値が {0,1} に入ること |
| 成分ごとの写像 {0,1}^r → {−1,1}^r は全単射（逆写像は成分ごとの逆） | 全ての元で左右の逆、像が単射かつ全射、両側が 2^r 個 |

否定コントロール: ς を恒等写像 e ↦ e に替えると、像に入る {−1,1}^r の元は (1,…,1) だけで、残りの 2^r − 1 個に届かない（r = 1..10 の 10 件）。

検算は r = 1..10 に限る。証明は r ∈ ℤ_{≥1} の全てについてのものである。

## 結果

| ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| `check_bijection.sage` | 主張と証明の全ての段、否定コントロール | 実行済み | PASS（4121 件、否定コントロール 10 件） |

## 実行方法

```sh
PATH=$HOME/micromamba/envs/sage/bin:$PATH bash sagemath/tools/run-all-checks.sh binary_word_to_sign_word_is_bijective
```
