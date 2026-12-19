# ガンマ係数の負角の共役・積・正値性の検算

**対象ラベル**: `relation_of_gamma_2_theta_tilde`

本文の `relation_of_gamma_2_theta_tilde` で使う、負角の共役、ガンマ係数どうしの積、絶対値の正値性、負角での非零性を検算する。偏角と複素平方根の表示は本文の最終定理に使わないため、対応する検算を `sagemath/_old/relation_of_gamma_2_theta_tilde/` に置く。

| 検算 | 対応する段 |
|---|---|
| `check_generic_chains.sage` | Euler 表示、虚数単位の共役、ガンマ係数の負角と共役、積、非零性の等号を一般の点で一行ずつ照合する。 |
| `check_values_and_claims.sage` | 正の結合定数の具体例と格子幅 2〜8 の全添字で、本文の準備・主張・正値性の鎖を円分体と代数的実数で照合する。 |
| `check_unit_rows_cite_complex_numbers_form_a_field.sage` | Euler 表示の鎖が引く複素数体の単位元・逆元を、代入した式の両辺で照合する。 |
| `check_unit_rows_cite_set_and_algebra_notation.sage` | 虚数単位の共役の鎖で使う実数の加法単位元を、代入した成分の式で照合する。 |

計算は有理数・円分体・代数的実数で行い、浮動小数点による等号判定は使わない。実数の指数関数の極限や一般の三角関数の恒等式は、この検算の対象外である。

```bash
bash sagemath/tools/run-all-checks.sh relation_of_gamma_2_theta_tilde
```
