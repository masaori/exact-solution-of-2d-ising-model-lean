# SageMath Check: V1_restriction_to_odd_eigenspace

## 対象

**対象ラベル**: `V1_restriction_to_odd_eigenspace`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_V1_restriction_to_odd_eigenspace`（V_1 の F^{(-)} への制限）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備 V_1 = exp(G) と Step 1〜5 の全ての行、主張 V_1f = V_1^{(-)}f | `check_chain.sage` | M_col = 2..4、K_1 ∈ {1/4, 1/2, 1} で、証明の各段を確かめる。S := Σ Y_mZ_{m+1}、R := Y_MZ_1、c := i(K_1)_C（KG の元）、 G := c(S - εR)、G^(-) := cH_1^(-)。 準備: V_1 = exp(G)。V_1 を def_transfer_matrix の成分の式（exp(K_1 n) を Sage の実数のボール）で組み、exp(G) のボールと重なる。 Step 1: εR = Rε、ε(εR) = (εR)ε（2 等号）、εG = Gε、εG^(-) = G^(-)ε を KG で厳密に。 Step 2: A ∈ {R, G, G^(-)} と F^(-) を張る全ての f で ε(Af) = (εA)f = (Aε)f = A(εf) = A(-f) = -(Af) の 5 等号を厳密に。 Step 3: Gf = ⋯ = G^(-)f の 11 等号を、各行を本文の定め方の演算で組んで厳密に。 Step 4: k = 0..6 で end(G)^k(f) = end(G^(-))^k(f) を、def_end_iso の文言どおりに組んだ end の合成で厳密に。g := end(G)f の 3 等号も。 Step 5: V_1f = end(V_1)(f) = end(exp G)(f) = end(exp G^(-))(f) = end(V_1^(-))(f) = V_1^(-)f の 5 等号を、exp をボールにして 全成分の重なりで見る（同じ部分和の極限の一意性の行は、部分和 T_N = T_N^(-) を N ≤ 12 で厳密に見る）。 対照: f を εf = f の数ベクトルに替えると、Step 3 の第 5 行（ε(Rf) = -(Rf) を引く行）が崩れ、主張のボールも交わらない成分を持つ。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: exp の値（級数の極限）だけ。部分和に尾の上界 Σ_{p>N}‖S‖^p/p! を半径として足した 256 bit のボール（`exp_ball`）で囲み、V_2・V_1' の成分の exp(Kn) は Sage の 256 bit の実数のボールにする。重なりは等号の必要条件であって証明ではない。
- 範囲外: M_col ≥ 5、表に無い K_1。Step 4 の冪は k ≤ 6、Step 5 の部分和の一致は N ≤ 12 で見る。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh V1_restriction_to_odd_eigenspace
```

実行ログは `logs/` に保存する。
