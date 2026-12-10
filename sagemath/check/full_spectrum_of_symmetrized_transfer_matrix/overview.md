# SageMath Check: full_spectrum_of_symmetrized_transfer_matrix

## 対象

**対象ラベル**: `full_spectrum_of_symmetrized_transfer_matrix`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_theorem_full_spectrum_of_symmetrized_transfer_matrix`（W の全固有値とその重複度）

## 証明の行との対応

`check_spectrum.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (3)(4) と重複度（M_col = 2, 3） | W の固有多項式 = Π_(χ^(+)=1)(x − Λ̌) Π_(χ^(−)=1)(x − Λ̂)（厳密）、重み 1 の項がそれぞれ 2^(M−1) 個、臨界点を含む | **PASS** |
| (3)(4) と重複度（M_col = 4） | charpoly(W) = charpoly(W|_F^(+)) charpoly(W|_F^(−))（厳密）、各側の固有多項式と Λ̌・Λ̂ の積の係数のボールが重なる | **PASS** |
| (1)(2) | y が有理数の点、M_col = 2, 3 で、各固有値 λ について WΠ^(±)_λ = λΠ^(±)_λ、tr Π_λ = m_λ = dim ker(W − λI)。M_col = 2 では QQbar で Π_λ が ker(W − λI) を固定し rank Π_λ = m_λ | **PASS** |
| (5)(6) | 同じ点（M_col = 2, 3）で、各固有値 λ について Π^(+)_λΠ^(+)_λ = Π^(+)_λ・Π^(−)_λΠ^(−)_λ = Π^(−)_λ（各数体で厳密）、M_col = 2 では QQbar で Π_λΠ_λ = Π_λ。相異なる固有値の全体にわたる Σ m_λ = 2^M（M_col = 3 では固有値 6 個に重複があり、和が 8） | **PASS** |
| (3) の ⊇ | y が有理数の点（M_col = 2, 3）で、重み 1 の各 Q̌_ϵ・Q̂_ϵ について tr = 1、零でない列 q、Qq = q の成分の鎖と Wq = λq の鎖の各行（各数体で厳密） | **PASS** |
| (3) の ⊆ の場合分け | 固有値でない Λ̌_ϵ（χ^(+) = 0）では ker(W − λI) = {0} | **PASS** |
| 否定コントロール | (−) の側を η̂ = +1 で選ぶと固有多項式と違う（M_col = 4 ではボールが交わらない） | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作り、固有多項式を QQbar へ移して比べる。Λ̌_ϵ は (2 sinh 2K_2)^{M/2} Π (√w̌_μ)^{2ϵ_μ − 1}（w̌_μ = exp(γ(θ̃_μ)) は代数的数）、Λ̂_ϵ は Sel の AA の値。χ^(+) は explicit_values_of_sector_weights (1) の (−1)^{M−|ϵ|} で取る。W は実対称なので固有多項式の根の重複度は固有空間の次元に等しい。(−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。(+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。M_col = 2, 3 では浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。M_col = 4 の値の比較だけは RealBallField・ComplexBallField（512 ビット）の区間で行い、区間が重なることで判定する（否定コントロールは交わらないこと）。理由: M_col = 4 では Λ̌_ϵ・Λ̂_ϵ が入れ子の平方根を持つ次数の高い代数的数になり、AA・QQbar での等号判定の厳密化が実用の時間で終わらない（次数 8 の固有多項式の比較で 10 分を超えた）。W・ε などの行列そのものは M_col = 4 でも数体の上で厳密に持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh full_spectrum_of_symmetrized_transfer_matrix
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
