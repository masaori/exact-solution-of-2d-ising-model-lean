# SageMath Check: relation_of_gamma_2_nonzero_general_theta

## 対象

**対象ラベル**: `relation_of_gamma_2_nonzero_general_theta`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_relation_of_gamma_2_nonzero_general_theta`（γ_2(θ) ≠ 0_ℂ のもとで −|γ_2(θ)|^2 < 0、(3) arg(γ_2(θ)γ_2(−θ)) = π、(4) √(−γ_2γ_2') = |γ_2| > 0、(5) √(γ_2γ_2') = i|γ_2|、γ_2(−θ) ≠ 0_ℂ）
- 範囲: 準備（(1) から conj(γ_2(θ)) = −γ_2(−θ)）、不等式の段落と二つの不等式の鎖、γ_2(−θ) ≠ 0_ℂ の背理の鎖、(3)(4)(5) の鎖のすべての行、主張そのもの
- 2026-12-13: この項目は参照用ノートへ移した（(3) arg(γ_2(θ)γ_2(−θ)) = π と、その鎖。ノート `note_minus_sector_relation_of_gamma_2_nonzero_general_theta_unused_item_arg_pi`）。
- (3)〜(5) の鎖は (+) の側の `relation_of_gamma_2_theta_tilde` と同じ式なので、具体値の行は `sagemath/check/relation_of_gamma_2_theta_tilde/` と同じ形で書いた。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備: (1) の符号を反転して conj(γ_2(θ)) = −γ_2(−θ) | 両方 | 一般の点で、(1) を法として −γ_2(−θ) = −(−conj γ_2(θ)) = conj γ_2(θ)（(1) なしでは従わない対照つき）。具体値でも | **PASS** | 厳密 |
| 不等式の段落（|γ| ≠ 0、|γ| > 0）と 0 < |γ|^2 の鎖 3 行・−|γ|^2 < 0 の鎖 2 行 | `check_values_and_claims.sage` | AA で一行ずつ（0 = 0·|γ|、0·|γ| < |γ||γ|、|γ||γ| = |γ|^2、−|γ|^2 < −0、−0 = 0。否定の対照つき） | **PASS** | 厳密 |
| γ_2(−θ) ≠ 0_ℂ の背理の鎖 10 行 | 両方 | 一般の点で第 1〜5 行は二重の共役、第 6 行は準備の関係を法として（対照つき）、第 7 行は仮定 γ_2(−θ) = 0_ℂ を法として、第 8〜10 行は −1 倍・`complex_times_zero_is_zero`・共役。二つの関係から γ_2(θ) = 0_ℂ が従うことも。具体値で γ_2(−θ) ≠ 0_ℂ | **PASS** | 厳密 |
| (3) φ_polar((−r)_ℂ) の鎖 12 行と主張の鎖 8 行 | `check_values_and_claims.sage` | r = |γ_2|^2 ∈ AA で根号の中身と arctan の引数を一行ずつ、`phi_polar_equals` で φ_polar((−r,0)) = [(r,π)]、s_{[0,2π)}([π]) = π と角度の行（否定の対照つき） | **PASS** | 厳密 |
| (4) −γγ' = r_ℂ の鎖 5 行、φ_polar(r_ℂ) の鎖 8 行、主張の鎖 12 行 | 両方 | 各行の対を AA で作って隣どうし一致。第 2 行の値が def_sqrt_cc を定義どおりに計算した値（`sqrt_cc_by_definition`）と一致。対照: Sage の QQbar の平方根 | **PASS** | 厳密 |
| (5) 主張の鎖 16 行 | 両方 | 同上。(|γ|·0, |γ|·1) から (0,1)(|γ|,0) までの 6 行は一般の点でも | **PASS** | 厳密 |
| (3)(4)(5) で `set_and_algebra_notation` の単位元を引く 6 行 | `check_unit_rows_cite_set_and_algebra_notation.sage` | 形の両辺を文脈の穴に入れて比べる | **PASS** | 厳密 |
| (5) が引く cos(π/2) = 0・sin(π/2) = 1、角度 0・π の整数が 0 | `check_values_and_claims.sage` | 引く主張の値だけ（鎖の検算はそれぞれのラベルのディレクトリ） | **PASS** | 厳密 |
| 仮定 γ_2(θ) ≠ 0_ℂ が要ること（対照） | `check_values_and_claims.sage` | 臨界点の θ = 0 の 2 組では γ_2(θ) = γ_2(−θ) = 0_ℂ で、−|γ_2|^2 < 0 が成り立たない | **PASS** | 厳密 |

## 計算の帰属と範囲

- 結合定数は `Y = exp(2K_1)`・`Z = exp(2K_2)` を QQ_{>1} の有理数に取る。`c_1, s_1, c_2, s_2, c_2^*, s_2^*` はすべて QQ の元になる。
  ℝ への脱出は `K_i = (1/2) log Y` などの選び方だけで、検算は実対数を計算しない。
- 一般の実数 θ の見本として、角度 θ = 2πp/N（p/N ∈ QQ）を円分体 Q(ζ_n)（n = lcm(4, N)）の中で `exp(iθ) = ζ_n^{pn/N}` として持ち、
  cos・sin は `euler_formula_cos_sin` の式で作る。Sage 組み込みの cos・sin との照合は QQbar で行う。浮動小数点・実数の球は使っていない。
- 範囲: 結合定数 (Y, Z) ∈ {(2,3), (3,2), (4,3), (101/100,7)}（(2,3)・(3,2) は臨界点 K_1 = K_2^*）と、
  p/N ∈ {0, 1/2, 1/4, 1/3, 2/5, 1/6, 3/8, 5/12, −3/10, 7/12} の 40 組。臨界点の θ = 0 の 2 組で γ_2(θ) = 0_C になり、それ以外の 38 組では γ_2(θ) ≠ 0_C である
  （|γ_2(θ)|^2 = (s_2^*)^2((c_1 cos θ − s_1 c_2)^2 + sin^2 θ) なので、γ_2(θ) = 0_C は臨界点の θ ≡ 0 に限る）。
- 一般の実数 θ については、cos θ・sin θ・exp(±iθ) を不定元に置いた一般の点の検算（`check_generic_chains.sage`）が範囲によらず確かめる。
- 主張の検算は γ_2(θ) ≠ 0_ℂ の 38 組で行い、残る 2 組は対照に使う。偏角・平方根は AA × AA の対と角度 a + bπ（a, b ∈ QQ。`_shared/polar_trigonometry_exact.sage`）で計算する。
  0 < π の確認だけ記号計算と RealBallField(256) を使う（(+) の側の検算と同じ。鎖の検算は `sagemath/check/pi_is_positive/`）。

## 確かめられない行と理由

- (5) が引く `sine_of_half_pi_is_one` の arcsin(1) = π/2 は `arcsin_of_one_is_half_pi` に依る。検算は値の一致を見るだけである。
- φ_polar の arctan の値は作らず、`phi_polar_equals` が sin で判定する。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh relation_of_gamma_2_nonzero_general_theta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
