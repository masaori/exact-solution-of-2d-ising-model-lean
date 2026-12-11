import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

// The former calculation_formulae_021 (a remark on properties of the equivalence classes of polar representations) follows directly from the definition
// and is a supplement for readers that does not appear in the published text, so it was moved to
// notes/000_calculation_formulae.ts (targets: polar_equivalence_class).
export default defineBlocks([
  {
    id: "calculation_formulae_claim_complex_multiplication_is_commutative",
    kind: "claim",
    title: {
      tex: "\\mathbb{C}\\text{: commutativity of multiplication}",
    },
    labels: ["complex_multiplication_is_commutative"],
    lean: ["Ising2D.complex_multiplication_is_commutative"],
    statement: [
      paragraph([
        "For the product of ",
        ref("definition_of_cc"), ", for any ",
        math(String.raw`z,w\in\mathbb{C}`),
        " we have",
      ]),
      displayMath(String.raw`w\cdot z=z\cdot w`),
      paragraph([
        "(",
        math(String.raw`z`),
        " and ",
        math(String.raw`w`),
        " may be ",
        math(String.raw`0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        ")).",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`z=(a,b),\ w=(c,d)`),
        " (",
        math(String.raw`a,b,c,d\in\mathbb{R}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
w\cdot z
&= (c,d)\cdot(a,b)
&&(\because\ w=(c,d),\ z=(a,b))\\
&= (ca-db,\ cb+da)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= (ac-bd,\ cb+da)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ xy = yx\ (x \to c,\ y \to a\ \text{and}\ x \to d,\ y \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= (ac-bd,\ bc+ad)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ xy = yx\ (x \to c,\ y \to b\ \text{and}\ x \to d,\ y \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= (ac-bd,\ ad+bc)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ x + y = y + x\ (x \to bc,\ y \to ad)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (a,b)\cdot(c,d)
&&(\because\ \blkref{definition_of_cc}\ \text{: product from the right-hand side to the left-hand side})\\
&= z\cdot w
&&(\because\ z=(a,b),\ w=(c,d))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。ℂ の全元についての積の可換律は multiplicative_group_of_cc の証明の中の段にしか無く、その主張は「ℂ^× は群をなす」だけなので、complex_numbers_form_a_field の右からの分配律の鎖が 0_ℂ になりうる元 (c,d)+(e,f) に可換律を当てるとき引ける主張が無かった。multiplicative_group_of_cc の証明の「積の可換律」の段の鎖を、式を変えずにこの主張の証明へ移した（鎖の両端を主張の両辺 w·z・z·w に揃え、z, w を成分に開く行と閉じる行を足した。ℝ の積と和の可換律の行は、同じファイルの ℝ の単位元の行と同じく set_and_algebra_notation の参照と使った形と代入の行にした）。Lean の具体版は無い（Lean の ℂ は mathlib の Complex で、可換律は使う側が mul_comm で閉じている）。数値検証: sagemath/check/complex_multiplication_is_commutative/check_component_chain.sage。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_multiplication_is_associative",
    kind: "claim",
    title: {
      tex: "\\mathbb{C}\\text{: associativity of multiplication}",
    },
    labels: ["complex_multiplication_is_associative"],
    lean: ["Ising2D.complex_multiplication_is_associative"],
    statement: [
      paragraph([
        "For the product of ",
        ref("definition_of_cc"), ", for any ",
        math(String.raw`z,w,u\in\mathbb{C}`),
        " we have",
      ]),
      displayMath(String.raw`(z\cdot w)\cdot u=z\cdot(w\cdot u)`),
      paragraph([
        "(",
        math(String.raw`z`),
        ", ",
        math(String.raw`w`),
        ", ",
        math(String.raw`u`),
        " may be ",
        math(String.raw`0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        ")).",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`z=(a,b),\ w=(c,d),\ u=(e,f)`),
        " (",
        math(String.raw`a,b,c,d,e,f\in\mathbb{R}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(z\cdot w)\cdot u
&= \left((a,b)\cdot(c,d)\right)\cdot(e,f)
&&(\because\ z=(a,b),\ w=(c,d),\ u=(e,f))\\
&= (ac-bd,\ ad+bc)\cdot(e,f)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= \left((ac-bd)e-(ad+bc)f,\ (ac-bd)f+(ad+bc)e\right)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= \left(\bigl(ac+(-(bd))\bigr)e+\bigl(-((ad+bc)f)\bigr),\ \bigl(ac+(-(bd))\bigr)f+(ad+bc)e\right)
&&\bigl(\because\ \text{definition of difference}\ y-t = y+(-t)\ \bigl(y \to ac,\ t \to bd\ \text{ at 2 places and}\ y \to (ac-bd)e,\ t \to (ad+bc)f\bigr)\ \text{(}\blkref{def_real_difference}\text{)}\text{ applied at 3 places}\bigr)\\
&= \left(\bigl((ac)e+(-(bd))e\bigr)+\Bigl(-\bigl((ad)f+(bc)f\bigr)\Bigr),\ \bigl((ac)f+(-(bd))f\bigr)+\bigl((ad)e+(bc)e\bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x+y)t = xt+yt\ \bigl(x \to ac,\ y \to -(bd),\ t \to e;\ x \to ad,\ y \to bc,\ t \to f;\ x \to ac,\ y \to -(bd),\ t \to f;\ x \to ad,\ y \to bc,\ t \to e\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 4 places}\bigr)\\
&= \left(\bigl((ac)e+(-((bd)e))\bigr)+\Bigl(-\bigl((ad)f+(bc)f\bigr)\Bigr),\ \bigl((ac)f+(-((bd)f))\bigr)+\bigl((ad)e+(bc)e\bigr)\right)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to bd,\ t \to e\ \text{and}\ x \to bd,\ t \to f)\ \text{ applied at 2 places}\bigr)\\
&= \left(\bigl((ac)e+(-((bd)e))\bigr)+\bigl((-((ad)f))+(-((bc)f))\bigr),\ \bigl((ac)f+(-((bd)f))\bigr)+\bigl((ad)e+(bc)e\bigr)\right)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ \bigl(x \to (ad)f,\ y \to (bc)f\bigr)\bigr)\\
&= \left(\bigl(a(ce)+(-(b(de)))\bigr)+\bigl((-(a(df)))+(-(b(cf)))\bigr),\ \bigl(a(cf)+(-(b(df)))\bigr)+\bigl(a(de)+b(ce)\bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (xy)t = x(yt)\ \bigl((x,y,t) \to (a,c,e),(b,d,e),(a,d,f),(b,c,f),(a,c,f),(b,d,f),(a,d,e),(b,c,e)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 8 places}\bigr)\\
&= \left(a(ce)+\Bigl((-(b(de)))+\bigl((-(a(df)))+(-(b(cf)))\bigr)\Bigr),\ a(cf)+\Bigl((-(b(df)))+\bigl(a(de)+b(ce)\bigr)\Bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to a(ce),\ y \to -(b(de)),\ t \to (-(a(df)))+(-(b(cf)))\ \text{and}\ x \to a(cf),\ y \to -(b(df)),\ t \to a(de)+b(ce)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \left(a(ce)+\Bigl(\bigl((-(a(df)))+(-(b(cf)))\bigr)+(-(b(de)))\Bigr),\ a(cf)+\Bigl(\bigl(a(de)+b(ce)\bigr)+(-(b(df)))\Bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ x+y = y+x\ \bigl(x \to -(b(de)),\ y \to (-(a(df)))+(-(b(cf)))\ \text{and}\ x \to -(b(df)),\ y \to a(de)+b(ce)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \left(a(ce)+\Bigl((-(a(df)))+\bigl((-(b(cf)))+(-(b(de)))\bigr)\Bigr),\ a(cf)+\Bigl(a(de)+\bigl(b(ce)+(-(b(df)))\bigr)\Bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to -(a(df)),\ y \to -(b(cf)),\ t \to -(b(de))\ \text{and}\ x \to a(de),\ y \to b(ce),\ t \to -(b(df))\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \left(\bigl(a(ce)+(-(a(df)))\bigr)+\bigl((-(b(cf)))+(-(b(de)))\bigr),\ \bigl(a(cf)+a(de)\bigr)+\bigl(b(ce)+(-(b(df)))\bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to a(ce),\ y \to -(a(df)),\ t \to (-(b(cf)))+(-(b(de)))\ \text{and}\ x \to a(cf),\ y \to a(de),\ t \to b(ce)+(-(b(df)))\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= \left(\bigl(a(ce)+(-(a(df)))\bigr)+\bigl(-(b(cf)+b(de))\bigr),\ \bigl(a(cf)+a(de)\bigr)+\bigl(b(ce)+(-(b(df)))\bigr)\right)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ \bigl(x \to b(cf),\ y \to b(de)\bigr)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\bigl(a(ce)+a(-(df))\bigr)+\bigl(-(b(cf)+b(de))\bigr),\ \bigl(a(cf)+a(de)\bigr)+\bigl(b(ce)+b(-(df))\bigr)\right)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a,\ t \to df\ \text{and}\ x \to b,\ t \to df)\ \text{ applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= \left(a\bigl(ce+(-(df))\bigr)+\bigl(-(b(cf+de))\bigr),\ a(cf+de)+b\bigl(ce+(-(df))\bigr)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ x(y+t) = xy+xt\ \bigl(x \to a,\ y \to ce,\ t \to -(df);\ x \to b,\ y \to cf,\ t \to de;\ x \to a,\ y \to cf,\ t \to de;\ x \to b,\ y \to ce,\ t \to -(df)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 4 places from the right-hand side to the left-hand side}\bigr)\\
&= \left(a(ce-df)-b(cf+de),\ a(cf+de)+b(ce-df)\right)
&&\bigl(\because\ \text{definition of difference}\ y-t = y+(-t)\ \bigl(y \to ce,\ t \to df\ \text{ at 2 places and}\ y \to a(ce-df),\ t \to b(cf+de)\bigr)\ \text{(}\blkref{def_real_difference}\text{)}\text{ applied at 3 places from the right-hand side to the left-hand side}\bigr)\\
&= (a,b)\cdot(ce-df,\ cf+de)
&&(\because\ \blkref{definition_of_cc}\ \text{: product from the right-hand side to the left-hand side})\\
&= (a,b)\cdot\left((c,d)\cdot(e,f)\right)
&&(\because\ \blkref{definition_of_cc}\ \text{: product from the right-hand side to the left-hand side})\\
&= z\cdot(w\cdot u)
&&(\because\ z=(a,b),\ w=(c,d),\ u=(e,f))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。ℂ の全元についての積の結合律は multiplicative_group_of_cc の証明の中の段にしか無く、その主張は「ℂ^× は群をなす」だけなので、complex_numbers_form_a_field の積のモノイド構造の段落が 0_ℂ を含む全ての元についての結合律を引ける主張が無かった。multiplicative_group_of_cc の証明の「積の結合律」の段の鎖を、式を変えずにこの主張の証明へ移した（鎖の両端を主張の両辺 (z·w)·u・z·(w·u) に揃え、z, w, u を成分に開く行と閉じる行を足し、「ℂ の積の定義」を definition_of_cc の参照にした。鎖の後に置いていた第 3・第 5 の等号の説明の段落（2 つの定理を同時に当てた断り）は、日本語を鎖の後に置かない規律に従って削った。2 つの定理を 1 行で当てている点は台帳の新しい件で扱う）。Lean の具体版は無い（Lean の ℂ は mathlib の Complex で、結合律は使う側が mul_assoc で閉じている）。数値検証: sagemath/check/complex_multiplication_is_associative/check_component_chain.sage。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 鎖の第 4〜第 6 の等号（ℝ の分配律と積の結合律を 1 行で、和の可換律と結合律を 1 行で当てていた行）を、1 行に 1 つの等式だけを当てる 13 行に割った。差は def_real_difference で和と符号反転に開いてから並べ替え、最後に閉じた。各行に使った形と代入を書き、ℝ の法則には set_and_algebra_notation を参照した。符号反転の等式 (−x)t = −(xt)・x(−t) = −(xt)・−(x+y) = (−x)+(−y) は、000_calculation_formulae_00_09.ts の finite_sum_of_negated_real_numbers の (−a)+(−b) = −(a+b) と同じく、ℝ で成り立つ等式として 1 行に 1 つ当てた。積 ace のような括弧の無い書き方をやめ、(ac)e・a(ce) と括弧を書いた。鎖の両端と主張は不変。数値検証: 同じ check_component_chain.sage を 19 行に合わせた。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: (−x)t = −(xt) を 2 箇所へ当てる行の根拠「ℝ で (−x)t = −(xt)（set_and_algebra_notation）」を、この回に足した主張 real_negation_times_is_negation_of_product（x → bd, t → e と x → bd, t → f）の参照にした（文書の並びでは後ろのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: x(−t) = −(xt) を 2 箇所へ右辺から左辺へ当てる行の根拠「ℝ で x(−t) = −(xt)（set_and_algebra_notation）」を、この回に足した主張 real_times_negation_is_negation_of_product（x → a, t → df と x → b, t → df）の参照にした（同じファイルの後ろのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: −(x+y) = (−x)+(−y) を当てる 2 行の根拠「ℝ で −(x+y) = (−x)+(−y)（set_and_algebra_notation）」を、この回に足した主張 real_negation_of_sum_is_sum_of_negations（x → (ad)f, y → (bc)f と、x → b(cf), y → b(de) を右辺から左辺へ）の参照にした（同じファイルの後ろのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_one_is_multiplicative_identity",
    kind: "claim",
    title: {
      tex: "1_{\\mathbb{C}}\\text{ is the identity element of }\\mathbb{C}\\text{ for multiplication}",
    },
    labels: ["complex_one_is_multiplicative_identity"],
    lean: ["Ising2D.complex_one_is_multiplicative_identity", "Ising2D.complex_one_is_multiplicative_identity_right", "Ising2D.complex_one_is_multiplicative_identity_left"],
    statement: [
      paragraph([
        "For the product of ", ref("definition_of_cc"), " and ",
        math(String.raw`1_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(1)`),
        " of ",
        ref("inclusion_rr_to_cc"),
        ", for any ",
        math(String.raw`z\in\mathbb{C}`),
        " we have",
      ]),
      displayMath(String.raw`z\cdot 1_{\mathbb{C}}=z,\qquad 1_{\mathbb{C}}\cdot z=z`),
      paragraph([
        "(",
        math(String.raw`z`),
        " may be ",
        math(String.raw`0_{\mathbb{C}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`z=(a,b)`),
        " (",
        math(String.raw`a,b\in\mathbb{R}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
z\cdot 1_{\mathbb{C}}
&= (a,b)\cdot 1_{\mathbb{C}}
&&(\because\ z=(a,b))\\
&= (a,b)\cdot(1,0)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ 1_{\mathbb{C}}=(1,0))\\
&= (a\cdot 1-b\cdot 0,\ a\cdot 0+b\cdot 1)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= (a-b\cdot 0,\ a\cdot 0+b)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to a,\ x \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= (a-0,\ 0+b)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to b,\ x\to a)\ \text{ applied at 2 places})\\
&= (a,\ 0+b)
&&(\because\ \blkref{real_minus_zero_is_self}\ (a\to a))\\
&= (a,b)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= z
&&(\because\ z=(a,b))
\end{aligned}`,
      ),
      paragraph(["and also"]),
      displayMath(
        String.raw`\begin{aligned}
1_{\mathbb{C}}\cdot z
&= z\cdot 1_{\mathbb{C}}
&&(\because\ \blkref{complex_multiplication_is_commutative}\ (w \to 1_{\mathbb{C}},\ z \to z))\\
&= z
&&(\because\ \text{the chain above})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。ℂ の全元について 1_ℂ が積の単位元であることは multiplicative_group_of_cc の証明の中の段にしか無く、その主張は「ℂ^× は群をなす」だけなので、complex_numbers_form_a_field の積のモノイド構造の段落が 0_ℂ を含む全ての元についての単位元を引ける主張が無かった。multiplicative_group_of_cc の証明の「積の単位元」の段の 2 本の鎖を、式を変えずにこの主張の証明へ移した（鎖の両端を主張の両辺に揃え、z を成分に開く行と閉じる行を足し、1_ℂ = (1,0) の根拠を inclusion_rr_to_cc の参照にした）。Lean の具体版は無い（Lean の ℂ は mathlib の Complex で、単位元は使う側が mul_one・one_mul で閉じている）。数値検証: sagemath/check/complex_one_is_multiplicative_identity/check_component_chain.sage。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_product_of_sums_of_two_squares_identity",
    kind: "claim",
    title: {
      tex: "2\\text{ sums of two squares: identity for their product}",
    },
    labels: ["product_of_sums_of_two_squares_identity"],
    lean: ["Ising2D.product_of_sums_of_two_squares_identity"],
    statement: [
      paragraph([
        "For any ",
        math(String.raw`a,b,c,d\in\mathbb{R}`),
        " the equality",
      ]),
      displayMath(String.raw`(ac-bd)^2+(ad+bc)^2=\left(a^2+b^2\right)\left(c^2+d^2\right)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(ad)(bc)
&= a\bigl(d(bc)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (xy)t = x(yt)\ (x \to a,\ y \to d,\ t \to bc)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a\bigl((db)c\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (xy)t = x(yt)\ (x \to d,\ y \to b,\ t \to c)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= a\bigl((bd)c\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ xy = yx\ (x \to d,\ y \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a\bigl(c(bd)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ xy = yx\ (x \to bd,\ y \to c)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (ac)(bd)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (xy)t = x(yt)\ (x \to a,\ y \to c,\ t \to bd)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
      paragraph(["holds."]),
      displayMath(
        String.raw`\begin{aligned}
(ac-bd)^2+(ad+bc)^2
&= (ac-bd)(ac-bd)+(ad+bc)(ad+bc)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{:}\ r^2 = r\,r\ (r \to ac-bd;\ r \to ad+bc)\ \text{ applied at 2 places}\bigr)\\
&= \Bigl(ac+\bigl(-(bd)\bigr)\Bigr)\Bigl(ac+\bigl(-(bd)\bigr)\Bigr)+(ad+bc)(ad+bc)
&&\bigl(\because\ \text{definition of difference}\ y-t = y+(-t)\ (y \to ac,\ t \to bd)\ \text{(}\blkref{def_real_difference}\text{)}\text{ applied at 2 places}\bigr)\\
&= \biggl((ac)\Bigl(ac+\bigl(-(bd)\bigr)\Bigr)+\bigl(-(bd)\bigr)\Bigl(ac+\bigl(-(bd)\bigr)\Bigr)\biggr)+\bigl((ad)(ad+bc)+(bc)(ad+bc)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x+y)t = xt+yt\ \bigl(x \to ac,\ y \to -(bd),\ t \to ac+\bigl(-(bd)\bigr);\ x \to ad,\ y \to bc,\ t \to ad+bc\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \biggl(\Bigl((ac)(ac)+(ac)\bigl(-(bd)\bigr)\Bigr)+\Bigl(\bigl(-(bd)\bigr)(ac)+\bigl(-(bd)\bigr)\bigl(-(bd)\bigr)\Bigr)\biggr)+\Bigl(\bigl((ad)(ad)+(ad)(bc)\bigr)+\bigl((bc)(ad)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ x(y+t) = xy+xt\ \bigl(x \to ac,\ y \to ac,\ t \to -(bd);\ x \to -(bd),\ y \to ac,\ t \to -(bd);\ x \to ad,\ y \to ad,\ t \to bc;\ x \to bc,\ y \to ad,\ t \to bc\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 4 places}\bigr)\\
&= \Biggl(\biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\Bigl(\bigl(-(bd)\bigr)(ac)+\bigl(-(bd)\bigr)\bigl(-(bd)\bigr)\Bigr)\Biggr)+\Bigl(\bigl((ad)(ad)+(ad)(bc)\bigr)+\bigl((bc)(ad)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to ac,\ t \to bd)\bigr)\\
&= \Biggl(\biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\biggl(\Bigl(-\bigl((bd)(ac)\bigr)\Bigr)+\bigl(-(bd)\bigr)\bigl(-(bd)\bigr)\biggr)\Biggr)+\Bigl(\bigl((ad)(ad)+(ad)(bc)\bigr)+\bigl((bc)(ad)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to bd,\ t \to ac)\bigr)\\
&= \Biggl(\biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\biggl(\Bigl(-\bigl((bd)(ac)\bigr)\Bigr)+(bd)(bd)\biggr)\Biggr)+\Bigl(\bigl((ad)(ad)+(ad)(bc)\bigr)+\bigl((bc)(ad)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ \text{:}\ (-a)(-b) = ab\ \text{with the letters replaced by}\ p, q\ \text{, that is,}\ (-p)(-q) = pq\ (p \to bd,\ q \to bd)\bigr)\\
&= \Biggl(\biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)\Biggr)+\Bigl(\bigl((ad)(ad)+(ad)(bc)\bigr)+\bigl((ad)(bc)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ xy = yx\ (x \to bd,\ y \to ac;\ x \to bc,\ y \to ad)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \Biggl(\biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)\Biggr)+\Bigl(\bigl((ad)(ad)+(ac)(bd)\bigr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \text{the above}\ (ad)(bc) = (ac)(bd)\ \text{ applied at 2 places}\bigr)\\
&= \biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\Biggl(\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)+\Bigl(\bigl((ad)(ad)+(ac)(bd)\bigr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Bigr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to (ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr),\ y \to \Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd),\ t \to \bigl((ad)(ad)+(ac)(bd)\bigr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\Biggl(\Biggl(\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)+\bigl((ad)(ad)+(ac)(bd)\bigr)\Biggr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to \Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd),\ y \to (ad)(ad)+(ac)(bd),\ t \to (ac)(bd)+(bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\Biggl(\Biggl(\bigl((ad)(ad)+(ac)(bd)\bigr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)\Biggr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ x+y = y+x\ \bigl(x \to \Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd),\ y \to (ad)(ad)+(ac)(bd)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\Biggl(\bigl((ad)(ad)+(ac)(bd)\bigr)+\Biggl(\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Biggr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to (ad)(ad)+(ac)(bd),\ y \to \Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd),\ t \to (ac)(bd)+(bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \Biggl(\biggl((ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\bigl((ad)(ad)+(ac)(bd)\bigr)\Biggr)+\Biggl(\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to (ac)(ac)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr),\ y \to (ad)(ad)+(ac)(bd),\ t \to \biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(bd)(bd)\biggr)+\bigl((ac)(bd)+(bc)(bc)\bigr)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \Biggl((ac)(ac)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+\bigl((ad)(ad)+(ac)(bd)\bigr)\biggr)\Biggr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+\Bigl((bd)(bd)+\bigl((ac)(bd)+(bc)(bc)\bigr)\Bigr)\biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to (ac)(ac),\ y \to -\bigl((ac)(bd)\bigr),\ t \to (ad)(ad)+(ac)(bd);\ x \to -\bigl((ac)(bd)\bigr),\ y \to (bd)(bd),\ t \to (ac)(bd)+(bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \Biggl((ac)(ac)+\Biggl(\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(ad)(ad)\biggr)+(ac)(bd)\Biggr)\Biggr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+\Bigl(\bigl((bd)(bd)+(ac)(bd)\bigr)+(bc)(bc)\Bigr)\biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to -\bigl((ac)(bd)\bigr),\ y \to (ad)(ad),\ t \to (ac)(bd);\ x \to (bd)(bd),\ y \to (ac)(bd),\ t \to (bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= \Biggl((ac)(ac)+\Biggl(\biggl((ad)(ad)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+(ac)(bd)\Biggr)\Biggr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+\Bigl(\bigl((ac)(bd)+(bd)(bd)\bigr)+(bc)(bc)\Bigr)\biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ x+y = y+x\ \bigl(x \to -\bigl((ac)(bd)\bigr),\ y \to (ad)(ad);\ x \to (bd)(bd),\ y \to (ac)(bd)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \Biggl((ac)(ac)+\Biggl((ad)(ad)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(ac)(bd)\biggr)\Biggr)\Biggr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+\Bigl((ac)(bd)+\bigl((bd)(bd)+(bc)(bc)\bigr)\Bigr)\biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to (ad)(ad),\ y \to -\bigl((ac)(bd)\bigr),\ t \to (ac)(bd);\ x \to (ac)(bd),\ y \to (bd)(bd),\ t \to (bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \Biggl(\bigl((ac)(ac)+(ad)(ad)\bigr)+\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(ac)(bd)\biggr)\Biggr)+\Biggl(\biggl(\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(ac)(bd)\biggr)+\bigl((bd)(bd)+(bc)(bc)\bigr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x+y)+t = x+(y+t)\ \bigl(x \to (ac)(ac),\ y \to (ad)(ad),\ t \to \Bigl(-\bigl((ac)(bd)\bigr)\Bigr)+(ac)(bd);\ x \to -\bigl((ac)(bd)\bigr),\ y \to (ac)(bd),\ t \to (bd)(bd)+(bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= \Biggl(\bigl((ac)(ac)+(ad)(ad)\bigr)+\biggl((ac)(bd)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)\Biggr)+\Biggl(\biggl((ac)(bd)+\Bigl(-\bigl((ac)(bd)\bigr)\Bigr)\biggr)+\bigl((bd)(bd)+(bc)(bc)\bigr)\Biggr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ x+y = y+x\ \bigl(x \to -\bigl((ac)(bd)\bigr),\ y \to (ac)(bd)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \Bigl(\bigl((ac)(ac)+(ad)(ad)\bigr)+0\Bigr)+\Bigl(0+\bigl((bd)(bd)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ \bigl(z \to (ac)(bd)\bigr)\ \text{ applied at 2 places}\bigr)\\
&= \bigl((ac)(ac)+(ad)(ad)\bigr)+\Bigl(0+\bigl((bd)(bd)+(bc)(bc)\bigr)\Bigr)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ \bigl(x \to (ac)(ac)+(ad)(ad)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((ac)(ac)+(ad)(ad)\bigr)+\bigl((bd)(bd)+(bc)(bc)\bigr)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ \bigl(x \to (bd)(bd)+(bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((ac)(ac)+(ad)(ad)\bigr)+\bigl((bc)(bc)+(bd)(bd)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ x+y = y+x\ \bigl(x \to (bd)(bd),\ y \to (bc)(bc)\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((ac)^2+(ad)^2\bigr)+\bigl((bc)^2+(bd)^2\bigr)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{:}\ r^2 = r\,r\ (r \to ac;\ r \to ad;\ r \to bc;\ r \to bd)\ \text{ applied at 4 places from the right-hand side to the left-hand side}\bigr)\\
&= (a^2c^2+a^2d^2)+(b^2c^2+b^2d^2)
&&\bigl(\because\ \blkref{product_of_real_powers_is_power_of_product}\ \text{:}\ a^m\,b^m = (ab)^m\ \text{with the letters replaced by}\ p, q\ \text{, that is,}\ p^m\,q^m = (pq)^m\ (p \to a,\ q \to c,\ m \to 2;\ p \to a,\ q \to d,\ m \to 2;\ p \to b,\ q \to c,\ m \to 2;\ p \to b,\ q \to d,\ m \to 2)\ \text{ applied at 4 places from the right-hand side to the left-hand side}\bigr)\\
&= a^2(c^2+d^2)+b^2(c^2+d^2)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ x(y+t) = xy+xt\ (x \to a^2,\ y \to c^2,\ t \to d^2;\ x \to b^2,\ y \to c^2,\ t \to d^2)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= \left(a^2+b^2\right)\left(c^2+d^2\right)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x+y)t = xt+yt\ (x \to a^2,\ y \to b^2,\ t \to c^2+d^2)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。この恒等式は multiplicative_group_of_cc の証明の「積について閉じること」の段にしか無く、その主張は「ℂ^× は群をなす」だけなので、abs_basic_properties の (4)（積の絶対値）の鎖が引ける主張が無かった。その段の鎖を、式を変えずにこの主張の証明へ移した（鎖の両端は主張の両辺のまま）。1 行で 2 つ以上の定理を当てている行（第 1・第 2・第 5 の等号）は台帳の件で扱う。Lean の具体版は無い（Lean の ℂ は mathlib の Complex で、この恒等式を述べる宣言は置いていない）。数値検証: sagemath/check/product_of_sums_of_two_squares_identity/check_identity_chain.sage。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 鎖の第 1・第 2・第 5 の等号（ℝ の分配律と積の結合律・可換律を 1 行で、和の可換律と結合律を 1 行で、分配律と積の可換律を 1 行で当てていた行）を、1 行に 1 つの等式だけを当てる 28 行に割った。二乗は square_of_real_number_is_product で積に開き、差は def_real_difference で和と符号反転に開いてから分配則で展開し、符号反転の等式 x(−t) = −(xt)・(−x)t = −(xt)、real_negation_times_negation_is_product の (−a)(−b) = ab（文字を p, q に替えて書いた。文書の並びでは後ろのブロック。依存先にこの主張は無く循環しない）と積の可換則で交差項を (ac)(bd) と (ad)(bc) にそろえた。(ad)(bc) = (ac)(bd) は積の結合則と可換則の 5 行の鎖として主の鎖の前に置き、主の鎖ではその参照で替えた。和の並べ替えは加法の結合則・可換則を 1 行に 1 つずつ当て、z + (−z) = 0（def_real_difference）と 0 の単位元で交差項を消し、square_of_real_number_is_product と product_of_real_powers_is_power_of_product（文字を証明の a, b と衝突しない p, q に替えて書いた）を右辺から左辺へ当てて a^2c^2 などに閉じ、分配則を右辺から左辺へ当てて (a^2+b^2)(c^2+d^2) にした。各行に形と代入を書き、ℝ の法則は set_and_algebra_notation を参照した。積と和の括弧はすべて書いた。鎖の両端と主張は不変。数値検証: 同じ check_identity_chain.sage を 2 本の鎖と根拠の等式の実例に合わせた。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: (−(bd))(ac) = −((bd)(ac)) の行の根拠「ℝ で (−x)t = −(xt)（set_and_algebra_notation）」を、この回に足した主張 real_negation_times_is_negation_of_product（x → bd, t → ac）の参照にした（文書の並びでは後ろのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: (ac)(−(bd)) = −((ac)(bd)) の行の根拠「ℝ で x(−t) = −(xt)（set_and_algebra_notation）」を、この回に足した主張 real_times_negation_is_negation_of_product（x → ac, t → bd）の参照にした（同じファイルの後ろのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_024_claim_multiplicative_group_of_complex_numbers",
    kind: "claim",
    origin: { path: "_old/typst/parts/000_計算公式/023_claim_CCの乗法群.typ", ordinal: 24 },
    title: {
      tex: "\\mathbb{C}\\text{: multiplicative group}",
    },
    labels: ["multiplicative_group_of_cc"],
    lean: ["Ising2D.multiplicative_group_of_cc", "Ising2D.multiplicative_group_of_cc_chain_ne_zero_iff", "Ising2D.multiplicative_group_of_cc_chain_mul_ne_zero", "Ising2D.multiplicative_group_of_cc_chain_one_ne_zero", "Ising2D.multiplicative_group_of_cc_chain_inverse", "Ising2D.multiplicative_group_of_cc_chain_inverse_unique", "Ising2D.multiplicative_group_of_cc_chain_inv_eq", "Ising2D.multiplicative_group_of_cc_chain_one_div"],
    statement: [
      displayMath(String.raw`\mathbb{C}^{\times}:=\mathbb{C}\setminus\{(0,0)\}`),
      paragraph(["forms a group."]),
      paragraph([
        "For ",
        math(String.raw`z\in\mathbb{C},\ z\ne 0`),
        ", we write the inverse as ",
        math(String.raw`z^{-1}`),
        ", and",
      ]),
      displayMath(String.raw`z^{-1}=1/z`),
    ],
    proof: [
      paragraph([
        "Below we use the product of ",
        ref("definition_of_cc"),
      ]),
      displayMath(String.raw`(a,b)\cdot(c,d):=(ac-bd,\ ad+bc)`),
      paragraph([
        "(",
        math(String.raw`a,b,c,d\in\mathbb{R}`),
        "). Also, by ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`1_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(1)=(1,0)`),
        " and ",
        math(String.raw`0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=(0,0)`),
        ".",
      ]),
      paragraph([
        "The proof splits into independent intermediate goals, so below we give each of them a name and prove it.",
      ]),
      paragraph([
        "Associativity of the product is ",
        ref("complex_multiplication_is_associative"),
        ", and that ",
        math(String.raw`1_{\mathbb{C}}`),
        " is the identity element of the product is ",
        ref("complex_one_is_multiplicative_identity"),
        " (both hold for all elements of ",
        math(String.raw`\mathbb{C}`),
        ").",
      ]),
      paragraph([
        "Equivalence of being nonzero and having a positive sum of squares. For ",
        math(String.raw`z=(a,b)\in\mathbb{C}`),
        " we show ",
        math(String.raw`z\ne(0,0)\iff a^2+b^2>0`),
        ". First,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a^2+b^2
&\ge 0+b^2
&&(\because\ \mathbb{R}\ \text{: squares are nonnegative, and addition preserves the order})\\
&\ge 0+0
&&(\because\ \mathbb{R}\ \text{: squares are nonnegative, and addition preserves the order})\\
&= 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Next, assuming ",
        math(String.raw`a^2+b^2=0`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a^2
&= a^2+0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to a^2)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= a^2+\left(b^2+(-b^2)\right)
&&(\because\ -b^2\ \text{is the additive inverse of}\ b^2\ \text{})\\
&= \left(a^2+b^2\right)+(-b^2)
&&(\because\ \mathbb{R}\ \text{: associativity of addition})\\
&= 0+(-b^2)
&&(\because\ \text{assumption}\ a^2+b^2=0)\\
&= -b^2
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to -b^2)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&\le 0
&&(\because\ b^2\ge 0\ \text{and the fact that taking the additive inverse reverses the order})
\end{aligned}`,
      ),
      paragraph([
        "so, together with ",
        math(String.raw`a^2\ge 0`),
        ", we get ",
        math(String.raw`a^2=0`),
        ", hence ",
        math(String.raw`a=0`),
        " (because in ",
        math(String.raw`\mathbb{R}`),
        ", ",
        math(String.raw`x\ne 0`),
        " implies ",
        math(String.raw`x^2>0`),
        "). Exchanging ",
        math(String.raw`a`),
        " and ",
        math(String.raw`b`),
        ", the same argument gives ",
        math(String.raw`b=0`),
        ". Conversely, when ",
        math(String.raw`a=b=0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a^2+b^2
&= 0^2+0^2
&&(\because\ \text{assumption}\ a=b=0)\\
&= 0\cdot 0+0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0)\ \text{ applied at 2 places})\\
&= 0+0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0)\ \text{ applied at 2 places})\\
&= 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`a^2+b^2=0\iff z=(0,0)`),
        ", and combining this with ",
        math(String.raw`a^2+b^2\ge 0`),
        " we obtain ",
        math(String.raw`z\ne(0,0)\iff a^2+b^2>0`),
        ".",
      ]),
      paragraph([
        math(String.raw`\mathbb{C}^{\times}`),
        " is closed under the product. Let ",
        math(String.raw`z=(a,b),\ w=(c,d)\in\mathbb{C}^{\times}`),
        "; by the equivalence shown above, ",
        math(String.raw`a^2+b^2>0`),
        " and ",
        math(String.raw`c^2+d^2>0`),
        ", so ",
        math(String.raw`(a^2+b^2)(c^2+d^2)>0`),
        " (in ",
        math(String.raw`\mathbb{R}`),
        " the product of positive elements is positive). By ",
        ref("product_of_sums_of_two_squares_identity"),
        ", the sum of squares of the 2 components of ",
        math(String.raw`zw=(ac-bd,\ ad+bc)`),
        " is positive, and again by the equivalence above ",
        math(String.raw`zw\ne(0,0)`),
        ", that is, ",
        math(String.raw`zw\in\mathbb{C}^{\times}`),
        ". Also,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1^2+0^2
&= 1\cdot 1+0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 1,\ r\to 0)\ \text{ applied at 2 places})\\
&= 1+0\cdot 0
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 1+0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))\\
&= 1
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&> 0
&&(\because\ \mathbb{R}\ \text{: order})
\end{aligned}`,
      ),
      paragraph([
        "gives ",
        math(String.raw`1_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        ".",
      ]),
      paragraph([
        "Existence of the inverse. Let ",
        math(String.raw`z=(a,b)\in\mathbb{C}^{\times}`),
        "; by the equivalence shown above, ",
        math(String.raw`a^2+b^2>0`),
        ", so",
      ]),
      displayMath(
        String.raw`w:=\left(\frac{a}{a^2+b^2},\ \frac{-b}{a^2+b^2}\right)\in\mathbb{R}^2=\mathbb{C}`,
      ),
      paragraph(["is determined, and"]),
      displayMath(
        String.raw`\begin{aligned}
z\cdot w
&= (a,b)\cdot\left(\frac{a}{a^2+b^2},\ \frac{-b}{a^2+b^2}\right)
&&(\because\ w\ \text{as defined})\\
&= \left(a\cdot\frac{a}{a^2+b^2}-b\cdot\frac{-b}{a^2+b^2},\
   a\cdot\frac{-b}{a^2+b^2}+b\cdot\frac{a}{a^2+b^2}\right)
&&\Bigl(\because\ \blkref{definition_of_cc}\ \text{: product}\ \bigl(a\to a,\ b\to b,\ c\to\frac{a}{a^2+b^2},\ d\to\frac{-b}{a^2+b^2}\bigr)\Bigr)\\
&= \left(\frac{a^2}{a^2+b^2}-\frac{-b^2}{a^2+b^2},\
   \frac{-ab}{a^2+b^2}+\frac{ab}{a^2+b^2}\right)
&&(\because\ \mathbb{R}\ \text{: relation between fractions and products, applied at 4 places})\\
&= \left(\frac{a^2-(-b^2)}{a^2+b^2},\ \frac{(-ab)+ab}{a^2+b^2}\right)
&&(\because\ \mathbb{R}\ \text{: difference and sum of fractions with equal denominators})\\
&= \left(\frac{a^2+b^2}{a^2+b^2},\ \frac{0}{a^2+b^2}\right)
&&(\because\ -(-b^2)=b^2\ \text{and the fact that}\ -ab\ \text{is the additive inverse of}\ ab\ \text{})\\
&= \left(1,\ \frac{0}{a^2+b^2}\right)
&&(\because\ a^2+b^2\ne 0\ \text{: cancellation by it})\\
&= (1,\ 0)
&&(\because\ \mathbb{R}\ \text{: a fraction with numerator}\ 0\ \text{is}\ 0)\\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ 1_{\mathbb{C}}=(1,0)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["Moreover,"]),
      displayMath(
        String.raw`\begin{aligned}
w\cdot z
&= z\cdot w
&&(\because\ \blkref{complex_multiplication_is_commutative})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Also, if ",
        math(String.raw`w=(0,0)`),
        ", then by the definition of the product in ",
        ref("definition_of_cc"),
        ", ",
        math(String.raw`zw=(0,0)`),
        ", contradicting ",
        math(String.raw`zw=1_{\mathbb{C}}\ne(0,0)`),
        "; therefore ",
        math(String.raw`w\ne(0,0)`),
        ", that is, ",
        math(String.raw`w\in\mathbb{C}^{\times}`),
        ".",
      ]),
      paragraph([
        "Uniqueness of the inverse. In a set ",
        math(String.raw`S`),
        " with an associative binary operation having an identity element ",
        math(String.raw`e`),
        ", suppose that for ",
        math(String.raw`s\in S`),
        " both ",
        math(String.raw`t,t'\in S`),
        " satisfy ",
        math(String.raw`st=ts=e`),
        " and ",
        math(String.raw`st'=t's=e`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
t
&= t\,e
&&(\because\ e\ \text{is the identity element})\\
&= t\,(s t')
&&(\because\ st'=e)\\
&= (t s)\,t'
&&(\because\ \text{associativity})\\
&= e\,t'
&&(\because\ ts=e)\\
&= t'
&&(\because\ e\ \text{is the identity element})
\end{aligned}`,
      ),
      paragraph([
        "so the inverse is unique. Hence the inverse of ",
        math(String.raw`z\in\mathbb{C}^{\times}`),
        " can be written ",
        math(String.raw`z^{-1}`),
        ", and",
      ]),
      displayMath(
        String.raw`z^{-1}=\left(\frac{a}{a^2+b^2},\ \frac{-b}{a^2+b^2}\right)
\qquad (z=(a,b))`,
      ),
      paragraph([
        "holds.",
      ]),
      paragraph([
        "Conclusion and notation. By what was shown above, ",
        math(String.raw`\mathbb{C}^{\times}`),
        " is closed under the product, satisfies associativity (",
        ref("complex_multiplication_is_associative"),
        "), contains the identity element ",
        math(String.raw`1_{\mathbb{C}}`),
        " (",
        ref("complex_one_is_multiplicative_identity"),
        "), and every element has an inverse. Therefore ",
        math(String.raw`\mathbb{C}^{\times}`),
        " forms a group (by ",
        ref("complex_multiplication_is_commutative"),
        " it is a commutative group).",
      ]),
      paragraph([
        "The last equality of the claim, ",
        math(String.raw`z^{-1}=1/z`),
        ", is a convention of notation. That is, for ",
        math(String.raw`w\in\mathbb{C},\ z\in\mathbb{C}^{\times}`),
        ", define the quotient as ",
        math(String.raw`w/z:=w\cdot z^{-1}`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1/z
&= 1_{\mathbb{C}}\cdot z^{-1}
&&(\because\ \text{the definition of the quotient})\\
&= z^{-1}
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to z^{-1}))
\end{aligned}`,
      ),
      paragraph(["and the two notations agree."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文の proof は TODO のみ。ここで証明を与えた。" +
          "原文の z^{-1}=1/z は、商 w/z := w z^{-1} を定めたうえでの記法の一致として解釈した。",
        "2026-08-09: 式変形の書き方を統一した。Step 1〜Step 8 の番号を内容の分かる名前へ改め、" +
          "証明の中の相互参照（「Step 4 より」等）も名前で指すようにした。" +
          "各計算を一続きの整列した式にし、根拠を行末の (∵ …) へ揃えた。" +
          "結合律は、両辺を別々に展開して「第 1 成分・第 2 成分がそれぞれ一致する」と日本語で継いでいたのを、" +
          "左辺から右辺までの 1 つの鎖へつないだ。単位元・平方和の同値・積で閉じること・逆元の存在は、" +
          "根拠の書かれていなかった段（1 が積の単位元、0 を因子にもつ積が 0、和の逆元、約分など）を" +
          "それぞれ独立した段として明示した。段は増えており、減った段は無い。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 積の単位元の鎖・平方和の同値の a = b = 0 の鎖・1_C の平方和の鎖の「ℝ では 0 を因子にもつ積は 0」を、real_times_zero_is_zero・real_zero_times_is_zero（同じファイルの後ろのブロック）の参照に替えた。平方を積に開く段は square_of_real_number_is_product の参照の行に、1 は積の単位元と 0 を因子にもつ積を束ねた行は 2 行に割った。鎖の両端は不変。Lean の具体版は無い。数値検証: sagemath/check/121_multiplicative_group_of_cc/check_02_zero_factor_rows.sage。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 積の単位元の鎖の最後の行 (a − 0, 0 + b) = (a, b) は、体の公理でない a − 0 = a と和の単位元 0 + b = b を「0 は和の単位元。2 箇所へ適用」1 つで束ねていたので、real_minus_zero_is_self（a → a。同じファイルの後ろのブロック）の参照の行と 0 は和の単位元の行の 2 行に割った。鎖の両端は不変。Lean の具体版は無い。数値検証: sagemath/check/121_multiplicative_group_of_cc/check_02_zero_factor_rows.sage。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: この証明の 7 行が「ℝ では 0 は和の単位元」を参照なしで根拠にしていたので、ℝ が体であることを述べる set_and_algebra_notation の参照と、使った形（積の単位元の鎖の最後の行は左から足す 0 + x = x の x → b、平方和の非負の鎖・a = b = 0 の平方和の鎖は 0 + x = x の x → 0、a² = 0 の鎖は x + 0 = x の x → a² を右辺から左辺へと 0 + x = x の x → −b²、閉性の恒等式は x + 0 = x、1_C の平方和の鎖は x + 0 = x の x → 1）の行に替えた。鎖の両端と段の数は不変。Lean の具体版は無い。数値検証: sagemath/check/121_multiplicative_group_of_cc/check_03_additive_identity_rows.sage。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 積の単位元の鎖の (a·1 − b·0, a·0 + b·1) を消す行と、1_C の平方和の鎖の 1·1 を消す行が「ℝ では 1 は積の単位元」を参照なしで根拠にしていたので、set_and_algebra_notation の参照と使った形（x·1 = x の x → a, x → b と x → 1）の行にした。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 「積の可換律」の段の鎖は ℂ の全元についての主張で、この主張（ℂ^× は群をなす）からは引けなかったので、鎖の式を変えずに新しい主張 complex_multiplication_is_commutative（このブロックの直前）の証明へ移した。この証明の中で可換律を使う 2 行（1_C·(a,b) = (a,b)·1_C と w·z = z·w）と結論の「可換群である」は、その主張の参照に替えた。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 「積の結合律」「積の単位元」の段の鎖は ℂ の全元についての主張で、その鎖のために置いていた (a,b),(c,d),(e,f) ∈ ℂ の前置きは使われなくなったので削った（残る段は z = (a,b) を段ごとに置き、閉性の恒等式の a,b,c,d ∈ ℝ は積の式の前置きにある）。この主張（ℂ^× は群をなす）からは引けなかったので、鎖の式を変えずに新しい主張 complex_multiplication_is_associative・complex_one_is_multiplicative_identity（このブロックの直前）の証明へ移し、ここではその参照を置いた。1/z = z^{-1} の鎖の「上で示した 1_C が積の単位元であること」と結論の結合律・単位元も、その主張の参照に替えた。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 「積について閉じること」の段の恒等式 (ac−bd)²+(ad+bc)² = (a²+b²)(c²+d²) は、abs_basic_properties の (4) の鎖が「multiplicative_group_of_cc の「積について閉じること」の恒等式」として証明の中の段を引いていた。この主張（ℂ^× は群をなす）からは引けないので、鎖の式を変えずに新しい主張 product_of_sums_of_two_squares_identity（このブロックの直前）の証明へ移し、ここではその参照を置いた。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 「逆元の存在」の鎖の 2 行が参照の無い根拠（「C の積の定義」「1_C = (1,0)」）だったので、definition_of_cc の積（a → a, b → b, c → a/(a²+b²), d → −b/(a²+b²)）と inclusion_rr_to_cc の 1_C = (1,0) を右辺から左辺へ、の参照に替えた。式・鎖の両端・段数は不変。数値検証: sagemath/check/121_multiplicative_group_of_cc/check_inverse_chain_cited_rows.sage。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 「逆元の一意性」の段は S の元を a, b, b' と書いており、同じ証明の z=(a,b) の実数の成分 a, b と文字が衝突していたので、S の元を s, t, t' に替えた（a → s, b → t, b' → t'。単位元 e と鎖の形・段数は不変）。この証明の中で s, t は他に使っていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_025_claim_complex_numbers_form_a_field",
    kind: "claim",
    origin: { path: "_old/typst/parts/000_計算公式/024_claim_CCは体をなす.typ", ordinal: 25 },
    title: {
      tex: "\\mathbb{C}\\text{ is a field}",
    },
    labels: ["complex_numbers_form_a_field"],
    lean: ["Ising2D.complex_numbers_form_a_field", "Ising2D.complex_numbers_form_a_field_chain_add_assoc", "Ising2D.complex_numbers_form_a_field_chain_add_comm", "Ising2D.complex_numbers_form_a_field_chain_add_zero", "Ising2D.complex_numbers_form_a_field_chain_add_neg_components", "Ising2D.complex_numbers_form_a_field_chain_neg_one_mul", "Ising2D.complex_numbers_form_a_field_chain_add_neg", "Ising2D.complex_numbers_form_a_field_chain_left_distrib", "Ising2D.complex_numbers_form_a_field_chain_right_distrib", "Ising2D.complex_numbers_form_a_field_chain_one_ne_zero", "Ising2D.complex_numbers_form_a_field_chain_exists_inv", "Ising2D.complex_numbers_form_a_field_add_assoc", "Ising2D.complex_numbers_form_a_field_add_comm", "Ising2D.complex_numbers_form_a_field_add_zero", "Ising2D.complex_numbers_form_a_field_add_neg", "Ising2D.complex_numbers_form_a_field_mul_comm", "Ising2D.complex_numbers_form_a_field_mul_assoc", "Ising2D.complex_numbers_form_a_field_one_mul", "Ising2D.complex_numbers_form_a_field_mul_one", "Ising2D.complex_numbers_form_a_field_mul_add", "Ising2D.complex_numbers_form_a_field_add_mul"],
    statement: [paragraph([math(String.raw`\mathbb{C}`), " forms a field."])],
    proof: [
      paragraph([
        "On addition. ",
        ref("definition_of_cc"),
        " defines addition and product on ",
        math(String.raw`\mathbf{C}=\mathbf{R}^2`),
        ". Its componentwise addition is the following formula, which adds the real components of ",
        math(String.raw`\mathbb{R}^2`),
      ]),
      displayMath(String.raw`(a,b)+(c,d):=(a+c,\ b+d) \qquad (a,b,c,d\in\mathbb{R})`),
      paragraph([
        "Below we check all the field axioms for this addition and the product of ",
        ref("definition_of_cc"),
        ".",
      ]),
      paragraph([
        "We must show the following 5 items.",
      ]),
      list([
        [
          math(String.raw`(\mathbb{C},+)`),
          " is a commutative group (group structure of addition).",
        ],
        [
          "The product is associative and commutative and has the identity element ",
          math(String.raw`1_{\mathbb{C}}`),
          " (monoid structure of the product).",
        ],
        ["Distributivity holds."],
        [
          math(String.raw`1_{\mathbb{C}}\ne 0_{\mathbb{C}}`),
          " holds (distinctness of the identity element and the zero element).",
        ],
        [
          "Elements other than ",
          math(String.raw`0_{\mathbb{C}}`), " are invertible with respect to the product (existence of the inverse).",
        ],
      ]),
      paragraph([
        "Below let ",
        math(String.raw`a,b,c,d,e,f\in\mathbb{R}`),
        " and ",
        math(String.raw`(a,b),(c,d),(e,f)\in\mathbb{C}`),
        ".",
      ]),
      paragraph(["Associativity of addition."]),
      displayMath(
        String.raw`\begin{aligned}
\bigl((a,b)+(c,d)\bigr)+(e,f)
&= (a+c,\ b+d)+(e,f)
&&(\because\ \text{definition of componentwise addition})\\
&= \bigl((a+c)+e,\ (b+d)+f\bigr)
&&(\because\ \text{definition of componentwise addition})\\
&= \bigl(a+(c+e),\ b+(d+f)\bigr)
&&(\because\ \mathbb{R}\ \text{: associativity of addition applied at 2 places})\\
&= (a,b)+(c+e,\ d+f)
&&(\because\ \text{definition of componentwise addition})\\
&= (a,b)+\bigl((c,d)+(e,f)\bigr)
&&(\because\ \text{definition of componentwise addition})
\end{aligned}`,
      ),
      paragraph(["Commutativity of addition."]),
      displayMath(
        String.raw`\begin{aligned}
(a,b)+(c,d)
&= (a+c,\ b+d)
&&(\because\ \text{definition of componentwise addition})\\
&= (c+a,\ d+b)
&&(\because\ \mathbb{R}\ \text{: commutativity of addition applied at 2 places})\\
&= (c,d)+(a,b)
&&(\because\ \text{definition of componentwise addition})
\end{aligned}`,
      ),
      paragraph(["Additive identity."]),
      displayMath(
        String.raw`\begin{aligned}
(a,b)+0_{\mathbb{C}}
&= (a,b)+(0,0)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ 0_{\mathbb{C}}=(0,0))\\
&= (a+0,\ b+0)
&&(\because\ \text{definition of componentwise addition})\\
&= (a,b)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to a,\ x \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)
\end{aligned}`,
      ),
      paragraph(["Additive inverse."]),
      displayMath(
        String.raw`\begin{aligned}
(a,b)+(-a,-b)
&= (a+(-a),\ b+(-b))
&&(\because\ \text{definition of componentwise addition})\\
&= (0,0)
&&(\because\ \mathbb{R}\ \text{: additive inverse, applied at 2 places})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ 0_{\mathbb{C}}=(0,0))
\end{aligned}`,
      ),
      paragraph([
        "Here ",
        math(String.raw`-a,-b\in\mathbb{R}`),
        ", so ",
        math(String.raw`(-a,-b)\in\mathbb{R}^2=\mathbb{C}`),
        ". By the above 4 items, ",
        math(String.raw`(\mathbb{C},+)`),
        " is a commutative group.",
      ]),
      paragraph([
        "This additive inverse agrees with ",
        math(String.raw`-z:=(-1_{\mathbb{C}})\cdot z`),
        " of ",
        ref("multiply_by_minus_one"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-1_{\mathbb{C}})\cdot(a,b)
&= (-1,0)\cdot(a,b)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{gives}\ -1_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(-1)=(-1,0))\\
&= \bigl((-1)a-0\cdot b,\ (-1)b+0\cdot a\bigr)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= \bigl((-1)a-0,\ (-1)b+0\bigr)
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to b,\ x\to a)\ \text{ applied at 2 places})\\
&= \bigl((-1)a,\ (-1)b+0\bigr)
&&(\because\ \blkref{real_minus_zero_is_self}\ (a\to (-1)a))\\
&= \bigl((-1)a,\ (-1)b\bigr)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to (-1)b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-a,-b)
&&(\because\ \blkref{real_minus_one_times_is_negation}\ (a\to a,\ a\to b)\ \text{ applied at 2 places})
\end{aligned}`,
      ),
      paragraph([
        "Monoid structure of the product. Commutativity of the product is ",
        ref("complex_multiplication_is_commutative"),
        ", associativity of the product is ",
        ref("complex_multiplication_is_associative"),
        ", and that ",
        math(String.raw`1_{\mathbb{C}}`),
        " is the identity element of the product is ",
        ref("complex_one_is_multiplicative_identity"),
        ".",
      ]),
      paragraph(["Left distributivity."]),
      displayMath(
        String.raw`\begin{aligned}
(a,b)\cdot\bigl((c,d)+(e,f)\bigr)
&= (a,b)\cdot(c+e,\ d+f)
&&(\because\ \text{definition of componentwise addition})\\
&= \bigl(a(c+e)-b(d+f),\ a(d+f)+b(c+e)\bigr)
&&(\because\ \blkref{definition_of_cc}\ \text{: product})\\
&= \bigl(ac+ae-(bd+bf),\ ad+af+(bc+be)\bigr)
&&(\because\ \mathbb{R}\ \text{: distributivity applied at 4 places})\\
&= \bigl((ac-bd)+(ae-bf),\ (ad+bc)+(af+be)\bigr)
&&(\because\ \mathbb{R}\ \text{: commutativity and associativity of addition, and distribution of the additive inverse})\\
&= (ac-bd,\ ad+bc)+(ae-bf,\ af+be)
&&(\because\ \text{definition of componentwise addition})\\
&= (a,b)\cdot(c,d)+(a,b)\cdot(e,f)
&&(\because\ \blkref{definition_of_cc}\ \text{: product, applied at 2 places})
\end{aligned}`,
      ),
      paragraph([
        "The 'distribution of the additive inverse' in the 4th equality means ",
        math(String.raw`-(bd+bf)=(-bd)+(-bf)`),
        ".",
      ]),
      paragraph(["Right distributivity."]),
      displayMath(
        String.raw`\begin{aligned}
\bigl((c,d)+(e,f)\bigr)\cdot(a,b)
&= (a,b)\cdot\bigl((c,d)+(e,f)\bigr)
&&\bigl(\because\ \blkref{complex_multiplication_is_commutative}\ (w \to (c,d)+(e,f),\ z \to (a,b))\bigr)\\
&= (a,b)\cdot(c,d)+(a,b)\cdot(e,f)
&&(\because\ \text{the left distributivity shown above})\\
&= (c,d)\cdot(a,b)+(e,f)\cdot(a,b)
&&\bigl(\because\ \blkref{complex_multiplication_is_commutative}\ (w \to (a,b),\ z \to (c,d)\ \text{and}\ w \to (a,b),\ z \to (e,f))\ \text{ applied at 2 places}\bigr)
\end{aligned}`,
      ),
      paragraph(["Distinctness of the identity element and the zero element."]),
      displayMath(
        String.raw`\begin{aligned}
1_{\mathbb{C}}
&= (1,0)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ 1_{\mathbb{C}}=(1,0))\\
&\ne (0,0)
&&(\because\ \mathbb{R}\ \text{satisfies}\ 1\ne 0\ \text{, so the first components differ})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ 0_{\mathbb{C}}=(0,0))
\end{aligned}`,
      ),
      paragraph([
        "Existence of the inverse. By ",
        ref("multiplicative_group_of_cc"),
        ", ",
        math(String.raw`\mathbb{C}^{\times}=\mathbb{C}\setminus\{(0,0)\}`),
        " forms a group under the product. Therefore ",
        math(String.raw`z\in\mathbb{C}`),
        " with ",
        math(String.raw`z\ne 0_{\mathbb{C}}`),
        " satisfies ",
        math(String.raw`z\in\mathbb{C}^{\times}`),
        " and has an inverse ",
        math(String.raw`z^{-1}\in\mathbb{C}^{\times}`),
        " with respect to the product.",
      ]),
      paragraph([
        "Conclusion. Since all 5 items hold, ",
        math(String.raw`\mathbb{C}`),
        " forms a field.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文の proof は TODO のみ。ここで証明を与えた。",
        "2026-08-09: 式変形を一続きの鎖にし、根拠を行末の (∵ …) へ揃えた。" +
          "Step 1〜Step 6 の番号は内容の分かる名前（加法の結合律・積のモノイド構造・" +
          "左からの分配律・単位元と零元の相違・逆元の存在・結論など）へ改めた。" +
          "加法の 4 つの性質・単位元と零元の相違・分配律の各段に、暗黙だった根拠" +
          "（成分ごとの加法の定義、R の和の結合律・可換律・逆元、0 が和の単位元であること、" +
          "-1_C = (-1,0) であること）を書き足してある。段は増えており、減った段は無い。",
        "原文の CC の定義は「CC := RR^2 に以下の演算を入れたもの」として積のみを明示しており、" +
          "加法が明示されていない。体であることを述べるには加法が必要なので、" +
          "本証明では RR^2 の成分ごとの加法を採ることを冒頭で明示した。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: -z と (-1_C)·z の一致の鎖の最後の行が「1 は積の単位元、0 を因子にもつ積は 0、0 は和の単位元」を 1 行で当てていたので、real_zero_times_is_zero（同じファイルの後ろのブロック）の参照の行・0 は和の単位元の行・1 は積の単位元の行の 3 行に割った。鎖の両端は不変。Lean の具体版は無い。数値検証: sagemath/check/114_complex_numbers_form_a_field/check_02_negation_rows.sage。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 同じ鎖の ((−1)a − 0, (−1)b + 0) = ((−1)a, (−1)b) の行は、体の公理でない a − 0 = a と和の単位元 x + 0 = x を「0 は和の単位元。2 箇所へ適用」1 つで束ねていたので、real_minus_zero_is_self（a → (−1)a。同じファイルの後ろのブロック）の参照の行と 0 は和の単位元の行の 2 行に割った。鎖の両端は不変。Lean の具体版は無い。数値検証: sagemath/check/114_complex_numbers_form_a_field/check_02_negation_rows.sage。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 同じ鎖の最後の行 ((−1)a, (−1)b) = (−a, −b) は、−a が加法の逆元なのに「1 は積の単位元」だけで済ませていた（(−1)a = −(1·a) の段が無い）ので、real_minus_one_times_is_negation（a → a, a → b。同じファイルの後ろのブロック）の参照に替えた。鎖の両端は不変。Lean の具体版は無い。数値検証: sagemath/check/114_complex_numbers_form_a_field/check_02_negation_rows.sage。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 式変形の後に置いていた、引いたブロックを挙げる段落を削り、その行の (∵ …) で名前だけで書いていた根拠を \\blkref{<ラベル>} に替えた（docs/context/証明の書き方.md の「根拠は式変形の各行から引く。証明の末尾に参照の一覧を置かない」）。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 右からの分配律の鎖は multiplicative_group_of_cc の積の可換律を 0_ℂ になりうる元 (c,d)+(e,f) に当てていたが、その主張は「ℂ^× は群をなす」だけで、ℂ の全元についての可換律は証明の中の段にしか無かった。新しく足した主張 complex_multiplication_is_commutative の参照と代入の行に替え、積のモノイド構造の段落も可換律はその主張を引く形にした。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 加法の単位元の鎖の (a + 0, b + 0) を消す行と、−z と (−1_C)·z の一致の鎖の (−1)b + 0 を消す行が「ℝ では 0 は和の単位元」を参照なしで根拠にしていたので、set_and_algebra_notation の参照と使った形（x + 0 = x の x → a, x → b と x → (−1)b）の行にした。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 積のモノイド構造の段落は、積の結合律と単位元を multiplicative_group_of_cc の証明の段から引き、0_ℂ を含む全ての元に使っていた。その段を独立した主張 complex_multiplication_is_associative・complex_one_is_multiplicative_identity にしたので、段落をその参照に替えた。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_complex_quotient",
    kind: "definition",
    title: { text: "Quotient of complex numbers" },
    labels: ["def_complex_quotient"],
    lean: ["Ising2D.complex_div_eq_mul_inv"],
    statement: [
      paragraph(["For ",
        math(String.raw`z \in \mathbb{C}`),
        " and ",
        math(String.raw`w \in \mathbb{C}^{\times}`),
        " (",
        math(String.raw`w \neq 0_{\mathbb{C}}`),
        "), define the quotient ",
        math(String.raw`\dfrac{z}{w} \in \mathbb{C}`),
        " by",
      ]),
      displayMath(String.raw`\frac{z}{w} := z\,w^{-1}`),
      paragraph([
        ". Here ",
        math(String.raw`w^{-1}`),
        " on the right-hand side is the inverse of ",
        ref("multiplicative_group_of_cc"),
        ", and the product is the product of ",
        ref("definition_of_cc"),
        ". When ",
        math(String.raw`z = 1_{\mathbb{C}}`),
        ", we have ",
        math(String.raw`\dfrac{1_{\mathbb{C}}}{w} = 1_{\mathbb{C}}\,w^{-1} = w^{-1}`),
        " (the identity element of the product of ",
        ref("complex_numbers_form_a_field"),
        "), which agrees with the notation ",
        math(String.raw`w^{-1} = 1/w`),
        " of ",
        ref("multiplicative_group_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。ℂ の分数は本文全体で使われていたが、定めるブロックが無く、" +
          "exp_of_negative_i_real_as_cos_minus_i_sin の主鎖が「2_C ≠ 0_C による分数」「分配法則」「i ≠ 0_C による分数」を 1 行で当てていた。" +
          "一ステップ一定理に割るために足した（multiplicative_group_of_cc の 1/z = z^{-1} とは、1_C z^{-1} = z^{-1} で一致する）。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_real_inclusion_of_one_half_is_inverse_of_two",
    kind: "claim",
    title: { tex: String.raw`\bigl(\tfrac12\bigr)_{\mathbb{C}} = 2_{\mathbb{C}}^{-1}` },
    labels: ["real_inclusion_of_one_half_is_inverse_of_two"],
    lean: ["Ising2D.real_inclusion_half_eq_inv_two"],
    statement: [
      paragraph(["Let ",
        math(String.raw`r_{\mathbb{C}}`),
        " denote the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ", and let ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}} = (2, 0) \in \mathbb{C}`),
        ". Since ",
        math(String.raw`2_{\mathbb{C}} \neq 0_{\mathbb{C}} = (0, 0)`),
        " (the real part is ",
        math(String.raw`2 \neq 0`),
        "), ",
        math(String.raw`2_{\mathbb{C}}`),
        " has, by ",
        ref("complex_numbers_form_a_field"),
        ", the inverse ",
        math(String.raw`2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " (",
        math(String.raw`2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1} = 1_{\mathbb{C}}`),
        "). Then the equality",
      ]),
      displayMath(String.raw`\bigl(\tfrac12\bigr)_{\mathbb{C}} = 2_{\mathbb{C}}^{-1}`),
      paragraph(["holds (", math(String.raw`\tfrac12 \in \mathbb{R}`), " is the reciprocal of ", math(String.raw`2`), " in ", math(String.raw`\mathbb{R}`), ")."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\bigl(\tfrac12\bigr)_{\mathbb{C}}
&= \bigl(\tfrac12\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})\\
&= \bigl(\tfrac12\bigr)_{\mathbb{C}}\bigl(2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}\bigr)
&&(\because\ 2_{\mathbb{C}}^{-1}\ \text{is the inverse of}\ 2_{\mathbb{C}}\ \text{in}\ \blkref{complex_numbers_form_a_field}\ \text{(preamble of the claim)})\\
&= \Bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}\,2_{\mathbb{C}}\Bigr)2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= \bigl(\tfrac12\cdot 2\bigr)_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \tfrac12,\ b \to 2)\text{; }2_{\mathbb{C}} = (2_{\mathbb{R}})_{\mathbb{C}})\\
&= (1)_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&(\because\ \mathbb{R}\ \text{:}\ \tfrac12\cdot 2 = 1)\\
&= 1_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}})\\
&= 2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_V1_plus_square_root の i/2 := i·2_C^{-1}（cosh_sinh_coefficient_conversion_for_check と同じ読み）から、real_multiple_of_hermitian_is_hermitian などが使う (1/2)_C の形へ移るために足した（V_plus_is_positive_definite の (V_1^{(+)})^{1/2} の鎖が右辺から左辺へ引く）。complex_numbers_form_a_field を引くので、その後ろに置いた。Lean の具体版は Ising2D.real_inclusion_half_eq_inv_two。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_real_inclusion_preserves_inverse",
    kind: "claim",
    title: { tex: String.raw`\bigl(r^{-1}\bigr)_{\mathbb{C}} = \bigl(r_{\mathbb{C}}\bigr)^{-1}` },
    labels: ["real_inclusion_preserves_inverse"],
    lean: ["Ising2D.real_inclusion_inv", "Ising2D.real_inclusion_ne_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`r \in \mathbb{R}`),
        ", ",
        math(String.raw`r \neq 0`),
        ", and let ",
        math(String.raw`r^{-1} \in \mathbb{R}`),
        " be the reciprocal of ",
        math(String.raw`r`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`\mathbb{R}`),
        " is a field, ",
        ref("set_and_algebra_notation"),
        "). ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then ",
        math(String.raw`r_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        " (",
        ref("multiplicative_group_of_cc"),
        ") (so the inverse on the right-hand side is determined), and the equality",
      ]),
      displayMath(String.raw`\bigl(r^{-1}\bigr)_{\mathbb{C}} = \bigl(r_{\mathbb{C}}\bigr)^{-1}`),
      paragraph([
        "holds. The inverse on the right-hand side is the inverse of ",
        ref("multiplicative_group_of_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation (",
        math(String.raw`r_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        "). By ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb{C}} = (r, 0)`),
        ". Assuming ",
        math(String.raw`(r, 0) = (0, 0)`),
        ", since equality of elements of ",
        math(String.raw`\mathbb{R}^2`),
        " in ",
        ref("definition_of_cc"),
        " is componentwise, we get ",
        math(String.raw`r = 0`),
        ", contradicting ",
        math(String.raw`r \neq 0`),
        ". Therefore ",
        math(String.raw`r_{\mathbb{C}} \in \mathbb{C}^{\times} = \mathbb{C}\setminus\{(0,0)\}`),
        ", and the inverse of ",
        ref("multiplicative_group_of_cc"),
        ", ",
        math(String.raw`\bigl(r_{\mathbb{C}}\bigr)^{-1}`),
        ", is determined.",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(r^{-1}\bigr)_{\mathbb{C}}
&= \bigl(r^{-1}\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity from the right-hand side to the left-hand side})\\
&= \bigl(r^{-1}\bigr)_{\mathbb{C}}\Bigl(r_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (r_{\mathbb{C}} \in \mathbb{C}^{\times})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\bigl(r^{-1}\bigr)_{\mathbb{C}}\,r_{\mathbb{C}}\Bigr)\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= \bigl(r^{-1} r\bigr)_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to r^{-1},\ b \to r))\\
&= (1)_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \mathbb{R}\ \text{:}\ r^{-1} r = 1\ (r \neq 0))\\
&= 1_{\mathbb{C}}\,\bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}})\\
&= \bigl(r_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。frobenius_inner_product_axioms の Step 5 場合 2 が「ι_{ℝ→ℂ} が積と逆元を保つこと」を名前だけで根拠にしていたので、逆元の側を主張にした（積の側は real_inclusion_preserves_product）。real_inclusion_of_one_half_is_inverse_of_two と同じ鎖を一般の r ≠ 0 で書いた。Lean の具体版は Ising2D.real_inclusion_inv。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_zero_times_is_zero",
    kind: "claim",
    title: { text: "Multiplying a real number by 0 from the left gives 0" },
    labels: ["real_zero_times_is_zero"],
    lean: ["Ising2D.real_zero_times_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`x \in \mathbb{R}`),
        ". The sum, the product, and ",
        math(String.raw`0`),
        " are those of the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        ". Then the equality",
      ]),
      displayMath(String.raw`0\cdot x = 0`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "In the proof, ",
        math(String.raw`-z`),
        " (",
        math(String.raw`z \in \mathbb{R}`),
        ") is the additive inverse of ",
        ref("def_real_difference"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
0\cdot x
&= 0\cdot x + 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ y + 0 = y\ (y \to 0\cdot x)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= 0\cdot x + \bigl(0\cdot x + (-(0\cdot x))\bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to 0\cdot x)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (0\cdot x + 0\cdot x) + (-(0\cdot x))
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (0 + 0)\cdot x + (-(0\cdot x))
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (a + b)c = ac + bc\ (a, b \to 0,\ c \to x)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= 0\cdot x + (-(0\cdot x))
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ y + 0 = y\ (y \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to 0\cdot x)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。0 を掛けると 0 になることは体の公理に含まれないのに、condition_of_commutativity_of_sqrt_and_product の r_1 = 0・r_2 = 0 の鎖と complex_zero_times_is_zero の証明が「ℝ で 0·x = 0」「0 を因子にもつ積は 0」を名前だけで根拠にしていたので、体の公理から示す主張として足した。Lean の具体版は Ising2D.real_zero_times_is_zero（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealZeroTimesIsZero.lean）、必要十分版は Ising2D.NecSuf.zero_mul_of_rightDistrib（NecSuf/ZeroMulOfRightDistrib.lean）。数値検証: sagemath/check/real_zero_times_is_zero/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: 0·x = 0·x + 0（y + 0 = y の y → 0·x を右辺から左辺へ）と (0 + 0)·x を 0·x にする行（y → 0）。主張の変数 x と取り違えないよう、形の変数を y にした。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_times_zero_is_zero",
    kind: "claim",
    title: { text: "Multiplying a real number by 0 from the right gives 0" },
    labels: ["real_times_zero_is_zero"],
    lean: ["Ising2D.real_times_zero_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`x \in \mathbb{R}`),
        ". The sum, the product, and ",
        math(String.raw`0`),
        " are those of the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        ". Then the equality",
      ]),
      displayMath(String.raw`x\cdot 0 = 0`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "In the proof, ",
        math(String.raw`-z`),
        " (",
        math(String.raw`z \in \mathbb{R}`),
        ") is the additive inverse of ",
        ref("def_real_difference"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
x\cdot 0
&= x\cdot 0 + 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ y + 0 = y\ (y \to x\cdot 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= x\cdot 0 + \bigl(x\cdot 0 + (-(x\cdot 0))\bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to x\cdot 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (x\cdot 0 + x\cdot 0) + (-(x\cdot 0))
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= x\cdot (0 + 0) + (-(x\cdot 0))
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ a(b + c) = ab + ac\ (a \to x,\ b, c \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= x\cdot 0 + (-(x\cdot 0))
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ y + 0 = y\ (y \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to x\cdot 0)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。0 を右から掛けると 0 になることは体の公理に含まれないのに、complex_times_zero_is_zero・real_inclusion_preserves_product・sqrt_expansion_via_polar・relation_of_gamma_2_theta_tilde の証明が「ℝ で x·0 = 0（ℝ は体）」を名前だけで根拠にしていたので、real_zero_times_is_zero と同じ手順（分配則だけを左からの形に替える）で示す主張として足した。Lean の具体版は Ising2D.real_times_zero_is_zero（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealTimesZeroIsZero.lean）、必要十分版は Ising2D.NecSuf.mul_zero_of_leftDistrib（NecSuf/MulZeroOfLeftDistrib.lean）。数値検証: sagemath/check/real_times_zero_is_zero/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: x·0 = x·0 + 0（y + 0 = y の y → x·0 を右辺から左辺へ）と x·(0 + 0) を x·0 にする行（y → 0）。主張の変数 x と取り違えないよう、形の変数を y にした。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_negation_of_zero_is_zero",
    kind: "claim",
    title: { text: "The negation of the real number 0 is 0" },
    labels: ["real_negation_of_zero_is_zero"],
    lean: ["Ising2D.real_negation_of_zero_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`-0`),
        " be the additive inverse of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to 0`),
        "). The sum and ",
        math(String.raw`0`),
        " are those of the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        ". Then the equality",
      ]),
      displayMath(String.raw`-0 = 0`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
-0
&= -0 + 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to -0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= 0 + (-0)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to 0)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。−0 = 0 は体の公理に含まれないのに、本文の ℝ の計算が「ℝ で a − 0 = a（ℝ は体）」の形でこれを暗に使っていたので、real_minus_zero_is_self の準備として足した。Lean の具体版は Ising2D.real_negation_of_zero_is_zero（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealNegationOfZeroIsZero.lean）、必要十分版は Ising2D.NecSuf.neg_zero_of_addComm（NecSuf/NegZeroOfAddComm.lean）。数値検証: sagemath/check/real_negation_of_zero_is_zero/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: −0 = −0 + 0（x + 0 = x の x → −0 を右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_minus_zero_is_self",
    kind: "claim",
    title: { text: "Subtracting 0 from a real number does not change it" },
    labels: ["real_minus_zero_is_self"],
    lean: ["Ising2D.real_minus_zero_is_self"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ". The difference is that of ",
        ref("def_real_difference"),
        ", and the sum and ",
        math(String.raw`0`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`a - 0 = a`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
a - 0
&= a + (-0)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to a,\ z \to 0)\bigr)\\
&= a + 0
&&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\bigr)\\
&= a
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。a − 0 = a は体の公理に含まれないのに、cosine_zero・inverse_of_sqrt_cc・relation_of_gamma_2_theta_tilde などの証明が「ℝ で a − 0 = a（ℝ は体）」を名前だけで根拠にしていたので、示す主張として足した。Lean の具体版は Ising2D.real_minus_zero_is_self（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealMinusZeroIsSelf.lean）、必要十分版は Ising2D.NecSuf.sub_zero_of_negZero（NecSuf/SubZeroOfNegZero.lean）。数値検証: sagemath/check/real_minus_zero_is_self/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: a + 0 = a（x + 0 = x の x → a）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_minus_one_times_is_negation",
    kind: "claim",
    title: { text: "Multiplying a real number by −1 from the left reverses its sign" },
    labels: ["real_minus_one_times_is_negation"],
    lean: ["Ising2D.real_minus_one_times_is_negation"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ". ",
        math(String.raw`-1`),
        " and ",
        math(String.raw`-a`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to 1`),
        ", ",
        math(String.raw`z \to a`),
        "), and the sum, the product, ",
        math(String.raw`0`),
        ", and ",
        math(String.raw`1`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`(-1)\cdot a = -a`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-1)\cdot a
&= (-1)\cdot a + 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to (-1)\cdot a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= (-1)\cdot a + \bigl(a + (-a)\bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to a)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\cdot a + a\bigr) + (-a)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((-1)\cdot a + 1\cdot a\bigr) + (-a)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\cdot x = x\ (x \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1) + 1\bigr)\cdot a + (-a)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x + y)c = xc + yc\ (x \to -1,\ y \to 1,\ c \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(1 + (-1)\bigr)\cdot a + (-a)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0\cdot a + (-a)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to 1)\bigr)\\
&= 0 + (-a)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to a)\bigr)\\
&= (-a) + 0
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= -a
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to -a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。(−1)·a = −a は体の公理に含まれない（−a は加法の逆元として定めた）のに、complex_numbers_form_a_field の (−1_C)·(a,b) の鎖の最後の行が「1 は積の単位元」だけで ((−1)a, (−1)b) = (−a, −b) を済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_minus_one_times_is_negation（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealMinusOneTimesIsNegation.lean）、必要十分版は Ising2D.NecSuf.neg_one_mul_of_rightDistrib（NecSuf/NegOneMulOfRightDistrib.lean）。数値検証: sagemath/check/real_minus_one_times_is_negation/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: (−1)·a = (−1)·a + 0（x + 0 = x の x → (−1)·a を右辺から左辺へ）、a = 1·a（1·x = x の x → a を右辺から左辺へ）、(−a) + 0 = −a（x + 0 = x の x → −a）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_double_negation",
    kind: "claim",
    title: { text: "Reversing the sign of a real number twice gives it back" },
    labels: ["real_double_negation"],
    lean: ["Ising2D.real_double_negation"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ". ",
        math(String.raw`-a`),
        " and ",
        math(String.raw`-(-a)`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to a`),
        ", ",
        math(String.raw`z \to -a`),
        "), and the sum and ",
        math(String.raw`0`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`-(-a) = a`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
-(-a)
&= -(-a) + 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to -(-a))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= -(-a) + \bigl(a + (-a)\bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to a)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= -(-a) + \bigl((-a) + a\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl(-(-a) + (-a)\bigr) + a
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((-a) + (-(-a))\bigr) + a
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0 + a
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to -a)\bigr)\\
&= a + 0
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。−(−a) = a は体の公理に含まれない（−a は加法の逆元として定めた）のに、phi_cartesian_after_phi_polar_is_identity の x = 0, y < 0 の鎖が「負号を 2 度施すともとに戻る」だけで (−y)(−1) = y を済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_double_negation（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealDoubleNegation.lean）、必要十分版は Ising2D.NecSuf.neg_neg_of_addCommGroup（NecSuf/NegNegOfAddCommGroup.lean）。数値検証: sagemath/check/real_double_negation/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: −(−a) = −(−a) + 0（x + 0 = x の x → −(−a) を右辺から左辺へ）と a + 0 = a（x → a）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_negation_times_negation_is_product",
    kind: "claim",
    title: { text: "The product of sign-reversed real numbers equals the product of the original real numbers" },
    labels: ["real_negation_times_negation_is_product"],
    lean: ["Ising2D.real_negation_times_negation_is_product"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ". ",
        math(String.raw`-a`),
        " and ",
        math(String.raw`-b`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to a`),
        ", ",
        math(String.raw`z \to b`),
        "), and the product is that of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`(-a)\cdot(-b) = a\cdot b`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-a)\cdot(-b)
&= \bigl((-1)\cdot a\bigr)\cdot(-b)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to a)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\cdot a\bigr)\cdot\bigl((-1)\cdot b\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to b)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1)\cdot\Bigl(a\cdot\bigl((-1)\cdot b\bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\mathbb{R}\ \text{is a field, }\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-1)\cdot\Bigl(\bigl(a\cdot(-1)\bigr)\cdot b\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-1)\cdot\Bigl(\bigl((-1)\cdot a\bigr)\cdot b\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-1)\cdot\bigl((-1)\cdot(a\cdot b)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-1)\cdot\bigl(-(a\cdot b)\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to a\cdot b)\bigr)\\
&= -\bigl(-(a\cdot b)\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to -(a\cdot b))\bigr)\\
&= a\cdot b
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to a\cdot b)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。(−a)(−b) = ab は体の公理に含まれない（−a は加法の逆元として定めた）のに、abs_basic_properties の (1) の x = 0, y < 0 の鎖と (6) の x < 0 の鎖が「ℝ では (−y)^2 = y^2」「(−x)^2 = x^2」の名前だけで済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_negation_times_negation_is_product（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealNegationTimesNegationIsProduct.lean）、必要十分版は Ising2D.NecSuf.neg_mul_neg_of_rightDistrib（NecSuf/NegMulNegOfRightDistrib.lean）。数値検証: sagemath/check/real_negation_times_negation_is_product/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_plus_or_minus_one_times_itself_is_one",
    kind: "claim",
    title: { text: "The product of a real number equal to −1 or 1 with itself is 1" },
    labels: ["real_plus_or_minus_one_times_itself_is_one"],
    lean: ["Ising2D.real_plus_or_minus_one_times_itself_is_one"],
    statement: [
      paragraph(["Let ",
        math(String.raw`\sigma \in \{-1,1\} \subset \mathbb{R}`),
        ". ",
        math(String.raw`-1`),
        " is the additive inverse of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to 1`),
        "), and the product and ",
        math(String.raw`1`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`\sigma\cdot\sigma = 1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["When ",
        math(String.raw`\sigma = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
1\cdot 1
&= 1
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ p\cdot 1 = p\ (p \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "and when ",
        math(String.raw`\sigma = -1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(-1)\cdot(-1)
&= 1\cdot 1
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a \to 1,\ b \to 1)\bigr)\\
&= 1
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ p\cdot 1 = p\ (p \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`\sigma`),
        " is ",
        math(String.raw`-1`),
        " or ",
        math(String.raw`1`),
        ", in either case ",
        math(String.raw`\sigma\cdot\sigma = 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w47)。スピンの値の二乗が 1 の件）: 原文（Typst）に対応ブロックは無い。open_chain_endpoint_product_sum の Step 2 の M_col ≥ 3 の鎖の 9 行目が「s(m+1)s(m+1) = 1」をラベルで引かずに当てていたので、示す主張として足した。Lean の具体版は Ising2D.real_plus_or_minus_one_times_itself_is_one（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealPlusOrMinusOneTimesItselfIsOne.lean）、必要十分版は Ising2D.NecSuf.mul_self_eq_one_of_eq_one_or_eq_neg_one（NecSuf/MulSelfEqOneOfEqOneOrEqNegOne.lean）。数値検証: sagemath/check/real_plus_or_minus_one_times_itself_is_one/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_negation_times_is_negation_of_product",
    kind: "claim",
    title: { text: "Multiplying a sign-reversed real number by a real number from the right reverses the sign of the product" },
    labels: ["real_negation_times_is_negation_of_product"],
    lean: ["Ising2D.real_negation_times_is_negation_of_product"],
    statement: [
      paragraph(["Let ",
        math(String.raw`x, t \in \mathbb{R}`),
        ". ",
        math(String.raw`-x`),
        " and ",
        math(String.raw`-(x\cdot t)`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to x`),
        ", ",
        math(String.raw`z \to x\cdot t`),
        "), and the product is that of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`(-x)\cdot t = -(x\cdot t)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-x)\cdot t
&= \bigl((-1)\cdot x\bigr)\cdot t
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to x)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1)\cdot(x\cdot t)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (p\cdot q)\cdot r = p\cdot(q\cdot r)\ (p \to -1,\ q \to x,\ r \to t)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= -(x\cdot t)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to x\cdot t)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。(−x)t = −(xt) は体の公理に含まれない（−x は加法の逆元として定めた）のに、complex_multiplication_is_associative・product_of_sums_of_two_squares_identity の鎖、real_abs_of_product・complex_conjugate_of_product・conjugate_index_of_check_Z_Y・recover_Z_Y_from_check_Z_Y・trace_of_check_Vprime・eigenvalues_of_V_plus の行が「ℝ で (−x)t = −(xt)」（または右辺から左辺へ）を名前だけで済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_negation_times_is_negation_of_product（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealNegationTimesIsNegationOfProduct.lean）、必要十分版は Ising2D.NecSuf.neg_mul_of_rightDistrib（NecSuf/NegMulOfRightDistrib.lean）。数値検証: sagemath/check/real_negation_times_is_negation_of_product/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_times_negation_is_negation_of_product",
    kind: "claim",
    title: { text: "Multiplying a real number by a sign-reversed real number from the right reverses the sign of the product" },
    labels: ["real_times_negation_is_negation_of_product"],
    lean: ["Ising2D.real_times_negation_is_negation_of_product"],
    statement: [
      paragraph(["Let ",
        math(String.raw`x, t \in \mathbb{R}`),
        ". ",
        math(String.raw`-t`),
        " and ",
        math(String.raw`-(x\cdot t)`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to t`),
        ", ",
        math(String.raw`z \to x\cdot t`),
        "), and the product is that of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`x\cdot(-t) = -(x\cdot t)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
x\cdot(-t)
&= (-t)\cdot x
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ p\cdot q = q\cdot p\ (p \to x,\ q \to -t)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= -(t\cdot x)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ \text{:}\ (-x)\cdot t = -(x\cdot t)\ \text{with the letters replaced by}\ p, q\ \text{, that is,}\ (-p)\cdot q = -(p\cdot q)\ (p \to t,\ q \to x)\bigr)\\
&= -(x\cdot t)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ p\cdot q = q\cdot p\ (p \to t,\ q \to x)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。x(−t) = −(xt) は体の公理に含まれない（−t は加法の逆元として定めた）のに、complex_multiplication_is_associative・product_of_sums_of_two_squares_identity の鎖、real_abs_of_product・complex_conjugate_of_product・conjugate_index_of_check_Z_Y・anticommutator_of_check_Z_Y・periodicity_of_check_fermi・trace_of_check_Vprime・trace_of_epsilon_V_plus_via_check_eigenvalues の行が「ℝ で x(−t) = −(xt)」（または右辺から左辺へ）を名前だけで済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_times_negation_is_negation_of_product（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealTimesNegationIsNegationOfProduct.lean）、必要十分版は Ising2D.NecSuf.mul_neg_of_comm_rightDistrib（NecSuf/MulNegOfCommRightDistrib.lean）。数値検証: sagemath/check/real_times_negation_is_negation_of_product/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_negation_of_sum_is_sum_of_negations",
    kind: "claim",
    title: { text: "Reversing the sign of a sum of real numbers gives the sum of the sign-reversed real numbers" },
    labels: ["real_negation_of_sum_is_sum_of_negations"],
    lean: ["Ising2D.real_negation_of_sum_is_sum_of_negations"],
    statement: [
      paragraph(["Let ",
        math(String.raw`x, y \in \mathbb{R}`),
        ". ",
        math(String.raw`-(x+y)`),
        ", ",
        math(String.raw`-x`),
        ", and ",
        math(String.raw`-y`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to x+y`),
        ", ",
        math(String.raw`z \to x`),
        ", ",
        math(String.raw`z \to y`),
        "), the sum, the product, and ",
        math(String.raw`1`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`-1`),
        " used in the proof is the additive inverse of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to 1`),
        "). Then the equality",
      ]),
      displayMath(String.raw`-(x+y) = (-x)+(-y)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
-(x+y)
&= (-1)\cdot(x+y)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to x+y)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1)\cdot x+(-1)\cdot y
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ p(q+r) = pq+pr\ (p \to -1,\ q \to x,\ r \to y)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-x)+(-y)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to x\ \text{and}\ a \to y)\ \text{ applied at 2 places}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。−(x+y) = (−x)+(−y) は体の公理に含まれない（−z は加法の逆元として定めた）のに、complex_conjugate_of_sum・complex_conjugate_of_product・finite_sum_of_negated_real_numbers・real_abs_triangle_inequality・complex_multiplication_is_associative の 2 行・cosh_addition_formula・sinh_addition_formula・anticommutator_of_check_Z_Y・periodicity_of_check_fermi の行が「ℝ で −(x+y) = (−x)+(−y)」（または右辺から左辺へ）を名前だけで済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_negation_of_sum_is_sum_of_negations（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealNegationOfSumIsSumOfNegations.lean）、必要十分版は Ising2D.NecSuf.neg_add_of_distrib（NecSuf/NegAddOfDistrib.lean）。数値検証: sagemath/check/real_negation_of_sum_is_sum_of_negations/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_zero_divided_is_zero",
    kind: "claim",
    title: { text: "Dividing 0 by a nonzero real number gives 0" },
    labels: ["real_zero_divided_is_zero"],
    lean: ["Ising2D.real_zero_divided_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`x \in \mathbb{R}`),
        ", ",
        math(String.raw`x \neq 0`),
        ". The quotient is that of ",
        ref("def_real_quotient"),
        ", and the product, ",
        math(String.raw`0`),
        ", and ",
        math(String.raw`x^{-1} \in \mathbb{R}`),
        " (the multiplicative inverse of ",
        math(String.raw`x`),
        ") are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`\frac{0}{x} = 0`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\frac{0}{x}
&= 0\cdot x^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to 0,\ z \to x)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to x^{-1})\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。0/x = 0 は体の公理に含まれないのに、arctan_zero・zero_in_closed_interval_from_minus_half_pi_to_half_pi・inverse_of_sqrt_cc・relation_of_gamma_2_theta_tilde の証明が「ℝ で 0/x = 0（x ≠ 0）（ℝ は体）」を名前だけで根拠にしていたので、示す主張として足した。x ≠ 0 は def_real_quotient が商を定めるために要る。Lean の具体版は Ising2D.real_zero_divided_is_zero（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealZeroDividedIsZero.lean）、必要十分版は Ising2D.NecSuf.zero_div_of_zeroMul（NecSuf/ZeroDivOfZeroMul.lean）。数値検証: sagemath/check/real_zero_divided_is_zero/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_product_of_nonzero_is_nonzero",
    kind: "claim",
    title: { text: "The product of nonzero real numbers is nonzero" },
    labels: ["real_product_of_nonzero_is_nonzero"],
    lean: ["Ising2D.real_product_of_nonzero_is_nonzero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ", ",
        math(String.raw`a \neq 0`),
        ", ",
        math(String.raw`b \neq 0`),
        ". The product and ",
        math(String.raw`0`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then",
      ]),
      displayMath(String.raw`a\cdot b \neq 0`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["Assume ",
        math(String.raw`a\cdot b = 0`),
        " and derive a contradiction. ",
        math(String.raw`a^{-1} \in \mathbb{R}`),
        " is the multiplicative inverse of ",
        math(String.raw`a`),
        " (since ",
        math(String.raw`a \neq 0`),
        ", it exists in ",
        ref("set_and_algebra_notation"),
        ", the field ",
        math(String.raw`\mathbb{R}`),
        ", and satisfies ",
        math(String.raw`a^{-1}\cdot a = 1`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
b
&= 1\cdot b
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\cdot x = x\ (x \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= (a^{-1}\cdot a)\cdot b
&&\bigl(\because\ a\ \text{: multiplicative inverse}\ a^{-1}\cdot a = 1\ (a \neq 0)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= a^{-1}\cdot(a\cdot b)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a^{-1}\cdot 0
&&\bigl(\because\ \text{assumption}\ a\cdot b = 0\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to a^{-1})\bigr)
\end{aligned}`),
      paragraph([
        "This contradicts ",
        math(String.raw`b \neq 0`),
        ". Therefore ",
        math(String.raw`a\cdot b \neq 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。0 でない実数どうしの積が 0 でないことは体の公理に含まれないのに、range_of_args_of_square_of_complex_numbers の r ≠ 0 の場合が「実数の積は、因子がどちらも 0 でなければ 0 でない」の地の文だけで r·r ≠ 0 を済ませていたので、示す主張として足した。Lean の具体版は Ising2D.real_product_of_nonzero_is_nonzero（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealProductOfNonzeroIsNonzero.lean）、必要十分版は Ising2D.NecSuf.mul_ne_zero_of_leftInverse（NecSuf/MulNeZeroOfLeftInverse.lean）。数値検証: sagemath/check/real_product_of_nonzero_is_nonzero/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: b = 1·b（1·x = x の x → b を右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_product_of_inverses_is_inverse_of_product",
    kind: "claim",
    title: { text: "The product of the inverses of nonzero real numbers is the inverse of the product" },
    labels: ["real_product_of_inverses_is_inverse_of_product"],
    lean: ["Ising2D.real_product_of_inverses_is_inverse_of_product"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ", ",
        math(String.raw`a \neq 0`),
        ", ",
        math(String.raw`b \neq 0`),
        ". The product, ",
        math(String.raw`0`),
        ", and ",
        math(String.raw`1`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ", and by ",
        ref("real_product_of_nonzero_is_nonzero"),
        ", ",
        math(String.raw`a\cdot b \neq 0`),
        ". ",
        math(String.raw`a^{-1}`),
        ", ",
        math(String.raw`b^{-1}`),
        ", and ",
        math(String.raw`(a\cdot b)^{-1}`),
        " are the multiplicative inverses of ",
        ref("def_real_quotient"),
        " (the elements satisfying ",
        math(String.raw`z\,z^{-1} = 1_{\mathbb{R}}`),
        "; ",
        math(String.raw`z \to a,\ b,\ a\cdot b`),
        "). Then the equality",
      ]),
      displayMath(String.raw`a^{-1}\cdot b^{-1} = (a\cdot b)^{-1}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["As a preparation,"]),
      displayMath(String.raw`\begin{aligned}
(a\cdot b)\cdot\left(a^{-1}\cdot b^{-1}\right)
&= a\cdot\left(b\cdot\left(a^{-1}\cdot b^{-1}\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a\cdot\left(\left(b\cdot a^{-1}\right)\cdot b^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= a\cdot\left(\left(a^{-1}\cdot b\right)\cdot b^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a\cdot\left(a^{-1}\cdot\left(b\cdot b^{-1}\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a\cdot\left(a^{-1}\cdot 1\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{: multiplicative inverse}\ z\,z^{-1} = 1_{\mathbb{R}}\ (z \to b \neq 0)\bigr)\\
&= a\cdot a^{-1}
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to a^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 1
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{: multiplicative inverse}\ z\,z^{-1} = 1_{\mathbb{R}}\ (z \to a \neq 0)\bigr)
\end{aligned}`),
      paragraph(["holds. Using this,"]),
      displayMath(String.raw`\begin{aligned}
a^{-1}\cdot b^{-1}
&= 1\cdot\left(a^{-1}\cdot b^{-1}\right)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\cdot x = x\ (x \to a^{-1}\cdot b^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \left((a\cdot b)\cdot(a\cdot b)^{-1}\right)\cdot\left(a^{-1}\cdot b^{-1}\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{: multiplicative inverse}\ z\,z^{-1} = 1_{\mathbb{R}}\ (z \to a\cdot b \neq 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left((a\cdot b)^{-1}\cdot(a\cdot b)\right)\cdot\left(a^{-1}\cdot b^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (a\cdot b)^{-1}\cdot\left((a\cdot b)\cdot\left(a^{-1}\cdot b^{-1}\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (a\cdot b)^{-1}\cdot 1
&&\bigl(\because\ \text{the preparation:}\ (a\cdot b)\cdot\left(a^{-1}\cdot b^{-1}\right) = 1\bigr)\\
&= (a\cdot b)^{-1}
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to (a\cdot b)^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup のノルムの鎖が「ℝ で (1/p)(1/q) = 1/(pq)」を名前だけで根拠にしていた。逆元の積が積の逆元であることは体の公理に含まれないので、その行を def_real_quotient と乗法の単位元とこの主張の 5 行に割るために足した。逆元の一意性は使わず、(a·b)^{-1} に 1 を掛ける形の鎖で示す。Lean の具体版は Ising2D.real_product_of_inverses_is_inverse_of_product（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealProductOfInversesIsInverseOfProduct.lean）、必要十分版は Ising2D.NecSuf.mul_of_rightInverses_eq_rightInverse_of_mul（NecSuf/MulOfRightInversesEqRightInverseOfMul.lean）。数値検証: sagemath/check/real_product_of_inverses_is_inverse_of_product/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: a^{-1}·1 = a^{-1}（x·1 = x の x → a^{-1}）、a^{-1}·b^{-1} = 1·(a^{-1}·b^{-1})（1·x = x を右辺から左辺へ）、(a·b)^{-1}·1 = (a·b)^{-1}（x·1 = x）の 3 行は形が参照の後ろにあったので並びを直した。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_zero_less_than_one",
    kind: "claim",
    title: { text: "The real number 0 is less than 1" },
    labels: ["real_zero_less_than_one"],
    lean: ["Ising2D.real_zero_less_than_one"],
    statement: [
      paragraph([
        math(String.raw`0`),
        ", ",
        math(String.raw`1`),
        ", and the order ",
        math(String.raw`<`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        "). Then",
      ]),
      displayMath(String.raw`0 < 1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Preparation. By the axioms of the field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`0 \neq 1`),
        ". ",
        math(String.raw`-1 \in \mathbb{R}`),
        " is the additive inverse of ",
        math(String.raw`1`),
        " in ",
        ref("def_real_difference"),
        ". The order of ",
        math(String.raw`\mathbb{R}`),
        " is a total order (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), so ",
        math(String.raw`0 \leq 1`),
        " or ",
        math(String.raw`1 \leq 0`),
        "; together with ",
        math(String.raw`0 \neq 1`),
        ", this gives ",
        math(String.raw`0 < 1`),
        " or ",
        math(String.raw`1 < 0`),
        ". The case ",
        math(String.raw`0 < 1`),
        " is the claim itself. We show that ",
        math(String.raw`0 < 1`),
        " also in the case ",
        math(String.raw`1 < 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&= 1 + (-1)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to 1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&< 0 + (-1)
&&\bigl(\because\ \text{the assumption of the case}\ 1 < 0\ \text{and }\mathbb{R}\ \text{: compatibility of order and addition}\ x < y \Rightarrow x + c < y + c\ \text{(}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{) with}\ x \to 1,\ y \to 0,\ c \to -1\bigr)\\
&= -1
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to -1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0
&< (-1)\cdot(-1)
&&\bigl(\because\ \text{applying}\ 0 < -1\ \text{of the chain above to the 2 factors; in }\mathbb{R}\ \text{the product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 1\cdot 1
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a \to 1,\ b \to 1)\bigr)\\
&= 1
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "Therefore, in either case, ",
        math(String.raw`0 < 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。本文は ℝ の 0 < 1・0 < 2・2 ≠ 0 を名前だけで根拠にしており（zero_in_closed_interval_from_minus_half_pi_to_half_pi・inverse_of_sqrt_cc・relation_of_gamma_2_theta_tilde ほか）、0 < 1 は順序体の公理に含まれないので、ℝ の 2 を定めて 0 < 2 を示す前段として示す主張にした。Lean の具体版は Ising2D.real_zero_less_than_one（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealZeroLessThanOne.lean）、必要十分版は Ising2D.NecSuf.zero_lt_one_of_orderedAxioms（NecSuf/ZeroLtOneOfOrderedAxioms.lean）。数値検証: sagemath/check/real_zero_less_than_one/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: 0 + (−1) = −1（0 + x = x の x → −1）と 1·1 = 1（x·1 = x の x → 1）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_zero_less_than_two",
    kind: "claim",
    title: { text: "The real number 0 is less than 2" },
    labels: ["real_zero_less_than_two"],
    lean: ["Ising2D.real_zero_less_than_two"],
    statement: [
      paragraph([
        math(String.raw`0`),
        " and the order ",
        math(String.raw`<`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        "), and ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        ". Then",
      ]),
      displayMath(String.raw`0 < 2`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Preparation. We show ",
        math(String.raw`1 < 2`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
1
&= 0 + 1
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&< 1 + 1
&&\bigl(\because\ \blkref{real_zero_less_than_one}\ \text{:}\ 0 < 1\ \text{and }\mathbb{R}\ \text{: compatibility of order and addition}\ x < y \Rightarrow x + c < y + c\ \text{(}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{) with}\ x \to 0,\ y \to 1,\ c \to 1\bigr)\\
&= 2
&&\bigl(\because\ \blkref{def_real_two}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["Main computation."]),
      displayMath(String.raw`\begin{aligned}
0 < 1\ \land\ 1 < 2
&\Longrightarrow 0 < 2
&&\bigl(\because\ \text{the}\ 0 < 1\ \text{on the left is}\ \blkref{real_zero_less_than_one}\text{, and }1 < 2\ \text{is the chain of the preparation; }\mathbb{R}\ \text{: transitivity of the order (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。本文は ℝ の 0 < 2 を名前だけで根拠にしており（zero_in_closed_interval_from_minus_half_pi_to_half_pi の準備の 0 < 2^{-1} など）、2 を def_real_two で定めたので、その 2 について 0 < 2 を real_zero_less_than_one から示す主張にした。Lean の具体版は Ising2D.real_zero_less_than_two（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealZeroLessThanTwo.lean）、必要十分版は Ising2D.NecSuf.zero_lt_two_of_orderedAxioms（NecSuf/ZeroLtTwoOfOrderedAxioms.lean）。数値検証: sagemath/check/real_zero_less_than_two/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: 1 = 0 + 1（0 + x = x の x → 1 を右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_two_is_nonzero",
    kind: "claim",
    title: { text: "The real number 2 is nonzero" },
    labels: ["real_two_is_nonzero"],
    lean: ["Ising2D.real_two_is_nonzero"],
    statement: [
      paragraph([
        math(String.raw`0`),
        " and the order ",
        math(String.raw`<`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        "), and ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        ". Then",
      ]),
      displayMath(String.raw`2 \neq 0`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
0 < 2
&\Longrightarrow 0 \neq 2
&&\bigl(\because\ \text{the}\ 0 < 2\ \text{on the left is}\ \blkref{real_zero_less_than_two}\text{; in }\mathbb{R}\ \text{,}\ x < y\ \text{means}\ x \leq y\ \text{and}\ x \neq y\ \text{, so its second half}\ (x \to 0,\ y \to 2)\bigr)\\
&\Longrightarrow 2 \neq 0
&&\bigl(\because\ \text{symmetry of equality}\ x = y \Rightarrow y = x\ (x \to 2,\ y \to 0)\ \text{, in contrapositive form}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。本文は ℝ の 2 ≠ 0 を名前だけで根拠にしており（inverse_of_sqrt_cc の 0/2 = 0 の行、relation_of_gamma_2_theta_tilde ほか）、2 を def_real_two で定めたので、その 2 について 2 ≠ 0 を real_zero_less_than_two から示す主張にした。Lean の具体版は Ising2D.real_two_is_nonzero（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealTwoIsNonzero.lean）、必要十分版は Ising2D.NecSuf.ne_zero_of_zero_lt（NecSuf/NeZeroOfZeroLt.lean）。数値検証: sagemath/check/real_two_is_nonzero/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_one_minus_half_is_half",
    kind: "claim",
    title: { text: "In the real numbers, subtracting 1/2 from 1 gives 1/2" },
    labels: ["real_one_minus_half_is_half"],
    lean: ["Ising2D.real_one_minus_half_is_half"],
    statement: [
      paragraph([
        "The sum, the product, ",
        math(String.raw`0`),
        ", ",
        math(String.raw`1`),
        ", the additive inverse ",
        math(String.raw`-x`),
        ", and the multiplicative inverse ",
        math(String.raw`x^{-1}`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        "; the difference is that of ",
        ref("def_real_difference"),
        "; ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        "; and ",
        math(String.raw`\tfrac12 \in \mathbb{R}`),
        " is the quotient of ",
        ref("def_real_quotient"),
        " (",
        math(String.raw`y \to 1,\ z \to 2`),
        "; ",
        math(String.raw`2 \neq 0`),
        " is ",
        ref("real_two_is_nonzero"),
        "). Then the equality",
      ]),
      displayMath(String.raw`1 - \tfrac12 = \tfrac12`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
1 - \tfrac12
&= 1 + \left(-\left(\tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1,\ z \to \tfrac12)\bigr)\\
&= 2\cdot 2^{-1} + \left(-\left(\tfrac12\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative inverse}\ x\cdot x^{-1} = 1\ (x \to 2\text{; }2 \neq 0\ \text{is}\ \blkref{real_two_is_nonzero})\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= (1 + 1)\cdot 2^{-1} + \left(-\left(\tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_real_two}\ \text{applied only to the}\ 2\ \text{in the left factor}\bigr)\\
&= \left(1\cdot 2^{-1} + 1\cdot 2^{-1}\right) + \left(-\left(\tfrac12\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x + y)t = xt + yt\ (x, y \to 1,\ t \to 2^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \left(\tfrac12 + \tfrac12\right) + \left(-\left(\tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to 1,\ z \to 2)\ \text{from the right-hand side to the left-hand side, at 2 places}\bigr)\\
&= \tfrac12 + \left(\tfrac12 + \left(-\left(\tfrac12\right)\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\ (x + y) + t = x + (y + t)\ (x, y, t \to \tfrac12)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \tfrac12 + 0
&&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ x + (-x) = 0\ (x \to \tfrac12)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \tfrac12
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to \tfrac12)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_of_epsilon_V_plus_via_check_eigenvalues の Step 4 の 2 本目の和の鎖が「ℝ で 1 − 1/2 = 1/2」を名前だけで根拠にしていたので、示す主張として足した（eigenvalues_of_V_plus の同じ行は別の回で扱う）。Lean の具体版は Ising2D.real_one_minus_half_is_half（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealOneMinusHalfIsHalf.lean）、必要十分版は Ising2D.NecSuf.one_sub_half_eq_half'（NecSuf/OneSubHalfEqHalf.lean）。数値検証: sagemath/check/real_one_minus_half_is_half/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_times_half_is_quotient_by_two",
    kind: "claim",
    title: { text: "Multiplying a real number by 1/2 gives the quotient by 2" },
    labels: ["real_times_half_is_quotient_by_two"],
    lean: ["Ising2D.real_times_half_is_quotient_by_two"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ". The product, ",
        math(String.raw`1`),
        ", and the multiplicative inverse ",
        math(String.raw`x^{-1}`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        "; ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        "; and ",
        math(String.raw`\tfrac12 \in \mathbb{R}`),
        " and ",
        math(String.raw`\tfrac{a}{2} \in \mathbb{R}`),
        " are the quotients of ",
        ref("def_real_quotient"),
        " (",
        math(String.raw`y \to 1,\ z \to 2`),
        " and ",
        math(String.raw`y \to a,\ z \to 2`),
        "; ",
        math(String.raw`2 \neq 0`),
        " is ",
        ref("real_two_is_nonzero"),
        "). Then the equality",
      ]),
      displayMath(String.raw`a\cdot\tfrac12 = \tfrac{a}{2}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
a\cdot\tfrac12
&= a\cdot\left(1\cdot 2^{-1}\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to 1,\ z \to 2)\bigr)\\
&= a\cdot 2^{-1}
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ 1\cdot x = x\ (x \to 2^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \tfrac{a}{2}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to a,\ z \to 2)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_of_epsilon_V_plus_via_check_eigenvalues の Step 4 の 2 本目の和の鎖が「ℝ で a·1/2 = a/2」を名前だけで根拠にしていたので、示す主張として足した（eigenvalues_of_V_plus の同じ形の行は別の回で扱う）。Lean の具体版は Ising2D.real_times_half_is_quotient_by_two（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealTimesHalfIsQuotientByTwo.lean）、必要十分版は Ising2D.NecSuf.mul_one_div_eq_div'（NecSuf/MulOneDivEqDiv.lean）。数値検証: sagemath/check/real_times_half_is_quotient_by_two/。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: 上の「eigenvalues_of_V_plus の同じ形の行」は、trace_of_check_Vprime の Step 2・Step 3 の鎖の 2 か所（a → γ(θ̃_μ)、a → −γ(θ̃_μ)）だった。この主張の参照に替えた。主張は変えていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_twice_quotient_by_two_is_original",
    kind: "claim",
    title: { text: "Dividing a real number by 2 and then multiplying by 2 gives back the original real number" },
    labels: ["real_twice_quotient_by_two_is_original"],
    lean: ["Ising2D.real_twice_quotient_by_two_is_original"],
    statement: [
      paragraph(["Let ",
        math(String.raw`b \in \mathbb{R}`),
        ". The product, ",
        math(String.raw`1`),
        ", and the multiplicative inverse ",
        math(String.raw`x^{-1}`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        "; ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        "; and ",
        math(String.raw`\tfrac{b}{2} \in \mathbb{R}`),
        " is the quotient of ",
        ref("def_real_quotient"),
        " (",
        math(String.raw`y \to b,\ z \to 2`),
        "; ",
        math(String.raw`2 \neq 0`),
        " is ",
        ref("real_two_is_nonzero"),
        "). Then the equality",
      ]),
      displayMath(String.raw`2\cdot\tfrac{b}{2} = b`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
2\cdot\tfrac{b}{2}
&= 2\cdot\left(b\cdot 2^{-1}\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to b,\ z \to 2)\bigr)\\
&= 2\cdot\left(2^{-1}\cdot b\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ xy = yx\ (x \to b,\ y \to 2^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \left(2\cdot 2^{-1}\right)\cdot b
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (xy)t = x(yt)\ (x \to 2,\ y \to 2^{-1},\ t \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= 1\cdot b
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative inverse}\ x\cdot x^{-1} = 1\ (x \to 2\text{; }2 \neq 0\ \text{is}\ \blkref{real_two_is_nonzero})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= b
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ 1\cdot x = x\ (x \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_of_epsilon_V_plus_via_check_eigenvalues の Step 4 の 2 本目の和の鎖が「ℝ で 2 ≠ 0 なので b = 2·(b/2)」を名前だけで根拠にしていたので、示す主張として足した（ℂ の twice_times_inverse_of_two_is_original_in_cc に当たる ℝ の主張）。Lean の具体版は Ising2D.real_twice_quotient_by_two_is_original（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealTwiceQuotientByTwoIsOriginal.lean）、必要十分版は Ising2D.NecSuf.mul_div_cancel_of_right_inverse'（NecSuf/MulDivCancelOfRightInverse.lean）。数値検証: sagemath/check/real_twice_quotient_by_two_is_original/。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: trace_of_check_Vprime の Step 2・Step 3 の鎖の「ℝ で 2 ≠ 0 なので b = 2·(b/2)」の各 1 か所も、この主張を右辺から左辺へ当てる参照に替えた（Lean は Ising2D.CheckFermiSetup.prod_step2_cosh の段）。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_sum_of_two_equal_terms_is_twice",
    kind: "claim",
    title: { text: "Adding a real number to itself gives twice that number" },
    labels: ["real_sum_of_two_equal_terms_is_twice"],
    lean: ["Ising2D.real_sum_of_two_equal_terms_is_twice"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ". The sum, the product, and ",
        math(String.raw`1`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        ". Then the equality",
      ]),
      displayMath(String.raw`a + a = 2\cdot a`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
a + a
&= 1\cdot a + 1\cdot a
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ 1\cdot x = x\ (x \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{) applied at 2 places simultaneously from the right-hand side to the left-hand side}\bigr)\\
&= (1 + 1)\cdot a
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x+y)t = xt+yt\ (x \to 1,\ y \to 1,\ t \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= 2\cdot a
&&\bigl(\because\ \blkref{def_real_two}\ \text{:}\ 2 := 1 + 1\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w25)。開鎖のスピン和の c + c = 2c の件）: 原文（Typst）に対応ブロックは無い。open_chain_partition_sum・open_chain_endpoint_product_sum の最後の鎖が「u に依らない実数 c の二元集合 {-1,1} 上の和は c + c = 2c」を名前だけで根拠にしていたので、後半の c + c = 2c を示す主張として足した。Lean の具体版は Ising2D.real_sum_of_two_equal_terms_is_twice（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealSumOfTwoEqualTermsIsTwice.lean）、必要十分版は Ising2D.NecSuf.add_self_eq_two_mul'（NecSuf/AddSelfEqTwoMul.lean）。数値検証: sagemath/check/real_sum_of_two_equal_terms_is_twice/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_inverse_of_positive_is_positive",
    kind: "claim",
    title: { text: "The multiplicative inverse of a positive real number is positive" },
    labels: ["real_inverse_of_positive_is_positive"],
    lean: ["Ising2D.real_inverse_of_positive_is_positive"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ", ",
        math(String.raw`0 < a`),
        ". The sum, the product, ",
        math(String.raw`0`),
        ", ",
        math(String.raw`1`),
        ", and the order ",
        math(String.raw`<`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        "). From ",
        math(String.raw`0 < a`),
        " follows ",
        math(String.raw`a \neq 0`),
        " (shown in the preparation of the proof), and ",
        math(String.raw`a^{-1} \in \mathbb{R}`),
        " is ",
        math(String.raw`z^{-1}`),
        " of ",
        ref("def_real_quotient"),
        " (",
        math(String.raw`z \to a`),
        "), that is, the multiplicative inverse of ",
        math(String.raw`a`),
        " (",
        math(String.raw`a\cdot a^{-1} = 1`),
        "). Then",
      ]),
      displayMath(String.raw`0 < a^{-1}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Preparation. We show ",
        math(String.raw`a \neq 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
0 < a
&\Longrightarrow 0 \neq a
&&\bigl(\because\ \mathbb{R}\ \text{:}\ x < y\ \text{means}\ x \leq y\ \text{and}\ x \neq y\ \text{, so its second half}\ (x \to 0,\ y \to a)\bigr)\\
&\Longrightarrow a \neq 0
&&\bigl(\because\ \text{symmetry of equality}\ x = y \Rightarrow y = x\ (x \to a,\ y \to 0)\ \text{, in contrapositive form}\bigr)
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`a^{-1}`),
        " exists. ",
        math(String.raw`-a^{-1}`),
        " and ",
        math(String.raw`-1`),
        " are the additive inverses of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to a^{-1}`),
        ", ",
        math(String.raw`z \to 1`),
        "). Next we show ",
        math(String.raw`a^{-1} \neq 0`),
        ". Assuming ",
        math(String.raw`a^{-1} = 0`),
        ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
1
&= a\cdot a^{-1}
&&\bigl(\because\ a\ \text{: multiplicative inverse}\ a\cdot a^{-1} = 1\ (a \neq 0)\ \text{(}\mathbb{R}\ \text{is a field, }\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= a\cdot 0
&&\bigl(\because\ \text{assumption}\ a^{-1} = 0\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to a)\bigr)
\end{aligned}`),
      paragraph([
        "which contradicts the axiom ",
        math(String.raw`0 \neq 1`),
        " of the field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "). Therefore ",
        math(String.raw`a^{-1} \neq 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
a^{-1} \neq 0
&\Longrightarrow 0 \neq a^{-1}
&&\bigl(\because\ \text{symmetry of equality}\ x = y \Rightarrow y = x\ (x \to 0,\ y \to a^{-1})\ \text{, in contrapositive form}\bigr)
\end{aligned}`),
      paragraph([
        "holds. The order of ",
        math(String.raw`\mathbb{R}`),
        " is a total order (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), so ",
        math(String.raw`0 \leq a^{-1}`),
        " or ",
        math(String.raw`a^{-1} \leq 0`),
        "; combining the former with ",
        math(String.raw`0 \neq a^{-1}`),
        " and the latter with ",
        math(String.raw`a^{-1} \neq 0`),
        " (the meaning of ",
        math(String.raw`x < y`),
        "), we get ",
        math(String.raw`0 < a^{-1}`),
        " or ",
        math(String.raw`a^{-1} < 0`),
        ". The case ",
        math(String.raw`0 < a^{-1}`),
        " is the claim itself. We show that the case ",
        math(String.raw`a^{-1} < 0`),
        " does not occur. In this case the following 3 chains hold.",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&= a^{-1} + (-a^{-1})
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to a^{-1})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&< 0 + (-a^{-1})
&&\bigl(\because\ \text{the assumption of the case}\ a^{-1} < 0\ \text{and }\mathbb{R}\ \text{: compatibility of order and addition}\ x < y \Rightarrow x + c < y + c\ \text{(}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{) with}\ x \to a^{-1},\ y \to 0,\ c \to -a^{-1}\bigr)\\
&= -a^{-1}
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to -a^{-1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0
&< a\cdot(-a^{-1})
&&\bigl(\because\ \text{the assumption of the claim}\ 0 < a\ \text{, the}\ 0 < -a^{-1}\ \text{of the chain above, and }\mathbb{R}\ \text{: the product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a\cdot\bigl((-1)\cdot a^{-1}\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to a^{-1})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(a\cdot(-1)\bigr)\cdot a^{-1}
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((-1)\cdot a\bigr)\cdot a^{-1}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-1)\cdot\bigl(a\cdot a^{-1}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (-1)\cdot 1
&&\bigl(\because\ a\ \text{: multiplicative inverse}\ a\cdot a^{-1} = 1\ (a \neq 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= -1
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to 1)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
1
&= 0 + 1
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&< (-1) + 1
&&\bigl(\because\ \text{the}\ 0 < -1\ \text{of the chain above and }\mathbb{R}\ \text{: compatibility of order and addition}\ x < y \Rightarrow x + c < y + c\ \text{(}\blkref{set_and_algebra_notation}\text{) with}\ x \to 0,\ y \to -1,\ c \to 1\bigr)\\
&= 1 + (-1)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to 1)\bigr)
\end{aligned}`),
      paragraph(["From ", math(String.raw`1 < 0`), " of the last chain we derive a contradiction."]),
      displayMath(String.raw`\begin{aligned}
0 < 1\ \land\ 1 < 0
&\Longrightarrow 0 < 0
&&\bigl(\because\ \text{the}\ 0 < 1\ \text{on the left is}\ \blkref{real_zero_less_than_one}\text{, and }1 < 0\ \text{is the last chain; }\mathbb{R}\ \text{: transitivity of the order (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&\Longrightarrow 0 \neq 0
&&\bigl(\because\ \mathbb{R}\ \text{:}\ x < y\ \text{means}\ x \leq y\ \text{and}\ x \neq y\ \text{, so its second half}\ (x \to 0,\ y \to 0)\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`0 \neq 0`),
        " contradicts the reflexivity of equality ",
        math(String.raw`0 = 0`),
        ", so the case ",
        math(String.raw`a^{-1} < 0`),
        " does not occur. Therefore ",
        math(String.raw`0 < a^{-1}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。正の数の乗法の逆元が正であることは順序体の公理に含まれないのに、zero_in_closed_interval_from_minus_half_pi_to_half_pi の準備の 0 < 2^{-1} ほかが「ℝ で正の数の逆数は正（ℝ は順序体）」を名前だけで根拠にしていたので、示す主張として足した。Lean の具体版は Ising2D.real_inverse_of_positive_is_positive（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealInverseOfPositiveIsPositive.lean）、必要十分版は Ising2D.NecSuf.inv_pos_of_orderedAxioms（NecSuf/InvPosOfOrderedAxioms.lean）。数値検証: sagemath/check/real_inverse_of_positive_is_positive/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: 0 + (−a^{-1}) = −a^{-1}（0 + x = x の x → −a^{-1}）と 1 = 0 + 1（x → 1 を右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_negation_of_positive_is_negative",
    kind: "claim",
    title: { text: "The additive inverse of a positive real number is negative" },
    labels: ["real_negation_of_positive_is_negative"],
    lean: ["Ising2D.real_negation_of_positive_is_negative"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a \in \mathbb{R}`),
        ", ",
        math(String.raw`0 < a`),
        ". The sum, ",
        math(String.raw`0`),
        ", and the order ",
        math(String.raw`<`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        "), and ",
        math(String.raw`-a \in \mathbb{R}`),
        " is the additive inverse of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to a`),
        "). Then",
      ]),
      displayMath(String.raw`-a < 0`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
-a
&= 0 + (-a)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to -a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&< a + (-a)
&&\bigl(\because\ \text{the assumption of the claim}\ 0 < a\ \text{and }\mathbb{R}\ \text{: compatibility of order and addition}\ x < y \Rightarrow x + c < y + c\ \text{(}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{) with}\ x \to 0,\ y \to a,\ c \to -a\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to a)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。正の数の加法の逆元が負であることは順序体の公理に含まれないのに、trace_of_epsilon_V_plus_via_check_eigenvalues の Step 7 の ȟ = −1 の背理の鎖の 4 行目が「ℝ で a > 0 なら −a < 0」を名前だけで根拠にしていたので、示す主張として足した。Lean の具体版は Ising2D.real_negation_of_positive_is_negative（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealNegationOfPositiveIsNegative.lean）、必要十分版は Ising2D.NecSuf.neg_lt_zero_of_zero_lt（NecSuf/NegLtZeroOfZeroLt.lean）。数値検証: sagemath/check/real_negation_of_positive_is_negative/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: −a = 0 + (−a)（0 + x = x の x → −a を右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_less_than_is_asymmetric",
    kind: "claim",
    title: { text: "The strict order of the real numbers is asymmetric" },
    labels: ["real_less_than_is_asymmetric"],
    lean: ["Ising2D.real_less_than_is_asymmetric"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ". The orders ",
        math(String.raw`\leq`),
        " and ",
        math(String.raw`<`),
        " are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`x < y`),
        " means ",
        math(String.raw`x \leq y`),
        " and ",
        math(String.raw`x \neq y`),
        "). If ",
        math(String.raw`a < b`),
        ", then ",
        math(String.raw`b < a`),
        " does not hold.",
      ]),
    ],
    proof: [
      paragraph(["Assume ",
        math(String.raw`b < a`),
        ". From the definition of ",
        math(String.raw`a < b`),
        " we have ",
        math(String.raw`a \leq b`),
        " and ",
        math(String.raw`a \neq b`),
        ", and from the definition of ",
        math(String.raw`b < a`),
        " we have ",
        math(String.raw`b \leq a`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
a
&= b
&&\bigl(\because\ a \leq b\ \text{and}\ b \leq a\ \text{, to which }\mathbb{R}\ \text{: antisymmetry of the order (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{) is applied}\bigr)
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`a \neq b`),
        ". Hence ",
        math(String.raw`b < a`),
        " does not hold.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。狭義の順序の非対称律は順序体の公理に含まれないのに、trace_of_epsilon_V_plus_via_check_eigenvalues の Step 7 の ȟ = −1 の背理が「r < 0 となり r > 0 に反する」を散文だけで根拠にしていたので、示す主張として足した。Lean の具体版は Ising2D.real_less_than_is_asymmetric（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimRealLessThanIsAsymmetric.lean）、必要十分版は Ising2D.NecSuf.not_lt_of_lt_of_antisymm（NecSuf/NotLtOfLtOfAntisymm.lean）。数値検証: sagemath/check/real_less_than_is_asymmetric/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_zero_times_is_zero",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_20_29.ts", ordinal: 25 },
    title: { text: "Multiplying a complex number by 0 from the left gives 0" },
    labels: ["complex_zero_times_is_zero"],
    lean: ["Ising2D.complex_zero_times_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`z \in \mathbb{C}`),
        ". The product is that of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)`),
        " is given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`0_{\mathbb{C}}\,z = 0_{\mathbb{C}}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We write ",
        math(String.raw`z = (a, b)`),
        " (",
        math(String.raw`a, b \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
0_{\mathbb{C}}\,z
&= (0, 0)\,(a, b)
&&\bigl(\because\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0) = (0,0)\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (0\cdot a - 0\cdot b,\ 0\cdot b + 0\cdot a)
&&\bigl(\because\ \text{definition of the product of complex numbers }\blkref{definition_of_cc}\bigr)\\
&= (0 - 0,\ 0 + 0)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ \text{at 4 places}\ (x \to a,\ x \to b,\ x \to b,\ x \to a)\bigr)\\
&= (0,\ 0 + 0)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)\\
&= (0,\ 0)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。0 を掛けると 0 になることは体の公理に含まれず、本文のどのブロックも述べていなかった。" +
          "単位行列との積（identity_matrix_is_left_unit_of_mat_mult・identity_matrix_is_right_unit_of_mat_mult）の証明が使うので、定義から計算する形で足した。",
        "2026-11-01: 右から 0 を掛ける形は complex_times_zero_is_zero へ移した。この主張を引くのは identity_matrix_is_left_unit_of_mat_mult である。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 3 行目の根拠「ℝ で 0·x = 0（ℝ は体）を 4 箇所へ適用」は名前だけだった（0 を掛けると 0 になることは体の公理に含まれない）ので、足した主張 real_zero_times_is_zero（x → a, b, b, a）の参照に替えた。式は変えていない。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 4 行目の名前だけの根拠「ℝ で 0 − 0 = 0」を real_minus_zero_is_self（a → 0）の参照に替えた（式は不変）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 鎖の (0, 0 + 0) = (0, 0) の行が「ℝ で 0 + 0 = 0」を参照なしで根拠にしていたので、ℝ が体であることを述べる set_and_algebra_notation の参照と使った形（x + 0 = x の x → 0）の行にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_times_zero_is_zero",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_20_29.ts", ordinal: 25 },
    title: { text: "Multiplying a complex number by 0 from the right gives 0" },
    labels: ["complex_times_zero_is_zero"],
    lean: ["Ising2D.complex_times_zero_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`z \in \mathbb{C}`),
        ". The product is that of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)`),
        " is given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`z\,0_{\mathbb{C}} = 0_{\mathbb{C}}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We write ",
        math(String.raw`z = (a, b)`),
        " (",
        math(String.raw`a, b \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
z\,0_{\mathbb{C}}
&= (a, b)\,(0, 0)
&&\bigl(\because\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0) = (0,0)\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (a\cdot 0 - b\cdot 0,\ a\cdot 0 + b\cdot 0)
&&\bigl(\because\ \text{definition of the product of complex numbers }\blkref{definition_of_cc}\bigr)\\
&= (0 - 0,\ 0 + 0)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ \text{at 4 places}\ (x \to a,\ x \to b,\ x \to a,\ x \to b)\bigr)\\
&= (0,\ 0 + 0)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)\\
&= (0,\ 0)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。identity_matrix_is_right_unit_of_mat_mult の証明が、右から 0 を掛けた項 A_{ij}0_C を" +
          "積の交換律で 0_C A_{ij} にしてから complex_zero_times_is_zero を使っていた。Lean の必要十分版で、この主張に乗法の可換則が効いていないことが分かったので、" +
          "右から掛ける形を定義から計算する主張として足し、その証明が直接引けるようにした。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 3 行目の根拠「ℝ で x·0 = 0（ℝ は体）を 4 箇所へ適用」は名前だけだった（0 を掛けると 0 になることは体の公理に含まれない）ので、足した主張 real_times_zero_is_zero（x → a, b, a, b）の参照に替えた。式は変えていない。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 4 行目の名前だけの根拠「ℝ で 0 − 0 = 0」を real_minus_zero_is_self（a → 0）の参照に替えた（式は不変）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 鎖の (0, 0 + 0) = (0, 0) の行が「ℝ で 0 + 0 = 0」を参照なしで根拠にしていたので、ℝ が体であることを述べる set_and_algebra_notation の参照と使った形（x + 0 = x の x → 0）の行にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_zero_plus_is_original",
    kind: "claim",
    title: { text: "Adding 0 to a complex number from the left does not change it" },
    labels: ["complex_zero_plus_is_original"],
    lean: ["Ising2D.complex_zero_plus_is_original"],
    statement: [
      paragraph(["Let ",
        math(String.raw`z \in \mathbb{C}`),
        ". The sum is that of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)`),
        " is given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`0_{\mathbb{C}} + z = z`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We write ",
        math(String.raw`z = (a, b)`),
        " (",
        math(String.raw`a, b \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
0_{\mathbb{C}} + z
&= (0, 0) + (a, b)
&&\bigl(\because\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0) = (0,0)\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (0 + a,\ 0 + b)
&&\bigl(\because\ \text{definition of the sum of complex numbers }\blkref{definition_of_cc}\bigr)\\
&= (a,\ b)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to a,\ x \to b)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= z
&&(\because\ z = (a, b))
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。Z_Y_generate_algebra の Step 1 の第 2 式と Step 3 の R_{12}・R_{21} の鎖が、" +
          "「加法の単位元」で 0_C + z = z（左から足す形）を消していたが、complex_numbers_form_a_field が示すのは z + 0_C = z（右から足す形）だけで、左から足す形は加法の可換律を合わせないと出ない。" +
          "complex_zero_times_is_zero・complex_times_zero_is_zero と同じく、定義から計算する主張として足した。Lean の具体版は無く、使う側は zero_add で閉じる（complex_zero_times_is_zero の zero_mul と同じ扱い）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: (0 + a, 0 + b) = (a, b)（0 + x = x の x → a, x → b を 2 箇所へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_minus_zero_is_self",
    kind: "claim",
    title: { text: "Subtracting 0 from a complex number does not change it" },
    labels: ["complex_minus_zero_is_self"],
    lean: ["Ising2D.complex_minus_zero_is_self"],
    statement: [
      paragraph(["Let ",
        math(String.raw`z \in \mathbb{C}`),
        ". The difference is that of ",
        ref("def_complex_difference"),
        ", the sum is that of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)`),
        " and ",
        math(String.raw`-1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1)`),
        " are given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`z - 0_{\mathbb{C}} = z`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
z - 0_{\mathbb{C}}
&= z + (-0_{\mathbb{C}})
&&\bigl(\because\ \blkref{def_complex_difference}\ (z \to z,\ w \to 0_{\mathbb{C}})\bigr)\\
&= z + (-1_{\mathbb{C}})\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 0_{\mathbb{C}})\bigr)\\
&= z + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to -1_{\mathbb{C}})\bigr)\\
&= z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive identity}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。exp_of_diagonal_matrix の非対角成分の極限の鎖が ℂ の 0_C − 0_C = 0_C を「0 − 0 = 0」と名前だけで根拠にしていた。z − 0_C = z は体の公理に含まれない（差は def_complex_difference で加法の逆元を足すこととして定めた）ので、real_minus_zero_is_self の ℂ の側として示す主張を足した。Lean の具体版は置かない（complex_zero_times_is_zero・complex_times_zero_is_zero・complex_zero_plus_is_original と同じく、ℂ の元の基本の計算は使う側が mathlib の sub_zero で閉じる。exp_of_diagonal_matrix の Lean の具体版 matrixExp_diagonal_apply は非対角成分の極限の鎖を持たない）。数値検証: sagemath/check/complex_minus_zero_is_self/。",
      ],
    },
  },
  {
    id: "calculation_formulae_definition_finite_product_of_complex_numbers",
    kind: "definition",
    title: { text: "Finite product of complex numbers" },
    labels: ["def_finite_product_of_complex_numbers"],
    lean: ["Ising2D.finset_prod_fin_complex_eq_finite_product_of_complex_numbers"],
    statement: [
      paragraph(["For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`z_1,\dots,z_m \in \mathbb{C}`),
        ", define the finite product ",
        math(String.raw`\prod_{j=1}^{m} z_j \in \mathbb{C}`),
        " by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`\prod_{j=1}^{1} z_j := z_1,
\qquad
\prod_{j=1}^{m+1} z_j := \Bigl(\prod_{j=1}^{m} z_j\Bigr)\, z_{m+1}`),
      paragraph([
        "(multiplying in order from the left). The product is the product of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。クロネッカー積の成分（def_kronecker）をはじめ本文が有限積を使っていたが、定めるブロックが無かった。" +
          "site_sigma_z_is_diagonal（σ_m^z は対角行列）の証明で、0 の因子を持つ有限積が 0 であることを引くのに要るので足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_definition_finite_product_of_real_numbers",
    kind: "definition",
    title: { text: "Finite product of real numbers" },
    labels: ["def_finite_product_of_real_numbers"],
    lean: ["Ising2D.finset_prod_fin_real_eq_finite_product_of_real_numbers"],
    statement: [
      paragraph(["For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        ", define the finite product ",
        math(String.raw`\prod_{j=1}^{m} r_j \in \mathbb{R}`),
        " by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`\prod_{j=1}^{1} r_j := r_1,
\qquad
\prod_{j=1}^{m+1} r_j := \Bigl(\prod_{j=1}^{m} r_j\Bigr)\, r_{m+1}`),
      paragraph([
        "(multiplying in order from the left; it is the same induction as ",
        ref("def_finite_product_of_complex_numbers"),
        "). The product is the product of ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 2 が exp(ǧ(ε)) を実数の有限積 Π_μ exp(γ(θ̃_μ)(ε_μ − 1/2)) に書いていたが、本文は複素数の有限積（def_finite_product_of_complex_numbers）しか定めていなかったので足した。Lean は ℝ の Finset.prod（2 つの式は Fin.prod_univ_one・Fin.prod_univ_castSucc）で、必要十分版は Ising2D.NecSuf.finProdLeft（R := ℝ）である。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_positive_reals_is_positive",
    kind: "claim",
    title: { text: "A finite product of positive real numbers is positive" },
    labels: ["finite_product_of_positive_reals_is_positive"],
    lean: ["Ising2D.finite_product_of_positive_reals_is_positive"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`r_j > 0`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m} r_j > 0`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} r_j
&= r_1
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&> 0
&&\bigl(\because\ \text{assumption}\ r_1 > 0\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that it holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`r_1,\dots,r_{m+1} \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`r_j > 0`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m+1\}`),
        ". By the induction hypothesis (applied to ",
        math(String.raw`r_1,\dots,r_m`),
        "), ",
        math(String.raw`\prod_{j=1}^{m} r_j > 0`),
        ", and by the assumption, ",
        math(String.raw`r_{m+1} > 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} r_j
&= \Bigl(\prod_{j=1}^{m} r_j\Bigr)\, r_{m+1}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: if}\ a > 0,\ b > 0\ \text{then}\ ab > 0\ \bigl(a \to \textstyle\prod_{j=1}^{m} r_j,\ b \to r_{m+1}\bigr)\ \text{, applied with the 2 inequalities of the preamble}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 4 が Π_μ 2cosh(γ(θ̃_μ)/2) > 0 を「正数の有限積は正」と名前だけで根拠にしていたので、引けるよう足した。Lean は Ising2D.finite_product_of_positive_reals_is_positive（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteProductOfPositiveRealsIsPositive.lean）。数値検証: sagemath/check/finite_product_of_positive_reals_is_positive/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_constant_real_is_power",
    kind: "claim",
    title: { text: "A finite product of a real constant equals a power" },
    labels: ["finite_product_of_constant_real_is_power"],
    lean: ["Ising2D.finite_product_of_constant_real_is_power"],
    statement: [
      paragraph(["For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`r \in \mathbb{R}`),
        ", let ",
        math(String.raw`\prod_{j=1}^{m} r \in \mathbb{R}`),
        " be the finite product of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`r_j \to r`),
        ", that is, the finite product whose factor is ",
        math(String.raw`r`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        "), and let ",
        math(String.raw`r^m \in \mathbb{R}`),
        " be the power of ",
        ref("def_power_of_real_number"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m} r = r^m`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} r
&= r
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (r_j \to r)\bigr)\\
&= 1\, r
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\cdot x = x\ (x \to r)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= r^0\, r
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to r)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= r^1
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to r,\ m \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that it holds for ",
        math(String.raw`m`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} r
&= \Bigl(\prod_{j=1}^{m} r\Bigr)\, r
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (r_j \to r)\bigr)\\
&= r^m\, r
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= r^{m+1}
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to r)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup が x^{(+)} の各成分を「(a_+)_{i_k} = 1/√2 なので (1/√2)^{M_col}」と散文の 1 文で述べていたので、成分の値の鎖から引けるよう足した。Lean は Ising2D.finite_product_of_constant_real_is_power（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteProductOfConstantRealIsPower.lean）。数値検証: sagemath/check/finite_product_of_constant_real_is_power/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（検査は落とさない。def_finite_product_of_real_numbers の近くに置くか、定義の置き場を前へ移すかは、状態台帳の前方参照の件と合わせて扱う）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: m = 1 の鎖の r = 1·r の行が「1 は ℝ の乗法の単位元」を参照なしで根拠にしていたので、set_and_algebra_notation の参照と使った形（1·x = x の x → r を右辺から左辺へ）の行にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_product_of_real_powers_is_power_of_product",
    kind: "claim",
    title: { text: "The product of real powers with the same exponent equals the power of the product" },
    labels: ["product_of_real_powers_is_power_of_product"],
    lean: ["Ising2D.product_of_real_powers_is_power_of_product"],
    statement: [
      paragraph(["Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ", ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ". The power is the power of ",
        ref("def_power_of_real_number"),
        ", and the product is the product of ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`a^m\, b^m = (ab)^m`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
a^0\, b^0
&= 1\cdot 1
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to a,\ a \to b)\ \text{ at 2 places simultaneously}\bigr)\\
&= 1
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (ab)^0
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to ab)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that it holds for ",
        math(String.raw`m`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
a^{m+1}\, b^{m+1}
&= \left(a^m\, a\right)\left(b^m\, b\right)
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to a,\ a \to b)\ \text{ at 2 places simultaneously}\bigr)\\
&= \left(a^m\, b^m\right)\left(ab\right)
&&\bigl(\because\ \mathbb{R}\ \text{:}\ (pq)(rs) = (pr)(qs)\ \text{(commutativity and associativity of multiplication)}\bigr)\\
&= (ab)^m\,(ab)
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= (ab)^{m+1}
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to ab)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup のノルムの鎖が ((1/√2)^{M_col})^2 = 2^{-M_col} と、本文に定義の無い実数の負の整数の冪と「指数法則」を名前だけで使っていたので、((1/√2)^{M_col})^2 から 1 までを一ステップ一定理でつなぐために足した。Lean は Ising2D.product_of_real_powers_is_power_of_product（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimProductOfRealPowersIsPowerOfProduct.lean）。数値検証: sagemath/check/product_of_real_powers_is_power_of_product/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（finite_product_of_constant_real_is_power と同じ扱い）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: m = 0 の鎖の 1·1 = 1 の行が「1 は ℝ の乗法の単位元」を参照なしで根拠にしていたので、set_and_algebra_notation の参照と使った形（x·1 = x の x → 1）の行にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_power_of_real_one_is_one",
    kind: "claim",
    title: { text: "Powers of the real number 1 are 1" },
    labels: ["power_of_real_one_is_one"],
    lean: ["Ising2D.power_of_real_one_is_one"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ". ",
        math(String.raw`1 \in \mathbb{R}`),
        " is the multiplicative identity of ",
        math(String.raw`\mathbb{R}`),
        ", and the power is the power of ",
        ref("def_power_of_real_number"),
        ". Then the equality",
      ]),
      displayMath(String.raw`1^m = 1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
1^0
&= 1
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to 1)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that it holds for ",
        math(String.raw`m`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
1^{m+1}
&= 1^m\cdot 1
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to 1)\bigr)\\
&= 1\cdot 1
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= 1
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup のノルムの鎖の最後の行 1^{M_col} = 1 を引けるよう足した。Lean は Ising2D.power_of_real_one_is_one（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimPowerOfRealOneIsOne.lean）。数値検証: sagemath/check/power_of_real_one_is_one/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（finite_product_of_constant_real_is_power と同じ扱い）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 帰納法の段の鎖の 1·1 = 1 の行が「1 は ℝ の乗法の単位元」を参照なしで根拠にしていたので、set_and_algebra_notation の参照と使った形（x·1 = x の x → 1）の行にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_sqrt_of_real_one_is_one",
    kind: "claim",
    title: { text: "The square root of 1 is 1" },
    labels: ["sqrt_of_real_one_is_one"],
    lean: ["Ising2D.sqrt_of_real_one_is_one"],
    statement: [
      paragraph([
        math(String.raw`1 \in \mathbb{R}`),
        " is the multiplicative identity of ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`\sqrt{\cdot}^{(\mathbb{R}_{\ge 0})}`),
        " is the square root of ",
        ref("definition_of_sqrt_r_positive"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\sqrt{1}^{(\mathbb{R}_{\ge 0})} = 1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`1 \ge 0`),
        " holds in the order of ",
        math(String.raw`\mathbb{R}`),
        ", so ",
        math(String.raw`1 \in \mathbb{R}_{\ge 0}`),
        ", and ",
        ref("definition_of_sqrt_r_positive"),
        " can be applied both with ",
        math(String.raw`x \to 1`),
        " and with ",
        math(String.raw`y \to 1`),
        ". By ",
        ref("definition_of_sqrt_r_positive"),
        " (",
        math(String.raw`x \to 1`),
        "), ",
        math(String.raw`\sqrt{1}^{(\mathbb{R}_{\ge 0})}`),
        " is the unique ",
        math(String.raw`y \in \mathbb{R}_{\ge 0}`),
        " satisfying ",
        math(String.raw`y \ge 0 \land y^2 = 1`),
        " (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "). The square ",
        math(String.raw`y^2`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). For ",
        math(String.raw`y \to 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
1^2
&= 1
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ (m \to 2)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Hence ",
        math(String.raw`y \to 1`),
        " satisfies ",
        math(String.raw`y \ge 0 \land y^2 = 1`),
        ", and such a ",
        math("y"),
        " is unique (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        ", ",
        math(String.raw`x \to 1`),
        "), so ",
        math(String.raw`\sqrt{1}^{(\mathbb{R}_{\ge 0})} = 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup・trace_power_upper_bound・trace_power_sandwich のノルムの鎖の最後の行 √1 = 1 が、definition_of_sqrt_r_positive（x → 1）と 1^2 = 1 の 2 つの事実を 1 行で使っていたので、1 行 1 事実で引けるよう足した。Lean は Ising2D.sqrt_of_real_one_is_one（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimSqrtOfRealOneIsOne.lean）。数値検証: sagemath/check/sqrt_of_real_one_is_one/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（power_of_real_one_is_one と同じ扱い）。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_sqrt_of_real_zero_is_zero",
    kind: "claim",
    title: { text: "The square root of 0 is 0" },
    labels: ["sqrt_of_real_zero_is_zero"],
    lean: ["Ising2D.sqrt_of_real_zero_is_zero"],
    statement: [
      paragraph([
        math(String.raw`0 \in \mathbb{R}`),
        " is the additive identity of ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`\sqrt{\cdot}^{(\mathbb{R}_{\ge 0})}`),
        " is the square root of ",
        ref("definition_of_sqrt_r_positive"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\sqrt{0}^{(\mathbb{R}_{\ge 0})} = 0`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`0 \ge 0`),
        " holds in the order of ",
        math(String.raw`\mathbb{R}`),
        ", so ",
        math(String.raw`0 \in \mathbb{R}_{\ge 0}`),
        ", and ",
        ref("definition_of_sqrt_r_positive"),
        " can be applied both with ",
        math(String.raw`x \to 0`),
        " and with ",
        math(String.raw`y \to 0`),
        ". By ",
        ref("definition_of_sqrt_r_positive"),
        " (",
        math(String.raw`x \to 0`),
        "), ",
        math(String.raw`\sqrt{0}^{(\mathbb{R}_{\ge 0})}`),
        " is the unique ",
        math(String.raw`y \in \mathbb{R}_{\ge 0}`),
        " satisfying ",
        math(String.raw`y \ge 0 \land y^2 = 0`),
        " (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "). The square ",
        math(String.raw`y^2`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). For ",
        math(String.raw`y \to 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
0^2
&= 0\cdot 0
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Hence ",
        math(String.raw`y \to 0`),
        " satisfies ",
        math(String.raw`y \ge 0 \land y^2 = 0`),
        ", and such a ",
        math("y"),
        " is unique (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        ", ",
        math(String.raw`x \to 0`),
        "), so ",
        math(String.raw`\sqrt{0}^{(\mathbb{R}_{\ge 0})} = 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。relation_of_gamma_2_theta_tilde の準備の第五の cos(π/2) の鎖の最後の行 √0 = 0 が、0 ≥ 0・0^2 = 0・definition_of_sqrt_r_positive の一意性を 1 行で使っていたので、1 行 1 事実で引けるよう足した（sqrt_of_real_one_is_one と同じ形）。Lean は Ising2D.sqrt_of_real_zero_is_zero（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimSqrtOfRealZeroIsZero.lean）。数値検証: sagemath/check/sqrt_of_real_zero_is_zero/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（sqrt_of_real_one_is_one と同じ扱い）。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行の根拠が名前だけの「ℝ で 0·x = 0（ℝ は体）の x → 0」だった（0 を掛けると 0 になることは体の公理に含まれない）ので、real_zero_times_is_zero（x → 0）の参照に替えた（式は不変）。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_sqrt_of_positive_real_is_positive",
    kind: "claim",
    title: { text: "The square root of a positive real number is positive" },
    labels: ["sqrt_of_positive_real_is_positive"],
    lean: ["Ising2D.sqrt_of_positive_real_is_positive"],
    statement: [
      paragraph(["For ",
        math(String.raw`x \in \mathbb{R}_{>0}`),
        " we have ",
        math(String.raw`x \in \mathbb{R}_{\ge 0}`),
        ", and for the square root of ",
        ref("definition_of_sqrt_r_positive"),
        " the inequality",
      ]),
      displayMath(String.raw`\sqrt{x}^{(\mathbb{R}_{\ge 0})} > 0`),
      paragraph(["holds. Here ", math(String.raw`>`), " is the order of ", math(String.raw`\mathbb{R}`), "."]),
    ],
    proof: [
      paragraph(["Since ",
        math(String.raw`x > 0`),
        ", we have ",
        math(String.raw`x \ge 0`),
        " (in the order of ",
        math(String.raw`\mathbb{R}`),
        ", ",
        math(String.raw`x \ge 0`),
        " means ",
        math(String.raw`x > 0`),
        " or ",
        math(String.raw`x = 0`),
        "), and ",
        math(String.raw`y := \sqrt{x}^{(\mathbb{R}_{\ge 0})} \in \mathbb{R}`),
        " is determined. By ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`y \ge 0`),
        " and ",
        math(String.raw`y^2 = x`),
        " (the square ",
        math(String.raw`y^2`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        ")). We show ",
        math(String.raw`y \neq 0`),
        " by contradiction. Assuming ",
        math(String.raw`y = 0`),
        ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= y^2
&&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 0^2
&&(\because\ \text{assumption}\ y = 0)\\
&= 0\cdot 0
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`x > 0`),
        " (if ",
        math(String.raw`x = 0`),
        ", then ",
        math(String.raw`x > 0`),
        " becomes ",
        math(String.raw`0 > 0`),
        ", contradicting the irreflexivity of the order ",
        math(String.raw`<`),
        " of ",
        math(String.raw`\mathbb{R}`),
        "). Hence ",
        math(String.raw`y \neq 0`),
        ". Since ",
        math(String.raw`y \ge 0`),
        " means ",
        math(String.raw`y > 0`),
        " or ",
        math(String.raw`y = 0`),
        " (the order of ",
        math(String.raw`\mathbb{R}`),
        "), ",
        math(String.raw`\sqrt{x}^{(\mathbb{R}_{\ge 0})} = y > 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。diagonalization_check_P_D の Step 1 が「M_col ≥ 2 より √M_col > 0」の根拠に sqrt_nonnegative_existence_uniqueness（存在と一意性だけを述べる）を引いていたので、正であることを引けるよう足した。Lean は Ising2D.sqrt_of_positive_real_is_positive（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimSqrtOfPositiveRealIsPositive.lean）。数値検証: sagemath/check/sqrt_of_positive_real_is_positive/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（sqrt_of_real_zero_is_zero と同じ扱い）。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行の根拠が名前だけの「ℝ で 0·x = 0（ℝ は体）の x → 0」だった（0 を掛けると 0 になることは体の公理に含まれない）ので、real_zero_times_is_zero（x → 0）の参照に替えた（式は不変）。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_real_inclusion_preserves_finite_product",
    kind: "claim",
    title: { text: "The inclusion of a finite product of real numbers equals the finite product of the inclusions" },
    labels: ["real_inclusion_preserves_finite_product"],
    lean: ["Ising2D.real_inclusion_preserves_finite_product"],
    statement: [
      paragraph(["For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        ", the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m} (r_j)_{\mathbb{C}} = \Bigl(\prod_{j=1}^{m} r_j\Bigr)_{\mathbb{C}}`),
      paragraph([
        "holds. ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ", the product on the left-hand side is the finite product of ",
        ref("def_finite_product_of_complex_numbers"),
        ", and the product on the right-hand side is the finite product of ",
        ref("def_finite_product_of_real_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} (r_j)_{\mathbb{C}}
&= (r_1)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_complex_numbers}\bigr)\\
&= \Bigl(\prod_{j=1}^{1} r_j\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that it holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`r_1,\dots,r_{m+1} \in \mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} (r_j)_{\mathbb{C}}
&= \Bigl(\prod_{j=1}^{m} (r_j)_{\mathbb{C}}\Bigr)\,(r_{m+1})_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_complex_numbers}\bigr)\\
&= \Bigl(\prod_{j=1}^{m} r_j\Bigr)_{\mathbb{C}}\,(r_{m+1})_{\mathbb{C}}
&&\bigl(\because\ \text{induction hypothesis (applied to }r_1,\dots,r_m\ \text{)}\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{m} r_j\Bigr)\, r_{m+1}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \textstyle\prod_{j=1}^{m} r_j,\ b \to r_{m+1}\bigr)\bigr)\\
&= \Bigl(\prod_{j=1}^{m+1} r_j\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup の x^{(+)} を実数のベクトルとして書き直すときに、その包含 ι(x^{(+)}) が複素数のベクトルのクロネッカー積 ι(a_+)⊠⋯⊠ι(a_+) に等しいことを成分の有限積で示すのに要るので足した（real_inclusion_preserves_finite_sum の積の版）。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_real_products",
    kind: "claim",
    title: { text: "The finite product of products of real numbers is the product of the finite products" },
    labels: ["finite_product_of_real_products"],
    lean: ["Ising2D.finite_product_of_real_products"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`x_1,\dots,x_m,\ y_1,\dots,y_m \in \mathbb{R}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_real_numbers"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m} \left(x_j y_j\right) = \Bigl(\prod_{j=1}^{m} x_j\Bigr)\Bigl(\prod_{j=1}^{m} y_j\Bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} \left(x_j y_j\right)
&= x_1 y_1
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (r_j \to x_j y_j)\bigr)\\
&= \Bigl(\prod_{j=1}^{1} x_j\Bigr)\Bigl(\prod_{j=1}^{1} y_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (r_j \to x_j,\ r_j \to y_j)\ \text{ at 2 places simultaneously, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that it holds for ",
        math(String.raw`m`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} \left(x_j y_j\right)
&= \Bigl(\prod_{j=1}^{m} \left(x_j y_j\right)\Bigr)\left(x_{m+1} y_{m+1}\right)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (r_j \to x_j y_j)\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{m} x_j\Bigr)\Bigl(\prod_{j=1}^{m} y_j\Bigr)\Bigr)\left(x_{m+1} y_{m+1}\right)
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{m} x_j\Bigr)x_{m+1}\Bigr)\Bigl(\Bigl(\prod_{j=1}^{m} y_j\Bigr)y_{m+1}\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{:}\ (ab)(cd) = (ac)(bd)\ \text{(commutativity and associativity of multiplication)}\bigr)\\
&= \Bigl(\prod_{j=1}^{m+1} x_j\Bigr)\Bigl(\prod_{j=1}^{m+1} y_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (r_j \to x_j,\ r_j \to y_j)\ \text{ at 2 places simultaneously, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_epsilon_V_plus_via_check_eigenvalues の Step 4 が、符号の有限積と exp の有限積の積を一つの有限積へまとめる行に引けるよう足した。数値検証: sagemath/check/finite_product_of_real_products/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_real_numbers_splits_off_first_factor",
    kind: "claim",
    title: { text: "The first factor can be taken out of a finite product of real numbers" },
    labels: ["finite_product_of_real_numbers_splits_off_first_factor"],
    lean: ["Ising2D.finite_product_of_real_numbers_splits_off_first_factor"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`r_1,\dots,r_{m+1} \in \mathbb{R}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`\prod_{j=1}^{m} r_{j+1}`),
        " on the right-hand side is the finite product of ",
        math(String.raw`r_{j+1}`),
        " for ",
        math(String.raw`j = 1,\dots,m`),
        "). The product is the product of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ". Then the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m+1} r_j = r_1\Bigl(\prod_{j=1}^{m} r_{j+1}\Bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this for any ",
        math(String.raw`r_1,\dots,r_{m+1} \in \mathbb{R}`),
        " by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{2} r_j
&= \Bigl(\prod_{j=1}^{1} r_j\Bigr) r_2
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{m+1} r_j := \bigl(\prod_{j=1}^{m} r_j\bigr) r_{m+1}\ (m \to 1)\bigr)\\
&= r_1 r_2
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{1} r_j := r_1\bigr)\\
&= r_1\Bigl(\prod_{j=1}^{1} r_{j+1}\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{1} r_j := r_1\ (r_j \to r_{j+1})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that it holds for ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`r_1,\dots,r_{m+2} \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+2} r_j
&= \Bigl(\prod_{j=1}^{m+1} r_j\Bigr) r_{m+2}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{m+1} r_j := \bigl(\prod_{j=1}^{m} r_j\bigr) r_{m+1}\ (m \to m+1)\bigr)\\
&= \Bigl(r_1\Bigl(\prod_{j=1}^{m} r_{j+1}\Bigr)\Bigr) r_{m+2}
&&\bigl(\because\ \text{induction hypothesis}\ (r_1,\dots,r_{m+1}\ \text{substituted})\bigr)\\
&= r_1\Bigl(\Bigl(\prod_{j=1}^{m} r_{j+1}\Bigr) r_{m+2}\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (xy)t = x(yt)\ \bigl(x \to r_1,\ y \to \textstyle\prod_{j=1}^{m} r_{j+1},\ t \to r_{m+2}\bigr)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= r_1\Bigl(\prod_{j=1}^{m+1} r_{j+1}\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{m+1} r_j := \bigl(\prod_{j=1}^{m} r_j\bigr) r_{m+1}\ (r_j \to r_{j+1})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds, and it also holds for ",
        math(String.raw`m+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w22)。open_chain_endpoint_product_sum の並べ替えの行を割る件の準備）: 原文（Typst）に対応ブロックは無い。open_chain_endpoint_product_sum の Step 2 の M_col ≥ 3 の鎖の 2 行目が、有限積の先頭の因子 s(1) を外へ出す段を「ℝ の乗法の可換則と結合則を有限積の因子の並べ替えへ」の 1 行に含めており、引ける主張が本文に無かったので足した（末尾の因子を外へ出すのは def_finite_product_of_real_numbers の帰納の式そのもの）。乗法の可換則は使わない。Lean の具体版は Ising2D.finite_product_of_real_numbers_splits_off_first_factor（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteProductOfRealNumbersSplitsOffFirstFactor.lean）、必要十分版は Ising2D.NecSuf.finProdLeft_succ_first（NecSuf/FiniteProductLeftFirstFactor.lean）。数値検証: sagemath/check/finite_product_of_real_numbers_splits_off_first_factor/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_real_ones",
    kind: "claim",
    title: { text: "A finite product of the real number 1 is 1" },
    labels: ["finite_product_of_real_ones"],
    lean: ["Ising2D.finite_product_of_real_ones"],
    statement: [
      paragraph(["For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`\prod_{j=1}^{m} 1 = 1`),
        " holds. The finite product is that of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`r_1 = \dots = r_m = 1`),
        "). ",
        math(String.raw`1`),
        " is the multiplicative identity of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} 1
&= 1
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{1} r_j := r_1\ (r_j \to 1)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that it holds for ",
        math(String.raw`m`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} 1
&= \Bigl(\prod_{j=1}^{m} 1\Bigr)\, 1
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{:}\ \textstyle\prod_{j=1}^{m+1} r_j := \bigl(\prod_{j=1}^{m} r_j\bigr) r_{m+1}\ (r_j \to 1)\bigr)\\
&= 1 \cdot 1
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= 1
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ p\cdot 1 = p\ (p \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "so it also holds for ",
        math(String.raw`m+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w46)。1 の有限積の行を割る件）: 原文（Typst）に対応ブロックは無い。open_chain_endpoint_product_sum の Step 2 の M_col ≥ 3 の鎖の最後の行が「1 の有限積は 1」を名前だけで根拠にしており、本文には複素数の finite_product_of_complex_ones しか無かったので、実数の主張を足した。Lean の具体版は Ising2D.finite_product_of_real_ones（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteProductOfRealOnes.lean）、必要十分版は Ising2D.NecSuf.finProdLeft_const_one'（NecSuf/FiniteProductLeft.lean。効くのは 1·1 = 1 だけ）。数値検証: sagemath/check/finite_product_of_real_ones/。",
      ],
    },
  },
  {
    id: "calculation_formulae_definition_power_of_complex_number",
    kind: "definition",
    title: { text: "Powers of a complex number" },
    labels: ["def_power_of_complex_number"],
    lean: ["Ising2D.complex_pow_zero_and_succ"],
    statement: [
      paragraph(["For ",
        math(String.raw`z \in \mathbb{C}`),
        " and ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ", define the power ",
        math(String.raw`z^m \in \mathbb{C}`),
        " by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`z^0 := 1_{\mathbb{C}},
\qquad
z^{m+1} := z^m\, z`),
      paragraph([
        "The product is the product of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`1_{\mathbb{C}}`),
        " is the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 4 の最後の行 2^0 = 1 が「冪の零乗」を名前だけで根拠にしていたので足した。" +
          "行列の冪（def_exp (1) の A^0 := I、A^{m+1} := A^m A）と同じ形に揃えた。Lean の ℂ の冪は Monoid.npow で、二つの式は pow_zero・pow_succ である。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_square_of_complex_number_is_product",
    kind: "claim",
    title: { text: "The square of a complex number equals the product of two copies of it" },
    labels: ["square_of_complex_number_is_product"],
    lean: ["Ising2D.square_of_complex_number_is_product"],
    statement: [
      paragraph(["Let ",
        math(String.raw`z \in \mathbb{C}`),
        ". The square ",
        math(String.raw`z^2`),
        " is the power of ",
        ref("def_power_of_complex_number"),
        " (",
        math(String.raw`m = 2`),
        "), and the product is the product of ",
        ref("definition_of_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`z^2 = z\,z`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
z^2
&= z^1\,z
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m\, z\ (m \to 1)\bigr)\\
&= (z^0\,z)\,z
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m\, z\ (m \to 0)\bigr)\\
&= (1_{\mathbb{C}}\,z)\,z
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0 := 1_{\mathbb{C}}\bigr)\\
&= z\,z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。det_A_theta_tilde の鎖の冪の行が「def_power_of_complex_number より z^2 = (1_ℂz)z = zz」と、冪の定義の 3 つの式と積の単位元を 1 行で当てていたので、主張として切り出して引くようにした。square_of_real_number_is_product と同じ 4 行の鎖にした。Lean は Ising2D.square_of_complex_number_is_product（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimSquareOfComplexNumberIsProduct.lean）。数値検証: sagemath/check/square_of_complex_number_is_product/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_with_zero_factor_is_zero",
    kind: "claim",
    title: { text: "A finite product of complex numbers with a factor 0 is 0" },
    labels: ["finite_product_with_zero_factor_is_zero"],
    lean: ["Ising2D.finite_product_with_zero_factor_is_zero"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`z_1,\dots,z_m \in \mathbb{C}`),
        ", ",
        math(String.raw`n \in \{1,\dots,m\}`),
        ", and let ",
        math(String.raw`z_n = 0_{\mathbb{C}}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_complex_numbers"),
        ", and ",
        math(String.raw`0_{\mathbb{C}}`),
        " is given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m} z_j = 0_{\mathbb{C}}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ", ",
        math(String.raw`n = 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} z_j
&= z_1
&&(\because\ \blkref{def_finite_product_of_complex_numbers})\\
&= 0_{\mathbb{C}}
&&(\because\ n = 1\ \text{and}\ z_n = 0_{\mathbb{C}})
\end{aligned}`),
      paragraph(["Assume that it holds for ",
        math(String.raw`m`),
        ", and let ",
        math(String.raw`z_1,\dots,z_{m+1} \in \mathbb{C}`),
        ", ",
        math(String.raw`n \in \{1,\dots,m+1\}`),
        ", ",
        math(String.raw`z_n = 0_{\mathbb{C}}`),
        ". When ",
        math(String.raw`n = m+1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} z_j
&= \Bigl(\prod_{j=1}^{m} z_j\Bigr)\, z_{m+1}
&&(\because\ \blkref{def_finite_product_of_complex_numbers})\\
&= \Bigl(\prod_{j=1}^{m} z_j\Bigr)\, 0_{\mathbb{C}}
&&(\because\ n = m+1\ \text{and}\ z_n = 0_{\mathbb{C}})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph(["When ",
        math(String.raw`n \in \{1,\dots,m\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} z_j
&= \Bigl(\prod_{j=1}^{m} z_j\Bigr)\, z_{m+1}
&&(\because\ \blkref{def_finite_product_of_complex_numbers})\\
&= 0_{\mathbb{C}}\, z_{m+1}
&&(\because\ \text{applying the induction hypothesis to}\ z_1,\dots,z_m\ \text{and}\ n\ \text{})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。site_sigma_z_is_diagonal（σ_m^z は対角行列）の証明が、クロネッカー積の成分の積の一つの因子が 0 であることから成分が 0 になることを引くので足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_complex_ones",
    kind: "claim",
    title: { text: "A finite product of 1 is 1" },
    labels: ["finite_product_of_complex_ones"],
    lean: ["Ising2D.finite_product_of_complex_ones"],
    statement: [
      paragraph(["For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`\prod_{j=1}^{m} 1_{\mathbb{C}} = 1_{\mathbb{C}}`),
        " holds. The finite product is that of ",
        ref("def_finite_product_of_complex_numbers"),
        ", and ",
        math(String.raw`1_{\mathbb{C}}`),
        " is the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["We show this by induction on ", math(String.raw`m`), ". When ", math(String.raw`m = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} 1_{\mathbb{C}}
&= 1_{\mathbb{C}}
&&(\because\ \blkref{def_finite_product_of_complex_numbers})
\end{aligned}`),
      paragraph(["Assuming that it holds for ", math(String.raw`m`), ", we have"]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} 1_{\mathbb{C}}
&= \Bigl(\prod_{j=1}^{m} 1_{\mathbb{C}}\Bigr)\, 1_{\mathbb{C}}
&&(\because\ \blkref{def_finite_product_of_complex_numbers})\\
&= 1_{\mathbb{C}}\, 1_{\mathbb{C}}
&&(\because\ \text{induction hypothesis})\\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。config_basis_vector_own_component（f_I の第 ν(I) 成分は 1）の証明が使うので足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_product_of_real_inclusions_is_real",
    kind: "claim",
    title: { text: "A finite product of inclusions of real numbers is the inclusion of a real number" },
    labels: ["finite_product_of_real_inclusions_is_real"],
    lean: ["Ising2D.finite_product_of_real_inclusions_is_real"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`z_1,\dots,z_m \in \mathbb{C}`),
        ", and suppose that for each ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " there exists ",
        math(String.raw`r_j \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`z_j = (r_j)_{\mathbb{C}}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_complex_numbers"),
        ", and ",
        math(String.raw`r_{\mathbb{C}}`),
        " is given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then",
      ]),
      displayMath(String.raw`\prod_{j=1}^{m} z_j = r_{\mathbb{C}}`),
      paragraph([
        "holds for some ",
        math(String.raw`r \in \mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ", taking ",
        math(String.raw`r_1 \in \mathbb{R}`),
        " of the assumption, we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} z_j
&= z_1
&&(\because\ \blkref{def_finite_product_of_complex_numbers})\\
&= (r_1)_{\mathbb{C}}
&&(\because\ \text{the assumption with}\ j = 1\ \text{})
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`r := r_1`),
        " is what we want. Assume that it holds for ",
        math(String.raw`m`),
        ", and suppose that each ",
        math(String.raw`z_j`),
        " of ",
        math(String.raw`z_1,\dots,z_{m+1} \in \mathbb{C}`),
        " satisfies ",
        math(String.raw`z_j = (r_j)_{\mathbb{C}}`),
        " (",
        math(String.raw`r_j \in \mathbb{R}`),
        "). Applying the induction hypothesis to ",
        math(String.raw`z_1,\dots,z_m`),
        " and taking ",
        math(String.raw`s \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`\prod_{j=1}^{m} z_j = s_{\mathbb{C}}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{m+1} z_j
&= \Bigl(\prod_{j=1}^{m} z_j\Bigr)\, z_{m+1}
&&(\because\ \blkref{def_finite_product_of_complex_numbers})\\
&= s_{\mathbb{C}}\, z_{m+1}
&&(\because\ s\ \text{as chosen})\\
&= s_{\mathbb{C}}\, (r_{m+1})_{\mathbb{C}}
&&(\because\ \text{the assumption with}\ j = m+1\ \text{})\\
&= (s\, r_{m+1})_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to s,\ b \to r_{m+1}))
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`r := s\, r_{m+1} \in \mathbb{R}`),
        " (the product of ",
        math(String.raw`\mathbb{R}`),
        ") is what we want.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 が「クロネッカー積の成分は各因子の成分の積なので実」を名前だけで述べていたので、クロネッカー積の成分の実性（kronecker_of_real_entry_matrices_has_real_entries）を示すのに引けるよう足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_sum_with_single_nonzero_term",
    kind: "claim",
    title: { text: "A finite sum whose terms other than one are 0 equals that term" },
    labels: ["finite_sum_with_single_nonzero_term"],
    lean: ["Ising2D.finite_sum_with_single_nonzero_term_succ", "Ising2D.finite_sum_with_single_nonzero_term_fintype"],
    statement: [
      paragraph(["Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`z_1,\dots,z_m \in \mathbb{C}`),
        ", ",
        math(String.raw`n \in \{1,\dots,m\}`),
        ", and let ",
        math(String.raw`z_j = 0_{\mathbb{C}}`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " with ",
        math(String.raw`j \neq n`),
        ". The finite sum is that of ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and ",
        math(String.raw`0_{\mathbb{C}}`),
        " is given by the shorthand introduced in ",
        ref("inclusion_rr_to_cc"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} z_j = z_n`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We show this by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ", ",
        math(String.raw`n = 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} z_j
&= z_1
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= z_n
&&(\because\ n = 1)
\end{aligned}`),
      paragraph(["Assume that it holds for ",
        math(String.raw`m`),
        ", and let ",
        math(String.raw`z_1,\dots,z_{m+1} \in \mathbb{C}`),
        " and ",
        math(String.raw`n \in \{1,\dots,m+1\}`),
        " satisfy the assumption. When ",
        math(String.raw`n = m+1`),
        ", every ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " satisfies ",
        math(String.raw`j \neq n`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} z_j
&= \Bigl(\sum_{j=1}^{m} z_j\Bigr) + z_{m+1}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= \Bigl(\sum_{j=1}^{m} 0_{\mathbb{C}}\Bigr) + z_{m+1}
&&(\because\ j \leq m\ \text{implies}\ z_j = 0_{\mathbb{C}}\ \text{, applied to each term simultaneously})\\
&= 0_{\mathbb{C}} + z_{m+1}
&&(\because\ \blkref{finite_sum_of_complex_zeros})\\
&= z_{m+1}
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to z_{m+1}))\\
&= z_n
&&(\because\ n = m+1)
\end{aligned}`),
      paragraph(["When ",
        math(String.raw`n \in \{1,\dots,m\}`),
        ", ",
        math(String.raw`m+1 \neq n`),
        ", so ",
        math(String.raw`z_{m+1} = 0_{\mathbb{C}}`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} z_j
&= \Bigl(\sum_{j=1}^{m} z_j\Bigr) + z_{m+1}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= z_n + z_{m+1}
&&(\because\ \text{applying the induction hypothesis to}\ z_1,\dots,z_m\ \text{and}\ n\ \text{})\\
&= z_n + 0_{\mathbb{C}}
&&(\because\ z_{m+1} = 0_{\mathbb{C}})\\
&= z_n
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive identity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。site_sigma_z_product_diagonal_entry（σ_m^zσ_{m'}^z の対角成分）の証明が、行列と基底ベクトルの積の成分の和を一つの項に縮めるのに使うので足した。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: n = m+1 の鎖で左から足す 0_C を消す行の根拠を、complex_numbers_form_a_field の「加法の単位元」（右から足す z + 0_C = z しか示していない）から complex_zero_plus_is_original に替えた。式は不変。",
      ],
    },
  },
  {
    id: "calculation_formulae_027_definition_phi_polar",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/000_計算公式/026_definition_極座標表現のCCへの写像_phi_polar.typ",
      ordinal: 27,
    },
    title: {
      text: "Map from complex numbers to polar equivalence classes",
    },
    labels: ["def_phi_polar"],
    lean: ["Ising2D.phiPolar", "Ising2D.phiPolar_mk_of_pos", "Ising2D.phiPolar_mk_of_neg_of_nonneg"],
    statement: [
      paragraph(["We use the equivalence classes of ", ref("polar_equivalence_class"), ", ", ref("definition_of_sqrt_r_positive"), ", and ", ref("def_arctan"), "."]),
      paragraph([
        math(String.raw`\phi_{\mathrm{polar}} : \mathbb{C} \to (\text{polar representations})`),
        " is defined as follows.",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(x,y):=
\begin{cases}
	\left[(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\ge 0}},\arctan(y/x))\right]_{\sim} & (x>0),\\
	\left[(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\ge 0}},\arctan(y/x)+\pi)\right]_{\sim} & (x<0,\ y\ge 0),\\
	\left[(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\ge 0}},\arctan(y/x)-\pi)\right]_{\sim} & (x<0,\ y<0),\\
\left[(y,\pi/2)\right]_{\sim} & (x=0,\ y>0),\\
\left[(-y,-\pi/2)\right]_{\sim} & (x=0,\ y<0),\\
\left[(0,0)\right]_{\sim} & (x=0,\ y=0).
\end{cases}`,
      ),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calculation_formulae_028_definition_phi_cartesian",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/000_計算公式/027_definition_CCの極座標表現への写像_phi_cartesian.typ",
      ordinal: 28,
    },
    title: {
      text: "Map from polar equivalence classes to complex numbers",
    },
    labels: ["def_phi_cartesian"],
    lean: ["Ising2D.phiCartesian", "Ising2D.phiCartesian_wd", "Ising2D.phiCartesian_mk"],
    statement: [
      paragraph(["We use the relation between the quotient set of ", ref("polar_equivalence_class"), " and ", ref("angle_equivalence_class"), ". The sine and cosine needed in the formulas below are, in the current ", ref("def_sin"), " and ", ref("def_cos"), ", restricted to the principal interval. Since the extension to all of the real numbers and periodicity are not yet developed in this paper, the definition of the map below and the explanation of independence of the representative are incomplete."]),
      paragraph([
        math(String.raw`\phi_{\mathrm{cartesian}} : (\text{polar representations}) \to \mathbb{C}`),
        " is defined as follows.",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{cartesian}}([(r,\theta)]_{\sim}) := (r\cos\theta,\ r\sin\theta)`,
      ),
      paragraph([
        "The right-hand side does not depend on the choice of the representative of the equivalence class, so ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " is well-defined. Indeed,",
      ]),
      displayMath(
        String.raw`[\theta]_{\sim_{\mathrm{angle}}}=[\theta']_{\sim_{\mathrm{angle}}}
\Rightarrow \exists n\in\mathbb{Z}\ \text{s.t.}\ \theta-\theta'=2n\pi
\Rightarrow \cos\theta=\cos\theta',\ \sin\theta=\sin\theta'`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "定義の well-defined 性（代表元によらないこと）は、原文では note に置かれていたが" +
          "定義の妥当性そのものなので statement へ格上げした。",
      ],
    },
  },
  {
    id: "calculation_formulae_030_definition_first_and_second_projections",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/029_definition_第1座標と第2座標_pr1_pr2.typ", ordinal: 30 },
    title: {
      text: "First coordinate, second coordinate",
    },
    labels: ["first_and_second_projections"],
    lean: ["Ising2D.polarPr1", "Ising2D.polarPr2", "Ising2D.polarPr1_wd", "Ising2D.polarPr2_wd", "Ising2D.polarPr1_mk", "Ising2D.polarPr2_mk_of_eq_zero", "Ising2D.polarPr2_mk_of_ne_zero"],
    statement: [
      paragraph(["From the equivalence classes of ", ref("polar_equivalence_class"), ", we extract the radius and the equivalence class of angles by ", ref("angle_equivalence_class"), "."]),
      paragraph(["For ", math(String.raw`[(r,\theta)]_{\sim}\in(\text{polar representations})`), ","]),
      displayMath(
        String.raw`\operatorname{pr}_1 : (\text{polar representations})\to\mathbb{R}_{\ge 0},\quad
[(r,\theta)]_{\sim}\mapsto r`,
      ),
      displayMath(
        String.raw`\operatorname{pr}_2 : (\text{polar representations})\to(\text{angle representations}),\quad
[(r,\theta)]_{\sim}\mapsto
\begin{cases}
[0]_{\sim_{\mathrm{angle}}} & (r=0),\\
[\theta]_{\sim_{\mathrm{angle}}} & (r\ne 0).
\end{cases}`,
      ),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calculation_formulae_claim_angle_section_integer_of_zero_is_zero",
    kind: "claim",
    title: { text: "The integer of the section for the angle 0 is 0" },
    labels: ["angle_section_integer_of_zero_is_zero"],
    lean: ["Ising2D.angle_section_integer_of_zero_is_zero"],
    statement: [
      paragraph([
        ref("angle_section_existence_uniqueness"),
        " applied with ",
        math(String.raw`\theta \to 0`),
        " gives the unique ",
        math(String.raw`n \in \mathbb{Z}`),
        " satisfying ",
        math(String.raw`0 \leq 0 - 2n\pi < 2\pi`),
        ", and it is ",
        math(String.raw`n = 0`),
        ". Here the sum, the product, and the order are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ", the difference is that of ",
        ref("def_real_difference"),
        ", and ",
        math(String.raw`\pi \in \mathbb{R}`),
        " is the one in ",
        ref("pi_is_positive"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We first set the values used in the proof. From ",
        math(String.raw`0<\pi`),
        " of ",
        ref("pi_is_positive"),
        " and ",
        math(String.raw`0<2`),
        ", since in ",
        math(String.raw`\mathbb{R}`),
        " the product of positive numbers is positive (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`0<2\pi`),
        ". Also,",
      ]),
      displayMath(String.raw`\begin{aligned}
0-2\cdot 0\cdot\pi
&= 0-0\cdot\pi
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\bigr)\\
&= 0-0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to\pi)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Applying this value to ",
        math(String.raw`0\leq 0`),
        " (",
        math(String.raw`\mathbb{R}`),
        ": reflexivity of the order; ",
        ref("set_and_algebra_notation"),
        ") and ",
        math(String.raw`0<2\pi`),
        " gives ",
        math(String.raw`0\leq 0-2\cdot 0\cdot\pi<2\pi`),
        ", so ",
        math(String.raw`n=0`),
        " satisfies the condition. By the uniqueness in ",
        ref("angle_section_existence_uniqueness"),
        ", the only integer satisfying the condition for ",
        math(String.raw`\theta \to 0`),
        " is ",
        math(String.raw`0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。同じ準備（0 − 2·0·π = 0 の 3 行の鎖と 0 < 2π の地の文から θ → 0 の整数を 0 と定めること）が range_of_args_of_square_of_complex_numbers・sqrt_expansion_via_polar・inverse_of_sqrt_cc の 3 ブロックに重複していたので、1 つの主張にまとめた。Lean の具体版は無い（Lean は角度表現の切断 s_{[0,2π)} を形式化していない）。数値検証: sagemath/check/angle_section_integer_of_zero_is_zero/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_angle_section_of_zero_is_zero",
    kind: "claim",
    title: { text: "The section of the angle representation sends the equivalence class of 0 to 0" },
    labels: ["angle_section_of_zero_is_zero"],
    lean: ["Ising2D.angle_section_of_zero_is_zero"],
    statement: [
      paragraph(["For the section ",
        math(String.raw`s_{[0,2\pi)}`),
        " of ",
        ref("section_of_angle_representation"),
        ", the equality",
      ]),
      displayMath(String.raw`s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right) = 0`),
      paragraph([
        "holds. Here ",
        math(String.raw`[0]_{\sim_{\mathrm{angle}}}`),
        " is the equivalence class of ",
        ref("angle_equivalence_class"),
        ", and ",
        math(String.raw`0`),
        " on the right-hand side is ",
        math(String.raw`0`),
        " of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We first set the symbols used in the proof. Let ",
        math(String.raw`n_0 \in \mathbb{Z}`),
        " be the unique integer satisfying ",
        math(String.raw`0 \leq 0 - 2n_0\pi < 2\pi`),
        " obtained by applying ",
        ref("angle_section_existence_uniqueness"),
        " with ",
        math(String.raw`\theta \to 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)
&= 0-2n_0\pi
&&\bigl(\because\ \blkref{section_of_angle_representation}\ (\theta \to 0,\ n \to n_0)\bigr)\\
&= 0-2\cdot 0\cdot\pi
&&\bigl(\because\ \blkref{angle_section_integer_of_zero_is_zero}\ \text{:}\ n_0 = 0\bigr)\\
&= 0-0\cdot\pi
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\bigr)\\
&= 0-0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to\pi)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。range_of_args_of_square_of_complex_numbers・sqrt_expansion_via_polar の r = 0 の場合と condition_of_commutativity_of_sqrt_and_product の r_1 = 0 の場合が s_{[0,2π)}([0]) = 0 をそれぞれの準備から（condition_of_commutativity_of_sqrt_and_product は「角度切断の一意性を θ = 0, n = 0 へ当てた」の名前だけで）出していたので、1 つの主張にした。Lean の具体版は無い（Lean は角度表現の切断 s_{[0,2π)} を形式化していない）。数値検証: sagemath/check/angle_section_of_zero_is_zero/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_angle_section_integer_of_pi_is_zero",
    kind: "claim",
    title: { text: "The integer of the section for the angle π is 0" },
    labels: ["angle_section_integer_of_pi_is_zero"],
    lean: ["Ising2D.angle_section_integer_of_pi_is_zero"],
    statement: [
      paragraph([
        ref("angle_section_existence_uniqueness"),
        " applied with ",
        math(String.raw`\theta \to \pi`),
        " gives the unique ",
        math(String.raw`n \in \mathbb{Z}`),
        " satisfying ",
        math(String.raw`0 \leq \pi - 2n\pi < 2\pi`),
        ", and it is ",
        math(String.raw`n = 0`),
        ". Here the sum, the product, and the order are those of ",
        ref("set_and_algebra_notation"),
        ", the ordered field ",
        math(String.raw`\mathbb{R}`),
        ", the difference is that of ",
        ref("def_real_difference"),
        ", and ",
        math(String.raw`\pi \in \mathbb{R}`),
        " is the one in ",
        ref("pi_is_positive"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We first set the values used in the proof. From ",
        math(String.raw`0<\pi`),
        " of ",
        ref("pi_is_positive"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi
&= 0+\pi
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ 0 + x = x\ (x \to \pi)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&< \pi+\pi
&&\bigl(\because\ 0<\pi\ \text{, adding}\ \pi\ \text{to both sides; }\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\bigr)\\
&= 1\cdot\pi+1\cdot\pi
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\cdot x = x\ (x \to \pi)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ at 2 places, from the right-hand side to the left-hand side}\bigr)\\
&= (1+1)\,\pi
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2\pi
&&\bigl(\because\ \blkref{def_real_two}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Also,",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi-2\cdot 0\cdot\pi
&= \pi-0\cdot\pi
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\bigr)\\
&= \pi-0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to\pi)\bigr)\\
&= \pi
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \pi)\bigr)
\end{aligned}`),
      paragraph([
        "holds. From ",
        math(String.raw`0<\pi`),
        " we have ",
        math(String.raw`0\leq\pi`),
        " (the order of ",
        math(String.raw`\mathbb{R}`),
        "; ",
        ref("set_and_algebra_notation"),
        "). Applying the above value ",
        math(String.raw`\pi-2\cdot 0\cdot\pi=\pi`),
        " to ",
        math(String.raw`0\leq\pi`),
        " and the above ",
        math(String.raw`\pi<2\pi`),
        " gives ",
        math(String.raw`0\leq \pi-2\cdot 0\cdot\pi<2\pi`),
        ", so ",
        math(String.raw`n=0`),
        " satisfies the condition. By the uniqueness in ",
        ref("angle_section_existence_uniqueness"),
        ", the only integer satisfying the condition for ",
        math(String.raw`\theta \to \pi`),
        " is ",
        math(String.raw`0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。relation_of_gamma_2_theta_tilde の準備の地の文が、0 < π だけを根拠に角度 0 と π の整数がどちらも 0 であるとしていた（π < 2π と π − 2·0·π = π が書かれていなかった）ので、角度 π の側を 1 つの主張にした（角度 0 の側は angle_section_integer_of_zero_is_zero）。Lean の具体版は無い（Lean は角度表現の切断 s_{[0,2π)} を形式化していない）。数値検証: sagemath/check/angle_section_integer_of_pi_is_zero/。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p51d)。「ℝ で 1 + 1 = 2」の名前だけの根拠の件）: 準備の π < 2π の鎖の最後の行 (1+1)π = 2π の根拠「ℝ で 1 + 1 = 2」は名前だけだったので、def_real_two を右辺から左辺へ当てる参照に替えた（式の両端と主張は不変）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く行に、使った形と代入が書かれていない、または形が参照の後ろに置かれていたので、multiplicative_group_of_cc・monoid_of_polar_representation の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: π = 0 + π（0 + x = x の x → π を右辺から左辺へ）と π + π = 1·π + 1·π（1·x = x の x → π を 2 箇所へ、右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
]);
