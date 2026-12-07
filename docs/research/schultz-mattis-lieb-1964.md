# Schultz–Mattis–Lieb (1964) と本論文の対応

## 書誌と、本文をどこから読んだか

- T. D. Schultz, D. C. Mattis, E. H. Lieb, "Two-Dimensional Ising Model as a Soluble Problem of Many Fermions",
  Rev. Mod. Phys. **36**, 856–871 (1964). DOI: [10.1103/RevModPhys.36.856](https://doi.org/10.1103/RevModPhys.36.856)
- 本文は <https://theory.tifr.res.in/~tridib/ReferenceMaterial/RevModPhys.36.856.pdf>（16 ページのスキャンと OCR）で読んだ。
  II・III 節（pp. 857–864）、V 節 B の (5.18)–(5.27)（p. 869）、VI 節（p. 871）はページの画像で式を読み、
  IV・V 節の残りは OCR のテキストで構成だけを確かめた。PDF と本文の転載は著作権のためリポジトリに入れていない。
- 以下では SML と略す。式番号は SML のもの、ラベルは本リポジトリの `structured-latex/` のブロックのラベルである。

確かめ方の印:

- 【論文】SML の本文で確かめたこと。
- 【ファイル】本リポジトリの `structured-latex/content/`・`structured-latex/notes/` で確かめたこと。
- 【数値】有限の `M` で数値計算して確かめたこと（証明ではない）。計算は、`def_transfer_matrix` の成分の定義から
  `W = V_1^{1/2} V_2 V_1^{1/2}` と `ε = σ^x_1⋯σ^x_M` を作り、`ε` の固有値 `±1` の固有空間ごとに `W` の固有値を出して、
  予想の一覧と比べた。`M = 2, 3, 4, 5, 6`、`(K_1, K_2) = (0.05, 0.1), (0.3, 0.2), (0.6, 0.8), (0.2, 0.9), (0.4407, 0.4407)` で行った。
- 【推測】上のどれでも確かめていないこと。

## 1. 記号と規約の対応

SML と本論文は、結合定数の添字と転送行列の因子の名前が**入れ替わっている**。以下の表で読み替える。

| 対象 | SML | 本論文 | 確かめ方 |
| --- | --- | --- | --- |
| 格子 | `M` 列 × `N` 行、トーラス（(2.1) の後の境界条件の段落） | `M_col` 列 × `N_row` 行、両方向に周期的（`def_lattice_size`、`def_partition_function_2d_ising`） | 【論文】【ファイル】 |
| 行の中の結合 | `J_2`、`K_2`（(2.1)、(2.16)） | `K_1`（同じ行の隣り合うサイト） | 【論文】【ファイル】 |
| 行の間の結合 | `J_1`、`K_1 = βJ_1`（(2.5)） | `K_2`（隣り合う行の同じ列） | 【論文】【ファイル】 |
| 双対結合 | `tanh K_1^* = e^{-2K_1}`（(2.15a)） | `K_2^* = -½ log tanh K_2`（`def_second_dual_coupling_constant`）。同じ関係 | 【論文】【ファイル】 |
| 行の中の結合の因子 | `V_2 = exp(K_2 Σ τ^z_m τ^z_{m+1})`（(2.16)） | `V_1 = exp(K_1 Σ σ^z_m σ^z_{m+1})`（`first_transfer_matrix_pauli_form`） | 【論文】【ファイル】 |
| 行の間の結合の因子 | `V_1 = (2 sinh 2K_1)^{M/2} exp(K_1^* Σ τ^x_m)`（(2.17)） | `V_2 = (2 sinh 2K_2)^{M/2} exp(K_2^* Σ σ^x_m)`（`second_transfer_matrix_pauli_form`） | 【論文】【ファイル】 |
| 対称化した転送行列 | `V = (V_2V_3)^{1/2} V_1 (V_2V_3)^{1/2}`（(2.43)、`V_3` は磁場で本論文には無い） | `W = V_1^{1/2} V_2 V_1^{1/2}`（`def_symmetrized_transfer_matrix`）。行の中の結合を半分ずつ外に、双対の因子を真ん中に置く点は同じ | 【論文】【ファイル】 |
| フェルミオン数の偶奇 | `(−)^𝔑`、`𝔑 = Σ C_m^† C_m`（(3.10)、(3.11)） | `ε = σ^x_1⋯σ^x_M = i^M (Z_1Y_1)⋯(Z_MY_M)`（`global_spin_flip_jordan_wigner_representation`） | 【論文】【ファイル】 |
| 反周期の側 | 偶数個の状態で `C_{M+1} = −C_1`、これを `V^+` と呼ぶ（(3.11a)、(3.12a)、(3.13)） | `ε = +1` の固有空間 `𝓕^{(+)}` で境界項 `−Y_M Z_1`、これを `V^{(+)}` と呼ぶ（`V1_restriction_to_eigenspaces`、`def_H1_plus`、`def_V_plus`） | 【論文】【ファイル】 |
| 周期の側 | 奇数個の状態で `C_{M+1} = +C_1`、`V^−`（(3.11b)、(3.12b)） | `ε = −1` の固有空間 `𝓕^{(−)}` で境界項 `+Y_M Z_1`、`V^{(−)}`（ノート `minus_sector_not_adopted.ts`） | 【論文】【ファイル】 |
| 反周期側の波数 | `q = l = ±π/M, ±3π/M, …, ±(M−1)π/M`（(3.17a)） | `θ̃_μ = 2π(μ−½)/M`、`μ = 1, …, M`（`antiperiodic_exp_sum`、`def_check_index_set`）。`2π` を法として同じ集合 | 【論文】【ファイル】 |
| 周期側の波数 | `q = k = 0, ±2π/M, …, ±(M−2)π/M, π`（(3.17b)） | `θ_μ = 2πμ/M`、`μ ∈ {−M, …, −1, 1, …, M}`（ノート `integer_momentum_route_not_adopted.ts` の `def_theta_mu`） | 【論文】【ファイル】 |
| 波数の対 | `q` と `−q`（(3.19)） | `μ` と `M+1−μ`（`def_check_number_operator`） | 【論文】【ファイル】 |
| `M` の偶奇 | `M` は偶数と仮定する（(3.17b) の直後） | `M_col ≥ 2` の任意（`M` が奇数のとき `θ̃_{(M+1)/2} = π` が反周期側に入り、自分自身と対になる） | 【論文】【ファイル】 |
| 1 粒子のエネルギー | `cosh ε_q = cosh 2K_2 cosh 2K_1^* − sinh 2K_2 sinh 2K_1^* cos q` の正の根（(3.29)）。ただし `ε_0 = 2(K_1^* − K_2)`、`ε_π = 2(K_1^* + K_2)` と**符号つき**で定める（(3.36)） | `γ(θ) = arccosh(cosh 2K_1 cosh 2K_2^* − sinh 2K_1 sinh 2K_2^* cos θ) ≥ 0`（`def_gamma_theta`）。`θ = 0` で `γ(0) = |2(K_2^* − K_1)|` となり、**符号を持たない** | 【論文】【ファイル】 |
| 臨界点 | `K_1^* = K_2`、`sinh 2K_1 sinh 2K_2 = 1`（(3.39)、(3.40)）。`T > T_c` は `ε_0 > 0` | `K_1 = K_2^*`、`sinh 2K_1 sinh 2K_2 = 1`（`critical_condition_c1_eq_s1_c2`）。高温側は `K_1 < K_2^*` | 【論文】【ファイル】 |
| 自由エネルギー | `F = −kT[ln(2 sinh 2K_1)^{1/2} + (1/4π)∫_{−π}^{π} ε_q dq]`（(3.44)） | `½ log(2 sinh 2K_2) + (1/4π)∫_0^{2π} γ(θ) dθ`（`onsager_exact_solution`）。読み替えると同じ式 | 【論文】【ファイル】 |
| Jordan–Wigner の行列 | 複素フェルミオン `C_m = exp(πi Σ_{j<m} σ^+_j σ^−_j) σ^−_m`（(3.2)） | エルミートで 2 乗が単位行列の `Z_m = σ^x_1⋯σ^x_{m−1}σ^z_m`、`Y_m = σ^x_1⋯σ^x_{m−1}σ^y_m`（`def_jordan_wigner_Z_matrices`、`def_jordan_wigner_Y_matrices`） | 【論文】【ファイル】 |
| 励起の数え方 | `ξ_q^† ξ_q = 1` が励起。真空 `Ψ_0` が最大固有値（(3.34)、(3.41)） | `ň_μ = ψ̌_μ^† ψ̌_{M+1−μ}`。**すべての `ň_μ = 1`** が最大固有値（`max_eigenvalue_of_V_plus_simple`）。式を比べると `ň_μ` は `1 − ξ^†ξ` に当たり、`ň_μ = 0` の数が SML の励起の数になる | 【論文】【ファイル】 |

## 2. SML の構成と主要な式

- **I. Introduction**（p. 856）。代数的な解法を、スピン ½ と第二量子化の初等的な知識だけで追える形にするのが目的。
- **II. Formulation of problem**
    - A（p. 857）。ハミルトニアン (2.1)、分配関数 (2.2)・(2.2')。境界条件はトーラスか自由端。
    - B. Conventional derivation（pp. 857–859）。1 次元での転送行列 (2.4)–(2.11)、Pauli 行列での表示 (2.12)–(2.16)、
      2 次元への拡張 (2.16)–(2.19)：`Z = tr[(V_2V_3)^{1/2} V_1 (V_2V_3)^{1/2}]^N = tr V^N`。
    - C. Alternate derivation（pp. 859–861）。最後の行の縮約密度演算子の漸化式 (2.20)–(2.41)、対称化 (2.42)–(2.44)、
      2 点相関 (2.45)。
- **III. Eigenvalues and eigenvectors of the transfer matrix**
    - A. Introduction of fermion operators（pp. 861–864）。
        - Jordan–Wigner 変換 (3.2)–(3.4)。`V_1 = (2 sinh 2K_1)^{M/2} exp[−2K_1^* Σ(C_m^†C_m − ½)]`（(3.5)）。
        - 周期境界で `V_2` に境界項 `−(−)^𝔑 (C_M^† − C_M)(C_1^† + C_1)` が付く（(3.8)–(3.10)）。
        - `[(−)^𝔑, V_1] = [(−)^𝔑, V_2] = 0`（(3.11)）。偶数個の状態では `V^+`（`C_{M+1} = −C_1`）、
          奇数個の状態では `V^−`（`C_{M+1} = +C_1`）に置き換わる（(3.11a)–(3.13)）。
          「`V` の固有ベクトルは、`V^+` の偶数個の固有ベクトルと `V^−` の奇数個の固有ベクトルからなる。
          `V^+` の奇数個と `V^−` の偶数個は捨てる」と述べる（(3.13) の直後）。
        - 進行波 `C_m = M^{−1/2} e^{−iπ/4} Σ_q e^{iqm} η_q`（(3.16)）と波数の集合 (3.17a)・(3.17b)。
        - `V^± = (2 sinh 2K_1)^{M/2} Π_{0≤q≤π} V_q`（(3.18)）。`q ≠ 0, π` の `V_q` は (3.19)、
          `V_0 = exp[−2(K_1^* − K_2)(η_0^†η_0 − ½)]`（(3.20)）、`V_π = exp[−2(K_1^* + K_2)(η_π^†η_π − ½)]`（(3.21)）。
        - `V_q` は 4 つの状態 `Φ_0, Φ_q, Φ_{−q}, Φ_{−qq}` に作用する。`Φ_{±q}` には `exp(2K_2 cos q)` で作用し（(3.22)）、
          `{Φ_{−qq}, Φ_0}` の上では 2×2 行列 (3.27) になる。その固有値は `exp(2K_2 cos q) e^{±ε_q}`（(3.28)）、
          `ε_q` は (3.29)。固有ベクトルは回転角 `φ_q` で書ける（(3.30)–(3.32)）。
        - Bogoliubov–Valatin 変換 `ξ_q`（(3.33)、(3.34)）で `V_q = exp(2K_2 cos q) exp[−ε_q(ξ_q^†ξ_q + ξ_{−q}^†ξ_{−q} − 1)]`（(3.35)）。
        - `φ_0 = φ_π = 0`、`ε_0 = 2(K_1^* − K_2)`、`ε_π = 2(K_1^* + K_2)`（(3.36)）。`Σ cos q = 0` から
          `V^± = (2 sinh 2K_1)^{M/2} exp[−Σ_{all q} ε_q(ξ_q^†ξ_q − ½)]`（(3.38)）。
        - **選択則**：偶数（奇数）個の `ξ` 粒子の状態は偶数（奇数）個の `η` 粒子だけを含む。
          よって `V^+` で許されるのは偶数個の `ξ` 粒子、`V^−` で許されるのは奇数個の `ξ` 粒子の状態（(3.38) の直後）。
        - `T ≠ T_c` で `ε_q ≥ ε_min > 0`（`q ≠ 0`）、`ε_0 = ± lim_{q→0} ε_q ≷ 0`（`T ≷ T_c`）（(3.39)）。臨界温度 (3.40)。
        - `V^+` の最大固有値は真空 `Ψ_0^+` の `Λ_0^+ = (2 sinh 2K_1)^{M/2} exp[½ Σ_l ε_l]`（(3.41)）。偶数個なので許され、
          ほかの固有値は `exp(−ε_min)` 程度の因子だけ小さい。
        - `V^−` の最大固有値は、`ε_0` の符号に応じて真空 `Ψ_0^−` か `ξ_{k=0}^† Ψ_0^−` で、どちらでも
          `(2 sinh 2K_1)^{M/2} exp[½ Σ_k |ε_k|]`（(3.42)）。
          `T > T_c` では真空 `Ψ_0^−` は偶数個なので**許されず**、`V` の最大固有値は `Λ_0^+` だけで縮退しない。
          `T < T_c` では `ξ_{k=0}^† Ψ_0^−` が奇数個なので許され、`Λ_0^+` と `Λ_{k=0}^−` はともに `(M/2π)∫ε_q dq` の近似で、
          差は `M → ∞` で指数関数的に小さい（Euler–Maclaurin の補正がすべて消えるという注意だけで、証明は無い）。
          `Λ_0 = (2 sinh 2K_1)^{M/2} exp((M/4π)∫_{−π}^{π} ε_q dq)`（(3.43)）。
        - 自由エネルギー (3.44)。縮退の寄与は `N^{−1} ln 2` で消える。
- **IV. Spin–spin correlation function**（pp. 864–867）。同じ行の 2 点相関 (4.1)・(4.2) を Wick の定理で
  Toeplitz 行列式に書き（(4.13)）、Szegő の定理と Montroll–Potts–Ward の結果につなぐ。
- **V. Spontaneous magnetization**（pp. 867–871）。長距離秩序の定義の違いを論じ、
  `T < T_c` で `2Λ_0^N < tr V^N < 2Λ_0^N[1 + exp(−Nε_min)]^{M−1}`（(5.21) の前）から `tr V^N = 2Λ_0^N`（(5.21)）とし、
  相関関数を固有ベクトルで展開して `g(μ, ν) = lim |⟨Ψ_0^+|σ^x_m|Ψ_{k=0}^−⟩|^2`（(5.22)–(5.27)）を示す。
  C は Yang の方法との関係。
- **VI. Summary**（p. 871）。転送行列 → フェルミオン → 進行波 → Bogoliubov–Valatin 変換 → Wick の定理 → 自発磁化。

## 3. 対応表

対応の種類：**同じ**＝同じ主張を同じ筋で示す／**別の道具**＝同じ主張を本論文は別の方法で示す／
**ノート**＝本文に無くノートにある／**無い**＝本文にもノートにも無い。

| SML の段 | SML の式 | 本論文のブロック（ファイル：ラベル） | 種類 | 差異 |
| --- | --- | --- | --- | --- |
| 模型と分配関数 | (2.1)、(2.2) | `partition_function_transfer_matrix_representation.ts`：`def_lattice_size`、`def_partition_function_2d_ising` | 同じ | SML は磁場 `ℌ` と自由端も扱う。本論文は磁場なし・トーラスだけ。結合の添字は 1 節の表のとおり入れ替わる |
| 転送行列と Pauli 行列での表示 | (2.7)–(2.19) | 同ファイル：`def_transfer_matrix`、`partition_function_via_transfer_matrix`、`first_transfer_matrix_pauli_form`、`second_transfer_matrix_pauli_form`、`def_first_dual_coupling_constant`、`def_second_dual_coupling_constant`、`partition_function_via_pauli_transfer_matrices` | 同じ | 本論文は成分で定義してから Pauli 行列の表示を主張として示す。SML の `V_1, V_2` と本論文の `V_2, V_1` が対応する |
| 縮約密度演算子による導出 | (2.20)–(2.41) | なし | 無い | 本論文の目的には要らない |
| 対称化と `Z = tr V^N` | (2.42)–(2.44) | `partition_function_projection_and_jordan_wigner.ts`：`def_symmetrized_transfer_matrix`。`thermodynamic_limit_row_limit_and_max_eigenvalue.ts`：`Z_equals_trace_of_W` | 同じ | SML の `V` が本論文の `W` |
| 最大固有値だけが残ること | (2.10)、(2.11)、(5.21) | `thermodynamic_limit_row_limit_and_max_eigenvalue.ts`：`def_rayleigh_sup`、`partition_function_sandwich`、`limit_of_log_Z_in_N_row` | 別の道具 | 本論文は `W` の Rayleigh 商の上限 `c(M)` で `c(M)^N ≤ Z ≤ 2^M c(M)^N` と挟む。SML は 1 次元で `Λ_2/Λ_1` を落とし、2 次元では V 節で `ε_min` を使って評価する |
| Jordan–Wigner 変換 | (3.1)–(3.10) | `partition_function_projection_and_jordan_wigner.ts`：`def_jordan_wigner_Z_matrices`、`def_jordan_wigner_Y_matrices`、`global_spin_flip_jordan_wigner_representation`、`V1_in_Z_Y_epsilon`、`V2_in_Z_Y`。`eigenvalue_problem_reduction_to_A_theta.ts`：`anticommutator_of_Z_and_Y` | 同じ | SML は複素フェルミオン `C_m`、本論文は 2 乗が単位行列の `Z_m, Y_m`。境界項は SML (3.9) の `−(−)^𝔑(C_M^†−C_M)(C_1^†+C_1)` が本論文の `−εY_M Z_1` に当たる。SML は `V_2`（行の中の結合）に、本論文は `V_1` に境界項が付く（名前の入れ替わりによるもので中身は同じ） |
| 偶奇の保存と 2 つの部分空間 | (3.11)–(3.13) | (+) 側：同ファイル `epsilon_commutes_with_V1`（2026-12-07 に参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ退避）、`epsilon_commutes_with_V2`、`V1_restriction_to_eigenspaces`、`def_H1_plus`、`def_V_plus`、`def_epsilon_projectors`、`symmetrized_transfer_matrix_on_sectors`（`WP^{(+)} = V^{(+)}P^{(+)}`）。(−) 側：ノート `minus_sector_not_adopted.ts` の `def_odd_eigenvectors_of_epsilon`（`𝓕^{(−)}`）、`V_1P^{(±)} = V_1^{(±)}P^{(±)}` の主張、`partition_function_sector_decomposition`（`Z = tr(P^{(+)}(V^{(+)})^N) + tr(P^{(−)}(V^{(−)})^N)`） | (+) は同じ、(−) はノート | SML は「`V` の固有ベクトルは `V^+` の偶数個と `V^−` の奇数個からなる」を文で述べるだけ。本論文は射影との等式 `WP^{(+)} = V^{(+)}P^{(+)}` として示す |
| 進行波（Fourier 変換） | (3.16)、(3.17) | (+) 側：`eigenvalue_problem_reduction_to_A_theta.ts`：`antiperiodic_exp_sum`、`def_half_integer_checkZ`、`def_half_integer_checkY`、`def_check_index_set`。(−) 側：ノート `integer_momentum_route_not_adopted.ts` の `def_hatZ_pm`、`def_hatY`、`def_theta_mu` | (+) は同じ、(−) はノート | SML は複素フェルミオンを `e^{−iπ/4}` 付きで変換する。本論文は `Z_j, Y_j` を別々に変換する。ノートの整数運動量の経路は、`μ ∈ {−M,…,−1,1,…,M}` と `Ẑ_M = Ẑ_{−M}` を使う古い記法で、本文の `μ = 1,…,M` と `μ ↔ M+1−μ` の記法に揃っていない |
| 波数ごとの因子への分解 | (3.18)–(3.21) | `eigenvalue_problem_reduction_to_A_theta.ts`：`def_T_V_plus`、`T_V_plus_is_conjugation`、`T_V_plus_check_Z_Y`、`def_B1_theta_B2`、`factorization_of_A_theta_general`、`T_V_plus_check_Z_Y_via_B1_B2_B1` | 別の道具 | SML は状態空間を `V_q` の積に分ける。本論文は分けず、`V^{(+)}` による共役が `(Ž_μ, Y̌_μ)` を 2×2 行列 `A(θ̃_μ) = B_1 B_2 B_1` で写すことを示す |
| 2×2 の対角化と `ε_q` | (3.22)–(3.32) | `eigenvalue_problem_diagonalization_and_exponential_form.ts`：`def_gamma1_gamma2_of_theta`、`def_gamma_theta`、`gamma_2_theta_tilde_nonzero`、`eigenvector_of_A_theta_tilde`、`diagonalization_check_P_D`、`det_A_theta_tilde`、`lambda_eq_exp_gamma_theta_tilde` | 別の道具 | SML の 2×2 は 2 粒子状態の上の行列で固有値 `exp(2K_2 cos q)e^{±ε_q}`。本論文の `A(θ̃)` は演算子の組に作用し固有値 `e^{±γ(θ̃)}` |
| `q = 0, π` の扱い | (3.20)、(3.21)、(3.36) | (+) 側は `θ̃_μ ≠ 0` なので零モードが無く、`M` が奇数のときの `θ̃ = π` も `γ_2(π) ≠ 0` で一般の `μ` と同じに扱う（`gamma_2_theta_tilde_nonzero`）。(−) 側はノート `integer_momentum_route_not_adopted.ts` の `gamma_2_theta_is_0`（`γ_2(θ_μ) = 0 ⇔ μ = ±M かつ臨界点`）と、臨界点で `A(θ_M) = I` とする扱い | (+) は別の道具、(−) は一部ノート | ノートは零モードを、臨界点以外では `γ(0) = |2(K_2^*−K_1)| ≥ 0` の一般の 2×2 として扱い、SML (3.36a) の `ε_0` の**符号**を持たない |
| Bogoliubov–Valatin 変換 | (3.33)–(3.35) | 同ファイル：`def_check_fermi`、`anticommutator_of_check_psi`、`periodicity_of_check_fermi`、`commutation_V_plus_check_psi`、`def_check_number_operator` | 同じ役割 | `ň_μ = ψ̌_μ^†ψ̌_{M+1−μ}` は SML の `1 − ξ^†ξ` に当たる（1 節の表） |
| 指数表示と定数 | (3.37)、(3.38) | 同ファイル：`def_check_Vprime`、`T_V_plus_eq_T_check_Vprime`、`V_plus_eq_c_check_Vprime`、`V_plus_eq_c_exp_sum_gamma_check_number_operator`。`eigenvalue_problem_eigenvalues_of_V_plus.ts`：`constant_c_value_even_sector` | 別の道具 | SML は `Σ cos q = 0` で定数を直接出す。本論文は「共役が同じなら定数倍を除いて一致」を示し、定数 `c = (2 sinh 2K_2)^{M/2}` をトレースと正定値性で決める |
| `V^+` の全固有値 | (3.38) | `eigenvalue_problem_eigenvalues_of_V_plus.ts`：`check_joint_eigenspace_decomposition`（射影 `Q̌_ε` もこの主張の中で定める）、`eigenvalues_of_check_Vprime`、`eigenvalues_of_V_plus` | 同じ | 本論文は `2^M` 個の固有値 `Λ̌_ε` を重複度 1 で全部挙げる |
| 選択則（`V^+` 側） | (3.38) の直後 | `eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`：`epsilon_anticommutes_with_check_Z_Y`、`epsilon_eigenvalue_on_check_Q`、`trace_of_epsilon_V_plus`、`trace_of_epsilon_V_plus_via_check_eigenvalues`、`max_eigenvector_in_even_sector` | 別の道具 | 本論文は `εQ̌_ε = (−1)^{M+|ε|} Q̌_ε` を示す（`ň_μ = 0` の数が偶数なら `𝓕^{(+)}`）。全体の符号を、スピンの和で計算した `tr(εV^{(+)}) = (2e^{−K_2}cosh K_1)^M + (2e^{K_2}sinh K_1)^M > 0` から決める。SML は Bogoliubov の対の構造から述べる |
| `V^+` の最大固有値 | (3.39)、(3.41) | `eigenvalue_problem_diagonalization_and_exponential_form.ts`：`gamma_theta_tilde_mu_positive`。`eigenvalue_problem_eigenvalues_of_V_plus.ts`：`max_eigenvalue_of_V_plus_simple`。`thermodynamic_limit_column_limit_and_closed_form.ts`：`c_plus_equals_Lambda_half_integer` | 同じ | 本論文は単純固有値であることと、`c_+(M) = Λ^{(1/2)}_M` を示す |
| 選択則（`V^−` 側）と `V^−` の最大固有値 | (3.42) と直後の段落 | ノート `integer_momentum_route_not_adopted.ts` の `eigenvalues_of_V`（全空間での固有値の一覧と最大値 `Λ_max`） | 一部ノート | ノートは全空間での最大値（`Λ^{(0)}_M` に当たる）までで、どの固有ベクトルが `𝓕^{(−)}` に入るかは無い。4 節で詳しく述べる |
| 最大固有値の漸近縮退 | (3.43) | `thermodynamic_limit_column_limit_and_closed_form.ts`：`onsager_free_energy_expression`（`(1/M) log Λ^{(δ)}_M` の極限が `δ` に依らない） | 一部同じ | 本論文が示すのは `(1/M) log` の極限の一致だけで、`Λ^{(0)}_M / Λ^{(1/2)}_M → 1`（SML の「指数関数的に小さい差」）は無い |
| 自由エネルギー | (3.44) | 同ファイル：`c_between_Lambda_half_and_twice_Lambda_half`、`onsager_exact_solution` | 別の道具 | SML は最大固有値が `Λ_0` であることを使う。本論文は `Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M`（上からの評価は `W` の成分の正値性による）で挟み、(−) 側を使わない |
| `c_−(M) ≤ c_+(M)` | 対応する式は無い（(3.42) の直後の議論が同じ結論を含む） | ノート `minus_sector_not_adopted.ts` の `sector_decomposition_of_rayleigh_sup`、`abs_vector_moves_to_even_sector`、`c_minus_le_c_plus`、`c_equals_c_plus` | ノート | ノートは成分の絶対値を取る議論（成分の非負性）で不等号だけを示し、`c_−(M)` の値には立ち入らない |
| 臨界点と比熱 | (3.40) と文献への参照 | `critical_point_and_log_divergence.ts`：`critical_condition_c1_eq_s1_c2`、`critical_point_iff_kappa_zero`、`second_derivative_log_divergence`、`specific_heat_log_divergence` | 本論文だけ | SML は比熱の対数発散を他の文献に任せる |
| 2 点相関、Toeplitz 行列式 | (4.1)–(4.18) | なし | 無い | |
| 自発磁化 | (5.1)–(5.34') | なし | 無い | `⟨Ψ_0^+|σ^x_m|Ψ_{k=0}^−⟩` を使うので、(−) 側の最大固有ベクトルが要る |

## 4. `V^{(−)}` の対角化と全固有値について、SML にあって本文に無いもの

### 4.1 SML の結論を本論文の記号に読み替えた形と、その数値の確かめ

1 節の読み替えで、SML の (3.38)・(3.41)・(3.42) と選択則は次の形になる（`c = (2 sinh 2K_2)^{M/2}`）。

- `𝓕^{(+)}` の上の `W` の固有値：`S ⊆ {1,…,M}` で `|S|` が**偶数**のもの全部について
  `c·exp(½ Σ_μ γ(θ̃_μ) − Σ_{μ∈S} γ(θ̃_μ))`。
- `𝓕^{(−)}` の上の `W` の固有値：`|S|` が**奇数**のもの全部について
  `c·exp(½ Σ_μ e(θ_μ) − Σ_{μ∈S} e(θ_μ))`。ここで `θ_μ = 2πμ/M`（`μ = 1,…,M`）、
  `e(θ) = γ(θ)`（`θ ≢ 0`）、`e(0) = 2(K_2^* − K_1)`（**符号つき**。SML の `ε_0 = 2(K_1^* − K_2)` の読み替え）。

【数値】1 節の冒頭の条件（`M = 2,…,6`、`M` の偶奇の両方、高温・低温・臨界点付近）で、両方の一覧が `W` の固有値と
相対誤差 `7×10^{−11}` 以下で一致した。SML は `M` を偶数と仮定するが、`M` が奇数でも同じ式で一致した
（`M` が奇数のとき `θ = π` は反周期側に入り、周期側の特別な波数は `θ = 0` だけになる）。

この形から次が出る（上の一覧からの演繹。一覧そのものは【数値】でだけ確かめた）。

- `K_1 > K_2^*`（低温側）では `e(0) < 0` で、`c_−(M) = Λ^{(0)}_M` になる。
- `K_1 < K_2^*`（高温側）では `e(0) > 0` で、`c_−(M) = Λ^{(0)}_M·e^{−γ(0)}`、`γ(0) = 2(K_2^* − K_1)` になる。

【数値】`c_−(M)/Λ^{(0)}_M` は、`(0.05, 0.1)` で `0.1102`、`(0.3, 0.2)` で `0.3596` と `e^{−γ(0)}` に一致し、
`(0.6, 0.8)`・`(0.2, 0.9)` で `1.0000` だった（`M = 2,…,6` のすべて）。
【ファイル】本文 `c_between_Lambda_half_and_twice_Lambda_half` の conversion の注記は、`(K_1, K_2) = (0.05, 0.1)` で
`c_−(M)/Λ^{(0)}_M = 0.1102` となり `c_−(M) = Λ^{(0)}_M` が成り立たないことを記録している。
この値は SML の (3.42) の直後の議論（`T > T_c` で `V^−` の真空は偶数個なので許されない）で説明がつき、`e^{−γ(0)}` そのものである。

### 4.2 ノートにあるもの

- `𝓕^{(−)}`、`P^{(−)}`、`V_1P^{(−)} = V_1^{(−)}P^{(−)}`、`Z = tr(P^{(+)}(V^{(+)})^N) + tr(P^{(−)}(V^{(−)})^N)`、
  `c(M) = max(c_+(M), c_−(M))`、`c_−(M) ≤ c_+(M)`（`minus_sector_not_adopted.ts`）。【ファイル】
- 整数運動量の Fourier 変換、`A(θ_μ)` の分解と対角化、`γ_2(θ_μ) = 0` となる条件（零モードかつ臨界点）、
  フェルミオン `ψ_μ`、`V = cV'`、`c = (2 sinh 2K_2)^{M/2}`、全空間 `ℂ^{2^M}` の上での `V` の固有値
  `Λ_ε = c·exp(Σ_{μ∈𝓘} γ(θ_μ)(ε_μ − ½))`（重複度 `2^{M−m}`、`𝓘 = {μ ∈ {1,…,M} | γ_2(θ_μ) ≠ 0}`）
  （`integer_momentum_route_not_adopted.ts`）。【ファイル】
  ノートの `V` は `(V_1^{(±)})^{1/2}V_2(V_1^{(±)})^{1/2}` と複号を残して書かれているが、同じノートの
  `why_008_applies_only_to_minus_sector` が示すとおり、議論が閉じるのは境界項 `+Y_M Z_1` の側だけなので、中身は `V^{(−)}` である。【ファイル】
  【数値】`V^{(−)}` を `Z_m, Y_m` から組み立てて全空間の固有値を出すと、この一覧（`γ ≥ 0`、整数運動量、`2^M` 通り）と相対誤差
  `2×10^{−13}` 以下で一致した。また `WP^{(−)} = V^{(−)}P^{(−)}` も誤差 `10^{−12}` 以下で成り立った。

### 4.3 どこにも無いもの

1. **`V^{(−)}` の固有ベクトルごとの `ε` の固有値（選択則）。** 本文の `epsilon_eigenvalue_on_check_Q`・`max_eigenvector_in_even_sector` の
   (−) 側の対応物が無い。ノートの `V^{(−)}` の固有値の一覧は全空間のもので、どれが `𝓕^{(−)}` に入るかを決めていない。
2. **零モード `θ = 0` の符号 `e(0) = 2(K_2^* − K_1)`。** `γ = arccosh ≥ 0` で書くと、`K_1` と `K_2^*` の大小で
   「最大固有値の状態の零モードが空か埋まっているか」が入れ替わることが見えなくなる。高温側と低温側の違いはここだけから来る。
3. **`tr(εV^{(−)})` の値。**【数値】`tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` が相対誤差 `4×10^{−13}` 以下で成り立った。
   本文の `trace_of_epsilon_V_plus` の和が差に変わった形である。右辺の符号は `e^{−2K_2} = tanh K_2^*` と `tanh K_1` の大小、
   すなわち `K_2^* − K_1` の符号で決まる。
   【推測】本文の `trace_of_epsilon_V_plus_via_check_eigenvalues` と同じ筋（`tr(εV) = η·c·Π_μ 2 sinh(γ(θ_μ)/2)`、臨界点以外ではすべての `γ(θ_μ) > 0`）を
   (−) 側でたどれば、`V^{(−)}` の最大固有値の固有ベクトルの `ε` の固有値は `K_2^* − K_1` の符号に等しい、と示せる。
   【数値】その固有値は、高温側の 2 組で `+1`（`𝓕^{(+)}` に落ちる）、低温側の 2 組で `−1` だった（`M = 2,…,5`）。
   【ファイル】ノート `minus_sector_not_adopted.ts` の最後の注意は、「`V^{(−)}` の最大固有値の固有ベクトルがどちらのセクターに落ちるかを
   `max_eigenvector_in_even_sector` と同じようには決められない」と書いている。上の数値は、同じトレースの方法で決まり、
   答えが温度の側で変わることを示しており、この記述と食い違う。
4. **`c_−(M)` の値**（4.1 の 2 つの式）。本文の注記は「一般には `Λ^{(0)}_M` でない」と書くだけである。
5. **`W` の全固有値の一覧。** `𝓕^{(+)}` 側は、本文の `eigenvalues_of_V_plus` と `max_eigenvector_in_even_sector` (2) と
   `symmetrized_transfer_matrix_on_sectors` を合わせれば「`ň_μ = 0` の数 `M − |ε|` が偶数の `Λ̌_ε` 全部」と出るが、
   主張としては立っていない。`𝓕^{(−)}` 側は 1〜4 が無いので出ない。
6. **臨界点での `𝓕^{(−)}` 側の扱い。** ノートは臨界点で零モードを添字集合 `𝓘` から外し重複度 2 とするが、
   その 2 次元の固有空間が `𝓕^{(+)}` と `𝓕^{(−)}` に 1 つずつ分かれることは無い（SML では `ε_0 = 0` で真空と `ξ_0^†` の状態が同じ固有値になる）。
7. **最大固有値の漸近縮退と 2 番目の固有値。** SML (3.43) の「`Λ_0^+` と `Λ_{k=0}^−` の差は指数関数的に小さい」は、
   本文に `Λ^{(0)}_M/Λ^{(1/2)}_M → 1` の形でも無い（SML 自身も証明していない）。
   【推測】4.1 の一覧から、高温側の `W` の 2 番目の固有値は `M` が大きいとき `c_−(M)` で、
   `c_−(M)/c_+(M) = (Λ^{(0)}_M/Λ^{(1/2)}_M)·e^{−γ(0)}` になる。低温側では `c_−(M)/c_+(M) = Λ^{(0)}_M/Λ^{(1/2)}_M` である。
   相関長に当たる量はこの比から出るが、SML は相関長の式を書いていない。
8. **整数運動量の経路の記法の揃え。** ノートの経路は `μ ∈ {−M,…,M}∖{0}`、`n_μ = ψ_μ^†ψ_{−μ}`、添字集合 `𝓘` が臨界点で変わる、という
   古い記法で、本文の `μ = 1,…,M`、`ň_μ = ψ̌_μ^†ψ̌_{M+1−μ}`、`Q̌_ε` の記法と対応していない。周期側の対は `μ ↔ M−μ`（`θ ↔ −θ`）で、
   零モード `μ = M` と、`M` が偶数のときの `μ = M/2`（`θ = π`）が自分自身と対になる。
9. **SML II.C、IV、V 節の内容**（縮約密度演算子による導出、2 点相関の Toeplitz 行列式、自発磁化）。
   V 節は `Ψ_{k=0}^−`（(−) 側の最大固有ベクトル）を使うので、1〜6 が先に要る。
