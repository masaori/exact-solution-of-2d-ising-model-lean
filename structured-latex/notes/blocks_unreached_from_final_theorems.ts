import { defineNotes, paragraph, math, displayMath, list, ref } from "../schema.ts";
import type { Label } from "../schema.ts";

// 本文の最終定理の証明から引用をたどって届かない定義・主張（本文不採用）。文書本体ではない。
//
// 2026-12-13 に、ゴール台帳の本文の段のルール「最終定理から届かない定義・主張は参照用ノートへ移す。章のゴールの式も例外にしない」で、
// tools/verify-every-block-reaches-final-theorems.ts が届かないと出した 13 ブロックを、主張と証明ごと移した。
// 章のゴールの式（V^{(+)} の固有値の章・A(θ̃) の対角化の章・射影の章・転送行列による表示の章・行の極限の章ほか）は、
// その章の主張を一つの式にまとめたもので、後の章の証明はまとめる前の主張を直接引くので、どの最終定理の証明からも使われない。
// 実数の族の最大値の定義と一意性は、V^{(+)} の固有値の章のゴールの式だけが使っていた。
// real_inclusion_preserves_inverse は本文のどこからも引かれない（Lean の具体版は係数の書き方の換算に使うが、本文の証明は使わない）。
// 移したブロックどうしの参照は 〔ラベル〕 の文字列に置き換えた。

const UNREACHED = paragraph<Label>([
  "【本文から移した。理由: 本文の最終定理の証明から引用をたどって届かず、最終定理の証明に使われないため。】",
]);

