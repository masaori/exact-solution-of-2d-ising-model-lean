# 2 次元 Ising 模型の厳密解の、先行する Lean の形式化

2026-12-26 に、公開されているソースを読んで確かめた。どちらもビルドはしていない。
「無い」と書いたものは、ソースを語で探して見つからなかったという意味で、存在しないことの証明ではない。

## Hart の onsager-ising-lean

- 出典: Terminal-Bench-Science の課題 `tasks/mathematical-sciences/formal-mathematics/onsager-ising-lean`
  （<https://github.com/harbor-framework/terminal-bench-science>、コミット `fc419feb6495613b40b4b8c7049ab93ca58087e0`）。
  作者は Allen Hart（University of Warwick）。Harbor Hub の公開は 2026-08-23。
- 主張: 自由境界の (N+1)×(N+1) の正方格子、等方的な結合。全ての実数 β で、1サイトあたりの log Z が
  log 2 + 1/(8π²)∬log(cosh²2β − sinh 2β(cos θ₁ + cos θ₂)) に収束する。
- 方法: 転送行列、Majorana 演算子、Kaufman の因子、正の側だけの Bogoliubov 変換、上下からの評価。約2万行。
  付属の文書は、有限の格子の二つのセクターの厳密な式を使わないと書いている。

## ATLAS の IsingModel

- 出典: <https://github.com/facebookresearch/atlas-lean>、コミット `59c15124e53acaaffcf98f9888fad4b827fa182e`（2026-12-17）の
  `library/PhyslibExt/CondensedMatter/IsingModel`。いまのリポジトリに入ったのは 2026-10-30（コミット `d1f44059`）。
  作った仕組みの論文は arXiv:2605.29955（読んだのは要旨だけ）。
- 主張: `main_free_energy`（L×L のトーラス、等方的な結合、β ≥ 0、二重積分の形）、`tendsto_finiteIsingFreeEnergySeq`
  （全ての実数 β で、極限は |β| での Onsager の式）、`main_critical_beta_unique`
  （sinh 2β = 1 の正の解は一つ）、`ising_2d_phase_transition`（全ての実数 β で極限が在り、β_c で実解析的でない。2026-12-11 に入った）。
- 有限の格子: L > 2 の全ての L×L のトーラスで、高温展開（`main_high_temperature_expansion`）と、偶部分グラフの和が
  四つの符号つきの和で書けること（`TorusSpinSectors.lean` の `ons_two_mul_X_eq_spin_sum`）、それぞれの2乗が運動量にわたる
  明示的な積であること（`SpinKacWardResidue.lean` の `ons_spinKacWardIdentities`）を証明している。
  我々の4項の式の等方的な場合に、平方根の符号を除いて当たる。符号を決める主張、転送行列の固有値、重複度は見つからなかった。
- 特異性の評価: `CriticalNonAnalytic.lean` は、β_c での対称な2階差分を、小さい t > 0 で
  t²((log π − ½log 2 − log t)/(8π²) − 36) で下から抑える。対数で発散する下からの評価である。
- 方法: 組合せ的な証明（Kac–Ward、Sherman、Burgoyne）。Onsager のフォルダは約3.8万行。
- ほかに、Kramers–Wannier 双対、Peierls の議論、Lee–Yang の定理なども在る。

## 我々の主定理との差

| | 我々 | Hart | ATLAS |
| --- | --- | --- | --- |
| 結合定数 | K₁, K₂ > 0（異方的） | 等方的、全ての実数 | 等方的、全ての実数 |
| 極限 | N → ∞ の後に M → ∞ | 正方格子の一つの極限 | 正方格子の一つの極限 |
| 臨界点の特異性 | F'' と (8/π)log(1/\|K−K_c\|) の差が 49 以下 | 無い | β_c で実解析的でない（2階差分の、対数で発散する下からの評価） |
| 有限の格子 | 全固有値・重複度・固有射影・4項の式 | 無い | Z を、2乗が明示的な積になる四つの和で書く。固有値・重複度・符号は見つからなかった |

- **我々に無いもの:** 正方格子の一つの極限（二つの評価 c(M)^N ≤ Z ≤ 2^M c(M)^N と Λ_M ≤ c(M) ≤ 2Λ_M から紙の上では従うが、
  Lean の主張に入れていない）、負の結合、極限の関数の非解析性、二重積分の形との等式。
- **方法が近いのは Hart である。** 転送行列と正の側の対角化という筋は、我々の自由エネルギーの証明と同じである。

ほかの証明支援系（Isabelle、Rocq、HOL）での形式化は、Web 検索では見つからなかった。各ライブラリの中は探していない。
