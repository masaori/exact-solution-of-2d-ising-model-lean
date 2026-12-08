import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * 部「固有値問題」の章「ε の固有値 −1 の側の V^{(−)} とその対角化」。章の中の依存順に並べる。
 * ε の固有値 −1 の固有空間 F^{(−)}、射影 P^{(−)}、H_1^{(−)}・V_1^{(−)}・V^{(−)}、W P^{(−)} = V^{(−)} P^{(−)}、
 * tr(W^n) の二つのセクターへの分解を、(+) の側（章「ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示」）と同じ形で置く。
 */

const MOVED_FROM_NOTE =
  "2026-12-08: 参照用ノート minus_sector_not_adopted.ts の (−) セクターの議論を、いまの (+) の側の記法（章「ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示」）に合わせて書き直して本文へ移した。";

export default defineBlocks([
  {
    id: "heading_chapter_minus_sector_diagonalization",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の側の }V^{(-)}\text{ とその対角化}` },
    labels: [],
  },
  {
    id: "minus_sector_definition_odd_eigenvectors_of_epsilon",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 1 },
    title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の固有ベクトル全体}` },
    labels: ["def_odd_eigenvectors_of_epsilon"],
    lean: ["Ising2D.oddEigenvectors"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を考える。",
        math(String.raw`\varepsilon`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 成分の複素数ベクトルへ ",
        ref("mat_mult"),
        " の通常の行列と数ベクトルの積として作用させ、",
      ]),
      displayMath(
        String.raw`\mathcal{F}^{(-)}
:=\left\{f\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\;\middle|\;\varepsilon f=-f\right\}`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`-f`),
        " は ",
        ref("def_matrix_negation"),
        " の符号反転（",
        math(String.raw`f`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列として読む）である。すなわち ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " は、全スピン反転行列を左から掛けると符号が反転する複素数ベクトルの全体である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " もとはノートのブロック note_transfer_matrix_004_definition_eigenspace_even_of_epsilon_minus_sector_transfer_matrix_004_definition_eigenspace_odd_of_epsilon。def_even_eigenvectors_of_epsilon と同じ形にし、−f の出典 def_matrix_negation を書いた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_H1_minus",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`\text{一般生成子 } H_1^{(-)}` },
    labels: ["def_H1_minus"],
    lean: ["Ising2D.H1minus", "Ising2D.H1minus_eq_add"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とし、各 ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について、",
        ref("def_jordan_wigner_Y_matrices"),
        " と ",
        ref("def_jordan_wigner_Z_matrices"),
        " で定めた具体的な複素行列 ",
        math(String.raw`Y_m,Z_m\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
        math(String.raw`H_1^{(-)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`H_1^{(-)} := \left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_m Z_{m+1}\right) + Y_{M_{\mathrm{col}}} Z_1`,
      ),
      paragraph([
        "と定める。行列の積は ",
        ref("mat_mult"),
        "、有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、和は ",
        ref("def_matrix_sum"),
        " による。",
        ref("def_H1_plus"),
        " の ",
        math(String.raw`H_1^{(+)}`),
        " とは、境界の項 ",
        math(String.raw`Y_{M_{\mathrm{col}}}Z_1`),
        " の符号だけが違う。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートは V_1^{(±)}・H_1^{(±)} を両符号の旧い定義で引いていた。(+) の側の def_H1_plus と同じ形で、境界の項の符号を + にして定めた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_V1_minus",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`V_1^{(-)} \text{ の定義}` },
    labels: ["def_V1_minus"],
    lean: ["Ising2D.V1minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`K_1\in\mathbb{R}_{>0}`),
        "、",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        "、",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i \in \mathbb{C}`),
        " を用いて",
      ]),
      displayMath(
        String.raw`V_1^{(-)} := \exp\!\left(i K_1 H_1^{(-)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "とおく。",
        math(String.raw`\exp`),
        " は ",
        ref("def_exp"),
        " の ",
        math(String.raw`\exp`),
        " である。",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " の略記として、",
        math(String.raw`iK_1H_1^{(-)}`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`i\,(K_1)_{\mathbb{C}}`),
        " による ",
        math(String.raw`H_1^{(-)}`),
        " のスカラー倍 ",
        math(String.raw`\bigl(i\,(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}`),
        "（",
        ref("def_matrix_scalar_multiple"),
        "）と読む。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " (+) の側は V_1^{(+)} を和の形で定めてから指数表示 V1_plus_exponential_representation を主張しているが、(−) の側は H_1^{(−)} を先に定め、指数表示そのものを定義にした（同じ行列で、表示の主張を一つ省くため）。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_commutes_with_H1_minus",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ は } H_1^{(-)} \text{ と可換}` },
    labels: ["epsilon_commutes_with_H1_minus"],
    lean: ["Ising2D.epsilon_commute_H1minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        " について ",
        math(String.raw`\varepsilon H_1^{(-)} = H_1^{(-)}\varepsilon`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`S := \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}`),
        "、",
        math(String.raw`R := Y_{M_{\mathrm{col}}}Z_1`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と書く。",
        math(String.raw`a, b \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について、",
        ref("epsilon_anticommutes_with_jordan_wigner_Y"),
        " より ",
        math(String.raw`\varepsilon Y_a = -(Y_a\varepsilon)`),
        "、",
        ref("epsilon_anticommutes_with_jordan_wigner_Z"),
        " より ",
        math(String.raw`\varepsilon Z_b = -(Z_b\varepsilon)`),
        " だから、",
        ref("product_of_anticommuting_matrices_commutes"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to Y_a,\ Y \to Z_b`),
        "）より ",
        math(String.raw`\varepsilon(Y_aZ_b) = (Y_aZ_b)\varepsilon`),
        " である。とくに ",
        math(String.raw`\varepsilon R = R\varepsilon`),
        " である。",
        math(String.raw`M_{\mathrm{col}} - 1 \geq 1`),
        " なので ",
        ref("commuting_with_finite_sum"),
        "（",
        math(String.raw`X_m \to Y_mZ_{m+1},\ r \to M_{\mathrm{col}}-1`),
        "）より ",
        math(String.raw`\varepsilon S = S\varepsilon`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon H_1^{(-)}
&= \varepsilon\left(S + R\right)
&&(\because\ \blkref{def_H1_minus})\\
&= \varepsilon S + \varepsilon R
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= S\varepsilon + \varepsilon R
&&(\because\ \varepsilon S = S\varepsilon)\\
&= S\varepsilon + R\varepsilon
&&(\because\ \varepsilon R = R\varepsilon)\\
&= \left(S + R\right)\varepsilon
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= H_1^{(-)}\varepsilon
&&(\because\ \blkref{def_H1_minus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (−) の側の H_1^{(−)} について、(+) の側の epsilon_commutes_with_H1_plus と同じ筋で足した。境界の項が和で入るので、commuting_with_difference の代わりに行列の積の分配法則の二行で示す。",
      ],
    },
  },
  {
    id: "minus_sector_claim_V1_restriction_to_odd_eigenspace",
    kind: "claim",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`V_1 \text{ の }\mathcal{F}^{(-)}\text{ への制限}` },
    labels: ["V1_restriction_to_odd_eigenspace"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`V_1`),
        "、",
        ref("def_V1_minus"),
        " の ",
        math(String.raw`V_1^{(-)}`),
        "、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " を考える。任意の ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " について",
      ]),
      displayMath(String.raw`V_1 f = V_1^{(-)} f`),
      paragraph([
        "が成り立つ。積は ",
        ref("mat_mult"),
        " による行列と数ベクトルの積である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        " と書き、",
        math(String.raw`\mathbb{C}^{n}`),
        " の元は ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`n`),
        " 行 1 列の行列として積に入れる。",
        math(String.raw`S := \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}`),
        "、",
        math(String.raw`R := Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        math(String.raw`c := i\,(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）、",
      ]),
      displayMath(String.raw`G := c\left(S - \varepsilon R\right),\qquad G^{(-)} := cH_1^{(-)}
\qquad\left(G, G^{(-)} \in \mathrm{Mat}(n,\mathbb{C})\right)`),
      paragraph([
        "と置く（差は ",
        ref("def_matrix_difference"),
        "）。",
        ref("V1_in_Z_Y_epsilon"),
        " の指数の中の ",
        math(String.raw`Y_1Z_2+\cdots+Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}`),
        " は有限和 ",
        math(String.raw`S`),
        " を表すので ",
        math(String.raw`V_1 = \exp(G)`),
        " であり、",
        ref("def_V1_minus"),
        " の読みより ",
        math(String.raw`V_1^{(-)} = \exp(G^{(-)})`),
        " である。",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " について ",
        math(String.raw`\hat{A} := \mathbf{end}(A)`),
        "（",
        ref("def_end_iso"),
        "）と書き、",
        ref("end_preserves_matrix_exponential"),
        " のとおり ",
        math(String.raw`\hat{A}^{0} := \mathrm{id}_{\mathcal{F}}`),
        "、",
        math(String.raw`\hat{A}^{k+1} := \hat{A}^{k}\circ\hat{A}`),
        "（",
        math(String.raw`k\in\mathbb{Z}_{\geq 0}`),
        "）と定める。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\varepsilon`),
        " は ",
        math(String.raw`R`),
        "、",
        math(String.raw`G`),
        "、",
        math(String.raw`G^{(-)}`),
        " と可換）。",
        ref("epsilon_commutes_with_H1_minus"),
        " の証明で示したとおり ",
        math(String.raw`\varepsilon R = R\varepsilon`),
        " かつ ",
        math(String.raw`\varepsilon S = S\varepsilon`),
        " である（",
        ref("product_of_anticommuting_matrices_commutes"),
        " と ",
        ref("commuting_with_finite_sum"),
        "）。さらに",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon(\varepsilon R)
&= \varepsilon(R\varepsilon)
&&(\because\ \varepsilon R = R\varepsilon)\\
&= (\varepsilon R)\varepsilon
&&(\because\ \blkref{mat_mult_associative})
\end{aligned}`),
      paragraph([
        "なので、",
        ref("commuting_with_difference"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to S,\ W \to \varepsilon R`),
        "）より ",
        math(String.raw`\varepsilon(S - \varepsilon R) = (S - \varepsilon R)\varepsilon`),
        "、",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to S - \varepsilon R`),
        "）より ",
        math(String.raw`\varepsilon G = G\varepsilon`),
        " である。また ",
        ref("epsilon_commutes_with_H1_minus"),
        " と ",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to H_1^{(-)}`),
        "）より ",
        math(String.raw`\varepsilon G^{(-)} = G^{(-)}\varepsilon`),
        " である。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\mathcal{F}^{(-)}`),
        " は ",
        math(String.raw`\varepsilon`),
        " と可換な行列で保たれる）。",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " が ",
        math(String.raw`\varepsilon A = A\varepsilon`),
        " を満たし、",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " とする。",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\varepsilon f = -f`),
        " だから、",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon(Af)
&= (\varepsilon A)f
&&(\because\ \blkref{mat_mult_associative})\\
&= (A\varepsilon)f
&&(\because\ \varepsilon A = A\varepsilon)\\
&= A(\varepsilon f)
&&(\because\ \blkref{mat_mult_associative})\\
&= A(-f)
&&(\because\ \varepsilon f = -f)\\
&= -(Af)
&&(\because\ \blkref{negation_factors_out_of_right_factor})
\end{aligned}`),
      paragraph([
        "であり、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`Af \in \mathcal{F}^{(-)}`),
        " である。Step 1 より、これは ",
        math(String.raw`A \in \{R, G, G^{(-)}\}`),
        " に当てはまる。",
      ]),
      paragraph([
        "Step 3（",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " に対し ",
        math(String.raw`Gf = G^{(-)}f`),
        "）。Step 2 を ",
        math(String.raw`A \to R`),
        " で引いた ",
        math(String.raw`\varepsilon(Rf) = -(Rf)`),
        " を使うと、",
      ]),
      displayMath(String.raw`\begin{aligned}
Gf
&= \bigl(c\left(S - \varepsilon R\right)\bigr)f
&&(\because\ G\ \text{の置き方})\\
&= c\bigl(\left(S - \varepsilon R\right)f\bigr)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= c\bigl(Sf - (\varepsilon R)f\bigr)
&&(\because\ \blkref{matrix_difference_mul_vector}\ \text{を右辺から左辺へ})\\
&= c\bigl(Sf - \varepsilon(Rf)\bigr)
&&(\because\ \blkref{mat_mult_associative})\\
&= c\bigl(Sf - \left(-(Rf)\right)\bigr)
&&(\because\ \varepsilon(Rf) = -(Rf))\\
&= c\bigl(Sf + \left(-\left(-(Rf)\right)\right)\bigr)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= c\bigl(Sf + Rf\bigr)
&&(\because\ \blkref{matrix_double_negation})\\
&= c\bigl(\left(S + R\right)f\bigr)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= c\bigl(H_1^{(-)}f\bigr)
&&(\because\ \blkref{def_H1_minus})\\
&= \bigl(cH_1^{(-)}\bigr)f
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= G^{(-)}f
&&(\because\ G^{(-)}\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "Step 4（",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " と ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " について ",
        math(String.raw`\hat{G}^{k}f = \bigl(\hat{G}^{(-)}\bigr)^{k}f`),
        "）。",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 0`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{G}^{0}f
&= \mathrm{id}_{\mathcal{F}}(f)
&&(\because\ \text{写像の零乗の定義})\\
&= \bigl(\hat{G}^{(-)}\bigr)^{0}f
&&(\because\ \text{写像の零乗の定義})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`k`),
        " で全ての ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " について成り立つとし、",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " を取る。",
        math(String.raw`g := \hat{G}f`),
        " と置くと",
      ]),
      displayMath(String.raw`\begin{aligned}
g
&= Gf
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&= G^{(-)}f
&&(\because\ \text{Step 3})\\
&= \hat{G}^{(-)}f
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})
\end{aligned}`),
      paragraph([
        "であり、Step 2（",
        math(String.raw`A \to G`),
        "）より ",
        math(String.raw`g = Gf \in \mathcal{F}^{(-)}`),
        " である。よって帰納法の仮定を ",
        math(String.raw`g`),
        " に適用でき、",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{G}^{k+1}f
&= \hat{G}^{k}\bigl(\hat{G}f\bigr)
&&(\because\ \hat{G}^{k+1} := \hat{G}^{k}\circ\hat{G})\\
&= \hat{G}^{k}g
&&(\because\ g := \hat{G}f)\\
&= \bigl(\hat{G}^{(-)}\bigr)^{k}g
&&(\because\ \text{帰納法の仮定を}\ g\in\mathcal{F}^{(-)}\ \text{に適用})\\
&= \bigl(\hat{G}^{(-)}\bigr)^{k}\bigl(\hat{G}^{(-)}f\bigr)
&&(\because\ g = \hat{G}^{(-)}f)\\
&= \bigl(\hat{G}^{(-)}\bigr)^{k+1}f
&&(\because\ \bigl(\hat{G}^{(-)}\bigr)^{k+1} := \bigl(\hat{G}^{(-)}\bigr)^{k}\circ\hat{G}^{(-)})
\end{aligned}`),
      paragraph([
        "Step 5（",
        math(String.raw`\exp`),
        " への持ち上げ）。",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " を取り、",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " について部分和 ",
        math(String.raw`T_N := \sum_{k=0}^{N}\frac{1}{k!}\hat{G}^{k}f`),
        "、",
        math(String.raw`T_N^{(-)} := \sum_{k=0}^{N}\frac{1}{k!}\bigl(\hat{G}^{(-)}\bigr)^{k}f`),
        "（",
        math(String.raw`\mathcal{F}`),
        " の元）と置く。Step 4 を各 ",
        math(String.raw`k \in \{0,\dots,N\}`),
        " に適用すると ",
        math(String.raw`T_N = T_N^{(-)}`),
        " である。",
        ref("end_preserves_matrix_exponential"),
        " を ",
        math(String.raw`A \to G`),
        " と ",
        math(String.raw`A \to G^{(-)}`),
        " に適用すると、",
        math(String.raw`\mathcal{F}`),
        " のノルムに関して ",
        math(String.raw`T_N \to \left(\mathbf{end}(\exp(G))\right)(f)`),
        " かつ ",
        math(String.raw`T_N = T_N^{(-)} \to \left(\mathbf{end}(\exp(G^{(-)}))\right)(f)`),
        " である。ここで解析的操作（",
        math(String.raw`\mathbb{C}`),
        " 上の無限級数の極限）へ移行するのはこの箇所だけであり、Step 1〜4 はすべて有限個の元の代数的な等式である。",
        "同じ点列の極限は一意（",
        ref("matrix_norm_triangle_inequality"),
        " (4) の数ベクトル版）なので、",
      ]),
      displayMath(String.raw`\begin{aligned}
V_1f
&= \left(\mathbf{end}(V_1)\right)(f)
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&= \left(\mathbf{end}(\exp(G))\right)(f)
&&(\because\ V_1 = \exp(G))\\
&= \left(\mathbf{end}(\exp(G^{(-)}))\right)(f)
&&(\because\ \text{同じ点列}\ T_N\ \text{の極限の一意性、}\blkref{matrix_norm_triangle_inequality}\ (4))\\
&= \left(\mathbf{end}\bigl(V_1^{(-)}\bigr)\right)(f)
&&(\because\ V_1^{(-)} = \exp(G^{(-)}))\\
&= V_1^{(-)}f
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「セクター上での V_1 の置き換え」（V_1P^{(±)} = V_1^{(±)}P^{(±)}）は (+) の側の V1_restriction_to_eigenspaces を両符号で引くだけで、(−) の側の証明が無かった。ここで (+) の側の V1_restriction_to_eigenspaces と同じ筋（ε との可換性、F^{(−)} の不変性、生成子の一致、冪の一致、級数の極限）で証明を与えた。生成子の一致は数ベクトルの上の一続きの鎖にし、極限の一意性は matrix_norm_triangle_inequality (4) を引いた。主張は end の制限ではなく行列と数ベクトルの積の等式で述べた（end_agrees_with_matrix_vector_product で同じこと）。",
      ],
    },
  },
  {
    id: "minus_sector_definition_epsilon_minus_projector",
    kind: "definition",
    lean: ["Ising2D.epsProjMinus"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`\mathcal{F}^{(-)} \text{ への射影子 } P^{(-)}` },
    labels: ["def_epsilon_minus_projector"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(
        String.raw`P^{(-)} := \tfrac{1}{2}\left(I - \varepsilon\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と定める。ここで ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、差は ",
        ref("def_matrix_difference"),
        "、スカラー ",
        math(String.raw`\tfrac12`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含で実数 ",
        math(String.raw`\tfrac12`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートは P^{(±)} = (1/2)(I ± ε) を def_epsilon_projectors の両符号の旧い定義として引いていた。(+) の側の def_epsilon_projectors と同じ形で、符号を − にして定めた。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_properties",
    kind: "claim",
    lean: ["Ising2D.epsProjMinus_sq", "Ising2D.epsProjMinus_mulVec_mem", "Ising2D.epsProjMinus_mulVec_eq_self", "Ising2D.epsProjMinus_image"],
    title: { tex: String.raw`P^{(-)} \text{ の性質}` },
    labels: ["epsilon_minus_projector_properties"],
    statement: [
      paragraph([
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " について、次の二つが成り立つ。ここで ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について ",
        math(String.raw`X^2 := XX`),
        " と書く。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \left(P^{(-)}\right)^2 = P^{(-)}`)],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,P^{(-)} := \left\{P^{(-)}x \;\middle|\; x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\right\} = \mathcal{F}^{(-)}`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " と書き、",
        math(String.raw`\mathbb{C}^{n}`),
        " の元は ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`n`),
        " 行 1 列の行列として積に入れる。スカラー ",
        math(String.raw`\tfrac{1}{2},\ \tfrac{1}{4},\ 2`),
        " は、",
        ref("inclusion_rr_to_cc"),
        " の包含で実数 ",
        math(String.raw`\tfrac{1}{2},\ \tfrac{1}{4},\ 2`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元であり、以下の数の等式はすべて ",
        math(String.raw`\mathbb{C}`),
        " の中の等式である。",
        math(String.raw`J := I + (-\varepsilon)`),
        " と置くと、",
        ref("matrix_difference_is_sum_with_negation"),
        " より ",
        math(String.raw`I - \varepsilon = J`),
        " である。",
      ]),
      paragraph(["(1)"]),
      displayMath(
        String.raw`\begin{aligned}
\left(P^{(-)}\right)^2
&= P^{(-)}P^{(-)}
   \quad (\because X^2 := XX) \\
&= \left(\tfrac{1}{2}J\right)\left(\tfrac{1}{2}J\right)
   \quad (\because \blkref{def_epsilon_minus_projector}\ \text{と}\ I - \varepsilon = J) \\
&= \tfrac{1}{2}\left(J\left(\tfrac{1}{2}J\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(\tfrac{1}{2}\left(JJ\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(\tfrac{1}{2}\cdot\tfrac{1}{2}\right)\left(JJ\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \tfrac{1}{4}\left(JJ\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac{1}{2}\cdot\tfrac{1}{2} = \tfrac{1}{4}) \\
&= \tfrac{1}{4}\left(IJ + (-\varepsilon)J\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \tfrac{1}{4}\left(\left(II + I(-\varepsilon)\right) + \left((-\varepsilon)I + (-\varepsilon)(-\varepsilon)\right)\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{を二つの積へ同時に適用}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon)I + (-\varepsilon)(-\varepsilon)\right)\right)
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を}\ II,\ I(-\varepsilon)\ \text{へ同時に適用}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + (-\varepsilon)(-\varepsilon)\right)\right)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + \left(-\left(\varepsilon(-\varepsilon)\right)\right)\right)\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + \left(-\left(-\left(\varepsilon\varepsilon\right)\right)\right)\right)\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + \varepsilon\varepsilon\right)\right)
   \quad (\because \blkref{matrix_double_negation}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + I\right)\right)
   \quad (\because \varepsilon\varepsilon = \varepsilon^2 = I,\ \blkref{epsilon_square_and_eigenvalues}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left(I + (-\varepsilon)\right)\right)
   \quad (\because \blkref{matrix_sum_is_commutative}) \\
&= \tfrac{1}{4}\left(2\left(I + (-\varepsilon)\right)\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{と}\ \blkref{def_matrix_scalar_multiple}\ \text{により成分ごとに}\ z + z = 2z) \\
&= \left(\tfrac{1}{4}\cdot 2\right)\left(I + (-\varepsilon)\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \tfrac{1}{2}\left(I + (-\varepsilon)\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac{1}{4}\cdot 2 = \tfrac{1}{2}) \\
&= \tfrac{1}{2}\left(I - \varepsilon\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}\ \text{を右辺から左辺へ}) \\
&= P^{(-)}
   \quad (\because \blkref{def_epsilon_minus_projector})
\end{aligned}`,
      ),
      paragraph([
        "(2) ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\mathcal{F}^{(-)} = \{f \in \mathbb{C}^{n} \mid \varepsilon f = -f\}`),
        " である。",
      ]),
      paragraph([
        math(String.raw`(\subseteq)`),
        " ",
        math(String.raw`y \in \mathrm{im}\,P^{(-)}`),
        " とすると、ある ",
        math(String.raw`x\in\mathbb{C}^{n}`),
        " について ",
        math(String.raw`y = P^{(-)}x`),
        " と書ける。このとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(-)}y
&= P^{(-)}\left(P^{(-)}x\right)
   \quad (\because y = P^{(-)}x) \\
&= \left(P^{(-)}P^{(-)}\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(P^{(-)}\right)^2x
   \quad (\because X^2 := XX) \\
&= P^{(-)}x
   \quad (\because \text{(1)}) \\
&= y
   \quad (\because y = P^{(-)}x)
\end{aligned}`,
      ),
      paragraph(["であり、これを使うと"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(P^{(-)} y\right)
   \quad (\because \text{上の等式 } P^{(-)}y = y) \\
&= \varepsilon\left(\left(\tfrac{1}{2}J\right) y\right)
   \quad (\because \blkref{def_epsilon_minus_projector}\ \text{と}\ I - \varepsilon = J) \\
&= \varepsilon\left(\tfrac{1}{2}\left(J y\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(\varepsilon\left(J y\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon J\right) y\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon I + \varepsilon(-\varepsilon)\right) y\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + \varepsilon(-\varepsilon)\right) y\right)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + \left(-\left(\varepsilon\varepsilon\right)\right)\right) y\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + (-I)\right) y\right)
   \quad (\because \varepsilon\varepsilon = \varepsilon^2 = I,\ \blkref{epsilon_square_and_eigenvalues}) \\
&= \tfrac{1}{2}\left(\left((-I) + \varepsilon\right) y\right)
   \quad (\because \blkref{matrix_sum_is_commutative}) \\
&= \tfrac{1}{2}\left(\left((-I) + \left(-(-\varepsilon)\right)\right) y\right)
   \quad (\because \blkref{matrix_double_negation}\ \text{を右辺から左辺へ}) \\
&= \tfrac{1}{2}\left(\left(-\left(I + (-\varepsilon)\right)\right) y\right)
   \quad (\because \blkref{negation_distributes_over_matrix_sum}\ \text{を右辺から左辺へ}) \\
&= \tfrac{1}{2}\left(-\left(J y\right)\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{negation_factors_out_of_left_factor}) \\
&= -\left(\tfrac{1}{2}\left(J y\right)\right)
   \quad (\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= -\left(\left(\tfrac{1}{2}J\right) y\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= -\left(P^{(-)}y\right)
   \quad (\because I - \varepsilon = J\ \text{と}\ \blkref{def_epsilon_minus_projector}) \\
&= -y
   \quad (\because \text{上の等式 } P^{(-)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "となる。よって ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " により ",
        math(String.raw`y \in \mathcal{F}^{(-)}`),
        " である。",
      ]),
      paragraph([
        math(String.raw`(\supseteq)`),
        " ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " とする。",
        ref("def_odd_eigenvectors_of_epsilon"),
        " により ",
        math(String.raw`\varepsilon f = -f`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(-)} f
&= \left(\tfrac{1}{2}\left(I - \varepsilon\right)\right) f
   \quad (\because \blkref{def_epsilon_minus_projector}) \\
&= \tfrac{1}{2}\left(\left(I - \varepsilon\right) f\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(If - \varepsilon f\right)
   \quad (\because \blkref{matrix_difference_mul_vector}\ \text{を右辺から左辺へ}) \\
&= \tfrac{1}{2}\left(f - \varepsilon f\right)
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \tfrac{1}{2}\left(f - (-f)\right)
   \quad (\because \text{仮定 } \varepsilon f = -f) \\
&= \tfrac{1}{2}\left(f + \left(-(-f)\right)\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \tfrac{1}{2}\left(f + f\right)
   \quad (\because \blkref{matrix_double_negation}) \\
&= \tfrac{1}{2}\left(2f\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{と}\ \blkref{def_matrix_scalar_multiple}\ \text{により成分ごとに}\ z + z = 2z) \\
&= \left(\tfrac{1}{2}\cdot 2\right)f
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\,f
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac{1}{2}\cdot 2 = 1) \\
&= f
   \quad (\because \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "となる。よって ",
        math(String.raw`f = P^{(-)}f`),
        " であり、",
        math(String.raw`\mathrm{im}\,P^{(-)}`),
        " の定義（",
        math(String.raw`x := f`),
        " と取る）により ",
        math(String.raw`f \in \mathrm{im}\,P^{(-)}`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の epsilon_projector_properties と同じ二つの性質を P^{(−)} について足した（ノートは両符号の旧い主張を引いていた）。鎖は (+) の側と同じ順で、差 I − ε を和 I + (−ε) に直し、符号反転の出し入れ（negation_factors_out_of_left_factor・negation_factors_out_of_right_factor・matrix_double_negation・negation_distributes_over_matrix_sum・scalar_multiple_of_negated_matrix）の行を足した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_projectors_sum_to_identity",
    kind: "claim",
    lean: ["Ising2D.epsilon_projectors_sum_to_identity"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`P^{(+)} + P^{(-)} = I` },
    labels: ["epsilon_projectors_sum_to_identity"],
    statement: [
      paragraph([
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " と ",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " について",
      ]),
      displayMath(String.raw`P^{(+)} + P^{(-)} = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
      paragraph(["が成り立つ。和は ", ref("def_matrix_sum"), " による。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " と書く。",
        math(String.raw`\tfrac12,\ 2`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含で写した ",
        math(String.raw`\mathbb{C}`),
        " の元である。任意の ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        " について、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(P^{(+)} + P^{(-)}\right)_{kl}
&= \left(P^{(+)}\right)_{kl} + \left(P^{(-)}\right)_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \left(\tfrac12\left(I + \varepsilon\right)\right)_{kl} + \left(\tfrac12\left(I - \varepsilon\right)\right)_{kl}
&&(\because\ \blkref{def_epsilon_projectors}\ \text{と}\ \blkref{def_epsilon_minus_projector})\\
&= \tfrac12\left(I + \varepsilon\right)_{kl} + \tfrac12\left(I - \varepsilon\right)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \tfrac12\left(I_{kl} + \varepsilon_{kl}\right) + \tfrac12\left(I - \varepsilon\right)_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \tfrac12\left(I_{kl} + \varepsilon_{kl}\right) + \tfrac12\left(I_{kl} - \varepsilon_{kl}\right)
&&(\because\ \blkref{def_matrix_difference})\\
&= \tfrac12\Bigl(\left(I_{kl} + \varepsilon_{kl}\right) + \left(I_{kl} - \varepsilon_{kl}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&= \tfrac12\left(I_{kl} + I_{kl}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律・可換律と}\ \varepsilon_{kl} - \varepsilon_{kl} = 0)\\
&= \tfrac12\left(2I_{kl}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律と}\ 1 + 1 = 2)\\
&= \left(\tfrac12\cdot 2\right)I_{kl}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= I_{kl}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac12\cdot 2 = 1)
\end{aligned}`),
      paragraph(["全ての成分が一致するので主張を得る。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「分配関数の偶奇セクター分解」の Step 1 が引いていた旧 epsilon_projector_properties (3) の P^{(+)} + P^{(−)} = I を、成分の鎖で独立に示した（(+) の側の epsilon_projector_properties からは 2026-09-26 に外されている）。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_epsilon_commuting_matrix",
    kind: "claim",
    lean: ["Ising2D.commute_epsProjMinus_of_commute_epsilon"],
    title: { tex: String.raw`\varepsilon \text{ と可換な行列は } P^{(-)} \text{ とも可換}` },
    labels: ["epsilon_minus_projector_commutes_with_epsilon_commuting_matrix"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " を用いる。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " が ",
        math(String.raw`\varepsilon X = X\varepsilon`),
        " を満たすならば、",
      ]),
      displayMath(String.raw`P^{(-)}X = XP^{(-)}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。スカラー ",
        math(String.raw`\tfrac{1}{2}`),
        " は、",
        ref("inclusion_rr_to_cc"),
        " の包含で実数 ",
        math(String.raw`\tfrac{1}{2}`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元である。",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}X
&= \left(\tfrac{1}{2}\left(I - \varepsilon\right)\right)X
&&(\because\ \blkref{def_epsilon_minus_projector})\\
&= \left(\tfrac{1}{2}\left(I + (-\varepsilon)\right)\right)X
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= \tfrac{1}{2}\left(\left(I + (-\varepsilon)\right)X\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= \tfrac{1}{2}\left(IX + (-\varepsilon)X\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= \tfrac{1}{2}\left(X + (-\varepsilon)X\right)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \tfrac{1}{2}\left(X + \left(-(\varepsilon X)\right)\right)
&&(\because\ \blkref{negation_factors_out_of_left_factor})\\
&= \tfrac{1}{2}\left(X + \left(-(X\varepsilon)\right)\right)
&&(\because\ \text{仮定}\ \varepsilon X = X\varepsilon)\\
&= \tfrac{1}{2}\left(X + X(-\varepsilon)\right)
&&(\because\ \blkref{negation_factors_out_of_right_factor}\ \text{を右辺から左辺へ})\\
&= \tfrac{1}{2}\left(XI + X(-\varepsilon)\right)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= \tfrac{1}{2}\left(X\left(I + (-\varepsilon)\right)\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= X\left(\tfrac{1}{2}\left(I + (-\varepsilon)\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= X\left(\tfrac{1}{2}\left(I - \varepsilon\right)\right)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= XP^{(-)}
&&(\because\ \blkref{def_epsilon_minus_projector})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の epsilon_projector_commutes_with_epsilon_commuting_matrix と同じ鎖を P^{(−)} について足した（ノートは「I + ε を I − ε に替えた同じ鎖」と散文で引いていた）。差を和と符号反転に直す行を足した。",
      ],
    },
  },
  {
    id: "minus_sector_definition_V1_minus_square_root",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`V_1^{(-)} \text{ の平方根として用いる行列}` },
    labels: ["def_V1_minus_square_root"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`K_1\in\mathbb{R}_{>0}\subset\mathbb{C}`),
        " と ",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いて",
      ]),
      displayMath(
        String.raw`\left(V_1^{(-)}\right)^{1/2}
:= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(-)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`i`),
        " と ",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " の読みは ",
        ref("def_V1_plus_square_root"),
        " と同じ（",
        ref("def_complex_quotient"),
        " の商。",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        "）であり、",
        math(String.raw`\tfrac{i}{2} K_1 H_1^{(-)}`),
        " は、",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`\tfrac{i}{2}(K_1)_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        " の略記）による ",
        math(String.raw`H_1^{(-)}`),
        " のスカラー倍 ",
        math(String.raw`\bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}`),
        " と読む。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「分配関数の偶奇セクター分解」が (V_1^{(±)})^{1/2} := exp((1/2)iK_1H_1^{(±)}) として主張の中に置いていた定義を、(+) の側の def_V1_plus_square_root と同じ形で独立させた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_V_minus",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`V^{(-)} := \left(V_1^{(-)}\right)^{1/2} V_2 \left(V_1^{(-)}\right)^{1/2}` },
    labels: ["def_V_minus"],
    statement: [
      paragraph([
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " と ",
        ref("V2_exponential_representation"),
        " の ",
        math(String.raw`V_2 = (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^* H_2\right)`),
        " を用いて",
      ]),
      displayMath(
        String.raw`V^{(-)} := \left(\left(V_1^{(-)}\right)^{1/2} V_2\right) \left(V_1^{(-)}\right)^{1/2}
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "積は ",
        ref("mat_mult"),
        " による。",
        ref("mat_mult_associative"),
        " より括弧の付け方によらず同じ行列なので、以後括弧を省いて ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2} V_2 \left(V_1^{(-)}\right)^{1/2}`),
        " とも書く。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " (+) の側の def_V_plus と同じ形にした。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_commutes_with_V1_minus_square_root",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ は } \left(V_1^{(-)}\right)^{1/2} \text{ と可換}` },
    labels: ["epsilon_commutes_with_V1_minus_square_root"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " について ",
        math(String.raw`\varepsilon \left(V_1^{(-)}\right)^{1/2} = \left(V_1^{(-)}\right)^{1/2}\varepsilon`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`c := \tfrac{i}{2}\,(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）と置く。",
        ref("epsilon_commutes_with_H1_minus"),
        " と ",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to H_1^{(-)}`),
        "）より ",
        math(String.raw`\varepsilon\bigl(cH_1^{(-)}\bigr) = \bigl(cH_1^{(-)}\bigr)\varepsilon`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon \left(V_1^{(-)}\right)^{1/2}
&= \varepsilon\exp\bigl(cH_1^{(-)}\bigr)
&&(\because\ \blkref{def_V1_minus_square_root})\\
&= \exp\bigl(cH_1^{(-)}\bigr)\varepsilon
&&(\because\ \blkref{commuting_matrix_commutes_with_exp}\ (A \to \varepsilon,\ B \to cH_1^{(-)}))\\
&= \left(V_1^{(-)}\right)^{1/2}\varepsilon
&&(\because\ \blkref{def_V1_minus_square_root})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の epsilon_commutes_with_V1_plus_square_root と同じ鎖を (V_1^{(−)})^{1/2} について足した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_V2",
    kind: "claim",
    lean: ["Ising2D.epsProjMinus_commute_V2"],
    title: { tex: String.raw`P^{(-)} \text{ は } V_2 \text{ と可換}` },
    labels: ["epsilon_minus_projector_commutes_with_V2"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_transfer_matrix"),
        " の ",
        math(String.raw`V_2`),
        "（結合定数 ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        "）について ",
        math(String.raw`P^{(-)}V_2 = V_2P^{(-)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
P^{(-)}V_2
&= V_2P^{(-)}
&&(\because\ \blkref{epsilon_minus_projector_commutes_with_epsilon_commuting_matrix}\ (X \to V_2),\ \text{その仮定は}\ \blkref{epsilon_commutes_with_V2})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: ["2026-12-08: (+) の側の epsilon_projector_commutes_with_V2 と同じ一行を P^{(−)} について足した。"],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_V1_minus_square_root",
    kind: "claim",
    title: { tex: String.raw`P^{(-)} \text{ は } \left(V_1^{(-)}\right)^{1/2} \text{ と可換}` },
    labels: ["epsilon_minus_projector_commutes_with_V1_minus_square_root"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " について ",
        math(String.raw`P^{(-)}\left(V_1^{(-)}\right)^{1/2} = \left(V_1^{(-)}\right)^{1/2}P^{(-)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
P^{(-)}\left(V_1^{(-)}\right)^{1/2}
&= \left(V_1^{(-)}\right)^{1/2}P^{(-)}
&&(\because\ \blkref{epsilon_minus_projector_commutes_with_epsilon_commuting_matrix}\ (X \to \left(V_1^{(-)}\right)^{1/2}),\ \text{その仮定は}\ \blkref{epsilon_commutes_with_V1_minus_square_root})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: ["2026-12-08: (+) の側の epsilon_projector_commutes_with_V1_plus_square_root と同じ一行を P^{(−)} について足した。"],
    },
  },
  {
    id: "minus_sector_claim_symmetrized_transfer_matrix_on_minus_sector",
    kind: "claim",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`W P^{(-)} = V^{(-)}P^{(-)}` },
    labels: ["symmetrized_transfer_matrix_on_minus_sector"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"), " の ", math(String.raw`W`),
        "、", ref("def_epsilon_minus_projector"), " の ", math(String.raw`P^{(-)}`),
        "、", ref("def_V_minus"), " の ", math(String.raw`V^{(-)}`),
        "（いずれも ", math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`), " の元）",
        "について、次が成り立つ。",
      ]),
      displayMath(String.raw`W P^{(-)} = V^{(-)}P^{(-)}`),
    ],
    proof: [
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`), "、",
        math(String.raw`B:=V_1^{1/2}`), "（", ref("def_transfer_matrix_square_root"), "）、",
        math(String.raw`C:=\left(V_1^{(-)}\right)^{1/2}`), "（", ref("def_V1_minus_square_root"), "）、",
        math(String.raw`P:=P^{(-)}`), " と書く。",
        math(String.raw`\mathbb{C}^{n}`), " の元は ", ref("mat_mult"),
        " のとおり ", math(String.raw`n`), " 行 1 列の行列として積に入れる。",
        math(String.raw`V_1'\in\mathrm{Mat}(n,\mathbb{C})`), " を、",
        ref("def_transfer_matrix"), " の ", math(String.raw`V_1`),
        " を結合定数 ", math(String.raw`\tfrac12 K_1\in\mathbb{R}_{>0}`), " で作った行列とする。",
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        " は ", ref("def_transfer_matrix_square_root"), " のもの、",
        math(String.raw`H_1^{(-)}`), " は ", ref("def_H1_minus"), " のもの、",
        math(String.raw`\mathcal F^{(-)}`), " は ", ref("def_odd_eigenvectors_of_epsilon"),
        " のもので、",
        "実数 ", math(String.raw`\tfrac12,\ K_1,\ \tfrac12K_1`), " は、行列のスカラー倍に入るときは ",
        ref("inclusion_rr_to_cc"), " の包含で写した ", math(String.raw`\mathbb{C}`),
        " の元を同じ記号で書く（下の第一の鎖の後ろから 3〜6 行目の 4 行だけは、包含を ", math(String.raw`(\tfrac12)_{\mathbb{C}},\ (K_1)_{\mathbb{C}}`), " と書く）。",
        "任意の ", math(String.raw`f\in\mathcal F^{(-)}`), " について",
      ]),
      displayMath(String.raw`\begin{aligned}
Bf
&=\exp\!\left(\tfrac12 K_1 D\right)f
  &&(\because\ \blkref{def_transfer_matrix_square_root})\\
&=V_1'f
  &&(\because\ \blkref{first_transfer_matrix_pauli_form}\ (K_1\to\tfrac12K_1))\\
&=\exp\!\left(i\left(\tfrac12K_1\right)H_1^{(-)}\right)f
  &&(\because\ \blkref{V1_restriction_to_odd_eigenspace}\ (K_1\to\tfrac12K_1),\ f\in\mathcal F^{(-)}\text{。右辺の行列は}\ \blkref{def_V1_minus}\ (K_1\to\tfrac12K_1))\\
&=\exp\!\left(\Bigl(i\bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}(K_1)_{\mathbb{C}}\bigr)\Bigr)H_1^{(-)}\right)f
  &&(\because\ \blkref{real_inclusion_preserves_product}\ (a\to\tfrac12,\ b\to K_1\text{。右辺から左辺へ})\text{。実数の積 }\tfrac12K_1\text{ の像は像どうしの }\mathbb{C}\text{ の積})\\
&=\exp\!\left(\Bigl(\bigl(i\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)f
  &&(\because\ \mathbb{C}\ \text{の積の結合律 }\blkref{complex_numbers_form_a_field})\\
&=\exp\!\left(\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)f
  &&(\because\ \blkref{real_inclusion_of_one_half_is_inverse_of_two})\\
&=\exp\!\left(\Bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)f
  &&(\because\ \blkref{def_complex_quotient}\ (z\to i,\ w\to2_{\mathbb{C}})\ \text{を右辺から左辺へ。}2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{は}\ \blkref{def_V1_plus_square_root}\ \text{の読み})\\
&=\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)f
  &&(\because\ \blkref{def_V1_minus_square_root}\ \text{の読み（}\mathbb{C}\ \text{の元}\ \tfrac{i}{2}(K_1)_{\mathbb{C}}\ \text{によるスカラー倍）})\\
&=Cf
  &&(\because\ \blkref{def_V1_minus_square_root}).
\end{aligned}`),
      paragraph([
        "任意の ", math(String.raw`x\in\mathbb C^{n}`), " について、",
        ref("epsilon_minus_projector_properties"), " (2) より ",
        math(String.raw`Px\in\mathcal F^{(-)}`), " なので、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\mathbf{end}(BP)\right)(x)
&=(BP)x
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&=B(Px)
  &&(\because\ \blkref{mat_mult_associative})\\
&=C(Px)
  &&(\because\ \text{上の }Bf=Cf\text{ を }f\to Px\text{ で})\\
&=(CP)x
  &&(\because\ \blkref{mat_mult_associative})\\
&=\left(\mathbf{end}(CP)\right)(x)
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product}).
\end{aligned}`),
      paragraph([
        "これがすべての ", math(String.raw`x\in\mathbb C^{n}`), " で成り立つので、",
        math(String.raw`\mathcal F = \mathbb C^{n}`), " 上の写像として ",
        math(String.raw`\mathbf{end}(BP)=\mathbf{end}(CP)`), " であり、",
        ref("end_is_algebra_isomorphism"), " (1) の単射性より ",
        math(String.raw`BP=CP`), " である。これと ",
        ref("epsilon_minus_projector_commutes_with_V1_minus_square_root"), " の ",
        math(String.raw`PC=CP`), "、",
        ref("epsilon_minus_projector_commutes_with_V2"), " の ",
        math(String.raw`PV_2=V_2P`), " を用いると、",
      ]),
      displayMath(String.raw`\begin{aligned}
WP
&=\left((BV_2)B\right)P &&(\because\ \blkref{def_symmetrized_transfer_matrix})\\
&=(BV_2)(BP) &&(\because\ \blkref{mat_mult_associative})\\
&=(BV_2)(CP) &&(\because\ BP=CP)\\
&=(BV_2)(PC) &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&=\left((BV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(B(V_2P)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(B(PV_2)\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V2})\\
&=\left((BP)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left((CP)V_2\right)C &&(\because\ BP=CP)\\
&=\left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V2})\\
&=\left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=(CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&=(CV_2)(CP) &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&=\left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&=V^{(-)}P &&(\because\ \blkref{def_V_minus}).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「セクター上での V_1 の置き換え」（V_1P^{(±)} = V_1^{(±)}P^{(±)}）とその冪への反復は、非対称な V_1V_2 で述べていた。いまの (+) の側は対称化した W で symmetrized_transfer_matrix_on_sectors を述べるので、それと同じ三つの鎖（Bf = Cf、BP = CP、WP = V^{(−)}P の十六等号）で書き直した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_projector_commutes_with_V_plus",
    kind: "claim",
    lean: ["Ising2D.epsProjPlus_commute_VPlusOfTransfer"],
    title: { tex: String.raw`P^{(+)} \text{ は } V^{(+)} \text{ と可換}` },
    labels: ["epsilon_projector_commutes_with_V_plus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " と ",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        " について ",
        math(String.raw`P^{(+)}V^{(+)} = V^{(+)}P^{(+)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`C := \left(V_1^{(+)}\right)^{1/2}`),
        "（",
        ref("def_V1_plus_square_root"),
        "）、",
        math(String.raw`P := P^{(+)}`),
        " と書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
PV^{(+)}
&= P\left((CV_2)C\right) &&(\because\ \blkref{def_V_plus})\\
&= \left(P(CV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((PC)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((CP)V_2\right)C &&(\because\ \blkref{epsilon_projector_commutes_with_V1_plus_square_root})\\
&= \left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_projector_commutes_with_V2})\\
&= \left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(CP) &&(\because\ \blkref{epsilon_projector_commutes_with_V1_plus_square_root})\\
&= \left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&= V^{(+)}P &&(\because\ \blkref{def_V_plus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: tr(W^n) のセクター分解で W^nP^{(+)} = (V^{(+)})^nP^{(+)} を冪へ運ぶのに要るので足した。ノートの「セクター上での置き換えを転送行列の積の冪へ反復」が「P は V_1, V_2 と可換なので (V_1V_2)^n とも可換」と散文で済ませていた段に当たる。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_V_minus",
    kind: "claim",
    title: { tex: String.raw`P^{(-)} \text{ は } V^{(-)} \text{ と可換}` },
    labels: ["epsilon_minus_projector_commutes_with_V_minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)}`),
        " について ",
        math(String.raw`P^{(-)}V^{(-)} = V^{(-)}P^{(-)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`C := \left(V_1^{(-)}\right)^{1/2}`),
        "（",
        ref("def_V1_minus_square_root"),
        "）、",
        math(String.raw`P := P^{(-)}`),
        " と書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
PV^{(-)}
&= P\left((CV_2)C\right) &&(\because\ \blkref{def_V_minus})\\
&= \left(P(CV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((PC)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((CP)V_2\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&= \left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V2})\\
&= \left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(CP) &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&= \left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&= V^{(-)}P &&(\because\ \blkref{def_V_minus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: epsilon_projector_commutes_with_V_plus と同じ鎖を (−) の側で足した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_matrix_power_agrees_on_image_of_commuting_idempotent",
    kind: "claim",
    lean: ["Ising2D.matrix_power_agrees_on_image_of_commuting_idempotent"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 4 },
    title: { text: "射影の像の上で一致する行列の冪" },
    labels: ["matrix_power_agrees_on_image_of_commuting_idempotent"],
    statement: [
      paragraph([
        math(String.raw`d \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`X, Y, P \in \mathrm{Mat}(d,\mathbb{C})`),
        " が",
      ]),
      displayMath(String.raw`PP = P,\qquad PY = YP,\qquad XP = YP`),
      paragraph([
        "を満たすとする。積は ",
        ref("mat_mult"),
        "、冪は ",
        ref("def_exp"),
        " (1) の ",
        math(String.raw`A^0 := I_{\mathrm{Mat}(d,\mathbb{C})}`),
        "、",
        math(String.raw`A^{k+1} := A^kA`),
        " による。このとき任意の ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " について",
      ]),
      displayMath(String.raw`X^{k}P = Y^{k}P`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`I := I_{\mathrm{Mat}(d,\mathbb{C})}`),
        " と書く。",
        math(String.raw`k = 0`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
X^{0}P
&= IP &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ X^0 := I)\\
&= Y^{0}P &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ Y^0 := I)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`k`),
        " で成り立つとすると、",
      ]),
      displayMath(String.raw`\begin{aligned}
X^{k+1}P
&= \left(X^{k}X\right)P &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ X^{k+1} := X^kX)\\
&= X^{k}(XP) &&(\because\ \blkref{mat_mult_associative})\\
&= X^{k}(YP) &&(\because\ XP = YP)\\
&= X^{k}\left(Y(PP)\right) &&(\because\ PP = P)\\
&= X^{k}\left((YP)P\right) &&(\because\ \blkref{mat_mult_associative})\\
&= X^{k}\left((PY)P\right) &&(\because\ PY = YP)\\
&= X^{k}\left(P(YP)\right) &&(\because\ \blkref{mat_mult_associative})\\
&= \left(X^{k}P\right)(YP) &&(\because\ \blkref{mat_mult_associative})\\
&= \left(Y^{k}P\right)(YP) &&(\because\ \text{帰納法の仮定})\\
&= Y^{k}\left(P(YP)\right) &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k}\left((PY)P\right) &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k}\left((YP)P\right) &&(\because\ PY = YP)\\
&= Y^{k}\left(Y(PP)\right) &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k}(YP) &&(\because\ PP = P)\\
&= \left(Y^{k}Y\right)P &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k+1}P &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ Y^{k+1} := Y^kY)
\end{aligned}`),
      paragraph([
        "となり ",
        math(String.raw`k+1`),
        " でも成り立つ。ゆえにすべての ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " で成り立つ。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「セクター上での置き換えを転送行列の積の冪へ反復」（(V_1V_2)^nP^{(±)} = (V_1^{(±)}V_2)^nP^{(±)}）の帰納法を、使う性質（PP = P、PY = YP、XP = YP）だけを仮定にした複素行列の主張として書き直した。ノートの鎖は P が V_1・V_2 と可換であることを使っていたが、この形では X と P の可換性は要らない。",
      ],
    },
  },
  {
    id: "minus_sector_claim_trace_of_W_power_sector_decomposition",
    kind: "claim",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`\mathrm{tr}(W^{n}) \text{ の二つのセクターへの分解}` },
    labels: ["trace_of_W_power_sector_decomposition"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"), " の ", math(String.raw`W`),
        "、", ref("def_epsilon_projectors"), " の ", math(String.raw`P^{(+)}`),
        "、", ref("def_epsilon_minus_projector"), " の ", math(String.raw`P^{(-)}`),
        "、", ref("def_V_plus"), " の ", math(String.raw`V^{(+)}`),
        "、", ref("def_V_minus"), " の ", math(String.raw`V^{(-)}`),
        " と ", ref("def_trace"), " のトレースについて、任意の ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " で",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left(W^{n}\right)
= \mathrm{tr}\!\left(\left(V^{(+)}\right)^{n}P^{(+)}\right)
+ \mathrm{tr}\!\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)`),
      paragraph([
        "が成り立つ。冪は ",
        ref("def_exp"),
        " (1) による。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。",
        ref("matrix_power_agrees_on_image_of_commuting_idempotent"),
        " を ",
        math(String.raw`X \to W,\ Y \to V^{(+)},\ P \to P^{(+)}`),
        " に適用する。仮定は、",
        ref("epsilon_projector_properties"),
        " (1) の ",
        math(String.raw`P^{(+)}P^{(+)} = P^{(+)}`),
        "、",
        ref("epsilon_projector_commutes_with_V_plus"),
        "、",
        ref("symmetrized_transfer_matrix_on_sectors"),
        " である。よって ",
        math(String.raw`W^{n}P^{(+)} = \left(V^{(+)}\right)^{n}P^{(+)}`),
        " である。同じ主張を ",
        math(String.raw`X \to W,\ Y \to V^{(-)},\ P \to P^{(-)}`),
        " に適用する。仮定は、",
        ref("epsilon_minus_projector_properties"),
        " (1)、",
        ref("epsilon_minus_projector_commutes_with_V_minus"),
        "、",
        ref("symmetrized_transfer_matrix_on_minus_sector"),
        " である。よって ",
        math(String.raw`W^{n}P^{(-)} = \left(V^{(-)}\right)^{n}P^{(-)}`),
        " である。したがって",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\!\left(W^{n}\right)
&= \mathrm{tr}\!\left(W^{n}I\right)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= \mathrm{tr}\!\left(W^{n}\left(P^{(+)} + P^{(-)}\right)\right)
&&(\because\ \blkref{epsilon_projectors_sum_to_identity})\\
&= \mathrm{tr}\!\left(W^{n}P^{(+)} + W^{n}P^{(-)}\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= \mathrm{tr}\!\left(1_{\mathbb{C}}\left(W^{n}P^{(+)}\right) + 1_{\mathbb{C}}\left(W^{n}P^{(-)}\right)\right)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を二つの項へ同時に右辺から左辺へ})\\
&= 1_{\mathbb{C}}\,\mathrm{tr}\!\left(W^{n}P^{(+)}\right) + 1_{\mathbb{C}}\,\mathrm{tr}\!\left(W^{n}P^{(-)}\right)
&&(\because\ \blkref{trace_basic_properties}\ (1)\ (\alpha, \beta \to 1_{\mathbb{C}}))\\
&= \mathrm{tr}\!\left(W^{n}P^{(+)}\right) + \mathrm{tr}\!\left(W^{n}P^{(-)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の}\ 1_{\mathbb{C}}z = z\ \text{を二つの項へ同時に})\\
&= \mathrm{tr}\!\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\!\left(W^{n}P^{(-)}\right)
&&(\because\ W^{n}P^{(+)} = \left(V^{(+)}\right)^{n}P^{(+)})\\
&= \mathrm{tr}\!\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\!\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ W^{n}P^{(-)} = \left(V^{(-)}\right)^{n}P^{(-)})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「分配関数の偶奇セクター分解」は Z = tr((V_1V_2)^N) から出発し、トレースの分割・セクターごとの V_1 の置き換え・対称化の三段を踏んでいた。いまの本文は対称化した W で Z_equals_trace_of_W（(Z(K_1,K_2))_ℂ = tr(W^{N_row})）を述べるので、tr(W^n) を分ける形に書き直した。対称化の段は symmetrized_transfer_matrix_on_sectors・symmetrized_transfer_matrix_on_minus_sector に吸収され、要らない。分配関数への当てはめ (Z(K_1,K_2))_ℂ = tr((V^{(+)})^{N_row}P^{(+)}) + tr((V^{(−)})^{N_row}P^{(−)}) は、この主張を n → N_row で引き Z_equals_trace_of_W と合わせれば一行で出るが、Z_equals_trace_of_W は文書順でこの章より後ろの章「N → ∞ の極限と最大固有値 c(M)」にあるので、ここでは引かない。",
      ],
    },
  },
]);
