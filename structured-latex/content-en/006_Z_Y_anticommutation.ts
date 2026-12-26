import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "heading_Z_Y_anticommutation",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 8 },
    title: { text: "Products of Pauli matrices and anticommutation of Kronecker products" },
    labels: [],
  },
  {
    id: "Z_Y_anticommutation_definition_pauli_matrices",
    kind: "definition",
    title: { text: "Pauli matrices" },
    labels: ["def_pauli_matrices"],
    lean: ["Ising2D.pauliX", "Ising2D.pauliY", "Ising2D.pauliZ"],
    statement: [
      paragraph([
        "Using the imaginary unit ",
        math(String.raw`i \in \mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", we define the complex matrices ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of order ",
        math(String.raw`2`),
        " by",
      ]),
      displayMath(
        String.raw`\sigma^x:=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
\sigma^y:=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
\sigma^z:=\begin{pmatrix}1&0\\0&-1\end{pmatrix}
\ \in\mathrm{Mat}(2,\mathbb{C})`,
      ),
      paragraph([
        "and call them the Pauli matrices.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。pauli_matrix_products が主張の文の中で σ^x, σ^y, σ^z を定めており、" +
          "定義と主張を 1 つのブロックに束ねていた（証明の書き方の「1 ブロック 1 主張」）。定義だけを引けるよう、Pauli 行列の定義をこのブロックへ分けた。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_000a_claim_pauli_matrix_products",
    kind: "claim",
    origin: { path: "structured-latex/content/006_Z_Y_anticommutation.ts", ordinal: 1 },
    title: { text: "Products of Pauli matrices" },
    labels: ["pauli_matrix_products"],
    lean: ["Ising2D.pauliX_mul_pauliX", "Ising2D.pauliY_mul_pauliY", "Ising2D.pauliZ_mul_pauliZ", "Ising2D.pauliZ_mul_pauliX", "Ising2D.pauliY_mul_pauliX", "Ising2D.pauliY_mul_pauliZ_anticomm"],
    statement: [
      paragraph([
        "For the Pauli matrices ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", let ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "). Then, in ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        ", the equalities",
      ]),
      displayMath(
        String.raw`\sigma^x\sigma^x = \sigma^y\sigma^y = \sigma^z\sigma^z = I,`,
      ),
      displayMath(
        String.raw`\sigma^z\sigma^x = -\,\sigma^x\sigma^z,\qquad
\sigma^y\sigma^x = -\,\sigma^x\sigma^y,\qquad
\sigma^y\sigma^z = -\,\sigma^z\sigma^y`,
      ),
      paragraph(["hold."]),
    ],
    proof: [
      paragraph([
        "As a preparation, we compute the following in ",
        math(String.raw`\mathbb{C}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-i)\cdot i
&= -(i\cdot i)
&&(\because \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to i)) \\
&= -(-1)
&&(\because \blkref{i_times_i_is_minus_one_in_cc}) \\
&= 1
&&(\because \blkref{double_negation_in_cc}\ (z \to 1))
\end{aligned}`,
      ),
      paragraph(["Next we compute the product in the reverse order."]),
      displayMath(
        String.raw`\begin{aligned}
i\cdot(-i)
&= (-i)\cdot i
&&(\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= 1
&&(\because \text{the preceding chain})
\end{aligned}`,
      ),
      paragraph([
        "We also compute the products that appear on the right-hand sides of the 3 anticommutation relations.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^z
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot 1+1\cdot 0&0\cdot 0+1\cdot (-1)\\1\cdot 1+0\cdot 0&1\cdot 0+0\cdot (-1)\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+1\cdot 0&0+1\cdot (-1)\\1\cdot 1+0&1\cdot 0+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+0&0+1\cdot (-1)\\1\cdot 1+0&0+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+0&0+(-1)\\1+0&0+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0&-1\\1+0&0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}0&-1\\1&0\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^y
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot 0+1\cdot i&0\cdot (-i)+1\cdot 0\\1\cdot 0+0\cdot i&1\cdot (-i)+0\cdot 0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+1\cdot i&0+1\cdot 0\\1\cdot 0+0&1\cdot (-i)+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+1\cdot i&0+0\\0+0&1\cdot (-i)+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+i&0+0\\0+0&(-i)+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}i&0\\0&(-i)+0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}i&0\\0&-i\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z\sigma^y
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}1\cdot 0+0\cdot i&1\cdot (-i)+0\cdot 0\\0\cdot 0+(-1)\cdot i&0\cdot (-i)+(-1)\cdot 0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}1\cdot 0+0&1\cdot (-i)+0\\0+(-1)\cdot i&0+(-1)\cdot 0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+0&1\cdot (-i)+0\\0+(-1)\cdot i&0+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+0&(-i)+0\\0+(-1)\cdot i&0+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}) \\
&= \begin{pmatrix}0&(-i)+0\\(-1)\cdot i&0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}0&-i\\(-1)\cdot i&0\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0&-i\\-i&0\end{pmatrix}
&&(\because \blkref{multiply_by_minus_one})
\end{aligned}`,
      ),
      paragraph([
        "First we show the 3 equalities ",
        math(String.raw`\sigma^x\sigma^x = I`),
        ", ",
        math(String.raw`\sigma^y\sigma^y = I`),
        ", and ",
        math(String.raw`\sigma^z\sigma^z = I`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^x
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot 0+1\cdot 1&0\cdot 1+1\cdot 0\\1\cdot 0+0\cdot 1&1\cdot 1+0\cdot 0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+1\cdot 1&0+1\cdot 0\\1\cdot 0+0&1\cdot 1+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+1\cdot 1&0+0\\0+0&1\cdot 1+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+1&0+0\\0+0&1+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}1&0\\0&1+0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}1&0\\0&1\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}\delta_{11}&\delta_{12}\\\delta_{21}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= I
&&(\because \blkref{def_identity_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^y
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot 0+(-i)\cdot i&0\cdot (-i)+(-i)\cdot 0\\i\cdot 0+0\cdot i&i\cdot (-i)+0\cdot 0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+(-i)\cdot i&0+(-i)\cdot 0\\i\cdot 0+0&i\cdot (-i)+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+(-i)\cdot i&0+0\\0+0&i\cdot (-i)+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}(-i)\cdot i&0\\0&i\cdot (-i)+0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}(-i)\cdot i&0\\0&i\cdot (-i)\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}1&0\\0&1\end{pmatrix}
&&(\because \text{the preparation above}) \\
&= \begin{pmatrix}\delta_{11}&\delta_{12}\\\delta_{21}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= I
&&(\because \blkref{def_identity_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z\sigma^z
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}1\cdot 1+0\cdot 0&1\cdot 0+0\cdot (-1)\\0\cdot 1+(-1)\cdot 0&0\cdot 0+(-1)\cdot (-1)\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}1\cdot 1+0&1\cdot 0+0\\0+(-1)\cdot 0&0+(-1)\cdot (-1)\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}1\cdot 1+0&0+0\\0+0&0+(-1)\cdot (-1)\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}1+0&0+0\\0+0&0+(-1)\cdot (-1)\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}) \\
&= \begin{pmatrix}1+0&0\\0&(-1)\cdot (-1)\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}1&0\\0&(-1)\cdot (-1)\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}1&0\\0&1\end{pmatrix}
&&(\because \blkref{minus_one_times_minus_one_is_one_in_cc}) \\
&= \begin{pmatrix}\delta_{11}&\delta_{12}\\\delta_{21}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= I
&&(\because \blkref{def_identity_matrix})
\end{aligned}`,
      ),
      paragraph(["Next we compute each of the 3 anticommutation relations, starting from its left-hand side."]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z\sigma^x
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}1\cdot 0+0\cdot 1&1\cdot 1+0\cdot 0\\0\cdot 0+(-1)\cdot 1&0\cdot 1+(-1)\cdot 0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}1\cdot 0+0&1\cdot 1+0\\0+(-1)\cdot 1&0+(-1)\cdot 0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+0&1\cdot 1+0\\0+(-1)\cdot 1&0+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+0&1+0\\0+(-1)&0+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0&1+0\\-1&0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}0&1\\-1&0\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}-0&1\\-1&-0\end{pmatrix}
&&(\because \mathbb{C} \text{ satisfies } 0=-0\text{; the notation }-z\text{ of }\blkref{multiply_by_minus_one}\text{ is used}) \\
&= \begin{pmatrix}-0&-(-1)\\-1&-0\end{pmatrix}
&&(\because \blkref{double_negation_in_cc}\ (z \to 1)\ \text{applied from the right-hand side to the left-hand side}) \\
&= -\begin{pmatrix}0&-1\\1&0\end{pmatrix}
&&(\because \blkref{def_matrix_negation}) \\
&= -\,\sigma^x\sigma^z
&&(\because \text{the above computation of}\ \sigma^x\sigma^z)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^x
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot 0+(-i)\cdot 1&0\cdot 1+(-i)\cdot 0\\i\cdot 0+0\cdot 1&i\cdot 1+0\cdot 0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+(-i)\cdot 1&0+(-i)\cdot 0\\i\cdot 0+0&i\cdot 1+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+(-i)\cdot 1&0+0\\0+0&i\cdot 1+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+(-i)&0+0\\0+0&i+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}-i&0\\0&i+0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}-i&0\\0&i\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}-i&-0\\-0&i\end{pmatrix}
&&(\because \mathbb{C} \text{ satisfies } 0=-0\text{; the notation }-z\text{ of }\blkref{multiply_by_minus_one}\text{ is used}) \\
&= \begin{pmatrix}-i&-0\\-0&-(-i)\end{pmatrix}
&&(\because \blkref{double_negation_in_cc}\ (z \to i)\ \text{applied from the right-hand side to the left-hand side}) \\
&= -\begin{pmatrix}i&0\\0&-i\end{pmatrix}
&&(\because \blkref{def_matrix_negation}) \\
&= -\,\sigma^x\sigma^y
&&(\because \text{the above computation of}\ \sigma^x\sigma^y)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^z
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot 1+(-i)\cdot 0&0\cdot 0+(-i)\cdot (-1)\\i\cdot 1+0\cdot 0&i\cdot 0+0\cdot (-1)\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+(-i)\cdot 0&0+(-i)\cdot (-1)\\i\cdot 1+0&i\cdot 0+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}\ \text{applied at 4 places simultaneously}) \\
&= \begin{pmatrix}0+0&0+(-i)\cdot (-1)\\i\cdot 1+0&0+0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= \begin{pmatrix}0+0&0+(-i)\cdot (-1)\\i+0&0+0\end{pmatrix}
&&(\because \blkref{complex_one_is_multiplicative_identity}) \\
&= \begin{pmatrix}0&(-i)\cdot (-1)\\i+0&0\end{pmatrix}
&&(\because \blkref{complex_zero_plus_is_original}\ \text{applied at 3 places simultaneously}) \\
&= \begin{pmatrix}0&(-i)\cdot (-1)\\i&0\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the identity element for addition; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0&(-1)\cdot (-i)\\i&0\end{pmatrix}
&&(\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0&-(-i)\\i&0\end{pmatrix}
&&(\because \blkref{multiply_by_minus_one}) \\
&= \begin{pmatrix}0&i\\i&0\end{pmatrix}
&&(\because \blkref{double_negation_in_cc}\ (z \to i)) \\
&= \begin{pmatrix}-0&i\\i&-0\end{pmatrix}
&&(\because \mathbb{C} \text{ satisfies } 0=-0\text{; the notation }-z\text{ of }\blkref{multiply_by_minus_one}\text{ is used}) \\
&= \begin{pmatrix}-0&-(-i)\\-(-i)&-0\end{pmatrix}
&&(\because \blkref{double_negation_in_cc}\ (z \to i)\ \text{applied from the right-hand side to the left-hand side}) \\
&= -\begin{pmatrix}0&-i\\-i&0\end{pmatrix}
&&(\because \blkref{def_matrix_negation}) \\
&= -\,\sigma^z\sigma^y
&&(\because \text{the above computation of}\ \sigma^z\sigma^y)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文（Typst）に対応ブロックは無い。原文の [Z_μ,Z_ν]_+ の証明は σ^x σ^z = -σ^z σ^x を" +
          "無根拠に使っており、[Z_μ,Y_ν]_+ / [Y_μ,Y_ν]_+ ではさらに σ^y σ^x, σ^y σ^z の" +
          "反可換性と σ^y σ^y = I が要る。参照先を作るため、単一サイトの積公式を独立の主張として切り出した。",
        "2026-11-01: 根拠を名前だけで書いていた段（「I の定義」「行列のスカラー倍の定義と ℂ の符号の計算」）を、def_kronecker_delta・def_identity_matrix と、" +
          "新しく足した def_matrix_negation へのラベル参照にした。反可換性の 3 式は、右辺の積を先に計算し、主張の左辺から始まる鎖にした" +
          "（以前は σ^x σ^z = -σ^z σ^x のように主張と逆向きの式を示していた）。符号の段は 0 = -0 と 1 = -(-1)（または i = -(-i)）の 2 段に割り、" +
          "行列の積の段と成分の積の段（(-1)·(-1) = 1 など）を分けた。右辺の積の計算は冒頭の準備へ移した。",
        "2026-11-13: 主張の文の中にあった σ^x, σ^y, σ^z の定義を def_pauli_matrices へ分け（1 ブロック 1 主張）、証明の「σ の定義」の段をその参照にした。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_pauli_y_times_pauli_x",
    kind: "claim",
    title: { tex: String.raw`\sigma^y\sigma^x = (-i)\,\sigma^z` },
    labels: ["pauli_y_times_pauli_x"],
    lean: ["Ising2D.pauli_y_times_pauli_x"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        " and the imaginary unit ",
        math(String.raw`i \in \mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", in ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " the equality",
      ]),
      displayMath(String.raw`\sigma^y\sigma^x = (-i)\,\sigma^z`),
      paragraph([
        "holds. The right-hand side is a scalar multiple as defined in ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^x
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}-i&0\\0&i\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}(-i)\cdot 1&0\\0&i\end{pmatrix}
&&(\because 1_{\mathbb{C}}\ \text{is the identity element for multiplication; }\blkref{complex_numbers_form_a_field}\ \text{applied from the right-hand side to the left-hand side}) \\
&= \begin{pmatrix}(-i)\cdot 1&(-i)\cdot 0\\(-i)\cdot 0&i\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously, from the right-hand side to the left-hand side}) \\
&= \begin{pmatrix}(-i)\cdot 1&(-i)\cdot 0\\(-i)\cdot 0&(-i)\cdot(-1)\end{pmatrix}
&&(\because \mathbb{C}\ \text{satisfies}\ (-i)\cdot(-1)=i\text{, by the product of }\blkref{definition_of_cc}\ \text{}) \\
&= (-i)\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\,\sigma^z
&&(\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（全証明の SageMath 検算 H1_plus_in_sigma_z_form）: 原文（Typst）に対応ブロックは無い。H1_plus_in_sigma_z_form の証明が「V1_in_Z_Y_epsilon の Step 0」という他のブロックの証明の途中を根拠にしていたので、引ける主張として足した。",
        "数値検証: sagemath/check/pauli_y_times_pauli_x/。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_pauli_x_times_pauli_z",
    kind: "claim",
    title: { tex: String.raw`\sigma^x\sigma^z = (-i)\,\sigma^y` },
    labels: ["pauli_x_times_pauli_z"],
    lean: ["Ising2D.pauli_x_times_pauli_z"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        " and the imaginary unit ",
        math(String.raw`i \in \mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", in ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " the equality",
      ]),
      displayMath(String.raw`\sigma^x\sigma^z = (-i)\,\sigma^y`),
      paragraph([
        "holds. The right-hand side is a scalar multiple as defined in ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^z
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0&-1\\1&0\end{pmatrix}
&&(\because \blkref{mat_mult}\text{; the entries are computed by }\blkref{complex_numbers_form_a_field}\text{ and }\blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot 0&-1\\1&(-i)\cdot 0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ \text{applied at 2 places simultaneously, from the right-hand side to the left-hand side}) \\
&= \begin{pmatrix}(-i)\cdot 0&(-i)\cdot(-i)\\1&(-i)\cdot 0\end{pmatrix}
&&(\because \mathbb{C}\ \text{satisfies}\ (-i)\cdot(-i)=-1\text{, by the product of }\blkref{definition_of_cc}\ \text{}) \\
&= \begin{pmatrix}(-i)\cdot 0&(-i)\cdot(-i)\\(-i)\cdot i&(-i)\cdot 0\end{pmatrix}
&&(\because \mathbb{C}\ \text{satisfies}\ (-i)\cdot i=1\text{, by the product of }\blkref{definition_of_cc}\ \text{}) \\
&= (-i)\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\,\sigma^y
&&(\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（全証明の SageMath 検算 H1_plus_in_sigma_z_form）: 原文（Typst）に対応ブロックは無い。H1_plus_in_sigma_z_form の証明が証明の中で確かめていた 1 サイトの積を、引ける主張として足した。",
        "数値検証: sagemath/check/pauli_x_times_pauli_z/。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_transpose_of_identity_matrix_of_order_two",
    kind: "claim",
    title: { text: "Transpose of the identity matrix of order 2" },
    labels: ["transpose_of_identity_matrix_of_order_two"],
    lean: ["Ising2D.identity_matrix_two_transpose"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "). The transpose is as defined in ",
        ref("def_matrix_transpose"),
        ". Then",
      ]),
      displayMath(String.raw`I^\top = I`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
I^\top
&= \begin{pmatrix}I_{11}&I_{21}\\I_{12}&I_{22}\end{pmatrix}
&&(\because \blkref{def_matrix_transpose} \text{ with } m=n=2) \\
&= \begin{pmatrix}\delta_{11}&\delta_{21}\\\delta_{12}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_identity_matrix} \text{ with } n=2) \\
&= \begin{pmatrix}1&0\\0&1\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= \begin{pmatrix}\delta_{11}&\delta_{12}\\\delta_{21}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= I
&&(\because \blkref{def_identity_matrix} \text{ with } n=2)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が、σ_m^x・σ_m^zσ_{m+1}^z・G の転置を因子ごとの転置に分けたあと、因子の I が転置で変わらないことを名前を出さずに使っていたので、引ける主張として足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_transpose_of_pauli_x",
    kind: "claim",
    title: { tex: String.raw`\sigma^x \text{: transpose}` },
    labels: ["transpose_of_pauli_x"],
    lean: ["Ising2D.pauliX_transpose"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^x \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", with respect to the transpose defined in ",
        ref("def_matrix_transpose"),
        ",",
      ]),
      displayMath(String.raw`(\sigma^x)^\top = \sigma^x`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(\sigma^x)^\top
&= \begin{pmatrix}(\sigma^x)_{11}&(\sigma^x)_{21}\\(\sigma^x)_{12}&(\sigma^x)_{22}\end{pmatrix}
&&(\because \blkref{def_matrix_transpose} \text{ with } m=n=2) \\
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: the entries of } \sigma^x \text{}) \\
&= \sigma^x
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^x)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が「σ^x は転置について対称」を根拠なしに述べていたので、def_matrix_transpose の成分の式から示す主張として足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_transpose_of_pauli_z",
    kind: "claim",
    title: { tex: String.raw`\sigma^z \text{: transpose}` },
    labels: ["transpose_of_pauli_z"],
    lean: ["Ising2D.pauliZ_transpose"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", with respect to the transpose defined in ",
        ref("def_matrix_transpose"),
        ",",
      ]),
      displayMath(String.raw`(\sigma^z)^\top = \sigma^z`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(\sigma^z)^\top
&= \begin{pmatrix}(\sigma^z)_{11}&(\sigma^z)_{21}\\(\sigma^z)_{12}&(\sigma^z)_{22}\end{pmatrix}
&&(\because \blkref{def_matrix_transpose} \text{ with } m=n=2) \\
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: the entries of } \sigma^z \text{}) \\
&= \sigma^z
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^z)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が「σ^z は転置について対称」を根拠なしに述べていたので、def_matrix_transpose の成分の式から示す主張として足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_transpose_of_pauli_y",
    kind: "claim",
    title: { tex: String.raw`\sigma^y \text{: transpose}` },
    labels: ["transpose_of_pauli_y"],
    lean: ["Ising2D.pauliY_transpose"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^y \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", with respect to the transpose defined in ",
        ref("def_matrix_transpose"),
        " and the negation defined in ",
        ref("def_matrix_negation"),
        ",",
      ]),
      displayMath(String.raw`(\sigma^y)^\top = -\,\sigma^y`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(\sigma^y)^\top
&= \begin{pmatrix}(\sigma^y)_{11}&(\sigma^y)_{21}\\(\sigma^y)_{12}&(\sigma^y)_{22}\end{pmatrix}
&&(\because \blkref{def_matrix_transpose} \text{ with } m=n=2) \\
&= \begin{pmatrix}0&i\\-i&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: the entries of } \sigma^y \text{}) \\
&= \begin{pmatrix}-0&i\\-i&-0\end{pmatrix}
&&(\because \mathbb{C} \text{ satisfies } 0=-0\text{; the notation }-z\text{ of }\blkref{multiply_by_minus_one}\text{ is used}) \\
&= \begin{pmatrix}-0&-(-i)\\-i&-0\end{pmatrix}
&&(\because \blkref{double_negation_in_cc}\ (z \to i)\ \text{applied from the right-hand side to the left-hand side}) \\
&= -\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_matrix_negation}) \\
&= -\,\sigma^y
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^y)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が「σ^y は交代（(σ^y)^⊤ = -σ^y）」を根拠なしに述べていたので、def_matrix_transpose の成分の式から示す主張として足した。符号の 2 段は pauli_matrix_products の反可換性の鎖と同じ書き方である。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_identity_matrix_of_order_two_has_real_entries",
    kind: "claim",
    title: { text: "All entries of the identity matrix of order 2 are real" },
    labels: ["identity_matrix_of_order_two_has_real_entries"],
    lean: ["Ising2D.identity_matrix_two_hasRealEntries", "Ising2D.identity_matrix_two_eq_ofReal"],
    statement: [
      paragraph([
        "All entries of ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        ") are real (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`m = n = 2`),
        ").",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
I
&= \begin{pmatrix}\delta_{11}&\delta_{12}\\\delta_{21}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_identity_matrix} \text{ with } n=2) \\
&= \begin{pmatrix}1_{\mathbb{C}}&0_{\mathbb{C}}\\0_{\mathbb{C}}&1_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= \begin{pmatrix}\iota_{\mathbb{R}\to\mathbb{C}}(1)&\iota_{\mathbb{R}\to\mathbb{C}}(0)\\\iota_{\mathbb{R}\to\mathbb{C}}(0)&\iota_{\mathbb{R}\to\mathbb{C}}(1)\end{pmatrix}
&&(\because \blkref{inclusion_rr_to_cc} \text{: the shorthands } 1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1),\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0) \text{ applied simultaneously to each entry})
\end{aligned}`,
      ),
      paragraph([
        "Hence, for each entry ",
        math(String.raw`I_{pq}`),
        " (",
        math(String.raw`p, q \in \{1, 2\}`),
        "), taking ",
        math(String.raw`r := 1`),
        " (",
        math(String.raw`p = q`),
        ") or ",
        math(String.raw`r := 0`),
        " (",
        math(String.raw`p \neq q`),
        ") gives ",
        math(String.raw`I_{pq} = r_{\mathbb{C}}`),
        " and ",
        math(String.raw`r \in \mathbb{R}`),
        ", so the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の成分の実性が、因子の I の成分が実であることを名前を出さずに使っていたので、引ける主張として足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_pauli_x_has_real_entries",
    kind: "claim",
    title: { tex: String.raw`\sigma^x \text{ has all entries real}` },
    labels: ["pauli_x_has_real_entries"],
    lean: ["Ising2D.pauliX_hasRealEntries", "Ising2D.pauliX_eq_ofReal"],
    statement: [
      paragraph([
        "All entries of ",
        math(String.raw`\sigma^x \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        " are real (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`m = n = 2`),
        ").",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\sigma^x
&= \begin{pmatrix}0_{\mathbb{C}}&1_{\mathbb{C}}\\1_{\mathbb{C}}&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^x) \\
&= \begin{pmatrix}\iota_{\mathbb{R}\to\mathbb{C}}(0)&\iota_{\mathbb{R}\to\mathbb{C}}(1)\\\iota_{\mathbb{R}\to\mathbb{C}}(1)&\iota_{\mathbb{R}\to\mathbb{C}}(0)\end{pmatrix}
&&(\because \blkref{inclusion_rr_to_cc} \text{: the shorthands } 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0),\ 1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1) \text{ applied simultaneously to each entry})
\end{aligned}`,
      ),
      paragraph([
        "Hence, for each entry ",
        math(String.raw`(\sigma^x)_{pq}`),
        " (",
        math(String.raw`p, q \in \{1, 2\}`),
        "), taking ",
        math(String.raw`r := 0`),
        " (",
        math(String.raw`p = q`),
        ") or ",
        math(String.raw`r := 1`),
        " (",
        math(String.raw`p \neq q`),
        ") gives ",
        math(String.raw`(\sigma^x)_{pq} = r_{\mathbb{C}}`),
        " and ",
        math(String.raw`r \in \mathbb{R}`),
        ", so the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 と epsilon_is_real_symmetric の証明が「σ^x の成分は実」を pauli_matrix_products の行列表示だけで述べていたので、def_matrix_with_real_entries の条件として示す主張を足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_pauli_z_has_real_entries",
    kind: "claim",
    title: { tex: String.raw`\sigma^z \text{ has all entries real}` },
    labels: ["pauli_z_has_real_entries"],
    lean: ["Ising2D.pauliZ_hasRealEntries", "Ising2D.pauliZ_eq_ofReal"],
    statement: [
      paragraph([
        "All entries of ",
        math(String.raw`\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        " are real (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`m = n = 2`),
        ").",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\sigma^z
&= \begin{pmatrix}1_{\mathbb{C}}&0_{\mathbb{C}}\\0_{\mathbb{C}}&-1_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^z) \\
&= \begin{pmatrix}\iota_{\mathbb{R}\to\mathbb{C}}(1)&\iota_{\mathbb{R}\to\mathbb{C}}(0)\\\iota_{\mathbb{R}\to\mathbb{C}}(0)&\iota_{\mathbb{R}\to\mathbb{C}}(-1)\end{pmatrix}
&&(\because \blkref{inclusion_rr_to_cc} \text{: the shorthands } 1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1),\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0),\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) \text{ applied simultaneously to each entry})
\end{aligned}`,
      ),
      paragraph([
        "Hence, for each entry ",
        math(String.raw`(\sigma^z)_{pq}`),
        " (",
        math(String.raw`p, q \in \{1, 2\}`),
        "), taking ",
        math(String.raw`r := 1`),
        " (",
        math(String.raw`p = q = 1`),
        "), ",
        math(String.raw`r := -1`),
        " (",
        math(String.raw`p = q = 2`),
        "), ",
        math(String.raw`r := 0`),
        " (",
        math(String.raw`p \neq q`),
        ") gives ",
        math(String.raw`(\sigma^z)_{pq} = r_{\mathbb{C}}`),
        " and ",
        math(String.raw`r \in \mathbb{R}`),
        ", so the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が「σ^z の成分は実」を pauli_matrix_products の行列表示だけで述べていたので、def_matrix_with_real_entries の条件として示す主張を足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_definition_real_factor_of_pauli_y",
    kind: "definition",
    title: { tex: String.raw`\sigma^y \text{: real factor } R^y` },
    labels: ["def_real_factor_of_pauli_y"],
    lean: ["Ising2D.pauliYReal"],
    statement: [
      paragraph([
        "The matrix ",
        math(String.raw`R^y \in \mathrm{Mat}(2,\mathbb{C})`),
        " is",
      ]),
      displayMath(String.raw`R^y := \begin{pmatrix}0_{\mathbb{C}}&-1_{\mathbb{C}}\\1_{\mathbb{C}}&0_{\mathbb{C}}\end{pmatrix}`),
      paragraph(["by definition."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が「G の成分は、純虚数成分の因子 σ^y が 2 個なので i^2 = -1 の形でまとまり実数」を名前だけで述べていたので、σ^y を i と成分が実数の行列の積に書くために置いた。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_pauli_y_is_i_times_real_factor",
    kind: "claim",
    title: { tex: String.raw`\sigma^y = i R^y` },
    labels: ["pauli_y_is_i_times_real_factor"],
    lean: ["Ising2D.pauliY_eq_I_smul_pauliYReal"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^y \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        " and ",
        math(String.raw`R^y`),
        " of ",
        ref("def_real_factor_of_pauli_y"),
        ", using the imaginary unit ",
        math(String.raw`i \in \mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", the equality",
      ]),
      displayMath(String.raw`\sigma^y = i R^y`),
      paragraph([
        "holds. The right-hand side is a scalar multiple as defined in ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\sigma^y
&= \begin{pmatrix}0_{\mathbb{C}}&-i\\i&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^y) \\
&= \begin{pmatrix}0_{\mathbb{C}}&(-1_{\mathbb{C}})\cdot i\\i&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{multiply_by_minus_one}\ (z \to i)) \\
&= \begin{pmatrix}0_{\mathbb{C}}&i\cdot(-1_{\mathbb{C}})\\i&0_{\mathbb{C}}\end{pmatrix}
&&(\because \text{commutativity of multiplication}\ ((-1_{\mathbb{C}})\cdot i = i\cdot(-1_{\mathbb{C}}))\text{, by }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0_{\mathbb{C}}&i\cdot(-1_{\mathbb{C}})\\i\cdot 1_{\mathbb{C}}&0_{\mathbb{C}}\end{pmatrix}
&&(\because 1_{\mathbb{C}}\ \text{is the identity element for multiplication}\ (i = i\cdot 1_{\mathbb{C}})\text{, by }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}i\cdot 0_{\mathbb{C}}&i\cdot(-1_{\mathbb{C}})\\i\cdot 1_{\mathbb{C}}&i\cdot 0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}\ (z \to i)\ \text{applied simultaneously to the}\ (1,1)\ \text{entry and the}\ (2,2)\ \text{entry}) \\
&= i\begin{pmatrix}0_{\mathbb{C}}&-1_{\mathbb{C}}\\1_{\mathbb{C}}&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}\ (m, n \to 2,\ a \to i)) \\
&= i R^y
&&(\because \blkref{def_real_factor_of_pauli_y})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の G の成分の実性の鎖で、第 1 因子と第 M_col 因子の σ^y から i を前へ出すために足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_real_factor_of_pauli_y_has_real_entries",
    kind: "claim",
    title: { tex: String.raw`R^y \text{ has all entries real}` },
    labels: ["real_factor_of_pauli_y_has_real_entries"],
    lean: ["Ising2D.pauliYReal_hasRealEntries", "Ising2D.pauliYReal_eq_ofReal"],
    statement: [
      paragraph([
        "All entries of ",
        math(String.raw`R^y \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_real_factor_of_pauli_y"),
        " are real (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`m = n = 2`),
        ").",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
R^y
&= \begin{pmatrix}0_{\mathbb{C}}&-1_{\mathbb{C}}\\1_{\mathbb{C}}&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{def_real_factor_of_pauli_y}) \\
&= \begin{pmatrix}\iota_{\mathbb{R}\to\mathbb{C}}(0)&\iota_{\mathbb{R}\to\mathbb{C}}(-1)\\\iota_{\mathbb{R}\to\mathbb{C}}(1)&\iota_{\mathbb{R}\to\mathbb{C}}(0)\end{pmatrix}
&&(\because \blkref{inclusion_rr_to_cc} \text{: the shorthands } 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0),\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1),\ 1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1) \text{ applied simultaneously to each entry})
\end{aligned}`,
      ),
      paragraph([
        "Hence, for each entry ",
        math(String.raw`(R^y)_{pq}`),
        " (",
        math(String.raw`p, q \in \{1, 2\}`),
        "), taking ",
        math(String.raw`r := 0`),
        " (",
        math(String.raw`p = q`),
        "), ",
        math(String.raw`r := -1`),
        " (",
        math(String.raw`(p, q) = (1, 2)`),
        "), ",
        math(String.raw`r := 1`),
        " (",
        math(String.raw`(p, q) = (2, 1)`),
        ") gives ",
        math(String.raw`(R^y)_{pq} = r_{\mathbb{C}}`),
        " and ",
        math(String.raw`r \in \mathbb{R}`),
        ", so the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の G の成分の実性の鎖で、i を前へ出した後の因子 R^y の成分が実であることを引くために足した（pauli_z_has_real_entries と同じ形）。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_000b_claim_tensor_anticommutation_single_site",
    kind: "claim",
    origin: { path: "structured-latex/content/006_Z_Y_anticommutation.ts", ordinal: 2 },
    title: { text: "If exactly one factor anticommutes, the Kronecker products anticommute" },
    labels: ["tensor_anticommutation_from_single_site"],
    lean: ["Ising2D.siteProd_anticomm_of_single_site"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", and for ",
        math(String.raw`x_1,\dots,x_M,\ y_1,\dots,y_M \in \mathrm{Mat}(2,\mathbb{C})`),
        " put",
      ]),
      displayMath(
        String.raw`X := x_1\boxtimes\cdots\boxtimes x_M,\qquad
Y := y_1\boxtimes\cdots\boxtimes y_M \ \in \mathrm{Mat}(2^M,\mathbb{C})`,
      ),
      paragraph([
        "Suppose that there exists ",
        math(String.raw`j \in \{1,\dots,M\}`),
        " such that",
      ]),
      list([
        [math(String.raw`y_j x_j = -\,(x_j y_j)`), " (anticommutation in the ", math(String.raw`j`), "th factor)"],
        [
          math(String.raw`i \in \{1,\dots,M\},\ i \neq j \implies y_i x_i = x_i y_i`),
          " (commutation in the other factors)",
        ],
      ]),
      paragraph(["Then"]),
      displayMath(String.raw`[X, Y]_+ := XY + YX = 0`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "For matrices written as Kronecker products, the product as complex matrices of order ",
        math(String.raw`2^M`),
        " is computed factorwise as products of matrices of order ",
        math(String.raw`2`),
        ". That is, for ",
        math(String.raw`A_1,\dots,A_M,B_1,\dots,B_M \in \mathrm{Mat}(2,\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(A_1\boxtimes\cdots\boxtimes A_M)(B_1\boxtimes\cdots\boxtimes B_M)
&= (A_1B_1)\boxtimes\cdots\boxtimes(A_MB_M)
&&(\because\ \blkref{kronecker_product_rule}\text{ (multiplication rule)})
\end{aligned}`,
      ),
      paragraph([
        "Also, for ", math(String.raw`c \in \mathbb{C}`),
        " and ",
        math(String.raw`j \in \{1,\dots,M\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
C_1\boxtimes\cdots\boxtimes\overbrace{(c\,C_j)}^{j\text{th}}\boxtimes\cdots\boxtimes C_M
&= c\,\left(C_1\boxtimes\cdots\boxtimes C_M\right)
&&(\because\ \blkref{kronecker_multilinear}\text{, linearity in the } j \text{th factor over } \mathbb{C}\text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
XY
&= (x_1\boxtimes\cdots\boxtimes x_M)(y_1\boxtimes\cdots\boxtimes y_M)
&&(\because\ X, Y \text{ by definition}) \\
&= (x_1y_1)\boxtimes\cdots\boxtimes(x_My_M)
&&(\because\ \blkref{kronecker_product_rule}\text{ (multiplication rule)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
YX
&= (y_1\boxtimes\cdots\boxtimes y_M)(x_1\boxtimes\cdots\boxtimes x_M)
&&(\because\ X, Y \text{ by definition}) \\
&= (y_1x_1)\boxtimes\cdots\boxtimes(y_Mx_M)
&&(\because\ \blkref{kronecker_product_rule}\text{ (multiplication rule)}) \\
&= (x_1y_1)\boxtimes\cdots\boxtimes\overbrace{(y_jx_j)}^{j\text{th}}\boxtimes\cdots\boxtimes(x_My_M)
&&(\because\ i\neq j \text{ implies } y_ix_i = x_iy_i) \\
&= (x_1y_1)\boxtimes\cdots\boxtimes\overbrace{\left((-1)\,(x_jy_j)\right)}^{j\text{th}}\boxtimes\cdots\boxtimes(x_My_M)
&&(\because\ y_jx_j = -(x_jy_j)) \\
&= (-1)\left((x_1y_1)\boxtimes\cdots\boxtimes(x_My_M)\right)
&&(\because\ \blkref{kronecker_multilinear}\text{, linearity in the } j \text{th factor over } \mathbb{C}\text{}) \\
&= (-1)\,(XY)
&&(\because\ \text{the computation of } XY \text{ above}) \\
&= -\,XY
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
[X, Y]_+
&= XY + YX
&&(\because\ [X, Y]_+ \text{ by definition}) \\
&= XY + (-\,XY)
&&(\because\ \text{the computation of } YX \text{ above}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文（Typst）に対応ブロックは無い。原文が [Z_μ,Z_ν]_+ の μ<ν の場合に行っている" +
          "「食い違うのは 1 因子だけで、そこの符号が全体の符号になる」という計算を、" +
          "3 式すべてで共通に使えるよう主張として切り出した（lean/Ising2D/EigenvalueProblem/ReductionToATheta/ClaimAnticommutatorZY.lean の " +
          "siteProd_anticomm_of_single_site に対応する）。",
        "2026-09-04 の式変形統一で、クロネッカー積の積の規則と各因子の線型性に前置きしていた参照を削った。各適用行の末尾に同じ \\blkref があるため、内容・式変形・根拠は変えていない。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_claim_tensor_commutation_from_all_sites",
    kind: "claim",
    title: { text: "If all factors commute, the Kronecker products commute" },
    labels: ["tensor_commutation_from_all_sites"],
    lean: ["Ising2D.siteProd_commute_of_sitewise_commute"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", and for ",
        math(String.raw`x_1,\dots,x_M,\ y_1,\dots,y_M \in \mathrm{Mat}(2,\mathbb{C})`),
        " put",
      ]),
      displayMath(
        String.raw`X := x_1\boxtimes\cdots\boxtimes x_M,\qquad
Y := y_1\boxtimes\cdots\boxtimes y_M \ \in \mathrm{Mat}(2^M,\mathbb{C})`,
      ),
      paragraph([
        "(",
        math(String.raw`\boxtimes`),
        " is the Kronecker product of ",
        ref("def_kronecker"),
        "). If ",
        math(String.raw`y_ix_i = x_iy_i`),
        " for all ",
        math(String.raw`i \in \{1,\dots,M\}`),
        ", then",
      ]),
      displayMath(String.raw`XY = YX`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
XY
&= (x_1\boxtimes\cdots\boxtimes x_M)(y_1\boxtimes\cdots\boxtimes y_M)
&&(\because\ X, Y \text{ by definition}) \\
&= (x_1y_1)\boxtimes\cdots\boxtimes(x_My_M)
&&(\because\ \blkref{kronecker_product_rule}\ (1)) \\
&= (y_1x_1)\boxtimes\cdots\boxtimes(y_Mx_M)
&&(\because\ \text{the assumption}\ y_ix_i = x_iy_i\ \text{applied from the right-hand side to the left-hand side, simultaneously for all}\ i\ \text{}) \\
&= (y_1\boxtimes\cdots\boxtimes y_M)(x_1\boxtimes\cdots\boxtimes x_M)
&&(\because\ \blkref{kronecker_product_rule}\ (1)\ \text{applied from the right-hand side to the left-hand side}) \\
&= YX
&&(\because\ X, Y \text{ by definition})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。tensor_anticommutation_from_single_site の可換の側として、ε と σ_k^x の可換性を引けるよう足した。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 3 行目の根拠を、仮定 y_ix_i = x_iy_i を右辺から左辺へ使う形に、4 行目の根拠を kronecker_product_rule (1) を右辺から左辺へ使う形に書き直した。主張と式は変えていない。",
      ],
    },
  },
]);
