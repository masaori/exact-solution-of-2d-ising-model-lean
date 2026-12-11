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
| フェルミオン数の偶奇 | `(−)^𝔑`、`𝔑 = Σ C_m^† C_m`（(3.10)、(3.11)） | `ε = σ^x_1⋯σ^x_M = i^M (Z_1Y_1)⋯(Z_MY_M)`（`global_spin_flip_jordan_wigner_representation`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）） | 【論文】【ファイル】 |
| 反周期の側 | 偶数個の状態で `C_{M+1} = −C_1`、これを `V^+` と呼ぶ（(3.11a)、(3.12a)、(3.13)） | `ε = +1` の固有空間 `𝓕^{(+)}` で境界項 `−Y_M Z_1`、これを `V^{(+)}` と呼ぶ（`V1_restriction_to_eigenspaces`、`def_H1_plus`、`def_V_plus`） | 【論文】【ファイル】 |
| 周期の側 | 奇数個の状態で `C_{M+1} = +C_1`、`V^−`（(3.11b)、(3.12b)） | `ε = −1` の固有空間 `𝓕^{(−)}` で境界項 `+Y_M Z_1`、`V^{(−)}`（`def_odd_eigenvectors_of_epsilon`、`def_H1_minus`、`V1_restriction_to_odd_eigenspace`、`def_V_minus`） | 【論文】【ファイル】 |
| 反周期側の波数 | `q = l = ±π/M, ±3π/M, …, ±(M−1)π/M`（(3.17a)） | `θ̃_μ = 2π(μ−½)/M`、`μ = 1, …, M`（`antiperiodic_exp_sum`、`def_check_index_set`）。`2π` を法として同じ集合 | 【論文】【ファイル】 |
| 周期側の波数 | `q = k = 0, ±2π/M, …, ±(M−2)π/M, π`（(3.17b)） | `θ_μ = 2πμ/M`、`μ = 1, …, M`（`def_theta_integer_momentum`、`def_hat_index_set`）。`2π` を法として同じ集合で、零モード `μ = M` が `q = 0` に当たる | 【論文】【ファイル】 |
| 波数の対 | `q` と `−q`（(3.19)） | 反周期側は `μ` と `M+1−μ`（`def_check_number_operator`）、周期側は `μ` と `M−μ`（`def_hat_index_set` の共役添字 `μ̄`。零モード `μ = M` と、`M` が偶数のときの `μ = M/2` は自分自身と対になる） | 【論文】【ファイル】 |
| `M` の偶奇 | `M` は偶数と仮定する（(3.17b) の直後） | `M_col ≥ 2` の任意（`M` が奇数のとき `θ̃_{(M+1)/2} = π` が反周期側に入り、自分自身と対になる） | 【論文】【ファイル】 |
| 1 粒子のエネルギー | `cosh ε_q = cosh 2K_2 cosh 2K_1^* − sinh 2K_2 sinh 2K_1^* cos q` の正の根（(3.29)）。ただし `ε_0 = 2(K_1^* − K_2)`、`ε_π = 2(K_1^* + K_2)` と**符号つき**で定める（(3.36)） | `γ(θ) = arccosh(cosh 2K_1 cosh 2K_2^* − sinh 2K_1 sinh 2K_2^* cos θ) ≥ 0`（`def_gamma_theta`）で、`θ = 0` では `γ(0) = |e(0)|`（`gamma_at_zero_is_abs_zero_mode_energy`）。零モードだけは**符号つき**の `e(0) = 2(K_2^* − K_1)`（`def_zero_mode_energy`）で持ち、周期側のエネルギーを `ε̂_μ`（`μ ≠ M` で `γ(θ_μ)`、`μ = M` で `e(0)`。`def_hat_epsilon`）と書く。`e(0)` は SML の `ε_0` の読み替え | 【論文】【ファイル】 |
| 臨界点 | `K_1^* = K_2`、`sinh 2K_1 sinh 2K_2 = 1`（(3.39)、(3.40)）。`T > T_c` は `ε_0 > 0` | `K_1 = K_2^*`、`sinh 2K_1 sinh 2K_2 = 1`（`critical_condition_c1_eq_s1_c2`）。高温側は `K_1 < K_2^*` | 【論文】【ファイル】 |
| 自由エネルギー | `F = −kT[ln(2 sinh 2K_1)^{1/2} + (1/4π)∫_{−π}^{π} ε_q dq]`（(3.44)） | `½ log(2 sinh 2K_2) + (1/4π)∫_0^{2π} γ(θ) dθ`（`onsager_exact_solution`）。読み替えると同じ式 | 【論文】【ファイル】 |
| Jordan–Wigner の行列 | 複素フェルミオン `C_m = exp(πi Σ_{j<m} σ^+_j σ^−_j) σ^−_m`（(3.2)） | エルミートで 2 乗が単位行列の `Z_m = σ^x_1⋯σ^x_{m−1}σ^z_m`、`Y_m = σ^x_1⋯σ^x_{m−1}σ^y_m`（`def_jordan_wigner_Z_matrices`、`def_jordan_wigner_Y_matrices`） | 【論文】【ファイル】 |
| 励起の数え方 | `ξ_q^† ξ_q = 1` が励起。真空 `Ψ_0` が最大固有値（(3.34)、(3.41)） | `ň_μ = ψ̌_μ^† ψ̌_{M+1−μ}`、周期側は `n̂_μ = ψ̂_μ^† ψ̂_{μ̄}`（`def_hat_number_operator`）。**すべての `ň_μ = 1`** が `V^{(+)}` の最大固有値（`max_eigenvalue_of_V_plus_simple`）。式を比べると `ň_μ`・`n̂_μ` は `1 − ξ^†ξ` に当たり、`ň_μ = 0`（`n̂_μ = 0`）の数が SML の励起の数になる | 【論文】【ファイル】 |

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
| 転送行列と Pauli 行列での表示 | (2.7)–(2.19) | 同ファイル：`def_transfer_matrix`、`partition_function_via_transfer_matrix`、`first_transfer_matrix_pauli_form`、`second_transfer_matrix_pauli_form`、`def_first_dual_coupling_constant`、`def_second_dual_coupling_constant`、`partition_function_via_pauli_transfer_matrices`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した） | 同じ | 本論文は成分で定義してから Pauli 行列の表示を主張として示す。SML の `V_1, V_2` と本論文の `V_2, V_1` が対応する |
| 縮約密度演算子による導出 | (2.20)–(2.41) | なし | 無い | 本論文の目的には要らない |
| 対称化と `Z = tr V^N` | (2.42)–(2.44) | `partition_function_projection_and_jordan_wigner.ts`：`def_symmetrized_transfer_matrix`。`eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`：`Z_equals_trace_of_W` | 同じ | SML の `V` が本論文の `W` |
| 最大固有値だけが残ること | (2.10)、(2.11)、(5.21) | `thermodynamic_limit_row_limit_and_max_eigenvalue.ts`：`def_rayleigh_sup`、`partition_function_sandwich`、`limit_of_log_Z_in_N_row` | 別の道具 | 本論文は `W` の Rayleigh 商の上限 `c(M)` で `c(M)^N ≤ Z ≤ 2^M c(M)^N` と挟む。SML は 1 次元で `Λ_2/Λ_1` を落とし、2 次元では V 節で `ε_min` を使って評価する |
| Jordan–Wigner 変換 | (3.1)–(3.10) | `partition_function_projection_and_jordan_wigner.ts`：`def_jordan_wigner_Z_matrices`、`def_jordan_wigner_Y_matrices`、`global_spin_flip_jordan_wigner_representation`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）、`V1_in_Z_Y_epsilon`、`V2_in_Z_Y`。`eigenvalue_problem_reduction_to_A_theta.ts`：`anticommutator_of_Z_and_Y` | 同じ | SML は複素フェルミオン `C_m`、本論文は 2 乗が単位行列の `Z_m, Y_m`。境界項は SML (3.9) の `−(−)^𝔑(C_M^†−C_M)(C_1^†+C_1)` が本論文の `−εY_M Z_1` に当たる。SML は `V_2`（行の中の結合）に、本論文は `V_1` に境界項が付く（名前の入れ替わりによるもので中身は同じ） |
| 偶奇の保存と 2 つの部分空間 | (3.11)–(3.13) | (+) 側：同ファイル `epsilon_commutes_with_V1`（2026-12-07 に参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ退避）、`epsilon_commutes_with_V2`、`V1_restriction_to_eigenspaces`、`def_H1_plus`、`def_V_plus`、`def_epsilon_projectors`、`symmetrized_transfer_matrix_on_sectors`（`WP^{(+)} = V^{(+)}P^{(+)}`）。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`def_odd_eigenvectors_of_epsilon`（`𝓕^{(−)}`）、`def_H1_minus`、`def_V1_minus`、`epsilon_commutes_with_H1_minus`、`V1_restriction_to_odd_eigenspace`、`def_epsilon_minus_projector`、`epsilon_projectors_sum_to_identity`、`def_V_minus`、`symmetrized_transfer_matrix_on_minus_sector`（`WP^{(−)} = V^{(−)}P^{(−)}`）、`trace_of_W_power_sector_decomposition`（`tr(W^n) = tr((V^{(+)})^nP^{(+)}) + tr((V^{(−)})^nP^{(−)})`） | 同じ | SML は「`V` の固有ベクトルは `V^+` の偶数個と `V^−` の奇数個からなる」を文で述べるだけ。本論文は射影との等式 `WP^{(±)} = V^{(±)}P^{(±)}` として示す |
| 進行波（Fourier 変換） | (3.16)、(3.17) | (+) 側：`eigenvalue_problem_reduction_to_A_theta.ts`：`antiperiodic_exp_sum`、`def_half_integer_checkZ`、`def_half_integer_checkY`、`def_check_index_set`。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`def_theta_integer_momentum`、`def_integer_momentum_hatZ`、`def_integer_momentum_hatY`、`integer_momentum_special_values`、`def_hat_index_set`、`conjugate_index_of_hat_Z_Y` | 同じ | SML は複素フェルミオンを `e^{−iπ/4}` 付きで変換する。本論文は `Z_j, Y_j` を別々に変換する。(+) 側に整数運動量を使わない理由（(+) 側では交換関係が閉じない）は、ノート `integer_momentum_route_not_adopted.ts` の `why_008_applies_only_to_minus_sector` に残る |
| 波数ごとの因子への分解 | (3.18)–(3.21) | (+) 側：`eigenvalue_problem_reduction_to_A_theta.ts`：`def_T_V_plus`、`T_V_plus_is_conjugation`、`T_V_plus_check_Z_Y`、`def_B1_theta_B2`、`factorization_of_A_theta_general`、`T_V_plus_check_Z_Y_via_B1_B2_B1`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`commutator_of_H_minus_and_hat_Z_Y`、`def_T_V_minus`、`T_V_minus_is_conjugation`、`T_actions_on_hat_Z_Y`、`T_V_minus_hat_Z_Y` | 別の道具 | SML は状態空間を `V_q` の積に分ける。本論文は分けず、`V^{(±)}` による共役が Fourier 変換した `(Ž_μ, Y̌_μ)`・`(Ẑ_μ, Ŷ_μ)` を 2×2 行列 `A(θ)` で写すことを示す |
| 2×2 の対角化と `ε_q` | (3.22)–(3.32) | (+) 側：`eigenvalue_problem_diagonalization_and_exponential_form.ts`：`def_gamma1_gamma2_of_theta`、`def_gamma_theta`、`gamma_2_theta_tilde_nonzero`、`eigenvector_of_A_theta_tilde`、`diagonalization_check_P_D`、`det_A_theta_tilde`、`lambda_eq_exp_gamma_theta_tilde`。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`det_A_general_theta`、`eigenvector_of_A_general_theta`、`diagonalization_P_D_general_theta`、`lambda_eq_exp_gamma_general_theta`、`gamma_2_theta_integer_momentum_nonzero`、`diagonalization_of_A_theta_integer_momentum` | 別の道具 | SML の 2×2 は 2 粒子状態の上の行列で固有値 `exp(2K_2 cos q)e^{±ε_q}`。本論文の `A(θ)` は演算子の組に作用し固有値 `e^{±γ(θ)}`。(−) 側は一般の実数 `θ` で述べて `θ_μ` に当てはめる |
| `q = 0, π` の扱い | (3.20)、(3.21)、(3.36) | (+) 側は `θ̃_μ ≠ 0` なので零モードが無く、`M` が奇数のときの `θ̃ = π` も `γ_2(π) ≠ 0` で一般の `μ` と同じに扱う（`gamma_2_theta_tilde_nonzero`）。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`def_zero_mode_energy`、`gamma_at_zero_is_abs_zero_mode_energy`、`gamma_2_at_zero_mode_nonzero_iff`、`A_theta_zero_mode_identity_when_zero_mode_energy_vanishes`、`gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy`、`diagonalization_of_A_theta_zero_mode_signed`、`def_hat_epsilon` | (+) は別の道具、(−) は同じ | (−) 側の零モードは、SML (3.36) の `ε_0` を読み替えた符号つきの `e(0) = 2(K_2^* − K_1)` で対角化する。`M` が偶数のときの `θ_{M/2} = π` は `γ_2(π) ≠ 0` で一般の `μ` と同じに扱う（`gamma_2_theta_integer_momentum_nonzero`） |
| Bogoliubov–Valatin 変換 | (3.33)–(3.35) | (+) 側：同ファイル：`def_check_fermi`、`anticommutator_of_check_psi`、`periodicity_of_check_fermi`、`commutation_V_plus_check_psi`、`def_check_number_operator`。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`def_hat_P`、`def_hat_fermi`、`periodicity_of_hat_fermi`、`anticommutator_of_hat_psi`、`commutation_V_minus_hat_psi`、`def_hat_number_operator` | 同じ役割 | `ň_μ = ψ̌_μ^†ψ̌_{M+1−μ}`・`n̂_μ = ψ̂_μ^†ψ̂_{μ̄}` は SML の `1 − ξ^†ξ` に当たる（1 節の表） |
| 指数表示と定数 | (3.37)、(3.38) | (+) 側：同ファイル：`def_check_Vprime`、`T_V_plus_eq_T_check_Vprime`、`V_plus_eq_c_check_Vprime`、`V_plus_eq_c_exp_sum_gamma_check_number_operator`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）。`eigenvalue_problem_eigenvalues_of_V_plus.ts`：`constant_c_value_even_sector`。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`def_hat_Vprime`、`T_V_minus_eq_T_hat_Vprime`、`V_minus_eq_c_hat_Vprime`、`constant_c_value_odd_sector` | 別の道具 | SML は `Σ cos q = 0` で定数を直接出す。本論文は「共役が同じなら定数倍を除いて一致」を示し、定数 `c = (2 sinh 2K_2)^{M/2}` をトレースと正定値性で決める |
| `V^±` の全固有値 | (3.38) | (+) 側：`eigenvalue_problem_eigenvalues_of_V_plus.ts`：`check_joint_eigenspace_decomposition`（射影 `Q̌_ε` もこの主張の中で定める）、`eigenvalues_of_check_Vprime`、`eigenvalues_of_V_plus`。(−) 側：`eigenvalue_problem_minus_sector_diagonalization.ts`：`hat_joint_eigenspace_decomposition`、`hat_X_in_number_operators`、`eigenvalues_of_hat_Vprime`、`eigenvalues_of_V_minus` | 同じ | 本論文は `2^M` 個の固有値 `Λ̌_ε`・`Λ̂_ε` を、1 次元の同時固有空間 `im Q̌_ε`・`im Q̂_ε` ごとに全部挙げる。(−) 側の零モードの係数は符号つきの `e(0)` |
| 選択則（`V^+` 側） | (3.38) の直後 | `eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`：`epsilon_anticommutes_with_check_Z_Y`、`epsilon_eigenvalue_on_check_Q`、`trace_of_epsilon_V_plus`、`trace_of_epsilon_V_plus_via_check_eigenvalues`、`max_eigenvector_in_even_sector` | 別の道具 | 本論文は `εQ̌_ε = (−1)^{M+|ε|} Q̌_ε` を示す（`ň_μ = 0` の数が偶数なら `𝓕^{(+)}`）。全体の符号を、スピンの和で計算した `tr(εV^{(+)}) = (2e^{−K_2}cosh K_1)^M + (2e^{K_2}sinh K_1)^M > 0` から決める。SML は Bogoliubov の対の構造から述べる |
| `V^+` の最大固有値 | (3.39)、(3.41) | `eigenvalue_problem_diagonalization_and_exponential_form.ts`：`gamma_theta_tilde_mu_positive`。`eigenvalue_problem_eigenvalues_of_V_plus.ts`：`max_eigenvalue_of_V_plus_simple`。`thermodynamic_limit_column_limit_and_closed_form.ts`：`c_plus_equals_Lambda_half_integer` | 同じ | 本論文は単純固有値であることと、`c_+(M) = Λ^{(1/2)}_M` を示す |
| 選択則（`V^−` 側）と `V^−` の最大固有値 | (3.42) と直後の段落 | `eigenvalue_problem_minus_sector_selection_rule.ts`：`trace_of_epsilon_V_minus`、`epsilon_anticommutes_with_hat_Z_Y`、`epsilon_eigenvalue_on_hat_Q`、`hat_Q_image_sector_by_eta`、`trace_of_epsilon_V_minus_via_hat_eigenvalues`、`selection_rule_of_V_minus_off_critical_point`、`selection_rule_of_V_minus_at_critical_point`、`gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`、`def_odd_sector_eigenvalues_of_V_minus`、`max_odd_sector_eigenvalue_of_V_minus`、`value_of_max_odd_sector_eigenvalue_of_V_minus` | 選択則は別の道具、最大固有値は同じ | 選択則は (+) 側と同じく、スピンの和で計算した `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` と固有値の側の式を比べて決める。`e(0) ≠ 0` では `n̂_μ = 0` の数が奇数の `im Q̂_ε` が `𝓕^{(−)}` に入り、SML の「`V^−` は奇数個」と同じ形になる。臨界点では零モードの成分だけが違う二つの `ε` のちょうど一方が入る。`𝓕^{(−)}` に固有ベクトルを持つ `V^{(−)}` の固有値の最大は `Λ^{(0)}_M exp(−(e(0) + |e(0)|)/2)`（SML (3.42) の `T > T_c` で真空が許されないことに当たる） |
| `W` の全固有値 | (3.38) と選択則 | `eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`：`def_plus_sector_weight_of_check_Q`、`def_minus_sector_weight_of_hat_Q`、`count_of_plus_sector_weights`、`count_of_minus_sector_weights`、`full_spectrum_of_symmetrized_transfer_matrix`、`eigenspace_of_W_is_image_of_eigenprojector`、`trace_of_eigenprojector_of_W_is_multiplicity`、`sum_of_plus_and_minus_sector_weights`、`sum_of_multiplicities_over_distinct_eigenvalues_of_W`。重みの明示式と重み付き射影和の式は、後続の証明で使わないため参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した | 同じ | `W` の固有値の全体を、`𝓕^{(+)}` 側の `Λ̌_ε`（重み 1 が `2^{M−1}` 個）と `𝓕^{(−)}` 側の `Λ̂_ε`（重み 1 が `2^{M−1}` 個）の和集合として一つの主張（`full_spectrum_of_symmetrized_transfer_matrix`）にする。重複を込めた `2^M` 個は一つの主張にせず、固有値 `λ` の固有空間が射影 `Π_λ` の像であること、`tr Π_λ` が重複度 `m_λ` であること、相異なる固有値にわたる `m_λ` の和が `2^M` であることの主張に分けて述べる |
| 有限の格子での `Z` の 4 項の式 | 対応する式は無い（Kaufman の主結果。(5.21) の前は `tr V^N` を上下から挟むだけ） | 同ファイル：`trace_of_W_power_via_full_spectrum`、`trace_of_W_power_four_term_formula`、`partition_function_four_term_formula` | 本論文と Kaufman だけ | 零モードは符号つきの `e(0)` で書く |
| 最大固有値の漸近縮退 | (3.43) | `thermodynamic_limit_column_limit_and_closed_form.ts`：`onsager_free_energy_expression`（`(1/M) log Λ^{(δ)}_M` の極限が `δ` に依らない） | 一部同じ | 本論文が示すのは `(1/M) log` の極限の一致だけで、`Λ^{(0)}_M / Λ^{(1/2)}_M → 1`（SML の「指数関数的に小さい差」）は無い |
| 自由エネルギー | (3.44) | 同ファイル：`c_between_Lambda_half_and_twice_Lambda_half`、`onsager_exact_solution` | 別の道具 | SML は最大固有値が `Λ_0` であることを使う。本論文は `Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M`（上からの評価は `W` の成分の正値性による）で挟み、(−) 側を使わない |
| `c_−(M) ≤ c_+(M)` | 対応する式は無い（(3.42) の直後の議論が同じ結論を含む） | ノート `minus_sector_not_adopted.ts` の `sector_decomposition_of_rayleigh_sup`、`abs_vector_moves_to_even_sector`、`c_minus_le_c_plus`、`c_equals_c_plus` | ノート | ノートは成分の絶対値を取る議論（成分の非負性）で Rayleigh 商の上限の不等号だけを示す。本文は `𝓕^{(−)}` の側を固有値で述べ（`value_of_max_odd_sector_eigenvalue_of_V_minus`）、Rayleigh 商の上限 `c_−(M)` がその値に等しいことは述べない（閉形式に要らないため） |
| 臨界点と比熱 | (3.40) と文献への参照 | `critical_point_and_log_divergence.ts`：`critical_condition_c1_eq_s1_c2`、`critical_point_iff_kappa_zero`、`second_derivative_log_divergence`、`specific_heat_log_divergence` | 本論文だけ | SML は比熱の対数発散を他の文献に任せる |
| 2 点相関、Toeplitz 行列式 | (4.1)–(4.18) | なし | 無い | |
| 自発磁化 | (5.1)–(5.34') | なし | 無い | 論文のゴールの外。`⟨Ψ_0^+|σ^x_m|Ψ_{k=0}^−⟩` を使い、`𝓕^{(−)}` の側の最大固有ベクトル（本文では `max_odd_sector_eigenvalue_of_V_minus` の `im Q̂_{(1,…,1,0)}`）を要する |

## 4. `V^{(−)}` の対角化と全固有値について

段の作業の前に SML にあって本文に無かったものを、本文の固有値問題の部の最後の三章（`eigenvalue_problem_minus_sector_diagonalization.ts`・
`eigenvalue_problem_minus_sector_selection_rule.ts`・`eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`）へ足した。4.1 は足す前に数値で確かめた記録、
4.2 は足したものと本文のラベル、4.3 はいまも本文に無いものである。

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
【ファイル】`(K_1, K_2) = (0.05, 0.1)` で `c_−(M)/Λ^{(0)}_M = 0.1102` となり `c_−(M) = Λ^{(0)}_M` が成り立たないことは、
参照用ノート `thermodynamic_limit_column_limit_and_closed_form_remarks.ts`（`c_between_Lambda_half_and_twice_Lambda_half` の注記）に記録してある。
この値は SML の (3.42) の直後の議論（`T > T_c` で `V^−` の真空は偶数個なので許されない）で説明がつき、`e^{−γ(0)}` そのものである。
上の二つの式は、`𝓕^{(−)}` に固有ベクトルを持つ `V^{(−)}` の固有値の最大として、本文の `value_of_max_odd_sector_eigenvalue_of_V_minus` で証明した
（`Λ^{(0)}_M exp(−(e(0) + |e(0)|)/2)`）。ただし、Rayleigh 商の上限としての `c_−(M)`（`def_sector_rayleigh_sup`）がこの値に等しいことは本文に置いていない。

### 4.2 本文に足したもの

- `𝓕^{(−)}`、`P^{(−)}`、`V_1^{(−)}`、`V^{(−)}`、`WP^{(−)} = V^{(−)}P^{(−)}`、`tr(W^n) = tr((V^{(+)})^nP^{(+)}) + tr((V^{(−)})^nP^{(−)})`
  （`def_odd_eigenvectors_of_epsilon`、`def_epsilon_minus_projector`、`def_V1_minus`、`V1_restriction_to_odd_eigenspace`、`def_V_minus`、
  `symmetrized_transfer_matrix_on_minus_sector`、`trace_of_W_power_sector_decomposition`）。【ファイル】
- 整数運動量の Fourier 変換から `V^{(−)}` の全空間での固有値まで。記法は (+) 側に揃え、`μ = 1,…,M`、対は `μ ↔ M−μ`（`def_hat_index_set`）、
  数演算子と射影は `n̂_μ`・`Q̂_ε`（`def_hat_number_operator`、`hat_joint_eigenspace_decomposition`）、固有値は
  `Λ̂_ε = c·exp(Σ_μ ε̂_μ(ε_μ − ½))`（`eigenvalues_of_V_minus`。`ε̂_μ` は `def_hat_epsilon`）。【ファイル】
- 零モードの符号 `e(0) = 2(K_2^* − K_1)`（`def_zero_mode_energy`）と、臨界点 `e(0) = 0` で `A(θ_M) = I` になる扱い
  （`A_theta_zero_mode_identity_when_zero_mode_energy_vanishes`、`diagonalization_of_A_theta_zero_mode_signed`）。零モードを符号つきで持つので、
  添字集合が臨界点で変わることも、`γ(0) = |e(0)|` で規則が温度の側で入れ替わることも無い。【ファイル】
- `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M`（`trace_of_epsilon_V_minus`）と、それによる選択則
  （`selection_rule_of_V_minus_off_critical_point`：`e(0) ≠ 0` で `η̂_ε = (−1)^{M−|ε|}`、`selection_rule_of_V_minus_at_critical_point`：
  臨界点では零モードの成分だけが違う二つの `ε` のちょうど一方が `𝓕^{(−)}` に入る）。【ファイル】
- `𝓕^{(−)}` に固有ベクトルを持つ `V^{(−)}` の固有値の最大とその値（`max_odd_sector_eigenvalue_of_V_minus`、`value_of_max_odd_sector_eigenvalue_of_V_minus`）。【ファイル】
- `W` の固有値の全体（`full_spectrum_of_symmetrized_transfer_matrix`）と、重複を込めた `2^M` 個の数え方（`trace_of_eigenprojector_of_W_is_multiplicity`、`sum_of_multiplicities_over_distinct_eigenvalues_of_W`）、有限の格子での `Z` の 4 項の式（`partition_function_four_term_formula`）。【ファイル】
- SML・Kaufman との対応の節は `chapter_organization.ts` の「Schultz–Mattis–Lieb と Kaufman の方法との対応」
  （`chapter_organization_correspondence_sources_and_symbols` から）。【ファイル】

### 4.3 いまも本文に無いもの

1. **Rayleigh 商の上限の比較。** `c(M) = max(c_+(M), c_−(M))`、`c_−(M) ≤ c_+(M)`、Rayleigh 商の上限 `c_−(M)` が `𝓕^{(−)}` の側の最大固有値に等しいこと。
   前の二つはノート `minus_sector_not_adopted.ts` にある。閉形式の証明はどれも使わない。【ファイル】
2. **最大固有値の漸近縮退と 2 番目の固有値。** SML (3.43) の「`Λ_0^+` と `Λ_{k=0}^−` の差は指数関数的に小さい」は、
   本文に `Λ^{(0)}_M/Λ^{(1/2)}_M → 1` の形でも無い（SML 自身も証明していない）。
   【推測】4.1 の一覧から、高温側の `W` の 2 番目の固有値は `M` が大きいとき `𝓕^{(−)}` の側の最大固有値で、
   その `𝓕^{(+)}` の側の最大固有値との比は `(Λ^{(0)}_M/Λ^{(1/2)}_M)·e^{−e(0)}` になる。低温側では `Λ^{(0)}_M/Λ^{(1/2)}_M` である。
   相関長に当たる量はこの比から出るが、SML は相関長の式を書いていない。
3. **SML II.C、IV、V 節の内容**（縮約密度演算子による導出、2 点相関の Toeplitz 行列式、自発磁化）。論文のゴールの外である。
