# SageMath Check: gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy

## 対象

**対象ラベル**: `gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`（μ ∈ M̂° で γ(θ_μ) > |e(0)| ≥ e(0)）

## 証明の行との対応

`check_exceeds.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 準備 | s_1s_2^* > 0、γ_1(0) ≥ 1、γ_1(θ_μ) ≥ 1 | **PASS** |
| Step 1 | cos θ_μ < 1（Sage の cos とも照合）、μ/M_col ∉ ℤ | **PASS** |
| Step 2 の鎖 | cosh\|e(0)\| = cosh γ(0) = γ_1(0) = c_1c_2^* − s_1s_2^*·1 < γ_1(θ_μ) = cosh γ(θ_μ) | **PASS** |
| Step 3 | exp(γ(θ_μ)) > exp(\|e(0)\|) ≥ exp(e(0)) | **PASS** |
| 否定コントロール | 零モード θ = 2π では γ = \|e(0)\| で、狭義の不等号は外れる | **PASS** |

## 計算の帰属と範囲

- 準備は `sagemath/check/gamma_2_theta_integer_momentum_nonzero/_prelude.sage`（結合定数・円分体の角・def_arccosh の w）。
- 範囲: e(0) > 0・< 0・= 0 の結合定数（`ZERO_MODE_COUPLINGS` の 10 組）と M_col = 2..8、μ = 1..M_col − 1。
- **浮動小数点は使わない。** γ(θ) と |e(0)| は実対数なので、exp(γ(θ)) = γ_1 + √(γ_1² − 1) と exp(|e(0)|) = max(X/Y, Y/X) を AA で持ち、exp の狭義単調性で不等号を比べる。cosh t は (e^t + e^{−t})/2。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
