import { defineBlocks, paragraph, math, displayMath, ref } from "../schema.ts";

/**
 * 部「固有値問題」の章「ε の固有値 −1 の側の選択則」。章の中の依存順に並べる。
 * tr(εV^{(−)}) を、(+) の側の trace_of_epsilon_V_plus と同じ 1 次元開鎖のスピン和で求める。
 */

export default defineBlocks([
  {
    id: "heading_chapter_minus_sector_selection_rule",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の側の選択則}` },
    labels: [],
  },
  {
    id: "minus_sector_selection_rule_claim_H1_minus_in_sigma_z_form",
    kind: "claim",
    title: {
      tex: String.raw`i H_1^{(-)} = \sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z
- \varepsilon\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z`,
    },
    labels: ["H1_minus_in_sigma_z_form"],
    lean: ["Ising2D.H1_minus_in_sigma_z_form"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)} = Y_1Z_2 + Y_2Z_3 + \cdots + Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        ref("def_D0_open_chain_operator"),
        " の開鎖項 ",
        math(String.raw`D_0`),
        "、",
        ref("def_G_boundary_operator"),
        " の周期境界項 ",
        math(String.raw`G`),
        "、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " について",
      ]),
      displayMath(String.raw`i\,H_1^{(-)} = D_0 - \varepsilon G`),
      paragraph([
        "が成り立つ。差は ",
        ref("def_matrix_difference"),
        "、",
        math(String.raw`\varepsilon G`),
        " は ",
        ref("mat_mult"),
        " の積による。",
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`M := M_{\mathrm{col}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書き、",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " は ",
        ref("pauli_matrix_products"),
        " の Pauli 行列、",
        math(String.raw`\boxtimes`),
        " は ",
        ref("def_kronecker"),
        " のクロネッカー積とする。",
        math(String.raw`\overbrace{A\boxtimes\cdots\boxtimes A}^{k}`),
        " は ",
        math(String.raw`A`),
        " を ",
        math(String.raw`k`),
        " 個並べたもので、",
        math(String.raw`k = 0`),
        " のときは何も並べない。",
      ]),
      paragraph([
        "準備 1（内部の辺の因子のクロネッカー積表示）。まず ",
        math(String.raw`m \in \{1,\dots,M\}`),
        " とし、",
        math(String.raw`j \in \{1,\dots,m\}`),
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
        "（それぞれの定義で ",
        math(String.raw`m`),
        " をここの ",
        math(String.raw`m`),
        " として置いた記号）について、",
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
        math(String.raw`m = 1`),
        " のとき ",
        math(String.raw`\sigma^x`),
        " の因子は無く、",
        math(String.raw`m = M`),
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
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ a_j^{(z)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ a_j^{(y)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`m \in \{1,\dots,M\}`),
        " は任意に取ったので、この 2 つの表示（以下、準備 1 の ",
        math(String.raw`Z_m`),
        "・",
        math(String.raw`Y_m`),
        " の表示）は全ての ",
        math(String.raw`m \in \{1,\dots,M\}`),
        " で成り立つ。以下、準備 1 の残りと準備 3 では ",
        math(String.raw`m \in \{1,\dots,M-1\}`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_m
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \text{準備 1 の}\ Y_m\ \text{の表示}\ (m \leq M-1\ \text{なので当てはまる}))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Z_{m+1}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because\ \text{準備 1 の}\ Z_m\ \text{の表示}\ (m \to m+1\text{。}m+1 \leq M))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^z\sigma_{m+1}^z
&= \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)
   \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{def_site_pauli_matrices}\ \text{を 2 箇所へ同時適用}) \\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes(\sigma^zI)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes(I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を}\ AI\ \text{の形の因子へ同時適用}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "準備 2（境界の因子のクロネッカー積表示）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_{M}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y
&&(\because\ \text{準備 1 の}\ Y_m\ \text{の表示}\ (m \to M)\text{。}M-M = 0\ \text{なので}\ I\ \text{の因子は無い})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Z_1
&= \sigma_1^z
&&(\because \blkref{def_jordan_wigner_Z_matrices}\ (m = 1)) \\
&= \sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}
&&(\because \blkref{def_site_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\varepsilon = \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M}
\qquad (\because \blkref{global_spin_flip_kronecker_form})`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma_{M}^z\sigma_1^z
&= \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\boxtimes\sigma^z\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\right)
&&(\because \blkref{def_site_pauli_matrices}\ \text{を 2 箇所へ同時適用}) \\
&= (I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-2}\boxtimes(\sigma^zI)
&&(\because \blkref{kronecker_product_rule}\ (1)\text{。}M \geq 2\ \text{より第}\ 1\ \text{因子と第}\ M\ \text{因子は異なる}) \\
&= (I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を}\ AI\ \text{の形の因子へ同時適用}) \\
&= \sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "準備 3（内部の辺）。",
        math(String.raw`m \in \{1,\dots,M-1\}`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
i\,(Y_mZ_{m+1})
&= i\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)Z_{m+1}\right)
&&(\because \text{準備 1 の } Y_m \text{ の行}) \\
&= i\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)
   \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \text{準備 1 の } Z_{m+1} \text{ の行}) \\
&= i\left(\overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}\right)
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}\right)
&&(\because \blkref{pauli_matrix_products}\ \text{の}\ \sigma^x\sigma^x = I\ \text{を}\ m-1\ \text{箇所へ同時適用}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を}\ IA\ \text{の形の因子へ同時適用}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\,\sigma^z\bigr)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{pauli_y_times_pauli_x}) \\
&= i\left((-i)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to m)) \\
&= \bigl(i\cdot(-i)\bigr)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \mathbb{C}\ \text{で}\ i\cdot(-i)=1_{\mathbb{C}}\text{。}\blkref{definition_of_cc}\ \text{の積}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{scalar_multiple_by_one}) \\
&= \sigma_m^z\sigma_{m+1}^z
&&(\because \text{準備 1 の}\ \sigma_m^z\sigma_{m+1}^z\ \text{の鎖を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["準備 4（境界の辺）。"]),
      displayMath(
        String.raw`\begin{aligned}
-\bigl(i\,(Y_{M}Z_1)\bigr)
&= (-1_{\mathbb{C}})\bigl(i\,(Y_{M}Z_1)\bigr)
&&(\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \bigl((-1_{\mathbb{C}})\cdot i\bigr)(Y_{M}Z_1)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= (-i)\,(Y_{M}Z_1)
&&(\because \blkref{multiply_by_minus_one}) \\
&= (-i)\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y\right)Z_1\right)
&&(\because \text{準備 2 の } Y_M \text{ の行}) \\
&= (-i)\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\right)\right)
&&(\because \text{準備 2 の } Z_1 \text{ の鎖}) \\
&= (-i)\left((\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^yI)\right)
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= (-i)\left((\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を}\ AI\ \text{の形の因子へ同時適用}) \\
&= (-i)\left(\bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{pauli_x_times_pauli_z}) \\
&= (-i)\left((-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to 1)) \\
&= (-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to M)\ \text{を右辺から左辺へ}) \\
&= \bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to 1)\ \text{を右辺から左辺へ}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{pauli_x_times_pauli_z}\ \text{を 2 箇所へ右辺から左辺へ同時適用}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ同時適用}) \\
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M}\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \blkref{kronecker_product_rule}\ (1)\ \text{を右辺から左辺へ}) \\
&= \varepsilon\left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \text{準備 2 の}\ \varepsilon\ \text{の式を右辺から左辺へ}) \\
&= \varepsilon\left(\sigma_{M}^z\sigma_1^z\right)
&&(\because \text{準備 2 の}\ \sigma_M^z\sigma_1^z\ \text{の鎖を右辺から左辺へ}) \\
&= \varepsilon\,G
&&(\because \blkref{def_G_boundary_operator})
\end{aligned}`,
      ),
      paragraph(["主張の左辺から計算する。"]),
      displayMath(
        String.raw`\begin{aligned}
