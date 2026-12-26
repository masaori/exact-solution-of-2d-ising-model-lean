# 2 次元 Ising 模型の厳密解の、先行する Lean の形式化

2026-12-26 に、公開されているソースを読んで確かめた。どれもビルドはしていない。
「無い」と書いたものは、ソースを語で探して見つからなかったという意味で、存在しないことの証明ではない。

## Hart の onsager-ising-lean

- 出典: Terminal-Bench-Science の課題 `tasks/mathematical-sciences/formal-mathematics/onsager-ising-lean`
  （<https://github.com/harbor-framework/terminal-bench-science>、コミット `fc419feb6495613b40b4b8c7049ab93ca58087e0`）。
  作者は Allen Hart（University of Warwick）。Harbor Hub の公開は 2026-08-23。
- 主張: 自由境界の (N+1)×(N+1) の正方格子、等方的な結合。全ての実数 β で、1サイトあたりの log Z が
  log 2 + 1/(8π²)∬log(cosh²2β − sinh 2β(cos θ₁ + cos θ₂)) に収束する。
- 公表するときの条件: ベンチマークの README の「Writing about Terminal-Bench-Science」（2026-12-26 に読んだ）は、個々の課題に触れる論文と
  ウェブページに、解法・解答・検査の中身を書かないこと、canary の文字列を入れること、公開の前にプロジェクトの責任者へ連絡することを求めている。
  従わない文書には、訂正か撤回を求めると書いている。このため、課題の主張だけを書き、解答の方法と行数は書かない。

## lean-eval の問題 `ising_2d_phase_transition`

- 出典: Lean のベンチマーク lean-eval（<https://lean-lang.org/eval/problems/ising_2d_phase_transition/>、作者は Kim Morrison）と、
  その順位データ（<https://lean-lang.org/eval/site-data/leaderboard.json>、2026-12-26 07:26 UTC の生成）。2026-12-26 に読んだ。
- 主張: L×L の格子の1サイトあたりの自由エネルギーの極限が、全ての実数 β で存在し、ある β_c > 0 で実解析的でない。
  Onsager の公式は、問題の文に入っていない。独立な結合、転送行列、特異性の形も入っていない。
- 受理された解答: 5件。Aristotle（2026-07-18）、Seed Prover（07-23）、Humanifa + GPT 5.6 sol（08-04）、
  Axiom Prover（08-29）、Tau（09-05）。順位データでは、どれも解答を公開していない。Seed Prover の提出元のリポジトリは
  開けなかった（404）。証明の中で Onsager の公式を示しているかは分からない。
- ATLAS の `ising_2d_phase_transition` は、この問題の文を取り込んで証明したものである（同じファイルの冒頭に書いてある）。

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

## Li・Li・Qi・Sun の3次元の論文に付いた形式化（独立な結合の Onsager の公式）

- 出典: <https://github.com/DavetheSlayer/3d-ising-formalization-evidence>、コミット `3c6e9293e33e4cb5f704ebbdc4cbae9515d0adb4`
  （2026-12-21）。論文は arXiv:2612.02396 と arXiv:2612.31314（後者が Onsager の公式を使う）。
- 主張: `p2U_onsager`（`3d-ising-lean/Ising/PaperII/Planar/Onsager/Main.lean`）。全ての K₁, K₂ ≥ 0 で、自由境界の長方形の
  1サイトあたりの log Z が、2辺を共に無限にしたとき log 2 + 1/(8π²)∬log(c₁c₂ − s₁cos θ₁ − s₂cos θ₂) に収束する。
  **独立な結合の Onsager の公式は、これで形式化されている。** 極限の取り方と、0 の結合を含むことは、我々の主張より強い。
- 方法: 行の長さが偶数の円筒の分配関数を、フェルミオンで積に直す。
- 転送行列のスペクトルと、臨界点の近くの評価は、2次元の部分には見つからなかった。

## 転送行列の対角化を含む形式化

どれも別の量を調べる論文に付いたもので、4項の式は見つからなかった。

