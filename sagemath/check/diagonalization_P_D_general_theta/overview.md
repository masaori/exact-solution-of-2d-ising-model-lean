# SageMath Check: diagonalization_P_D_general_theta

## 対象

**対象ラベル**: `diagonalization_P_D_general_theta`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_diagonalization_P_D_general_theta`（一般の θ ∈ ℝ で γ_2(θ) ≠ 0 のとき
  det P_A(θ) = −|γ_2(θ)| / (2 M_col γ_2(−θ)) ≠ 0、A(θ) = P_A(θ) D_A(θ) P_A(θ)^{-1}）
- 範囲: 証明の Step 1〜4 の全ての鎖と前置き、statement の det の式

記号は証明のとおり a = γ_2(θ)、b = γ_2(−θ)、r = |a|、s = (√M_col)_ℂ、u = 2_ℂ s、d = u b、c = 1_ℂ/d、ρ = r_ℂ、ℓ = (ι(M_col))_ℂ、q = (2_ℂ ℓ) b。
半整数運動量版の検算 `048_claim_A_theta_tilde`（対象ラベル `diagonalization_check_P_D`）の check_06・check_07・check_08・
check_diagonalization_step2_column_chain を、角度を一般の θ に替えて写したものである。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| Step 1: M_col ≥ 2 ≥ 1、ι(M_col) ≥ 1 > 0、√M_col > 0、2_ℂ = (2,0) の第 1 成分、u, d ≠ 0 | `check_step1_step2_quotient_chains.sage` | M_col = 2..8 で ℤ・QQ・AA の比較、一般の点で u ≠ 0、d ≠ 0、c d = 1_ℂ | **PASS** | 厳密 |
| Step 1: a ≠ 0、b ≠ 0（`relation_of_gamma_2_nonzero_general_theta`） | `check_step3_det_chain.sage` | 実際の値で a ≠ 0 かつ b ≠ 0 | **PASS** | 厳密（体 L） |
| Step 1: c = 1_ℂ/d = 1_ℂ d^{-1} = d^{-1}（3 本の等号） | `check_step3_det_chain.sage` | `s, b, ρ` を不定元にした QQ(i) 上の有理関数体で隣り合う行の一致 | **PASS** | 厳密 |
| Step 2: 第 1 成分の鎖 c x = … = x/d（5 本）と第 2 成分の鎖 c b = … = 1_ℂ/u（13 本） | `check_step1_step2_quotient_chains.sage` | `s, b, x` を不定元にした QQ(i) 上の有理関数体で隣り合う行の一致。否定の対照 3 件（c b ≠ d^{-1}、(ub)^{-1} ≠ u^{-1}b、c b ≠ u） | **PASS** | 厳密 |
| Step 2: 前置き P_A = [v_+ v_-]、D_A は対角で (D_A)_11 = λ_+・(D_A)_22 = λ_-、`eigenvector_of_A_general_theta` の A v_± = λ_± v_± | `check_step2_column_chain.sage` | (a) a b = −s^2 を満たす一般の点、(b) 実際の値 | **PASS** | 厳密 |
| Step 2: 6 本の鎖 A P_A = A[v_+ v_-] = [Av_+ Av_-] = [λ_+v_+ λ_-v_-] = [(D_A)_11v_+ (D_A)_22v_-] = [v_+ v_-]D_A = P_A D_A | 同上 | (a)(b) で隣り合う行の一致。否定の対照: 列を入れ替えた [v_- v_+]D_A ≠ A[v_- v_+] | **PASS** | 厳密 |
| Step 3 (a) s s = ℓ（4 本） | `check_step3_det_chain.sage` | M_col = 2..8 で QQbar・AA の値で隣り合う行の一致。実際の値でも s s = ℓ | **PASS** | 厳密 |
| Step 3 (b) ℓ, 2_ℂ ℓ, q ∈ ℂ^× | 同上 | 一般の点と実際の値で 0 でないこと | **PASS** | 厳密 |
| Step 3 (c) 1_ℂ + 1_ℂ = 2_ℂ（4 本） | 同上 | QQ(i) で隣り合う行の一致 | **PASS** | 厳密 |
| Step 3 (d) d u = 2_ℂ q（12 本） | 同上 | 一般の点で隣り合う行の一致、実際の値で両端の一致。否定の対照 d u ≠ q | **PASS** | 厳密 |
| Step 3 det P_A(θ) の鎖（29 本） | 同上 | 一般の点で隣り合う行の一致（`def_complex_quotient`・`def_complex_difference`・`multiply_by_minus_one`・体の公理・逆元を 1 行に 1 つずつ）。否定の対照 2 件 | **PASS** | 厳密 |
| Step 3 の結び: r > 0（`relation_of_gamma_2_nonzero_general_theta` (4)）、−1_ℂ ≠ 0、det P_A(θ) ≠ 0 | 同上 | 実際の値で r > 0・r^2 = a conj(a)、a b = −r^2（`relation_of_gamma_2_general_theta` (2)）、det ≠ 0 | **PASS** | 厳密（体 L・AA） |
| statement の det の式 det P_A(θ) = −\|γ_2(θ)\| / (2 M_col γ_2(−θ)) | 同上 | 実際の値で `def_det_two_by_two` の成分の式が (−ρ)/q と statement の右辺に一致。否定の対照: 符号を反転した右辺とは異なる | **PASS** | 厳密（体 L） |
| Step 4 冒頭 h = (det P_A)^{-1} adj P_A、P_A h = h P_A = I、P_A^{-1} = h | `check_step4_chain.sage` | 一般の点（成分を不定元）と実際の値 | **PASS** | 厳密 |
| Step 4 の鎖 A = A I = A(P_A P_A^{-1}) = (A P_A) P_A^{-1} = (P_A D_A) P_A^{-1}（4 本） | 同上 | 一般の点で 1〜3 本目、実際の値で全 4 本と左結合の読み。否定の対照 2 種（P_A^{-1} D_A P_A ≠ A、A P_A ≠ D_A P_A） | **PASS** | 厳密 |

## 計算の帰属と範囲

- 一般の点は QQ(i) 上の有理関数体・多項式環（浮動小数点なし）。
- 実際の値は `gamma1_gt_1_general_theta` の検算の準備（`../gamma1_gt_1_general_theta/_prelude.sage`）と同じ 4 組の結合定数
  （Y = exp(2K_1)、Z = exp(2K_2) が有理数。臨界点 2 組を含む）× 13 個の角度 θ = 2πq（q ∈ {0, 1/2, 1/3, 1/4, 1/5, 1/6, 2/5, 3/8, 5/12, 1/7, −1/5, 5/4, 1}）から、
  仮定 γ_2(θ) ≠ 0 を満たす 48 組 × M_col = 2..4。外した 4 組が臨界点で θ ∈ 2πℤ の組とちょうど一致することを各ファイルで確かめる。
- a・b・γ_1 は円分体 F = Q(ζ_n)（n = lcm(4, q の分母)）の元として定義式から作る。b = γ_2(−θ) は定義式に exp(−iθ)、cos(−θ) = cos θ、sin(−θ) = −sin θ を入れて作る。
  r = √(a conj(a)) と √M_col は、F に x^2 = a conj(a)、続けて y^2 = M_col で添えた体 L（すでに平方なら添えない）の元として持ち（`_prelude.sage`）、
  **等号はすべて L の中で判定する**。r > 0・√M_col > 0 の判定だけは L の元を、F の既定の埋め込みと「添えた根 ↦ AA の非負の平方根」で QQbar へ移して行う。
- ℝ への脱出は、結合定数の取り方 K_1 = (1/2) log Y と、角度の cos・sin を Euler の式で表すことだけで、比べる値はすべて代数的数である。ボールは使わない。

## 確かめられない行と理由

- 体の公理・`multiplicative_group_of_cc` の逆元などの根拠そのものは扱わない。各行の当てはめの結果が一致することを確かめる。
- 一般の θ ∈ ℝ のうち、実際の値で確かめるのは 2π の有理数倍の角度だけである。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh diagonalization_P_D_general_theta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
