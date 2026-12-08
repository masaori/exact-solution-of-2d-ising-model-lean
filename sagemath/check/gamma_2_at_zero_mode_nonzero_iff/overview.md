# SageMath Check: gamma_2_at_zero_mode_nonzero_iff

## 対象

**対象ラベル**: `gamma_2_at_zero_mode_nonzero_iff`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_2_at_zero_mode_nonzero_iff`（γ_2(θ_{M_col}) ≠ 0 ⟺ e(0) ≠ 0）
- 範囲: 準備（g^2 = 1 + r^2、g = cosh e(0)）、(⇐) の鎖 5 行と r = 0・γ_2 = 0 への段、(⇒) の各段と鎖 4 行・e(0) の場合分け、主張

## 証明の行との対応

記号は証明のとおり g = γ_1(θ_M)、r = |γ_2(θ_M)|。一般は `check_generic_chains.sage`、具体値は `check_values_and_claim.sage`。

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備: `g^2 = 1 + r^2`（`det_A_general_theta`）、`g = cosh e(0)`（`gamma_at_zero_mode`） | 具体値 | 10 組の結合定数 × M_col = 2..12 で、γ_1^2 + γ_2(θ_M)γ_2(−θ_M) = 1、γ_2(θ_M)γ_2(−θ_M) = −\|γ_2\|^2、g^2 = 1 + r^2、g = (ρ + 1/ρ)/2（ρ = exp e(0)）を円分体と QQ で | **PASS** | 厳密 |
| (⇐) の鎖 8 行（`det_A_general_theta`、`gamma_at_zero_mode`、仮定 e(0) = 0、a − 0 = a、`real_zero_times_is_zero`、`sinh_zero`、`cosh_sinh_basic_properties` (2)） | 一般 | 値を不定元 g, r, cosh e(0), cosh 0, sinh 0 に置き、関係を使う行は根拠の関係 1 本のイデアルを法として一致し法なしでは異なること、環の恒等式の行（a − 0 = a、0^2 = 0）は多項式として等しいこと。関係の中身（cosh^2 − sinh^2 = 1、cosh 0 = 1、sinh 0 = 0）は exp u = E の QQ(E) で | **PASS** | 厳密 |
| (⇐) の含意の鎖（両辺から 1 を引く、零因子が無い、`abs_basic_properties` (3)） | 一般・具体値 | 1 + r^2 − 1 = r^2、r^2 = 0 の根基が (r)。具体値で e(0) = 0 の組は g = 1、r^2 = 0、γ_2(θ_M) = 0 | **PASS** | 厳密 |
| (⇒) の含意の鎖 7 行（`abs_basic_properties` (3)、準備の g^2 = 1 + r^2、`real_zero_times_is_zero`、加法・乗法の単位元、`cosh_sinh_basic_properties` (4)） | 一般・具体値 | 0^2 = 0、1 + 0 = 1、1 = 1^2、g^2 − 1 = (g − 1)(g + 1)、g^2 = 1 の正の根は 1 だけ。具体値で γ_2(θ_M) = 0 の組は g = 1 | **PASS** | 厳密 |
| (⇒) の \|e(0)\| の鎖 4 行（`gamma_at_zero_mode`、`def_gamma_theta`、g = 1、`arccosh_properties` (4)） | 一般・具体値 | def_arccosh の w(1) = 1 + √0 = 1（exp arccosh 1 = 1）。具体値で exp\|e(0)\| = max(ρ, 1/ρ) = w(g) = 1 から ρ = 1 | **PASS** | 厳密（AA） |
| e(0) の符号の場合分けの鎖（e(0) ≥ 0 の 2 行、e(0) < 0 の 4 行。`def_real_absolute_value`、`real_double_negation`、`real_negation_of_zero_is_zero`） | 一般 | QQ の標本 5 個で e(0) = \|e(0)\|（e(0) ≥ 0）、e(0) = −(−e(0)) = −\|e(0)\|（e(0) < 0）、\|e(0)\| = 0 ⟺ e(0) = 0、−0 = 0 | **PASS** | 厳密 |
| 主張 | 一般・具体値 | 一般: 零モードの γ_2(θ_M) = i s_2^*(c_1 − s_1c_2) で、c_1 − s_1c_2 = −(Y(Z−1) − (Z+1))(Y(Z−1) + (Z+1))/(4YZ)、Y(Z−1) − (Z+1) = (Z−1)(Y − X)、s_2^* = 2Z/(Z^2 − 1)（QQ(Y, Z)）。具体値: 全 110 組で γ_2(θ_M) ≠ 0 と e(0) ≠ 0 の真偽が一致 | **PASS** | 厳密 |
| 対照 | 具体値 | 零モードでない μ ∈ M̂° では e(0) = 0 の組でも γ_2(θ_μ) ≠ 0（同値は零モードに固有） | **PASS** | 厳密 |

## 計算の帰属と範囲

- 一般の点は QQ 上の多項式環・有理関数体 QQ(E)・QQ(Y, Z)。浮動小数点なし。
- 具体値の結合定数は `../gamma_2_theta_integer_momentum_nonzero/_prelude.sage` の `ZERO_MODE_COUPLINGS`（e(0) = 0・> 0・< 0 を含む 10 組）、M_col = 2..12。
  γ_2 は円分体 Q(ζ_{4M})、g は QQ、arccosh の w は AA。
- ℝ への脱出は結合定数を exp の値（QQ）で選ぶことだけ。e(0) の符号・零は exp e(0) = X/Y と 1 の比較で判定する（exp の単射性・単調性に頼る）。

## 確かめられない行と理由

- `abs_basic_properties` (3)（|z| = 0 ⟺ z = 0）・`cosh_sinh_basic_properties` (4) の一般の証明はそれぞれの検算が受け持ち、ここでは当てはめを確かめる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_2_at_zero_mode_nonzero_iff
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
