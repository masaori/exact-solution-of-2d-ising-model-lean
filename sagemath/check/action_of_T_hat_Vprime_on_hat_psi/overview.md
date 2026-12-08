# SageMath Check: action_of_T_hat_Vprime_on_hat_psi

## 対象

**対象ラベル**: `action_of_T_hat_Vprime_on_hat_psi`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_action_of_T_hat_Vprime_on_hat_psi`（μ ∈ 𝓜̂ で T_{(V̂')}(ψ̂†_μ) = exp(ε̂_μ) ψ̂†_μ、T_{(V̂')}(ψ̂_μ) = exp(−ε̂_μ) ψ̂_μ。ε̂_μ = γ(θ_μ)（μ ∈ 𝓜̂°）、e(0)（μ = M_col））

## 証明の行との対応

`check_action.sage` の (a)〜(f)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 冒頭の共役添字の性質（`def_hat_index_set` の共役添字の対合 μ̄̄ = μ と、それを両辺の添字に使った含意） | (a) M_col = 2〜8 の全組で μ̄̄ = μ、ν̄ = μ̄ ⇒ ν = μ、ν̄ = μ ⇒ ν = μ̄ | **PASS** | 厳密 |
| Step 1・Step 1'（`commutator_via_anticommutators`、`anticommutator_of_hat_psi`） | (b) QQbar の行列で [P_ν, ψ̂†_μ] = δ_{μ,ν}ψ̂†_ν、[P_ν, ψ̂_μ] = −(δ_{μ,ν̄}ψ̂_ν̄)（M_col = 2, 3 の全 μ, ν） | **PASS** | 厳密 |
| Step 2' の前の g_μ̄ = g_μ（`periodicity_of_hat_fermi` の第 4 式、零モードは μ̄ = μ） | (c) γ_1(θ_μ̄) = γ_1(θ_μ) を円分体で | **PASS** | 厳密 |
| 準備 5、Step 2、Step 2' | (d) [X̂, W] = Σ g_ν[P_ν, W]、[X̂, ψ̂†_μ] = g_μψ̂†_μ、[X̂, ψ̂_μ] = (−g_μ)ψ̂_μ | **PASS** | ボール |
| 準備 7、Step 5、Step 6 | (e) exp(cI) = exp(c)I、exp(X̂)W = W exp(X̂ + cI)、T(W) = exp(c)W | **PASS** | ボール |
| 結論と主張 | (f) 全 μ ∈ 𝓜̂ で T_{(V̂')}(ψ̂†_μ) = exp(ε̂_μ)ψ̂†_μ、T_{(V̂')}(ψ̂_μ) = exp(−ε̂_μ)ψ̂_μ | **PASS** | ボール |
| 対照 | e(0) < 0 で零モードの係数を \|e(0)\| にした V̂' では T(ψ̂†_M) が exp(e(0))ψ̂†_M と重ならない | **PASS** | ボール |

準備 1〜4・6・8 と Step 3・4 は、[X̂, W] = cW を満たす一般の W・c についての行列の恒等式で、(+) の側の
`action_of_T_check_Vprime_on_check_psi` の検算と同じ式である。ここでは (e) の Step 5・6 の両端で受け持つ。

## 計算の帰属と範囲

- 共通の準備は `../def_hat_Vprime/_prelude.sage`。M_col = 2, 3, 4。K_2 = log 2、Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。
- ψ̂ の係数は QQbar、Ẑ・Ŷ は円分体と数体 F = Q(ζ_{4M}, Y^{1/4}) の行列で厳密。
- **浮動小数点を使う所と理由**: ε̂_μ（arccosh と e(0) の実対数）と、V̂' = exp(X̂)・exp(−X̂)・exp(X̂ + cI)・exp(cI)（def_exp の級数の極限）だけ。
  ℝ への脱出を含むので、RealBallField・ComplexBallField（512 ビット）の区間で囲み、等号は区間が重なることで判定する。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh action_of_T_hat_Vprime_on_hat_psi
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
