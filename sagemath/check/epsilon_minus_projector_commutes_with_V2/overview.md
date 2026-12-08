# SageMath Check: epsilon_minus_projector_commutes_with_V2

## 対象

**対象ラベル**: `epsilon_minus_projector_commutes_with_V2`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_minus_projector_commutes_with_V2`（P^{(-)} は V_2 と可換）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 一行 P^{(-)}V_2 = V_2P^{(-)} と引いた仮定 εV_2 = V_2ε | `check_chain.sage` | 一行 P^-V_2 = V_2P^- を、V_2 を def_transfer_matrix の成分の式で組み、exp(K_2 n) を不定元 q の冪 q^n に置いて 体 QQ(i)(q) の中で厳密に確かめる（任意の K_2 の値をまとめて見る）。M_col = 1..4。 引いた仮定 εV_2 = V_2ε も同じ形で確かめる。対照: P^- の ε を σ_1^z に替えた (1/2)(I - σ_1^z) は V_2 と可換でない。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: 無い。全ての比較を厳密に行う。
- exp(K_2 n) を不定元 q の冪に置くので、K_2 の値によらない。範囲外: M_col ≥ 5。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_minus_projector_commutes_with_V2
```

実行ログは `logs/` に保存する。
