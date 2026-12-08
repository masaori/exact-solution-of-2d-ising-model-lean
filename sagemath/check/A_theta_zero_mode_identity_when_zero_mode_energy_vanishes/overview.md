# SageMath Check: A_theta_zero_mode_identity_when_zero_mode_energy_vanishes

## 対象

**対象ラベル**: `A_theta_zero_mode_identity_when_zero_mode_energy_vanishes`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_A_theta_zero_mode_identity_when_zero_mode_energy_vanishes`（e(0) = 0 なら A(θ_{M_col}) = I_2、γ(θ_{M_col}) = 0）
- 範囲: 準備（γ_2(θ) = 0、γ(θ) = 0）、γ_2(−θ) の鎖 4 行、γ_1(θ) の鎖 3 行と cosh 0 = 1 の注、A(θ) の鎖 3 行、主張

## 証明の行との対応

一般は `check_chains_and_claim.sage` の (a)、具体値は (b)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 準備の γ_2(θ) = 0 の含意（`gamma_2_at_zero_mode_nonzero_iff` の対偶）と γ(θ) の鎖 3 行（`gamma_at_zero_mode`、仮定 e(0) = 0、`def_real_absolute_value`） | (a) \|0\| = 0。(b) e(0) = 0 の 4 組 × M_col = 2..12 で、円分体の γ_2(θ_M) = 0、exp γ(θ_M) = w(γ_1(θ_M)) = 1 = exp\|e(0)\|（AA） | **PASS** | 厳密 |
| 準備の (cosh 0)^2 の鎖 6 行（a = (a − b) + b、`cosh_sinh_basic_properties` (2)、`sinh_zero`、`real_zero_times_is_zero`、加法・乗法の単位元）と含意 cosh 0 = 1（`cosh_sinh_basic_properties` (1)・(4)） | (a) 不定元 cosh 0, sinh 0 の多項式で、関係を使う行はその関係のイデアルで一致し法なしでは異なり、恒等式の行は多項式として等しい。x^2 = 1 の正の根は 1 だけ。cosh 0 = (1 + 1)/2 = 1 > 0、sinh 0 = 0 | **PASS** | 厳密 |
| γ_2(−θ) の鎖 5 行（`relation_of_gamma_2_general_theta` (1)、γ_2(θ) = 0、`complex_conjugate_of_real_inclusion`、`multiply_by_minus_one`、`complex_times_zero_is_zero`） | (a) 値を QQ(i) 上の不定元に置き、各行の根拠の関係のイデアルを法として一致し法なしでは異なる。(b) 円分体の複素共役で各行の値が一致 | **PASS** | 厳密 |
| γ_1(θ) の鎖 3 行（`def_gamma_theta`、γ(θ) = 0、準備の cosh 0 = 1） | (a) 同じく関係のイデアルで。(b) cosh γ を exp γ = w から (w + 1/w)/2 で作り AA で一致 | **PASS** | 厳密 |
| A(θ) の鎖 6 行（`def_gamma1_gamma2_of_theta` の表示、γ_1(θ) = 1、γ_2(θ) = 0、γ_2(−θ) = 0、−0_ℂ = 0_ℂ、`inclusion_rr_to_cc` の略記） | (a) 代入の行はその行の値の関係だけで成分ごとに一致し法なしでは異なり、残りの行は関係なしで一致。(b) def_A_theta の四成分をそのまま書いた行列と表示 [[γ_1, γ_2], [−γ_2(−θ), γ_1]] が一致し、I_2 に等しい | **PASS** | 厳密 |
| 主張 | (b) さらに `_shared/defs.sage` の記号式の A_theta(2π)（K_1 = (1/2)log Y などを代入）を QQbar へ移すと I_2 | **PASS** | 厳密 |
| 対照 | e(0) ≠ 0 の (Y,Z) = (4,3), (3/2,3) では A(θ_M) ≠ I_2 | **PASS** | 厳密 |

## 計算の帰属と範囲

- 一般の点は QQ(i) 上の多項式環。浮動小数点なし。
- 具体値は e(0) = 0（K_1 = K_2^*）の結合定数 (Y, Z) = (2,3), (3,2), (3/2,5), (8,9/7)。いずれも Y = (Z + 1)/(Z − 1) = exp(2K_2^*) で、QQ の中で厳密に K_1 = K_2^*。
  角度は円分体 Q(ζ_{4M})、arccosh の w は AA。記号式 A_theta(2π) の照合だけは Maxima の `exponentialize` と `simplify_full` に頼る。
- ℝ への脱出は結合定数を exp の値で選ぶことだけ。γ の値そのもの（実対数）は計算しない（exp γ = w = 1 で扱う）。

## 確かめられない行と理由

- 全実数上の cos（cos 2π = 1）は本文が前提とするもので、検算は円分体の exp(2πi) = 1 から作った値を使う。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh A_theta_zero_mode_identity_when_zero_mode_energy_vanishes
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
