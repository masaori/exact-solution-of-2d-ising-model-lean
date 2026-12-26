import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "heading_exp_linear_map",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 4 },
    title: { text: "exp of linear maps" },
    labels: [],
  },
  {
    id: "exp_linear_map_000a_definition_real_exp_series",
    kind: "definition",
    title: { text: "Partial sums, limit and remainder of the exponential series of a nonnegative real number" },
    labels: ["def_real_exp_series"],
    lean: ["Ising2D.nonnegRealExpPartialSum", "Ising2D.nonnegRealExpSeriesSum", "Ising2D.nonnegRealExpRemainder"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`a \in \mathbb{R}_{\ge 0}`),
        ", and for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        " define",
      ]),
      displayMath(
        String.raw`E_N(a) := \sum_{m=0}^{N}\frac{a^m}{m!}
\qquad (a^0 := 1,\ 0! := 1)`,
      ),
      paragraph([
        "When the real sequence ",
        math(String.raw`(E_N(a))_{N\ge 0}`),
        " converges, its limit is written ",
        math(String.raw`E(a) := \sum_{m=0}^{\infty}\frac{a^m}{m!}`),
        ", and for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        " the remainder is defined by ",
        math(String.raw`R_N(a) := E(a)-E_N(a)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 real_exp_series_converges の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "exp_linear_map_000a_claim_real_exp_series_converges",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 1 },
    title: { text: "Convergence of the exponential series of a nonnegative real number" },
    labels: ["real_exp_series_converges"],
    lean: ["Ising2D.real_exp_series_converges"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`a \in \mathbb{R}_{\ge 0}`),
        ", and for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        " use ",
        ref("def_real_exp_series"),
        " ",
        math(String.raw`E_N(a)`),
        ". Then the following hold.",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`(E_N(a))_{N\ge 0}`),
          " is monotonically nondecreasing and bounded above, and it converges. Hence the ",
          ref("def_real_exp_series"),
          " limit ",
          math(String.raw`E(a) = \sum_{m=0}^{\infty}\frac{a^m}{m!}`),
          " and remainder ",
          math(String.raw`R_N(a)`),
          " are defined.",
        ],
        [
          "(2) For every ",
          math(String.raw`N`),
          ", ",
          math(String.raw`E_N(a)\le E(a)`),
          ".",
        ],
        [
          "(3) The remainder ",
          math(String.raw`R_N(a) = E(a)-E_N(a)`),
          " is nonnegative and ",
          math(String.raw`R_N(a)\to 0\ (N\to\infty)`),
          ". Moreover, for ",
          math(String.raw`p,q\in\mathbb{Z}_{\ge 1},\ p\le q`),
          ", ",
          math(String.raw`\sum_{m=p}^{q}\dfrac{a^m}{m!}\le R_{p-1}(a)`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Step 1: the sequence is monotonically nondecreasing. Since ",
        math(String.raw`a\ge 0`),
        " and ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(m!)\ge 0`),
        " (",
        ref("inclusion_zz_to_rr_is_monotone_on_nonnegatives"),
        "), each term satisfies ",
        math(String.raw`a^m/m!\ge 0`),
        ", so taking the difference of the ",
        ref("def_real_exp_series"),
        " partial sums ",
        math(String.raw`E_N(a)`),
        " gives",
      ]),
      displayMath(
        String.raw`E_{N+1}(a)-E_N(a)=\frac{a^{N+1}}{(N+1)!}\ge 0`,
      ),
      paragraph([
        "Step 2: the sequence is bounded above. By the Archimedean property we can take ",
        math(String.raw`m_0\in\mathbb{Z}_{\ge 1}`),
        " with ",
        math(String.raw`m_0\ge 2a`),
        ". For ",
        math(String.raw`m\ge m_0`),
        " we have ",
        math(String.raw`m+1>m_0\ge 2a`),
        ", that is, ",
        math(String.raw`a/(m+1)\le 1/2`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{a^{m+1}}{(m+1)!}
&= \frac{a}{m+1}\cdot\frac{a^m}{m!}
&&\bigl(\because\ (m+1)! = (m+1)\cdot m!\text{; }\blkref{inclusion_zz_to_rr_preserves_product}\bigr)\\
&\le \frac{1}{2}\cdot\frac{a^m}{m!}
&&\bigl(\because\ a/(m+1)\le 1/2 \text{ and } a^m/m!\ge 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Repeating this by induction on ",
        math(String.raw`k`),
        " gives, for ",
        math(String.raw`k\in\mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\frac{a^{m_0+k}}{(m_0+k)!}\le\left(\frac{1}{2}\right)^k\frac{a^{m_0}}{m_0!}`,
      ),
      paragraph([
        "(For ",
        math(String.raw`k=0`),
        " this is an equality. To pass from ",
        math(String.raw`k`),
        " to ",
        math(String.raw`k+1`),
        ", apply the inequality above to ",
        math(String.raw`m=m_0+k\ (\ge m_0)`),
        " (",
        ref("inclusion_zz_to_rr_preserves_sum_of_nonnegatives"),
        ").) Hence, for ",
        math(String.raw`N\ge m_0`),
        ", by the formula for the sum of a geometric sequence,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{m=m_0}^{N}\frac{a^m}{m!}
&\le \frac{a^{m_0}}{m_0!}\sum_{k=0}^{N-m_0}\left(\frac{1}{2}\right)^k
&&\bigl(\because\ \text{applying the preceding estimate } a^{m_0+k}/(m_0+k)!\le (1/2)^k a^{m_0}/m_0! \text{ to each term}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}\text{, }\blkref{finite_sum_of_real_scalar_multiples}\bigr)\\
&= \frac{a^{m_0}}{m_0!}\left(2-\left(\frac{1}{2}\right)^{N-m_0}\right)
&&\bigl(\because\ \text{the formula for the sum of a geometric sequence}\bigr)\\
&\le \frac{2a^{m_0}}{m_0!}
&&\bigl(\because\ (1/2)^{N-m_0}\ge 0\text{; }1/2>0\text{ by }\blkref{real_zero_less_than_two}\text{, }\blkref{real_inverse_of_positive_is_positive}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Therefore, for ",
        math(String.raw`N\ge m_0`),
        ", ",
        math(String.raw`E_N(a)\le E_{m_0-1}(a)+\dfrac{2a^{m_0}}{m_0!}=:C`),
        ". For ",
        math(String.raw`N<m_0`),
        ", Step 1 gives ",
        math(String.raw`E_N(a)\le E_{m_0-1}(a)\le C`),
        ". Hence ",
        math(String.raw`(E_N(a))`),
        " is bounded above by ",
        math(String.raw`C`),
        ".",
      ]),
      paragraph([
        "Step 3: (1). A monotonically nondecreasing sequence of real numbers that is bounded above converges (by the completeness of ",
        math(String.raw`\mathbb{R}`),
        "; see ",
        ref("set_and_algebra_notation"),
        "). Hence the ",
        ref("def_real_exp_series"),
        " limit ",
        math(String.raw`E(a)=\lim_{N\to\infty}E_N(a)`),
        " exists.",
      ]),
      paragraph([
        "Step 4: (2). The limit of a monotonically nondecreasing convergent sequence is its supremum, so for every ",
        math(String.raw`N`),
        ", ",
        math(String.raw`E_N(a)\le E(a)`),
        ".",
      ]),
      paragraph([
        "Step 5: (3). By (2), ",
        math(String.raw`R_N(a)=E(a)-E_N(a)\ge 0`),
        ", and since ",
        math(String.raw`E_N(a)\to E(a)`),
        ", ",
        math(String.raw`R_N(a)\to 0`),
        ". Also, for ",
        math(String.raw`1\le p\le q`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{m=p}^{q}\frac{a^m}{m!}
&= E_q(a)-E_{p-1}(a)
&&\bigl(\because\ \blkref{def_real_exp_series}\ \text{:}\ E_N(a)=\sum_{m=0}^{N}a^m/m! \text{, taking the difference of two of these}\bigr)\\
&\le E(a)-E_{p-1}(a)
&&\bigl(\because\ (2)\bigr)\\
&= R_{p-1}(a)
&&\bigl(\because\ \blkref{def_real_exp_series}\ \text{:}\ R_N(a)=E(a)-E_N(a)\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。exp 級数の収束（labels: exp_converges）と" +
          "可換行列の exp 積公式（labels: theorem_exp_product）の証明が土台として使う" +
          "実数の指数級数の収束と剰余評価を、章の冒頭に置いた。",
        "2026-09-01 の式変形統一で、三本の鎖に行中の \\quad(\\because …) で置かれていた根拠 8 行を、" +
          "他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・根拠は変えていない。",
      ],
    },
  },
  {
    id: "exp_linear_map_000b_definition_matrix_exp_partial_sum",
    kind: "definition",
    title: { text: "Partial sums of the exp series of a matrix" },
    labels: ["def_matrix_exp_partial_sum"],
    lean: ["Ising2D.matrixExpPartialSumComplex", "Ising2D.matrixExpPartialSumReal"],
    statement: [
      paragraph(["The matrix product is that of ", ref("mat_mult"), ", and the inclusion used when real coefficients are treated as complex numbers is that of ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        ". Put ",
        math(String.raw`A^0 := I`),
        " (the identity matrix), and for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        " define",
      ]),
      displayMath(String.raw`S_N(A) := \sum_{m=0}^{N}\frac{1}{m!}A^m \in \mathrm{Mat}(n,K)`),
      paragraph(["These are the partial sums of the exp series."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 matrix_exp_series_converges の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "exp_linear_map_claim_matrix_power_norm_bound",
    kind: "claim",
    title: { text: "The norm of a matrix power is at most the power of the norm" },
    labels: ["matrix_power_norm_bound"],
    lean: ["Ising2D.norm_matrix_pow_le"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        "; the norm is that of ",
        ref("def_matrix_norm"),
        ", and the power ",
        math(String.raw`A^m`),
        " is the product of ",
        math(String.raw`m`),
        " copies of ",
        math(String.raw`A`),
        " under the product of ",
        ref("mat_mult"),
        " (",
        math(String.raw`A^{m+1}=A^mA`),
        "). For ",
        math(String.raw`m \in \mathbb{Z}_{\ge 1}`),
        ",",
      ]),
      displayMath(String.raw`\|A^m\|\le\|A\|^m`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m=1`),
        " it is an equality. If it holds for ",
        math(String.raw`m`),
        ", then by ",
        ref("matrix_norm_submultiplicativity"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A^{m+1}\|
&= \|A^m A\|
&&\bigl(\because\ A^{m+1}=A^m A\bigr) \\
&\le \|A^m\|\cdot\|A\|
&&\bigl(\because\ \text{submultiplicativity of the norm}\bigr) \\
&\le \|A\|^m\cdot\|A\|
&&\bigl(\because\ \text{induction hypothesis and}\ \|A\| \ge 0\text{. }\blkref{matrix_norm_triangle_inequality}\ (1)\bigr) \\
&= \|A\|^{m+1}
&&\bigl(\because\ \text{definition of powers}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: matrix_exp_series_converges の証明の中の Step 1（m ≥ 1 で ‖A^m‖ ≤ ‖A‖^m）を、matrix_exp_series_converges・theorem_exp_product が使うので主張にした。証明は Step 1 の段をそのまま写した。",
      ],
    },
  },
  {
    id: "exp_linear_map_000b_claim_matrix_exp_series_converges",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 1 },
    title: { text: "The exp series of a matrix converges in norm" },
    labels: ["matrix_exp_series_converges"],
    lean: ["Ising2D.matrix_exp_series_converges", "Ising2D.summable_norm_matrix_exp_term"],
    statement: [
      paragraph(["The matrix product is that of ", ref("mat_mult"), ", and the inclusion used when real coefficients are treated as complex numbers is that of ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        ", and let the norm and convergence be those of ",
        ref("def_matrix_norm"),
        ". For the ",
        ref("def_matrix_exp_partial_sum"),
        " partial sums ",
        math(String.raw`S_N(A) \in \mathrm{Mat}(n,K)`),
        " (",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        "), the following hold.",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}A^m := \lim_{N\to\infty}S_N(A)`),
          " exists in ",
          math(String.raw`\mathrm{Mat}(n,K)`),
          ".",
        ],
        [
          "(2) Putting ",
          math(String.raw`M_A := \|I\| + E(\|A\|)`),
          " (where ",
          math(String.raw`E`),
          " is the limit of ",
          ref("def_real_exp_series"),
          ", which exists by ",
          ref("real_exp_series_converges"),
          " (1)), we have ",
          math(String.raw`\|S_N(A)\| \le M_A`),
          " for every ",
          math(String.raw`N`),
          ", and ",
          math(String.raw`\left\|\sum_{m=0}^{\infty}\frac{1}{m!}A^m\right\| \le M_A`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Step 1: for ",
        math(String.raw`m\ge 1`),
        ", ",
        math(String.raw`\|A^m\|\le\|A\|^m`),
        " (",
        ref("matrix_power_norm_bound"),
        ").",
      ]),
      paragraph([
        "Step 2: convergence of the real series ",
        math(String.raw`\sum_{m=0}^{\infty}\left\|\frac{1}{m!}A^m\right\|`),
        ". By ",
        ref("matrix_norm_triangle_inequality"),
        " (2), ",
        math(String.raw`\left\|\frac{1}{m!}A^m\right\|=\frac{1}{m!}\|A^m\|`),
        " (since ",
        math(String.raw`1/m!>0`),
        " (", ref("real_inverse_of_positive_is_positive"), "), ",
        math(String.raw`|1/m!|=1/m!`),
        " (", ref("abs_basic_properties"), " (5))",
        "), so by Step 1,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{m=0}^{N}\left\|\frac{1}{m!}A^m\right\|
&= \|I\| + \sum_{m=1}^{N}\frac{\|A^m\|}{m!}
&&\bigl(\because\ m=0 \text{: the term is } \|A^0\|=\|I\| \text{; the other terms by the equality above}\bigr) \\
&\le \|I\| + \sum_{m=1}^{N}\frac{\|A\|^m}{m!}
&&\bigl(\because\ \text{Step 1}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}\text{, }\blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\ (a \to 0,\ b \to m!)\bigr) \\
&= \|I\| + \bigl(E_N(\|A\|) - 1\bigr)
&&\bigl(\because\ \blkref{def_real_exp_series}\ \text{:}\ E_N(a)\ \text{as defined there}\ (a \to \|A\| \in \mathbb{R}_{\ge 0},\ \blkref{def_matrix_norm})\ \text{, in which the term for}\ m=0\ \text{is}\ \|A\|^0/0! = 1\text{. For }N=0\ \text{the sum on the left is the empty sum}\ 0\ \text{and}\ E_0(\|A\|)-1=0\bigr) \\
&\le \|I\| + E_N(\|A\|)
&&\bigl(\because\ 1 \ge 0\ \text{gives}\ E_N(\|A\|) - 1 \le E_N(\|A\|)\bigr) \\
&\le \|I\| + E(\|A\|)
&&\bigl(\because\ \blkref{real_exp_series_converges}\ (2)\ (a \to \|A\|)\bigr) \\
&= M_A
&&\bigl(\because\ M_A \text{: definition}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "This real series has nonnegative terms, so its partial sums are monotonically nondecreasing, and since they are now bounded above by ",
        math(String.raw`M_A`),
        ", it converges (completeness of ",
        math(String.raw`\mathbb{R}`),
        ").",
      ]),
      paragraph([
        "Step 3: (1). By Step 2 and ",
        ref("matrix_completeness"),
        " (2) (the absolute convergence test), ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}A^m`),
        " converges in ",
        math(String.raw`\mathrm{Mat}(n,K)`),
        ".",
      ]),
      paragraph([
        "Step 4: (2). For the finite sum,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|S_N(A)\|
&\le \sum_{m=0}^{N}\left\|\frac{1}{m!}A^m\right\|
&&\bigl(\because\ \blkref{matrix_norm_triangle_inequality}\ (3)\ \text{applied repeatedly}\bigr) \\
&\le M_A
&&\bigl(\because\ \text{the estimate of Step 2}\bigr)
\end{aligned}`,
      ),
      paragraph(["holds. For the infinite sum,"]),
      displayMath(
        String.raw`\begin{aligned}
\left\|\sum_{m=0}^{\infty}\frac{1}{m!}A^m\right\|
&\le \sum_{m=0}^{\infty}\left\|\frac{1}{m!}A^m\right\|
&&\bigl(\because\ \blkref{matrix_completeness}\ (2)\ \text{, second half}\bigr) \\
&\le M_A
&&\bigl(\because\ \text{the estimate of Step 2}\bigr)
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。原文の exp 級数の収束（labels: exp_converges）は" +
          "「各点収束」だけを主張しているが、可換行列の exp 積公式（labels: theorem_exp_product）の証明は" +
          "Mat(n,K) におけるノルム収束を必要とするため、独立した主張として切り出した。",
        "2026-09-01 の式変形統一で、四本の鎖に行中の \\quad (\\because …) で置かれていた根拠 12 行を、" +
          "他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・根拠は変えていない。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 式変形の後に置いていた、引いたブロックを挙げる段落を削り、その行の (∵ …) で名前だけで書いていた根拠を \\blkref{<ラベル>} に替えた（docs/context/証明の書き方.md の「根拠は式変形の各行から引く。証明の末尾に参照の一覧を置かない」）。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: Step 2 の鎖の行 ‖I‖ + Σ_{m=1}^{N}‖A‖^m/m! ≤ ‖I‖ + E(‖A‖) は、real_exp_series_converges (2) が与える E_N(a) ≤ E(a) の左辺が m = 0 の項 1 を含むのに、その項を抜いた和を抑えるのに要る「1 ≥ 0 を落とす」段を書いていなかった。行を 3 段に割った。1 段目で Σ_{m=1}^{N}‖A‖^m/m! を E_N の定義（a → ‖A‖。‖A‖ ∈ ℝ_{≥0} は def_matrix_norm）で E_N(‖A‖) − 1 と書き（N = 0 では左の和は空の和 0 で E_0(‖A‖) − 1 = 0）、2 段目で 1 ≥ 0 より E_N(‖A‖) − 1 ≤ E_N(‖A‖)、3 段目で (2) により E_N(‖A‖) ≤ E(‖A‖) とした（鎖の両端は不変）。",
      ],
    },
  },
  {
    id: "exp_linear_map_001_theorem_exp_series_pointwise_converges",
    kind: "theorem",
    standing: "mainTheorem",
    origin: {
      path: "_old/typst/parts/003_線型写像のexp/000_theorem_線型写像のexpの級数が各点収束すること.typ",
      ordinal: 1,
    },
    title: { text: "Pointwise convergence of the exp series (action on column vectors, entries, linear maps on matrices)" },
    labels: ["exp_converges"],
    lean: ["Ising2D.exp_converges", "Ising2D.exp_converges_entry_of_tendsto"],
    statement: [
      paragraph(["The product of a matrix and a column vector is that of ", ref("mat_mult"), ", the square root of a nonnegative real number is that of ", ref("definition_of_sqrt_r_positive"), ", and the inclusion of real coefficients into the complex numbers is that of ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        " and ",
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        ", and let the norm and convergence be those of ",
        ref("def_matrix_norm"),
        ".",
      ]),
      paragraph([
        "(1) Let ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        " and put",
      ]),
      displayMath(
        String.raw`S_N := \sum_{m=0}^{N}\frac{1}{m!}A^m \in \mathrm{Mat}(n,K), \qquad
S := \sum_{m=0}^{\infty}\frac{1}{m!}A^m \in \mathrm{Mat}(n,K)`,
      ),
      paragraph([
        "(the existence of ",
        math(String.raw`S`),
        " follows from ",
        ref("matrix_exp_series_converges"),
        " (1)). Then the following hold.",
      ]),
      list([
        [
          "(1a) (Pointwise convergence of the action on column vectors) For every ",
          math(String.raw`v \in K^n`),
          ", ",
          math(String.raw`S_N v \to S v`),
          " holds in ",
          math(String.raw`K^n`),
          ".",
        ],
        [
          "(1b) (Entrywise convergence) For every ",
          math(String.raw`i, j \in \{1,\dots,n\}`),
          ", ",
          math(String.raw`(S_N)_{ij} \to S_{ij}`),
          ", that is, ",
          math(String.raw`\left|(S_N)_{ij}-S_{ij}\right| \to 0`),
          ".",
        ],
      ]),
      paragraph([
        "(2) Let ",
        math(String.raw`\Phi : \mathrm{Mat}(n,K) \to \mathrm{Mat}(n,K)`),
        " be a ",
        math(String.raw`K`),
        "-linear map; that is, for ",
        math(String.raw`Y, Z \in \mathrm{Mat}(n,K)`),
        " and ",
        math(String.raw`c \in K`),
        ", assume ",
        math(String.raw`\Phi(Y+Z)=\Phi(Y)+\Phi(Z)`),
        " and ",
        math(String.raw`\Phi(cY)=c\,\Phi(Y)`),
        ". For ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ", define the matrix unit ",
        math(String.raw`E^{(k,l)} \in \mathrm{Mat}(n,K)`),
        " by",
      ]),
      displayMath(
        String.raw`\left(E^{(k,l)}\right)_{ij} :=
\begin{cases} 1 & ((i,j)=(k,l)) \\ 0 & (\text{otherwise}) \end{cases}`,
      ),
      paragraph([", and put"]),
      displayMath(
        String.raw`c_{\Phi} := \sqrt{\sum_{k=1}^{n}\sum_{l=1}^{n}\left\|\Phi\!\left(E^{(k,l)}\right)\right\|^2}^{\,(\mathbb{R}_{\ge 0})}
\in \mathbb{R}_{\ge 0}`,
      ),
      paragraph([
        ". Also put ",
        math(String.raw`\Phi^0 := \mathrm{id}_{\mathrm{Mat}(n,K)}`),
        " and ",
        math(String.raw`\Phi^{m+1} := \Phi \circ \Phi^{m}`),
        " (",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        "). Then the following hold.",
      ]),
      list([
        [
          "(2a) For every ",
          math(String.raw`Y \in \mathrm{Mat}(n,K)`),
          ", ",
          math(String.raw`\|\Phi(Y)\| \le c_{\Phi}\,\|Y\|`),
          ".",
        ],
        [
          "(2b) For every ",
          math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
          ", ",
          math(String.raw`\Phi^m`),
          " is ",
          math(String.raw`K`),
          "-linear and ",
          math(String.raw`\|\Phi^m(Y)\| \le c_{\Phi}^{\,m}\,\|Y\|`),
          " (",
          math(String.raw`c_{\Phi}^{\,0}:=1`),
          ").",
        ],
        [
          "(2c) (Pointwise convergence) For every ",
          math(String.raw`Y \in \mathrm{Mat}(n,K)`),
          ", the partial sum ",
          math(String.raw`T_N(Y) := \sum_{m=0}^{N}\frac{1}{m!}\Phi^m(Y)`),
          " converges in ",
          math(String.raw`\mathrm{Mat}(n,K)`),
          ". Its limit is written ",
          math(String.raw`T(Y) := \sum_{m=0}^{\infty}\frac{1}{m!}\Phi^m(Y)`),
          ".",
        ],
        [
          "(2d) ",
          math(String.raw`T : \mathrm{Mat}(n,K) \to \mathrm{Mat}(n,K)`),
          " is a ",
          math(String.raw`K`),
          "-linear map.",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Below, ",
        math(String.raw`\|\cdot\|`),
        " and convergence are those of ",
        ref("def_matrix_norm"),
        " (the square root of the sum of the squares of the entries of ",
        math(String.raw`K^n`),
        " and of ",
        math(String.raw`\mathrm{Mat}(n,K)`),
        ").",
      ]),
      paragraph([
        "Step 1: the absolute value of an entry is at most the norm. For ",
        math(String.raw`B=(b_{ij})\in\mathrm{Mat}(n,K)`),
        " and ",
        math(String.raw`i,j\in\{1,\dots,n\}`),
        ", the sum of squares appearing in the definition of ",
        ref("def_matrix_norm"),
        " is a finite sum of nonnegative terms, and ",
        math(String.raw`|b_{ij}|^2`),
        " is one of its terms, so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|b_{ij}|^2
&\le \sum_{k=1}^{n}\sum_{l=1}^{n}|b_{kl}|^2
&&(\because\ \text{a finite sum of nonnegative terms is at least each of its terms}\text{. }\blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term})\\
&= \|B\|^2
&&(\because\ \text{definition of the norm and}\ \left(\sqrt{a}^{(\mathbb{R}_{\ge 0})}\right)^2=a)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`|b_{ij}|\ge 0`),
        " and ",
        math(String.raw`\|B\|\ge 0`),
        ", ",
        ref("nonnegative_real_order_from_squares"),
        " (the order of nonnegative real numbers from the order of their squares) gives",
      ]),
      displayMath(String.raw`|b_{ij}| \le \|B\| \qquad (i,j\in\{1,\dots,n\})`),
      paragraph([
        "Step 2: (1b). By ",
        ref("matrix_exp_series_converges"),
        " (1) and the definition of convergence in ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`\|S_N-S\|\to 0`),
        ". The difference of matrices is the entrywise difference, so ",
        math(String.raw`(S_N-S)_{ij}=(S_N)_{ij}-S_{ij}`),
        ", and applying Step 1 to ",
        math(String.raw`B=S_N-S`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \left|(S_N)_{ij}-S_{ij}\right|
&&(\because\ \text{the absolute value is nonnegative})\\
&= \left|(S_N-S)_{ij}\right|
&&(\because\ \text{the difference of matrices is the entrywise difference})\\
&\le \|S_N-S\|
&&(\because\ \text{applying Step 1 to}\ B=S_N-S\ \text{})
\end{aligned}`,
      ),
      paragraph([
        "The right-hand side converges to ",
        math(String.raw`0`),
        ", so ",
        math(String.raw`\left|(S_N)_{ij}-S_{ij}\right|\to 0`),
        ".",
      ]),
      paragraph([
        "Step 3: (1a). Fix ",
        math(String.raw`v\in K^n`),
        ". When ",
        math(String.raw`K=\mathbb{R}`),
        ", we read the entries of matrices and column vectors as elements of ",
        math(String.raw`\mathbb{C}`),
        " by the inclusion of ",
        math(String.raw`\mathbb{R}`),
        " into ",
        math(String.raw`\mathbb{C}`),
        ", which is injective (",
        ref("inclusion_rr_to_cc_is_injective"),
        ") and preserves sums and products, and apply the claims on computations with matrices over ",
        math(String.raw`\mathbb{C}`),
        ". The product of a matrix and a column vector satisfies distributivity, so ",
        math(String.raw`S_Nv-Sv=(S_N-S)v`),
        ", and by ",
        ref("matrix_norm_vector_bound"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \|S_Nv-Sv\|
&&(\because\ \text{the norm is nonnegative})\\
&= \|(S_N-S)v\|
&&(\because\ \text{distributivity of the product of a matrix and a column vector}\text{. }\blkref{matrix_difference_mul_vector})\\
&\le \|S_N-S\|\cdot\|v\|
&&(\because\ \text{the estimate of a column vector by the matrix norm})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\|v\|`),
        " is a nonnegative constant independent of ",
        math(String.raw`N`),
        ", and by Step 2 ",
        math(String.raw`\|S_N-S\|\to 0`),
        ", so the right-hand side converges to ",
        math(String.raw`0\cdot\|v\| = 0`),
        " (", ref("real_zero_times_is_zero"), "). Hence ",
        math(String.raw`\|S_Nv-Sv\|\to 0`),
        ", that is, ",
        math(String.raw`S_Nv\to Sv`),
        ".",
      ]),
      paragraph([
        "Step 4: expansion in matrix units. For ",
        math(String.raw`Y=(y_{kl})\in\mathrm{Mat}(n,K)`),
        ",",
      ]),
      displayMath(
        String.raw`Y=\sum_{k=1}^{n}\sum_{l=1}^{n}y_{kl}E^{(k,l)}`,
      ),
      paragraph([
        "holds. Fix ",
        math(String.raw`i, j \in \{1,\dots,n\}`),
        " and compute the ",
        math(String.raw`(i,j)`),
        " entry of the right-hand side. As a preparation, for ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        " put ",
        math(String.raw`t_{kl} := y_{kl}\left(E^{(k,l)}\right)_{ij} \in K`),
        ". If ",
        math(String.raw`(k,l) \neq (i,j)`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
t_{kl}
&= y_{kl}\left(E^{(k,l)}\right)_{ij}
&&\bigl(\because\ \text{how}\ t_{kl}\ \text{was put above}\bigr)\\
&= y_{kl}\cdot 0
&&\bigl(\because\ E^{(k,l)}\ \text{: its definition, the case}\ (i,j) \neq (k,l)\ \text{}\bigr)\\
&= 0
&&\bigl(\because\ K = \mathbb{R}\ \text{:}\ \blkref{real_times_zero_is_zero}\ (x \to y_{kl})\text{; }K = \mathbb{C}\ \text{:}\ \blkref{complex_times_zero_is_zero}\ (z \to y_{kl})\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
t_{ij}
&= y_{ij}\left(E^{(i,j)}\right)_{ij}
&&\bigl(\because\ \text{how}\ t_{kl}\ \text{was put above}\ (k \to i,\ l \to j)\bigr)\\
&= y_{ij}\cdot 1
&&\bigl(\because\ E^{(i,j)}\ \text{: its definition, the case}\ (i,j) = (k,l)\ \text{}\ (k \to i,\ l \to j)\bigr)\\
&= y_{ij}
&&\bigl(\because\ K = \mathbb{R}\ \text{:}\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to y_{ij})\ \text{ (}\blkref{set_and_algebra_notation}\text{); }K = \mathbb{C}\ \text{:}\ \blkref{complex_numbers_form_a_field}\ \text{, the multiplicative identity}\ (z \cdot 1_{\mathbb{C}} = z,\ z \to y_{ij})\bigr)
\end{aligned}`),
      paragraph([
        "hold. Further, for ",
        math(String.raw`k \in \{1,\dots,n\}`),
        " put ",
        math(String.raw`s_k := \sum_{l=1}^{n} t_{kl} \in K`),
        ". If ",
        math(String.raw`k \neq i`),
        ", then ",
        math(String.raw`(k,l) \neq (i,j)`),
        " for every ",
        math(String.raw`l`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
s_k
&= \sum_{l=1}^{n} t_{kl}
&&\bigl(\because\ \text{how}\ s_k\ \text{was put above}\bigr)\\
&= \sum_{l=1}^{n} 0
&&\bigl(\because\ \text{the chain above in the case}\ (k,l) \neq (i,j)\ \text{, computing}\ t_{kl}\ \text{, applied to each term}\bigr)\\
&= 0
&&\bigl(\because\ K = \mathbb{R}\ \text{: a finite sum of}\ 0\ \text{is}\ 0\text{; }K = \mathbb{C}\ \text{:}\ \blkref{finite_sum_of_complex_zeros}\ (m \to n)\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
s_i
&= \sum_{l=1}^{n} t_{il}
&&\bigl(\because\ \text{how}\ s_k\ \text{was put above}\ (k \to i)\bigr)\\
&= t_{ij}
&&\bigl(\because\ l \neq j\ \text{implies}\ (i,l) \neq (i,j)\ \text{, so by the chain above}\ t_{il} = 0\text{. }K = \mathbb{R}\ \text{:}\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\text{; }K = \mathbb{C}\ \text{:}\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{the claim's}\ m \to n,\ \text{the summation index}\ j \to l,\ z_l \to t_{il},\ \text{the claim's}\ n \to j)\bigr)\\
&= y_{ij}
&&\bigl(\because\ \text{the chain above for}\ t_{ij}\ \text{}\bigr)
\end{aligned}`),
      paragraph(["hold. Therefore"]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{k=1}^{n}\sum_{l=1}^{n}y_{kl}E^{(k,l)}\Bigr)_{ij}
&= \sum_{k=1}^{n}\Bigl(\sum_{l=1}^{n}y_{kl}E^{(k,l)}\Bigr)_{ij}
&&\bigl(\because\ K = \mathbb{R}\ \text{: an entry of a finite sum of matrices is the finite sum of the entries; }K = \mathbb{C}\ \text{:}\ \blkref{finite_sum_of_matrices_entrywise}\ (\text{the claim's}\ m, n, r \to n,\ \text{the summation index}\ j \to k,\ X_k \to \textstyle\sum_{l=1}^{n}y_{kl}E^{(k,l)},\ \text{the entry}\ (i,k) \to (i,j))\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\left(y_{kl}E^{(k,l)}\right)_{ij}
&&\bigl(\because\ K = \mathbb{R}\ \text{: an entry of a finite sum of matrices is the finite sum of the entries; }K = \mathbb{C}\ \text{:}\ \blkref{finite_sum_of_matrices_entrywise}\ (\text{the claim's}\ m, n, r \to n,\ \text{the summation index}\ j \to l,\ X_l \to y_{kl}E^{(k,l)},\ \text{the entry}\ (i,k) \to (i,j))\ \text{applied to the term for each}\ k\ \text{}\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}y_{kl}\left(E^{(k,l)}\right)_{ij}
&&\bigl(\because\ K = \mathbb{R}\ \text{: a scalar multiple of a matrix is taken entrywise; }K = \mathbb{C}\ \text{:}\ \blkref{def_matrix_scalar_multiple}\ (a \to y_{kl},\ A \to E^{(k,l)})\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}t_{kl}
&&\bigl(\because\ \text{how}\ t_{kl}\ \text{was put above}\bigr)\\
&= \sum_{k=1}^{n}s_k
&&\bigl(\because\ \text{how}\ s_k\ \text{was put above}\bigr)\\
&= s_i
&&\bigl(\because\ k \neq i\ \text{implies, by the chain above,}\ s_k = 0\text{. }K = \mathbb{R}\ \text{:}\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\text{; }K = \mathbb{C}\ \text{:}\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{the claim's}\ m \to n,\ \text{the summation index}\ j \to k,\ z_k \to s_k,\ \text{the claim's}\ n \to i)\bigr)\\
&= y_{ij}
&&\bigl(\because\ \text{the chain above for}\ s_i\ \text{}\bigr)\\
&= Y_{ij}
&&\bigl(\because\ Y = (y_{kl})\ \text{: the notation}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since ",
        math(String.raw`(i,j)`),
        " is arbitrary, all entries of both sides agree.",
      ]),
      paragraph([
        "Step 5: (2a). Applying the linearity of ",
        math(String.raw`\Phi`),
        " repeatedly to the finite sum of Step 4 (induction on the number of terms) gives",
      ]),
      displayMath(
        String.raw`\Phi(Y)=\sum_{k=1}^{n}\sum_{l=1}^{n}y_{kl}\,\Phi\!\left(E^{(k,l)}\right)`,
      ),
      paragraph([
        "Using ",
        ref("matrix_norm_triangle_inequality"),
        " (3) repeatedly on finitely many terms, and then (2) of the same claim,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|\Phi(Y)\|
&= \left\|\sum_{k=1}^{n}\sum_{l=1}^{n}y_{kl}\,\Phi\!\left(E^{(k,l)}\right)\right\|
&&(\because\ \text{the preceding equality})\\
&\le \sum_{k=1}^{n}\sum_{l=1}^{n}\left\|y_{kl}\,\Phi\!\left(E^{(k,l)}\right)\right\|
&&(\because\ \text{the triangle inequality used repeatedly on finitely many terms}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}|y_{kl}|\,\left\|\Phi\!\left(E^{(k,l)}\right)\right\|
&&(\because\ \text{the norm of a scalar multiple})
\end{aligned}`,
      ),
      paragraph([
        "We apply the Cauchy--Schwarz inequality to this double sum. By the bijection",
      ]),
      displayMath(
        String.raw`\sigma : \{1,\dots,n\}^2 \to \{1,\dots,n^2\},
\qquad \sigma(k,l) := (k-1)n+l`,
      ),
      paragraph([
        " we rewrite the double sum as a single sum (rearrangement of the terms of a finite sum), and applying ",
        ref("real_finite_sequence_cauchy_schwarz"),
        " (the Cauchy--Schwarz inequality for finite sequences) to ",
        math(String.raw`u_{\sigma(k,l)}:=|y_{kl}|`),
        " and ",
        math(String.raw`v_{\sigma(k,l)}:=\left\|\Phi\!\left(E^{(k,l)}\right)\right\|`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{k=1}^{n}\sum_{l=1}^{n}|y_{kl}|\,\left\|\Phi\!\left(E^{(k,l)}\right)\right\|\right)^2
&\le\left(\sum_{k=1}^{n}\sum_{l=1}^{n}|y_{kl}|^2\right)
\left(\sum_{k=1}^{n}\sum_{l=1}^{n}\left\|\Phi\!\left(E^{(k,l)}\right)\right\|^2\right)
&&(\because\ \text{the Cauchy--Schwarz inequality for finite sequences})\\
&=\|Y\|^2\,c_{\Phi}^2
&&(\because\ \left(\sqrt{a}^{(\mathbb{R}_{\ge 0})}\right)^2=a\ \text{used for both sums})\\
&=\left(c_{\Phi}\|Y\|\right)^2
&&(\because\ \text{the square of a product of nonnegative real numbers})
\end{aligned}`,
      ),
      paragraph([
        "The quantity squared on the left-hand side, ",
        math(String.raw`\sum_{k,l}|y_{kl}|\,\left\|\Phi\!\left(E^{(k,l)}\right)\right\|`),
        ", and ",
        math(String.raw`c_{\Phi}\|Y\|`),
        " are both nonnegative, so by ",
        ref("nonnegative_real_order_from_squares"),
        ",",
      ]),
      displayMath(
        String.raw`\sum_{k=1}^{n}\sum_{l=1}^{n}|y_{kl}|\,\left\|\Phi\!\left(E^{(k,l)}\right)\right\|
\le c_{\Phi}\|Y\|`,
      ),
      paragraph([
        "Combining the above, ",
        math(String.raw`\|\Phi(Y)\|\le c_{\Phi}\|Y\|`),
        ".",
      ]),
      paragraph([
        "Step 6: (2b). We prove this by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m=0`),
        ", ",
        math(String.raw`\Phi^0=\mathrm{id}_{\mathrm{Mat}(n,K)}`),
        " is linear. For the norm,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|\Phi^0(Y)\right\|
&=\|Y\|
&&(\because\ \Phi^0=\mathrm{id}_{\mathrm{Mat}(n,K)})\\
&=c_{\Phi}^{\,0}\|Y\|
&&(\because\ \text{the zeroth power of a nonnegative real number is }1)
\end{aligned}`,
      ),
      paragraph([
        "If it holds for ",
        math(String.raw`m`),
        ", then for ",
        math(String.raw`Y,Z\in\mathrm{Mat}(n,K)`),
        " and ",
        math(String.raw`c\in K`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Phi^{m+1}(Y+Z)
&= \Phi\!\left(\Phi^m(Y+Z)\right)
&&(\because\ \Phi^{m+1}=\Phi\circ\Phi^m) \\
&= \Phi\!\left(\Phi^m(Y)+\Phi^m(Z)\right)
&&(\because\ \Phi^m \text{: linearity}) \\
&= \Phi\!\left(\Phi^m(Y)\right)+\Phi\!\left(\Phi^m(Z)\right)
&&(\because\ \Phi \text{: linearity}) \\
&= \Phi^{m+1}(Y)+\Phi^{m+1}(Z)
&&(\because\ \Phi^{m+1}=\Phi\circ\Phi^m) \\
\Phi^{m+1}(cY)
&= \Phi\!\left(\Phi^m(cY)\right)
&&(\because\ \Phi^{m+1}=\Phi\circ\Phi^m) \\
&= \Phi\!\left(c\,\Phi^m(Y)\right)
&&(\because\ \Phi^m \text{: linearity}) \\
&= c\,\Phi\!\left(\Phi^m(Y)\right)
&&(\because\ \Phi \text{: linearity}) \\
&= c\,\Phi^{m+1}(Y)
&&(\because\ \Phi^{m+1}=\Phi\circ\Phi^m)
\end{aligned}`,
      ),
      paragraph([
        "hold, so ",
        math(String.raw`\Phi^{m+1}`),
        " is ",
        math(String.raw`K`),
        "-linear. For the norm, by Step 5 and the induction hypothesis,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|\Phi^{m+1}(Y)\right\|
&= \left\|\Phi\!\left(\Phi^m(Y)\right)\right\|
&&(\because\ \Phi^{m+1}=\Phi\circ\Phi^m)\\
&\le c_{\Phi}\left\|\Phi^m(Y)\right\|
&&(\because\ \text{applying Step 5 to}\ Y=\Phi^m(Y)\ \text{})\\
&\le c_{\Phi}\cdot c_{\Phi}^{\,m}\|Y\|
&&(\because\ \text{the induction hypothesis and}\ c_{\Phi}\ge 0)\\
&= c_{\Phi}^{\,m+1}\|Y\|
&&(\because\ \text{the law of exponents for nonnegative real numbers})
\end{aligned}`,
      ),
      paragraph([
        "Step 7: (2c). Fix ",
        math(String.raw`Y\in\mathrm{Mat}(n,K)`),
        ". By ",
        ref("matrix_norm_triangle_inequality"),
        " (2) (since ",
        math(String.raw`1/m!>0`),
        " (", ref("real_inverse_of_positive_is_positive"), "), ",
        math(String.raw`|1/m!|=1/m!`),
        " (", ref("abs_basic_properties"), " (5))",
        ") and (2b),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{m=0}^{N}\left\|\frac{1}{m!}\Phi^m(Y)\right\|
&= \sum_{m=0}^{N}\frac{\left\|\Phi^m(Y)\right\|}{m!}
&&(\because\ \text{the norm of a scalar multiple and}\ |1/m!|=1/m!)\\
&\le \|Y\|\sum_{m=0}^{N}\frac{c_{\Phi}^{\,m}}{m!}
&&(\because\ \text{applying (2b) to each term}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}\text{, }\blkref{finite_sum_of_real_scalar_multiples}\text{, }\blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\ (a \to 0,\ b \to m!))\\
&\le \|Y\|\,E(c_{\Phi})
&&(\because\ \blkref{real_exp_series_converges}\ \text{(2) applied to}\ a=c_{\Phi}\ \text{(}E\ \text{is the limit of}\ \blkref{def_real_exp_series}\ \text{), and}\ \|Y\|\ge 0)
\end{aligned}`,
      ),
      paragraph([
        "The left-hand side is a partial sum of a real series with nonnegative terms, so it is monotonically nondecreasing, and since it is now bounded above by ",
        math(String.raw`\|Y\|\,E(c_{\Phi})`),
        ", it converges (completeness of ",
        math(String.raw`\mathbb{R}`),
        "). Hence by ",
        ref("matrix_completeness"),
        " (2) (the absolute convergence test), ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}\Phi^m(Y)`),
        " converges in ",
        math(String.raw`\mathrm{Mat}(n,K)`),
        ". The uniqueness of the limit follows from ",
        ref("matrix_norm_triangle_inequality"),
        " (4).",
      ]),
      paragraph([
        "Step 8: (2d). First, ",
        math(String.raw`T_N`),
        " is linear. Indeed, by (2b) each ",
        math(String.raw`\Phi^m`),
        " is linear, and from the properties of the sum and scalar multiple of matrices (",
        ref("scalar_multiple_distributes_over_matrix_sum"),
        ", ",
        ref("finite_sum_of_scalar_multiples"),
        "), ",
        math(String.raw`T_N(Y+Z)=T_N(Y)+T_N(Z)`),
        " and ",
        math(String.raw`T_N(cY)=c\,T_N(Y)`),
        " hold (since this is a finite sum, it suffices to check term by term).",
      ]),
      paragraph([
        "For ",
        math(String.raw`Y,Z\in\mathrm{Mat}(n,K)`),
        ", by the linearity of ",
        math(String.raw`T_N`),
        " and ",
        ref("matrix_norm_triangle_inequality"),
        " (3),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \left\|T_N(Y+Z)-\left(T(Y)+T(Z)\right)\right\|
&&(\because\ \text{the norm is nonnegative})\\
&= \left\|\left(T_N(Y)-T(Y)\right)+\left(T_N(Z)-T(Z)\right)\right\|
&&(\because\ T_N\ \text{: linearity})\\
&\le \left\|T_N(Y)-T(Y)\right\|+\left\|T_N(Z)-T(Z)\right\|
&&(\because\ \text{triangle inequality})
\end{aligned}`,
      ),
      paragraph([
        "By Step 7 (",
        math(String.raw`T_N(Y)\to T(Y)`),
        " and ",
        math(String.raw`T_N(Z)\to T(Z)`),
        "), the right-hand side converges to ",
        math(String.raw`0`),
        ", so ",
        math(String.raw`T_N(Y+Z)\to T(Y)+T(Z)`),
        ". On the other hand, by the definition of ",
        math(String.raw`T`),
        ", ",
        math(String.raw`T_N(Y+Z)\to T(Y+Z)`),
        ", so by ",
        ref("matrix_norm_triangle_inequality"),
        " (4) (uniqueness of the limit), ",
        math(String.raw`T(Y+Z)=T(Y)+T(Z)`),
        ".",
      ]),
      paragraph([
        "Similarly, for ",
        math(String.raw`c\in K`),
        ", by the linearity of ",
        math(String.raw`T_N`),
        " and ",
        ref("matrix_norm_triangle_inequality"),
        " (2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \left\|T_N(cY)-c\,T(Y)\right\|
&&(\because\ \text{the norm is nonnegative})\\
&= \left\|c\left(T_N(Y)-T(Y)\right)\right\|
&&(\because\ T_N\ \text{: linearity}\text{. }\blkref{scalar_multiple_distributes_over_matrix_difference})\\
&= |c|\cdot\left\|T_N(Y)-T(Y)\right\|
&&(\because\ \text{the norm of a scalar multiple})
\end{aligned}`,
      ),
      paragraph([
        "holds, and by Step 7 the right-hand side converges to ",
        math(String.raw`0`),
        ". Hence ",
        math(String.raw`T_N(cY)\to c\,T(Y)`),
        ", and by ",
        math(String.raw`T_N(cY)\to T(cY)`),
        " and the uniqueness of the limit, ",
        math(String.raw`T(cY)=c\,T(Y)`),
        ". Therefore ",
        math(String.raw`T`),
        " is a ",
        math(String.raw`K`),
        "-linear map.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文は「有限次元行列表現に帰着し、各成分が絶対収束する（証明略）」として TODO を置いていた。" +
          "ここでは原文の道筋（行列への帰着、絶対収束）を保ったまま証明を完成させた。" +
          "行列側のノルム収束は別ブロック（labels: matrix_exp_series_converges）に切り出している。",
        "原文の「各成分は絶対収束する」を、Mat(n,K) におけるノルムでの絶対収束" +
          "（labels: matrix_completeness の絶対収束判定）と、成分ごとの評価 |b_ij| <= ||B||（Step 1）" +
          "として実装した。",
        "この主張は以前、体 K 上の抽象的な有限次元ノルム線型空間 V とその自己準同型 X : V -> V " +
          "について述べており、証明で基底の存在・座標写像 c : V -> K^d・線型同型・dim_K V を使っていた。" +
          "README 4 節（主張は複素行列について具体的に述べる。一般論へ持ち上げない）と " +
          "README 3 節 4（未定義の概念を残さない。本文には「ノルム線型空間」の定義が無かった）に反するため、" +
          "本文で実際に必要な 2 つの形（(1) Mat(n,K) の行列が K^n のベクトルへ作用する場合、" +
          "(2) Mat(n,K) 上の K-線型写像の場合）へ具体的に述べ直した。" +
          "行列単位 E^(k,l) による展開は「基底が存在する」という一般論ではなく、" +
          "行列の成分の定義からその場で確かめられる等式である。" +
          "抽象的な一般化（任意の有限次元ノルム線型空間で同じ結論が成り立つこと）は " +
          "notes/003_exp_abstract_normed_space.ts へ退避した。",
        "2026-09-01 の式変形統一で、Step 6 の線型性の鎖に行中の \\quad (\\because …) で置かれていた" +
          "根拠 8 行を、他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・根拠は変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: Step 4 の ‖E^{(k,l)}‖ の鎖の 1 行目「√1（行列ノルムの定義と E^{(k,l)} の成分の定義）」（ノルムの定義・成分の値・|0_K| = 0 と |1_K| = 1（K = ℝ・ℂ の場合分け）・0 の項を二重の和から落とすことを 1 行で使っていた）を、|0_K|・|1_K| の準備（K = ℂ の |0_C| は abs_basic_properties (3)、|1_C| は 3 行の鎖）、成分の絶対値の二乗の 2 本の鎖、行ごとの和の 2 本の鎖、ノルムの 5 行の鎖に割った（trace_power_upper_bound の【e_k のノルム】と同じ書き方。値と主張は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: Step 4 の ‖E^{(k,l)}‖ の鎖の最後の行の根拠「ℝ_{≥0} における 1 の非負平方根」を sqrt_of_real_one_is_one の参照にした。値と主張は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: Step 4 の成分の絶対値の二乗の鎖（(i,j) ≠ (k,l) の側）の最後の行 0·0 = 0 の根拠が名前だけの「ℝ で 0·x = 0（ℝ は体）の x → 0」だった（0 を掛けると 0 になることは体の公理に含まれない）ので、real_zero_times_is_zero（x → 0）の参照に替えた（式は不変）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: Step 4 の地の文の y_{kl}·0 = 0（K の元に右から 0 を掛ける）に根拠が無かったので、K = ℝ なら real_times_zero_is_zero（x → y_{kl}）、K = ℂ なら complex_times_zero_is_zero（z → y_{kl}）の参照を添えた（式は不変）。Lean の具体版は無い。数値検証: sagemath/check/145_exp_converges/check_03_matrix_unit_zero_entry.sage。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: Step 4 の行列単位による展開の (i,j) 成分の議論が地の文の式変形のままで、y_{ij}·1 = y_{ij} と 0 の項を和から落とす段に根拠が無かったので、t_{kl} := y_{kl}(E^{(k,l)})_{ij}・s_k := Σ_l t_{kl} を置く準備の鎖（t_{kl} = 0（(k,l) ≠ (i,j)）、t_{ij} = y_{ij}、s_k = 0（k ≠ i）、s_i = y_{ij}）と、右辺の (i,j) 成分から Y_{ij} に着く 8 行の鎖に書き直した（準備の各鎖は置き方を開く行から始める）。K = ℂ の側は finite_sum_of_matrices_entrywise・def_matrix_scalar_multiple・complex_numbers_form_a_field の積の単位元・finite_sum_of_complex_zeros・finite_sum_with_single_nonzero_term の参照、K = ℝ の側は、実数の行列の和・スカラー倍の主張と、一つの項のほかが 0 の実数の有限和の主張が本文に無いので名前のまま（x·1 = x は set_and_algebra_notation）とした。0 の実数の有限和は finite_sum_of_constant_real_number と real_times_zero_is_zero で引けるが、ほかの ℝ の側の行とそろえて名前のままにした。主張と式の両端は不変。Lean の具体版は無い。数値検証: sagemath/check/145_exp_converges/check_04_matrix_unit_expansion_entry_chain.sage。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 7 の鎖の後の段落の「（最後の不等号で引いたのは real_exp_series_converges (2) である）」を削り、鎖の最後の行の根拠「非負実数の指数級数の部分和の上界を a = c_Φ に適用し」を \\blkref{real_exp_series_converges} (2) の参照にした（根拠を式変形の行から引く。式・鎖の両端・段数は不変）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 4 の |1_C| の鎖の 1 行目の根拠を、multiplicative_group_of_cc の証明の冒頭の前置き（別の主張の証明の中の文）を経由する書き方から、「1_C は inclusion_rr_to_cc の略記 (1_R)_C = ι_{R→C}(1_R)」の直接の参照に替えた。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "exp_linear_map_002_definition_exp_of_endomorphism",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/003_線型写像のexp/001_definition_有限次元線型空間の自己準同型のexpの定義.typ",
      ordinal: 2,
    },
    title: { text: "exp (for matrices and for linear maps on matrices)" },
    labels: ["def_exp"],
    lean: ["Ising2D.matrix_exp_eq_tsum", "Ising2D.matrix_exp_eq_limit_of_partial_sums", "Ising2D.matrix_exp_hasSum", "Ising2D.matExp_hasSum", "Ising2D.matExp", "Ising2D.linMapExpSum"],
    statement: [
      paragraph([
        "The matrix product and the identity matrix ",
        math(String.raw`I`),
        " are those of ",
        ref("mat_mult"),
        " and ",
        ref("def_identity_matrix"),
        " if ",
        math(String.raw`K = \mathbb{C}`),
        ", and those of ",
        ref("def_real_matrix_product"),
        " and ",
        ref("def_real_identity_matrix"),
        " if ",
        math(String.raw`K = \mathbb{R}`),
        ". For the inclusion of real coefficients into the complex numbers we use ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        " and ",
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        ", and let the norm and convergence be those of ",
        ref("def_matrix_norm"),
        ".",
      ]),
      paragraph([
        "(1) (exp of a matrix) For ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        ", put ",
        math(String.raw`A^0 := I`),
        " (the identity matrix) and ",
        math(String.raw`A^{m+1} := A^m A`),
        ", and define",
      ]),
      displayMath(
        String.raw`\exp(A) := \sum_{m=0}^{\infty}\frac{1}{m!}A^m
= \lim_{N\to\infty}\sum_{m=0}^{N}\frac{1}{m!}A^m
\in \mathrm{Mat}(n,K)`,
      ),
      paragraph([
        ". This limit exists by ",
        ref("matrix_exp_series_converges"),
        " (1) and is unique by ",
        ref("matrix_norm_triangle_inequality"),
        " (4). This determines a map ",
        math(String.raw`\exp : \mathrm{Mat}(n,K) \to \mathrm{Mat}(n,K)`),
        ".",
      ]),
      paragraph([
        "(2) (exp of a linear map on matrices) Let ",
        math(String.raw`\Phi : \mathrm{Mat}(n,K) \to \mathrm{Mat}(n,K)`),
        " be a ",
        math(String.raw`K`),
        "-linear map, and put ",
        math(String.raw`\Phi^0 := \mathrm{id}_{\mathrm{Mat}(n,K)}`),
        " and ",
        math(String.raw`\Phi^{m+1} := \Phi \circ \Phi^{m}`),
        ". Define the map ",
        math(String.raw`\exp(\Phi) : \mathrm{Mat}(n,K) \to \mathrm{Mat}(n,K)`),
        " by",
      ]),
      displayMath(
        String.raw`\left(\exp(\Phi)\right)(Y) := \sum_{m=0}^{\infty}\frac{1}{m!}\Phi^m(Y)
= \lim_{N\to\infty}\sum_{m=0}^{N}\frac{1}{m!}\Phi^m(Y)
\qquad (Y \in \mathrm{Mat}(n,K))`,
      ),
      paragraph([
        ". That this limit exists for each ",
        math(String.raw`Y`),
        " (pointwise convergence) follows from ",
        ref("exp_converges"),
        " (2c), and that it is unique follows from ",
        ref("matrix_norm_triangle_inequality"),
        " (4). Moreover, by ",
        ref("exp_converges"),
        " (2d), ",
        math(String.raw`\exp(\Phi)`),
        " is a ",
        math(String.raw`K`),
        "-linear map.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: K = ℝ の冪の積と単位行列を定めるブロックが無かった（mat_mult・def_identity_matrix は係数が ℂ のものだけ）ので、冒頭の段落で K ごとに def_real_matrix_product・def_real_identity_matrix を引くようにした。K = ℂ の内容は不変。",
        "原文は「有限次元線型空間 V の自己準同型 X ∈ End(V) の exp」として定義していた。" +
          "README 4 節（主張は複素行列について具体的に述べる）に従い、" +
          "本文で exp が実際に適用される 2 つの形だけを具体的に定義した。" +
          "(1) は Mat(n,K) の行列（転送行列の V_1, V_2 は labels: def_end_iso の同一視により " +
          "Mat(2^M,C) の行列として扱われる）、" +
          "(2) は Mat(n,K) 上の K-線型写像（labels: def_ad_X_matrix の ad_X がこれに当たる）である。" +
          "抽象的な有限次元線型空間 V と End(V) は本文から取り除いた。" +
          "採用しなかった一般化は notes/003_exp_abstract_normed_space.ts に記録している。",
      ],
    },
  },
  {
    id: "exp_linear_map_claim_matrix_power_exponent_law",
    kind: "claim",
    title: { tex: String.raw`\text{Law of exponents for matrix powers } A^{p+q} = A^pA^q` },
    labels: ["matrix_power_exponent_law"],
    lean: ["Ising2D.matrix_power_exponent_law"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and let powers be those of ",
        ref("def_exp"),
        " (1) and the product that of ",
        ref("mat_mult"),
        ". For all ",
        math(String.raw`p, q \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`A^{p+q} = A^pA^q`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " and prove the claim by induction on ",
        math(String.raw`q`),
        ". For ",
        math(String.raw`q = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
A^{p+0}
&= A^p
&&(\because \mathbb{Z}\ \text{satisfies}\ p + 0 = p) \\
&= A^p\,I_{\mathrm{Mat}(n,\mathbb{C})}
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= A^pA^0
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)
\end{aligned}`),
      paragraph([
        "holds. If it holds for ",
        math(String.raw`q`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
A^{p+(q+1)}
&= A^{(p+q)+1}
&&(\because \mathbb{Z}\ \text{: associativity of addition}) \\
&= A^{p+q}A
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ \text{, with}\ m = p+q\ \text{substituted}) \\
&= (A^pA^q)A
&&(\because \text{induction hypothesis}) \\
&= A^p(A^qA)
&&(\because \blkref{mat_mult_associative}) \\
&= A^pA^{q+1}
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ \text{, with}\ m = q\ \text{substituted})
\end{aligned}`),
      paragraph([
        "hold, so it also holds for ",
        math(String.raw`q+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の証明が W^{2a} = W^aW^a・W^{2a+1} = W^aWW^a を「冪の指数法則」と名前だけで根拠にしていた。def_exp (1) の冪は A^{m+1} := A^mA の右からの漸化式だけで定まり、指数法則は本文に無かったので足した。数値検証: sagemath/check/matrix_power_exponent_law/。",
      ],
    },
  },
  {
    id: "exp_linear_map_claim_commuting_matrix_commutes_with_exp",
    kind: "claim",
    title: { text: "A matrix commutes with the exp of any matrix it commutes with" },
    labels: ["commuting_matrix_commutes_with_exp"],
    lean: ["Ising2D.commuting_matrix_commutes_with_exp", "Ising2D.commuting_matrix_commutes_with_pow", "Ising2D.commuting_matrix_commutes_with_exp_partial_sum"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A, B \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`AB = BA`),
        ". The product is that of ",
        ref("mat_mult"),
        ", and the powers ",
        math(String.raw`B^p`),
        " (",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ") and ",
        math(String.raw`\exp`),
        " are those of ",
        ref("def_exp"),
        " (1). Then",
      ]),
      displayMath(String.raw`A\exp(B) = \exp(B)A`),
      paragraph([
        "holds. Only the limit step of the proof uses ",
        math(String.raw`\mathbb{R}`),
        " (because convergence in ",
        ref("def_matrix_norm"),
        " is the convergence of the sequence of real numbers ",
        math(String.raw`\|\cdot\|`),
        " to ",
        math(String.raw`0`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        ", put the partial sum",
      ]),
      displayMath(String.raw`S_N := \sum_{p=0}^{N}\left(\tfrac{1}{p!}\right)_{\mathbb{C}} B^p \in \mathrm{Mat}(n,\mathbb{C})`),
      paragraph([
        "(",
        math(String.raw`\left(\tfrac{1}{p!}\right)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and the sum is ",
        ref("def_finite_sum_of_matrices"),
        " written with the index ",
        math(String.raw`p = j-1`),
        "). By ",
        ref("def_finite_sum_of_matrices"),
        ", ",
        math(String.raw`S_0 = \left(\tfrac{1}{0!}\right)_{\mathbb{C}}B^0`),
        " and ",
        math(String.raw`S_{N+1} = S_N + \left(\tfrac{1}{(N+1)!}\right)_{\mathbb{C}}B^{N+1}`),
        ". Putting ",
        math(String.raw`E := \exp(B)`),
        ", by ",
        ref("def_exp"),
        " (1) and ",
        ref("matrix_exp_series_converges"),
        " (1) we have ",
        math(String.raw`S_N \to E`),
        ", that is, the sequence of real numbers ",
        math(String.raw`\|S_N - E\|`),
        " converges to ",
        math(String.raw`0`),
        " (",
        ref("def_matrix_norm"),
        ").",
      ]),
      paragraph([
        "Step 1 (commutation with powers). We prove ",
        math(String.raw`AB^p = B^pA`),
        " for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`p`),
        ". For ",
        math(String.raw`p = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
AB^0
&= AI_{\mathrm{Mat}(n,\mathbb{C})}
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ B^0 := I)\\
&= A
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= I_{\mathrm{Mat}(n,\mathbb{C})}A
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= B^0A
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ B^0 := I)
\end{aligned}`),
      paragraph([
        "If it holds for ",
        math(String.raw`p`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
AB^{p+1}
&= A(B^pB)
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ B^{p+1} := B^pB)\\
&= (AB^p)B
&&(\because\ \blkref{mat_mult_associative})\\
&= (B^pA)B
&&(\because\ \text{induction hypothesis}\ AB^p = B^pA)\\
&= B^p(AB)
&&(\because\ \blkref{mat_mult_associative})\\
&= B^p(BA)
&&(\because\ \text{assumption}\ AB = BA)\\
&= (B^pB)A
&&(\because\ \blkref{mat_mult_associative})\\
&= B^{p+1}A
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ B^{p+1} := B^pB)
\end{aligned}`),
      paragraph([
        "Step 2 (commutation with partial sums). We prove ",
        math(String.raw`AS_N = S_NA`),
        " for all ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`N`),
        ". Write ",
        math(String.raw`c_p := \left(\tfrac{1}{p!}\right)_{\mathbb{C}} \in \mathbb{C}`),
        ". For ",
        math(String.raw`N = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
AS_0
&= A(c_0B^0)
&&(\because\ \text{from the Preparation,}\ S_0 = c_0B^0)\\
&= c_0(AB^0)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= c_0(B^0A)
&&(\because\ \text{Step 1 with}\ p = 0)\\
&= (c_0B^0)A
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= S_0A
&&(\because\ \text{from the Preparation,}\ S_0 = c_0B^0)
\end{aligned}`),
      paragraph([
        "If it holds for ",
        math(String.raw`N`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
AS_{N+1}
&= A\left(S_N + c_{N+1}B^{N+1}\right)
&&(\because\ \text{from the Preparation,}\ S_{N+1} = S_N + c_{N+1}B^{N+1})\\
&= AS_N + A\left(c_{N+1}B^{N+1}\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= S_NA + A\left(c_{N+1}B^{N+1}\right)
&&(\because\ \text{induction hypothesis}\ AS_N = S_NA)\\
&= S_NA + c_{N+1}\left(AB^{N+1}\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= S_NA + c_{N+1}\left(B^{N+1}A\right)
&&(\because\ \text{Step 1 with}\ p = N+1)\\
&= S_NA + \left(c_{N+1}B^{N+1}\right)A
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= \left(S_N + c_{N+1}B^{N+1}\right)A
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= S_{N+1}A
&&(\because\ \text{from the Preparation,}\ S_{N+1} = S_N + c_{N+1}B^{N+1})
\end{aligned}`),
      paragraph([
        "Step 3 (limit of the product from the left). We show ",
        math(String.raw`AS_N \to AE`),
        ". For each ",
        math(String.raw`N`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
AS_N - AE
&= AS_N + \bigl(-(AE)\bigr)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= AS_N + A(-E)
&&(\because\ \blkref{negation_factors_out_of_right_factor})\\
&= A\bigl(S_N + (-E)\bigr)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= A(S_N - E)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})
\end{aligned}`),
      paragraph([
        "holds. Take any ",
        math(String.raw`\eta \in \mathbb{R}_{>0}`),
        " and put ",
        math(String.raw`\eta' := \eta/(\|A\|+1) \in \mathbb{R}_{>0}`),
        " (by ",
        ref("matrix_norm_triangle_inequality"),
        " (1), ",
        math(String.raw`\|A\| + 1 \geq 1 > 0`),
        " (", ref("real_zero_less_than_one"), "), and the inverse and the product of positive numbers are positive (", ref("real_inverse_of_positive_is_positive"), ", ", ref("real_product_of_positives_is_positive"), ")",
        "). By ",
        math(String.raw`\|S_N - E\| \to 0`),
        " from the Preparation, there exists ",
        math(String.raw`N_0 \in \mathbb{Z}_{\geq 0}`),
        " such that ",
        math(String.raw`N \geq N_0`),
        " implies ",
        math(String.raw`\|S_N - E\| < \eta'`),
        ". Then for ",
        math(String.raw`N \geq N_0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\|AS_N - AE\|
&= \|A(S_N - E)\|
&&(\because\ \text{the chain above})\\
&\leq \|A\|\,\|S_N - E\|
&&(\because\ \blkref{matrix_norm_submultiplicativity})\\
&\leq (\|A\|+1)\,\|S_N - E\|
&&(\because\ \|S_N - E\| \geq 0\ \text{; }\blkref{matrix_norm_triangle_inequality}\ (1))\\
&< (\|A\|+1)\,\eta'
&&(\because\ \|S_N - E\| < \eta'\ \text{and}\ \|A\|+1 > 0)\\
&= \eta
&&(\because\ \eta'\ \text{: definition})
\end{aligned}`),
      paragraph([
        "so the sequence of real numbers ",
        math(String.raw`\|AS_N - AE\|`),
        " converges to ",
        math(String.raw`0`),
        ", and ",
        math(String.raw`AS_N \to AE`),
        " (",
        ref("def_matrix_norm"),
        ").",
      ]),
      paragraph([
        "Step 4 (limit of the product from the right, and conclusion). Applying ",
        ref("matrix_multiplication_continuity"),
        " with ",
        math(String.raw`A_N \to S_N`),
        ", ",
        math(String.raw`A \to E`),
        ", and ",
        math(String.raw`B \to A`),
        " gives ",
        math(String.raw`S_NA \to EA`),
        ". The sequence of matrices ",
        math(String.raw`C_N := AS_N`),
        " converges to ",
        math(String.raw`AE`),
        " by Step 3, and since ",
        math(String.raw`C_N = S_NA`),
        " by Step 2, it also converges to ",
        math(String.raw`EA`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
A\exp(B)
&= AE
&&(\because\ E\ \text{: definition})\\
&= EA
&&(\because\ (C_N)\ \text{: its two limits, with}\ \blkref{matrix_norm_triangle_inequality}\ (4)\ \text{ (uniqueness of the limit)})\\
&= \exp(B)A
&&(\because\ E\ \text{: definition})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明が、可換なら冪・部分和・exp とも可換であることを散文で 4 回使っていたので、一つの主張として切り出した。",
      ],
    },
  },
  {
    id: "exp_linear_map_003_theorem_exp_product_formula_commuting_matrices",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "_old/typst/parts/003_線型写像のexp/002_theorem_可換行列のexpの積公式.typ", ordinal: 3 },
    title: { text: "Product formula for the exp of commuting matrices" },
    labels: ["theorem_exp_product"],
    lean: ["Ising2D.matrix_exp_product", "Ising2D.real_exp_add_of_exp_product", "Ising2D.complex_exp_add_of_exp_product"],
    statement: [
      paragraph(["The matrix product is that of ", ref("mat_mult"), ", the operations on entries are those of ", ref("complex_numbers_form_a_field"), ", the inclusion of real coefficients is that of ", ref("inclusion_rr_to_cc"), ", and the nonnegative square root is that of ", ref("definition_of_sqrt_r_positive"), ". Binomial coefficients are those of ", ref("def_binomial_coefficient"), ", and for Pascal's rule we use ", ref("binomial_coefficient_pascal_rule"), "."]),
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", and ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
      ]),
      paragraph([
        "If ",
        math(String.raw`A, B \in \mathrm{Mat}(n, K)`),
        " satisfy ",
        math(String.raw`AB = BA`),
        ", then",
      ]),
      displayMath(String.raw`\exp(A)\exp(B) = \exp(A + B)`),
    ],
    proof: [
      paragraph([
        "Below, we treat ",
        math(String.raw`\exp`),
        " of ",
        ref("def_exp"),
        " (1) as",
      ]),
      displayMath(
        String.raw`\exp(A)=\sum_{m=0}^{\infty}\frac{1}{m!}A^m \in \mathrm{Mat}(n,K)`,
      ),
      paragraph([
        "(convergence in the sense of ",
        ref("def_matrix_norm"),
        "). That this series converges follows from ",
        ref("matrix_exp_series_converges"),
        ". Define the notation",
      ]),
      displayMath(
        String.raw`S_N := \sum_{m=0}^{N}\frac{1}{m!}A^m, \qquad
T_N := \sum_{m=0}^{N}\frac{1}{m!}B^m, \qquad
C_N := \sum_{k=0}^{N}\frac{1}{k!}(A+B)^k`,
      ),
      paragraph([
        ", and put ",
        math(String.raw`a:=\|A\|,\ b:=\|B\|\in\mathbb{R}_{\ge 0}`),
        ". When ",
        math(String.raw`K=\mathbb{R}`),
        ", we read the entries of the matrices as elements of ",
        math(String.raw`\mathbb{C}`),
        " by ",
        ref("inclusion_rr_to_cc"),
        " and apply the claims on computations with matrices over ",
        math(String.raw`\mathbb{C}`),
        " (this inclusion is injective by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " and preserves sums and products).",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`A`),
        " commutes with the powers of ",
        math(String.raw`B`),
        "; that is, for ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        ", ",
        math(String.raw`AB^m=B^mA`),
        ". We prove this by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m=0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
AI
&= A
&&(\because\ I\ \text{is the identity matrix}\text{. }\blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= IA
&&(\because\ I\ \text{is the identity matrix}\text{. }\blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "If it holds for ",
        math(String.raw`m`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
AB^{m+1}
&= (AB^m)B
&&(\because\ B^{m+1}=B^mB\ \text{and associativity of the product}\text{. }\blkref{mat_mult_associative})\\
&= (B^mA)B
&&(\because\ \text{induction hypothesis})\\
&= B^m(AB)
&&(\because\ \text{associativity of the product}\text{. }\blkref{mat_mult_associative})\\
&= B^m(BA)
&&(\because\ AB=BA)\\
&= B^{m+1}A
&&(\because\ \text{associativity of the product and}\ B^mB=B^{m+1}\text{. }\blkref{mat_mult_associative})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: the binomial theorem. For ",
        math(String.raw`k\in\mathbb{Z}_{\ge 0}`),
        " we prove",
      ]),
      displayMath(
        String.raw`(A+B)^k=\sum_{j=0}^{k}\binom{k}{j}A^jB^{k-j}`,
      ),
      paragraph([
        "by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k=0`),
        " both sides are ",
        math(String.raw`I`),
        " (",
        ref("scalar_multiple_by_one"),
        " and ",
        ref("inclusion_zz_to_rr_of_one"),
        "). If it holds for ",
        math(String.raw`k`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(A+B)^{k+1}
&= (A+B)^k(A+B)
&&(\because\ \text{definition of powers})\\
&= \left(\sum_{j=0}^{k}\binom{k}{j}A^jB^{k-j}\right)(A+B)
&&(\because\ \text{induction hypothesis})\\
&= \sum_{j=0}^{k}\binom{k}{j}A^jB^{k-j}A
 + \sum_{j=0}^{k}\binom{k}{j}A^jB^{k-j}B
&&(\because\ \text{distributivity of the product}\text{. }\blkref{mat_mult_distributes_over_sum_in_right_factor}\text{, }\blkref{finite_sum_of_matrices_distributes_in_left_factor}\text{, }\blkref{scalar_multiple_factors_out_of_left_factor})\\
&= \sum_{j=0}^{k}\binom{k}{j}A^{j+1}B^{k-j}
 + \sum_{j=0}^{k}\binom{k}{j}A^{j}B^{k-j+1}
&&(\because\ \text{applying Step 1 to each term of the first sum})\\
&= \sum_{j=1}^{k+1}\binom{k}{j-1}A^{j}B^{k+1-j}
 + \sum_{j=0}^{k}\binom{k}{j}A^{j}B^{k+1-j}
&&(\because\ \text{in the first sum the index was shifted by}\ j \to j-1\ \text{})\\
&= \sum_{j=0}^{k+1}\left(\binom{k}{j-1}+\binom{k}{j}\right)A^{j}B^{k+1-j}
&&\left(\because\ \binom{k}{-1}:=0,\ \binom{k}{k+1}:=0\ \text{are set, and the sums are combined}\text{. }\blkref{zero_scalar_multiple_is_zero_matrix}\text{, }\blkref{matrix_plus_zero_matrix}\right)\\
&= \sum_{j=0}^{k+1}\binom{k+1}{j}A^{j}B^{k+1-j}
&&(\because\ \text{Pascal's rule; }\blkref{binomial_coefficient_pascal_rule}\ (m \to k,\ k \to j)\text{, }\blkref{inclusion_zz_to_rr_preserves_sum_of_nonnegatives}\text{, }\blkref{real_inclusion_preserves_sum})
\end{aligned}`,
      ),
      paragraph([
        "Step 3: rewriting the partial sums. Since ",
        math(String.raw`\binom{k}{j}\frac{1}{k!}=\frac{1}{j!\,(k-j)!}`),
        ", Step 2 gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
C_N
&= \sum_{k=0}^{N}\frac{1}{k!}\sum_{j=0}^{k}\binom{k}{j}A^jB^{k-j}
&&(\because\ \text{applying Step 2 to each}\ k\ \text{})\\
&= \sum_{k=0}^{N}\sum_{j=0}^{k}\frac{1}{j!\,(k-j)!}A^jB^{k-j}
&&\left(\because\ \binom{k}{j}\frac{1}{k!}=\frac{1}{j!\,(k-j)!}\text{. }\blkref{real_inclusion_preserves_product}\text{, }\blkref{finite_sum_of_scalar_multiples}\text{, }\blkref{scalar_multiple_is_associative}\right)\\
&= \sum_{(j,l)\in D_N}\frac{1}{j!\,l!}A^jB^{l}
&&(\because\ l:=k-j\ \text{: with this, the index runs over}\ D_N:=\{(j,l)\in\mathbb{Z}_{\ge 0}^2 \mid j+l\le N\}\ \text{})
\end{aligned}`,
      ),
      paragraph(["On the other hand, expanding the product of finite sums,"]),
      displayMath(
        String.raw`\begin{aligned}
S_NT_N
&= \left(\sum_{j=0}^{N}\frac{1}{j!}A^j\right)\left(\sum_{l=0}^{N}\frac{1}{l!}B^l\right)
&&(\because\ S_N,\ T_N\ \text{: how they were put})\\
&= \sum_{(j,l)\in Q_N}\frac{1}{j!\,l!}A^jB^{l}
&&(\because\ \text{distributivity of the product; the index runs over}\ Q_N:=\{0,1,\dots,N\}^2\ \text{})
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`(j,l)\in D_N`),
        ", then ",
        math(String.raw`j\le j+l\le N`),
        " and ",
        math(String.raw`l\le N`),
        ", so ",
        math(String.raw`D_N\subseteq Q_N`),
        ". Hence, using ",
        math(String.raw`(z+w)-w=z`),
        " entrywise (",
        ref("def_complex_difference"),
        ", ",
        ref("complex_numbers_form_a_field"),
        "),",
      ]),
      displayMath(
        String.raw`S_NT_N-C_N=\sum_{(j,l)\in Q_N\setminus D_N}\frac{1}{j!\,l!}A^jB^{l}`,
      ),
      paragraph([
        "Step 4: norm estimate of each term. We have ",
        math(String.raw`\|I\|\ge 1`),
        " (by ",
        ref("finite_sum_of_real_numbers_with_single_nonzero_term"),
        " (",
        math(String.raw`m \to n,\ r_j \to |I_{ij}|^2,\ k \to i`),
        "), for each ",
        math(String.raw`i`),
        ", ",
        math(String.raw`\sum_{j=1}^{n}|I_{ij}|^2=1`),
        "; by ",
        ref("finite_sum_of_constant_real_number"),
        " (",
        math(String.raw`m \to n,\ r \to 1`),
        "), ",
        math(String.raw`\sum_{i=1}^{n}1=n`),
        "; hence, by ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`\|I\|=\sqrt{n}^{\,(\mathbb{R}_{\ge 0})}`),
        " and ",
        math(String.raw`n\ge 1`),
        " with ",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        "). By ",
        ref("matrix_power_norm_bound"),
        " (",
        math(String.raw`m \to j`),
        "), ",
        math(String.raw`\|A^j\|\le a^j`),
        " for ",
        math(String.raw`j\ge 1`),
        ", and for ",
        math(String.raw`j=0`),
        " we have ",
        math(String.raw`\|A^0\|=\|I\|`),
        ", so in either case",
      ]),
      displayMath(String.raw`\|A^j\|\le\|I\|\,a^j \qquad (j\in\mathbb{Z}_{\ge 0})`),
      paragraph([
        "The same holds for ",
        math(String.raw`B`),
        ". Hence, by ",
        ref("matrix_norm_submultiplicativity"),
        " and ",
        ref("matrix_norm_triangle_inequality"),
        " (2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|\frac{1}{j!\,l!}A^jB^{l}\right\|
&= \frac{\|A^jB^l\|}{j!\,l!}
&&(\because\ \text{the equality for the norm of a scalar multiple and}\ 1/(j!\,l!)>0\text{. }\blkref{absolute_value_of_real_or_complex_basic_properties}\text{, }\blkref{abs_basic_properties}\text{, }\blkref{real_inverse_of_positive_is_positive})\\
&\le \frac{\|A^j\|\,\|B^l\|}{j!\,l!}
&&(\because\ \text{submultiplicativity of the matrix norm and}\ 1/(j!\,l!)>0\text{. }\blkref{real_product_of_positives_is_positive})\\
&\le \|I\|^2\cdot\frac{a^j}{j!}\cdot\frac{b^l}{l!}
&&(\because\ \|A^j\|\le\|I\|\,a^j\ \text{and}\ \|B^l\|\le\|I\|\,b^l)
\end{aligned}`,
      ),
      paragraph([
        "Step 5: ",
        math(String.raw`\|S_NT_N-C_N\|\to 0`),
        ". First we estimate the index set. If ",
        math(String.raw`(j,l)\in Q_N\setminus D_N`),
        ", then ",
        math(String.raw`j+l>N`),
        ", so ",
        math(String.raw`2j>N`),
        " or ",
        math(String.raw`2l>N`),
        " (if ",
        math(String.raw`2j\le N`),
        " and ",
        math(String.raw`2l\le N`),
        ", then ",
        math(String.raw`j+l\le N`),
        ", a contradiction). Let ",
        math(String.raw`P_N\in\mathbb{Z}_{\ge 1}`),
        " be the smallest integer satisfying ",
        math(String.raw`P_N\ge (N+1)/2`),
        "; then for an integer ",
        math(String.raw`j`),
        ", ",
        math(String.raw`2j>N`),
        " is equivalent to ",
        math(String.raw`2j\ge N+1`),
        ", that is, to ",
        math(String.raw`j\ge P_N`),
        ", so",
      ]),
      displayMath(
        String.raw`Q_N\setminus D_N\subseteq
\left(\{P_N,\dots,N\}\times\{0,\dots,N\}\right)
\cup\left(\{0,\dots,N\}\times\{P_N,\dots,N\}\right)`,
      ),
      paragraph([
        "(when ",
        math(String.raw`P_N>N`),
        ", the corresponding parts are taken to be empty). Using ",
        ref("matrix_norm_triangle_inequality"),
        " (3) repeatedly on finitely many terms, the estimate of Step 4, and the fact that adding nonnegative terms can only increase a sum,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|S_NT_N-C_N\|
&\le \sum_{(j,l)\in Q_N\setminus D_N}\left\|\frac{1}{j!\,l!}A^jB^{l}\right\|
&&(\because\ \text{the triangle inequality used repeatedly on finitely many terms})\\
&\le \sum_{(j,l)\in Q_N\setminus D_N}\|I\|^2\left(\frac{a^j}{j!}\cdot\frac{b^l}{l!}\right)
&&(\because\ \text{applying Step 4 to each term}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone})\\
&= \|I\|^2\sum_{(j,l)\in Q_N\setminus D_N}\frac{a^j}{j!}\cdot\frac{b^l}{l!}
&&(\because\ \blkref{finite_sum_of_real_scalar_multiples})\\
&\le \|I\|^2\left(
\left(\sum_{j=P_N}^{N}\frac{a^j}{j!}\right)\left(\sum_{l=0}^{N}\frac{b^l}{l!}\right)
+\left(\sum_{j=0}^{N}\frac{a^j}{j!}\right)\left(\sum_{l=P_N}^{N}\frac{b^l}{l!}\right)
\right)
&&(\because\ \text{the inclusion of index sets above, and the fact that adding nonnegative terms can only increase a sum. The sums over rectangular index sets factor into products. }\blkref{finite_sum_of_real_scalar_multiples})\\
&= \|I\|^2\left(
\left(\sum_{j=P_N}^{N}\frac{a^j}{j!}\right)E_N(b)
+E_N(a)\left(\sum_{l=P_N}^{N}\frac{b^l}{l!}\right)
\right)
&&(\because\ \blkref{def_real_exp_series}\ \text{: the definitions of}\ E_N(b),\ E_N(a)\ \text{ (with the summation variable}\ m\ \text{written as}\ l,\ j\ \text{; the}\ R_N(\cdot),\ E(\cdot)\ \text{from the next line on are those of the same definition)})\\
&\le \|I\|^2\left(R_{P_N-1}(a)\,E_N(b)+E_N(a)\,R_{P_N-1}(b)\right)
&&(\because\ N\ge 1\ \text{implies, by}\ N\ge (N+1)/2\ \text{and the minimality of}\ P_N\ \text{,}\ P_N\le N\ \text{, and then }\blkref{real_exp_series_converges}\ \text{(3)}\ (p\to P_N,\ q\to N)\text{. }N=0\ \text{implies, by}\ P_N\in\mathbb{Z}_{\ge 1}\ \text{and minimality,}\ P_N=1>N\ \text{, so the sum is the empty sum}\ 0\ \text{, which is bounded using (3) by}\ R_{P_N-1}\ge 0\text{. The factors}\ E_N(\cdot)\ \text{are sums of nonnegative terms (}\blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\text{), hence}\ \ge 0\text{, and }\|I\|^2\ge 0)\\
&\le \|I\|^2\left(R_{P_N-1}(a)\,E(b)+E(a)\,R_{P_N-1}(b)\right)
&&(\because\ \blkref{real_exp_series_converges}\ \text{(2): replace using}\ E_N(\cdot)\le E(\cdot)\ \text{. The factors}\ R_{P_N-1}(\cdot)\ \text{are}\ \ge 0\text{ by (3), and }\|I\|^2\ge 0)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`P_N\ge (N+1)/2`),
        ", ",
        math(String.raw`P_N-1\to\infty`),
        ", and by ",
        ref("real_exp_series_converges"),
        " (3), ",
        math(String.raw`R_{P_N-1}(a)\to 0`),
        " and ",
        math(String.raw`R_{P_N-1}(b)\to 0`),
        ". Since ",
        math(String.raw`\|I\|^2,\ E(a),\ E(b)`),
        " are constants independent of ",
        math(String.raw`N`),
        " (for the products with 0, ",
        ref("real_times_zero_is_zero"),
        ", ",
        ref("real_zero_times_is_zero"),
        "), ",
        math(String.raw`\|S_NT_N-C_N\|\to 0`),
        ".",
      ]),
      paragraph([
        "Step 6: ",
        math(String.raw`S_NT_N\to\exp(A)\exp(B)`),
        ". By ",
        ref("matrix_norm_triangle_inequality"),
        " (3), ",
        ref("matrix_norm_submultiplicativity"),
        ", and the estimates ",
        math(String.raw`\|S_N\|\le M_A`),
        " and ",
        math(String.raw`\|\exp(B)\|\le M_B`),
        " of ",
        ref("matrix_exp_series_converges"),
        " (2) (",
        "where we put ",
        math(String.raw`M_A:=\|I\|+E(\|A\|)`),
        " and ",
        math(String.raw`M_B:=\|I\|+E(\|B\|)`),
        "; the two estimates are ",
        ref("matrix_exp_series_converges"),
        " (2) applied to ",
        math(String.raw`A`),
        " and ",
        math(String.raw`B`),
        ", respectively),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|S_NT_N-\exp(A)\exp(B)\right\|
&\le \left\|S_NT_N-S_N\exp(B)\right\|+\left\|S_N\exp(B)-\exp(A)\exp(B)\right\|
&&(\because\ \text{triangle inequality})\\
&= \left\|S_N\left(T_N-\exp(B)\right)\right\|+\left\|\left(S_N-\exp(A)\right)\exp(B)\right\|
&&(\because\ \text{distributivity of the product}\text{. For each column, }\blkref{mat_mult_vector_difference}\text{, }\blkref{matrix_difference_mul_vector})\\
&\le \|S_N\|\cdot\left\|T_N-\exp(B)\right\|+\left\|S_N-\exp(A)\right\|\cdot\|\exp(B)\|
&&(\because\ \text{submultiplicativity of the matrix norm applied to the 2 terms})\\
&\le M_A\left\|T_N-\exp(B)\right\|+M_B\left\|S_N-\exp(A)\right\|
&&(\because\ \|S_N\|\le M_A\ \text{and}\ \|\exp(B)\|\le M_B)
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("matrix_exp_series_converges"),
        " (1), ",
        math(String.raw`\|S_N-\exp(A)\|\to 0`),
        " and ",
        math(String.raw`\|T_N-\exp(B)\|\to 0`),
        ", so the right-hand side converges to ",
        math(String.raw`0`),
        ".",
      ]),
      paragraph([
        "Step 7: ",
        math(String.raw`C_N\to\exp(A+B)`),
        ". Applying ",
        ref("matrix_exp_series_converges"),
        " to the matrix ",
        math(String.raw`A+B`),
        ", since ",
        math(String.raw`C_N`),
        " is the sequence of partial sums of ",
        math(String.raw`\exp(A+B)`),
        ", ",
        math(String.raw`\|C_N-\exp(A+B)\|\to 0`),
        ".",
      ]),
      paragraph([
        "Step 8: conclusion. By ",
        ref("matrix_norm_triangle_inequality"),
        " (3), for each ",
        math(String.raw`N`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le\left\|\exp(A)\exp(B)-\exp(A+B)\right\|
&&(\because\ \text{the norm is defined as a nonnegative real number})\\
&\le\left\|\exp(A)\exp(B)-S_NT_N\right\|+\left\|S_NT_N-\exp(A+B)\right\|
&&(\because\ \text{triangle inequality})\\
&\le\left\|\exp(A)\exp(B)-S_NT_N\right\|
+\left\|S_NT_N-C_N\right\|
+\left\|C_N-\exp(A+B)\right\|
&&(\because\ \text{the triangle inequality once more on the second term})
\end{aligned}`,
      ),
      paragraph([
        "By Step 5, Step 6, and Step 7, the right-hand side converges to ",
        math(String.raw`0`),
        " as ",
        math(String.raw`N\to\infty`),
        " (",
        math(String.raw`\|\exp(A)\exp(B)-S_NT_N\|=\|S_NT_N-\exp(A)\exp(B)\|`),
        " is obtained by applying ",
        ref("matrix_norm_triangle_inequality"),
        " (2) to ",
        math(String.raw`c=-1`),
        " and using ",
        math(String.raw`|-1|=1`),
        " and ",
        ref("negation_is_scalar_multiple_by_minus_one"),
        "). The left-hand side is a nonnegative constant independent of ",
        math(String.raw`N`),
        ", so ",
        math(String.raw`\left\|\exp(A)\exp(B)-\exp(A+B)\right\|=0`),
        ", and by ",
        ref("matrix_norm_triangle_inequality"),
        " (1),",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp(A)\exp(B)
&=\exp(A+B)
&&(\because\ \text{the preceding conclusion that the norm is zero, and}\ \blkref{matrix_norm_triangle_inequality}\text{ (1) and }\blkref{matrix_difference_zero_iff_equal})
\end{aligned}`),
      paragraph([
        "Note that this proof uses only computations with products and sums of matrices and estimates for the norm of ",
        ref("def_matrix_norm"),
        "; it does not use differentiation.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文の proof は証明の骨格（3 ステップの outline）と結語のみで、詳細計算は原文自体が省いていた。" +
          "ここでは原文の骨格（二項定理・部分和の比較・劣乗法性によるノルム評価）に沿って証明を完成させた。",
        "部分和の差の評価では、実数の指数関数の加法定理 e^a e^b = e^(a+b) を使わずに済むよう、" +
          "j+l>N かつ j,l<=N なら j または l が N/2 より大きいことを用いて剰余の積で抑える経路をとった" +
          "（labels: real_exp_series_converges の剰余評価のみで完結する）。",
        "2026-09-01 の式変形統一で、Step 1 の帰納法の初期値にあった一行三等号 " +
          "AI=A=IA を、単位行列を根拠とする二段の行末根拠つきの鎖へ開いた。" +
          "内容・式変形・根拠・ラベル参照は変えていない。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 5 の剰余の評価の鎖の後の段落の「最後の不等号で引いたのは real_exp_series_converges の (2)(3) である。」を削り、鎖の最後の行の根拠「非負実数の指数級数の収束の (2)(3)」を \\blkref{real_exp_series_converges} の (2)(3) の参照にした（根拠を式変形の行から引く。式・鎖の両端・段数は不変）。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: Step 5 の剰余の評価の鎖の最後の行は、(3) の不等式が p ≤ q を要るのに P_N > N となる N = 0 の場合を書いておらず、因子を大きい値に替えるのに使う非負性も書いていなかった。行を 3 段に割った。1 段目で Σ_{j=0}^{N}・Σ_{l=0}^{N} を E_N の定義で E_N(a)・E_N(b) と書き、2 段目で Σ_{j=P_N}^{N}・Σ_{l=P_N}^{N} を (3) で R_{P_N−1} に替え（N ≥ 1 では N ≥ (N+1)/2 と P_N の最小性より P_N ≤ N なので p → P_N, q → N、N = 0 では P_N = 1 で空の和 0 を (3) の R_{P_N−1} ≥ 0 で抑える）、3 段目で E_N を (2) で E に替えた。不等号の段に、掛かる因子と ‖I‖^2 が 0 以上であることを書いた（鎖の両端は不変）。",
      ],
    },
  },
  {
    id: "exp_linear_map_004_theorem_exp_zero_is_identity",
    kind: "theorem",
    origin: { path: "_old/typst/parts/003_線型写像のexp/003_theorem_零行列のexpはI.typ", ordinal: 4 },
    title: { tex: String.raw`\exp(O) = I` },
    labels: ["theorem_exp_zero"],
    lean: ["Ising2D.matrix_exp_zero", "Ising2D.zero_matrix_pow_succ", "Ising2D.summable_inv_factorial_succ"],
    statement: [
      paragraph(["The matrix exponential is that of ", ref("def_exp"), ", the product of entries is that of ", ref("mat_mult"), ", and the inclusion of real coefficients is that of ", ref("inclusion_rr_to_cc"), ". For the convergence of the real series we apply ", ref("real_exp_series_converges"), " with the argument 1 (nonnegative by ", ref("real_zero_less_than_one"), "; by ", ref("power_of_real_one_is_one"), ", ", math("1^m/m! = 1/m!"), "; the image of the denominator ", math("0! = 1"), " of the 0-th term is 1 by ", ref("inclusion_zz_to_rr_of_one"), ", and each term is nonnegative by ", ref("inclusion_zz_to_rr_is_monotone_on_nonnegatives"), ")."]),
      paragraph(["Let ", math(String.raw`d \in \mathbb{Z}_{\ge 1}`), " and ", math(String.raw`O,I \in \mathrm{Mat}(d,\mathbb{C})`), "."]),
      paragraph([
        "When ",
        math(String.raw`O`),
        " is the zero matrix and ",
        math(String.raw`I`),
        " is the identity matrix,",
      ]),
      displayMath(String.raw`\exp(O) = I`),
    ],
    proof: [
      paragraph([
        "As a preparation, we write out the powers of the zero matrix. For ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
O^k
&= O^{k-1}\,O
&&(\because\ \blkref{def_exp}\ \text{(1):}\ A^{m+1} := A^m A\ (K \to \mathbb{C},\ n \to d,\ A \to O,\ m \to k-1))\\
&= O
&&(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ (m, n, p \to d,\ A \to O^{k-1}))
\end{aligned}`,
      ),
      paragraph(["holds."]),
      displayMath(
        String.raw`\begin{aligned}
\exp(O)
&= \sum_{n=0}^{\infty} \frac{O^n}{n!}
&&(\because\ \text{exp (for matrices and for linear maps on matrices). }\blkref{def_exp})\\
&= \frac{O^0}{0!} + \sum_{n=1}^{\infty} \frac{O^n}{n!}
&&(\because\ \text{separating the 0th term of a convergent series})\\
&= \frac{I}{0!} + \sum_{n=1}^{\infty} \frac{O^n}{n!}
&&(\because\ \blkref{def_exp}\ \text{(1):}\ A^0 := I\ (K \to \mathbb{C},\ n \to d,\ A \to O))\\
&= \frac{I}{0!} + \sum_{n=1}^{\infty} \frac{O}{n!}
&&(\because\ \text{from the Preparation,}\ O^k = O\ (k \to n)\ \text{applied to each term with}\ n \geq 1\ \text{})\\
&= I + \sum_{n=1}^{\infty} \frac{O}{n!}
&&(\because\ 0! = 1\text{. }\blkref{scalar_multiple_by_one})\\
&= I + \Bigl(\sum_{n=1}^{\infty} \frac{1}{n!}\Bigr)_{\mathbb{C}} O
&&(\because\ \text{a scalar multiple of a convergent series is the sum of the scalar multiples of its terms. The real coefficient is moved, by}\ \blkref{inclusion_rr_to_cc}\ \text{with the notation}\ r_{\mathbb{C}}\ \text{, into}\ \mathbb{C}\ \text{. The real series converges, since its terms are positive (}\blkref{real_inverse_of_positive_is_positive}\text{) and its partial sums are bounded above. The norm of the difference between the partial sum of matrices and the sum tends to 0, since it is at least 0 (}\blkref{matrix_norm_triangle_inequality}\ (1)\text{) and at most the absolute value of the difference between the real partial sum and its limit})\\
&= I + O
&&(\because\ \blkref{scalar_multiple_of_zero_matrix}\ \bigl(a = \bigl(\textstyle\sum_{n=1}^{\infty} 1/n!\bigr)_{\mathbb{C}}\bigr))\\
&= I
&&(\because\ \blkref{matrix_plus_zero_matrix}\ (X = I))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-09-03 の式変形統一で、証明末尾の参照一覧を削除し、exp の定義を使う最初の等式行の行末へラベル参照を移した。内容・式変形・根拠は変えていない。",
        "2026-11-02: 「零行列のスカラー倍は零行列である」「零行列は行列の加法の単位元である」の名前だけの根拠を scalar_multiple_of_zero_matrix・matrix_plus_zero_matrix へのラベル参照に替えた。あわせて、スカラーを右に書いていた O · Σ 1/n! を def_matrix_scalar_multiple の書き方に合わせ、実数の和を inclusion_rr_to_cc の記法で ℂ へ移した (Σ 1/n!)_ℂ O に直した。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 準備の地の文「行列の冪の定義より O^0 = I、n ≥ 1 のとき O^n = O」はラベルの無い根拠だったので、k ≥ 1 の O^k = O を def_exp (1) の A^{m+1} := A^m A（K → ℂ、n → d、A → O、m → k−1）と zero_matrix_is_right_zero_of_mat_mult（m, n, p → d、A → O^{k−1}）の 2 行の鎖にし（冪の指数を k としたのは、引く 2 つの主張の次元の文字 n と分けるため）、本体の鎖の O^0 = I の行の根拠を def_exp (1) の A^0 := I の参照に替えた（主張と本体の鎖の式は不変）。Lean の具体版は無い（Lean は mathlib の NormedSpace.exp_zero を引く）。",
      ],
    },
  },
  {
    id: "exp_linear_map_005_definition_one_by_one_matrix",
    kind: "definition",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 5 },
    title: { text: "The matrix with 1 row and 1 column whose entry is a number" },
    labels: ["def_one_by_one_matrix"],
    lean: ["Ising2D.oneByOneReal", "Ising2D.oneByOneComplex"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ". For ",
        math(String.raw`x \in K`),
        ", the matrix with 1 row and 1 column whose only entry is ",
        math(String.raw`x`),
        " is written",
      ]),
      displayMath(String.raw`[x]_K \in \mathrm{Mat}(1,K), \qquad \left([x]_K\right)_{11} := x`),
      paragraph([
        ". This determines a map ",
        math(String.raw`[\,\cdot\,]_K : K \to \mathrm{Mat}(1,K)`),
        ". An element ",
        math(String.raw`A`),
        " of ",
        math(String.raw`\mathrm{Mat}(1,K)`),
        " is determined by its entry ",
        math(String.raw`A_{11}`),
        " alone, so ",
        math(String.raw`A = [A_{11}]_K`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "数の exp（labels: def_scalar_exp）を行列の exp（labels: def_exp）から定義するために置いた。数と 1 行 1 列の行列を同一視せず、行き来をこの写像と成分の取り出し A ↦ A_11 の 2 本に限る。",
      ],
    },
  },
  {
    id: "exp_linear_map_claim_scalar_limit_is_unique",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 5 },
    title: { text: "The limit of a sequence of numbers is unique" },
    labels: ["scalar_limit_is_unique"],
    lean: ["Ising2D.real_scalar_limit_is_unique", "Ising2D.oneByOneReal_sub", "Ising2D.norm_oneByOneReal", "Ising2D.complex_scalar_limit_is_unique", "Ising2D.oneByOneComplex_sub", "Ising2D.norm_oneByOneComplex"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", let ",
        math(String.raw`(a_N)_{N \in \mathbb{Z}_{\ge 0}}`),
        " be a sequence in ",
        math(String.raw`K`),
        ", and let ",
        math(String.raw`a, a' \in K`),
        ". If, in the sense of convergence of sequences in ",
        math(String.raw`K`),
        " in ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`a_N \to a`),
        " and ",
        math(String.raw`a_N \to a'`),
        ", then ",
        math(String.raw`a = a'`),
        ". The values of the absolute value lie in ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        " (for ",
        math(String.raw`K = \mathbb{C}`),
        " it is the absolute value of ",
        ref("def_complex_absolute_value"),
        ", a square root of a real number; for ",
        math(String.raw`K = \mathbb{R}`),
        " it is the absolute value of a real number), and convergence is convergence of a sequence of real numbers (reason: limit), so here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`u, v \in K`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[u]_K - [v]_K
&= \left[\left([u]_K - [v]_K\right)_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= \left[\left([u]_K\right)_{11} - \left([v]_K\right)_{11}\right]_K
   \quad (\because \text{the difference of matrices is taken entrywise}) \\
&= [u - v]_K
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph([
        "and for ",
        math(String.raw`w \in K`),
        " (the value of the norm lies in ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        "; reason: square root of a real number),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|[w]_K\right\|
&= \sqrt{\sum_{i=1}^{1}\sum_{j=1}^{1}\left|\left([w]_K\right)_{ij}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \blkref{def_matrix_norm}\text{ with } n = 1 \text{}) \\
&= \sqrt{\left|\left([w]_K\right)_{11}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \text{the sum has only one term, } i = j = 1 \text{}) \\
&= \sqrt{|w|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= |w|
   \quad (\because |w| \in \mathbb{R}_{\ge 0} \text{ and } |w|^2 = |w|^2 \text{, so by the uniqueness of the value of }\blkref{definition_of_sqrt_r_positive}\text{. }\blkref{sqrt_nonnegative_existence_uniqueness})
\end{aligned}`,
      ),
      paragraph([
        "hold. Let ",
        math(String.raw`b \in \{a, a'\}`),
        "; then for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|[a_N]_K - [b]_K\right\|
&= \left\|[a_N - b]_K\right\|
   \quad (\because \text{above, } [u]_K - [v]_K = [u - v]_K) \\
&= \left|a_N - b\right|
   \quad (\because \text{above, } \|[w]_K\| = |w|) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \text{assumption } a_N \to b\text{. }\blkref{def_matrix_norm}\text{: convergence of sequences in } K \text{})
\end{aligned}`,
      ),
      paragraph([
        "holds. That is, in the sense of ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`[a_N]_K \to [a]_K`),
        " and ",
        math(String.raw`[a_N]_K \to [a']_K`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a
&= \left([a]_K\right)_{11}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= \left([a']_K\right)_{11}
   \quad (\because [a]_K = [a']_K\text{. }\blkref{matrix_norm_triangle_inequality}\text{ (4) with } n = 1 \text{, applied to the two convergences above}) \\
&= a'
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "対角行列の exp の成分（labels: exp_of_diagonal_matrix）が、成分の列の極限を二通りに求めて一致させるために、ラベル付きの根拠として置いた。行列の極限の一意性（labels: matrix_norm_triangle_inequality (4)）へ 1 行 1 列の行列（labels: def_one_by_one_matrix）を通して帰着させる。",
      ],
    },
  },
  {
    id: "exp_linear_map_006_definition_scalar_exp",
    kind: "definition",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 6 },
    title: { text: "exp of real and complex numbers" },
    labels: ["def_scalar_exp"],
    lean: ["Ising2D.real_exp_eq_oneByOne_exp_entry", "Ising2D.complex_exp_eq_oneByOne_exp_entry"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", and for ",
        math(String.raw`x \in K`),
        " define",
      ]),
      displayMath(String.raw`\exp(x) := \bigl(\exp([x]_K)\bigr)_{11} \in K`),
      paragraph([
        ". The ",
        math(String.raw`\exp`),
        " on the right-hand side is the matrix exp of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`n = 1`),
        ", applied to ",
        math(String.raw`[x]_K`),
        " of ",
        ref("def_one_by_one_matrix"),
        ", and since ",
        math(String.raw`\exp([x]_K) \in \mathrm{Mat}(1,K)`),
        ", its entry is an element of ",
        math(String.raw`K`),
        ". This determines maps ",
        math(String.raw`\exp : \mathbb{R} \to \mathbb{R}`),
        " and ",
        math(String.raw`\exp : \mathbb{C} \to \mathbb{C}`),
        ". From now on, ",
        math(String.raw`\exp`),
        " denotes the former if its argument is a real number, the latter if it is a complex number, and the matrix exp of ",
        ref("def_exp"),
        " if it is a matrix.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "それまで本文は指数関数を e^x・e^{iθ} や定義のない exp(x) で書いていた。新しい極限の議論を持ち込まず、既に定義と収束が済んでいる行列の exp の 1 行 1 列の場合として定めた。級数で直接定義する経路は、負の引数や複素数の引数での収束と積公式を数について証明し直す必要があるため採らなかった。",
      ],
    },
  },
  {
    id: "exp_linear_map_007_claim_scalar_exp_is_limit_of_partial_sums",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 7 },
    title: { text: "The exp of a number is the limit of the partial sums of the exponential series" },
    labels: ["scalar_exp_is_limit_of_partial_sums"],
    lean: ["Ising2D.CheckFermiSetup.complex_exp_partial_sum_tendsto", "Ising2D.real_exp_partial_sum_tendsto"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", and ",
        math(String.raw`x \in K`),
        ". As ",
        math(String.raw`N \to \infty`),
        ",",
      ]),
      displayMath(String.raw`\sum_{m=0}^{N}\frac{x^m}{m!} \to \exp(x)`),
      paragraph([
        "holds in ",
        math(String.raw`K`),
        " (in the sense of convergence of sequences in ",
        math(String.raw`K`),
        " in ",
        ref("def_matrix_norm"),
        "). Here the powers ",
        math(String.raw`x^m`),
        " (",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        ") are those of ",
        ref("def_power_of_real_number"),
        " for ",
        math(String.raw`K = \mathbb{R}`),
        " and those of ",
        ref("def_power_of_complex_number"),
        " for ",
        math(String.raw`K = \mathbb{C}`),
        ", and ",
        math(String.raw`0! := 1`),
        ". ",
        math(String.raw`\frac{x^m}{m!}`),
        " is the product of the real number ",
        math(String.raw`\frac{1}{m!}`),
        " and ",
        math(String.raw`x^m`),
        " (for ",
        math(String.raw`K = \mathbb{C}`),
        ", ",
        math(String.raw`\frac{1}{m!}`),
        " is made an element of ",
        math(String.raw`\mathbb{C}`),
        " by ",
        ref("inclusion_rr_to_cc"),
        " and then multiplied).",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (",
        math(String.raw`[x]_K^{\,m} = [x^m]_K`),
        "). We prove this by induction on ",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        ". For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[x]_K^{\,0}
&= I
   \quad (\because \text{the definition of matrix powers } A^0 := I\text{. }\blkref{def_exp}) \\
&= \left[I_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= [1]_K
   \quad (\because \text{the diagonal entry of the identity matrix is } 1) \\
&= [x^0]_K
   \quad (\because \text{the definition of powers } x^0 := 1\text{; for }K = \mathbb{R} \text{, }\blkref{def_power_of_real_number}\text{; for }K = \mathbb{C} \text{, }\blkref{def_power_of_complex_number})
\end{aligned}`,
      ),
      paragraph([
        "Assuming it holds for ",
        math(String.raw`m`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left([x]_K^{\,m+1}\right)_{11}
&= \left([x]_K^{\,m}[x]_K\right)_{11}
   \quad (\because \text{the definition of matrix powers } A^{m+1} := A^m A\text{. }\blkref{def_exp}) \\
&= \sum_{j=1}^{1}\left([x]_K^{\,m}\right)_{1j}\left([x]_K\right)_{j1}
   \quad (\because \text{entries of a matrix product. }\blkref{mat_mult}) \\
&= \left([x]_K^{\,m}\right)_{11}\left([x]_K\right)_{11}
   \quad (\because \text{the sum has only one term, } j=1 \text{}) \\
&= \left([x^m]_K\right)_{11}\left([x]_K\right)_{11}
   \quad (\because \text{induction hypothesis}) \\
&= x^m\,x
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= x^{m+1}
   \quad (\because \text{the definition of powers } x^{m+1} := x^m\,x\text{; for }K = \mathbb{R} \text{, }\blkref{def_power_of_real_number}\text{; for }K = \mathbb{C} \text{, }\blkref{def_power_of_complex_number})
\end{aligned}`,
      ),
      paragraph(["so"]),
      displayMath(
        String.raw`\begin{aligned}
[x]_K^{\,m+1}
&= \left[\left([x]_K^{\,m+1}\right)_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= [x^{m+1}]_K
   \quad (\because \text{the chain above})
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (entries of the partial sums). For the partial sum ",
        math(String.raw`S_N([x]_K) = \sum_{m=0}^{N}\frac{1}{m!}[x]_K^{\,m} \in \mathrm{Mat}(1,K)`),
        " of ",
        ref("def_matrix_exp_partial_sum"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(S_N([x]_K)\right)_{11}
&= \sum_{m=0}^{N}\frac{1}{m!}\left([x]_K^{\,m}\right)_{11}
   \quad (\because \text{the sum and scalar multiple of matrices are taken entrywise}\text{; for }K = \mathbb{C} \text{ by }\blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=0}^{N}\frac{1}{m!}\left([x^m]_K\right)_{11}
   \quad (\because \text{applying Step 1 to each term}) \\
&= \sum_{m=0}^{N}\frac{x^m}{m!}
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (limit). For ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\sum_{m=0}^{N}\frac{x^m}{m!} - \exp(x)\right|
&= \left|\left(S_N([x]_K)\right)_{11} - \exp(x)\right|
   \quad (\because \text{Step 2}) \\
&= \left|\left(S_N([x]_K)\right)_{11} - \left(\exp([x]_K)\right)_{11}\right|
   \quad (\because \blkref{def_scalar_exp}) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \blkref{exp_converges}\text{ (1b) applied to } n = 1,\ A = [x]_K,\ i = j = 1 \text{. }\textstyle\sum_{m=0}^{\infty}\frac{1}{m!}[x]_K^{\,m} = \exp([x]_K)\text{ is }\blkref{def_exp}\text{ (1), and the limit exists by }\blkref{matrix_exp_series_converges}\text{ (1)})
\end{aligned}`,
      ),
      paragraph([
        "and this is exactly the definition of convergence of sequences in ",
        math(String.raw`K`),
        " in ",
        ref("def_matrix_norm"),
        ".",
      ]),
    ],
    conversion: { status: "added", notes: ["数の exp を行列の exp から定義したことに伴い、指数級数との関係を主張として置いた。"] },
  },
  {
    id: "exp_linear_map_008_claim_scalar_exp_product",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 8 },
    title: { tex: String.raw`\exp(x)\exp(y) = \exp(x+y)` },
    labels: ["scalar_exp_product"],
    lean: ["Ising2D.real_scalar_exp_product", "Ising2D.complex_scalar_exp_product"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        " and ",
        math(String.raw`x, y \in K`),
        ",",
      ]),
      displayMath(String.raw`\exp(x)\exp(y) = \exp(x+y)`),
    ],
    proof: [
      paragraph([
        "Preparation. For matrices with 1 row and 1 column ",
        math(String.raw`A, B \in \mathrm{Mat}(1,K)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(AB)_{11}
&= \sum_{j=1}^{1} A_{1j}B_{j1}
   \quad (\because \text{entries of a matrix product. }\blkref{mat_mult}) \\
&= A_{11}B_{11}
   \quad (\because \text{the sum has only one term, } j=1 \text{})
\end{aligned}`,
      ),
      paragraph(["holds. Using this,"]),
      displayMath(
        String.raw`\begin{aligned}
\left([x]_K[y]_K\right)_{11}
&= \left([x]_K\right)_{11}\left([y]_K\right)_{11}
   \quad (\because \text{from the Preparation, } (AB)_{11} = A_{11}B_{11}) \\
&= xy
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= yx
   \quad (\because K \text{: commutativity of the product}\text{; for }K = \mathbb{C} \text{ by }\blkref{complex_numbers_form_a_field}) \\
&= \left([y]_K\right)_{11}\left([x]_K\right)_{11}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= \left([y]_K[x]_K\right)_{11}
   \quad (\because \text{from the Preparation, } (AB)_{11} = A_{11}B_{11})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
[x]_K[y]_K
&= \left[\left([x]_K[y]_K\right)_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= \left[\left([y]_K[x]_K\right)_{11}\right]_K
   \quad (\because \text{the chain above}) \\
&= [y]_K[x]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
[x]_K + [y]_K
&= \left[\left([x]_K + [y]_K\right)_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= \left[\left([x]_K\right)_{11} + \left([y]_K\right)_{11}\right]_K
   \quad (\because \text{the sum of matrices is taken entrywise}) \\
&= [x+y]_K
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph(["hold. Using the above,"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(x)\exp(y)
&= \bigl(\exp([x]_K)\bigr)_{11}\bigl(\exp([y]_K)\bigr)_{11}
   \quad (\because \blkref{def_scalar_exp}) \\
&= \bigl(\exp([x]_K)\exp([y]_K)\bigr)_{11}
   \quad (\because \text{from the Preparation, } (AB)_{11} = A_{11}B_{11}) \\
&= \bigl(\exp([x]_K+[y]_K)\bigr)_{11}
   \quad (\because [x]_K[y]_K = [y]_K[x]_K \text{ and the product formula for the exp of commuting matrices. }\blkref{theorem_exp_product}) \\
&= \bigl(\exp([x+y]_K)\bigr)_{11}
   \quad (\because [x]_K+[y]_K = [x+y]_K) \\
&= \exp(x+y)
   \quad (\because \blkref{def_scalar_exp})
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: ["数の exp を行列の exp から定義したことに伴い、指数法則を可換行列の exp 積公式から導いた。"] },
  },
  {
    id: "exp_linear_map_009_claim_scalar_exp_zero",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 9 },
    title: { tex: String.raw`\exp(0) = 1` },
    labels: ["scalar_exp_zero"],
    lean: ["Ising2D.real_scalar_exp_zero", "Ising2D.complex_scalar_exp_zero"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ". When ",
        math(String.raw`0, 1`),
        " are the zero element and the identity element of ",
        math(String.raw`K`),
        ",",
      ]),
      displayMath(String.raw`\exp(0) = 1`),
    ],
    proof: [
      paragraph([
        "Preparation. If ",
        math(String.raw`O \in \mathrm{Mat}(1,K)`),
        " is the zero matrix, then ",
        math(String.raw`O = [0]_K`),
        " (",
        ref("def_one_by_one_matrix"),
        "). For ",
        math(String.raw`m \in \mathbb{Z}_{\ge 1}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left([0]_K^{\,m}\right)_{11}
&= \left([0]_K^{\,m-1}[0]_K\right)_{11}
   \quad (\because \text{the definition of matrix powers } A^{m} := A^{m-1} A\text{. }\blkref{def_exp}) \\
&= \sum_{j=1}^{1}\left([0]_K^{\,m-1}\right)_{1j}\left([0]_K\right)_{j1}
   \quad (\because \text{entries of a matrix product. }\blkref{mat_mult}) \\
&= \left([0]_K^{\,m-1}\right)_{11}\left([0]_K\right)_{11}
   \quad (\because \text{the sum has only one term, } j=1 \text{}) \\
&= \left([0]_K^{\,m-1}\right)_{11}\cdot 0
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= 0
   \quad (\because K = \mathbb{R} \text{: }\blkref{real_times_zero_is_zero}\ (x \to ([0]_K^{\,m-1})_{11})\text{; } K = \mathbb{C} \text{: }\blkref{complex_times_zero_is_zero}\ (z \to ([0]_K^{\,m-1})_{11}))
\end{aligned}`,
      ),
      paragraph(["so"]),
      displayMath(
        String.raw`\begin{aligned}
[0]_K^{\,m}
&= \left[\left([0]_K^{\,m}\right)_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= [0]_K
   \quad (\because \text{the chain above}) \\
&= O
   \quad (\because \text{above, } O = [0]_K)
\end{aligned}`,
      ),
      paragraph([
        "holds. For the partial sums of ",
        ref("def_matrix_exp_partial_sum"),
        ", for ",
        math(String.raw`N = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_0([0]_K)
&= \sum_{m=0}^{0}\frac{1}{m!}[0]_K^{\,m}
   \quad (\because \blkref{def_matrix_exp_partial_sum}\text{: } S_N\ (N \to 0)) \\
&= \sum_{j=1}^{1}\frac{1}{(j-1)!}[0]_K^{\,j-1}
   \quad (\because K = \mathbb{R} \text{: shift the index by 1; } K = \mathbb{C} \text{: }\blkref{def_finite_sum_of_matrices_from_index_zero}\ (\text{the upper limit of the sum} \to 0,\ X_k \to \tfrac{1}{k!}[0]_{\mathbb{C}}^{\,k})) \\
&= \frac{1}{0!}[0]_K^{\,0}
   \quad (\because K = \mathbb{R} \text{: a sum of a single term is that term; } K = \mathbb{C} \text{: }\blkref{def_finite_sum_of_matrices}\text{, } \textstyle\sum_{j=1}^{1} X_j := X_1) \\
&= \frac{1}{0!}I
   \quad (\because \text{the definition of matrix powers } A^0 := I\text{. }\blkref{def_exp}) \\
&= I
   \quad (\because 0! = 1\text{ and }\blkref{inclusion_zz_to_rr_of_one}\text{; for }K = \mathbb{C} \text{ by }\blkref{scalar_multiple_by_one}) \\
&= \left[I_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= [1]_K
   \quad (\because \text{the diagonal entry of the identity matrix is } 1)
\end{aligned}`,
      ),
      paragraph([
        "and for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 1}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_N([0]_K)
&= \sum_{m=0}^{N}\frac{1}{m!}[0]_K^{\,m}
   \quad (\because \blkref{def_matrix_exp_partial_sum}\text{: } S_N) \\
&= \frac{1}{0!}[0]_K^{\,0} + \sum_{m=1}^{N}\frac{1}{m!}[0]_K^{\,m}
   \quad (\because \text{separating the 0th term}) \\
&= \frac{1}{0!}I + \sum_{m=1}^{N}\frac{1}{m!}[0]_K^{\,m}
   \quad (\because \text{the definition of matrix powers } A^0 := I\text{. }\blkref{def_exp}) \\
&= I + \sum_{m=1}^{N}\frac{1}{m!}[0]_K^{\,m}
   \quad (\because 0! = 1\text{ and }\blkref{inclusion_zz_to_rr_of_one}\text{; for }K = \mathbb{C} \text{ by }\blkref{scalar_multiple_by_one}) \\
&= I + \sum_{m=1}^{N}\frac{1}{m!}O
   \quad (\because \text{above, } [0]_K^{\,m} = O\ (m \ge 1)) \\
&= I + \sum_{m=1}^{N}O
   \quad (\because K = \mathbb{R} \text{: a scalar multiple of the zero matrix is the zero matrix; } K = \mathbb{C} \text{: }\blkref{scalar_multiple_of_zero_matrix}\ (\text{the claim's } m, n \to 1,\ a \to (1/m!)_{\mathbb{C}})\text{ applied to each term}) \\
&= I + O
   \quad (\because K = \mathbb{R} \text{: a sum of zero matrices is the zero matrix; } K = \mathbb{C} \text{: }\blkref{finite_sum_of_zero_matrices}\ (\text{the claim's } m, n \to 1,\ r \to N)) \\
&= I
   \quad (\because K = \mathbb{R} \text{: the zero matrix is the identity element for matrix addition; } K = \mathbb{C} \text{: }\blkref{matrix_plus_zero_matrix}\ (\text{the claim's } m, n \to 1,\ X \to I)) \\
&= \left[I_{11}\right]_K
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= [1]_K
   \quad (\because \text{the diagonal entry of the identity matrix is } 1)
\end{aligned}`,
      ),
      paragraph(["hold. Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\left\|S_N([0]_K) - [1]_K\right\|
&= \left\|[1]_K - [1]_K\right\|
   \quad (\because N = 0 \text{: the chain above for } N = 0 \text{; } N \ge 1 \text{: the chain above for } N \in \mathbb{Z}_{\ge 1} \text{}) \\
&= \|O\|
   \quad (\because K = \mathbb{R} \text{: the difference of matrices is taken entrywise; } K = \mathbb{C} \text{: }\blkref{matrix_difference_zero_iff_equal}\ (\text{the claim's } m, p \to 1,\ A, B \to [1]_{\mathbb{C}})\text{, the direction } \Leftarrow) \\
&= 0
   \quad (\because \blkref{matrix_norm_triangle_inequality}\text{ (1)})
\end{aligned}`,
      ),
      paragraph([
        "holds for every ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ", and a constant sequence of real numbers with value 0 converges to 0, so ",
        math(String.raw`S_N([0]_K) \to [1]_K`),
        " in the sense of ",
        ref("def_matrix_norm"),
        ". On the other hand, by ",
        ref("def_exp"),
        " (1) and ",
        ref("matrix_exp_series_converges"),
        " (1) (existence of the limit), ",
        math(String.raw`S_N([0]_K) \to \exp([0]_K)`),
        ". By the uniqueness of the limit in ",
        ref("matrix_norm_triangle_inequality"),
        " (4), ",
        math(String.raw`\exp([0]_K) = [1]_K`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(0)
&= \bigl(\exp([0]_K)\bigr)_{11}
   \quad (\because \blkref{def_scalar_exp}) \\
&= \left([1]_K\right)_{11}
   \quad (\because \exp([0]_K) = [1]_K) \\
&= 1
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "数の exp を行列の exp から定義したことに伴い置いた。数の列の極限の一意性はラベルを持つブロックが無いので、行列の部分和 S_N([0]_K) が定数列 [1]_K であることと、行列の極限の一意性（labels: matrix_norm_triangle_inequality (4)）から示した。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 準備の ([0]^m)_11 の鎖の最後の行の根拠が名前だけの「K の元に 0 を掛けると 0」だったので、K = ℝ なら real_times_zero_is_zero、K = ℂ なら complex_times_zero_is_zero（どちらも x・z → ([0]^{m-1})_11）の参照に替えた（式は不変）。Lean の具体版は無い（Lean は mathlib の Real.exp_zero・Complex.exp_zero を引く）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 部分和の鎖の「零行列のスカラー倍は零行列」「零行列どうしの和は零行列」「零行列は行列の加法の単位元」と差のノルムの鎖の「行列の差は成分ごと」は名前だけの根拠だったので、K = ℂ の側をそれぞれ scalar_multiple_of_zero_matrix（a → (1/m!)_ℂ）・finite_sum_of_zero_matrices（r → N）・matrix_plus_zero_matrix（X → I）・matrix_difference_zero_iff_equal（A, B → [1]_ℂ の ⇐）の参照に替えた。K = ℝ の側は実数の行列の和・スカラー倍・差・零行列を定めるブロックが本文に無いので名前のまま残した。finite_sum_of_zero_matrices は項の数が 1 以上の和についての主張で、N = 0 では第 0 項を分けた後の Σ_{m=1}^{0} が def_finite_sum_of_matrices で定まらないので、部分和の鎖を N = 0（def_finite_sum_of_matrices_from_index_zero と def_finite_sum_of_matrices の Σ_{j=1}^{1} X_j := X_1 で 1 項だけの和にする鎖）と N ∈ ℤ_{≥1}（もとの鎖）に分けた。どちらも [1]_K に着くので、すべての N ∈ ℤ_{≥0} で S_N([0]_K) = [1]_K であり、主張ともとの鎖の式は不変。",
      ],
    },
  },
  {
    id: "exp_linear_map_claim_real_exp_of_finite_sum",
    kind: "claim",
    title: { text: "The exp of a finite sum of real numbers is the finite product of the exps" },
    labels: ["real_exp_of_finite_sum"],
    lean: ["Ising2D.real_exp_of_finite_sum"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`x_1,\dots,x_m \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\exp\!\Bigl(\sum_{j=1}^{m} x_j\Bigr) = \prod_{j=1}^{m} \exp(x_j)`),
      paragraph([
        "holds. Here ",
        math(String.raw`\exp`),
        " is the map ",
        math(String.raw`\exp : \mathbb{R} \to \mathbb{R}`),
        " of ",
        ref("def_scalar_exp"),
        ", the sum on the left-hand side is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ", and the product on the right-hand side is the finite product of ",
        ref("def_finite_product_of_real_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\Bigl(\sum_{j=1}^{1} x_j\Bigr)
&= \exp(x_1)
   \quad (\because \blkref{def_finite_sum_of_real_numbers}) \\
&= \prod_{j=1}^{1} \exp(x_j)
   \quad (\because \blkref{def_finite_product_of_real_numbers}\ (r_j \to \exp(x_j))\ \text{applied from its right-hand side to its left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Assuming it holds for ",
        math(String.raw`m`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\Bigl(\sum_{j=1}^{m+1} x_j\Bigr)
&= \exp\!\Bigl(\Bigl(\sum_{j=1}^{m} x_j\Bigr) + x_{m+1}\Bigr)
   \quad (\because \blkref{def_finite_sum_of_real_numbers}) \\
&= \exp\!\Bigl(\sum_{j=1}^{m} x_j\Bigr)\exp(x_{m+1})
   \quad (\because \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to \textstyle\sum_{j=1}^{m} x_j,\ y \to x_{m+1})\ \text{applied from its right-hand side to its left-hand side}) \\
&= \Bigl(\prod_{j=1}^{m} \exp(x_j)\Bigr)\exp(x_{m+1})
   \quad (\because \text{induction hypothesis}) \\
&= \prod_{j=1}^{m+1} \exp(x_j)
   \quad (\because \blkref{def_finite_product_of_real_numbers}\ (r_j \to \exp(x_j))\ \text{applied from its right-hand side to its left-hand side})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 2 が exp(ǧ(ε)) = Π_μ exp(γ(θ̃_μ)(ε_μ − 1/2)) を「実数の指数法則（theorem_exp_product (n=1)）」と名前だけで根拠にしていた。theorem_exp_product は二つの行列の主張で、有限個の和には帰納法が要るので足した。Lean は具体版 Ising2D.real_exp_of_finite_sum（MathematicalTools/MatrixExponentialAndCommutators/ClaimRealExpOfFiniteSum.lean）、必要十分版 Ising2D.NecSuf.map_finSumLeft（和を積へ送る写像。NecSuf/AdditiveToMultiplicativeMapOfFiniteSum.lean）。数値検証: sagemath/check/real_exp_of_finite_sum/。",
      ],
    },
  },
  {
    id: "exp_linear_map_010_claim_real_exp_positive",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 10 },
    title: { tex: String.raw`\exp(x) > 0` },
    labels: ["real_exp_positive"],
    lean: ["Ising2D.real_exp_positive", "Ising2D.real_exp_mul_exp_neg", "Ising2D.real_exp_ne_zero", "Ising2D.real_exp_nonneg"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`x \in \mathbb{R}`),
        ", ",
        math(String.raw`\exp(x) > 0`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (nonzero). We have ",
        math(String.raw`-x \in \mathbb{R}`),
        ", and by ",
        ref("def_scalar_exp"),
        ", ",
        math(String.raw`\exp(x), \exp(-x) \in \mathbb{R}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(x)\exp(-x)
&= \exp\bigl(x + (-x)\bigr)
   \quad (\because \blkref{scalar_exp_product}) \\
&= \exp(0)
   \quad (\because \text{additive inverse}) \\
&= 1
   \quad (\because \blkref{scalar_exp_zero})
\end{aligned}`,
      ),
      paragraph([
        "holds. Assuming ",
        math(String.raw`\exp(x) = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1
&= \exp(x)\exp(-x)
   \quad (\because \text{the chain above}) \\
&= 0 \cdot \exp(-x)
   \quad (\because \text{assumption } \exp(x) = 0) \\
&= 0
   \quad (\because \blkref{real_zero_times_is_zero}\ \text{with its } x \text{ replaced by } \exp(-x) \text{})
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`1 \neq 0`),
        ". Hence ",
        math(String.raw`\exp(x) \neq 0`),
        ".",
      ]),
      paragraph([
        "Step 2 (nonnegative). We have ",
        math(String.raw`\frac{x}{2} \in \mathbb{R}`),
        ", and by ",
        ref("def_scalar_exp"),
        ", ",
        math(String.raw`\exp\!\left(\frac{x}{2}\right) \in \mathbb{R}`),
        ".",
      ]),
      paragraph([
        "As a preparatory calculation, let ",
        math(String.raw`r \in \mathbb{R}`),
        ". If ",
        math(String.raw`r \ge 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&\le r\,r
&&\bigl(\because\ 0 \le r\ \text{and multiplication preserves the real order}\bigr)\\
&= r^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to r)\bigr)
\end{aligned}`),
      paragraph(["If ", math(String.raw`r < 0`), ", then ", math(String.raw`r \le 0`), " by the total order on the reals, and"]),
      displayMath(String.raw`\begin{aligned}
0
&= r+(-r)
&&\bigl(\because\ \text{additive inverse}\bigr)\\
&\le 0+(-r)
&&\bigl(\because\ r \le 0\ \text{and addition preserves the order}\bigr)\\
&= -r
&&\bigl(\because\ 0\ \text{is the additive identity}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0
&\le (-r)(-r)
&&\bigl(\because\ 0 \le -r\ \text{and multiplication preserves the real order}\bigr)\\
&= r\,r
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a,b \to r)\bigr)\\
&= r^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to r)\bigr)
\end{aligned}`),
      paragraph(["Thus ", math(String.raw`r^2 \ge 0`), " in either case."]),
      displayMath(
        String.raw`\begin{aligned}
\exp(x)
&= \exp\!\left(\frac{x}{2} + \frac{x}{2}\right)
   \quad (\because \tfrac{x}{2} + \tfrac{x}{2} = x) \\
&= \exp\!\left(\frac{x}{2}\right)\exp\!\left(\frac{x}{2}\right)
   \quad (\because \blkref{scalar_exp_product}) \\
&= \left(\exp\!\left(\frac{x}{2}\right)\right)^2
   \quad (\because \text{definition of powers}) \\
&\ge 0
   \quad (\because \text{the calculation above with } r = \exp(x/2) \text{ applied})
\end{aligned}`,
      ),
      paragraph([
        "From ",
        math(String.raw`\exp(x) \ge 0`),
        " in Step 2 and ",
        math(String.raw`\exp(x) \neq 0`),
        " in Step 1, ",
        math(String.raw`\exp(x) > 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "実数の exp を行列の exp から定義したことに伴い置いた。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: Step 1 の背理の鎖の最後の行 0·exp(−x) = 0 の根拠が名前だけの「ℝ の元に 0 を掛けると 0」だったので、real_zero_times_is_zero（その x に exp(−x) を入れる）の参照に替えた（式は不変）。Lean の具体版 Ising2D.real_exp_ne_zero の同じ段も、mathlib の zero_mul から具体版 Ising2D.real_zero_times_is_zero に替えた。",
      ],
    },
  },
  {
    id: "exp_linear_map_011_claim_real_exp_strictly_increasing",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 11 },
    title: { text: "The exp of real numbers is strictly increasing" },
    labels: ["real_exp_strictly_increasing"],
    lean: ["Ising2D.real_exp_strictly_increasing", "Ising2D.real_exp_gt_one_of_pos"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`x, y \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`x < y`),
        ", then ",
        math(String.raw`\exp(x) < \exp(y)`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (if ",
        math(String.raw`a > 0`),
        ", then ",
        math(String.raw`\exp(a) > 1`),
        "). Let ",
        math(String.raw`a \in \mathbb{R}`),
        " with ",
        math(String.raw`a > 0`),
        ". We use ",
        math(String.raw`E_N(a) = \sum_{m=0}^{N}\frac{a^m}{m!}`),
        " of ",
        ref("def_real_exp_series"),
        " and its limit ",
        math(String.raw`E(a) = \lim_{N\to\infty}E_N(a)`),
        ", which exists by ",
        ref("real_exp_series_converges"),
        " (1) (applicable since ",
        math(String.raw`a \in \mathbb{R}_{\ge 0}`),
        "). For ",
        math(String.raw`u \in \mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|[u]_{\mathbb{R}}\right\|
&= \sqrt{\sum_{i=1}^{1}\sum_{j=1}^{1}\left|\left([u]_{\mathbb{R}}\right)_{ij}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \blkref{def_matrix_norm}\text{ with } n = 1 \text{}) \\
&= \sqrt{\left|\left([u]_{\mathbb{R}}\right)_{11}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \text{the sum has only one term, } i = j = 1 \text{}) \\
&= \sqrt{|u|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= |u|
   \quad (\because |u| \in \mathbb{R}_{\ge 0} \text{ and } |u|^2 = |u|^2 \text{, so by the uniqueness of the value of }\blkref{definition_of_sqrt_r_positive}\text{. }\blkref{sqrt_nonnegative_existence_uniqueness})
\end{aligned}`,
      ),
      paragraph([
        "and for ",
        math(String.raw`u, v \in \mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[u]_{\mathbb{R}} - [v]_{\mathbb{R}}
&= \left[\left([u]_{\mathbb{R}} - [v]_{\mathbb{R}}\right)_{11}\right]_{\mathbb{R}}
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= \left[\left([u]_{\mathbb{R}}\right)_{11} - \left([v]_{\mathbb{R}}\right)_{11}\right]_{\mathbb{R}}
   \quad (\because \text{the difference of matrices is taken entrywise}) \\
&= [u - v]_{\mathbb{R}}
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph([
        "hold. Hence for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|[E_N(a)]_{\mathbb{R}} - [E(a)]_{\mathbb{R}}\right\|
&= \left\|[E_N(a) - E(a)]_{\mathbb{R}}\right\|
   \quad (\because \text{above, } [u]_{\mathbb{R}} - [v]_{\mathbb{R}} = [u - v]_{\mathbb{R}}) \\
&= \left|E_N(a) - E(a)\right|
   \quad (\because \text{above, } \|[u]_{\mathbb{R}}\| = |u|) \\
&\to 0 \quad (N \to \infty)
   \quad (\because E(a) \text{ is the limit of } (E_N(a))_N \text{. }\blkref{def_real_exp_series}\text{, }\blkref{real_exp_series_converges}\text{ (1)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\left\|[E_N(a)]_{\mathbb{R}} - [\exp(a)]_{\mathbb{R}}\right\|
&= \left\|[E_N(a) - \exp(a)]_{\mathbb{R}}\right\|
   \quad (\because \text{above, } [u]_{\mathbb{R}} - [v]_{\mathbb{R}} = [u - v]_{\mathbb{R}}) \\
&= \left|E_N(a) - \exp(a)\right|
   \quad (\because \text{above, } \|[u]_{\mathbb{R}}\| = |u|) \\
&= \left|\sum_{m=0}^{N}\frac{a^m}{m!} - \exp(a)\right|
   \quad (\because \blkref{def_real_exp_series}\text{: the definition of } E_N(a) \text{. The powers } a^m \text{ are those of }\blkref{def_power_of_real_number}\text{}) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \blkref{scalar_exp_is_limit_of_partial_sums}\text{ with } K = \mathbb{R},\ x = a \text{})
\end{aligned}`,
      ),
      paragraph([
        "hold. Since, in the sense of ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`[E_N(a)]_{\mathbb{R}} \to [E(a)]_{\mathbb{R}}`),
        " and ",
        math(String.raw`[E_N(a)]_{\mathbb{R}} \to [\exp(a)]_{\mathbb{R}}`),
        ", the uniqueness of the limit in ",
        ref("matrix_norm_triangle_inequality"),
        " (4) gives ",
        math(String.raw`[E(a)]_{\mathbb{R}} = [\exp(a)]_{\mathbb{R}}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E(a)
&= \left([E(a)]_{\mathbb{R}}\right)_{11}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= \left([\exp(a)]_{\mathbb{R}}\right)_{11}
   \quad (\because [E(a)]_{\mathbb{R}} = [\exp(a)]_{\mathbb{R}}) \\
&= \exp(a)
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph(["holds. Hence"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(a)
&= E(a)
   \quad (\because \text{above, } E(a) = \exp(a)) \\
&\ge E_1(a)
   \quad (\because \blkref{real_exp_series_converges}\text{ (2)}) \\
&= 1 + a
   \quad (\because E_1(a) = \tfrac{a^0}{0!} + \tfrac{a^1}{1!}\text{; }\blkref{def_real_exp_series}\text{: } E_N(a) \text{ and its } a^0 := 1,\ 0! := 1) \\
&> 1
   \quad (\because a > 0)
\end{aligned}`,
      ),
      paragraph([
        "Step 2. Since ",
        math(String.raw`x < y`),
        ", ",
        math(String.raw`y - x \in \mathbb{R}`),
        " satisfies ",
        math(String.raw`y - x > 0`),
        ", so applying Step 1 to ",
        math(String.raw`a := y - x`),
        " gives ",
        math(String.raw`\exp(y - x) > 1`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(y)
&= \exp\bigl(x + (y-x)\bigr)
   \quad (\because x + (y - x) = y) \\
&= \exp(x)\exp(y-x)
   \quad (\because \blkref{scalar_exp_product}) \\
&> \exp(x)\cdot 1
   \quad (\because \exp(y-x) > 1 \text{: multiplying both sides by } \exp(x) > 0\ \blkref{real_exp_positive}\text{}) \\
&= \exp(x)
   \quad (\because 1 \text{ is the multiplicative identity})
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: ["実数の exp を行列の exp から定義したことに伴い置いた。"] },
  },
  {
    id: "exp_linear_map_012_claim_complex_exp_of_real_argument",
    kind: "claim",
    origin: { path: "structured-latex/content/003_exp_linear_map.ts", ordinal: 12 },
    title: { text: "The exp of real numbers and the exp of complex numbers agree on the real numbers" },
    labels: ["complex_exp_of_real_argument"],
    lean: ["Ising2D.complex_exp_of_real_argument", "Ising2D.complex_exp_of_real_argument_add", "Ising2D.complex_exp_of_real_argument_mul", "Ising2D.complex_exp_of_real_argument_sub", "Ising2D.complex_exp_of_real_argument_pow", "Ising2D.complex_exp_of_real_argument_term", "Ising2D.complex_exp_of_real_argument_partial_sum", "Ising2D.complex_exp_of_real_argument_tendsto_real", "Ising2D.complex_exp_of_real_argument_tendsto_complex"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`x \in \mathbb{R}`),
        ", in the notation of ",
        ref("inclusion_rr_to_cc"),
        ",",
      ]),
      displayMath(String.raw`\exp\!\left(x_{\mathbb{C}}\right) = \left(\exp(x)\right)_{\mathbb{C}}`),
      paragraph([
        "holds. The left-hand side is the exp of complex numbers, and the inner part of the right-hand side is the exp of real numbers (",
        ref("def_scalar_exp"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`a, b \in \mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a_{\mathbb{C}} + b_{\mathbb{C}}
&= (a,0) + (b,0)
   \quad (\because \blkref{inclusion_rr_to_cc}) \\
&= (a+b,\ 0+0)
   \quad (\because \blkref{definition_of_cc}\text{ (the sum)}) \\
&= (a+b,\ 0)
   \quad (\because 0+0 = 0) \\
&= (a+b)_{\mathbb{C}}
   \quad (\because \blkref{inclusion_rr_to_cc})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
a_{\mathbb{C}}\,b_{\mathbb{C}}
&= (a,0)\,(b,0)
   \quad (\because \blkref{inclusion_rr_to_cc}) \\
&= (ab - 0\cdot 0,\ a\cdot 0 + 0\cdot b)
   \quad (\because \blkref{definition_of_cc}\text{ (the product)}) \\
&= (ab - 0,\ a\cdot 0 + 0\cdot b)
   \quad (\because \blkref{real_zero_times_is_zero}\ (x \to 0)) \\
&= (ab - 0,\ 0 + 0\cdot b)
   \quad (\because \blkref{real_times_zero_is_zero}\ (x \to a)) \\
&= (ab - 0,\ 0 + 0)
   \quad (\because \blkref{real_zero_times_is_zero}\ (x \to b)) \\
&= (ab,\ 0 + 0)
   \quad (\because \blkref{real_minus_zero_is_self}\ (a \to ab)) \\
&= (ab,\ 0)
   \quad (\because 0+0 = 0) \\
&= (ab)_{\mathbb{C}}
   \quad (\because \blkref{inclusion_rr_to_cc})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
a_{\mathbb{C}} - b_{\mathbb{C}}
&= a_{\mathbb{C}} + \left(-b_{\mathbb{C}}\right)
   \quad (\because \mathbb{C}\text{: a difference is the addition of the additive inverse}) \\
&= a_{\mathbb{C}} + (-1)_{\mathbb{C}}\, b_{\mathbb{C}}
   \quad (\because \blkref{multiply_by_minus_one}\text{. }-1_{\mathbb{C}} \text{ is the shorthand from }\blkref{inclusion_rr_to_cc}\text{, } r_{\mathbb{C}} \text{ with } r = -1) \\
&= a_{\mathbb{C}} + \left((-1)\,b\right)_{\mathbb{C}}
   \quad (\because \text{the product chain above}) \\
&= \left(a + (-1)\,b\right)_{\mathbb{C}}
   \quad (\because \text{the sum chain above}) \\
&= (a-b)_{\mathbb{C}}
   \quad (\because \text{the arithmetic operations on real numbers}\text{. }\blkref{real_minus_one_times_is_negation})
\end{aligned}`,
      ),
      paragraph([
        "Next, for ",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        " we prove ",
        math(String.raw`\left(x_{\mathbb{C}}\right)^m = \left(x^m\right)_{\mathbb{C}}`),
        " by induction on ",
        math(String.raw`m`),
        " (the definitions of powers ",
        math(String.raw`x^0 := 1`),
        " and ",
        math(String.raw`x^{m+1} := x^m\,x`),
        " are, on the left-hand side, those of ",
        ref("def_power_of_complex_number"),
        " for ",
        math(String.raw`K = \mathbb{C}`),
        ", and in the inner part of the right-hand side, those of ",
        ref("def_power_of_real_number"),
        " for ",
        math(String.raw`K = \mathbb{R}`),
        "). For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(x_{\mathbb{C}}\right)^0
&= 1_{\mathbb{C}}
   \quad (\because \text{the definition of powers } x^0 := 1 \text{ with } K = \mathbb{C} \text{. }\blkref{def_power_of_complex_number}) \\
&= \left(x^0\right)_{\mathbb{C}}
   \quad (\because 1_{\mathbb{C}} \text{ is the shorthand from }\blkref{inclusion_rr_to_cc}\text{, } r_{\mathbb{C}} \text{ with } r = 1\text{, and the definition of powers } x^0 := 1 \text{ with } K = \mathbb{R} \text{. }\blkref{def_power_of_real_number})
\end{aligned}`,
      ),
      paragraph([
        "Assuming it holds for ",
        math(String.raw`m`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(x_{\mathbb{C}}\right)^{m+1}
&= \left(x_{\mathbb{C}}\right)^m x_{\mathbb{C}}
   \quad (\because \text{the definition of powers } x^{m+1} := x^m\,x \text{ with } K = \mathbb{C} \text{. }\blkref{def_power_of_complex_number}) \\
&= \left(x^m\right)_{\mathbb{C}}\, x_{\mathbb{C}}
   \quad (\because \text{induction hypothesis}) \\
&= \left(x^m\,x\right)_{\mathbb{C}}
   \quad (\because \text{the product chain above}) \\
&= \left(x^{m+1}\right)_{\mathbb{C}}
   \quad (\because \text{the definition of powers } x^{m+1} := x^m\,x \text{ with } K = \mathbb{R} \text{. }\blkref{def_power_of_real_number})
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence for ",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\left(x_{\mathbb{C}}\right)^m}{m!}
&= \left(\frac{1}{m!}\right)_{\mathbb{C}}\left(x_{\mathbb{C}}\right)^m
   \quad (\because K = \mathbb{C} \text{: } x^m/m! \text{ is the product with the real coefficient } 1/m! \text{ via }\blkref{inclusion_rr_to_cc}\text{. }\blkref{scalar_exp_is_limit_of_partial_sums}\text{: the reading, in its statement, of } x^m/m! \text{}) \\
&= \left(\frac{1}{m!}\right)_{\mathbb{C}}\left(x^m\right)_{\mathbb{C}}
   \quad (\because \text{above, } \left(x_{\mathbb{C}}\right)^m = \left(x^m\right)_{\mathbb{C}}) \\
&= \left(\frac{1}{m!}\,x^m\right)_{\mathbb{C}}
   \quad (\because \text{the product chain above}) \\
&= \left(\frac{x^m}{m!}\right)_{\mathbb{C}}
   \quad (\because \text{the arithmetic operations on real numbers})
\end{aligned}`,
      ),
      paragraph([
        "holds. For ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ", put ",
        math(String.raw`E_N := \sum_{m=0}^{N}\frac{x^m}{m!} \in \mathbb{R}`),
        ", and prove ",
        math(String.raw`\sum_{m=0}^{N}\frac{\left(x_{\mathbb{C}}\right)^m}{m!} = \left(E_N\right)_{\mathbb{C}}`),
        " by induction on ",
        math(String.raw`N`),
        ". For ",
        math(String.raw`N = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{m=0}^{0}\frac{\left(x_{\mathbb{C}}\right)^m}{m!}
&= \frac{\left(x_{\mathbb{C}}\right)^0}{0!}
   \quad (\because \text{the sum has only one term, } m = 0 \text{}) \\
&= \left(\frac{x^0}{0!}\right)_{\mathbb{C}}
   \quad (\because \text{the term chain above}) \\
&= \left(E_0\right)_{\mathbb{C}}
   \quad (\because E_0 \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Assuming it holds for ",
        math(String.raw`N`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{m=0}^{N+1}\frac{\left(x_{\mathbb{C}}\right)^m}{m!}
&= \sum_{m=0}^{N}\frac{\left(x_{\mathbb{C}}\right)^m}{m!} + \frac{\left(x_{\mathbb{C}}\right)^{N+1}}{(N+1)!}
   \quad (\because \text{separating the last term of a finite sum}) \\
&= \left(E_N\right)_{\mathbb{C}} + \frac{\left(x_{\mathbb{C}}\right)^{N+1}}{(N+1)!}
   \quad (\because \text{induction hypothesis}) \\
&= \left(E_N\right)_{\mathbb{C}} + \left(\frac{x^{N+1}}{(N+1)!}\right)_{\mathbb{C}}
   \quad (\because \text{the term chain above}) \\
&= \left(E_N + \frac{x^{N+1}}{(N+1)!}\right)_{\mathbb{C}}
   \quad (\because \text{the sum chain above}) \\
&= \left(E_{N+1}\right)_{\mathbb{C}}
   \quad (\because E_{N+1} \text{: its definition, and separating the last term of a finite sum})
\end{aligned}`,
      ),
      paragraph([
        "holds. Also, for ",
        math(String.raw`u, v, w \in \mathbb{C}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[u]_{\mathbb{C}} - [v]_{\mathbb{C}}
&= \left[\left([u]_{\mathbb{C}} - [v]_{\mathbb{C}}\right)_{11}\right]_{\mathbb{C}}
   \quad (\because \text{a matrix with 1 row and 1 column is determined by its entry alone. }\blkref{def_one_by_one_matrix}) \\
&= \left[\left([u]_{\mathbb{C}}\right)_{11} - \left([v]_{\mathbb{C}}\right)_{11}\right]_{\mathbb{C}}
   \quad (\because \blkref{def_matrix_difference}\text{ with } m = p = 1,\ i = k = 1 \text{}) \\
&= [u - v]_{\mathbb{C}}
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\left\|[w]_{\mathbb{C}}\right\|
&= \sqrt{\sum_{i=1}^{1}\sum_{j=1}^{1}\left|\left([w]_{\mathbb{C}}\right)_{ij}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \blkref{def_matrix_norm}\text{ with } n = 1 \text{}) \\
&= \sqrt{\left|\left([w]_{\mathbb{C}}\right)_{11}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \text{the sum has only one term, } i = j = 1 \text{}) \\
&= \sqrt{|w|^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= |w|
   \quad (\because |w| \in \mathbb{R}_{\ge 0} \text{ and } |w|^2 = |w|^2 \text{, so by the uniqueness of the value of }\blkref{definition_of_sqrt_r_positive}\text{. }\blkref{sqrt_nonnegative_existence_uniqueness})
\end{aligned}`,
      ),
      paragraph([
        "hold. Below, ",
        math(String.raw`\exp(x) \in \mathbb{R}`),
        " and ",
        math(String.raw`\exp(x_{\mathbb{C}}) \in \mathbb{C}`),
        " are quantities determined by limits, and here we escape to ",
        math(String.raw`\mathbb{R}`),
        " (reason: limit; ",
        ref("def_exp"),
        "). The partial sum ",
        math(String.raw`E_N`),
        " is a finite sum. Using the above, for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|\left[\left(E_N\right)_{\mathbb{C}}\right]_{\mathbb{C}} - \left[\left(\exp(x)\right)_{\mathbb{C}}\right]_{\mathbb{C}}\right\|
&= \left\|\left[\left(E_N\right)_{\mathbb{C}} - \left(\exp(x)\right)_{\mathbb{C}}\right]_{\mathbb{C}}\right\|
   \quad (\because \text{above, } [u]_{\mathbb{C}} - [v]_{\mathbb{C}} = [u - v]_{\mathbb{C}}) \\
&= \left|\left(E_N\right)_{\mathbb{C}} - \left(\exp(x)\right)_{\mathbb{C}}\right|
   \quad (\because \text{above, } \|[w]_{\mathbb{C}}\| = |w|) \\
&= \left|\left(E_N - \exp(x)\right)_{\mathbb{C}}\right|
   \quad (\because \text{the difference chain above}) \\
&= \left|E_N - \exp(x)\right|
   \quad (\because \blkref{abs_basic_properties}\text{ (5)}) \\
&= \left|\sum_{m=0}^{N}\frac{x^m}{m!} - \exp(x)\right|
   \quad (\because E_N \text{: definition}) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \blkref{scalar_exp_is_limit_of_partial_sums}\text{ with } K = \mathbb{R} \text{. }\blkref{def_matrix_norm}\text{: convergence of sequences in } K \text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\left\|\left[\left(E_N\right)_{\mathbb{C}}\right]_{\mathbb{C}} - \left[\exp\!\left(x_{\mathbb{C}}\right)\right]_{\mathbb{C}}\right\|
&= \left\|\left[\left(E_N\right)_{\mathbb{C}} - \exp\!\left(x_{\mathbb{C}}\right)\right]_{\mathbb{C}}\right\|
   \quad (\because \text{above, } [u]_{\mathbb{C}} - [v]_{\mathbb{C}} = [u - v]_{\mathbb{C}}) \\
&= \left|\left(E_N\right)_{\mathbb{C}} - \exp\!\left(x_{\mathbb{C}}\right)\right|
   \quad (\because \text{above, } \|[w]_{\mathbb{C}}\| = |w|) \\
&= \left|\sum_{m=0}^{N}\frac{\left(x_{\mathbb{C}}\right)^m}{m!} - \exp\!\left(x_{\mathbb{C}}\right)\right|
   \quad (\because \text{the partial sum chain above}) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \blkref{scalar_exp_is_limit_of_partial_sums}\text{ with } K = \mathbb{C} \text{. }\blkref{def_matrix_norm}\text{: convergence of sequences in } K \text{})
\end{aligned}`,
      ),
      paragraph([
        "hold. Since, in the sense of ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`\left[\left(E_N\right)_{\mathbb{C}}\right]_{\mathbb{C}} \to \left[\left(\exp(x)\right)_{\mathbb{C}}\right]_{\mathbb{C}}`),
        " and ",
        math(String.raw`\left[\left(E_N\right)_{\mathbb{C}}\right]_{\mathbb{C}} \to \left[\exp\!\left(x_{\mathbb{C}}\right)\right]_{\mathbb{C}}`),
        ", the uniqueness of the limit in ",
        ref("matrix_norm_triangle_inequality"),
        " (4) gives ",
        math(String.raw`\left[\exp\!\left(x_{\mathbb{C}}\right)\right]_{\mathbb{C}} = \left[\left(\exp(x)\right)_{\mathbb{C}}\right]_{\mathbb{C}}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(x_{\mathbb{C}}\right)
&= \left(\left[\exp\!\left(x_{\mathbb{C}}\right)\right]_{\mathbb{C}}\right)_{11}
   \quad (\because \blkref{def_one_by_one_matrix}) \\
&= \left(\left[\left(\exp(x)\right)_{\mathbb{C}}\right]_{\mathbb{C}}\right)_{11}
   \quad (\because \left[\exp\!\left(x_{\mathbb{C}}\right)\right]_{\mathbb{C}} = \left[\left(\exp(x)\right)_{\mathbb{C}}\right]_{\mathbb{C}}) \\
&= \left(\exp(x)\right)_{\mathbb{C}}
   \quad (\because \blkref{def_one_by_one_matrix})
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: { status: "added", notes: ["実数の exp と複素数の exp を別々の写像として定義したので、両者の関係を主張として置いた。", "2026-11-01: 1 行 1 列の複素行列の差の鎖で名前だけの根拠だった「行列の差は成分ごと」を、行列の差の定義 def_matrix_difference へのラベル参照に替えた。式と段は変えていない。", "2026-11-15（Lean の通しの証明のゴールラインの確認）: 準備の積の鎖の (ab − 0·0, a·0 + 0·b) = (ab, 0) の行は、ℝ の 0·0 = 0・a·0 = 0・0·b = 0 と ab − 0 = ab・0 + 0 = 0 を名前だけの根拠 1 つで束ねていたので、real_zero_times_is_zero（x → 0）・real_times_zero_is_zero（x → a）・real_zero_times_is_zero（x → b）・ℝ で u − 0 = u（u → ab）・0 + 0 = 0 の 5 行に割った（鎖の両端は不変）。Lean の具体版は無い（Lean は mathlib の Complex.ofReal_exp を引く）。数値検証: sagemath/check/complex_exp_of_real_argument/check_preparation_sum_product_difference.sage。", "2026-11-15（Lean の通しの証明のゴールラインの確認）: 同じ鎖の名前だけの根拠「ℝ で u − 0 = u（u → ab）」を real_minus_zero_is_self（a → ab）の参照に替えた（式は不変）。"] },
  },
  {
    id: "calc_formulae_definition_cosh_sinh",
    kind: "definition",
    origin: { path: "structured-latex/content/000_calculation_formulae_00_09.ts", ordinal: 1 },
    title: { text: "Hyperbolic cosine and hyperbolic sine" },
    labels: ["def_cosh_sinh"],
    lean: ["Ising2D.real_cosh_sinh_eq"],
    statement: [
      paragraph(["For ", math(String.raw`x\in\mathbb R`), ", using the exp of real numbers of ", ref("def_scalar_exp"), ", we define"]),
      displayMath(String.raw`\cosh x:=\frac{\exp(x)+\exp(-x)}2,\qquad \sinh x:=\frac{\exp(x)-\exp(-x)}2`),
      paragraph(["This defines cosh and sinh."]),
    ],
    conversion: { status: "added", notes: ["双曲線関数の定義と、その性質を依存境界で分離した。", "定義のない実数値の指数関数を使っていたので、実数の exp（labels: def_scalar_exp）を引く形にし、計算公式の章から実数の exp の直後へ移した。"] },
  },
  {
    id: "calc_formulae_000b_claim_cosh_sinh_basic_properties",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_00_09.ts", ordinal: 1 },
    title: { tex: String.raw`\cosh,\ \sinh\text{: basic properties}` },
    labels: ["cosh_sinh_basic_properties"],
    lean: ["Ising2D.cosh_sinh_basic_properties_1", "Ising2D.cosh_sinh_basic_properties_2", "Ising2D.cosh_sinh_basic_properties_3", "Ising2D.cosh_sub_sinh_eq_exp_neg", "Ising2D.cosh_add_sinh_eq_exp", "Ising2D.cosh_sub_sinh_pos", "Ising2D.real_cosh_gt_sinh", "Ising2D.two_cosh_pos", "Ising2D.cosh_pos_of_two_cosh_pos", "Ising2D.real_neg_lt_zero_of_pos", "Ising2D.real_exp_neg_lt_one", "Ising2D.real_one_lt_exp", "Ising2D.real_exp_sub_exp_neg_pos", "Ising2D.real_sinh_pos_of_pos"],
    statement: [
      paragraph([
        "For the values of ", ref("def_cosh_sinh"), " at ", math(String.raw`x\in\mathbb R`), ", the following hold.",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`\cosh x - \sinh x = \exp(-x) > 0`),
          " and ",
          math(String.raw`\cosh x + \sinh x = \exp(x) > 0`),
          ". In particular, ",
          math(String.raw`\cosh x > 0`),
          " and ",
          math(String.raw`\cosh x > \sinh x`),
          ".",
        ],
        ["(2) ", math(String.raw`(\cosh x)^2 - (\sinh x)^2 = 1`), "."],
        [
          "(3) If ",
          math(String.raw`x > 0`),
          ", then ",
          math(String.raw`\cosh x > \sinh x > 0`),
          ".",
        ],
        [
          "(4) For ",
          math(String.raw`a, b \in \mathbb{R}_{>0}`),
          ", ",
          math(String.raw`a^2 = b^2 \iff a = b`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph(["Proof of (1)."]),
      displayMath(
        String.raw`\begin{aligned}
\cosh x - \sinh x
&= \frac{\exp(x) + \exp(-x)}{2} - \frac{\exp(x) - \exp(-x)}{2}
&&(\because\ \cosh,\ \sinh\ \text{: definition})\\
&= \frac{\bigl(\exp(x) + \exp(-x)\bigr) - \bigl(\exp(x) - \exp(-x)\bigr)}{2}
&&(\because\ \text{difference of fractions with equal denominators})\\
&= \frac{2\exp(-x)}{2}
&&(\because\ \text{simplifying the numerator}\text{. }\blkref{real_sum_of_two_equal_terms_is_twice})\\
&= \exp(-x)
&&(\because\ \text{cancellation}\text{. }\blkref{real_twice_quotient_by_two_is_original})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\cosh x + \sinh x
&= \frac{\exp(x) + \exp(-x)}{2} + \frac{\exp(x) - \exp(-x)}{2}
&&(\because\ \cosh,\ \sinh\ \text{: definition})\\
&= \frac{\bigl(\exp(x) + \exp(-x)\bigr) + \bigl(\exp(x) - \exp(-x)\bigr)}{2}
&&(\because\ \text{sum of fractions with equal denominators})\\
&= \frac{2\exp(x)}{2}
&&(\because\ \text{simplifying the numerator}\text{. }\blkref{real_sum_of_two_equal_terms_is_twice})\\
&= \exp(x)
&&(\because\ \text{cancellation}\text{. }\blkref{real_twice_quotient_by_two_is_original})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\cosh x - \sinh x
&= \exp(-x)
&&(\because\ \text{the first equality above})\\
&> 0
&&(\because\ \exp\ \text{: positivity. }\blkref{real_exp_positive})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\cosh x - \sinh x > 0
&\Longrightarrow \cosh x > \sinh x
&&(\because\ \text{adding}\ \sinh x\ \text{to both sides})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2\cosh x
&= (\cosh x - \sinh x) + (\cosh x + \sinh x)
&&(\because\ \text{simplifying the right-hand side}\text{. }\blkref{real_sum_of_two_equal_terms_is_twice})\\
&= \exp(-x) + \exp(x)
&&(\because\ \text{the 2 equalities above})\\
&> 0
&&(\because\ \exp\ \text{: positivity. }\blkref{real_exp_positive})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2\cosh x > 0
&\Longrightarrow \cosh x > 0
&&(\because\ \text{dividing both sides by}\ 2 > 0\ (\blkref{real_zero_less_than_two})\ \text{})
\end{aligned}`,
      ),
      paragraph(["Proof of (2)."]),
      displayMath(
        String.raw`\begin{aligned}
(\cosh x)^2 - (\sinh x)^2
&= (\cosh x - \sinh x)(\cosh x + \sinh x)
&&(\because\ \blkref{square_of_real_number_is_product}\ \text{and factoring a difference of squares})\\
&= \exp(-x)\exp(x)
&&(\because\ \text{the 2 equalities of (1)})\\
&= \exp(-x + x)
&&(\because\ \blkref{scalar_exp_product})\\
&= \exp(0)
&&(\because\ -x + x = 0)\\
&= 1
&&(\because\ \blkref{scalar_exp_zero})
\end{aligned}`,
      ),
      paragraph(["Proof of (3)."]),
      displayMath(
        String.raw`\begin{aligned}
x>0
&\Longrightarrow -x<0
&&(\because\ \text{multiplying both sides by }-1<0\text{ reverses the inequality}\text{. }\blkref{real_minus_one_times_is_negation}\text{, }\blkref{real_times_zero_is_zero})\\
x>0
&\Longrightarrow 0<x
&&(\because\ \text{swapping the two sides of the same inequality})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\exp(-x)
&< \exp(0)
&&(\because\ -x < 0\ \text{and}\ \blkref{real_exp_strictly_increasing})\\
&= 1
&&(\because\ \blkref{scalar_exp_zero})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
1
&= \exp(0)
&&(\because\ \blkref{scalar_exp_zero})\\
&< \exp(x)
&&(\because\ 0 < x\ \text{and}\ \blkref{real_exp_strictly_increasing})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\exp(-x)<1<\exp(x)
&\Longrightarrow \exp(-x)<\exp(x)
&&(\because\ \mathbb R\text{: transitivity of the order})\\
&\Longrightarrow \exp(x)-\exp(-x)>0
&&(\because\ \text{adding }-\exp(-x)\text{ to both sides})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh x
&= \frac{\exp(x) - \exp(-x)}{2}
&&(\because\ \sinh\ \text{: definition})\\
&> 0
&&(\because\ \text{a positive real number divided by}\ 2 > 0\ (\blkref{real_zero_less_than_two})\ \text{is positive; }\blkref{real_inverse_of_positive_is_positive}\text{, }\blkref{real_product_of_positives_is_positive})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\cosh x>\sinh x\ \land\ \sinh x>0
&\Longrightarrow \cosh x>\sinh x>0
&&(\because\ \text{(1) and the preceding inequality})
\end{aligned}`,
      ),
      paragraph([
        "Proof of (4). Since the two directions are shown separately, we do not write this as a single chain of equalities.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a=b
&\Longrightarrow a^2=b^2
&&(\because\ \text{squaring equal real numbers gives equal results})
\end{aligned}`,
      ),
      paragraph([
        "Conversely, assume ",
        math(String.raw`a^2 = b^2`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(a - b)(a + b)
&= a^2 - b^2
&&(\because\ \blkref{square_of_real_number_is_product}\ \text{and factoring a difference of squares})\\
&= 0
&&(\because\ a^2 = b^2)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
a>0\ \land\ b>0
&\Longrightarrow a+b>0
&&(\because\ \text{a sum of positive real numbers is positive})\\
&\Longrightarrow a+b\ne0
&&(\because\ \text{a positive real number is not }0\text{})\\
(a-b)(a+b)=0\ \land\ a+b\ne0
&\Longrightarrow a-b=0
&&(\because\ \mathbb R\text{ is an integral domain})\\
&\Longrightarrow a=b
&&(\because\ \text{adding }b\text{ to both sides})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。cosh, sinh の定義から直ちに従う基本性質" +
          "（cosh - sinh = e^{-x} > 0、cosh^2 - sinh^2 = 1、x>0 での正値性、正実数の自乗の単射性）は、" +
          "008_TV1_hatZ_hatY_part2 の γ_1 の偏角・臨界条件 c_1 = s_1 c_2 ⟺ s_1 s_2 = 1 の証明で必要になるが、" +
          "従来どのブロックにも主張として置かれていなかったため、cosh, sinh の積公式" +
          "（calc_formulae_000_cosh_sinh_product）の直後に追加した。",
        "計算公式の章から実数の exp の直後へ移し、前提として列挙していた指数関数の性質（積公式・exp(0)=1・正値性・狭義単調増加）を、実数の exp の主張への参照に置き換えた。",
      ],
    },
  },
]);
