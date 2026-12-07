import { defineNotes, paragraph, math, displayMath, list, ref } from "../schema.ts";
import type { Label } from "../schema.ts";

// どの章のゴールの主張からも使われない主張（本文不採用）。文書本体ではない。
//
// 2026-10-31 の章立ての組み直しで、各章のゴールの主張から依存を辿ってもどの章にも入らなかった項のうち、
// 本文のどこからも使われていない 5 項である。内容はそのまま運び、退避したラベルへの参照は
// 〔ラベル〕という文字列に置き換えてある。
//
// **本文には採用しなかった。** 理由: 本文の到達点（各章のゴールの主張）の証明は、どれもこれらを引かない。
// - F^{(+)} の複素部分線型空間性を言い直した主張（def_eigenspaces_of_epsilon）: 本文は言い直す前の
//   even_eigenspace_is_complex_subspace を直接引くので、言い直しを経る必要がない。
// - ε の固有値が ±1 に限ること: 本文が要るのは ε^2 = I（epsilon_square_identity）と、Q̌_ε についての
//   ε の固有値の計算で、その計算は ε^2 = I から直接行う。
// - H_1^{(+)}, H_2 を Ž, Y̌ で書く式: V^{(+)} の指数表示は共役写像の作用の比較で導き、
//   H_1^{(+)}, H_2 そのものを Ž, Y̌ で書き直す必要がない。
// - (V^{(+)})^{-1} の正定値性と tr((V^{(+)})^{-1}) の正値性: V^{(+)} の固有値と最大固有値の決定に使わない。
//
// 2026-11-01 に、eigenvector_of_A_theta_tilde の statement のうち「固有ベクトルは v_{±,μ} の ℂ^× 倍に限る」の側と
// その証明（Step 3）を足した。理由: 後段（diagonalization_check_P_D ほか）が使うのは λ_{±,μ} の値と
// A(θ̃_μ)v_{±,μ} = λ_{±,μ}v_{±,μ} だけで、「限る」の側はどこからも使われない。加えて Step 3 は「階数」「固有空間」
// 「次元」を本文で定義しないまま使っていた（Lean でも形式化していない）。

// 2026-11-05 に、gamma_is_continuous の statement のうち「周期 2π をもつ」の側とその証明（Step 1・Step 3 の周期性の文）を足した。
// 理由: 本文で gamma_is_continuous を引く箇所（riemann_sum_to_integral の適用）は連続性だけを使い、周期性はどこからも使われない。
// 加えて、このブロックは根拠の「cos は周期 2π をもつ」を前提として宣言していなかった（本文では定義も証明もされていない）。

// 2026-11-13 に、tensor_basis の (3) のうち一般の基底 {u_1,u_2} についての前半と、その証明の Step 3・Step 5 を足した。
// 理由: 本文で tensor_basis (3) を引く箇所は標準基底の族 (f_I) が基底であることだけを使い、一般の基底の側はどこからも使われない。
// 加えて Step 3 (a)「張る有限族の元数は次元以上」は本文で証明していない一般論だった。

// 2026-11-13 に、tensor_basis の (2)（Mat(2,C) の任意の基底のクロネッカー積の族は Mat(2^M,C) の基底）とその証明の Step 3 を足した。
// 理由: Z_Y_generate_algebra は kronecker_family_of_spanning_family_spans を、Z_Y_linearly_independent は
// kronecker_family_of_independent_family_is_independent を直接引くようになり、(2) を引く箇所が本文に無くなった。

// 2026-12-05 に、代表の承認で、check_joint_eigenspace_decomposition の (5)（直和性）と証明の Step 5、
// eigenvalues_of_check_Vprime の「V̌' は対角化可能で、固有値は重複度を込めて exp(ǧ(ε)) で尽くされ、すべて正の実数」と証明の最後の 2 段落、
// eigenvalues_of_V_plus の (1) の「V^{(+)} は対角化可能」と (2) の「Λ̌_ε > 0」「固有値はどれも正の実数」と
// その証明の段落を足した。理由: 本文で 3 つの主張を引く箇所は、射影の等式 V̌'Q̌_ε = Q̌_εV̌' = exp(ǧ(ε))Q̌_ε・V^{(+)}Q̌_ε = Q̌_εV^{(+)} = Λ̌_εQ̌_ε、
// (1)〜(4)、Λ̌_max・Λ̌_min の式と大小だけを使い、直和性・対角化可能性・正値性はどこからも使われない。
// V^{(+)} の「固有値はどれもある (Λ̌_ε)_ℂ に等しい」は、Λ̌_max を「V^{(+)} の最大固有値」と呼ぶ本文の主張の根拠なので本文に残した。

// 2026-12-06 に、代表の承認で、periodicity_of_check_fermi の (3) のうち P̌_{M_col+1−μ} の式とその分母が ℂ^× に属することを
// 述べた部分と、証明の最後の段落を足した。理由: 本文で periodicity_of_check_fermi を引く箇所は (3) の
// γ_2(θ̃_{M_col+1−μ}) = γ_2(−θ̃_μ)・γ_2(−θ̃_{M_col+1−μ}) = γ_2(θ̃_μ)・γ(θ̃_{M_col+1−μ}) = γ(θ̃_μ) だけを使い、
// P̌_{M_col+1−μ} の式はどこからも使われない。

// 2026-12-07 に、代表の指示（Lean で最終定理に繋がらないものを参照用ノートへ移すのは承認を要しない）で、
// finite_sum_of_matrix_sums と scalar_sum_distributes_over_matrix を主張と証明ごと足した。理由: 二つを引くのは
// このファイルの Z_Y_linearly_independent の証明だけで、本文のどこからも使われない。そこでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、end_acts_on_kronecker_products・cosh_sinh_product・sinh_cosh_taylor_series・
// frobenius_inner_product_axioms・brianhall_exc14 を主張と証明ごと足した。理由: 五つはどれも Lean の具体版を持たず、
// 本文のどのブロックの主張と証明からも引かれない。brianhall_exc14 を引くのは参照用ノート 005_exp_conjugation_lie_route.ts だけで、
// そこでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、def_maximum_value_of_real_family・maximum_value_of_real_family_is_unique・
// def_max_of_real_family を定義文・主張文と証明ごと足した。理由: 三つの具体版は Lean の最終定理に繋がらず、本文で三つを
// 引くのは三つどうしだけで、ほかに引くのはこのファイルの V_plus_eigenvalues_with_c_value_and_strict_maximum だけである。
// そこでの参照は 〔ラベル〕 の文字列に置き換えた。

const NOT_ADOPTED = paragraph<Label>([
  "【本文不採用。理由: 本文のどの章のゴールの主張の証明もこの主張を引かず、本文のどこからも使われないため。】",
]);

export default defineNotes([
  {
    id: "note_transfer_matrix_004_definition_eigenspaces_of_epsilon_unused_by_chapter_goals",
    targets: ["def_even_eigenvectors_of_epsilon"],
    title: { tex: String.raw`\varepsilon\text{ の固有値 }+1\text{ の固有ベクトル集合は複素部分線型空間である}` },
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_004_definition_eigenspaces_of_epsilon。labels: def_eigenspaces_of_epsilon。以下は本文にあったときの内容のまま。）"]),
      paragraph([
        ref("def_even_eigenvectors_of_epsilon"),
        " で定めた ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " は ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-部分線型空間である（",
        math(String.raw`\because`),
        " ",
        ref("even_eigenspace_is_complex_subspace"),
        "）。",
      ]),
    ],
  },
  {
    id: "note_transfer_matrix_004c_claim_epsilon_action_eigenvalues_unused_by_chapter_goals",
    targets: ["epsilon_square_identity"],
    title: { tex: String.raw`\varepsilon\text{ の行列作用の固有値候補}` },
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_004c_claim_epsilon_action_eigenvalues。labels: epsilon_action_eigenvalues_are_signs。以下は本文にあったときの内容のまま。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を考える。非零ベクトル ",
        math(String.raw`f\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\setminus\{0\}`),
        " と複素数 ",
        math(String.raw`\lambda\in\mathbb{C}`),
        " が ",
        math(String.raw`\varepsilon f=\lambda f`),
        " を満たすなら、",
        math(String.raw`\lambda`),
        " は ",
        math(String.raw`1`),
        " または ",
        math(String.raw`-1`),
        " に限る。",
      ]),
      paragraph(["証明."]),
      paragraph([
        ref("epsilon_square_identity"),
        "、行列と数ベクトルの積の結合律 ",
        ref("mat_mult"),
        "、および複素数の体の法則 ",
        ref("complex_numbers_form_a_field"),
        " を用いる。まず、この証明で使う行列作用の結合律を成分から確かめる。任意の ",
        math(String.raw`A,B\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`g\in\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        "、",
        math(String.raw`i\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
((AB)g)_i
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(AB)_{ik}g_k
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\left(\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}B_{\ell k}\right)g_k
&&(\because\ \blkref{mat_mult}\ \text{の行列積の成分の定義})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}(A_{i\ell}B_{\ell k})g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を有限回適用})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}(B_{\ell k}g_k)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}\sum_{k=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}(B_{\ell k}g_k)
&&(\because\ \text{有限二重和の順序交換})\\
&=\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}\left(\sum_{k=1}^{2^{M_{\mathrm{col}}}}B_{\ell k}g_k\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を有限回適用})\\
&=(A(Bg))_i
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義}).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`(AB)g=A(Bg)`),
        " である。同様に、任意の ",
        math(String.raw`\mu\in\mathbb{C}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(A(\mu g))_i
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}A_{ik}(\mu g_k)
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(A_{ik}\mu)g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(\mu A_{ik})g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の交換律})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\mu(A_{ik}g_k)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\mu\sum_{k=1}^{2^{M_{\mathrm{col}}}}A_{ik}g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を有限回適用})\\
&=(\mu(Ag))_i
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義}).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`A(\mu g)=\mu(Ag)`),
        " である。また、単位行列の作用も成分から確かめると、任意の ",
        math(String.raw`i\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}f)_i
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})})_{ik}f_k
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義})\\
&=f_i
&&(\because\ \text{単位行列の成分と }\blkref{complex_numbers_form_a_field}\ \text{の }0,1\text{ の法則}).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}f=f`),
        " である。以上の三つの等式と仮定 ",
        math(String.raw`\varepsilon f=\lambda f`),
        " を二回適用すると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
f
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}f
&&(\because\ \text{直前に成分ごとに示した単位行列の作用})\\
&=\varepsilon^2f
&&(\because\ \blkref{epsilon_square_identity})\\
&=\varepsilon(\varepsilon f)
&&(\because\ \blkref{mat_mult},\blkref{complex_numbers_form_a_field}\ \text{から直前に成分ごとに示した結合律})\\
&=\varepsilon(\lambda f)
&&(\because\ \varepsilon f=\lambda f)\\
&=\lambda(\varepsilon f)
&&(\because\ \blkref{mat_mult},\blkref{complex_numbers_form_a_field}\ \text{から直前に成分ごとに示した複素線型性})\\
&=\lambda(\lambda f)
&&(\because\ \varepsilon f=\lambda f)\\
&=(\lambda\lambda)f
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\lambda^2f
&&(\because\ \lambda^2=\lambda\lambda\ \text{という二乗の定義}).
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`f\neq 0`),
        " だから、ある ",
        math(String.raw`j\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について ",
        math(String.raw`f_j\neq 0`),
        " である。等式 ",
        math(String.raw`f=\lambda^2f`),
        " の第 ",
        math(String.raw`j`),
        " 成分を比べると ",
        math(String.raw`f_j=\lambda^2f_j`),
        " だから、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\lambda^2f_j-f_j&=0
&&(\because\ f_j=\lambda^2f_j\ \text{の両辺から }f_j\text{ を引く})\\
(\lambda^2-1)f_j&=\lambda^2f_j-1f_j
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&=\lambda^2f_j-f_j
&&(\because\ 1f_j=f_j)\\
&=0
&&(\because\ \lambda^2f_j-f_j=0)\\
\lambda^2-1&=0
&&(\because\ f_j\neq0\ \text{と }\blkref{complex_numbers_form_a_field}\ \text{の零積則})\\
(\lambda-1)(\lambda+1)&=\lambda^2-1
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&=0
&&(\because\ \lambda^2-1=0)\\
\lambda-1=0\quad\text{または}\quad\lambda+1&=0
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零積則})\\
\lambda=1\quad\text{または}\quad\lambda&=-1
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法}).
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_evensector_007_claim_H1_H2_via_check_Z_Y_unused_by_chapter_goals",
    targets: ["def_H1_plus", "def_H2"],
    title: { tex: String.raw`H_1^{(+)}, H_2 \text{ を } \check{Z}, \check{Y} \text{ で表す}` },
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/013_even_sector_modes.ts の主張ブロック evensector_007_claim_H1_H2_via_check_Z_Y。labels: H1_H2_via_check_Z_Y。以下は本文にあったときの内容のまま。）"]),
      displayMath(
        String.raw`H_1^{(+)} = \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}} \check{Y}_\mu\,\check{Z}_{M_{\mathrm{col}}+1-\mu}\,\exp(-i\tilde\theta_\mu),
\qquad
H_2 = \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}} \check{Z}_{M_{\mathrm{col}}+1-\mu}\,\check{Y}_\mu`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`H_1^{(+)}`),
        " は ",
        ref("def_H1_plus"),
        " のもの、",
        math(String.raw`H_2`),
        " は ",
        ref("def_H2"),
        " のもの）。和の添字 ",
        math(String.raw`\mu`),
        " も共役添字 ",
        math(String.raw`M_{\mathrm{col}}+1-\mu`),
        " も ",
        ref("def_check_index_set"),
        " (2) により ",
        math(String.raw`\check{\mathcal{M}}`),
        " の中にとどまる。",
      ]),
      paragraph(["証明."]),
      paragraph([
        "まず ",
        ref("def_half_integer_checkZ"),
        " と ",
        ref("conjugate_index_of_check_Z_Y"),
        " (2) から ",
        math(String.raw`\check{Z}_{M_{\mathrm{col}}+1-\mu}`),
        " の表示を用意する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_{M_{\mathrm{col}}+1-\mu}
&= \sum_{k=1}^{M_{\mathrm{col}}} Z_k\,\exp(-ik\tilde\theta_{M_{\mathrm{col}}+1-\mu})
&& (\because \blkref{def_half_integer_checkZ}) \\
&= \sum_{k=1}^{M_{\mathrm{col}}} Z_k\,\exp(ik\tilde\theta_\mu)
&& (\because \blkref{conjugate_index_of_check_Z_Y}\text{ (2)})
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        math(String.raw`1 \leq j,k \leq M_{\mathrm{col}}`),
        " より ",
        math(String.raw`|k-j| < M_{\mathrm{col}}`),
        " なので、",
        ref("antiperiodic_exp_sum"),
        " より内側の和は ",
        math(String.raw`k = j`),
        " のとき ",
        math(String.raw`M_{\mathrm{col}}`),
        "、そうでないとき ",
        math(String.raw`0`),
        " である。これと ",
        ref("def_half_integer_checkZ"),
        " と ",
        ref("def_half_integer_checkY"),
        "、",
        ref("theorem_exp_product"),
        "、",
        ref("def_H2"),
        " を順に使うと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\check{Z}_{M_{\mathrm{col}}+1-\mu}\check{Y}_\mu
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\left(\sum_{k=1}^{M_{\mathrm{col}}}Z_k \exp(ik\tilde\theta_\mu)\right)
   \left(\sum_{j=1}^{M_{\mathrm{col}}}Y_j \exp(-ij\tilde\theta_\mu)\right)
&& (\because \text{準備した }\check Z_{M_{\mathrm{col}}+1-\mu}\text{ の表示と }\blkref{def_half_integer_checkY}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_kY_j\,
   \exp(ik\tilde\theta_\mu)\exp(-ij\tilde\theta_\mu)
&& (\because \text{積を二重和へ分配}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_kY_j\,
   \exp(i(k-j)\tilde\theta_\mu)
&& (\because \blkref{theorem_exp_product}\ (n=1)) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_kY_j
   \sum_{\mu=1}^{M_{\mathrm{col}}} \exp(i(k-j)\tilde\theta_\mu)
&& (\because \text{有限和の順序交換}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_jY_j\cdot M_{\mathrm{col}}
&& (\because \blkref{antiperiodic_exp_sum}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} Z_jY_j
&& (\because \text{スカラー } \tfrac{1}{M_{\mathrm{col}}} \text{ と } M_{\mathrm{col}} \text{ の相殺}) \\
&= H_2
&& (\because \blkref{def_H2})
\end{aligned}`,
      ),
      paragraph([
        "もう一方の式の準備として、",
        math(String.raw`1 \leq j,k \leq M_{\mathrm{col}}`),
        " より ",
        math(String.raw`j-k+1`),
        " は ",
        math(String.raw`2-M_{\mathrm{col}}`),
        " 以上 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 以下である。",
        ref("antiperiodic_exp_sum"),
        " より、内側の和が ",
        math(String.raw`0`),
        " でないのは ",
        math(String.raw`j-k+1 = lM_{\mathrm{col}}`),
        " のときに限り、この範囲では ",
        math(String.raw`l = 0`),
        " と ",
        math(String.raw`l = 1`),
        " だけが可能である。",
      ]),
      list([
        [
          math(String.raw`l = 0`),
          "、すなわち ",
          math(String.raw`k = j+1`),
          "（",
          math(String.raw`k \leq M_{\mathrm{col}}`),
          " より ",
          math(String.raw`1 \leq j \leq M_{\mathrm{col}}-1`),
          "）。このとき内側の和は ",
          math(String.raw`M_{\mathrm{col}}(-1)^0 = M_{\mathrm{col}}`),
          "。",
        ],
        [
          math(String.raw`l = 1`),
          "、すなわち ",
          math(String.raw`j-k+1 = M_{\mathrm{col}}`),
          "。",
          math(String.raw`1\leq j,k\leq M_{\mathrm{col}}`),
          " でこれを満たすのは ",
          math(String.raw`j = M_{\mathrm{col}},\ k = 1`),
          " のみ。このとき内側の和は ",
          math(String.raw`M_{\mathrm{col}}(-1)^1 = -M_{\mathrm{col}}`),
          "。",
        ],
      ]),
      paragraph([
        "したがって、",
        ref("def_half_integer_checkZ"),
        " と ",
        ref("def_half_integer_checkY"),
        "、",
        ref("theorem_exp_product"),
        "、",
        ref("def_H1_plus"),
        " を順に使うと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\check{Y}_\mu\check{Z}_{M_{\mathrm{col}}+1-\mu}\exp(-i\tilde\theta_\mu)
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\left(\sum_{j=1}^{M_{\mathrm{col}}}Y_j \exp(-ij\tilde\theta_\mu)\right)
   \left(\sum_{k=1}^{M_{\mathrm{col}}}Z_k \exp(ik\tilde\theta_\mu)\right) \exp(-i\tilde\theta_\mu)
&& (\because \blkref{def_half_integer_checkY}\text{ と準備した } \check{Z}_{M_{\mathrm{col}}+1-\mu} \text{ の表示}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}} Y_jZ_k\,
   \exp(-ij\tilde\theta_\mu)\exp(ik\tilde\theta_\mu)\exp(-i\tilde\theta_\mu)
&& (\because \text{積を二重和へ分配}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}} Y_jZ_k\,
   \exp(-i(j-k+1)\tilde\theta_\mu)
&& (\because \blkref{theorem_exp_product}\ (n=1)) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}} Y_jZ_k
   \sum_{\mu=1}^{M_{\mathrm{col}}} \exp(-i(j-k+1)\tilde\theta_\mu)
