import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * 部「固有値問題」の章「ε の固有値 −1 の側の選択則」。章の中の依存順に並べる。
 * tr(εV^{(−)}) を、(+) の側の trace_of_epsilon_V_plus と同じ 1 次元開鎖のスピン和で求める。
 * それを固有値の側から計算した tr(εV^{(−)}) と突き合わせ、同時固有空間 im Q̂_ϵ が F^{(−)} に入る条件を決める。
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
  {
    id: "minus_sector_selection_rule_remark_selection_rule_overview",
    kind: "remark",
    title: { tex: String.raw`\hat{Q}_\epsilon \text{ の像がどちらのセクターに入るかを決める道筋}` },
    labels: [],
    statement: [
      paragraph([
        ref("eigenvalues_of_V_minus"),
        " で ",
        math(String.raw`V^{(-)}`),
        " の固有値 ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " と同時固有空間 ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " が出そろった。転送行列の (−) の側で使うのは ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入る固有ベクトルだけなので、どの ",
        math(String.raw`\epsilon`),
        " の ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " が ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るかを決める。手順は (+) の側（",
        ref("epsilon_eigenvalue_on_check_Q"),
        "、",
        ref("trace_of_epsilon_V_plus_via_check_eigenvalues"),
        "、",
        ref("max_eigenvector_in_even_sector"),
        "）と同じで、",
        math(String.raw`\varepsilon`),
        " が ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " に符号 ",
        math(String.raw`\hat\eta_\epsilon`),
        " で作用することを示し、",
        math(String.raw`\mathrm{tr}(\varepsilon V^{(-)})`),
        " を固有値の側から計算した値と、",
        ref("trace_of_epsilon_V_minus"),
        " で配置の基底から直接計算した値を比べて、全体の符号 ",
        math(String.raw`\hat\eta_{(1,\dots,1)}`),
        " を決める。",
      ]),
      paragraph([
        "(+) の側と違うのは、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        "（",
        ref("def_hat_epsilon"),
        "）が正にも負にも零にもなることである。固有値の側のトレースは因子 ",
        math(String.raw`2\sinh(e(0)/2)`),
        " を持ち、直接計算した側も同じ因子を持つ。",
        math(String.raw`e(0) \neq 0`),
        " ならこの因子で割って ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1`),
        " が決まる（",
        ref("selection_rule_of_V_minus_off_critical_point"),
        "）。臨界点 ",
        math(String.raw`e(0) = 0`),
        " では両辺とも ",
        math(String.raw`0`),
        " でトレースからは符号が決まらないが、零モードの成分だけが違う二つの ",
        math(String.raw`\epsilon`),
        " が同じ固有値を持ち、そのちょうど一方が ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入る（",
        ref("selection_rule_of_V_minus_at_critical_point"),
        "）。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (−) の側で同時固有空間 im Q̂_ϵ が F^{(−)} に入る条件を決める一連のブロックの道筋として置いた。数値検証は個々のブロックに付ける。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_epsilon_anticommutes_with_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ は } \hat{Z}, \hat{Y}, \hat\psi \text{ と反可換}` },
    labels: ["epsilon_anticommutes_with_hat_Z_Y"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とする。",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " について次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \varepsilon\,Z_j = -Z_j\,\varepsilon,
\qquad \varepsilon\,Y_j = -Y_j\,\varepsilon
\qquad (j \in \{1,\dots,M_{\mathrm{col}}\})`),
        ],
        [
          math(String.raw`\text{(2)}\quad \varepsilon\,\hat{Z}_\mu = -\hat{Z}_\mu\,\varepsilon,
\qquad \varepsilon\,\hat{Y}_\mu = -\hat{Y}_\mu\,\varepsilon`),
        ],
        [
          math(String.raw`\text{(3)}\quad \varepsilon\,\hat\psi_\mu^\dagger = -\hat\psi_\mu^\dagger\,\varepsilon,
\qquad \varepsilon\,\hat\psi_\mu = -\hat\psi_\mu\,\varepsilon`),
        ],
        [
          math(String.raw`\text{(4)}\quad \varepsilon\,\hat{n}_\mu = \hat{n}_\mu\,\varepsilon,
\qquad \varepsilon\,\hat{Q}_\epsilon = \hat{Q}_\epsilon\,\varepsilon
\qquad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`),
        ],
      ]),
      paragraph([
        "（",
        math(String.raw`\hat{n}_\mu`),
        " は ",
        ref("def_hat_number_operator"),
        "、",
        math(String.raw`\hat{Q}_\epsilon`),
        " は ",
        ref("hat_joint_eigenspace_decomposition"),
        "。）",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("epsilon_anticommutes_with_jordan_wigner_Z"),
        " と ",
        ref("epsilon_anticommutes_with_jordan_wigner_Y"),
        " を ",
        math(String.raw`m \to j`),
        " で引いたものである（",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2} \subset \mathbb{Z}_{\geq 1}`),
        "。主張 (1)(2)(3) の右辺の ",
        math(String.raw`-Z_j\,\varepsilon`),
        " などは ",
        math(String.raw`-\bigl(Z_j\,\varepsilon\bigr)`),
        " の意味である）。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`(\hat{W}_\mu, W)`),
        " を ",
        math(String.raw`(\hat{Z}_\mu, Z)`),
        " と ",
        math(String.raw`(\hat{Y}_\mu, Y)`),
        " のどちらかとし、",
        math(String.raw`\hat{Z}_\mu`),
        " の場合は ",
        ref("def_integer_momentum_hatZ"),
        "、",
        math(String.raw`\hat{Y}_\mu`),
        " の場合は ",
        ref("def_integer_momentum_hatY"),
        " を「",
        math(String.raw`\hat{W}_\mu`),
        " の定義」と呼ぶ。",
        math(String.raw`j \in \{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " について ",
        math(String.raw`c_j := \exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C}) \in \mathbb{C}`),
        " と書く（",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        "、",
        math(String.raw`j_{\mathbb Z}`),
        "、",
        math(String.raw`j_{\mathbb R}`),
        " は ",
        math(String.raw`\hat{W}_\mu`),
        " の定義の記号）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{W}_\mu
&= \varepsilon\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)
&&\bigl(\because\ \hat{W}_\mu\text{ の定義}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\varepsilon\bigl(c_j W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (C \to \varepsilon)\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\bigl(\varepsilon\,W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\Bigl(-\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \text{(1) を }j \to j_{\mathbb Z}\text{ で各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(c_j\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を各項へ同時適用}\bigr)\\
&= -\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_negated_matrices}\bigr)\\
&= -\Biggl(\biggl(\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)\biggr)\varepsilon\Biggr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (C \to \varepsilon)\bigr)\\
&= -\bigl(\hat{W}_\mu\,\varepsilon\bigr)
&&\bigl(\because\ \hat{W}_\mu\text{ の定義}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(3) ",
        ref("def_hat_P"),
        " の ",
        math(String.raw`\hat{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        " の成分を ",
        math(String.raw`(\hat{P}_\mu)_{kl} \in \mathbb{C}`),
        " と書くと、",
        ref("def_hat_fermi"),
        " の行ベクトルと ",
        math(String.raw`2\times 2`),
        " 行列の積の展開から ",
        math(String.raw`\hat\psi_\mu^\dagger = (\hat{P}_\mu)_{11}\hat{Z}_\mu + (\hat{P}_\mu)_{21}\hat{Y}_\mu`),
        "、",
        math(String.raw`\hat\psi_\mu = (\hat{P}_\mu)_{12}\hat{Z}_\mu + (\hat{P}_\mu)_{22}\hat{Y}_\mu`),
        " である。",
        math(String.raw`(\Psi, p, q)`),
        " をその二つの組 ",
        math(String.raw`\bigl(\hat\psi_\mu^\dagger,\ (\hat{P}_\mu)_{11},\ (\hat{P}_\mu)_{21}\bigr)`),
        " と ",
        math(String.raw`\bigl(\hat\psi_\mu,\ (\hat{P}_\mu)_{12},\ (\hat{P}_\mu)_{22}\bigr)`),
        " のどちらかとする（",
        math(String.raw`p, q \in \mathbb{C}`),
        "、",
        math(String.raw`\Psi = p\hat{Z}_\mu + q\hat{Y}_\mu`),
        "。零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " も同じ形で、場合に分けない）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\Psi
&= \varepsilon\bigl(p\hat{Z}_\mu + q\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)\\
&= \varepsilon\bigl(p\hat{Z}_\mu\bigr) + \varepsilon\bigl(q\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= p\bigl(\varepsilon\,\hat{Z}_\mu\bigr) + q\bigl(\varepsilon\,\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を 2 項へ同時適用}\bigr)\\
&= p\Bigl(-\bigl(\hat{Z}_\mu\,\varepsilon\bigr)\Bigr) + q\Bigl(-\bigl(\hat{Y}_\mu\,\varepsilon\bigr)\Bigr)
&&\bigl(\because\ \text{(2) を 2 項へ同時適用}\bigr)\\
&= \Bigl(-\Bigl(p\bigl(\hat{Z}_\mu\,\varepsilon\bigr)\Bigr)\Bigr) + \Bigl(-\Bigl(q\bigl(\hat{Y}_\mu\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{を 2 項へ同時適用}\bigr)\\
&= \Bigl(-\Bigl(\bigl(p\hat{Z}_\mu\bigr)\varepsilon\Bigr)\Bigr) + \Bigl(-\Bigl(\bigl(q\hat{Y}_\mu\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を 2 項へ同時適用}\bigr)\\
&= -\Bigl(\bigl(p\hat{Z}_\mu\bigr)\varepsilon + \bigl(q\hat{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{negation_distributes_over_matrix_sum}\ \text{を右辺から左辺へ}\bigr)\\
&= -\Bigl(\bigl(p\hat{Z}_\mu + q\hat{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= -\bigl(\Psi\,\varepsilon\bigr)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(4) ",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}`),
        " なので、(3) は ",
        math(String.raw`\varepsilon\,\hat\psi_\mu^\dagger = -\bigl(\hat\psi_\mu^\dagger\,\varepsilon\bigr)`),
        " と ",
        math(String.raw`\varepsilon\,\hat\psi_{\bar\mu} = -\bigl(\hat\psi_{\bar\mu}\,\varepsilon\bigr)`),
        " を与える。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{n}_\mu
&= \varepsilon\bigl(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\bigr)
&&\bigl(\because\ \blkref{def_hat_number_operator}\bigr)\\
&= \bigl(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\bigr)\varepsilon
&&\bigl(\because\ \blkref{product_of_anticommuting_matrices_commutes}\ (G \to \varepsilon,\ X \to \hat\psi_\mu^\dagger,\ Y \to \hat\psi_{\bar\mu})\text{。仮定は上の (3) の 2 式}\bigr)\\
&= \hat{n}_\mu\,\varepsilon
&&\bigl(\because\ \blkref{def_hat_number_operator}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について ",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        " の定義の因子を ",
        math(String.raw`A_\nu := \epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)`),
        " と書く（",
        math(String.raw`\epsilon_\nu`),
        "・",
        math(String.raw`1-\epsilon_\nu`),
        " はその定義のスカラー）。まず ",
        math(String.raw`\varepsilon`),
        " は ",
        math(String.raw`I`),
        " と可換である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,I
&= \varepsilon
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
&= I\,\varepsilon
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "これと上の ",
        math(String.raw`\varepsilon\,\hat{n}_\nu = \hat{n}_\nu\,\varepsilon`),
        "（",
        math(String.raw`\mu \to \nu`),
        "）から、次の 3 式が成り立つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(I - \hat{n}_\nu\right) &= \left(I - \hat{n}_\nu\right)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_difference}\ (G \to \varepsilon,\ X \to I,\ W \to \hat{n}_\nu)\text{。仮定は }\varepsilon I = I\varepsilon\text{ と }\varepsilon\hat{n}_\nu = \hat{n}_\nu\varepsilon\bigr)\\
\varepsilon\bigl(\epsilon_\nu\,\hat{n}_\nu\bigr) &= \bigl(\epsilon_\nu\,\hat{n}_\nu\bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to \epsilon_\nu,\ X \to \hat{n}_\nu)\text{。仮定は }\varepsilon\hat{n}_\nu = \hat{n}_\nu\varepsilon\bigr)\\
\varepsilon\Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr) &= \Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to 1-\epsilon_\nu,\ X \to I - \hat{n}_\nu)\text{。仮定は 1 行目}\bigr)
\end{aligned}`,
      ),
      paragraph(["したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,A_\nu
&= \varepsilon\Bigl(\epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)
&&\bigl(\because\ A_\nu\text{ の置き方}\bigr)\\
&= \varepsilon\bigl(\epsilon_\nu\,\hat{n}_\nu\bigr) + \varepsilon\Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= \bigl(\epsilon_\nu\,\hat{n}_\nu\bigr)\varepsilon + \Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \text{上の 3 式の 2 行目と 3 行目を 2 項へ同時適用}\bigr)\\
&= \Bigl(\epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= A_\nu\,\varepsilon
&&\bigl(\because\ A_\nu\text{ の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "がすべての ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " で成り立ち、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{Q}_\epsilon
&= \varepsilon\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\text{ の }\hat{Q}_\epsilon\text{ の定義と }A_\nu\text{ の置き方}\bigr)\\
&= \Bigl(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu\Bigr)\varepsilon
&&\bigl(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \varepsilon,\ A_j \to A_\nu)\bigr)\\
&= \hat{Q}_\epsilon\,\varepsilon
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\text{ の }\hat{Q}_\epsilon\text{ の定義と }A_\nu\text{ の置き方}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の epsilon_anticommutes_with_check_Z_Y と同じ鎖を (−) の側の Ẑ_μ・Ŷ_μ・ψ̂_μ・n̂_μ・Q̂_ε について置いた。違いは三つで、(2) の位相が整数運動量 θ_μ であること、(3) の係数を def_hat_P の P̂_μ の成分で書くので零モードを場合に分けないこと、(4) の共役添字が μ̄ であること（def_hat_index_set の共役添字の閉性で μ̄ ∈ 𝓜̂）である。数値検証: sagemath/check/epsilon_anticommutes_with_hat_Z_Y/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_epsilon_eigenvalue_on_hat_Q",
    kind: "claim",
    title: { tex: String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon
\text{ と符号の反転則}` },
    labels: ["epsilon_eigenvalue_on_hat_Q"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " に対し ",
        math(String.raw`|\epsilon| := \#\{\mu \in \hat{\mathcal{M}} \mid \epsilon_\mu = 1\}`),
        " とおく。次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \exists!\,\hat\eta_\epsilon \in \{+1,-1\}:\quad
\varepsilon\,\hat{Q}_\epsilon = \hat\eta_\epsilon\,\hat{Q}_\epsilon`),
        ],
        [
          math(String.raw`\text{(2)}\quad \epsilon_\mu = 0 \ \Longrightarrow\
\hat\eta_{\epsilon[\mu\to1]} = -\hat\eta_\epsilon`),
          "。ここで ",
          math(String.raw`\epsilon[\mu\to1]`),
          " は ",
          math(String.raw`\epsilon`),
          " の第 ",
          math(String.raw`\mu`),
          " 成分だけを ",
          math(String.raw`1`),
          " に取り替えたもの。",
        ],
        [
          math(String.raw`\text{(3)}\quad \hat\eta_\epsilon
= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        ],
        [
          math(String.raw`\text{(4)}\quad \varepsilon
= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("hat_joint_eigenspace_decomposition"),
        " (4) より ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{im}\,\hat{Q}_\epsilon = 1`),
        " なので、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        " なる ",
        math(String.raw`q \neq 0`),
        " が取れる。",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " なので ",
        math(String.raw`q = \hat{Q}_\epsilon x`),
        " なる ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が取れる。まず ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " を確かめる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon q
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because q = \hat{Q}_\epsilon x \text{ の置き方}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon x
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (1) の }
   \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon) \\
&= q
   \quad (\because q = \hat{Q}_\epsilon x \text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        ref("epsilon_anticommutes_with_hat_Z_Y"),
        " (4) より ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon`),
        " だから",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\left(\varepsilon q\right)
&= \left(\hat{Q}_\epsilon\varepsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{epsilon_anticommutes_with_hat_Z_Y}\text{ (4)}) \\
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{上で示した } \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`\varepsilon q \in \mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        " であり、",
        math(String.raw`\varepsilon q = \hat\eta q`),
        " なる ",
        math(String.raw`\hat\eta \in \mathbb{C}`),
        " が一意に定まる（",
        math(String.raw`q \neq 0`),
        "）。次の式変形で ",
        math(String.raw`\hat\eta^2 = 1`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= Iq
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \left(\varepsilon\varepsilon\right)q
   \quad (\because \blkref{epsilon_square_and_eigenvalues}\text{ の }\varepsilon^2=I) \\
&= \varepsilon\left(\varepsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方}) \\
&= \hat\eta\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \hat\eta\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方}) \\
&= \left(\hat\eta\hat\eta\right)q
   \quad (\because \blkref{scalar_multiple_is_associative})
\end{aligned}`,
      ),
      paragraph([
        "上の式変形の両端から ",
        math(String.raw`q = (\hat\eta\hat\eta)q`),
        " である。これを使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\hat\eta\hat\eta-1\right)q
&= (\hat\eta\hat\eta)q - 1q
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix}) \\
&= q - 1q
   \quad (\because \text{上の式変形の } q = (\hat\eta\hat\eta)q) \\
&= q - q
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= O
   \quad (\because \blkref{matrix_difference_zero_iff_equal})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`q \neq 0`),
        " なので ",
        math(String.raw`q_k \neq 0`),
        " となる ",
        math(String.raw`k \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " が取れ、上の式の第 ",
        math(String.raw`k`),
        " 成分は ",
        ref("def_matrix_scalar_multiple"),
        " より ",
        math(String.raw`(\hat\eta\hat\eta-1)\,q_k = 0`),
        " である。",
        ref("complex_numbers_form_a_field"),
        " より ",
        math(String.raw`\mathbb{C}`),
        " は体なので ",
        math(String.raw`\hat\eta\hat\eta-1 = 0`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\hat\eta-1)(\hat\eta+1)
&= (\hat\eta-1)\hat\eta + (\hat\eta-1)\cdot 1
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律}) \\
&= (\hat\eta-1)\hat\eta + (\hat\eta-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の単位元}\ (z \cdot 1_{\mathbb{C}} = z,\ z \to \hat\eta-1)) \\
&= \left(\hat\eta + (-1)\right)\hat\eta + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \hat\eta,\ w \to 1)\text{ を 2 か所へ同時適用}) \\
&= \left(\hat\eta\hat\eta + (-1)\hat\eta\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律}\ ((b+c)a = ba+ca,\ a \to \hat\eta,\ b \to \hat\eta,\ c \to -1)) \\
&= \left(\hat\eta\hat\eta + \left(-(1\hat\eta)\right)\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to 1,\ w \to \hat\eta)) \\
&= \left(\hat\eta\hat\eta + (-\hat\eta)\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の単位元}\ (1_{\mathbb{C}} \cdot z = z,\ z \to \hat\eta)) \\
&= \hat\eta\hat\eta + \left((-\hat\eta) + \left(\hat\eta + (-1)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の和の結合律}) \\
&= \hat\eta\hat\eta + \left(\left((-\hat\eta) + \hat\eta\right) + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の和の結合律を右辺から左辺へ}) \\
&= \hat\eta\hat\eta + \left(0_{\mathbb{C}} + (-1)\right)
   \quad (\because \blkref{negation_plus_self_is_zero_in_cc}\ (x \to \hat\eta)) \\
&= \hat\eta\hat\eta + (-1)
   \quad (\because \blkref{complex_zero_plus_is_original}\ (z \to -1)) \\
&= \hat\eta\hat\eta - 1
   \quad (\because \blkref{def_complex_difference}\ (z \to \hat\eta\hat\eta,\ w \to 1)\text{ を右辺から左辺へ}) \\
&= 0
   \quad (\because \text{上で示した } \hat\eta\hat\eta-1=0)
\end{aligned}`,
      ),
      paragraph([
        "より、体 ",
        math(String.raw`\mathbb{C}`),
        " では ",
        math(String.raw`\hat\eta-1=0`),
        " または ",
        math(String.raw`\hat\eta+1=0`),
        "、すなわち ",
        math(String.raw`\hat\eta \in \{+1,-1\}`),
        " である。",
      ]),
      paragraph([
        "次に行列の等式を示す。",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " とする。",
        math(String.raw`\hat{Q}_\epsilon x \in \mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        " なので ",
        math(String.raw`\hat{Q}_\epsilon x = cq`),
        " なる ",
        math(String.raw`c \in \mathbb{C}`),
        " が取れ、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\varepsilon\hat{Q}_\epsilon\right)x
&= \varepsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(cq\right)
   \quad (\because \hat{Q}_\epsilon x = cq\text{ の置き方}) \\
&= c\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方}) \\
&= (c\hat\eta)q
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= (\hat\eta c)q
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \hat\eta\left(cq\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \hat\eta\left(\hat{Q}_\epsilon x\right)
   \quad (\because \hat{Q}_\epsilon x = cq\text{ の置き方}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`N := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`e_k`),
        " を ",
        math(String.raw`I`),
        " の第 ",
        math(String.raw`k`),
        " 列（",
        ref("def_identity_matrix"),
        "）とすると ",
        math(String.raw`I = \left[\,e_1\ \cdots\ e_N\,\right]`),
        " であり、上の等式を ",
        math(String.raw`x \to e_1,\dots,e_N`),
        " に使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\hat{Q}_\epsilon
&= \left(\varepsilon\hat{Q}_\epsilon\right)I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \left[\,\left(\varepsilon\hat{Q}_\epsilon\right)e_1\ \cdots\ \left(\varepsilon\hat{Q}_\epsilon\right)e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left[\,\left(\hat\eta\hat{Q}_\epsilon\right)e_1\ \cdots\ \left(\hat\eta\hat{Q}_\epsilon\right)e_N\,\right]
   \quad (\because \text{上の等式を } N \text{ 箇所へ同時適用}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)I
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \hat\eta\hat{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "一意性を示す。",
        math(String.raw`\hat\eta' \in \{+1,-1\}`),
        " が ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta'\hat{Q}_\epsilon`),
        " を満たすとすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta' q
&= \hat\eta'\left(\hat{Q}_\epsilon q\right)
   \quad (\because \text{上で示した } \hat{Q}_\epsilon q = q) \\
&= \left(\hat\eta'\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \hat\eta'\text{ の仮定}) \\
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{上で示した } \hat{Q}_\epsilon q = q) \\
&= \hat\eta q
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`q \neq 0`),
        " だから ",
        math(String.raw`\varepsilon q = \hat\eta q`),
        " なる ",
        math(String.raw`\hat\eta`),
        " の一意性より ",
        math(String.raw`\hat\eta' = \hat\eta`),
        "。この ",
        math(String.raw`\hat\eta`),
        " を ",
        math(String.raw`\hat\eta_\epsilon`),
        " と書く。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`\epsilon_\mu = 0`),
        " とし、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " の ",
        math(String.raw`0`),
        " でない元を 1 つ取って ",
        math(String.raw`q`),
        " とする。",
        ref("hat_joint_eigenspace_decomposition"),
        " (1) の冪等性より ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " である。(1) より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon q
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \hat{Q}_\epsilon q=q) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)q
   \quad (\because \text{(1)}) \\
&= \hat\eta_\epsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \hat\eta_\epsilon q
   \quad (\because \hat{Q}_\epsilon q=q)
\end{aligned}`,
      ),
      paragraph([
        "である。**以下で使うのは ",
        math(String.raw`q \neq 0`),
        " と ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " だけであり、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " や ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon[\mu\to1]}`),
        " が 1 次元であることは使わない**（1 次元性が要るのは (1) の ",
        math(String.raw`\hat\eta_\epsilon`),
        " の存在を出すところだけである）。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        "）。",
        math(String.raw`\epsilon_\mu = 0`),
        " なので",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu q
&= \hat{n}_\mu\left(\hat{Q}_\epsilon q\right)
   \quad (\because \hat{Q}_\epsilon q = q) \\
&= \left(\hat{n}_\mu\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\epsilon_\mu\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (3)}) \\
&= \left(0_{\mathbb{C}}\hat{Q}_\epsilon\right)q
   \quad (\because \epsilon_\mu = 0) \\
&= Oq
   \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "である。これと ",
        ref("hat_number_operator_idempotent"),
        " (2) の ",
        math(String.raw`\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger = I - \hat{n}_\mu`),
        " を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu}\left(\hat\psi_\mu^\dagger q\right)
&= \left(\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(I - \hat{n}_\mu\right)q
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (2)}) \\
&= Iq - \hat{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \hat{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q-0
   \quad (\because \text{上の } \hat n_\mu q=0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "である。仮に ",
        math(String.raw`\hat\psi_\mu^\dagger q = 0`),
        " とすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= \hat\psi_{\bar\mu}\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{上の式変形}) \\
&= \hat\psi_{\bar\mu}\,0
   \quad (\because \text{仮定 } \hat\psi_\mu^\dagger q = 0) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_right_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "となって ",
        math(String.raw`q \neq 0`),
        " に反する。よって ",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        "。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q`),
        "、",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        "）。まず ",
        math(String.raw`\hat{n}_\mu\hat\psi_\mu^\dagger = \hat\psi_\mu^\dagger`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu\,\hat\psi_\mu^\dagger
&= \left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)\hat\psi_\mu^\dagger
   \quad (\because \blkref{def_hat_number_operator}) \\
&= \hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger\left(I - \hat{n}_\mu\right)
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (2)}) \\
&= \hat\psi_\mu^\dagger\left(I + \left(-\hat{n}_\mu\right)\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \hat\psi_\mu^\dagger I + \hat\psi_\mu^\dagger\left(-\hat{n}_\mu\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \hat\psi_\mu^\dagger I + \left(-\left(\hat\psi_\mu^\dagger\hat{n}_\mu\right)\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \hat\psi_\mu^\dagger I - \hat\psi_\mu^\dagger\hat{n}_\mu
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \hat\psi_\mu^\dagger - \hat\psi_\mu^\dagger\hat{n}_\mu
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \hat\psi_\mu^\dagger
   - \hat\psi_\mu^\dagger\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)
   \quad (\because \blkref{def_hat_number_operator}) \\
&= \hat\psi_\mu^\dagger
   - \left(\hat\psi_\mu^\dagger\hat\psi_\mu^\dagger\right)\hat\psi_{\bar\mu}
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger - O\,\hat\psi_{\bar\mu}
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (1) の }
   \left(\hat\psi_\mu^\dagger\right)^2 = O) \\
&= \hat\psi_\mu^\dagger - O
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult}) \\
&= \hat\psi_\mu^\dagger
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\delta \in \{\epsilon, \epsilon'\}`),
        " と ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について ",
        math(String.raw`A_\nu^{\delta} := \delta_\nu\,\hat{n}_\nu + (1-\delta_\nu)\left(I - \hat{n}_\nu\right)`),
        " とおく。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\delta`),
        " の定義により ",
        math(String.raw`\hat{Q}_\delta = \prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\delta}`),
        " である。",
        math(String.raw`\nu \neq \mu`),
        " では ",
        math(String.raw`\epsilon'_\nu = \epsilon_\nu`),
        " なので ",
        math(String.raw`A_\nu^{\epsilon'} = A_\nu^{\epsilon}`),
        " であり、以下これを ",
        math(String.raw`A_\nu`),
        " と書く。",
        math(String.raw`\mu`),
        " 番目の因子は、",
        math(String.raw`\epsilon_\mu = 0`),
        " から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}-0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \epsilon_\mu=0) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(0_{\mathbb{C}}\right)\right)\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{def_complex_difference}) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{multiply_by_minus_one}) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の単位元}) \\
&= O + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= O + \left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= I - \hat{n}_\mu
  \quad (\because \blkref{zero_matrix_plus_matrix})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`\epsilon'_\mu = 1`),
        " から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon'}
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}-1_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \epsilon'_\mu=1) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(1_{\mathbb{C}}\right)\right)\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{def_complex_difference}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 1_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{multiply_by_minus_one}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{ の乗法の単位元}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の逆元}) \\
&= \hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= \hat{n}_\mu + O
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= \hat{n}_\mu
  \quad (\because \blkref{matrix_plus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "である。次に可換性を示す。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        "、",
        math(String.raw`\delta \in \{\epsilon,\epsilon'\}`),
        " が ",
        math(String.raw`X\hat{n}_\nu = \hat{n}_\nu X`),
        " を満たすとする。",
        math(String.raw`XI = X = IX`),
        "（",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        "・",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        "）と ",
        ref("commuting_with_difference"),
        " より ",
        math(String.raw`X\left(I-\hat{n}_\nu\right) = \left(I-\hat{n}_\nu\right)X`),
        "、",
        ref("commuting_with_scalar_multiple"),
        " より ",
        math(String.raw`X\left(\delta_\nu\hat{n}_\nu\right) = \left(\delta_\nu\hat{n}_\nu\right)X`),
        " と ",
        math(String.raw`X\left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right) = \left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
XA_\nu^{\delta}
&= X\left(\delta_\nu\hat{n}_\nu + (1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)
   \quad (\because A_\nu^{\delta}\text{ の置き方}) \\
&= X\left(\delta_\nu\hat{n}_\nu\right) + X\left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \left(\delta_\nu\hat{n}_\nu\right)X + \left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X
   \quad (\because \text{上の 2 式}) \\
&= \left(\delta_\nu\hat{n}_\nu + (1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= A_\nu^{\delta}X
   \quad (\because A_\nu^{\delta}\text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "である。これを ",
        math(String.raw`X \to \hat{n}_\kappa`),
        "（",
        math(String.raw`\kappa \in \hat{\mathcal{M}}`),
        "。",
        ref("hat_number_operators_commute"),
        " (2)。",
        math(String.raw`\kappa = \nu`),
        " では両辺が同じ積 ",
        math(String.raw`\hat{n}_\nu\hat{n}_\nu`),
        " である）に使うと ",
        math(String.raw`\hat{n}_\kappa A_\nu^{\delta} = A_\nu^{\delta}\hat{n}_\kappa`),
        "、さらに ",
        math(String.raw`X \to A_\kappa^{\delta}`),
        " に使うと ",
        math(String.raw`A_\kappa^{\delta}A_\nu^{\delta} = A_\nu^{\delta}A_\kappa^{\delta}`),
        " である（因子の可換性）。また ",
        math(String.raw`\nu \neq \mu`),
        " では ",
        ref("hat_number_operators_commute"),
        " (1) より ",
        math(String.raw`\hat\psi_\mu^\dagger\hat{n}_\nu = \hat{n}_\nu\hat\psi_\mu^\dagger`),
        " なので ",
        math(String.raw`X \to \hat\psi_\mu^\dagger`),
        " に使うと ",
        math(String.raw`\hat\psi_\mu^\dagger A_\nu = A_\nu\hat\psi_\mu^\dagger`),
        " である。",
        math(String.raw`\Pi' := \prod_{\nu=1,\ \nu\neq\mu}^{M_{\mathrm{col}}}A_\nu`),
        "（",
        ref("def_finite_product_of_matrices_omitting_one_index"),
        "（",
        math(String.raw`r \to M_{\mathrm{col}},\ \nu \to \mu`),
        "）。",
        math(String.raw`\Pi' = \prod_{j=1}^{M_{\mathrm{col}}-1}A_{s(j)}`),
        " で ",
        math(String.raw`s(j) \neq \mu`),
        "）とおくと、",
        ref("matrix_commuting_with_each_factor_commutes_with_finite_product"),
        " より ",
        math(String.raw`\hat\psi_\mu^\dagger\Pi' = \Pi'\hat\psi_\mu^\dagger`),
        " である。以上を使って次の 3 式を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}q
&= \left(I - \hat{n}_\mu\right)q
   \quad (\because \text{上の } A_\mu^{\epsilon} = I - \hat{n}_\mu) \\
&= Iq - \hat{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \hat{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q - 0
   \quad (\because \text{Step 1 の } \hat{n}_\mu q = 0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\Pi' q
&= \Pi'\left(A_\mu^{\epsilon}q\right)
   \quad (\because \text{上の } A_\mu^{\epsilon}q = q) \\
&= \left(\Pi' A_\mu^{\epsilon}\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon}\right)q
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ と因子の可換性}) \\
&= \hat{Q}_\epsilon q
   \quad (\because \hat{Q}_\epsilon\text{ の定義}) \\
&= q
   \quad (\because \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \hat{Q}_{\epsilon'}\text{ の定義}) \\
&= \left(\Pi' A_\mu^{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ と因子の可換性、} \nu\neq\mu\text{ で } A_\nu^{\epsilon'} = A_\nu) \\
&= \left(\Pi'\hat{n}_\mu\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{上の } A_\mu^{\epsilon'} = \hat{n}_\mu) \\
&= \Pi'\left(\hat{n}_\mu\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\left(\hat{n}_\mu\hat\psi_\mu^\dagger\right)q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{Step 2 冒頭の } \hat{n}_\mu\hat\psi_\mu^\dagger
   = \hat\psi_\mu^\dagger) \\
&= \left(\Pi'\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\hat\psi_\mu^\dagger\Pi'\right)q
   \quad (\because \text{上の } \hat\psi_\mu^\dagger\Pi' = \Pi'\hat\psi_\mu^\dagger) \\
&= \hat\psi_\mu^\dagger\left(\Pi' q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger q
   \quad (\because \text{上の } \Pi' q = q)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（符号）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(\hat\psi_\mu^\dagger q\right)
&= \left(\varepsilon\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(-\left(\hat\psi_\mu^\dagger\varepsilon\right)\right)q
   \quad (\because \blkref{epsilon_anticommutes_with_hat_Z_Y}\text{ (3)}) \\
&= -\left(\left(\hat\psi_\mu^\dagger\varepsilon\right)q\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= -\left(\hat\psi_\mu^\dagger\left(\varepsilon q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= -\left(\hat\psi_\mu^\dagger\left(\hat\eta_\epsilon q\right)\right)
   \quad (\because \text{(2) の冒頭の } \varepsilon q = \hat\eta_\epsilon q) \\
&= -\left(\hat\eta_\epsilon\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(-1_{\mathbb{C}}\right)\left(\hat\eta_\epsilon\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \left(\left(-1_{\mathbb{C}}\right)\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(-\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{multiply_by_minus_one})
\end{aligned}`,
      ),
      paragraph([
        "一方 (1) を ",
        math(String.raw`\epsilon'`),
        " に使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)
&= \hat\eta_{\epsilon'}\left(\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \text{Step 2 の } \hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q) \\
&= \left(\hat\eta_{\epsilon'}\hat{Q}_{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{(1) の } \varepsilon\hat{Q}_{\epsilon'} = \hat\eta_{\epsilon'}\hat{Q}_{\epsilon'}) \\
&= \varepsilon\left(\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{Step 2 の } \hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q) \\
&= \left(-\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{上の式変形})
\end{aligned}`,
      ),
      paragraph([
        "である。Step 1 より ",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        " なので、(1) の ",
        math(String.raw`\hat\eta\hat\eta-1 = 0`),
        " の段と同じく 0 でない成分を比べて ",
        math(String.raw`\hat\eta_{\epsilon'} = -\hat\eta_\epsilon`),
        "。",
      ]),
      paragraph([
        "(3) ",
        math(String.raw`k := M_{\mathrm{col}} - |\epsilon| \in \{0,1,\dots,M_{\mathrm{col}}\}`),
        " についての帰納法で示す。",
        math(String.raw`k = 0`),
        " なら全ての ",
        math(String.raw`\mu`),
        " で ",
        math(String.raw`\epsilon_\mu = 1`),
        "、すなわち ",
        math(String.raw`\epsilon = (1,\dots,1)`),
        " であり、",
        math(String.raw`\hat\eta_\epsilon = \hat\eta_{(1,\dots,1)} = \hat\eta_{(1,\dots,1)}(-1)^{0}`),
        " である。",
        math(String.raw`k \geq 1`),
        " とし、",
        math(String.raw`M_{\mathrm{col}} - |\epsilon| = k - 1`),
        " の全ての ",
        math(String.raw`\epsilon`),
        " で (3) が成り立つとする。",
        math(String.raw`k \geq 1`),
        " より ",
        math(String.raw`\epsilon_\mu = 0`),
        " なる ",
        math(String.raw`\mu`),
        " が取れ、",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        " は ",
        math(String.raw`|\epsilon'| = |\epsilon| + 1`),
        "、すなわち ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon'| = k - 1`),
        " を満たす。(2) の ",
        math(String.raw`\hat\eta_{\epsilon'} = -\hat\eta_\epsilon`),
        " の両辺に ",
        math(String.raw`-1`),
        " を掛けると ",
        math(String.raw`\hat\eta_\epsilon = -\hat\eta_{\epsilon'}`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon
&= -\hat\eta_{\epsilon'}
   \quad (\because \text{(2)}) \\
&= -\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon'|}\right)
   \quad (\because \text{帰納法の仮定}) \\
&= -\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because |\epsilon'| = |\epsilon|+1) \\
&= (-1)\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)(-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \hat\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|-1}(-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の結合律}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}
   \quad (\because \blkref{def_power_of_complex_number}\text{ の } z^{m+1} = z^m z)
\end{aligned}`,
      ),
      paragraph([
        "で、",
        math(String.raw`k`),
        " で (3) が成り立つ。",
      ]),
      paragraph([
        "(4) まず各 ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(I - 2\hat{n}_\mu\right)\hat{Q}_\epsilon
&= \left(I + \left(-\left(2\hat{n}_\mu\right)\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= I\hat{Q}_\epsilon + \left(-\left(2\hat{n}_\mu\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= I\hat{Q}_\epsilon + \left(-\left(\left(2\hat{n}_\mu\right)\hat{Q}_\epsilon\right)\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= I\hat{Q}_\epsilon - \left(2\hat{n}_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \hat{Q}_\epsilon - \left(2\hat{n}_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \hat{Q}_\epsilon - 2\left(\hat{n}_\mu\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \hat{Q}_\epsilon - 2\left(\epsilon_\mu\hat{Q}_\epsilon\right)
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (3)}) \\
&= 1\hat{Q}_\epsilon - 2\left(\epsilon_\mu\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= 1\hat{Q}_\epsilon - \left(2\epsilon_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(1 - 2\epsilon_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`P_k := \prod_{\mu=1}^{k}\left(I - 2\hat{n}_\mu\right)`),
        "、",
        math(String.raw`p_k := \prod_{\mu=1}^{k}\left(1 - 2\epsilon_\mu\right) \in \mathbb{C}`),
        "（",
        ref("def_finite_product_of_matrices"),
        "・",
        ref("def_finite_product_of_complex_numbers"),
        "、",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        "）とおき、",
        math(String.raw`P_k\hat{Q}_\epsilon = p_k\hat{Q}_\epsilon`),
        " を ",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 1`),
        " は上の式（",
        math(String.raw`\mu \to 1`),
        "）である。",
        math(String.raw`k < M_{\mathrm{col}}`),
        " で成り立つとすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_{k+1}\hat{Q}_\epsilon
&= \left(P_k\left(I - 2\hat{n}_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_matrices}) \\
&= P_k\left(\left(I - 2\hat{n}_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= P_k\left(\left(1 - 2\epsilon_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \text{上の式 } (\mu \to k+1)) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(P_k\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(p_k\hat{Q}_\epsilon\right)
   \quad (\because \text{帰納法の仮定}) \\
&= \left(\left(1 - 2\epsilon_{k+1}\right)p_k\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(p_k\left(1 - 2\epsilon_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= p_{k+1}\hat{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_complex_numbers})
\end{aligned}`,
      ),
      paragraph([
        "で、",
        math(String.raw`k+1`),
        " でも成り立つ。",
        math(String.raw`1 - 2\epsilon_\mu`),
        " は ",
        math(String.raw`\epsilon_\mu = 1`),
        " なら ",
        math(String.raw`-1`),
        "、",
        math(String.raw`\epsilon_\mu = 0`),
        " なら ",
        math(String.raw`+1`),
        " なので、",
        math(String.raw`p_{M_{\mathrm{col}}}`),
        " は ",
        math(String.raw`-1`),
        " を ",
        math(String.raw`|\epsilon|`),
        " 個、",
        math(String.raw`+1`),
        " を残りの個数だけ掛けたものであり ",
        math(String.raw`p_{M_{\mathrm{col}}} = (-1)^{|\epsilon|}`),
        " である。以下 ",
        math(String.raw`P := P_{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`c := \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}} \in \{+1,-1\}`),
        " とおく。(1)(3) より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\hat{Q}_\epsilon
&= \hat\eta_\epsilon\hat{Q}_\epsilon
   \quad (\because \text{(1)}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \text{(3)}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\left((-1)^{|\epsilon|}(-1)^{|\epsilon|}\right)\right)\hat{Q}_\epsilon
   \quad (\because (-1)^{|\epsilon|}(-1)^{|\epsilon|} = \left((-1)(-1)\right)^{|\epsilon|} = 1^{|\epsilon|} = 1) \\
&= \left(\hat\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|}(-1)^{|\epsilon|}\right)(-1)^{|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の結合律}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \text{非負の指数の指数法則 } z^{a}z^{b} = z^{a+b}\text{（}\blkref{def_power_of_complex_number}\text{ から } b \text{ の帰納法）}) \\
&= c\left((-1)^{|\epsilon|}\hat{Q}_\epsilon\right)
   \quad (\because c\text{ の置き方と }\blkref{scalar_multiple_is_associative}) \\
&= c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{上の } P\hat{Q}_\epsilon = p_{M_{\mathrm{col}}}\hat{Q}_\epsilon = (-1)^{|\epsilon|}\hat{Q}_\epsilon)
\end{aligned}`,
      ),
      paragraph([
        "である。和 ",
        math(String.raw`\sum_\epsilon`),
        " は ",
        ref("def_sum_over_binary_words"),
        " による。",
        ref("hat_joint_eigenspace_decomposition"),
        " (2) の ",
        math(String.raw`\sum_\epsilon\hat{Q}_\epsilon = I`),
        " を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \varepsilon I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \varepsilon\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (2)}) \\
&= \sum_{\epsilon}\varepsilon\hat{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \sum_{\epsilon}c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{上の式を } 2^{M_{\mathrm{col}}} \text{ 箇所へ同時適用}) \\
&= \sum_{\epsilon}\left(cP\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(cP\right)\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \left(cP\right)I
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (2)}) \\
&= cP
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)
   \quad (\because c,\ P\text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "で (4) を得る。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の epsilon_eigenvalue_on_check_Q と同じ鎖を (−) の側の Q̂_ε・n̂_μ・ψ̂_μ について置いた。使う性質（hat_joint_eigenspace_decomposition (1)〜(4)、hat_number_operator_idempotent (1)(2)、hat_number_operators_commute (1)(2)、epsilon_anticommutes_with_hat_Z_Y (3)(4)）は (+) の側と同じ形なので、鎖は記号を替えただけである。自己共役の添字（零モード μ = M_col と、M_col が偶数のときの μ = M_col/2）も場合に分けずに通る。この段階では η̂_{(1,…,1)} の値は決まっていない。それを決めるのが selection_rule_of_V_minus_off_critical_point である。数値検証: sagemath/check/epsilon_eigenvalue_on_hat_Q/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_hat_Q_image_sector_by_eta",
    kind: "claim",
    title: { tex: String.raw`\mathrm{im}\,\hat{Q}_\epsilon \text{ のセクターは } \hat\eta_\epsilon \text{ で決まる}` },
    labels: ["hat_Q_image_sector_by_eta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とする。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) の ",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        "、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)}`),
        "、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " について次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}
\iff \hat\eta_\epsilon = -1`),
        ],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}
\iff \hat\eta_\epsilon = +1`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\sigma \in \{1,-1\} \subset \mathbb{R}`),
        " について、",
        math(String.raw`\hat\eta_\epsilon = \sigma_{\mathbb{C}}`),
        " なら ",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " は ",
        math(String.raw`\varepsilon y = \sigma_{\mathbb{C}}y`),
        " を満たすことを示す。",
        math(String.raw`y = \hat{Q}_\epsilon x`),
        " なる ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を取る（数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon y
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
&&(\because\ y = \hat{Q}_\epsilon x \text{ の取り方}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon x
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(1) の}\ \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon) \\
&= y
&&(\because\ y = \hat{Q}_\epsilon x \text{ の取り方})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_\epsilon y\right)
&&(\because\ \text{直前の鎖の } \hat{Q}_\epsilon y = y) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)y
&&(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1)}) \\
&= \hat\eta_\epsilon\left(\hat{Q}_\epsilon y\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon,\ B \to y)) \\
&= \hat\eta_\epsilon y
&&(\because\ \text{直前の鎖の } \hat{Q}_\epsilon y = y) \\
&= \sigma_{\mathbb{C}}y
&&(\because\ \hat\eta_\epsilon = \sigma_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "(1) の ",
        math(String.raw`\Leftarrow`),
        "。",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " とする。準備の ",
        math(String.raw`\sigma \to -1`),
        " より、",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " について ",
        math(String.raw`\varepsilon y = (-1_{\mathbb{C}})y = -y`),
        "（後の等号は ",
        ref("negation_is_scalar_multiple_by_minus_one"),
        " を右辺から左辺へ）なので、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`y \in \mathcal{F}^{(-)}`),
        "。",
        math(String.raw`y`),
        " は任意なので ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        "。(2) の ",
        math(String.raw`\Leftarrow`),
        " も同じで、",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " から準備の ",
        math(String.raw`\sigma \to 1`),
        " で ",
        math(String.raw`\varepsilon y = 1_{\mathbb{C}}y = y`),
        "（後の等号は ",
        ref("scalar_multiple_by_one"),
        "）、",
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        " である。",
      ]),
      paragraph([
        "(1)(2) の ",
        math(String.raw`\Rightarrow`),
        "。まず ",
        math(String.raw`\mathcal{F}^{(+)} \cap \mathcal{F}^{(-)}`),
        " の元 ",
        math(String.raw`y`),
        " は零ベクトルであることを示す。",
        math(String.raw`\varepsilon y = y`),
        " かつ ",
        math(String.raw`\varepsilon y = -y`),
        " なので ",
        math(String.raw`y = -y`),
        " であり、",
        math(String.raw`y`),
        " の各成分 ",
        math(String.raw`y_i \in \mathbb{C}`),
        "（",
        math(String.raw`i \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        "）は ",
        ref("def_matrix_negation"),
        " より ",
        math(String.raw`y_i = -y_i`),
        " を満たす。",
        math(String.raw`2_{\mathbb{C}} := 1_{\mathbb{C}} + 1_{\mathbb{C}}`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}\,y_i
&= y_i + y_i
&&(\because\ \mathbb{C}\ \text{の分配律と}\ 1_{\mathbb{C}}\ \text{が乗法の単位元であること。}\blkref{complex_numbers_form_a_field}) \\
&= (-y_i) + y_i
&&(\because\ y_i = -y_i\ \text{を第 1 項へ}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to y_i))
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`2_{\mathbb{C}} = (2)_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        "（",
        ref("real_two_is_nonzero"),
        " と ",
        ref("inclusion_rr_to_cc_is_injective"),
        "）で ",
        math(String.raw`\mathbb{C}`),
        " は体（",
        ref("complex_numbers_form_a_field"),
        "）なので、両辺に ",
        math(String.raw`2_{\mathbb{C}}`),
        " の逆元を掛けて ",
        math(String.raw`y_i = 0_{\mathbb{C}}`),
        " である。よって ",
        math(String.raw`y`),
        " は零ベクトルである。",
      ]),
      paragraph([
        "次に、",
        ref("hat_joint_eigenspace_decomposition"),
        " (4) の ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{im}\,\hat{Q}_\epsilon = 1`),
        " より、零ベクトルでない ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " が取れる。(1) の ",
        math(String.raw`\Rightarrow`),
        "：",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " とし、",
        math(String.raw`\hat\eta_\epsilon = +1`),
        " と仮定する。(2) の ",
        math(String.raw`\Leftarrow`),
        " より ",
        math(String.raw`q \in \mathcal{F}^{(+)}`),
        "、仮定より ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        " なので、上で示したことから ",
        math(String.raw`q`),
        " は零ベクトルになり、",
        math(String.raw`q`),
        " の取り方に反する。",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        " なので ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " である。(2) の ",
        math(String.raw`\Rightarrow`),
        " も同じで、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}`),
        " のもとで ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " と仮定すると、(1) の ",
        math(String.raw`\Leftarrow`),
        " より ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        " となって ",
        math(String.raw`q`),
        " が零ベクトルになり、矛盾する。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の max_eigenvector_in_even_sector (4) の「εQ̌ = Q̌ から im Q̌ ⊆ F^{(+)}」の鎖を、符号 η̂_ϵ が ±1 のどちらでも使える形にして (−) の側に置いた。逆向きは dim im Q̂_ϵ = 1（hat_joint_eigenspace_decomposition (4)）で零でない元を取り、F^{(+)} ∩ F^{(−)} = {0} から出す。数値検証: sagemath/check/hat_Q_image_sector_by_eta/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_trace_of_epsilon_V_minus_via_hat_eigenvalues",
    kind: "claim",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
\text{ を } \hat\eta_{(1,\dots,1)} \text{ で表す}`,
    },
    labels: ["trace_of_epsilon_V_minus_via_hat_eigenvalues"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) の ",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        "（",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`1_{\mathbb{C}}`),
        " と ",
        math(String.raw`-1_{\mathbb{C}}`),
        "）、",
        ref("def_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "、",
        ref("def_hat_epsilon"),
        " の ",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "）について",
      ]),
      displayMath(
        String.raw`\hat\varkappa := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "とおく。積は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）の実数の有限積、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含である。このとき",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(-)}\right)
= \hat\eta_{(1,\dots,1)}\,\hat\varkappa_{\mathbb{C}}`,
      ),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " の上の行列の和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "）、複素数の和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "、実数の和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "（どちらも ",
        math(String.raw`r \to M_{\mathrm{col}}`),
        "）による（",
        ref("def_hat_index_set"),
        " により ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "）。",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " による行列のスカラー倍 ",
        math(String.raw`\hat\Lambda_\epsilon\hat{Q}_\epsilon`),
        " は、",
        ref("inclusion_rr_to_cc"),
        " の像による ",
        math(String.raw`\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat{Q}_\epsilon`),
        "（",
        ref("def_matrix_scalar_multiple"),
        "）と読む。",
        math(String.raw`\pm 1_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r \to \pm 1`),
        " である。",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " なので、",
        math(String.raw`\hat{h} \in \{1,-1\} \subset \mathbb{R}`),
        " を ",
        math(String.raw`\hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}`),
        " となるように取る。",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`\hat{u}^{(1)} := 1,\ \hat{u}^{(0)} := -1 \in \mathbb{R}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " と ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について ",
        math(String.raw`|\epsilon|_k := \#\{\mu \in \{1,\dots,k\} \mid \epsilon_\mu = 1\}`),
        " とおく。",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        "、",
        math(String.raw`|\epsilon|_1 = \epsilon_1`),
        "、",
        math(String.raw`|\epsilon|_{k+1} = |\epsilon|_k + \epsilon_{k+1}`),
        "、",
        math(String.raw`0 \le |\epsilon|_k \le k`),
        " である（数え上げの定義）。",
      ]),
      paragraph([
        "Step 1（トレースの分解）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \varepsilon V^{(-)})\ \text{を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\left(\varepsilon V^{(-)}\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \varepsilon V^{(-)},\ X_\epsilon \to \hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to (\varepsilon V^{(-)})\hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(V^{(-)}\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ V^{(-)}\hat{Q}_\epsilon = \hat\Lambda_\epsilon\hat{Q}_\epsilon\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\left(\varepsilon\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \varepsilon,\ B \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1) の}\ \varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ b \to \hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)\mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)1_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律を各項へ同時に}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2（符号の冪を実数の積の包含で表す）。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " を固定し、",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}`),
        "（冪は ",
        ref("def_power_of_complex_number"),
        "）を ",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 1`),
        " で ",
        math(String.raw`\epsilon_1 = 1`),
        " なら ",
        math(String.raw`|\epsilon|_1 = 1`),
        " であり",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \left(\hat{u}^{(\epsilon_1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \left(\hat{u}^{(1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_1 = 1\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(1)} := 1\ \text{と}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0 := 1_{\mathbb{C}}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_1 = 0`),
        " なら ",
        math(String.raw`|\epsilon|_1 = 0`),
        " であり",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \left(\hat{u}^{(\epsilon_1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \left(\hat{u}^{(0)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_1 = 0\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(0)} := -1\ \text{と}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= 1_{\mathbb{C}}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0 := 1_{\mathbb{C}}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^m z\ (m \to 0)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`k < M_{\mathrm{col}}`),
        " で成り立つとする。",
        math(String.raw`\epsilon_{k+1} = 1`),
        " なら ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k`),
        " であり",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}1_{\mathbb{C}}
&&\bigl(\because\ \epsilon_{k+1} = 1,\ \hat{u}^{(1)} := 1\ \text{と}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_{k+1} = 0`),
        " なら ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1`),
        " であり",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \epsilon_{k+1} = 0,\ \hat{u}^{(0)} := -1\ \text{と}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k-|\epsilon|_k)+1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^m z\ (m \to k - |\epsilon|_k)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        "で、",
        math(String.raw`k+1`),
        " でも成り立つ。",
        math(String.raw`k = M_{\mathrm{col}}`),
        " と ",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        " より ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}`),
        " である。",
      ]),
      paragraph([
        "Step 3（各項を実数の包含で表す）。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について ",
        math(String.raw`\hat{t}_\epsilon := \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon \in \mathbb{R}`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&= \left(\hat\eta_{(1,\dots,1)}\left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}\right)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(3)}\bigr)\\
&= \Bigl(\hat\eta_{(1,\dots,1)}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2 の}\ k = M_{\mathrm{col}}\ \text{の式を右辺から左辺へ}\bigr)\\
&= \Bigl(\hat{h}_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{の取り方}\ \hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\hat{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \hat{h},\ b \to \textstyle\prod_{\mu}\hat{u}^{(\epsilon_\mu)}\bigr)\bigr)\\
&= \Bigl(\Bigl(\hat{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \hat{h}\textstyle\prod_{\mu}\hat{u}^{(\epsilon_\mu)},\ b \to \hat\Lambda_\epsilon\bigr)\bigr)\\
&= \Bigl(\Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon\Bigr)\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ (ab)c = (bc)a\ \text{（乗法の交換律と結合律）}\bigr)\\
&= \left(\hat{t}_\epsilon\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \hat{t}_\epsilon\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4（実数の和を積へ分解する）。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " と ",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`\hat{w}_\mu^{(e)} := \hat{u}^{(e)}\exp\!\left(\hat\varepsilon_\mu\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        " とおく。",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp で、",
        math(String.raw`\mathbb{R}`),
        " を使うのはその値が部分和の極限だからである（指数評価による脱出）。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{t}_\epsilon
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon
&&\bigl(\because\ \hat{t}_\epsilon\ \text{の置き方}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat\Lambda_\epsilon\ \text{の定義}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat\varepsilon_\mu(\epsilon_\mu - \tfrac12))\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ a(bc) = b(ac)\ \text{（乗法の交換律と結合律）}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{u}^{(\epsilon_\mu)}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat{u}^{(\epsilon_\mu)},\ y_j \to \exp(\hat\varepsilon_\mu(\epsilon_\mu - \tfrac12)))\ \text{を右辺から左辺へ}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}
&&\bigl(\because\ \hat{w}_\mu^{(e)}\ \text{の置き方}\ (e \to \epsilon_\mu)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "これを和の各項へ入れる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{t}_\epsilon
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \text{直前の鎖を各項へ同時に}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ \bigl(r \to M_{\mathrm{col}},\ x_\epsilon \to \textstyle\prod_{\mu} \hat{w}_\mu^{(\epsilon_\mu)},\ c \to (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{w}_\mu^{(1)} + \hat{w}_\mu^{(0)}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \hat{w}_\mu^{(e)})\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{u}^{(1)}\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + \hat{u}^{(0)}\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \hat{w}_\mu^{(e)}\ \text{の置き方}\ (e \to 1,\ e \to 0)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(1\cdot\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \hat{u}^{(1)} := 1,\ \hat{u}^{(0)} := -1\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to \exp(\hat\varepsilon_\mu(1 - \tfrac12)))\ \text{（}\blkref{set_and_algebra_notation}\text{）を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + \left(-\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \exp(\hat\varepsilon_\mu(0 - \tfrac12)))\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) - \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \exp(\hat\varepsilon_\mu(1 - \tfrac12)),\ z \to \exp(\hat\varepsilon_\mu(0 - \tfrac12)))\ \text{を右辺から左辺へ、各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(\hat\varepsilon_\mu\left(-\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ 0 - a = -a\ (a \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(-\left(\hat\varepsilon_\mu\cdot\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \hat\varepsilon_\mu,\ t \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to \hat\varepsilon_\mu)\ \text{を各因子の 2 箇所へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\cdot\frac{\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)}{2}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp\!\left(\tfrac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\tfrac{\hat\varepsilon_\mu}{2}\right)\bigr)\ \text{を右辺から左辺へ、各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \sinh\ (x \to \tfrac{\hat\varepsilon_\mu}{2})\ \text{を各因子へ同時に、右辺から左辺へ}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律}\bigr)\\
&= \hat\varkappa
&&\bigl(\because\ \hat\varkappa\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 5（主張の等式）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 1 の鎖}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\hat{t}_\epsilon\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 3 の鎖を各項へ同時に}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{t}_\epsilon\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \hat{t}_\epsilon\hat{h})\bigr)\\
&= \Bigl(\Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{t}_\epsilon\Bigr)\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \hat{t}_\epsilon,\ c \to \hat{h})\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat\varkappa\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 4 の鎖}\bigr)\\
&= \left(\hat{h}\hat\varkappa\right)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律}\bigr)\\
&= \hat{h}_{\mathbb{C}}\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat{h},\ b \to \hat\varkappa)\ \text{を右辺から左辺へ}\bigr)\\
&= \hat\eta_{(1,\dots,1)}\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{の取り方}\ \hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}\bigr)
\end{aligned}`,
      ),
      paragraph(["で主張を得る。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の trace_of_epsilon_V_plus_via_check_eigenvalues の Step 1 から Step 5 を、(−) の側の Q̂_ε・Λ̂_ε（eigenvalues_of_V_minus）・η̂_ε（epsilon_eigenvalue_on_hat_Q）について置いた。(+) の側は γ(θ̃_μ) > 0 なので ϰ > 0 まで同じブロックで言えるが、(−) の側の ε̂_{M_col} = e(0) は負にも零にもなるので、ϰ̂ の符号は hat_varkappa_factorizes_through_zero_mode で零モードの因子を分けてから扱う。このブロックは等式だけを述べる。数値検証: sagemath/check/trace_of_epsilon_V_minus_via_hat_eigenvalues/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_hat_varkappa_factorizes_through_zero_mode",
    kind: "claim",
    title: { tex: String.raw`\hat\varkappa \text{ から零モードの因子 } 2\sinh(e(0)/2) \text{ を分ける}` },
    labels: ["hat_varkappa_factorizes_through_zero_mode"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("trace_of_epsilon_V_minus_via_hat_eigenvalues"),
        " の ",
        math(String.raw`\hat\varkappa \in \mathbb{R}`),
        " を用いる。",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma`),
        " の ",
        math(String.raw`\theta_\mu`),
        "（",
        ref("def_theta_integer_momentum"),
        "）での値と ",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " について",
      ]),
      displayMath(
        String.raw`\hat\varkappa^{\circ} := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "とおく（積は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}-1`),
        "）。",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " なので ",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        " である）。このとき次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \hat\varkappa = \hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)`),
        ],
        [math(String.raw`\text{(2)}\quad \hat\varkappa^{\circ} > 0`)],
      ]),
    ],
    proof: [
      paragraph([
        "(1)。",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " とおく。",
        ref("def_hat_epsilon"),
        " より、",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ} = \{1,\dots,M_{\mathrm{col}}-1\}`),
        " では ",
        math(String.raw`\hat\varepsilon_\mu = \gamma(\theta_\mu)`),
        "、",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\varkappa
&= P\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \hat\varkappa\ \text{の置き方（}\blkref{trace_of_epsilon_V_minus_via_hat_eigenvalues}\text{）と}\ P\ \text{の置き方}\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{\hat\varepsilon_{M_{\mathrm{col}}}}{2}\right)\right)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{\hat\varepsilon_{M_{\mathrm{col}}}}{2}\right)\right)
&&\bigl(\because\ \blkref{def_hat_epsilon}\ \text{の}\ \mu \in \hat{\mathcal{M}}^{\circ}\ \text{の場合を各因子へ同時に}\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)\right)
&&\bigl(\because\ \blkref{def_hat_epsilon}\ \text{の}\ \mu = M_{\mathrm{col}}\ \text{の場合}\bigr)\\
&= \Bigl(P\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \hat\varkappa^{\circ}\ \text{と}\ P\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(2) の不等号。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " について ",
        ref("gamma_theta_integer_momentum_positive"),
        " より ",
        math(String.raw`\gamma(\theta_\mu) > 0`),
        " である。",
        math(String.raw`2`),
        " は ",
        ref("def_real_two"),
        " の ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " であり、",
        ref("real_two_is_nonzero"),
        " より ",
        math(String.raw`2 \neq 0`),
        " なので、",
        ref("def_real_quotient"),
        " の乗法の逆元 ",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        "（",
        math(String.raw`z \to 2`),
        "）がある。",
        ref("real_inverse_of_positive_is_positive"),
        "（",
        math(String.raw`a \to 2`),
        "）に ",
        ref("real_zero_less_than_two"),
        " の ",
        math(String.raw`0 < 2`),
        " を当てて ",
        math(String.raw`0 < 2^{-1}`),
        " である。次の 5 つの鎖を得る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\gamma(\theta_\mu)}{2}
&= \gamma(\theta_\mu)\cdot 2^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \gamma(\theta_\mu),\ z \to 2)\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）に、}\gamma(\theta_\mu) > 0\ \text{と}\ 0 < 2^{-1}\ \text{を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(3) の}\ \sinh x > 0\ (x \to \tfrac{\gamma(\theta_\mu)}{2})\ \text{に上の鎖を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）に、}\blkref{real_zero_less_than_two}\ \text{の}\ 0 < 2\ \text{と直前の鎖を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ \bigl(m \to M_{\mathrm{col}}-1,\ j \to \mu,\ r_\mu \to 2\sinh(\tfrac{\gamma(\theta_\mu)}{2})\bigr)\ \text{に、直前の各}\ \mu\ \text{の鎖}\ r_\mu > 0\ \text{を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat\varkappa^{\circ}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&&\bigl(\because\ \hat\varkappa^{\circ}\ \text{の置き方}\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）に、}\blkref{def_second_transfer_matrix_prefactor}\ \text{の}\ (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}\ \text{と直前の鎖を当てる}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側では γ(θ̃_μ) > 0 がすべての μ で成り立つので ϰ > 0 がそのまま言えた（trace_of_epsilon_V_plus_via_check_eigenvalues (2)）。(−) の側では零モードの ε̂_{M_col} = e(0) だけが正にも負にも零にもなるので、その因子 2sinh(e(0)/2) を積の帰納の最後の段として分け、残りの M_col − 1 個の因子の積 ϰ̂° が正であることを (+) の側の Step 6 と同じ 5 つの鎖で示した。数値検証: sagemath/check/hat_varkappa_factorizes_through_zero_mode/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_difference_of_trace_bases_via_zero_mode_energy",
    kind: "claim",
    title: { tex: String.raw`2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1 \text{ を } \sinh(e(0)/2) \text{ で表す}` },
    labels: ["difference_of_trace_bases_via_zero_mode_energy"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " と ",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0) = 2(K_2^* - K_1) \in \mathbb{R}`),
        " を用いる。",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp、",
        math(String.raw`\cosh, \sinh`),
        " は ",
        ref("def_cosh_sinh"),
        " である。このとき",
      ]),
      displayMath(
        String.raw`2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1
= 4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)`,
      ),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`c := \cosh K_2,\ s := \sinh K_2,\ t := \tanh K_2,\ p := \exp(K_1),\ n := \exp(-K_1) \in \mathbb{R}`),
        " とおく（",
        math(String.raw`\tanh`),
        " は ",
        ref("def_positive_coupling_tanh"),
        "）。",
        ref("def_positive_coupling_tanh"),
        " より ",
        math(String.raw`0 < t < 1`),
        " なので ",
        math(String.raw`t \in \mathbb{R}_{>0}`),
        "、",
        ref("cosh_sinh_basic_properties"),
        " (1)（",
        math(String.raw`x \to K_2`),
        "）より ",
        math(String.raw`c > 0`),
        "、特に ",
        math(String.raw`c \neq 0`),
        " である。",
      ]),
      paragraph(["Step 1（", math(String.raw`\exp(-2K_2^*) = t`), "）。"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-2K_2^*)
&= \exp\!\left((-2)\left(-\tfrac{1}{2}\log t\right)\right)
&&\bigl(\because\ \blkref{def_second_dual_coupling_constant}\ \text{の}\ K_2^* = -\tfrac{1}{2}\log(\tanh K_2)\ \text{と}\ t\ \text{の置き方}\bigr)\\
&= \exp\!\left(\left((-2)\left(-\tfrac{1}{2}\right)\right)\log t\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \exp(1\cdot\log t)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ (-2)(-\tfrac{1}{2}) = 2\cdot\tfrac{1}{2} = 1\ \text{（}\blkref{real_negation_times_negation_is_product}\ (a \to 2,\ b \to \tfrac{1}{2})\text{ と }\blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\text{）}\bigr)\\
&= \exp(\log t)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= t
&&\bigl(\because\ \blkref{def_real_logarithm_positive}\ \text{の}\ \exp(\log y) = y\ (y \to t)\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 2（", math(String.raw`ct = s`), "）。"]),
      displayMath(
        String.raw`\begin{aligned}
ct
&= c\cdot\frac{s}{c}
&&\bigl(\because\ \blkref{def_positive_coupling_tanh}\ \text{の}\ \tanh K_2 = \tfrac{\sinh K_2}{\cosh K_2}\bigr)\\
&= c\left(s\,c^{-1}\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to s,\ z \to c)\bigr)\\
&= s\left(c\,c^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= s
&&\bigl(\because\ c \neq 0\ \text{の逆元の定義}\ c\,c^{-1} = 1\ \text{と乗法の単位元（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 3（左辺）。"]),
      displayMath(
        String.raw`\begin{aligned}
&2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1\\
&= 2(c - s)\cosh K_1 - 2(c + s)\sinh K_1
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(1)}\ (x \to K_2)\ \text{の}\ \cosh x - \sinh x = \exp(-x),\ \cosh x + \sinh x = \exp(x)\bigr)\\
&= 2(c - s)\frac{p + n}{2} - 2(c + s)\frac{p - n}{2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ (x \to K_1)\ \text{と}\ p, n\ \text{の置き方}\bigr)\\
&= (c - s)(p + n) - (c + s)(p - n)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律と}\ \blkref{real_twice_quotient_by_two_is_original}\ \text{を各項へ}\bigr)\\
&= (cp + cn - sp - sn) - (cp - cn + sp - sn)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2cn - 2sp
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律・結合律と}\ x - x = 0\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 4（右辺）。"]),
      displayMath(
        String.raw`\begin{aligned}
&4c\exp(-K_2^*)\sinh\!\left(\frac{e(0)}{2}\right)\\
&= 4c\exp(-K_2^*)\sinh\!\left(K_2^* - K_1\right)
&&\bigl(\because\ \blkref{def_zero_mode_energy}\ \text{の}\ e(0) = 2(K_2^* - K_1)\ \text{と}\ \blkref{real_twice_quotient_by_two_is_original}\bigr)\\
&= 4c\exp(-K_2^*)\,\frac{\exp(K_2^* - K_1) - \exp(-(K_2^* - K_1))}{2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ (x \to K_2^* - K_1)\bigr)\\
&= 2c\left(\exp(-K_2^*)\exp(K_2^* - K_1) - \exp(-K_2^*)\exp(-(K_2^* - K_1))\right)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ 4 = 2\cdot 2\ \text{と}\ \blkref{real_twice_quotient_by_two_is_original}\ \text{、分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2c\left(\exp\!\left(-K_2^* + (K_2^* - K_1)\right) - \exp\!\left(-K_2^* - (K_2^* - K_1)\right)\right)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R})\ \text{を 2 つの項へ}\bigr)\\
&= 2c\left(\exp(-K_1) - \exp(-2K_2^* + K_1)\right)
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律・結合律と}\ x - x = 0\ \text{（}\blkref{set_and_algebra_notation}\text{）を指数へ}\bigr)\\
&= 2c\left(\exp(-K_1) - \exp(-2K_2^*)\exp(K_1)\right)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to -2K_2^*,\ y \to K_1)\ \text{を右辺から左辺へ}\bigr)\\
&= 2c\left(n - t\,p\right)
&&\bigl(\because\ \text{Step 1 と}\ p, n\ \text{の置き方}\bigr)\\
&= 2cn - 2(ct)p
&&\bigl(\because\ \mathbb{R}\ \text{の分配律と乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2cn - 2sp
&&\bigl(\because\ \text{Step 2}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 3 と Step 4 の右端が等しいので主張を得る。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: trace_of_epsilon_V_minus の右辺の二つの底 2exp(−K_2)cosh K_1 と 2exp(K_2)sinh K_1 の差が、零モードの符号つきエネルギー e(0) の sinh(e(0)/2) に正の数 4cosh K_2·exp(−K_2^*) を掛けたものになることを置いた。selection_rule_of_V_minus_off_critical_point で、固有値の側のトレースが持つ因子 2sinh(e(0)/2)（hat_varkappa_factorizes_through_zero_mode）と突き合わせるのに使う。鍵は exp(−2K_2^*) = tanh K_2（第二の双対結合定数の定義）である。数値検証: sagemath/check/difference_of_trace_bases_via_zero_mode_energy/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_difference_of_real_powers_factors_through_difference",
    kind: "claim",
    title: { tex: String.raw`a^m - b^m = (a - b)S \text{ で } S > 0` },
    labels: ["difference_of_real_powers_factors_through_difference"],
    statement: [
      paragraph([
        math(String.raw`a, b \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " とする。",
        math(String.raw`\prod_{j=1}^{m} a`),
        " は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`r_j \to a`),
        "）の有限積、差は ",
        ref("def_real_difference"),
        " の差である。このとき",
      ]),
      displayMath(
        String.raw`\prod_{j=1}^{m} a - \prod_{j=1}^{m} b = (a - b)\,S`,
      ),
      paragraph([
        "を満たす ",
        math(String.raw`S \in \mathbb{R}_{>0}`),
        " が存在する。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`m`),
        " についての帰納法による。",
        math(String.raw`m = 1`),
        " のとき、",
        ref("def_finite_product_of_real_numbers"),
        " の帰納の始まりより ",
        math(String.raw`\prod_{j=1}^{1} a = a`),
        "、",
        math(String.raw`\prod_{j=1}^{1} b = b`),
        " なので、",
        math(String.raw`S := 1 > 0`),
        "（",
        ref("set_and_algebra_notation"),
        " の順序体 ",
        math(String.raw`\mathbb{R}`),
        " で ",
        math(String.raw`0 < 1`),
        "）が ",
        math(String.raw`a - b = (a - b)\cdot 1`),
        " を満たす（",
        math(String.raw`1`),
        " は乗法の単位元）。",
      ]),
      paragraph([
        math(String.raw`m`),
        " で ",
        math(String.raw`S_m \in \mathbb{R}_{>0}`),
        " が ",
        math(String.raw`\prod_{j=1}^{m} a - \prod_{j=1}^{m} b = (a - b)S_m`),
        " を満たすとし、",
        math(String.raw`A := \prod_{j=1}^{m} a`),
        "、",
        math(String.raw`B := \prod_{j=1}^{m} b`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{m+1} a - \prod_{j=1}^{m+1} b
&= A\,a - B\,b
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{の帰納の段と}\ A, B\ \text{の置き方}\bigr)\\
&= a(A - B) + B(a - b)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律・交換律と}\ aB - aB = 0\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= a\bigl((a - b)S_m\bigr) + B(a - b)
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= (a - b)\left(a S_m + B\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律と分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`S_{m+1} := a S_m + B`),
        " とおく。",
        math(String.raw`a > 0`),
        " と ",
        math(String.raw`S_m > 0`),
        " から ",
        math(String.raw`a S_m > 0`),
        "（",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正。",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）、",
        ref("finite_product_of_positive_reals_is_positive"),
        "（",
        math(String.raw`r_j \to b`),
        "）に ",
        math(String.raw`b > 0`),
        " を当てて ",
        math(String.raw`B > 0`),
        " であり、正の数どうしの和は正（同じく順序体の性質）なので ",
        math(String.raw`S_{m+1} > 0`),
        " である。上の鎖より ",
        math(String.raw`S_{m+1}`),
        " が ",
        math(String.raw`m+1`),
        " の場合の主張を満たす。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: trace_of_epsilon_V_minus の右辺 a^{M_col} − b^{M_col} の符号を、底の差 a − b の符号へ帰着させるために置いた。S は a^{m−1} + a^{m−2}b + ⋯ + b^{m−1} に等しいが、和の記号を持ち込まずに帰納法で正の数として作る。数値検証: sagemath/check/difference_of_real_powers_factors_through_difference/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_theorem_selection_rule_of_V_minus_off_critical_point",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`e(0) \neq 0 \text{ での } (-) \text{ の側の選択則}` },
    labels: ["selection_rule_of_V_minus_off_critical_point"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " が ",
        math(String.raw`e(0) \neq 0`),
        " を満たすとする。",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon`),
        " と ",
        math(String.raw`|\epsilon|`),
        " について次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \hat\eta_{(1,\dots,1)} = +1`)],
        [
          math(String.raw`\text{(2)}\quad \hat\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}
\qquad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`),
        ],
        [
          math(String.raw`\text{(3)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}
\iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = -1,
\qquad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}
\iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = +1`),
          "（",
          ref("def_odd_eigenvectors_of_epsilon"),
          " の ",
          math(String.raw`\mathcal{F}^{(-)}`),
          "、",
          ref("def_even_eigenvectors_of_epsilon"),
          " の ",
          math(String.raw`\mathcal{F}^{(+)}`),
          "）。",
        ],
      ]),
      paragraph([
        "冪 ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " は ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (3) と同じく ",
        ref("def_power_of_complex_number"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " の冪（",
        math(String.raw`0 \leq |\epsilon| \leq M_{\mathrm{col}}`),
        " なので指数は ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        " の元）である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`A := 2\exp(-K_2)\cosh K_1,\ B := 2\exp(K_2)\sinh K_1 \in \mathbb{R}`),
        " とおく。",
        ref("real_exp_positive"),
        " より ",
        math(String.raw`\exp(-K_2) > 0`),
        "、",
        math(String.raw`\exp(K_2) > 0`),
        "、",
        ref("cosh_sinh_basic_properties"),
        " (1)（",
        math(String.raw`x \to K_1`),
        "）より ",
        math(String.raw`\cosh K_1 > 0`),
        "、同 (3)（",
        math(String.raw`x \to K_1`),
        "）に ",
        math(String.raw`K_1 > 0`),
        " を当てて ",
        math(String.raw`\sinh K_1 > 0`),
        "、",
        ref("real_zero_less_than_two"),
        " より ",
        math(String.raw`2 > 0`),
        " である。",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`A > 0`),
        "、",
        math(String.raw`B > 0`),
        " である。",
        ref("difference_of_real_powers_factors_through_difference"),
        "（",
        math(String.raw`a \to A,\ b \to B,\ m \to M_{\mathrm{col}}`),
        "）より ",
        math(String.raw`\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B = (A - B)S`),
        " を満たす ",
        math(String.raw`S \in \mathbb{R}_{>0}`),
        " を取る。",
        math(String.raw`s := \sinh(e(0)/2) \in \mathbb{R}`),
        "、",
        math(String.raw`q := 4\cosh K_2\,\exp(-K_2^*)\,S \in \mathbb{R}`),
        " とおく。",
        math(String.raw`4 = 2\cdot 2 > 0`),
        "、",
        math(String.raw`\cosh K_2 > 0`),
        "（",
        ref("cosh_sinh_basic_properties"),
        " (1)）、",
        math(String.raw`\exp(-K_2^*) > 0`),
        "（",
        ref("real_exp_positive"),
        "）、",
        math(String.raw`S > 0`),
        " なので、同じく正の数どうしの積は正であることから ",
        math(String.raw`q > 0`),
        " である。",
        ref("hat_varkappa_factorizes_through_zero_mode"),
        " の ",
        math(String.raw`\hat\varkappa^{\circ} > 0`),
        " を用いる。",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " なので、",
        math(String.raw`\hat{h} \in \{1,-1\} \subset \mathbb{R}`),
        " を ",
        math(String.raw`\hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}`),
        " となるように取る。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`s \neq 0`),
        "）。",
        math(String.raw`e(0)/2 = 0`),
        " と仮定すると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0)
&= 2\cdot\frac{e(0)}{2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to e(0))\ \text{を右辺から左辺へ}\bigr)\\
&= 2\cdot 0
&&\bigl(\because\ \text{仮定}\ e(0)/2 = 0\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 2)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となって ",
        math(String.raw`e(0) \neq 0`),
        " に反するので ",
        math(String.raw`e(0)/2 \neq 0`),
        " である。順序体 ",
        math(String.raw`\mathbb{R}`),
        "（",
        ref("set_and_algebra_notation"),
        "）の三分律より ",
        math(String.raw`e(0)/2 > 0`),
        " か ",
        math(String.raw`e(0)/2 < 0`),
        " である。前者なら ",
        ref("sinh_strictly_increasing"),
        "（",
        math(String.raw`x \to 0,\ y \to e(0)/2`),
        "）と ",
        ref("sinh_zero"),
        " より ",
        math(String.raw`0 = \sinh 0 < s`),
        "、後者なら ",
        ref("sinh_strictly_increasing"),
        "（",
        math(String.raw`x \to e(0)/2,\ y \to 0`),
        "）と ",
        ref("sinh_zero"),
        " より ",
        math(String.raw`s < \sinh 0 = 0`),
        " である。どちらでも ",
        math(String.raw`s \neq 0`),
        " である。",
      ]),
      paragraph(["Step 2（直接計算の側を ", math(String.raw`qs`), " で表す）。"]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B
&= (A - B)\,S
&&\bigl(\because\ S\ \text{の取り方}\bigr)\\
&= \Bigl(4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)\Bigr)S
&&\bigl(\because\ \blkref{difference_of_trace_bases_via_zero_mode_energy}\ \text{と}\ A, B\ \text{の置き方}\bigr)\\
&= \bigl(4\cosh K_2\,\exp(-K_2^*)\,S\bigr)\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= q\,s
&&\bigl(\because\ q, s\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 3（二つのトレースを突き合わせる）。"]),
      displayMath(
        String.raw`\begin{aligned}
(q\,s)_{\mathbb{C}}
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2 を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus}\ \text{と}\ A, B\ \text{の置き方}\bigr)\\
&= \hat\eta_{(1,\dots,1)}\,\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus_via_hat_eigenvalues}\bigr)\\
&= \hat{h}_{\mathbb{C}}\,\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{の取り方}\bigr)\\
&= \bigl(\hat{h}\,\hat\varkappa\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat{h},\ b \to \hat\varkappa)\bigr)\\
&= \Bigl(\hat{h}\,\bigl(\hat\varkappa^{\circ}\cdot 2s\bigr)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_varkappa_factorizes_through_zero_mode}\ \text{(1) と}\ s\ \text{の置き方}\bigr)\\
&= \bigl(\bigl(2\hat{h}\,\hat\varkappa^{\circ}\bigr)s\bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph([
        ref("inclusion_rr_to_cc_is_injective"),
        "（",
        math(String.raw`a \to qs,\ b \to (2\hat{h}\hat\varkappa^{\circ})s`),
        "）より ",
        math(String.raw`q\,s = (2\hat{h}\hat\varkappa^{\circ})s`),
        " である。Step 1 の ",
        math(String.raw`s \neq 0`),
        " より ",
        math(String.raw`s`),
        " は ",
        math(String.raw`\mathbb{R}`),
        " の乗法の逆元 ",
        math(String.raw`s^{-1}`),
        " を持つ（",
        ref("set_and_algebra_notation"),
        "）ので、両辺に右から ",
        math(String.raw`s^{-1}`),
        " を掛けて、乗法の結合律と ",
        math(String.raw`s\,s^{-1} = 1`),
        " より ",
        math(String.raw`q = 2\hat{h}\hat\varkappa^{\circ}`),
        " を得る。",
      ]),
      paragraph([
        "Step 4（(1)）。",
        math(String.raw`\hat{h} = -1`),
        " と仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= 2\hat{h}\hat\varkappa^{\circ}
&&\bigl(\because\ \text{Step 3}\bigr)\\
&= (-1)\bigl(2\hat\varkappa^{\circ}\bigr)
&&\bigl(\because\ \text{仮定}\ \hat{h} = -1\ \text{と}\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= -\bigl(2\hat\varkappa^{\circ}\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to 2\hat\varkappa^{\circ})\bigr)\\
&< 0
&&\bigl(\because\ \blkref{real_negation_of_positive_is_negative}\ (a \to 2\hat\varkappa^{\circ})\ \text{に、}0 < 2\ \text{（}\blkref{real_zero_less_than_two}\text{）と}\ \hat\varkappa^{\circ} > 0\ \text{の積が正であることを当てる}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となる。これは ",
        math(String.raw`q > 0`),
        " に ",
        ref("real_less_than_is_asymmetric"),
        "（",
        math(String.raw`a \to 0,\ b \to q`),
        "）を当てた「",
        math(String.raw`q < 0`),
        " は成り立たない」に反する。",
        math(String.raw`\hat{h} \in \{1,-1\}`),
        " なので ",
        math(String.raw`\hat{h} = 1`),
        " であり、",
        math(String.raw`\hat\eta_{(1,\dots,1)} = \hat{h}_{\mathbb{C}} = 1_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph(["Step 5（(2)）。"]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon
&= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(3)}\bigr)\\
&= 1_{\mathbb{C}}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ \text{(1)}\bigr)\\
&= (-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 6（(3)）。",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)} \iff \hat\eta_\epsilon = -1`),
        " であり、(2) より右辺は ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|} = -1`),
        " と同値である。",
        math(String.raw`\mathcal{F}^{(+)}`),
        " についても ",
        ref("hat_Q_image_sector_by_eta"),
        " (2) と (2) から同じである。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の max_eigenvector_in_even_sector (1)(2) に当たる主張を、(−) の側で e(0) ≠ 0 のもとで置いた。(+) の側は tr(εV^{(+)}) > 0 と ϰ > 0 を比べて符号を決めたが、(−) の側は両辺が同じ因子 sinh(e(0)/2) を持ち、その符号が e(0) の符号で変わる。そこで e(0) の符号で場合を分けず、直接計算の側を q·sinh(e(0)/2)（q > 0、difference_of_real_powers_factors_through_difference と difference_of_trace_bases_via_zero_mode_energy）、固有値の側を (2ĥϰ̂°)·sinh(e(0)/2)（ϰ̂° > 0、hat_varkappa_factorizes_through_zero_mode）と書き、sinh(e(0)/2) ≠ 0 で割って q = 2ĥϰ̂° から ĥ = 1 を出した。e(0) = 0 では両辺が 0 になって ĥ は決まらない。その場合は selection_rule_of_V_minus_at_critical_point で扱う。数値検証: sagemath/check/selection_rule_of_V_minus_off_critical_point/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_selection_rule_of_V_minus_at_critical_point",
    kind: "claim",
    title: { tex: String.raw`e(0) = 0 \text{ での } (-) \text{ の側の選択則}` },
    labels: ["selection_rule_of_V_minus_at_critical_point"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " が ",
        math(String.raw`e(0) = 0`),
        " を満たすとする。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " が ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        " を満たすとし、",
        math(String.raw`\epsilon^\sharp := \epsilon[M_{\mathrm{col}}\to1]`),
        "（",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2) の記号。",
        math(String.raw`\epsilon`),
        " の第 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 成分だけを ",
        math(String.raw`1`),
        " に取り替えたもの）とおく。",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon`),
        " について次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \hat\Lambda_{\epsilon^\sharp} = \hat\Lambda_\epsilon`)],
        [math(String.raw`\text{(2)}\quad \hat\eta_{\epsilon^\sharp} = -\hat\eta_\epsilon`)],
        [
          math(String.raw`\text{(3)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
          " と ",
          math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
          " のちょうど一方が成り立つ（",
          ref("def_odd_eigenvectors_of_epsilon"),
          " の ",
          math(String.raw`\mathcal{F}^{(-)}`),
          "）。",
        ],
      ]),
      paragraph([
        "したがって、どの ",
        math(String.raw`\epsilon' \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " についても、",
        math(String.raw`\epsilon'`),
        " と第 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 成分だけが違うか ",
        math(String.raw`\epsilon'`),
        " 自身である ",
        math(String.raw`\epsilon''`),
        " で、",
        math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
        " かつ ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon''} \subseteq \mathcal{F}^{(-)}`),
        " を満たすものがある。",
      ]),
    ],
    proof: [
      paragraph([
        "(1)。",
        math(String.raw`\delta \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について ",
        math(String.raw`g(\delta) := \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\delta_\mu - \tfrac{1}{2}\right) \in \mathbb{R}`),
        "（",
        ref("def_finite_sum_of_real_numbers"),
        "、",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）とおくと、",
        ref("eigenvalues_of_V_minus"),
        " より ",
        math(String.raw`\hat\Lambda_\delta = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\delta))`),
        " である。",
        ref("def_hat_epsilon"),
        " と仮定より ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0) = 0`),
        "、",
        math(String.raw`\epsilon^\sharp`),
        " の置き方より ",
        math(String.raw`\mu \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " で ",
        math(String.raw`\epsilon^\sharp_\mu = \epsilon_\mu`),
        "、",
        math(String.raw`\epsilon^\sharp_{M_{\mathrm{col}}} = 1`),
        " である。",
        math(String.raw`R := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)`),
        "（",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        "）とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
g(\epsilon^\sharp)
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^\sharp_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr)\\
&= R + 0\cdot\left(1 - \tfrac{1}{2}\right)
&&\bigl(\because\ \mu < M_{\mathrm{col}}\ \text{で}\ \epsilon^\sharp_\mu = \epsilon_\mu,\ \epsilon^\sharp_{M_{\mathrm{col}}} = 1,\ \hat\varepsilon_{M_{\mathrm{col}}} = 0\ \text{と}\ R\ \text{の置き方}\bigr)\\
&= R + 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1 - \tfrac{1}{2})\bigr)\\
&= R + 0\cdot\left(0 - \tfrac{1}{2}\right)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0 - \tfrac{1}{2})\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ R\ \text{の置き方と}\ \epsilon_{M_{\mathrm{col}}} = 0,\ \hat\varepsilon_{M_{\mathrm{col}}} = 0\bigr)\\
&= g(\epsilon)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "なので ",
        math(String.raw`\hat\Lambda_{\epsilon^\sharp} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\epsilon^\sharp)) = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\epsilon)) = \hat\Lambda_\epsilon`),
        " である。",
      ]),
      paragraph([
        "(2)。",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2) に ",
        math(String.raw`\mu \to M_{\mathrm{col}}`),
        " と仮定 ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        " を当てる。",
      ]),
      paragraph([
        "(3)。",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        " で場合を分ける。",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " なら、",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " である。(2) より ",
        math(String.raw`\hat\eta_{\epsilon^\sharp} = -(-1_{\mathbb{C}}) = 1_{\mathbb{C}}`),
        "（",
        ref("double_negation_in_cc"),
        "）は ",
        math(String.raw`-1_{\mathbb{C}}`),
        " と異なるので、",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
        " は成り立たない。",
        math(String.raw`\hat\eta_\epsilon = +1`),
        " なら、",
        math(String.raw`\hat\eta_\epsilon \neq -1`),
        " なので ",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " は成り立たず、(2) より ",
        math(String.raw`\hat\eta_{\epsilon^\sharp} = -1_{\mathbb{C}}`),
        " なので ",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
        " である。（",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " は、実部の ",
        math(String.raw`1 \neq -1`),
        " による。）",
      ]),
      paragraph([
        "最後の主張。",
        math(String.raw`\epsilon'_{M_{\mathrm{col}}} = 0`),
        " なら ",
        math(String.raw`\epsilon \to \epsilon'`),
        " として (3) で ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るほうを ",
        math(String.raw`\epsilon''`),
        " に取る。",
        math(String.raw`\epsilon'_{M_{\mathrm{col}}} = 1`),
        " なら、",
        math(String.raw`\epsilon'`),
        " の第 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 成分だけを ",
        math(String.raw`0`),
        " に取り替えたものを ",
        math(String.raw`\epsilon`),
        " とすると ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        "、",
        math(String.raw`\epsilon^\sharp = \epsilon'`),
        " なので、同じく (3) で ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るほうを ",
        math(String.raw`\epsilon''`),
        " に取る。どちらの場合も (1) より ",
        math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 臨界点 e(0) = 0 では tr(εV^{(−)}) = 0 = η̂_{(1,…,1)}·0 となり、トレースからは η̂_{(1,…,1)} が決まらない（selection_rule_of_V_minus_off_critical_point の Step 3 で s = 0 になる）。代わりに、零モードの成分だけが違う二つの ϵ の固有値が等しく（ε̂_{M_col} = e(0) = 0 なので零モードの項が消える）、ε の符号が逆である（epsilon_eigenvalue_on_hat_Q (2)）ことから、そのちょうど一方が F^{(−)} に入ることを示した。こうして、η̂_{(1,…,1)} を決めなくても、V^{(−)} のどの固有値 Λ̂_ϵ も F^{(−)} の固有ベクトルで実現される。数値検証: sagemath/check/selection_rule_of_V_minus_at_critical_point/。",
      ],
    },
  },
]);
