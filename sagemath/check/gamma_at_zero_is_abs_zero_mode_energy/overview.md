# SageMath Check: gamma_at_zero_is_abs_zero_mode_energy

## 対象

**対象ラベル**: `gamma_at_zero_is_abs_zero_mode_energy`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_at_zero_is_abs_zero_mode_energy`（γ_1(0) = cosh e(0)、γ(0) = |e(0)|。e(0) = 2(K_2^* − K_1)）
- 範囲: 第一の等式の鎖 9 行、`cosh t = cosh e(0)` の場合分け（e(0) < 0 の鎖 2 行）、含意の鎖 3 行、主張

## 証明の行との対応

記号: X = exp(2K_2^*)、Y = exp(2K_1)、r = exp e(0) = X/Y、t = |e(0)|（exp t = max(r, 1/r)）、w = γ_1(0) + √(γ_1(0)^2 − 1)（exp γ(0) = w）。
一般は `check_first_equality_generic.sage`、具体値は `check_values_and_claim.sage`。

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 第 1〜3 行（定義、`cosine_zero`、1 は積の単位元） | 一般・具体値 | QQ[c1, s1, c2s, s2s, co0] で、cos 0 = 1 の行は関係 co0 − 1 を法として一致し法なしでは異なる。具体値で cos 0 を円分体の Euler の式から作り QQ で一致 | **PASS** | 厳密 |
| 第 4 行（`def_indexed_hyperbolic_abbreviations`） | 一般・具体値 | y = exp K_1、x = exp K_2^* の QQ(y, x) で、略記に def_cosh_sinh の値を代入したものと一致 | **PASS** | 厳密 |
| 第 5 行（`cosh_addition_formula` の複号 − を右辺から左辺へ） | 一般・具体値 | QQ(y, x) の等式。対照: 複号 + の cosh(2K_1 + 2K_2^*) とは一致しない | **PASS** | 厳密 |
| 第 6 行（`cosh_is_even`）、第 7 行（−(a − b) = b − a）、第 8 行（分配律）、第 9 行（`def_zero_mode_energy`） | 一般・具体値 | cosh の引数を QQ[k1, k2s] の一次式として持ち、引数の書き換えは一次式の等式、値は exp L = y^a x^b から作った cosh の等式として | **PASS** | 厳密 |
| 第二の等式の場合分け: `e(0) ≥ 0` の鎖 1 行（`def_real_absolute_value` の t = e(0)）、`e(0) < 0` の鎖 2 行（`def_real_absolute_value`、`cosh_is_even`） | 一般・具体値 | cosh(−e(0)) = cosh e(0)（QQ(y, x) と QQ）。具体値は e(0) = 0・> 0・< 0 の三通りを含む 10 組 | **PASS** | 厳密 |
| 含意 第 1 行 `t ≥ 0 ∧ cosh t = γ_1(0)` と前提 `γ_1(0) ≥ 1`（`gamma1_lower_bound_all_theta`） | 具体値 | exp t ≥ 1、(exp t + 1/exp t)/2 = γ_1(0)、γ_1(0) ≥ 1（QQ） | **PASS** | 厳密 |
| 含意 第 2 行（`arccosh_properties` (3)）、第 3 行（`def_gamma_theta`）、第 4 行（t := \|e(0)\|） | 一般・具体値 | 一般: g = (r + 1/r)/2 なら g^2 − 1 = ((r − 1/r)/2)^2 で w = max(r, 1/r)。具体値: AA で w = exp t。主張 γ(0) = \|e(0)\| をボールでも照合 | **PASS** | 厳密（AA）とボール |
| 対照 | 具体値 | e(0) < 0 の組では cosh e(0) = γ_1(0) でも exp e(0) = r ≠ w（t ≥ 0 の条件、すなわち絶対値が要る） | **PASS** | 厳密 |

## 計算の帰属と範囲

- 一般の点は QQ 上の多項式環・有理関数体 QQ(y, x)・QQ(r) で、浮動小数点なし。実数の K_1・K_2^*・e(0) は exp の値（y, x, r）で持ち、
  cosh・sinh は def_cosh_sinh の (exp u ± exp(−u))/2 で値にする。
- 具体値の結合定数は `../gamma_2_theta_integer_momentum_nonzero/_prelude.sage` の `ZERO_MODE_COUPLINGS`（(Y, Z) を QQ_{>1} に取る。
  e(0) = 0 の組は Z を選んで Y := (Z + 1)/(Z − 1) = exp(2K_2^*) と置き、K_1 = K_2^* を厳密に作る）。γ_1(0)・exp e(0)・exp t は QQ、w は AA の元。
- **ℝ への脱出**: e(0)・t・γ(0) の値そのもの（実対数）は `RealBallField(200)` のボールで囲んで照合するだけに使う。厳密な根拠は AA での w = exp t の一致（exp が単射であること）。
  e(0) の符号は exp e(0) = r と 1 の比較で判定する（exp の単調性に頼る）。組み込みの cosh(log r) との照合は Maxima の記号の簡約に頼る。

## 確かめられない行と理由

- 実数の exp・log そのもの（部分和の極限）は扱わない。`cosh_addition_formula`・`cosh_is_even` は、exp の値を不定元にした等式として確かめる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_at_zero_is_abs_zero_mode_energy
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