&& (\because \text{有限和の順序交換}) \\
&= \frac{1}{M_{\mathrm{col}}}\left(\sum_{j=1}^{M_{\mathrm{col}}-1} Y_jZ_{j+1}\cdot M_{\mathrm{col}} + Y_{M_{\mathrm{col}}}Z_1\cdot(-M_{\mathrm{col}})\right)
&& (\because \blkref{antiperiodic_exp_sum}\text{ と直上の 2 つの場合分け}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}-1} Y_jZ_{j+1} - Y_{M_{\mathrm{col}}}Z_1
&& (\because \text{スカラー } \tfrac{1}{M_{\mathrm{col}}} \text{ の分配と } \tfrac{1}{M_{\mathrm{col}}}\cdot M_{\mathrm{col}} = 1,\ \tfrac{1}{M_{\mathrm{col}}}\cdot(-M_{\mathrm{col}}) = -1 \text{ の相殺}) \\
&= H_1^{(+)}
&& (\because \blkref{def_H1_plus})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_evenEigen_claim_V_plus_inverse_is_positive_definite_unused_by_chapter_goals",
    targets: ["def_V_plus"],
    title: {
      tex: String.raw`\left(V^{(+)}\right)^{-1}\text{ は正定値}`,
    },
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/017_even_sector_eigenvalues.ts の主張ブロック evenEigen_claim_V_plus_inverse_is_positive_definite。labels: V_plus_inverse_is_positive_definite。以下は本文にあったときの内容のまま。）"]),
      paragraph([
        ref("V_plus_is_invertible"),
        " で明示した ",
        math(String.raw`\left(V^{(+)}\right)^{-1}`),
        " は正定値（",
        ref("def_hermitian_positive_definite"),
        " の意味）である。",
      ]),
      paragraph(["証明."]),
      paragraph([
        ref("iH_is_real_symmetric"),
        " より ",
        math(String.raw`-\tfrac12S_1^{(+)}`),
        " と ",
        math(String.raw`-S_2`),
        " は実対称、したがってエルミートである。",
        ref("exp_hermitian_is_positive_definite"),
        " より",
      ]),
      list([
        [
          math(String.raw`B_- := \exp(-\tfrac12S_1^{(+)})`),
          " はエルミートかつ正定値",
        ],
        [math(String.raw`A_- := \exp(-S_2)`), " は正定値"],
      ]),
      paragraph([
        math(String.raw`C_-:=\exp(\tfrac12S_1^{(+)})`),
        " と置く。二つの指数の中の行列は、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-\tfrac12S_1^{(+)})(\tfrac12S_1^{(+)})
&= -\tfrac14(S_1^{(+)})^2
   \quad (\because \text{スカラー倍と行列積の結合律}) \\
&= (\tfrac12S_1^{(+)})(-\tfrac12S_1^{(+)})
   \quad (\because \text{スカラーの積は可換})
\end{aligned}`,
      ),
      paragraph([
        "のように可換である。したがって ",
        ref("theorem_exp_product"),
        " と ",
        ref("theorem_exp_zero"),
        " より、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
B_-C_-
&= \exp(-\tfrac12S_1^{(+)})\exp(\tfrac12S_1^{(+)})
   \quad (\because B_-,\ C_- \text{ の定義}) \\
&= \exp\!\left((-\tfrac12S_1^{(+)})+(\tfrac12S_1^{(+)})\right)
   \quad (\because \text{可換な行列の指数関数の積公式}) \\
&= \exp(0)
   \quad (\because (-\tfrac12+\tfrac12)S_1^{(+)}=0) \\
&= I
   \quad (\because \exp(0)=I), \\
C_-B_-
&= \exp(\tfrac12S_1^{(+)})\exp(-\tfrac12S_1^{(+)})
   \quad (\because C_-,\ B_- \text{ の定義}) \\
&= \exp\!\left((\tfrac12S_1^{(+)})+(-\tfrac12S_1^{(+)})\right)
   \quad (\because \text{可換な行列の指数関数の積公式}) \\
&= \exp(0)
   \quad (\because (\tfrac12-\tfrac12)S_1^{(+)}=0) \\
&= I
   \quad (\because \exp(0)=I).
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`B_-`),
        " は可逆であり、その逆行列は ",
        math(String.raw`C_-`),
        " である。",
      ]),
      paragraph([
        math(String.raw`B_-`),
        " がエルミートなので ",
        math(String.raw`B_-^*=B_-`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-\tfrac12S_1^{(+)})\exp(-S_2)\exp(-\tfrac12S_1^{(+)})
&= B_-A_-B_-
   \quad (\because B_-,\ A_- \text{ の定義}) \\
&= B_-^*A_-B_-
   \quad (\because B_-^*=B_-)
\end{aligned}`,
      ),
      paragraph([
        ref("congruence_preserves_positive_definite"),
        " より ",
        math(String.raw`B_-^*A_-B_-`),
        " は正定値である。",
        math(String.raw`s_2>0`),
        " より ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}>0`),
        " であるから、",
        ref("positive_real_multiple_preserves_positive_definite"),
        " より ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}B_-^*A_-B_-`),
        " は正定値である。",
      ]),
      paragraph([
        ref("V_plus_is_invertible"),
        " の明示式と ",
        math(String.raw`B_-^*=B_-`),
        " より、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(V^{(+)}\right)^{-1}
&= (2s_2)^{-M_{\mathrm{col}}/2}\exp(-\tfrac12S_1^{(+)})\exp(-S_2)\exp(-\tfrac12S_1^{(+)})
   \quad (\because \text{逆行列の明示式}) \\
&= (2s_2)^{-M_{\mathrm{col}}/2}B_-A_-B_-
   \quad (\because B_-,\ A_- \text{ の定義}) \\
&= (2s_2)^{-M_{\mathrm{col}}/2}B_-^*A_-B_-
   \quad (\because B_-^*=B_-).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`\left(V^{(+)}\right)^{-1}`),
        " も正定値である。",
      ]),
    ],
  },
  {
    id: "note_evenEigen_claim_V_plus_inverse_positive_and_traces_unused_by_chapter_goals",
    targets: ["def_V_plus"],
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\left(V^{(+)}\right)^{-1}\right)\text{ は正}`,
    },
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/017_even_sector_eigenvalues.ts の主張ブロック evenEigen_claim_V_plus_inverse_positive_and_traces。labels: V_plus_inverse_positive_and_trace_positivity。以下は本文にあったときの内容のまま。）"]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\left(V^{(+)}\right)^{-1}\right) \in \mathbb{R}_{>0}.`,
      ),
      paragraph(["証明."]),
      paragraph([
        "〔V_plus_inverse_is_positive_definite〕",
        " と ",
        ref("trace_of_positive_definite_is_positive"),
        " より ",
        math(String.raw`\mathrm{tr}((V^{(+)})^{-1})>0`),
        " である。",
      ]),
    ],
  },
  {
    id: "note_Athetatilde_004_claim_eigenvector_eigenspace_is_one_dimensional_unused_by_chapter_goals",
    targets: ["eigenvector_of_A_theta_tilde"],
    title: {
      tex: String.raw`A(\tilde\theta_\mu)\text{ の固有ベクトルは }v_{\pm,\mu}\text{ の }\mathbb{C}^\times\text{ 倍に限る}`,
    },
    origin: { path: "structured-latex/content/015_A_theta_tilde_diagonalization.ts", ordinal: 6 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/eigenvalue_problem_diagonalization_and_exponential_form.ts の主張ブロック Athetatilde_004_claim_eigenvector（labels: eigenvector_of_A_theta_tilde）の statement の「対応する固有ベクトルは c ∈ ℂ^× として v_{±,μ} である」の「限る」の側と、その Step 3。以下は本文にあったときの内容のまま。記号は ", ref("eigenvector_of_A_theta_tilde"), " の証明の冒頭の略記による。）"]),
      paragraph([
        "Step 3（固有空間がこれで尽きること）。",
        math(String.raw`\lambda_{+,\mu} \neq \lambda_{-,\mu}`),
        " なので ",
        math(String.raw`A(\theta) - \lambda_{\pm,\mu}I \neq 0`),
        " であり（差を取ると ",
        math(String.raw`(\lambda_{-,\mu}-\lambda_{+,\mu})I \neq 0`),
        "）、その行列式は ",
        math(String.raw`0`),
        " なので階数は ",
        math(String.raw`1`),
        "、したがって各固有空間は ",
        math(String.raw`1`),
        " 次元である。ゆえに固有ベクトルは ",
        math(String.raw`v_{\pm,\mu}`),
        " の ",
        math(String.raw`\mathbb{C}^\times`),
        " 倍に限る。",
      ]),
      paragraph([
        "（退避時の注記: この Step は「階数」「固有空間」「次元」を本文で定義せずに使い、「",
        math(String.raw`B \neq 0`),
        " かつ ",
        math(String.raw`\det B = 0`),
        " なら ",
        math(String.raw`Bv = 0`),
        " の解は 1 次元」を証明なしに使っている。本文へ戻すなら、2×2 の成分計算で「",
        math(String.raw`Bv = 0`),
        " なら、",
        math(String.raw`B`),
        " の第 1 行が 0 でなければ ",
        math(String.raw`v`),
        " は ",
        math(String.raw`(B_{12}, -B_{11})^{\mathsf{T}}`),
        " のスカラー倍、第 1 行が 0 なら（",
        math(String.raw`B \neq 0`),
        " より第 2 行は 0 でなく）",
        math(String.raw`(B_{22}, -B_{21})^{\mathsf{T}}`),
        " のスカラー倍」と示してから引く。また「差を取ると ",
        math(String.raw`(\lambda_{-,\mu}-\lambda_{+,\mu})I \neq 0`),
        "」から言えるのは ",
        math(String.raw`A(\theta) - \lambda_{+,\mu}I`),
        " と ",
        math(String.raw`A(\theta) - \lambda_{-,\mu}I`),
        " が同時には 0 にならないことだけで、それぞれが 0 でないことは非対角成分 ",
        math(String.raw`a = \gamma_2(\tilde\theta_\mu) \neq 0`),
        "（",
        ref("gamma_2_theta_tilde_nonzero"),
        "）から言う必要がある。）",
      ]),
    ],
  },
  {
    id: "note_freeenergy_002_claim_gamma_is_2pi_periodic_unused_by_chapter_goals",
    targets: ["gamma_is_continuous"],
    title: { tex: String.raw`\gamma \text{ は周期 } 2\pi \text{ をもつ}` },
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 4 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/thermodynamic_limit_column_limit_and_closed_form.ts の主張ブロック freeenergy_002_claim_gamma_is_continuous（labels: gamma_is_continuous）の後半。本文にあったときの主張と証明から、周期性に関わる文だけを抜き出した。）"]),
      paragraph([
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma : \mathbb{R} \to \mathbb{R}_{\geq 0}`),
        " は周期 ",
        math(String.raw`2\pi`),
        " をもつ：",
        math(String.raw`\gamma(\theta + 2\pi) = \gamma(\theta)`),
        "。",
        ref("riemann_sum_to_integral"),
        " を適用するために使うのは連続性だけであり、周期 ",
        math(String.raw`2\pi`),
        " をもつことは ",
        ref("riemann_sum_to_integral"),
        " の仮定には入っていない（積分区間を ",
        math(String.raw`[0,2\pi]`),
        " に取れば十分であることの根拠にはなる）。",
      ]),
      paragraph([
        "証明（もとの Step 1・Step 3 の周期性の文）。",
        math(String.raw`\gamma_1(\theta) = c_1c_2^* - s_1s_2^*\cos\theta`),
        " は定数と ",
        math(String.raw`\cos`),
        " の 1 次式であり、",
        math(String.raw`\cos`),
        " は周期 ",
        math(String.raw`2\pi`),
        " をもつので、",
        math(String.raw`\gamma_1`),
        " も周期 ",
        math(String.raw`2\pi`),
        " をもつ。",
        math(String.raw`\gamma = \mathrm{arccosh}\circ\gamma_1`),
        " の周期性は ",
        math(String.raw`\gamma_1`),
        " の周期性から従う。",
      ]),
      paragraph([
        "退避時の注記: 本文へ戻すなら、全実数上の ",
        math(String.raw`\cos`),
        " とその周期 ",
        math(String.raw`2\pi`),
        " を本文で定めるか外部事実として数えたうえで、独立のブロックにし、",
        math(String.raw`\gamma(\theta+2\pi) = \mathrm{arccosh}(\gamma_1(\theta+2\pi)) = \mathrm{arccosh}(\gamma_1(\theta)) = \gamma(\theta)`),
        " を ",
        ref("def_gamma_theta"),
        " を引く一続きの式変形で書く。Lean の ",
        math(String.raw`\texttt{gamma1R\_periodic}`),
        "・",
        math(String.raw`\texttt{gammaFn\_periodic}`),
        " がこの内容を形式化している。",
      ]),
    ],
  },
  {
    id: "note_linear_space_general_001_theorem_tensor_product_basis_general_vector_basis_unused_by_chapter_goals",
    targets: ["tensor_basis"],
    title: { tex: String.raw`\mathbb{C}^2\text{ の一般の基底のクロネッカー積の族は }\mathbb{C}^{2^M}\text{ の基底である}` },
    origin: { path: "_old/typst/parts/002_線型空間の一般論/000_theorem_テンソル積の基底は基底のテンソル積.typ", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_001_theorem_tensor_product_basis（labels: tensor_basis）の (3) のうち、一般の基底についての前半と、その証明の Step 3・Step 5。本文には (3) の標準基底の場合（族 (f_I) が基底で次元が 2^M）だけを残した。(3) の主張文は一般の基底についての前半だけを写し、Step 3・Step 5 は本文にあったときの内容のまま。）"]),
      paragraph([
        "(3) ",
        math(String.raw`\{u_1,u_2\}`),
        " を ",
        math(String.raw`\mathbb{C}^2`),
        " の任意の ",
        math(String.raw`\mathbb{C}`),
        "-基底とするとき、族 ",
        math(String.raw`\left(u_{a_1}\boxtimes\cdots\boxtimes u_{a_M}\right)_{(a_1,\dots,a_M)\in\{1,2\}^M}`),
        " は ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
      ]),
      paragraph([
        "Step 3: 有限次元線型空間についての 2 つの事実。以下で次を使う。",
      ]),
      list([
        [
          "(a) ",
          math(String.raw`d`),
          " 次元 ",
          math(String.raw`\mathbb{C}`),
          "-線型空間を張る有限族の元数は ",
          math(String.raw`d`),
          " 以上である。",
        ],
        [
          "(b) したがって、",
          math(String.raw`d`),
          " 次元 ",
          math(String.raw`\mathbb{C}`),
          "-線型空間を張る、ちょうど ",
          math(String.raw`d`),
          " 個の元からなる族は基底である。実際、線型独立でなければ、ある元が他の元の線型結合になり、その元を除いた ",
          math(String.raw`d-1`),
          " 個の族がなお全体を張るので (a) に反する。",
        ],
      ]),
      paragraph([
        "Step 5: (3) の一般の基底の場合。",
        math(String.raw`\{u_1,u_2\}`),
        " は基底だから、各 ",
        math(String.raw`e_i`),
        "（",
        math(String.raw`i\in\{1,2\}`),
        "）は ",
        math(String.raw`e_i=\sum_{a=1}^{2}d^{(i)}_{a}u_a`),
        "（",
        math(String.raw`d^{(i)}_{a}\in\mathbb{C}`),
        "）と書ける。",
        math(String.raw`I\in\mathcal{I}_M`),
        " を固定し、",
        math(String.raw`f_I=e_{i_1}\boxtimes\cdots\boxtimes e_{i_M}`),
        " の第 ",
        math(String.raw`1`),
        " 因子から順にこの展開を代入する。",
        ref("kronecker_multilinear"),
        " の数ベクトル版を第 ",
        math(String.raw`j`),
        " 因子に適用する操作を ",
        math(String.raw`j=1,2,\dots,M`),
        " と繰り返す（",
        math(String.raw`j`),
        " についての帰納法）と、",
      ]),
      displayMath(
        String.raw`f_I
= \sum_{(a_1,\dots,a_M)\in\{1,2\}^M}
\left(\prod_{k=1}^{M} d^{(i_k)}_{a_k}\right)
\left(u_{a_1}\boxtimes\cdots\boxtimes u_{a_M}\right)
\quad (\because \text{各因子についての線型性})`,
      ),
      paragraph([
        "を得る（各段階で和の項数が ",
        math(String.raw`2`),
        " 倍になり、",
        math(String.raw`M`),
        " 段階で ",
        math(String.raw`2^M`),
        " 項になる）。よって ",
        math(String.raw`f_I`),
        " は族 ",
        math(String.raw`\left(u_{a_1}\boxtimes\cdots\boxtimes u_{a_M}\right)_{(a_1,\dots,a_M)\in\{1,2\}^M}`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-線型結合である。Step 1 より ",
        math(String.raw`(f_I)`),
        " は ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " を張るから、この族も ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " を張る（既知の基底の各元がこの族の線型結合で書けるので、既知の基底が張る空間はこの族が張る空間に含まれる）。この族の元数は ",
        math(String.raw`\#\{1,2\}^M=2^M`),
        " であり、Step 1 より ",
        math(String.raw`\dim_{\mathbb{C}}\mathbb{C}^{2^M}=2^M`),
        " であるから、Step 3 (b) よりこの族は基底である。",
      ]),
      paragraph([
        "退避時の注記: 本文の ",
        ref("tensor_basis"),
        " を引く箇所のうち (3) を使うのは ",
        math(String.raw`(f_I)_{I\in\mathcal{I}}`),
        " が基底であることだけで、一般の基底 ",
        math(String.raw`\{u_1,u_2\}`),
        " の側はどこからも使われない。加えて、上の Step 3 (a)「張る有限族の元数は次元以上」は本文で証明していない一般論である。本文へ戻すなら、行列についての主張（このノートの次の項目、もとの (2)）の証明と同じく、張ることと線型独立であることを数ベクトルのクロネッカー積について成分の比較で示す主張を置いてから、その二つで基底とする。Lean にはこの内容の形式化は無い。（2026-11-13 に、もとの (2) も退避し、本文に残した (3) の標準基底の場合を (2) に繰り上げた。）",
      ]),
    ],
  },
  {
    id: "note_linear_space_general_001_theorem_tensor_product_basis_kronecker_family_of_basis_unused_by_chapter_goals",
    targets: ["tensor_basis", "kronecker_family_of_spanning_family_spans"],
    title: { tex: String.raw`\mathrm{Mat}(2,\mathbb{C})\text{ の一般の基底のクロネッカー積の族は }\mathrm{Mat}(2^M,\mathbb{C})\text{ の基底である}` },
    origin: { path: "_old/typst/parts/002_線型空間の一般論/000_theorem_テンソル積の基底は基底のテンソル積.typ", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_001_theorem_tensor_product_basis（labels: tensor_basis）の (2) と、その証明の Step 3。記号（M、⊠、行列単位、多重添字）は本文の ", ref("tensor_basis"), " と同じ。主張文と Step 3 は本文にあったときの内容のまま。）"]),
      paragraph([
        "(2) ",
        math(String.raw`\mathcal{B}=\{b_1,b_2,b_3,b_4\}`),
        " を ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の任意の ",
        math(String.raw`\mathbb{C}`),
        "-基底とするとき、多重添字 ",
        math(String.raw`(a_1,\dots,a_M)\in\{1,2,3,4\}^M`),
        " で添字づけられた ",
        math(String.raw`4^M`),
        " 個の元からなる族",
        math(String.raw`\ \left(b_{a_1}\boxtimes\cdots\boxtimes b_{a_M}\right)_{(a_1,\dots,a_M)\in\{1,2,3,4\}^M}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
      ]),
      paragraph([
        "Step 3: (2)。",
        math(String.raw`\mathcal{B}=\{b_1,\dots,b_4\}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底だから、",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " を張り（任意の ",
        math(String.raw`A \in \mathrm{Mat}(2,\mathbb{C})`),
        " について ",
        math(String.raw`c_1,\dots,c_4 \in \mathbb{C}`),
        " があって ",
        math(String.raw`A = \sum_{a=1}^{4} c_a b_a`),
        "）、かつ線型独立である（",
        math(String.raw`\sum_{a=1}^{4} c_a b_a = O`),
        " ならば ",
        math(String.raw`c_1 = \dots = c_4 = 0_{\mathbb{C}}`),
        "。",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列、",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^M`),
        "、",
        math(String.raw`N := 4^M`),
        " とし、",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " を全単射（",
        ref("kronecker_family_of_spanning_family_spans"),
        " の主張文のとおり ",
        math(String.raw`\#\mathcal{P} = 4^M`),
        " なので存在する）として ",
        math(String.raw`F_q := b_{\pi(q)_1}\boxtimes\cdots\boxtimes b_{\pi(q)_M}`),
        "（",
        math(String.raw`q \in \{1,\dots,N\}`),
        "）とおく。",
        ref("kronecker_family_of_spanning_family_spans"),
        " より族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " を張り、",
        "線型独立な族のクロネッカー積の族は線型独立",
        " より ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は線型独立である。張り、かつ線型独立なので、",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
        math(String.raw`\pi`),
        " は全単射なので、",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は族 ",
        math(String.raw`\left(b_{a_1}\boxtimes\cdots\boxtimes b_{a_M}\right)_{(a_1,\dots,a_M)\in\mathcal{P}}`),
        " の元を ",
        math(String.raw`\pi`),
        " で並べたものであり、この族は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
      ]),
      paragraph([
        "退避時の注記: (2) を引いていた ",
        ref("Z_Y_generate_algebra"),
        " は張ることだけを使うので ",
        ref("kronecker_family_of_spanning_family_spans"),
        " を、",
        "Z_m, Y_m の線型独立性",
        " は線型独立であることだけを使うので ",
        "線型独立な族のクロネッカー積の族は線型独立",
        " を直接引くようになり、(2) は本文のどこからも引かれない。本文へ戻すなら、この主張文と Step 3 をそのまま ",
        ref("tensor_basis"),
        " へ戻せばよい（張る側の主張は本文にあり、線型独立の側はこの参照用ノートにある）。Lean の形式化は ",
        math(String.raw`\texttt{Ising2D.tensor\_basis\_kronecker\_family\_of\_basis}`),
        "（lean/Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/TheoremTensorBasisKroneckerFamilyOfBasis.lean）にある。",
      ]),
    ],
  },
  {
    id: "note_linear_space_general_claim_kronecker_family_of_independent_family_is_independent_unused_by_chapter_goals",
    targets: ["kronecker_family_of_spanning_family_spans"],
    title: { text: "線型独立な族のクロネッカー積の族は線型独立" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_claim_kronecker_family_of_independent_family_is_independent。labels: kronecker_family_of_independent_family_is_independent。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        " とし、記号は ",
        ref("def_kronecker"),
        " のものとする。",
        math(String.raw`b_1,b_2,b_3,b_4 \in \mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " 上線型独立、すなわち ",
        math(String.raw`c_1,c_2,c_3,c_4 \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{a=1}^{4} c_a b_a = O`),
        " を満たすならば ",
        math(String.raw`c_1 = c_2 = c_3 = c_4 = 0_{\mathbb{C}}`),
        " であるとする。",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^M`),
        "、",
        math(String.raw`N := 4^M`),
        " とし、",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " を任意の全単射として ",
        math(String.raw`\pi(q) = (\pi(q)_1,\dots,\pi(q)_M)`),
        " と書き",
      ]),
      displayMath(
        String.raw`F_q := b_{\pi(q)_1}\boxtimes\cdots\boxtimes b_{\pi(q)_M} \in \mathrm{Mat}(2^M,\mathbb{C}) \qquad (q \in \{1,\dots,N\})`,
      ),
      paragraph([
        "とおく（",
        math(String.raw`\mathcal{P}`),
        "・",
        math(String.raw`\pi`),
        "・",
        math(String.raw`F_q`),
        " の置き方は ",
        ref("kronecker_family_of_spanning_family_spans"),
        " と同じ）。このとき族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " 上線型独立である。すなわち ",
        math(String.raw`d_1,\dots,d_N \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{q=1}^{N} d_q F_q = O`),
        " を満たすならば、すべての ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q = 0_{\mathbb{C}}`),
        " である。行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列、",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記による。",
      ]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`d_1,\dots,d_N \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{q=1}^{N} d_q F_q = O`),
        " を満たすとする。証明の中だけで使う記号を次のように置く。",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        " について、",
        math(String.raw`\{1,2\}^{s}`),
        " は ",
        math(String.raw`\{1,2\}`),
        " の元の ",
        math(String.raw`s`),
        " 個組の全体、",
        math(String.raw`\{1,2,3,4\}^{M-s}`),
        " は ",
        math(String.raw`\{1,2,3,4\}`),
        " の元の ",
        math(String.raw`M-s`),
        " 個組 ",
        math(String.raw`\tau = (\tau_{s+1},\dots,\tau_M)`),
        "（成分の番号は ",
        math(String.raw`s+1`),
        " から ",
        math(String.raw`M`),
        "）の全体とする。",
        math(String.raw`0`),
        " 個組の集合は空の組 ",
        math(String.raw`()`),
        " だけを元にもつ。",
        math(String.raw`\{1,2\}^{M} = \mathcal{I}_M`),
        " である。",
      ]),
      paragraph([
        "(a) ",
        math(String.raw`q \in \{1,\dots,N\}`),
        "、",
        math(String.raw`U = (u_1,\dots,u_s),\ V = (v_1,\dots,v_s) \in \{1,2\}^{s}`),
        " について ",
        math(String.raw`P^{(s)}_q(U,V) \in \mathbb{C}`),
        " を",
      ]),
      displayMath(
        String.raw`P^{(0)}_q((),()) := 1_{\mathbb{C}},
\qquad
P^{(s)}_q(U,V) := \prod_{k=1}^{s}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}\quad (s \geq 1)`,
      ),
      paragraph([
        "と定める（有限積は ",
        ref("def_finite_product_of_complex_numbers"),
        "）。",
        math(String.raw`s \in \{1,\dots,M\}`),
        "、",
        math(String.raw`U' = (u_1,\dots,u_{s-1}),\ V' = (v_1,\dots,v_{s-1}) \in \{1,2\}^{s-1}`),
        "、",
        math(String.raw`u, v \in \{1,2\}`),
        " について ",
        math(String.raw`(U',u) := (u_1,\dots,u_{s-1},u)`),
        "、",
        math(String.raw`(V',v) := (v_1,\dots,v_{s-1},v)`),
        " と書くと",
      ]),
      displayMath(
        String.raw`P^{(s)}_q((U',u),(V',v)) = P^{(s-1)}_q(U',V')\,\bigl(b_{\pi(q)_s}\bigr)_{uv}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`s \geq 2`),
        " では、",
        math(String.raw`u_s := u`),
        "、",
        math(String.raw`v_s := v`),
        " として",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(s)}_q((U',u),(V',v))
&= \prod_{k=1}^{s}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}
&&\bigl(\because\ P^{(s)}_q\ \text{の定義}\bigr)\\
&= \Bigl(\prod_{k=1}^{s-1}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}\Bigr)\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ \blkref{def_finite_product_of_complex_numbers}\ (m \to s-1,\ z_j \to (b_{\pi(q)_j})_{u_jv_j})\bigr)\\
&= P^{(s-1)}_q(U',V')\,\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ P^{(s-1)}_q\ \text{の定義を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`s = 1`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(1)}_q((u),(v))
&= \prod_{k=1}^{1}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}
&&\bigl(\because\ P^{(1)}_q\ \text{の定義}\ (u_1 := u,\ v_1 := v)\bigr)\\
&= \bigl(b_{\pi(q)_1}\bigr)_{uv}
&&\bigl(\because\ \blkref{def_finite_product_of_complex_numbers}\ \text{の}\ m = 1\ \text{の式}\bigr)\\
&= 1_{\mathbb{C}}\,\bigl(b_{\pi(q)_1}\bigr)_{uv}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&= P^{(0)}_q((),())\,\bigl(b_{\pi(q)_1}\bigr)_{uv}
&&\bigl(\because\ P^{(0)}_q\ \text{の定義を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。この式を (R) と呼ぶ。",
      ]),
      paragraph([
        "(b) ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " と ",
        math(String.raw`\tau \in \{1,2,3,4\}^{M-s}`),
        " について ",
        math(String.raw`\chi^{(s)}_q(\tau) \in \mathbb{C}`),
        " を、",
        math(String.raw`s`),
        " を ",
        math(String.raw`M`),
        " から下げる帰納法で",
      ]),
      displayMath(
        String.raw`\chi^{(M)}_q(()) := 1_{\mathbb{C}},
\qquad
\chi^{(s-1)}_q((a,\tau')) := \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
\quad (s \in \{1,\dots,M\},\ a \in \{1,2,3,4\},\ \tau' \in \{1,2,3,4\}^{M-s})`,
      ),
      paragraph([
        "と定める。ここで ",
        math(String.raw`(a,\tau') := (a,\tau'_{s+1},\dots,\tau'_M) \in \{1,2,3,4\}^{M-s+1}`),
        "（成分の番号は ",
        math(String.raw`s`),
        " から ",
        math(String.raw`M`),
        "）であり、",
        math(String.raw`\{1,2,3,4\}^{M-s+1}`),
        " の元はどれもただ一通りにこの形に書ける。",
        math(String.raw`\delta`),
        " は ",
        ref("def_kronecker_delta"),
        "（",
        math(String.raw`n \to 4`),
        "）である。",
      ]),
      paragraph([
        "(c) ",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        " について主張 ",
        math(String.raw`A(s)`),
        " を次で定める（左辺の和は ",
        ref("def_finite_sum_of_complex_numbers"),
        "）。",
      ]),
      list([
        [
          math(String.raw`A(s)`),
          ": すべての ",
          math(String.raw`U, V \in \{1,2\}^{s}`),
          " と ",
          math(String.raw`\tau \in \{1,2,3,4\}^{M-s}`),
          " について ",
          math(String.raw`\sum_{q=1}^{N} d_q\Bigl(P^{(s)}_q(U,V)\,\chi^{(s)}_q(\tau)\Bigr) = 0_{\mathbb{C}}`),
          "。",
        ],
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`A(M)`),
        " が成り立つ。",
        math(String.raw`U = (u_1,\dots,u_M),\ V = (v_1,\dots,v_M) \in \mathcal{I}_M`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{q=1}^{N} d_q\Bigl(P^{(M)}_q(U,V)\,\chi^{(M)}_q(())\Bigr)
&= \sum_{q=1}^{N} d_q\Bigl(P^{(M)}_q(U,V)\,1_{\mathbb{C}}\Bigr)
&&\bigl(\because\ \chi^{(M)}_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\,P^{(M)}_q(U,V)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\prod_{k=1}^{M}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}
&&\bigl(\because\ P^{(M)}_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\,\bigl(F_q\bigr)_{\nu(U),\nu(V)}
&&\bigl(\because\ \blkref{def_kronecker}\ (2)\ (A_k \to b_{\pi(q)_k},\ I \to U,\ J \to V)\ \text{を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} \bigl(d_qF_q\bigr)_{\nu(U),\nu(V)}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \Bigl(\sum_{q=1}^{N} d_qF_q\Bigr)_{\nu(U),\nu(V)}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\ (m, n \to 2^M,\ r \to N,\ X_j \to d_jF_j)\ \text{を右辺から左辺へ}\bigr)\\
&= O_{\nu(U),\nu(V)}
&&\bigl(\because\ \textstyle\sum_{q=1}^{N} d_qF_q = O\ \text{の仮定}\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{def_zero_matrix})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\{1,2,3,4\}^{0}`),
        " の元は ",
        math(String.raw`()`),
        " だけなので ",
        math(String.raw`A(M)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 2: ",
        math(String.raw`s \in \{1,\dots,M\}`),
        " について、",
        math(String.raw`A(s)`),
        " が成り立てば ",
        math(String.raw`A(s-1)`),
        " が成り立つ。",
        math(String.raw`U', V' \in \{1,2\}^{s-1}`),
        " と ",
        math(String.raw`\tau' \in \{1,2,3,4\}^{M-s}`),
        " を固定し、",
      ]),
      displayMath(
        String.raw`w_q := d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr) \in \mathbb{C}\quad (q \in \{1,\dots,N\}),
\qquad
B := \sum_{q=1}^{N} w_q\,b_{\pi(q)_s} \in \mathrm{Mat}(2,\mathbb{C})`,
      ),
      paragraph([
        "とおく。",
      ]),
      paragraph([
        "(2a) ",
        math(String.raw`B = O`),
        "。",
        math(String.raw`u, v \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
B_{uv}
&= \Bigl(\sum_{q=1}^{N} w_q\,b_{\pi(q)_s}\Bigr)_{uv}
&&(\because\ B\ \text{の定義})\\
&= \sum_{q=1}^{N} \bigl(w_q\,b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\ (m, n \to 2,\ r \to N,\ X_j \to w_jb_{\pi(j)_s})\bigr)\\
&= \sum_{q=1}^{N} w_q\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} \Bigl(d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ w_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\bigl(b_{\pi(q)_s}\bigr)_{uv}\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\chi^{(s)}_q(\tau')\bigl(b_{\pi(q)_s}\bigr)_{uv}\Bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\bigl(b_{\pi(q)_s}\bigr)_{uv}\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(\Bigl(P^{(s-1)}_q(U',V')\bigl(b_{\pi(q)_s}\bigr)_{uv}\Bigr)\chi^{(s)}_q(\tau')\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s)}_q((U',u),(V',v))\,\chi^{(s)}_q(\tau')\Bigr)
&&\bigl(\because\ \text{(R) を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ A(s)\ (U \to (U',u),\ V \to (V',v),\ \tau \to \tau')\bigr)\\
&= O_{uv}
&&\bigl(\because\ \blkref{def_zero_matrix}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`u, v \in \{1,2\}`),
        " は任意なので ",
        math(String.raw`B`),
        " と ",
        math(String.raw`O`),
        " の 4 つの成分がすべて一致し、",
        math(String.raw`B = O`),
        "。",
      ]),
      paragraph([
        "(2b) ",
        math(String.raw`B = \sum_{a=1}^{4}\Bigl(\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}\Bigr)b_a`),
        "。",
        math(String.raw`q \in \{1,\dots,N\}`),
        " を固定する。",
        math(String.raw`a \neq \pi(q)_s`),
        " のすべての ",
        math(String.raw`a \in \{1,2,3,4\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_{\pi(q)_s\,a}\,b_a
&= 0_{\mathbb{C}}\,b_a
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\bigr)\\
&= O
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix})
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
b_{\pi(q)_s}
&= 1_{\mathbb{C}}\,b_{\pi(q)_s}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}\bigr)\\
&= \delta_{\pi(q)_s\,\pi(q)_s}\,b_{\pi(q)_s}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{a=1}^{4}\delta_{\pi(q)_s\,a}\,b_a
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (\text{このブロックの}\ m, n \to 2,\ r \to 4,\ X_a \to \delta_{\pi(q)_s\,a}b_a,\ \text{このブロックの}\ q \to \pi(q)_s)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である（最後の行の前提「",
        math(String.raw`a \neq \pi(q)_s`),
        " なら ",
        math(String.raw`\delta_{\pi(q)_s\,a}b_a = O`),
        "」は、この鎖の前に置いた式）。これを使って",
      ]),
      displayMath(String.raw`\begin{aligned}
B
&= \sum_{q=1}^{N} w_q\,b_{\pi(q)_s}
&&(\because\ B\ \text{の定義})\\
&= \sum_{q=1}^{N} w_q\Bigl(\sum_{a=1}^{4}\delta_{\pi(q)_s\,a}\,b_a\Bigr)
&&\bigl(\because\ \text{上の}\ b_{\pi(q)_s}\ \text{の表示を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N}\sum_{a=1}^{4} w_q\bigl(\delta_{\pi(q)_s\,a}\,b_a\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\ (\text{このブロックの}\ m, n \to 2,\ r \to 4,\ c \to w_q,\ X_j \to \delta_{\pi(q)_s\,j}b_j)\ \text{を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N}\sum_{a=1}^{4}\bigl(w_q\,\delta_{\pi(q)_s\,a}\bigr)b_a
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (\text{このブロックの}\ a \to w_q,\ b \to \delta_{\pi(q)_s\,a},\ A \to b_a)\ \text{を各項へ同時に適用}\bigr)\\
&= \sum_{a=1}^{4}\sum_{q=1}^{N}\bigl(w_q\,\delta_{\pi(q)_s\,a}\bigr)b_a
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (\text{このブロックの}\ m, n \to 2,\ r \to N,\ s \to 4,\ \text{添字}\ a \to q,\ b \to a)\bigr)\\
&= \sum_{a=1}^{4}\Bigl(\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}\Bigr)b_a
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m, n \to 2,\ r \to N)\ \text{を各}\ a\ \text{へ同時に適用}\bigr)
\end{aligned}`),
      paragraph([
        "(2c) (2a) と (2b) より ",
        math(String.raw`\sum_{a=1}^{4}\Bigl(\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}\Bigr)b_a = O`),
        " である。",
        math(String.raw`b_1,\dots,b_4`),
        " の線型独立性の仮定（",
        math(String.raw`c_a \to \sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}`),
        "）より、すべての ",
        math(String.raw`a \in \{1,2,3,4\}`),
        " について ",
        math(String.raw`\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a} = 0_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "(2d) ",
        math(String.raw`a \in \{1,2,3,4\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s-1)}_q((a,\tau'))\Bigr)
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\chi^{(s)}_q(\tau')\,\delta_{\pi(q)_s\,a}\Bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\delta_{\pi(q)_s\,a}\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} \Bigl(d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)\delta_{\pi(q)_s\,a}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}
&&\bigl(\because\ w_q\ \text{の定義を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \text{(2c)})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`U', V' \in \{1,2\}^{s-1}`),
        "、",
        math(String.raw`\tau'`),
        "、",
        math(String.raw`a`),
        " は任意で、",
        math(String.raw`\{1,2,3,4\}^{M-s+1}`),
        " の元はどれも ",
        math(String.raw`(a,\tau')`),
        " の形なので、",
        math(String.raw`A(s-1)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 3: ",
        math(String.raw`A(0)`),
        "。Step 1 と Step 2 から、",
        math(String.raw`s`),
        " を ",
        math(String.raw`M`),
        " から ",
        math(String.raw`0`),
        " まで下げる帰納法で ",
        math(String.raw`A(0)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 4: ",
        math(String.raw`\chi^{(s)}_q`),
        " の値。",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        "、",
        math(String.raw`q \in \{1,\dots,N\}`),
        "、",
        math(String.raw`\tau \in \{1,2,3,4\}^{M-s}`),
        " について、次の主張 ",
        math(String.raw`E(s)`),
        " を ",
        math(String.raw`s`),
        " を ",
        math(String.raw`M`),
        " から下げる帰納法で示す。",
      ]),
      list([
        [
          math(String.raw`E(s)`),
          ": ",
          math(String.raw`s < k \leq M`),
          " のすべての ",
          math(String.raw`k`),
          " で ",
          math(String.raw`\pi(q)_k = \tau_k`),
          " ならば ",
          math(String.raw`\chi^{(s)}_q(\tau) = 1_{\mathbb{C}}`),
          "、そうでなければ ",
          math(String.raw`\chi^{(s)}_q(\tau) = 0_{\mathbb{C}}`),
          "。",
        ],
      ]),
      paragraph([
        math(String.raw`s = M`),
        " のとき、",
        math(String.raw`M < k \leq M`),
        " となる ",
        math(String.raw`k`),
        " は無く条件は空であり、",
        math(String.raw`\chi^{(M)}_q(()) = 1_{\mathbb{C}}`),
        "（",
        math(String.raw`\chi^{(M)}_q`),
        " の定義）。",
        math(String.raw`E(s)`),
        " が成り立つとし、",
        math(String.raw`(a,\tau') \in \{1,2,3,4\}^{M-s+1}`),
        " を取る。",
        math(String.raw`\pi(q)_s = a`),
        " かつ ",
        math(String.raw`s < k \leq M`),
        " のすべての ",
        math(String.raw`k`),
        " で ",
        math(String.raw`\pi(q)_k = \tau'_k`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(s-1)}_q((a,\tau'))
&= \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義}\bigr)\\
&= 1_{\mathbb{C}}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\ \text{と}\ \pi(q)_s = a\bigr)\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\ E(s)\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\pi(q)_s \neq a`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(s-1)}_q((a,\tau'))
&= \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義}\bigr)\\
&= 0_{\mathbb{C}}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\ \text{と}\ \pi(q)_s \neq a\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\pi(q)_s = a`),
        " で、",
        math(String.raw`s < k \leq M`),
        " のある ",
        math(String.raw`k`),
        " で ",
        math(String.raw`\pi(q)_k \neq \tau'_k`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(s-1)}_q((a,\tau'))
&= \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義}\bigr)\\
&= \delta_{\pi(q)_s\,a}\,0_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\ E(s)\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`(a,\tau')`),
        " の第 ",
        math(String.raw`s`),
        " 成分は ",
        math(String.raw`a`),
        "、第 ",
        math(String.raw`k`),
        " 成分（",
        math(String.raw`s < k \leq M`),
        "）は ",
        math(String.raw`\tau'_k`),
        " なので、三つの場合を合わせて ",
        math(String.raw`E(s-1)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 5: 結論。",
        math(String.raw`q_0 \in \{1,\dots,N\}`),
        " を任意に取る。",
        math(String.raw`E(0)`),
        "（",
        math(String.raw`\tau \to \pi(q_0)`),
        "）より、",
        math(String.raw`\pi(q) = \pi(q_0)`),
        " ならば ",
        math(String.raw`\chi^{(0)}_q(\pi(q_0)) = 1_{\mathbb{C}}`),
        "、そうでなければ ",
        math(String.raw`\chi^{(0)}_q(\pi(q_0)) = 0_{\mathbb{C}}`),
        "。",
        math(String.raw`\pi`),
        " は単射なので、",
        math(String.raw`\pi(q) = \pi(q_0)`),
        " は ",
        math(String.raw`q = q_0`),
        " と同値である。よって ",
        math(String.raw`q \neq q_0`),
        " のすべての ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
d_q\Bigl(P^{(0)}_q((),())\,\chi^{(0)}_q(\pi(q_0))\Bigr)
&= d_q\Bigl(P^{(0)}_q((),())\,0_{\mathbb{C}}\Bigr)
&&\bigl(\because\ E(0)\ \text{と}\ q \neq q_0\bigr)\\
&= d_q\,0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
d_{q_0}
&= d_{q_0}\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&= d_{q_0}\bigl(1_{\mathbb{C}}\,1_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&= d_{q_0}\Bigl(P^{(0)}_{q_0}((),())\,1_{\mathbb{C}}\Bigr)
&&\bigl(\because\ P^{(0)}_{q_0}\ \text{の定義を右辺から左辺へ}\bigr)\\
&= d_{q_0}\Bigl(P^{(0)}_{q_0}((),())\,\chi^{(0)}_{q_0}(\pi(q_0))\Bigr)
&&\bigl(\because\ E(0)\ (q \to q_0,\ \tau \to \pi(q_0))\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(0)}_q((),())\,\chi^{(0)}_q(\pi(q_0))\Bigr)
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (m \to N,\ z_j \to d_j(P^{(0)}_j((),())\,\chi^{(0)}_j(\pi(q_0))),\ n \to q_0)\ \text{と上の}\ q \neq q_0\ \text{の項を右辺から左辺へ}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \text{Step 3 の}\ A(0)\ (U, V \to (),\ \tau \to \pi(q_0))\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`q_0`),
        " は任意なので、すべての ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q = 0_{\mathbb{C}}`),
        "。",
      ]),
    ],
  },
  {
    id: "note_transfer_matrix_002_claim_Z_Y_linearly_independent_unused_by_chapter_goals",
    targets: ["def_jordan_wigner_Z_matrices"],
    title: { text: "Z_m, Y_m の線型独立性" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/thermodynamic_limit_column_limit_and_closed_form.ts の主張ブロック transfer_matrix_002_claim_Z_Y_linearly_independent。labels: Z_Y_linearly_independent。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}}`),
        " と ",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        " を ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元として考える。このとき",
      ]),
      displayMath(
        String.raw`Z_1, \dots, Z_{M_{\mathrm{col}}}, Y_1, \dots, Y_{M_{\mathrm{col}}} \text{ は } \mathbb{C} \text{ 上線型独立}`,
      ),
      paragraph([
        "すなわち ",
        math(String.raw`\alpha_1,\dots,\alpha_{M_{\mathrm{col}}},\beta_1,\dots,\beta_{M_{\mathrm{col}}} \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m Z_m+\sum_{m=1}^{M_{\mathrm{col}}}\beta_m Y_m=O`),
        "（",
        math(String.raw`O\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列。行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、二つの有限和の和は ",
        ref("def_matrix_sum"),
        "）を満たすならば、すべての ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について ",
        math(String.raw`\alpha_m=\beta_m=0_{\mathbb{C}}`),
        " である（",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "以下、",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z\in\mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        ref("def_pauli_matrices"),
        " で定めた二次の Pauli 行列、",
        math(String.raw`I:=I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " は ",
        ref("def_identity_matrix"),
        " の単位行列（",
        math(String.raw`n=2`),
        "）である（",
        math(String.raw`i\in\mathbb{C}`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位）。",
        ref("def_site_pauli_matrices"),
        " のとおり ",
        math(String.raw`\sigma_k^a`),
        "（",
        math(String.raw`a\in\{x,y,z\}`),
        "）は第 ",
        math(String.raw`k`),
        " 番目の因子（サイト）のみが ",
        math(String.raw`\sigma^a`),
        " で他の因子がすべて ",
        math(String.raw`I`),
        " である元である。",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`\mathcal{B}:=(I,\sigma^x,\sigma^y,\sigma^z)`),
        " を 4 つの元の族とする。",
        math(String.raw`2_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r=2`),
        " で、",
        math(String.raw`2_{\mathbb{C}}=(2,0)\neq(0,0)=0_{\mathbb{C}}`),
        " なので ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        "（",
        ref("multiplicative_group_of_cc"),
        "）である。",
        math(String.raw`\mathcal{B}`),
        " が線型独立であること、すなわち ",
        math(String.raw`c_0,c_x,c_y,c_z\in\mathbb{C}`),
        " が ",
        math(String.raw`c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z = O`),
        "（",
        math(String.raw`O\in\mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列。左辺の和は左から結ぶ）を満たすならば ",
        math(String.raw`c_0=c_x=c_y=c_z=0_{\mathbb{C}}`),
        " であることを、成分の比較で示す。左辺を ",
        math(String.raw`L := c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z`),
        " とおく。体の公理（積の可換律・結合律・単位元、加法の可換律・単位元）は ",
        ref("complex_numbers_form_a_field"),
        " のものである。Pauli 行列の成分の行は ",
        ref("def_pauli_matrices"),
        " で定めた ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " の成分であり、成分の ",
        math(String.raw`0, 1, -1`),
        " は ",
        math(String.raw`0_{\mathbb{C}}, 1_{\mathbb{C}}, -1_{\mathbb{C}}`),
        "、",
        math(String.raw`-z`),
        " は ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`(-1_{\mathbb{C}})z`),
        "、差は ",
        ref("def_complex_difference"),
        " の差である。まず ",
        math(String.raw`L`),
        " の 4 つの成分を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
L_{11}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{11}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{11} + (c_x\sigma^x)_{11}) + (c_y\sigma^y)_{11}\bigr) + (c_z\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{11} + c_x(\sigma^x)_{11}) + c_y(\sigma^y)_{11}\bigr) + c_z(\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{11} + c_x(\sigma^x)_{11}) + c_y(\sigma^y)_{11}\bigr) + c_z(\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x(\sigma^x)_{11}) + c_y(\sigma^y)_{11}\bigr) + c_z(\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x 0_{\mathbb{C}}) + c_y 0_{\mathbb{C}}\bigr) + c_z 1_{\mathbb{C}}
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (1,1)\ \text{成分})\\
&= \bigl((c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr) + c_z 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= (c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + c_z 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}} + 0_{\mathbb{C}})\bigr)\\
&= c_0 1_{\mathbb{C}} + c_z 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}})\bigr)\\
&= c_0 + c_z
&&(\because\ \text{積の単位元を 2 か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
L_{12}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{12}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{12} + (c_x\sigma^x)_{12}) + (c_y\sigma^y)_{12}\bigr) + (c_z\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{12} + c_x(\sigma^x)_{12}) + c_y(\sigma^y)_{12}\bigr) + c_z(\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{12} + c_x(\sigma^x)_{12}) + c_y(\sigma^y)_{12}\bigr) + c_z(\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x(\sigma^x)_{12}) + c_y(\sigma^y)_{12}\bigr) + c_z(\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y(-i)\bigr) + c_z 0_{\mathbb{C}}
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (1,2)\ \text{成分})\\
&= \bigl((0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y(-i)\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= \bigl(c_x 1_{\mathbb{C}} + c_y(-i)\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to c_x 1_{\mathbb{C}})\bigr)\\
&= c_x 1_{\mathbb{C}} + c_y(-i)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\bigr)\\
&= c_x + c_y(-i)
&&(\because\ \text{積の単位元})\\
&= c_x + (-i)c_y
&&(\because\ \text{積の可換律})\\
&= c_x + \bigl(-(ic_y)\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to c_y)\bigr)\\
&= c_x - ic_y
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
L_{21}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{21}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{21} + (c_x\sigma^x)_{21}) + (c_y\sigma^y)_{21}\bigr) + (c_z\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{21} + c_x(\sigma^x)_{21}) + c_y(\sigma^y)_{21}\bigr) + c_z(\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{21} + c_x(\sigma^x)_{21}) + c_y(\sigma^y)_{21}\bigr) + c_z(\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x(\sigma^x)_{21}) + c_y(\sigma^y)_{21}\bigr) + c_z(\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y i\bigr) + c_z 0_{\mathbb{C}}
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (2,1)\ \text{成分})\\
&= \bigl((0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y i\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= \bigl(c_x 1_{\mathbb{C}} + c_y i\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to c_x 1_{\mathbb{C}})\bigr)\\
&= c_x 1_{\mathbb{C}} + c_y i
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\bigr)\\
&= c_x + c_y i
&&(\because\ \text{積の単位元})\\
&= c_x + ic_y
&&(\because\ \text{積の可換律})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
L_{22}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{22}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{22} + (c_x\sigma^x)_{22}) + (c_y\sigma^y)_{22}\bigr) + (c_z\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{22} + c_x(\sigma^x)_{22}) + c_y(\sigma^y)_{22}\bigr) + c_z(\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{22} + c_x(\sigma^x)_{22}) + c_y(\sigma^y)_{22}\bigr) + c_z(\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x(\sigma^x)_{22}) + c_y(\sigma^y)_{22}\bigr) + c_z(\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x 0_{\mathbb{C}}) + c_y 0_{\mathbb{C}}\bigr) + c_z(-1_{\mathbb{C}})
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (2,2)\ \text{成分})\\
&= \bigl((c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr) + c_z(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= (c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + c_z(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}} + 0_{\mathbb{C}})\bigr)\\
&= c_0 1_{\mathbb{C}} + c_z(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}})\bigr)\\
&= c_0 + c_z(-1_{\mathbb{C}})
&&(\because\ \text{積の単位元})\\
&= c_0 + (-1_{\mathbb{C}})c_z
&&(\because\ \text{積の可換律})\\
&= c_0 + (-c_z)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= c_0 - c_z
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`L = O`),
        " と上の 4 本の鎖から、次の (p)〜(s) を得る。",
      ]),
      displayMath(String.raw`\text{(p)}\quad \begin{aligned}
c_0 + c_z
&= L_{11}
&&(\because\ L_{11}\ \text{の鎖を右辺から左辺へ})\\
&= O_{11}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\text{(q)}\quad \begin{aligned}
c_x - ic_y
&= L_{12}
&&(\because\ L_{12}\ \text{の鎖を右辺から左辺へ})\\
&= O_{12}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\text{(r)}\quad \begin{aligned}
c_x + ic_y
&= L_{21}
&&(\because\ L_{21}\ \text{の鎖を右辺から左辺へ})\\
&= O_{21}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\text{(s)}\quad \begin{aligned}
c_0 - c_z
&= L_{22}
&&(\because\ L_{22}\ \text{の鎖を右辺から左辺へ})\\
&= O_{22}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["これらから 4 つの係数が零であることを導く。"]),
      displayMath(String.raw`\begin{aligned}
c_0
&= (2_{\mathbb{C}}c_0)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to c_0)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_0 + c_z) + (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a \to c_0,\ b \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} + (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(p)})\\
&= (0_{\mathbb{C}} + 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(s)})\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_z
&= (2_{\mathbb{C}}c_z)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_0 + c_z) - (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ (a \to c_0,\ b \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} - (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(p)})\\
&= (0_{\mathbb{C}} - 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(s)})\\
&= \bigl(0_{\mathbb{C}} + (-0_{\mathbb{C}})\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= \bigl((-0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_x
&= (2_{\mathbb{C}}c_x)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to c_x)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_x + ic_y) + (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a \to c_x,\ b \to ic_y)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} + (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(r)})\\
&= (0_{\mathbb{C}} + 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(q)})\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
ic_y
&= \bigl(2_{\mathbb{C}}(ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to ic_y)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_x + ic_y) - (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ (a \to c_x,\ b \to ic_y)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} - (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(r)})\\
&= (0_{\mathbb{C}} - 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(q)})\\
&= \bigl(0_{\mathbb{C}} + (-0_{\mathbb{C}})\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= \bigl((-0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_y
&= 1_{\mathbb{C}}c_y
&&(\because\ \text{積の単位元を右辺から左辺へ})\\
&= \bigl((-i)\,i\bigr)c_y
&&\bigl(\because\ \blkref{negative_i_times_i_is_one_in_cc}\ \text{を右辺から左辺へ}\bigr)\\
&= (-i)(ic_y)
&&(\because\ \text{積の結合律})\\
&= (-i)\,0_{\mathbb{C}}
&&(\because\ \text{上の}\ ic_y = 0_{\mathbb{C}})\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to -i)\bigr)
\end{aligned}`),
      paragraph([
        "よって ",
        math(String.raw`\mathcal{B}`),
        " は線型独立である。以下",
      ]),
      displayMath(
        String.raw`e_1:=I,\quad e_2:=\sigma^x,\quad e_3:=\sigma^y,\quad e_4:=\sigma^z`,
      ),
      paragraph(["と番号を付ける。"]),
      paragraph([
        "Step 2: クロネッカー積の族の線型独立性。",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`N := 4^{M_{\mathrm{col}}}`),
        " とし、",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " を全単射（",
        math(String.raw`\mathcal{P}`),
        " の元は各成分が 4 通りの ",
        math(String.raw`M_{\mathrm{col}}`),
        " 個組なので ",
        math(String.raw`\#\mathcal{P} = 4^{M_{\mathrm{col}}}`),
        " であり、存在する）として ",
        math(String.raw`\pi(q) = (\pi(q)_1,\dots,\pi(q)_{M_{\mathrm{col}}})`),
        " と書き、",
      ]),
      displayMath(
        String.raw`F_q := e_{\pi(q)_1}\boxtimes\cdots\boxtimes e_{\pi(q)_{M_{\mathrm{col}}}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}) \qquad (q \in \{1,\dots,N\})`,
      ),
      paragraph([
        "とおく（",
        math(String.raw`\boxtimes`),
        " は ",
        ref("def_kronecker"),
        " (2) のクロネッカー積）。",
        math(String.raw`c_1,c_2,c_3,c_4\in\mathbb{C}`),
        " が ",
        math(String.raw`\sum_{a=1}^{4} c_a e_a = O`),
        " を満たすとする。",
      ]),
      displayMath(String.raw`\begin{aligned}
((c_1I+c_2\sigma^x)+c_3\sigma^y)+c_4\sigma^z
&= ((c_1e_1+c_2e_2)+c_3e_3)+c_4e_4
&&(\because\ \text{Step 1 の}\ e_1,e_2,e_3,e_4\ \text{の定義を右辺から左辺へ 4 か所へ})\\
&= \Bigl(\Bigl(\sum_{a=1}^{1} c_ae_a+c_2e_2\Bigr)+c_3e_3\Bigr)+c_4e_4
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r=1\ \text{の段を右辺から左辺へ}\bigr)\\
&= \Bigl(\sum_{a=1}^{2} c_ae_a+c_3e_3\Bigr)+c_4e_4
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r+1=2\ \text{の段を右辺から左辺へ}\bigr)\\
&= \sum_{a=1}^{3} c_ae_a+c_4e_4
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r+1=3\ \text{の段を右辺から左辺へ}\bigr)\\
&= \sum_{a=1}^{4} c_ae_a
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r+1=4\ \text{の段を右辺から左辺へ}\bigr)\\
&= O
&&(\because\ \text{仮定})
\end{aligned}`),
      paragraph([
        "なので、Step 1 の線型独立性（",
        math(String.raw`c_0 \to c_1,\ c_x \to c_2,\ c_y \to c_3,\ c_z \to c_4`),
        "）より ",
        math(String.raw`c_1=c_2=c_3=c_4=0_{\mathbb{C}}`),
        " である。よって ",
        math(String.raw`e_1,e_2,e_3,e_4`),
        " は ",
        "線型独立な族のクロネッカー積の族は線型独立",
        " の仮定を満たし（",
        math(String.raw`M \to M_{\mathrm{col}},\ b_a \to e_a,\ \pi \to \text{この Step の}\ \pi`),
        "）、族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " 上線型独立である。すなわち ",
        math(String.raw`d_1,\dots,d_N\in\mathbb{C}`),
        " が ",
        math(String.raw`\sum_{q=1}^{N} d_q F_q = O`),
        " を満たすならば、すべての ",
        math(String.raw`q\in\{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q = 0_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "Step 3: ",
        math(String.raw`Z_m,Y_m`),
        " のクロネッカー積による表示。",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " を固定し、",
        math(String.raw`j\in\{1,\dots,m\}`),
        " について",
      ]),
      displayMath(
        String.raw`a_j^{(z)}:=\begin{cases}x & (j<m)\\ z & (j=m)\end{cases}
\qquad
a_j^{(y)}:=\begin{cases}x & (j<m)\\ y & (j=m)\end{cases}`,
      ),
      paragraph([
        "と置く（",
        math(String.raw`a_j^{(z)},a_j^{(y)}\in\{x,y,z\}`),
        "）。",
        ref("def_jordan_wigner_Z_matrices"),
        "・",
        ref("def_jordan_wigner_Y_matrices"),
        " の因子 ",
        math(String.raw`F_j^{(z)},F_j^{(y)}`),
        "（それぞれの定義で、",
        math(String.raw`m`),
        " をこの Step で固定した ",
        math(String.raw`m`),
        " として置いた記号である。Step 2 の族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " とは別に定めた記号で、下付きの ",
        math(String.raw`j`),
        " はサイトの番号であって ",
        math(String.raw`F_q`),
        " の添字 ",
        math(String.raw`q`),
        " ではない。この証明では上付きの ",
        math(String.raw`(z)`),
        "・",
        math(String.raw`(y)`),
        " を必ず付けて書き分ける）について、",
        math(String.raw`j<m`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{の}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j^{(z)}}
&&(\because\ a_j^{(z)}\ \text{の定義}\ (j<m)\ \text{を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{の}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j^{(y)}}
&&(\because\ a_j^{(y)}\ \text{の定義}\ (j<m)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([math(String.raw`j=m`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^z
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{の}\ F_m^{(z)})\\
&= \sigma_m^{a_m^{(z)}}
&&(\because\ a_m^{(z)}\ \text{の定義を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_m^{(y)}
&= \sigma_m^y
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{の}\ F_m^{(y)})\\
&= \sigma_m^{a_m^{(y)}}
&&(\because\ a_m^{(y)}\ \text{の定義を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。これらを (k) と呼ぶ。このとき（",
        math(String.raw`m=1`),
        " のとき ",
        math(String.raw`\sigma^x`),
        " の因子は無く、",
        math(String.raw`m=M_{\mathrm{col}}`),
        " のとき ",
        math(String.raw`I`),
        " の因子は無い）",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \prod_{j=1}^{m}F_j^{(z)}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(z)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r\to m,\ a_j\to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^z}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(z)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r\to m,\ a_j\to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^y}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(y)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      paragraph([
        "Step 4: 対応する多重添字。Step 1 の番号付け ",
        math(String.raw`e_1=I,\ e_2=\sigma^x,\ e_3=\sigma^y,\ e_4=\sigma^z`),
        " のもとで、",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について多重添字 ",
        math(String.raw`\zeta(m),\eta(m)\in\mathcal{P}`),
        " を",
      ]),
      displayMath(
        String.raw`\zeta(m)_k:=\begin{cases}2 & (k<m)\\ 4 & (k=m)\\ 1 & (k>m)\end{cases}
\qquad
\eta(m)_k:=\begin{cases}2 & (k<m)\\ 3 & (k=m)\\ 1 & (k>m)\end{cases}`,
      ),
      paragraph([
        "で定める（",
        math(String.raw`k\in\{1,\dots,M_{\mathrm{col}}\}`),
        "）。",
        math(String.raw`\pi^{-1}:\mathcal{P}\to\{1,\dots,N\}`),
        " を Step 2 の全単射 ",
        math(String.raw`\pi`),
        " の逆写像とし（",
        math(String.raw`\pi(\pi^{-1}(p)) = p`),
        "、",
        math(String.raw`p\in\mathcal{P}`),
        "）、",
      ]),
      displayMath(
        String.raw`q_Z(m) := \pi^{-1}(\zeta(m)),\qquad q_Y(m) := \pi^{-1}(\eta(m)) \qquad (m\in\{1,\dots,M_{\mathrm{col}}\})`,
      ),
      paragraph([
        "とおく。",
        math(String.raw`q_Z(m),q_Y(m)\in\{1,\dots,N\}`),
        " である。このとき",
      ]),
      displayMath(String.raw`\begin{aligned}
F_{q_Z(m)}
&= e_{\pi(q_Z(m))_1}\boxtimes\cdots\boxtimes e_{\pi(q_Z(m))_{M_{\mathrm{col}}}}
&&(\because\ F_q\ \text{の定義}\ (q \to q_Z(m)))\\
&= e_{\pi(\pi^{-1}(\zeta(m)))_1}\boxtimes\cdots\boxtimes e_{\pi(\pi^{-1}(\zeta(m)))_{M_{\mathrm{col}}}}
&&(\because\ q_Z(m)\ \text{の定義})\\
&= e_{\zeta(m)_1}\boxtimes\cdots\boxtimes e_{\zeta(m)_{M_{\mathrm{col}}}}
&&(\because\ \pi(\pi^{-1}(p)) = p\ (p \to \zeta(m)))\\
&= \overbrace{e_2\boxtimes\cdots\boxtimes e_2}^{m-1}\boxtimes\overbrace{e_4}^{m\text{th}}\boxtimes\overbrace{e_1\boxtimes\cdots\boxtimes e_1}^{M_{\mathrm{col}}-m}
&&(\because\ \zeta(m)\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^z}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{Step 1 の}\ e_1,e_2,e_3,e_4\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= Z_m
&&(\because\ \text{Step 3 の}\ Z_m\ \text{の表示を右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
F_{q_Y(m)}
&= e_{\pi(q_Y(m))_1}\boxtimes\cdots\boxtimes e_{\pi(q_Y(m))_{M_{\mathrm{col}}}}
&&(\because\ F_q\ \text{の定義}\ (q \to q_Y(m)))\\
&= e_{\pi(\pi^{-1}(\eta(m)))_1}\boxtimes\cdots\boxtimes e_{\pi(\pi^{-1}(\eta(m)))_{M_{\mathrm{col}}}}
&&(\because\ q_Y(m)\ \text{の定義})\\
&= e_{\eta(m)_1}\boxtimes\cdots\boxtimes e_{\eta(m)_{M_{\mathrm{col}}}}
&&(\because\ \pi(\pi^{-1}(p)) = p\ (p \to \eta(m)))\\
&= \overbrace{e_2\boxtimes\cdots\boxtimes e_2}^{m-1}\boxtimes\overbrace{e_3}^{m\text{th}}\boxtimes\overbrace{e_1\boxtimes\cdots\boxtimes e_1}^{M_{\mathrm{col}}-m}
&&(\because\ \eta(m)\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^y}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{Step 1 の}\ e_1,e_2,e_3,e_4\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= Y_m
&&(\because\ \text{Step 3 の}\ Y_m\ \text{の表示を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "Step 5: これら ",
        math(String.raw`2M_{\mathrm{col}}`),
        " 個の多重添字は相異なる。",
        math(String.raw`m,m'\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について次のように場合分けする。",
      ]),
      list([
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\zeta(m')`),
          "（",
          math(String.raw`m<m'`),
          "）: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`\zeta(m)_m=4`),
          "、",
          math(String.raw`\zeta(m')_m=2`),
          "（",
          math(String.raw`m<m'`),
          " より）であり相異なる。",
        ],
        [
          math(String.raw`\eta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          "（",
          math(String.raw`m<m'`),
          "）: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`\eta(m)_m=3`),
          "、",
          math(String.raw`\eta(m')_m=2`),
          " であり相異なる。",
        ],
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          " で ",
          math(String.raw`m=m'`),
          " のとき: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`4`),
          " と ",
          math(String.raw`3`),
          " で相異なる。",
        ],
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          " で ",
          math(String.raw`m<m'`),
          " のとき: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`4`),
          " と ",
          math(String.raw`2`),
          " で相異なる。",
        ],
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          " で ",
          math(String.raw`m>m'`),
          " のとき: 第 ",
          math(String.raw`m'`),
          " 成分は ",
          math(String.raw`\zeta(m)_{m'}=2`),
          "（",
          math(String.raw`m'<m`),
          " より）と ",
          math(String.raw`\eta(m')_{m'}=3`),
          " で相異なる。",
        ],
      ]),
      paragraph([
        math(String.raw`\zeta(m)`),
        " と ",
        math(String.raw`\zeta(m')`),
        "、",
        math(String.raw`\eta(m)`),
        " と ",
        math(String.raw`\eta(m')`),
        " で ",
        math(String.raw`m>m'`),
        " の場合は、",
        math(String.raw`m`),
        " と ",
        math(String.raw`m'`),
        " の役割を入れ替えれば上の 1 つ目・2 つ目の場合になる。",
      ]),
      paragraph([
        "以上より ",
        math(String.raw`\zeta(1),\dots,\zeta(M_{\mathrm{col}}),\eta(1),\dots,\eta(M_{\mathrm{col}})`),
        " は相異なる ",
        math(String.raw`2M_{\mathrm{col}}`),
        " 個の多重添字である。",
        math(String.raw`\pi^{-1}`),
        " は単射である。実際 ",
        math(String.raw`p,p'\in\mathcal{P}`),
        " が ",
        math(String.raw`\pi^{-1}(p)=\pi^{-1}(p')`),
        " を満たすならば",
      ]),
      displayMath(String.raw`\begin{aligned}
p
&= \pi(\pi^{-1}(p))
&&(\because\ \pi(\pi^{-1}(p)) = p\ \text{を右辺から左辺へ})\\
&= \pi(\pi^{-1}(p'))
&&(\because\ \text{仮定}\ \pi^{-1}(p)=\pi^{-1}(p'))\\
&= p'
&&(\because\ \pi(\pi^{-1}(p)) = p\ (p \to p'))
\end{aligned}`),
      paragraph([
        "である。相異なる ",
        math(String.raw`2M_{\mathrm{col}}`),
        " 個の多重添字を単射 ",
        math(String.raw`\pi^{-1}`),
        " で送ったものなので、",
        math(String.raw`q_Z(1),\dots,q_Z(M_{\mathrm{col}}),q_Y(1),\dots,q_Y(M_{\mathrm{col}})\in\{1,\dots,N\}`),
        " は相異なる。",
      ]),
      paragraph([
        "Step 6: 結論。",
        math(String.raw`\alpha_1,\dots,\alpha_{M_{\mathrm{col}}},\beta_1,\dots,\beta_{M_{\mathrm{col}}}\in\mathbb{C}`),
        " が",
      ]),
      displayMath(
        String.raw`\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m Z_m+\sum_{m=1}^{M_{\mathrm{col}}}\beta_m Y_m=O`,
      ),
      paragraph([
        "を満たすとする。",
        math(String.raw`\delta_{qq'}\in\mathbb{C}`),
        "（",
        math(String.raw`q,q'\in\{1,\dots,N\}`),
        "）は ",
        ref("def_kronecker_delta"),
        "（",
        math(String.raw`n \to N`),
        "）のクロネッカーのデルタ、複素数の有限和は ",
        ref("def_finite_sum_of_complex_numbers"),
        "、行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        " による。係数の族を",
      ]),
      displayMath(
        String.raw`d_q := \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q\,q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q\,q_Y(m)} \in \mathbb{C} \qquad (q\in\{1,\dots,N\})`,
      ),
      paragraph([
        "とおく。この Step で引く行列の主張の行列の大きさ ",
        math(String.raw`m, n`),
        " はどれも ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " に取る（和の添字 ",
        math(String.raw`m`),
        " とは別の文字である）。まず準備として次の (t)・(u)・(v) を示す。",
        math(String.raw`m, m_0\in\{1,\dots,M_{\mathrm{col}}\}`),
        "、",
        math(String.raw`q\in\{1,\dots,N\}`),
        " とする。(t) ",
        math(String.raw`q\neq q_Z(m)`),
        " ならば ",
        math(String.raw`\alpha_m(\delta_{q\,q_Z(m)}F_q)=O`),
        "、",
        math(String.raw`q\neq q_Y(m)`),
        " ならば ",
        math(String.raw`\beta_m(\delta_{q\,q_Y(m)}F_q)=O`),
        "。",
      ]),
      displayMath(String.raw`\begin{aligned}
\alpha_m(\delta_{q\,q_Z(m)}F_q)
&= \alpha_m(0_{\mathbb{C}}F_q)
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q\neq q_Z(m))\bigr)\\
&= \alpha_m O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to F_q)\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (a \to \alpha_m)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\beta_m(\delta_{q\,q_Y(m)}F_q)
&= \beta_m(0_{\mathbb{C}}F_q)
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q\neq q_Y(m))\bigr)\\
&= \beta_m O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to F_q)\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (a \to \beta_m)\bigr)
\end{aligned}`),
      paragraph([
        "(u) ",
        math(String.raw`m\neq m_0`),
        " ならば ",
        math(String.raw`\alpha_m\delta_{q_Z(m_0)\,q_Z(m)}=0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\beta_m\delta_{q_Y(m_0)\,q_Y(m)}=0_{\mathbb{C}}`),
        "。Step 5 より ",
        math(String.raw`q_Z(m_0)\neq q_Z(m)`),
        "、",
        math(String.raw`q_Y(m_0)\neq q_Y(m)`),
        " だからである。",
      ]),
      displayMath(String.raw`\begin{aligned}
\alpha_m\delta_{q_Z(m_0)\,q_Z(m)}
&= \alpha_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Z(m_0)\neq q_Z(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \alpha_m)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&= \beta_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Y(m_0)\neq q_Y(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \beta_m)\bigr)
\end{aligned}`),
      paragraph([
        "(v) すべての ",
        math(String.raw`m, m_0`),
        " について ",
        math(String.raw`\beta_m\delta_{q_Z(m_0)\,q_Y(m)}=0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\alpha_m\delta_{q_Y(m_0)\,q_Z(m)}=0_{\mathbb{C}}`),
        "。Step 5 より ",
        math(String.raw`q_Z(m_0)\neq q_Y(m)`),
        "、",
        math(String.raw`q_Y(m_0)\neq q_Z(m)`),
        " だからである。",
      ]),
      displayMath(String.raw`\begin{aligned}
\beta_m\delta_{q_Z(m_0)\,q_Y(m)}
&= \beta_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Z(m_0)\neq q_Y(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \beta_m)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\alpha_m\delta_{q_Y(m_0)\,q_Z(m)}
&= \alpha_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Y(m_0)\neq q_Z(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \alpha_m)\bigr)
\end{aligned}`),
      paragraph([
        "次に、",
        math(String.raw`(d_q)_{q}`),
        " を係数とする ",
        math(String.raw`(F_q)_{q}`),
        " の有限和が ",
        math(String.raw`O`),
        " であることを示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{q=1}^{N} d_qF_q
&= \sum_{q=1}^{N}\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q\,q_Z(m)}\Bigr) + \Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q\,q_Y(m)}\Bigr)\Bigr)F_q
&&(\because\ d_q\ \text{の定義を}\ N\ \text{か所へ})\\
&= \sum_{q=1}^{N}\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q\,q_Z(m)}\Bigr)F_q + \Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q\,q_Y(m)}\Bigr)F_q\Bigr)
&&\bigl(\because\ \text{〔scalar\_sum\_distributes\_over\_matrix〕}\ (a \to \textstyle\sum_{m}\alpha_m\delta_{q\,q_Z(m)},\ b \to \sum_{m}\beta_m\delta_{q\,q_Y(m)},\ A \to F_q)\ \text{を}\ N\ \text{か所へ}\bigr)\\
&= \sum_{q=1}^{N}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\bigl((\alpha_m\delta_{q\,q_Z(m)})F_q\bigr) + \sum_{m=1}^{M_{\mathrm{col}}}\bigl((\beta_m\delta_{q\,q_Y(m)})F_q\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (r \to M_{\mathrm{col}},\ c_j \to \alpha_j\delta_{q\,q_Z(j)}\ \text{または}\ \beta_j\delta_{q\,q_Y(j)},\ A \to F_q)\ \text{を右辺から左辺へ}\ 2N\ \text{か所へ}\bigr)\\
&= \sum_{q=1}^{N}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(\delta_{q\,q_Z(m)}F_q) + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m(\delta_{q\,q_Y(m)}F_q)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to \alpha_m\ \text{または}\ \beta_m,\ b \to \delta_{q\,q_Z(m)}\ \text{または}\ \delta_{q\,q_Y(m)},\ A \to F_q)\ \text{を右辺から左辺へ}\ 2NM_{\mathrm{col}}\ \text{か所へ}\bigr)\\
&= \sum_{q=1}^{N}\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(\delta_{q\,q_Z(m)}F_q) + \sum_{q=1}^{N}\sum_{m=1}^{M_{\mathrm{col}}}\beta_m(\delta_{q\,q_Y(m)}F_q)
&&\bigl(\because\ \text{〔finite\_sum\_of\_matrix\_sums〕}\ (r \to N,\ X_j \to \textstyle\sum_{m}\alpha_m(\delta_{j\,q_Z(m)}F_j),\ \text{主張の}\ Y_j \to \sum_{m}\beta_m(\delta_{j\,q_Y(m)}F_j))\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\sum_{q=1}^{N}\alpha_m(\delta_{q\,q_Z(m)}F_q) + \sum_{m=1}^{M_{\mathrm{col}}}\sum_{q=1}^{N}\beta_m(\delta_{q\,q_Y(m)}F_q)
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (r \to N,\ s \to M_{\mathrm{col}},\ X_{a,b} \to \alpha_b(\delta_{a\,q_Z(b)}F_a)\ \text{または}\ \beta_b(\delta_{a\,q_Y(b)}F_a))\ \text{を}\ 2\ \text{か所へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(\delta_{q_Z(m)\,q_Z(m)}F_{q_Z(m)}) + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m(\delta_{q_Y(m)\,q_Y(m)}F_{q_Y(m)})
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (r \to N,\ X_a \to \alpha_m(\delta_{a\,q_Z(m)}F_a),\ \text{主張の}\ q \to q_Z(m)\ \text{または}\ X_a \to \beta_m(\delta_{a\,q_Y(m)}F_a),\ \text{主張の}\ q \to q_Y(m))\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ。(t)}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(1_{\mathbb{C}}F_{q_Z(m)}) + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m(1_{\mathbb{C}}F_{q_Y(m)})
&&\bigl(\because\ \blkref{def_kronecker_delta}\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_mF_{q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_mF_{q_Y(m)}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (A \to F_{q_Z(m)}\ \text{または}\ F_{q_Y(m)})\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_mZ_m + \sum_{m=1}^{M_{\mathrm{col}}}\beta_mY_m
&&(\because\ \text{Step 4 の}\ F_{q_Z(m)} = Z_m,\ F_{q_Y(m)} = Y_m\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ})\\
&= O
&&(\because\ \text{仮定})
\end{aligned}`),
      paragraph([
        "よって Step 2（その ",
        math(String.raw`d_1,\dots,d_N`),
        " をここで定めた ",
        math(String.raw`d_1,\dots,d_N`),
        " とする）より、すべての ",
        math(String.raw`q\in\{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q=0_{\mathbb{C}}`),
        " である。",
        math(String.raw`m_0\in\{1,\dots,M_{\mathrm{col}}\}`),
        " を任意に取り、これを ",
        math(String.raw`q \to q_Z(m_0)`),
        " と ",
        math(String.raw`q \to q_Y(m_0)`),
        " で使う。",
        math(String.raw`M_{\mathrm{col}}\geq 1`),
        " なので ",
        math(String.raw`1\in\{1,\dots,M_{\mathrm{col}}\}`),
        " であり、下の鎖の (v) と ",
        ref("finite_sum_with_single_nonzero_term"),
        " は ",
        math(String.raw`m \to 1`),
        "・",
        math(String.raw`n \to 1`),
        " で使える。",
      ]),
      displayMath(String.raw`\begin{aligned}
\alpha_{m_0}
&= \alpha_{m_0}1_{\mathbb{C}}
&&(\because\ \text{積の単位元を右辺から左辺へ})\\
&= \alpha_{m_0}\delta_{q_Z(m_0)\,q_Z(m_0)}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \alpha_j\delta_{q_Z(m_0)\,q_Z(j)},\ n \to m_0)\ \text{を右辺から左辺へ。(u)}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)} + 0_{\mathbb{C}}
&&(\because\ \text{加法の単位元を右辺から左辺へ})\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)} + \beta_1\delta_{q_Z(m_0)\,q_Y(1)}
&&(\because\ \text{(v)}\ (m \to 1)\ \text{を右辺から左辺へ})\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Z(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \beta_j\delta_{q_Z(m_0)\,q_Y(j)},\ n \to 1)\ \text{を右辺から左辺へ。(v)}\bigr)\\
&= d_{q_Z(m_0)}
&&(\because\ d_q\ \text{の定義}\ (q \to q_Z(m_0)))\\
&= 0_{\mathbb{C}}
&&(\because\ \text{上の}\ d_q = 0_{\mathbb{C}}\ (q \to q_Z(m_0)))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\beta_{m_0}
&= \beta_{m_0}1_{\mathbb{C}}
&&(\because\ \text{積の単位元を右辺から左辺へ})\\
&= \beta_{m_0}\delta_{q_Y(m_0)\,q_Y(m_0)}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \beta_j\delta_{q_Y(m_0)\,q_Y(j)},\ n \to m_0)\ \text{を右辺から左辺へ。(u)}\bigr)\\
&= 0_{\mathbb{C}} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ \bigl(z \to \textstyle\sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}\bigr)\ \text{を右辺から左辺へ}\bigr)\\
&= \alpha_1\delta_{q_Y(m_0)\,q_Z(1)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&(\because\ \text{(v)}\ (m \to 1)\ \text{を右辺から左辺へ})\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Y(m_0)\,q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \alpha_j\delta_{q_Y(m_0)\,q_Z(j)},\ n \to 1)\ \text{を右辺から左辺へ。(v)}\bigr)\\
&= d_{q_Y(m_0)}
&&(\because\ d_q\ \text{の定義}\ (q \to q_Y(m_0)))\\
&= 0_{\mathbb{C}}
&&(\because\ \text{上の}\ d_q = 0_{\mathbb{C}}\ (q \to q_Y(m_0)))
\end{aligned}`),
      paragraph([
        math(String.raw`m_0\in\{1,\dots,M_{\mathrm{col}}\}`),
        " は任意だったので ",
      ]),
      displayMath(
        String.raw`\alpha_1=\cdots=\alpha_{M_{\mathrm{col}}}=\beta_1=\cdots=\beta_{M_{\mathrm{col}}}=0_{\mathbb{C}}`,
      ),
      paragraph([
        "すなわち ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}},Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        " は線型独立である。",
      ]),
    ],
  },
  {
    id: "note_evenEigen_005_claim_check_joint_eigenspace_direct_sum_unused_by_chapter_goals",
    targets: ["check_joint_eigenspace_decomposition"],
    title: { tex: String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}} = \bigoplus_{\epsilon} \mathrm{im}\,\check{Q}_\epsilon` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_eigenvalues_of_V_plus.ts の主張ブロック evenEigen_005_claim_check_joint_eigenspace_decomposition（labels: check_joint_eigenspace_decomposition）の statement の (5) と、証明の Step 5 を退避した。",
        "記号 ",
        math(String.raw`\check{Q}_\epsilon`),
        " と、下の Step 1・Step 2 は、本文の ",
        ref("check_joint_eigenspace_decomposition"),
        " の定義と証明の Step を指す。）",
      ]),
      list([
        [
          math(String.raw`\text{(5)}\quad \mathbb{C}^{2^{M_{\mathrm{col}}}}
= \bigoplus_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{im}\,\check{Q}_\epsilon`),
        ],
      ]),
      paragraph([
        "すなわち ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 個の ",
        math(String.raw`1`),
        " 次元部分空間の直和に分解される。",
      ]),
      paragraph([
        "Step 5（(5) の証明）。本 Step では、数ベクトル ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列として扱う。",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で添字付けられた数ベクトルの和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        "）により、零ベクトルは零行列 ",
        math(String.raw`O_{2^{M_{\mathrm{col}}},1}`),
        "（",
        ref("def_zero_matrix"),
        "）である。任意の ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x
&= Ix
  \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\sum_\epsilon \check{Q}_\epsilon\right)x
  \quad (\because \text{Step 2 で示した (2) を右辺から左辺へ}) \\
&= \sum_\epsilon \check{Q}_\epsilon x
  \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \check{Q}_\epsilon,\ C \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "である。各 ", math(String.raw`\epsilon`), " について ",
        math(String.raw`\check{Q}_\epsilon x \in \mathrm{im}\,\check{Q}_\epsilon`),
        " である（",
        math(String.raw`\mathrm{im}\,Q := \{Qx \mid x \in \mathbb{C}^n\}`),
        " は ",
        ref("trace_of_idempotent"),
        " の定義。",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to \check{Q}_\epsilon`),
        "）。よって任意の ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は、各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の元を一つずつ取った和として書ける。",
      ]),
      paragraph([
        "直和であることを見るために、各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`y_\epsilon \in \mathrm{im}\,\check{Q}_\epsilon`),
        " を取り、",
        math(String.raw`\sum_\epsilon y_\epsilon = O_{2^{M_{\mathrm{col}}},1}`),
        " とする。",
        ref("trace_of_idempotent"),
        " の ",
        math(String.raw`\mathrm{im}`),
        " の定義により、各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`y_\epsilon = \check{Q}_\epsilon x_\epsilon`),
        " を満たす ",
        math(String.raw`x_\epsilon \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を取る。任意の ", math(String.raw`\epsilon'`), " を固定する。",
        math(String.raw`\epsilon\ne\epsilon'`), " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{\epsilon'}y_\epsilon
&= \check{Q}_{\epsilon'}\left(\check{Q}_\epsilon x_\epsilon\right)
  \quad (\because x_\epsilon\ \text{の取り方}) \\
&= \left(\check{Q}_{\epsilon'}\check{Q}_\epsilon\right)x_\epsilon
  \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_{\epsilon'},\ B \to \check{Q}_\epsilon,\ C \to x_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= O_{2^{M_{\mathrm{col}}},2^{M_{\mathrm{col}}}}\,x_\epsilon
  \quad (\because \text{Step 1 で示した (1) の}\ \check{Q}_\epsilon\check{Q}_{\epsilon'} = 0\ (\epsilon \to \epsilon',\ \epsilon' \to \epsilon)) \\
&= O_{2^{M_{\mathrm{col}}},1}
  \quad \left(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ B \to x_\epsilon)\right)
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{\epsilon'}y_{\epsilon'}
&= \check{Q}_{\epsilon'}\left(\check{Q}_{\epsilon'}x_{\epsilon'}\right)
  \quad (\because x_{\epsilon'}\ \text{の取り方}) \\
&= \left(\check{Q}_{\epsilon'}\check{Q}_{\epsilon'}\right)x_{\epsilon'}
  \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A,B \to \check{Q}_{\epsilon'},\ C \to x_{\epsilon'})\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_{\epsilon'}x_{\epsilon'}
  \quad (\because \text{Step 1 の}\ \epsilon = \epsilon'\ \text{の鎖で示した}\ \check{Q}_\epsilon\check{Q}_\epsilon = \check{Q}_\epsilon\ (\epsilon \to \epsilon')) \\
&= y_{\epsilon'}
  \quad (\because x_{\epsilon'}\ \text{の取り方})
\end{aligned}`,
      ),
      paragraph(["である。したがって"]),
      displayMath(
        String.raw`\begin{aligned}
y_{\epsilon'}
&= \check{Q}_{\epsilon'}y_{\epsilon'}
  \quad (\because \check{Q}_{\epsilon'}y_{\epsilon'}\ \text{の鎖を右辺から左辺へ}) \\
&= \sum_\epsilon \check{Q}_{\epsilon'}y_\epsilon
  \quad \left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ B_\epsilon \to \check{Q}_{\epsilon'}y_\epsilon)\ \text{を右辺から左辺へ。前提}\ \check{Q}_{\epsilon'}y_\epsilon = O_{2^{M_{\mathrm{col}}},1}\ (\epsilon \neq \epsilon')\ \text{は}\ \epsilon \neq \epsilon'\ \text{の}\ \check{Q}_{\epsilon'}y_\epsilon\ \text{の鎖}\right) \\
&= \check{Q}_{\epsilon'}\left(\sum_\epsilon y_\epsilon\right)
  \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ C \to \check{Q}_{\epsilon'},\ X_\epsilon \to y_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_{\epsilon'}\,O_{2^{M_{\mathrm{col}}},1}
  \quad (\because \textstyle\sum_\epsilon y_\epsilon = O_{2^{M_{\mathrm{col}}},1}) \\
&= O_{2^{M_{\mathrm{col}}},1}
  \quad \left(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ A \to \check{Q}_{\epsilon'})\right)
\end{aligned}`,
      ),
      paragraph([
        "が各 ",
        math(String.raw`\epsilon'`),
        " について成り立ち、直和である。",
      ]),
      paragraph([
        "（次元の整合：",
        math(String.raw`\left|\{0,1\}^{\check{\mathcal{M}}}\right| = 2^{M_{\mathrm{col}}}`),
        " 個の空間がそれぞれ ",
        math(String.raw`1`),
        " 次元で、合計 ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " となり ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の次元に一致する。）",
      ]),
    ],
  },
  {
    id: "note_evenEigen_006_claim_check_Vprime_is_diagonalizable_unused_by_chapter_goals",
    targets: ["eigenvalues_of_check_Vprime"],
    title: { tex: String.raw`\check{V}' \text{ は対角化可能で、固有値はすべて正の実数}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_eigenvalues_of_V_plus.ts の主張ブロック evenEigen_006_claim_eigenvalues_of_check_Vprime（labels: eigenvalues_of_check_Vprime）の statement の後半と、証明の最後の 2 段落を退避した。",
        "記号 ",
        math(String.raw`\check{g}(\epsilon)`),
        " は本文の ",
        ref("eigenvalues_of_check_Vprime"),
        " の定義を指し、下の (5) は同じファイルのノート「",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}} = \bigoplus_{\epsilon} \mathrm{im}\,\check{Q}_\epsilon`),
        "」へ退避した (5) を指す。証明の「上の等式」は本文の同じ主張の証明の Step 4 の鎖を指す。）",
      ]),
      paragraph([
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の 0 でない各元は ",
        math(String.raw`\check{V}'`),
        " の固有値 ",
        math(String.raw`\exp(\check{g}(\epsilon))`),
        " の固有ベクトルであり（",
        ref("eigenvalues_of_check_Vprime"),
        "）、",
        ref("check_joint_eigenspace_decomposition"),
        " (5) より ",
        math(String.raw`\check{V}'`),
        " は対角化可能で、その固有値は重複度を込めて",
      ]),
      displayMath(
        String.raw`\left\{\,\exp(\check{g}(\epsilon)) \ \middle|\
\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\,\right\}
\qquad (\text{各 } \epsilon \text{ が重複度 } 1 \text{ を与え、総個数 } 2^{M_{\mathrm{col}}})`,
      ),
      paragraph([
        "で尽くされる。とくに ",
        math(String.raw`\check{V}'`),
        " の固有値はすべて正の実数である。",
      ]),
      paragraph([
        "**「固有値がすべて相異なる」ことは主張しない。** ",
        ref("periodicity_of_check_fermi"),
        " (3) より ",
        math(String.raw`\gamma(\tilde\theta_{M_{\mathrm{col}}+1-\mu}) = \gamma(\tilde\theta_\mu)`),
        " なので、",
        math(String.raw`\epsilon`),
        " の成分を ",
        math(String.raw`\mu \leftrightarrow M_{\mathrm{col}}+1-\mu`),
        " で入れ替えても ",
        math(String.raw`\check{g}(\epsilon)`),
        " は変わらない。したがって相異なる ",
        math(String.raw`\epsilon`),
        " が同じ固有値を与えることは実際に起こる。",
        "**単純性を主張するのは最大固有値だけである**（",
        ref("max_eigenvalue_of_V_plus_simple"),
        "）。",
      ]),
      paragraph([
        ref("check_joint_eigenspace_decomposition"),
        " (5) より ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " たちの直和だから、各 ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の基底（",
        ref("check_joint_eigenspace_decomposition"),
        " (4) より 1 次元なので 1 本。0 でないので上の等式から固有ベクトルである）を合わせると ",
        math(String.raw`\check{V}'`),
        " の固有ベクトルからなる ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の基底が得られる。したがって ",
        math(String.raw`\check{V}'`),
        " は対角化可能で、固有値は ",
        math(String.raw`\exp(\check{g}(\epsilon))`),
        " が各 ",
        math(String.raw`\epsilon`),
        " について 1 つずつ現れるもので尽くされる（総個数 ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        "）。",
      ]),
      paragraph([
        math(String.raw`\check{g}(\epsilon) \in \mathbb{R}`),
        "（主張の ",
        math(String.raw`\check{g}`),
        " の定義）なので、",
      ]),
      displayMath(
        String.raw`\exp(\check{g}(\epsilon)) > 0
   \quad \left(\because\ \blkref{real_exp_positive}\ (x \to \check{g}(\epsilon))\right)`,
      ),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_evenEigen_010_theorem_V_plus_is_diagonalizable_with_positive_eigenvalues_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus"],
    title: { tex: String.raw`V^{(+)} \text{ は対角化可能で、固有値はどれも正の実数 }\check\Lambda_\epsilon` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_eigenvalues_of_V_plus.ts の定理ブロック evenEigen_010_theorem_eigenvalues_of_V_plus（labels: eigenvalues_of_V_plus）の (1) の「対角化可能」と (2) の前半、証明の「対角化可能性と本数」「(2) 正値性」の段落を退避した。記号 ",
        math(String.raw`\check\Lambda_\epsilon`),
        "、",
        math(String.raw`a`),
        "、「(1) の第一の鎖」と「(1) より」（固有値はどれもある ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " に等しいこと）は本文の ",
        ref("eigenvalues_of_V_plus"),
        " の主張と証明を指し、下の (5) は同じファイルのノート「",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}} = \bigoplus_{\epsilon} \mathrm{im}\,\check{Q}_\epsilon`),
        "」へ退避した (5) を指す。）",
      ]),
      paragraph([
        "（もとの (1) の後半）",
          math(String.raw`V^{(+)}`),
          " は対角化可能である：各 ",
          math(String.raw`\epsilon`),
          " について ",
          math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
          " の 0 でない元を 1 本ずつ取った ",
          math(String.raw`2^{M_{\mathrm{col}}}`),
          " 本のベクトルは、",
          math(String.raw`V^{(+)}`),
          " の固有ベクトル（",
          ref("def_eigenvector"),
          "。",
          math(String.raw`\epsilon`),
          " の 1 本は ",
          math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
          " に属する）からなる ",
          math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
          " の基底である。",
      ]),
      paragraph([
          "（もとの (2) の前半）各 ",
          math(String.raw`\epsilon`),
          " について ",
          math(String.raw`\check\Lambda_\epsilon > 0`),
          " である。したがって ",
          math(String.raw`V^{(+)}`),
          " の固有値はどれも、正の実数 ",
          math(String.raw`\check\Lambda_\epsilon`),
          " を ",
          ref("inclusion_rr_to_cc"),
          " で ",
          math(String.raw`\mathbb{C}`),
          " へ移した ",
          math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
          " である。",
      ]),
      paragraph([
        "対角化可能性と本数。数ベクトル ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列として扱う。",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_\epsilon`),
        "（",
        math(String.raw`\mathrm{im}`),
        " は ",
        ref("trace_of_idempotent"),
        " の定義。",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to \check{Q}_\epsilon`),
        "）なら ",
        math(String.raw`y = \check{Q}_\epsilon x`),
        " と書けて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon y
&= \check{Q}_\epsilon\left(\check{Q}_\epsilon x\right)
   \quad (\because y = \check{Q}_\epsilon x \text{ と書いた}) \\
&= \left(\check{Q}_\epsilon\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_\epsilon,\ B \to \check{Q}_\epsilon,\ C \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(I\check{Q}_\epsilon\right)\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(\check{Q}_\epsilon^0\check{Q}_\epsilon\right)\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \left(\check{Q}_\epsilon^1\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_\epsilon^2 x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_\epsilon x
   \quad \left(\because\ \blkref{check_joint_eigenspace_decomposition}\ (1)\ \text{の}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\right) \\
&= y
   \quad (\because y = \check{Q}_\epsilon x \text{ と書いた})
\end{aligned}`,
      ),
      paragraph(["である。だから"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)} y
&= V^{(+)}\left(\check{Q}_\epsilon y\right)
   \quad (\because \text{上の等式 }\check{Q}_\epsilon y = y\ \text{を右辺から左辺へ}) \\
&= \left(V^{(+)}\check{Q}_\epsilon\right)y
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to V^{(+)},\ B \to \check{Q}_\epsilon,\ C \to y)\ \text{を右辺から左辺へ}\right) \\
&= \left((\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon\right)y
   \quad (\because \text{(1) の第一の鎖}) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\left(\check{Q}_\epsilon y\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to (\check\Lambda_\epsilon)_{\mathbb{C}},\ A \to \check{Q}_\epsilon,\ B \to y)\right) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}y
   \quad (\because \text{上の等式 }\check{Q}_\epsilon y = y)
\end{aligned}`,
      ),
      paragraph([
        ref("check_joint_eigenspace_decomposition"),
        " (5) より ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " たちの直和である。各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の 0 でない元 ",
        math(String.raw`q_\epsilon`),
        " を任意に取ると、",
        ref("check_joint_eigenspace_decomposition"),
        " (4) より ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " は 1 次元なので ",
        math(String.raw`q_\epsilon`),
        " 1 本が ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の基底であり、",
        math(String.raw`q_\epsilon`),
        " は上の等式（",
        math(String.raw`y \to q_\epsilon`),
        "）から ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " に属する固有ベクトル（",
        ref("def_eigenvector"),
        "）である。直和なので、これらを合わせた ",
        math(String.raw`\{q_\epsilon\}_\epsilon`),
        " は ",
        math(String.raw`V^{(+)}`),
        " の固有ベクトルからなる ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の基底である。本数は ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " の個数 ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " である。これが主張の基底である。",
      ]),
      paragraph([
        "(2) 正値性。",
        math(String.raw`\epsilon`),
        " を任意に取る。(1) の ",
        math(String.raw`a`),
        " の置き方より ",
        math(String.raw`a > 0`),
        "（所属は ",
        ref("def_second_transfer_matrix_prefactor"),
        "）である。",
        math(String.raw`\check{g}(\epsilon) \in \mathbb{R}`),
        "（",
        ref("eigenvalues_of_check_Vprime"),
        " の ",
        math(String.raw`\check{g}`),
        " の定義）なので、",
        ref("real_exp_positive"),
        "（",
        math(String.raw`x \to \check{g}(\epsilon)`),
        "）より ",
        math(String.raw`\exp(\check{g}(\epsilon)) > 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_\epsilon
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \check\Lambda_\epsilon\ \text{の定義}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{の}\ s_2 = \sinh 2K_2\ \text{を右辺から左辺へ}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))
   &&(\because\ \blkref{eigenvalues_of_check_Vprime}\ \text{の}\ \check{g}(\epsilon)\ \text{の定義を右辺から左辺へ}) \\
&= a\exp(\check{g}(\epsilon))
   &&(\because\ a\ \text{の置き方を右辺から左辺へ}) \\
&> 0
   &&(\because\ \mathbb{R}\ \text{で}\ u > 0,\ v > 0\ \text{なら}\ uv > 0\ \bigl(u \to a,\ v \to \exp(\check{g}(\epsilon))\bigr)\ \text{に前置きの 2 つの不等号を当てる})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\epsilon`),
        " は任意だったので、全ての ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\check\Lambda_\epsilon > 0`),
        " である。(1) より ",
        math(String.raw`V^{(+)}`),
        " の固有値はどれもある ",
        math(String.raw`\epsilon`),
        " の ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " に等しいので、正の実数 ",
        math(String.raw`\check\Lambda_\epsilon`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " で ",
        math(String.raw`\mathbb{C}`),
        " へ移した元である。",
      ]),
    ],
  },
  {
    id: "note_evenfermi_002_claim_check_P_conjugate_index_unused_by_chapter_goals",
    targets: ["periodicity_of_check_fermi"],
    title: { tex: String.raw`\check{P}_{M_{\mathrm{col}}+1-\mu}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_diagonalization_and_exponential_form.ts の主張ブロック evenfermi_002_claim_periodicity（labels: periodicity_of_check_fermi）の statement の (3) のうち ",
        math(String.raw`\check{P}_{M_{\mathrm{col}}+1-\mu}`),
        " の式と、その分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属することを述べた部分と、証明の最後の段落を退避した。",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "、",
        math(String.raw`\nu := M_{\mathrm{col}}+1-\mu`),
        " とし、記号は本文の ",
        ref("periodicity_of_check_fermi"),
        " と ",
        ref("diagonalization_check_P_D"),
        " のものである。）",
      ]),
      paragraph([
        ref("diagonalization_check_P_D"),
        " の ",
        math(String.raw`\check{P}`),
        " について",
      ]),
      displayMath(
        String.raw`\check{P}_{M_{\mathrm{col}}+1-\mu}
= \begin{pmatrix}
\dfrac{-\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)}
& \dfrac{+\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}`,
      ),
      paragraph([
        "（",
        math(String.raw`\check{P}_\mu`),
        " の式の ",
        math(String.raw`\gamma_2(\tilde\theta_\mu)`),
        " と ",
        math(String.raw`\gamma_2(-\tilde\theta_\mu)`),
        " を入れ替えたもの）。右辺の成分の分数は ",
        ref("def_complex_quotient"),
        " の商 ",
        math(String.raw`z/w = z\,w^{-1}`),
        " である。分母の ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)`),
        "・",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は、",
        ref("diagonalization_check_P_D"),
        " の分母の読みのとおり ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(\tilde\theta_\mu)`),
        "・",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        "、分子の ",
        math(String.raw`-\left|\gamma_2(-\tilde\theta_\mu)\right|`),
        "・",
        math(String.raw`+\left|\gamma_2(-\tilde\theta_\mu)\right|`),
        "・",
        math(String.raw`1`),
        " は ",
        math(String.raw`-\left(\left|\gamma_2(-\tilde\theta_\mu)\right|_{\mathbb{C}}\right)`),
        "（",
        ref("multiply_by_minus_one"),
        "）・",
        math(String.raw`\left|\gamma_2(-\tilde\theta_\mu)\right|_{\mathbb{C}}`),
        "・",
        math(String.raw`1_{\mathbb{C}}`),
        " である。分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属することは証明で示す。",
      ]),
      paragraph([
        "証明。",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        "（本文の ",
        ref("periodicity_of_check_fermi"),
        " の証明の (3) の段落）なので ",
        ref("diagonalization_check_P_D"),
        " の ",
        math(String.raw`\check{P}_\nu`),
        " が定まる。",
        math(String.raw`u := 2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} \in \mathbb{C}`),
        "、",
        math(String.raw`d_\nu := u\,\gamma_2(-\tilde\theta_\nu) \in \mathbb{C}`),
        " とおくと、",
        math(String.raw`\check{P}_\nu`),
        " の成分の分数は ",
        ref("def_complex_quotient"),
        " の商で、分母は ",
        math(String.raw`d_\nu`),
        "・",
        math(String.raw`u`),
        " であり、",
        ref("diagonalization_check_P_D"),
        " の証明の Step 1 を ",
        math(String.raw`\nu`),
        " で読むと ",
        math(String.raw`u,\ d_\nu \in \mathbb{C}^{\times}`),
        " である。下の鎖の 3 行目の分母 ",
        math(String.raw`u\,\gamma_2(\tilde\theta_\mu)`),
        " は次の鎖で ",
        math(String.raw`d_\nu`),
        " に等しいので ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属する（主張の分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属すること）。",
      ]),
      displayMath(String.raw`\begin{aligned}
d_\nu
&= u\,\gamma_2(-\tilde\theta_\nu)
&&(\because\ d_\nu\ \text{の定義})\\
&= u\,\gamma_2(\tilde\theta_\mu)
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (3)\ \text{の}\ \gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)\bigr)
\end{aligned}`),
      paragraph(["分母が ", math(String.raw`\mathbb{C}^{\times}`), " に属するので下の鎖の成分の分数はすべて定まり、"]),
      displayMath(String.raw`\begin{aligned}
\check{P}_\nu
&= \begin{pmatrix}
\dfrac{-\left|\gamma_2(\tilde\theta_\nu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)}
& \dfrac{+\left|\gamma_2(\tilde\theta_\nu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}
&&(\because\ \blkref{diagonalization_check_P_D}\ \text{を}\ \nu\ \text{で})\\
&= \begin{pmatrix}
\dfrac{-\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)}
& \dfrac{+\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (3)\ \text{の}\ \gamma_2(\tilde\theta_\nu) = \gamma_2(-\tilde\theta_\mu)\ \text{を 2 箇所へ同時代入}\bigr)\\
&= \begin{pmatrix}
\dfrac{-\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)}
& \dfrac{+\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (3)\ \text{の}\ \gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)\ \text{を 2 箇所へ同時代入}\bigr)
\end{aligned}`),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_linear_space_general_claim_finite_sum_of_matrix_sums_unused_by_chapter_goals",
    targets: ["finite_sum_of_complex_sums"],
    title: { text: "行列の和の有限和は有限和の和に等しい" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_claim_finite_sum_of_matrix_sums。labels: finite_sum_of_matrix_sums。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`X_1,\dots,X_r, Y_1,\dots,Y_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " とする。行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、行列の和は ",
        ref("def_matrix_sum"),
        " による。このとき",
      ]),
      displayMath(String.raw`\sum_{j=1}^{r} (X_j + Y_j) = \Bigl(\sum_{j=1}^{r} X_j\Bigr) + \Bigl(\sum_{j=1}^{r} Y_j\Bigr)`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        "両辺はともに ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " の元なので、各成分が一致することを示せばよい。",
        math(String.raw`i \in \{1,\dots,m\}`),
        "、",
        math(String.raw`k \in \{1,\dots,n\}`),
        " を取る。",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{r} (X_j + Y_j)\Bigr)_{ik}
&= \sum_{j=1}^{r} (X_j + Y_j)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)\\
&= \sum_{j=1}^{r} \bigl((X_j)_{ik} + (Y_j)_{ik}\bigr)
&&\bigl(\because\ \blkref{def_matrix_sum}\text{ を }r\text{ 個の項へ同時適用}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} (X_j)_{ik}\Bigr) + \Bigl(\sum_{j=1}^{r} (Y_j)_{ik}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\ (\text{項の個数を }r\text{、}a_j \to (X_j)_{ik},\ b_j \to (Y_j)_{ik})\bigr)\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)_{ik} + \Bigl(\sum_{j=1}^{r} Y_j\Bigr)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ を右辺から左辺へ、2 箇所へ同時適用}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + \Bigl(\sum_{j=1}^{r} Y_j\Bigr)\Bigr)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["よって全ての成分が一致し、主張を得る。"]),
    ],
  },
  {
    id: "note_linear_space_general_claim_scalar_sum_distributes_over_matrix_unused_by_chapter_goals",
    targets: ["def_matrix_scalar_multiple"],
    title: { text: "係数の和によるスカラー倍は各係数のスカラー倍の和に等しい" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_claim_scalar_sum_distributes_over_matrix。labels: scalar_sum_distributes_over_matrix。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`a, b \in \mathbb{C}`),
        "、",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " とする。スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、和は ",
        ref("def_matrix_sum"),
        " による。このとき",
      ]),
      displayMath(String.raw`(a + b)A = aA + bA`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        "両辺はともに ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " の元なので、各成分が一致することを示せばよい。",
        math(String.raw`i \in \{1,\dots,m\}`),
        "、",
        math(String.raw`j \in \{1,\dots,n\}`),
        " を取る。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((a + b)A\bigr)_{ij}
&= (a + b)\,A_{ij}
&&\bigl(\because\ \text{スカラー倍の定義 }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= a\,A_{ij} + b\,A_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{の分配律 }(a+b)c=ac+bc\ (c \to A_{ij})\text{。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (aA)_{ij} + (bA)_{ij}
&&\bigl(\because\ \text{スカラー倍の定義 }\blkref{def_matrix_scalar_multiple}\ \text{を 2 箇所へ適用}\bigr)\\
&= (aA + bA)_{ij}
&&\bigl(\because\ \text{和の定義 }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["よって全ての成分が一致し、主張を得る。"]),
    ],
  },
  {
    id: "note_diagonalization_and_exponential_form_claim_A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form_unused_by_chapter_goals",
    targets: ["V_plus_eq_c_check_Vprime", "def_check_Vprime", "def_check_number_operator"],
    title: { tex: String.raw`A(\tilde\theta_\mu)\text{ の対角化、}\lambda_{\pm,\mu} = \exp(\pm\gamma(\tilde\theta_\mu))\text{ と }V^{(+)}\text{ の指数表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の章末の主張 A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form。labels: A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form。既存の主張を並べたもので、後続の本文は構成要素を直接引くため参照用へ移した。）"]),
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_A_theta"),
        " の ",
        math(String.raw`A(\theta) \in \mathrm{Mat}(2,\mathbb{C})`),
        "（",
        math(String.raw`\theta \in \mathbb{R}`),
        "）、",
        ref("eigenvector_of_A_theta_tilde"),
        " の ",
        math(String.raw`\lambda_{\pm,\mu} \in \mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("eigenvector_of_A_theta_tilde"),
        " が ",
        math(String.raw`\lambda_{\pm,\mu}`),
        " を実数の ",
        math(String.raw`\gamma_1(\tilde\theta_\mu)`),
        " と絶対値 ",
        math(String.raw`\left|\gamma_2(\tilde\theta_\mu)\right|`),
        " の和・差で与えるため）、",
        ref("diagonalization_check_P_D"),
        " の ",
        math(String.raw`\check{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma(\theta) \in \mathbb{R}_{\geq 0}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_arccosh"),
        " が逆双曲線余弦を実対数で定めるため）、",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_second_dual_coupling_constant"),
        " が ",
        math(String.raw`K_2^*`),
        " を実対数で定めるため）、",
        ref("def_half_integer_checkZ"),
        "・",
        ref("def_half_integer_checkY"),
        " の ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu`),
        "、",
        ref("def_check_fermi"),
        " の ",
        math(String.raw`\check\psi_\mu^\dagger, \check\psi_\mu`),
        "、",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu`),
        "、",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "（",
        math(String.raw`\check{Z}_\mu`),
        " 以下はいずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " について、次の五つが成り立つ。(1)(2)(4) は任意の ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "（",
        ref("def_check_index_set"),
        "）について、(3) は任意の ",
        math(String.raw`\theta \in \mathbb{R}`),
        " について述べる。(4) は二つの定義の再掲である。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad A(\tilde\theta_\mu) = \check{P}_\mu \begin{pmatrix} \lambda_{+,\mu} & 0 \\ 0 & \lambda_{-,\mu} \end{pmatrix} \check{P}_\mu^{-1}`),
          "（",
          math(String.raw`\check{P}_\mu`),
          " は可逆）",
        ],
        [math(String.raw`\text{(2)}\quad \lambda_{\pm,\mu} = \exp\left(\pm\gamma(\tilde\theta_\mu)\right)`)],
        [
          math(String.raw`\text{(3)}\quad \gamma(\theta) = \mathrm{arccosh}\left(\cosh 2K_1 \cosh 2K_2^* - \sinh 2K_1 \sinh 2K_2^* \cos\theta\right)`),
        ],
        [
          math(String.raw`\text{(4)}\quad \begin{pmatrix}\check\psi_\mu^\dagger, & \check\psi_\mu\end{pmatrix} = \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\check{P}_\mu,\qquad \check{n}_\mu = \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}`),
        ],
        [
          math(String.raw`\text{(5)}\quad`),
          " ある ",
          math(String.raw`c \in \mathbb{C}^\times`),
          " が存在して ",
          math(String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)`),
        ],
      ]),
      paragraph([
        math(String.raw`c`),
        " の値の決定はここでは行わない。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "(1) ",
        ref("diagonalization_check_P_D"),
        " により ",
        math(String.raw`\det\check{P}_\mu \neq 0_{\mathbb{C}}`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A(\tilde\theta_\mu)
&= \check{P}_\mu\,\check{D}_\mu\,\check{P}_\mu^{-1}
&&(\because\ \blkref{diagonalization_check_P_D}) \\
&= \check{P}_\mu \begin{pmatrix} \lambda_{+,\mu} & 0 \\ 0 & \lambda_{-,\mu} \end{pmatrix} \check{P}_\mu^{-1}
&&(\because\ \blkref{diagonalization_check_P_D}\ \text{の}\ \check{D}_\mu\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "(2) ",
        ref("lambda_eq_exp_gamma_theta_tilde"),
        " の ",
        math(String.raw`\lambda_{+,\mu} = \exp(+\gamma(\tilde\theta_\mu))`),
        " と ",
        math(String.raw`\lambda_{-,\mu} = \exp(-\gamma(\tilde\theta_\mu))`),
        " そのものである。",
      ]),
      paragraph(["(3) ", math(String.raw`\theta \in \mathbb{R}`), " について"]),
      displayMath(
        String.raw`\begin{aligned}
\gamma(\theta)
&= \mathrm{arccosh}\left(\gamma_1(\theta)\right)
&&(\because\ \blkref{def_gamma_theta}) \\
&= \mathrm{arccosh}\left(c_1 c_2^* - s_1 s_2^* \cos\theta\right)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ \text{の}\ \gamma_1(\theta)\ \text{の定義}) \\
&= \mathrm{arccosh}\left(\cosh 2K_1 \cosh 2K_2^* - \sinh 2K_1 \sinh 2K_2^* \cos\theta\right)
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ \text{の}\ c_i, s_i, c_i^*, s_i^*\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "(4) 一つ目の式は ",
        ref("def_check_fermi"),
        " の ",
        math(String.raw`\check\psi_\mu^\dagger, \check\psi_\mu`),
        " の定義、二つ目の式は ",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu`),
        " の定義そのものである。",
      ]),
      paragraph([
        "(5) ",
        "〔V_plus_eq_c_exp_sum_gamma_check_number_operator〕",
        " そのものである。",
      ]),
    ],
  },
  {
    id: "note_eigenvalues_of_V_plus_claim_c_value_eigenvalues_and_strict_maximum_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { tex: String.raw`V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon \text{ と } \max_\epsilon \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 V_plus_eigenvalues_with_c_value_and_strict_maximum。labels: V_plus_eigenvalues_with_c_value_and_strict_maximum。主張文と証明を保存する。各式は本文の個別主張が担う。）"]),

      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "、",
        ref("def_check_index_set"),
        "）、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_arccosh"),
        " が逆双曲線余弦を実対数で定めるため）、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " に対する ",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\check{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        ref("eigenvalues_of_V_plus"),
        " の ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        "、",
        ref("def_Lambda_delta_M"),
        " の ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        "（この二つが ",
        math(String.raw`\mathbb{R}`),
        " に住むのは、実数 ",
        math(String.raw`\gamma(\tilde\theta_\mu)`),
        " の和を実数の指数関数に入れ、",
        math(String.raw`2\sinh 2K_2 > 0`),
        " の実数冪を掛けた値だから）について、次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad V^{(+)} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)`),
          "。すなわち ",
          "〔V_plus_eq_c_exp_sum_gamma_check_number_operator〕",
          " の式は ",
          math(String.raw`c = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
          " で成り立つ。",
        ],
        [
          math(String.raw`\text{(2)}\quad V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon
\quad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
        ],
        [
          math(String.raw`\text{(3)}\quad \Lambda^{(1/2)}_{M_{\mathrm{col}}} = \check\Lambda_{(1,\dots,1)}
= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)`),
        ],
        [
          math(String.raw`\text{(4)}\quad \epsilon \neq (1,\dots,1) \ \Longrightarrow\ \check\Lambda_\epsilon < \check\Lambda_{(1,\dots,1)}`),
          "。とくに ",
          math(String.raw`\check\Lambda_{(1,\dots,1)}`),
          " は族 ",
          math(String.raw`(\check\Lambda_\epsilon)_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}`),
          " の ",
          "〔def_maximum_value_of_real_family〕",
          " の意味の最大値であり、",
          "〔def_max_of_real_family〕",
          " の記号で ",
          math(String.raw`\max_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)}`),
          " である。",
        ],
      ]),
      paragraph(["証明"]),

      paragraph(["(1)"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\,\check{V}'
&&(\because\ \blkref{constant_c_value_even_sector}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\check{X}\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{V}' := \exp(\check{X})) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu} - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{X}\ \text{の定義}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_number_operator}\ \text{の}\ \check{n}_\mu := \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu})
\end{aligned}`,
      ),
      paragraph(["(2)"]),
      displayMath(
        String.raw`V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon
\qquad (\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1)})`,
      ),
      paragraph(["(3)"]),
      displayMath(
        String.raw`\begin{aligned}
\Lambda^{(1/2)}_{M_{\mathrm{col}}}
&= \check\Lambda_{\max}
&&(\because\ \blkref{max_eigenvalue_of_V_plus_simple}\ \text{(1) を右辺から左辺へ}) \\
&= \check\Lambda_{(1,\dots,1)}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{(1,\dots,1)}
&= \check\Lambda_{\max}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)}\ \text{を右辺から左辺へ}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max}\ \text{の値})
\end{aligned}`,
      ),
      paragraph(["である。"]),
      paragraph([
        "(4) ",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_\epsilon
&< \check\Lambda_{\max}
&&(\because\ \blkref{max_eigenvalue_of_V_plus_simple}\ \text{(2)}) \\
&= \check\Lambda_{(1,\dots,1)}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        " が族 ",
        math(String.raw`(\check\Lambda_\epsilon)_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}`),
        " の最大値であることを、",
        "〔def_maximum_value_of_real_family〕",
        " の (1)(2) で示す。(1) ",
        math(String.raw`(1,\dots,1) \in \{0,1\}^{\check{\mathcal{M}}}`),
        " について ",
        math(String.raw`\check\Lambda_{(1,\dots,1)} = \check\Lambda_{(1,\dots,1)}`),
        " である。(2) ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " を取る。",
        math(String.raw`\epsilon = (1,\dots,1)`),
        " のとき",
      ]),
      displayMath(
        String.raw`\check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)}