export default defineNotes([
  {
    id: "note_exp_conjugation_unused_statement_parts",
    targets: ["exp_X_Y_exp_-X"],
    title: { text: "行列の指数による共役の主張から移した部分" },
    body: [
      UNREACHED,
      paragraph([
        "主張 exp_X_Y_exp_-X の文から、後の証明が使わない次の部分を移した。",
        "exp(X) は正則であり、右辺の級数は Mat(d, C) において収束する。",
        "正則性は matrix_exp_conjugation (3)、級数の収束は同 (1) で証明され、",
        "同じ主張の証明はこれらを引いて三つの等号を導く。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_definition_maximum_value_of_real_family_unreached_from_final_theorems",
    targets: ["eigenvalues_of_V_plus"],
    title: { text: "実数の族の最大値" },
    body: [
      UNREACHED,
      paragraph(["本文から移した定義のブロック calc_formulae_definition_maximum_value_of_real_family（labels: def_maximum_value_of_real_family、もとは structured-latex/content/000_calculation_formulae_00_09.ts）。以下は本文にあったときの定義。"]),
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
    id: "note_calc_formulae_claim_maximum_value_of_real_family_is_unique_unreached_from_final_theorems",
    targets: ["eigenvalues_of_V_plus"],
    title: { text: "実数の族の最大値は一つしかない" },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック calc_formulae_claim_maximum_value_of_real_family_is_unique（labels: maximum_value_of_real_family_is_unique、もとは structured-latex/content/000_calculation_formulae_00_09.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
\qquad \bigl(\because\ m, m'\ \text{それぞれについて}\ \text{〔def_maximum_value_of_real_family〕}\ \text{の (1)}\bigr)`),
      displayMath(String.raw`\begin{aligned}
m
&= x_{i_0}
&&\bigl(\because\ i_0\ \text{の取り方}\bigr)\\
&\leq m'
&&\bigl(\because\ m'\ \text{について}\ \text{〔def_maximum_value_of_real_family〕}\ \text{(2) を}\ i = i_0\ \text{で使う}\bigr)
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
m'
&= x_{i_0'}
&&\bigl(\because\ i_0'\ \text{の取り方}\bigr)\\
&\leq m
&&\bigl(\because\ m\ \text{について}\ \text{〔def_maximum_value_of_real_family〕}\ \text{(2) を}\ i = i_0'\ \text{で使う}\bigr)
\end{aligned}`),
      paragraph(["である。よって"]),
      displayMath(String.raw`m = m'
\qquad \bigl(\because\ \text{上の二本の鎖の}\ m \leq m'\ \text{と}\ m' \leq m\ \text{に}\ \mathbb{R}\ \text{の順序の反対称律を使う}\bigr)`),
      paragraph(["である。"]),
    ],
  },

  {
    id: "note_calc_formulae_definition_max_of_real_family_unreached_from_final_theorems",
    targets: ["eigenvalues_of_V_plus"],
    title: { text: "実数の族の最大値の記号 max" },
    body: [
      UNREACHED,
      paragraph(["本文から移した定義のブロック calc_formulae_definition_max_of_real_family（labels: def_max_of_real_family、もとは structured-latex/content/000_calculation_formulae_00_09.ts）。以下は本文にあったときの定義。"]),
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
    id: "note_calc_formulae_claim_real_inclusion_preserves_inverse_unreached_from_final_theorems",
    targets: ["inclusion_rr_to_cc"],
    title: { tex: String.raw`\bigl(r^{-1}\bigr)_{\mathbb{C}} = \bigl(r_{\mathbb{C}}\bigr)^{-1}` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック calc_formulae_claim_real_inclusion_preserves_inverse（labels: real_inclusion_preserves_inverse、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`r \in \mathbb{R}`),
        "、",
        math(String.raw`r \neq 0`),
        " とし、",
        math(String.raw`r^{-1} \in \mathbb{R}`),
        " を ",
        math(String.raw`r`),
        " の ",
        math(String.raw`\mathbb{R}`),
        " の逆数（",
        math(String.raw`\mathbb{R}`),
        " は体 ",
        ref("set_and_algebra_notation"),
        "）とする。",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記である。このとき ",
        math(String.raw`r_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        "（",
        ref("multiplicative_group_of_cc"),
        "）であり（したがって右辺の逆元は定まる）",
      ]),
      displayMath(String.raw`\bigl(r^{-1}\bigr)_{\mathbb{C}} = \bigl(r_{\mathbb{C}}\bigr)^{-1}`),
      paragraph([
        "が成り立つ。右辺の逆元は ",
        ref("multiplicative_group_of_cc"),
        " の逆元である。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "準備（",
        math(String.raw`r_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        "）。",
        ref("inclusion_rr_to_cc"),
        " より ",
        math(String.raw`r_{\mathbb{C}} = (r, 0)`),
        " である。",
        math(String.raw`(r, 0) = (0, 0)`),
        " と仮定すると、",
        ref("definition_of_cc"),
        " の ",
        math(String.raw`\mathbb{R}^2`),
        " の元の等号は成分ごとなので ",
        math(String.raw`r = 0`),
        " となり、",
        math(String.raw`r \neq 0`),
        " に反する。したがって ",
        math(String.raw`r_{\mathbb{C}} \in \mathbb{C}^{\times} = \mathbb{C}\setminus\{(0,0)\}`),
        " であり、",
        ref("multiplicative_group_of_cc"),
        " の逆元 ",
        math(String.raw`\bigl(r_{\mathbb{C}}\bigr)^{-1}`),
        " が定まる。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(r^{-1}\bigr)_{\mathbb{C}}
&= \bigl(r^{-1}\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&= \bigl(r^{-1}\bigr)_{\mathbb{C}}\Bigl(r_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (r_{\mathbb{C}} \in \mathbb{C}^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\bigl(r^{-1}\bigr)_{\mathbb{C}}\,r_{\mathbb{C}}\Bigr)\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \bigl(r^{-1} r\bigr)_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to r^{-1},\ b \to r))\\
&= (1)_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \mathbb{R}\ \text{で}\ r^{-1} r = 1\ (r \neq 0))\\
&= 1_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}})\\
&= \bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`),
    ],
  },

  {
    id: "note_diagonalization_and_exponential_form_claim_V_plus_eq_c_exp_check_number_operators_unreached_from_final_theorems",
    targets: ["def_V_plus"],
    title: { tex: String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック diagonalization_and_exponential_form_claim_V_plus_eq_c_exp_check_number_operators（labels: V_plus_eq_c_exp_sum_gamma_check_number_operator、もとは structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
    id: "note_diagonalization_and_exponential_form_claim_A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form_unreached_from_final_theorems",
    targets: ["diagonalization_check_P_D"],
    title: { tex: String.raw`A(\tilde\theta_\mu)\text{ の対角化、}\lambda_{\pm,\mu} = \exp(\pm\gamma(\tilde\theta_\mu))\text{ と }V^{(+)}\text{ の指数表示}` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック diagonalization_and_exponential_form_claim_A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form（labels: A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form、もとは structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
    id: "note_eigenvalues_of_V_plus_claim_c_value_eigenvalues_and_strict_maximum_unreached_from_final_theorems",
    targets: ["eigenvalues_of_V_plus"],
    title: {
      tex: String.raw`V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon \text{ と } \max_\epsilon \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`,
    },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック eigenvalues_of_V_plus_claim_c_value_eigenvalues_and_strict_maximum（labels: V_plus_eigenvalues_with_c_value_and_strict_maximum、もとは structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
\qquad (\because\ \text{〔def_max_of_real_family〕}\ \text{と}\ \text{〔maximum_value_of_real_family_is_unique〕})`,
      ),
      paragraph(["である。"]),
    ],
  },

  {
    id: "note_eigenvector_of_max_eigenvalue_claim_trace_positive_implies_even_eigenvector_unreached_from_final_theorems",
    targets: ["max_eigenvector_in_even_sector"],
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0 \text{ から } \mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`,
    },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック eigenvector_of_max_eigenvalue_claim_trace_positive_implies_even_eigenvector（labels: max_eigenvector_in_even_sector_via_trace_of_epsilon_V_plus、もとは structured-latex/content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\check{Q}_{(1,\dots,1)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)} \subseteq \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " について、次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
\ \in\ \mathbb{R}_{>0}`),
          "（右辺が ",
          math(String.raw`\mathbb{R}`),
          " に住むのは、",
          ref("def_exp"),
          " の ",
          math(String.raw`\exp`),
          " と ",
          ref("def_cosh_sinh"),
          " の ",
          math(String.raw`\cosh, \sinh`),
          " の値が ",
          ref("real_exp_series_converges"),
          " の級数の極限で定まるため。指数評価による脱出）",
        ],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        ],
      ]),
      paragraph([
        "行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("def_power_of_integer"),
        " の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " である。トレース ",
        math(String.raw`\mathrm{tr}`),
        " は ",
        ref("def_trace"),
        "（",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        "）のものである。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "(1) ",
        ref("trace_of_epsilon_V_plus"),
        " そのものである。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        " は ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1) の符号（",
        math(String.raw`+1, -1`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`1_{\mathbb{C}}`),
        " と ",
        math(String.raw`-1_{\mathbb{C}}`),
        "。",
        ref("max_eigenvector_in_even_sector"),
        " の証明の準備と同じ読み方）とし、",
        math(String.raw`r := \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} \in \mathbb{R}`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
& \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) = r_{\mathbb{C}}\ \text{かつ}\ r \in \mathbb{R}_{>0}
&&(\because\ \text{(1)（}\blkref{trace_of_epsilon_V_plus}\text{）とその等号と } \in \mathbb{R}_{>0} \text{ の読み方}) \\
\Longrightarrow\ & \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\text{ の } \mathbb{C} \text{ の元の } z > 0 \text{ の定め方}\ (z \to \mathrm{tr}(\varepsilon V^{(+)})\text{、存在する実数として } r \text{ を取る})) \\
\Longrightarrow\ & \eta_{(1,\dots,1)} = +1
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\ \text{(3) の同値の}\ \Longleftarrow)
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        math(String.raw`\varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_{(1,\dots,1)}
&= \eta_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(1)}\ (\epsilon \to (1,\dots,1))) \\
&= 1_{\mathbb{C}}\check{Q}_{(1,\dots,1)}
&&(\because\ \text{上の含意の鎖の } \eta_{(1,\dots,1)} = +1) \\
&= \check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`y \in \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " を取ると、",
        math(String.raw`y = \check{Q}_{(1,\dots,1)}x`),
        " なる ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が取れる（数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{(1,\dots,1)}y
&= \check{Q}_{(1,\dots,1)}\left(\check{Q}_{(1,\dots,1)}x\right)
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ の取り方}) \\
&= \left(\check{Q}_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}x
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(1) の}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\ (\epsilon \to (1,\dots,1))) \\
&= y
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ の取り方})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\check{Q}_{(1,\dots,1)}y\right)
&&(\because\ \text{直前の鎖の } \check{Q}_{(1,\dots,1)}y = y) \\
&= \left(\varepsilon\check{Q}_{(1,\dots,1)}\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}y
&&(\because\ \text{上の鎖の } \varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}) \\
&= y
&&(\because\ \text{直前の鎖の } \check{Q}_{(1,\dots,1)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        "。",
        math(String.raw`y`),
        " は ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " の任意の元なので ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        " である。これは ",
        ref("max_eigenvector_in_even_sector"),
        " (4) と同じ結論である。",
      ]),
    ],
  },

  {
    id: "note_reduction_to_A_theta_claim_T_V_plus_check_Z_Y_via_B1_B2_B1_unreached_from_final_theorems",
    targets: ["T_actions_on_check_Z_Y"],
    title: { tex: String.raw`V^{(+)} \text{ による } \check{Z}_\mu, \check{Y}_\mu \text{ の共役の、} 2\times2 \text{ 行列 } A(\tilde\theta_\mu) \text{ による表示}` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック reduction_to_A_theta_claim_T_V_plus_check_Z_Y_via_B1_B2_B1（labels: T_V_plus_check_Z_Y_via_B1_B2_B1、もとは structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
    id: "note_projection_and_jordan_wigner_claim_V_plus_exponential_form_unreached_from_final_theorems",
    targets: ["def_V_plus"],
    title: { tex: String.raw`V^{(+)} \text{ の } H_1^{(+)},\ H_2 \text{ による指数表示}` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック projection_and_jordan_wigner_claim_V_plus_exponential_form（labels: V_plus_exponential_form、もとは structured-latex/content/partition_function_projection_and_jordan_wigner.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
    id: "note_projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form_unreached_from_final_theorems",
    targets: ["def_symmetrized_transfer_matrix"],
    title: {
      tex: String.raw`W P^{(+)} = V^{(+)} P^{(+)}\text{、}\mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)}\text{ と }V^{(+)}\text{ の指数表示}`,
    },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form（labels: W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form、もとは structured-latex/content/partition_function_projection_and_jordan_wigner.ts）。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明。"]),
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
    id: "note_transfer_matrix_representation_claim_partition_function_via_pauli_transfer_matrices_unreached_from_final_theorems",
    targets: ["partition_function_via_transfer_matrix"],
    title: { text: "Pauli 行列で書いた転送行列による分配関数の表式" },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック transfer_matrix_representation_claim_partition_function_via_pauli_transfer_matrices（labels: partition_function_via_pauli_transfer_matrices、もとは structured-latex/content/partition_function_transfer_matrix_representation.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("def_power_of_integer"),
        " の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " である。以下のトレース ",
        math(String.raw`\mathrm{tr}`),
        " は ",
        ref("def_trace"),
        "（",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        "）のものである。",
      ]),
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
      paragraph(["証明。"]),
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
    id: "note_row_limit_and_max_eigenvalue_claim_sandwich_and_limit_in_N_row_unreached_from_final_theorems",
    targets: ["partition_function_sandwich"],
    title: {
      tex: String.raw`c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \leq Z \leq 2^{M_{\mathrm{col}}}c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \text{ と } \lim_{N_{\mathrm{row}}\to\infty}\frac{1}{M_{\mathrm{col}}N_{\mathrm{row}}}\log Z = \frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`,
    },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック row_limit_and_max_eigenvalue_claim_sandwich_and_limit_in_N_row（labels: partition_function_sandwich_and_limit_in_N_row、もとは structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "（",
        ref("def_partition_function_2d_ising"),
        " の定義域が ",
        math(String.raw`\mathbb{R}_{>0}\times\mathbb{R}_{>0}`),
        " であるため）、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        "（",
        ref("def_power_of_integer"),
        " の冪。",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " の元）とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W = V_1^{1/2}\,V_2\,V_1^{1/2} \in \mathrm{Mat}(d,\mathbb{C})`),
        "（成分はすべて実数。",
        ref("W_is_real_symmetric_positive_definite"),
        "。成分が ",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_exp"),
        " の行列の指数関数の値であるため。指数評価による脱出）、その成分を実数として並べた ",
        ref("def_W_real"),
        " の ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        "、",
        ref("def_rayleigh_sup"),
        " の",
      ]),
      displayMath(
        String.raw`c(M_{\mathrm{col}}) = \sup\left\{\, x^\top W_{\mathbb{R}} x \ \middle|\ x \in \mathbb{R}^{d},\ \|x\| = 1 \,\right\} \in \mathbb{R}_{>0}`,
      ),
      paragraph([
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、上限の存在を ",
        math(String.raw`\mathbb{R}`),
        " の完備性から得るため。完備性による脱出）について、",
        ref("def_partition_function_2d_ising"),
        " の ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        "（行数 ",
        math(String.raw`N_{\mathrm{row}}`),
        " に依る。",
        math(String.raw`\mathbb{R}`),
        " に住むのは、実数の指数関数の値の有限和であるため。指数評価による脱出）は次を満たす。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \ \leq\ Z(K_1,K_2)\ \leq\ 2^{M_{\mathrm{col}}}\,c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \qquad (N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1})`),
          "（不等号は ",
          math(String.raw`\mathbb{R}`),
          " の順序。",
          math(String.raw`2^{M_{\mathrm{col}}}`),
          " は ",
          math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
          " の ",
          ref("def_power_of_real_number"),
          " の冪 ",
          math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
          " の略記で、",
          math(String.raw`\mathbb{Z}`),
          " の元 ",
          math(String.raw`d`),
          " とは別の元である）",
        ],
        [
          math(String.raw`\text{(2)}\quad \lim_{N_{\mathrm{row}} \to \infty}\frac{1}{M_{\mathrm{col}}\,N_{\mathrm{row}}}\log Z(K_1,K_2) = \frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`),
          "（",
          math(String.raw`\log`),
          " は正の実数上の実対数で、値は ",
          math(String.raw`\mathbb{R}`),
          " に住む。実対数と極限による脱出。左辺の分母の ",
          math(String.raw`M_{\mathrm{col}}\,N_{\mathrm{row}}`),
          " は ",
          ref("inclusion_zz_to_rr"),
          " の ",
          math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}}) \in \mathbb{R}`),
          " の、右辺の ",
          math(String.raw`M_{\mathrm{col}}`),
          " は ",
          math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \in \mathbb{R}`),
          " の略記で、",
          ref("limit_of_log_Z_in_N_row"),
          " と同じ）",
        ],
      ]),
      paragraph(["証明。"]),
      paragraph([
        "(1) ",
        ref("partition_function_sandwich"),
        " そのものである。",
      ]),
      paragraph([
        "(2) ",
        ref("limit_of_log_Z_in_N_row"),
        " そのものである（その証明は (1) の挟み撃ちから始まる）。",
      ]),
    ],
  },

  {
    id: "note_evensector_003_definition_half_integer_modes_unreached_from_final_theorems",
    targets: ["def_theta_tilde"],
    title: { tex: String.raw`\tilde\theta_\mu \text{ の共役添字恒等式 } \tilde\theta_{1-\mu} = -\tilde\theta_\mu` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック evensector_003_definition_half_integer_modes（labels: def_half_integer_modes、もとは structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        " について、旧複合主張の番号を保った次の恒等式が成り立つ。",
      ]),
      displayMath(String.raw`\text{(3) 共役添字：}\quad \tilde\theta_{1-\mu} = -\tilde\theta_\mu`),
      paragraph(["証明。"]),
      paragraph([
        "(3) 共役添字について示す。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_{1-\mu}
&=\frac{2\pi\left((1-\mu)_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta\text{ の定義を }1-\mu\in\mathbb Z\text{ で。}\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi\left((\iota_{\mathbb Z\to\mathbb R}(1)-\mu_{\mathbb R})-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\ (a \to 1_{\mathbb Z},\ b \to \mu)\text{。}\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi\left((1_{\mathbb R}-\mu_{\mathbb R})-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(1_{\mathbb Z}) = 1_{\mathbb R}\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}+(-\mu_{\mathbb R})\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R},\ z \to \mu_{\mathbb R})\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}+(-\mu_{\mathbb R})\right)+\left(-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R}+(-\mu_{\mathbb R}),\ z \to \tfrac12)\bigr)\\
&=\frac{2\pi\left(1_{\mathbb R}+\left((-\mu_{\mathbb R})+\left(-\tfrac12\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の結合律}\bigr)\\
&=\frac{2\pi\left(1_{\mathbb R}+\left(\left(-\tfrac12\right)+(-\mu_{\mathbb R})\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の交換律}\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}+\left(-\tfrac12\right)\right)+(-\mu_{\mathbb R})\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の結合律を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}-\tfrac12\right)+(-\mu_{\mathbb R})\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R},\ z \to \tfrac12)\text{ を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left((1_{\mathbb R}-\tfrac12)-\mu_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R}-\tfrac12,\ z \to \mu_{\mathbb R})\text{ を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left(\tfrac12-\mu_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ 1_{\mathbb R}-\tfrac12=\tfrac12\bigr)\\
&=\frac{2\pi\left(-\left(\mu_{\mathbb R}-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ で }\tfrac12-\mu_{\mathbb R}=-\left(\mu_{\mathbb R}-\tfrac12\right)\bigr)\\
&=-\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の積と }(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ を分母とする分数から }-1\text{ をくくり出す}\bigr)\\
&=-\tilde\theta_\mu
&&\bigl(\because\ \tilde\theta_\mu\text{ の定義。}\blkref{def_theta_tilde}\bigr)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },

  {
    id: "note_finite_matrix_claim_nonzero_kernel_iff_determinant_zero_two_by_two_unreached_from_final_theorems",
    targets: ["eigenvector_of_A_theta_tilde"],
    title: { tex: String.raw`2 \times 2 \text{ 行列が } 0 \text{ でないベクトルを } 0 \text{ へ送ることと行列式が } 0 \text{ であることの同値}` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック finite_matrix_claim_nonzero_kernel_iff_determinant_zero_two_by_two（labels: nonzero_kernel_iff_det_zero_two_by_two、もとは structured-latex/content/000_calculation_formulae_45_46.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        " について、",
      ]),
      displayMath(String.raw`\left(\exists\, v \in \mathbb{C}^2,\quad v \neq 0 \ \text{かつ}\ Bv = 0\right)
\iff \det B = 0`),
      paragraph([
        "が成り立つ。",
        math(String.raw`Bv`),
        " は ",
        ref("mat_mult"),
        "、",
        math(String.raw`\det B`),
        " は ",
        ref("def_det_two_by_two"),
        " による。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "（⇒）",
        math(String.raw`v = (v_1, v_2)^{\mathsf T} \in \mathbb{C}^2`),
        " が ",
        math(String.raw`v \neq 0`),
        " かつ ",
        math(String.raw`Bv = 0`),
        " を満たすとする。",
        ref("mat_mult"),
        " より ",
        math(String.raw`(Bv)_1 = B_{11}v_1 + B_{12}v_2`),
        "、",
        math(String.raw`(Bv)_2 = B_{21}v_1 + B_{22}v_2`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\det B \cdot v_1
&= \left(B_{11}B_{22} - B_{12}B_{21}\right)v_1
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= B_{11}B_{22}v_1 - B_{12}B_{21}v_1
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1 + \left(B_{22}B_{12}v_2 - B_{22}B_{12}v_2\right)
   &&\bigl(\because x - x = 0\ (x := B_{22}B_{12}v_2)\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1 + \left(B_{22}B_{12}v_2 - B_{12}B_{22}v_2\right)
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{22}B_{11}v_1 + B_{22}B_{12}v_2 - B_{12}B_{21}v_1 - B_{12}B_{22}v_2
   &&\bigl(\because \mathbb{C}\text{ の加法の交換律と結合律}\bigr) \\
&= B_{22}\left(B_{11}v_1 + B_{12}v_2\right) - B_{12}\left(B_{21}v_1 + B_{22}v_2\right)
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{22}(Bv)_1 - B_{12}(Bv)_2
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{22}\cdot 0 - B_{12}\cdot 0
   &&\bigl(\because Bv = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\det B \cdot v_2
&= \left(B_{11}B_{22} - B_{12}B_{21}\right)v_2
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= B_{11}B_{22}v_2 - B_{12}B_{21}v_2
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2 + \left(B_{11}B_{21}v_1 - B_{11}B_{21}v_1\right)
   &&\bigl(\because x - x = 0\ (x := B_{11}B_{21}v_1)\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2 + \left(B_{11}B_{21}v_1 - B_{21}B_{11}v_1\right)
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{11}B_{21}v_1 + B_{11}B_{22}v_2 - B_{21}B_{11}v_1 - B_{21}B_{12}v_2
   &&\bigl(\because \mathbb{C}\text{ の加法の交換律と結合律}\bigr) \\
&= B_{11}\left(B_{21}v_1 + B_{22}v_2\right) - B_{21}\left(B_{11}v_1 + B_{12}v_2\right)
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{11}(Bv)_2 - B_{21}(Bv)_1
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{11}\cdot 0 - B_{21}\cdot 0
   &&\bigl(\because Bv = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`v \neq 0`),
        " なので、",
        math(String.raw`v_i \neq 0`),
        " となる ",
        math(String.raw`i \in \{1, 2\}`),
        " がある。上の 2 本の鎖のうちその ",
        math(String.raw`i`),
        " の鎖から ",
        math(String.raw`\det B \cdot v_i = 0`),
        " である。",
        math(String.raw`\mathbb{C}`),
        " は体（",
        ref("complex_numbers_form_a_field"),
        "）ゆえ零因子を持たないので、",
        math(String.raw`\det B = 0`),
        " または ",
        math(String.raw`v_i = 0`),
        " であり、後者は ",
        math(String.raw`v_i \neq 0`),
        " に反する。よって ",
        math(String.raw`\det B = 0`),
        " である。",
      ]),
      paragraph([
        "（⇐）",
        math(String.raw`\det B = 0`),
        " とする。",
        math(String.raw`B`),
        " の 1 行目 ",
        math(String.raw`(B_{11}, B_{12})`),
        " と 2 行目 ",
        math(String.raw`(B_{21}, B_{22})`),
        " が零であるかどうかで、次の 3 つの場合に分ける。3 つの場合は互いに重ならず、すべての ",
        math(String.raw`B`),
        " を尽くす。",
      ]),
      paragraph([
        "1 行目が零でない場合（",
        math(String.raw`(B_{11}, B_{12}) \neq (0, 0)`),
        "）。",
        math(String.raw`v := (B_{12},\ -B_{11})^{\mathsf T}`),
        " と置く。",
        math(String.raw`B_{12} \neq 0`),
        " または ",
        math(String.raw`-B_{11} \neq 0`),
        " なので ",
        math(String.raw`v \neq 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}B_{12} + B_{12}\left(-B_{11}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{11}B_{12} - B_{12}B_{11}
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= B_{11}B_{12} - B_{11}B_{12}
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= 0
   &&\bigl(\because x - x = 0\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}B_{12} + B_{22}\left(-B_{11}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{21}B_{12} - B_{22}B_{11}
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= B_{12}B_{21} - B_{11}B_{22}
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= -\left(B_{11}B_{22} - B_{12}B_{21}\right)
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= -\det B
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= -0
   &&\bigl(\because \det B = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "1 行目が零で 2 行目が零でない場合（",
        math(String.raw`B_{11} = B_{12} = 0`),
        " かつ ",
        math(String.raw`(B_{21}, B_{22}) \neq (0, 0)`),
        "）。",
        math(String.raw`v := (B_{22},\ -B_{21})^{\mathsf T}`),
        " と置く。",
        math(String.raw`B_{22} \neq 0`),
        " または ",
        math(String.raw`-B_{21} \neq 0`),
        " なので ",
        math(String.raw`v \neq 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}B_{22} + B_{12}\left(-B_{21}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot B_{22} + 0\cdot\left(-B_{21}\right)
   &&\bigl(\because B_{11} = B_{12} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}B_{22} + B_{22}\left(-B_{21}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{21}B_{22} - B_{22}B_{21}
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= B_{21}B_{22} - B_{21}B_{22}
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= 0
   &&\bigl(\because x - x = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        "1 行目も 2 行目も零の場合（",
        math(String.raw`B_{11} = B_{12} = B_{21} = B_{22} = 0`),
        "）。",
        math(String.raw`v := (1,\ 0)^{\mathsf T}`),
        " と置く。",
        math(String.raw`1 \neq 0`),
        " なので ",
        math(String.raw`v \neq 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}\cdot 1 + B_{12}\cdot 0
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot 1 + 0\cdot 0
   &&\bigl(\because B_{11} = B_{12} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}\cdot 1 + B_{22}\cdot 0
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot 1 + 0\cdot 0
   &&\bigl(\because B_{21} = B_{22} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "どの場合も ",
        math(String.raw`v \neq 0`),
        " かつ ",
        math(String.raw`Bv = 0`),
        " となる ",
        math(String.raw`v \in \mathbb{C}^2`),
        " がある。",
      ]),
    ],
  },

  {
    id: "note_exp_conjugation_proof_003_definition_M_n_C_convergence_unreached_from_final_theorems",
    targets: ["def_ad_X_matrix"],
    title: { tex: String.raw`M(n;\mathbb{C}) \text{ の Frobenius 内積}` },
    body: [
      UNREACHED,
      paragraph(["本文から移した定義のブロック exp_conjugation_proof_003_definition_M_n_C_convergence（labels: def_frobenius_inner_product、もとは structured-latex/content/005_exp_conjugation_proof.ts）。以下は本文にあったときの定義。"]),
      paragraph([
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        " とし、",
        math(String.raw`M(n;\mathbb{C}) := \mathrm{Mat}(n,\mathbb{C})`),
        " を ",
        math(String.raw`\mathbb{C}^{n\times n}`),
        "（成分が ",
        ref("definition_of_cc"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " に属する ",
        math(String.raw`n\times n`),
        " 配列全体）と同一視する。以下、",
        math(String.raw`A=(a_{ij})_{1\le i,j\le n},\ B=(b_{ij})_{1\le i,j\le n}\in M(n;\mathbb{C})`),
        " とする。",
      ]),
      paragraph([
        ref("def_hermitian_positive_definite"), " の共役転置、", ref("mat_mult"), " の行列積と ", ref("def_trace"), " のトレースを使い、Frobenius 内積 ",
        math(String.raw`\langle\cdot,\cdot\rangle : M(n;\mathbb{C})\times M(n;\mathbb{C})\to\mathbb{C}`),
        " を",
      ]),
      displayMath(String.raw`\langle A, B\rangle := \mathrm{tr}\!\left(A^{*}B\right)`),
      paragraph([
        "と定める。成分表示と内積の基本性質は後続の内積の性質の主張で成分計算から示す。この ",
        math(String.raw`\langle\cdot,\cdot\rangle`),
        " のノルムは既出の成分公式 ",
        ref("def_matrix_norm"),
        " を使う。後続の内積の性質の主張で、この内積から得る長さと同じ値になることを示す。",
      ]),
    ],
  },

  {
    id: "note_transfer_matrix_000f_claim_global_spin_flip_jordan_wigner_representation_unreached_from_final_theorems",
    targets: ["def_global_spin_flip_matrix"],
    title: { text: "全スピン反転行列の Jordan–Wigner 表示" },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック transfer_matrix_000f_claim_global_spin_flip_jordan_wigner_representation（labels: global_spin_flip_jordan_wigner_representation、もとは structured-latex/content/partition_function_projection_and_jordan_wigner.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とする。",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}}`),
        "、",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        "、および ",
        ref("def_global_spin_flip_matrix"),
        " の全スピン反転行列 ",
        math(String.raw`\varepsilon`),
        " について、",
      ]),
      displayMath(
        String.raw`\varepsilon=i^{M_{\mathrm{col}}}(Z_1Y_1)(Z_2Y_2)\cdots(Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "が成り立つ。右辺は ",
        math(String.raw`Z_mY_m`),
        " の積であって、和ではない。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        ref("def_pauli_matrices"),
        " の Pauli 行列の成分表示、",
        ref("mat_mult"),
        " の行列積、および ",
        ref("complex_numbers_form_a_field"),
        " の複素数の四則から、",
      ]),
      displayMath(String.raw`\begin{aligned}
\sigma^z\sigma^y
&=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because\ \blkref{def_pauli_matrices})\\
&=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}
&&(\because\ 2\times2\text{ 行列の積の定義。}\blkref{mat_mult})\\
&=-i\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because\ \mathbb{C}\text{ の四則})\\
&=-i\,\sigma^x
&&(\because\ \blkref{def_pauli_matrices})
\end{aligned}`),
      paragraph([
        "を得る。次に任意の ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " を固定する。まず ",
        math(String.raw`r\in\{0,1,\dots,M_{\mathrm{col}}\}`),
        " に対して ",
        math(String.raw`P_r:=\sigma_1^x\cdots\sigma_r^x\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        " と置き、",
        math(String.raw`P_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}`),
        " とする。",
        ref("def_site_pauli_matrices"),
        " と ",
        ref("kronecker_product_rule"),
        " を用いる有限帰納法で、次の表示を示す。後で一因子の複素スカラーを外へ出すときは ",
        ref("kronecker_multilinear"),
        " の各因子についての線型性を用いる。以下の ",
        math(String.raw`I`),
        " は ",
        ref("def_identity_matrix"),
        " で ",
        math(String.raw`n = 2`),
        " とした単位行列 ",
        math(String.raw`I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " である。",
      ]),
      displayMath(String.raw`P_r=
\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}
\qquad(0\leq r\leq M_{\mathrm{col}})`),
      paragraph(["を示す。初項では"]),
      displayMath(String.raw`\begin{aligned}
P_0
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ P_0\text{ の定義})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}}
&&(\because\ \text{単位因子のクロネッカー積。}\blkref{kronecker_product_rule})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`0\leq r<M_{\mathrm{col}}`),
        " で帰納法の仮定が成り立つとする。このとき",
      ]),
      displayMath(String.raw`\begin{aligned}
P_{r+1}
&=P_r\sigma_{r+1}^x
&&(\because\ P_{r+1}\text{ の定義})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}\right)\sigma_{r+1}^x
&&(\because\ \text{帰納法の仮定})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{r}
\boxtimes\sigma^x\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r-1}\right)
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{r}
\boxtimes(I\sigma^x)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-r-1}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r+1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r-1}
&&(\because\ AI=IA=A)
\end{aligned}`),
      paragraph([
        "となる。よって有限帰納法により上の ",
        math(String.raw`P_r`),
        " の表示がすべての ",
        math(String.raw`0\leq r\leq M_{\mathrm{col}}`),
        " で成り立つ。特に ",
        ref("def_jordan_wigner_Z_matrices"),
        " と ",
        ref("def_jordan_wigner_Y_matrices"),
        " から、",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&=P_{m-1}\sigma_m^z
&&(\because\ Z_m\text{ の定義。}\blkref{def_jordan_wigner_Z_matrices})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)\sigma_m^z
&&(\because\ P_{m-1}\text{ の表示})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{m-1}
\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ AI=IA=A)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&=P_{m-1}\sigma_m^y
&&(\because\ Y_m\text{ の定義。}\blkref{def_jordan_wigner_Y_matrices})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)\sigma_m^y
&&(\because\ P_{m-1}\text{ の表示})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{m-1}
\boxtimes(I\sigma^y)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ AI=IA=A)
\end{aligned}`),
      paragraph(["を得る。したがって"]),
      displayMath(String.raw`\begin{aligned}
