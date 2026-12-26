import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Thermodynamic limit", chapter "M→∞: the limit and the closed form". The items that the chapter plan (`tools/chapter-plan.ts`)
 * assigns to this chapter are arranged in dependency order within the chapter. The last block of the chapter claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_chapter_column_limit_and_closed_form",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`M\to\infty\text{: the limit and the closed form}` },
    labels: [],
  },
  {
    id: "closing_remark_overview_c_plus_and_onsager",
    kind: "remark",
    title: { tex: String.raw`c_+(M_{\mathrm{col}}) \text{: outline of determining it by } \Lambda^{(1/2)}_{M_{\mathrm{col}}} \text{ and taking the limit } M_{\mathrm{col}}\to\infty \text{}` },
    labels: [],
    statement: [
      paragraph([
        "The quantity ",
        math(String.raw`c_+(M_{\mathrm{col}})`),
        " of ",
        ref("def_sector_rayleigh_sup"),
        " is the supremum over the unit vectors ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " satisfying ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        " for ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " of ",
        ref("def_epsilon_real"),
        ", and by ",
        math(String.raw`WP^{(+)} = V^{(+)}P^{(+)}`),
        " of ",
        ref("symmetrized_transfer_matrix_on_sectors"),
        ", ",
        math(String.raw`W`),
        " and ",
        math(String.raw`V^{(+)}`),
        " agree on ",
        math(String.raw`\mathcal{F}^{(+)}`),
        ". Therefore, for the largest eigenvalue ",
        math(String.raw`\check\Lambda_{\max} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " of ",
        math(String.raw`V^{(+)}`),
        " in ",
        ref("max_eigenvalue_of_V_plus_simple"),
        ",",
      ]),
      displayMath(
        String.raw`c_+(M_{\mathrm{col}}) \leq \check\Lambda_{\max}`,
      ),
      paragraph([
        "is easy. For the reverse inequality we use that the eigenvector for ",
        math(String.raw`\check\Lambda_{\max}`),
        " belongs to ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " (",
        ref("max_eigenvector_in_even_sector"),
        ").",
      ]),
      paragraph([
        "We then show ",
        math(String.raw`c_+(M_{\mathrm{col}}) = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " (",
        ref("c_plus_equals_Lambda_half_integer"),
        ") and bound ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " between ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " and ",
        math(String.raw`2\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " (",
        ref("c_between_Lambda_half_and_twice_Lambda_half"),
        "). Combining this with ",
        ref("onsager_free_energy_expression"),
        ", we resolve the “remaining input” of ",
        ref("remark_remaining_input_even_sector"),
        " (",
        ref("onsager_exact_solution"),
        ").",
      ]),
      paragraph([
        "The tools used below are products, sums, and scalar multiples of matrices with complex entries, the matrix exponential (",
        ref("def_exp"),
        "), sums and products of finitely many real numbers, ",
        math(String.raw`\cosh, \sinh, \log`),
        ", suprema of real numbers, (R0) of ",
        ref("remark_real_analysis_escape_point"),
        " (continuity of elementary functions; used by ",
        ref("gamma_is_continuous"),
        "), and ",
        ref("riemann_sum_to_integral"),
        " (convergence of averages over equally spaced points to the integral). ",
        ref("riemann_sum_to_integral"),
        " is cited in the proof of ",
        ref("onsager_free_energy_expression"),
        ", and through it ",
        ref("onsager_exact_solution"),
        " computes the limit of finite sums as an integral.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、旧い章の案内文 closing_000_remark_overview のうち c_+(M) と Onsager の自由エネルギーに関わる段落を、この案内文として 018 に残した（残りは V^{(+)} の最大固有値に属する固有ベクトルの章の案内文になった）。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章の冒頭へ移した。題に M_col→∞ の極限を足し、c(M) を Λ^{(1/2)}_M と 2Λ^{(1/2)}_M で挟む主張（c_between_Lambda_half_and_twice_Lambda_half）を道筋に足した。最後の段落の道具の列挙を、移した中身（実数の上限、gamma_is_continuous の (R0)、riemann_sum_to_integral を引く onsager_free_energy_expression）に合わせた。",
      ],
    },
  },

  {
    id: "maxeig_remark_overview_c_plus_and_epsilon",
    kind: "remark",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 2 },
    title: { tex: String.raw`c_+(M_{\mathrm{col}}) \text{: outline of defining it and of showing the properties of } W,\ \varepsilon \text{ and } W_{\mathbb{R}},\ \varepsilon_{\mathbb{R}} \text{}` },
    labels: [],
    statement: [
      paragraph([
        "We show the following about the eigenspace ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        math(String.raw`\varepsilon`),
        " for the eigenvalue ",
        math(String.raw`+1`),
        " in ",
        ref("def_even_eigenvectors_of_epsilon"),
        " and about the real matrices ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        ", ",
        math(String.raw`W_{\mathbb{R}}`),
        " of ",
        math(String.raw`\varepsilon`),
        ", ",
        math(String.raw`W`),
        ". We show that ",
        math(String.raw`\varepsilon`),
        " is real symmetric (",
        ref("epsilon_is_real_symmetric"),
        ") and define the real matrix ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " of ",
        math(String.raw`\varepsilon`),
        " (",
        ref("def_epsilon_real"),
        "). For ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        " is equivalent to ",
        math(String.raw`\iota^{2^{M_{\mathrm{col}}}}_{\mathbb{R}\to\mathbb{C}}(x) \in \mathcal{F}^{(+)}`),
        " (",
        ref("def_real_vector_inclusion"),
        ") (",
        ref("epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors"),
        "). We define ",
        math(String.raw`c_+(M_{\mathrm{col}})`),
        " as the supremum of the quadratic form ",
        math(String.raw`x^\top W_{\mathbb{R}} x`),
        " of ",
        math(String.raw`W_{\mathbb{R}}`),
        " of ",
        ref("def_W_real"),
        " over the unit vectors ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " satisfying ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        " (",
        ref("def_sector_rayleigh_sup"),
        "), and for ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " of ",
        ref("def_rayleigh_sup"),
        " we show ",
        math(String.raw`c_+(M_{\mathrm{col}}) \leq c(M_{\mathrm{col}})`),
        " (",
        ref("c_plus_le_c"),
        "). From the fact that ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " commutes with ",
        math(String.raw`\varepsilon`),
        " (",
        ref("epsilon_commutes_with_W"),
        ") and the reality of the entries of ",
        math(String.raw`\varepsilon`),
        " and ",
        math(String.raw`W`),
        " (",
        ref("epsilon_is_real_symmetric"),
        ", ",
        ref("W_is_real_symmetric_positive_definite"),
        "), we show ",
        math(String.raw`\varepsilon_{\mathbb{R}}W_{\mathbb{R}} = W_{\mathbb{R}}\varepsilon_{\mathbb{R}}`),
        " (",
        ref("epsilon_real_commutes_with_W_real"),
        "). We also show that all entries of ",
        math(String.raw`W_{\mathbb{R}}`),
        " are positive (",
        ref("W_real_has_positive_entries"),
        "), that ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " is symmetric (",
        ref("epsilon_real_is_symmetric"),
        "), and that ",
        math(String.raw`\varepsilon_{\mathbb{R}}\varepsilon_{\mathbb{R}}`),
        " is the identity matrix (",
        ref("epsilon_real_square_is_identity"),
        "). Furthermore, for a vector ",
        math(String.raw`u \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " with nonnegative entries and the vector ",
        math(String.raw`v \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " with entries ",
        math(String.raw`v_k := u_k + (\varepsilon_{\mathbb{R}}u)_k`),
        ", we show ",
        math(String.raw`\varepsilon_{\mathbb{R}}v = v`),
        " (",
        ref("epsilon_real_fixes_sum_of_vector_and_its_image"),
        "), that ",
        math(String.raw`u \neq 0`),
        " implies ",
        math(String.raw`v \neq 0`),
        " (",
        ref("sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero"),
        "), that ",
        math(String.raw`\|u\| = 1`),
        " implies ",
        math(String.raw`\|v\|^2 \leq 4`),
        " (",
        ref("norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four"),
        "), and ",
        math(String.raw`v^\top W_{\mathbb{R}} v \geq 2\,\bigl(u^\top W_{\mathbb{R}} u\bigr)`),
        " (",
        ref("W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice"),
        ") (besides the properties above, their proofs cite that ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " preserves the nonnegativity of entries and the norm (",
        ref("epsilon_real_preserves_nonnegative_vectors"),
        ", ",
        ref("epsilon_real_preserves_norm"),
        ")). The fact that ",
        math(String.raw`W`),
        " agrees with ",
        math(String.raw`V^{(+)}`),
        " on ",
        math(String.raw`\mathcal{F}^{(+)}`),
        ", namely ",
        math(String.raw`WP^{(+)} = V^{(+)}P^{(+)}`),
        " (",
        ref("symmetrized_transfer_matrix_on_sectors"),
        "), is used in ",
        ref("c_plus_equals_Lambda_half_integer"),
        " to find the value of ",
        math(String.raw`c_+(M_{\mathrm{col}})`),
        ". The inequality ",
        math(String.raw`c_+(M_{\mathrm{col}}) \leq c(M_{\mathrm{col}})`),
        " and the properties of ",
        math(String.raw`W_{\mathbb{R}}`),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " are used in ",
        ref("c_between_Lambda_half_and_twice_Lambda_half"),
        " to bound ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " between ",
        math(String.raw`c_+(M_{\mathrm{col}})`),
        " and ",
        math(String.raw`2c_+(M_{\mathrm{col}})`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、旧い案内文 maxeig_000_remark_overview を N→∞ の極限と最大固有値 c(M) の章の冒頭へ移し、ここに残る c_+(M) と ε の性質を述べる段落だけをこの案内文とした。「偶セクター」を「ε の固有値 +1 の固有空間」に直し、c(M) の出どころ（def_rayleigh_sup）を添えた。数学の中身は変えていない。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章へ移した。WP^{(+)} = V^{(+)}P^{(+)} の使い先を c_plus_equals_Lambda_half_integer に、c(M) を c_+(M) と 2c_+(M) で挟む場所を、onsager_exact_solution の証明から独立させた c_between_Lambda_half_and_twice_Lambda_half に直した。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: c_+(M) の定義（def_sector_rayleigh_sup）と c(M) を挟む証明（c_between_Lambda_half_and_twice_Lambda_half の Step 2）を実数の行列 W_ℝ・ε_ℝ で書き直したのに合わせ、道筋を書き直した。c_+(M) を W_ℝ の二次形式の上限として述べ、ε_ℝ の定義（def_epsilon_real）、ε_ℝx = x と 𝓕^{(+)} の同値（epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors）、c(M) を挟むために使う W_ℝ・ε_ℝ の性質（W_real_has_positive_entries・epsilon_real_is_symmetric・epsilon_real_square_is_identity・epsilon_real_commutes_with_W_real）と、c_between_Lambda_half_and_twice_Lambda_half の Step 2 が直接引く v = u + ε_ℝu の 4 主張を道筋に足した。4 主張の証明が引く ε_ℝ の性質（epsilon_real_preserves_nonnegative_vectors・epsilon_real_preserves_norm）を括弧で添えた。ε_ℝW_ℝ = W_ℝε_ℝ の出どころを、その証明が使う εW = Wε と ε・W の成分の実性に直した。冒頭の文を、𝓕^{(+)} と ε_ℝ・W_ℝ についての道筋である形に言い直した。題に W_ℝ と ε_ℝ を足した。",
        "2026-12-10: εW = Wε（epsilon_commutes_with_W）を ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示の章へ移したのに合わせ、この章で示すものの列挙から外し、ε_ℝW_ℝ = W_ℝε_ℝ の根拠として引く形に言い直した。W が 𝓕^{(+)} を保つことはこの章で使わないので、道筋から外した。",
      ],
    },
  },

  {
    id: "maxeig_004_claim_W_has_positive_entries",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 6 },
    title: { tex: String.raw`W \text{: all entries are positive}` },
    labels: ["W_has_positive_entries"],
    lean: ["Ising2D.W_has_positive_entries", "Ising2D.W_has_positive_entries_as_inclusion"],
    statement: [
      paragraph([
        "Under the enumeration by ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        " (",
        ref("config_numbering_equals_kronecker_numbering"),
        "), all entries of ",
        math(String.raw`W \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " defined in ",
        ref("def_symmetrized_transfer_matrix"),
        " (with coupling constants ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ") are positive real numbers:",
      ]),
      displayMath(
        String.raw`W_{\iota(\mu),\iota(\mu')} > 0 \qquad (\mu,\mu' \in \mathfrak{M})`,
      ),
      paragraph([
        "Here ",
        math(String.raw`W_{\iota(\mu),\iota(\mu')}`),
        " denotes ",
        math(String.raw`W_{\nu(\iota(\mu)),\nu(\iota(\mu'))}`),
        " by the convention of ",
        ref("def_kronecker"),
        ", and for ",
        math(String.raw`z \in \mathbb{C}`),
        ", ",
        math(String.raw`z > 0`),
        " means “there exists ",
        math(String.raw`w \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`z = w_{\mathbb{C}}`),
        "” (",
        math(String.raw`w_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "; since deciding positivity uses the order of ",
        math(String.raw`\mathbb{R}`),
        ", ",
        math(String.raw`w`),
        " is taken as an element of ",
        math(String.raw`\mathbb{R}`),
        "). In other words, ",
        math(String.raw`W_{kl} > 0`),
        " for all ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        " and ",
        math(String.raw`B := V_1^{1/2}`),
        " (",
        ref("def_transfer_matrix_square_root"),
        "). For ",
        math(String.raw`D = \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        " of ",
        ref("def_transfer_matrix_square_root"),
        " (a finite sum of ",
        ref("def_finite_sum_of_matrices"),
        "), we read ",
        math(String.raw`\tfrac12 K_1 D`),
        " as the scalar multiple ",
        math(String.raw`X := \left(\tfrac12 K_1\right)_{\mathbb{C}} D`),
        " of ",
        ref("def_matrix_scalar_multiple"),
        " by the real number ",
        math(String.raw`\tfrac12 K_1 \in \mathbb{R}`),
        ". For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", set ",
        math(String.raw`m^{+} := m+1`),
        " (",
        math(String.raw`m \leq M_{\mathrm{col}}-1`),
        ") and ",
        math(String.raw`m^{+} := 1`),
        " (",
        math(String.raw`m = M_{\mathrm{col}}`),
        "). By ",
        ref("def_site_pauli_periodic_extension"),
        ", ",
        math(String.raw`\sigma_{m+1}^z = \sigma_{m^{+}}^z`),
        ", and by the periodicity convention ",
        math(String.raw`\mu(M_{\mathrm{col}}+1) := \mu(1)`),
        " of ",
        ref("def_transfer_matrix"),
        ", ",
        math(String.raw`\mu(m+1) = \mu(m^{+})`),
        ". For ",
        math(String.raw`\mu, \mu' \in \mathfrak{M}`),
        ", set",
      ]),
      displayMath(
        String.raw`\begin{aligned}
d(\mu) &:= \sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu(m+1) \in \mathbb{R}, &
b(\mu) &:= \exp\!\left(\tfrac12 K_1\,d(\mu)\right) \in \mathbb{R}, \\
e(\mu,\mu') &:= \sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu'(m) \in \mathbb{R}, &
v(\mu,\mu') &:= \exp\!\left(K_2\,e(\mu,\mu')\right) \in \mathbb{R}
\end{aligned}`,
      ),
      paragraph([
        "(the sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        ", and ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        "; since the real exponential function is used, we escape to ",
        math(String.raw`\mathbb{R}`),
        "). By ",
        ref("real_exp_positive"),
        ", ",
        math(String.raw`b(\mu) > 0`),
        " and ",
        math(String.raw`v(\mu,\mu') > 0`),
        ". Below, fix ",
        math(String.raw`\mu, \mu' \in \mathfrak{M}`),
        " and set ",
        math(String.raw`k := \nu(\iota(\mu))`),
        " and ",
        math(String.raw`l := \nu(\iota(\mu'))`),
        ".",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`B`),
        " is a diagonal matrix, and ",
        math(String.raw`B_{kk} = b(\mu)_{\mathbb{C}}`),
        "). Let ",
        math(String.raw`p, q \in \{1,\dots,n\}`),
        " with ",
        math(String.raw`p \neq q`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D_{pq}
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m+1}^z\right)_{pq}
   &&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m^{+}}^z\right)_{pq}
   &&(\because \sigma_{m+1}^z = \sigma_{m^{+}}^z\text{ applied to each term simultaneously}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}} 0_{\mathbb{C}}
   &&(\because \blkref{site_sigma_z_product_is_diagonal}\text{ applied to each }(m, m^{+})\text{ simultaneously}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{finite_sum_of_complex_zeros})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
D_{kk}
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m+1}^z\right)_{kk}
   &&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m^{+}}^z\right)_{kk}
   &&(\because \sigma_{m+1}^z = \sigma_{m^{+}}^z\text{ applied to each term simultaneously}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\mu(m)_{\mathbb{C}}\,\mu(m^{+})_{\mathbb{C}}
   &&(\because \blkref{site_sigma_z_product_diagonal_entry}\text{ applied to each }(m, m^{+})\text{ simultaneously}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\mu(m)\,\mu(m^{+})\right)_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_product}\text{ applied to each term simultaneously}) \\
&= \left(\sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu(m^{+})\right)_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \left(\sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu(m+1)\right)_{\mathbb{C}}
   &&(\because \mu(m+1) = \mu(m^{+})\text{ applied to each term simultaneously}) \\
&= d(\mu)_{\mathbb{C}}
   &&(\because d(\mu)\text{: definition})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
