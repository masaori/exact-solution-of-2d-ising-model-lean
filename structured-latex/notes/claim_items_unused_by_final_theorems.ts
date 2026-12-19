import { defineNotes, paragraph, math, displayMath, ref, list } from "../schema.ts";
import type { Label } from "../schema.ts";

// 本文の主張から外した、どのブロックも使わない項目とその証明。文書本体ではない。
//
// 2026-12-13 に、ゴール台帳の本文の段のルール「本文に置くもの」（最終定理の証明に使われない項目は参照用ノートへ移す）で、
// 本文の主張から外した項目を、もとの主張ごとに置く。引用先のラベルは 〔ラベル〕 の文字列で書く。

const UNUSED = paragraph<Label>([
  "【本文の主張から外した項目。理由: どのブロックもこの項目を使わず、最終定理の証明に使われないため。】",
]);

export default defineNotes([
  {
    id: "note_integer_momentum_self_conjugacy_unused",
    targets: ["def_hat_index_set"],
    title: { text: "整数運動量の自己共役な添字の分類" },
    body: [
      UNUSED,
      paragraph(["〔def_hat_index_set〕から移した自己共役な添字の分類。"]),
      list([
        [
          math(
            String.raw`\text{自己共役な添字：}\quad \mu \in \hat{\mathcal{M}} \implies \left(\bar\mu = \mu \iff \mu = M_{\mathrm{col}}\ \text{または}\ 2\mu = M_{\mathrm{col}}\right)`,
          ),
          "。すなわち自己共役な添字は、零モード ",
          math(String.raw`\mu = M_{\mathrm{col}}`),
          " と、",
          math(String.raw`M_{\mathrm{col}}`),
          " が偶数のときの ",
          math(String.raw`\mu = M_{\mathrm{col}}/2`),
          " だけであり、それ以外の添字は ",
          math(String.raw`\{\mu, \bar\mu\}`),
          "（",
          math(String.raw`\mu \neq \bar\mu`),
          "）の対に分かれる。",
        ],
      ]),
      paragraph([
        "自己共役な添字。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " なら定義より ",
        math(String.raw`\bar\mu = M_{\mathrm{col}} = \mu`),
        "。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " なら、",
        math(String.raw`\bar\mu = \mu \iff M_{\mathrm{col}} - \mu = \mu \iff M_{\mathrm{col}} = 2\mu`),
        "（",
        math(String.raw`\mathbb Z`),
        " で両辺に ",
        math(String.raw`\mu`),
        " を足す・引く）。逆に ",
        math(String.raw`2\mu = M_{\mathrm{col}}`),
        " なら ",
        math(String.raw`\mu = M_{\mathrm{col}} - \mu \leq M_{\mathrm{col}} - 1`),
        "（",
        math(String.raw`\mu \geq 1`),
        "）なので ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " であり、いまの同値から ",
        math(String.raw`\bar\mu = \mu`),
        "。",
      ]),
    ],
  },
  {
    id: "note_gamma2_integer_step1_a_nonzero_unused",
    targets: ["gamma_2_theta_integer_momentum_nonzero"],
    title: { text: "非零モードの証明で使わない係数の非零性" },
    body: [
      UNUSED,
      paragraph([
        "〔gamma_2_theta_integer_momentum_nonzero〕の Step 1 で ",
        math(String.raw`a(\theta)b(\theta)=1_{\mathbb{C}}`),
        " と示した後、係数の非零性も導ける。",
      ]),
      paragraph([
        "したがって ",
        math(String.raw`a(\theta) \neq 0_{\mathbb{C}}`),
        " である。実際 ",
        math(String.raw`a(\theta) = 0_{\mathbb{C}}`),
        " と仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1_{\mathbb{C}}
&= a(\theta)\,b(\theta)
   \quad (\because \text{直前の鎖}) \\
&= 0_{\mathbb{C}}\,b(\theta)
   \quad (\because \text{仮定 } a(\theta) = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{complex_zero_times_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "これは ", math(String.raw`1_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        "（〔complex_numbers_form_a_field〕）に反する。",
      ]),
    ],
  },
  {
    id: "note_pauli_matrix_products_unused_commutativity_observation",
    targets: ["pauli_matrix_products"],
    title: { text: "Pauli 行列の積の証明後の可換性の補足" },
    body: [
      paragraph(["【本文の主張から外した証明後の補足。理由: 六つの積公式の証明にも後続の証明にも使われないため。】"]),
      paragraph([
        "六つの積公式を確かめた後の補足: ",
        math(String.raw`\sigma^x\sigma^x = I`),
        " より ",
        math(String.raw`\sigma^x`),
        " は自身と可換である。また単位行列 ",
        math(String.raw`I`),
        " は ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の任意の元 ",
        math(String.raw`A`),
        " と可換である。〔identity_matrix_is_left_unit_of_mat_mult〕と〔identity_matrix_is_right_unit_of_mat_mult〕より ",
        math(String.raw`IA = A = AI`),
        "。",
      ]),
    ],
  },
  {
    id: "note_periodicity_of_check_fermi_index_periodicity",
    targets: ["periodicity_of_check_fermi"],
    title: { text: "フェルミ角の添字 M 周期性" },
    body: [
      UNUSED,
      paragraph([
        "**添字の ",
          math(String.raw`M_{\mathrm{col}}`),
          " 周期性**（",
          math(String.raw`\mu, k \in \mathbb{Z}`),
          "）：",
          math(String.raw`\tilde\theta_{\mu+kM_{\mathrm{col}}} = \tilde\theta_\mu + 2\pi k_{\mathbb R}`),
          "、したがって ",
          math(String.raw`\gamma_1(\tilde\theta_{\mu+kM_{\mathrm{col}}}) = \gamma_1(\tilde\theta_\mu)`),
          "、",
          math(String.raw`\gamma_2(\pm\tilde\theta_{\mu+kM_{\mathrm{col}}}) = \gamma_2(\pm\tilde\theta_\mu)`),
          "（複号同順）。",
      ]),
      paragraph([
        "この項目は ",
        math(String.raw`\mu \in \mathbb{Z}`),
        " で量化する。添字の周期性は ",
        math(String.raw`\gamma_1, \gamma_2`),
        " が ",
        math(String.raw`\theta \in \mathbb{R}`),
        " の関数（",
        ref("def_gamma1_gamma2_of_theta"),
        "）であることによって意味をもつ主張であり、",
        ref("def_check_P_mu"),
        " の ",
        math(String.raw`\check{P}_\mu`),
        " や ",
        math(String.raw`\check\psi_\mu`),
        "（これらは ",
        math(String.raw`\check{\mathcal{M}}`),
        " 上でしか定義していない）には言及していない。",
      ]),
      paragraph([
        "添字の周期性の証明。 ",
        math(String.raw`\mu, k \in \mathbb{Z}`),
        " とする。",
        math(String.raw`\mu + kM_{\mathrm{col}} \in \mathbb{Z}`),
        " なので ",
        math(String.raw`\tilde\theta`),
        " の定義をこの添字に適用できる。",
      ]),
      displayMath(String.raw`\begin{aligned}
\tilde\theta_{\mu+kM_{\mathrm{col}}}
&= \frac{2\pi\left((\mu+kM_{\mathrm{col}})_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \tilde\theta\ \text{の定義を}\ \mu+kM_{\mathrm{col}}\ \text{で。}\blkref{def_theta_tilde})\\
&= \frac{2\pi\left(\left(\mu_{\mathbb R}+(kM_{\mathrm{col}})_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to \mu,\ b \to kM_{\mathrm{col}})\bigr)\\
&= \frac{2\pi\left(\left(\mu_{\mathbb R}+k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ (a \to k,\ b \to M_{\mathrm{col}})\bigr)\\
&= \frac{2\pi\left(\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律}\ p + q = q + p\ (p \to \mu_{\mathbb R},\ q \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R})\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \frac{2\pi\left(\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)+\left(-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R},\ z \to \tfrac12)\bigr)\\
&= \frac{2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}+\left(-\tfrac12\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の結合律}\ (p + q) + s = p + (q + s)\ (p \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R},\ q \to \mu_{\mathbb R},\ s \to -\tfrac12)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \frac{2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \mu_{\mathbb R},\ z \to \tfrac12)\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{2\pi\left(\left(\mu_{\mathbb R}-\tfrac12\right)+k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律}\ p + q = q + p\ (p \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R},\ q \to \mu_{\mathbb R}-\tfrac12)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)+2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb{R}\ \text{の分配法則})\\
&= \Bigl(2\pi\left(\mu_{\mathbb R}-\tfrac12\right)+2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\bigr)\\
&= \Bigl(2\pi\left(\mu_{\mathbb R}-\tfrac12\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}+\Bigl(2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \mathbb{R}\ \text{の右からの分配律})\\
&= \frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}+\Bigl(2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{を右辺から左辺へ}\bigr)\\
&= \tilde\theta_\mu+\Bigl(2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \tilde\theta_\mu\ \text{の定義。}\blkref{def_theta_tilde})\\
&= \tilde\theta_\mu+\Bigl(\left(2\pi k_{\mathbb R}\right)(M_{\mathrm{col}})_{\mathbb R}\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \mathbb{R}\ \text{の乗法の結合律を右辺から左辺へ})\\
&= \tilde\theta_\mu+\left(2\pi k_{\mathbb R}\right)\Bigl((M_{\mathrm{col}})_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}^{-1}\Bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の結合律})\\
&= \tilde\theta_\mu+\left(2\pi k_{\mathbb R}\right)1_{\mathbb R}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{の乗法の逆元}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr)\\
&= \tilde\theta_\mu+2\pi k_{\mathbb R}
&&(\because\ \mathbb{R}\ \text{の乗法の単位元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\tilde\theta_{\mu+kM_{\mathrm{col}}}
&= -\left(\tilde\theta_\mu+2\pi k_{\mathbb R}\right)
&&(\because\ \text{上の鎖})\\
&= \left(-\tilde\theta_\mu\right)+\left(-\left(2\pi k_{\mathbb R}\right)\right)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x \to \tilde\theta_\mu,\ y \to 2\pi k_{\mathbb R})\bigr)\\
&= \left(-\tilde\theta_\mu\right)+2\pi\left(-k_{\mathbb R}\right)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to 2\pi,\ t \to k_{\mathbb R})\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-\tilde\theta_\mu\right)+2\pi(-k)_{\mathbb R}
&&(\because\ \text{〔periodicity_of_check_fermi〕の準備の第一})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_1(\tilde\theta_{\mu+kM_{\mathrm{col}}})
&= \gamma_1(\tilde\theta_\mu+2\pi k_{\mathbb R})
&&(\because\ \text{上の第一の鎖})\\
&= \gamma_1(\tilde\theta_\mu)
&&(\because\ \text{〔periodicity_of_check_fermi〕(1) を}\ \theta = \tilde\theta_\mu\ \text{で}),\\[4pt]
\gamma_2(\tilde\theta_{\mu+kM_{\mathrm{col}}})
&= \gamma_2(\tilde\theta_\mu+2\pi k_{\mathbb R})
&&(\because\ \text{上の第一の鎖})\\
&= \gamma_2(\tilde\theta_\mu)
&&(\because\ \text{〔periodicity_of_check_fermi〕(1) を}\ \theta = \tilde\theta_\mu\ \text{で}),\\[4pt]
\gamma_2(-\tilde\theta_{\mu+kM_{\mathrm{col}}})
&= \gamma_2\bigl(\left(-\tilde\theta_\mu\right)+2\pi(-k)_{\mathbb R}\bigr)
&&(\because\ \text{上の第二の鎖})\\
&= \gamma_2(-\tilde\theta_\mu)
&&(\because\ \text{〔periodicity_of_check_fermi〕(1) を}\ \theta = -\tilde\theta_\mu,\ -k \in \mathbb{Z}\ \text{で})
\end{aligned}`),
    ],
  },
  {
    id: "note_gamma_kappa_identity_evenness",
    targets: ["gamma_kappa_identity"],
    title: { text: "sinh²(κ/2) の偶関数性" },
    body: [
      UNUSED,
      paragraph([
        "もとの主張 gamma_kappa_identity の三番目の式は κ を sinh²(κ/2) を通してだけ含むため、κ を −κ に置き換えても値が変わらない。",
        "この偶関数性は最終定理の証明では引用しない。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sinh^2\!\left(\frac{-\kappa}{2}\right)
&= \left(\sinh\frac{-\kappa}{2}\right)^2
   &&(\because \sinh^2 \text{ の記法}) \\
&= \left(\sinh\left(-\frac{\kappa}{2}\right)\right)^2
   &&(\because \mathbb R\text{ の四則 }\tfrac{-\kappa}{2} = -\tfrac{\kappa}{2}) \\
&= \left(-\sinh\frac{\kappa}{2}\right)^2
   &&(\because \text{〔sinh_is_odd〕を }x=\tfrac{\kappa}{2}\text{ に適用}) \\
&= \left(\sinh\frac{\kappa}{2}\right)^2
   &&(\because \mathbb R\text{ の四則 }(-a)^2 = a^2) \\
&= \sinh^2\!\left(\frac{\kappa}{2}\right)
   &&(\because \sinh^2 \text{ の記法})
\end{aligned}`),
    ],
  },
  {
    id: "note_Athetatilde_004_claim_eigenvector_only_two_eigenvalues",
    targets: ["eigenvector_of_A_theta_tilde"],
    title: { text: "A(θ̃_μ) の固有値が λ_{±,μ} の二つに限ること" },
    body: [
      UNUSED,
      paragraph([
        "主張 eigenvector_of_A_theta_tilde にあった項: ",
        math(String.raw`A(\tilde\theta_\mu)`),
        " の固有値は 〔def_lambda_pm_theta_tilde〕 の ",
        math(String.raw`\lambda_{\pm,\mu}`),
        " の 2 つに限り、",
        math(String.raw`\lambda_{+,\mu} \neq \lambda_{-,\mu}`),
        " である。以下はその証明（もとの証明の Step 1。記号 θ, g_1, a, b, r はもとの証明の冒頭の略記）。",
      ]),
      paragraph([
        "Step 1（固有値がこの 2 つに限ること）。",
        "〔def_gamma1_gamma2_of_theta〕",
        " より ",
        math(String.raw`A(\theta) = \begin{pmatrix} g_1 & a \\ -b & g_1\end{pmatrix}`),
        " である。",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        "（",
        "〔def_identity_matrix〕",
        "）とおき、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\lambda \text{ は } A(\theta) \text{ の固有値} \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v = \lambda v
   &&\bigl(\because \text{〔def_eigenvalue〕}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v - \lambda v = 0
   &&\bigl(\because \text{〔matrix_difference_zero_iff_equal〕}\text{ を } 2 \text{ 行 } 1 \text{ 列の行列 } A(\theta)v,\ \lambda v \text{ に適用}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v - \lambda (Iv) = 0
   &&\bigl(\because \text{〔identity_matrix_is_left_unit_of_mat_mult〕}\text{ を } 2 \text{ 行 } 1 \text{ 列の行列 } v \text{ に適用}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v - (\lambda I)v = 0
   &&\bigl(\because \text{〔scalar_multiple_factors_out_of_left_factor〕}\text{ を } a := \lambda,\ A := I,\ B := v \text{ に適用し、右辺から左辺へ}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ \left(A(\theta) - \lambda I\right)v = 0
   &&\bigl(\because \text{〔matrix_difference_mul_vector〕}\bigr) \\
&\iff \det\left(A(\theta) - \lambda I\right) = 0
   &&\bigl(\because \text{〔nonzero_kernel_iff_det_zero_two_by_two〕}\text{ を } B := A(\theta) - \lambda I \text{ に適用}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "準備として、",
        math(String.raw`\lambda, x, y \in \mathbb{C}`),
        " についての因数分解の恒等式を確かめる。差は ",
        "〔def_complex_difference〕",
        " の差、",
        math(String.raw`-z`),
        " は ",
        "〔multiply_by_minus_one〕",
        " の符号反転（",
        math(String.raw`-1_{\mathbb{C}}`),
        " は ",
        "〔inclusion_rr_to_cc〕",
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = -1`),
        "）、",
        math(String.raw`z^2`),
        " は ",
        "〔square_of_complex_number_is_product〕",
        " の二乗、",
        math(String.raw`2_{\mathbb{C}}`),
        " は ",
        "〔inclusion_rr_to_cc〕",
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = 2`),
        "、",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        "〔complex_numbers_form_a_field〕",
        " の加法の単位元である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\lambda - (x+y))(\lambda - (x-y))
&= \left(\lambda + \left(-\left(x+y\right)\right)\right)\left(\lambda + \left(-\left(x-y\right)\right)\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to \lambda,\ w \to x+y\text{ と } z \to \lambda,\ w \to x-y\text{ の 2 か所へ})) \\
&= \lambda\left(\lambda + \left(-\left(x-y\right)\right)\right) + \left(-\left(x+y\right)\right)\left(\lambda + \left(-\left(x-y\right)\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の右からの分配律}) \\
&= \left(\lambda\lambda + \lambda\left(-\left(x-y\right)\right)\right) + \left(\left(-\left(x+y\right)\right)\lambda + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の左からの分配律を 2 か所へ}) \\
&= \left(\left(\lambda\lambda + \lambda\left(-\left(x-y\right)\right)\right) + \left(-\left(x+y\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(\lambda\left(-\left(x-y\right)\right) + \left(-\left(x+y\right)\right)\lambda\right)\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律}) \\
&= \left(\lambda\lambda + \left(\left(-\left(x-y\right)\right)\lambda + \left(-\left(x+y\right)\right)\lambda\right)\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の積の可換律}) \\
&= \left(\lambda\lambda + \left(\left(-\left(x-y\right)\right) + \left(-\left(x+y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の右からの分配律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(\left(-1_{\mathbb{C}}\right)\left(x-y\right) + \left(-1_{\mathbb{C}}\right)\left(x+y\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔multiply_by_minus_one〕}\ (z \to x-y\text{ と } z \to x+y\text{ の 2 か所へ})) \\
&= \left(\lambda\lambda + \left(\left(-1_{\mathbb{C}}\right)\left(\left(x-y\right) + \left(x+y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の左からの分配律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(-\left(\left(x-y\right) + \left(x+y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔multiply_by_minus_one〕}\ (z \to (x-y)+(x+y))\text{ を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(-\left(\left(x+y\right) + \left(x-y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の可換律}) \\
&= \left(\lambda\lambda + \left(-\left(2_{\mathbb{C}}x\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔sum_plus_difference_is_twice_first_in_cc〕}\ (a \to x,\ b \to y)) \\
&= \left(\lambda\lambda + \left(-\left(\left(2_{\mathbb{C}}x\right)\lambda\right)\right)\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔negation_times_complex_is_negation_of_product_in_cc〕}\ (z \to 2_{\mathbb{C}}x,\ w \to \lambda)) \\
&= \left(\lambda\lambda - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to \lambda\lambda,\ w \to (2_{\mathbb{C}}x)\lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \text{〔square_of_complex_number_is_product〕}\ (z \to \lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(\left(x+y\right)\left(-\left(x-y\right)\right)\right)\right)
   \quad (\because \text{〔negation_times_complex_is_negation_of_product_in_cc〕}\ (z \to x+y,\ w \to -(x-y))) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(-\left(\left(x+y\right)\left(x-y\right)\right)\right)\right)
   \quad (\because \text{〔complex_times_negation_is_negation_of_product_in_cc〕}\ (z \to x+y,\ w \to x-y)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x+y\right)\left(x-y\right)
   \quad (\because \text{〔double_negation_in_cc〕}\ (z \to (x+y)(x-y))) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x\left(x-y\right) + y\left(x-y\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の右からの分配律}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x\left(x+\left(-y\right)\right) + y\left(x+\left(-y\right)\right)\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to x,\ w \to y)\text{ を 2 か所へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(xx + x\left(-y\right)\right) + \left(yx + y\left(-y\right)\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の左からの分配律を 2 か所へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(xx + \left(-\left(xy\right)\right)\right) + \left(yx + \left(-\left(yy\right)\right)\right)\right)
   \quad (\because \text{〔complex_times_negation_is_negation_of_product_in_cc〕}\ (z \to x,\ w \to y\text{ と } z \to y,\ w \to y\text{ の 2 か所へ})) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(xx + \left(-\left(xy\right)\right)\right) + yx\right) + \left(-\left(yy\right)\right)\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(xx - xy\right) + yx\right) - yy\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to xx,\ w \to xy\text{ と } z \to (xx - xy) + yx,\ w \to yy\text{ の 2 か所へ})\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(x^2 - xy\right) + yx\right) - y^2\right)
   \quad (\because \text{〔square_of_complex_number_is_product〕}\ (z \to x\text{ と } z \to y\text{ の 2 か所へ})\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(x^2 - xy\right) + xy\right) - y^2\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の積の可換律}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(x^2 + \left(-\left(xy\right)\right)\right) + xy\right) - y^2\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to x^2,\ w \to xy)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(x^2 + \left(\left(-\left(xy\right)\right) + xy\right)\right) - y^2\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(x^2 + 0_{\mathbb{C}}\right) - y^2\right)
   \quad (\because \text{〔negation_plus_self_is_zero_in_cc〕}\ (\text{主張の } x \to xy)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x^2 - y^2\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の単位元})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`1_{\mathbb{C}}`),
        " は ",
        "〔inclusion_rr_to_cc〕",
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = 1`),
        "（",
        "〔complex_numbers_form_a_field〕",
        " の積の単位元）である。そこで",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\det\left(A(\theta) - \lambda I\right)
&= \det\begin{pmatrix}
     A(\theta)_{11} - (\lambda I)_{11} & A(\theta)_{12} - (\lambda I)_{12} \\
     A(\theta)_{21} - (\lambda I)_{21} & A(\theta)_{22} - (\lambda I)_{22}
   \end{pmatrix}
   \quad (\because \text{〔def_matrix_difference〕}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda I_{11} & A(\theta)_{12} - \lambda I_{12} \\
     A(\theta)_{21} - \lambda I_{21} & A(\theta)_{22} - \lambda I_{22}
   \end{pmatrix}
   \quad (\because \text{〔def_matrix_scalar_multiple〕}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda \delta_{11} & A(\theta)_{12} - \lambda \delta_{12} \\
     A(\theta)_{21} - \lambda \delta_{21} & A(\theta)_{22} - \lambda \delta_{22}
   \end{pmatrix}
   \quad (\because \text{〔def_identity_matrix〕}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda \cdot 1_{\mathbb{C}} & A(\theta)_{12} - \lambda \cdot 0_{\mathbb{C}} \\
     A(\theta)_{21} - \lambda \cdot 0_{\mathbb{C}} & A(\theta)_{22} - \lambda \cdot 1_{\mathbb{C}}
   \end{pmatrix}
   \quad (\because \text{〔def_kronecker_delta〕}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} - \lambda \cdot 0_{\mathbb{C}} \\
     A(\theta)_{21} - \lambda \cdot 0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の乗法の単位元 }\lambda\cdot 1_{\mathbb{C}} = \lambda\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} - 0_{\mathbb{C}} \\
     A(\theta)_{21} - 0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \text{〔complex_times_zero_is_zero〕}\ (z \to \lambda)\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} + \left(-0_{\mathbb{C}}\right) \\
     A(\theta)_{21} + \left(-0_{\mathbb{C}}\right) & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \text{〔def_complex_difference〕}\ (z \to A(\theta)_{12},\ w \to 0_{\mathbb{C}}\text{ と }z \to A(\theta)_{21},\ w \to 0_{\mathbb{C}}\text{ の 2 成分へ同時適用})) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} + \left(-1_{\mathbb{C}}\right)0_{\mathbb{C}} \\
     A(\theta)_{21} + \left(-1_{\mathbb{C}}\right)0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \text{〔multiply_by_minus_one〕}\ (z \to 0_{\mathbb{C}})\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} + 0_{\mathbb{C}} \\
     A(\theta)_{21} + 0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \text{〔complex_times_zero_is_zero〕}\ (z \to -1_{\mathbb{C}})\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} \\
     A(\theta)_{21} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の単位元 }z + 0_{\mathbb{C}} = z\ (z \to A(\theta)_{12}\text{ と }z \to A(\theta)_{21}\text{ の 2 成分へ同時適用})) \\
&= \det\begin{pmatrix} g_1-\lambda & a \\ -b & g_1-\lambda\end{pmatrix}
   \quad (\because \text{〔def_gamma1_gamma2_of_theta〕}) \\
&= (g_1-\lambda)(g_1-\lambda) - a\cdot(-b)
   \quad (\because \text{〔def_det_two_by_two〕}) \\
&= (g_1-\lambda)(g_1-\lambda) + \left(-\left(a(-b)\right)\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to (g_1-\lambda)(g_1-\lambda),\ w \to a(-b))) \\
&= (g_1-\lambda)(g_1-\lambda) + \left(-\left(-\left(ab\right)\right)\right)
   \quad (\because \text{〔complex_times_negation_is_negation_of_product_in_cc〕}\ (z \to a,\ w \to b)) \\
&= (g_1-\lambda)(g_1-\lambda) + ab
   \quad (\because \text{〔double_negation_in_cc〕}\ (z \to ab)) \\
&= \left(g_1+(-\lambda)\right)\left(g_1+(-\lambda)\right) + ab
   \quad (\because \text{〔def_complex_difference〕}\ (z \to g_1,\ w \to \lambda)\text{ を 2 か所へ}) \\
&= \left(g_1\left(g_1+(-\lambda)\right) + (-\lambda)\left(g_1+(-\lambda)\right)\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の右からの分配律}) \\
&= \left(\left(g_1g_1 + g_1(-\lambda)\right) + \left((-\lambda)g_1 + (-\lambda)(-\lambda)\right)\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の左からの分配律を 2 か所へ}) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left((-\lambda)g_1 + (-\lambda)(-\lambda)\right)\right) + ab
   \quad (\because \text{〔complex_times_negation_is_negation_of_product_in_cc〕}\ (z \to g_1,\ w \to \lambda)) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(\lambda g_1\right)\right) + \left(-\left(\lambda(-\lambda)\right)\right)\right)\right) + ab
   \quad (\because \text{〔negation_times_complex_is_negation_of_product_in_cc〕}\ (z \to \lambda,\ w \to g_1\text{ と } z \to \lambda,\ w \to -\lambda\text{ の 2 か所へ})) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(\lambda g_1\right)\right) + \left(-\left(-\left(\lambda\lambda\right)\right)\right)\right)\right) + ab
   \quad (\because \text{〔complex_times_negation_is_negation_of_product_in_cc〕}\ (z \to \lambda,\ w \to \lambda)) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(\lambda g_1\right)\right) + \lambda\lambda\right)\right) + ab
   \quad (\because \text{〔double_negation_in_cc〕}\ (z \to \lambda\lambda)) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(g_1\lambda\right)\right) + \lambda\lambda\right)\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の積の可換律}\ (\lambda g_1 = g_1\lambda)) \\
&= \left(\left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(-\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(\left(-\left(g_1\lambda\right)\right) + \left(-\left(g_1\lambda\right)\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律}) \\
&= \left(\left(g_1g_1 + \left(\left(-1_{\mathbb{C}}\right)\left(g_1\lambda\right) + \left(-1_{\mathbb{C}}\right)\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔multiply_by_minus_one〕}\ (z \to g_1\lambda)\text{ を 2 か所へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(g_1\lambda + g_1\lambda\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の左からの分配律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(1_{\mathbb{C}}\left(g_1\lambda\right) + 1_{\mathbb{C}}\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の積の単位元を 2 か所へ右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の右からの分配律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(2_{\mathbb{C}}\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔one_plus_one_is_two_in_cc〕}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の積の結合律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \text{〔multiply_by_minus_one〕}\ (z \to (2_{\mathbb{C}}g_1)\lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(g_1g_1 + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right)\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の可換律}) \\
&= \left(\lambda\lambda + \left(\left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right) + g_1g_1\right)\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の可換律}) \\
&= \left(\left(\lambda\lambda + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right) + g_1g_1\right) + ab
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right) + \left(g_1g_1 + ab\right)
   \quad (\because \text{〔complex_numbers_form_a_field〕}\text{ の加法の結合律}) \\
&= \left(\lambda\lambda - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1g_1 + ab\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to \lambda\lambda,\ w \to (2_{\mathbb{C}}g_1)\lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + ab\right)
   \quad (\because \text{〔square_of_complex_number_is_product〕}\ (z \to \lambda\text{ と } z \to g_1\text{ の 2 か所へ})\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-r^2\right)_{\mathbb{C}}\right)
   \quad (\because \text{〔relation_of_gamma_2_theta_tilde〕}\ (2)\ (ab = (-|a|^2)_{\mathbb{C}},\ r = |a|)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left((-1)\,r^2\right)_{\mathbb{C}}\right)
   \quad (\because \mathbb{R}\ \text{で}\ (-1)x = -x\ \text{（}\mathbb{R}\ \text{は体 }\text{〔set_and_algebra_notation〕}\text{）}\text{の}\ x \to r^2\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + (-1)_{\mathbb{C}}\left(r^2\right)_{\mathbb{C}}\right)
   \quad (\because \text{〔real_inclusion_preserves_product〕}\ (a \to -1,\ b \to r^2)\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-1_{\mathbb{C}}\right)\left(r^2\right)_{\mathbb{C}}\right)
   \quad (\because \text{〔inclusion_rr_to_cc〕}\ \text{の}\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) = (-1)_{\mathbb{C}}\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-1_{\mathbb{C}}\right)\left(r_{\mathbb{C}}\right)^2\right)
   \quad (\because \text{〔real_inclusion_preserves_power〕}\ (r \to r,\ m \to 2)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-\left(r_{\mathbb{C}}\right)^2\right)\right)
   \quad (\because \text{〔multiply_by_minus_one〕}\ (z \to (r_{\mathbb{C}})^2)\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 - \left(r_{\mathbb{C}}\right)^2\right)
   \quad (\because \text{〔def_complex_difference〕}\ (z \to g_1^2,\ w \to (r_{\mathbb{C}})^2)\ \text{を右辺から左辺へ}) \\
&= (\lambda - (g_1+r))(\lambda - (g_1-r))
   \quad (\because \text{準備の因数分解の恒等式}\ (x \to (g_1)_{\mathbb{C}},\ y \to r_{\mathbb{C}})\text{ を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\mathbb{C}`),
        " は体（",
        "〔complex_numbers_form_a_field〕",
        "）ゆえ零因子を持たないから、この積が ",
        math(String.raw`0`),
        " になるのは ",
        math(String.raw`\lambda = g_1 \pm r`),
        " のときに限る。",
        "〔relation_of_gamma_2_theta_tilde〕",
        " (4) の ",
        math(String.raw`\sqrt{-ab} = r`),
        " より、これは statement の ",
        math(String.raw`\lambda_{\pm,\mu}`),
        " に一致する。",
        math(String.raw`r > 0`),
        " なので ",
        math(String.raw`\lambda_{+,\mu} - \lambda_{-,\mu} = 2r \neq 0`),
        "。",
      ]),
    ],
  },
  {
    id: "note_closing_007_theorem_max_eigenvector_in_even_sector_parity_form",
    targets: ["max_eigenvector_in_even_sector"],
    title: { text: "ε が数演算子のパリティ (−1)^{M_col} Π(I − 2ň_μ) に一致すること" },
    body: [
      UNUSED,
      paragraph([
        "主張 max_eigenvector_in_even_sector にあった項 (3): ",
        math(String.raw`\varepsilon
= (-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)`),
        "。以下はその証明（もとの証明の (3) の段。(1) はもとの主張の ",
        math(String.raw`\eta_{(1,\dots,1)} = +1`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\right)\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
&&(\because\ \text{〔epsilon_eigenvalue_on_check_Q〕}\ \text{(4)}) \\
&= \left(1_{\mathbb{C}}(-1)^{M_{\mathrm{col}}}\right)\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
&&(\because\ \text{(1)}) \\
&= (-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
&&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\text{〔complex_numbers_form_a_field〕})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_evensector_003b_claim_conjugate_index_of_check_Z_Y_unused_item_conjugate_index_matrices",
    targets: ["conjugate_index_of_check_Z_Y"],
    title: { text: "Ž・Y̌ の添字 M_col+1−μ と 1−μ が同じ行列を与えること" },
    body: [
      UNUSED,
      paragraph([
        "主張 conjugate_index_of_check_Z_Y にあった項 (3): ",
        math(String.raw`\check{Z}_{M_{\mathrm{col}}+1-\mu} = \check{Z}_{1-\mu},
\qquad \check{Y}_{M_{\mathrm{col}}+1-\mu} = \check{Y}_{1-\mu}`),
        "。以下はその証明（もとの証明の (3) の段）。",
      ]),
      paragraph([
        "〔half_integer_checkZ_periodicity〕",
        " と ",
        "〔half_integer_checkY_periodicity〕",
        "（添字の周期性）を添字 ",
        math(String.raw`1-\mu \in \mathbb{Z}`),
        " に適用すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_{M_{\mathrm{col}}+1-\mu}
&=\check{Z}_{(1-\mu)+M_{\mathrm{col}}}
&&\bigl(\because (1-\mu)+M_{\mathrm{col}}=M_{\mathrm{col}}+1-\mu\bigr)\\
&=\check{Z}_{1-\mu}
&&\bigl(\because \text{〔half_integer_checkZ_periodicity〕}\bigr),\\[2pt]
\check{Y}_{M_{\mathrm{col}}+1-\mu}
&=\check{Y}_{(1-\mu)+M_{\mathrm{col}}}
&&\bigl(\because (1-\mu)+M_{\mathrm{col}}=M_{\mathrm{col}}+1-\mu\bigr)\\
&=\check{Y}_{1-\mu}
&&\bigl(\because \text{〔half_integer_checkY_periodicity〕}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "この適用では、添字の周期性を ", math(String.raw`\check{\mathcal{M}}`),
        " の外の添字 ", math(String.raw`1-\mu`),
        " に用いている。添字の周期性を ", math(String.raw`\mu\in\mathbb Z`),
        " で述べたことが、この橋渡しを可能にする。",
      ]),
    ],
  },
  {
    id: "note_Athetatilde_006_claim_det_A_unused_equalities",
    targets: ["det_A_theta_tilde"],
    title: { text: "det A(θ̃_μ) = 1、γ_1^2 + γ_2γ_2(−·) = 1、λ_{+,μ}λ_{−,μ} = 1" },
    body: [
      UNUSED,
      paragraph(["主張 det_A_theta_tilde にあった等式:"]),
      displayMath(
        String.raw`\det A(\tilde\theta_\mu) = 1,
\qquad
\gamma_1(\tilde\theta_\mu)^2 + \gamma_2(\tilde\theta_\mu)\gamma_2(-\tilde\theta_\mu) = 1,
\qquad
\lambda_{+,\mu}\,\lambda_{-,\mu} = 1`,
      ),
      paragraph([
        "（第 1・第 2 の等式は ",
        math(String.raw`\mathbb{C}`),
        " の等式で、実数 ",
        math(String.raw`\gamma_1(\tilde\theta_\mu)`),
        " と ",
        math(String.raw`1`),
        " は ",
        "〔inclusion_rr_to_cc〕",
        " の像として読む。",
        math(String.raw`\lambda_{\pm,\mu} \in \mathbb{R}`),
        "（",
        "〔def_lambda_pm_theta_tilde〕",
        "）なので第 3 の等式は ",
        math(String.raw`\mathbb{R}`),
        " の等式である）。主張に残した ",
        math(String.raw`\gamma_1(\tilde\theta_\mu)^2 = 1 + \left|\gamma_2(\tilde\theta_\mu)\right|^2`),
        " は、もとは「とくに ",
        "〔relation_of_gamma_2_theta_tilde〕",
        " (2) と合わせて」としてこれらに続けていた。第 2 の等式は、主張に残した等式の証明が使うので、本文の証明の「第四に」の段に残っている。",
      ]),
      paragraph([
        "以下は第 1 と第 3 の等式の証明（もとの証明の段。記号 ",
        math(String.raw`\theta := \tilde\theta_\mu`),
        "・",
        math(String.raw`r := \left|\gamma_2(\theta)\right|`),
        " はもとの証明の冒頭の略記。「上の第 2 の等式の鎖」は本文の証明の「第四に」の段の鎖）。",
      ]),
      paragraph(["第 1 の等式は、主張の左辺から次のとおりである。"]),
      displayMath(String.raw`\begin{aligned}
\det A(\theta)
&= \det\begin{pmatrix}
   \gamma_1(\theta) & \gamma_2(\theta) \\
   -\gamma_2(-\theta) & \gamma_1(\theta)
   \end{pmatrix}
&&(\because\ \text{〔def_gamma1_gamma2_of_theta〕})\\
&= \gamma_1(\theta)\gamma_1(\theta) - \gamma_2(\theta)\bigl(-\gamma_2(-\theta)\bigr)
&&(\because\ \text{〔def_det_two_by_two〕})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(-\bigl(\gamma_2(\theta)(-\gamma_2(-\theta))\bigr)\Bigr)
&&(\because\ \text{〔def_complex_difference〕})\\
&= \gamma_1(\theta)\gamma_1(\theta) + (-1_{\mathbb{C}})\Bigl(\gamma_2(\theta)\bigl((-1_{\mathbb{C}})\gamma_2(-\theta)\bigr)\Bigr)
&&(\because\ \text{〔multiply_by_minus_one〕}\ \text{を 2 箇所へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(\gamma_2(\theta)\gamma_2(-\theta)\bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の積の結合律・可換律})\\
&= \gamma_1(\theta)\gamma_1(\theta) + 1_{\mathbb{C}}\bigl(\gamma_2(\theta)\gamma_2(-\theta)\bigr)
&&(\because\ \text{〔minus_one_times_minus_one_is_one_in_cc〕})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の積の単位元})\\
&= \gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \text{〔square_of_complex_number_is_product〕}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= 1
&&(\because\ \text{上の第 2 の等式の鎖})
\end{aligned}`),
      paragraph([
        "第 3 の等式。",
        "〔def_lambda_pm_theta_tilde〕",
        " より ",
        math(String.raw`\lambda_{\pm,\mu} = \gamma_1(\theta) \pm r \in \mathbb{R}`),
        "、",
        "〔relation_of_gamma_2_theta_tilde〕",
        " (2) より ",
        math(String.raw`\gamma_2(\theta)\gamma_2(-\theta) = (-r^2)_{\mathbb{C}}`),
        " である。まず ",
        math(String.raw`\mathbb{C}`),
        " の中で",
      ]),
      displayMath(String.raw`\begin{aligned}
(\lambda_{+,\mu}\lambda_{-,\mu})_{\mathbb{C}}
&= (\lambda_{+,\mu})_{\mathbb{C}}\,(\lambda_{-,\mu})_{\mathbb{C}}
&&(\because\ \text{〔real_inclusion_preserves_product〕}\ \text{を右辺から左辺へ})\\
&= \bigl(\gamma_1(\theta) + r\bigr)_{\mathbb{C}}\,\bigl(\gamma_1(\theta) - r\bigr)_{\mathbb{C}}
&&(\because\ \text{〔def_lambda_pm_theta_tilde〕})\\
&= \bigl(\gamma_1(\theta)_{\mathbb{C}} + r_{\mathbb{C}}\bigr)\bigl(\gamma_1(\theta) - r\bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{〔real_inclusion_preserves_sum〕}\ (a \to \gamma_1(\theta),\ b \to r)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(\gamma_1(\theta) + r\bigr)\bigl(\gamma_1(\theta) - r\bigr)
&&\bigl(\because\ \text{〔real_inclusion_preserves_difference〕}\ (y \to \gamma_1(\theta),\ z \to r)\ \text{を右辺から左辺へ。この行から}\ \gamma_1(\theta)\ \text{の像の記号を省き、}\ r\ \text{の像の記号は書き戻す行の直前まで省く}\bigr)\\
&= \bigl(\gamma_1(\theta) + r\bigr)\bigl(\gamma_1(\theta) + (-r)\bigr)
&&(\because\ \text{〔def_complex_difference〕})\\
&= \bigl(\gamma_1(\theta) + r\bigr)\gamma_1(\theta) + \bigl(\gamma_1(\theta) + r\bigr)(-r)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の分配律（外側の積へ）})\\
&= \bigl(\gamma_1(\theta)\gamma_1(\theta) + r\gamma_1(\theta)\bigr) + \bigl(\gamma_1(\theta)(-r) + r(-r)\bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の分配律を 2 箇所へ（内側の積へ）})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(r\gamma_1(\theta) + \bigl(\gamma_1(\theta)(-r) + r(-r)\bigr)\Bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の和の結合律})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\bigl(r\gamma_1(\theta) + \gamma_1(\theta)(-r)\bigr) + r(-r)\Bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の和の結合律を右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\bigl(r\gamma_1(\theta) + \gamma_1(\theta)\bigl((-1_{\mathbb{C}})r\bigr)\bigr) + r\bigl((-1_{\mathbb{C}})r\bigr)\Bigr)
&&(\because\ \text{〔multiply_by_minus_one〕}\ \text{を 2 箇所へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\bigl(r\gamma_1(\theta) + (-1_{\mathbb{C}})\bigl(r\gamma_1(\theta)\bigr)\bigr) + (-1_{\mathbb{C}})(rr)\Bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の積の結合律・可換律})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\Bigl(r\gamma_1(\theta) + \bigl(-\bigl(r\gamma_1(\theta)\bigr)\bigr)\Bigr) + \bigl(-(rr)\bigr)\Bigr)
&&(\because\ \text{〔multiply_by_minus_one〕}\ \text{を 2 箇所へ右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl(0_{\mathbb{C}} + (-(rr))\bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の加法逆元})\\
&= \bigl(\gamma_1(\theta)\gamma_1(\theta) + 0_{\mathbb{C}}\bigr) + \bigl(-(rr)\bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の和の結合律を右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl(-(rr)\bigr)
&&(\because\ \text{〔complex_numbers_form_a_field〕}\ \text{の零元})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(-\bigl((rr)_{\mathbb{C}}\bigr)\Bigr)
&&(\because\ \text{〔real_inclusion_preserves_product〕}\ \text{。この行から}\ r\ \text{の像の記号を書き戻す})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(-\bigl((r^2)_{\mathbb{C}}\bigr)\Bigr)
&&(\because\ \text{〔square_of_real_number_is_product〕}\ \text{を右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + (-1_{\mathbb{C}})(r^2)_{\mathbb{C}}
&&(\because\ \text{〔multiply_by_minus_one〕})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl((-1)r^2\bigr)_{\mathbb{C}}
&&(\because\ \text{〔real_inclusion_preserves_product〕}\ \text{（}-1_{\mathbb{C}}\ \text{は略記}\ (-1)_{\mathbb{C}}\text{）})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl(-r^2\bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の四則}\ (-1)x = -x)\\
&= \gamma_1(\theta)^2 + \bigl(-r^2\bigr)_{\mathbb{C}}
&&(\because\ \text{〔square_of_complex_number_is_product〕}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= \gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \text{〔relation_of_gamma_2_theta_tilde〕}\ (2)\ \text{を右辺から左辺へ})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{上の第 2 の等式の鎖})
\end{aligned}`),
      paragraph(["であり、これを実数の対として読むと"]),
      displayMath(String.raw`\begin{aligned}
(\lambda_{+,\mu}\lambda_{-,\mu},\ 0)
&= (\lambda_{+,\mu}\lambda_{-,\mu})_{\mathbb{C}}
&&(\because\ \text{〔inclusion_rr_to_cc〕})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{直前の鎖})\\
&= (1,\ 0)
&&(\because\ \text{〔inclusion_rr_to_cc〕})
\end{aligned}`),
      paragraph([
        "となる。",
        "〔definition_of_cc〕",
        " の台集合 ",
        math(String.raw`\mathbb{R}^2`),
        " の元は成分がすべて等しいときに限り等しいので、第 1 成分を比べて ",
        math(String.raw`\lambda_{+,\mu}\lambda_{-,\mu} = 1`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の等式）を得る。",
      ]),
    ],
  },
  {
    id: "note_Athetatilde_009_claim_lambda_eq_exp_gamma_unused_separation",
    targets: ["lambda_eq_exp_gamma_theta_tilde"],
    title: { text: "λ_{+,μ} > 1 > λ_{−,μ} > 0（2 つの固有値の分離）" },
    body: [
      UNUSED,
      paragraph([
        "主張 lambda_eq_exp_gamma_theta_tilde にあった後半: とくに ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        "（",
        "〔gamma_theta_tilde_mu_positive〕",
        "）なので",
      ]),
      displayMath(String.raw`\lambda_{+,\mu} > 1 > \lambda_{-,\mu} > 0`),
      paragraph([
        "であり、2 つの固有値は必ず分離している。以下はその証明（もとの証明の Step 3。",
        math(String.raw`t := \gamma(\tilde\theta_\mu)`),
        " ともとの証明の準備 (b) の ",
        math(String.raw`0 < t`),
        "、Step 2 の ",
        math(String.raw`\lambda_{\pm,\mu} = \exp(\pm t)`),
        " を使う）。",
      ]),
      paragraph([
        "Step 3（分離）。まず ",
        math(String.raw`-t < 0`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&0 < t
&&(\because\ \text{準備 (b)})\\
&\Longrightarrow\ 0 + (-t) < t + (-t)
&&(\because\ \mathbb{R}\ \text{の順序は両辺に同じ数を足しても保たれる})\\
&\Longrightarrow\ -t < 0
&&(\because\ \mathbb{R}\ \text{の四則})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\lambda_{+,\mu}
&= \exp(t)
&&(\because\ \text{Step 2})\\
&> \exp(0)
&&(\because\ \text{〔real_exp_strictly_increasing〕}\ \text{を}\ 0 < t\ \text{に適用})\\
&= 1
&&(\because\ \text{〔scalar_exp_zero〕}\ (K = \mathbb{R}))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
1
&= \exp(0)
&&(\because\ \text{〔scalar_exp_zero〕}\ (K = \mathbb{R}))\\
&> \exp(-t)
&&(\because\ \text{〔real_exp_strictly_increasing〕}\ \text{を}\ -t < 0\ \text{に適用})\\
&= \lambda_{-,\mu}
&&(\because\ \text{Step 2})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\lambda_{-,\mu}
&= \exp(-t)
&&(\because\ \text{Step 2})\\
&> 0
&&(\because\ \text{〔real_exp_positive〕}\ \text{を}\ x = -t\ \text{に適用})
\end{aligned}`,
      ),
      paragraph([
        "三つを合わせて ",
        math(String.raw`\lambda_{+,\mu} > 1 > \lambda_{-,\mu} > 0`),
        " であり、",
        math(String.raw`\mathbb{R}`),
        " の順序の推移律より ",
        math(String.raw`\lambda_{+,\mu} > \lambda_{-,\mu}`),
        "、すなわち 2 つの固有値は分離している。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_claim_conjugate_index_of_hat_Z_Y_unused_item_phase_conjugation",
    targets: ["conjugate_index_of_hat_Z_Y"],
    title: { text: "共役添字の位相の反転 exp(−i(j θ_{μ̄})) = exp(i(j θ_μ))" },
    body: [
      UNUSED,
      paragraph([
        "主張 conjugate_index_of_hat_Z_Y にあった項 (2)（",
        math(String.raw`\bar\mu`),
        " は ",
        "〔def_hat_index_set〕",
        " の共役添字）: ",
        math(String.raw`\exp(-i(j_{\mathbb R}\theta_{\bar\mu})_{\mathbb C}) = \exp(i(j_{\mathbb R}\theta_\mu)_{\mathbb C})
\qquad (\mu \in \hat{\mathcal{M}},\ j \in \mathbb{Z})`),
        "。",
      ]),
      paragraph([
        "主張でこの項に続けていた文: ここで ",
        math(String.raw`j_{\mathbb R}`),
        " は ",
        "〔def_theta_tilde〕",
        " の整数の実数への像、",
        math(String.raw`r_{\mathbb C}`),
        "（",
        math(String.raw`r\in\mathbb R`),
        "）は ",
        "〔inclusion_rr_to_cc〕",
        " の像で、(2) の ",
        math(String.raw`-i(\cdot)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        "〔multiply_by_minus_one〕",
        "）を掛けた ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " の意味である。(2) は、",
        math(String.raw`\hat Z_{\bar\mu}`),
        "・",
        math(String.raw`\hat Y_{\bar\mu}`),
        " の係数が ",
        math(String.raw`\hat Z_\mu`),
        "・",
        math(String.raw`\hat Y_\mu`),
        " の係数の位相を反転したものであることを言う。(2) の証明は全実数上の ",
        math(String.raw`\cos,\sin`),
        " の拡張（",
        "〔euler_formula_cos_sin〕",
        " の前置きのとおり未整備）を、",
        "〔exp_of_negative_i_two_pi_integer_is_one〕",
        " を通じて前提とする。",
      ]),
      paragraph(["以下はその証明（もとの証明の (2) の段。(1) は本文に残る主張の (1) の ", math(String.raw`\theta_{M_{\mathrm{col}}-\mu} = 2\pi - \theta_\mu`), "）。"]),
      paragraph([
        math(String.raw`j \in \mathbb{Z}`),
        " とする。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " なら ",
        math(String.raw`\bar\mu = M_{\mathrm{col}}`),
        "（",
        "〔def_hat_index_set〕",
        "）であり、",
        "〔integer_momentum_special_values〕",
        " (3) により両辺はともに ",
        math(String.raw`1_{\mathbb C}`),
        " である。以下 ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " とし、",
        math(String.raw`\bar\mu = M_{\mathrm{col}}-\mu`),
        " である。準備として、指数の中の実数を (1) で書き直す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
j_{\mathbb R}\theta_{\bar\mu}
&= j_{\mathbb R}\left(2\pi - \theta_\mu\right)
   &&(\because\ \bar\mu = M_{\mathrm{col}}-\mu\ \text{と (1)}) \\
&= j_{\mathbb R}\cdot2\pi - j_{\mathbb R}\theta_\mu
   &&(\because\ \mathbb R\text{ の分配法則}) \\
&= 2\pi j_{\mathbb R} - j_{\mathbb R}\theta_\mu
   &&(\because\ \mathbb R\text{ の積の交換律}) \\
&= 2\pi j_{\mathbb R} + \left(-(j_{\mathbb R}\theta_\mu)\right)
   &&(\because\ \text{〔def_real_difference〕})
\end{aligned}`,
      ),
      paragraph([
        "また、",
        math(String.raw`-i`),
        " を ",
        math(String.raw`(-(j_{\mathbb R}\theta_\mu))_{\mathbb C}`),
        " に掛けたものを書き直す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-i)\left(-(j_{\mathbb R}\theta_\mu)\right)_{\mathbb C}
&= (-i)\left((-1_{\mathbb R})(j_{\mathbb R}\theta_\mu)\right)_{\mathbb C}
   &&(\because\ \text{〔real_minus_one_times_is_negation〕}\ (a \to j_{\mathbb R}\theta_\mu)\ \text{を右辺から左辺へ}) \\
&= (-i)\left((-1_{\mathbb R})_{\mathbb C}\,(j_{\mathbb R}\theta_\mu)_{\mathbb C}\right)
   &&(\because\ \text{〔real_inclusion_preserves_product〕}) \\
&= \left((-1_{\mathbb C})\,i\right)\left((-1_{\mathbb C})\,(j_{\mathbb R}\theta_\mu)_{\mathbb C}\right)
   &&\bigl(\because\ \text{〔multiply_by_minus_one〕}\ \text{と}\ (-1_{\mathbb R})_{\mathbb C}=(-1_{\mathbb R},0_{\mathbb R})=-1_{\mathbb C}\ (\text{〔inclusion_rr_to_cc〕})\bigr) \\
&= \left((-1_{\mathbb C})(-1_{\mathbb C})\right)\left(i\,(j_{\mathbb R}\theta_\mu)_{\mathbb C}\right)
   &&(\because\ \mathbb C\text{ の積の結合律と交換律。}\text{〔complex_numbers_form_a_field〕}) \\
&= 1_{\mathbb C}\left(i\,(j_{\mathbb R}\theta_\mu)_{\mathbb C}\right)
   &&(\because\ (-1_{\mathbb C})(-1_{\mathbb C})=1_{\mathbb C}\ (\text{〔complex_numbers_form_a_field〕})) \\
&= i\,(j_{\mathbb R}\theta_\mu)_{\mathbb C}
   &&(\because\ 1_{\mathbb C}\text{ は積の単位元}\ (\text{〔complex_numbers_form_a_field〕}))
\end{aligned}`,
      ),
      paragraph(["これらを使って、主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i(j_{\mathbb R}\theta_{\bar\mu})_{\mathbb C})
&= \exp\!\left((-i)\left(2\pi j_{\mathbb R} + \left(-(j_{\mathbb R}\theta_\mu)\right)\right)_{\mathbb C}\right)
   &&(\because\ \text{準備の第一の鎖}) \\
&= \exp\!\left((-i)\left((2\pi j_{\mathbb R})_{\mathbb C} + \left(-(j_{\mathbb R}\theta_\mu)\right)_{\mathbb C}\right)\right)
   &&(\because\ \text{〔real_inclusion_preserves_sum〕}) \\
&= \exp\!\left((-i)(2\pi j_{\mathbb R})_{\mathbb C} + (-i)\left(-(j_{\mathbb R}\theta_\mu)\right)_{\mathbb C}\right)
   &&(\because\ \mathbb C\text{ の分配法則。}\text{〔complex_numbers_form_a_field〕}) \\
&= \exp\!\left((-i)(2\pi j_{\mathbb R})_{\mathbb C} + i(j_{\mathbb R}\theta_\mu)_{\mathbb C}\right)
   &&(\because\ \text{準備の第二の鎖}) \\
&= \exp((-i)(2\pi j_{\mathbb R})_{\mathbb C})\,\exp(i(j_{\mathbb R}\theta_\mu)_{\mathbb C})
   &&(\because\ \text{〔scalar_exp_product〕}\text{ を }K=\mathbb C\text{ で}) \\
&= 1_{\mathbb C}\,\exp(i(j_{\mathbb R}\theta_\mu)_{\mathbb C})
   &&(\because\ \text{〔exp_of_negative_i_two_pi_integer_is_one〕}\ (n \to j)) \\
&= \exp(i(j_{\mathbb R}\theta_\mu)_{\mathbb C})
   &&(\because\ 1_{\mathbb C}\text{ は積の単位元}\ (\text{〔complex_numbers_form_a_field〕}))
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_minus_sector_claim_integer_momentum_special_values_unused_item_pi_mode",
    targets: ["integer_momentum_special_values"],
    title: { text: "運動量 π のモード θ_{M_col/2} = π" },
    body: [
      UNUSED,
      paragraph([
        "主張 integer_momentum_special_values にあった項 (2): ",
        math(String.raw`M_{\mathrm{col}} = 2m\ (m\in\mathbb Z)\text{ と書けるとき}\quad \theta_{m} = \pi`),
        "。主張では、",
        math(String.raw`M_{\mathrm{col}}`),
        " が偶数のときの ",
        math(String.raw`\mu = M_{\mathrm{col}}/2`),
        " を運動量 ",
        math(String.raw`\pi`),
        " のモードと呼んでいた。また主張の (3) に続けて、(3) は零モードの ",
        math(String.raw`\hat Z_{M_{\mathrm{col}}}`),
        "・",
        math(String.raw`\hat Y_{M_{\mathrm{col}}}`),
        "（",
        "〔def_integer_momentum_hatZ〕",
        "・",
        "〔def_integer_momentum_hatY〕",
        "）の係数がすべて ",
        math(String.raw`1_{\mathbb C}`),
        " であることを言う、と書いていた。",
      ]),
      paragraph(["以下は (2) の証明（もとの証明の (2) の段）。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}=2m`),
        " とする。包含は積を保つので ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}=2_{\mathbb R}\,m_{\mathbb R}`),
        "（",
        "〔def_theta_tilde〕",
        " の前置き）であり、",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " から ",
        math(String.raw`m_{\mathbb R}\neq0_{\mathbb R}`),
        " である（",
        math(String.raw`m_{\mathbb R}=0_{\mathbb R}`),
        " なら積は ",
        math(String.raw`0_{\mathbb R}`),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\theta_{m}
&=\frac{2\pi\,m_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \text{〔def_theta_integer_momentum〕}\text{ を }\mu=m\text{ で}\bigr)\\
&=\frac{2\pi\,m_{\mathbb R}}{2_{\mathbb R}\,m_{\mathbb R}}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}=2_{\mathbb R}\,m_{\mathbb R}\bigr)\\
&=\bigl(2\pi\,m_{\mathbb R}\bigr)\bigl(2_{\mathbb R}\,m_{\mathbb R}\bigr)^{-1}
&&\bigl(\because\ \text{〔def_real_quotient〕}\bigr)\\
&=\bigl(2\pi\,m_{\mathbb R}\bigr)\bigl(2_{\mathbb R}^{-1}\,m_{\mathbb R}^{-1}\bigr)
&&\bigl(\because\ \mathbb R\text{ の可逆元の積の逆元は逆元の積}\ (2_{\mathbb R}\neq0_{\mathbb R},\ m_{\mathbb R}\neq0_{\mathbb R})\bigr)\\
&=\pi\bigl(2_{\mathbb R}\,2_{\mathbb R}^{-1}\bigr)\bigl(m_{\mathbb R}\,m_{\mathbb R}^{-1}\bigr)
&&\bigl(\because\ \mathbb R\text{ の積の結合律と交換律}\bigr)\\
&=\pi\cdot1_{\mathbb R}\cdot1_{\mathbb R}
&&\bigl(\because\ \mathbb R\text{ の乗法の逆元を二か所に}\bigr)\\
&=\pi
&&\bigl(\because\ \mathbb R\text{ の乗法の単位元}\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_plus_sector_claim_recover_Z_Y_from_check_Z_Y_unused_generation",
    targets: ["recover_Z_Y_from_check_Z_Y"],
    title: { text: "Ž・Y̌ が Mat(2^N, ℂ) を単位的 ℂ 代数として生成すること" },
    body: [
      UNUSED,
      paragraph(["主張 recover_Z_Y_from_check_Z_Y にあった「とくに」の文と、その証明（もとの証明の「生成について」の段）。記号と第 1 式・第 2 式は本文に残る主張のもの。"]),
      paragraph([
        "とくに、",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " の部分集合 ",
        math(String.raw`T`),
        " が、すべての ",
        math(String.raw`\mu \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`\check{Z}_{\mu_{\mathbb Z}}, \check{Y}_{\mu_{\mathbb Z}} \in T`),
        " を満たし、",
        "〔def_closed_subset_containing_Z_Y〕",
        " の (ii)〜(iv)（単位行列を含み、和・スカラー倍・行列の積で閉じる）を満たすならば、",
        math(String.raw`T = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " である。すなわち ",
        math(String.raw`\check{Z}_{1_{\mathbb Z}},\dots,\check{Z}_{N_{\mathbb Z}},\check{Y}_{1_{\mathbb Z}},\dots,\check{Y}_{N_{\mathbb Z}}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " を単位的 ",
        math(String.raw`\mathbb{C}`),
        " 代数として生成する（",
        "〔def_closed_subset_containing_Z_Y〕",
        " の ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " はこの ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " である）。",
      ]),
      paragraph([
        "生成について。",
        math(String.raw`T`),
        " を主張の部分集合とし、",
        math(String.raw`j \in \{1,\dots,N\}`),
        " を取る。",
        "〔def_closed_subset_containing_Z_Y〕",
        " の (iii) のスカラー倍により ",
        math(String.raw`f_{j,\mu}\check{Z}_{\mu_{\mathbb Z}} \in T`),
        "、(iii) の和を ",
        "〔def_finite_sum_of_matrices〕",
        " の帰納法の各段へ適用して ",
        math(String.raw`\sum_{\mu=1}^{N} f_{j,\mu}\check{Z}_{\mu_{\mathbb Z}} \in T`),
        "、もう一度 (iii) のスカラー倍により ",
        math(String.raw`c\sum_{\mu=1}^{N} f_{j,\mu}\check{Z}_{\mu_{\mathbb Z}} \in T`),
        " であり、第 1 式によりこれは ",
        math(String.raw`Z_{j_{\mathbb Z}}`),
        " である。同じく第 2 式により ",
        math(String.raw`Y_{j_{\mathbb Z}} \in T`),
        " である。",
        math(String.raw`1 \leq l \leq M_{\mathrm{col}}`),
        " の整数 ",
        math(String.raw`l`),
        " は ",
        math(String.raw`l = j_{\mathbb Z}`),
        " となる ",
        math(String.raw`j \in \{1,\dots,N\}`),
        " を持つ（",
        math(String.raw`N_{\mathbb Z} = M_{\mathrm{col}}`),
        "）ので、",
        "〔def_closed_subset_containing_Z_Y〕",
        " の ",
        math(String.raw`S`),
        " について ",
        math(String.raw`S \subseteq T`),
        "、すなわち ",
        math(String.raw`T`),
        " は (i) も満たして閉じている。",
        "〔def_algebra_generated_by_Z_Y〕",
        " の ",
        math(String.raw`\mathcal{A}`),
        " は閉じている部分集合のうち最小なので ",
        math(String.raw`\mathcal{A} \subseteq T`),
        " であり、",
        "〔Z_Y_generate_algebra〕",
        " より ",
        math(String.raw`\mathcal{A} = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " であるから ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C}) = \mathcal{A} \subseteq T \subseteq \mathrm{Mat}(2^{N},\mathbb{C})`),
        "、すなわち ",
        math(String.raw`T = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " である。",
      ]),
      paragraph(["English rendering of the archived claim and proof (with the same notation as the retained two recovery formulas)."]),
      paragraph([
        "In particular, if a subset ",
        math(String.raw`T`),
        " of ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " satisfies ",
        math(String.raw`\check{Z}_{\mu_{\mathbb Z}}, \check{Y}_{\mu_{\mathbb Z}} \in T`),
        " for all ",
        math(String.raw`\mu \in \{1,\dots,N\}`),
        " and satisfies (ii) to (iv) of ",
        "〔def_closed_subset_containing_Z_Y〕",
        " (it contains the identity matrix and is closed under sums, scalar multiples and matrix products), then ",
        math(String.raw`T = \mathrm{Mat}(2^{N},\mathbb{C})`),
        ". That is, ",
        math(String.raw`\check{Z}_{1_{\mathbb Z}},\dots,\check{Z}_{N_{\mathbb Z}},\check{Y}_{1_{\mathbb Z}},\dots,\check{Y}_{N_{\mathbb Z}}`),
        " generate ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " as a unital ",
        math(String.raw`\mathbb{C}`),
        "-algebra (the ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        "〔def_closed_subset_containing_Z_Y〕",
        " is this ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        ").",
      ]),
      paragraph([
        "Generation. Let ",
        math(String.raw`T`),
        " be the subset in the claim, and take ",
        math(String.raw`j \in \{1,\dots,N\}`),
        ". By the closure under scalar multiples in (iii) of ",
        "〔def_closed_subset_containing_Z_Y〕",
        ", ",
        math(String.raw`f_{j,\mu}\check{Z}_{\mu_{\mathbb Z}} \in T`),
        "; by applying the closure under sums in (iii) to each step of the induction in ",
        "〔def_finite_sum_of_matrices〕",
        ", ",
        math(String.raw`\sum_{\mu=1}^{N} f_{j,\mu}\check{Z}_{\mu_{\mathbb Z}} \in T`),
        "; and once more by the closure under scalar multiples in (iii), ",
        math(String.raw`c\sum_{\mu=1}^{N} f_{j,\mu}\check{Z}_{\mu_{\mathbb Z}} \in T`),
        ", which by the first formula is ",
        math(String.raw`Z_{j_{\mathbb Z}}`),
        ". Likewise, by the second formula, ",
        math(String.raw`Y_{j_{\mathbb Z}} \in T`),
        ". Every integer ",
        math(String.raw`l`),
        " with ",
        math(String.raw`1 \leq l \leq M_{\mathrm{col}}`),
        " has a ",
        math(String.raw`j \in \{1,\dots,N\}`),
        " with ",
        math(String.raw`l = j_{\mathbb Z}`),
        " (",
        math(String.raw`N_{\mathbb Z} = M_{\mathrm{col}}`),
        "), so ",
        math(String.raw`S \subseteq T`),
        " for the ",
        math(String.raw`S`),
        " of ",
        "〔def_closed_subset_containing_Z_Y〕",
        "; that is, ",
        math(String.raw`T`),
        " also satisfies (i) and is closed. Since the ",
        math(String.raw`\mathcal{A}`),
        " of ",
        "〔def_algebra_generated_by_Z_Y〕",
        " is the smallest closed subset, ",
        math(String.raw`\mathcal{A} \subseteq T`),
        "; and since ",
        math(String.raw`\mathcal{A} = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " by ",
        "〔Z_Y_generate_algebra〕",
        ", we have ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C}) = \mathcal{A} \subseteq T \subseteq \mathrm{Mat}(2^{N},\mathbb{C})`),
        ", that is, ",
        math(String.raw`T = \mathrm{Mat}(2^{N},\mathbb{C})`),
        ".",
      ]),
    ],
  },
  {
    id: "note_minus_sector_claim_recover_Z_Y_from_hat_Z_Y_unused_generation",
    targets: ["recover_Z_Y_from_hat_Z_Y"],
    title: { text: "Ẑ・Ŷ が Mat(2^N, ℂ) を単位的 ℂ 代数として生成すること" },
    body: [
      UNUSED,
      paragraph([
        "主張 recover_Z_Y_from_hat_Z_Y にあった「とくに」の文（記号 ",
        math(String.raw`N`),
        "、",
        math(String.raw`\mu_{\mathbb Z}`),
        "、",
        math(String.raw`c`),
        "、",
        math(String.raw`f_{j,\mu}`),
        " と第 1 式・第 2 式は、本文に残る主張とその証明のもの）: とくに、",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " の部分集合 ",
        math(String.raw`T`),
        " が、すべての ",
        math(String.raw`\mu \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`\hat{Z}_{\mu_{\mathbb Z}}, \hat{Y}_{\mu_{\mathbb Z}} \in T`),
        " を満たし、",
        "〔def_closed_subset_containing_Z_Y〕",
        " の (ii)〜(iv)（単位行列を含み、和・スカラー倍・行列の積で閉じる）を満たすならば、",
        math(String.raw`T = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " である。すなわち ",
        math(String.raw`\hat{Z}_{1_{\mathbb Z}},\dots,\hat{Z}_{N_{\mathbb Z}},\hat{Y}_{1_{\mathbb Z}},\dots,\hat{Y}_{N_{\mathbb Z}}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " を単位的 ",
        math(String.raw`\mathbb{C}`),
        " 代数として生成する（",
        "〔def_closed_subset_containing_Z_Y〕",
        " の ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " はこの ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " である）。",
      ]),
      paragraph(["以下はその証明（もとの証明の「生成について」の段）。"]),
      paragraph([
        math(String.raw`T`),
        " を主張の部分集合とし、",
        math(String.raw`j \in \{1,\dots,N\}`),
        " を取る。",
        "〔def_closed_subset_containing_Z_Y〕",
        " の (iii) のスカラー倍により ",
        math(String.raw`f_{j,\mu}\hat{Z}_{\mu_{\mathbb Z}} \in T`),
        "、(iii) の和を ",
        "〔def_finite_sum_of_matrices〕",
        " の帰納法の各段へ適用して ",
        math(String.raw`\sum_{\mu=1}^{N} f_{j,\mu}\hat{Z}_{\mu_{\mathbb Z}} \in T`),
        "、もう一度 (iii) のスカラー倍により ",
        math(String.raw`c\sum_{\mu=1}^{N} f_{j,\mu}\hat{Z}_{\mu_{\mathbb Z}} \in T`),
        " であり、第 1 式によりこれは ",
        math(String.raw`Z_{j_{\mathbb Z}}`),
        " である。同じく第 2 式により ",
        math(String.raw`Y_{j_{\mathbb Z}} \in T`),
        " である。",
        math(String.raw`1 \leq l \leq M_{\mathrm{col}}`),
        " の整数 ",
        math(String.raw`l`),
        " は ",
        math(String.raw`l = j_{\mathbb Z}`),
        " となる ",
        math(String.raw`j \in \{1,\dots,N\}`),
        " を持つ（",
        math(String.raw`N_{\mathbb Z} = M_{\mathrm{col}}`),
        "）ので、",
        "〔def_closed_subset_containing_Z_Y〕",
        " の ",
        math(String.raw`S`),
        " について ",
        math(String.raw`S \subseteq T`),
        "、すなわち ",
        math(String.raw`T`),
        " は (i) も満たして閉じている。",
        "〔def_algebra_generated_by_Z_Y〕",
        " の ",
        math(String.raw`\mathcal{A}`),
        " は閉じている部分集合のうち最小なので ",
        math(String.raw`\mathcal{A} \subseteq T`),
        " であり、",
        "〔Z_Y_generate_algebra〕",
        " より ",
        math(String.raw`\mathcal{A} = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " であるから ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C}) = \mathcal{A} \subseteq T \subseteq \mathrm{Mat}(2^{N},\mathbb{C})`),
        "、すなわち ",
        math(String.raw`T = \mathrm{Mat}(2^{N},\mathbb{C})`),
        " である。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_definition_hat_Vprime_unused_item_split_sum",
    targets: ["def_hat_Vprime"],
    title: { text: "X̂ を 𝓜̂° の項と零モードの項に分けた表示" },
    body: [
      UNUSED,
      paragraph([
        "定義 def_hat_Vprime にあった項 (3)（",
        math(String.raw`\hat X`),
        "・",
        math(String.raw`R`),
        " と (1) は本文に残る定義のもの）: ",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        " の項と零モードの項に分けると",
        math(String.raw`\hat{X} = \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\gamma(\theta_\mu)\right)_{\mathbb{C}}
\left(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
+ \left(e(0)\right)_{\mathbb{C}}\left(\hat\psi_{M_{\mathrm{col}}}^\dagger\,\hat\psi_{M_{\mathrm{col}}} - \left(\tfrac12\right)_{\mathbb{C}} I\right)`),
        " である。零モードの項の係数は符号つきの ",
        math(String.raw`e(0)`),
        " で、",
        math(String.raw`\gamma(\theta_{M_{\mathrm{col}}}) = |e(0)|`),
        "（",
        "〔gamma_at_zero_mode〕",
        "）ではない。",
      ]),
      paragraph(["以下はその証明（もとの証明の (3) の段）。"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} - 1 \in \mathbb{Z}_{\geq 1}`),
        " なので ",
        "〔def_finite_sum_of_matrices〕",
        " の ",
        math(String.raw`r+1`),
        " の式を ",
        math(String.raw`r \to M_{\mathrm{col}}-1`),
        " で使える。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " について ",
        math(String.raw`B_\mu := \hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu} - \left(\tfrac12\right)_{\mathbb{C}} I \in R`),
        "（(1)）と書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{X}
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}} B_\mu
&&\bigl(\because\ \hat{X}\ \text{の定義と}\ \text{〔def_hat_index_set〕}\ \text{の}\ \hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}\bigr)\\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}} B_\mu
 + \left(\hat\varepsilon_{M_{\mathrm{col}}}\right)_{\mathbb{C}} B_{M_{\mathrm{col}}}
&&\bigl(\because\ \text{〔def_finite_sum_of_matrices〕}\ \text{の}\ r+1\ \text{の式}\ (r \to M_{\mathrm{col}}-1)\bigr)\\
&= \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}} B_\mu
 + \left(\hat\varepsilon_{M_{\mathrm{col}}}\right)_{\mathbb{C}} B_{M_{\mathrm{col}}}
&&\bigl(\because\ \text{〔def_hat_index_set〕}\ \text{の}\ \hat{\mathcal{M}}^{\circ} = \{1,\dots,M_{\mathrm{col}}-1\}\bigr)\\
&= \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\gamma(\theta_\mu)\right)_{\mathbb{C}} B_\mu
 + \left(\hat\varepsilon_{M_{\mathrm{col}}}\right)_{\mathbb{C}} B_{M_{\mathrm{col}}}
&&\bigl(\because\ \text{〔def_hat_epsilon〕}\ \text{の}\ \mu \in \hat{\mathcal{M}}^{\circ}\ \text{の場合を和の各項へ同時適用}\bigr)\\
&= \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\gamma(\theta_\mu)\right)_{\mathbb{C}} B_\mu
 + \left(e(0)\right)_{\mathbb{C}} B_{M_{\mathrm{col}}}
&&\bigl(\because\ \text{〔def_hat_epsilon〕}\ \text{の}\ \mu = M_{\mathrm{col}}\ \text{の場合}\bigr)\\
&= \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\gamma(\theta_\mu)\right)_{\mathbb{C}} B_\mu
 + \left(e(0)\right)_{\mathbb{C}}\left(\hat\psi_{M_{\mathrm{col}}}^\dagger\,\hat\psi_{\overline{M_{\mathrm{col}}}} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
&&\bigl(\because\ B_\mu\ \text{の定め方}\ (\mu \to M_{\mathrm{col}})\bigr)\\
&= \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\gamma(\theta_\mu)\right)_{\mathbb{C}} B_\mu
 + \left(e(0)\right)_{\mathbb{C}}\left(\hat\psi_{M_{\mathrm{col}}}^\dagger\,\hat\psi_{M_{\mathrm{col}}} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
&&\bigl(\because\ \text{〔def_hat_index_set〕}\ \text{の共役添字の定め方の}\ \mu = M_{\mathrm{col}}\ \text{の場合}\ \overline{M_{\mathrm{col}}} = M_{\mathrm{col}}\bigr)\\
&= \sum_{\mu \in \hat{\mathcal{M}}^{\circ}} \left(\gamma(\theta_\mu)\right)_{\mathbb{C}}
\left(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
 + \left(e(0)\right)_{\mathbb{C}}\left(\hat\psi_{M_{\mathrm{col}}}^\dagger\,\hat\psi_{M_{\mathrm{col}}} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
&&\bigl(\because\ B_\mu\ \text{の定め方を和の各項へ同時適用}\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_evensector_003a_definition_check_index_set_unused_items",
    targets: ["def_check_index_set"],
    title: { text: "𝓜̌ の運動量が相異なること・共役添字の言い換え・自己共役点" },
    body: [
      UNUSED,
      paragraph(["定義 def_check_index_set にあった項 (1)・(3)・(4):"]),
      displayMath(
        String.raw`\begin{aligned}
&\text{(1) 相異なる } M_{\mathrm{col}} \text{ 個の運動量：}\quad
\mu, \nu \in \check{\mathcal{M}},\ \mu \neq \nu \implies \tilde\theta_\mu \neq \tilde\theta_\nu,
\qquad 0 < \tilde\theta_\mu < 2\pi\\
&\text{(3) 共役添字の言い換え：}\quad \left(M_{\mathrm{col}}+1-\mu\right) - \left(1-\mu\right) = M_{\mathrm{col}},
\quad \text{すなわち } 1-\mu \equiv M_{\mathrm{col}}+1-\mu \pmod M_{\mathrm{col}}\\
&\text{(4) 自己共役点：}\quad
\mu \in \check{\mathcal{M}},\ M_{\mathrm{col}}+1-\mu = \mu
\iff M_{\mathrm{col}} \text{ が奇数かつ } \mu = \tfrac{M_{\mathrm{col}}+1}{2}\text{。このとき } \tilde\theta_\mu = \pi
\end{aligned}`,
      ),
      paragraph([
        "定義の項の後に置いていた文: (5) は、",
        math(String.raw`\check{\mathcal{M}}`),
        " へ範囲を絞ったことで合同式が消えることを述べている。このため、以降の主張で対 ",
        math(String.raw`(\mu,\ M_{\mathrm{col}}+1-\mu)`),
        " を指定するのに合同式は要らない。",
      ]),
      paragraph(["以下は (1)・(3)・(4) の証明（もとの証明の段）。"]),
      paragraph([
        "(1) ",
        "〔def_theta_tilde〕",
        " より ",
        math(String.raw`\tilde\theta_\mu = \dfrac{2\pi\left(\mu-\frac12\right)}{M_{\mathrm{col}}}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_\nu - \tilde\theta_\mu
&= \frac{2\pi\left(\nu-\frac12\right)}{M_{\mathrm{col}}} - \frac{2\pi\left(\mu-\frac12\right)}{M_{\mathrm{col}}}
&&\bigl(\because \text{〔def_theta_tilde〕}\text{ の } \tilde\theta \text{ の定義}\bigr) \\
&= \frac{2\pi}{M_{\mathrm{col}}}\left(\nu - \mu\right)
&&\bigl(\because \text{通分と分配法則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        "〔pi_is_positive〕",
        " の ",
        math(String.raw`0 < \pi`),
        " と ",
        math(String.raw`0 < 2`),
        " から、",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        "〔set_and_algebra_notation〕",
        "）なので ",
        math(String.raw`0 < 2\pi`),
        " である。",
        math(String.raw`M_{\mathrm{col}} \geq 2 > 0`),
        " と、",
        math(String.raw`\mathbb{R}`),
        " で正の数の逆数は正（同じく順序体）であることから ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        "、これと ",
        math(String.raw`0 < 2\pi`),
        " の積で ",
        math(String.raw`\frac{2\pi}{M_{\mathrm{col}}} > 0`),
        " なので、",
        math(String.raw`\mu \neq \nu`),
        " なら ",
        math(String.raw`\tilde\theta_\mu \neq \tilde\theta_\nu`),
        "。また同じ式は ",
        math(String.raw`\mu \mapsto \tilde\theta_\mu`),
        " が狭義単調増加であることを与えるので、",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}`),
        " では",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_1
&=\frac{2\pi\left(1-\frac12\right)}{M_{\mathrm{col}}}
&&\left(\because\ \text{〔def_theta_tilde〕}\text{ の }\tilde\theta\text{ の定義}\right)\\
&=\frac{\pi}{M_{\mathrm{col}}}
&&\left(\because\ \mathbb R\text{ の四則}\right)\\
&\leq\tilde\theta_\mu
&&\left(\because\ 1\leq\mu\text{ と }\mu\mapsto\tilde\theta_\mu\text{ の単調増加}\right)\\
&\leq\tilde\theta_{M_{\mathrm{col}}}
&&\left(\because\ \mu\leq M_{\mathrm{col}}\text{ と }\mu\mapsto\tilde\theta_\mu\text{ の単調増加}\right)\\
&=\frac{2\pi\left(M_{\mathrm{col}}-\frac12\right)}{M_{\mathrm{col}}}
&&\left(\because\ \text{〔def_theta_tilde〕}\text{ の }\tilde\theta\text{ の定義}\right)\\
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
      paragraph([
        "(3) ",
        math(String.raw`(M_{\mathrm{col}}+1-\mu) - (1-\mu) = M_{\mathrm{col}}`),
        " は展開するだけである。",
        "〔def_delta_M〕",
        " の合同の意味により、差が ",
        math(String.raw`M_{\mathrm{col}}`),
        " の倍数であることが ",
        math(String.raw`1-\mu \equiv M_{\mathrm{col}}+1-\mu \pmod M_{\mathrm{col}}`),
        " である。",
      ]),
      paragraph([
        "(4) ",
        math(String.raw`M_{\mathrm{col}}+1-\mu = \mu`),
        " は ",
        math(String.raw`M_{\mathrm{col}}+1 = 2\mu`),
        " と同値であり、これは ",
        math(String.raw`\mu = \frac{M_{\mathrm{col}}+1}{2}`),
        " と同値である。",
        math(String.raw`\mu \in \mathbb{Z}`),
        " なので ",
        math(String.raw`M_{\mathrm{col}}+1`),
        " は偶数、すなわち ",
        math(String.raw`M_{\mathrm{col}}`),
        " は奇数でなければならない。逆に ",
        math(String.raw`M_{\mathrm{col}}`),
        " が奇数なら ",
        math(String.raw`\frac{M_{\mathrm{col}}+1}{2} \in \mathbb{Z}`),
        " であり、",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " と併せて ",
        math(String.raw`1 \leq \frac{M_{\mathrm{col}}+1}{2} \leq M_{\mathrm{col}}`),
        "（右の不等式は ",
        math(String.raw`M_{\mathrm{col}}+1 \leq 2M_{\mathrm{col}} \iff 1 \leq M_{\mathrm{col}}`),
        "）なので ",
        math(String.raw`\frac{M_{\mathrm{col}}+1}{2} \in \check{\mathcal{M}}`),
        "。このとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_{\frac{M_{\mathrm{col}}+1}{2}}
&= \frac{2\pi\left(\frac{M_{\mathrm{col}}+1}{2}-\frac12\right)}{M_{\mathrm{col}}}
&&\bigl(\because \text{〔def_theta_tilde〕}\text{ の } \tilde\theta \text{ の定義}\bigr) \\
&= \frac{2\pi\cdot\frac{M_{\mathrm{col}}}{2}}{M_{\mathrm{col}}}
&&\bigl(\because \tfrac{M_{\mathrm{col}}+1}{2}-\tfrac12 = \tfrac{M_{\mathrm{col}}}{2}\bigr) \\
&= \pi
&&\bigl(\because \text{約分}\bigr)
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_Athetatilde_relation_of_gamma_2_theta_tilde_unused_item_arg_pi",
    targets: ["relation_of_gamma_2_theta_tilde"],
    title: { text: "γ_2(θ̃_μ)γ_2(−θ̃_μ) の偏角が π であること" },
    body: [
      UNUSED,
      paragraph([
        "主張 relation_of_gamma_2_theta_tilde にあった項 (3): ",
        math(String.raw`\arg^{[0,2\pi)}\!\left(\gamma_2(\tilde\theta_\mu)\gamma_2(-\tilde\theta_\mu)\right) = \pi`),
        "。以下はその証明（もとの証明の (3) の段。記号 ",
        math(String.raw`\theta := \tilde\theta_\mu`),
        " はもとの証明の冒頭の略記、",
        math(String.raw`r := |\gamma_2(\theta)|^2 \in \mathbb{R}_{>0}`),
        " と ",
        math(String.raw`\phi_{\mathrm{polar}}((-r)_{\mathbb{C}}) = [(r,\pi)]_{\sim}`),
        " はもとの証明の (4)(5) の準備の段で置いた略記と求めた値）。",
      ]),
      paragraph([
        "角度 ",
        math(String.raw`\pi`),
        " の 〔angle_section_existence_uniqueness〕 の整数は 〔angle_section_integer_of_pi_is_zero〕 より ",
        math(String.raw`0`),
        " である。主張 (3) の左辺から始める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\arg^{[0,2\pi)}\!\left(\gamma_2(\theta)\gamma_2(-\theta)\right)
&= \arg^{[0,2\pi)}\!\left((-r)_{\mathbb{C}}\right)
&&(\because\ (2))\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2\bigl(\phi_{\mathrm{polar}}((-r)_{\mathbb{C}})\bigr)\right)
&&(\because\ \text{〔def_complex_absolute_value〕})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2\bigl([(r,\pi)]_{\sim}\bigr)\right)
&&(\because\ \text{上の}\ \phi_{\mathrm{polar}}((-r)_{\mathbb{C}})\ \text{の値})\\
&= s_{[0,2\pi)}\!\left([\pi]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{〔first_and_second_projections〕}\ \text{の}\ r \neq 0\ \text{の場合})\\
&= \pi - 2\cdot 0\cdot\pi
&&\bigl(\because\ \text{〔section_of_angle_representation〕}\ \text{の}\ \theta \to \pi\ \text{と整数}\ n \to 0\ \text{（〔angle_section_integer_of_pi_is_zero〕）}\bigr)\\
&= \pi - 0\cdot\pi
&&\bigl(\because\ \text{〔real_times_zero_is_zero〕}\ (x \to 2)\bigr)\\
&= \pi - 0
&&\bigl(\because\ \text{〔real_zero_times_is_zero〕}\ (x \to \pi)\bigr)\\
&= \pi
&&\bigl(\because\ \text{〔real_minus_zero_is_self〕}\ (a \to \pi)\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_Athetatilde_relation_of_gamma_2_theta_tilde_unused_item_negative_real",
    targets: ["relation_of_gamma_2_theta_tilde"],
    title: { text: "γ_2(θ̃_μ)γ_2(−θ̃_μ) が負の実数の像であること" },
    body: [
      UNUSED,
      paragraph([
        "主張 relation_of_gamma_2_theta_tilde の (2) にあった不等式と文: ",
        math(String.raw`-\left|\gamma_2(\tilde\theta_\mu)\right|^2 < 0`),
        "（",
        math(String.raw`< 0`),
        " は ",
        math(String.raw`\mathbb{R}`),
        " の順序）。とくに ",
        math(String.raw`\gamma_2(\tilde\theta_\mu)\gamma_2(-\tilde\theta_\mu)`),
        " は**負の実数** ",
        math(String.raw`-\left|\gamma_2(\tilde\theta_\mu)\right|^2`),
        " の 〔inclusion_rr_to_cc〕 による像である。(2) を引くブロックは等式 ",
        math(String.raw`\gamma_2(\tilde\theta_\mu)\gamma_2(-\tilde\theta_\mu) = \left(-\left|\gamma_2(\tilde\theta_\mu)\right|^2\right)_{\mathbb{C}}`),
        " だけを使う。以下はその証明（もとの証明の (2) の不等式の段。記号 ",
        math(String.raw`\theta := \tilde\theta_\mu`),
        " はもとの証明の冒頭の略記）。",
      ]),
      paragraph([
        "〔def_complex_absolute_value〕 より ",
        math(String.raw`|\gamma_2(\theta)| \in \mathbb{R}_{\geq 0}`),
        "、〔gamma_2_theta_tilde_nonzero〕 の ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " と 〔abs_basic_properties〕 (2) より ",
        math(String.raw`|\gamma_2(\theta)| \neq 0`),
        " なので、",
        math(String.raw`|\gamma_2(\theta)| > 0`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&= 0\cdot\left|\gamma_2(\theta)\right|
&&\bigl(\because\ \text{〔real_zero_times_is_zero〕}\ (x \to \left|\gamma_2(\theta)\right|)\ \text{を右辺から左辺へ}\bigr)\\
&< \left|\gamma_2(\theta)\right|\left|\gamma_2(\theta)\right|
&&(\because\ 0 < \left|\gamma_2(\theta)\right|\ \text{の両辺に正の実数}\ \left|\gamma_2(\theta)\right|\ \text{を掛ける。}\mathbb{R}\ \text{は順序体 〔set_and_algebra_notation〕})\\
&= \left|\gamma_2(\theta)\right|^2
&&\bigl(\because\ \text{〔square_of_real_number_is_product〕}\ (r \to \left|\gamma_2(\theta)\right|)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\left|\gamma_2(\theta)\right|^2
&< -0
&&(\because\ \text{直前の鎖の}\ 0 < \left|\gamma_2(\theta)\right|^2\ \text{の両辺の符号を反転すると向きが変わる。}\mathbb{R}\ \text{は順序体 〔set_and_algebra_notation〕})\\
&= 0
&&\bigl(\because\ \text{〔real_negation_of_zero_is_zero〕}\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_minus_sector_relation_of_gamma_2_nonzero_general_theta_unused_item_arg_pi",
    targets: ["relation_of_gamma_2_nonzero_general_theta"],
    title: { text: "γ_2(θ) ≠ 0 のときの γ_2(θ)γ_2(−θ) の偏角が π であること" },
    body: [
      UNUSED,
      paragraph([
        "主張 relation_of_gamma_2_nonzero_general_theta にあった項 (3): ",
        math(String.raw`\arg^{[0,2\pi)}\!\left(\gamma_2(\theta)\gamma_2(-\theta)\right) = \pi`),
        "。以下はその証明（もとの証明の (3) の段。",
        math(String.raw`r := |\gamma_2(\theta)|^2 \in \mathbb{R}_{>0}`),
        " と ",
        math(String.raw`\phi_{\mathrm{polar}}((-r)_{\mathbb{C}}) = [(r,\pi)]_{\sim}`),
        " はもとの証明の (4)(5) の準備の段で置いた略記と求めた値）。",
      ]),
      paragraph([
        "角度 ",
        math(String.raw`\pi`),
        " の 〔angle_section_existence_uniqueness〕 の整数は 〔angle_section_integer_of_pi_is_zero〕 より ",
        math(String.raw`0`),
        " である。主張 (3) の左辺から始める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\arg^{[0,2\pi)}\!\left(\gamma_2(\theta)\gamma_2(-\theta)\right)
&= \arg^{[0,2\pi)}\!\left((-r)_{\mathbb{C}}\right)
&&(\because\ \text{〔relation_of_gamma_2_general_theta〕}\ (2))\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2\bigl(\phi_{\mathrm{polar}}((-r)_{\mathbb{C}})\bigr)\right)
&&(\because\ \text{〔def_complex_absolute_value〕})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2\bigl([(r,\pi)]_{\sim}\bigr)\right)
&&(\because\ \text{上の}\ \phi_{\mathrm{polar}}((-r)_{\mathbb{C}})\ \text{の値})\\
&= s_{[0,2\pi)}\!\left([\pi]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{〔first_and_second_projections〕}\ \text{の}\ r \neq 0\ \text{の場合})\\
&= \pi - 2\cdot 0\cdot\pi
&&\bigl(\because\ \text{〔section_of_angle_representation〕}\ \text{の}\ \theta \to \pi\ \text{と整数}\ n \to 0\ \text{（〔angle_section_integer_of_pi_is_zero〕）}\bigr)\\
&= \pi - 0\cdot\pi
&&\bigl(\because\ \text{〔real_times_zero_is_zero〕}\ (x \to 2)\bigr)\\
&= \pi - 0
&&\bigl(\because\ \text{〔real_zero_times_is_zero〕}\ (x \to \pi)\bigr)\\
&= \pi
&&\bigl(\because\ \text{〔real_minus_zero_is_self〕}\ (a \to \pi)\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_closing_002_claim_epsilon_eigenvalue_on_check_Q_unused_item_parity_form",
    targets: ["epsilon_eigenvalue_on_check_Q"],
    title: { text: "ε = η_{(1,…,1)}(−1)^{M_col} Π(I − 2ň_μ)（ε を数演算子で書いた表示）" },
    body: [
      UNUSED,
      paragraph([
        "主張 epsilon_eigenvalue_on_check_Q にあった項 (4): ",
        math(String.raw`\varepsilon
= \eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)`),
        "。この項を引いていたのは主張 max_eigenvector_in_even_sector の項 (3) だけで、それは先に参照用ノート note_closing_007_theorem_max_eigenvector_in_even_sector_parity_form へ移した。以下はその証明（もとの証明の (4) の段。(1)(3) はもとの主張の項）。",
      ]),
      paragraph([
        "まず各 ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(I - 2\check{n}_\mu\right)\check{Q}_\epsilon
&= \left(I + \left(-\left(2\check{n}_\mu\right)\right)\right)\check{Q}_\epsilon
   \quad (\because \text{〔matrix_difference_is_sum_with_negation〕}) \\
&= I\check{Q}_\epsilon + \left(-\left(2\check{n}_\mu\right)\right)\check{Q}_\epsilon
   \quad (\because \text{〔mat_mult_distributes_over_sum_in_left_factor〕}) \\
&= I\check{Q}_\epsilon + \left(-\left(\left(2\check{n}_\mu\right)\check{Q}_\epsilon\right)\right)
   \quad (\because \text{〔negation_factors_out_of_left_factor〕}) \\
&= I\check{Q}_\epsilon - \left(2\check{n}_\mu\right)\check{Q}_\epsilon
   \quad (\because \text{〔matrix_difference_is_sum_with_negation〕}) \\
&= \check{Q}_\epsilon - \left(2\check{n}_\mu\right)\check{Q}_\epsilon
   \quad (\because \text{〔identity_matrix_is_left_unit_of_mat_mult〕}) \\
&= \check{Q}_\epsilon - 2\left(\check{n}_\mu\check{Q}_\epsilon\right)
   \quad (\because \text{〔scalar_multiple_factors_out_of_left_factor〕}) \\
&= \check{Q}_\epsilon - 2\left(\epsilon_\mu\check{Q}_\epsilon\right)
   \quad (\because \text{〔check_joint_eigenspace_decomposition〕 (3)}) \\
&= 1\check{Q}_\epsilon - 2\left(\epsilon_\mu\check{Q}_\epsilon\right)
   \quad (\because \text{〔scalar_multiple_by_one〕}) \\
&= 1\check{Q}_\epsilon - \left(2\epsilon_\mu\right)\check{Q}_\epsilon
   \quad (\because \text{〔scalar_multiple_is_associative〕}) \\
&= \left(1 - 2\epsilon_\mu\right)\check{Q}_\epsilon
   \quad (\because \text{〔difference_of_scalar_multiples_of_one_matrix〕})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`P_k := \prod_{\mu=1}^{k}\left(I - 2\check{n}_\mu\right)`),
        "、",
        math(String.raw`p_k := \prod_{\mu=1}^{k}\left(1 - 2\epsilon_\mu\right) \in \mathbb{C}`),
        "（〔def_finite_product_of_matrices〕・〔def_finite_product_of_complex_numbers〕、",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        "）とおき、",
        math(String.raw`P_k\check{Q}_\epsilon = p_k\check{Q}_\epsilon`),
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
P_{k+1}\check{Q}_\epsilon
&= \left(P_k\left(I - 2\check{n}_{k+1}\right)\right)\check{Q}_\epsilon
   \quad (\because \text{〔def_finite_product_of_matrices〕}) \\
&= P_k\left(\left(I - 2\check{n}_{k+1}\right)\check{Q}_\epsilon\right)
   \quad (\because \text{〔mat_mult_associative〕}) \\
&= P_k\left(\left(1 - 2\epsilon_{k+1}\right)\check{Q}_\epsilon\right)
   \quad (\because \text{上の式 } (\mu \to k+1)) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(P_k\check{Q}_\epsilon\right)
   \quad (\because \text{〔scalar_multiple_factors_out_of_right_factor〕}) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(p_k\check{Q}_\epsilon\right)
   \quad (\because \text{帰納法の仮定}) \\
&= \left(\left(1 - 2\epsilon_{k+1}\right)p_k\right)\check{Q}_\epsilon
   \quad (\because \text{〔scalar_multiple_is_associative〕}) \\
&= \left(p_k\left(1 - 2\epsilon_{k+1}\right)\right)\check{Q}_\epsilon
   \quad (\because \text{〔complex_numbers_form_a_field〕 の積の可換律}) \\
&= p_{k+1}\check{Q}_\epsilon
   \quad (\because \text{〔def_finite_product_of_complex_numbers〕})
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
        math(String.raw`c := \eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}} \in \{+1,-1\}`),
        " とおく。(1)(3) より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_\epsilon
&= \eta_\epsilon\check{Q}_\epsilon
   \quad (\because \text{(1)}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\right)\check{Q}_\epsilon
   \quad (\because \text{(3)}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\left((-1)^{|\epsilon|}(-1)^{|\epsilon|}\right)\right)\check{Q}_\epsilon
   \quad (\because (-1)^{|\epsilon|}(-1)^{|\epsilon|} = \left((-1)(-1)\right)^{|\epsilon|} = 1^{|\epsilon|} = 1) \\
&= \left(\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|}(-1)^{|\epsilon|}\right)(-1)^{|\epsilon|}\right)\check{Q}_\epsilon
   \quad (\because \text{〔complex_numbers_form_a_field〕 の積の結合律}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}\right)\check{Q}_\epsilon
   \quad (\because \text{非負の指数の指数法則 } z^{a}z^{b} = z^{a+b}\text{（〔def_power_of_complex_number〕 から } b \text{ の帰納法）}) \\
&= c\left((-1)^{|\epsilon|}\check{Q}_\epsilon\right)
   \quad (\because c\text{ の置き方と 〔scalar_multiple_is_associative〕}) \\
&= c\left(P\check{Q}_\epsilon\right)
   \quad (\because \text{上の } P\check{Q}_\epsilon = p_{M_{\mathrm{col}}}\check{Q}_\epsilon = (-1)^{|\epsilon|}\check{Q}_\epsilon)
\end{aligned}`,
      ),
      paragraph([
        "である。和 ",
        math(String.raw`\sum_\epsilon`),
        " は 〔def_sum_over_binary_words〕 による。〔check_joint_eigenspace_decomposition〕 (2) の ",
        math(String.raw`\sum_\epsilon\check{Q}_\epsilon = I`),
        " を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \varepsilon I
   \quad (\because \text{〔identity_matrix_is_right_unit_of_mat_mult〕}) \\
&= \varepsilon\sum_{\epsilon}\check{Q}_\epsilon
   \quad (\because \text{〔check_joint_eigenspace_decomposition〕 (2)}) \\
&= \sum_{\epsilon}\varepsilon\check{Q}_\epsilon
   \quad (\because \text{〔sum_over_binary_words_distributes_in_right_factor〕}) \\
&= \sum_{\epsilon}c\left(P\check{Q}_\epsilon\right)
   \quad (\because \text{上の式を } 2^{M_{\mathrm{col}}} \text{ 箇所へ同時適用}) \\
&= \sum_{\epsilon}\left(cP\right)\check{Q}_\epsilon
   \quad (\because \text{〔scalar_multiple_factors_out_of_left_factor〕}) \\
&= \left(cP\right)\sum_{\epsilon}\check{Q}_\epsilon
   \quad (\because \text{〔sum_over_binary_words_distributes_in_right_factor〕}) \\
&= \left(cP\right)I
   \quad (\because \text{〔check_joint_eigenspace_decomposition〕 (2)}) \\
&= cP
   \quad (\because \text{〔identity_matrix_is_right_unit_of_mat_mult〕}) \\
&= \eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
   \quad (\because c,\ P\text{ の置き方})
\end{aligned}`,
      ),
      paragraph(["で (4) を得る。"]),
    ],
  },
  {
    id: "note_minus_sector_selection_rule_epsilon_eigenvalue_on_hat_Q_unused_item_parity_form",
    targets: ["epsilon_eigenvalue_on_hat_Q"],
    title: { text: "ε = η̂_{(1,…,1)}(−1)^{M_col} Π(I − 2n̂_μ)（ε を (−) の側の数演算子で書いた表示）" },
    body: [
      UNUSED,
      paragraph([
        "主張 epsilon_eigenvalue_on_hat_Q にあった項 (4): ",
        math(String.raw`\varepsilon
= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)`),
        "。以下はその証明（もとの証明の (4) の段。(1)(3) はもとの主張の項）。",
      ]),
      paragraph([
        "まず各 ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(I - 2\hat{n}_\mu\right)\hat{Q}_\epsilon
&= \left(I + \left(-\left(2\hat{n}_\mu\right)\right)\right)\hat{Q}_\epsilon
   \quad (\because \text{〔matrix_difference_is_sum_with_negation〕}) \\
&= I\hat{Q}_\epsilon + \left(-\left(2\hat{n}_\mu\right)\right)\hat{Q}_\epsilon
   \quad (\because \text{〔mat_mult_distributes_over_sum_in_left_factor〕}) \\
&= I\hat{Q}_\epsilon + \left(-\left(\left(2\hat{n}_\mu\right)\hat{Q}_\epsilon\right)\right)
   \quad (\because \text{〔negation_factors_out_of_left_factor〕}) \\
&= I\hat{Q}_\epsilon - \left(2\hat{n}_\mu\right)\hat{Q}_\epsilon
   \quad (\because \text{〔matrix_difference_is_sum_with_negation〕}) \\
&= \hat{Q}_\epsilon - \left(2\hat{n}_\mu\right)\hat{Q}_\epsilon
   \quad (\because \text{〔identity_matrix_is_left_unit_of_mat_mult〕}) \\
&= \hat{Q}_\epsilon - 2\left(\hat{n}_\mu\hat{Q}_\epsilon\right)
   \quad (\because \text{〔scalar_multiple_factors_out_of_left_factor〕}) \\
&= \hat{Q}_\epsilon - 2\left(\epsilon_\mu\hat{Q}_\epsilon\right)
   \quad (\because \text{〔hat_joint_eigenspace_decomposition〕 (3)}) \\
&= 1\hat{Q}_\epsilon - 2\left(\epsilon_\mu\hat{Q}_\epsilon\right)
   \quad (\because \text{〔scalar_multiple_by_one〕}) \\
&= 1\hat{Q}_\epsilon - \left(2\epsilon_\mu\right)\hat{Q}_\epsilon
   \quad (\because \text{〔scalar_multiple_is_associative〕}) \\
&= \left(1 - 2\epsilon_\mu\right)\hat{Q}_\epsilon
   \quad (\because \text{〔difference_of_scalar_multiples_of_one_matrix〕})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`P_k := \prod_{\mu=1}^{k}\left(I - 2\hat{n}_\mu\right)`),
        "、",
        math(String.raw`p_k := \prod_{\mu=1}^{k}\left(1 - 2\epsilon_\mu\right) \in \mathbb{C}`),
        "（〔def_finite_product_of_matrices〕・〔def_finite_product_of_complex_numbers〕、",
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
   \quad (\because \text{〔def_finite_product_of_matrices〕}) \\
&= P_k\left(\left(I - 2\hat{n}_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \text{〔mat_mult_associative〕}) \\
&= P_k\left(\left(1 - 2\epsilon_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \text{上の式 } (\mu \to k+1)) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(P_k\hat{Q}_\epsilon\right)
   \quad (\because \text{〔scalar_multiple_factors_out_of_right_factor〕}) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(p_k\hat{Q}_\epsilon\right)
   \quad (\because \text{帰納法の仮定}) \\
&= \left(\left(1 - 2\epsilon_{k+1}\right)p_k\right)\hat{Q}_\epsilon
   \quad (\because \text{〔scalar_multiple_is_associative〕}) \\
&= \left(p_k\left(1 - 2\epsilon_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \text{〔complex_numbers_form_a_field〕 の積の可換律}) \\
&= p_{k+1}\hat{Q}_\epsilon
   \quad (\because \text{〔def_finite_product_of_complex_numbers〕})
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
   \quad (\because \text{〔complex_numbers_form_a_field〕 の積の結合律}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \text{非負の指数の指数法則 } z^{a}z^{b} = z^{a+b}\text{（〔def_power_of_complex_number〕 から } b \text{ の帰納法）}) \\
&= c\left((-1)^{|\epsilon|}\hat{Q}_\epsilon\right)
   \quad (\because c\text{ の置き方と 〔scalar_multiple_is_associative〕}) \\
&= c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{上の } P\hat{Q}_\epsilon = p_{M_{\mathrm{col}}}\hat{Q}_\epsilon = (-1)^{|\epsilon|}\hat{Q}_\epsilon)
\end{aligned}`,
      ),
      paragraph([
        "である。和 ",
        math(String.raw`\sum_\epsilon`),
        " は 〔def_sum_over_binary_words〕 による。〔hat_joint_eigenspace_decomposition〕 (2) の ",
        math(String.raw`\sum_\epsilon\hat{Q}_\epsilon = I`),
        " を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \varepsilon I
   \quad (\because \text{〔identity_matrix_is_right_unit_of_mat_mult〕}) \\
&= \varepsilon\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \text{〔hat_joint_eigenspace_decomposition〕 (2)}) \\
&= \sum_{\epsilon}\varepsilon\hat{Q}_\epsilon
   \quad (\because \text{〔sum_over_binary_words_distributes_in_right_factor〕}) \\
&= \sum_{\epsilon}c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{上の式を } 2^{M_{\mathrm{col}}} \text{ 箇所へ同時適用}) \\
&= \sum_{\epsilon}\left(cP\right)\hat{Q}_\epsilon
   \quad (\because \text{〔scalar_multiple_factors_out_of_left_factor〕}) \\
&= \left(cP\right)\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \text{〔sum_over_binary_words_distributes_in_right_factor〕}) \\
&= \left(cP\right)I
   \quad (\because \text{〔hat_joint_eigenspace_decomposition〕 (2)}) \\
&= cP
   \quad (\because \text{〔identity_matrix_is_right_unit_of_mat_mult〕}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)
   \quad (\because c,\ P\text{ の置き方})
\end{aligned}`,
      ),
      paragraph(["で (4) を得る。"]),
    ],
  },
  {
    id: "note_minus_sector_selection_rule_selection_rule_of_V_minus_off_critical_point_unused_item_image_sector",
    targets: ["selection_rule_of_V_minus_off_critical_point"],
    title: { text: "e(0) ≠ 0 のとき im Q̂_ε が 𝓕^{(−)}・𝓕^{(+)} のどちらに入るかの (−1)^{M_col−|ε|} による言い換え" },
    body: [
      UNUSED,
      paragraph([
        "主張 selection_rule_of_V_minus_off_critical_point にあった項 (3): ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}
\iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = -1,
\qquad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}
\iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = +1`),
        "（〔def_odd_eigenvectors_of_epsilon〕 の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        "、〔def_even_eigenvectors_of_epsilon〕 の ",
        math(String.raw`\mathcal{F}^{(+)}`),
        "）。以下はその証明（もとの証明の Step 6。(2) はもとの主張の項）。",
      ]),
      paragraph([
        "Step 6（(3)）。〔hat_Q_image_sector_by_eta〕 (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)} \iff \hat\eta_\epsilon = -1`),
        " であり、(2) より右辺は ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|} = -1`),
        " と同値である。",
        math(String.raw`\mathcal{F}^{(+)}`),
        " についても 〔hat_Q_image_sector_by_eta〕 (2) と (2) から同じである。",
      ]),
    ],
  },
  {
    id: "note_column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit_unused_items_c_plus_and_sandwich",
    targets: ["c_plus_value_c_sandwich_and_double_limit_of_log_Z"],
    title: { text: "c_+(M) = Λ^{(1/2)}_M と Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M（M→∞ の極限と閉形式の章のゴールの式のうち二つ）" },
    body: [
      UNUSED,
      paragraph([
        "主張 c_plus_value_c_sandwich_and_double_limit_of_log_Z にあった項 (1)(2) と、それだけが使う記号の出どころの句。",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " について、〔def_W_real〕 の ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        "、〔def_epsilon_real〕 の ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        "（",
        math(String.raw`\varepsilon_{\mathbb{R}}x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " は 〔def_real_matrix_vector_product〕 の積、",
        math(String.raw`x^\top W_{\mathbb{R}} x \in \mathbb{R}`),
        " は 〔def_real_bilinear_value〕（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ P \to W_{\mathbb{R}},\ y \to x`),
        "。行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は 〔def_power_of_integer〕 の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、〔power_of_two_in_integers_is_at_least_one〕 より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        "）の値、",
        math(String.raw`\|x\|`),
        " は 〔def_matrix_norm〕（",
        math(String.raw`K = \mathbb{R}`),
        "、",
        math(String.raw`d \to 2^{M_{\mathrm{col}}}`),
        "）の数ベクトルのノルム）、〔def_rayleigh_sup〕 の ",
        math(String.raw`c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        "、〔def_sector_rayleigh_sup〕 の ",
        math(String.raw`c_+(M_{\mathrm{col}}) \in \mathbb{R}`),
        "（どちらも ",
        math(String.raw`\mathbb{R}`),
        " に住むのは、上限の存在を ",
        math(String.raw`\mathbb{R}`),
        " の完備性から得るため。完備性による脱出）、〔def_Lambda_delta_M〕 の ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}} \in \mathbb{R}_{>0}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、実数の指数関数と ",
        math(String.raw`\mathrm{arccosh}`),
        " の値から作るため。指数評価による脱出）は次を満たす。",
      ]),
      displayMath(
        String.raw`\text{(1)}\quad c_+(M_{\mathrm{col}}) = \sup\left\{\, x^\top W_{\mathbb{R}} x \ \middle|\ x \in \mathbb{R}^{2^{M_{\mathrm{col}}}},\ \varepsilon_{\mathbb{R}}x = x,\ \|x\| = 1 \,\right\} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`,
      ),
      displayMath(
        String.raw`\text{(2)}\quad \Lambda^{(1/2)}_{M_{\mathrm{col}}} \leq c(M_{\mathrm{col}}) \leq 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}`,
      ),
      paragraph(["以下はその証明（もとの証明の (1)(2) の段）。"]),
      paragraph(["(1) 〔c_plus_equals_Lambda_half_integer〕 そのものである。"]),
      paragraph(["(2) 〔c_between_Lambda_half_and_twice_Lambda_half〕 そのものである。"]),
    ],
  },
  {
    id: "note_onsager_exact_solution_even_sector_value",
    targets: ["onsager_exact_solution"],
    title: { text: "Onsager の自由エネルギーの式に添えていた偶セクターの値" },
    body: [
      UNUSED,
      paragraph([
        "主張 onsager_exact_solution の末尾に添えていた文: 〔remark_remaining_input_even_sector〕 が残る入力として挙げた ",
        math(String.raw`c_+(M_{\mathrm{col}}) = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " は 〔c_plus_equals_Lambda_half_integer〕 で証明された。自由エネルギーの二重極限の結論には使わない。",
      ]),
    ],
  },
  {
    id: "note_real_matrix_commutator_and_ad_binomial",
    targets: ["def_matrix_commutator", "def_iterated_commutator", "ad_binomial"],
    title: { text: "実行列の交換子と反復交換子の二項展開" },
    body: [
      UNUSED,
      paragraph([
        "本文の複素行列についての定義と証明は、実数成分の行列にも同じ式で成り立つ。",
        "ただし、最終定理が使う指数関数の共役は複素行列についての主張なので、実数の場合を本文の主張から外した。",
      ]),
      paragraph([
        math(String.raw`d\in\mathbb{Z}_{\geq1}`), "、",
        math(String.raw`P,Q,X,Y\in\mathrm{Mat}(d,\mathbb{R})`), " とする。",
      ]),
      displayMath(String.raw`[P,Q]:=PQ-QP,\qquad
\mathrm{ad}_X^0(Y):=Y,\qquad
\mathrm{ad}_X^{m+1}(Y):=[X,\mathrm{ad}_X^m(Y)]\quad(m\in\mathbb{Z}_{\geq0}).`),
      paragraph([math(String.raw`P^0:=I`), "（単位行列）とし、二項係数は ", ref("def_binomial_coefficient"), " による。"]),
      paragraph(["実数成分についても、行列積の結合律・分配律と Pascal の法則により、次が成り立つ。"]),
      displayMath(String.raw`\mathrm{ad}_X^m(Y)
=\sum_{k=0}^m\binom{m}{k}X^kY(-X)^{m-k}\quad(m\in\mathbb{Z}_{\geq0}).`),
      paragraph(["以下は実数行列での帰納法の各段である。"]),
      paragraph([
        "この主張は ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{R})`),
        " の環構造（加法・乗法・分配律・結合律）と ",
        math(String.raw`\mathbb{R}`),
        " のスカラー倍だけを使う純代数的な主張であり、収束・極限は一切使わない。",
        math(String.raw`m`),
        " についての帰納法で示す。",
      ]),
      paragraph([
        "Step 0: 準備（符号の処理）。",
        math(String.raw`l\in\mathbb{Z}_{\ge 0}`),
        " について ",
        math(String.raw`(-X)^l=(-1)^l X^l`),
        " であり（",
        math(String.raw`-X=(-1)X`),
        " と、スカラー ",
        math(String.raw`(-1)\in \mathbb{R}`),
        " が行列と可換であることによる ",
        math(String.raw`l`),
        " についての帰納法）、",
        math(String.raw`X`),
        " は自分自身と可換なので",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-X)^{l}\,X
&= (-1)^{l}X^{l}X
   \quad (\because (-X)^{l}=(-1)^{l}X^{l}) \\
&= (-1)^{l}X^{l+1}
   \quad (\because \text{冪の定義}) \\
&= -\left((-1)^{l+1}X^{l+1}\right)
   \quad (\because (-1)^{l}=-(-1)^{l+1}) \\
&= -(-X)^{l+1}
   \quad (\because (-X)^{l+1}=(-1)^{l+1}X^{l+1})
\end{aligned}`,
      ),
      paragraph([
        "Step 1: ",
        math(String.raw`m=0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{k=0}^{0}\binom{0}{k}X^{k}Y(-X)^{0-k}
&= \binom{0}{0}X^{0}Y(-X)^{0}
   \quad (\because \text{和の項が } k=0 \text{ の 1 つだけである}) \\
&= 1\cdot X^{0}Y(-X)^{0}
   \quad (\because \binom{0}{0}=1) \\
&= 1\cdot I\,Y\,I
   \quad (\because P^{0}:=I \text{ という約束}) \\
&= Y
   \quad (\because \text{単位行列との積とスカラー } 1 \text{ 倍}) \\
&= \mathrm{ad}_X^{0}(Y)
   \quad (\because \mathrm{ad}_X^{0} \text{ の定義。}\text{このノートの反復交換子の再帰})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: 帰納段階。ある ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        " について",
      ]),
      displayMath(
        String.raw`\mathrm{ad}_X^{m}(Y)=\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}`,
      ),
      paragraph([
        "が成り立つと仮定する（帰納法の仮定）。",
        "このノートの反復交換子の再帰",
        " の定義と分配律より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{m+1}(Y)
&= \left[X,\ \mathrm{ad}_X^{m}(Y)\right]
   \quad (\because \mathrm{ad}_X^{m+1} \text{ の定義。}\text{このノートの反復交換子の再帰}) \\
&= X\,\mathrm{ad}_X^{m}(Y)-\mathrm{ad}_X^{m}(Y)\,X
   \quad (\because [P,Q]=PQ-QP\text{。}\text{このノートの交換子の定義}) \\
&= X\left(\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}\right)
   -\left(\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}\right)X
   \quad (\because \text{帰納法の仮定}) \\
&= \sum_{k=0}^{m}\binom{m}{k}X^{k+1}Y(-X)^{m-k}
   -\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}X
   \quad (\because \text{分配律・結合律・スカラーの可換性})
\end{aligned}`,
      ),
      paragraph(["第 2 項に Step 0 を ", math(String.raw`l=m-k`), " として適用すると"]),
      displayMath(
        String.raw`\begin{aligned}
-\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}X
&= -\sum_{k=0}^{m}\binom{m}{k}X^{k}Y\left(-(-X)^{m+1-k}\right)
   \quad (\because \text{Step 0}) \\
&= \sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m+1-k}
   \quad (\because \text{符号の反転が 2 度で打ち消し合うこと})
\end{aligned}`,
      ),
      paragraph([
        "第 1 項は添字を ",
        math(String.raw`j:=k+1`),
        "（",
        math(String.raw`k=0,\dots,m`),
        " に対し ",
        math(String.raw`j=1,\dots,m+1`),
        "）と付け替えると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{k=0}^{m}\binom{m}{k}X^{k+1}Y(-X)^{m-k}
&= \sum_{j=1}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{添字の付け替え } j:=k+1 \text{（全単射なので和の値は変わらない）})
\end{aligned}`,
      ),
      paragraph([
        "第 2 項の添字を ",
        math(String.raw`j:=k`),
        " と書き換え、",
        math(String.raw`\binom{m}{-1}=0`),
        "、",
        math(String.raw`\binom{m}{m+1}=0`),
        "（",
        ref("def_binomial_coefficient"),
        " の約束）により両方の和の範囲を ",
        math(String.raw`j=0,\dots,m+1`),
        " に揃えると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{m+1}(Y)
&= \sum_{j=0}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}
   +\sum_{j=0}^{m+1}\binom{m}{j}X^{j}Y(-X)^{m+1-j}
   \quad (\because \binom{m}{-1}=0,\ \binom{m}{m+1}=0 \text{ の約束により足した項が } 0 \text{ である。}\blkref{def_binomial_coefficient}) \\
&= \sum_{j=0}^{m+1}\left(\binom{m}{j-1}+\binom{m}{j}\right)X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{分配律}) \\
&= \sum_{j=0}^{m+1}\binom{m+1}{j}X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{Pascal の法則。}\blkref{binomial_coefficient_pascal_rule}\ (k \to j))
\end{aligned}`,
      ),
      paragraph([
        "これは ",
        math(String.raw`m+1`),
        " についての主張である。したがって帰納法により、すべての ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        " について主張が成り立つ。",
      ]),
    ],
  },

]);