Z_mY_m
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{直前の }Z_m,Y_m\text{ のクロネッカー積表示})\\
&=\overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \sigma^x\sigma^x=I.\ \blkref{pauli_matrix_products})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ II=I)\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(-i\,\sigma^x)\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{上の }\sigma^z\sigma^y=-i\sigma^x)\\
&=-i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^x\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{クロネッカー積の線型性。}\blkref{kronecker_multilinear})\\
&=-i\,\sigma_m^x
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})
\end{aligned}`),
      paragraph([
        math(String.raw`m=1`),
        " では先頭の ",
        math(String.raw`m-1`),
        " 因子を空積、",
        math(String.raw`m=M_{\mathrm{col}}`),
        " では末尾の ",
        math(String.raw`M_{\mathrm{col}}-m`),
        " 因子を空積と読む。ここで ",
        math(String.raw`Q_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}`),
        "、",
        math(String.raw`Q_r:=(Z_1Y_1)\cdots(Z_rY_r)\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        " と置く。",
        math(String.raw`Q_r=(-i)^rP_r`),
        " を ",
        math(String.raw`r=0,\dots,M_{\mathrm{col}}`),
        " について有限帰納法で示す。初項は",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_0
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ Q_0\text{ の定義})\\
&=(-i)^0I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ (-i)^0=1)\\
&=(-i)^0P_0
&&(\because\ P_0\text{ の定義})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`0\leq r<M_{\mathrm{col}}`),
        " で帰納法の仮定が成り立つとすると、因子を並べ替えずに",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_{r+1}