X_{pq}
&= \left(\tfrac12 K_1\right)_{\mathbb{C}} D_{pq}
   &&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \left(\tfrac12 K_1\right)_{\mathbb{C}}\,0_{\mathbb{C}}
   &&(\because \text{the above } D_{pq} = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{complex_times_zero_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`X`),
        " is a diagonal matrix (",
        ref("def_diagonal_matrix"),
        "). Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
B_{pq}
&= \left(\exp(X)\right)_{pq}
   &&(\because \blkref{def_transfer_matrix_square_root}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{exp_of_diagonal_matrix}\text{ applied to the diagonal matrix }X\text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
B_{kk}
&= \left(\exp(X)\right)_{kk}
   &&(\because \blkref{def_transfer_matrix_square_root}) \\
&= \exp\!\left(X_{kk}\right)
   &&(\because \blkref{exp_of_diagonal_matrix}\text{ applied to the diagonal matrix }X\text{}) \\
&= \exp\!\left(\left(\tfrac12 K_1\right)_{\mathbb{C}} D_{kk}\right)
   &&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \exp\!\left(\left(\tfrac12 K_1\right)_{\mathbb{C}}\,d(\mu)_{\mathbb{C}}\right)
   &&(\because \text{the above } D_{kk} = d(\mu)_{\mathbb{C}}) \\
&= \exp\!\left(\left(\tfrac12 K_1\,d(\mu)\right)_{\mathbb{C}}\right)
   &&(\because \blkref{real_inclusion_preserves_product}) \\
&= \left(\exp\!\left(\tfrac12 K_1\,d(\mu)\right)\right)_{\mathbb{C}}
   &&(\because \blkref{complex_exp_of_real_argument}) \\
&= b(\mu)_{\mathbb{C}}
   &&(\because b(\mu)\text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Applying the same chain to ",
        math(String.raw`\mu'`),
        " and ",
        math(String.raw`l = \nu(\iota(\mu'))`),
        ", we get ",
        math(String.raw`B_{ll} = b(\mu')_{\mathbb{C}}`),
        ".",
      ]),
      paragraph([
        "Step 2 (",
        math(String.raw`(V_2)_{kl} = v(\mu,\mu')_{\mathbb{C}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(V_2)_{kl}
&= (V_2)_{\mathrm{ord}(\mu),\,\mathrm{ord}(\mu')}
   &&(\because \blkref{config_numbering_equals_kronecker_numbering}\text{ applied to }\mu\text{ and }\mu'\text{}) \\
&= \left(\exp\!\left(K_2\sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu'(m)\right)\right)_{\mathbb{C}}
   &&(\because \blkref{def_transfer_matrix}\text{; the exponent is real, and the value is the inclusion of the real exp into }\mathbb{C}\text{}) \\
&= v(\mu,\mu')_{\mathbb{C}}
   &&(\because e(\mu,\mu')\text{ and }v(\mu,\mu')\text{: definitions})
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (computing the entry). Let ",
        math(String.raw`s, t \in \{1,\dots,n\}`),
        " with ",
        math(String.raw`s \neq k`),
        " and ",
        math(String.raw`t \neq l`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(BV_2\right)_{kt}B_{tl}
&= \left(BV_2\right)_{kt}\,0_{\mathbb{C}}
   &&(\because \text{Step 1 gives }B_{tl} = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{complex_times_zero_is_zero})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
B_{ks}\left(V_2\right)_{sl}
&= 0_{\mathbb{C}}\left(V_2\right)_{sl}
   &&(\because \text{Step 1 gives }B_{ks} = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{complex_zero_times_is_zero})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
W_{kl}
&= \left(\left(BV_2\right)B\right)_{kl}
   &&(\because \blkref{def_symmetrized_transfer_matrix}) \\
&= \sum_{t=1}^{n}\left(BV_2\right)_{kt}B_{tl}
   &&(\because \blkref{mat_mult}) \\
&= \left(BV_2\right)_{kl}B_{ll}
   &&(\because \blkref{finite_sum_with_single_nonzero_term}\text{ applied to the above values of the terms with }t \neq l\text{}) \\
&= \left(\sum_{s=1}^{n}B_{ks}\left(V_2\right)_{sl}\right)B_{ll}
   &&(\because \blkref{mat_mult}) \\
&= \left(B_{kk}\left(V_2\right)_{kl}\right)B_{ll}
   &&(\because \blkref{finite_sum_with_single_nonzero_term}\text{ applied to the above values of the terms with }s \neq k\text{}) \\
&= \left(b(\mu)_{\mathbb{C}}\left(V_2\right)_{kl}\right)b(\mu')_{\mathbb{C}}
   &&(\because \text{Step 1 gives }B_{kk}\text{ and }B_{ll}) \\
&= \left(b(\mu)_{\mathbb{C}}\,v(\mu,\mu')_{\mathbb{C}}\right)b(\mu')_{\mathbb{C}}
   &&(\because \text{Step 2}) \\
&= \left(b(\mu)\,v(\mu,\mu')\right)_{\mathbb{C}}\,b(\mu')_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_product}) \\
&= \left(\left(b(\mu)\,v(\mu,\mu')\right)b(\mu')\right)_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        "Setting ",
        math(String.raw`w := \left(b(\mu)\,v(\mu,\mu')\right)b(\mu') \in \mathbb{R}`),
        " and ",
        math(String.raw`r_1 := b(\mu),\ r_2 := v(\mu,\mu'),\ r_3 := b(\mu') \in \mathbb{R}`),
        ", from ",
        math(String.raw`b(\mu) > 0`),
        ", ",
        math(String.raw`v(\mu,\mu') > 0`),
        ", ",
        math(String.raw`b(\mu') > 0`),
        " of the preparation we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
w
&= \prod_{j=1}^{3} r_j
   &&(\because \blkref{def_finite_product_of_real_numbers}) \\
&> 0
   &&(\because \blkref{finite_product_of_positive_reals_is_positive}\text{ with }m := 3\text{})
\end{aligned}`,
      ),
      paragraph([
        "and ",
        math(String.raw`W_{kl} = w_{\mathbb{C}}`),
        ". Since ",
        math(String.raw`k = \nu(\iota(\mu))`),
        " and ",
        math(String.raw`l = \nu(\iota(\mu'))`),
        ", this is the claim. By ",
        ref("config_numbering_equals_kronecker_numbering"),
        " and ",
        ref("row_configuration_numbering_bijective"),
        ", ",
        math(String.raw`\mathfrak{M} \ni \mu \mapsto \nu(\iota(\mu)) = \mathrm{ord}(\mu) \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " is a bijection, so every ",
        math(String.raw`k', l' \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " can be written as ",
        math(String.raw`k' = \nu(\iota(\lambda))`),
        ", ",
        math(String.raw`l' = \nu(\iota(\lambda'))`),
        " for some ",
        math(String.raw`\lambda, \lambda' \in \mathfrak{M}`),
        ", and carrying out the above argument with ",
        math(String.raw`(\mu,\mu') := (\lambda,\lambda')`),
        " gives ",
        math(String.raw`W_{k'l'} > 0`),
        ". This is the claim in the reworded form.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "この正値性は、最大固有値が偶セクター（ε の固有値 +1 の側）で達成されることの理由でもある（Perron–Frobenius）。本文ではその事実を使っていないが、docs/tasks/free-energy-roadmap に次章の指針として記録した。数値でも M=2,3,4 で最大が (+) セクターにあることを確認している。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
      ],
    },
  },
  {
    id: "maxeig_claim_W_real_has_positive_entries",
    kind: "claim",
    title: { tex: String.raw`W_{\mathbb{R}} \text{: all entries are positive}` },
    labels: ["W_real_has_positive_entries"],
    lean: ["Ising2D.W_real_has_positive_entries"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and let the coupling constants be ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ". For ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        ", ",
        math(String.raw`(W_{\mathbb{R}})_{kl} > 0`),
        " (in the order of ",
        math(String.raw`\mathbb{R}`),
        ") for all ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ". By the reworded form of ",
        ref("W_has_positive_entries"),
        ", ",
        math(String.raw`W_{kl} > 0`),
        ", that is, there exists ",
        math(String.raw`w \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`W_{kl} = w_{\mathbb{C}}`),
        " (",
        math(String.raw`w_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). Take this ",
        math(String.raw`w`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}
&= W_{kl}
  &&\bigl(\because\ \blkref{def_W_real}\bigr)\\
&= w_{\mathbb{C}}
  &&\bigl(\because\ w\ \text{as chosen (}\blkref{W_has_positive_entries}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to (W_{\mathbb{R}})_{kl},\ b \to w`),
        "), ",
        math(String.raw`(W_{\mathbb{R}})_{kl} = w`),
        ". Since ",
        math(String.raw`w \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`(W_{\mathbb{R}})_{kl} > 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトルと複素行列 W の二次形式の評価に W_kl > 0（W_has_positive_entries は複素行列 W の成分が「正の実数の包含」であることを述べる）を使っていた。この同一視を def_W_real の W_ℝ で書き直すために、W_ℝ の成分が ℝ の順序で正であることを示す主張として足した。数値検証: sagemath/check/W_real_has_positive_entries/。",
      ],
    },
  },

  {
    id: "maxeig_claim_epsilon_is_real_symmetric",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon^\top = \varepsilon` },
    labels: ["epsilon_is_real_symmetric"],
    lean: ["Ising2D.epsilon_is_real_symmetric", "Ising2D.epsilon_hasRealEntries", "Ising2D.epsilon_transpose"],
    statement: [
      paragraph([
        "The global spin-flip matrix ",
        math(String.raw`\varepsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " has all entries real and is symmetric with respect to the transpose.",
      ]),
      displayMath(String.raw`\varepsilon^\top = \varepsilon`),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The definitions and claims applied below with this number of rows and columns (the set of matrices, matrices with all entries real, the transpose) assume that the number of rows and columns is an integer at least 1, and this satisfies that assumption.",
      ]),
      paragraph([
        "By ",
        ref("global_spin_flip_kronecker_form"),
        ", ",
        math(String.raw`\varepsilon = \sigma^x\boxtimes\cdots\boxtimes\sigma^x`),
        " (",
        math(String.raw`M_{\mathrm{col}}`),
        " factors). All entries of the factor ",
        math(String.raw`\sigma^x`),
        " are real (",
        ref("pauli_x_has_real_entries"),
        "), so by ",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`M \to M_{\mathrm{col}},\ A_k \to \sigma^x\ (k \in \{1,\dots,M_{\mathrm{col}}\})`),
        "), all entries of ",
        math(String.raw`\varepsilon`),
        " are real (",
        ref("def_matrix_with_real_entries"),
        "). As for the transpose,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon^\top
&=\left(\sigma^x\boxtimes\cdots\boxtimes\sigma^x\right)^\top
  \quad (\because \blkref{global_spin_flip_kronecker_form})\\
&=(\sigma^x)^\top\boxtimes\cdots\boxtimes(\sigma^x)^\top
  \quad (\because \blkref{kronecker_transpose})\\
&=\sigma^x\boxtimes\cdots\boxtimes\sigma^x
  \quad (\because \blkref{transpose_of_pauli_x}\ \text{applied to each factor simultaneously})\\
&=\varepsilon
  \quad (\because \blkref{global_spin_flip_kronecker_form}\ \text{from right to left}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。旧 <sector_decomposition_of_rayleigh_sup> の証明の中にあった ε^⊤ = ε の導出を、最終定理が引く独立した主張として取り出した。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 成分の実性を「σ^x の成分は 0 または 1」「クロネッカー積の成分は各因子の成分の積」と名前だけで述べていたのを、epsilon_square_and_eigenvalues の証明の表示と pauli_x_has_real_entries・kronecker_of_real_entry_matrices_has_real_entries を引く形にした。転置の鎖の (σ^x)^⊤ = σ^x の段の根拠を pauli_matrix_products の成分表示から transpose_of_pauli_x に替えた。主張は変えていない。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 行や列の数を 2^{M_col} として引く定義と主張（行列の全体、成分がすべて実数であること、転置）は、行や列の数が ℤ_{≥1} の元であることを前提にするのに、本文はその前提を満たす根拠を引いていなかった（仮定の抜け）。証明の冒頭に、行列の大きさ 2^{M_col} が def_power_of_integer の整数の冪 2_ℤ^{M_col} で、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元であることを書いた。主張は変えていない。",
        "2026-12-13: ε = σ^x⊠⋯⊠σ^x の根拠を、epsilon_square_and_eigenvalues の証明の中の表示（ほかの証明の中の事実は根拠にならない）から、その表示を結論とする主張 global_spin_flip_kronecker_form に替えた。主張は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_definition_epsilon_real",
    kind: "definition",
    title: { tex: String.raw`\varepsilon \text{: the real matrix } \varepsilon_{\mathbb{R}}` },
    labels: ["def_epsilon_real"],
    lean: ["Ising2D.epsilonReal", "Ising2D.ofReal_epsilonReal_apply", "Ising2D.epsilonR", "Ising2D.epsilonR_eq_epsilonReal"],
    statement: [
      paragraph([
        "By ",
        ref("epsilon_is_real_symmetric"),
        ", all entries of ",
        math(String.raw`\varepsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " are real (",
        ref("def_matrix_with_real_entries"),
        "), so ",
        ref("def_real_matrix_of_real_entry_matrix"),
        " (",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ B \to \varepsilon`),
        ") defines",
      ]),
      displayMath(String.raw`\varepsilon_{\mathbb{R}} := \varrho^{2^{M_{\mathrm{col}}},2^{M_{\mathrm{col}}}}_{\mathbb{C}\to\mathbb{R}}(\varepsilon) \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
      paragraph([
        "By ",
        ref("def_real_matrix_of_real_entry_matrix"),
        ", ",
        math(String.raw`\bigl((\varepsilon_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}} = \varepsilon_{kl}`),
        " for all ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " (",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup の 𝓕^{(+)} ∩ ℝ^{2^{M_col}}（実数のベクトルを複素数のベクトルの集合 𝓕^{(+)} の元として扱う同一視）を、実数の行列 ε_ℝ と実数のベクトルの積の式 ε_ℝx = x で述べ直すために足した（def_W_real と同じ形）。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_is_symmetric",
    kind: "claim",
    title: { tex: String.raw`\varepsilon_{\mathbb{R}} \text{ is symmetric}` },
    labels: ["epsilon_real_is_symmetric"],
    lean: ["Ising2D.epsilon_real_is_symmetric", "Ising2D.epsilon_real_entry_symm"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ". The matrix ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        " is symmetric in the sense of ",
        ref("def_real_symmetric_matrix"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ P \to \varepsilon_{\mathbb{R}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The definitions and claims applied below with this number of rows and columns (the set of matrices, symmetry of real matrices, the transpose) assume that the number of rows and columns is an integer at least 1, and this satisfies that assumption.",
      ]),
      paragraph([
        "Take ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ". By ",
        ref("epsilon_is_real_symmetric"),
        ", ",
        math(String.raw`\varepsilon^{\top} = \varepsilon`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((\varepsilon_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}
&= \varepsilon_{kl}
  &&\bigl(\because\ \blkref{def_epsilon_real}\bigr)\\
&= \bigl(\varepsilon^{\top}\bigr)_{kl}
  &&\bigl(\because\ \varepsilon^{\top} = \varepsilon\ \text{(}\blkref{epsilon_is_real_symmetric}\text{)}\bigr)\\
&= \varepsilon_{lk}
  &&\bigl(\because\ \blkref{def_matrix_transpose}\bigr)\\
&= \bigl((\varepsilon_{\mathbb{R}})_{lk}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_epsilon_real}\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to (\varepsilon_{\mathbb{R}})_{kl},\ b \to (\varepsilon_{\mathbb{R}})_{lk}`),
        "), ",
        math(String.raw`(\varepsilon_{\mathbb{R}})_{kl} = (\varepsilon_{\mathbb{R}})_{lk}`),
        ". Since ",
        math(String.raw`k, l`),
        " are arbitrary, ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " is symmetric in the sense of ",
        ref("def_real_symmetric_matrix"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトル u に複素行列 ε を掛け、ε^⊤ = ε（epsilon_is_real_symmetric は複素行列 ε についての主張）を実数の二次形式 u^⊤εu の入れ替えに使っていた。この同一視を def_epsilon_real の ε_ℝ で書き直すために、ε_ℝ の対称性を W_real_is_symmetric と同じ形で示す主張として足した。数値検証: sagemath/check/epsilon_real_is_symmetric/。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 行や列の数を 2^{M_col} として引く定義と主張（行列の全体、実数の行列の対称、転置）は、行や列の数が ℤ_{≥1} の元であることを前提にするのに、本文はその前提を満たす根拠を引いていなかった（仮定の抜け）。証明の冒頭に、行列の大きさ 2^{M_col} が def_power_of_integer の整数の冪 2_ℤ^{M_col} で、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元であることを書いた。主張は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_square_is_identity",
    kind: "claim",
    title: { tex: String.raw`\varepsilon_{\mathbb{R}}\varepsilon_{\mathbb{R}} = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})}` },
    labels: ["epsilon_real_square_is_identity"],
    lean: ["Ising2D.epsilon_real_square_is_identity"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon_{\mathbb{R}}\varepsilon_{\mathbb{R}} = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})}`),
      paragraph([
        "holds. The product on the left-hand side is that of ",
        ref("def_real_matrix_product"),
        ", and the right-hand side is the identity matrix of ",
        ref("def_real_identity_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (the power of ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). By ",
        ref("epsilon_is_real_symmetric"),
        ", ",
        math(String.raw`\varepsilon \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and by ",
        ref("def_epsilon_real"),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(\varepsilon)`),
        ", so ",
        ref("real_matrix_of_real_entry_matrix_preserves_product"),
        " (",
        math(String.raw`m, n, p \to d,\ A \to \varepsilon,\ B \to \varepsilon`),
        ") and ",
        ref("real_matrix_of_real_entry_matrix_preserves_power"),
        " (",
        math(String.raw`n \to d,\ A \to \varepsilon`),
        ") apply. The ",
        math(String.raw`\varepsilon^2`),
        " of ",
        ref("epsilon_square_and_eigenvalues"),
        " is the power of ",
        ref("def_exp"),
        " (1) (",
        math(String.raw`K = \mathbb{C},\ A \to \varepsilon`),
        "), so for the product ",
        math(String.raw`\varepsilon\varepsilon`),
        " (",
        ref("mat_mult"),
        ") we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\varepsilon
&= \bigl(I_{\mathrm{Mat}(d,\mathbb{C})}\,\varepsilon\bigr)\varepsilon
  &&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to d,\ A \to \varepsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\varepsilon^0\varepsilon\bigr)\varepsilon
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^0 := I\ (K = \mathbb{C},\ A \to \varepsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \varepsilon^1\varepsilon
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^{m+1} := A^m A\ (K = \mathbb{C},\ A \to \varepsilon,\ m \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \varepsilon^2
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^{m+1} := A^m A\ (K = \mathbb{C},\ A \to \varepsilon,\ m \to 1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= I_{\mathrm{Mat}(d,\mathbb{C})}
  &&\bigl(\because\ \blkref{epsilon_square_and_eigenvalues}\bigr)
\end{aligned}`),
      paragraph([
        "In particular, ",
        math(String.raw`I_{\mathrm{Mat}(d,\mathbb{C})} = \varepsilon\varepsilon \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (",
        ref("product_of_real_entry_matrices_has_real_entries"),
        "), and ",
        math(String.raw`\varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}\bigl(I_{\mathrm{Mat}(d,\mathbb{C})}\bigr)`),
        " is defined.",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon_{\mathbb{R}}\varepsilon_{\mathbb{R}}
&= \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(\varepsilon\varepsilon)
  &&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to \varepsilon,\ B \to \varepsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}\bigl(I_{\mathrm{Mat}(d,\mathbb{C})}\bigr)
  &&\bigl(\because\ \blkref{epsilon_square_and_eigenvalues}\ \text{: }\ \varepsilon\varepsilon = I_{\mathrm{Mat}(d,\mathbb{C})}\bigr)\\
&= \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}\bigl(\varepsilon^0\bigr)
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^0 := I\ (K = \mathbb{C},\ A \to \varepsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (\varepsilon_{\mathbb{R}})^0
  &&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_power}\ (n \to d,\ A \to \varepsilon,\ q \to 0)\bigr)\\
&= I_{\mathrm{Mat}(d,\mathbb{R})}
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^0 := I\ (K = \mathbb{R},\ A \to \varepsilon_{\mathbb{R}}\text{; }I\ \text{is that of}\ \blkref{def_real_identity_matrix})\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトル u に複素行列 ε を掛け、ε^2 = I（epsilon_square_and_eigenvalues は複素行列 ε についての主張）で ε(εu) = u としていた。この同一視を def_epsilon_real の ε_ℝ で書き直すために、ε_ℝ と自身の積が実数の単位行列であることを示す主張として足した。冪 (ε_ℝ)^2 ではなく積で述べたのは、Step 2 が使う ε_ℝ(ε_ℝu) = u へ real_matrix_vector_product_is_associative だけで渡せるようにするため（冪の形だと実数の行列どうしの積の左単位が別に要る）。ϱ(I) = I_ℝ の段は trace_of_W_power_via_W_real と同じ経路（real_matrix_of_real_entry_matrix_preserves_power の q → 0）である。数値検証: sagemath/check/epsilon_real_square_is_identity/。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 証明の冒頭の略記 d := 2^{M_col} は、d を行や列の数として引く定義と主張（成分が実数の行列の全体 Mat^re(d,d,ℂ)、def_real_matrix_of_real_entry_matrix、real_matrix_of_real_entry_matrix_preserves_product・real_matrix_of_real_entry_matrix_preserves_power）の前提 d ∈ ℤ_{≥1} を満たす根拠を引いていなかった（仮定の抜け）。d := 2_ℤ^{M_col} ∈ ℤ_{≥1}（def_power_of_integer の冪。power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と書いた。値と主張は変えていない。",
        "2026-12-13: epsilon_square_and_eigenvalues の ε^2 を積 εε と読む根拠を、その証明の鎖の 1 行目（ほかの証明の中の読みは根拠にならない）から、冪を定める def_exp (1) の A^0 := I・A^{m+1} := A^m A と identity_matrix_is_left_unit_of_mat_mult の鎖に替えた。値と主張は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_fixes_sum_of_vector_and_its_image",
    kind: "claim",
    title: { tex: String.raw`\text{The vector with entries }u_k + (\varepsilon_{\mathbb{R}} u)_k\text{ is unchanged when multiplied by }\varepsilon_{\mathbb{R}}\text{ from the left}` },
    labels: ["epsilon_real_fixes_sum_of_vector_and_its_image"],
    lean: ["Ising2D.epsilon_real_fixes_sum_of_vector_and_its_image"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`d := 2^{M_{\mathrm{col}}}`),
        ", and take ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        " and ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        ". Define ",
        math(String.raw`v \in \mathbb{R}^{d}`),
        " entrywise by",
      ]),
      displayMath(String.raw`v_k := u_k + (\varepsilon_{\mathbb{R}}u)_k \qquad (k \in \{1,\dots,d\})`),
      paragraph([
        "(",
        math(String.raw`\varepsilon_{\mathbb{R}}u \in \mathbb{R}^{d}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        ", and the sum is the sum in ",
        math(String.raw`\mathbb{R}`),
        "). Then",
      ]),
      displayMath(String.raw`\varepsilon_{\mathbb{R}}v = v`),
      paragraph([
        "holds. The product on the left-hand side is that of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to v`),
        "). Since the sum of two elements of ",
        math(String.raw`\mathbb{R}^{d}`),
        " is not defined in this paper, we give ",
        math(String.raw`v`),
        " by equalities of entries. We use ",
        math(String.raw`\mathbb{R}`),
        " because in this chapter this claim is applied to matrices and vectors whose entries take real values. The proof uses only distributivity and commutativity of addition in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathbb{R}^{d}`),
        ", so it suffices to show that each entry agrees. Take ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(\varepsilon_{\mathbb{R}}v)_k
&= \sum_{l=1}^{d} (\varepsilon_{\mathbb{R}})_{kl}\,v_l
  &&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to v,\ i \to k,\ j \to l)\bigr)\\
&= \sum_{l=1}^{d} (\varepsilon_{\mathbb{R}})_{kl}\,\bigl(u_l + (\varepsilon_{\mathbb{R}}u)_l\bigr)
  &&\bigl(\because\ v\ \text{: definition}\ (k \to l)\ \text{applied to the}\ d\ \text{terms simultaneously}\bigr)\\
&= \sum_{l=1}^{d} \bigl((\varepsilon_{\mathbb{R}})_{kl}\,u_l + (\varepsilon_{\mathbb{R}})_{kl}\,(\varepsilon_{\mathbb{R}}u)_l\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ a(b + c) = ab + ac\ \text{applied to the}\ d\ \text{terms simultaneously}\bigr)\\
&= \sum_{l=1}^{d} (\varepsilon_{\mathbb{R}})_{kl}\,u_l + \sum_{l=1}^{d} (\varepsilon_{\mathbb{R}})_{kl}\,(\varepsilon_{\mathbb{R}}u)_l
  &&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ (m \to d,\ j \to l,\ a_l \to (\varepsilon_{\mathbb{R}})_{kl}\,u_l,\ b_l \to (\varepsilon_{\mathbb{R}})_{kl}\,(\varepsilon_{\mathbb{R}}u)_l)\bigr)\\
&= (\varepsilon_{\mathbb{R}}u)_k + \bigl(\varepsilon_{\mathbb{R}}(\varepsilon_{\mathbb{R}}u)\bigr)_k
  &&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ i \to k,\ j \to l\text{; }x \to u\ \text{and}\ x \to \varepsilon_{\mathbb{R}}u)\ \text{from the right-hand side to the left-hand side, applied at 2 places simultaneously}\bigr)\\
&= (\varepsilon_{\mathbb{R}}u)_k + \bigl((\varepsilon_{\mathbb{R}}\varepsilon_{\mathbb{R}})u\bigr)_k
  &&\bigl(\because\ \blkref{real_matrix_vector_product_is_associative}\ (m, n, p \to d,\ P, Q \to \varepsilon_{\mathbb{R}},\ x \to u)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (\varepsilon_{\mathbb{R}}u)_k + \bigl(I_{\mathrm{Mat}(d,\mathbb{R})}\,u\bigr)_k
  &&\bigl(\because\ \blkref{epsilon_real_square_is_identity}\bigr)\\
&= (\varepsilon_{\mathbb{R}}u)_k + u_k
  &&\bigl(\because\ \blkref{real_identity_matrix_is_left_unit_of_real_matrix_vector_product}\ (n \to d,\ x \to u)\bigr)\\
&= u_k + (\varepsilon_{\mathbb{R}}u)_k
  &&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\bigr)\\
&= v_k
  &&\bigl(\because\ v\ \text{: definition, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`k`),
        " is arbitrary, all entries of the two elements of ",
        math(String.raw`\mathbb{R}^{d}`),
        " are equal, and ",
        math(String.raw`\varepsilon_{\mathbb{R}}v = v`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトル u に複素行列 ε を掛け、εv = ε(u + εu) = εu + ε^2u = εu + u = v を「行列の分配則」と ε^2 = I で出していた。この同一視を def_epsilon_real の ε_ℝ で書き直すために足した。ℝ^d の元どうしの和は本文に定義が無いので、v を成分の等式で与えた（real_bilinear_value_is_additive_in_right_vector と同じ）。行列とベクトルの積の分配則は本文に主張が無いので、成分の式で ℝ の分配則と finite_sum_of_real_sums を引いた。数値検証: sagemath/check/epsilon_real_fixes_sum_of_vector_and_its_image/。",
      ],
    },
  },
  {
    id: "maxeig_definition_negated_row_configuration",
    kind: "definition",
    title: { tex: String.raw`\text{The negated spin configuration } -s` },
    labels: ["def_negated_row_configuration"],
    lean: ["Ising2D.negSpinConf", "Ising2D.negSpinVal"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`s \in \mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", define ",
        math(String.raw`-s : \{1,\dots,M_{\mathrm{col}}\} \to \{-1,1\}`),
        " by",
      ]),
      displayMath(String.raw`(-s)(m) := -s(m) \qquad (m \in \{1,\dots,M_{\mathrm{col}}\})`),
      paragraph([
        "If ",
        math(String.raw`s(m) \in \{-1,1\}`),
        ", then ",
        math(String.raw`-s(m) \in \{-1,1\}`),
        ", so ",
        math(String.raw`-s \in \mathfrak{M}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。同じ記号は trace_of_epsilon_V_plus の証明の準備の中で置かれていたが、引ける定義ではなかった。epsilon_entries_in_row_configuration_numbering と epsilon_real_permutes_entries_by_spin_flip が引くので定義として足した（Lean は negSpinConf）。",
      ],
    },
  },
  {
    id: "maxeig_claim_negated_row_configuration_is_involutive",
    kind: "claim",
    title: { tex: String.raw`-(-s) = s` },
    labels: ["negated_row_configuration_is_involutive"],
    lean: ["Ising2D.negSpinConf_negSpinConf"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`s \in \mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", the result ",
        math(String.raw`-(-s) \in \mathfrak{M}`),
        " of applying the sign reversal of ",
        ref("def_negated_row_configuration"),
        " twice satisfies",
      ]),
      displayMath(String.raw`-(-s) = s`),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " (",
        math(String.raw`s(m) \in \{-1,1\} \subset \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(-(-s)\bigr)(m)
&= -\bigl((-s)(m)\bigr)
  &&\bigl(\because\ \blkref{def_negated_row_configuration}\ (s \to -s)\bigr)\\
&= -\bigl(-s(m)\bigr)
  &&\bigl(\because\ \blkref{def_negated_row_configuration}\ (s \to s)\bigr)\\
&= s(m)
  &&\bigl(\because\ \blkref{real_double_negation}\ (a \to s(m))\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since ",
        math(String.raw`-(-s)`),
        " and ",
        math(String.raw`s`),
        " have equal values at every ",
        math(String.raw`m`),
        " of the same domain ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        ", ",
        math(String.raw`-(-s) = s`),
        " as maps.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_of_epsilon_V_plus の証明 Step 3 の (b)・Step 4 は δ_{-(-s)=s} = 1_ℂ として証明の中で使っていたが、引ける主張ではなかった。epsilon_real_preserves_norm の準備で添字の付け替え χ(k) := ord(-ord^{-1}(k)) が χ(χ(k)) = k を満たすことを示すのに引くので主張として足した。Lean は Ising2D.negSpinConf_negSpinConf（EigenvalueProblem/EigenvectorOfMaxEigenvalue/ClaimTraceEpsilonVPlusMatrixEntries.lean）。数値検証: sagemath/check/negated_row_configuration_is_involutive/。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_entries_in_row_configuration_numbering",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{: reading its entries by the enumeration of row configurations}` },
    labels: ["epsilon_entries_in_row_configuration_numbering"],
    lean: ["Ising2D.epsilon_entries_in_row_configuration_numbering"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`s, s' \in \mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", and let ",
        math(String.raw`-s \in \mathfrak{M}`),
        " be that of ",
        ref("def_negated_row_configuration"),
        ". For ",
        math(String.raw`\varepsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        " (by ",
        ref("row_configuration_numbering_bijective"),
        ", its values belong to ",
        math(String.raw`\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " and can be used as matrix indices),",
      ]),
      displayMath(String.raw`\varepsilon_{\mathrm{ord}(s),\,\mathrm{ord}(s')} =
\begin{cases}
1_{\mathbb{C}} & (s' = -s)\\
0_{\mathbb{C}} & (s' \neq -s)
\end{cases}`),
      paragraph([
        "holds. ",
        math(String.raw`0_{\mathbb{C}}, 1_{\mathbb{C}}`),
        " are the shorthands from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "With ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        ", set ",
        math(String.raw`I := \iota(s) = (i_1,\dots,i_{M_{\mathrm{col}}})`),
        " and ",
        math(String.raw`J := \iota(s') = (j_1,\dots,j_{M_{\mathrm{col}}})`),
        ". As preparation, take ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " and find ",
        math(String.raw`(\sigma^x)_{i_m j_m}`),
        " by case distinction. If ",
        math(String.raw`s'(m) = -s(m)`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
&s'(m) = -s(m)\\
\Longrightarrow\ &s'(m) \neq s(m)
  &&\bigl(\because\ s(m) \in \{-1,1\}\ \text{, so}\ -s(m) \neq s(m)\bigr)\\
\Longrightarrow\ &i_m \neq j_m
  &&\bigl(\because\ \blkref{def_config_basis_iso}\ \text{: the case distinction for}\ i_m\ \text{}\bigr)\\
\Longrightarrow\ &(\sigma^x)_{i_m j_m} = 1_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_pauli_matrices}\ \text{: the entries of}\ \sigma^x\ \text{,}\ (\sigma^x)_{12} = (\sigma^x)_{21} = 1_{\mathbb{C}}\bigr)
\end{aligned}`),
      paragraph([
        "and if ",
        math(String.raw`s'(m) \neq -s(m)`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
&s'(m) \neq -s(m)\\
\Longrightarrow\ &s'(m) = s(m)
  &&\bigl(\because\ s'(m)\ \text{is an element of the 2-element set}\ \{-1,1\} = \{s(m), -s(m)\}\ \text{}\bigr)\\
\Longrightarrow\ &i_m = j_m
  &&\bigl(\because\ \blkref{def_config_basis_iso}\ \text{: the case distinction for}\ i_m\ \text{}\bigr)\\
\Longrightarrow\ &(\sigma^x)_{i_m j_m} = 0_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_pauli_matrices}\ \text{: the entries of}\ \sigma^x\ \text{,}\ (\sigma^x)_{11} = (\sigma^x)_{22} = 0_{\mathbb{C}}\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`s' = -s`),
        " (",
        ref("def_negated_row_configuration"),
        "), then ",
        math(String.raw`s'(m) = -s(m)`),
        " for all ",
        math(String.raw`m`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon_{\mathrm{ord}(s),\,\mathrm{ord}(s')}
&= \varepsilon_{\nu(I),\,\nu(J)}
  &&\bigl(\because\ \blkref{config_numbering_equals_kronecker_numbering}\ (\mu \to s,\ \mu \to s')\bigr)\\
&= \bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}}\bigr)_{\nu(I),\,\nu(J)}
  &&\bigl(\because\ \blkref{global_spin_flip_kronecker_form}\bigr)\\
&= \prod_{m=1}^{M_{\mathrm{col}}} (\sigma^x)_{i_m j_m}
  &&\bigl(\because\ \blkref{def_kronecker}\ (2)\ (M \to M_{\mathrm{col}},\ A_k \to \sigma^x)\bigr)\\
&= \prod_{m=1}^{M_{\mathrm{col}}} 1_{\mathbb{C}}
  &&\bigl(\because\ \text{the case}\ s'(m) = -s(m)\ \text{of the preparation, applied to each factor simultaneously}\bigr)\\
&= 1_{\mathbb{C}}
  &&\bigl(\because\ \blkref{finite_product_of_complex_ones}\ (m \to M_{\mathrm{col}})\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`s' \neq -s`),
        ", the two elements ",
        math(String.raw`s', -s`),
        " of ",
        math(String.raw`\mathfrak{M}`),
        " differ as maps, so there exists ",
        math(String.raw`n \in \{1,\dots,M_{\mathrm{col}}\}`),
        " satisfying ",
        math(String.raw`s'(n) \neq (-s)(n) = -s(n)`),
        ", and by the case ",
        math(String.raw`s'(m) \neq -s(m)`),
        " of the preparation (",
        math(String.raw`m \to n`),
        "), ",
        math(String.raw`(\sigma^x)_{i_n j_n} = 0_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon_{\mathrm{ord}(s),\,\mathrm{ord}(s')}
&= \varepsilon_{\nu(I),\,\nu(J)}
  &&\bigl(\because\ \blkref{config_numbering_equals_kronecker_numbering}\ (\mu \to s,\ \mu \to s')\bigr)\\
&= \bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}}\bigr)_{\nu(I),\,\nu(J)}
  &&\bigl(\because\ \blkref{global_spin_flip_kronecker_form}\bigr)\\
&= \prod_{m=1}^{M_{\mathrm{col}}} (\sigma^x)_{i_m j_m}
  &&\bigl(\because\ \blkref{def_kronecker}\ (2)\ (M \to M_{\mathrm{col}},\ A_k \to \sigma^x)\bigr)\\
&= 0_{\mathbb{C}}
  &&\bigl(\because\ \blkref{finite_product_with_zero_factor_is_zero}\ (m \to M_{\mathrm{col}},\ z_m \to (\sigma^x)_{i_m j_m},\ n \to n)\ \text{and}\ (\sigma^x)_{i_n j_n} = 0_{\mathbb{C}}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は「ε は各基底ベクトルを別の基底ベクトルへ写す置換行列」を trace_of_epsilon_V_plus の証明 Step 3 の (b)（証明の途中の段で、理由は散文）から引いていた。引ける主張にするため、ε の成分を global_spin_flip_kronecker_form と def_kronecker (2) から一行ずつ求める主張として足した。trace_of_epsilon_V_plus の (b) は列の向き ε_{ord(s'),ord(s)} = δ_{-s=s'} を基底ベクトルへの作用から読むもので、値は同じである。数値検証: sagemath/check/epsilon_entries_in_row_configuration_numbering/。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: σ^x の成分 (σ^x)_{12} = (σ^x)_{21} = 1_C と (σ^x)_{11} = (σ^x)_{22} = 0_C を引く準備の 2 行の出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。式は不変。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_permutes_entries_by_spin_flip",
    kind: "claim",
    title: { tex: String.raw`(\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(s)} = u_{\mathrm{ord}(-s)}` },
    labels: ["epsilon_real_permutes_entries_by_spin_flip"],
    lean: ["Ising2D.epsilon_real_permutes_entries_by_spin_flip"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`u \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        ", and ",
        math(String.raw`s \in \mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", and let ",
        math(String.raw`-s`),
        " be that of ",
        ref("def_negated_row_configuration"),
        ". For ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        " and ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        " (by ",
        ref("row_configuration_numbering_bijective"),
        ", its values belong to ",
        math(String.raw`\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        "),",
      ]),
      displayMath(String.raw`(\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(s)} = u_{\mathrm{ord}(-s)}`),
      paragraph([
        "holds. The product on the left-hand side is that of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`d := 2^{M_{\mathrm{col}}}`),
        " for short, and ",
        math(String.raw`r_{\mathbb{C}}`),
        " (",
        math(String.raw`r \in \mathbb{R}`),
        ") denotes the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". For ",
        math(String.raw`l \in \{1,\dots,d\}`),
        ", set ",
        math(String.raw`y_l := (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,l}\,u_l \in \mathbb{R}`),
        ". By ",
        ref("row_configuration_numbering_bijective"),
        ", an ",
        math(String.raw`l`),
        " with ",
        math(String.raw`l \neq \mathrm{ord}(-s)`),
        " can be written as ",
        math(String.raw`l = \mathrm{ord}(t)`),
        " with ",
        math(String.raw`t \in \mathfrak{M}`),
        " satisfying ",
        math(String.raw`t \neq -s`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
(y_l)_{\mathbb{C}}
&= \bigl((\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,\mathrm{ord}(t)}\,u_{\mathrm{ord}(t)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ y_l := (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,l}\,u_l\ \text{and}\ l = \mathrm{ord}(t)\bigr)\\
&= \bigl((\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,\mathrm{ord}(t)}\bigr)_{\mathbb{C}}\,\bigl(u_{\mathrm{ord}(t)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,\mathrm{ord}(t)},\ b \to u_{\mathrm{ord}(t)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \varepsilon_{\mathrm{ord}(s),\,\mathrm{ord}(t)}\,\bigl(u_{\mathrm{ord}(t)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_epsilon_real}\bigr)\\
&= 0_{\mathbb{C}}\,\bigl(u_{\mathrm{ord}(t)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{epsilon_entries_in_row_configuration_numbering}\ (s' \to t,\ t \neq -s)\bigr)\\
&= 0_{\mathbb{C}}
  &&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr)
\end{aligned}`),
      paragraph([
        "and, if ",
        math(String.raw`l = \mathrm{ord}(-s)`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(y_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
&= \bigl((\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,\mathrm{ord}(-s)}\,u_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ y_l := (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,l}\,u_l\ (l \to \mathrm{ord}(-s))\bigr)\\
&= \bigl((\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}\,\bigl(u_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,\mathrm{ord}(-s)},\ b \to u_{\mathrm{ord}(-s)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \varepsilon_{\mathrm{ord}(s),\,\mathrm{ord}(-s)}\,\bigl(u_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_epsilon_real}\bigr)\\
&= 1_{\mathbb{C}}\,\bigl(u_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{epsilon_entries_in_row_configuration_numbering}\ (s' \to -s)\bigr)\\
&= \bigl(u_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{: the multiplicative identity}\bigr)
\end{aligned}`),
      paragraph(["holds. Hence"]),
      displayMath(String.raw`\begin{aligned}
\bigl((\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(s)}\bigr)_{\mathbb{C}}
&= \Bigl(\sum_{l=1}^{d} (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,l}\,u_l\Bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u,\ i \to \mathrm{ord}(s))\bigr)\\
&= \Bigl(\sum_{l=1}^{d} y_l\Bigr)_{\mathbb{C}}
  &&\bigl(\because\ y_l := (\varepsilon_{\mathbb{R}})_{\mathrm{ord}(s),\,l}\,u_l\ \text{applied to the}\ d\ \text{terms simultaneously}\bigr)\\
&= \sum_{l=1}^{d} (y_l)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to d,\ r_j \to y_j)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(y_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (m \to d,\ z_j \to (y_j)_{\mathbb{C}},\ n \to \mathrm{ord}(-s))\ \text{and, as shown above, for}\ l \neq \mathrm{ord}(-s)\ \text{,}\ (y_l)_{\mathbb{C}} = 0_{\mathbb{C}}\bigr)\\
&= \bigl(u_{\mathrm{ord}(-s)}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \text{shown above:}\ (y_{\mathrm{ord}(-s)})_{\mathbb{C}} = (u_{\mathrm{ord}(-s)})_{\mathbb{C}}\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to (\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(s)},\ b \to u_{\mathrm{ord}(-s)}`),
        "), ",
        math(String.raw`(\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(s)} = u_{\mathrm{ord}(-s)}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトル u に複素行列 ε を掛け、「ε は置換行列」（trace_of_epsilon_V_plus の証明 Step 3 の (b)）から u ≥ 0 ⇒ εu ≥ 0 と ‖εu‖ = ‖u‖ を出していた。この同一視を def_epsilon_real の ε_ℝ で書き直すために、ε_ℝ を実数のベクトルに掛けると成分が符号反転 s ↦ -s で並べ替わることを示す主張として足した。実数の有限和のうち一つの項のほかが 0 のものを述べるブロックが本文に無いので、real_identity_matrix_is_left_unit_of_real_matrix_vector_product と同じく和を ℂ へ包含して finite_sum_with_single_nonzero_term を当て、単射性で戻す。数値検証: sagemath/check/epsilon_real_permutes_entries_by_spin_flip/。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_preserves_nonnegative_vectors",
    kind: "claim",
    title: { tex: String.raw`u_k \geq 0\ (\forall k) \Longrightarrow (\varepsilon_{\mathbb{R}}u)_k \geq 0\ (\forall k)` },
    labels: ["epsilon_real_preserves_nonnegative_vectors"],
    lean: ["Ising2D.epsilon_real_preserves_nonnegative_vectors"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`d := 2^{M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ", and suppose that ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`u_k \geq 0`),
        " for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ". For ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ", for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`(\varepsilon_{\mathbb{R}}u)_k \geq 0`),
      paragraph([
        "holds. The product on the left-hand side is that of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ". For ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        ", by ",
        ref("row_configuration_numbering_bijective"),
        " there exists ",
        math(String.raw`s \in \mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        " satisfying ",
        math(String.raw`k = \mathrm{ord}(s)`),
        ". By ",
        ref("def_negated_row_configuration"),
        ", ",
        math(String.raw`-s \in \mathfrak{M}`),
        ", so by ",
        ref("row_configuration_numbering_bijective"),
        ", ",
        math(String.raw`\mathrm{ord}(-s) \in \{1,\dots,d\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(\varepsilon_{\mathbb{R}}u)_k
&= (\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(s)}
  &&\bigl(\because\ k = \mathrm{ord}(s)\bigr)\\
&= u_{\mathrm{ord}(-s)}
  &&\bigl(\because\ \blkref{epsilon_real_permutes_entries_by_spin_flip}\ (u \to u,\ s \to s)\bigr)\\
&\geq 0
  &&\bigl(\because\ \text{the assumption}\ u_k \geq 0\ (k \to \mathrm{ord}(-s))\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は「ε は置換行列」（trace_of_epsilon_V_plus の証明 Step 3 の (b)）から u ≥ 0 ⇒ εu ≥ 0 を散文で出し、実数のベクトル u に複素行列 ε を掛けていた。この同一視を def_epsilon_real の ε_ℝ で書き直すために、epsilon_real_permutes_entries_by_spin_flip の帰結として足した。本文に実数のベクトルの順序 u ≥ 0 を定めるブロックが無いので、主張は成分ごとに述べる。数値検証: sagemath/check/epsilon_real_preserves_nonnegative_vectors/。",
      ],
    },
  },
  {
    id: "maxeig_claim_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero",
    kind: "claim",
    title: { tex: String.raw`\text{For a nonzero vector }u\text{ with nonnegative entries, the vector with entries }u_k + (\varepsilon_{\mathbb{R}} u)_k\text{ is nonzero}` },
    labels: ["sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero"],
    lean: ["Ising2D.sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`d := 2^{M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ", and take ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ". Suppose that ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`u_k \geq 0`),
        " for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " and ",
        math(String.raw`u \neq 0`),
        " (for an element ",
        math(String.raw`x`),
        " of ",
        math(String.raw`\mathbb{R}^{d}`),
        ", ",
        math(String.raw`x = 0`),
        " means that ",
        math(String.raw`x_k = 0`),
        " for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        "). Define ",
        math(String.raw`v \in \mathbb{R}^{d}`),
        " entrywise by",
      ]),
      displayMath(String.raw`v_k := u_k + (\varepsilon_{\mathbb{R}}u)_k \qquad (k \in \{1,\dots,d\})`),
      paragraph([
        "(",
        math(String.raw`\varepsilon_{\mathbb{R}}u \in \mathbb{R}^{d}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        "), and the sum is the sum in ",
        math(String.raw`\mathbb{R}`),
        "). Then",
      ]),
      displayMath(String.raw`v \neq 0`),
      paragraph([
        "holds. We use ",
        math(String.raw`\mathbb{R}`),
        " because in this chapter this claim is applied to matrices and vectors whose entries take real values. The proof uses only the order and addition of ",
        math(String.raw`\mathbb{R}`),
        ", and does not use limits or completeness.",
      ]),
    ],
    proof: [
      paragraph([
        "Since ",
        math(String.raw`u \neq 0`),
        ", there exists ",
        math(String.raw`k_0 \in \{1,\dots,d\}`),
        " satisfying ",
        math(String.raw`u_{k_0} \neq 0`),
        ". From the assumption ",
        math(String.raw`u_{k_0} \geq 0`),
        " and ",
        math(String.raw`u_{k_0} \neq 0`),
        ", ",
        math(String.raw`u_{k_0} > 0`),
        ". By ",
        ref("epsilon_real_preserves_nonnegative_vectors"),
        " (",
        math(String.raw`u \to u,\ k \to k_0`),
        "), ",
        math(String.raw`(\varepsilon_{\mathbb{R}}u)_{k_0} \geq 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
v_{k_0}
&= u_{k_0} + (\varepsilon_{\mathbb{R}}u)_{k_0}
  &&\bigl(\because\ v\ \text{: definition}\ (k \to k_0)\bigr)\\
&\geq u_{k_0} + 0
  &&\bigl(\because\ (\varepsilon_{\mathbb{R}}u)_{k_0} \geq 0\ \text{and}\ \mathbb{R}\ \text{: compatibility of the order with addition}\ (a \geq b \Rightarrow c + a \geq c + b)\bigr)\\
&= u_{k_0}
  &&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to u_{k_0})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&> 0
  &&\bigl(\because\ u_{k_0} > 0\bigr)
\end{aligned}`),
      paragraph([
        "Hence (by transitivity of the order of ",
        math(String.raw`\mathbb{R}`),
        ", ",
        math(String.raw`v_{k_0} > 0`),
        ") ",
        math(String.raw`v_{k_0} \neq 0`),
        ", and since it is not the case that ",
        math(String.raw`v_k = 0`),
        " for all ",
        math(String.raw`k`),
        ", ",
        math(String.raw`v \neq 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は「v ≥ u ≥ 0 かつ u ≠ 0 より v ≠ 0」を散文で出し、実数のベクトル u に複素行列 ε を掛けていた。この同一視を def_epsilon_real の ε_ℝ で書き直すために、epsilon_real_preserves_nonnegative_vectors の帰結として足した。本文に実数のベクトルの順序と ℝ^d の元どうしの和を定めるブロックが無いので、v を成分の等式で与え、0 でない成分を一つ取って示す（epsilon_real_fixes_sum_of_vector_and_its_image と同じ v）。数値検証: sagemath/check/sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero/。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38r)。ℝ の単位元の名前だけの根拠の件）: 主張の鎖の v_{k_0} ≥ u_{k_0} + 0 = u_{k_0} の行の根拠「0 は ℝ の加法の単位元」に、形 x + 0 = x と代入 x → u_{k_0} と参照 set_and_algebra_notation を書いた。式と主張は不変。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_preserves_norm",
    kind: "claim",
    title: { tex: String.raw`\|\varepsilon_{\mathbb{R}}u\| = \|u\|` },
    labels: ["epsilon_real_preserves_norm"],
    lean: ["Ising2D.epsilon_real_preserves_norm"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`d := 2^{M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ", and ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        ". For ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ",",
      ]),
      displayMath(String.raw`\|\varepsilon_{\mathbb{R}}u\| = \|u\|`),
      paragraph([
        "holds. The product on the left-hand side is that of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        "), and the norms on both sides are the norm of column vectors of ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to d`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "By ",
        ref("row_configuration_numbering_bijective"),
        ", ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \{1,\dots,d\}`),
        " of ",
        ref("def_row_configuration_numbering"),
        " is a bijection, so for each ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " there exists exactly one ",
        math(String.raw`s \in \mathfrak{M}`),
        " satisfying ",
        math(String.raw`\mathrm{ord}(s) = k`),
        ". We write it as ",
        math(String.raw`\mathrm{ord}^{-1}(k) \in \mathfrak{M}`),
        ". That is, ",
        math(String.raw`\mathrm{ord}(\mathrm{ord}^{-1}(k)) = k`),
        " (",
        math(String.raw`k \in \{1,\dots,d\}`),
        ") and ",
        math(String.raw`\mathrm{ord}^{-1}(\mathrm{ord}(t)) = t`),
        " (",
        math(String.raw`t \in \mathfrak{M}`),
        "). By ",
        ref("def_negated_row_configuration"),
        ", ",
        math(String.raw`-\mathrm{ord}^{-1}(k) \in \mathfrak{M}`),
        ", so we define ",
        math(String.raw`\chi : \{1,\dots,d\} \to \{1,\dots,d\}`),
        " by",
      ]),
      displayMath(String.raw`\chi(k) := \mathrm{ord}\bigl(-\mathrm{ord}^{-1}(k)\bigr) \qquad (k \in \{1,\dots,d\})`),
      paragraph([
        "For ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi(\chi(k))
&= \mathrm{ord}\bigl(-\mathrm{ord}^{-1}(\chi(k))\bigr)
  &&\bigl(\because\ \chi\ \text{: definition}\ (k \to \chi(k))\bigr)\\
&= \mathrm{ord}\Bigl(-\mathrm{ord}^{-1}\bigl(\mathrm{ord}(-\mathrm{ord}^{-1}(k))\bigr)\Bigr)
  &&\bigl(\because\ \chi\ \text{: definition}\bigr)\\
&= \mathrm{ord}\bigl(-(-\mathrm{ord}^{-1}(k))\bigr)
  &&\bigl(\because\ \mathrm{ord}^{-1}(\mathrm{ord}(t)) = t\ (t \to -\mathrm{ord}^{-1}(k))\bigr)\\
&= \mathrm{ord}\bigl(\mathrm{ord}^{-1}(k)\bigr)
  &&\bigl(\because\ \blkref{negated_row_configuration_is_involutive}\ (s \to \mathrm{ord}^{-1}(k))\bigr)\\
&= k
  &&\bigl(\because\ \mathrm{ord}(\mathrm{ord}^{-1}(k)) = k\bigr)
\end{aligned}`),
      paragraph([
        "holds. The map ",
        math(String.raw`\chi`),
        " is injective. Indeed, if ",
        math(String.raw`k, k' \in \{1,\dots,d\}`),
        " satisfy ",
        math(String.raw`\chi(k) = \chi(k')`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
k
&= \chi(\chi(k))
  &&\bigl(\because\ \text{shown above:}\ \chi(\chi(k)) = k\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= \chi(\chi(k'))
  &&\bigl(\because\ \chi(k) = \chi(k')\bigr)\\
&= k'
  &&\bigl(\because\ \text{shown above:}\ \chi(\chi(k)) = k\ (k \to k')\bigr)
\end{aligned}`),
      paragraph([
        "holds. Moreover, ",
        math(String.raw`\chi`),
        " is surjective. Indeed, for ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ", ",
        math(String.raw`\chi(k) \in \{1,\dots,d\}`),
        " and",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi\bigl(\chi(k)\bigr)
&= k
  &&\bigl(\because\ \text{shown above:}\ \chi(\chi(k)) = k\bigr)
\end{aligned}`),
      paragraph([
        "holds, so ",
        math(String.raw`k`),
        " is the image of ",
        math(String.raw`\chi(k)`),
        ". Therefore ",
        math(String.raw`\chi`),
        " is a bijection. Furthermore, for ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(\varepsilon_{\mathbb{R}}u)_k
&= (\varepsilon_{\mathbb{R}}u)_{\mathrm{ord}(\mathrm{ord}^{-1}(k))}
  &&\bigl(\because\ \mathrm{ord}(\mathrm{ord}^{-1}(k)) = k\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= u_{\mathrm{ord}(-\mathrm{ord}^{-1}(k))}
  &&\bigl(\because\ \blkref{epsilon_real_permutes_entries_by_spin_flip}\ (u \to u,\ s \to \mathrm{ord}^{-1}(k))\bigr)\\
&= u_{\chi(k)}
  &&\bigl(\because\ \chi\ \text{: definition, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. ",
        math(String.raw`|\cdot|`),
        " is the absolute value of real numbers of ",
        ref("def_real_absolute_value"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\|\varepsilon_{\mathbb{R}}u\|
&= \sqrt{\sum_{k=1}^{d} \bigl|(\varepsilon_{\mathbb{R}}u)_k\bigr|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to \varepsilon_{\mathbb{R}}u)\bigr)\\
&= \sqrt{\sum_{k=1}^{d} \bigl|u_{\chi(k)}\bigr|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \text{shown above:}\ (\varepsilon_{\mathbb{R}}u)_k = u_{\chi(k)}\ \text{applied to the}\ d\ \text{terms simultaneously}\bigr)\\
&= \sqrt{\sum_{k=1}^{d} |u_k|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing}\ (m \to d,\ a_j \to |u_j|^2,\ \pi \to \chi)\bigr)\\
&= \|u\|
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to u)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は「ε は置換行列であり、成分の並べ替えは二乗和を変えない」から ‖εu‖ = ‖u‖ を散文で出し、実数のベクトル u に複素行列 ε を掛けていた。この同一視を def_epsilon_real の ε_ℝ で書き直すために、epsilon_real_permutes_entries_by_spin_flip と finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing の帰結として足した。Lean は Ising2D.epsilon_real_preserves_norm（ThermodynamicLimit/ColumnLimitAndClosedForm/ClaimEpsilonRealPreservesNorm.lean）。付け替えの写像を χ と書くのは、π をこの章で円周率に、κ を論文の別の章で定数と添字に使っているためである。数値検証: sagemath/check/epsilon_real_preserves_norm/。",
      ],
    },
  },
  {
    id: "maxeig_claim_norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four",
    kind: "claim",
    title: { tex: String.raw`\|u\| = 1\text{ implies that the vector with entries }u_k + (\varepsilon_{\mathbb{R}} u)_k\text{, denoted }v\text{, satisfies }\|v\|^2 \le 4` },
    labels: ["norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four"],
    lean: ["Ising2D.norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`d := 2^{M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ", and take ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ". Suppose that ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`\|u\| = 1`),
        " (the norm is the norm of column vectors of ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to d`),
        ")). Define ",
        math(String.raw`v \in \mathbb{R}^{d}`),
        " entrywise by",
      ]),
      displayMath(String.raw`v_k := u_k + (\varepsilon_{\mathbb{R}}u)_k \qquad (k \in \{1,\dots,d\})`),
      paragraph([
        "(",
        math(String.raw`\varepsilon_{\mathbb{R}}u \in \mathbb{R}^{d}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        "), and the sum is the sum in ",
        math(String.raw`\mathbb{R}`),
        "). Then",
      ]),
      displayMath(String.raw`\|v\|^2 \leq 4`),
      paragraph([
        "holds. The square ",
        math(String.raw`\|v\|^2`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). We use ",
        math(String.raw`\mathbb{R}`),
        " because in this chapter this claim is applied to matrices and vectors whose entries take real values. ",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`|\cdot|`),
        " is the absolute value of real numbers of ",
        ref("def_real_absolute_value"),
        ". First, for ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        ", ",
        math(String.raw`\sum_{k=1}^{d} |x_k|^2 \geq 0`),
        " (the expression under the radical in ",
        ref("def_matrix_norm"),
        "), and",
      ]),
      displayMath(String.raw`\begin{aligned}
\|x\|^2
&= \Bigl(\sqrt{\textstyle\sum_{k=1}^{d} |x_k|^2}^{\,(\mathbb{R}_{\ge 0})}\Bigr)^2
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to x)\bigr)\\
&= \sum_{k=1}^{d} |x_k|^2
  &&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\ (x \to \textstyle\sum_{k=1}^{d} |x_k|^2)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Next, for ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
|v_k|^2
&= v_k^2
  &&\bigl(\because\ \blkref{square_of_real_absolute_value}\ (q \to v_k)\bigr)\\
&= \bigl(u_k + (\varepsilon_{\mathbb{R}}u)_k\bigr)^2
  &&\bigl(\because\ v\ \text{: definition}\bigr)\\
&\leq 2u_k^2 + 2(\varepsilon_{\mathbb{R}}u)_k^2
  &&\bigl(\because\ \blkref{square_of_real_sum_is_at_most_twice_sum_of_squares}\ (a \to u_k,\ b \to (\varepsilon_{\mathbb{R}}u)_k)\bigr)\\
&= 2|u_k|^2 + 2\bigl|(\varepsilon_{\mathbb{R}}u)_k\bigr|^2
  &&\bigl(\because\ \blkref{square_of_real_absolute_value}\ (q \to u_k\ \text{and}\ q \to (\varepsilon_{\mathbb{R}}u)_k)\ \text{from the right-hand side to the left-hand side, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph(["holds. Hence"]),
      displayMath(String.raw`\begin{aligned}
\|v\|^2
&= \sum_{k=1}^{d} |v_k|^2
  &&\bigl(\because\ \text{shown above:}\ \|x\|^2 = \textstyle\sum_{k=1}^{d} |x_k|^2\ (x \to v)\bigr)\\
&\leq \sum_{k=1}^{d} \Bigl(2|u_k|^2 + 2\bigl|(\varepsilon_{\mathbb{R}}u)_k\bigr|^2\Bigr)
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_is_monotone}\ (m \to d,\ a_j \to |v_j|^2,\ b_j \to 2|u_j|^2 + 2|(\varepsilon_{\mathbb{R}}u)_j|^2)\ \text{and the estimate of}\ |v_k|^2\ \text{shown above}\bigr)\\
&= \Bigl(\sum_{k=1}^{d} 2|u_k|^2\Bigr) + \Bigl(\sum_{k=1}^{d} 2\bigl|(\varepsilon_{\mathbb{R}}u)_k\bigr|^2\Bigr)
  &&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ (m \to d,\ \text{index}\ j \to k,\ a_k \to 2|u_k|^2,\ b_k \to 2|(\varepsilon_{\mathbb{R}}u)_k|^2)\bigr)\\
&= 2\sum_{k=1}^{d} |u_k|^2 + 2\sum_{k=1}^{d} \bigl|(\varepsilon_{\mathbb{R}}u)_k\bigr|^2
  &&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to d,\ c \to 2,\ \text{index}\ j \to k,\ x_k \to |u_k|^2\ \text{and}\ x_k \to |(\varepsilon_{\mathbb{R}}u)_k|^2)\ \text{applied at 2 places simultaneously}\bigr)\\
&= 2\|u\|^2 + 2\|\varepsilon_{\mathbb{R}}u\|^2
  &&\bigl(\because\ \text{shown above:}\ \|x\|^2 = \textstyle\sum_{k=1}^{d} |x_k|^2\ (x \to u\ \text{and}\ x \to \varepsilon_{\mathbb{R}}u)\ \text{from the right-hand side to the left-hand side, applied at 2 places simultaneously}\bigr)\\
&= 2\|u\|^2 + 2\|u\|^2
  &&\bigl(\because\ \blkref{epsilon_real_preserves_norm}\ (u \to u)\bigr)\\
&= 2 \cdot 1^2 + 2 \cdot 1^2
  &&\bigl(\because\ \|u\| = 1\ \text{applied at 2 places simultaneously}\bigr)\\
&= 2 \cdot 1 + 2 \cdot 1
  &&\bigl(\because\ \blkref{power_of_real_one_is_one}\ (m \to 2)\ \text{applied at 2 places simultaneously}\bigr)\\
&= 4
  &&\bigl(\because\ \mathbb{R}\ \text{: the arithmetic operations}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は ‖v‖^2 = ‖u‖^2 + 2u^⊤εu + ‖εu‖^2 = 2 + 2u^⊤εu ≤ 4 を「v = u + εu の展開と ε^⊤ = ε」「Cauchy–Schwarz」の名前で出し、実数のベクトル u に複素行列 ε を掛けていた。この同一視を def_epsilon_real の ε_ℝ で書き直すために足した。Cauchy–Schwarz（psd_cauchy_schwarz の P → I_ℝ）で示すには、x^⊤I_ℝy = Σ_k x_ky_k、I_ℝ の対称性と半正定値性、‖x‖^2 = x^⊤I_ℝx の主張が本文に要る。成分ごとに (a + b)^2 ≤ 2a^2 + 2b^2 で評価する道は、ℝ の四則演算と順序と有限和と epsilon_real_preserves_norm だけで閉じるので、こちらを採った。v は epsilon_real_fixes_sum_of_vector_and_its_image と同じく成分の等式で与える。数値検証: sagemath/check/norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four/。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗をその場の ‖v‖^2 := ‖v‖‖v‖ から def_power_of_real_number の冪に替えた（記号の濫用の解消）。鎖の最後の 2·1^2 + 2·1^2 = 4 は冪を含むので、power_of_real_one_is_one で 1^2 = 1 にする行と ℝ の四則演算の行の 2 行に割った。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors",
    kind: "claim",
    title: { tex: String.raw`\varepsilon_{\mathbb{R}}x = x \iff \iota^{2^{M_{\mathrm{col}}}}_{\mathbb{R}\to\mathbb{C}}(x) \in \mathcal{F}^{(+)}` },
    labels: ["epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors"],
    lean: ["Ising2D.epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        ". For ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ", the product ",
        math(String.raw`\varepsilon_{\mathbb{R}}x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " of ",
        ref("def_real_matrix_vector_product"),
        ", ",
        math(String.raw`\iota^{2^{M_{\mathrm{col}}}}_{\mathbb{R}\to\mathbb{C}}`),
        " of ",
        ref("def_real_vector_inclusion"),
        ", and ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon_{\mathbb{R}}x = x \iff \iota^{2^{M_{\mathrm{col}}}}_{\mathbb{R}\to\mathbb{C}}(x) \in \mathcal{F}^{(+)}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " (the power of ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        ") and ",
        math(String.raw`\iota := \iota^{d}_{\mathbb{R}\to\mathbb{C}}`),
        " (",
        ref("def_real_vector_inclusion"),
        ") for short. By ",
        ref("epsilon_is_real_symmetric"),
        ", ",
        math(String.raw`\varepsilon \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and by ",
        ref("def_epsilon_real"),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(\varepsilon)`),
        ", so ",
        ref("real_vector_inclusion_intertwines_matrix_vector_product"),
        " (",
        math(String.raw`m \to d,\ n \to d,\ B \to \varepsilon`),
        ") applies.",
      ]),
      paragraph([
        math(String.raw`(\Rightarrow)`),
        " Assume ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\,\iota(x)
&= \iota(\varepsilon_{\mathbb{R}}x)
  &&\bigl(\because\ \blkref{real_vector_inclusion_intertwines_matrix_vector_product}\ (m \to d,\ n \to d,\ B \to \varepsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \iota(x)
  &&\bigl(\because\ \text{the assumption}\ \varepsilon_{\mathbb{R}}x = x\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("def_even_eigenvectors_of_epsilon"),
        " (",
        math(String.raw`f \to \iota(x)`),
        "), ",
        math(String.raw`\iota(x) \in \mathcal{F}^{(+)}`),
        ".",
      ]),
      paragraph([
        math(String.raw`(\Leftarrow)`),
        " Assume ",
        math(String.raw`\iota(x) \in \mathcal{F}^{(+)}`),
        ". By ",
        ref("def_even_eigenvectors_of_epsilon"),
        " (",
        math(String.raw`f \to \iota(x)`),
        "), ",
        math(String.raw`\varepsilon\,\iota(x) = \iota(x)`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota(\varepsilon_{\mathbb{R}}x)
&= \varepsilon\,\iota(x)
  &&\bigl(\because\ \blkref{real_vector_inclusion_intertwines_matrix_vector_product}\ (m \to d,\ n \to d,\ B \to \varepsilon)\bigr)\\
&= \iota(x)
  &&\bigl(\because\ \text{obtained from the assumption:}\ \varepsilon\,\iota(x) = \iota(x)\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("real_vector_inclusion_is_injective"),
        " (",
        math(String.raw`n \to d,\ x \to \varepsilon_{\mathbb{R}}x,\ y \to x`),
        "), ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup の 𝓕^{(+)} ∩ ℝ^{2^{M_col}} を {x ∈ ℝ^{2^{M_col}} | ε_ℝx = x} と述べ直すときに、二つの集合の元の行き来を ι^{2^{M_col}}_{ℝ→ℂ} で書くために足した。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 証明の冒頭の略記 ι := ι^d_{ℝ→ℂ} に def_real_vector_inclusion の参照を添えた。内容は変えていない。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 証明の冒頭の略記 d := 2^{M_col} は、d を行や列の数として引く定義と主張（成分が実数の行列の全体 Mat^re(d,d,ℂ)、def_real_vector_inclusion、real_vector_inclusion_intertwines_matrix_vector_product）の前提 d ∈ ℤ_{≥1} を満たす根拠を引いていなかった（仮定の抜け）。d := 2_ℤ^{M_col} ∈ ℤ_{≥1}（def_power_of_integer の冪。power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と書いた。値と主張は変えていない。",
      ],
    },
  },

  {
    id: "maxeig_010a_definition_sector_rayleigh_sup",
    kind: "definition",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 12 },
    title: { tex: String.raw`c_+(M_{\mathrm{col}}) := \sup \mathcal{R}_+ \text{ (supremum over unit vectors with }\varepsilon_{\mathbb{R}}x = x\text{)}` },
    labels: ["def_sector_rayleigh_sup"],
    lean: ["Ising2D.evenSectorRayleighSup", "Ising2D.evenSectorSet", "Ising2D.evenSectorSet_epsilonR_nonempty", "Ising2D.vecNorm_sq_evenUnit_succ", "Ising2D.evenSectorSet_bddAbove", "Ising2D.evenSectorSet_subset"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        " and ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        " (",
        math(String.raw`\varepsilon_{\mathbb{R}}x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        "), set",
      ]),
      displayMath(
        String.raw`\mathcal{R}_+ := \left\{\, x^\top W_{\mathbb{R}} x \ \middle|\ x \in \mathbb{R}^{2^{M_{\mathrm{col}}}},\ \varepsilon_{\mathbb{R}}x = x,\ \|x\| = 1 \,\right\} \subseteq \mathbb{R},
\qquad c_+(M_{\mathrm{col}}) := \sup \mathcal{R}_+`,
      ),
      paragraph([
        "By ",
        ref("epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors"),
        ", the condition ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        " is equivalent to ",
        math(String.raw`\iota^{2^{M_{\mathrm{col}}}}_{\mathbb{R}\to\mathbb{C}}(x) \in \mathcal{F}^{(+)}`),
        " (",
        ref("def_even_eigenvectors_of_epsilon"),
        "). ",
        math(String.raw`x^\top W_{\mathbb{R}} x \in \mathbb{R}`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ P \to W_{\mathbb{R}},\ y \to x`),
        "), and is the same expression as the elements of ",
        math(String.raw`\mathcal{R}`),
        " of ",
        ref("def_rayleigh_sup"),
        ". We first check that this supremum is defined, that is, that ",
        math(String.raw`\mathcal{R}_+`),
        " is nonempty and bounded above. It is bounded above because, for an element ",
        math(String.raw`x^\top W_{\mathbb{R}} x`),
        " of ",
        math(String.raw`\mathcal{R}_+`),
        ", ",
        math(String.raw`x`),
        " satisfies ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " and ",
        math(String.raw`\|x\| = 1`),
        ", so ",
        math(String.raw`\mathcal{R}_+ \subseteq \mathcal{R}`),
        " (",
        math(String.raw`\mathcal{R}`),
        " of ",
        ref("def_rayleigh_sup"),
        "), and ",
        math(String.raw`\mathcal{R}`),
        " is bounded above by the finite sum of the absolute values of the entries ",
        math(String.raw`\sum_{i=1}^{2^{M_{\mathrm{col}}}}\sum_{j=1}^{2^{M_{\mathrm{col}}}}|(W_{\mathbb{R}})_{ij}|`),
        " (the boundedness estimate of ",
        ref("def_rayleigh_sup"),
        "). Nonemptiness follows from the fact that a unit vector ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " satisfying ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        " can be constructed explicitly.",
      ]),
      paragraph([
        "We write ",
        math(String.raw`\iota^{n} := \iota^{n}_{\mathbb{R}\to\mathbb{C}}`),
        " (",
        ref("def_real_vector_inclusion"),
        ") for short. For ",
        math(String.raw`\sigma^x = \begin{pmatrix}0&1\\1&0\end{pmatrix} \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", set",
      ]),
      displayMath(
        String.raw`a_+ := \begin{pmatrix}\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}}\end{pmatrix} \in \mathbb{R}^2,
\qquad
b_+ := \iota^{2}(a_+) \in \mathbb{C}^2`,
      ),
      paragraph([
        "By ",
        ref("def_real_vector_inclusion"),
        " (",
        math(String.raw`n \to 2,\ x \to a_+`),
        "), ",
        math(String.raw`(b_+)_1 = \bigl(\tfrac{1}{\sqrt{2}}\bigr)_{\mathbb{C}} = (b_+)_2`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x b_+
&= \begin{pmatrix}(b_+)_2 \\ (b_+)_1\end{pmatrix}
   \quad (\because \blkref{mat_mult}\ \text{: the product of a matrix and a column vector, and the entries of}\ \sigma^x\ \text{, with }\blkref{complex_zero_times_is_zero}\text{, }\blkref{complex_zero_plus_is_original}\text{, and the additive and multiplicative identities }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(b_+)_1 \\ (b_+)_2\end{pmatrix}
   \quad (\because (b_+)_1 = (b_+)_2) \\
&= b_+
   \quad (\because \text{writing the column vector by its entries})
\end{aligned}`,
      ),
      paragraph([
        "holds. With the index set ",
        math(String.raw`\mathcal{I}_{M_{\mathrm{col}}}`),
        " and the enumeration ",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        ", define ",
        math(String.raw`x^{(+)} \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " by its entries",
      ]),
      displayMath(
        String.raw`\left(x^{(+)}\right)_{\nu(I)} := \prod_{k=1}^{M_{\mathrm{col}}} (a_+)_{i_k}
\qquad (I = (i_1,\dots,i_{M_{\mathrm{col}}}) \in \mathcal{I}_{M_{\mathrm{col}}})`,
      ),
      paragraph([
        "(the right-hand side is the finite product of real numbers of ",
        ref("def_finite_product_of_real_numbers"),
        "; since ",
        math(String.raw`\nu`),
        " is a bijection, this determines one element of ",
        math(String.raw`\mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        "). For each ",
        math(String.raw`I \in \mathcal{I}_{M_{\mathrm{col}}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(x^{(+)}\right)_{\nu(I)}
&= \prod_{k=1}^{M_{\mathrm{col}}} (a_+)_{i_k}
   \quad (\because x^{(+)}\ \text{: definition}) \\
&= \prod_{k=1}^{M_{\mathrm{col}}} \frac{1}{\sqrt{2}}
   \quad (\because a_+\ \text{: from its definition,}\ (a_+)_1 = \tfrac{1}{\sqrt{2}} = (a_+)_2\ \text{applied to each factor simultaneously}) \\
&= \left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{finite_product_of_constant_real_is_power}\ (m \to M_{\mathrm{col}},\ r \to \tfrac{1}{\sqrt{2}}))
\end{aligned}`,
      ),
      paragraph([
        "holds. Also, for each ",
        math(String.raw`I \in \mathcal{I}_{M_{\mathrm{col}}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right)\right)_{\nu(I)}
&= \left(\left(x^{(+)}\right)_{\nu(I)}\right)_{\mathbb{C}}
   \quad (\because \blkref{def_real_vector_inclusion}\ (n \to 2^{M_{\mathrm{col}}},\ x \to x^{(+)},\ i \to \nu(I))) \\
&= \left(\prod_{k=1}^{M_{\mathrm{col}}} (a_+)_{i_k}\right)_{\mathbb{C}}
   \quad (\because x^{(+)}\ \text{: definition}) \\
&= \prod_{k=1}^{M_{\mathrm{col}}} \bigl((a_+)_{i_k}\bigr)_{\mathbb{C}}
   \quad (\because \blkref{real_inclusion_preserves_finite_product}\ (m \to M_{\mathrm{col}},\ r_k \to (a_+)_{i_k})\ \text{from the right-hand side to the left-hand side}) \\
&= \prod_{k=1}^{M_{\mathrm{col}}} (b_+)_{i_k}
   \quad (\because \blkref{def_real_vector_inclusion}\ (n \to 2,\ x \to a_+)\ \text{applied to each factor simultaneously}) \\
&= \left(b_+\boxtimes\cdots\boxtimes b_+\right)_{\nu(I)}
   \quad (\because \blkref{def_kronecker}\ \text{(1)}\ (M \to M_{\mathrm{col}},\ v_k \to b_+)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "holds, and since ",
        math(String.raw`\nu`),
        " is a bijection, ",
        math(String.raw`\iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right) = b_+\boxtimes\cdots\boxtimes b_+`),
        " (",
        math(String.raw`M_{\mathrm{col}}`),
        " factors). Using ",
        math(String.raw`\varepsilon = \sigma^x\boxtimes\cdots\boxtimes\sigma^x`),
        " of ",
        ref("global_spin_flip_kronecker_form"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right)
&= \left(\sigma^x\boxtimes\cdots\boxtimes\sigma^x\right)\iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right)
   \quad (\because \blkref{global_spin_flip_kronecker_form}) \\
&= \left(\sigma^x\boxtimes\cdots\boxtimes\sigma^x\right)\left(b_+\boxtimes\cdots\boxtimes b_+\right)
   \quad (\because \iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right) = b_+\boxtimes\cdots\boxtimes b_+) \\
&= \left(\sigma^xb_+\right)\boxtimes\cdots\boxtimes\left(\sigma^xb_+\right)
   \quad (\because \blkref{kronecker_product_rule}\ \text{(3)}) \\
&= b_+\boxtimes\cdots\boxtimes b_+
   \quad (\because \sigma^x b_+ = b_+\ \text{applied to each factor simultaneously}) \\
&= \iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right)
   \quad (\because \iota^{2^{M_{\mathrm{col}}}}\!\left(x^{(+)}\right) = b_+\boxtimes\cdots\boxtimes b_+\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence, by ",
        ref("def_even_eigenvectors_of_epsilon"),
        " (",
        math(String.raw`f \to \iota^{2^{M_{\mathrm{col}}}}(x^{(+)})`),
        "), ",
        math(String.raw`\iota^{2^{M_{\mathrm{col}}}}(x^{(+)}) \in \mathcal{F}^{(+)}`),
        ", and by ",
        ref("epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors"),
        " (",
        math(String.raw`x \to x^{(+)}`),
        ", ",
        math(String.raw`(\Leftarrow)`),
        "), ",
        math(String.raw`\varepsilon_{\mathbb{R}}x^{(+)} = x^{(+)}`),
        ". Furthermore, since ",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        " is a bijection, for each ",
        math(String.raw`i \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " there is ",
        math(String.raw`I \in \mathcal{I}_{M_{\mathrm{col}}}`),
        " with ",
        math(String.raw`i = \nu(I)`),
        ", and by the chain above for the value of each entry, ",
        math(String.raw`\left(x^{(+)}\right)_i = \left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}`),
        " (below we call this equality “the value of each entry”). By ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". ",
        math(String.raw`2_{\mathbb{R}}`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        ", and from ",
        math(String.raw`0 < 2_{\mathbb{R}}`),
        " of ",
        ref("real_zero_less_than_two"),
        " and the first half of the fact that, in the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        " (",
        math(String.raw`x \to 0,\ y \to 2_{\mathbb{R}}`),
        "), we get ",
        math(String.raw`0 \leq 2_{\mathbb{R}}`),
        ", that is, ",
        math(String.raw`2_{\mathbb{R}} \in \mathbb{R}_{\ge 0}`),
        ". Also, by ",
        ref("real_two_is_nonzero"),
        ", ",
        math(String.raw`2_{\mathbb{R}} \neq 0`),
        ". Let ",
        math(String.raw`\sqrt{2} := \sqrt{2_{\mathbb{R}}}^{(\mathbb{R}_{\ge 0})}`),
        " (",
        ref("definition_of_sqrt_r_positive"),
        "); squares are the powers of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). From ",
        math(String.raw`0 < 2_{\mathbb{R}}`),
        " above, ",
        math(String.raw`2_{\mathbb{R}} \in \mathbb{R}_{>0}`),
        ", and by ",
        ref("sqrt_of_positive_real_is_positive"),
        " (",
        math(String.raw`x \to 2_{\mathbb{R}}`),
        "), ",
        math(String.raw`0 < \sqrt{2}`),
        ". By the second half of the fact that, in the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        " (",
        math(String.raw`x \to 0,\ y \to \sqrt{2}`),
        "), ",
        math(String.raw`0 \neq \sqrt{2}`),
        ", and by the contrapositive of the symmetry of equality, ",
        math(String.raw`\sqrt{2} \neq 0`),
        ". By ",
        ref("real_product_of_nonzero_is_nonzero"),
        " (",
        math(String.raw`a, b \to \sqrt{2}`),
        "), ",
        math(String.raw`\sqrt{2}\cdot\sqrt{2} \neq 0`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|x^{(+)}\right\|^2
&= \left(\sqrt{\sum_{i=1}^{2^{M_{\mathrm{col}}}} \left|\left(x^{(+)}\right)_i\right|^2}^{\,(\mathbb{R}_{\ge 0})}\right)^2
   \quad (\because \blkref{def_matrix_norm}\ \text{: the norm of column vectors}\ (K \to \mathbb{R},\ d \to 2^{M_{\mathrm{col}}},\ w \to x^{(+)})) \\
&= \sum_{i=1}^{2^{M_{\mathrm{col}}}} \left|\left(x^{(+)}\right)_i\right|^2
   \quad (\because \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\ \text{(the expression under the radical is a finite sum of nonnegative real numbers)}) \\
&= \sum_{i=1}^{2^{M_{\mathrm{col}}}} \left(\left(x^{(+)}\right)_i\right)^2
   \quad (\because \blkref{square_of_real_absolute_value}\ (q \to (x^{(+)})_i)\ \text{applied to the}\ 2^{M_{\mathrm{col}}}\ \text{terms simultaneously}) \\
&= \sum_{i=1}^{2^{M_{\mathrm{col}}}} \left(\left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}\right)^2
   \quad (\because \text{the value of each entry, applied to the}\ 2^{M_{\mathrm{col}}}\ \text{terms simultaneously}) \\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\!\left(2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}\right)\left(\left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}\right)^2
   \quad (\because \blkref{finite_sum_of_constant_real_number}\ (m \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ r \to ((1/\sqrt{2})^{M_{\mathrm{col}}})^2)) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}\right)^2
   \quad (\because \blkref{inclusion_zz_to_rr_of_power_of_two}\ (M \to M_{\mathrm{col}})) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}\left(\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}\right)
   \quad (\because \blkref{square_of_real_number_is_product}\ (r \to (1/\sqrt{2})^{M_{\mathrm{col}}})) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\frac{1}{\sqrt{2}}\cdot\frac{1}{\sqrt{2}}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{product_of_real_powers_is_power_of_product}\ (a, b \to 1/\sqrt{2},\ m \to M_{\mathrm{col}})) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\left(1\cdot\sqrt{2}^{\,-1}\right)\cdot\left(1\cdot\sqrt{2}^{\,-1}\right)\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{def_real_quotient}\ (y \to 1,\ z \to \sqrt{2} \neq 0)\ \text{applied to the 2 factors simultaneously}) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\sqrt{2}^{\,-1}\cdot\sqrt{2}^{\,-1}\right)^{M_{\mathrm{col}}}
   \quad (\because 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1 \cdot x = x\ (x \to \sqrt{2}^{\,-1})\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to the 2 factors simultaneously}) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\left(\sqrt{2}\cdot\sqrt{2}\right)^{-1}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{real_product_of_inverses_is_inverse_of_product}\ (a, b \to \sqrt{2})) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(1\cdot\left(\sqrt{2}\cdot\sqrt{2}\right)^{-1}\right)^{M_{\mathrm{col}}}
   \quad (\because 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1 \cdot x = x\ (x \to (\sqrt{2}\cdot\sqrt{2})^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\frac{1}{\sqrt{2}\cdot\sqrt{2}}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{def_real_quotient}\ (y \to 1,\ z \to \sqrt{2}\cdot\sqrt{2} \neq 0)\ \text{from the right-hand side to the left-hand side}) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\frac{1}{\left(\sqrt{2}\right)^2}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{square_of_real_number_is_product}\ (r \to \sqrt{2})\ \text{from the right-hand side to the left-hand side}) \\
&= 2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\left(\frac{1}{2_{\mathbb{R}}}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\ (x \to 2_{\mathbb{R}} \in \mathbb{R}_{\ge 0})) \\
&= \left(2_{\mathbb{R}}\cdot\frac{1}{2_{\mathbb{R}}}\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{product_of_real_powers_is_power_of_product}\ (a \to 2_{\mathbb{R}},\ b \to 1/2_{\mathbb{R}},\ m \to M_{\mathrm{col}})) \\
&= \left(2_{\mathbb{R}}\cdot\left(1\cdot 2_{\mathbb{R}}^{-1}\right)\right)^{M_{\mathrm{col}}}
   \quad (\because \blkref{def_real_quotient}\ (y \to 1,\ z \to 2_{\mathbb{R}} \neq 0)) \\
&= \left(2_{\mathbb{R}}\cdot 2_{\mathbb{R}}^{-1}\right)^{M_{\mathrm{col}}}
   \quad (\because 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1 \cdot x = x\ (x \to 2_{\mathbb{R}}^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}) \\
&= 1^{M_{\mathrm{col}}}
   \quad (\because \blkref{def_real_quotient}\ \text{: the multiplicative inverse,}\ z\,z^{-1} = 1_{\mathbb{R}}\ (z \to 2_{\mathbb{R}} \neq 0)) \\
&= 1
   \quad (\because \blkref{power_of_real_one_is_one}\ (m \to M_{\mathrm{col}}))
\end{aligned}`,
      ),
      paragraph([
        "holds. By ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`\left\|x^{(+)}\right\| \in \mathbb{R}_{\ge 0}`),
        ". If we assume ",
        math(String.raw`\left\|x^{(+)}\right\| = 0`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1
&= \left\|x^{(+)}\right\|^2
   \quad (\because \text{the chain for the norm above, from the right-hand side to the left-hand side}) \\
&= \left\|x^{(+)}\right\|\,\left\|x^{(+)}\right\|
   \quad (\because \blkref{square_of_real_number_is_product}\ (r \to \left\|x^{(+)}\right\|)) \\
&= 0 \cdot 0
   \quad (\because \left\|x^{(+)}\right\| = 0\ \text{applied to both factors simultaneously}) \\
&= 0
   \quad (\because \blkref{real_times_zero_is_zero}\ (x \to 0))
\end{aligned}`,
      ),
      paragraph([
        "holds, and by the symmetry of equality we get ",
        math(String.raw`0 = 1`),
        ", which contradicts the axiom ",
        math(String.raw`0 \neq 1`),
        " of the field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "). Hence ",
        math(String.raw`\left\|x^{(+)}\right\| \neq 0`),
        ", and by the contrapositive of the symmetry of equality, ",
        math(String.raw`0 \neq \left\|x^{(+)}\right\|`),
        ". ",
        math(String.raw`\left\|x^{(+)}\right\| \in \mathbb{R}_{\ge 0}`),
        " means ",
        math(String.raw`0 \leq \left\|x^{(+)}\right\|`),
        ", and in the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        " (",
        math(String.raw`x \to 0,\ y \to \left\|x^{(+)}\right\|`),
        "), so ",
        math(String.raw`0 < \left\|x^{(+)}\right\|`),
        ", that is, ",
        math(String.raw`\left\|x^{(+)}\right\| \in \mathbb{R}_{>0}`),
        ". By ",
        math(String.raw`0 < 1`),
        " of ",
        ref("real_zero_less_than_one"),
        ", also ",
        math(String.raw`1 \in \mathbb{R}_{>0}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|x^{(+)}\right\|^2
&= 1
   \quad (\because \text{the chain for the norm above}) \\
&= 1 \cdot 1
   \quad (\because 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1 \cdot x = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}) \\
&= 1^2
   \quad (\because \blkref{square_of_real_number_is_product}\ (r \to 1)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "holds, so by ",
        ref("positive_real_square_injective"),
        " (",
        math(String.raw`a \to \left\|x^{(+)}\right\|,\ b \to 1`),
        ", ",
        math(String.raw`(\Rightarrow)`),
        "), ",
        math(String.raw`\left\|x^{(+)}\right\| = 1`),
        ". Therefore ",
        math(String.raw`\left(x^{(+)}\right)^\top W_{\mathbb{R}}x^{(+)} \in \mathcal{R}_+`),
        " and ",
        math(String.raw`\mathcal{R}_+ \neq \emptyset`),
        ", and the supremum ",
        math(String.raw`c_+(M_{\mathrm{col}}) \in \mathbb{R}`),
        " is defined. As in ",
        ref("def_rayleigh_sup"),
        ", the existence of the supremum relies on the property of ",
        math(String.raw`\mathbb{R}`),
        " that a nonempty set of real numbers bounded above has a supremum (escape to the real numbers).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05 の分割で、上限のセクター分解のブロックから、セクターごとの上限の定義とその整合性（値の集合が空でなく上に有界であること）を独立させた。式変形と根拠は分割前と同じである。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。ε のクロネッカー積表示の参照先を <epsilon_square_and_eigenvalues> の証明に直し（旧参照 <def_eigenspaces_of_epsilon> にはこの表示が無い）、ε x^{(+)} = x^{(+)} とノルムの計算を一行一等号の鎖に開いた。",
        "2026-12-13: ε = σ^x⊠⋯⊠σ^x の参照先を、epsilon_square_and_eigenvalues の証明の中の表示（ほかの証明の中の事実は根拠にならない）から、その表示を結論とする主張 global_spin_flip_kronecker_form に替えた。定めた値は変えていない。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 𝓡_+ の値 x^⊤Wx は複素行列 W の二次形式で、def_rayleigh_sup の 𝓡（W_ℝ の実数の二次形式 def_real_bilinear_value）と式が違い、𝓡_+ ⊆ 𝓡 も c_+(M_col) が実数の上限であることも型が合っていなかった。𝓡_+ の値を def_W_real の W_ℝ の x^⊤W_ℝx（def_real_bilinear_value）にし、有界性の評価の和を Σ_iΣ_j|(W_ℝ)_ij| に、空でないことの元を (x^{(+)})^⊤W_ℝx^{(+)} にした。値は不変（W_ℝ の成分の包含が W の成分）。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 𝓡_+ の条件 x ∈ 𝓕^{(+)} ∩ ℝ^{2^{M_col}} は実数のベクトルを複素数のベクトルの集合 𝓕^{(+)} の元とみなす同一視だったので、def_epsilon_real の ε_ℝ で x ∈ ℝ^{2^{M_col}}、ε_ℝx = x と述べ直した（epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors で ι(x) ∈ 𝓕^{(+)} と同値）。a_+ を ℝ^2 の元、x^{(+)} を成分 Π_k (a_+)_{i_k}（実数の有限積）で定め、def_kronecker (1) が複素数のベクトルのクロネッカー積だけを定めるので、b_+ := ι^2(a_+) を置いて ι(x^{(+)}) = b_+⊠⋯⊠b_+ を成分の 5 行の鎖（real_inclusion_preserves_finite_product を引く）で示し、ει(x^{(+)}) = ι(x^{(+)}) の鎖を b_+ で書き、epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors で ε_ℝx^{(+)} = x^{(+)} へ戻した。σ^x b_+ = b_+ を 3 行の鎖に開いた。M_col ∈ ℤ_{≥1} を明記した。ノルムの鎖と上限の存在は不変。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: x^{(+)} の各成分の値を「(a_+)_{i_k} = 1/√2 なので (1/√2)^{M_col} = 2^{-M_col/2}」という散文の 1 文から、x^{(+)} の定義 → a_+ の定義 → finite_product_of_constant_real_is_power の 3 行の鎖にした。値の書き方を (1/√2)^{M_col} に揃え、本文に定義の無い 2^{-M_col/2}（実数の非整数の冪）を消した（ノルムの鎖の 1 行目もこの値で書いた）。ノルムの鎖の 2・3 行目は内容を変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: ノルムの鎖の 3 行（各成分の値を使った 1 行目、「#𝓘 = 2^{M_col} と ((1/√2)^{M_col})^2 = 2^{-M_col}」の 2 行目、「指数法則」の 3 行目）を、def_matrix_norm → definition_of_sqrt_r_positive → square_of_real_absolute_value → 各成分の値 → finite_sum_of_constant_real_number → inclusion_zz_to_rr_of_power_of_two → 二乗の定義 → product_of_real_powers_is_power_of_product → ℝ の四則演算 → 二乗の定義 → definition_of_sqrt_r_positive → product_of_real_powers_is_power_of_product → ℝ の四則演算 → power_of_real_one_is_one の 14 行の鎖にした。本文に定義の無い 2^{-M_col}（実数の負の整数の冪）と名前だけの「指数法則」を消した。和の添字を 𝓘_{M_col} から def_matrix_norm の i ∈ {1,…,2^{M_col}} に戻し、ν が全単射であることで各成分の値を各 i へ渡した。値は不変。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: ノルムの鎖の結論 ‖x^{(+)}‖^2 = 1 から、根拠を書かずに 𝓡_+ の条件 ‖x^{(+)}‖ = 1 へ進んでいた。‖x^{(+)}‖ ∈ ℝ_{≥0}（def_matrix_norm）、‖x^{(+)}‖ = 0 なら 1 = ‖x^{(+)}‖^2 = 0 となる 4 行の鎖で ‖x^{(+)}‖ ≠ 0、‖x^{(+)}‖^2 = 1 = 1·1 = 1^2 の 3 行の鎖と positive_real_square_injective（a → ‖x^{(+)}‖、b → 1）で ‖x^{(+)}‖ = 1 を示す段を足した。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗をその場の r^2 := rr から def_power_of_real_number の冪に替え、ノルムの鎖の積へ開く行・冪へ戻す行と、‖x^{(+)}‖ ≠ 0・‖x^{(+)}‖ = 1 を示す 2 本の鎖の積との行き来を square_of_real_number_is_product で引く行にした（記号の濫用の解消）。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: a_+ の直前で σ^x の行列の形を引く段落の出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: ‖x^{(+)}‖ = 0 を仮定した背理法の鎖の最後の行 0·0 = 0 の名前だけの根拠「ℝ で 0·0 = 0」を real_times_zero_is_zero（x → 0）の参照に替えた。式の両端と主張は不変。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: ‖x^{(+)}‖ = 1 を示す段の名前だけの根拠 4 つを参照にした。背理法の結びの「ℝ で 1 ≠ 0」を、等号の対称律で 0 = 1 とし体 ℝ の公理の 0 ≠ 1（set_and_algebra_notation）に反する形に、根拠の無かった「ℝ_{≥0} と ≠ 0 を合わせて ℝ_{>0}」を、等号の対称律の対偶で 0 ≠ ‖x^{(+)}‖ とし ℝ の x < y は x ≤ y かつ x ≠ y のことで 0 < ‖x^{(+)}‖ とする形に、「1 ∈ ℝ_{>0}」を real_zero_less_than_one の参照に、‖x^{(+)}‖^2 = 1 = 1·1 = 1^2 の鎖の「ℝ で 1·1 = 1」を 1 は ℝ の乗法の単位元（set_and_algebra_notation）の参照にした。式と主張は不変。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: ノルムの鎖の「ℝ で p·(1/p) = 1（p → 2_ℝ ≠ 0）」の 1 行を、def_real_quotient（y → 1、z → 2_ℝ ≠ 0）→ 1 は ℝ の乗法の単位元（set_and_algebra_notation）の 1·x = x → def_real_quotient の乗法の逆元 z z^{-1} = 1_ℝ の 3 行に割り、鎖を 16 行にした。鎖の前に、2_ℝ が def_real_two の 2 であること、real_zero_less_than_two と < の意味の前半で 2_ℝ ∈ ℝ_{≥0}（√2 の根号の中と鎖の definition_of_sqrt_r_positive の行の条件）、real_two_is_nonzero で 2_ℝ ≠ 0 であることを書いた。鎖の両端と主張は不変。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: ノルムの鎖の「ℝ で (1/p)(1/q) = 1/(pq)（p, q → √2 ≠ 0）」の 1 行を、def_real_quotient（y → 1、z → √2 ≠ 0）を 2 つの因子へ → 1·x = x を 2 つの因子へ → 新しい主張 real_product_of_inverses_is_inverse_of_product（a, b → √2）→ 1·x = x を右辺から左辺へ → def_real_quotient（y → 1、z → √2·√2 ≠ 0）を右辺から左辺への 5 行に割り、鎖を 20 行にした。鎖の前に、√2 ≠ 0（上の文の real_zero_less_than_two の 0 < 2_ℝ・sqrt_of_positive_real_is_positive（x → 2_ℝ）・< の意味の後半・等号の対称律の対偶）と √2·√2 ≠ 0（real_product_of_nonzero_is_nonzero）を書いた（鎖の両端と主張は不変）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38i5)。乗法の単位元の参照の書き方の件）: ノルムの鎖の 1·x = x の 3 行（x → √2^{-1} を 2 つの因子へ、x → (√2·√2)^{-1} を右辺から左辺へ、x → 2_ℝ^{-1}）と ‖x^{(+)}‖^2 = 1 = 1·1 の行で、ℝ の乗法の単位元を set_and_algebra_notation で引く根拠が、参照を先に置き使った形を後ろに置いていたので、ほかのファイルと同じ「1 は ℝ の乗法の単位元 形 (代入)（参照）」の並びにした。1·1 = 1 の行は形 1·x = x と代入 x → 1 に書き直した。式・鎖の両端・段数は不変。",
      ],
    },
  },

  {
    id: "maxeig_claim_c_plus_le_c",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 12 },
    title: { tex: String.raw`c_+(M_{\mathrm{col}}) \leq c(M_{\mathrm{col}})` },
    labels: ["c_plus_le_c"],
    lean: ["Ising2D.c_plus_le_c"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`c_+(M_{\mathrm{col}}) \in \mathbb{R}`),
        " of ",
        ref("def_sector_rayleigh_sup"),
        " and ",
        math(String.raw`c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_rayleigh_sup"),
        ",",
      ]),
      displayMath(String.raw`c_+(M_{\mathrm{col}}) \leq c(M_{\mathrm{col}})`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "An element of ",
        math(String.raw`\mathcal{R}_+`),
        " of ",
        ref("def_sector_rayleigh_sup"),
        " is the value ",
        math(String.raw`x^\top W_{\mathbb{R}} x`),
        " of ",
        ref("def_real_bilinear_value"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ P \to W_{\mathbb{R}},\ y \to x`),
        "; the matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ") for an ",
        math(String.raw`x`),
        " satisfying ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        ", and ",
        math(String.raw`\|x\| = 1`),
        ". This ",
        math(String.raw`x`),
        " satisfies ",
        math(String.raw`x \in \mathbb{R}^{2^{M_{\mathrm{col}}}}`),
        " and ",
        math(String.raw`\|x\| = 1`),
        ", so the same value ",
        math(String.raw`x^\top W_{\mathbb{R}} x`),
        " is an element of ",
        math(String.raw`\mathcal{R}`),
        " of ",
        ref("def_rayleigh_sup"),
        ". Hence ",
        math(String.raw`\mathcal{R}_+ \subseteq \mathcal{R}`),
        ". ",
        math(String.raw`\mathcal{R}_+`),
        " is nonempty (",
        ref("def_sector_rayleigh_sup"),
        "). The suprema are compared within ",
        math(String.raw`\mathbb{R}`),
        " (both suprema are real numbers determined by the existence of suprema in ",
        math(String.raw`\mathbb{R}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_+(M_{\mathrm{col}})
&= \sup \mathcal{R}_+
  \quad (\because \blkref{def_sector_rayleigh_sup}) \\
&\leq \sup \mathcal{R}
  \quad (\because \mathcal{R}_+ \subseteq \mathcal{R},\ \mathcal{R}_+ \neq \emptyset\ \text{and monotonicity of the supremum}) \\
&= c(M_{\mathrm{col}})
  \quad (\because \blkref{def_rayleigh_sup})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。最大値分解 c(M_col) = max(c_+(M_col), c_-(M_col)) のうち、最終定理が使う片側の不等式 c_+(M_col) ≤ c(M_col) だけを独立した主張として立てた（証明は最大値分解の証明の該当部分と同じ）。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: def_sector_rayleigh_sup の 𝓡_+ を W_ℝ の実数の二次形式にしたのに合わせ、𝓡_+ ⊆ 𝓡 を「単位ベクトルどうしの包含」から「𝓡_+ の元 x^⊤W_ℝx が同じ式で 𝓡 の元である」と値の包含で述べ直した。主張は不変。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: def_sector_rayleigh_sup の 𝓡_+ の条件を x ∈ ℝ^{2^{M_col}}、ε_ℝx = x に述べ直したのに合わせ、𝓡_+ の元の x の条件を書き直した。主張と論法は不変。",
      ],
    },
  },
  {
    id: "maxeig_claim_epsilon_real_commutes_with_W_real",
    kind: "claim",
    title: { tex: String.raw`\varepsilon_{\mathbb{R}} W_{\mathbb{R}} = W_{\mathbb{R}} \varepsilon_{\mathbb{R}}` },
    labels: ["epsilon_real_commutes_with_W_real"],
    lean: ["Ising2D.epsilon_real_commutes_with_W_real"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and let the coupling constants be ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ". For ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        " and ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon_{\mathbb{R}} W_{\mathbb{R}} = W_{\mathbb{R}} \varepsilon_{\mathbb{R}}`),
      paragraph([
        "holds. The products on both sides are those of ",
        ref("def_real_matrix_product"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (the power of ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). By ",
        ref("epsilon_is_real_symmetric"),
        ", ",
        math(String.raw`\varepsilon \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        ", and by ",
        ref("W_is_real_symmetric_positive_definite"),
        ", ",
        math(String.raw`W \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and by ",
        ref("def_epsilon_real"),
        " and ",
        ref("def_W_real"),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(\varepsilon)`),
        " and ",
        math(String.raw`W_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W)`),
        ". Therefore ",
        ref("real_matrix_of_real_entry_matrix_preserves_product"),
        " (",
        math(String.raw`m, n, p \to d,\ A \to \varepsilon,\ B \to W`),
        ", and ",
        math(String.raw`m, n, p \to d,\ A \to W,\ B \to \varepsilon`),
        ") applies, and by ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        ", ",
        math(String.raw`\varepsilon W, W\varepsilon \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        ", so ",
        math(String.raw`\varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(\varepsilon W)`),
        " and ",
        math(String.raw`\varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W\varepsilon)`),
        " are defined.",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon_{\mathbb{R}} W_{\mathbb{R}}
&= \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(\varepsilon W)
  &&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to \varepsilon,\ B \to W)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W\varepsilon)
  &&\bigl(\because\ \blkref{epsilon_commutes_with_W}\ \text{:}\ \varepsilon W = W\varepsilon\bigr)\\
&= W_{\mathbb{R}} \varepsilon_{\mathbb{R}}
  &&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to W,\ B \to \varepsilon)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトル u に複素行列 ε・W を掛け、εW = Wε（epsilon_commutes_with_W は複素行列についての主張）を実数の二次形式 u^⊤εWεu の書き換えに使っていた。この同一視を def_epsilon_real の ε_ℝ と def_W_real の W_ℝ で書き直すために、実数の行列どうしの可換性を示す主張として足した。ϱ が積を保つことだけで閉じ、成分ごとの単射性の段は要らない（epsilon_real_square_is_identity と同じ経路）。数値検証: sagemath/check/epsilon_real_commutes_with_W_real/。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 証明の冒頭の略記 d := 2^{M_col} は、d を行や列の数として引く定義と主張（成分が実数の行列の全体 Mat^re(d,d,ℂ)、def_real_matrix_of_real_entry_matrix、real_matrix_of_real_entry_matrix_preserves_product）の前提 d ∈ ℤ_{≥1} を満たす根拠を引いていなかった（仮定の抜け）。d := 2_ℤ^{M_col} ∈ ℤ_{≥1}（def_power_of_integer の冪。power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と書いた。値と主張は変えていない。",
      ],
    },
  },

  {
    id: "maxeig_claim_W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice",
    kind: "claim",
    title: { tex: String.raw`\text{For a vector }u\text{ with nonnegative entries and the vector with entries }u_k + (\varepsilon_{\mathbb{R}} u)_k\text{, denoted }v\text{, we have }v^\top W_{\mathbb{R}} v \ge 2\left(u^\top W_{\mathbb{R}} u\right)` },
    labels: ["W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice"],
    lean: ["Ising2D.W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " (the power of ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), and let the coupling constants be ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "; take ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        " and ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        ". Suppose that ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`u_k \geq 0`),
        " for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ", and define ",
        math(String.raw`v \in \mathbb{R}^{d}`),
        " entrywise by",
      ]),
      displayMath(String.raw`v_k := u_k + (\varepsilon_{\mathbb{R}}u)_k \qquad (k \in \{1,\dots,d\})`),
      paragraph([
        "(",
        math(String.raw`\varepsilon_{\mathbb{R}}u \in \mathbb{R}^{d}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        "), and the sum is the sum in ",
        math(String.raw`\mathbb{R}`),
        "). Then",
      ]),
      displayMath(String.raw`v^\top W_{\mathbb{R}}v \geq 2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)`),
      paragraph([
        "holds. On both sides, ",
        math(String.raw`x^\top W_{\mathbb{R}}y`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        " (",
        math(String.raw`n \to d,\ P \to W_{\mathbb{R}}`),
        "), and the product on the right-hand side is the product in ",
        math(String.raw`\mathbb{R}`),
        ". Since the sum of two elements of ",
        math(String.raw`\mathbb{R}^{d}`),
        " is not defined in this paper, we give ",
        math(String.raw`v`),
        " by equalities of entries. We use ",
        math(String.raw`\mathbb{R}`),
        " because in this chapter this claim is applied to matrices and vectors whose entries take real values. The proof uses only the order, the arithmetic operations, and finite sums of ",
        math(String.raw`\mathbb{R}`),
        ", and does not use limits or completeness.",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`\tilde{u} := \varepsilon_{\mathbb{R}}u \in \mathbb{R}^{d}`),
        " for short. By the definition of ",
        math(String.raw`v`),
        ", ",
        math(String.raw`v_k = u_k + \tilde{u}_k`),
        " for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ". We also write ",
        math(String.raw`A := u^\top W_{\mathbb{R}}u \in \mathbb{R}`),
        " for short.",
      ]),
      paragraph([
        "As preparation, we show three facts. First, by ",
        ref("epsilon_real_preserves_nonnegative_vectors"),
        " (",
        math(String.raw`u \to u`),
        "), ",
        math(String.raw`\tilde{u}_l \geq 0`),
        " for all ",
        math(String.raw`l \in \{1,\dots,d\}`),
        ". By ",
        ref("W_real_has_positive_entries"),
        ", ",
        math(String.raw`(W_{\mathbb{R}})_{kl} > 0`),
        " for all ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ", in particular ",
        math(String.raw`(W_{\mathbb{R}})_{kl} \geq 0`),
        ". Together with the assumption ",
        math(String.raw`u_k \geq 0`),
        ", by ",
        ref("real_bilinear_value_with_nonnegative_entries_is_nonnegative"),
        " (",
        math(String.raw`n \to d,\ P \to W_{\mathbb{R}},\ x \to u,\ y \to \tilde{u}`),
        " and ",
        math(String.raw`n \to d,\ P \to W_{\mathbb{R}},\ x \to \tilde{u},\ y \to u`),
        "),",
      ]),
      displayMath(String.raw`u^\top W_{\mathbb{R}}\tilde{u} \geq 0, \qquad \tilde{u}^\top W_{\mathbb{R}}u \geq 0`),
      paragraph([
        "holds. From this and the compatibility of the order of ",
        math(String.raw`\mathbb{R}`),
        " with addition (",
        math(String.raw`x \geq y \Rightarrow c + x \geq c + y`),
        " and ",
        math(String.raw`x \geq y \Rightarrow x + c \geq y + c`),
        "),",
      ]),
      displayMath(String.raw`A + u^\top W_{\mathbb{R}}\tilde{u} \geq A + 0, \qquad \tilde{u}^\top W_{\mathbb{R}}u + A \geq 0 + A`),
      paragraph([
        "holds (for the former we apply the first rule once with ",
        math(String.raw`c \to A`),
        ", and for the latter the second rule once with ",
        math(String.raw`c \to A`),
        "). Second, as an equality of elements of ",
        math(String.raw`\mathbb{R}^{d}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon_{\mathbb{R}}\bigl(W_{\mathbb{R}}\tilde{u}\bigr)
&= \varepsilon_{\mathbb{R}}\bigl(W_{\mathbb{R}}(\varepsilon_{\mathbb{R}}u)\bigr)
  &&\bigl(\because\ \tilde{u}\ \text{: definition}\bigr)\\
&= \bigl(\varepsilon_{\mathbb{R}}W_{\mathbb{R}}\bigr)(\varepsilon_{\mathbb{R}}u)
  &&\bigl(\because\ \blkref{real_matrix_vector_product_is_associative}\ (m, n, p \to d,\ P \to \varepsilon_{\mathbb{R}},\ Q \to W_{\mathbb{R}},\ x \to \varepsilon_{\mathbb{R}}u)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(W_{\mathbb{R}}\varepsilon_{\mathbb{R}}\bigr)(\varepsilon_{\mathbb{R}}u)
  &&\bigl(\because\ \blkref{epsilon_real_commutes_with_W_real}\bigr)\\
&= W_{\mathbb{R}}\bigl(\varepsilon_{\mathbb{R}}(\varepsilon_{\mathbb{R}}u)\bigr)
  &&\bigl(\because\ \blkref{real_matrix_vector_product_is_associative}\ (m, n, p \to d,\ P \to W_{\mathbb{R}},\ Q \to \varepsilon_{\mathbb{R}},\ x \to \varepsilon_{\mathbb{R}}u)\bigr)\\
&= W_{\mathbb{R}}\bigl((\varepsilon_{\mathbb{R}}\varepsilon_{\mathbb{R}})u\bigr)
  &&\bigl(\because\ \blkref{real_matrix_vector_product_is_associative}\ (m, n, p \to d,\ P, Q \to \varepsilon_{\mathbb{R}},\ x \to u)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= W_{\mathbb{R}}\bigl(I_{\mathrm{Mat}(d,\mathbb{R})}\,u\bigr)
  &&\bigl(\because\ \blkref{epsilon_real_square_is_identity}\bigr)\\
&= W_{\mathbb{R}}u
  &&\bigl(\because\ \blkref{real_identity_matrix_is_left_unit_of_real_matrix_vector_product}\ (n \to d,\ x \to u)\bigr)
\end{aligned}`),
      paragraph([
        "holds (all products are those of ",
        ref("def_real_matrix_vector_product"),
        " and ",
        ref("def_real_matrix_product"),
        "). Third,",
      ]),
      displayMath(String.raw`\begin{aligned}
\tilde{u}^\top W_{\mathbb{R}}\tilde{u}
&= \sum_{k=1}^{d} \tilde{u}_k\,(W_{\mathbb{R}}\tilde{u})_k
  &&\bigl(\because\ \blkref{real_bilinear_value_is_sum_with_real_matrix_vector_product}\ (n \to d,\ P \to W_{\mathbb{R}},\ u \to \tilde{u},\ v \to \tilde{u})\bigr)\\
&= \sum_{k=1}^{d} (\varepsilon_{\mathbb{R}}u)_k\,(W_{\mathbb{R}}\tilde{u})_k
  &&\bigl(\because\ \tilde{u}\ \text{: definition, applied to the}\ d\ \text{terms simultaneously}\bigr)\\
&= \sum_{k=1}^{d} u_k\,\bigl(\varepsilon_{\mathbb{R}}(W_{\mathbb{R}}\tilde{u})\bigr)_k
  &&\bigl(\because\ \blkref{real_symmetric_matrix_moves_between_factors_of_sum_of_products}\ (n \to d,\ Q \to \varepsilon_{\mathbb{R}},\ u \to u,\ v \to W_{\mathbb{R}}\tilde{u})\text{; }\varepsilon_{\mathbb{R}}\ \text{is symmetric by}\ \blkref{epsilon_real_is_symmetric}\bigr)\\
&= \sum_{k=1}^{d} u_k\,(W_{\mathbb{R}}u)_k
  &&\bigl(\because\ \text{the second preparatory fact}\ \varepsilon_{\mathbb{R}}(W_{\mathbb{R}}\tilde{u}) = W_{\mathbb{R}}u\ \text{applied to the}\ d\ \text{terms simultaneously}\bigr)\\
&= A
  &&\bigl(\because\ \blkref{real_bilinear_value_is_sum_with_real_matrix_vector_product}\ (n \to d,\ P \to W_{\mathbb{R}},\ u \to u,\ v \to u)\ \text{from the right-hand side to the left-hand side, and}\ A\ \text{: definition}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Using these,",
      ]),
      displayMath(String.raw`\begin{aligned}
v^\top W_{\mathbb{R}}v
&= u^\top W_{\mathbb{R}}v + \tilde{u}^\top W_{\mathbb{R}}v
  &&\bigl(\because\ \blkref{real_bilinear_value_is_additive_in_left_vector}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to v,\ y \to u,\ z \to \tilde{u},\ w \to v)\text{; the assumption}\ w_k = y_k + z_k\ \text{is}\ v_k = u_k + \tilde{u}_k\bigr)\\
&= \bigl(A + u^\top W_{\mathbb{R}}\tilde{u}\bigr) + \tilde{u}^\top W_{\mathbb{R}}v
  &&\bigl(\because\ \blkref{real_bilinear_value_is_additive_in_right_vector}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to u,\ y \to u,\ z \to \tilde{u},\ w \to v)\ \text{and the definition of}\ A\ \text{}\bigr)\\
&= \bigl(A + u^\top W_{\mathbb{R}}\tilde{u}\bigr) + \bigl(\tilde{u}^\top W_{\mathbb{R}}u + \tilde{u}^\top W_{\mathbb{R}}\tilde{u}\bigr)
  &&\bigl(\because\ \blkref{real_bilinear_value_is_additive_in_right_vector}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to \tilde{u},\ y \to u,\ z \to \tilde{u},\ w \to v)\bigr)\\
&= \bigl(A + u^\top W_{\mathbb{R}}\tilde{u}\bigr) + \bigl(\tilde{u}^\top W_{\mathbb{R}}u + A\bigr)
  &&\bigl(\because\ \text{the third preparatory fact}\ \tilde{u}^\top W_{\mathbb{R}}\tilde{u} = A\bigr)\\
&\geq \bigl(A + 0\bigr) + \bigl(\tilde{u}^\top W_{\mathbb{R}}u + A\bigr)
  &&\bigl(\because\ \text{the first preparatory fact}\ A + u^\top W_{\mathbb{R}}\tilde{u} \geq A + 0\ \text{and}\ \mathbb{R}\ \text{: compatibility of the order with addition,}\ x \geq y \Rightarrow x + c \geq y + c\bigr)\\
&\geq \bigl(A + 0\bigr) + \bigl(0 + A\bigr)
  &&\bigl(\because\ \text{the first preparatory fact}\ \tilde{u}^\top W_{\mathbb{R}}u + A \geq 0 + A\ \text{and}\ \mathbb{R}\ \text{: compatibility of the order with addition,}\ x \geq y \Rightarrow c + x \geq c + y\bigr)\\
&= A + \bigl(0 + A\bigr)
  &&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to A)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= A + A
  &&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to A)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 1\,A + 1\,A
  &&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\,x = x\ (x \to A)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\ \text{from the right-hand side to the left-hand side, applied at 2 places simultaneously}\bigr)\\
&= (1 + 1)\,A
  &&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (a + b)\,c = a\,c + b\,c\ (a, b \to 1,\ c \to A)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2\,A
  &&\bigl(\because\ \blkref{def_real_two}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "By transitivity of the order of ",
        math(String.raw`\mathbb{R}`),
        " and the definition of ",
        math(String.raw`A`),
        ", ",
        math(String.raw`v^\top W_{\mathbb{R}}v \geq 2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は実数のベクトル u に複素行列 ε・W を掛け、v^⊤Wv = u^⊤Wu + 2u^⊤Wεu + (εu)^⊤W(εu) = … ≥ 2u^⊤Wu を「v = u + εu の展開と W^⊤ = W」「ε^⊤ = ε」「εW = Wε」「ε^2 = I」で出していた。この同一視を def_epsilon_real の ε_ℝ と def_W_real の W_ℝ で書き直すために足した。ℝ^d の元どうしの和は本文に定義が無いので、v を成分の等式で与え（epsilon_real_fixes_sum_of_vector_and_its_image と同じ v）、展開は双線型値の左右の加法性で行う。W^⊤ = W は使わない（交差項 u^⊤W_ℝũ・ũ^⊤W_ℝu はどちらも real_bilinear_value_with_nonnegative_entries_is_nonnegative で 0 以上なので、入れ替えて 2u^⊤Wεu にまとめる段が要らない）。(εu)^⊤W(εu) = u^⊤Wu の段は、元の u^⊤εWεu を経る書き方が双線型値と行列の積の結合を要するので、双線型値を Σ_k u_k(Pv)_k の形に開いて ε_ℝ を対称な行列として右の因子へ移す道にした（real_symmetric_matrix_moves_between_factors_of_sum_of_products）。数値検証: sagemath/check/W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice/。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p51d)。「ℝ で 1 + 1 = 2」の名前だけの根拠の件）: 主張の鎖の最後の行 (1 + 1)A = 2A の根拠「ℝ の 1 + 1 = 2」は名前だけだったので、def_real_two を右辺から左辺へ当てる参照に替えた（式の両端と主張は不変）。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38r)。ℝ の単位元と分配則の名前だけの根拠の件）: 主の鎖の (A + 0) + (0 + A) = A + (0 + A) = A + A = 1A + 1A = (1 + 1)A の 4 行で、ℝ の加法の単位元・乗法の単位元・分配則を参照の無い名前だけで引いていたので、「0 は ℝ の加法の単位元 x + 0 = x（x → A）」「0 + x = x（x → A）」「1 は ℝ の乗法の単位元 1x = x（x → A）を 2 か所へ同時に右辺から左辺へ」「ℝ の分配則 (a + b)c = ac + bc（a, b → 1、c → A）を右辺から左辺へ」の形と代入と向きを書き、set_and_algebra_notation を参照した（式と主張は不変）。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 主張の d := 2^{M_col} ∈ ℤ_{≥1} は、d が ℤ_{≥1} の元であることの根拠を引いていなかった（仮定の抜け。d は ε_ℝ ∈ Mat(d,ℝ)・W_ℝ・ℝ^d の行や列の数で、これらの定義は d ∈ ℤ_{≥1} を前提にする）。d := 2_ℤ^{M_col} ∈ ℤ_{≥1}（def_power_of_integer の冪。power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と書いた。値と主張は変えていない。",
      ],
    },
  },

  {
    id: "freeenergy_000_remark_escape_to_real_analysis",
    kind: "remark",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 2 },
    title: { text: "Where we pass to real analysis (Riemann integration)" },
    labels: ["remark_real_analysis_escape_point"],
    statement: [
      paragraph([
        "From the part on the partition function up to the chapter on the limit ",
        math(String.raw`N_{\mathrm{row}}\to\infty`),
        ", everything has been written using only products, sums, and scalar multiples of finite-size matrices with complex entries, ",
        "together with the matrix exponential (",
        ref("def_exp"),
        ": a series converging in norm). ",
        "Limits of real numbers have been used, but integrals have never been used.",
      ]),
      paragraph([
        "**The place where the proof of ",
        ref("onsager_free_energy_expression"),
        " cites ",
        ref("riemann_sum_to_integral"),
        " is the only place where we pass to real analysis (Riemann integration) before obtaining the expression for the free energy (",
        ref("onsager_exact_solution"),
        ").** ",
        "The facts **about integrals** that the proof of ",
        ref("riemann_sum_to_integral"),
        " brings in from outside are only the following 2, ",
        "and they are not used anywhere else before this expression is obtained.",
      ]),
      list([
        [
          "(R1) **Heine–Cantor**: a continuous function on a bounded closed interval ",
          math(String.raw`[a,b] \subset \mathbb{R}`),
          " is uniformly continuous. That is, ",
          math(String.raw`\forall\epsilon>0\ \exists\delta>0`),
          " such that ",
          math(String.raw`|s-t|\leq\delta \Rightarrow |g(s)-g(t)|\leq\epsilon`),
          ".",
        ],
        [
          "(R2) **Riemann integrability of continuous functions**: a continuous function ",
          math(String.raw`g`),
          " on ",
          math(String.raw`[a,b]`),
          " is Riemann integrable, and the integral satisfies additivity over intervals ",
          math(String.raw`\int_a^c = \int_a^b + \int_b^c`),
          ", the estimate ",
          math(String.raw`\left|\int_a^b g\right| \leq (b-a)\sup_{[a,b]}|g|`),
          ", and the integral of a constant ",
          math(String.raw`\int_a^b \lambda\,dt = \lambda(b-a)`),
          ".",
        ],
      ]),
      paragraph([
        "**Apart from integrals, we use one more kind of external fact where we show the continuity of the integrand.** ",
        "The proof of ",
        ref("gamma_is_continuous"),
        " writes ",
        math(String.raw`\gamma = \mathrm{arccosh}\circ\gamma_1`),
        " as a composition of elementary functions and derives continuity from that, so we need to accept the following.",
      ]),
      list([
        [
          "(R0) **Continuity of elementary functions**: ",
          math(String.raw`\sqrt{\ \cdot\ } : \mathbb{R}_{\geq 0}\to\mathbb{R}`),
          " is continuous, ",
          math(String.raw`\log : \mathbb{R}_{>0}\to\mathbb{R}`),
          " is continuous, and the arithmetic operations on continuous functions (where the denominator does not vanish) and compositions of continuous functions are continuous.",
        ],
      ]),
      paragraph([
        "(R0) is a fact independent of Riemann integration and is not contained in (R1)(R2). ",
        "It, too, cannot be replaced by finite algebraic computation, so we count it explicitly as an external fact. ",
        "The facts from real analysis brought in before the expression for the free energy is obtained are exhausted by these 3 kinds (R0)(R1)(R2) together with the properties of the real cosine, sine and pi brought in by ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ", the surjectivity of the real exp (continuity and the intermediate value theorem) brought in by ",
        ref("def_real_logarithm_positive"),
        ", and the completeness of the real numbers and the properties of limits of real sequences brought in by ",
        ref("set_and_algebra_notation"),
        " (the continuity of the cosine is contained in the continuity listed in ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ").",
      ]),
      paragraph([
        "We also state explicitly why the passage is necessary. ",
        "By ",
        ref("partition_function_sandwich"),
        " and ",
        ref("limit_of_log_Z_in_N_row"),
        ", the quantity ",
        math(String.raw`\frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`),
        " with the chain length ",
        math(String.raw`M_{\mathrm{col}}`),
        " kept fixed is reached by finite matrix computations. ",
        "However, what appears as ",
        math(String.raw`M_{\mathrm{col}} \to \infty`),
        " is ",
        math(String.raw`\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu-\frac12)}{M_{\mathrm{col}}}\right)`),
        ", a **finite sum whose number of points keeps growing**, and to write its limit in closed form we need ",
        "the fact from real analysis that “the average of the values at equally spaced points converges to the integral.” ",
        "This alone cannot be replaced by finite algebraic computation.",
      ]),
      paragraph([
        "**In the chapter on the critical point, after the expression has been obtained, we bring in additional ",
        "external facts in order to differentiate the resulting integral.** Of the additional facts, (R3)(R4) are listed in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " and (R5)(R6) at the beginning of the chapter on the critical point, ",
        "and they are managed independently of (R0)(R1)(R2), which are brought in before the expression for the free energy is obtained.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章へ移した。「章 E（臨界点と比熱の対数発散）」を「臨界点の章」に直し、riemann_sum_to_integral が前の章（012）に残ったので、「この章の」「ここまでの章」を、移行する箇所（onsager_free_energy_expression の証明が riemann_sum_to_integral を引く箇所）と範囲（分配関数の部から N→∞ の極限の章まで）で書き直し、題を「実数解析（Riemann 積分）へ移行する箇所」にした。数学の中身は変えていない。",
        "2026-10-31: 臨界点の章を組み直し、remark_real_analysis_escape_chapter_E がこの章より後ろの臨界点の章の冒頭へ移ったので、それを指す参照を外し、(R3)(R4) は数学的道具立ての章の注記 remark_real_analysis_facts_R3_R4 を引き、(R5)(R6) は「臨界点の章の冒頭に列挙し」と書いた。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: (R0) から cos の連続性を除き（real_cos_sin_and_pi_used_without_proof の連続性で持ち込む）、持ち込む実数解析の事実が (R0)(R1)(R2) と同じ定理の性質で尽きると書き直した。",
        "2026-12-13: def_real_logarithm_positive が実数の exp の全射性を実解析の標準的な事実（連続性と中間値の定理）として持ち込んでいるのに、持ち込む事実が (R0)(R1)(R2) と real_cos_sin_and_pi_used_without_proof の性質で尽きると書いていたので、その全射性を尽きる事実に足した。",
      ],
    },
  },

  {
    id: "freeenergy_002_claim_gamma_is_continuous",
    kind: "claim",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 4 },
    title: { tex: String.raw`\gamma \text{ is continuous on } \mathbb{R} \text{}` },
    labels: ["gamma_is_continuous"],
    lean: ["Ising2D.gamma_is_continuous"],
    statement: [
      paragraph([
        "The map ",
        math(String.raw`\gamma : \mathbb{R} \to \mathbb{R}_{\geq 0}`),
        " of ",
        ref("def_gamma_theta"),
        " is continuous.",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (continuity of ",
        math(String.raw`\gamma_1`),
        "). For ",
        math(String.raw`\theta \in \mathbb{R}`),
        " we have",
      ]),
      displayMath(
        String.raw`\gamma_1(\theta) = c_1c_2^* - s_1s_2^*\cos\theta
\qquad \left(\because\ \blkref{def_gamma1_gamma2_of_theta}\right)`,
      ),
      paragraph([
        "and ",
        math(String.raw`c_1c_2^*, s_1s_2^* \in \mathbb{R}`),
        " do not depend on ",
        math(String.raw`\theta`),
        " (",
        ref("def_indexed_hyperbolic_abbreviations"),
        "). A constant function is continuous (the ",
        math(String.raw`\delta`),
        " in the definition of continuity can be chosen arbitrarily). ",
        math(String.raw`\cos : \mathbb{R} \to \mathbb{R}`),
        " is continuous (",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ": continuity), and products and differences of continuous functions are continuous ((R0) of ",
        ref("remark_real_analysis_escape_point"),
        "). Hence ",
        math(String.raw`\gamma_1 : \mathbb{R} \to \mathbb{R}`),
        " is continuous.",
      ]),
      paragraph([
        "Step 2 (continuity of ",
        math(String.raw`\mathrm{arccosh}`),
        " on ",
        math(String.raw`[1,\infty)`),
        "). For ",
        math(String.raw`y \in [1,\infty)`),
        " we have",
      ]),
      displayMath(
        String.raw`\mathrm{arccosh}(y) = \log\left(y+\sqrt{y^2-1}^{(\mathbb{R}_{\ge 0})}\right)
\qquad \left(\because\ \blkref{def_arccosh}\right)`,
      ),
      paragraph([
        "and by the chain showing that the right-hand side of ",
        ref("def_arccosh"),
        " is defined, ",
        math(String.raw`y^2-1 \geq 0`),
        " and ",
        math(String.raw`y+\sqrt{y^2-1}^{(\mathbb{R}_{\ge 0})} \geq 1 > 0`),
        " (", ref("real_zero_less_than_one"), ")",
        ". The identity map ",
        math(String.raw`y \mapsto y`),
        " and constant functions are continuous (the ",
        math(String.raw`\delta`),
        " in the definition of continuity can be taken to be ",
        math(String.raw`\epsilon`),
        ", or arbitrary), and the restriction of a continuous map to a subset of its domain is continuous (the same ",
        math(String.raw`\delta`),
        " works). By these and (R0) of ",
        ref("remark_real_analysis_escape_point"),
        ", each of the following maps is continuous.",
      ]),
      list([
        [
          math(String.raw`[1,\infty) \to \mathbb{R},\ y \mapsto y^2-1`),
          " (by ", ref("square_of_real_number_is_product"), ", product of identity maps minus a constant function; its values lie in ",
          math(String.raw`\mathbb{R}_{\geq 0}`),
          ")",
        ],
        [
          math(String.raw`[1,\infty) \to \mathbb{R},\ y \mapsto \sqrt{y^2-1}^{(\mathbb{R}_{\ge 0})}`),
          " (the values of the preceding map lie in the domain of ",
          math(String.raw`\sqrt{\ \cdot\ } : \mathbb{R}_{\geq 0} \to \mathbb{R}`),
          ", so by its continuity and composition)",
        ],
        [
          math(String.raw`[1,\infty) \to \mathbb{R},\ y \mapsto y+\sqrt{y^2-1}^{(\mathbb{R}_{\ge 0})}`),
          " (sum of continuous functions; its values lie in ",
          math(String.raw`\mathbb{R}_{>0}`),
          ")",
        ],
        [
          math(String.raw`\mathrm{arccosh} : [1,\infty) \to \mathbb{R}`),
          " (the values of the preceding map lie in the domain of ",
          math(String.raw`\log : \mathbb{R}_{>0} \to \mathbb{R}`),
          ", so by its continuity and composition)",
        ],
      ]),
      paragraph([
        "Step 3 (composition). For ",
        math(String.raw`\theta \in \mathbb{R}`),
        " we have",
      ]),
      displayMath(
        String.raw`\gamma(\theta) = \mathrm{arccosh}\left(\gamma_1(\theta)\right)
\qquad \left(\because\ \blkref{def_gamma_theta}\right)`,
      ),
      paragraph([
        "and by ",
        ref("gamma1_lower_bound_all_theta"),
        ", ",
        math(String.raw`\gamma_1(\mathbb{R}) \subseteq [1,\infty)`),
        ". By Step 1, ",
        math(String.raw`\gamma_1 : \mathbb{R} \to \mathbb{R}`),
        " is continuous, and all of its values lie in the domain ",
        math(String.raw`[1,\infty)`),
        " of ",
        math(String.raw`\mathrm{arccosh}`),
        ", whose continuity was shown in Step 2; hence the composition ",
        math(String.raw`\theta \mapsto \mathrm{arccosh}(\gamma_1(\theta))`),
        " is continuous on ",
        math(String.raw`\mathbb{R}`),
        " (composition in (R0) of ",
        ref("remark_real_analysis_escape_point"),
        "). Hence ",
        math(String.raw`\gamma`),
        " is continuous on ",
        math(String.raw`\mathbb{R}`),
        " (that its values lie in ",
        math(String.raw`\mathbb{R}_{\geq 0}`),
        " is stated in ",
        ref("def_gamma_theta"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-08-18: 式変形の書き方を統一した。arccosh の表示を確かめる e^u・e^{-u}・cosh u の計算が散文中に連結されていたのを、準備と一続きの式変形へ開き、根拠を各行末の (∵ …) へ移した。連続性・周期性の論法と参照は変更していない。",
        "2026-11-05: SageMath の検算（sagemath/check/gamma_is_continuous/）のレビューの指摘で直した。(a) 主張が連続性と周期 2π の二つを持っていた（1 ブロック 1 主張の違反）。本文で引かれるのは連続性だけなので、周期性とその証明を参照用ノート notes/claims_unused_by_chapter_goals_not_adopted.ts へ移した。(b) このブロックは cos の 2π 周期性を前提として宣言していなかった（本文では定義も証明もされておらず、half_integer_phase_antiperiodicity は前提として宣言して使っている。周期性ごと移したので解消）。全実数上の cos を前提とすることを主張に書いた。(c) Step 2 の準備（u := log(y+√(y²-1)) と exp(u)・exp(-u)・cosh u = y・u ≥ 0 の計算）は連続性の結論に使われておらず、arccosh(y) = u = log(…) は定義へ戻るだけだったので除き、Step 2 を def_arccosh の式と (R0) による合成だけにした（除いた計算は arccosh_properties が示している）。(d) def_gamma1_gamma2_of_theta・def_arccosh・def_gamma_theta への blkref と、各段の (R0) への参照を足した。(R0) に無い定数関数・恒等写像・制限の連続性は、連続の定義から直ちに従うことを書いて分けた。Step 3 は γ_1 の値域を書き換えず、値が arccosh の定義域に入ることで合成した。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 全実数上の cos と def_cos を前提とする文を除き、Step 1 の cos の連続性を real_cos_sin_and_pi_used_without_proof の連続性で引いた。",
      ],
    },
  },

  {
    id: "freeenergy_005_theorem_onsager_expression",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 7 },
    title: { text: "Onsager's expression for the free energy" },
    labels: ["onsager_free_energy_expression"],
    lean: ["Ising2D.onsager_free_energy_expression_with_indep_delta", "Ising2D.onsager_free_energy_expression", "Ising2D.onsager_free_energy_expression_indep_delta"],
    statement: [
      paragraph([
        "Fix ",
        math(String.raw`\delta \in [0,1)`),
        ", and for ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " consider ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_Lambda_delta_M"),
        ". Then",
      ]),
      displayMath(
        String.raw`\lim_{M_{\mathrm{col}}\to\infty}\frac{1}{M_{\mathrm{col}}}\log \Lambda^{(\delta)}_{M_{\mathrm{col}}}
= \frac{1}{2}\log\left(2\sinh 2K_2\right)
+ \frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta`,
      ),
      paragraph([
        "holds. **The right-hand side does not depend on ",
        math(String.raw`\delta`),
        ".** Here",
      ]),
      displayMath(
        String.raw`\gamma(\theta) = \mathrm{arccosh}\left(\cosh 2K_1\cosh 2K_2^* - \sinh 2K_1 \sinh 2K_2^*\cos\theta\right)`,
      ),
      paragraph([
        "(",
        ref("def_gamma1_gamma2_of_theta"),
        ", ",
        ref("def_gamma_theta"),
        "), and this is Onsager's expression for the free energy.",
      ]),
    ],
    proof: [
      paragraph([
        "We take the ",
        math(String.raw`\log`),
        " of ",
        math(String.raw`\Lambda := \Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        ". By ",
        math(String.raw`2\sinh 2K_2 > 0`),
        " (",
        math(String.raw`K_2 > 0`),
        " and (3) of ",
        ref("cosh_sinh_basic_properties"),
        ") and the positivity of ",
        math(String.raw`\exp`),
        " (",
        ref("real_exp_positive"),
        ")",
        ", we have ",
        math(String.raw`\Lambda > 0`),
        ", so ",
        math(String.raw`\log\Lambda`),
        " is defined, and in a single chain of equalities we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\log\Lambda^{(\delta)}_{M_{\mathrm{col}}}
&=\log\left(\left(2\sinh 2K_2\right)^{M_{\mathrm{col}}/2}
\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)\right)
&&\left(\because\ \Lambda^{(\delta)}_{M_{\mathrm{col}}}\text{: definition in }\blkref{def_Lambda_delta_M}\right)\\
&=\log\left(\left(2\sinh 2K_2\right)^{M_{\mathrm{col}}/2}\right)
+\log\left(\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)\right)
&&\left(\because\ \text{logarithm of a product }\log(ab)=\log a+\log b\ (\blkref{real_log_of_product})\right)\\
&=\log\left(\left(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\right)^{M_{\mathrm{col}}}\right)
+\log\left(\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)\right)
&&\left(\because\ \blkref{def_second_transfer_matrix_prefactor}\right)\\
&=(M_{\mathrm{col}})_{\mathbb R}\,\log \sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}
+\log\left(\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)\right)
&&\left(\because\ \blkref{real_log_of_power}\ \bigl(a \to \sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})},\ n \to M_{\mathrm{col}}\bigr)\text{; the base is positive by }\blkref{sqrt_of_positive_real_is_positive}\text{ (positivity)}\right)\\
&=\frac{M_{\mathrm{col}}}{2}\log\left(\left(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\right)^{2}\right)
+\log\left(\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)\right)
&&\left(\because\ \blkref{real_log_of_power}\ \bigl(a \to \sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})},\ n \to 2\bigr)\text{, with both sides divided by 2}\right)\\
&=\frac{M_{\mathrm{col}}}{2}\log\left(2\sinh 2K_2\right)
+\log\left(\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)\right)
&&\left(\because\ \blkref{definition_of_sqrt_r_positive}\text{: the square of the square root is }2\sinh 2K_2\right)\\
&=\frac{M_{\mathrm{col}}}{2}\log\left(2\sinh 2K_2\right)
+ \frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)
&&\left(\because\ \log(\exp(y))=y\right)
\end{aligned}`,
      ),
      paragraph(["."]),
      paragraph([
        "Here we expand ",
        math(String.raw`\theta^{(\delta)}_{M_{\mathrm{col}},\mu}`),
        ". In a single chain of equalities we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)
&=\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)
&&\left(\because\ \blkref{def_Theta_delta_M}\text{ applied simultaneously to each term}\right)
\end{aligned}`,
      ),
      paragraph([
        ". Also, since ",
        math(String.raw`M_{\mathrm{col}} > 0`),
        ", in a single chain of equalities we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{1}{M_{\mathrm{col}}}\log\Lambda^{(\delta)}_{M_{\mathrm{col}}}
&=\frac{1}{M_{\mathrm{col}}}\left(
  \frac{M_{\mathrm{col}}}{2}\log\left(2\sinh 2K_2\right)
  +\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)
\right)
&&\left(\because\ \text{substituting the expression for }\log\Lambda^{(\delta)}_{M_{\mathrm{col}}}\text{ obtained above}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\frac{1}{2M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\frac{1}{2M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)
&&\left(\because\ \text{the expansion of }\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\text{ obtained above}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\frac{1}{2}\cdot\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right)
\end{aligned}`,
      ),
      paragraph([
        "The first term is a constant independent of ",
        math(String.raw`M_{\mathrm{col}}`),
        ". For the second term, by ",
        ref("gamma_is_continuous"),
        ", ",
        math(String.raw`\gamma`),
        " is continuous on ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`\delta \in [0,1) \subset [0,1]`),
        ", so ",
        ref("riemann_sum_to_integral"),
        " can be applied with ",
        math(String.raw`g \to \gamma,\ M \to M_{\mathrm{col}}`),
        " (",
        math(String.raw`t^{(M_{\mathrm{col}})}_\mu`),
        " of ",
        ref("riemann_sum_to_integral"),
        " corresponds to ",
        math(String.raw`\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}`),
        "), giving",
      ]),
      displayMath(
        String.raw`\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)
\ \xrightarrow[M_{\mathrm{col}}\to\infty]{}\ \frac{1}{2\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta`,
      ),
      paragraph([
        ". Hence, in a single chain of equalities",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\lim_{M_{\mathrm{col}}\to\infty}\frac{1}{M_{\mathrm{col}}}\log\Lambda^{(\delta)}_{M_{\mathrm{col}}}
&=\lim_{M_{\mathrm{col}}\to\infty}\left(
  \frac{1}{2}\log\left(2\sinh 2K_2\right)
  +\frac{1}{2}\cdot\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)
\right)
&&\left(\because\ \text{substituting the expression for }\frac{1}{M_{\mathrm{col}}}\log\Lambda^{(\delta)}_{M_{\mathrm{col}}}\text{ obtained above}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\lim_{M_{\mathrm{col}}\to\infty}\left(\frac{1}{2}\cdot\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)\right)
&&\left(\because\ \text{adding a constant to a convergent sequence of real numbers gives a convergent sequence, and the constant is added to the limit}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\frac{1}{2}\cdot\lim_{M_{\mathrm{col}}\to\infty}\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi(\mu_{\mathbb R}-\delta)}{(M_{\mathrm{col}})_{\mathbb R}}\right)
&&\left(\because\ \text{a constant multiple of a convergent sequence of real numbers converges, and the limit is multiplied by the constant}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\frac{1}{2}\cdot\frac{1}{2\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta
&&\left(\because\ \text{the convergence above (the average over equally spaced points converges to the integral)}\right)\\
&=\frac{1}{2}\log\left(2\sinh 2K_2\right)
+\frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta
&&\left(\because\ \mathbb{R}\text{: arithmetic operations }\frac12\cdot\frac1{2\pi}=\frac1{4\pi}\text{;}\ \pi \neq 0\ \text{by}\ \blkref{pi_is_positive}\right)
\end{aligned}`,
      ),
      paragraph([
        "holds, and we obtain the formula of the claim (the limit laws in the second and third lines can be applied because the convergence of ",
        ref("riemann_sum_to_integral"),
        " cited in the fourth line gives the convergence of the second term). ",
        "Since the limit in ",
        ref("riemann_sum_to_integral"),
        " does not depend on ",
        math(String.raw`\delta`),
        ", the right-hand side does not depend on ",
        math(String.raw`\delta`),
        " either.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-03: def_Theta_delta_M を集合 Θ^{(δ)}_{M_col} から添字 μ の族 θ^{(δ)}_{M_col,μ} へ、def_Lambda_delta_M の和を添字の和へ改めたのに合わせ、集合の上の和を添字の和に替え、写像 μ ↦ 2π(μ−δ)/M_col の単射性と集合の上の和の付け替えの段落を、θ^{(δ)}_{M_col,μ} の展開の 1 行に替えた。主張から集合 Θ への言及を外した（主張は不変）。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 1/2 · 1/(2π) = 1/(4π) の根拠に π ≠ 0（pi_is_positive）を足した。",
      ],
    },
  },

  {
    id: "freeenergy_006_remark_remaining_input",
    kind: "remark",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 8 },
    title: { tex: String.raw`\text{The input remaining for the exact solution: the value of } c_+(M_{\mathrm{col}}) \text{}` },
    labels: ["remark_remaining_input_even_sector"],
    statement: [
      paragraph([
        "Listing what we have obtained so far, the path from the partition function to the free energy is as follows.",
      ]),
      list([
        [
          ref("partition_function_via_transfer_matrix"),
          ": ",
          math(String.raw`Z_{\mathbb{C}} = \mathrm{tr}\!\left((V_1V_2)^{N_{\mathrm{row}}}\right)`),
        ],
        [
          ref("partition_function_sandwich"),
          ": ",
          math(String.raw`c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \leq Z \leq 2^{M_{\mathrm{col}}}c(M_{\mathrm{col}})^{N_{\mathrm{row}}}`),
        ],
        [
          ref("limit_of_log_Z_in_N_row"),
          ": ",
          math(String.raw`\dfrac{1}{M_{\mathrm{col}}N_{\mathrm{row}}}\log Z \to \dfrac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`),
        ],
        [
          ref("c_plus_le_c"),
          ": ",
          math(String.raw`c_+(M_{\mathrm{col}}) \leq c(M_{\mathrm{col}})`),
        ],
        [
          ref("onsager_free_energy_expression"),
          ": ",
          math(String.raw`\dfrac{1}{M_{\mathrm{col}}}\log\Lambda^{(\delta)}_{M_{\mathrm{col}}} \to \dfrac12\log(2\sinh 2K_2) + \dfrac1{4\pi}\displaystyle\int_0^{2\pi}\gamma`),
          " (independent of ",
          math(String.raw`\delta`),
          ")",
        ],
      ]),
      paragraph([
        "**Only 1 input remains** (",
        "it is shown in ",
        ref("c_plus_equals_Lambda_half_integer"),
        " from the eigenvalues of ",
        math(String.raw`V^{(+)}`),
        " found in the part on the eigenvalue problem; the final conclusion is ",
        ref("onsager_exact_solution"),
        "): that ",
        math(String.raw`c_+(M_{\mathrm{col}})`),
        " (the supremum on the eigenspace of ",
        math(String.raw`\varepsilon`),
        " for the eigenvalue ",
        math(String.raw`+1`),
        ") is equal to ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        ", that is, that the eigenvalues of ",
        math(String.raw`V^{(+)}`),
        " are given by ",
        math(String.raw`\gamma(\tilde\theta_\mu)`),
        " at ",
        math(String.raw`\tilde\theta_\mu = 2\pi(\mu-\tfrac12)/M_{\mathrm{col}}`),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ")",
        ". ",
        "The upper estimate ",
        math(String.raw`c(M_{\mathrm{col}}) \leq 2c_+(M_{\mathrm{col}})`),
        " is shown in ",
        ref("c_between_Lambda_half_and_twice_Lambda_half"),
        " from the positivity of the entries in ",
        ref("W_has_positive_entries"),
        ".",
      ]),
      paragraph([
        math(String.raw`H_1^{(+)}`),
        " (",
        ref("def_H1_plus"),
        "), from which ",
        math(String.raw`V^{(+)}`),
        " is built, has the boundary term ",
        math(String.raw`-Y_{M_{\mathrm{col}}}Z_1`),
        ":",
      ]),
      displayMath(String.raw`H_1^{(+)} = \sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1`),
      paragraph([
        "Because of this sign, the matrices diagonalizing ",
        math(String.raw`V^{(+)}`),
        " are the discrete Fourier transforms of ",
        math(String.raw`Z_j, Y_j`),
        " by ",
        math(String.raw`\tilde\theta_\mu`),
        " (",
        ref("def_theta_tilde"),
        ")",
      ]),
      displayMath(
        String.raw`\check{Z}_\mu := \sum_{j=1}^{M_{\mathrm{col}}} Z_j\,\exp(-i j \tilde\theta_\mu),\qquad
\check{Y}_\mu := \sum_{j=1}^{M_{\mathrm{col}}} Y_j\,\exp(-i j \tilde\theta_\mu),\qquad
\tilde\theta_\mu := \frac{2\pi\left(\mu-\tfrac12\right)}{M_{\mathrm{col}}}`,
      ),
      paragraph([
        "(",
        ref("def_half_integer_checkZ"),
        ", ",
        ref("def_half_integer_checkY"),
        "). These ",
        math(String.raw`\check{Z}, \check{Y}`),
        " satisfy the commutation relations (A)–(D) with ",
        math(String.raw`H_1^{(+)}, H_2`),
        " (",
        ref("commutator_of_H_and_check_Z_Y"),
        "), and the pairs in the anticommutation relations are ",
        math(String.raw`\nu = M_{\mathrm{col}}+1-\mu`),
        " (",
        ref("anticommutator_of_check_Z_Y"),
        "). ",
        "**This outline has already been carried out in the body of the paper in the part on the eigenvalue problem, and may be used as grounds in the proofs below.** ",
        "Its destination is ",
        math(String.raw`c_+(M_{\mathrm{col}}) = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("c_plus_equals_Lambda_half_integer"),
        " and ",
        ref("onsager_exact_solution"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "V^{(+)} の固有値が半整数運動量で与えられることは M=2,3,4 で数値的に確認済み（相対誤差 1e-14 以下、整数運動量では 0.5〜2.4 の相対差で明確に不一致）。また最大固有値が (+) セクターで達成されることも M=2,3,4 で確認した（W の成分がすべて正なので Perron–Frobenius から期待される通り）。これらは sagemath/check/044_claim_max_eigenvalue/ と 045_claim_free_energy/ に記録した。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章へ移した。「013 章から 018 章」を「固有値問題の部」に、「セクター」「半整数運動量」「偶セクターの転送行列」「モード」を、ε の固有空間・θ̃_μ・V^{(+)}・Ž_μ, Y̌_μ で指す言い方に直し、上からの評価の場所を c_between_Lambda_half_and_twice_Lambda_half に付け替えた。数学の中身は変えていない。",
      ],
    },
  },


  {
    id: "closing_008_claim_check_Q_is_hermitian",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 10 },
    title: { tex: String.raw`\check{n}_\mu, \check{Q}_\epsilon \text{ are Hermitian}` },
    labels: ["check_number_operator_is_hermitian"],
    lean: ["Ising2D.Z_conjTranspose", "Ising2D.Y_conjTranspose", "Ising2D.checkZ_conjTranspose", "Ising2D.checkY_conjTranspose", "Ising2D.checkPsiDag_conjTranspose", "Ising2D.CheckFermi.hstar", "Ising2D.star_checkP", "Ising2D.siteProd_conjTranspose", "Ising2D.siteProd_conjTranspose_apply", "Ising2D.siteOp_conjTranspose_of_conjTranspose_eq", "Ising2D.jw_conjTranspose_of_siteOp_conjTranspose_eq", "Ising2D.CheckFermi.nOp_conjTranspose", "Ising2D.CheckFermi.Qproj_conjTranspose", "Ising2D.CheckFermi.defFactor_comm_of_commute_nOp", "Ising2D.CheckFermi.ann_conjTranspose", "Ising2D.CheckFermi.star_dotProduct_Qproj_mulVec", "Ising2D.vecMul_conjTranspose_star"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ". ",
        "Let ",
        math(String.raw`X^*`),
        " be the conjugate transpose in ",
        ref("def_hermitian_positive_definite"),
        ". Then",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad Z_j^* = Z_j, \qquad Y_j^* = Y_j
\qquad (j \in \{1,\dots,M_{\mathrm{col}}\})`),
        ],
        [
          math(String.raw`\text{(2)}\quad \check{Z}_\mu^* = \check{Z}_{M_{\mathrm{col}}+1-\mu},
\qquad \check{Y}_\mu^* = \check{Y}_{M_{\mathrm{col}}+1-\mu}`),
        ],
        [
          math(String.raw`\text{(3)}\quad \left(\check\psi_\mu^\dagger\right)^*
= \check\psi_{M_{\mathrm{col}}+1-\mu}`),
        ],
        [
          math(String.raw`\text{(4)}\quad \check{n}_\mu^* = \check{n}_\mu,
\qquad \check{Q}_\epsilon^* = \check{Q}_\epsilon
\qquad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
        ],
      ]),
      paragraph([
        "hold. In particular, ",
        math(String.raw`\check{Q}_\epsilon`),
        " is a Hermitian idempotent matrix, so for every ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " we have",
      ]),
      displayMath(
        String.raw`x^*\check{Q}_\epsilon x
= x^*\check{Q}_\epsilon^*\check{Q}_\epsilon x
= \left\|\check{Q}_\epsilon x\right\|^2 \geq 0`,
      ),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        "(1) For ",
        math(String.raw`A_1,\dots,A_{M_{\mathrm{col}}} \in \mathrm{Mat}(2,\mathbb{C})`),
        " and ",
        math(String.raw`I = (i_1,\dots,i_{M_{\mathrm{col}}}),\ J = (j_1,\dots,j_{M_{\mathrm{col}}}) \in \mathcal{I}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_kronecker"),
        " we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(A_1\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}}\right)^*\right)_{\nu(I),\,\nu(J)}
&= \overline{\left(A_1\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}}\right)_{\nu(J),\,\nu(I)}}
&&\left(\because\ \blkref{def_hermitian_positive_definite}\right)\\
&= \overline{\prod_{k=1}^{M_{\mathrm{col}}}(A_k)_{j_k i_k}}
&&\left(\because\ \blkref{def_kronecker}\text{ (2)}\right)\\
&= \prod_{k=1}^{M_{\mathrm{col}}}\overline{(A_k)_{j_k i_k}}
&&\left(\because\ \blkref{complex_conjugate_of_product}\text{ applied repeatedly}\right)\\
&= \prod_{k=1}^{M_{\mathrm{col}}}\left(A_k^*\right)_{i_k j_k}
&&\left(\because\ \blkref{def_hermitian_positive_definite}\text{ applied to each factor}\right)\\
&= \left(A_1^*\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}}^*\right)_{\nu(I),\,\nu(J)}
&&\left(\because\ \blkref{def_kronecker}\text{ (2)}\right)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\nu`),
        " is a bijection, ",
        math(String.raw`\left(A_1\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}}\right)^*
= A_1^*\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}}^*`),
        ". Hence for ",
        math(String.raw`a \in \{x,y,z\}`),
        ", ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sigma_k^a\right)^*
&= \left(I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes\sigma^a\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}\right)^*
&&\left(\because\ \blkref{def_site_pauli_matrices}\right)\\
&= I_{\mathrm{Mat}(2,\mathbb{C})}^*\boxtimes\cdots\boxtimes\left(\sigma^a\right)^*\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}^*
&&\left(\because\ \text{the preceding equation}\right)\\
&= I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes\left(\sigma^a\right)^*\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}
&&\left(\because\ \blkref{conjugate_transpose_of_identity_matrix_of_order_two}\text{ applied simultaneously to the factors other than the }k\text{-th, }M_{\mathrm{col}}-1\text{ factors in all}\right)\\
&= I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes\sigma^a\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}
&&\left(\because\ a\text{ determines which of }\blkref{conjugate_transpose_of_pauli_x}\text{, }\blkref{conjugate_transpose_of_pauli_y}\text{, or }\blkref{conjugate_transpose_of_pauli_z}\text{ applies}\right)\\
&= \sigma_k^a
&&\left(\because\ \blkref{def_site_pauli_matrices}\right)
\end{aligned}`,
      ),
      paragraph([
        "From ",
        math(String.raw`(XW)^* = W^*X^*`),
        " of ",
        ref("star_preserves_norm_and_limits"),
        " (1) and the fact that factors at distinct sites commute (",
        ref("distinct_site_pauli_matrices_commute"),
        "), we get",
      ]),
      paragraph([
        "For ",
        math(String.raw`j=1`),
        ", ",
        math(String.raw`Z_1=\sigma_1^z`),
        " (",
        ref("def_jordan_wigner_Z_matrices"),
        "). Also ",
        math(String.raw`A I=A=I A`),
        " for every ",
        math(String.raw`A\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        " (",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        " and ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        "), so the following reordering holds in this case as well.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_j^*
&= \left(\sigma_1^x\cdots\sigma_{j-1}^x\sigma_j^z\right)^*
   \quad (\because \blkref{def_jordan_wigner_Z_matrices}) \\
&= \left(\sigma_j^z\right)^*\left(\sigma_{j-1}^x\right)^*\cdots\left(\sigma_1^x\right)^*
   \quad (\because \blkref{star_preserves_norm_and_limits}\text{ (1): }(XW)^* = W^*X^*\text{ applied repeatedly}) \\
&= \sigma_j^z\,\sigma_{j-1}^x\cdots\sigma_1^x
   \quad (\because \left(\sigma_k^a\right)^* = \sigma_k^a) \\
&= \sigma_1^x\cdots\sigma_{j-1}^x\sigma_j^z
   \quad (\because \blkref{distinct_site_pauli_matrices_commute}\text{ and }\blkref{mat_mult_associative}\text{ applied repeatedly}) \\
&= Z_j
   \quad (\because \blkref{def_jordan_wigner_Z_matrices})
\end{aligned}`,
      ),
      paragraph([
        "The computation for ",
        math(String.raw`Y_j`),
        " is the same, using ",
        math(String.raw`Y_j = \sigma_1^x\cdots\sigma_{j-1}^x\sigma_j^y`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        " (replace ",
        math(String.raw`\sigma_j^z`),
        " by ",
        math(String.raw`\sigma_j^y`),
        ").",
      ]),
      paragraph([
        "(2) First, we compute the complex conjugate of ",
        math(String.raw`i = (0,1)`),
        " (",
        ref("def_imaginary_unit"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\bar i
&= \overline{(0,1)}
&&(\because\ \blkref{def_imaginary_unit})\\
&= (0,-1)
&&(\because\ \blkref{def_complex_conjugate})\\
&= \bigl(0,\ (-1)\cdot 1\bigr)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ x\cdot 1 = x\ (x \to -1)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(0,\ (-1)\cdot 1 + 0\bigr)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ x + 0 = x\ (x \to (-1)\cdot 1)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(0 - 0,\ (-1)\cdot 1 + 0\bigr)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\cdot 0 - 0,\ (-1)\cdot 1 + 0\cdot 0\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ \text{applied at 2 places}\ (x \to -1,\ x \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\cdot 0 - 0\cdot 1,\ (-1)\cdot 1 + 0\cdot 0\bigr)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1,0)(0,1)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= (-1_{\mathbb{C}})(0,1)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ (-1)_{\mathbb{C}} = (-1,0))\\
&= (-1_{\mathbb{C}})\,i
&&(\because\ \blkref{def_imaginary_unit})\\
&= -i
&&(\because\ \blkref{multiply_by_minus_one})
\end{aligned}`),
      paragraph([
        "Next, by ",
        ref("conjugate_index_of_check_Z_Y"),
        " (2), ",
        math(String.raw`\exp(-i(j_{\mathbb R}\tilde\theta_{M_{\mathrm{col}}+1-\mu})_{\mathbb C}) = \exp(i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})`),
        " (below, ",
        math(String.raw`\exp(\pm ij\tilde\theta_\mu)`),
        " is shorthand for ",
        math(String.raw`\exp(\pm i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})`),
        "). ",
        "Since ",
        math(String.raw`\tilde\theta_\mu \in \mathbb{R}`),
        ", setting ",
        math(String.raw`x := j_{\mathbb R}\tilde\theta_\mu \in \mathbb{R}`),
        " (the exponent ",
        math(String.raw`-ix_{\mathbb C}`),
        " means, as in ",
        ref("def_half_integer_checkZ"),
        ", ",
        math(String.raw`(-i)\,x_{\mathbb C}`),
        ") we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{\exp(-ix_{\mathbb C})}
&= \overline{\exp\bigl(-(ix_{\mathbb C})\bigr)}
   \quad (\because \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to x_{\mathbb C})) \\
&= \overline{(\cos x)_{\mathbb C} - i(\sin x)_{\mathbb C}}
   \quad (\because \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ (\theta \to x)) \\
&= \overline{(\cos x)_{\mathbb C}} - \overline{i(\sin x)_{\mathbb C}}
   \quad (\because \blkref{complex_conjugate_of_difference}) \\
&= \overline{(\cos x)_{\mathbb C}} - \bar i\;\overline{(\sin x)_{\mathbb C}}
   \quad (\because \blkref{complex_conjugate_of_product}) \\
&= (\cos x)_{\mathbb C} - \bar i\,(\sin x)_{\mathbb C}
   \quad (\because \blkref{complex_conjugate_of_real_inclusion}\ \text{at 2 places}) \\
&= (\cos x)_{\mathbb C} - (-i)(\sin x)_{\mathbb C}
   \quad (\because \text{the above}\ \bar i = -i) \\
&= (\cos x)_{\mathbb C} + i(\sin x)_{\mathbb C}
   \quad (\because \mathbb{C}\ \text{:}\ a - (-b)c = a + bc\ \text{(}\mathbb{C}\ \text{is a field }\blkref{complex_numbers_form_a_field}\text{)}) \\
&= \exp(ix_{\mathbb C})
   \quad (\because \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula}\ (\theta \to x)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "that is, ",
        math(String.raw`\overline{\exp(-ij\tilde\theta_\mu)} = \exp(ij\tilde\theta_\mu)`),
        ". To apply linearity to the finite sum, let ",
        math(String.raw`A,B\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        ", ",
        math(String.raw`\alpha\in\mathbb C`),
        ", and let ",
        math(String.raw`O\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        " be the zero matrix (",
        ref("def_zero_matrix"),
        "). Then",
      ]),
      displayMath(String.raw`\begin{aligned}
(\alpha A)^*
&=(\alpha A+O)^*
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ \text{from right to left}\bigr)\\
&=(\alpha A+0_{\mathbb C}O)^*
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ \text{from right to left}\bigr)\\
&=\overline\alpha A^*+\overline{0_{\mathbb C}}O^*
&&\bigl(\because\ \blkref{star_preserves_norm_and_limits}\ (1)\bigr)\\
&=\overline\alpha A^*+0_{\mathbb C}O^*
&&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r\to0)\bigr)\\
&=\overline\alpha A^*+O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)\\
&=\overline\alpha A^*
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(A+B)^*
&=(1_{\mathbb C}A+1_{\mathbb C}B)^*
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ \text{from right to left at two places}\bigr)\\
&=\overline{1_{\mathbb C}}A^*+\overline{1_{\mathbb C}}B^*
&&\bigl(\because\ \blkref{star_preserves_norm_and_limits}\ (1)\bigr)\\
&=1_{\mathbb C}A^*+1_{\mathbb C}B^*
&&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r\to1)\ \text{at two places}\bigr)\\
&=A^*+B^*
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ \text{at two places}\bigr)
\end{aligned}`),
      paragraph(["Applying these two equalities repeatedly to the finite sum gives"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_\mu^*
&= \left(\sum_{j=1}^{M_{\mathrm{col}}}\exp(-ij\tilde\theta_\mu)Z_j\right)^*
   \quad (\because \blkref{def_half_integer_checkZ}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}}\overline{\exp(-ij\tilde\theta_\mu)}\;Z_j^*
   \quad (\because \blkref{star_preserves_norm_and_limits}\text{ (1): }(\alpha A + \beta B)^* = \overline{\alpha}A^* + \overline{\beta}B^*\text{ applied repeatedly}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}}\exp(ij\tilde\theta_\mu)\,Z_j
   \quad (\because \text{(1) and } \tilde\theta_\mu \in \mathbb{R}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}}\exp(-ij\tilde\theta_{M_{\mathrm{col}}+1-\mu})\,Z_j
   \quad (\because \blkref{conjugate_index_of_check_Z_Y}\text{ (2)}) \\
&= \check{Z}_{M_{\mathrm{col}}+1-\mu}
   \quad (\because \blkref{def_half_integer_checkZ})
\end{aligned}`,
      ),
      paragraph([
        "The computation for ",
        math(String.raw`\check{Y}_\mu`),
        " is the same, using ",
        ref("def_half_integer_checkY"),
        " (by ",
        ref("def_check_index_set"),
        " (2), ",
        math(String.raw`M_{\mathrm{col}}+1-\mu \in \check{\mathcal{M}}`),
        ", so the right-hand side is defined).",
      ]),
      paragraph([
        "(3) By ",
        ref("def_check_fermi"),
        ", setting ",
        math(String.raw`\nu := M_{\mathrm{col}}+1-\mu`),
        ", ",
        math(String.raw`\beta := \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}`),
        ", ",
        math(String.raw`\alpha_\mu := \dfrac{-\left|\gamma_2(\tilde\theta_\mu)\right|}
{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\mu)}`),
        ", we have",
      ]),
      displayMath(
        String.raw`\check\psi_\mu^\dagger = \alpha_\mu\check{Z}_\mu + \beta\check{Y}_\mu,
\qquad
\check\psi_\nu = -\alpha_\nu\check{Z}_\nu + \beta\check{Y}_\nu`,
      ),
      paragraph([
        "(that the coefficient of ",
        math(String.raw`\check{Z}_\nu`),
        " in ",
        math(String.raw`\check\psi_\nu`),
        " can be written as ",
        math(String.raw`-\alpha_\nu`),
        " is shown in Preparation (e) below). First we show ",
        math(String.raw`\overline{\alpha_\mu} = -\alpha_\nu`),
        ". ",
        "From ",
        math(String.raw`\gamma_2(-\tilde\theta_\mu) = -\overline{\gamma_2(\tilde\theta_\mu)}`),
        " of ",
        ref("relation_of_gamma_2_theta_tilde"),
        " (1) we get ",
        math(String.raw`\left|\gamma_2(-\tilde\theta_\mu)\right|
= \left|\gamma_2(\tilde\theta_\mu)\right|`),
        ", and by ",
        ref("periodicity_of_check_fermi"),
        " (2), ",
        math(String.raw`\gamma_2(\tilde\theta_\nu) = \gamma_2(-\tilde\theta_\mu)`),
        " and ",
        math(String.raw`\gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)`),
        ". Hence we can write ",
        math(String.raw`r := \left|\gamma_2(\tilde\theta_\mu)\right|
= \left|\gamma_2(\tilde\theta_\nu)\right| \in \mathbb{R}_{>0}`),
        " (the equality follows from ",
        ref("check_r_conjugate_index"),
        ", and positivity from ",
        ref("gamma_2_theta_tilde_nonzero"),
        "). Further, set ",
        math(String.raw`s := (\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        ", ",
        math(String.raw`u := 2_{\mathbb{C}}\,s`),
        ", ",
        math(String.raw`b_\mu := \gamma_2(-\tilde\theta_\mu)`),
        ", ",
        math(String.raw`b_\nu := \gamma_2(-\tilde\theta_\nu)`),
        ", ",
        math(String.raw`d_\mu := u\,b_\mu`),
        ", ",
        math(String.raw`d_\nu := u\,b_\nu`),
        " (all are elements of ",
        math(String.raw`\mathbb{C}`),
        "; ",
        math(String.raw`x_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). ",
        "By the reading in the paragraph “this definition makes sense” of ",
        ref("def_check_fermi"),
        ", the fractions in ",
        math(String.raw`\alpha_\mu`),
        " and ",
        math(String.raw`\alpha_\nu`),
        " are quotients in the sense of ",
        ref("def_complex_quotient"),
        ", and ",
        math(String.raw`\alpha_\mu = \dfrac{-(r_{\mathbb{C}})}{d_\mu}`),
        ", ",
        math(String.raw`\alpha_\nu = \dfrac{-(r_{\mathbb{C}})}{d_\nu}`),
        " (the numerator is ",
        math(String.raw`-(r_{\mathbb{C}})`),
        " of ",
        ref("multiply_by_minus_one"),
        ", and by ",
        math(String.raw`\left|\gamma_2(\tilde\theta_\nu)\right| = r`),
        " seen above, it is the same element for ",
        math(String.raw`\mu`),
        " and ",
        math(String.raw`\nu`),
        "). By the same reading, the fraction in ",
        math(String.raw`\beta`),
        " is also a quotient in the sense of ",
        ref("def_complex_quotient"),
        ", and ",
        math(String.raw`\beta = \dfrac{1_{\mathbb{C}}}{u} \in \mathbb{C}`),
        " (the numerator ",
        math(String.raw`1`),
        " of the coefficient of ",
        math(String.raw`\check{Y}_\mu`),
        " in ",
        ref("def_check_fermi"),
        " is ",
        math(String.raw`1_{\mathbb{C}}`),
        ", the denominator is ",
        math(String.raw`u`),
        ", and they are the same elements for ",
        math(String.raw`\mu`),
        " and ",
        math(String.raw`\nu`),
        "). Applying ",
        ref("def_check_P_mu"),
        " to ",
        math(String.raw`\mu`),
        " and to ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        " (seen in (2)), the denominators ",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        ", ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(-\tilde\theta_\mu)`),
        ", ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(-\tilde\theta_\nu)`),
        ", which that definition shows to belong to ",
        math(String.raw`\mathbb{C}^{\times}`),
        ", are ",
        math(String.raw`u,\ d_\mu,\ d_\nu`),
        " respectively, so ",
        math(String.raw`u,\ d_\mu,\ d_\nu \in \mathbb{C}^{\times}`),
        " (",
        ref("multiplicative_group_of_cc"),
        ").",
      ]),
      paragraph([
        "Preparation (a) (",
        math(String.raw`\overline{-(r_{\mathbb{C}})} = -(r_{\mathbb{C}})`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{-(r_{\mathbb{C}})}
&= \overline{(-1_{\mathbb{C}})\,r_{\mathbb{C}}}
   &&(\because\ \blkref{multiply_by_minus_one})\\
&= \overline{-1_{\mathbb{C}}}\;\overline{r_{\mathbb{C}}}
   &&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to -1_{\mathbb{C}},\ w \to r_{\mathbb{C}})\bigr)\\
&= (-1_{\mathbb{C}})\,\overline{r_{\mathbb{C}}}
   &&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to -1\text{; }-1_{\mathbb{C}}\ \text{is the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{:}\ r_{\mathbb{C}}\ \text{with}\ r = -1)\bigr)\\
&= (-1_{\mathbb{C}})\,r_{\mathbb{C}}
   &&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to r)\bigr)\\
&= -(r_{\mathbb{C}})
   &&(\because\ \blkref{multiply_by_minus_one}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Preparation (b) (",
        math(String.raw`\overline{u} = u`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{u}
&= \overline{2_{\mathbb{C}}\,s}
   &&(\because\ u\ \text{: definition})\\
&= \overline{2_{\mathbb{C}}}\;\overline{s}
   &&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to 2_{\mathbb{C}},\ w \to s)\bigr)\\
&= 2_{\mathbb{C}}\,\overline{s}
   &&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to 2)\bigr)\\
&= 2_{\mathbb{C}}\,s
   &&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to \sqrt{M_{\mathrm{col}}})\bigr)\\
&= u
   &&(\because\ u\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Preparation (c) (",
        math(String.raw`\overline{d_\mu} = (-1_{\mathbb{C}})\,d_\nu`),
        "). First we compute ",
        math(String.raw`\overline{b_\mu}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{b_\mu}
&= \overline{\gamma_2(-\tilde\theta_\mu)}
   &&(\because\ b_\mu\ \text{: definition})\\
&= \overline{\gamma_2(\tilde\theta_\nu)}
   &&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ \text{(2):}\ \gamma_2(\tilde\theta_\nu) = \gamma_2(-\tilde\theta_\mu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 1_{\mathbb{C}}\,\overline{\gamma_2(\tilde\theta_\nu)}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from the right-hand side to the left-hand side})\\
&= \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\,\overline{\gamma_2(\tilde\theta_\nu)}
   &&(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\ \text{from the right-hand side to the left-hand side})\\
&= (-1_{\mathbb{C}})\Bigl((-1_{\mathbb{C}})\,\overline{\gamma_2(\tilde\theta_\nu)}\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= (-1_{\mathbb{C}})\Bigl(-\overline{\gamma_2(\tilde\theta_\nu)}\Bigr)
   &&(\because\ \blkref{multiply_by_minus_one}\ \text{from the right-hand side to the left-hand side})\\
&= (-1_{\mathbb{C}})\,\gamma_2(-\tilde\theta_\nu)
   &&\bigl(\because\ \blkref{relation_of_gamma_2_theta_tilde}\ \text{(1)}\ (\mu \to \nu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1_{\mathbb{C}})\,\gamma_2(\tilde\theta_\mu)
   &&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ \text{(2):}\ \gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)\bigr)
\end{aligned}`,
      ),
      paragraph(["Using this,"]),
      displayMath(
        String.raw`\begin{aligned}
\overline{d_\mu}
&= \overline{u\,b_\mu}
   &&(\because\ d_\mu\ \text{: definition})\\
&= \overline{u}\;\overline{b_\mu}
   &&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to u,\ w \to b_\mu)\bigr)\\
&= u\,\overline{b_\mu}
   &&(\because\ \text{Preparation (b)})\\
&= u\bigl((-1_{\mathbb{C}})\,\gamma_2(\tilde\theta_\mu)\bigr)
   &&(\because\ \text{the chain for}\ \overline{b_\mu}\ \text{above})\\
&= \bigl(u\,(-1_{\mathbb{C}})\bigr)\,\gamma_2(\tilde\theta_\mu)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from the right-hand side to the left-hand side})\\
&= \bigl((-1_{\mathbb{C}})\,u\bigr)\,\gamma_2(\tilde\theta_\mu)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= (-1_{\mathbb{C}})\bigl(u\,\gamma_2(\tilde\theta_\mu)\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= (-1_{\mathbb{C}})\bigl(u\,\gamma_2(-\tilde\theta_\nu)\bigr)
   &&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ \text{(2):}\ \gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1_{\mathbb{C}})\,(u\,b_\nu)
   &&(\because\ b_\nu\ \text{: definition, from the right-hand side to the left-hand side})\\
&= (-1_{\mathbb{C}})\,d_\nu
   &&(\because\ d_\nu\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Preparation (d) (",
        math(String.raw`\bigl((-1_{\mathbb{C}})\,d_\nu\bigr)^{-1} = (-1_{\mathbb{C}})\,d_\nu^{-1}`),
        "). ",
        "Since ",
        math(String.raw`-1_{\mathbb{C}} = (-1,0) \neq (0,0)`),
        " (",
        ref("inclusion_rr_to_cc"),
        "; the first component is not ",
        math(String.raw`0`),
        "), we have ",
        math(String.raw`-1_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        ", and by the group product of ",
        ref("multiplicative_group_of_cc"),
        ", ",
        math(String.raw`t := (-1_{\mathbb{C}})\,d_\nu \in \mathbb{C}^{\times}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
t\,\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)
&= \bigl((-1_{\mathbb{C}})\,d_\nu\bigr)\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)
   &&(\because\ t\ \text{: definition})\\
&= (-1_{\mathbb{C}})\Bigl(d_\nu\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= (-1_{\mathbb{C}})\Bigl(\bigl(d_\nu\,(-1_{\mathbb{C}})\bigr)\,d_\nu^{-1}\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from the right-hand side to the left-hand side})\\
&= (-1_{\mathbb{C}})\Bigl(\bigl((-1_{\mathbb{C}})\,d_\nu\bigr)\,d_\nu^{-1}\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= (-1_{\mathbb{C}})\Bigl((-1_{\mathbb{C}})\bigl(d_\nu\,d_\nu^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(d_\nu\,d_\nu^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from the right-hand side to the left-hand side})\\
&= 1_{\mathbb{C}}\,\bigl(d_\nu\,d_\nu^{-1}\bigr)
   &&(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc})\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (d_\nu \in \mathbb{C}^{\times})\bigr)\\
&= 1_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`,
      ),
      paragraph(["Using this,"]),
      displayMath(
        String.raw`\begin{aligned}
t^{-1}
&= t^{-1}\,1_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from the right-hand side to the left-hand side})\\
&= t^{-1}\Bigl(t\,\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)\Bigr)
   &&(\because\ \text{the chain above, from the right-hand side to the left-hand side})\\
&= \bigl(t^{-1}\,t\bigr)\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from the right-hand side to the left-hand side})\\
&= 1_{\mathbb{C}}\,\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (t \in \mathbb{C}^{\times})\bigr)\\
&= (-1_{\mathbb{C}})\,d_\nu^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`,
      ),
      paragraph(["From the above,"]),
      displayMath(
        String.raw`\begin{aligned}
\overline{\alpha_\mu}
&= \overline{\left(\frac{-(r_{\mathbb{C}})}{d_\mu}\right)}
   &&(\because\ \text{from the preamble,}\ \alpha_\mu = (-(r_{\mathbb{C}}))/d_\mu)\\
&= \overline{(-(r_{\mathbb{C}}))\,d_\mu^{-1}}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to -(r_{\mathbb{C}}),\ w \to d_\mu)\bigr)\\
&= \overline{-(r_{\mathbb{C}})}\;\overline{d_\mu^{-1}}
   &&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to -(r_{\mathbb{C}}),\ w \to d_\mu^{-1})\bigr)\\
&= (-(r_{\mathbb{C}}))\,\overline{d_\mu^{-1}}
   &&(\because\ \text{Preparation (a)})\\
&= (-(r_{\mathbb{C}}))\bigl(\overline{d_\mu}\bigr)^{-1}
   &&\bigl(\because\ \blkref{complex_conjugate_of_inverse}\ (w \to d_\mu)\bigr)\\
&= (-(r_{\mathbb{C}}))\bigl((-1_{\mathbb{C}})\,d_\nu\bigr)^{-1}
   &&(\because\ \text{Preparation (c)})\\
&= (-(r_{\mathbb{C}}))\bigl((-1_{\mathbb{C}})\,d_\nu^{-1}\bigr)
   &&(\because\ \text{Preparation (d)})\\
&= \bigl((-(r_{\mathbb{C}}))(-1_{\mathbb{C}})\bigr)\,d_\nu^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from the right-hand side to the left-hand side})\\
&= \bigl((-1_{\mathbb{C}})(-(r_{\mathbb{C}}))\bigr)\,d_\nu^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= (-1_{\mathbb{C}})\bigl((-(r_{\mathbb{C}}))\,d_\nu^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= (-1_{\mathbb{C}})\,\frac{-(r_{\mathbb{C}})}{d_\nu}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to -(r_{\mathbb{C}}),\ w \to d_\nu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1_{\mathbb{C}})\,\alpha_\nu
   &&(\because\ \text{from the preamble,}\ \alpha_\nu = (-(r_{\mathbb{C}}))/d_\nu\ \text{from the right-hand side to the left-hand side})\\
&= -\alpha_\nu
   &&(\because\ \blkref{multiply_by_minus_one}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["holds."]),
      paragraph([
        "Preparation (e) (",
        math(String.raw`\dfrac{r_{\mathbb{C}}}{d_\nu} = -\alpha_\nu`),
        "; the left-hand side is the coefficient of ",
        math(String.raw`\check{Z}_\nu`),
        " in ",
        math(String.raw`\check\psi_\nu`),
        " of ",
        ref("def_check_fermi"),
        ", and by its reading it is a quotient in the sense of ",
        ref("def_complex_quotient"),
        ". By ",
        math(String.raw`\left|\gamma_2(\tilde\theta_\nu)\right| = r`),
        " seen above, the numerator is ",
        math(String.raw`r_{\mathbb{C}}`),
        ", and the denominator is ",
        math(String.raw`d_\nu`),
        ". This equality is used in the sixth line of the chain for ",
        math(String.raw`\left(\check\psi_\mu^\dagger\right)^*`),
        " below).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{r_{\mathbb{C}}}{d_\nu}
&= r_{\mathbb{C}}\,d_\nu^{-1}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to r_{\mathbb{C}},\ w \to d_\nu)\bigr)\\
&= \bigl(-(-(r_{\mathbb{C}}))\bigr)\,d_\nu^{-1}
   &&\bigl(\because\ \blkref{double_negation_in_cc}\ (z \to r_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= -\bigl((-(r_{\mathbb{C}}))\,d_\nu^{-1}\bigr)
   &&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to -(r_{\mathbb{C}}),\ w \to d_\nu^{-1})\bigr)\\
&= -\frac{-(r_{\mathbb{C}})}{d_\nu}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to -(r_{\mathbb{C}}),\ w \to d_\nu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= -\alpha_\nu
   &&(\because\ \text{from the preamble,}\ \alpha_\nu = (-(r_{\mathbb{C}}))/d_\nu\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Preparation (f) (",
        math(String.raw`\overline{\beta} = \beta`),
        "; used in the fourth line of the chain for ",
        math(String.raw`\left(\check\psi_\mu^\dagger\right)^*`),
        " below).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{\beta}
&= \overline{\left(\frac{1_{\mathbb{C}}}{u}\right)}
   &&(\because\ \text{from the preamble,}\ \beta = 1_{\mathbb{C}}/u)\\
&= \overline{1_{\mathbb{C}}\,u^{-1}}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 1_{\mathbb{C}},\ w \to u)\bigr)\\
&= \overline{1_{\mathbb{C}}}\;\overline{u^{-1}}
   &&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to 1_{\mathbb{C}},\ w \to u^{-1})\bigr)\\
&= 1_{\mathbb{C}}\,\overline{u^{-1}}
   &&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to 1)\bigr)\\
&= 1_{\mathbb{C}}\,\bigl(\overline{u}\bigr)^{-1}
   &&\bigl(\because\ \blkref{complex_conjugate_of_inverse}\ (w \to u)\bigr)\\
&= 1_{\mathbb{C}}\,u^{-1}
   &&(\because\ \text{Preparation (b)})\\
&= \frac{1_{\mathbb{C}}}{u}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 1_{\mathbb{C}},\ w \to u)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \beta
   &&(\because\ \text{from the preamble,}\ \beta = 1_{\mathbb{C}}/u\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["Using these,"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\check\psi_\mu^\dagger\right)^*
&= \left(\alpha_\mu\check{Z}_\mu + \beta\check{Y}_\mu\right)^*
   \quad (\because \blkref{def_check_fermi}) \\
&= \overline{\alpha_\mu}\,\check{Z}_\mu^* + \overline{\beta}\,\check{Y}_\mu^*
   \quad (\because \blkref{star_preserves_norm_and_limits}\text{ (1): }(\alpha A + \beta B)^* = \overline{\alpha}A^* + \overline{\beta}B^*) \\
&= \overline{\alpha_\mu}\,\check{Z}_\nu + \overline{\beta}\,\check{Y}_\nu
   \quad (\because \text{(2): } \check{Z}_\mu^* = \check{Z}_\nu \text{ and } \check{Y}_\mu^* = \check{Y}_\nu) \\
&= \overline{\alpha_\mu}\,\check{Z}_\nu + \beta\,\check{Y}_\nu
   \quad (\because \text{Preparation (f)}) \\
&= -\alpha_\nu\check{Z}_\nu + \beta\check{Y}_\nu
   \quad \left(\because \overline{\alpha_\mu} = -\alpha_\nu\right) \\
&= \frac{r_{\mathbb{C}}}{d_\nu}\,\check{Z}_\nu + \beta\check{Y}_\nu
   \quad (\because \text{Preparation (e), from the right-hand side to the left-hand side}) \\
&= \check\psi_\nu
   \quad (\because \blkref{def_check_fermi}\ (\mu \to \nu))
\end{aligned}`,
      ),
      paragraph([
        "(4) Taking the conjugate transpose of both sides of (3) and using ",
        math(String.raw`(X^*)^* = X`),
        ", we get ",
        math(String.raw`\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\right)^* = \check\psi_\mu^\dagger`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\mu^*
&= \left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)^*
&&\left(\because\ \blkref{def_check_number_operator}\right)\\
&= \left(\check\psi_{M_{\mathrm{col}}+1-\mu}\right)^*\left(\check\psi_\mu^\dagger\right)^*
&&\left(\because\ \blkref{star_preserves_norm_and_limits}\text{ (1): }(XW)^*=W^*X^*\right)\\
&= \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}
&&\left(\because\ \text{(3) and its conjugate transpose}\right)\\
&= \check{n}_\mu
&&\left(\because\ \blkref{def_check_number_operator}\right)
\end{aligned}`,
      ),
      paragraph([
        "Next, compute the conjugate transpose of ",
        math(String.raw`R_\mu^{(0)} = I - \check n_\mu`),
        ". Here ",
        "the matrix dimension ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is at least one by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", so the positive definiteness of the identity matrix applies below. Also, ",
        math(String.raw`\overline{1_{\mathbb C}}=1_{\mathbb C}`),
        " follows from ",
        ref("complex_conjugate_of_real_inclusion"),
        " with real ",
        math(String.raw`1_{\mathbb R}`),
        ", and ",
        math(String.raw`\overline{-1_{\mathbb C}}=-1_{\mathbb C}`),
        " follows from Preparation (a) with ",
        math(String.raw`r\to1_{\mathbb R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(I-\check n_\mu)^*
&= (I+(-\check n_\mu))^*
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)\\
&= (1_{\mathbb C}I+(-\check n_\mu))^*
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\text{ from right to left}\bigr)\\
&= (1_{\mathbb C}I+(-1_{\mathbb C})\check n_\mu)^*
&&\bigl(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\bigr)\\
&= \overline{1_{\mathbb C}}I^*+\overline{-1_{\mathbb C}}\check n_\mu^*
&&\bigl(\because\ \blkref{star_preserves_norm_and_limits}\text{ (1), linearity}\bigr)\\
&= 1_{\mathbb C}I^*+\overline{-1_{\mathbb C}}\check n_\mu^*
&&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r\to1_{\mathbb R})\bigr)\\
&= 1_{\mathbb C}I^*+(-1_{\mathbb C})\check n_\mu^*
&&\bigl(\because\ \text{Preparation (a)}\ (r\to1_{\mathbb R})\bigr)\\
&= I^*+(-1_{\mathbb C})\check n_\mu^*
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= I^*+(-\check n_\mu^*)
&&\bigl(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\text{ from right to left}\bigr)\\
&= I^*-\check n_\mu^*
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\text{ from right to left}\bigr)\\
&= I-\check n_\mu^*
&&\bigl(\because\ \blkref{identity_matrix_is_positive_definite}\text{ gives the identity's Hermitian property }I^*=I\bigr)\\
&= I-\check n_\mu
&&\bigl(\because\ \text{established above}\ \check n_\mu^*=\check n_\mu\bigr)
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`\check{Q}_\epsilon = \prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}`),
        " of ",
        ref("def_check_Q_epsilon"),
        " (",
        math(String.raw`R_\mu^{(1)} = \check{n}_\mu`),
        ", ",
        math(String.raw`R_\mu^{(0)} = I - \check{n}_\mu`),
        "), each factor is Hermitian (",
        math(String.raw`I^* = I`),
        "), and by ",
        ref("check_number_operators_commute"),
        " (2) the factors commute with one another, so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon^*
&= \left(R_1^{(\epsilon_1)}\cdots R_{M_{\mathrm{col}}}^{(\epsilon_{M_{\mathrm{col}}})}\right)^*
&&\left(\because\ \blkref{def_check_Q_epsilon}\right)\\
&= \left(R_{M_{\mathrm{col}}}^{(\epsilon_{M_{\mathrm{col}}})}\right)^*\cdots\left(R_1^{(\epsilon_1)}\right)^*
&&\left(\because\ \blkref{star_preserves_norm_and_limits}\text{ (1): }(XW)^*=W^*X^*\text{ applied repeatedly}\right)\\
&= R_{M_{\mathrm{col}}}^{(\epsilon_{M_{\mathrm{col}}})}\cdots R_1^{(\epsilon_1)}
&&\left(\because\ \check n_\mu^*=\check n_\mu\text{ and the preceding }(I-\check n_\mu)^*=I-\check n_\mu\text{ for each factor}\right)\\
&= R_1^{(\epsilon_1)}\cdots R_{M_{\mathrm{col}}}^{(\epsilon_{M_{\mathrm{col}}})}
&&\left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\text{ applied repeatedly; pairwise commutativity follows from }\blkref{check_number_operators_commute}\text{ (2) and, by }\blkref{commuting_with_difference}\text{, }(I-\check n_\mu)\check n_\nu=\check n_\nu(I-\check n_\mu)\text{, etc.}\right)\\
&= \check{Q}_\epsilon
&&\left(\because\ \blkref{def_check_Q_epsilon}\right)
\end{aligned}`,
      ),
      paragraph([
        "We combine this with ",
        math(String.raw`\check{Q}_\epsilon^2 = \check{Q}_\epsilon`),
        " of ",
        ref("check_joint_eigenspace_decomposition"),
        " (1). ",
        "For ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        ", set ",
        math(String.raw`w := \check{Q}_\epsilon x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " and write its ",
        math(String.raw`k`),
        "-th entry as ",
        math(String.raw`w_k \in \mathbb{C}`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^*\check{Q}_\epsilon x
&=x^*\check{Q}_\epsilon^2 x
&&\left(\because\ \blkref{check_joint_eigenspace_decomposition}\text{ (1): }\check{Q}_\epsilon=\check{Q}_\epsilon^2\right)\\
&=x^*\left(\check{Q}_\epsilon^*\check{Q}_\epsilon\right) x
&&\left(\because\ \check{Q}_\epsilon^*=\check{Q}_\epsilon\right)\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\sum_{l=1}^{2^{M_{\mathrm{col}}}}\overline{x_k}\left(\check{Q}_\epsilon^*\check{Q}_\epsilon\right)_{kl}x_l
&&\left(\because\ \blkref{def_conjugate_bilinear_value}\right)\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\sum_{l=1}^{2^{M_{\mathrm{col}}}}\overline{x_k}\left(\sum_{m=1}^{2^{M_{\mathrm{col}}}}\overline{\left(\check{Q}_\epsilon\right)_{mk}}\left(\check{Q}_\epsilon\right)_{ml}\right)x_l
&&\left(\because\ \blkref{mat_mult}\text{ and }\blkref{def_hermitian_positive_definite}\right)\\
&=\sum_{m=1}^{2^{M_{\mathrm{col}}}}\left(\sum_{k=1}^{2^{M_{\mathrm{col}}}}\overline{\left(\check{Q}_\epsilon\right)_{mk}}\,\overline{x_k}\right)\left(\sum_{l=1}^{2^{M_{\mathrm{col}}}}\left(\check{Q}_\epsilon\right)_{ml}x_l\right)
&&\left(\because\ \text{distributivity and rearranging finite sums (}\blkref{complex_numbers_form_a_field}\text{, }\blkref{finite_sum_of_complex_numbers_times_complex_number}\text{)}\right)\\
&=\sum_{m=1}^{2^{M_{\mathrm{col}}}}\left(\sum_{k=1}^{2^{M_{\mathrm{col}}}}\overline{\left(\check{Q}_\epsilon\right)_{mk}x_k}\right)\left(\sum_{l=1}^{2^{M_{\mathrm{col}}}}\left(\check{Q}_\epsilon\right)_{ml}x_l\right)
&&\left(\because\ \blkref{complex_conjugate_of_product}\text{ applied to each term}\right)\\
&=\sum_{m=1}^{2^{M_{\mathrm{col}}}}\overline{\left(\sum_{k=1}^{2^{M_{\mathrm{col}}}}\left(\check{Q}_\epsilon\right)_{mk}x_k\right)}\left(\sum_{l=1}^{2^{M_{\mathrm{col}}}}\left(\check{Q}_\epsilon\right)_{ml}x_l\right)
&&\left(\because\ \blkref{complex_conjugate_of_sum}\right)\\
&=\sum_{m=1}^{2^{M_{\mathrm{col}}}}\overline{w_m}\,w_m
&&\left(\because\ \blkref{mat_mult}\text{: product of a matrix and a column vector, and }w\text{: definition}\right)\\
&=\sum_{m=1}^{2^{M_{\mathrm{col}}}}\left(|w_m|^2\right)_{\mathbb{C}}
&&\left(\because\ \blkref{complex_conjugate_times_self}\text{ applied to each term}\right)\\
&=\left(\sum_{m=1}^{2^{M_{\mathrm{col}}}}|w_m|^2\right)_{\mathbb{C}}
&&\left(\because\ \blkref{real_inclusion_preserves_finite_sum}\right)\\
&=\left(\left(\sqrt{\sum_{m=1}^{2^{M_{\mathrm{col}}}}|w_m|^2}^{\,(\mathbb{R}_{\ge0})}\right)^2\right)_{\mathbb{C}}
&&\left(\because\ \blkref{definition_of_sqrt_r_positive}\right)\\
&=\left(\left\|\check{Q}_\epsilon x\right\|^2\right)_{\mathbb{C}}
&&\left(\because\ \blkref{def_matrix_norm}\text{ and }w=\check{Q}_\epsilon x\right)
\end{aligned}`,
      ),
      paragraph([
        "We have ",
        math(String.raw`\left\|\check{Q}_\epsilon x\right\|^2 \in \mathbb{R}_{\geq 0}`),
        " (the norm of ",
        ref("def_matrix_norm"),
        " is an element of ",
        math(String.raw`\mathbb{R}_{\geq 0}`),
        ", and the square of a real number is nonnegative). The right-hand side of ",
        math(String.raw`x^*\check{Q}_\epsilon x = \left\|\check{Q}_\epsilon x\right\|^2 \geq 0`),
        " in the claim is the value of this real number put into ",
        math(String.raw`\mathbb{C}`),
        " by ",
        ref("inclusion_rr_to_cc"),
        ", together with the inequality for that real number.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "c_+(M) ≤ Λ̌_max を示すのに必要なのは「Q̌_ε がエルミートな冪等行列であること」だけである。これがあれば x^*V^{(+)}x = Σ_ε Λ̌_ε ‖Q̌_ε x‖² と書けて、スペクトル定理（実対称行列の対角化可能性）を持ち出さずに Rayleigh 商の上限が押さえられる。011 章が「固有値の存在を使わない」方針を取っているのと整合する。",
        "数値検証: sagemath/check/053_claim_even_sector_closing/check_04（(ψ̌_μ^†)^* = ψ̌_{M+1−μ}、ň_μ, Q̌_ε のエルミート性、残差 ≤ 1.2e-14）。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章へ移した（c_plus_equals_Lambda_half_integer の証明が (4) を引く）。",
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: (3) の conj(α_μ) = −α_ν の鎖を開いた。もとの 6 行は、商を逆元の積と黙って読む行と「\\overline{z^{-1}} = (\\bar z)^{-1}」「r, 2√M_col ∈ ℝ」を根拠にする行、根拠の無い符号の行を含んでいた。diagonalization_check_P_D の前置きの s・u・d を μ と ν について置き（d_μ := u b_μ、d_ν := u b_ν）、def_check_fermi の読みで α_μ = (−r_C)/d_μ、α_ν = (−r_C)/d_ν とし、準備 (a) conj(−r_C) = −r_C、(b) conj(u) = u、(c) conj(d_μ) = (−1_C) d_ν（relation_of_gamma_2_theta_tilde (1) を ν で、periodicity_of_check_fermi (3)、minus_one_times_minus_one_is_one_in_cc）、(d) ((−1_C) d_ν)^{-1} = (−1_C) d_ν^{-1} と 13 行の主鎖にした。逆元の共役は新しく足した主張 complex_conjugate_of_inverse を引く。「3 段目で使った…」の段落（conj(conj z) = z を名前だけで使っていた）は不要になったので消した。主張と (ψ̌_μ^†)^* の鎖は不変。",
        "2026-12-13: u, d_μ, d_ν ∈ ℂ^× の根拠を、diagonalization_check_P_D の証明の Step 1（ほかの証明の中の事実は根拠にならない）から、分母が ℂ^× に属することを定義の本文で示している def_check_P_mu（μ と ν に当てる）に替えた。主張は変えていない。",
        "2026-11-12（Lean の通しの証明のゴールラインの確認）: (3) の (ψ̌_μ^†)^* の鎖の最後の行「−α_νŽ_ν + βY̌_ν = ψ̌_ν」は def_check_fermi だけを根拠にしていたが、def_check_fermi の ψ̌_ν の Ž_ν の係数は r_ℂ/d_ν で、−α_ν との一致が書かれていなかった。準備 (e)（r_ℂ/d_ν = −α_ν。def_complex_quotient・double_negation_in_cc・negation_times_complex_is_negation_of_product_in_cc・def_complex_quotient・α_ν の読みの 5 行）を conj(α_μ) = −α_ν の主鎖の後・(ψ̌_μ^†)^* の鎖の前に足し（分子が r_ℂ・分母が d_ν である理由を添えた）、鎖の最後を「準備 (e) を右辺から左辺へ」と「def_check_fermi (μ → ν)」の 2 行に割った。主張は不変。",
        "2026-11-12（Lean の通しの証明のゴールラインの確認）: (3) の (ψ̌_μ^†)^* の鎖の 3 行目「(∵ (2) と β ∈ ℝ)」は、(2) の Ž_μ^* = Ž_ν・Y̌_μ^* = Y̌_ν の適用と \\overline{β} = β を 1 行に束ね、後者に出典が無かった。(2) の行と complex_conjugate_of_real_inclusion（r → β）の行に割った（鎖は 6 → 7 行。準備 (e) を使う行は 6 行目になった）。計算と主張は不変。",
        "2026-11-12（Lean の通しの証明のゴールラインの確認）: (3) の前置きの β := 1/(2√M_col) ∈ ℝ_{>0} と、def_check_fermi の Y̌ の係数（def_complex_quotient の商 1_ℂ/u）の一致が書かれておらず、(ψ̌_μ^†)^* の鎖の 4 行目は β を実数として complex_conjugate_of_real_inclusion（r → β）で動かさなかった。β の所属を外し、α_μ・α_ν と同じ読みで β = 1_ℂ/u と書き、準備 (f)（\\overline{β} = β。def_complex_quotient・complex_conjugate_of_product・complex_conjugate_of_real_inclusion（r → 1）・complex_conjugate_of_inverse（w → u）・準備 (b) の 8 行）を足して、4 行目の根拠を準備 (f) にした。計算と主張は不変。",
        "2026-11-05: 全証明の SageMath 検算（sagemath/check/check_number_operator_is_hermitian/）を付けたときに根拠を直した（計算と主張は不変）。Pauli 行列の成分の出典を pauli_matrix_products に、(A_1⊠⋯⊠A_M)^* = A_1^*⊠⋯⊠A_M^* の出典を kronecker_product_rule (2)（I⊠⋯⊠I = I の主張）から def_kronecker (2) の成分の鎖に、(σ_k^a)^* = σ_k^a を def_site_pauli_matrices の鎖に、相異なるサイトの因子の可換性を kronecker_product_rule (1) から distinct_site_pauli_matrices_commute に、Z_j・Y_j の定義を def_transfer_matrix_symbols から def_jordan_wigner_Z_matrices・def_jordan_wigner_Y_matrices に、Ž_μ・Y̌_μ の定義を def_half_integer_modes（θ̃ の共役添字恒等式のラベル）から def_half_integer_checkZ・def_half_integer_checkY に、ň_μ の定義を def_check_fermi から def_check_number_operator に直した。(XW)^* = W^*X^* と転置共役の線型性を star_preserves_norm_and_limits (1) で、結びの鎖を、数ベクトルの共役転置（本文に定義が無い）を経ない成分の鎖に書き直した（def_conjugate_bilinear_value・mat_mult・complex_conjugate_of_product・complex_conjugate_of_sum・complex_conjugate_times_self・real_inclusion_preserves_finite_sum・definition_of_sqrt_r_positive・def_matrix_norm）。Q̌_ε の鎖の (I−ň_μ)^* と因子の可換性の根拠を足した。名前だけの根拠（\\text{…}）を \\blkref に直した。",
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: (1) の証明で Pauli 行列と 2 次の単位行列の共役転置を文で述べていた箇所（「Pauli 行列の成分より」「σ^y は転置で (1,2) 成分 -i と (2,1) 成分 i が入れ替わり、複素共役でさらに符号が戻る」「δ_{kl} は実数で δ_{lk} = δ_{kl}」）を外し、(σ_k^a)^* の鎖の 3 行目（σ^a と I の共役転置を 1 行で当てていた）を、成分の鎖で示す主張 conjugate_transpose_of_identity_matrix_of_order_two（I の因子へ同時に）の行と conjugate_transpose_of_pauli_x・conjugate_transpose_of_pauli_y・conjugate_transpose_of_pauli_z（009_eigenvalues_of_V.ts）の行に割った（4 → 5 等号）。計算と主張は不変。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: (2) の conj(exp(−ijθ̃_μ)) = exp(ijθ̃_μ) を euler_formula_cos_sin の一言で済ませていたので、exp_of_negative_i_real_as_cos_minus_i_sin・共役の性質・real_cos_sin_and_pi_used_without_proof の Euler の公式による鎖にした。",
        "2026-12-13: (2) の鎖が exp((−i)x_ℂ) に exp_of_negative_i_real_as_cos_minus_i_sin（指数は −(ix_ℂ)）を直接当てていたので、先頭に negative_i_times_complex_is_negation_of_i_times（z → x_ℂ）で −(ix_ℂ) に書き直す行を足し、指数の読みを def_half_integer_checkZ と同じく (−i)x_ℂ と書いた。complex_conjugate_of_difference と complex_conjugate_of_product を一行で引いていた行を二行に分けた。",
        "2026-12-13: (2) の鎖の ī = −i の行が def_complex_conjugate・def_imaginary_unit・definition_of_cc・multiply_by_minus_one を一行で引いていたので、(2) の冒頭に relation_of_gamma_2_theta_tilde と同じ 1 行 1 根拠の ī = −i の鎖を置き、その行は「上の ī = −i」を引く形にした。",
      ],
    },
  },

  {
    id: "closing_009_theorem_c_plus_equals_Lambda_half",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 11 },
    title: { tex: String.raw`c_+(M_{\mathrm{col}}) = \Lambda^{(1/2)}_{M_{\mathrm{col}}}` },
    labels: ["c_plus_equals_Lambda_half_integer"],
    lean: ["Ising2D.c_plus_eq_LambdaM_half_physical", "Ising2D.ofReal_quad_physicalSymTransferR", "Ising2D.epsProjPlus_mulVec_of_even", "Ising2D.W_mulVec_eq_VPlus_mulVec_of_even", "Ising2D.physicalSymTransferC_mulVec_eq_VPlus_mulVec", "Ising2D.quad_physicalSymTransferR_le_lamMax", "Ising2D.exists_even_unit_real_max_eigenvector", "Ising2D.mulVec_star_of_real_entries", "Ising2D.star_ofReal_smul", "Ising2D.cvec_smul", "Ising2D.exists_cvec_eq_of_star_eq_self"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". ",
        "For ",
        ref("def_sector_rayleigh_sup"),
        " written with ",
        math(String.raw`W_{\mathbb{R}}`),
        " of ",
        ref("def_W_real"),
        " and ",
        math(String.raw`\varepsilon_{\mathbb{R}}`),
        " of ",
        ref("def_epsilon_real"),
        ",",
      ]),
      displayMath(
        String.raw`c_+(M_{\mathrm{col}}) = \sup\left\{\, x^\top W_{\mathbb{R}} x \ \middle|\
x \in \mathbb{R}^{2^{M_{\mathrm{col}}}},\ \varepsilon_{\mathbb{R}}x = x,\ \|x\| = 1 \,\right\}`,
      ),
      paragraph([
        "and ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_Lambda_delta_M"),
        ", and ",
        math(String.raw`\check\Lambda_{\max}`),
        " of ",
        ref("def_check_Lambda_max"),
        ",",
      ]),
      displayMath(
        String.raw`c_+(M_{\mathrm{col}}) = \check\Lambda_{\max} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}
= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)`,
      ),
      paragraph([
        "holds. **The supremum is attained** (it is a maximum).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation 1 (notation). ",
        "Set ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        ". ",
        math(String.raw`n`),
        " is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". ",
        "We write ",
        math(String.raw`\iota^{n}_{\mathbb{R}\to\mathbb{C}} : \mathbb{R}^{n} \to \mathbb{C}^{n}`),
        " of ",
        ref("def_real_vector_inclusion"),
        " as ",
        math(String.raw`\iota^{n}`),
        " for short. ",
        "By ",
        ref("def_W_real"),
        ", for each ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        " we have ",
        math(String.raw`\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}} = W_{kl}`),
        ". ",
        "The condition ",
        math(String.raw`\varepsilon_{\mathbb{R}}x = x`),
        " of ",
        ref("def_sector_rayleigh_sup"),
        " (",
        ref("def_epsilon_real"),
        ") is, by ",
        ref("epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors"),
        ", equivalent to ",
        math(String.raw`\iota^{n}(x) \in \mathcal{F}^{(+)}`),
        ". Below, we use the condition of ",
        math(String.raw`\mathcal{R}_+`),
        " in the form ",
        math(String.raw`\iota^{n}(x) \in \mathcal{F}^{(+)}`),
        " via this equivalence.",
      ]),
      paragraph([
        "Preparation 2 (bridge between the real quadratic form and the complex quadratic form). ",
        "Let ",
        math(String.raw`x \in \mathbb{R}^{n}`),
        " and ",
        math(String.raw`u := \iota^{n}(x)`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(x^\top W_{\mathbb{R}}x\right)_{\mathbb{C}}
&= \Bigl(\sum_{k=1}^{n}\sum_{l=1}^{n}\left(x_k\,(W_{\mathbb{R}})_{kl}\right)x_l\Bigr)_{\mathbb{C}}
 &&\left(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to W_{\mathbb{R}},\ y \to x)\right)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left(\left(x_k\,(W_{\mathbb{R}})_{kl}\right)x_l\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_finite_sum}\ \text{applied to the outer and inner sums}\right)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left((x_k)_{\mathbb{C}}\,\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}\right)(x_l)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_product}\ \text{applied to the two products}\right)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left(\overline{(x_k)_{\mathbb{C}}}\,\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}\right)(x_l)_{\mathbb{C}}
 &&\left(\because\ \blkref{complex_conjugate_of_real_inclusion}\right)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left(\overline{u_k}\,\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}\right)u_l
 &&\left(\because\ \blkref{def_real_vector_inclusion}\ (n \to n,\ x \to x)\ \text{and}\ u = \iota^{n}(x)\right)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left(\overline{u_k}\,W_{kl}\right)u_l
 &&\left(\because\ \blkref{def_W_real}\ \text{:}\ \bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}} = W_{kl}\right)\\
&= u^*Wu
 &&\left(\because\ \blkref{def_conjugate_bilinear_value}\right)
\end{aligned}`,
      ),
      paragraph([
        "Preparation 3. ",
        "For ",
        math(String.raw`u \in \mathbb{C}^{n}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " (",
        math(String.raw`Au`),
        " is the product of ",
        ref("mat_mult"),
        ", and ",
        math(String.raw`(Au)_k`),
        " is its ",
        math(String.raw`k`),
        "-th entry),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u^*Au
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left(\overline{u_k}\,A_{kl}\right)u_l
 &&\left(\because\ \blkref{def_conjugate_bilinear_value}\right)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\overline{u_k}\left(A_{kl}\,u_l\right)
 &&\left(\because\ \mathbb{C}\ \text{: associativity of multiplication (}\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\sum_{l=1}^{n}A_{kl}\,u_l
 &&\left(\because\ \mathbb{C}\ \text{: distributivity (}\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\,(Au)_k
 &&\left(\because\ \blkref{mat_mult}\right)
\end{aligned}`,
      ),
      paragraph([
        "Preparation 4. ",
        "For ",
        math(String.raw`u \in \mathbb{C}^{n}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{k=1}^{n}\overline{u_k}\,u_k
&= \sum_{k=1}^{n}\left(|u_k|^2\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{complex_conjugate_times_self}\right)\\
&= \Bigl(\sum_{k=1}^{n}|u_k|^2\Bigr)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_finite_sum}\right)\\
&= \left(\|u\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{def_matrix_norm}\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\right)
\end{aligned}`,
      ),
      paragraph([
        "and if ",
        math(String.raw`u = \iota^{n}(x)`),
        " (",
        math(String.raw`x \in \mathbb{R}^{n}`),
        "), then the following componentwise identity holds.",
      ]),
      paragraph(["For each ", math(String.raw`k \in \{1,\dots,n\}`), ", the squared absolute value of the real component satisfies"]),
      displayMath(
        String.raw`\begin{aligned}
|x_k|^2
&= |(x_k)_{\mathbb{C}}|^2
 &&\left(\because\ \blkref{abs_basic_properties}\ \text{(5)}\right)\\
&= x_k^2 + 0^2
 &&\left(\because\ \blkref{abs_basic_properties}\ \text{(1)}\right)\\
&= x_k^2 + 0\cdot 0
 &&\left(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0)\right)\\
&= x_k^2 + 0
 &&\left(\because\ \blkref{real_times_zero_is_zero}\ (x\to 0)\right)\\
&= x_k^2
 &&\left(\because\ \mathbb{R}\ \text{has additive identity 0}\ \left(\blkref{set_and_algebra_notation}\right)\right)
\end{aligned}`,
      ),
      paragraph(["Consequently,"]),
      displayMath(
        String.raw`\begin{aligned}
\|u\|^2
&= \sum_{k=1}^{n}\left|(x_k)_{\mathbb{C}}\right|^2
 &&\left(\because\ \blkref{def_matrix_norm}\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\right)\\
&= \sum_{k=1}^{n}|x_k|^2
 &&\left(\because\ \blkref{abs_basic_properties}\ \text{(5)}\right)\\
&= \sum_{k=1}^{n}x_k^2
 &&\left(\because\ \text{the preceding}\ |x_k|^2 = x_k^2\ \text{in each term}\right)\\
&= \|x\|^2
 &&\left(\because\ \blkref{def_matrix_norm}\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\text{, and the preceding}\ |x_k|^2 = x_k^2\right)
\end{aligned}`,
      ),
      paragraph([
        ".",
      ]),
      paragraph([
        "Step 0 (",
        math(String.raw`W`),
        " and ",
        math(String.raw`V^{(+)}`),
        " agree on ",
        math(String.raw`\mathcal{F}^{(+)}`),
        "). ",
        "Let ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(+)}y
&= \left(\tfrac12\left(I + \varepsilon\right)\right)y
 &&\left(\because\ \blkref{def_epsilon_projectors}\right)\\
&= \tfrac12\left(\left(I + \varepsilon\right)y\right)
 &&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right)\\
&= \tfrac12\left(Iy + \varepsilon y\right)
 &&\left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\right)\\
&= \tfrac12\left(y + \varepsilon y\right)
 &&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)\\
&= \tfrac12\left(y + y\right)
 &&\left(\because\ y \in \mathcal{F}^{(+)}\ \text{gives}\ \varepsilon y = y\ \text{(}\blkref{def_even_eigenvectors_of_epsilon}\text{)}\right)\\
&= y
 &&\left(\because\ \blkref{def_matrix_sum}\ \text{and}\ \blkref{def_matrix_scalar_multiple}\ \text{: entrywise,}\ \tfrac12(y_k + y_k) = y_k\right)
\end{aligned}`,
      ),
      paragraph([
        "and therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Wy
&= W\left(P^{(+)}y\right)
 &&\left(\because\ \text{the preceding}\ P^{(+)}y = y\right)\\
&= \left(WP^{(+)}\right)y
 &&\left(\because\ \blkref{mat_mult_associative}\right)\\
&= \left(V^{(+)}P^{(+)}\right)y
 &&\left(\because\ \blkref{symmetrized_transfer_matrix_on_sectors}\right)\\
&= V^{(+)}\left(P^{(+)}y\right)
 &&\left(\because\ \blkref{mat_mult_associative}\right)\\
&= V^{(+)}y
 &&\left(\because\ \text{the preceding}\ P^{(+)}y = y\right)
\end{aligned}
\qquad \left(y \in \mathcal{F}^{(+)}\right)`,
      ),
      paragraph([
        "Step 1 (",
        math(String.raw`c_+(M_{\mathrm{col}}) \leq \check\Lambda_{\max}`),
        "). ",
        "Let ",
        math(String.raw`x \in \mathbb{R}^{n}`),
        ", ",
        math(String.raw`\iota^{n}(x) \in \mathcal{F}^{(+)}`),
        ", ",
        math(String.raw`\|x\| = 1`),
        ", and set ",
        math(String.raw`u := \iota^{n}(x)`),
        ", ",
        math(String.raw`w_\epsilon := \check{Q}_\epsilon u`),
        " (",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        "). First,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u
&= Iu
 &&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)\\
&= \Bigl(\sum_{\epsilon}\check{Q}_\epsilon\Bigr)u
 &&\left(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(2)}\right)\\
&= \sum_{\epsilon}\check{Q}_\epsilon u
 &&\left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\right)\\
&= \sum_{\epsilon}w_\epsilon
 &&\left(\because\ w_\epsilon\ \text{as set}\right)
\end{aligned}`,
      ),
      paragraph([
        "and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}u
&= V^{(+)}\Bigl(\sum_{\epsilon}\check{Q}_\epsilon u\Bigr)
 &&\left(\because\ \text{the third line of the preceding chain}\right)\\
&= \sum_{\epsilon}V^{(+)}\left(\check{Q}_\epsilon u\right)
 &&\left(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\right)\\
&= \sum_{\epsilon}\left(V^{(+)}\check{Q}_\epsilon\right)u
 &&\left(\because\ \blkref{mat_mult_associative}\right)\\
&= \sum_{\epsilon}\left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\check{Q}_\epsilon\right)u
 &&\left(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1)}\right)\\
&= \sum_{\epsilon}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}w_\epsilon
 &&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{and}\ w_\epsilon\ \text{as set}\right)
\end{aligned}`,
      ),
      paragraph([
        "(",
        math(String.raw`\sum_\epsilon`),
        " is the sum of ",
        ref("def_sum_over_binary_words"),
        "). ",
        "By ",
        ref("sum_over_binary_words_entrywise"),
        ", ",
        math(String.raw`u_k = \sum_\epsilon (w_\epsilon)_k`),
        " and ",
        math(String.raw`(V^{(+)}u)_k = \sum_\epsilon(\check\Lambda_\epsilon)_{\mathbb{C}}(w_\epsilon)_k`),
        " (the latter also uses ",
        ref("def_matrix_scalar_multiple"),
        "). Using these,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(x^\top W_{\mathbb{R}}x\right)_{\mathbb{C}}
&= u^*Wu
 &&\left(\because\ \text{Preparation 2}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\,(Wu)_k
 &&\left(\because\ \text{Preparation 3}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\,\left(V^{(+)}u\right)_k
 &&\left(\because\ u \in \mathcal{F}^{(+)}\ \text{and Step 0}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\sum_{\epsilon}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}(w_\epsilon)_k
 &&\left(\because\ \text{the preceding formula for the entries}\right)\\
&= \sum_{k=1}^{n}\sum_{\epsilon}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\left(\overline{u_k}\,(w_\epsilon)_k\right)
 &&\left(\because\ \mathbb{C}\ \text{: distributivity, commutativity, associativity (}\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{\epsilon}\sum_{k=1}^{n}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\left(\overline{u_k}\,(w_\epsilon)_k\right)
 &&\left(\because\ \text{interchanging the order of a sum of finitely many complex numbers (}\mathbb{C}\ \text{: associativity and commutativity of addition; }\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{\epsilon}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\sum_{k=1}^{n}\overline{u_k}\,(w_\epsilon)_k
 &&\left(\because\ \mathbb{C}\ \text{: distributivity (}\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{\epsilon}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\,u^*\check{Q}_\epsilon u
 &&\left(\because\ \text{Preparation 3 (}A \to \check{Q}_\epsilon\text{) and}\ w_\epsilon = \check{Q}_\epsilon u\right)\\
&= \sum_{\epsilon}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\left(\|w_\epsilon\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{check_number_operator_is_hermitian}\ \text{: the formula following (4)}\right)\\
&= \sum_{\epsilon}\left(\check\Lambda_\epsilon\,\|w_\epsilon\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_product}\right)\\
&= \Bigl(\sum_{\epsilon}\check\Lambda_\epsilon\,\|w_\epsilon\|^2\Bigr)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\right)
\end{aligned}`,
      ),
      paragraph([
        "and likewise",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon}\|w_\epsilon\|^2\Bigr)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\|w_\epsilon\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\right)\\
&= \sum_{\epsilon}u^*\check{Q}_\epsilon u
 &&\left(\because\ \blkref{check_number_operator_is_hermitian}\ \text{: the formula following (4)}\right)\\
&= \sum_{\epsilon}\sum_{k=1}^{n}\overline{u_k}\,(w_\epsilon)_k
 &&\left(\because\ \text{Preparation 3 (}A \to \check{Q}_\epsilon\text{) and}\ w_\epsilon = \check{Q}_\epsilon u\right)\\
&= \sum_{k=1}^{n}\sum_{\epsilon}\overline{u_k}\,(w_\epsilon)_k
 &&\left(\because\ \text{interchanging the order of a sum of finitely many complex numbers (}\mathbb{C}\ \text{: associativity and commutativity of addition; }\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\sum_{\epsilon}(w_\epsilon)_k
 &&\left(\because\ \mathbb{C}\ \text{: distributivity (}\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \sum_{k=1}^{n}\overline{u_k}\,u_k
 &&\left(\because\ u_k = \textstyle\sum_\epsilon (w_\epsilon)_k\right)\\
&= \left(\|u\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \text{Preparation 4}\right)\\
&= \left(\|x\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \text{Preparation 4:}\ \|\iota^{n}(x)\|^2 = \|x\|^2\right)
\end{aligned}`,
      ),
      paragraph([
        ". ",
        "By ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to x^\top W_{\mathbb{R}}x,\ b \to \sum_\epsilon\check\Lambda_\epsilon\|w_\epsilon\|^2`),
        " and ",
        math(String.raw`a \to \sum_\epsilon\|w_\epsilon\|^2,\ b \to \|x\|^2`),
        "), the two ends of the two chains give the equalities in ",
        math(String.raw`\mathbb{R}`),
        " ",
        math(String.raw`x^\top W_{\mathbb{R}}x = \sum_\epsilon\check\Lambda_\epsilon\|w_\epsilon\|^2`),
        " and ",
        math(String.raw`\sum_\epsilon\|w_\epsilon\|^2 = \|x\|^2`),
        ". ",
        "By ",
        ref("eigenvalues_of_V_plus"),
        " (2), ",
        math(String.raw`\check\Lambda_\epsilon \leq \check\Lambda_{\max}`),
        ", and ",
        math(String.raw`\|w_\epsilon\|^2 \geq 0`),
        ", so for each ",
        math(String.raw`\epsilon`),
        " we have ",
        math(String.raw`\check\Lambda_\epsilon\|w_\epsilon\|^2 \leq \check\Lambda_{\max}\|w_\epsilon\|^2`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^\top W_{\mathbb{R}}x
&= \sum_{\epsilon}\check\Lambda_\epsilon\,\|w_\epsilon\|^2
 &&\left(\because\ \text{the preceding equality in}\ \mathbb{R}\ \text{}\right)\\
&\leq \sum_{\epsilon}\check\Lambda_{\max}\,\|w_\epsilon\|^2
 &&\left(\because\ \blkref{finite_sum_of_real_numbers_is_monotone}\ \text{applied to the sum of}\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{; the preceding argument establishes the inequality for each term}\right)\\
&= \check\Lambda_{\max}\sum_{\epsilon}\|w_\epsilon\|^2
 &&\left(\because\ \mathbb{R}\ \text{: distributivity, applied to the sum at each stage of}\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{}\right)\\
&= \check\Lambda_{\max}\,\|x\|^2
 &&\left(\because\ \text{the preceding equality in}\ \mathbb{R}\ \text{}\right)\\
&= \check\Lambda_{\max}
 &&\left(\because\ \|x\| = 1\text{. }\blkref{power_of_real_one_is_one}\right)
\end{aligned}`,
      ),
      paragraph([
        ". ",
        "Since ",
        math(String.raw`x`),
        " was arbitrary, ",
        math(String.raw`\check\Lambda_{\max}`),
        " is an upper bound of ",
        math(String.raw`\mathcal{R}_+`),
        " of ",
        ref("def_sector_rayleigh_sup"),
        ", and since the supremum is the least upper bound, ",
        math(String.raw`c_+(M_{\mathrm{col}}) \leq \check\Lambda_{\max}`),
        ".",
      ]),
      paragraph([
        "Step 2 (existence of a real eigenvector for the largest eigenvalue). ",
        "By ",
        ref("check_joint_eigenspace_decomposition"),
        " (4), ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " (the image of ",
        ref("def_matrix_image"),
        ") is 1-dimensional. By ",
        ref("image_and_kernel_are_subspaces"),
        " this image is a subspace, and by ",
        ref("subspace_has_basis"),
        " it has a basis. By ",
        ref("def_dimension"),
        " that basis has one element. Its linear independence from ",
        ref("def_basis"),
        " and ",
        ref("linearly_independent_family_has_no_zero_element"),
        " show that its element ",
        math(String.raw`q \neq 0`),
        " is nonzero. Its spanning property from ",
        ref("def_basis"),
        " gives ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)} = \mathbb{C}q`),
        ". ",
        "By ",
        ref("max_eigenvalue_of_V_plus_simple"),
        " (3), ",
        math(String.raw`V^{(+)}q = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}q`),
        ", and by ",
        ref("max_eigenvector_in_even_sector"),
        " (4), ",
        math(String.raw`q \in \mathcal{F}^{(+)}`),
        ", so by Step 0, ",
        math(String.raw`Wq = V^{(+)}q = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}q`),
        ", and by ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`\varepsilon q = q`),
        ". ",
        "Set ",
        math(String.raw`\overline{q} := \left(\overline{q_1},\dots,\overline{q_n}\right) \in \mathbb{C}^{n}`),
        ". For each ",
        math(String.raw`k`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(W\overline{q}\right)_k
&= \sum_{l=1}^{n}W_{kl}\,\overline{q_l}
 &&\left(\because\ \blkref{mat_mult}\right)\\
&= \sum_{l=1}^{n}\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}\,\overline{q_l}
 &&\left(\because\ \blkref{def_W_real}\right)\\
&= \sum_{l=1}^{n}\overline{\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}}\,\overline{q_l}
 &&\left(\because\ \blkref{complex_conjugate_of_real_inclusion}\right)\\
&= \sum_{l=1}^{n}\overline{W_{kl}}\,\overline{q_l}
 &&\left(\because\ \blkref{def_W_real}\right)\\
&= \sum_{l=1}^{n}\overline{W_{kl}\,q_l}
 &&\left(\because\ \blkref{complex_conjugate_of_product}\right)\\
&= \overline{\sum_{l=1}^{n}W_{kl}\,q_l}
 &&\left(\because\ \blkref{complex_conjugate_of_sum}\ \text{applied to each sum in order from the left}\right)\\
&= \overline{(Wq)_k}
 &&\left(\because\ \blkref{mat_mult}\right)\\
&= \overline{\left(\check\Lambda_{\max}\right)_{\mathbb{C}}\,q_k}
 &&\left(\because\ Wq = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}q\ \text{and}\ \blkref{def_matrix_scalar_multiple}\right)\\
&= \overline{\left(\check\Lambda_{\max}\right)_{\mathbb{C}}}\;\overline{q_k}
 &&\left(\because\ \blkref{complex_conjugate_of_product}\right)\\
&= \left(\check\Lambda_{\max}\right)_{\mathbb{C}}\,\overline{q_k}
 &&\left(\because\ \blkref{complex_conjugate_of_real_inclusion}\right)
\end{aligned}`,
      ),
      paragraph([
        "and by ",
        ref("def_epsilon_real"),
        ", for each ",
        math(String.raw`k, l`),
        " we have ",
        math(String.raw`\varepsilon_{kl} = \bigl((\varepsilon_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}`),
        ", so by the same chain (",
        math(String.raw`W \to \varepsilon`),
        ", ",
        math(String.raw`W_{\mathbb{R}} \to \varepsilon_{\mathbb{R}}`),
        ", ",
        ref("def_W_real"),
        " ",
        math(String.raw`\to`),
        " ",
        ref("def_epsilon_real"),
        ", ",
        math(String.raw`\left(\check\Lambda_{\max}\right)_{\mathbb{C}} \to 1_{\mathbb{C}}`),
        "; ",
        math(String.raw`\varepsilon q = q = 1_{\mathbb{C}}q`),
        " is ",
        ref("scalar_multiple_by_one"),
        ", and that ",
        math(String.raw`1_{\mathbb{C}}`),
        " is unchanged by conjugation is ",
        ref("complex_conjugate_of_real_inclusion"),
        ") we get ",
        math(String.raw`(\varepsilon\overline{q})_k = \overline{q_k}`),
        ". Hence ",
        math(String.raw`W\overline{q} = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}\overline{q}`),
        " and ",
        math(String.raw`\overline{q} \in \mathcal{F}^{(+)}`),
        ", and by Step 0, ",
        math(String.raw`V^{(+)}\overline{q} = W\overline{q} = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}\overline{q}`),
        ". ",
        "By ",
        ref("max_eigenvalue_of_V_plus_simple"),
        " (3), ",
        math(String.raw`\overline{q} \in \mathrm{im}\,\check{Q}_{(1,\dots,1)} = \mathbb{C}q`),
        ", so for some ",
        math(String.raw`z \in \mathbb{C}`),
        " we have ",
        math(String.raw`\overline{q} = zq`),
        ".",
      ]),
      paragraph([
        "Let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ", and set ",
        math(String.raw`p := q + \overline{q}`),
        ", ",
        math(String.raw`p' := i\left(q - \overline{q}\right)`),
        " (sum, difference, and scalar multiple are those of ",
        ref("def_matrix_sum"),
        ", ",
        ref("def_matrix_difference"),
        ", ",
        ref("def_matrix_scalar_multiple"),
        "). ",
        "By ",
        ref("def_complex_conjugate"),
        ", ",
        math(String.raw`\overline{\overline{c}} = c`),
        " (",
        math(String.raw`c \in \mathbb{C}`),
        ") and ",
        math(String.raw`\overline{i} = (0,-1) = -i`),
        " (",
        ref("real_negation_of_zero_is_zero"),
        "). For each ",
        math(String.raw`k`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{p_k}
&= \overline{q_k + \overline{q_k}}
 &&\left(\because\ p\ \text{as set}\right)\\
&= \overline{q_k} + \overline{\overline{q_k}}
 &&\left(\because\ \blkref{complex_conjugate_of_sum}\right)\\
&= \overline{q_k} + q_k
 &&\left(\because\ \overline{\overline{c}} = c\right)\\
&= p_k
 &&\left(\because\ \mathbb{C}\ \text{: commutativity of addition (}\blkref{complex_numbers_form_a_field}\text{)}\right)
\end{aligned}
\qquad
\begin{aligned}
\overline{p'_k}
&= \overline{i\left(q_k - \overline{q_k}\right)}
 &&\left(\because\ p'\ \text{as set}\right)\\
&= \overline{i}\;\overline{q_k - \overline{q_k}}
 &&\left(\because\ \blkref{complex_conjugate_of_product}\right)\\
&= (-i)\;\overline{q_k - \overline{q_k}}
 &&\left(\because\ \overline{i} = -i\right)\\
&= (-i)\left(\overline{q_k} - \overline{\overline{q_k}}\right)
 &&\left(\because\ \blkref{complex_conjugate_of_difference}\right)\\
&= (-i)\left(\overline{q_k} - q_k\right)
 &&\left(\because\ \overline{\overline{c}} = c\right)\\
&= (-i)\left(-\left(q_k - \overline{q_k}\right)\right)
 &&\left(\because\ \blkref{reversed_difference_is_negation_of_difference_in_cc}\right)\\
&= -\left(i\left(-\left(q_k - \overline{q_k}\right)\right)\right)
 &&\left(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\right)\\
&= -\left(-\left(i\left(q_k - \overline{q_k}\right)\right)\right)
 &&\left(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\right)\\
&= i\left(q_k - \overline{q_k}\right)
 &&\left(\because\ \blkref{double_negation_in_cc}\right)\\
&= p'_k
 &&\left(\because\ p'\ \text{as set}\right)
\end{aligned}`,
      ),
      paragraph([
        ". Also, from ",
        math(String.raw`\overline{q} = zq`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
p &= q + zq
 &&\left(\because\ \overline{q} = zq\right)\\
&= (1_{\mathbb{C}} + z)q
 &&\left(\because\ \blkref{scalar_multiple_by_one}\ \text{and}\ \blkref{def_matrix_sum}\ \text{,}\ \blkref{def_matrix_scalar_multiple}\ \text{: distributivity entrywise}\right)\\
p' &= i\left(q - zq\right)
 &&\left(\because\ \overline{q} = zq\right)\\
&= i\left((1_{\mathbb{C}} - z)q\right)
 &&\left(\because\ \blkref{scalar_multiple_by_one}\ \text{and}\ \blkref{def_matrix_difference}\ \text{,}\ \blkref{def_matrix_scalar_multiple}\ \text{: distributivity entrywise}\right)\\
&= \left(i(1_{\mathbb{C}} - z)\right)q
 &&\left(\because\ \blkref{scalar_multiple_is_associative}\right)
\end{aligned}`,
      ),
      paragraph([
        ". ",
        "If ",
        math(String.raw`1_{\mathbb{C}} + z = 0`),
        " and ",
        math(String.raw`i(1_{\mathbb{C}} - z) = 0`),
        " held simultaneously, then since ",
        math(String.raw`i \neq 0`),
        ", multiplying by ",
        math(String.raw`i^{-1}`),
        " would give ",
        math(String.raw`z = -1_{\mathbb{C}}`),
        " and ",
        math(String.raw`z = 1_{\mathbb{C}}`),
        ", a contradiction. Hence let ",
        math(String.raw`c`),
        " be whichever of ",
        math(String.raw`1_{\mathbb{C}} + z`),
        " and ",
        math(String.raw`i(1_{\mathbb{C}} - z)`),
        " is nonzero, and let ",
        math(String.raw`v`),
        " be the corresponding ",
        math(String.raw`p`),
        " or ",
        math(String.raw`p'`),
        " (",
        math(String.raw`v = cq`),
        "). ",
        "Taking ",
        math(String.raw`k_0`),
        " with ",
        math(String.raw`q_{k_0} \neq 0`),
        ", if ",
        math(String.raw`v_{k_0} = 0`),
        " then ",
        math(String.raw`q_{k_0} = c^{-1}(c\,q_{k_0}) = 0`),
        " (inverse in ",
        ref("complex_numbers_form_a_field"),
        ", and ",
        ref("complex_times_zero_is_zero"),
        "), so ",
        math(String.raw`v_{k_0} \neq 0`),
        ", that is, ",
        math(String.raw`v \neq 0`),
        ". By the two chains above, for each ",
        math(String.raw`k`),
        " we have ",
        math(String.raw`\overline{v_k} = v_k`),
        ". ",
        "Writing ",
        math(String.raw`v_k = (a_k, b_k)`),
        " (",
        ref("definition_of_cc"),
        "), by ",
        ref("def_complex_conjugate"),
        " we get ",
        math(String.raw`(a_k, -b_k) = (a_k, b_k)`),
        ", hence ",
        math(String.raw`b_k = 0`),
        " and ",
        math(String.raw`v_k = (a_k, 0) = (a_k)_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "). ",
        "Setting ",
        math(String.raw`r := (a_1,\dots,a_n) \in \mathbb{R}^{n}`),
        ", we have ",
        math(String.raw`\iota^{n}(r) = v \neq 0`),
        ", so ",
        math(String.raw`r \neq 0`),
        ", that is, ",
        math(String.raw`a_{k_1} \neq 0`),
        " for some ",
        math(String.raw`k_1`),
        ". ",
        "By ",
        ref("def_matrix_norm"),
        " and ",
        math(String.raw`y^2 = x`),
        " of ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`\|r\|^2 = \sum_k |a_k|^2`),
        ", and by ",
        ref("finite_sum_of_nonnegative_reals_is_at_least_each_term"),
        ", ",
        math(String.raw`\|r\|^2 \geq |a_{k_1}|^2 > 0`),
        ", hence ",
        math(String.raw`\|r\| > 0`),
        ". ",
        "Setting ",
        math(String.raw`x_0 := \left(a_1/\|r\|,\dots,a_n/\|r\|\right) \in \mathbb{R}^{n}`),
        ", by ",
        ref("def_matrix_norm"),
        " and ",
        math(String.raw`y^2 = x`),
        " of ",
        ref("definition_of_sqrt_r_positive"),
        " we have ",
        math(String.raw`\|x_0\|^2 = \sum_k |a_k|^2/\|r\|^2 = \|r\|^2/\|r\|^2 = 1`),
        " (", ref("product_of_real_powers_is_power_of_product"), ", ", ref("finite_sum_of_real_scalar_multiples"), ")",
        ", and by ",
        ref("real_inclusion_preserves_product"),
        ", ",
        math(String.raw`\iota^{n}(x_0) = \left(1/\|r\|\right)_{\mathbb{C}}v
= \left(\left(1/\|r\|\right)_{\mathbb{C}}c\right)q \in \mathbb{C}q`),
        " (",
        ref("scalar_multiple_is_associative"),
        ").",
      ]),
      paragraph([
        "Step 3 (",
        math(String.raw`c_+(M_{\mathrm{col}}) \geq \check\Lambda_{\max}`),
        "). ",
        "Set ",
        math(String.raw`u_0 := \iota^{n}(x_0)`),
        ". Since ",
        math(String.raw`u_0 \in \mathbb{C}q = \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        ", by ",
        ref("max_eigenvector_in_even_sector"),
        " (4), ",
        math(String.raw`u_0 \in \mathcal{F}^{(+)}`),
        ", and by ",
        ref("max_eigenvalue_of_V_plus_simple"),
        " (3), ",
        math(String.raw`V^{(+)}u_0 = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}u_0`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(x_0^\top W_{\mathbb{R}}x_0\right)_{\mathbb{C}}
&= u_0^*Wu_0
 &&\left(\because\ \text{Preparation 2}\right)\\
&= \sum_{k=1}^{n}\overline{(u_0)_k}\,(Wu_0)_k
 &&\left(\because\ \text{Preparation 3}\right)\\
&= \sum_{k=1}^{n}\overline{(u_0)_k}\,\left(V^{(+)}u_0\right)_k
 &&\left(\because\ u_0 \in \mathcal{F}^{(+)}\ \text{and Step 0}\right)\\
&= \sum_{k=1}^{n}\overline{(u_0)_k}\left(\left(\check\Lambda_{\max}\right)_{\mathbb{C}}(u_0)_k\right)
 &&\left(\because\ V^{(+)}u_0 = \left(\check\Lambda_{\max}\right)_{\mathbb{C}}u_0\ \text{and}\ \blkref{def_matrix_scalar_multiple}\right)\\
&= \left(\check\Lambda_{\max}\right)_{\mathbb{C}}\sum_{k=1}^{n}\overline{(u_0)_k}\,(u_0)_k
 &&\left(\because\ \mathbb{C}\ \text{: commutativity, associativity, distributivity (}\blkref{complex_numbers_form_a_field}\text{)}\right)\\
&= \left(\check\Lambda_{\max}\right)_{\mathbb{C}}\left(\|x_0\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \text{Preparation 4 (}u_0 = \iota^{n}(x_0)\text{)}\right)\\
&= \left(\check\Lambda_{\max}\,\|x_0\|^2\right)_{\mathbb{C}}
 &&\left(\because\ \blkref{real_inclusion_preserves_product}\right)\\
&= \left(\check\Lambda_{\max}\right)_{\mathbb{C}}
 &&\left(\because\ \|x_0\| = 1\right)
\end{aligned}`,
      ),
      paragraph([
        "and by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to x_0^\top W_{\mathbb{R}}x_0,\ b \to \check\Lambda_{\max}`),
        "), ",
        math(String.raw`x_0^\top W_{\mathbb{R}}x_0 = \check\Lambda_{\max}`),
        ". ",
        "Since ",
        math(String.raw`x_0 \in \mathbb{R}^{n}`),
        ", ",
        math(String.raw`\iota^{n}(x_0) \in \mathcal{F}^{(+)}`),
        ", ",
        math(String.raw`\|x_0\| = 1`),
        " (", ref("sqrt_of_real_one_is_one"), ")",
        ", we have ",
        math(String.raw`\check\Lambda_{\max} \in \mathcal{R}_+`),
        ", and since the supremum is an upper bound, ",
        math(String.raw`\check\Lambda_{\max} \leq c_+(M_{\mathrm{col}})`),
        ".",
      ]),
      paragraph([
        "Conclusion. ",
        "Both the case ",
        math(String.raw`\delta = \tfrac12`),
        " of ",
        ref("def_Theta_delta_M"),
        " and ",
        math(String.raw`\tilde\theta_\mu`),
        " of ",
        ref("def_theta_tilde"),
        " are both ",
        math(String.raw`2\pi\left(\mu_{\mathbb{R}} - \tfrac12\right)/(M_{\mathrm{col}})_{\mathbb{R}}`),
        ", so ",
        math(String.raw`\theta^{(1/2)}_{M_{\mathrm{col}},\mu} = \tilde\theta_\mu`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_+(M_{\mathrm{col}})
&= \check\Lambda_{\max}
 &&\left(\because\ \text{Step 1 and Step 3 (}\mathbb{R}\ \text{: antisymmetry of the order)}\right)\\
&= \Lambda^{(1/2)}_{M_{\mathrm{col}}}
 &&\left(\because\ \blkref{max_eigenvalue_of_V_plus_simple}\ \text{(1)}\right)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
 \exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(1/2)}_{M_{\mathrm{col}},\mu}\bigr)\right)
 &&\left(\because\ \blkref{def_Lambda_delta_M}\ \text{with}\ \delta = \tfrac12\right)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
 \exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)
 &&\left(\because\ \theta^{(1/2)}_{M_{\mathrm{col}},\mu} = \tilde\theta_\mu\right)
\end{aligned}`,
      ),
      paragraph([
        "and the supremum is attained at ",
        math(String.raw`x_0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "分割前の上限のセクター分解の注記が「c_+(M) に対応する V^{(+)} の固有値は本文では未確立」としていた点が、ここで解消される。",
        "数値検証: sagemath/check/053_claim_even_sector_closing/check_04（P^{(+)}WP^{(+)} を F^{(+)} の実基底へ制限して最大固有値を直接求め、Λ^{(1/2)}_M と比較。相対差 ≤ 2e-14）。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章へ移した。証明の式の根拠欄でラベルを文字として書いていた箇所（check_joint_eigenspace_decomposition・eigenvalues_of_V_plus・check_number_operator_is_hermitian）を、ブロックへの参照に直した。数学の中身は変えていない。",
        "2026-11-05: SageMath の検算（sagemath/check/c_plus_equals_Lambda_half_integer/）を付けるにあたり、主張は変えずに証明を書き直した。旧い証明は ℝ の値 x^⊤Wx と ℂ の値 x^*V^{(+)}x を「x^⊤ = x^*」で等号に結んでいた（def_real_bilinear_value・def_conjugate_bilinear_value はどちらも数ベクトルと行列の積としては読まない記号）。ℝ^n → ℂ^n の包含 ι^n と W の実成分の行列 W_ℝ に名前を付け、(x^⊤W_ℝx)_ℂ = ι^n(x)^*Wι^n(x) の鎖を準備に置き、Step 1・Step 3 を ℂ の鎖と (·)_ℂ の単射性で ℝ へ戻す形にした。Step 1 の一行で三つの操作をしていた行を分け、Step 0 の P^{(+)}x の行を分けた。Step 2 の V^{(+)} の成分が実であることを散文（W_is_real_symmetric_positive_definite の Step 2 と同じ議論）で示していた段を、既にある主張 W_is_real_symmetric_positive_definite（W の成分は実）と epsilon_is_real_symmetric（ε の成分は実）と Step 0 から conj(q) が同じ固有空間に入ることを示す成分の鎖に替えた（V^{(+)} の成分が実であることは使わない）。p・p' の段を成分の鎖にし、複素共役で動かない複素数が (a)_ℂ であることを def_complex_conjugate から書いた。最後に c_+ から閉形式までの鎖を置き、θ^{(1/2)}_{M,μ} = θ̃_μ を書いた。計算の誤りは無かった。",
        "数値検証の場所: 上の 053_claim_even_sector_closing/check_04 に加え、証明の行と対応する検算は sagemath/check/c_plus_equals_Lambda_half_integer/ にある。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: def_sector_rayleigh_sup の 𝓡_+ の条件を x ∈ ℝ^{2^{M_col}}、ε_ℝx = x に述べ直したのに合わせ、主張の集合の条件を同じ形にし、準備 1 の「x ∈ 𝓕^{(+)} ∩ ℝ^n を ι^n(x) ∈ 𝓕^{(+)} と読む」を、epsilon_real_fixed_vector_iff_inclusion_in_even_eigenvectors による同値の読み替えにした。x^⊤Wx を W_ℝ で書き直すこと、準備 1 の ι^n を def_real_vector_inclusion への参照に替えることは残っている。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 主張の x^⊤Wx を def_W_real の W_ℝ による x^⊤W_ℝx に直した（def_sector_rayleigh_sup と同じ式。値は不変）。準備 1 で局所に置いていた写像 ι^n と行列 W_ℝ := (w_kl) を、def_real_vector_inclusion の ι^n_{ℝ→ℂ}（略記 ι^n）と def_W_real の W_ℝ への参照に替え、「(·)_ℂ の単射性」と呼んでいた事実を inclusion_rr_to_cc_is_injective への参照に替えた。準備 2 の 5 行目（u と W_kl の二つの書き換えを 1 行でしていた）と、Step 2 の (Wq̄)_k の鎖の 2 行目（W_kl = (w_kl)_ℂ と共役の 2 段を 1 行でしていた）を一ステップ一定理に分けた。ε の成分の実性は epsilon_is_real_symmetric の e_kl から def_epsilon_real の ε_ℝ に替えた。",
      ],
    },
  },

  {
    id: "column_limit_claim_c_between_Lambda_half_and_twice_Lambda_half",
    kind: "claim",
    title: {
      tex: String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}} \leq c(M_{\mathrm{col}}) \leq 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}`,
    },
    labels: ["c_between_Lambda_half_and_twice_Lambda_half"],
    lean: ["Ising2D.rayleighSup_sandwich_LambdaM_physical", "Ising2D.c_le_twice_c_plus_physical"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". ",
        "For ",
        math(String.raw`c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_rayleigh_sup"),
        " (it lives in ",
        math(String.raw`\mathbb{R}`),
        " because the existence of the supremum is obtained from the completeness of ",
        math(String.raw`\mathbb{R}`),
        "; escape via completeness) and ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}} \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_Lambda_delta_M"),
        " (it lives in ",
        math(String.raw`\mathbb{R}`),
        " because it is built from the real exponential function and values of ",
        math(String.raw`\mathrm{arccosh}`),
        "; escape via the evaluation of the exponential),",
      ]),
      displayMath(
        String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}} \ \leq\ c(M_{\mathrm{col}}) \ \leq\ 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}`,
      ),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Step 1 (lower estimate ",
        math(String.raw`c(M_{\mathrm{col}}) \geq \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        "). ",
        "By ",
        ref("c_plus_le_c"),
        " and ",
        ref("c_plus_equals_Lambda_half_integer"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
c(M_{\mathrm{col}})
&\geq c_+(M_{\mathrm{col}})
&&\left(\because\ \blkref{c_plus_le_c}\right)\\
&= \Lambda^{(1/2)}_{M_{\mathrm{col}}}
&&\left(\because\ \blkref{c_plus_equals_Lambda_half_integer}\right)
\end{aligned}`),
      paragraph([
        "Step 2 (upper estimate ",
        math(String.raw`c(M_{\mathrm{col}}) \leq 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        "). ",
        "We abbreviate ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " (a power in the sense of ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        " it is an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), and take ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        " and ",
        math(String.raw`\varepsilon_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_epsilon_real"),
        ". The norm is the norm of column vectors of ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to d`),
        "). ",
        "Suppose ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`\|x\| = 1`),
        ", and define ",
        math(String.raw`u, v, \hat{v} \in \mathbb{R}^{d}`),
        " entrywise by",
      ]),
      displayMath(String.raw`u_k := |x_k|,\qquad v_k := u_k + (\varepsilon_{\mathbb{R}}u)_k,\qquad \hat{v}_k := \frac{v_k}{\|v\|} \qquad (k \in \{1,\dots,d\})`),
      paragraph([
        "(",
        math(String.raw`|\cdot|`),
        " is the absolute value of real numbers of ",
        ref("def_real_absolute_value"),
        ", ",
        math(String.raw`\varepsilon_{\mathbb{R}}u \in \mathbb{R}^{d}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to \varepsilon_{\mathbb{R}},\ x \to u`),
        "), and sums and quotients are those of ",
        math(String.raw`\mathbb{R}`),
        ". ",
        "We put ",
        math(String.raw`u, v, \hat{v}`),
        " in ",
        math(String.raw`\mathbb{R}^{d}`),
        " because ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " and ",
        math(String.raw`c_+(M_{\mathrm{col}})`),
        " are suprema taken over real vectors; ",
        math(String.raw`\|v\|`),
        " and ",
        math(String.raw`\hat{v}`),
        " go through a square root, so this is an escape via completeness. ",
        "That ",
        math(String.raw`\|v\| \neq 0`),
        ", so that ",
        math(String.raw`\hat{v}`),
        " is defined, is shown in the preparation below). ",
        "Equalities between elements of ",
        math(String.raw`\mathbb{R}^{d}`),
        " such as ",
        math(String.raw`\varepsilon_{\mathbb{R}}v = v`),
        " are read as equalities of all entries.",
      ]),
      paragraph(["As preparation, we show the following."]),
      list([
        [
          "By ",
          ref("W_real_has_positive_entries"),
          ", for all ",
          math(String.raw`k, l \in \{1,\dots,d\}`),
          " we have ",
          math(String.raw`(W_{\mathbb{R}})_{kl} > 0`),
          ", in particular ",
          math(String.raw`(W_{\mathbb{R}})_{kl} \geq 0`),
          ".",
        ],
        [
          "By ",
          math(String.raw`|q| \in \mathbb{R}_{\geq 0}`),
          " of ",
          ref("def_real_absolute_value"),
          " (",
          math(String.raw`q \to x_k`),
          "), for all ",
          math(String.raw`k \in \{1,\dots,d\}`),
          " we have ",
          math(String.raw`u_k \geq 0`),
          ".",
        ],
        [
          "By ",
          ref("real_bilinear_value_at_most_value_at_absolute_vector"),
          " (",
          math(String.raw`n \to d,\ P \to W_{\mathbb{R}}`),
          "; the nonnegativity of the entries is ",
          math(String.raw`(W_{\mathbb{R}})_{kl} \geq 0`),
          " from the preparation above), ",
          math(String.raw`x^\top W_{\mathbb{R}}x \leq u^\top W_{\mathbb{R}}u`),
          ".",
        ],
        [
          displayMath(String.raw`\begin{aligned}
\|u\|
&= \|x\|
  &&\bigl(\because\ \blkref{norm_of_vector_of_absolute_values_equals_norm}\ (n \to d)\bigr)\\
&= 1
  &&\bigl(\because\ x\ \text{as chosen}\bigr)
\end{aligned}`),
          "holds. ",
          "By ",
          ref("unit_norm_vector_is_nonzero"),
          " (",
          math(String.raw`d \to d,\ x \to u`),
          "), ",
          math(String.raw`u \neq 0`),
          ".",
        ],
        [
          "By ",
          ref("sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero"),
          " (",
          math(String.raw`u \to u`),
          "; ",
          math(String.raw`u_k \geq 0`),
          " and ",
          math(String.raw`u \neq 0`),
          " are from the preparation above), ",
          math(String.raw`v \neq 0`),
          ". Hence by ",
          ref("norm_of_normalized_real_vector_is_one"),
          " (",
          math(String.raw`n \to d,\ v \to v`),
          "), ",
          math(String.raw`\|v\| \in \mathbb{R}_{>0}`),
          " (so ",
          math(String.raw`\hat{v}`),
          " is defined) and ",
          math(String.raw`\|\hat{v}\| = 1`),
          "; ",
          "the square ",
          math(String.raw`\|v\|^2`),
          " is a power in the sense of ",
          ref("def_power_of_real_number"),
          " (",
          math(String.raw`m = 2`),
          "), and ",
          math(String.raw`\|v\|^2 = \|v\|\,\|v\|`),
          " (",
          ref("square_of_real_number_is_product"),
          " (",
          math(String.raw`r \to \|v\|`),
          ")) is a product of positive real numbers (",
          ref("real_product_of_positives_is_positive"),
          "), so ",
          math(String.raw`\|v\|^2 > 0`),
          ".",
        ],
        [
          "By ",
          ref("epsilon_real_fixes_sum_of_vector_and_its_image"),
          " (",
          math(String.raw`u \to u`),
          "), ",
          math(String.raw`\varepsilon_{\mathbb{R}}v = v`),
          ". From this and ",
          math(String.raw`v \neq 0`),
          ", by ",
          ref("real_matrix_fixed_vector_stays_fixed_after_normalization"),
          " (",
          math(String.raw`n \to d,\ P \to \varepsilon_{\mathbb{R}},\ v \to v`),
          "), ",
          math(String.raw`\varepsilon_{\mathbb{R}}\hat{v} = \hat{v}`),
          ". ",
          "Together with ",
          math(String.raw`\|\hat{v}\| = 1`),
          ", by ",
          ref("def_sector_rayleigh_sup"),
          " (",
          math(String.raw`x \to \hat{v}`),
          "), ",
          math(String.raw`\hat{v}^\top W_{\mathbb{R}}\hat{v} \in \mathcal{R}_+`),
          ".",
        ],
        [
          "By ",
          ref("norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four"),
          " (",
          math(String.raw`u \to u`),
          "; ",
          math(String.raw`\|u\| = 1`),
          " is from the preparation above), ",
          math(String.raw`\|v\|^2 \leq 4`),
          ". ",
          "Since ",
          math(String.raw`0 < \|v\|^2 \leq 4`),
          ", and taking reciprocals of positive numbers in ",
          math(String.raw`\mathbb{R}`),
          " reverses the order, ",
          math(String.raw`\frac{1}{\|v\|^2} \geq \frac{1}{4}`),
          ".",
        ],
        [
          "By ",
          ref("W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice"),
          " (",
          math(String.raw`u \to u`),
          "; ",
          math(String.raw`u_k \geq 0`),
          " is from the preparation above), ",
          math(String.raw`v^\top W_{\mathbb{R}}v \geq 2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)`),
          ".",
        ],
        [
          "By ",
          ref("real_bilinear_value_with_nonnegative_entries_is_nonnegative"),
          " (",
          math(String.raw`n \to d,\ P \to W_{\mathbb{R}},\ x \to u,\ y \to u`),
          "; the nonnegativity of the entries is from the preparation above), ",
          math(String.raw`u^\top W_{\mathbb{R}}u \geq 0`),
          ", and multiplying by ",
          math(String.raw`2 > 0`),
          " gives ",
          math(String.raw`2\,\bigl(u^\top W_{\mathbb{R}}u\bigr) \geq 0`),
          ".",
        ],
      ]),
      paragraph(["Using these,"]),
      displayMath(String.raw`\begin{aligned}
\Lambda^{(1/2)}_{M_{\mathrm{col}}}
&= c_+(M_{\mathrm{col}})
  &&\bigl(\because\ \blkref{c_plus_equals_Lambda_half_integer}\bigr)\\
&\geq \hat{v}^\top W_{\mathbb{R}}\hat{v}
  &&\bigl(\because\ \blkref{def_sector_rayleigh_sup}\ \text{:}\ c_+(M_{\mathrm{col}}) = \sup\mathcal{R}_+\ \text{is an upper bound of}\ \mathcal{R}_+\ \text{and, by the preparation,}\ \hat{v}^\top W_{\mathbb{R}}\hat{v} \in \mathcal{R}_+\bigr)\\
&= \frac{v^\top W_{\mathbb{R}}v}{\|v\|^2}
  &&\bigl(\because\ \blkref{real_bilinear_value_of_normalized_vector}\ (n \to d,\ P \to W_{\mathbb{R}},\ v \to v)\bigr)\\
&\geq \frac{2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)}{\|v\|^2}
  &&\bigl(\because\ \text{dividing both sides of}\ v^\top W_{\mathbb{R}}v \geq 2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)\ \text{from the preparation by the positive number}\ \|v\|^2\ \text{}\bigr)\\
&\geq \frac{2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)}{4}
  &&\bigl(\because\ \text{multiplying both sides of}\ \tfrac{1}{\|v\|^2} \geq \tfrac{1}{4}\ \text{from the preparation by the nonnegative number}\ 2\,\bigl(u^\top W_{\mathbb{R}}u\bigr)\ \text{}\bigr)\\
&= \frac{u^\top W_{\mathbb{R}}u}{2}
  &&\bigl(\because\ \mathbb{R}\ \text{: cancellation}\bigr)\\
&\geq \frac{x^\top W_{\mathbb{R}}x}{2}
  &&\bigl(\because\ \text{dividing both sides of}\ x^\top W_{\mathbb{R}}x \leq u^\top W_{\mathbb{R}}u\ \text{from the preparation by the positive number}\ 2\ \text{}\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
x^\top W_{\mathbb{R}}x
&= 2 \cdot \frac{x^\top W_{\mathbb{R}}x}{2}
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\bigr)\\
&\leq 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}
  &&\bigl(\because\ \text{multiplying both sides of}\ \tfrac{x^\top W_{\mathbb{R}}x}{2} \leq \Lambda^{(1/2)}_{M_{\mathrm{col}}}\ \text{from the chain above by the positive number}\ 2\ (\blkref{real_zero_less_than_two})\ \text{}\bigr)
\end{aligned}`),
      paragraph([
        ". ",
        "Since ",
        math(String.raw`x`),
        " was an arbitrary element of ",
        math(String.raw`\mathbb{R}^{d}`),
        " satisfying ",
        math(String.raw`\|x\| = 1`),
        ", ",
        math(String.raw`2\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " is an upper bound of ",
        math(String.raw`\mathcal{R}`),
        " of ",
        ref("def_rayleigh_sup"),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
c(M_{\mathrm{col}})
&= \sup\mathcal{R}
  &&\bigl(\because\ \blkref{def_rayleigh_sup}\bigr)\\
&\leq 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}
  &&\bigl(\because\ \text{the supremum is the least of the upper bounds, and}\ 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}\ \text{is an upper bound of}\ \mathcal{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: Step 2 の準備の u ≠ 0 を、matrix_norm_triangle_inequality (1) の K^d 版（本文に証明が書かれていない）の ‖u‖ = 0 ⟺ u = 0 から出す書き方から、主張 unit_norm_vector_is_nonzero（d → d、x → u）を引く形にした（値は不変）。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章のゴールの式の Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M を主張するブロックが無かったため、onsager_exact_solution の証明の Step 2（下からの評価）・Step 3（上からの評価）を、内容を変えずにこの主張の証明の Step 1・Step 2 として独立させた。Step の番号と、それを指す「Step 3 の x の取り方」を「Step 2 の x の取り方」に直しただけで、式と根拠は変えていない。",
        "上からの評価（Step 2）の係数 2 は最良ではない（数値では c(M) = c_+(M) が全パラメータで成り立つ。sagemath/check/053_claim_even_sector_closing/check_05 (3')）。しかし 1/M を掛けて M → ∞ とすると log 2 / M → 0 で消えるため、Onsager の表式を出すにはこの粗い評価で十分である。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: Step 2 を、複素行列 W・ε を実数のベクトルに掛ける同一視をやめ、def_W_real の W_ℝ・def_epsilon_real の ε_ℝ で書き直した。散文で済ませていた各行（三角不等式による x^⊤Wx ≤ u^⊤Wu、‖u‖ = ‖x‖、εv = v、v ≠ 0、‖v‖^2 ≤ 4、v^⊤Wv ≥ 2u^⊤Wu、v̂ の ε_ℝv̂ = v̂・‖v̂‖ = 1、二次形式の斉次性、u^⊤Wu ≥ 0）を、それぞれを主張として足したブロックを 1 つずつ引く準備に置き換え、v̂ を def_sector_rayleigh_sup のいまの集合の条件 ε_ℝx = x、‖x‖ = 1 で 𝓡_+ に入れた。最後に x^⊤W_ℝx ≤ 2Λ^{(1/2)} から上限の比較を書いた。主張と論法は不変。",
        "数値検証: sagemath/check/c_between_Lambda_half_and_twice_Lambda_half（Step 1・Step 2 の各行）。sagemath/check/053_claim_even_sector_closing/check_05 の (1)〜(3) は 2026-11-07 より前の Step 2（複素行列 W・ε の形）を確かめたもので、いまの Step 2 の各行の検算ではない。",
        "2026-12-10: c_-(M) の値に依存しない評価を採った理由と、高温側の比 c_-(M)/Λ^{(0)}_M = 0.1102 の記録を、この注記からノート note_column_limit_and_closed_form_claim_c_between_Lambda_half_and_twice_Lambda_half_ratio_of_c_minus へ移し、比を value_of_max_odd_sector_eigenvalue_of_V_minus の exp(−e(0)) で説明する形にした。正しさに要らない注記なので本文には置かない。主張・証明は変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: Step 2 の準備の二乗をその場の ‖v‖^2 := ‖v‖‖v‖ から def_power_of_real_number の冪に替え、‖v‖^2 = ‖v‖‖v‖ を square_of_real_number_is_product で引く形にした（記号の濫用の解消）。",
      ],
    },
  },

  {
    id: "closing_010_theorem_onsager_exact_solution",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 12 },
    title: { text: "Exact solution of the two-dimensional Ising model (Onsager's free energy)" },
    labels: ["onsager_exact_solution"],
    lean: ["Ising2D.onsager_exact_solution_unconditional"],
    statement: [
      paragraph([
        "Fix the coupling constants ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ". For the ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " with the number of columns ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " and the number of rows ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " of ",
        ref("def_lattice_size"),
        ",",
      ]),
      displayMath(
        String.raw`\lim_{M_{\mathrm{col}}\to\infty}\ \lim_{N_{\mathrm{row}}\to\infty}
\frac{1}{M_{\mathrm{col}}\,N_{\mathrm{row}}}\log Z(K_1,K_2)
= \frac{1}{2}\log\left(2\sinh 2K_2\right)
+ \frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta`,
      ),
      paragraph([
        "holds. Here",
      ]),
      displayMath(
        String.raw`\gamma(\theta)
= \mathrm{arccosh}\!\left(\cosh 2K_1\cosh 2K_2^*
- \sinh 2K_1\sinh 2K_2^*\cos\theta\right)`,
      ),
      paragraph([
        "(",
        ref("def_gamma_theta"),
        "), and this is Onsager's expression for the free energy.",
      ]),
    ],
    proof: [
      paragraph([
        "First, for any ", math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", by ", ref("limit_of_log_Z_in_N_row"), ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\lim_{N_{\mathrm{row}}\to\infty}
\frac{1}{M_{\mathrm{col}}\,N_{\mathrm{row}}}\log Z(K_1,K_2)
&=\frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})
&&\bigl(\because\ \blkref{limit_of_log_Z_in_N_row}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Next we read the two-sided estimate of ", ref("c_between_Lambda_half_and_twice_Lambda_half"),
        ".",
      ]),
      displayMath(
        String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}
\leq c(M_{\mathrm{col}})
\leq 2\Lambda^{(1/2)}_{M_{\mathrm{col}}}
\qquad\bigl(\because\ \blkref{c_between_Lambda_half_and_twice_Lambda_half}\bigr)`,
      ),
      paragraph([
        "The three quantities are positive real numbers (",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}>0`),
        " follows from ",
        math(String.raw`2\sinh 2K_2>0`),
        ", which holds by ",
        math(String.raw`K_2>0`),
        " and (3) of ",
        ref("cosh_sinh_basic_properties"),
        ", the positivity of ",
        math(String.raw`\exp`),
        " (",
        ref("real_exp_positive"),
        "), and the positivity of a product of positive real numbers (",
        ref("real_product_of_positives_is_positive"),
        "); the other two follow from the preceding two-sided estimate). By the monotonicity of the real logarithm and division by the positive integer ",
        math(String.raw`M_{\mathrm{col}}`), ". The upper bound follows in two steps:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\log c(M_{\mathrm{col}})
&\leq \log\bigl(2\Lambda^{(1/2)}_{M_{\mathrm{col}}}\bigr)
&&\bigl(\because\ \blkref{real_log_strictly_increasing}\text{ (both sides are equal in the case of equality) and the two-sided estimate above}\bigr)\\
\log\bigl(2\Lambda^{(1/2)}_{M_{\mathrm{col}}}\bigr)
&=\log 2+\log\Lambda^{(1/2)}_{M_{\mathrm{col}}}
&&\bigl(\because\ \blkref{real_log_of_product}\text{; }\blkref{real_zero_less_than_two}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Therefore,",
      ]),
      displayMath(
        String.raw`\frac{1}{M_{\mathrm{col}}}\log\Lambda^{(1/2)}_{M_{\mathrm{col}}}
\leq\frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})
\leq\frac{1}{M_{\mathrm{col}}}\log\Lambda^{(1/2)}_{M_{\mathrm{col}}}
+\frac{\log 2}{M_{\mathrm{col}}}
\qquad\bigl(\because\ \text{the two steps above, }\blkref{real_log_strictly_increasing}\text{ (both sides are equal in the case of equality), }M_{\mathrm{col}}>0\text{, and, by }\blkref{real_inverse_of_positive_is_positive}\text{, }1/M_{\mathrm{col}}>0\bigr)`,
      ),
      paragraph([
        "Here ", math(String.raw`(\log 2)/M_{\mathrm{col}}\to0`),
        ". Using ", ref("onsager_free_energy_expression"),
        " with ", math(String.raw`\delta=\tfrac12`), " and applying the sandwich bounds, we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\lim_{M_{\mathrm{col}}\to\infty}\lim_{N_{\mathrm{row}}\to\infty}
\frac{1}{M_{\mathrm{col}}N_{\mathrm{row}}}\log Z(K_1,K_2)
&=\lim_{M_{\mathrm{col}}\to\infty}\frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})
&&\bigl(\because\ \blkref{limit_of_log_Z_in_N_row}\bigr)\\
&=\lim_{M_{\mathrm{col}}\to\infty}\frac{1}{M_{\mathrm{col}}}\log\Lambda^{(1/2)}_{M_{\mathrm{col}}}
&&\bigl(\because\ \text{the preceding two-sided estimate and }(\log2)/M_{\mathrm{col}}\to0\bigr)\\
&=\frac12\log\left(2\sinh 2K_2\right)
+\frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta
&&\bigl(\because\ \blkref{onsager_free_energy_expression}\text{ with }\delta=\tfrac12\text{ substituted}\bigr).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "数値検証: sagemath/check/053_claim_even_sector_closing/check_05（M=2,3,4,5 で c(M) = max(c_+,c_-) と W の最大固有値の一致、Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M、および M を大きくしたときの (1/M) log Λ^{(1/2)}_M の Onsager 積分への収束）。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章へ移した。証明の Step 2（下からの評価）と Step 3（上からの評価）を、内容を変えずに主張 c_between_Lambda_half_and_twice_Lambda_half の証明の Step 1・Step 2 へ移し、ここではそれを引く。旧 Step 4 を Step 3 にした。",
        "2026-12-11: 主張の冒頭の「partition_function_via_transfer_matrix と同じ設定（結合定数 K_1, K_2 ∈ ℝ_{>0}）のもとで」をやめ、設定（K_1, K_2 ∈ ℝ_{>0}、def_lattice_size の列数 M_col ∈ ℤ_{≥2} と行数 N_row ∈ ℤ_{≥1}、def_partition_function_2d_ising の Z(K_1,K_2)）を直接書いた。列数を ℤ_{≥2} としたのは、証明が引く limit_of_log_Z_in_N_row の範囲に合わせたためである。主張の値と証明は変えていない。",
      ],
    },
  },

  {
    id: "column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit",
    kind: "claim",
    standing: "mainTheorem",
    title: {
      tex: String.raw`\lim_{M_{\mathrm{col}}\to\infty}\lim_{N_{\mathrm{row}}\to\infty}\frac{1}{M_{\mathrm{col}}N_{\mathrm{row}}}\log Z\text{: its closed form}`,
    },
    labels: ["c_plus_value_c_sandwich_and_double_limit_of_log_Z"],
    lean: ["Ising2D.c_plus_value_c_sandwich_and_double_limit_of_log_Z"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " (because the domain of ",
        ref("def_partition_function_2d_ising"),
        " is ",
        math(String.raw`\mathbb{R}_{>0}\times\mathbb{R}_{>0}`),
        "). ",
        "For ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " (depending on the number of rows ",
        math(String.raw`N_{\mathrm{row}}`),
        " and the number of columns ",
        math(String.raw`M_{\mathrm{col}}`),
        "), and ",
        math(String.raw`\gamma(\theta) = \mathrm{arccosh}\!\left(\cosh 2K_1\cosh 2K_2^* - \sinh 2K_1\sinh 2K_2^*\cos\theta\right) \in \mathbb{R}`),
        " of ",
        ref("def_gamma_theta"),
        " (",
        math(String.raw`\theta \in \mathbb{R}`),
        ") satisfy the following.",
      ]),
      list([
        [
          math(String.raw`\text{(3)}\quad \lim_{M_{\mathrm{col}}\to\infty}\ \lim_{N_{\mathrm{row}}\to\infty}\frac{1}{M_{\mathrm{col}}\,N_{\mathrm{row}}}\log Z(K_1,K_2) = \frac{1}{2}\log\left(2\sinh 2K_2\right) + \frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta`),
          " (",
          math(String.raw`\log`),
          " is the real logarithm on positive real numbers, and the values of both sides live in ",
          math(String.raw`\mathbb{R}`),
          "; escape via the real logarithm, limits, and Riemann integration. The integral is used only at the place described in ",
          ref("remark_real_analysis_escape_point"),
          ")",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(3) This is exactly ",
        ref("onsager_exact_solution"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、M→∞ の極限と閉形式の章のゴールの式（c_+(M) = Λ^{(1/2)}_M、Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M、2 重極限の閉形式）を一つの主張として立てた。既存の主張 c_plus_equals_Lambda_half_integer・c_between_Lambda_half_and_twice_Lambda_half・onsager_exact_solution を並べるだけで、新しい証明は無い。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: def_sector_rayleigh_sup の 𝓡_+ の条件を x ∈ ℝ^{2^{M_col}}、ε_ℝx = x に述べ直したのに合わせ、(1) の集合の条件を同じ形にした。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: def_sector_rayleigh_sup の 𝓡_+ の値を W_ℝ の二次形式 x^⊤W_ℝx に述べ直したのに合わせ、(1) の集合の値を x^⊤W_ℝx にした。主張の記号の一覧から (1) が使わなくなった W（def_symmetrized_transfer_matrix）と 𝓕^{(+)}（def_even_eigenvectors_of_epsilon）を外し、(1) が使う W_ℝ（def_W_real）・ε_ℝ（def_epsilon_real）と、積 ε_ℝx（def_real_matrix_vector_product）・二次形式 x^⊤W_ℝx（def_real_bilinear_value）・ノルム ‖x‖（def_matrix_norm）の出どころを書いた。値と主張は不変。",
        "2026-12-13: どのブロックも使わない (1)（c_+(M) = Λ^{(1/2)}_M）と (2)（Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M）と、その証明の段、(1)(2) だけが使う記号 W_ℝ・ε_ℝ・ε_ℝx・x^⊤W_ℝx・‖x‖・c(M)・c_+(M)・Λ^{(1/2)}_M の出どころの句を、参照用ノート note_column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit_unused_items_c_plus_and_sandwich へ移した（ゴール台帳の本文の段のルール「本文に置くもの」）。題を (3) の 2 重極限の閉形式だけにした。(3) の番号は変えていない。",
      ],
    },
  },
]);