\qquad (\because\ \epsilon = (1,\dots,1))`,
      ),
      paragraph([
        "なので ",
        math(String.raw`\check\Lambda_\epsilon \leq \check\Lambda_{(1,\dots,1)}`),
        " である。",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        " のとき",
      ]),
      displayMath(
        String.raw`\check\Lambda_\epsilon < \check\Lambda_{(1,\dots,1)}
\qquad (\because\ \text{(4) の前半の鎖})`,
      ),
      paragraph([
        "なので ",
        math(String.raw`\check\Lambda_\epsilon \leq \check\Lambda_{(1,\dots,1)}`),
        " である。よって ",
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        " は族 ",
        math(String.raw`(\check\Lambda_\epsilon)_{\epsilon}`),
        " の最大値であり、",
      ]),
      displayMath(
        String.raw`\max_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)}
\qquad (\because\ \text{〔def\_max\_of\_real\_family〕}\ \text{と}\ \text{〔maximum\_value\_of\_real\_family\_is\_unique〕})`,
      ),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form_unused_by_chapter_goals",
    targets: ["symmetrized_transfer_matrix_on_sectors", "epsilon_projector_properties", "def_V_plus", "def_V1_plus_square_root", "V2_exponential_representation", "def_indexed_hyperbolic_abbreviations"],
    title: { tex: String.raw`W P^{(+)} = V^{(+)} P^{(+)}\text{、}\mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)}\text{ と }V^{(+)}\text{ の指数表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form。labels: W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i\in\mathbb{C}`),
        " を用いる。",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        "、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}=\tfrac12\left(I+\varepsilon\right)`),
        "（",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "）、",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        "、",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "、",
        ref("def_H1_plus"),
        " の ",
        math(String.raw`H_1^{(+)}=\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}-Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        ref("def_H2"),
        " の ",
        math(String.raw`H_2=\sum_{m=1}^{M_{\mathrm{col}}}Z_mY_m`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)}=\left\{x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\;\middle|\;\varepsilon x=x\right\}`),
        " と ",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " について、次の三つが成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad W P^{(+)} = V^{(+)} P^{(+)}`)],
        [
          math(String.raw`\text{(2)}\quad \mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)} := \left\{P^{(+)}x \;\middle|\; x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\right\}`),
        ],
        [
          math(String.raw`\text{(3)}\quad V^{(+)} = \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)\exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)`),
        ],
      ]),
      paragraph([
        "(3) に現れる ",
        math(String.raw`\exp`),
        " は、",
        ref("def_exp"),
        " で成分級数として定めた行列の指数関数である。",
      ]),

      paragraph(["証明"]),
      paragraph([
        "(1) ",
        ref("symmetrized_transfer_matrix_on_sectors"),
        " そのものである。",
      ]),
      paragraph([
        "(2) ",
        ref("epsilon_projector_properties"),
        " の (2) の ",
        math(String.raw`\mathrm{im}\,P^{(+)}=\mathcal{F}^{(+)}`),
        " の両辺を入れ替えたものである。",
      ]),
      paragraph([
        "(3) ",
        "〔V_plus_exponential_form〕",
        " そのものである。",
      ]),

    ],
  },
  {
    id: "note_reduction_to_A_theta_claim_T_V_plus_check_Z_Y_via_B1_B2_B1_unused_by_chapter_goals",
    targets: ["T_V_plus_is_conjugation", "T_V_plus_check_Z_Y", "factorization_of_A_theta_general"],
    title: { tex: String.raw`V^{(+)} \text{ による } \check{Z}_\mu, \check{Y}_\mu \text{ の共役の、} 2\times2 \text{ 行列 } A(\tilde\theta_\mu) \text{ による表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 T_V_plus_check_Z_Y_via_B1_B2_B1。labels: T_V_plus_check_Z_Y_via_B1_B2_B1。主張文と証明を保存する。各等号は本文の個別主張が担う。）"]),

      paragraph([
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "（",
        ref("def_check_index_set"),
        "）とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "（",
        ref("V_plus_factors_invertible"),
        " により ",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`R^\times`),
        " の元。",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "）、",
        ref("def_T_V_plus"),
        " の ",
        math(String.raw`T_{(V^{(+)})}`),
        "、",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu = \frac{2\pi\left(\mu - \tfrac12\right)}{M_{\mathrm{col}}} \in \mathbb{R}`),
        "、",
        ref("def_half_integer_checkZ"),
        " の ",
        math(String.raw`\check{Z}_\mu`),
        "、",
        ref("def_half_integer_checkY"),
        " の ",
        math(String.raw`\check{Y}_\mu`),
        "（いずれも ",
        math(String.raw`R`),
        " の元）、",
        ref("def_A_theta"),
        " の ",
        math(String.raw`A(\theta)`),
        "、",
        ref("def_B1_theta_B2"),
        " の ",
        math(String.raw`B_1(\theta), B_2`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の元）について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(V^{(+)}\check{Z}_\mu\left(V^{(+)}\right)^{-1},\; V^{(+)}\check{Y}_\mu\left(V^{(+)}\right)^{-1}\right)
&= \left(T_{(V^{(+)})}(\check{Z}_\mu),\; T_{(V^{(+)})}(\check{Y}_\mu)\right) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) A\!\left(\tilde\theta_\mu\right) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) B_1\!\left(\tilde\theta_\mu\right) B_2\, B_1\!\left(\tilde\theta_\mu\right)
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ。行ベクトルと ",
        math(String.raw`2\times 2`),
        " 行列の積は ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        "・",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " を続けて展開した ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}p & q \\ r & s\end{pmatrix} = (pA + rB,\ qA + sB)`),
        " である。最後の等号の根拠である行列の等式 ",
        math(String.raw`A(\theta) = B_1(\theta) B_2 B_1(\theta)\ (\theta \in \mathbb{R})`),
        " は ",
        ref("factorization_of_A_theta_general"),
        " である。",
      ]),
      paragraph(["証明"]),

      displayMath(
        String.raw`\begin{aligned}