&=Q_r(Z_{r+1}Y_{r+1})
&&(\because\ Q_{r+1}\text{ の定義})\\
&=(-i)^rP_r(Z_{r+1}Y_{r+1})
&&(\because\ \text{帰納法の仮定})\\
&=(-i)^rP_r(-i\,\sigma_{r+1}^x)
&&(\because\ Z_{r+1}Y_{r+1}=-i\sigma_{r+1}^x)\\
&=(-i)^r\bigl(P_r(-i\,\sigma_{r+1}^x)\bigr)
&&(\because\ \text{左側のスカラー倍と行列積の両立})\\
&=(-i)^r\bigl((-i)(P_r\sigma_{r+1}^x)\bigr)
&&(\because\ \text{右側のスカラー倍と行列積の両立})\\
&=\bigl((-i)^r(-i)\bigr)(P_r\sigma_{r+1}^x)
&&(\because\ \text{スカラー倍の結合律})\\
&=(-i)^{r+1}P_r\sigma_{r+1}^x
&&(\because\ \text{冪の再帰})\\
&=(-i)^{r+1}P_{r+1}
&&(\because\ P_{r+1}\text{ の定義})
\end{aligned}`),
      paragraph([
        "となる。したがって有限帰納法の終端 ",
        math(String.raw`r=M_{\mathrm{col}}`),
        " で ",
        math(String.raw`Q_{M_{\mathrm{col}}}=(-i)^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}`),
        " を得る。ゆえに",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon
&=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x
&&(\because\ \text{全スピン反転行列の定義。}\blkref{def_global_spin_flip_matrix})\\
&=P_{M_{\mathrm{col}}}
&&(\because\ P_{M_{\mathrm{col}}}\text{ の定義})\\
&=1^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ 1^{M_{\mathrm{col}}}=1)\\
&=(i(-i))^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ i(-i)=1)\\
&=i^{M_{\mathrm{col}}}(-i)^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ \mathbb{C}\text{ の乗法の可換律と冪の法則})\\
&=i^{M_{\mathrm{col}}}Q_{M_{\mathrm{col}}}
&&(\because\ \text{有限帰納法の終端})\\
&=i^{M_{\mathrm{col}}}(Z_1Y_1)(Z_2Y_2)\cdots(Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})
&&(\because\ Q_{M_{\mathrm{col}}}\text{ の定義})
\end{aligned}`),
      paragraph(["ゆえに主張が示された。"]),
    ],
  },

  {
    id: "note_transfer_matrix_000j_claim_first_dual_coupling_relation_unreached_from_final_theorems",
    targets: ["def_first_dual_coupling_constant"],
    title: { text: "第一の結合定数と双対結合定数の双対関係" },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック transfer_matrix_000j_claim_first_dual_coupling_relation（labels: first_dual_coupling_relation、もとは structured-latex/content/partition_function_projection_and_jordan_wigner.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        ref("def_first_dual_coupling_constant"),
        " の ",
        math(String.raw`K_1,K_1^*\in\mathbb{R}_{>0}`),
        " に対して、",
      ]),
      displayMath(String.raw`\sinh(2K_1)\sinh(2K_1^*)=1`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明。"]),
      paragraph([
        "（実対数による ",
        math(String.raw`\mathbb{R}`),
        " 脱出）この証明では、",
        ref("def_positive_coupling_tanh"),
        " の実数値の双曲線正接、",
        ref("def_real_logarithm_positive"),
        " の実対数、",
        ref("def_cosh_sinh"),
        " の双曲線関数の定義、および ",
        ref("cosh_sinh_basic_properties"),
        " の実双曲線関数の基本性質を用いる。まず、各分母が零でないことを確認する。",
      ]),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow \cosh K_1>\sinh K_1>0
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ の (3)}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh K_1>\sinh K_1>0
&\Longrightarrow \sinh K_1\ne0\ \land\ \cosh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ の正の元は零でない}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh K_1\ne0\ \land\ \cosh K_1\ne0
&\Longrightarrow \sinh K_1\cosh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ は体である}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow 0<\tanh K_1<1
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_1
&\Longrightarrow \tanh K_1\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{ の定義}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\tanh K_1\in\mathbb{R}_{>0}
&\Longrightarrow \tanh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ の正の元は零でない}\right)
\end{aligned}`),
      paragraph(["双対結合定数の定義を指数関数へ戻すと、"]),
      displayMath(String.raw`\begin{aligned}