- **Amoiner の ising-overlap-poles**: <https://github.com/Amoiner/ising-overlap-poles>、コミット `c68fcd51`（2026-12-21。この部分が入ったのは 12-10）。
  独立な結合、行の長さが偶数、sinh 2K₁ sinh 2K₂ > 1 の範囲で、符号の合うフェルミオンの状態が、対称化した転送行列の固有ベクトルであること
  （`transferMat_mulVec_fockState_NS_even`・`…_R_even`）、その状態の正規直交性と完全性（`fockState_orthonormal`・`fockState_complete`）、
  2つの真空の偶奇（`exists_normalized_vacua_with_spin_parity`。運動量の対ごとに元のフェルミオンと比べる）を証明している。重複度は述べていない。
- **Dehao Lin の square-lattice-ising-susceptibility**: <https://github.com/LeoLam233/square-lattice-ising-susceptibility>、
  コミット `56614d34`（2026-12-23。この部分が入ったのは 12-16）。独立な結合、行の長さが偶数、臨界線を除く両側
  （`realPhase` の `high` と `low`）で、同じ型の固有ベクトルの等式（`RealPhysicalTransfer.lean` の `phys_eigen`）を使う。射影の和が 1 になること（`RealLongCylinder.lean`）と、
  偶奇（偶奇の分かる基準の状態との重なりが 0 でないことから決める。`RealVacuumCharacter.lean` の `reference_overlap`）も証明している。
- 上の二つからは、扱う範囲の全固有値と重複度が短く従うはずだが、それを述べた定理は見つからなかった。
- **Dave Goel の McCoy–Wu の論文**: <https://github.com/david44hello/paper_planar-ising-mccoy-wu-airy-mass>、
  コミット `73bcb507`（2026-12-26）。`stripTransfer0_free_fermion_spectrum` が、等方的な結合、臨界温度より下、両端のスピンを +1 に固定した
  帯の転送行列の、全固有値と固有ベクトルを与える。周期境界ではない。

## 我々の主定理との差

| | 我々 | Hart | ATLAS | Li ほかの論文の形式化 |
| --- | --- | --- | --- | --- |
| 結合定数 | K₁, K₂ > 0（異方的） | 等方的、全ての実数 | 等方的、全ての実数 | K₁, K₂ ≥ 0（異方的） |
| 極限 | N → ∞ の後に M → ∞ | 正方格子の一つの極限 | 正方格子の一つの極限 | 長方形の2辺を共に無限にする |
| 臨界点の特異性 | F'' と (8/π)log(1/\|K−K_c\|) の差が 49 以下 | 無い | β_c で実解析的でない（2階差分の、対数で発散する下からの評価） | 見つからなかった |
| 有限の格子 | 全固有値・重複度・固有射影・4項の式 | 無い | Z を、2乗が明示的な積になる四つの和で書く。固有値・重複度・符号は見つからなかった | 行の長さが偶数の円筒の積の式 |

- **先行する形式化を知らないもの:** 全ての正の結合（臨界線を含む）と全ての M ≥ 2 での固有値と重複度、4項の式の各項の符号、
  係数 8/π の両側の評価。
- **我々に無いもの:** 正方格子の一つの極限（二つの評価 c(M)^N ≤ Z ≤ 2^M c(M)^N と Λ_M ≤ c(M) ≤ 2Λ_M から紙の上では従うが、
  Lean の主張に入れていない）、負の結合、極限の関数の非解析性、二重積分の形との等式。

## 探した範囲

2026-12-26 に、GitHub の公開リポジトリを「ising」と「onsager」で探した。Lean は73件が当たり、Palomar の複製を除く全てのソースを語で調べた。
Isabelle・Coq・Agda は0件だった。Isabelle の Archive of Formal Proofs の一覧と、Metamath の一覧にも、2次元の模型の解は無かった。
Rocq のパッケージは「onsager」が0件で、「ising」は接続が切れて確かめていない。HOL Light・HOL4・Mizar のライブラリの中は探していない。
