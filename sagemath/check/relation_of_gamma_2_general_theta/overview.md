# SageMath Check: relation_of_gamma_2_general_theta

## 対象

**対象ラベル**: `relation_of_gamma_2_general_theta`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_relation_of_gamma_2_general_theta`（一般の実数 θ について (1) γ_2(−θ) = −conj(γ_2(θ))、(2) γ_2(θ)γ_2(−θ) = (−|γ_2(θ)|^2)_ℂ。γ_2(θ) = 0_ℂ の場合も含む）
- 範囲: 準備の四つの段（cos θ + i sin θ = exp(iθ) の鎖、ī = −i と conj(exp(iθ)) = exp(−iθ) の鎖、γ_2(−θ) の表示の鎖、conj(γ_2(θ)) の 18 行の鎖）と (1)(2) の鎖のすべての行、主張そのもの
- 証明の鎖は (+) の側の `relation_of_gamma_2_theta_tilde` の準備・(1)・(2) の鎖と同じ式なので、一般の点の行の式は `sagemath/check/relation_of_gamma_2_theta_tilde/` と同じ形で書いた。違いは角度の見本と、γ_2(θ) = 0_ℂ の組を含めたことである。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備の第一: cos θ + i sin θ の鎖 22 行 | `check_generic_chains.sage` | exp(±iθ) を不定元にした QQ(i) 上の有理関数体で一行ずつ（対照: 分母の i だけを落とすと崩れる。(2_ℂ i)^{-1} ≠ 2_ℂ^{-1} i） | **PASS** | 厳密 |
| 同（具体値） | `check_values_and_claims.sage` | 円分体で cos(−θ) = cos θ・sin(−θ) = −sin θ・exp(i(−θ)) = exp(−iθ)・cos θ + i sin θ = exp(iθ)、Euler の式の cos・sin が Sage 組み込みの cos・sin と一致 | **PASS** | 厳密 |
| 準備の第一で `complex_numbers_form_a_field` の加法の逆元・単位元・積の単位元と `multiplicative_group_of_cc` の逆元を引く 5 行 | `check_unit_rows_cite_complex_numbers_form_a_field.sage` | 行に書いた形と代入で形の両辺を作り、前後の行が同じ文脈の穴にそれを入れたものと等しいことを `QQ[E, F, h]` で。形の左右と向きはレビューの目視。対照: 取り違えた形 4 個 | **PASS** | 厳密 |
| 準備の第二: ī = −i の鎖 11 行 | `check_generic_chains.sage` | ℂ を QQ の対で持ち、共役・積・包含・−1 倍を定義どおりに | **PASS** | 厳密 |
| ī の鎖で `set_and_algebra_notation` の x·1 = x・x + 0 = x を右辺から左辺へ引く 2 行 | `check_unit_rows_cite_set_and_algebra_notation.sage` | 対の第 2 成分の穴に形の両辺を入れて比べる。対照（(−1)·2 ≠ −1、0 + 1 ≠ 0） | **PASS** | 厳密 |
| 準備の第二: conj(exp(iθ)) = exp(−iθ) の鎖 8 行 | 両方 | cos θ・sin θ を QQ[c, s] の不定元にした対で 7 行、最終行は `exp_of_negative_i_real_as_cos_minus_i_sin` の右辺 (c, −s)。具体値で円分体の共役と対の共役の両方 | **PASS** | 厳密 |
| 準備の第三: γ_2(−θ) の表示の鎖 6 行 | 両方 | 一般の点では cos(−θ)・sin(−θ) を別の不定元にし、第 3・4 行がそれぞれ cos(−θ) = cos θ・sin(−θ) = −sin θ を法としてだけ一致すること（法なしでは一致しない対照つき）。具体値では第 1 行が定義を −θ で評価したもの | **PASS** | 厳密 |
| 準備の第四: conj(γ_2(θ)) の鎖 18 行 | 両方 | 一般の点では exp(±iθ) を不透明な対にし、第 6 行だけが conj(exp(iθ)) = exp(−iθ) を法として一致すること（対照つき）。具体値では各行を円分体の共役で | **PASS** | 厳密 |
| (1) の鎖 2 行 | 両方 | ℂ で −(−z) = z、具体値で γ_2(−θ) = −conj(γ_2(θ))。対照: γ_2(θ) ≠ 0_ℂ の組で γ_2(−θ) ≠ +conj(γ_2(θ)) | **PASS** | 厳密 |
| (2) の鎖 9 行 | 両方 | 一般の点 z = (x, y) で 8 段（−1 倍、結合律・可換律、`complex_conjugate_times_self`、包含と積、ℝ で (−1)a = −a）。具体値で各行と γ_2γ_2' = (−(x^2+y^2), 0) | **PASS** | 厳密 |
| 主張 (1)(2) を一般の θ で | `check_generic_chains.sage` | cos θ = c・sin θ = s・結合定数を不定元に置いた対で、(1) は多項式の恒等式、(2) は c^2 + s^2 = 1 を法として成り立つ。対照: 符号を取り違えると成り立たない | **PASS** | 厳密 |
| 主張が γ_2(θ) = 0_ℂ の場合も含むこと | `check_values_and_claims.sage` | 臨界点の θ = 0 の 2 組で γ_2(θ) = γ_2(−θ) = 0_ℂ、(1)(2) の両辺が 0_ℂ。γ_2(θ) = 0_ℂ はこの 2 組だけ | **PASS** | 厳密 |

## 計算の帰属と範囲

- 結合定数は `Y = exp(2K_1)`・`Z = exp(2K_2)` を QQ_{>1} の有理数に取る。`c_1, s_1, c_2, s_2, c_2^*, s_2^*` はすべて QQ の元になる。
  ℝ への脱出は `K_i = (1/2) log Y` などの選び方だけで、検算は実対数を計算しない。
- 一般の実数 θ の見本として、角度 θ = 2πp/N（p/N ∈ QQ）を円分体 Q(ζ_n)（n = lcm(4, N)）の中で `exp(iθ) = ζ_n^{pn/N}` として持ち、
  cos・sin は `euler_formula_cos_sin` の式で作る。Sage 組み込みの cos・sin との照合は QQbar で行う。浮動小数点・実数の球は使っていない。
- 範囲: 結合定数 (Y, Z) ∈ {(2,3), (3,2), (4,3), (101/100,7)}（(2,3)・(3,2) は臨界点 K_1 = K_2^*）と、
  p/N ∈ {0, 1/2, 1/4, 1/3, 2/5, 1/6, 3/8, 5/12, −3/10, 7/12} の 40 組。臨界点の θ = 0 の 2 組で γ_2(θ) = 0_C になり、それ以外の 38 組では γ_2(θ) ≠ 0_C である
  （|γ_2(θ)|^2 = (s_2^*)^2((c_1 cos θ − s_1 c_2)^2 + sin^2 θ) なので、γ_2(θ) = 0_C は臨界点の θ ≡ 0 に限る）。
- 一般の実数 θ については、cos θ・sin θ・exp(±iθ) を不定元に置いた一般の点の検算（`check_generic_chains.sage`）が範囲によらず確かめる。
- |γ_2| は AA の中の非負の平方根（`cc_abs_aa`）で取る。

## 確かめられない行と理由

- 準備の第一の鎖が引く `euler_formula_cos_sin` と `exp_of_negative_i_real_as_cos_minus_i_sin` は、全実数上の cos・sin（未整備）を前提にしている。検算は exp(±iθ) を不定元にした代数的な行と、θ ∈ 2πQ の具体の角度での値を確かめるにとどまる。
- exp そのもの（部分和の極限）は扱わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh relation_of_gamma_2_general_theta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
