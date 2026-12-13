**対象ラベル**: `open_chain_bond_map_is_bijective`

# SageMath Check: open_chain_bond_map_is_bijective

## 対象

- ファイル: `structured-latex/content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`
- ブロック: `closing_005_claim_open_chain_bond_map_is_bijective`（Φ(s) := (s(1); t_1(s),…,t_{M_col−1}(s))、t_m(s) := s(m)s(m+1) が 𝔐 から {−1,1} × {−1,1}^{M_col−1} への全単射）
- 範囲: 証明の全ての段と主張。

## 組み方

共通の準備は `sagemath/_shared/open_chain_spin_sums.sage`（`configs`・`Phi`・`Phi_inv`・`codomain`）。全て ZZ の厳密計算で、M_col = 2..10 の全ての元を列挙する。

## 証明の段との対応

| 証明の段 | 確かめ方 |
|---|---|
| s(m)s(m) = 1 なので s(m+1) = s(m)τ_m は τ_m = s(m)s(m+1) と同値 | s(m)、s(m+1)、τ_m ∈ {−1,1} の全ての組 |
| (u; τ) から s(1) := u、s(m+1) := s(m)τ_m で s(2),…,s(M_col) が一意に定まる | 全ての (u; τ) について、漸化式を満たす 𝔐 の元が復元した s ただ一つであること |
| この s は Φ(s) として元の組を与える | 全ての (u; τ) で Φ(Φ_inv(u; τ)) = (u; τ) |
| よって Φ は全単射 | 全ての s で Φ_inv(Φ(s)) = s、像が単射かつ全射 |
| 両側の集合はともに 2^{M_col} 個の元をもつ | 列挙した個数 |

否定コントロール: 端のスピン s(1) を落とした写像 s ↦ (t_1(s),…,t_{M_col−1}(s)) は、全ての像に 2 つの元（s と −s）が重なり単射でない（M_col = 2..10 の 9 件）。

検算は M_col = 2..10 に限る。証明は M_col ∈ ℤ_{≥2} の全てについてのものである。

## 結果

| ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| `check_bijection.sage` | 証明の全ての段と主張、否定コントロール | 実行済み | PASS（14345 件、否定コントロール 9 件） |

## 実行方法

```sh
PATH=$HOME/micromamba/envs/sage/bin:$PATH bash sagemath/tools/run-all-checks.sh open_chain_bond_map_is_bijective
```
