# Kaufman 1949 と我々の論文の対応

## 書誌情報と、本文をどこから読んだか

- B. Kaufman, "Crystal Statistics. II. Partition Function Evaluated by Spinor Analysis",
  Phys. Rev. **76**, 1232–1243 (1949). DOI: [10.1103/PhysRev.76.1232](https://doi.org/10.1103/PhysRev.76.1232)
- **全文は入手できなかった。** 探した所と結果:
  - APS の PDF（`https://journals.aps.org/pr/pdf/10.1103/PhysRev.76.1232`）は 403 を返した（購読が要る）。
  - OpenAlex・Semantic Scholar・Crossref の書誌 API は、いずれも open access の版が無い（`closed`）と返した。
  - Internet Archive の検索は 0 件だった。Web 検索でも、大学・個人のサイトに置かれた PDF は見つからなかった。
- 読めた範囲:
  - **UCLA の CWP のページ**（<http://cwp.library.ucla.edu/articles/kaufman/crystal_statistics_ii/crystal_statistics_ii.html>）。
    原著の序文と第1節「Setting Up the Matrix Problem」の式 (1)〜(9) を転記している。式は画像で読んだ。
    第2節以降は載っていない。
  - **二次文献**:
    - O. A. Ağırbaş ほか, "Ising 100: review of solutions", [arXiv:2504.09661](https://arxiv.org/abs/2504.09661)
      の第6章「Partition Function Evaluated by Spinor Analysis」。Kaufman の論文を節ごとに追った解説で、
      式番号はこの解説の番号（6.1〜6.105）である。以下「解説 (6.xx)」と書く。
    - B. Kastening, "Simplifying Kaufman's Solution of the Two-Dimensional Ising Model",
      [arXiv:cond-mat/0111380](https://arxiv.org/abs/cond-mat/0111380)（Phys. Rev. E 64, 066106）と、
      その長い版 [arXiv:cond-mat/0104398](https://arxiv.org/abs/cond-mat/0104398)。以下「Kastening (式番号)」は長い版の番号。
    - R. J. Baxter, [arXiv:1103.3347](https://arxiv.org/abs/1103.3347)（H, H', H* の定義の確認にだけ使った）。

以下では根拠の種類を次の印で区別する。

- 【原著】UCLA の転記で Kaufman の式を読んで確かめたこと。
- 【二次】二次文献の記述による。Kaufman 自身の式番号・記号は確かめていない。
- 【ファイル】我々の `structured-latex/` のファイルで確かめたこと。
- 【数値】小さな格子で数値計算して確かめたこと（純 Python で $2^M\times2^M$ 行列を作り、
  $M_{\mathrm{col}}=3,4$、$N_{\mathrm{row}}=2,3$、$(K_1,K_2)=(0.05,0.1),(0.3,0.5),(0.6,0.7)$ の 12 通りで、
  全配置の和と比べた。前の2組は高温側 $\sinh2K_1\sinh2K_2<1$、最後の組は低温側）。
- 【推測】上のどれでも確かめていないこと。

## 記号の対応

| Kaufman | 我々の論文 | 根拠 |
| --- | --- | --- |
| 1行のサイト数 $n$ | $M_{\mathrm{col}}$（以下 $M$） | 【原著】(3)(4)、【ファイル】`def_lattice_size` |
| 行数 $m$ | $N_{\mathrm{row}}$（以下 $N$） | 同上 |
| 行の中の結合 $H'$（対角な $V_2$ に入る） | $K_1$（対角な $V_1$ に入る） | 【原著】(4)、【ファイル】`first_transfer_matrix_pauli_form` |
| 行の間の結合 $H$、双対 $H^*$（$e^{-2H}=\tanh H^*$） | $K_2$、双対 $K_2^*$（$\tanh K_2=e^{-2K_2^*}$） | 【原著】(7)、【ファイル】`def_second_dual_coupling_constant` |
| $s=\sigma^z$, $C=\sigma^x$ | $\sigma^z,\sigma^x$ | 【原著】(6) |
| $V_2=\exp(H'\sum_r s_rs_{r+1})$ | $V_1=\exp(K_1\sum_m\sigma^z_m\sigma^z_{m+1})$ | 【原著】(4) |
| $V_1=(2\sinh2H)^{n/2}\exp(H^*\sum_r C_r)$ | $V_2=(2\sinh2K_2)^{M/2}\exp(K_2^*\sum_m\sigma^x_m)$ | 【原著】(4) |
| $Z=\mathrm{trace}(V_2V_1)^m$ | $(Z)_{\mathbb C}=\mathrm{tr}((V_1V_2)^N)$ | 【原著】(3)、【ファイル】`partition_function_via_transfer_matrix` |
| $\Gamma_{2r-1}=X_1\cdots X_{r-1}Z_r$, $\Gamma_{2r}=X_1\cdots X_{r-1}Y_r$ | $Z_r=\sigma^x_1\cdots\sigma^x_{r-1}\sigma^z_r$, $Y_r=\sigma^x_1\cdots\sigma^x_{r-1}\sigma^y_r$ | 【二次】解説 (6.18)、【ファイル】`def_jordan_wigner_Z_matrices` ほか |
| 対合 $U$（$P_\pm=\frac12(1\pm U)$） | 全スピン反転 $\varepsilon=\sigma^x_1\cdots\sigma^x_M$（$P^{(\pm)}=\frac12(I\pm\varepsilon)$） | 【二次】解説 (6.41)(6.44)：基底を替えた $U'=Z_1\cdots Z_n$ は元の基底で $X_1\cdots X_n$ |
| $V^\pm=P_\pm V$ | $V^{(\pm)}$ は境界項の符号を替えた全空間の行列で、$WP^{(\pm)}=V^{(\pm)}P^{(\pm)}$ | 【二次】解説 (6.41)、【ファイル】`symmetrized_transfer_matrix_on_sectors`、`symmetrized_transfer_matrix_on_minus_sector` |
| 奇数の $k=2\mu-1$ の $\gamma_{2\mu-1}$（$V^+$ 側） | $\gamma(\tilde\theta_\mu)$, $\tilde\theta_\mu=\pi(2\mu-1)/M$ | 【二次】解説 (6.54)(6.73)、【数値】 |
| 偶数の $k=2r$ ($r=1,\dots,n-1$) の $\gamma_{2r}$（$V^-$ 側） | $\gamma(\theta_r)$, $\theta_r=2\pi r/M$（`def_theta_integer_momentum`） | 同上 |
| $\gamma_0=2(H'-H^*)$（符号つき） | $\kappa=2K_1-2K_2^*$（`def_kappa`）$=-e(0)$（`def_zero_mode_energy` の $e(0)=2(K_2^*-K_1)$）。$\gamma(0)=\lvert e(0)\rvert=\lvert\kappa\rvert$ | 【二次】【数値】、下の「$\gamma_0$ の符号」 |

注意が要る差異:

- **添字 1, 2 が逆である。** Kaufman の $V_2$（対角）が我々の $V_1$、Kaufman の $V_1$ が我々の $V_2$ に当たる。
- **対称化の向き。** 我々は $W=V_1^{1/2}V_2V_1^{1/2}$、$V^{(+)}=(V_1^{(+)})^{1/2}V_2(V_1^{(+)})^{1/2}$ と、
  対角な（$\sigma^z\sigma^z$ の）因子の平方根で挟む【ファイル】。二次文献は2つとも $\sigma^x$ 側の因子の平方根で挟む
  （解説 6.5.1 の $V_0=V_b^{1/2}V_aV_b^{1/2}$、Kastening (25) の $V=V_a^{1/2}V_bV_a^{1/2}$）【二次】。
  Kaufman 本文がどちらで挟むかは確かめていない。どちらも相似なので固有値は同じで、$2\times2$ 行列の成分と固有ベクトルが違う。
- **$Z$ の前係数。** UCLA の転記の (9) は $Z=(2\sinh2H)^{n/2}\,\mathrm{trace}(V_2V_1)^m$ と指数が $n/2$ である【原著】。
  (4)(8) から $V_1$ が $m$ 回現れるので $mn/2$ になるはずで、解説 (6.55) も $nm/2$ と書く。
  転記の誤りか原著の誤植かは確かめていない。

## Kaufman の論文の構成と主要な式

第1節だけが【原著】で、第2節以降は解説の節立て（6.2〜6.6）に沿って書く【二次】。Kaufman 自身の節題と式番号は確かめていない。

1. **行列問題の設定**（原著 §1、【原著】）。$Z=\sum e^{n_cH+n_c'H'}$、行配置 $v_i$ と $E_c=\sum E(v_i)+\sum E(v_i,v_{i+1})$
   （行の間も周期境界）、(1)(2) で $V_1,V_2$ を定め、(3) $Z=\mathrm{trace}(V_2V_1)^m$、(4)〜(7) で Pauli 行列表示と $H^*$、
   (8) で前係数を外した $V_1=\exp(H^*B)$、(9) $Z=(2\sinh2H)^{\cdot}\sum_i\lambda_i^m$。序文は「$V$ は $2n$ 次元回転の $2^n$ 次元 spin 表現の像であり、
   回転の固有値から $V$ の固有値が分かる」「対称性で $n$ 個の平面回転の積に帰着し、$n$ 個の二次方程式を解く」と方針を述べる。
2. **回転群の spin 表現**（解説 6.2）。反可換な $2n$ 個の $\Gamma_k$（6.16〜6.18）、その積 $2^{2n}$ 個が全行列を張ること、
   $S\Gamma_kS^{-1}=\sum_lo_{lk}\Gamma_l$ で回転 $o$ と spin 表現 $S(o)$ を結ぶこと、$S(o)$ が定数倍を除いて決まること、
   平面回転 $\exp(\frac\theta2\Gamma_a\Gamma_b)$ の固有値が $e^{\pm i\theta/2}$ で、可換な $n$ 個の平面回転の積の固有値が
   $\exp(\frac i2(\pm\theta_1\pm\cdots\pm\theta_n))$ であること（6.29〜6.33）。
3. **転送行列の spinor 解析**（解説 6.3〜6.4）。$V_b=\prod_r\exp(ib'\Gamma_{2r-1}\Gamma_{2r})$、
   $V_a=\prod_{r=1}^{n-1}\exp(-ia\Gamma_{2r+1}\Gamma_{2r})\cdot\exp(ia\Gamma_1\Gamma_{2n})$ で、最後の因子が境界項（6.40）。
   $U$ と $P_\pm$、$V^\pm=P_\pm V$（6.41）。基底を替えると $U'$ が対角になり $V$ がブロック対角になる（6.42〜6.44）。
   $V^\pm$ を対角化する回転 $T^\pm$ は $T^+:U'\mapsto U'$、$T^-:U'\mapsto-U'$（6.45〜6.51）。
   結論は、$V^-$ の固有値が $\exp\frac12(\pm\gamma_0\pm\gamma_2\pm\cdots\pm\gamma_{2n-2})$、$V^+$ の固有値が
   $\exp\frac12(\pm\gamma_1\pm\gamma_3\pm\cdots\pm\gamma_{2n-1})$ で、**どちらも負号が偶数個のものだけを残す**（6.52〜6.54、6.90〜6.91）。
4. **分配関数**（解説 6.5）。
   $$Z=\tfrac12(2\sinh2H)^{mn/2}\Bigl[\prod_{r=1}^{n}2\cosh\tfrac m2\gamma_{2r-1}+\prod_{r=1}^{n}2\sinh\tfrac m2\gamma_{2r-1}
   +\prod_{r=0}^{n-1}2\cosh\tfrac m2\gamma_{2r}+\prod_{r=0}^{n-1}2\sinh\tfrac m2\gamma_{2r}\Bigr]$$
   （6.56〜6.57。解説は $\gamma_{2r}$ の範囲を $2,\dots,2n$ と書く所もあるが、$\gamma_{2n}=\gamma_0$）。
5. **$\gamma_k$ の具体的な計算**（解説 6.5.1）。$V_0^\pm$ は角に $\mp B^\dagger$ を持つブロック巡回行列（6.60）。
   $\phi=(zu,z^2u,\dots,z^nu)/\sqrt n$ を仮定すると $z^n=\mp1$ で閉じ、$z_k=e^{i\pi k/n}$ の奇数 $k$ が $V^+$、偶数 $k$ が $V^-$ に当たる（6.62〜6.72）。
   $2\times2$ 行列 $M_k$ は $\det M_k=1$ で、
   $$\cosh\gamma_k=\cosh2H'\cosh2H^*-\sinh2H'\sinh2H^*\cos\frac{\pi k}{n}$$
   （6.73〜6.78、Kastening (91)）。双曲三角形の角 $\delta_k,\delta_k^*$ で $M_k$ を書き（6.79〜6.80）、固有ベクトル（6.81）、
   それを並べた $E^\pm$（6.82〜6.83）、直交行列 $T^\pm$ と $T^-$ が $\det T^-=-1$ であること（6.84〜6.87）。
6. **最大固有値と熱力学極限**（解説 6.6）。$\lambda^+_{\max}=\exp\frac12(\gamma_1+\gamma_3+\cdots)$、$\lambda^-_{\max}=\exp\frac12(\gamma_0+\gamma_2+\cdots)$
   （6.92〜6.93）。$\gamma_0$ は臨界点で符号を変え、大きな $n$ で $T<T_c$ なら $\lambda^-_{\max}\approx\lambda^+_{\max}$（二重縮退）、
   $T>T_c$ なら $\lambda^-_{\max}\ll\lambda^+_{\max}$。等方的な場合の臨界点 $\sinh^2 2H_c=1$（6.97）。
   $T<T_c$ の $Z$ に係数 $1<\eta<2$ が付く（6.103〜6.105）。双対変換 $D$（6.36〜6.39）もこの論文にある。

### $\gamma_0$ の符号

- Kaufman は $\gamma_0$ を符号つきで扱い、$\gamma_0=2(H'-H^*)$（低温で正、高温で負）とする【二次】。根拠は2つある。
  解説 (6.99) 前後が「$\gamma_0$ は臨界点で符号を変え、大きな $n$ で $T<T_c$ なら $\gamma_1$、$T>T_c$ なら $-\gamma_1$」と書く。
  Kastening は $\gamma_0$ を逆符号 $2(\bar a-b)$（我々の記号で $2(K_2^*-K_1)$）に取り、
  「$Z$ の最後の項の符号が Kaufman と逆になるのはこの規約の違いによる」と書く（Kastening (146) の後）。
- 【数値】上の4項の式は、我々の記号で $\gamma_{2\mu-1}\to\gamma(\tilde\theta_\mu)$、$\gamma_{2r}\to\gamma(2\pi r/M)$ $(r\ge1)$、
  **$\gamma_0\to\kappa=2K_1-2K_2^*$（符号つき）** と置くと、12 通りすべてで全配置の和と小数第6位まで一致した。
  最後の項の符号を負にした式は、すべての組で一致しなかった。
- 我々の $\gamma(\theta)=\mathrm{arccosh}(\cdots)\ge0$ なので $\gamma(0)=\lvert\kappa\rvert$ である【ファイル】`def_gamma_theta`、`gamma_kappa_identity`。
  したがって **Kaufman の $\gamma_0$ は、低温側（$K_1>K_2^*$、すなわち $\sinh2K_1\sinh2K_2>1$）で $\gamma(0)$、高温側で $-\gamma(0)$ に等しい。**
  臨界点の章の $\kappa$（`def_kappa`）が Kaufman の $\gamma_0$ そのものである。

## 対応表

対応の種類: **同じ** / **別の道具**（同じ結論を我々の道具で示す） / **ノート**（本文に無く `structured-latex/notes/` にある） / **無い**。
ファイル名は `structured-latex/content/` の下、ノートは `structured-latex/notes/` の下。

| Kaufman の段 | 我々の対応ブロック（ファイル: label） | 種類 | 差異 |
| --- | --- | --- | --- |
| §1 (1)〜(3)：$Z$ と転送行列 | `partition_function_transfer_matrix_representation.ts`: `def_partition_function_2d_ising`, `def_transfer_matrix`, `partition_function_via_transfer_matrix` | 同じ | 添字 1, 2 が逆。我々は実数の $Z$ を $\mathbb C$ へ送ってから等号で結ぶ |
| §1 (4)〜(8)：Pauli 表示と $H^*$ | 同ファイル: `first_transfer_matrix_pauli_form`, `second_transfer_matrix_pauli_form`, `def_second_dual_coupling_constant`, `two_by_two_transfer_identity`, `def_second_transfer_matrix_prefactor`, `partition_function_via_pauli_transfer_matrices`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した） | 同じ | Kaufman は (8) で前係数を外し、我々は $V_2$ に残す |
| $\Gamma$ 行列と反交換 | `partition_function_projection_and_jordan_wigner.ts`: `def_jordan_wigner_Z_matrices`, `def_jordan_wigner_Y_matrices`；`eigenvalue_problem_reduction_to_A_theta.ts`: `anticommutator_of_Z_and_Y` | 同じ | 行列は解説の $\Gamma$ と同一【二次】。我々は回転群の生成元として導入せず、Jordan–Wigner 行列として導入する |
| $\Gamma$ の積が全行列を張る、spin 表現は定数倍を除いて一意 | `eigenvalue_problem_diagonalization_and_exponential_form.ts`: `Z_Y_generate_algebra`, `V_plus_eq_c_check_Vprime` | 別の道具 | 我々は「$Z,Y$ を含む最小の部分代数が全行列」から、共役が等しい2つの行列が定数倍で一致することを出す |
| $V$ を回転 $R$ の spin 表現として書く | `partition_function_projection_and_jordan_wigner.ts`: `V1_in_Z_Y_epsilon`, `V2_in_Z_Y`, `V_plus_exponential_form`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）；`eigenvalue_problem_reduction_to_A_theta.ts`: `exp_X_Y_exp_-X`, `def_T_V_plus`, `T_V_plus_is_conjugation`, `T_actions_on_check_Z_Y` | 別の道具 | Kaufman の回転 $R$ は、我々の共役写像 $T_{(V^{(+)})}$ を $Z_j,Y_j$ の張る $2M$ 次元の空間に制限したものに当たる。我々は回転群・Lie 代数を使わず、$\exp(X)Y\exp(-X)$ を級数で計算する |
| $U$, $P_\pm$, $V^\pm$（解説 6.41） | (+): `partition_function_projection_and_jordan_wigner.ts`: `def_global_spin_flip_matrix`, `global_spin_flip_jordan_wigner_representation`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）, `def_epsilon_projectors`, `def_V1_plus`, `def_H1_plus`, `def_V_plus`, `symmetrized_transfer_matrix_on_sectors`。(−): `eigenvalue_problem_minus_sector_diagonalization.ts`: `def_odd_eigenvectors_of_epsilon`, `def_H1_minus`, `def_V1_minus`, `V1_restriction_to_odd_eigenspace`, `def_epsilon_minus_projector`, `def_V_minus`, `symmetrized_transfer_matrix_on_minus_sector` | 別の道具 | 我々の $H_1^{(+)}=\sum_{m<M}Y_mZ_{m+1}-Y_MZ_1$、$H_1^{(-)}=\sum_{m<M}Y_mZ_{m+1}+Y_MZ_1$。Kaufman の $V^\pm=P_\pm V$ に対し、我々は境界項の符号を替えた全空間の行列 $V^{(\pm)}$ と $WP^{(\pm)}=V^{(\pm)}P^{(\pm)}$ で書く |
| $Z$ を2つのセクターの和に分ける | `eigenvalue_problem_minus_sector_diagonalization.ts`: `trace_of_W_power_sector_decomposition` | 同じ | $\mathrm{tr}(W^n)=\mathrm{tr}((V^{(+)})^nP^{(+)})+\mathrm{tr}((V^{(-)})^nP^{(-)})$ の形 |
| $z^n=\mp1$ の仮定（6.62〜6.72）：$V^+$ は奇数 $k$、$V^-$ は偶数 $k$ | (+): `eigenvalue_problem_reduction_to_A_theta.ts`: `def_half_integer_checkZ`, `def_half_integer_checkY`, `half_integer_phase_antiperiodicity`, `commutator_of_H_and_check_Z_Y`, `T_V_plus_check_Z_Y_via_B1_B2_B1`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）。(−): `eigenvalue_problem_minus_sector_diagonalization.ts`: `def_theta_integer_momentum`, `def_integer_momentum_hatZ`, `def_integer_momentum_hatY`, `integer_momentum_phase_periodicity`, `def_hat_index_set`, `commutator_of_H_minus_and_hat_Z_Y`, `T_V_minus_hat_Z_Y` | 別の道具 | Kaufman は $2n\times2n$ 回転行列の固有ベクトルを仮定で求め、我々は行列 $Z_j,Y_j$ を離散 Fourier 変換して交換関係を計算する。運動量の対応は $k=2\mu-1\leftrightarrow\tilde\theta_\mu$、$k=2r\leftrightarrow\theta_r=2\pi r/M$（$\mu,r=1,\dots,M$）で、零モード $\theta_M=2\pi$ が $k=0$ に当たる。(+) 側に整数運動量を使わない理由は、ノート `integer_momentum_route_not_adopted.ts` の `why_008_applies_only_to_minus_sector` に残る |
| $M_k$、$\det=1$、$\cosh\gamma_k$（6.73〜6.78） | `eigenvalue_problem_reduction_to_A_theta.ts`: `def_A_theta`, `def_B1_theta_B2`, `factorization_of_A_theta_general`；`eigenvalue_problem_diagonalization_and_exponential_form.ts`: `def_gamma1_gamma2_of_theta`, `det_A_theta_tilde`, `def_gamma_theta`, `lambda_eq_exp_gamma_theta_tilde`；`eigenvalue_problem_minus_sector_diagonalization.ts`: `det_A_general_theta`, `lambda_eq_exp_gamma_general_theta`, `def_zero_mode_energy`, `def_hat_epsilon` | 同じ | 我々の $A(\theta)=B_1(\theta)B_2B_1(\theta)$ は対称化の向きが違うので成分が違うが、トレースは同じ。$\gamma=\mathrm{arccosh}\ge0$ で、零モードだけを符号つきの $e(0)=-\kappa$ で持つ（Kaufman の $\gamma_0$ は $-e(0)$） |
| 双曲三角形の角 $\delta_k$ と固有ベクトル（6.79〜6.81） | `eigenvalue_problem_diagonalization_and_exponential_form.ts`: `relation_of_gamma_2_theta_tilde`, `eigenvector_of_A_theta_tilde`, `diagonalization_check_P_D`；`eigenvalue_problem_minus_sector_diagonalization.ts`: `relation_of_gamma_2_general_theta`, `eigenvector_of_A_general_theta`, `diagonalization_P_D_general_theta`, `diagonalization_of_A_theta_integer_momentum`, `diagonalization_of_A_theta_zero_mode_signed` | 別の道具 | 我々は非対角成分 $\gamma_2(\theta)$ の偏角で書く |
| $T^\pm$ と $S(T^\pm)$ による対角化（6.84〜6.87） | (+): 同ファイル: `def_check_fermi`, `anticommutator_of_check_psi`, `commutation_V_plus_check_psi`, `def_check_Vprime`, `T_V_plus_eq_T_check_Vprime`, `V_plus_eq_c_check_Vprime`, `def_check_number_operator`, `V_plus_eq_c_exp_sum_gamma_check_number_operator`（最終定理に繋がらないので参照用ノート `claims_unused_by_chapter_goals_not_adopted.ts` へ移した）；`eigenvalue_problem_eigenvalues_of_V_plus.ts`: `constant_c_value_even_sector`。(−): `eigenvalue_problem_minus_sector_diagonalization.ts`: `def_hat_fermi`, `anticommutator_of_hat_psi`, `commutation_V_minus_hat_psi`, `def_hat_Vprime`, `T_V_minus_eq_T_hat_Vprime`, `V_minus_eq_c_hat_Vprime`, `def_hat_number_operator`, `constant_c_value_odd_sector` | 別の道具 | 我々は直交行列 $T$ もその spin 表現も作らない。$\check\psi_\mu,\hat\psi_\mu$ と $\check V',\hat V'$ を作り、共役が一致することから $V^{(\pm)}=cV'$、$c$ はトレースで決める。Kaufman は固有ベクトルを具体的に与え、我々は射影 $\check Q_\epsilon,\hat Q_\epsilon$ の像として与える |
| $V^+$ の固有値と「負号が偶数個」の規則（6.54） | `eigenvalue_problem_eigenvalues_of_V_plus.ts`: `check_joint_eigenspace_decomposition`, `eigenvalues_of_V_plus`, `max_eigenvalue_of_V_plus_simple`；`eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`: `epsilon_eigenvalue_on_check_Q`, `trace_of_epsilon_V_plus_via_check_eigenvalues`, `trace_of_epsilon_V_plus`, `max_eigenvector_in_even_sector` | 別の道具、結論は同じ | 我々の `max_eigenvector_in_even_sector` (2) $\varepsilon\check Q_\epsilon=(-1)^{M+\lvert\epsilon\rvert}\check Q_\epsilon$ は、$\epsilon(\mu)=0$ の個数が偶数のとき $\mathcal F^{(+)}$ に入るという主張で、Kaufman の規則と同じ。Kaufman は $U'$ の対角化と $T^+$ が $U'$ を保つことから出し、我々は $\varepsilon=\pm\prod(I-2\check n_\mu)$ の符号を $\mathrm{tr}(\varepsilon V^{(+)})>0$（1次元開鎖のスピン和）で決める |
| $V^-$ の固有値と「負号が偶数個」の規則（6.52〜6.53） | `eigenvalue_problem_minus_sector_diagonalization.ts`: `hat_joint_eigenspace_decomposition`, `eigenvalues_of_hat_Vprime`, `eigenvalues_of_V_minus`；`eigenvalue_problem_minus_sector_selection_rule.ts`: `trace_of_epsilon_V_minus`, `epsilon_eigenvalue_on_hat_Q`, `hat_Q_image_sector_by_eta`, `trace_of_epsilon_V_minus_via_hat_eigenvalues`, `selection_rule_of_V_minus_off_critical_point`, `selection_rule_of_V_minus_at_critical_point` | 別の道具、結論は同じ | 我々は (+) 側と同じく、$\varepsilon$ の符号を $\mathrm{tr}(\varepsilon V^{(-)})=(2e^{-K_2}\cosh K_1)^M-(2e^{K_2}\sinh K_1)^M$（1次元開鎖のスピン和）で決める。零モードを $e(0)=-\gamma_0$ で持つので、$e(0)\ne0$ では $\epsilon(\mu)=0$ の個数が奇数のとき $\mathcal F^{(-)}$ に入る（Kaufman の $\gamma_0$ で書けば負号が偶数個）。臨界点は零モードの成分だけが違う二つの $\epsilon$ のちょうど一方が入ることとして別に述べる |
| $Z$ の4項の式（6.56〜6.57） | `eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`: `full_spectrum_of_symmetrized_transfer_matrix`, `trace_of_W_power_via_full_spectrum`, `trace_of_W_power_four_term_formula`, `partition_function_four_term_formula` | 同じ（結論） | 我々は $W$ の全固有値の主張を経て示す。零モードは $e(0)=-\gamma_0$ で書くので、最後の項は $-\prod2\sinh(N\hat\varepsilon_\mu/2)$ になり、Kaufman の $+\prod2\sinh\frac m2\gamma_{2r}$ と同じ値である（$\sinh$ は奇関数で、零モードの因子だけが符号を変える） |
| $\lambda^\pm_{\max}$、$\gamma_0$ の符号の変化、低温の二重縮退（6.92〜6.105） | (+): `max_eigenvalue_of_V_plus_simple`, `thermodynamic_limit_column_limit_and_closed_form.ts`: `c_plus_equals_Lambda_half_integer`。(−): `eigenvalue_problem_minus_sector_selection_rule.ts`: `gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy`, `max_odd_sector_eigenvalue_of_V_minus`, `value_of_max_odd_sector_eigenvalue_of_V_minus`。ノート `minus_sector_not_adopted.ts`: `sector_decomposition_of_rayleigh_sup`, `c_minus_le_c_plus`, `c_equals_c_plus` | (+) は同じ、(−) の最大固有値は同じ、Rayleigh 商の上限の比較はノート | $\mathcal F^{(-)}$ の側の最大固有値は $\Lambda^{(0)}_M\exp(-(e(0)+\lvert e(0)\rvert)/2)$ で、低温側では $\Lambda^{(0)}_M$、高温側では $\Lambda^{(0)}_Me^{-e(0)}$。比 0.1102（$(K_1,K_2)=(0.05,0.1)$）はこの $e^{-e(0)}$ で、ノート `thermodynamic_limit_column_limit_and_closed_form_remarks.ts` に記録した。Rayleigh 商の上限 $c_-(M)$ がこの値に等しいことと、低温の漸近縮退は本文に無い |
| 熱力学極限 | `thermodynamic_limit_row_limit_and_max_eigenvalue.ts`: `partition_function_sandwich`, `limit_of_log_Z_in_N_row`；`thermodynamic_limit_column_limit_and_closed_form.ts`: `c_between_Lambda_half_and_twice_Lambda_half`, `onsager_free_energy_expression`, `onsager_exact_solution`；`eigenvalue_problem_eigenvalues_of_V_plus.ts`: `def_Theta_delta_M`, `def_Lambda_delta_M` | 別の道具 | Kaufman は厳密な $Z$ から $m\to\infty$ の主要項を取る。我々は Rayleigh 商の上限 $c(M)$ で $c(M)^N\le Z\le2^Mc(M)^N$、次に $\Lambda^{(1/2)}_M\le c(M)\le2\Lambda^{(1/2)}_M$ と挟み、Riemann 和で積分へ移る。$\Lambda^{(\delta)}_M$ の $\delta=0$ が Kaufman の偶数 $k$ 側に当たる |
| 臨界点 | `critical_point_and_log_divergence.ts`: `critical_condition_c1_eq_s1_c2`, `def_kappa`, `gamma_kappa_identity`, `critical_point_iff_kappa_zero`, `second_derivative_log_divergence`；`eigenvalue_problem_minus_sector_diagonalization.ts`: `gamma_2_at_zero_mode_nonzero_iff`（零モードの $\gamma_2$ が零になるのは $e(0)=0$ のときだけ） | 別の道具 | Kaufman は $\gamma_k$ の最小と $\gamma_0$ の符号の変化から、我々は自由エネルギーの2階導関数の対数発散から出す。我々の $\kappa=-e(0)$ は Kaufman の $\gamma_0$ |
| 双対変換 $D$（6.36〜6.39） | なし（双対結合定数の定義 `def_first_dual_coupling_constant` などだけ） | 無い | 自由エネルギーの証明には使わない |

## V(−) の対角化と全固有値

段の作業の前に Kaufman にあって我々の本文に無かったものは、本文の固有値問題の部の最後の三章
（`eigenvalue_problem_minus_sector_diagonalization.ts`・`eigenvalue_problem_minus_sector_selection_rule.ts`・
`eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`）へ足した。

### 本文に足したもの

1. **(−) セクターの定義と $Z$ のセクター分解。** $\mathcal F^{(-)}$、$P^{(-)}$、$V_1^{(-)}=\exp(iK_1H_1^{(-)})$、$V^{(-)}$、
   $WP^{(-)}=V^{(-)}P^{(-)}$、$\mathrm{tr}(W^n)=\mathrm{tr}((V^{(+)})^nP^{(+)})+\mathrm{tr}((V^{(-)})^nP^{(-)})$
   （`def_odd_eigenvectors_of_epsilon`, `def_V1_minus`, `def_V_minus`, `symmetrized_transfer_matrix_on_minus_sector`, `trace_of_W_power_sector_decomposition`）【ファイル】。
2. **整数運動量での $V^{(-)}$ の対角化（全空間で）。** $\hat Z_\mu,\hat Y_\mu$（$\mu=1,\dots,M$）、$A(\theta_\mu)$、$\hat\psi_\mu$、
   $V^{(-)}=c\hat V'$、$c=(2\sinh2K_2)^{M/2}$、全空間の $2^M$ 個の固有値 $\hat\Lambda_\epsilon=c\exp(\sum_\mu\hat\varepsilon_\mu(\epsilon_\mu-\frac12))$
   （`def_integer_momentum_hatZ`, `diagonalization_of_A_theta_integer_momentum`, `def_hat_fermi`, `V_minus_eq_c_hat_Vprime`, `constant_c_value_odd_sector`, `eigenvalues_of_V_minus`）【ファイル】。
   零モード $\theta_M=2\pi$ は符号つきの $e(0)=2(K_2^*-K_1)=-\gamma_0$ で対角化し（`diagonalization_of_A_theta_zero_mode_signed`）、臨界点でも添字集合から外さない。
3. **$\mathcal F^{(-)}$ に入る固有ベクトルの選び方と、その符号を決める式。**
   $\mathrm{tr}(\varepsilon V^{(-)})=(2e^{-K_2}\cosh K_1)^M-(2e^{K_2}\sinh K_1)^M$（`trace_of_epsilon_V_minus`）、
   $\varepsilon\hat Q_\epsilon=\hat\eta_\epsilon\hat Q_\epsilon$（`epsilon_eigenvalue_on_hat_Q`）、
   $e(0)\ne0$ での $\hat\eta_\epsilon=(-1)^{M-\lvert\epsilon\rvert}$（`selection_rule_of_V_minus_off_critical_point`）、
   臨界点で零モードの成分だけが違う二つの $\epsilon$ のちょうど一方が $\mathcal F^{(-)}$ に入ること（`selection_rule_of_V_minus_at_critical_point`）【ファイル】。
   零モードを符号つきで持つので、選び方は低温側と高温側で入れ替わらない。
4. **$\mathcal F^{(-)}$ の側の最大固有値の値。** $\Lambda^{(0)}_M\exp(-(e(0)+\lvert e(0)\rvert)/2)$、
   低温側で $\Lambda^{(0)}_M$、高温側で $\Lambda^{(0)}_Me^{-e(0)}$（`max_odd_sector_eigenvalue_of_V_minus`, `value_of_max_odd_sector_eigenvalue_of_V_minus`）【ファイル】。
   Kaufman の $\lambda^-_{\max}$ に当たる。
5. **$W$ の全固有値**（固有値の集合は `full_spectrum_of_symmetrized_transfer_matrix`、重複を込めた $2^M$ 個は `trace_of_eigenprojector_of_W_is_multiplicity`・`sum_of_multiplicities_over_distinct_eigenvalues_of_W`）と、**有限の $M,N$ での $Z$ の4項の式**
   （`partition_function_four_term_formula`）【ファイル】。
6. **SML・Kaufman との対応の節**（`chapter_organization.ts` の「Schultz–Mattis–Lieb と Kaufman の方法との対応」）【ファイル】。

### いまも本文に無いもの

7. **Rayleigh 商の上限の比較。** $c(M)=\max(c_+(M),c_-(M))$ と $c_-(M)\le c_+(M)$ はノート `minus_sector_not_adopted.ts` にあり、
   Rayleigh 商の上限 $c_-(M)$ が 4 の値に等しいことはどこにも無い。閉形式の証明はどれも使わない【ファイル】。
8. **低温の二重縮退と $T<T_c$ の係数 $1<\eta<2$。** 熱力学極限の細部で、閉形式に要らない。
9. **双対変換 $D$。** 自由エネルギーの証明に使わない。

## Kaufman の道具を我々の道具でどう置き換えているか

| Kaufman の道具 | 我々の置き換え（(+) の側） | (−) の側での本文の対応 |
| --- | --- | --- |
| $V$ が $2n$ 次元回転 $R$ の spin 表現であること | 共役写像 $T_{(V^{(+)})}$ を $\exp(X)Y\exp(-X)$ の級数で計算し（`exp_X_Y_exp_-X`）、Fourier 変換した $(\check Z_\mu,\check Y_\mu)$ へ $2\times2$ 行列 $A(\tilde\theta_\mu)$ で作用させる | 同じ計算を整数運動量の $(\hat Z_\mu,\hat Y_\mu)$ で行う（`T_V_minus_hat_Z_Y`） |
| spin 表現は定数倍を除いて一意 | `Z_Y_generate_algebra` から $V^{(+)}=c\check V'$、$c$ はトレースで決める | 同じ論法（`V_minus_eq_c_hat_Vprime`, `constant_c_value_odd_sector`） |
| 回転 $T$ の対角化と $S(T)$ | フェルミオン $\check\psi_\mu$、数演算子 $\check n_\mu$、射影 $\check Q_\epsilon$ の同時固有空間分解 | $\hat\psi_\mu$、$\hat n_\mu$、$\hat Q_\epsilon$（`hat_joint_eigenspace_decomposition`）。零モードは符号つきの $e(0)$ で対角化し、臨界点でも $\hat\psi_M$ を定める（`def_hat_P`, `def_hat_fermi`） |
| $U'$ が対角になる基底と、$T^-$ が $U'$ の符号を変える（$\det T^-=-1$）こと | $\varepsilon=\pm\prod_\mu(I-2\check n_\mu)$ と、符号を $\mathrm{tr}(\varepsilon V^{(+)})>0$ で決めること | $\mathrm{tr}(\varepsilon V^{(-)})$ の式と、その符号が $e(0)$ の符号で決まること（`difference_of_trace_bases_via_zero_mode_energy`, `selection_rule_of_V_minus_off_critical_point`）。$\det T^-=-1$ の役目は、零モードを符号つきで持つことと、零モードの因子を括り出したトレースの比較（`hat_varkappa_factorizes_through_zero_mode`）が担うと読める【推測】 |
| 厳密な $Z$ からの熱力学極限 | Rayleigh 商の上限と挟み撃ち、Riemann 和 | 閉形式の証明は (−) の側を使わない。有限の $Z$ の4項の式は `partition_function_four_term_formula` で示すが、熱力学極限はそこから取らない |