i\,H_1^{(-)}
&= i\left(\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) + Y_{M}Z_1\right)
&&(\because \blkref{def_H1_minus}) \\
&= i\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) + i\,(Y_{M}Z_1)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_sum}) \\
&= \sum_{m=1}^{M-1}\bigl(i\,(Y_mZ_{m+1})\bigr) + i\,(Y_{M}Z_1)
&&(\because \blkref{finite_sum_of_scalar_multiples}\ \text{を右辺から左辺へ}) \\
&= \sum_{m=1}^{M-1}\sigma_m^z\sigma_{m+1}^z + i\,(Y_{M}Z_1)
&&(\because \text{準備 3 を各項へ同時適用}) \\
&= D_0 + i\,(Y_{M}Z_1)
&&(\because \blkref{def_D0_open_chain_operator}) \\
&= D_0 + \Bigl(-\Bigl(-\bigl(i\,(Y_{M}Z_1)\bigr)\Bigr)\Bigr)
&&(\because \blkref{matrix_double_negation}\ \text{を右辺から左辺へ}) \\
&= D_0 + \bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備 4}) \\
&= D_0 - \varepsilon G
&&(\because \blkref{matrix_difference_is_sum_with_negation}\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の H1_plus_in_sigma_z_form と同じ筋で、境界の項の符号が違う H_1^{(−)} について足した。準備 1〜4 は (+) の側の証明をそのまま写した（準備 4 の −(i(Y_MZ_1)) = εG は H_1 の符号に依らない）。違うのは最後の鎖だけで、境界の項が +Y_MZ_1 なので、scalar_multiple_distributes_over_matrix_sum で i を配り、i(Y_MZ_1) = −(−(i(Y_MZ_1))) = −(εG)（matrix_double_negation と準備 4）として D_0 − εG に着く。数値検証: sagemath/check/H1_minus_in_sigma_z_form/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_V1_minus_square_root_property",
    kind: "claim",
    title: { tex: String.raw`\left(V_1^{(-)}\right)^{1/2} \text{ の平方根性}` },
    labels: ["V1_minus_square_root_property"],
    lean: ["Ising2D.V1_minus_square_root_property"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " と ",
        ref("def_V1_minus"),
        " の ",
        math(String.raw`V_1^{(-)}`),
        " について、",
      ]),
      displayMath(String.raw`\left(\left(V_1^{(-)}\right)^{1/2}\right)^2=V_1^{(-)}`),
      paragraph([
        "が成り立つ。ここで ",
        math(String.raw`A\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " に対して ",
        math(String.raw`A^2:=AA`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        " の略記）、",
        math(String.raw`c := \tfrac{i}{2}\kappa = \bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa \in \mathbb{C}`),
        "（",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}`),
        " は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`z\to i,\ w\to2_{\mathbb{C}}`),
        "）。",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " は ",
        ref("def_V1_minus_square_root"),
        " の読みに書いてある）、",
        math(String.raw`X := cH_1^{(-)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " とおく（",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\tfrac{i}{2}K_1H_1^{(-)}`),
        " の読み方）。",
        math(String.raw`X`),
        " は自分自身と可換である。",
      ]),
      displayMath(String.raw`XX=XX\qquad\left(\because\ \text{等号の反射律}\right)`),
      paragraph([
        math(String.raw`c`),
        " を二つ足すと ",
        math(String.raw`i\kappa`),
        " になる（以下の結合律・可換律・分配律・単位元は ",
        ref("complex_numbers_form_a_field"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " の体の公理、逆元は ",
        ref("multiplicative_group_of_cc"),
        " の逆元である）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c+c
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa+\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa 
&&\left(\because\ c\ \text{の定義を 2 箇所へ}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(\kappa+\kappa)
&&\left(\because\ \text{分配律}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 1_{\mathbb{C}}+\kappa 1_{\mathbb{C}}\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{は積の単位元。2 箇所へ}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa (1_{\mathbb{C}}+1_{\mathbb{C}})\bigr)
&&\left(\because\ \text{分配律}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 2_{\mathbb{C}}\bigr)
&&\left(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{（}2_{\mathbb{C}}\ \text{は}\ \blkref{def_V1_plus_square_root}\ \text{の}\ (2_{\mathbb{R}})_{\mathbb{C}}\text{）}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(2_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ \text{積の可換律}\right)\\
&=i\bigl(2_{\mathbb{C}}^{-1}\bigl(2_{\mathbb{C}}\kappa\bigr)\bigr)
&&\left(\because\ \text{積の結合律}\right)\\
&=i\bigl(\bigl(2_{\mathbb{C}}^{-1}2_{\mathbb{C}}\bigr)\kappa\bigr)
&&\left(\because\ \text{積の結合律}\right)\\
&=i\bigl(1_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ 2_{\mathbb{C}}^{-1}\ \text{は}\ 2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{の逆元。}\blkref{multiplicative_group_of_cc}\right)\\
&=i\kappa
&&\left(\because\ 1_{\mathbb{C}}\ \text{は積の単位元}\right).
\end{aligned}`,
      ),
      paragraph([
        "主張について。",
        math(String.raw`c_1 := c`),
        "、",
        math(String.raw`c_2 := c`),
        " とおく。",
        ref("def_V1_minus"),
        " の右辺の ",
        math(String.raw`iK_1H_1^{(-)}`),
        " は ",
        math(String.raw`(i\kappa)H_1^{(-)}`),
        " と読む。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(V_1^{(-)}\right)^{1/2}\right)^2
&=\left(V_1^{(-)}\right)^{1/2}\left(V_1^{(-)}\right)^{1/2}
&&\left(\because\ A^2:=AA\right)\\
&=\exp\!\left(X\right)\exp\!\left(X\right)
&&\left(\because\ \blkref{def_V1_minus_square_root}\ \text{と}\ X\ \text{の定義を 2 箇所へ}\right)\\
&=\exp\!\left(X+X\right)
&&\left(\because\ \blkref{theorem_exp_product}\ (n\to 2^{M_{\mathrm{col}}},\ K\to\mathbb{C},\ A,B\to X)\ \text{と準備の}\ XX=XX\right)\\
&=\exp\!\left(cH_1^{(-)}+cH_1^{(-)}\right)
&&\left(\because\ X\ \text{の定義を 2 箇所へ}\right)\\
&=\exp\!\left(\sum_{j=1}^{2}\left(c_jH_1^{(-)}\right)\right)
&&\left(\because\ c_1=c_2=c\ \text{と}\ \blkref{def_finite_sum_of_matrices}\ (r\to 1,\ X_j\to c_jH_1^{(-)})\ \text{の}\ r=1\ \text{と}\ r+1=2\ \text{の段}\right)\\
&=\exp\!\left(\left(\sum_{j=1}^{2}c_j\right)H_1^{(-)}\right)
&&\left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n\to 2^{M_{\mathrm{col}}},\ r\to 2,\ A\to H_1^{(-)})\right)\\
&=\exp\!\left((c+c)H_1^{(-)}\right)
&&\left(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m\to 1,\ z_j\to c_j)\ \text{の}\ m=1\ \text{と}\ m+1=2\ \text{の段と}\ c_1=c_2=c\right)\\
&=\exp\!\left((i\kappa)H_1^{(-)}\right)
&&\left(\because\ \text{準備の}\ c+c=i\kappa\right)\\
&=V_1^{(-)}
&&\left(\because\ \blkref{def_V1_minus}\right).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の V1_plus_square_root_property と同じ鎖を (V_1^{(−)})^{1/2} について足した。最後の行の根拠は、(+) の側の指数表示 V1_plus_exponential_representation に当たる def_V1_minus（指数表示そのものが定義）にした。2_ℂ ∈ ℂ^× の出所は def_V1_minus_square_root の読みに書いてあるのでそれを引き、2_ℂ := (2_ℝ)_ℂ の定めは def_V1_minus_square_root に無いので def_V1_plus_square_root を引いた。数値検証: sagemath/check/V1_minus_square_root_property/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_theorem_trace_of_epsilon_V_minus",
    kind: "theorem",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}`,
    },
    labels: ["trace_of_epsilon_V_minus"],
    lean: ["Ising2D.trace_of_epsilon_V_minus", "Ising2D.trace_epsilon_VMinusOfTransfer_eq_spin_sums", "Ising2D.spin_sums_difference_eq_closed_form", "Ising2D.trace_epsilon_VMinusOfTransfer", "Ising2D.epsilon_mul_V1minus_eq", "Ising2D.V1minus_eq_exp_openChainD0_mul_exp", "Ising2D.exp_neg_epsilon_mul_boundaryG", "Ising2D.smul_neg_epsilon_mul_boundaryG_pow_of_even", "Ising2D.smul_neg_epsilon_mul_boundaryG_pow_of_odd", "Ising2D.epsilon_mul_neg_epsilon_mul_boundaryG", "Ising2D.I_mul_smul_H1minus", "Ising2D.commute_openChainD0_neg_epsilon_mul_boundaryG", "Ising2D.openChainD0_mul_smul_neg_epsilon_mul_boundaryG", "Ising2D.smul_neg_epsilon_mul_boundaryG_mul_smul_openChainD0", "Ising2D.neg_epsilon_mul_boundaryG_mul_self", "Ising2D.pow_two_mul_of_mul_self_eq_one", "Ising2D.pow_two_mul_add_one_of_mul_self_eq_one", "Ising2D.epsilon_mul_smul_H1minus", "Ising2D.epsilon_mul_V1minus"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)} = \left(V_1^{(-)}\right)^{1/2}V_2\left(V_1^{(-)}\right)^{1/2}`),
        " について",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(-)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}}
- \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}`,
      ),
      paragraph([
        "が成り立つ。ここで左辺は ",
        math(String.raw`\mathbb{C}`),
        " の元、右辺は ",
        math(String.raw`\mathbb{R}`),
        " の元であり、等号は左辺が右辺の像 ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）に等しいことを表す。右辺の差は ",
        ref("def_real_difference"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp、",
        math(String.raw`\cosh, \sinh`),
        " は ",
        ref("def_cosh_sinh"),
        "、",
        math(String.raw`x^{n}`),
        " は ",
        ref("def_finite_product_of_real_numbers"),
        " の ",
        math(String.raw`\prod_{j=1}^{n}x`),
        " である。",
      ]),
      paragraph([
        "**この計算には、",
        math(String.raw`Y_m, Z_m`),
        " の Fourier 変換も波数も現れない。** 転送行列を配置の基底（",
        ref("def_config_basis_iso"),
        "）で見て、1 次元開鎖のスピン和（",
        ref("open_chain_partition_sum"),
        "、",
        ref("open_chain_endpoint_product_sum"),
        "）を実行するだけである。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。記号を置く。",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）、",
        math(String.raw`B := \left(V_1^{(-)}\right)^{1/2}`),
        "（",
        ref("def_V1_minus_square_root"),
        "）、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " とし、",
        ref("def_D0_open_chain_operator"),
        " の ",
        math(String.raw`D_0`),
        " と ",
        ref("def_G_boundary_operator"),
        " の ",
        math(String.raw`G`),
        " を用いる。",
        math(String.raw`\Xi := -(\varepsilon G) \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        ref("def_matrix_negation"),
        "）とおく。",
        math(String.raw`s \in \mathfrak{M}`),
        " に対し ",
        math(String.raw`-s \in \mathfrak{M}`),
        " を ",
        math(String.raw`(-s)(m) := -s(m)`),
        " で定める。",
        ref("row_configuration_numbering_bijective"),
        " より ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " は全単射なので、",
        math(String.raw`a : \mathfrak{M} \to \mathbb{C}`),
        " について ",
        math(String.raw`\sum_{s\in\mathfrak{M}} a(s) := \sum_{k=1}^{2^{M_{\mathrm{col}}}} a\bigl(\mathrm{ord}^{-1}(k)\bigr)`),
        "（",
        ref("def_finite_sum_of_complex_numbers"),
        "）と定め、",
        math(String.raw`a : \mathfrak{M} \to \mathbb{R}`),
        " についても同じ式で ",
        ref("def_finite_sum_of_real_numbers"),
        " の和を定める（",
        ref("open_chain_partition_sum"),
        "・",
        ref("open_chain_endpoint_product_sum"),
        " の左辺の和もこの和である）。",
        ref("def_V1_minus"),
        " の右辺の ",
        math(String.raw`iK_1H_1^{(-)}`),
        " は ",
        math(String.raw`(i\kappa)H_1^{(-)}`),
        " と読む。",
      ]),
      paragraph(["(P1) exp の中身の分解。"]),
      displayMath(
        String.raw`\begin{aligned}
(i\kappa)H_1^{(-)}
&= (\kappa i)H_1^{(-)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}) \\
&= \kappa\bigl(iH_1^{(-)}\bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa\bigl(D_0 - \varepsilon G\bigr)
&&(\because \blkref{H1_minus_in_sigma_z_form}) \\
&= \kappa D_0 - \kappa(\varepsilon G)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_difference}) \\
&= \kappa D_0 + \bigl(-\bigl(\kappa(\varepsilon G)\bigr)\bigr)
&&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \kappa D_0 + \kappa\bigl(-(\varepsilon G)\bigr)
&&(\because \blkref{scalar_multiple_of_negated_matrix}\ \text{を}\ a = \kappa,\ A = \varepsilon G \text{ に右辺から左辺へ}) \\
&= \kappa D_0 + \kappa \Xi
&&(\because \text{準備の}\ \Xi \text{ の定義})
\end{aligned}`,
      ),
      paragraph(["(P2) 二つの可換性。"]),
      displayMath(
        String.raw`\begin{aligned}
D_0(\varepsilon G)
&= (D_0\varepsilon)G
&&(\because \blkref{mat_mult_associative}) \\
&= (\varepsilon D_0)G
&&(\because \blkref{epsilon_D0_G_pairwise_commute}\ \text{の}\ \varepsilon D_0 = D_0\varepsilon) \\
&= \varepsilon(D_0G)
&&(\because \blkref{mat_mult_associative}) \\
&= \varepsilon(GD_0)
&&(\because \blkref{epsilon_D0_G_pairwise_commute}\ \text{の}\ D_0G = GD_0) \\
&= (\varepsilon G)D_0
&&(\because \blkref{mat_mult_associative}) \\[4pt]
D_0\Xi
&= D_0\bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備の}\ \Xi \text{ の定義}) \\
&= -\bigl(D_0(\varepsilon G)\bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\bigl((\varepsilon G)D_0\bigr)
&&(\because \text{直前の}\ D_0(\varepsilon G) = (\varepsilon G)D_0) \\
&= \bigl(-(\varepsilon G)\bigr)D_0
&&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= \Xi D_0
&&(\because \text{準備の}\ \Xi \text{ の定義})
\end{aligned}`,
      ),
      paragraph([
        "これに ",
        ref("commuting_with_scalar_multiple"),
        " を ",
        math(String.raw`(G, X, c) = (D_0, \Xi, \kappa)`),
        " で当てて ",
        math(String.raw`D_0(\kappa \Xi) = (\kappa \Xi)D_0`),
        "、さらに ",
        math(String.raw`(G, X, c) = (\kappa \Xi, D_0, \kappa)`),
        " で当てて ",
        math(String.raw`(\kappa \Xi)(\kappa D_0) = (\kappa D_0)(\kappa \Xi)`),
        " を得る。また ",
        ref("epsilon_D0_G_pairwise_commute"),
        " の ",
        math(String.raw`\varepsilon D_0 = D_0\varepsilon`),
        " に ",
        ref("commuting_with_scalar_multiple"),
        " を ",
        math(String.raw`(G, X, c) = (\varepsilon, D_0, \kappa)`),
        " で当てて ",
        math(String.raw`\varepsilon(\kappa D_0) = (\kappa D_0)\varepsilon`),
        " を得る。",
      ]),
      paragraph([
        "(P3) ",
        math(String.raw`\Xi`),
        " の冪。まず ",
        math(String.raw`\Xi\Xi = I`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Xi\Xi
&= \bigl(-(\varepsilon G)\bigr)\bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備の}\ \Xi \text{ の定義}) \\
&= -\Bigl((\varepsilon G)\bigl(-(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= -\Bigl(-\bigl((\varepsilon G)(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= (\varepsilon G)(\varepsilon G)
&&(\because \blkref{matrix_double_negation}) \\
&= (\varepsilon G)^2
&&(\because \blkref{epsilon_G_is_involution}\ \text{の}\ X^2 := XX) \\
&= I
&&(\because \blkref{epsilon_G_is_involution})
\end{aligned}`,
      ),
      paragraph([
        ref("def_exp"),
        " の冪 ",
        math(String.raw`A^0 := I`),
        "、",
        math(String.raw`A^{n+1} := A^nA`),
        " について、",
        math(String.raw`j \in \mathbb{Z}_{\geq 0}`),
        " に関する帰納法で ",
        math(String.raw`\Xi^{2j} = I`),
        " かつ ",
        math(String.raw`\Xi^{2j+1} = \Xi`),
        " を示す。",
        math(String.raw`j = 0`),
        " では ",
        math(String.raw`\Xi^{0} = I`),
        "（冪の定義）であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Xi^{2j+1}
&= \Xi^{2j}\Xi
&&(\because \text{冪の定義}) \\
&= I\Xi
&&(\because \text{帰納法の仮定}\ \Xi^{2j} = I) \\
&= \Xi
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\[4pt]
\Xi^{2j+2}
&= \Xi^{2j+1}\Xi
&&(\because \text{冪の定義}) \\
&= \Xi\Xi
&&(\because \text{直前の}\ \Xi^{2j+1} = \Xi) \\
&= I
&&(\because \text{上の}\ \Xi\Xi = I \text{ の鎖})
\end{aligned}`,
      ),
      paragraph([
        "(P4) スカラー倍の冪。",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " に関する帰納法で ",
        math(String.raw`(\kappa \Xi)^{n} = \kappa^{n}\Xi^{n}`),
        "（",
        math(String.raw`\kappa^n`),
        " は ",
        ref("def_power_of_complex_number"),
        "）を示す。",
        math(String.raw`n = 0`),
        " では両辺とも ",
        math(String.raw`I`),
        " である（",
        math(String.raw`\kappa^0 = 1_{\mathbb{C}}`),
        "、",
        ref("scalar_multiple_by_one"),
        "）。帰納の段は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa \Xi)^{n+1}
&= (\kappa \Xi)^{n}(\kappa \Xi)
&&(\because \text{冪の定義}) \\
&= \bigl(\kappa^{n}\Xi^{n}\bigr)(\kappa \Xi)
&&(\because \text{帰納法の仮定}) \\
&= \kappa^{n}\bigl(\Xi^{n}(\kappa \Xi)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \kappa^{n}\bigl(\kappa(\Xi^{n}\Xi)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\kappa^{n}\kappa)(\Xi^{n}\Xi)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa^{n+1}\Xi^{n+1}
&&(\because \blkref{def_power_of_complex_number}\ \text{と冪の定義})
\end{aligned}`,
      ),
      paragraph([
        "(P5) 基底ベクトルの成分。",
        math(String.raw`s, s' \in \mathfrak{M}`),
        " について、",
        math(String.raw`\delta_{s=s'} \in \{0_{\mathbb{C}},1_{\mathbb{C}}\}`),
        " を ",
        math(String.raw`s = s'`),
        " のとき ",
        math(String.raw`1_{\mathbb{C}}`),
        "、そうでないとき ",
        math(String.raw`0_{\mathbb{C}}`),
        " とすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&= \bigl(f_{\iota(s)}\bigr)_{\nu(\iota(s'))}
&&(\because \blkref{config_numbering_equals_kronecker_numbering}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}}\bigl(e_{\iota(s)_m}\bigr)_{\iota(s')_m}
&&(\because \blkref{def_end_iso}\ \text{の}\ f_I \text{ と } \blkref{def_kronecker}\ \text{(1) の成分の式}) \\
&= \delta_{s=s'}
&&(\because \text{下の場合分け})
\end{aligned}`,
      ),
      paragraph([
        "最後の行の場合分け: ",
        math(String.raw`s = s'`),
        " なら全ての因子が ",
        math(String.raw`(e_i)_i = 1_{\mathbb{C}}`),
        "（",
        math(String.raw`e_1 = (1,0),\ e_2 = (0,1)`),
        "）なので、積は ",
        ref("finite_product_of_complex_ones"),
        " より ",
        math(String.raw`1_{\mathbb{C}}`),
        "。",
        math(String.raw`s \neq s'`),
        " なら ",
        ref("def_config_basis_iso"),
        " の ",
        math(String.raw`\iota`),
        " は単射（",
        math(String.raw`i_m`),
        " から ",
        math(String.raw`s(m)`),
        " が読み戻せる）なので、ある ",
        math(String.raw`m`),
        " で ",
        math(String.raw`\iota(s)_m \neq \iota(s')_m`),
        " となり、その因子は ",
        math(String.raw`0_{\mathbb{C}}`),
        "。積は ",
        ref("finite_product_with_zero_factor_is_zero"),
        " より ",
        math(String.raw`0_{\mathbb{C}}`),
        "。",
      ]),
      paragraph([
        "列の読み取り: ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について、",
        ref("row_configuration_numbering_bijective"),
        " より ",
        math(String.raw`l \neq \mathrm{ord}(s)`),
        " の番号は ",
        math(String.raw`t \neq s`),
        " なる ",
        math(String.raw`l = \mathrm{ord}(t)`),
        " と書けるので、上の式から ",
        math(String.raw`(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        "、",
        ref("complex_times_zero_is_zero"),
        " より ",
        math(String.raw`X_{\mathrm{ord}(s'),l}(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        " である。ゆえに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Xf_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&= \sum_{l=1}^{2^{M_{\mathrm{col}}}} X_{\mathrm{ord}(s'),l}\bigl(f_{\iota(s)}\bigr)_{l}
&&(\because \blkref{mat_mult}) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s)}
&&(\because \blkref{finite_sum_with_single_nonzero_term}) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}\,1_{\mathbb{C}}
&&(\because \text{(P5) の}\ s' = s) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`,
      ),
      paragraph([
        "(P6) ",
        math(String.raw`\varepsilon`),
        " と ",
        math(String.raw`V_1^{(-)}`),
        " の可換性。",
        ref("epsilon_commutes_with_H1_minus"),
        " の ",
        math(String.raw`\varepsilon H_1^{(-)} = H_1^{(-)}\varepsilon`),
        " に ",
        ref("commuting_with_scalar_multiple"),
        " を ",
        math(String.raw`(G, X, c) = (\varepsilon, H_1^{(-)}, i\kappa)`),
        " で当てて ",
        math(String.raw`\varepsilon\bigl((i\kappa)H_1^{(-)}\bigr) = \bigl((i\kappa)H_1^{(-)}\bigr)\varepsilon`),
        " を得る。よって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(-)}
&= \varepsilon\exp\!\left((i\kappa)H_1^{(-)}\right)
&&(\because \blkref{def_V1_minus}) \\
&= \exp\!\left((i\kappa)H_1^{(-)}\right)\varepsilon
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{を}\ A = \varepsilon,\ B = (i\kappa)H_1^{(-)} \text{ に}) \\
&= V_1^{(-)}\varepsilon
&&(\because \blkref{def_V1_minus})
\end{aligned}`,
      ),
      paragraph([
        "Step 1（",
        math(String.raw`\varepsilon`),
        " を ",
        math(String.raw`V_1^{(-)}V_2`),
        " の前へ移す）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\varepsilon\,B\,V_2\,B\right)
&&(\because \blkref{def_V_minus}) \\
&= \mathrm{tr}\!\left(B\,\varepsilon\,V_2\,B\right)
&&(\because \blkref{epsilon_commutes_with_V1_minus_square_root}\ \text{の}\ \varepsilon B = B\varepsilon) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,B\,B\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) を}\ A = B,\ B' = \varepsilon V_2B \text{ に}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,V_1^{(-)}\right)
&&\left(\because \blkref{V1_minus_square_root_property}\ \text{の}\ BB = V_1^{(-)}\right) \\
&= \mathrm{tr}\!\left(V_1^{(-)}\,\varepsilon\,V_2\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) を}\ A = \varepsilon V_2,\ B' = V_1^{(-)} \text{ に}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_1^{(-)}\,V_2\right)
&&(\because \text{(P6) の}\ V_1^{(-)}\varepsilon=\varepsilon V_1^{(-)})
\end{aligned}`,
      ),
      paragraph([
        "（積の括弧は ",
        ref("mat_mult_associative"),
        " により省いている。）",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\varepsilon V_1^{(-)}`),
        " を対角行列と ",
        math(String.raw`\varepsilon`),
        "・",
        math(String.raw`G`),
        " で書く）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V_1^{(-)}
&= \exp\!\left((i\kappa)H_1^{(-)}\right)
&&(\because \blkref{def_V1_minus}) \\
&= \exp\!\left(\kappa D_0 + \kappa \Xi\right)
&&(\because \text{(P1)}) \\
&= \exp\!\left(\kappa D_0\right)\exp\!\left(\kappa \Xi\right)
&&(\because \blkref{theorem_exp_product}\ \text{を}\ A = \kappa D_0,\ B = \kappa \Xi \text{ に。可換性は (P2)})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`T_n := (\kappa \Xi)^{n}`),
        "（",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        "）は、(P4)・(P3) より ",
        math(String.raw`n`),
        " が偶数のとき ",
        math(String.raw`\kappa^{n}I`),
        "、奇数のとき ",
        math(String.raw`\kappa^{n}\Xi = (1_{\mathbb{C}}\kappa^{n})\Xi`),
        "（",
        ref("complex_numbers_form_a_field"),
        " の積の単位元）である。ゆえに ",
        ref("exponential_series_of_even_odd_power_terms"),
        " の仮定を ",
        math(String.raw`d = 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`x = K_1`),
        "、",
        math(String.raw`A = I`),
        "、",
        math(String.raw`B = \Xi`),
        "、",
        math(String.raw`c = 1_{\mathbb{C}}`),
        " で満たし、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(\kappa \Xi\right)
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(\kappa \Xi)^{n}
&&(\because \blkref{def_exp}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + \bigl(1_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}\bigr)\Xi
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + (\sinh K_1)_{\mathbb{C}}\,\Xi
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`,
      ),
      paragraph([
        "である。また ",
        math(String.raw`\varepsilon \Xi = -G`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon \Xi
&= \varepsilon\bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備の}\ \Xi \text{ の定義}) \\
&= -\bigl(\varepsilon(\varepsilon G)\bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\bigl((\varepsilon\varepsilon)G\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= -(IG)
&&(\because \blkref{epsilon_square_and_eigenvalues}\ \text{の}\ \varepsilon^2 = I) \\
&= -G
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph(["したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(-)}
&= \varepsilon\Bigl(\exp(\kappa D_0)\exp(\kappa \Xi)\Bigr)
&&(\because \text{この Step の最初の鎖}) \\
&= \bigl(\varepsilon\exp(\kappa D_0)\bigr)\exp(\kappa \Xi)
&&(\because \blkref{mat_mult_associative}) \\
&= \bigl(\exp(\kappa D_0)\varepsilon\bigr)\exp(\kappa \Xi)
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{を}\ A = \varepsilon,\ B = \kappa D_0 \text{ に。可換性は (P2)}) \\
&= \exp(\kappa D_0)\bigl(\varepsilon\exp(\kappa \Xi)\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I + (\sinh K_1)_{\mathbb{C}}\,\Xi\bigr)\Bigr)
&&(\because \text{直前の}\ \exp(\kappa \Xi) \text{ の鎖}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I\bigr) + \varepsilon\bigl((\sinh K_1)_{\mathbb{C}}\,\Xi\bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon I) + (\sinh K_1)_{\mathbb{C}}(\varepsilon \Xi)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(\varepsilon \Xi)\Bigr)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(-G)\Bigr)
&&(\because \text{上の}\ \varepsilon \Xi = -G \text{ の鎖}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-\bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (-1_{\mathbb{C}})\bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)\Bigr)
&&(\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl((-1_{\mathbb{C}})(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)
&&(\because \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "Step 3（成分の読み取り）。",
        math(String.raw`s, s' \in \mathfrak{M}`),
        " とする。",
      ]),
      paragraph([
        "(a) ",
        math(String.raw`D_0`),
        " と ",
        math(String.raw`G`),
        " の成分は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(D_0)_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(D_0f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5) の列の読み取り}) \\
&= \Bigl(\bigl(E(s)\bigr)_{\mathbb{C}}f_{\iota(s)}\Bigr)_{\mathrm{ord}(s')}
&&(\because \blkref{D0_G_diagonal_action}\ \text{と}\ \blkref{def_open_chain_spin_energy}) \\
&= \bigl(E(s)\bigr)_{\mathbb{C}}\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \bigl(E(s)\bigr)_{\mathbb{C}}\,\delta_{s=s'}
&&(\because \text{(P5)})
\end{aligned}`,
      ),
      paragraph([
        "であり、同じ 4 行で ",
        math(String.raw`G_{\mathrm{ord}(s'),\mathrm{ord}(s)} = \bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}\,\delta_{s=s'}`),
        "（",
        ref("D0_G_diagonal_action"),
        " の ",
        math(String.raw`G`),
        " の式）である。",
        ref("row_configuration_numbering_bijective"),
        " より全ての番号は ",
        math(String.raw`\mathrm{ord}(s)`),
        " の形なので、",
        math(String.raw`D_0`),
        " も ",
        math(String.raw`G`),
        " も対角行列（",
        ref("def_diagonal_matrix"),
        "）であり、",
        math(String.raw`\kappa D_0`),
        " も対角行列で（",
        ref("def_matrix_scalar_multiple"),
        "・",
        ref("complex_times_zero_is_zero"),
        "）、その対角成分は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa D_0)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \kappa\,\bigl(E(s)\bigr)_{\mathbb{C}}
&&(\because \blkref{def_matrix_scalar_multiple}\ \text{と (a)}) \\
&= \bigl(K_1E(s)\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        "である。ゆえに ",
        ref("exp_of_diagonal_matrix"),
        " より ",
        math(String.raw`\exp(\kappa D_0)`),
        " は対角行列で、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \exp\!\Bigl(\bigl(K_1E(s)\bigr)_{\mathbb{C}}\Bigr)
&&(\because \blkref{exp_of_diagonal_matrix}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{complex_exp_of_real_argument})
\end{aligned}`,
      ),
      paragraph([
        "(b) ",
        math(String.raw`\varepsilon f_{\iota(s)} = f_{\iota(-s)}`),
        "。理由：",
        ref("def_end_iso"),
        " の基底は ",
        math(String.raw`f_I = e_{i_1}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}`),
        " で、",
        ref("kronecker_product_rule"),
        " より ",
        math(String.raw`\sigma_m^x`),
        " は第 ",
        math(String.raw`m`),
        " 因子にだけ ",
        math(String.raw`\sigma^x`),
        " を作用させる。",
        math(String.raw`\sigma^xe_1 = e_2`),
        "、",
        math(String.raw`\sigma^xe_2 = e_1`),
        " なので ",
        math(String.raw`\sigma_m^xf_I`),
        " は第 ",
        math(String.raw`m`),
        " 成分だけを入れ替える。",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        "（",
        ref("def_global_spin_flip_matrix"),
        "）はすべての成分を入れ替えるので、",
        ref("def_config_basis_iso"),
        " の ",
        math(String.raw`\iota`),
        "（",
        math(String.raw`+1\mapsto1`),
        "、",
        math(String.raw`-1\mapsto2`),
        "）のもとで ",
        math(String.raw`\varepsilon f_{\iota(s)} = f_{\iota(-s)}`),
        " である。これと (P5) より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(\varepsilon f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5) の列の読み取り}) \\
&= \bigl(f_{\iota(-s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(b)}) \\
&= \delta_{-s=s'}
&&(\because \text{(P5)})
\end{aligned}`,
      ),
      paragraph([
        "(c) ",
        ref("def_transfer_matrix"),
        " より ",
        math(String.raw`(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s')} = \Bigl(\exp\!\Bigl(K_2\sum_{m=1}^{M_{\mathrm{col}}}s(m)s'(m)\Bigr)\Bigr)_{\mathbb{C}}`),
        "（右辺の内側は ",
        ref("def_scalar_exp"),
        " の実数の exp）。",
        math(String.raw`s(m)s(m) = 1`),
        "、",
        math(String.raw`(-s(m))s(m) = -1`),
        " を ",
        math(String.raw`m = 1,\dots,M_{\mathrm{col}}`),
        " について足すと ",
        math(String.raw`(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)} = \bigl(\exp(K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}`),
        "、",
        math(String.raw`(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)} = \bigl(\exp(-K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "Step 4（対角成分）。",
        math(String.raw`s \in \mathfrak{M}`),
        " とする。",
        ref("mat_mult"),
        " の和 ",
        math(String.raw`\sum_{k=1}^{2^{M_{\mathrm{col}}}}`),
        " で、(a) の対角性・(b) の ",
        math(String.raw`\varepsilon_{\mathrm{ord}(s),k}`),
        " が ",
        math(String.raw`k \neq \mathrm{ord}(-s)`),
        " で ",
        math(String.raw`0_{\mathbb{C}}`),
        " であることから、",
        math(String.raw`0_{\mathbb{C}}`),
        " を掛けた項は ",
        ref("complex_zero_times_is_zero"),
        " で ",
        math(String.raw`0_{\mathbb{C}}`),
        " になり、",
        ref("finite_sum_with_single_nonzero_term"),
        " により一つの項だけが残る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(\varepsilon V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{mat_mult}\ \text{と (a) の}\ \exp(\kappa D_0) \text{ の対角性、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(\varepsilon_{\mathrm{ord}(s),\mathrm{ord}(-s)}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{と (b)、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(1_{\mathbb{C}}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \text{(b) の}\ \delta_{-(-s)=s} = 1_{\mathbb{C}}\ \text{（準備の}\ -s\ \text{の定義により}\ (-(-s))(m) = -(-s(m)) = s(m)\text{）}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\,(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}
&&(\because \text{(a)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\,\bigl(\exp(-K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}
&&(\because \text{(c)}) \\
&= \Bigl(\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{の積の可換律})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)(GV_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(GV_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{mat_mult}\ \text{と (a) の}\ \exp(\kappa D_0) \text{ の対角性、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(G_{\mathrm{ord}(s),\mathrm{ord}(s)}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{と (a) の}\ G \text{ の対角性、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\Bigr)
&&(\because \text{(a)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}\Bigr)
&&(\because \text{(c)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(s(M_{\mathrm{col}})s(1)\exp(K_2M_{\mathrm{col}})\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\,s(M_{\mathrm{col}})s(1)\exp(K_2M_{\mathrm{col}})\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \mathbb{R}\ \text{の積の可換律・結合律})
\end{aligned}`,
      ),
      paragraph([
        "Step 5（トレースの計算）。",
        math(String.raw`S_{\cosh} := \sum_{s\in\mathfrak{M}}\exp\bigl(K_1E(s)\bigr) \in \mathbb{R}`),
        "、",
        math(String.raw`S_{\sinh} := \sum_{s\in\mathfrak{M}}s(M_{\mathrm{col}})s(1)\exp\bigl(K_1E(s)\bigr) \in \mathbb{R}`),
        " とおく。",
        ref("def_trace"),
        " と準備の和の定め方より ",
        math(String.raw`\mathrm{tr}(X) = \sum_{s\in\mathfrak{M}}X_{\mathrm{ord}(s),\mathrm{ord}(s)}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\exp(\kappa D_0)(\varepsilon V_2)\right)
&= \sum_{s\in\mathfrak{M}}\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{def_trace}\ \text{と準備の和の定め方}) \\
&= \sum_{s\in\mathfrak{M}}\Bigl(\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{Step 4}) \\
&= \Bigl(\sum_{s\in\mathfrak{M}}\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_scalar_multiples}) \\[4pt]
\mathrm{tr}\!\left(\exp(\kappa D_0)(GV_2)\right)
&= \sum_{s\in\mathfrak{M}}\bigl(\exp(\kappa D_0)(GV_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{def_trace}\ \text{と準備の和の定め方}) \\
&= \sum_{s\in\mathfrak{M}}\Bigl(\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{Step 4}) \\
&= \Bigl(\sum_{s\in\mathfrak{M}}\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_scalar_multiples})
\end{aligned}`,
      ),
      paragraph(["これらを使って"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\varepsilon V_1^{(-)}V_2\right)
&&(\because \text{Step 1}) \\
&= \mathrm{tr}\!\Bigl(\Bigl(\exp(\kappa D_0)\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\bigr)\Bigr)V_2\Bigr)
&&(\because \text{Step 2}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl(\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\bigr)V_2\Bigr)\Bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl(\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon\bigr)V_2 + \Bigl(\bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)V_2\Bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon V_2) + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)(GV_2)\Bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon V_2)\bigr) + \exp(\kappa D_0)\Bigl(\bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)(GV_2)\Bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \mathrm{tr}\!\Bigl((\cosh K_1)_{\mathbb{C}}\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr) + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)\bigl(\exp(\kappa D_0)(GV_2)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\cosh K_1)_{\mathbb{C}}\,\mathrm{tr}\!\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr) + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)\,\mathrm{tr}\!\bigl(\exp(\kappa D_0)(GV_2)\bigr)
&&(\because \blkref{trace_basic_properties}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}} + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)\bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}
&&(\because \text{直前の二つの鎖}) \\
&= (\cosh K_1)_{\mathbb{C}}\bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}} + \Bigl(-\Bigl((\sinh K_1)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}\Bigr)\Bigr)
&&(\because \blkref{negation_times_complex_is_negation_of_product_in_cc}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} + \Bigl(-\bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}\Bigr)
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} - \bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{def_complex_difference}\ \text{を右辺から左辺へ}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) - \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_difference})
\end{aligned}`,
      ),
      paragraph([
        "であり、括弧の中の実数は、",
        math(String.raw`x^{n} := \prod_{j=1}^{n}x`),
        "（",
        ref("def_finite_product_of_real_numbers"),
        "。",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        "）と ",
        math(String.raw`\sum_{j=1}^{M_{\mathrm{col}}}(\mp K_2) = \mp K_2M_{\mathrm{col}}`),
        " を使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) - \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}) \\
&= \cosh K_1\,\Bigl(\exp(-K_2M_{\mathrm{col}})\cdot 2\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
 - \sinh K_1\,\Bigl(\exp(K_2M_{\mathrm{col}})\cdot 2\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
&&(\because \blkref{open_chain_partition_sum}\ \text{と}\ \blkref{open_chain_endpoint_product_sum}\ \text{を}\ K = K_1 \text{ に}) \\
&= \exp(-K_2M_{\mathrm{col}})\Bigl(\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\left(2\cosh K_1\right)\Bigr)
 - \exp(K_2M_{\mathrm{col}})\Bigl(\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\left(2\sinh K_1\right)\Bigr)
&&(\because \mathbb{R}\ \text{の積の可換律・結合律}) \\
&= \exp(-K_2M_{\mathrm{col}})\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \exp(K_2M_{\mathrm{col}})\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{def_finite_product_of_real_numbers}\ \text{の帰納的定義}) \\
&= \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}K_2\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{の有限和: 同じ実数}\ \mp K_2 \text{ を}\ M_{\mathrm{col}} \text{ 個足すと}\ \mp K_2M_{\mathrm{col}}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{real_exp_of_finite_sum}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\cosh K_1\Bigr)
 - \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\sinh K_1\Bigr)
&&(\because \text{冪の定義}\ x^{n} := \textstyle\prod_{j=1}^{n}x) \\
&= \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(-K_2)\cdot 2\cosh K_1\bigr)
 - \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(K_2)\cdot 2\sinh K_1\bigr)
&&(\because \blkref{finite_product_of_real_products}) \\
&= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{の積の可換律・結合律と冪の定義})
\end{aligned}`,
      ),
      paragraph([
        "に等しい。ゆえに主張の等号が成り立つ。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の trace_of_epsilon_V_plus と同じ 1 次元開鎖のスピン和で、(−) の側の tr(εV^{(−)}) を足した。違う段は、iH_1^{(−)} = D_0 − εG（H1_minus_in_sigma_z_form）から exp の中身を κD_0 + κΞ（Ξ := −(εG)、Ξ^2 = I）に分けたことと、εΞ = −G から sinh の項の符号が反転して右辺が差になることだけである。ε と V_1^{(−)} の可換性は証明の準備 (P6) で epsilon_commutes_with_H1_minus から導いた。(+) の側の正値の段（Step 6）は、右辺が差なので落とした（正値は主張しない）。",
        "数値検証: sagemath/check/trace_of_epsilon_V_minus/。",
      ],
    },
  },
]);