K_1^*&=-\frac12\log(\tanh K_1)
&&\left(\because\ \blkref{def_first_dual_coupling_constant}\right)\\
2K_1^*&=-\log(\tanh K_1)
&&\left(\because\ \mathbb{R}\text{ の等式の両辺を }2\text{ 倍}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&\exp\!\left(-\log(\tanh K_1)\right)\tanh K_1\\
&\qquad=\exp\!\left(-\log(\tanh K_1)\right)\exp\!\left(\log(\tanh K_1)\right)
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{ の }\exp(\log y)=y\right)\\
&\qquad=\exp\!\left(-\log(\tanh K_1)+\log(\tanh K_1)\right)
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&\qquad=\exp(0)
&&\left(\because\ \mathbb{R}\text{ の加法逆元}\right)\\
&\qquad=1
&&\left(\because\ \exp(0)=1\ \blkref{scalar_exp_zero}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp\!\left(-\log(\tanh K_1)\right)
&=\frac1{\tanh K_1}
&&\left(\because\ \text{直前の等式の両辺を }\tanh K_1\ne0\text{ で割る}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(2K_1^*)
&=\exp\!\left(-\log(\tanh K_1)\right)
&&\left(\because\ 2K_1^*=-\log(\tanh K_1)\right)\\
&=\frac{1}{\tanh K_1}
&&\left(\because\ \text{直前の等式}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-2K_1^*&=\log(\tanh K_1)
&&\left(\because\ 2K_1^*=-\log(\tanh K_1)\text{ の両辺を符号反転}\right)\\
\exp(-2K_1^*)&=\exp(\log(\tanh K_1))
&&\left(\because\ \text{等しい実数への指数関数の適用}\right)\\
&=\tanh K_1
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{ の }\exp(\log y)=y\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_1^*)
&=\frac{\exp(2K_1^*)-\exp(-2K_1^*)}{2}
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac{\frac1{\tanh K_1}-\exp(-2K_1^*)}{2}
&&\left(\because\ \exp(2K_1^*)=\frac1{\tanh K_1}\right)\\
&=\frac{\frac1{\tanh K_1}-\tanh K_1}{2}
&&\left(\because\ \exp(-2K_1^*)=\tanh K_1\right)\\
&=\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ \mathbb{R}\text{ の分配法則}\right)
\end{aligned}`),
      paragraph(["一方、倍角の双曲線正弦は定義から"]),
      displayMath(String.raw`\begin{aligned}
2\sinh K_1\cosh K_1
&=2\frac{\exp(K_1)-\exp(-K_1)}2\frac{\exp(K_1)+\exp(-K_1)}2
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac12\left(\exp(K_1)-\exp(-K_1)\right)\left(\exp(K_1)+\exp(-K_1)\right)
&&\left(\because\ 2\cdot\frac12\cdot\frac12=\frac12\right)\\
&=\frac{\exp(K_1)^2-\exp(-K_1)^2}{2}
&&\left(\because\ (a-b)(a+b)=a^2-b^2\right)\\
&=\frac{\exp(2K_1)-\exp(-2K_1)}2
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&=\sinh(2K_1)
&&\left(\because\ \blkref{def_cosh_sinh}\right)
\end{aligned}`),
      paragraph(["したがって、"]),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_1)\sinh(2K_1^*)
&=2\sinh K_1\cosh K_1\sinh(2K_1^*)
&&\left(\because\ \sinh(2K_1)=2\sinh K_1\cosh K_1\right)\\
&=2\sinh K_1\cosh K_1\cdot\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ \sinh(2K_1^*)=\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)\right)\\
&=\sinh K_1\cosh K_1\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ 2\cdot\frac12=1\right)\\
&=\sinh K_1\cosh K_1\left(\frac1{\sinh K_1/\cosh K_1}-\frac{\sinh K_1}{\cosh K_1}\right)
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)\\
&=\sinh K_1\cosh K_1\left(\frac{\cosh K_1}{\sinh K_1}-\frac{\sinh K_1}{\cosh K_1}\right)
&&\left(\because\ \sinh K_1\ne0\ \land\ \cosh K_1\ne0\right)\\
&=\sinh K_1\cosh K_1\frac{(\cosh K_1)^2-(\sinh K_1)^2}{\sinh K_1\cosh K_1}
&&\left(\because\ \mathbb{R}\text{ の分数の通分}\right)\\
&=(\cosh K_1)^2-(\sinh K_1)^2
&&\left(\because\ \sinh K_1\cosh K_1\ne0\right)\\
&=1
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ の (2)}\right)
\end{aligned}`),
      paragraph(["ゆえに第一の結合定数と双対結合定数の双対関係が示された。"]),
    ],
  },

  {
    id: "note_evensector_003_claim_half_integer_checkY_periodicity_unreached_from_final_theorems",
    targets: ["def_half_integer_checkY"],
    title: { tex: String.raw`\check{Y}_\mu \text{ の添字周期性 } \check{Y}_{\mu+M_{\mathrm{col}}} = \check{Y}_\mu` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック evensector_003_claim_half_integer_checkY_periodicity（labels: half_integer_checkY_periodicity、もとは structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        " と、",
        ref("def_half_integer_checkY"),
        " の Fourier 行列について、",
        math(String.raw`\check{Y}_{\mu+M_{\mathrm{col}}} = \check{Y}_\mu`),
        " が成り立つ。この主張は ",
        "〔half_integer_phase_periodicity〕",
        " を通じて、全実数上の ",
        math(String.raw`\cos,\sin`),
        " の ",
        math(String.raw`2\pi`),
        " 周期性（未整備）を前提とする。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " について ",
        math(String.raw`j_{\mathbb Z}\in\mathbb Z`),
        " であり、",
        ref("def_theta_tilde"),
        " の記号で ",
        math(String.raw`(j_{\mathbb Z})_{\mathbb R}=j_{\mathbb R}`),
        " である。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Y}_{\mu+M_{\mathrm{col}}}
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})Y_{j_{\mathbb Z}}
&&\left(\because\ \blkref{def_half_integer_checkY}\text{ を }\mu+M_{\mathrm{col}}\in\mathbb Z\text{ で}\right)\\
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu})_{\mathbb C})Y_{j_{\mathbb Z}}
&&\left(\because\ \text{〔half_integer_phase_periodicity〕}\text{ を整数 }j_{\mathbb Z}\text{ で全項へ同時適用}\right)\\
&=\check{Y}_{\mu}
&&\left(\because\ \blkref{def_half_integer_checkY}\text{ を }\mu\text{ で}\right)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },

  {
    id: "note_evensector_003_claim_half_integer_checkZ_periodicity_unreached_from_final_theorems",
    targets: ["def_half_integer_checkZ"],
    title: { tex: String.raw`\check{Z}_\mu \text{ の添字周期性 } \check{Z}_{\mu+M_{\mathrm{col}}} = \check{Z}_\mu` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック evensector_003_claim_half_integer_checkZ_periodicity（labels: half_integer_checkZ_periodicity、もとは structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        " と、",
        ref("def_half_integer_checkZ"),
        " の Fourier 行列について、",
        math(String.raw`\check{Z}_{\mu+M_{\mathrm{col}}} = \check{Z}_\mu`),
        " が成り立つ。この主張は ",
        "〔half_integer_phase_periodicity〕",
        " を通じて、全実数上の ",
        math(String.raw`\cos,\sin`),
        " の ",
        math(String.raw`2\pi`),
        " 周期性（未整備）を前提とする。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " について ",
        math(String.raw`j_{\mathbb Z}\in\mathbb Z`),
        " であり、",
        ref("def_theta_tilde"),
        " の記号で ",
        math(String.raw`(j_{\mathbb Z})_{\mathbb R}=j_{\mathbb R}`),
        " である。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_{\mu+M_{\mathrm{col}}}
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})Z_{j_{\mathbb Z}}
&&\left(\because\ \blkref{def_half_integer_checkZ}\text{ を }\mu+M_{\mathrm{col}}\in\mathbb Z\text{ で}\right)\\
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu})_{\mathbb C})Z_{j_{\mathbb Z}}
&&\left(\because\ \text{〔half_integer_phase_periodicity〕}\text{ を整数 }j_{\mathbb Z}\text{ で全項へ同時適用}\right)\\
&=\check{Z}_{\mu}
&&\left(\because\ \blkref{def_half_integer_checkZ}\text{ を }\mu\text{ で}\right)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },

  {
    id: "note_evensector_claim_half_integer_phase_periodicity_unreached_from_final_theorems",
    targets: ["def_theta_tilde"],
    title: { tex: String.raw`\tilde\theta_\mu \text{ の添字をずらした位相 } \exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C}) = \exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})` },
    body: [
      UNREACHED,
      paragraph(["本文から移した主張のブロック evensector_claim_half_integer_phase_periodicity（labels: half_integer_phase_periodicity、もとは structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        "、",
        math(String.raw`j\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu\in\mathbb R`),
        " と像の記号 ",
        math(String.raw`a_{\mathbb R}`),
        "（",
        math(String.raw`a\in\mathbb Z`),
        "）、",
        ref("inclusion_rr_to_cc"),
        " の ",
        math(String.raw`r_{\mathbb C}`),
        "（",
        math(String.raw`r\in\mathbb R`),
        "）を用いる。主張の ",
        math(String.raw`-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C},\ -i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）を掛けた ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " の意味である（",
        ref("def_half_integer_checkZ"),
        "・",
        ref("def_half_integer_checkY"),
        " の係数と同じ読み）。このとき",
      ]),
      displayMath(String.raw`\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C}) = \exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})`),
      paragraph([
        "が成り立つ。証明は全実数上の ",
        math(String.raw`\cos,\sin`),
        " の ",
        math(String.raw`2\pi`),
        " 周期性（",
        math(String.raw`x\in\mathbb R`),
        "、",
        math(String.raw`n\in\mathbb Z`),
        " について ",
        math(String.raw`\cos(x+2\pi n_{\mathbb R})=\cos x`),
        "、",
        math(String.raw`\sin(x+2\pi n_{\mathbb R})=\sin x`),
        "）を使う。全実数への拡張は ",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり未整備なので、この主張はその拡張を前提とする。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "添字をずらした角度を求める。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\tilde\theta_{\mu+M_{\mathrm{col}}}
&=\frac{2\pi\left((\mu+M_{\mathrm{col}})_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta\text{ の定義を }\mu+M_{\mathrm{col}}\in\mathbb Z\text{ で。}\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi\left((\mu_{\mathbb R}+(M_{\mathrm{col}})_{\mathbb R})-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to \mu,\ b \to M_{\mathrm{col}})\bigr)\\
&=\frac{2\pi\left(\left((M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の交換律}\bigr)\\
&=\frac{2\pi\left(\left((M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)+\left(-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\bigr)\\
&=\frac{2\pi\left((M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}+\left(-\tfrac12\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の結合律}\bigr)\\
&=\frac{2\pi\left((M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\text{ を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left(\left(\mu_{\mathbb R}-\tfrac12\right)+(M_{\mathrm{col}})_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の交換律}\bigr)\\
&=\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)+2\pi(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の分配法則}\bigr)\\
&=\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}+\frac{2\pi(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ を分母とする分数の和}\bigr)\\
&=\tilde\theta_\mu+\frac{2\pi(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta_\mu\text{ の定義。}\blkref{def_theta_tilde}\bigr)\\
&=\tilde\theta_\mu+2\pi
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ による約分}\bigr)
\end{aligned}`),
      paragraph(["これに ", math(String.raw`j_{\mathbb R}`), " を掛けると"]),
      displayMath(String.raw`\begin{aligned}
j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}
&=j_{\mathbb R}\left(\tilde\theta_\mu+2\pi\right)
&&\bigl(\because\ \text{上の鎖}\bigr)\\
&=j_{\mathbb R}\tilde\theta_\mu+j_{\mathbb R}\cdot2\pi
&&\bigl(\because\ \mathbb R\text{ の分配法則}\bigr)\\
&=j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}
&&\bigl(\because\ \mathbb R\text{ の積の交換律}\bigr)
\end{aligned}`),
      paragraph(["となる。これを使って、主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})
&=\exp\bigl(-\bigl(i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z\to(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}))_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\text{ を }\theta=j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}\text{ で}\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}))_{\mathbb C}
&&\bigl(\because\ \text{上の鎖を 2 箇所へ同時代入}\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_\mu))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}))_{\mathbb C}
&&\bigl(\because\ j\in\mathbb Z\text{ と }\cos\text{ の }2\pi\text{ 周期性}\ (x\to j_{\mathbb R}\tilde\theta_\mu,\ n\to j)\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_\mu))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_\mu))_{\mathbb C}
&&\bigl(\because\ j\in\mathbb Z\text{ と }\sin\text{ の }2\pi\text{ 周期性}\ (x\to j_{\mathbb R}\tilde\theta_\mu,\ n\to j)\bigr) \\
&=\exp\bigl(-\bigl(i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\text{ を }\theta=j_{\mathbb R}\tilde\theta_\mu\text{ で（右辺から左辺へ）}\bigr) \\
&=\exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z\to(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})\text{ を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },
]);