\left(V^{(+)}\check{Z}_\mu\left(V^{(+)}\right)^{-1},\; V^{(+)}\check{Y}_\mu\left(V^{(+)}\right)^{-1}\right)
&= \left(T_{V^{(+)}}(\check{Z}_\mu),\; T_{V^{(+)}}(\check{Y}_\mu)\right)
&&(\because\ \blkref{def_T_g}\ \text{を}\ g = V^{(+)}\ \text{として。}\ V^{(+)} \in R^\times\ \text{は}\ \blkref{V_plus_factors_invertible}) \\
&= \left(T_{(V^{(+)})}(\check{Z}_\mu),\; T_{(V^{(+)})}(\check{Y}_\mu)\right)
&&(\because\ \blkref{T_V_plus_is_conjugation}) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) A\!\left(\tilde\theta_\mu\right)
&&(\because\ \blkref{T_V_plus_check_Z_Y}) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) B_1\!\left(\tilde\theta_\mu\right) B_2\, B_1\!\left(\tilde\theta_\mu\right)
&&(\because\ \blkref{factorization_of_A_theta_general}\ \text{を}\ \theta = \tilde\theta_\mu \in \mathbb{R}\ \text{として})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_projection_and_jordan_wigner_claim_V_plus_exponential_form_unused_by_chapter_goals",
    targets: ["def_V_plus", "def_V1_plus_square_root", "V2_exponential_representation", "def_indexed_hyperbolic_abbreviations"],
    title: { tex: String.raw`V^{(+)} \text{ の } H_1^{(+)},\ H_2 \text{ による指数表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 V_plus_exponential_form。labels: V_plus_exponential_form。主張文と証明を保存する。式は既存の定義と指数表示の代入で従う。）"]),

      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i\in\mathbb{C}`),
        " を用いる。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "、",
        ref("def_H1_plus"),
        " の ",
        math(String.raw`H_1^{(+)}`),
        "、",
        ref("def_H2"),
        " の ",
        math(String.raw`H_2`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と ",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " について、",
      ]),
      displayMath(
        String.raw`V^{(+)}
= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)`,
      ),
      paragraph([
        "が成り立つ。ここに現れる ",
        math(String.raw`\exp`),
        " は、",
        ref("def_exp"),
        " で成分級数として定めた行列の指数関数である。",
      ]),
      paragraph(["証明"]),

      paragraph([
        ref("def_indexed_hyperbolic_abbreviations"),
        " の略記 ",
        math(String.raw`s_2 := \sinh 2K_2`),
        " を用いる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= \left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}
&&(\because\ \blkref{def_V_plus}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right) V_2 \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{def_V1_plus_square_root}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{V2_exponential_representation}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_transfer_matrix_representation_claim_partition_function_via_pauli_transfer_matrices_unused_by_chapter_goals",
    targets: ["partition_function_via_transfer_matrix"],
    title: { text: "Pauli 行列で書いた転送行列による分配関数の表式" },
    origin: { path: "structured-latex/content/partition_function_transfer_matrix_representation.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張ブロック transfer_matrix_representation_claim_partition_function_via_pauli_transfer_matrices。labels: partition_function_via_pauli_transfer_matrices。以下は本文にあったときの主張と証明。）"]),
      paragraph(["主張"]),
      paragraph([
        ref("def_partition_function_2d_ising"),
        " の ",
        math(String.raw`Z`),
        "、",
        ref("def_site_pauli_matrices"),
        " のサイトごとの Pauli 行列族 ",
        math(String.raw`\sigma_m^x, \sigma_m^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        ref("def_site_pauli_periodic_extension"),
        " の周期的な延長、",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        "、",
        ref("def_second_transfer_matrix_prefactor"),
        " の前係数 ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2}\in\mathbb{R}_{>0}`),
        " について、",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " のとき",
      ]),
      displayMath(
        String.raw`\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}} = \mathrm{tr}\!\left(\left(
  \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
\right)^{N_{\mathrm{row}}}\right)`,
      ),
      paragraph([
        "が成り立つ。ここに現れる ",
        math(String.raw`\exp`),
        " は、",
        ref("def_exp"),
        " で成分級数として定めた行列の指数関数、",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記である。",
      ]),
      paragraph(["証明"]),
      paragraph([
        ref("def_transfer_matrix"),
        " の ",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}}
&= \mathrm{tr}\!\left((V_1 V_2)^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{partition_function_via_transfer_matrix}) \\
&= \mathrm{tr}\!\left(\left(
  \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
  V_2
\right)^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{first_transfer_matrix_pauli_form}) \\
&= \mathrm{tr}\!\left(\left(
  \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
\right)^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{second_transfer_matrix_pauli_form})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_diagonalization_and_exponential_form_claim_V_plus_eq_c_exp_check_number_operators_unused_by_chapter_goals",
    targets: ["V_plus_eq_c_check_Vprime", "def_check_Vprime", "def_check_number_operator"],
    title: { tex: String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 V_plus_eq_c_exp_sum_gamma_check_number_operator。labels: V_plus_eq_c_exp_sum_gamma_check_number_operator。主張文と証明を保存する。指数表示は比例定理と定義を順に展開すれば得られる。）"]),

      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_arccosh"),
        " が逆双曲線余弦を実対数で定めるため）、",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "、",
        ref("def_check_index_set"),
        "）と ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " について、ある ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " が存在して",
      ]),
      displayMath(
        String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`c`),
        " の値の決定はここでは行わない。",
      ]),
      paragraph(["証明"]),

      paragraph([
        ref("V_plus_eq_c_check_Vprime"),
        " により、",
        math(String.raw`V^{(+)} = c\,\check{V}'`),
        " を満たす ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " を取る（",
        math(String.raw`\check{V}'`),
        " は ",
        ref("def_check_Vprime"),
        "）。この ",
        math(String.raw`c`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= c\,\check{V}'
&&(\because\ \blkref{V_plus_eq_c_check_Vprime}) \\
&= c\,\exp\!\left(\check{X}\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{V}' := \exp(\check{X})) \\
&= c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu} - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{X}\ \text{の定義}) \\
&= c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_number_operator}\ \text{の}\ \check{n}_\mu := \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu})
\end{aligned}`,
      ),
    ],
  },

  {
    id: "note_transfer_matrix_claim_end_acts_on_kronecker_products_unused_by_chapter_goals",
    targets: ["def_end_iso"],
    title: { text: "クロネッカー積で作る行列の作用" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_claim_end_acts_on_kronecker_products。labels: end_acts_on_kronecker_products。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        math(String.raw`v_1,\dots,v_M \in \mathbb{C}^2`),
        " とする。",
        ref("def_end_iso"),
        " の写像について",
      ]),
      displayMath(
        String.raw`\left(\mathbf{end}(A_1\boxtimes\cdots\boxtimes A_M)\right)(v_1\boxtimes\cdots\boxtimes v_M)
