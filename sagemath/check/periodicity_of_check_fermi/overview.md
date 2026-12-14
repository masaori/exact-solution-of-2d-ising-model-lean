# SageMath Check: periodicity_of_check_fermi

## 対象

**対象ラベル**: `periodicity_of_check_fermi`

本文の `periodicity_of_check_fermi` の (1) γ₁・γ₂ の 2π 周期性、(2) 共役添字 M_col+1−μ の γ₁・γ₂・γ の関係、および証明の準備を確かめる。本文から参照用ノートへ移した添字の M_col 周期性の検算は `sagemath/_old/periodicity_of_check_fermi_index_periodicity/` に保存した。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 |
|---|---|---|
| 準備の (-k)_ℝ = -k_ℝ | `check_angle_chains.sage` | 整数の像の 7 等号を k = −30,…,30 で一行ずつ比較 |
| (1) γ₁・γ₂ の周期性 | `check_generic_chains.sage`・`check_values_and_claims.sage` | 各行を一般の点の多項式イデアルと円分体の具体値で比較 |
| (2) θ̃_ν・−θ̃_ν の鎖 | `check_angle_chains.sage` | 有理関数体と M_col = 2,…,8 の全 μ ∈ M̌ で各行を比較 |
| (2) γ₂(±θ̃_ν)・γ₁(θ̃_ν)・γ(θ̃_ν) の鎖 | `check_generic_chains.sage`・`check_values_and_claims.sage` | 円分体で γ₁・γ₂ の各行を比較し、γ₁ が arccosh の定義域に属することを確認 |
| cos・sin の周期性 | `check_values_and_claims.sage` | θ̃_m の有理数倍の角度で円分体と SageMath の記号の値を照合 |

角度・γ₁・γ₂ の値は厳密値で比較する。γ = arccosh(γ₁) の値自体は計算せず、γ₁ の一致と定義域を確かめる。全実数上の三角関数の式は `real_cos_sin_and_pi_used_without_proof` の主張として本文が使う。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh periodicity_of_check_fermi
```
