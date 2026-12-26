import { defineBlocks, paragraph, math, displayMath, ref } from "../schema.ts";

const SRC = "structured-latex/content/012_free_energy.ts";

export default defineBlocks([
  {
    id: "heading_free_energy",
    kind: "heading",
    level: 2,
    origin: { path: SRC, ordinal: 1 },
    title: { text: "Convergence of averages over equally spaced points to the integral" },
    labels: [],
  },

  {
    id: "freeenergy_004_theorem_riemann_sum_to_integral",
    kind: "theorem",
    origin: { path: SRC, ordinal: 6 },
    title: { text: "Averages over equally spaced points converge to the integral" },
    labels: ["riemann_sum_to_integral"],
    lean: ["Ising2D.riemann_sum_to_integral", "Ising2D.riemann_sum_to_integral_error", "Ising2D.continuityModulus_well_defined_nonneg", "Ising2D.continuityModulus_tendsto_zero","Ising2D.riemann_sum_to_integral_indep_delta"],
    symbolUses: [{ from: "real_cos_sin_and_pi_used_without_proof", tex: String.raw`\pi`, lean: "Real.pi" }],
    statement: [
      paragraph([
        "In what follows, we use the following as an external premise. A continuous real function ",
        math(String.raw`g`),
        " on a bounded closed interval ",
        math(String.raw`[a,b] \subset \mathbb{R}`),
        " is uniformly continuous. That is, for every ",
        math(String.raw`\epsilon \in \mathbb{R}_{>0}`),
        " there exists ",
        math(String.raw`\eta \in \mathbb{R}_{>0}`),
        " such that, if ",
        math(String.raw`s,t \in [a,b]`),
        " and ",
        math(String.raw`|s-t| \leq \eta`),
        ", then ",
        math(String.raw`|g(s)-g(t)| \leq \epsilon`),
        ".",
      ]),
      paragraph(["We also use, as basic properties of the integral, the Riemann integrability of a continuous real function on a bounded closed interval, the linearity and the additivity over intervals of the integral, the integral of a constant, and the fact that the absolute value of an integral is at most the product of the length of the interval and the supremum of the absolute value of the function."]),
      paragraph(["Since this claim deals with integrals, suprema, and limits, all numbers that appear are elements of ", math(String.raw`\mathbb{R}`), " (escape to ", math(String.raw`\mathbb{R}`), "; the existence of suprema uses the completeness of ", math(String.raw`\mathbb{R}`), ", and the choice of integers uses the Archimedean property of ", math(String.raw`\mathbb{R}`), ")."]),
      paragraph([
        "For a sequence of real numbers ",
        math(String.raw`(c_M)_{M \in \mathbb{Z}_{\geq 1}}`),
        " and ",
        math(String.raw`L \in \mathbb{R}`),
        ", ",
        math(String.raw`\lim_{M\to\infty} c_M = L`),
        " means that for every ",
        math(String.raw`\epsilon \in \mathbb{R}_{>0}`),
        " there exists ",
        math(String.raw`N \in \mathbb{Z}_{\geq 1}`),
        " such that, if ",
        math(String.raw`M \geq N`),
        ", then ",
        math(String.raw`|c_M - L| \leq \epsilon`),
        ".",
      ]),
      paragraph([
        "Let ",
        math(String.raw`g : \mathbb{R} \to \mathbb{R}`),
        " be a continuous function, and fix ",
        math(String.raw`\delta \in [0,1]`),
        " (**periodicity is not assumed**). ",
        math(String.raw`\pi`),
        " is the number pi of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ". For ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", set",
      ]),
      displayMath(
        String.raw`t^{(M)}_\mu := \frac{2\pi(\mu-\delta)}{M} \in \mathbb{R} \qquad (\mu \in \{1,\dots,M\})`,
      ),
      paragraph([". Then"]),
      displayMath(
        String.raw`\lim_{M\to\infty} \frac{1}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right)
= \frac{1}{2\pi}\int_{0}^{2\pi} g(t)\,dt`,
      ),
      paragraph([
        "holds. More precisely, for ",
        math(String.raw`h \in \mathbb{R}_{>0}`),
        ", if we set the modulus of continuity of ",
        math(String.raw`g`),
        " on ",
        math(String.raw`[0,2\pi]`),
        " to be",
      ]),
      displayMath(
        String.raw`\omega(h) := \sup\left\{\,|g(s)-g(t)| \ \middle|\ s,t \in [0,2\pi],\ |s-t| \leq h \,\right\}`,
      ),
      paragraph([
        ", then ",
        math(String.raw`\omega(h)`),
        " is determined as an element of ",
        math(String.raw`\mathbb{R}_{\geq 0}`),
        ", and",
      ]),
      displayMath(
        String.raw`\left|\frac{1}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right)
- \frac{1}{2\pi}\int_{0}^{2\pi} g(t)\,dt\right|
\ \leq\ \omega\!\left(\frac{2\pi}{M}\right)`,
      ),
      paragraph([
        "holds, and ",
        math(String.raw`\omega(h) \to 0\ (h \to +0)`),
        " (for every ",
        math(String.raw`\epsilon \in \mathbb{R}_{>0}`),
        " there exists ",
        math(String.raw`\eta \in \mathbb{R}_{>0}`),
        " such that, if ",
        math(String.raw`0 < h \leq \eta`),
        ", then ",
        math(String.raw`0 \leq \omega(h) \leq \epsilon`),
        ").",
      ]),
      paragraph([
        "In particular, the limit has the same value both for ",
        math(String.raw`\delta = 0`),
        " (the integer points ",
        math(String.raw`2\pi\mu/M`),
        ") and for ",
        math(String.raw`\delta = 1/2`),
        " (the half-integer points ",
        math(String.raw`2\pi(\mu-\tfrac12)/M`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Step 0 (division into intervals). Since ",
        math(String.raw`g`),
        " is continuous on ",
        math(String.raw`\mathbb{R}`),
        ", it is in particular continuous on the bounded closed interval ",
        math(String.raw`[0,2\pi]`),
        ", and by the basic properties of the integral, ",
        math(String.raw`\int_0^{2\pi}g(t)\,dt \in \mathbb{R}`),
        " is determined. Fix ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        " and set",
      ]),
      displayMath(
        String.raw`x_\nu := \frac{2\pi\nu}{M} \in \mathbb{R} \quad (\nu \in \{0,\dots,M\}),\qquad
I_\mu := \left[x_{\mu-1},\ x_\mu\right] \subset \mathbb{R} \quad (\mu \in \{1,\dots,M\})`,
      ),
      paragraph([". We check the endpoints and the lengths of the intervals."]),
      displayMath(
        String.raw`\begin{aligned}
x_0&=\frac{2\pi\cdot0}{M}
&&\left(\because\ x_\nu\text{: definition}\right)\\
&=0
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\text{. }\blkref{real_times_zero_is_zero}\right),\\[4pt]
x_M&=\frac{2\pi M}{M}
&&\left(\because\ x_\nu\text{: definition}\right)\\
&=2\pi
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right),\\[4pt]
x_\mu-x_{\mu-1}&=\frac{2\pi\mu}{M}-\frac{2\pi(\mu-1)}{M}
&&\left(\because\ x_\nu\text{: definition}\right)\\
&=\frac{2\pi}{M}
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\text{. }\blkref{inclusion_zz_to_rr_preserves_difference}\text{, }\blkref{inclusion_zz_to_rr_of_one}\right).
\end{aligned}`,
      ),
      paragraph([
        "We define the length of an interval as the right endpoint minus the left endpoint, and write ",
        math(String.raw`\operatorname{len}(I_\mu) := x_\mu - x_{\mu-1}`),
        ". Hence ",
        math(String.raw`\operatorname{len}(I_\mu) = 2\pi/M > 0`),
        " (",
        math(String.raw`0 < \pi`),
        " is ",
        ref("pi_is_positive"), " and ", ref("real_product_of_positives_is_positive"),
        "), and the right endpoint ",
        math(String.raw`x_\mu`),
        " of ",
        math(String.raw`I_\mu`),
        " is the same point as the left endpoint of ",
        math(String.raw`I_{\mu+1}`),
        " (",
        math(String.raw`\mu \in \{1,\dots,M-1\}`),
        "). Using these, we split the integral into integrals over the individual intervals.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\int_0^{2\pi} g(t)\,dt
&=\int_{x_0}^{x_M} g(t)\,dt
&&\left(\because\ x_0=0,\ x_M=2\pi\right)\\
&=\sum_{\mu=1}^{M}\int_{x_{\mu-1}}^{x_\mu} g(t)\,dt
&&\left(\because\ x_\mu-x_{\mu-1}=2\pi/M>0\ \text{gives }x_0<x_1<\dots<x_M\text{; additivity over intervals from the basic properties of the integral}\right)\\
&=\sum_{\mu=1}^{M}\int_{I_\mu} g(t)\,dt
&&\left(\because\ I_\mu\text{: definition}\right).
\end{aligned}`,
      ),
      paragraph([
        "We check ",
        math(String.raw`I_\mu \subset [0,2\pi]`),
        " at both endpoints (using ",
        math(String.raw`2\pi/M > 0`),
        ", ",
        math(String.raw`0 \leq \mu-1`),
        ", and ",
        math(String.raw`\mu \leq M`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0&=\frac{2\pi}{M}\cdot 0
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right)\\
&\leq\frac{2\pi}{M}(\mu-1)
&&\left(\because\ 0\leq\mu-1\text{ with both sides multiplied by }2\pi/M\text{, which is positive}\right)\\
&=x_{\mu-1}
&&\left(\because\ x_\nu\text{: definition, and }\blkref{inclusion_zz_to_rr_preserves_difference}\right),\\[4pt]
x_\mu&=\frac{2\pi}{M}\mu
&&\left(\because\ x_\nu\text{: definition}\right)\\
&\leq\frac{2\pi}{M}M
&&\left(\because\ \mu\leq M\text{ with both sides multiplied by }2\pi/M\text{, which is positive}\right)\\
&=2\pi
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right).
\end{aligned}`,
      ),
      paragraph([
        "Step 1 (the modulus of continuity is determined as a real number). Applying uniform continuity with ",
        math(String.raw`\epsilon = 1`),
        " to ",
        math(String.raw`g`),
        " on ",
        math(String.raw`[0,2\pi]`),
        ", take ",
        math(String.raw`\eta_1 \in \mathbb{R}_{>0}`),
        " (taking the positive number in the definition of uniform continuity to be 1; ", ref("real_zero_less_than_one"), ")",
        " such that, if ",
        math(String.raw`s',t' \in [0,2\pi]`),
        " and ",
        math(String.raw`|s'-t'| \leq \eta_1`),
        ", then ",
        math(String.raw`|g(s')-g(t')| \leq 1`),
        ". By the Archimedean property of ",
        math(String.raw`\mathbb{R}`),
        ", take ",
        math(String.raw`K \in \mathbb{Z}_{\geq 1}`),
        " such that ",
        math(String.raw`K\eta_1 \geq 2\pi`),
        ". Take ",
        math(String.raw`s,t \in [0,2\pi]`),
        ". First we show ",
        math(String.raw`|t-s| \leq 2\pi`),
        " by splitting into the cases ",
        math(String.raw`s \leq t`),
        " and ",
        math(String.raw`t < s`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&s\leq t\text{ (case)}:\\
|t-s|&=t-s
&&\left(\because\ t-s\geq0\right)\\
&\leq2\pi-s
&&\left(\because\ t\leq2\pi\right)\\
&\leq2\pi-0
&&\left(\because\ 0\leq s\right)\\
&=2\pi
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right),\\[4pt]
&t<s\text{ (case)}:\\
|t-s|&=s-t
&&\left(\because\ t-s<0\right)\\
&\leq2\pi-t
&&\left(\because\ s\leq2\pi\right)\\
&\leq2\pi-0
&&\left(\because\ 0\leq t\right)\\
&=2\pi
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right).
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`j \in \{0,\dots,K\}`),
        ", set ",
        math(String.raw`u_j := \left(1-\tfrac{j}{K}\right)s + \tfrac{j}{K}\,t \in \mathbb{R}`),
        ". With ",
        math(String.raw`0 \leq 1-\tfrac{j}{K}`),
        " (by ", ref("inclusion_zz_to_rr_is_monotone_on_nonnegatives"), ")",
        " and ",
        math(String.raw`0 \leq \tfrac{j}{K}`),
        ", multiplying each side of ",
        math(String.raw`0 \leq s \leq 2\pi`),
        " and of ",
        math(String.raw`0 \leq t \leq 2\pi`),
        " by a nonnegative number, we obtain, as a preparation,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(1-\tfrac{j}{K}\right)0&\leq\left(1-\tfrac{j}{K}\right)s\leq\left(1-\tfrac{j}{K}\right)2\pi
&&\left(\because\ 0\leq s\leq2\pi\text{ with each side multiplied by }1-\tfrac{j}{K}\text{, which is nonnegative}\right),\\
\tfrac{j}{K}\,0&\leq\tfrac{j}{K}\,t\leq\tfrac{j}{K}\,2\pi
&&\left(\because\ 0\leq t\leq2\pi\text{ with each side multiplied by }\tfrac{j}{K}\text{, which is nonnegative}\right)
\end{aligned}`,
      ),
      paragraph([". Using these, we show ", math(String.raw`u_j \in [0,2\pi]`), "."]),
      displayMath(
        String.raw`\begin{aligned}
0&=\left(1-\tfrac{j}{K}\right)0+\tfrac{j}{K}\,0
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right)\\
&\leq\left(1-\tfrac{j}{K}\right)s+\tfrac{j}{K}\,0
&&\left(\because\ \text{the left inequality in the first line of the preparation with }\tfrac{j}{K}\,0\text{ added to both sides}\right)\\
&\leq\left(1-\tfrac{j}{K}\right)s+\tfrac{j}{K}\,t
&&\left(\because\ \text{the left inequality in the second line of the preparation with }\left(1-\tfrac{j}{K}\right)s\text{ added to both sides}\right)\\
&=u_j
&&\left(\because\ u_j\text{: definition}\right),\\[4pt]
u_j&=\left(1-\tfrac{j}{K}\right)s+\tfrac{j}{K}\,t
&&\left(\because\ u_j\text{: definition}\right)\\
&\leq\left(1-\tfrac{j}{K}\right)2\pi+\tfrac{j}{K}\,t
&&\left(\because\ \text{the right inequality in the first line of the preparation with }\tfrac{j}{K}\,t\text{ added to both sides}\right)\\
&\leq\left(1-\tfrac{j}{K}\right)2\pi+\tfrac{j}{K}\,2\pi
&&\left(\because\ \text{the right inequality in the second line of the preparation with }\left(1-\tfrac{j}{K}\right)2\pi\text{ added to both sides}\right)\\
&=2\pi
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right).
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`j \in \{0,\dots,K-1\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|u_{j+1}-u_j|&=\left|\frac{t-s}{K}\right|
&&\left(\because\ u_j\text{: definition, and }\mathbb{R}\text{: arithmetic operations}\right)\\
&=\frac{|t-s|}{K}
&&\left(\because\ K>0\text{, absolute value of a quotient. }\blkref{real_abs_of_product}\right)\\
&\leq\frac{2\pi}{K}
&&\left(\because\ |t-s|\leq2\pi\text{ with both sides divided by }K\text{, which is positive}\right)\\
&\leq\eta_1
&&\left(\because\ 2\pi\leq K\eta_1\text{ with both sides divided by }K\text{, which is positive}\right)
\end{aligned}`,
      ),
      paragraph([", and since ", math(String.raw`u_0 = s`), " (", ref("real_minus_zero_is_self"), ", ", ref("real_zero_times_is_zero"), ")", " and ", math(String.raw`u_K = t`), ","]),
      displayMath(
        String.raw`\begin{aligned}
|g(t)-g(s)|&=\left|\sum_{j=0}^{K-1}\bigl(g(u_{j+1})-g(u_j)\bigr)\right|
&&\left(\because\ \text{telescoping sum}\right)\\
&\leq\sum_{j=0}^{K-1}\bigl|g(u_{j+1})-g(u_j)\bigr|
&&\left(\because\ \text{triangle inequality}\text{. }\blkref{finite_sum_of_real_numbers_triangle_inequality}\right)\\
&\leq\sum_{j=0}^{K-1}1
&&\left(\because\ u_j,u_{j+1}\in[0,2\pi],\ |u_{j+1}-u_j|\leq\eta_1\text{ and the choice of }\eta_1\text{ above}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}\right)\\
&=K
&&\left(\because\ 1\text{ summed }K\text{ times}\text{. }\blkref{finite_sum_of_constant_real_number}\right).
\end{aligned}`,
      ),
      paragraph([
        "Hence the set in the definition of ",
        math(String.raw`\omega(h)`),
        " is bounded above by ",
        math(String.raw`K`),
        ". When ",
        math(String.raw`s = t = 0`),
        ", ",
        math(String.raw`|g(0)-g(0)| = 0`),
        ", so this set has ",
        math(String.raw`0`),
        " as an element and is nonempty. By the existence of suprema (the completeness of ",
        math(String.raw`\mathbb{R}`),
        "), ",
        math(String.raw`\omega(h) \in \mathbb{R}`),
        " is determined, and since a supremum is at least any element and at most any upper bound, ",
        math(String.raw`0 \leq \omega(h) \leq K`),
        ".",
      ]),
      paragraph([
        "Step 2 (the representative points lie in the intervals). Let ",
        math(String.raw`\mu \in \{1,\dots,M\}`),
        ". From ",
        math(String.raw`\delta \in [0,1]`),
        ", we have ",
        math(String.raw`0 \leq 1-\delta \leq 1`),
        ". Using ",
        math(String.raw`2\pi/M > 0`),
        ", we obtain, as a preparation,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0&\leq\frac{2\pi}{M}(1-\delta)
&&\left(\because\ 0\leq1-\delta\text{ with both sides multiplied by }2\pi/M\text{, which is positive}\right),\\
\frac{2\pi}{M}(1-\delta)&\leq\frac{2\pi}{M}
&&\left(\because\ 1-\delta\leq1\text{ with both sides multiplied by }2\pi/M\text{, which is positive}\right)
\end{aligned}`,
      ),
      paragraph([
        ". Using these, we estimate the representative point from the left and from the right.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x_{\mu-1}
&=x_{\mu-1}+0
&&\left(\because\ \mathbb{R}\text{: additive identity}\right)\\
&\leq x_{\mu-1}+\frac{2\pi}{M}(1-\delta)
&&\left(\because\ \text{the first inequality of the preparation with }x_{\mu-1}\text{ added to both sides}\right)\\
&=\frac{2\pi(\mu-1)}{M}+\frac{2\pi}{M}(1-\delta)
&&\left(\because\ x_\nu\text{: definition}\right)\\
&=\frac{2\pi(\mu-\delta)}{M}
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\text{. }\blkref{inclusion_zz_to_rr_preserves_difference}\text{, }\blkref{inclusion_zz_to_rr_of_one}\right)\\
&=t^{(M)}_\mu
&&\left(\because\ t^{(M)}_\mu\text{: definition}\right),\\[4pt]
t^{(M)}_\mu&=\frac{2\pi(\mu-\delta)}{M}
&&\left(\because\ t^{(M)}_\mu\text{: definition}\right)\\
&=\frac{2\pi(\mu-1)}{M}+\frac{2\pi}{M}(1-\delta)
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\text{. }\blkref{inclusion_zz_to_rr_preserves_difference}\text{, }\blkref{inclusion_zz_to_rr_of_one}\right)\\
&=x_{\mu-1}+\frac{2\pi}{M}(1-\delta)
&&\left(\because\ x_\nu\text{: definition}\right)\\
&\leq x_{\mu-1}+\frac{2\pi}{M}
&&\left(\because\ \text{the second inequality of the preparation with }x_{\mu-1}\text{ added to both sides}\right)\\
&=x_\mu
&&\left(\because\ \text{Step 0: }x_\mu-x_{\mu-1}=2\pi/M\right).
\end{aligned}`,
      ),
      paragraph([
        "That is, ",
        math(String.raw`t^{(M)}_\mu \in I_\mu`),
        ", and from ",
        math(String.raw`I_\mu \subset [0,2\pi]`),
        " in Step 0, ",
        math(String.raw`t^{(M)}_\mu \in [0,2\pi]`),
        ". We estimate its distance from ",
        math(String.raw`t \in I_\mu`),
        " by splitting into the cases ",
        math(String.raw`t \geq t^{(M)}_\mu`),
        " and ",
        math(String.raw`t < t^{(M)}_\mu`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&t\geq t^{(M)}_\mu\text{ (case)}:\\
\left|t-t^{(M)}_\mu\right|&=t-t^{(M)}_\mu
&&\left(\because\ t-t^{(M)}_\mu\geq0\right)\\
&\leq x_\mu-t^{(M)}_\mu
&&\left(\because\ t\leq x_\mu\ (t\in I_\mu)\right)\\
&\leq x_\mu-x_{\mu-1}
&&\left(\because\ x_{\mu-1}\leq t^{(M)}_\mu\ (t^{(M)}_\mu\in I_\mu)\right)\\
&=\frac{2\pi}{M}
&&\left(\because\ \text{Step 0}\right),\\[4pt]
&t< t^{(M)}_\mu\text{ (case)}:\\
\left|t-t^{(M)}_\mu\right|&=t^{(M)}_\mu-t
&&\left(\because\ t-t^{(M)}_\mu<0\right)\\
&\leq x_\mu-t
&&\left(\because\ t^{(M)}_\mu\leq x_\mu\ (t^{(M)}_\mu\in I_\mu)\right)\\
&\leq x_\mu-x_{\mu-1}
&&\left(\because\ x_{\mu-1}\leq t\ (t\in I_\mu)\right)\\
&=\frac{2\pi}{M}
&&\left(\because\ \text{Step 0}\right).
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (error on each interval). Fix ",
        math(String.raw`\mu \in \{1,\dots,M\}`),
        ". If ",
        math(String.raw`t \in I_\mu`),
        ", then since ",
        math(String.raw`t \in [0,2\pi]`),
        " (",
        math(String.raw`I_\mu \subset [0,2\pi]`),
        " in Step 0), ",
        math(String.raw`t^{(M)}_\mu \in [0,2\pi]`),
        " (Step 2), and ",
        math(String.raw`\left|t-t^{(M)}_\mu\right| \leq 2\pi/M`),
        " (Step 2), ",
        math(String.raw`\left|g(t)-g\!\left(t^{(M)}_\mu\right)\right|`),
        " is an element of the set in the definition of ",
        math(String.raw`\omega(2\pi/M)`),
        ", and is at most ",
        math(String.raw`\omega(2\pi/M)`),
        " (determined as a real number in Step 1). When ",
        math(String.raw`t = t^{(M)}_\mu \in I_\mu`),
        ", the value is ",
        math(String.raw`0`),
        ", so the set ",
        math(String.raw`\left\{\left|g(t)-g\!\left(t^{(M)}_\mu\right)\right| \ \middle|\ t \in I_\mu\right\}`),
        " is nonempty; by the existence of suprema, ",
        math(String.raw`\sup_{t\in I_\mu}\left|g(t)-g\!\left(t^{(M)}_\mu\right)\right| \in \mathbb{R}`),
        " is determined, and since a supremum is at most any upper bound, it is at most ",
        math(String.raw`\omega(2\pi/M)`),
        ". Also, by the integral of a constant from the basic properties of the integral and by ",
        math(String.raw`\operatorname{len}(I_\mu) = 2\pi/M`),
        " in Step 0, ",
        math(String.raw`\int_{I_\mu} g\!\left(t^{(M)}_\mu\right)dt = \dfrac{2\pi}{M}\,g\!\left(t^{(M)}_\mu\right)`),
        ". We estimate the error on each interval in a single chain.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\left|\int_{I_\mu}g(t)\,dt-\frac{2\pi}{M}g\!\left(t^{(M)}_\mu\right)\right|\\
={}&\left|\int_{I_\mu}g(t)\,dt-\int_{I_\mu}g\!\left(t^{(M)}_\mu\right)dt\right|
&&\left(\because\ \text{integral of a constant, from the basic properties of the integral}\right)\\
={}&\left|\int_{I_\mu}\left(g(t)-g\!\left(t^{(M)}_\mu\right)\right)dt\right|
&&\left(\because\ \text{linearity of the integral}\right)\\
\leq{}&\frac{2\pi}{M}\sup_{t\in I_\mu}\left|g(t)-g\!\left(t^{(M)}_\mu\right)\right|
&&\left(\because\ \left|\int_If\right|\leq \operatorname{len}(I)\sup_I|f|\text{ with }f:=g-g\!\left(t^{(M)}_\mu\right),\ I:=I_\mu,\ \operatorname{len}(I_\mu)=\tfrac{2\pi}{M}\text{ substituted}\right)\\
\leq{}&\frac{2\pi}{M}\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \text{the supremum above is at most }\omega(2\pi/M)\text{; multiply both sides by }\tfrac{2\pi}{M}\text{, which is positive}\right).
\end{aligned}`,
      ),
      paragraph(["Step 4 (total sum). We estimate the error over all the intervals in a single chain."]),
      displayMath(
        String.raw`\begin{aligned}
&\left|\int_0^{2\pi} g(t)\,dt - \frac{2\pi}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right)\right|\\
={}&\left|\sum_{\mu=1}^{M}\int_{I_\mu}g(t)\,dt - \frac{2\pi}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right)\right|
&&\left(\because\ \text{the equation in Step 0 that splits the integral interval by interval}\right)\\
={}&\left|\sum_{\mu=1}^{M}\int_{I_\mu}g(t)\,dt - \sum_{\mu=1}^{M}\frac{2\pi}{M}\,g\!\left(t^{(M)}_\mu\right)\right|
&&\left(\because\ \text{distributivity}\text{. }\blkref{finite_sum_of_real_scalar_multiples}\right)\\
={}&\left|\sum_{\mu=1}^{M}\left(\int_{I_\mu}g(t)\,dt - \frac{2\pi}{M}\,g\!\left(t^{(M)}_\mu\right)\right)\right|
&&\left(\because\ \text{the difference of sums is the sum of differences}\text{. }\blkref{finite_sum_of_real_differences}\right)\\
\leq{}&\sum_{\mu=1}^{M}\left|\int_{I_\mu}g(t)\,dt - \frac{2\pi}{M}\,g\!\left(t^{(M)}_\mu\right)\right|
&&\left(\because\ \text{triangle inequality}\text{. }\blkref{finite_sum_of_real_numbers_triangle_inequality}\right)\\
\leq{}&\sum_{\mu=1}^{M}\frac{2\pi}{M}\,\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \text{the estimate of Step 3}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}\right)\\
={}&M\cdot\frac{2\pi}{M}\,\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \mu\text{-independent identical term summed }M\text{ times}\text{. }\blkref{finite_sum_of_constant_real_number}\right)\\
={}&2\pi\,\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right).
\end{aligned}`,
      ),
      paragraph(["Step 5 (estimate of the claim). We estimate starting from the left-hand side of the claim."]),
      displayMath(
        String.raw`\begin{aligned}