= (A_1v_1)\boxtimes\cdots\boxtimes(A_Mv_M)`,
      ),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        ref("kronecker_multilinear"),
        " より、両辺は ",
        math(String.raw`A_1,\dots,A_M,v_1,\dots,v_M`),
        " の各々について ",
        math(String.raw`\mathbb{C}`),
        "-線型であるから、",
        math(String.raw`A_m = E_{i_mj_m}`),
        "、",
        math(String.raw`v_m = e_{k_m}`),
        " の場合に示せば十分である。",
        math(String.raw`E_{ij}e_k = \delta_{j,k}e_i`),
        "（成分計算）より右辺は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(E_{i_1j_1}e_{k_1})\boxtimes\cdots\boxtimes(E_{i_Mj_M}e_{k_M})
&= (\delta_{j_1,k_1}e_{i_1})\boxtimes\cdots\boxtimes(\delta_{j_M,k_M}e_{i_M})
&&(\because\ E_{ij}e_k=\delta_{j,k}e_i\ \text{を各因子へ同時に適用})\\
&= \left(\prod_{m=1}^{M}\delta_{j_m,k_m}\right)
   \bigl(e_{i_1}\boxtimes\cdots\boxtimes e_{i_M}\bigr)
&&(\because\ \text{各因子についての}\ \mathbb{C}\text{-線型性})\\
&= \left(\prod_{m=1}^{M}\delta_{j_m,k_m}\right)f_I
&&(\because\ f_I\ \text{の定義})\\
&= \delta_{J,K}f_I
&&(\because\ \delta_{J,K}=\prod_{m=1}^{M}\delta_{j_m,k_m})
\end{aligned}`,
      ),
      paragraph(["であり、左辺は"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}(E_{I,J})\right)(f_K)
