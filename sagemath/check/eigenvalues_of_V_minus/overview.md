# SageMath Check: eigenvalues_of_V_minus

## 対象

**対象ラベル**: `eigenvalues_of_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_theorem_eigenvalues_of_V_minus`（V^{(−)}Q̂_ε = Q̂_εV^{(−)} = (Λ̂_ε)_C Q̂_ε、Λ̂_ε = (2 sinh 2K_2)^{M/2} exp(Σ_μ ε̂_μ(ε_μ − 1/2))）

## 証明の行との対応

`check_spectrum.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張の第一・第二の鎖の結論 | 全 ε で V^{(−)}Q̂_ε = Q̂_εV^{(−)} = Λ̂_εQ̂_ε（厳密な V^{(−)}・Q̂_ε・Λ̂_ε をボールへ移して照合） | **PASS** |
| 主張「固有値はどれもある Λ̂_ε に等しい」 | V^{(−)} の固有多項式が Π_ε(x − Λ̂_ε) に等しい（QQbar で厳密）。固有値の全体は重複度を込めて 2^{M_col} 個の Λ̂_ε | **PASS** |
| 対照（零モードの符号） | 零モードを |e(0)| にした値でも固有値の多重集合は変わらない（ε_M ↦ 1 − ε_M で入れ替わる）が、e(0) < 0 では V^{(−)}Q̂_ε = Λ̂^{abs}_εQ̂_ε が成り立たない ε がある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `eigenvalues_of_V_minus/_prelude.sage`（その中で `def_hat_Vprime/_prelude.sage` の `HatSetting` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3、2s_2 = 15/4）、Y = exp(2K_1) は
  (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点 K_1 = K_2^*）の 3 つ。e(0) の符号は exp(e(0)) = X/Y と 1 の大小で確かめる。
- **浮動小数点は使わない**（ボールを使う行は下に書いた）。V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作る。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ε・exp(ĝ(ε))・2cosh(ε̂_μ/2) は w_μ の平方根の冪として AA で厳密に書ける。
- Q̂_ε は def_hat_number_operator と同じ作り方で数体 K の上で厳密に作り、V^{(−)}Q̂_ε の照合だけはボールへ移して行う（F と K を一つの数体にまとめる代わり）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh eigenvalues_of_V_minus
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