&\left|\frac{1}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right) - \frac{1}{2\pi}\int_{0}^{2\pi} g(t)\,dt\right|\\
={}&\left|\frac{1}{2\pi}\cdot\frac{2\pi}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right) - \frac{1}{2\pi}\int_{0}^{2\pi} g(t)\,dt\right|
&&\left(\because\ \tfrac{1}{M}=\tfrac{1}{2\pi}\cdot\tfrac{2\pi}{M}\right)\\
={}&\left|\frac{1}{2\pi}\left(\frac{2\pi}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right) - \int_{0}^{2\pi} g(t)\,dt\right)\right|
&&\left(\because\ \text{distributivity}\right)\\
={}&\frac{1}{2\pi}\left|\frac{2\pi}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right) - \int_{0}^{2\pi} g(t)\,dt\right|
&&\left(\because\ |cy|=c|y|\ (c=\tfrac{1}{2\pi}>0)\text{. }\blkref{real_abs_of_product}\right)\\
={}&\frac{1}{2\pi}\left|\int_{0}^{2\pi} g(t)\,dt - \frac{2\pi}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right)\right|
&&\left(\because\ |-y|=|y|\right)\\
\leq{}&\frac{1}{2\pi}\cdot2\pi\,\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \text{the estimate of Step 4 with both sides multiplied by }\tfrac{1}{2\pi}\text{, which is positive. }\blkref{real_inverse_of_positive_is_positive}\right)\\
={}&\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right).
\end{aligned}`,
      ),
      paragraph([
        "Step 6 (convergence). Take an arbitrary ",
        math(String.raw`\epsilon \in \mathbb{R}_{>0}`),
        ". Applying uniform continuity to ",
        math(String.raw`g`),
        " on ",
        math(String.raw`[0,2\pi]`),
        ", take ",
        math(String.raw`\eta_0 \in \mathbb{R}_{>0}`),
        " such that, if ",
        math(String.raw`s,t \in [0,2\pi]`),
        " and ",
        math(String.raw`|s-t| \leq \eta_0`),
        ", then ",
        math(String.raw`|g(s)-g(t)| \leq \epsilon`),
        ". If ",
        math(String.raw`0 < h \leq \eta_0`),
        ", then all the elements ",
        math(String.raw`|g(s)-g(t)|`),
        " (",
        math(String.raw`|s-t| \leq h \leq \eta_0`),
        ") of the set in the definition of ",
        math(String.raw`\omega(h)`),
        " are at most ",
        math(String.raw`\epsilon`),
        ", so, since a supremum is at most any upper bound, and by Step 1, we have ",
        math(String.raw`0 \leq \omega(h) \leq \epsilon`),
        ". This shows ",
        math(String.raw`\omega(h) \to 0\ (h \to +0)`),
        ". Next, set ",
        math(String.raw`N := \lfloor 2\pi/\eta_0 \rfloor + 1 \in \mathbb{Z}_{\geq 1}`),
        " (",
        math(String.raw`\lfloor y \rfloor`),
        " is the largest integer less than or equal to ",
        math(String.raw`y`),
        "; it is determined by the Archimedean property of ",
        math(String.raw`\mathbb{R}`),
        "). For ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        " with ",
        math(String.raw`M \geq N`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
M&\geq\left\lfloor\frac{2\pi}{\eta_0}\right\rfloor+1
&&\left(\because\ M\geq N\text{ and }N\text{: definition}\right)\\
&>\frac{2\pi}{\eta_0}
&&\left(\because\ y<\lfloor y\rfloor+1\right),\\[4pt]
\frac{2\pi}{M}&=\frac{\eta_0}{M}\cdot\frac{2\pi}{\eta_0}
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right)\\
&<\frac{\eta_0}{M}\cdot M
&&\left(\because\ \tfrac{2\pi}{\eta_0}<M\text{ with both sides multiplied by }\tfrac{\eta_0}{M}\text{, which is positive}\right)\\
&=\eta_0
&&\left(\because\ \mathbb{R}\text{: arithmetic operations}\right)
\end{aligned}`,
      ),
      paragraph(["; therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\left|\frac{1}{M}\sum_{\mu=1}^{M} g\!\left(t^{(M)}_\mu\right)
- \frac{1}{2\pi}\int_{0}^{2\pi} g(t)\,dt\right|
&\leq\omega\!\left(\frac{2\pi}{M}\right)
&&\left(\because\ \text{the estimate of Step 5}\right)\\
&\leq\epsilon
&&\left(\because\ 0<2\pi/M<\eta_0\text{ and the estimate of }\omega\text{ above}\right).
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\epsilon \in \mathbb{R}_{>0}`),
        " was arbitrary, the limit in the claim holds in the sense of the definition of the limit given before the claim. The value of the limit is unique by ", ref("scalar_limit_is_unique"), ", so it is the same for every value of ", math(String.raw`\delta`), ".",
      ]),
      paragraph([
        "(In the proof, the only property of ",
        math(String.raw`g`),
        " that we used is continuity on the bounded closed interval ",
        math(String.raw`[0,2\pi]`),
        ". When ",
        math(String.raw`\delta = 0`),
        ", the representative point ",
        math(String.raw`t^{(M)}_M = 2\pi`),
        " is the right endpoint of the interval ",
        math(String.raw`I_M`),
        ", and when ",
        math(String.raw`\delta = 1`),
        ", ",
        math(String.raw`t^{(M)}_1 = 0`),
        " is the left endpoint of ",
        math(String.raw`I_1`),
        "; both belong to ",
        math(String.raw`[0,2\pi]`),
        ", so the estimate of Step 3 goes through as it is. The need to compare ",
        math(String.raw`g(2\pi)`),
        " and ",
        math(String.raw`g(0)`),
        " never arises.)",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "delta ∈ [0,1] を許すことで、整数点（delta = 0、V^{(-)} セクター）と半整数点（delta = 1/2、V^{(+)} セクター）の両方を 1 つの主張で扱える。どちらでも極限が同じであることが、熱力学極限でセクターの区別が消える理由である。",
        "2026-11-01: SageMath の検算（sagemath/check/riemann_sum_to_integral/）を付けるにあたり、ω(h) が実数として定まること（定義の集合が上に有界）を一様連続性から示す段を足し、I_μ ⊂ [0,2π]、t ∈ I_μ と代表点の距離、主張の評価（2π で割る段）を (∵) 付きの鎖にした。現れる数が ℝ の元であること（積分・上限・極限のための ℝ への脱出）を主張に書いた。",
        "収束の速さは γ の連続度に支配される。臨界点（sinh 2K_1 sinh 2K_2 = 1）では γ(θ) が θ = 0 の近くで |θ| のオーダーでしか小さくならず、連続度が Lipschitz より悪くなるため収束が遅い。数値でも臨界点だけ収束が遅いことを確認している（sagemath/check/045_claim_free_energy/check_02_riemann_sum.sage）。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: π を real_cos_sin_and_pi_used_without_proof の円周率と書き、len(I_μ) = 2π/M > 0 の根拠に pi_is_positive を足した。",
      ],
    },
  },
]);