&= \Theta_{I,J}(f_K)
&&(\because\ \mathbf{end}(E_{I,J})=\Theta_{I,J}\ \text{（}\mathbf{end}\ \text{の定義）})\\
&= \delta_{J,K}f_I
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{（}\Theta_{I,J}\ \text{の定義）})
\end{aligned}`,
      ),
      paragraph(["であるから一致する。"]),
    ],
  },
  {
    id: "note_calc_formulae_000_cosh_sinh_product_unused_by_chapter_goals",
    targets: ["def_cosh_sinh"],
    title: { tex: "\\cosh,\\sinh\\text{の掛け算}" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/003_exp_linear_map.ts の定理ブロック calc_formulae_000_cosh_sinh_product。labels: cosh_sinh_product。主張文と証明を保存する。）"]),
      paragraph([ref("def_cosh_sinh"), " の記号を用いる。"]),
      displayMath("\\forall a,b\\in\\mathbb{R}"),
      displayMath(String.raw`\begin{aligned}
\cosh(a)\sinh(b) &= \frac{1}{2}\left(\sinh(a+b)-\sinh(a-b)\right) \\
\cosh(a)\cosh(b) &= \frac{1}{2}\left(\cosh(a+b)+\cosh(a-b)\right)
\end{aligned}`),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`a,b\in\mathbb R`), " なので ", math(String.raw`-a,\ -b,\ a+b,\ a-b\in\mathbb R`),
        " であり、以下に現れる exp はすべて ", ref("def_scalar_exp"), " の実数の exp である。",
      ]),
      paragraph(["1 つめの等式。"]),
      displayMath(String.raw`\begin{aligned}
\cosh(a)\sinh(b)
&=
\frac{\exp(a)+\exp(-a)}{2}
\cdot
\frac{\exp(b)-\exp(-b)}{2}
&&(\because\ \cosh,\ \sinh\ \text{の定義。}\blkref{def_cosh_sinh})
\\
&=
\frac{1}{4}
\bigl(\exp(a)+\exp(-a)\bigr)
\bigl(\exp(b)-\exp(-b)\bigr)
&&(\because\ \text{分数の積})
\\
&=
\frac{1}{4}
\bigl(
\exp(a)\exp(b)
-\exp(a)\exp(-b)
+\exp(-a)\exp(b)
-\exp(-a)\exp(-b)
\bigr)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
-\exp(a+(-b))
+\exp((-a)+b)
-\exp((-a)+(-b))
\bigr)
&&(\because\ \exp(s)\exp(t)=\exp(s+t)\ \text{を 4 箇所へ。}\blkref{scalar_exp_product})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
-\exp(a-b)
+\exp(-(a-b))
-\exp(-(a+b))
\bigr)
&&(\because\ a+(-b)=a-b,\ (-a)+b=-(a-b),\ (-a)+(-b)=-(a+b))
\\
&=
\frac{1}{4}
\Bigl(
\bigl(\exp(a+b)-\exp(-(a+b))\bigr)
-
\bigl(\exp(a-b)-\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \text{項の並べ替えとくくり})
\\
&=
\frac{1}{2}\cdot\frac{1}{2}
\Bigl(
\bigl(\exp(a+b)-\exp(-(a+b))\bigr)
-
\bigl(\exp(a-b)-\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \tfrac14=\tfrac12\cdot\tfrac12)
\\
&=
\frac{1}{2}
\left(
\frac{\exp(a+b)-\exp(-(a+b))}{2}
-
\frac{\exp(a-b)-\exp(-(a-b))}{2}
\right)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{2}
\left(
\sinh(a+b)-\sinh(a-b)
\right)
&&(\because\ \sinh\ \text{の定義を 2 箇所へ。}\blkref{def_cosh_sinh})
\end{aligned}`),
      paragraph(["2 つめの等式。"]),
      displayMath(String.raw`\begin{aligned}
\cosh(a)\cosh(b)
&=
\frac{\exp(a)+\exp(-a)}{2}
\cdot
\frac{\exp(b)+\exp(-b)}{2}
&&(\because\ \cosh\ \text{の定義。}\blkref{def_cosh_sinh})
\\
&=
\frac{1}{4}
\bigl(\exp(a)+\exp(-a)\bigr)
\bigl(\exp(b)+\exp(-b)\bigr)
&&(\because\ \text{分数の積})
\\
&=
\frac{1}{4}
\bigl(
\exp(a)\exp(b)
+\exp(a)\exp(-b)
+\exp(-a)\exp(b)
+\exp(-a)\exp(-b)
\bigr)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
+\exp(a+(-b))
+\exp((-a)+b)
+\exp((-a)+(-b))
\bigr)
&&(\because\ \exp(s)\exp(t)=\exp(s+t)\ \text{を 4 箇所へ。}\blkref{scalar_exp_product})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
+\exp(a-b)
+\exp(-(a-b))
+\exp(-(a+b))
\bigr)
&&(\because\ a+(-b)=a-b,\ (-a)+b=-(a-b),\ (-a)+(-b)=-(a+b))
\\
&=
\frac{1}{4}
\Bigl(
\bigl(\exp(a+b)+\exp(-(a+b))\bigr)
+
\bigl(\exp(a-b)+\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \text{項の並べ替えとくくり})
\\
&=
\frac{1}{2}\cdot\frac{1}{2}
\Bigl(
\bigl(\exp(a+b)+\exp(-(a+b))\bigr)
+
\bigl(\exp(a-b)+\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \tfrac14=\tfrac12\cdot\tfrac12)
\\
&=
\frac{1}{2}
\left(
\frac{\exp(a+b)+\exp(-(a+b))}{2}
+
\frac{\exp(a-b)+\exp(-(a-b))}{2}
\right)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{2}
\left(
\cosh(a+b)+\cosh(a-b)
\right)
&&(\because\ \cosh\ \text{の定義を 2 箇所へ。}\blkref{def_cosh_sinh})
\end{aligned}`),
    ],
  },
  {
    id: "note_TV1_hatZ_hatY_004_claim_sinh_cosh_taylor_unused_by_chapter_goals",
    targets: ["def_cosh_sinh"],
    title: { tex: String.raw`\sinh, \cosh \text{ のテイラー展開}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の主張ブロック TV1_hatZ_hatY_004_claim_sinh_cosh_taylor。labels: sinh_cosh_taylor_series。主張文を保存する。もとのブロックに証明は無い。）"]),
      paragraph([
        math(String.raw`x \in \mathbb{R}`),
        " とする。双曲線正弦と双曲線余弦は ",
        ref("def_cosh_sinh"),
        " の定義による。",
      ]),
      displayMath(
        String.raw`\sinh x = \sum_{\substack{n \geq 1 \\ n \text{ 奇数}}} \frac{x^n}{n!}, \qquad
\cosh x = \sum_{\substack{n \geq 0 \\ n \text{ 偶数}}} \frac{x^n}{n!}`,
      ),
    ],
  },
  {
    id: "note_exp_conjugation_proof_003b_claim_frobenius_inner_product_axioms_unused_by_chapter_goals",
    targets: ["def_frobenius_inner_product"],
    title: { text: "Frobenius 内積の性質（Hermite 内積の公理と Cauchy--Schwarz の不等式）" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/005_exp_conjugation_proof.ts の主張ブロック exp_conjugation_proof_003b_claim_frobenius_inner_product_axioms。labels: frobenius_inner_product_axioms。主張文と証明を保存する。）"]),
      paragraph(["成分計算に使う行列積は ", ref("mat_mult"), "、共役転置は ", ref("def_hermitian_positive_definite"), "、トレースは ", ref("def_trace"), " による。"]),
      paragraph([
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        "、",
        math(String.raw`A=(a_{ij}),\ B=(b_{ij}),\ C=(c_{ij})\in M(n;\mathbb{C})`),
        "、",
        math(String.raw`\lambda\in\mathbb{C}`),
        " とし、",
        math(String.raw`\langle\cdot,\cdot\rangle`),
        "、",
        math(String.raw`\overline{\phantom{z}}`),
        "、",
        math(String.raw`\mathrm{Re}`),
        " は ",
        ref("def_frobenius_inner_product"), "、複素共役は ", ref("def_complex_conjugate"), "、実部は ", ref("def_real_imag_parts"), " のものとする。次が成り立つ。",
      ]),
      list([
        [
          "(0)（成分表示）",
          math(String.raw`\displaystyle \langle A,B\rangle=\mathrm{tr}(A^{*}B)=\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}`),
          "。",
        ],
        [
          "(1)（共役対称性）",
          math(String.raw`\langle B,A\rangle=\overline{\langle A,B\rangle}`),
          "。",
        ],
        [
          "(2)（第 2 変数についての線型性・第 1 変数についての共役線型性）",
          math(String.raw`\langle A,B+C\rangle=\langle A,B\rangle+\langle A,C\rangle`),
          "、",
          math(String.raw`\langle A,\lambda B\rangle=\lambda\langle A,B\rangle`),
          "、",
          math(String.raw`\langle A+B,C\rangle=\langle A,C\rangle+\langle B,C\rangle`),
          "、",
          math(String.raw`\langle \lambda A,B\rangle=\overline{\lambda}\langle A,B\rangle`),
          "。",
        ],
        [
          "(3)（正定値性）",
          math(String.raw`\displaystyle \langle A,A\rangle=\left(\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2\right)_{\mathbb{C}}`),
          "。特に ",
          math(String.raw`\langle A,A\rangle`),
          " は ",
          ref("inclusion_rr_to_cc"),
          " による非負実数の像であり、",
          math(String.raw`\langle A,A\rangle=0_{\mathbb{C}}\iff A=O`),
          "。また ", ref("def_matrix_norm"), " で定義したノルムについて ",
          math(String.raw`\langle A,A\rangle=\left(\|A\|^2\right)_{\mathbb{C}}`),
          "。",
        ],
        [
          "(4)（Cauchy--Schwarz の不等式）",
          math(String.raw`|\langle A,B\rangle|\le\|A\|\,\|B\|`),
          "（左辺は ",
          ref("def_abs_arg"),
          " の絶対値）。",
        ],
        [
          "(5)（三角不等式）",
          math(String.raw`\|A+B\|\le\|A\|+\|B\|`),
          "。",
        ],
      ]),
      paragraph(["証明"]),
      paragraph([
        "Step 0: 複素共役の基本性質。",
        math(String.raw`z=(x,y),\ w=(u,v)\in\mathbb{C}`),
        " について ",
        ref("definition_of_cc"),
        " の演算を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{z+w}
&= \overline{(x+u,\ y+v)}
   \quad (\because \mathbb{C} \text{ の加法の定義}) \\
&= (x+u,\ -(y+v))
   \quad (\because \text{複素共役の定義}) \\
&= (x,-y)+(u,-v)
   \quad (\because \mathbb{R} \text{ の符号の計算と } \mathbb{C} \text{ の加法の定義}) \\
&= \overline{z}+\overline{w}
   \quad (\because \text{複素共役の定義})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\overline{z\,w}
&= \overline{(xu-yv,\ xv+yu)}
   \quad (\because \mathbb{C} \text{ の乗法の定義}) \\
&= (xu-yv,\ -(xv+yu))
   \quad (\because \text{複素共役の定義}) \\
&= \left(x u-(-y)(-v),\ x(-v)+(-y)u\right)
   \quad (\because \mathbb{R} \text{ の符号の計算}) \\
&= (x,-y)\cdot(u,-v)
   \quad (\because \mathbb{C} \text{ の乗法の定義}) \\
&= \overline{z}\cdot\overline{w}
   \quad (\because \text{複素共役の定義})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\overline{\overline{z}}
&= \overline{(x,-y)}
   \quad (\because \text{複素共役の定義}) \\
&= (x,y)
   \quad (\because \text{複素共役の定義}) \\
&= z
   \quad (\because z=(x,y))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\overline{z}\,z
&= (x,-y)\cdot(x,y)
   \quad (\because \text{複素共役の定義}) \\
&= (x\cdot x-(-y)\cdot y,\ x\cdot y+(-y)\cdot x)
   \quad (\because \mathbb{C} \text{ の乗法の定義}) \\
&= (x^2+y^2,\ 0)
   \quad (\because \mathbb{R} \text{ の符号の計算}) \\
&= \left(|z|^2\right)_{\mathbb{C}}
   \quad (\because \text{絶対値の基本性質 (2) と } \mathbb{R}\to\mathbb{C} \text{ の包含写像})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{Re}(z)
&= x
   \quad (\because \mathrm{Re} \text{ の定義}) \\
&\le \sqrt{x^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because x\le|x|=\sqrt{x^2}^{\,(\mathbb{R}_{\ge 0})}) \\
&\le \sqrt{x^2+y^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \sqrt{\cdot} \text{ の単調性と } x^2\le x^2+y^2) \\
&= |z|
   \quad (\because \text{絶対値の基本性質 (1)})
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ（用いた ",
        ref("definition_of_cc"),
        "、",
        ref("abs_basic_properties"),
        "、",
        ref("inclusion_rr_to_cc"),
        "、",
        ref("definition_of_sqrt_r_positive"),
        " は各行の ",
        math(String.raw`(\because\ \cdot)`),
        " に挙げたとおりである）。",
      ]),
      paragraph(["Step 1: (0)。行列の積の定義と ", ref("definition_of_cc"), " の加法・乗法より、"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(A^{*}B\right)
&= \sum_{i=1}^{n}\left(A^{*}B\right)_{ii}
   \quad (\because \mathrm{tr} \text{ の定義}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(A^{*}\right)_{ij}\,b_{ji}
   \quad (\because \text{行列の積の定義}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ji}}\,b_{ji}
   \quad (\because \left(A^{*}\right)_{ij}=\overline{a_{ji}}) \\
&= \sum_{j=1}^{n}\sum_{i=1}^{n}\overline{a_{ji}}\,b_{ji}
   \quad (\because \text{有限和の順序交換}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}
   \quad (\because \text{添字 } i,j \text{ の付け替え})
\end{aligned}`,
      ),
      paragraph(["Step 2: (1)。Step 0 の ", math(String.raw`\overline{z+w}=\overline{z}+\overline{w}`), "、", math(String.raw`\overline{zw}=\overline{z}\,\overline{w}`), "、", math(String.raw`\overline{\overline{z}}=z`), " より、"]),
      displayMath(
        String.raw`\begin{aligned}
\overline{\langle A,B\rangle}
&= \overline{\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\overline{a_{ij}}\,b_{ij}}
   \quad (\because \overline{\phantom{z}} \text{ は加法的、有限和}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\overline{a_{ij}}}\cdot\overline{b_{ij}}
   \quad (\because \overline{\phantom{z}} \text{ は乗法的}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{b_{ij}}\,a_{ij}
   \quad (\because \overline{\overline{z}}=z,\ \mathbb{C} \text{ の乗法の可換性}) \\
&= \langle B,A\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      paragraph(["Step 3: (2)。分配律と Step 0 の乗法性より、"]),
      displayMath(
        String.raw`\begin{aligned}
\langle A,B+C\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,(B+C)_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\left(b_{ij}+c_{ij}\right)
   \quad (\because \blkref{def_matrix_sum}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(\overline{a_{ij}}b_{ij}+\overline{a_{ij}}c_{ij}\right)
   \quad (\because \mathbb{C} \text{ の分配律}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}b_{ij}+\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}c_{ij}
   \quad (\because \text{有限和の分割}) \\
&= \langle A,B\rangle+\langle A,C\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\langle A,\lambda B\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,(\lambda B)_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\left(\lambda b_{ij}\right)
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\lambda\left(\overline{a_{ij}}b_{ij}\right)
   \quad (\because \mathbb{C} \text{ の乗法の可換性と結合律}) \\
&= \lambda\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}b_{ij}
   \quad (\because \text{有限和と元の積についての分配律}) \\
&= \lambda\langle A,B\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\langle A+B,C\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{(A+B)_{ij}}\;c_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}+b_{ij}}\;c_{ij}
   \quad (\because \blkref{def_matrix_sum}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(\overline{a_{ij}}+\overline{b_{ij}}\right)c_{ij}
   \quad (\because \text{Step 0 の } \overline{z+w}=\overline{z}+\overline{w}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(\overline{a_{ij}}c_{ij}+\overline{b_{ij}}c_{ij}\right)
   \quad (\because \mathbb{C} \text{ の分配律}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}c_{ij}+\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{b_{ij}}c_{ij}
   \quad (\because \text{有限和の分割}) \\
&= \langle A,C\rangle+\langle B,C\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\langle \lambda A,B\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{(\lambda A)_{ij}}\;b_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\lambda a_{ij}}\;b_{ij}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\lambda}\,\overline{a_{ij}}\,b_{ij}
   \quad (\because \text{Step 0 の } \overline{zw}=\overline{z}\,\overline{w}) \\
&= \overline{\lambda}\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}
   \quad (\because \text{有限和と元の積についての分配律}) \\
&= \overline{\lambda}\langle A,B\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      paragraph(["Step 4: (3)。Step 0 の ", math(String.raw`\overline{z}z=\left(|z|^2\right)_{\mathbb{C}}`), " より、"]),
      displayMath(
        String.raw`\begin{aligned}
\langle A,A\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,a_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(|a_{ij}|^2\right)_{\mathbb{C}}
   \quad (\because \text{Step 0 の } \overline{z}z=\left(|z|^2\right)_{\mathbb{C}}) \\
&= \sum_{i=1}^{n}\left(\sum_{j=1}^{n}|a_{ij}|^2\right)_{\mathbb{C}}
   \quad (\because \blkref{real_inclusion_preserves_finite_sum}\ (m\to n,\ r_j\to|a_{ij}|^2)\ \text{を各 } i \text{ の内側の和へ同時適用}) \\
&= \left(\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2\right)_{\mathbb{C}}
   \quad (\because \blkref{real_inclusion_preserves_finite_sum}\ (m\to n,\ j\to i,\ r_i\to\textstyle\sum_{j=1}^{n}|a_{ij}|^2)\ \text{を外側の和へ}) \\
&= \left(\Bigl(\sqrt{\textstyle\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2}^{\,(\mathbb{R}_{\ge 0})}\Bigr)^2\right)_{\mathbb{C}}
   \quad (\because \blkref{definition_of_sqrt_r_positive}\ \text{の}\ y^2=x\ (x\to\textstyle\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2\ \text{。}x\ge 0\ \text{は}\ \blkref{def_matrix_norm}\ \text{の根号の中})\ \text{を右辺から左辺へ}) \\
&= \left(\|A\|^2\right)_{\mathbb{C}}
   \quad (\because \blkref{def_matrix_norm}\ (K=\mathbb{C})\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`\langle A,A\rangle`),
        " は非負実数 ",
        math(String.raw`\|A\|^2`),
        " の ",
        ref("inclusion_rr_to_cc"),
        " による像である。",
        math(String.raw`\langle A,A\rangle=0_{\mathbb{C}}\iff A=O`),
        " は次の同値の鎖による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\langle A,A\rangle=0_{\mathbb{C}}
&\iff \left(\|A\|^2\right)_{\mathbb{C}}=0_{\mathbb{C}}
   \quad (\because \text{上の鎖の } \langle A,A\rangle=\left(\|A\|^2\right)_{\mathbb{C}}) \\
&\iff \left(\|A\|^2\right)_{\mathbb{C}}=\left(0\right)_{\mathbb{C}}
   \quad (\because 0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=\left(0\right)_{\mathbb{C}}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}:=\iota_{\mathbb{R}\to\mathbb{C}}(r)\ (r\to 0)) \\
&\iff \|A\|^2=0
   \quad (\because \Rightarrow\ \text{は}\ \blkref{inclusion_rr_to_cc_is_injective}\ (a\to\|A\|^2,\ b\to 0)\text{、}\Leftarrow\ \text{は両辺に}\ \iota_{\mathbb{R}\to\mathbb{C}}\ \text{を施す}) \\
&\iff \|A\|\,\|A\|=0
   \quad (\because \blkref{square_of_real_number_is_product}\ (r\to\|A\|)) \\
&\iff \|A\|=0
   \quad (\because \Rightarrow\ \text{は}\ \blkref{real_product_of_nonzero_is_nonzero}\ (a, b\to\|A\|)\ \text{の対偶、}\Leftarrow\ \text{は}\ \|A\|\,\|A\|=\|A\|\cdot 0\ (\text{右の因子へ}\ \|A\|=0\ \text{を代入})\ =0\ (\blkref{real_times_zero_is_zero}\ (x\to\|A\|))) \\
&\iff A=O
   \quad (\because \blkref{matrix_norm_triangle_inequality}\ (1)\ (K=\mathbb{C}))
\end{aligned}`,
      ),
      paragraph([
        "Step 5: (4)。",
        math(String.raw`u:=\langle A,B\rangle\in\mathbb{C}`),
        " とおく。",
      ]),
      paragraph([
        "場合 1: ",
        math(String.raw`\|B\|=0`),
        " のとき。",
        ref("matrix_norm_triangle_inequality"),
        " (1)（",
        math(String.raw`K=\mathbb{C},\ A\to B`),
        "）の ",
        math(String.raw`\|B\|=0\Rightarrow B=O`),
        " より ",
        math(String.raw`B=O`),
        " であるから",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}
   \quad (\because u \text{ の定義と (0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\cdot 0_{\mathbb{C}}
   \quad (\because B=O \text{ なので各成分 } b_{ij}=0_{\mathbb{C}}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}0_{\mathbb{C}}
   \quad (\because \blkref{complex_times_zero_is_zero}\ (z\to\overline{a_{ij}})\ \text{を各項へ}) \\
&= \sum_{i=1}^{n}0_{\mathbb{C}}
   \quad (\because \blkref{finite_sum_of_complex_zeros}\ (m\to n)\ \text{を各}\ i\ \text{の内側の和へ}) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{finite_sum_of_complex_zeros}\ (m\to n)\ \text{を外側の和へ})
\end{aligned}`,
      ),
      paragraph([
        "となる。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|u|
&= |0_{\mathbb{C}}|
   \quad (\because \text{上の鎖 } u=0_{\mathbb{C}}) \\
&= 0
   \quad (\because \text{絶対値の基本性質}) \\
&= \|A\|\cdot 0
   \quad (\because \text{実数の } 0 \text{ との積は } 0) \\
&= \|A\|\,\|B\|
   \quad (\because \|B\|=0)
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`|u|=\|A\|\,\|B\|`),
        "（",
        ref("abs_basic_properties"),
        "）を得る。",
      ]),
      paragraph([
        "場合 2: ",
        math(String.raw`\|B\|>0`),
        " のとき。",
        math(String.raw`\beta:=\|B\|^2\in\mathbb{R}`),
        " とおき、",
        math(String.raw`\beta_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記とする。",
        math(String.raw`\|B\|>0`),
        " より ",
        math(String.raw`\beta=\|B\|\,\|B\|>0`),
        "（",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正）なので ",
        math(String.raw`\beta\neq 0`),
        " であり、",
        ref("real_inclusion_preserves_inverse"),
        "（",
        math(String.raw`r \to \beta`),
        "）により ",
        math(String.raw`\beta_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " かつ ",
        math(String.raw`\bigl(\beta^{-1}\bigr)_{\mathbb{C}}=\bigl(\beta_{\mathbb{C}}\bigr)^{-1}`),
        " である。",
        ref("def_complex_quotient"),
        "（",
        math(String.raw`z \to \overline{u},\ w \to \beta_{\mathbb{C}}`),
        "）により",
      ]),
      displayMath(String.raw`t:=\frac{\overline{u}}{\beta_{\mathbb{C}}}=\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\in\mathbb{C}`),
      paragraph([
        "とおく。",
        math(String.raw`q:=|u|^2/\|B\|^2\in\mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の商。",
        math(String.raw`\|B\|^2=\beta\neq 0`),
        "）とおく。",
      ]),
      paragraph([
        "準備（",
        math(String.raw`\overline{t}=u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}`),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{t}
&= \overline{\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}}
&&(\because\ t\ \text{の定義})\\
&= \overline{\overline{u}}\;\overline{\bigl(\beta_{\mathbb{C}}\bigr)^{-1}}
&&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to \overline{u},\ w \to (\beta_{\mathbb{C}})^{-1})\bigr)\\
&= u\,\overline{\bigl(\beta_{\mathbb{C}}\bigr)^{-1}}
&&(\because\ \text{Step 0 の}\ \overline{\overline{z}}=z\ (z \to u))\\
&= u\,\bigl(\overline{\beta_{\mathbb{C}}}\bigr)^{-1}
&&(\because\ \blkref{complex_conjugate_of_inverse}\ (w \to \beta_{\mathbb{C}}))\\
&= u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to \beta))
\end{aligned}`),
      paragraph([
        "準備（",
        math(String.raw`(\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}=q_{\mathbb{C}}`),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
(\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&= \bigl(|u|^2\bigr)_{\mathbb{C}}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_conjugate_times_self}\ (z \to u))\\
&= \bigl(|u|^2\bigr)_{\mathbb{C}}\,\bigl(\beta^{-1}\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_inverse}\ (r \to \beta)\ \text{を右辺から左辺へ})\\
&= \bigl(|u|^2\,\beta^{-1}\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to |u|^2,\ b \to \beta^{-1}))\\
&= \bigl(|u|^2\,(\|B\|^2)^{-1}\bigr)_{\mathbb{C}}
&&(\because\ \beta\ \text{の定義})\\
&= \Bigl(\frac{|u|^2}{\|B\|^2}\Bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の商}\ x/y = x\,y^{-1}\ \text{を右辺から左辺へ})\\
&= q_{\mathbb{C}}
&&(\because\ q\ \text{の定義})
\end{aligned}`),
      paragraph(["(2)(1) を展開すると"]),
      displayMath(
        String.raw`\begin{aligned}
0 &\le \left\|A-tB\right\|^2 \\
\left(\left\|A-tB\right\|^2\right)_{\mathbb{C}}
&= \langle A-tB,\ A-tB\rangle
   \quad (\because \text{(3)}) \\
&= \langle A,A\rangle-\langle A,tB\rangle-\langle tB,A\rangle+\langle tB,tB\rangle
   \quad (\because \text{(2) を各変数に適用}) \\
&= \langle A,A\rangle-t\langle A,B\rangle-\overline{t}\langle B,A\rangle
   +\overline{t}\,t\,\langle B,B\rangle
   \quad (\because \text{(2)})
\end{aligned}`,
      ),
      paragraph(["三つの積の項を順に計算すると"]),
      displayMath(String.raw`\begin{aligned}
t\langle A,B\rangle
&= t\,u
&&(\because\ u\ \text{の定義})\\
&= \Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,u
&&(\because\ t\ \text{の定義})\\
&= \overline{u}\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}u\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \overline{u}\,\Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= q_{\mathbb{C}}
&&(\because\ \text{準備の}\ (\overline{u}\,u)\,(\beta_{\mathbb{C}})^{-1}=q_{\mathbb{C}})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{t}\langle B,A\rangle
&= \overline{t}\;\overline{\langle A,B\rangle}
&&(\because\ \text{(1)})\\
&= \overline{t}\;\overline{u}
&&(\because\ u\ \text{の定義})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,\overline{u}
&&(\because\ \text{準備の}\ \overline{t}=u\,(\beta_{\mathbb{C}})^{-1})\\
&= u\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\overline{u}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u\,\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (u\,\overline{u})\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= q_{\mathbb{C}}
&&(\because\ \text{準備の}\ (\overline{u}\,u)\,(\beta_{\mathbb{C}})^{-1}=q_{\mathbb{C}})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{t}\,t\,\langle B,B\rangle
&= \bigl(\overline{t}\,t\bigr)\,\bigl(\|B\|^2\bigr)_{\mathbb{C}}
&&(\because\ \text{(3)}\ (A \to B)\ \text{の}\ \langle B,B\rangle=(\|B\|^2)_{\mathbb{C}})\\
&= \bigl(\overline{t}\,t\bigr)\,\beta_{\mathbb{C}}
&&(\because\ \beta\ \text{の定義})\\
&= \Bigl(\overline{t}\,\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigr)\,\beta_{\mathbb{C}}
&&(\because\ t\ \text{の定義})\\
&= \Bigl(\Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigr)\,\beta_{\mathbb{C}}
&&(\because\ \text{準備の}\ \overline{t}=u\,(\beta_{\mathbb{C}})^{-1})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigl(\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,\beta_{\mathbb{C}}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigl(\overline{u}\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\beta_{\mathbb{C}}\Bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\bigl(\overline{u}\,1_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (\beta_{\mathbb{C}} \in \mathbb{C}^{\times})\bigr)\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,\overline{u}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= u\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\overline{u}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u\,\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (u\,\overline{u})\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= q_{\mathbb{C}}
&&(\because\ \text{準備の}\ (\overline{u}\,u)\,(\beta_{\mathbb{C}})^{-1}=q_{\mathbb{C}})
\end{aligned}`),
      paragraph(["となり、合わせて"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left\|A-tB\right\|^2\right)_{\mathbb{C}}
&= \langle A,A\rangle-t\langle A,B\rangle-\overline{t}\langle B,A\rangle+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{上の展開式})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-t\langle A,B\rangle-\overline{t}\langle B,A\rangle+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{(3) の}\ \langle A,A\rangle=\left(\|A\|^2\right)_{\mathbb{C}})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}-\overline{t}\langle B,A\rangle+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{直前の}\ t\langle A,B\rangle\ \text{の鎖})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}-q_{\mathbb{C}}+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{直前の}\ \overline{t}\langle B,A\rangle\ \text{の鎖})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}-q_{\mathbb{C}}+q_{\mathbb{C}}
&&(\because\ \text{直前の}\ \overline{t}\,t\,\langle B,B\rangle\ \text{の鎖})\\
&= \Bigl(\Bigl(\left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+q_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 か所へ})\\
&= \Bigl(\left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+\Bigl(\bigl(-q_{\mathbb{C}}\bigr)+q_{\mathbb{C}}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律})\\
&= \Bigl(\left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+0_{\mathbb{C}}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to q_{\mathbb{C}})\bigr)\\
&= \left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&= \left(\|A\|^2-q\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_difference}\ (y \to \|A\|^2,\ z \to q))\\
&= \left(\|A\|^2-\frac{|u|^2}{\|B\|^2}\right)_{\mathbb{C}}
&&(\because\ q\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "上の鎖の両端に ",
        ref("inclusion_rr_to_cc_is_injective"),
        "（",
        math(String.raw`a \to \|A-tB\|^2,\ b \to \|A\|^2-\frac{|u|^2}{\|B\|^2}`),
        "）を当てて、実数の等式 ",
        math(String.raw`\|A-tB\|^2=\|A\|^2-|u|^2/\|B\|^2`),
        " を得る。これと ",
        ref("matrix_norm_triangle_inequality"),
        " (1) から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0 &\le \|A-tB\|^2
   \quad (\because \text{ノルムの基本性質（非退化性・斉次性・三角不等式）の (1)}) \\
  &= \|A\|^2-\frac{|u|^2}{\|B\|^2}
   \quad (\because \text{直前の実数の等式})
\end{aligned}`,
      ),
      paragraph(["である。これを移項して"]),
      displayMath(
        String.raw`\begin{aligned}
\frac{|u|^2}{\|B\|^2}
&= \|A\|^2-\left(\|A\|^2-\frac{|u|^2}{\|B\|^2}\right)
   \quad (\because \mathbb{R} \text{ の四則}) \\
&\le \|A\|^2-0
   \quad (\because \text{直前の } 0\le\|A\|^2-|u|^2/\|B\|^2 \text{ と、} \mathbb{R} \text{ で引く数が大きいほど差は小さいこと}) \\
&= \|A\|^2
   \quad (\because \mathbb{R} \text{ の四則})
\end{aligned}`,
      ),
      paragraph(["を得る。したがって"]),
      displayMath(
        String.raw`\begin{aligned}
|u|^2
&= \frac{|u|^2}{\|B\|^2}\cdot\|B\|^2
   \quad (\because \|B\|^2>0 \text{ と } \mathbb{R} \text{ の四則}) \\
&\le \|A\|^2\cdot\|B\|^2
   \quad (\because \text{直前の不等式の両辺に正の数 } \|B\|^2 \text{ を掛ける}) \\
&= \left(\|A\|\,\|B\|\right)^2
   \quad (\because \mathbb{R} \text{ の乗法の可換性と結合性})
\end{aligned}`,
      ),
      paragraph([
        "を得る。",
        math(String.raw`|u|\ge 0`),
        " かつ ",
        math(String.raw`\|A\|\,\|B\|\ge 0`),
        " なので非負実数の平方の単調性（",
        ref("matrix_norm_triangle_inequality"),
        " の証明 Step 0）により ",
        math(String.raw`|u|\le\|A\|\,\|B\|`),
        "。",
      ]),
      paragraph(["Step 6: (5)。(3)(2)(1) より"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\|A+B\|^2\right)_{\mathbb{C}}
&= \langle A+B,\ A+B\rangle
   \quad (\because \text{(3)}) \\
&= \langle A,A\rangle+\langle A,B\rangle+\langle B,A\rangle+\langle B,B\rangle
   \quad (\because \text{(2)}) \\
&= \left(\|A\|^2\right)_{\mathbb{C}}
   + \left(u+\overline{u}\right)
   + \left(\|B\|^2\right)_{\mathbb{C}}
   \quad (\because \text{(1),(3)},\ u=\langle A,B\rangle)
\end{aligned}`,
      ),
      paragraph([
        "ここで ",
        math(String.raw`u=(x,y)`),
        " と書けば",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u+\overline{u}
&= (x,y)+(x,-y)
   \quad (\because u=(x,y) \text{ と複素共役の定義}) \\
&= (2x,\ 0)
   \quad (\because \mathbb{C} \text{ の加法の定義と } \mathbb{R} \text{ の計算}) \\
&= \left(2\,\mathrm{Re}(u)\right)_{\mathbb{C}}
   \quad (\because \mathrm{Re} \text{ の定義と } \mathbb{R}\to\mathbb{C} \text{ の包含写像})
\end{aligned}`,
      ),
      paragraph(["であるから、"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\|A+B\|^2\right)_{\mathbb{C}}
&= \left(\|A\|^2\right)_{\mathbb{C}}
   + \left(u+\overline{u}\right)
   + \left(\|B\|^2\right)_{\mathbb{C}}
   \quad (\because \text{上の 3 段の鎖}) \\
&= \left(\|A\|^2\right)_{\mathbb{C}}
   + \left(2\,\mathrm{Re}(u)\right)_{\mathbb{C}}
   + \left(\|B\|^2\right)_{\mathbb{C}}
   \quad (\because u+\overline{u} \text{ の鎖}) \\
&= \left(\|A\|^2+2\,\mathrm{Re}(u)+\|B\|^2\right)_{\mathbb{C}}
   \quad (\because \iota_{\mathbb{R}\to\mathbb{C}} \text{ は加法を保つ})
\end{aligned}`,
      ),
      paragraph([
        "である。したがって、Step 0 の ",
        math(String.raw`\mathrm{Re}(u)\le|u|`),
        " と Step 5 の (4) を使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A+B\|^2
&= \|A\|^2+2\,\mathrm{Re}(u)+\|B\|^2
   \quad (\because \text{上の鎖と } \blkref{inclusion_rr_to_cc_is_injective}\ (a \to \|A+B\|^2,\ b \to \|A\|^2+2\,\mathrm{Re}(u)+\|B\|^2)) \\
&\le \|A\|^2+2|u|+\|B\|^2
   \quad (\because \text{Step 0 の } \mathrm{Re}(u)\le |u|) \\
&\le \|A\|^2+2\|A\|\,\|B\|+\|B\|^2
   \quad (\because \text{Step 5 の Cauchy--Schwarz の不等式}) \\
&= \left(\|A\|+\|B\|\right)^2
   \quad (\because \mathbb{R} \text{ の分配律})
\end{aligned}`,
      ),
      paragraph([
        "となる。両辺とも非負実数（",
        math(String.raw`0\le\|A+B\|`),
        "、",
        math(String.raw`0\le\|A\|+\|B\|`),
        "。ノルムの非負性）なので、含意の鎖",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\|A+B\|^2\le\left(\|A\|+\|B\|\right)^2
   &&(\because\ \text{上の鎖}) \\
\Longrightarrow\ &\|A+B\|\le\|A\|+\|B\|
   &&(\because\ \text{非負実数の平方の単調性（「ノルムの基本性質（非退化性・斉次性・三角不等式）」の証明 Step 0）を } u=\|A+B\|,\ v=\|A\|+\|B\| \text{ に当てた})
\end{aligned}`,
      ),
      paragraph([
        "により (5) が従う（Step 0 の補題は ",
        ref("matrix_norm_triangle_inequality"),
        " の証明にある）。",
      ]),
    ],
  },
  {
    id: "note_exp_conjugation_proof_008_theorem_exp_ad_series_unused_by_chapter_goals",
    targets: ["matrix_exp_conjugation"],
    title: { tex: String.raw`\exp(\mathrm{ad}_X)(Y) \text{ の級数展開}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/005_exp_conjugation_proof.ts の定理ブロック exp_conjugation_proof_008_theorem_exp_ad_series。labels: brianhall_exc14。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        " とし、",
        math(String.raw`\forall X, Y \in \mathrm{M}(n,\mathbb{C})`),
        " について考える。ここで ",
        math(String.raw`\mathrm{ad}_X:\mathrm{M}(n,\mathbb{C})\to\mathrm{M}(n,\mathbb{C})`),
        " は ",
        ref("def_ad_X_matrix"),
        " の写像 ",
        math(String.raw`Z\mapsto[X,Z]=XZ-ZX`),
        "、",
        math(String.raw`\mathrm{ad}_X^{m}`),
        "（",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        "）は ",
        ref("ad_binomial"),
        " の再帰 ",
        math(String.raw`\mathrm{ad}_X^{0}(Y)=Y,\ \mathrm{ad}_X^{m+1}(Y)=[X,\mathrm{ad}_X^{m}(Y)]`),
        " で定まる ",
        math(String.raw`m`),
        " 重交換子、",
        math(String.raw`\exp(\mathrm{ad}_X):=\exp(\mathrm{ad}_X)`),
        " は ",
        ref("def_exp"),
        " の指数写像を有限次元 ",
        math(String.raw`\mathbb{C}`),
        "-線型空間 ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        "（次元 ",
        math(String.raw`n^2`),
        "、ノルムは ",
        ref("def_matrix_norm"),
        "）の自己準同型 ",
        math(String.raw`\mathrm{ad}_X`),
        " に適用したものとする。このとき右辺の級数は ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " において収束し、",
      ]),
      displayMath(
        String.raw`\exp(\mathrm{ad}_X)(Y)
= \sum_{n=0}^{\infty} \frac{1}{n!}
  \underbrace{[X,[X,\dots,[X,Y]\dots]]}_{n\text{ times}}
= Y + [X,Y] + \tfrac{1}{2}[X,[X,Y]] + \tfrac{1}{6}[X,[X,[X,Y]]] + \cdots`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`n=0`),
        " のときは ",
        math(String.raw`Y`),
        " とする）。",
      ]),
      paragraph(["証明"]),
      paragraph([
        ref("matrix_exp_conjugation"),
        " を ",
        math(String.raw`K:=\mathbb{C}`),
        " として適用する（同ブロックは Lie 群論を使わず、",
        ref("ad_binomial"),
        "（純代数）と ",
        ref("real_exp_series_converges"),
        "・",
        ref("matrix_norm_submultiplicativity"),
        "・",
        ref("matrix_exp_series_converges"),
        " だけから証明されているので、循環しない）。",
      ]),
      paragraph([
        "Step 1: 記号の一致。",
        ref("ad_binomial"),
        " の再帰の定義より ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{m}(Y)
&= \underbrace{\left[X,\left[X,\dots,\left[X,Y\right]\dots\right]\right]}_{m\text{ times}}
   \quad (\because \mathrm{ad}_X^m \text{ の再帰的定義}\ \blkref{ad_binomial})
\end{aligned}
\qquad (m=0 \text{ のときは } Y)`,
      ),
      paragraph([
        "であるから、主張の右辺は ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " に他ならない。",
      ]),
      paragraph([
        "Step 2: 収束。",
        ref("matrix_exp_conjugation"),
        " (1) より、級数 ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " は ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " において収束する。より正確には、同ブロックの証明 Step 6 で有限和 ",
        math(String.raw`P_N=\sum_{m=0}^{N}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " が ",
        math(String.raw`\exp(X)Y\exp(-X)`),
        " に収束することが示されている。",
      ]),
      paragraph([
        "Step 3: 等号。",
        ref("matrix_exp_conjugation"),
        " の証明 Step 1 より ",
        math(String.raw`\mathrm{ad}_X\in\mathrm{End}\!\left(\mathrm{M}(n,\mathbb{C})\right)`),
        " であり、",
        ref("def_exp"),
        " と ",
        ref("exp_converges"),
        " により ",
        math(String.raw`\exp(\mathrm{ad}_X)`),
        " が定まって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(\mathrm{ad}_X)(Y)
&= \exp\!\left(\mathrm{ad}_X\right)(Y)
   &&(\because\ \exp(\mathrm{ad}_X):=\exp(\mathrm{ad}_X)\ \text{という本定理の主張での記号の定め方}) \\
&= \lim_{N\to\infty}P_N
   &&(\because\ \text{指数写像の定義}\ \blkref{def_exp}\ \text{と級数の収束}\ \blkref{exp_converges}\ \text{および}\ \blkref{matrix_exp_conjugation}\ \text{の (2) の第 2 の等号。}\ P_N\ \text{は Step 2 の有限和}) \\
&= \sum_{m=0}^{\infty}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)
   &&(\because\ \text{無限級数の値は部分和の列の極限であること})
\end{aligned}`,
      ),
      paragraph(["が成り立つ。Step 1 の記号の一致と合わせて主張を得る。"]),
      paragraph([
        "解析（非可算集合 ",
        math(String.raw`\mathbb{R}/\mathbb{C}`),
        " の極限）を使うのは Step 2・Step 3 の極限操作だけであり、その根拠は ",
        ref("matrix_completeness"),
        "（",
        math(String.raw`\mathbb{R}`),
        " の完備性）である。Step 1 は ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " の環構造だけを使う純代数的な議論である。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_definition_maximum_value_of_real_family_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { text: "実数の族の最大値" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の定義ブロック calc_formulae_definition_maximum_value_of_real_family。labels: def_maximum_value_of_real_family。定義文を保存する。）"]),
      paragraph([
        "集合 ",
        math(String.raw`S`),
        " と、",
        math(String.raw`S`),
        " の元 ",
        math(String.raw`i`),
        " ごとに一つの実数 ",
        math(String.raw`x_i \in \mathbb{R}`),
        " を与える族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " について、実数 ",
        math(String.raw`m \in \mathbb{R}`),
        " が族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " の最大値であるとは、次の二つが成り立つことをいう。",
      ]),
      displayMath(String.raw`\text{(1)}\quad \text{ある}\ i_0 \in S\ \text{について}\ x_{i_0} = m,
\qquad
\text{(2)}\quad \text{すべての}\ i \in S\ \text{について}\ x_i \leq m`),
      paragraph([
        "順序 ",
        math(String.raw`\leq`),
        " は ",
        math(String.raw`\mathbb{R}`),
        " の順序である。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_claim_maximum_value_of_real_family_is_unique_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { text: "実数の族の最大値は一つしかない" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の主張ブロック calc_formulae_claim_maximum_value_of_real_family_is_unique。labels: maximum_value_of_real_family_is_unique。主張文と証明を保存する。）"]),
      paragraph([
        "集合 ",
        math(String.raw`S`),
        " 上の実数の族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " について、",
        math(String.raw`m, m' \in \mathbb{R}`),
        " がどちらも ",
        "〔def_maximum_value_of_real_family〕",
        " の意味で族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " の最大値ならば、",
        math(String.raw`m = m'`),
        " である。",
      ]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`x_{i_0} = m`),
        " となる ",
        math(String.raw`i_0 \in S`),
        " と、",
        math(String.raw`x_{i_0'} = m'`),
        " となる ",
        math(String.raw`i_0' \in S`),
        " を取る。",
      ]),
      displayMath(String.raw`i_0,\ i_0' \in S\ \text{が取れる}
\qquad \bigl(\because\ m, m'\ \text{それぞれについて}\ \text{〔def\_maximum\_value\_of\_real\_family〕}\ \text{の (1)}\bigr)`),
      displayMath(String.raw`\begin{aligned}
m
&= x_{i_0}
&&\bigl(\because\ i_0\ \text{の取り方}\bigr)\\
&\leq m'
&&\bigl(\because\ m'\ \text{について}\ \text{〔def\_maximum\_value\_of\_real\_family〕}\ \text{(2) を}\ i = i_0\ \text{で使う}\bigr)
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
m'
&= x_{i_0'}
&&\bigl(\because\ i_0'\ \text{の取り方}\bigr)\\
&\leq m
&&\bigl(\because\ m\ \text{について}\ \text{〔def\_maximum\_value\_of\_real\_family〕}\ \text{(2) を}\ i = i_0'\ \text{で使う}\bigr)
\end{aligned}`),
      paragraph(["である。よって"]),
      displayMath(String.raw`m = m'
\qquad \bigl(\because\ \text{上の二本の鎖の}\ m \leq m'\ \text{と}\ m' \leq m\ \text{に}\ \mathbb{R}\ \text{の順序の反対称律を使う}\bigr)`),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_calc_formulae_definition_max_of_real_family_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { text: "実数の族の最大値の記号 max" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の定義ブロック calc_formulae_definition_max_of_real_family。labels: def_max_of_real_family。定義文を保存する。）"]),
      paragraph([
        "集合 ",
        math(String.raw`S`),
        " 上の実数の族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " が ",
        "〔def_maximum_value_of_real_family〕",
        " の意味の最大値をもつとき、その最大値を",
      ]),
      displayMath(String.raw`\max_{i \in S} x_i \in \mathbb{R}`),
      paragraph([
        "と書く。最大値は ",
        "〔maximum_value_of_real_family_is_unique〕",
        " により一つしかないので、この記号は一つの実数を指す。",
        math(String.raw`S`),
        " が文脈から分かるときは ",
        math(String.raw`\max_{i} x_i`),
        " とも書く。",
      ]),
    ],
  },
  {
    id: "note_evensector_003a_definition_check_index_set_theta_tilde_range_unused_by_chapter_goals",
    targets: ["def_check_index_set"],
    title: { tex: String.raw`\mu \in \check{\mathcal{M}} \implies 0 < \tilde\theta_\mu < 2\pi` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_reduction_to_A_theta.ts の定義ブロック evensector_003a_definition_check_index_set（labels: def_check_index_set）の (1) の後半「",
        math(String.raw`0 < \tilde\theta_\mu < 2\pi`),
        "」と、証明の (1) の最後の 2 段落を退避した。下の「同じ式」と「上の ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        "」は、本文の ",
        ref("def_check_index_set"),
        " の証明の (1) の ",
        math(String.raw`\tilde\theta_\nu - \tilde\theta_\mu = \frac{2\pi}{M_{\mathrm{col}}}(\nu-\mu)`),
        " と ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        " を指す。）",
      ]),
      paragraph([
        "（もとの (1) の後半）",
        math(String.raw`\mu \in \check{\mathcal{M}} \implies 0 < \tilde\theta_\mu < 2\pi`),
        "。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "同じ式は ",
        math(String.raw`\mu \mapsto \tilde\theta_\mu`),
        " が狭義単調増加であることを与えるので、",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}`),
        " では",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_1
&=\frac{2\pi\left(1-\frac12\right)}{M_{\mathrm{col}}}
&&\left(\because\ \blkref{def_theta_tilde}\text{ の }\tilde\theta\text{ の定義}\right)\\
&=\frac{\pi}{M_{\mathrm{col}}}
&&\left(\because\ \mathbb R\text{ の四則}\right)\\
&\leq\tilde\theta_\mu
&&\left(\because\ 1\leq\mu\text{ と }\mu\mapsto\tilde\theta_\mu\text{ の単調増加}\right)\\
&\leq\tilde\theta_{M_{\mathrm{col}}}
&&\left(\because\ \mu\leq M_{\mathrm{col}}\text{ と }\mu\mapsto\tilde\theta_\mu\text{ の単調増加}\right)\\
&=\frac{2\pi\left(M_{\mathrm{col}}-\frac12\right)}{M_{\mathrm{col}}}
&&\left(\because\ \blkref{def_theta_tilde}\text{ の }\tilde\theta\text{ の定義}\right)\\
&=2\pi-\frac{\pi}{M_{\mathrm{col}}}
&&\left(\because\ \mathbb R\text{ の四則}\right)
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`0 < \pi`),
        " と上の ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        " の積で ",
        math(String.raw`0 < \frac{\pi}{M_{\mathrm{col}}}`),
        " かつ ",
        math(String.raw`2\pi - \frac{\pi}{M_{\mathrm{col}}} < 2\pi`),
        " なので ",
        math(String.raw`0 < \tilde\theta_\mu < 2\pi`),
        "。",
      ]),
    ],
  },
]);
