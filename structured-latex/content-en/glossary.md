# 用語集（本文の英訳の訳語）

本文（`structured-latex/content/`）を英語版（`structured-latex/content-en/`）へ訳すときの訳語の正本である。
同じ日本語の語は、どの章でもここに書いた英語にする。ここに無い語を訳して、二つ以上の章で使うことになったら、ここへ足してから使う。

## 決め方

- 一つの日本語の語に、英語を一つだけ決める。本文が同じものを二つの日本語で書いている語（「交換律」と「可換律」、「正則」と「可逆」など）は、同じ英語にする。
- 分野の語（転送行列、分配関数、Jordan–Wigner 変換など）は、Schultz–Mattis–Lieb 1964（以下 SML）と Kaufman 1949 の英語に合わせる。
  [docs/research/schultz-mattis-lieb-1964.md](../../docs/research/schultz-mattis-lieb-1964.md) と [docs/research/kaufman-1949.md](../../docs/research/kaufman-1949.md) が英語のまま記録しているのは、
  二つの論文の題と SML の節の題だけである。欄「出典」の SML・Kaufman は、その題に現れる語である。
  空欄の語は、二つの論文の本文での英語を確かめておらず、数学と統計力学の教科書の標準的な英語から選んだ。
  原著の本文を読めたら確かめ、違えば直す（Kaufman は原著の第1節と二次文献しか読めていない。kaufman-1949.md の「書誌情報と、本文をどこから読んだか」）。
- 本文だけが使う語（準備、中間目標、脱出など）は、本文での使い方から決め、使い方を欄「注」に書く。
- 人名を含む語（Pauli 行列、Kronecker 積、Cauchy–Schwarz の不等式）の人名は、日本語版が片仮名で書いていても英語の綴りにする。
- 英語は米国の綴りにする（normalize、center）。
- 本文に無いが、訳の文で要る語は足さない。訳の行で要ると分かったときに足す。

## ブロックの種類と、証明の書き方の語

| 日本語 | 英語 | 注 |
| --- | --- | --- |
| 定義 | Definition | ブロックの種類 `definition`。地の文の「〜の定義」は the definition of 〜 |
| 主張 | Claim | ブロックの種類 `claim`。地の文の「主張 (1)」は Claim (1)、「主張の左辺」は the left-hand side of the claim |
| 定理 | Theorem | ブロックの種類 `theorem` |
| 注意 | Remark | ブロックの種類 `remark` |
| 証明 | Proof | |
| 準備 | Preparation | 証明の冒頭で記号を置き、補助の等式を作る段落の書き出し。「準備 2（復元公式の記号）」は Preparation 2 (notation for the inversion formula) |
| 本体 | Main computation | 準備の後の、主張の左辺から始まる式変形の段落の書き出し |
| 中間目標 | intermediate goal | 「中間目標: 指数の積を指数の和へ。」は Intermediate goal: from a product of exponentials to an exponential of a sum. |
| 〜の置き方 | as set | 根拠の欄の「$P$ の置き方」は `P\ \text{as set}`、地の文では as set in 〜 |
| 〜の定め方 | as defined | 根拠の欄の「$g_\nu$ の定め方」は `g_\nu\ \text{as defined}`。前が日本語の語なら the definition of 〜（「共役添字の定め方の場合 $\mu = M_{\mathrm{col}}$」は `\text{definition of the conjugate index, case}\ \mu = M_{\mathrm{col}}`） |
| 〜の定義（根拠の欄） | : definition | 根拠の欄で記号の後ろに付く「$v$ の定義」は `v\ \text{: definition}`。「〜の定め方」の as defined と訳し分ける |
| 〜の取り方 | as chosen | 根拠の欄の「$y$ の取り方」は `y\ \text{as chosen}`。選んだ元についての「置き方」と同じ形。地の文では the choice of 〜 |
| 定まる | is defined / is determined by / is uniquely determined | 「$X$ が定まる」（式が意味をもつ）は is defined、「〜で定まる」は is determined by 〜、「一意に定まる」「一つに定まる」は is uniquely determined、「写像として定まる」は is well-defined as a map |
| 〜の読み | the reading in 〜 | 引いたブロックが記号の読み方を書いた部分。「def_gamma1_gamma2_of_theta の読みのとおり」は as in the reading in [参照]。記号そのものの読み方は the reading of $X$ |
| 【…】 | [ … ] | 証明の中で立てた補題の名札。角括弧に英語の名前を入れ、根拠の欄でも同じ名前で引く（【冪の実数の行列】は [Real matrices of powers]、【冪の対称性】は [Symmetry of powers]） |
| 挟み撃ち | sandwich bounds | 「分配関数の挟み撃ち」は Sandwich bounds for the partition function。動詞の「$Z$ を $c(M)$ で挟む」は bound $Z$ from both sides by $c(M)$、「$a$ と $b$ で挟む」は bound … between $a$ and $b$ |
| 上からの評価・下からの評価 | upper estimate / lower estimate | |
| 〜による脱出 | escape via 〜 | 「指数評価による脱出」は escape via the evaluation of the exponential、「完備性による脱出」は escape via completeness |
| 行列の大きさ | the matrix size | トレースの主張の前提「行列の大きさが 1 以上」は the premise that the matrix size is at least 1 |
| 数え上げの定義 | the definition of the count | $|\epsilon|$ の性質の根拠 |
| 第 $k$ 因子 | the $k$-th factor | クロネッカー積の因子。「第 $k$ 因子以外の因子へ同時適用」は applied simultaneously to the factors other than the $k$-th |
| 第 $n$ 式 | the $n$-th formula | 「第 1 式」は the first formula。equation にしない |
| 逆数 | reciprocal | |
| 可逆の定義・逆元の一意性 | the definition of invertibility / uniqueness of the inverse | |
| 単位性・乗法性 | unitality / multiplicativity | 共役が環の準同型であることの性質 |
| 通分 | reducing to a common denominator | |
| 反周期性 | antiperiodicity | 「反周期的な」は antiperiodic |
| 置換積分・合成関数の微分・積分記号下の微分 | integration by substitution / the chain rule / differentiation under the integral sign | |
| 数値の評価 | numerical estimates | |
| Step | Step | 日本語版も Step と書く |
| $(\because\ \dots)$ | $(\because\ \dots)$ | 式の行の根拠。記号は変えず、`\text{…}` の中だけを訳す |
| 同時適用 | applied simultaneously | 「〜を 2 か所へ同時適用」は applying 〜 at 2 places simultaneously |
| 適用 | applying | 根拠の「〜の適用」は by applying 〜 |
| 鎖 | chain | 式変形の連なり。「準備 1 の第 1 の鎖」は the first chain of Preparation 1 |
| 一続きの式 | a single chain of equalities | 「ここは一続きの式にしない」は we do not write this as a single chain of equalities |
| 式変形 | computation | 一つの式の連なり。等号の一行一行は line |
| 略記 | shorthand | 「〜の略記」は shorthand for 〜。「[参照] の略記」（その記号を定めたブロックを指す）は the shorthand from [参照] |
| 約束 | convention | 「冪の約束 $x^0 := 1$」は the convention $x^0 := 1$ for powers |
| 記法 | notation | |
| 記号の帰属 | membership of the symbols | 各記号がどの集合の元かを並べる段落の書き出し |
| 所属 | membership | 「各演算と順序の所属」は the membership of each operation and order。「帰属」と同じ英語にする |
| 脱出 | escape | 「$\mathbb{R}$ へ脱出する」は escape to $\mathbb{R}$。「実対数による $\mathbb{R}$ 脱出」は escape to $\mathbb{R}$ via the real logarithm |
| 未整備 | not yet developed in this paper | 本文に定義と証明がまだ無いこと |
| 冒頭 | beginning | 「証明冒頭」は the beginning of the proof |
| 直前の | preceding | 「直前の等式」は the preceding equality |
| 前置き | preamble | 主張の前置き（主張の文の、記号を置く部分）は the preamble of the claim |
| 本ブロック | this block | |
| 道筋 | outline | 「〜を対角化する道筋」は outline of the diagonalization of 〜 |
| ゴール | goal | 「この論文のゴール」は the goal of this paper |
| 本論文 | this paper | |
| 原著 | the original papers | Onsager・Kaufman・SML の論文を指す |
| 帰納法 | induction | 「$r$ についての帰納法」は induction on $r$ |
| 基底段階 | base case | |
| 帰納段階 | induction step | |
| 帰納法の仮定 | induction hypothesis | |
| 仮定 | assumption | 「〜と仮定する」は assume 〜 |
| 前提 | premise | 「前提は Step 0 の可換」は the premise is the commutation in Step 0 |
| 再帰 | recursion | |
| 表式 | expression | |
| 規約 | convention | 「約束」と同じ英語にする |
| 規則 | rule | 「Pauli 行列の積の規則」は the multiplication rule for Pauli matrices |
| 複号・複号同順 | the sign / with the signs taken in the same order | 「複号が $+$ の場合」は the case of the upper sign |
| 相異なる | distinct | |
| 背理法 | proof by contradiction | |
| 対偶 | contrapositive | |
| 場合分け | case distinction | |
| 矛盾 | contradiction | |
| 存在 | existence | |
| 一意性 | uniqueness | |
| well-defined | well-defined | |
| 左辺・右辺・両辺 | left-hand side / right-hand side / both sides | |
| 移項 | moving a term to the other side | |
| 同類項 | like terms | |
| 約分 | cancellation | |
| 代入 | substitution | |
| 展開 | expansion | |
| 評価 | estimate | 「各点評価」は pointwise estimate。「指数評価」は不等式の評価ではなく exp の値を級数の極限として求めること（ℝ への脱出の理由）なので evaluation of the exponential |

## 代数の法則と順序

| 日本語 | 英語 | 注 |
| --- | --- | --- |
| 結合律・結合法則 | associativity | 「加法の結合律」は associativity of addition |
| 交換律・可換律・交換法則 | commutativity | 本文が三つの名で同じ法則を書く（計算公式の冒頭の列挙）。英語は一つにする |
| 分配律・分配法則 | distributivity | |
| 可換 | commute | 「$A$ と $B$ は可換」は $A$ and $B$ commute。名詞の「可換性」は commutativity |
| 単位元 | identity element | 「加法の単位元」は additive identity |
| 零元 | zero element | |
| 逆元 | inverse | 「加法逆元」は additive inverse、「乗法の逆元」は multiplicative inverse |
| 四則・四則演算 | the arithmetic operations | 和・差・積・商。$\mathbb{Z}$ や連続関数の四則にも使うので field operations にしない |
| 線型性 | linearity | |
| 乗法性 | multiplicativity | |
| 劣乗法性 | submultiplicativity | |
| 閉性 | closedness | 「共役添字の閉性」は closedness under the conjugate index |
| 順序体 | ordered field | |
| 完備性 | completeness | |
| アルキメデス性 | Archimedean property | |
| 反射律・対称律・推移律 | reflexivity / symmetry / transitivity | |
| 三角不等式 | triangle inequality | |
| 単調性 | monotonicity | |
| 狭義単調増加 | strictly increasing | |
| 非負・非負性 | nonnegative / nonnegativity | |
| 正値性 | positivity | |
| 有界・上界 | bounded / upper bound | |
| 上限 | supremum | |
| 体 | field | |
| 台集合 | underlying set | |
| 部分集合 | subset | |
| 定義域・値域 | domain / range | |
| 引数 | slot | 「交換子の第 1 引数」は the first slot of the commutator。偏角の argument と訳し分ける。関数に渡す値の意味の引数は argument |
| 延長・拡張 | extension | 「全実数上への拡張」は extension to all of $\mathbb{R}$ |
| 全単射・単射・全射 | bijection / injection / surjection | |
| 包含写像 | inclusion map | |
| 恒等写像・恒等関数 | identity map / identity function | |
| 合成 | composition | |
| 同値類 | equivalence class | |
| 代表元 | representative | |
| 切断 | section | 同値類から代表元を選ぶ写像。label `section_of_angle_representation` |
| 対合 | involution | |
| 合同式 | congruence | |

## 数と関数

| 日本語 | 英語 | 注 |
| --- | --- | --- |
| 実数・複素数・整数・有理数 | real number / complex number / integer / rational number | |
| 虚数単位 | imaginary unit | |
| 実部・虚部 | real part / imaginary part | |
| 複素共役 | complex conjugate | |
| 絶対値・偏角 | absolute value / argument | |
| 極座標表現 | polar representation | |
| 角度表現 | angle representation | |
| 主値区間 | principal interval | |
| 単位円・円弧 | unit circle / arc | |
| 円周率 | $\pi$ | 地の文では the number $\pi$。対応の検査で数式を足せない段落では pi |
| 正弦・余弦 | sine / cosine | |
| 双曲線余弦・双曲線正弦・双曲線正接 | hyperbolic cosine / hyperbolic sine / hyperbolic tangent | |
| 逆双曲線余弦 | inverse hyperbolic cosine | |
| 加法定理 | addition formula | |
| 実対数 | real logarithm | |
| 指数関数 | exponential function | 行列の $\exp$ は matrix exponential |
| 指数法則 | law of exponents | |
| 冪 | power | |
| 平方根・平方・二乗 | square root / square / square | |
| 有限和・有限積 | finite sum / finite product | |
| 部分和 | partial sum | |
| 二項係数 | binomial coefficient | |
| 級数・指数級数 | series / exponential series | |
| 数列・実数列 | sequence / sequence of real numbers | |
| 収束・極限 | convergence / limit | |
| 連続・連続性 | continuous / continuity | 「$\mathbb{R}$ の連続性」（上に有界な集合が上限をもつこと）は completeness of $\mathbb{R}$ |
| 一様連続 | uniformly continuous | |
| 微分可能・導関数 | differentiable / derivative | 「$[a,b]$ 上微分可能」は differentiable on $[a,b]$ |
| 積分・被積分関数 | integral / integrand | |
| 微分積分学の基本定理 | fundamental theorem of calculus | |
| テイラー展開 | Taylor expansion | |
| 等間隔点 | equally spaced points | |
| Riemann 和 | Riemann sum | |
| 実数解析 | real analysis | |
| 全実数上 | on all of $\mathbb{R}$ | 数式を足せない地の文と `\text` の中では on all real numbers、「全実数への拡張」は the extension to all real numbers |
| 位相 | phase | 複素数 $e^{i\phi}$ の $\phi$ の意味だけで使う。位相空間の意味では使っていない |
| 定数関数 | constant function | |
| 閉形式 | closed form | |
| 対数発散 | logarithmic divergence | |

## 行列と線型代数

| 日本語 | 英語 | 注 |
| --- | --- | --- |
| 数ベクトル | column vector | $\mathbb{C}^n$ の元 |
| 標準基底 | standard basis | |
| 行列単位 | matrix unit | $E_{ij}$ |
| 成分・対角成分 | entry / diagonal entry | |
| 行数・列数 | number of rows / number of columns | |
| 零行列・単位行列 | zero matrix / identity matrix | |
| 零ベクトル | zero vector | |
| スカラー倍 | scalar multiple | |
| 符号反転 | negation | ブロックの名前の「符号反転共役」（`sign_flip_conjugation`）は sign-flip conjugation |
| 転置・共役転置 | transpose / conjugate transpose | |
| 行列式・余因子行列 | determinant / adjugate matrix | |
| 可逆・正則・可逆元 | invertible / invertible / invertible element | 「正則」と「可逆」を同じ英語にする |
| 逆行列 | inverse matrix | |
| 左右逆 | two-sided inverse | |
| 対角行列・対角化 | diagonal matrix / diagonalization | |
| 固有値・固有ベクトル・固有空間 | eigenvalue / eigenvector / eigenspace | SML の節の題 Eigenvalues and eigenvectors of the transfer matrix |
| 最大固有値 | largest eigenvalue | 「最大固有値に属する固有ベクトル」は eigenvector for the largest eigenvalue |
| 単純固有値 | simple eigenvalue | |
| 同時固有空間 | joint eigenspace | label `check_joint_eigenspace_decomposition` |
| 射影・射影子 | projection / projector | |
| 冪等 | idempotent | 「冪等性」は idempotence |
| トレース | trace | |
| エルミート行列 | Hermitian matrix | |
| 正定値・半正定値 | positive definite / positive semidefinite | |
| 実対称 | real symmetric | |
| 双線型形式 | bilinear form | |
| ノルム・行列ノルム | norm / matrix norm | |
| 単位ベクトル | unit vector | |
| 生成元 | spanning vector | 1 次元の空間を張るベクトル。用語集の「生成子」（generator）と訳し分ける |
| 列に並べた行列 | matrix formed by arranging columns | `mat_columnwise` の $\left[\,b_1\ \cdots\ b_p\,\right]$。「列に並べた行列の成分の定め方」は definition of the entries of the matrix formed by arranging columns |
| 二次形式 | quadratic form | $x^\top W_{\mathbb{R}} x$ |
| 零因子 | zero divisor | 「零因子を持たない」は has no zero divisors |
| 重複度 | multiplicity | |
| 固有射影 | eigenprojector | $\check{Q}_\epsilon$・$\hat{Q}_\epsilon$ |
| 指示関数 | indicator function | |
| 線型空間・線型写像 | linear space / linear map | |
| 線型結合・一次結合 | linear combination | 二つの日本語を同じ英語にする |
| 交換子・反交換子・重交換子 | commutator / anticommutator / nested commutator | 「$n$ 重交換子」は $n$-fold nested commutator |
| 反交換・反可換 | anticommute | 「反交換関係」は anticommutation relation |
| 交換関係 | commutation relation | |
| 共役・共役写像 | conjugation / conjugation map | $T_g(X) = gXg^{-1}$ |
| Kronecker 積・Kronecker のデルタ | Kronecker product / Kronecker delta | 日本語版の「クロネッカー積」「クロネッカーのデルタ」 |
| 定数倍 | constant multiple | 「微分の公式の定数倍」は the constant multiple rule for derivatives、「定数倍を除いて一致」は agree up to a constant multiple。行列の「スカラー倍」（scalar multiple）と訳し分ける |
| 行列族 | family of matrices | |
| 添字・添字集合・多重添字 | index / index set / multi-index | 「添字付けられた」は indexed by |
| 番号付け | enumeration | |
| 作用する | act on | |

## 模型と分配関数

| 日本語 | 英語 | 出典 | 注 |
| --- | --- | --- | --- |
| 2 次元 Ising 模型 | two-dimensional Ising model | SML | SML の題 Two-Dimensional Ising Model as a Soluble Problem of Many Fermions |
| 格子・格子サイズ | lattice / lattice size | | |
| サイト | site | | |
| スピン配置 | spin configuration | | 「1 行ぶんのスピン配置」は row configuration |
| 結合定数 | coupling constant | | |
| 双対結合定数 | dual coupling constant | | |
| 等方な場合 | isotropic case | | |
| 分配関数 | partition function | Kaufman | Kaufman の題 Partition Function Evaluated by Spinor Analysis |
| 転送行列 | transfer matrix | SML | SML の節の題 Eigenvalues and eigenvectors of the transfer matrix |
| 対称化転送行列 | symmetrized transfer matrix | | |
| 前係数 | prefactor | | |
| Pauli 行列 | Pauli matrices | | 日本語版の「パウリ行列」も同じ |
| サイト作用素 | site operator | | |
| 周期的な延長 | periodic extension | | |
| 周期規約 | periodicity convention | | `def_transfer_matrix` の $\mu(M_{\mathrm{col}}+1) = \mu(1)$ |
| 周期境界・境界条件 | periodic boundary / boundary condition | | |
| 境界項 | boundary term | | |
| 開鎖 | open chain | | 「1 次元開鎖」は one-dimensional open chain |
| 全スピン反転 | global spin flip | | |
| 磁場 | magnetic field | | |
| 自由エネルギー | free energy | | |
| 熱力学極限 | thermodynamic limit | | |
| 臨界点 | critical point | | |
| 低温 | low temperature | | |
| Onsager の厳密解 | Onsager's exact solution | | |

## 固有値問題

| 日本語 | 英語 | 出典 | 注 |
| --- | --- | --- | --- |
| 固有値問題 | eigenvalue problem | | |
| Jordan–Wigner 表示 | Jordan–Wigner representation | | |
| 生成子・一般生成子 | generator / generator | | $V_1^{(\pm)} = \exp(iK_1H_1^{(\pm)})$ の $H_1^{(\pm)}$。「一般」は訳さない |
| 離散 Fourier 変換 | discrete Fourier transform | | |
| 半整数・整数運動量 | half-integer momentum / integer momentum | | $\tilde\theta_\mu$ と $\theta_\mu$ |
| 共役添字 | conjugate index | | $\bar\mu$、$M_{\mathrm{col}}+1-\mu$ |
| 対の判定 | criterion for pairs | | `def_check_index_set`・`def_hat_index_set` の性質の名前。「対の条件」は the condition on the pairs |
| 共役添字の対合 | involutivity of the conjugate index | | `def_hat_index_set` の性質の名前。性質でない「対合」は involution |
| 自己共役な添字 | self-conjugate index | | `def_hat_index_set` の性質の名前 |
| 像の記号 | the notation for images | | $a_{\mathbb R}$、$a_{\mathbb C}$ など包含写像の像の書き方。「像の記号を省く」は omit the notation for images |
| 周期デルタ | periodic delta | | $\delta^{(M_{\mathrm{col}})}$ |
| 零モード | zero mode | | |
| 符号つきエネルギー | signed energy | | $e(0)$ |
| 符号つきの値 | signed value | | $\hat\varepsilon_\mu$ が零モードで $e(0)$ をとること |
| 重み | weight | | 同時固有空間の重み $\chi^{(\pm)}_\epsilon$。「$\mathcal{F}^{(+)}$ の側の重み」は weight on the $\mathcal{F}^{(+)}$ side |
| 二値性 | two-valuedness | | $\eta_\epsilon$・$\chi^{(\pm)}_\epsilon$ が二つの値のどちらかをとること |
| 4 項の式 | four-term formula | | $\mathrm{tr}(W^n)$ と $Z$ の式 |
| フェルミオン | fermion | SML | SML の題 … of Many Fermions と節の題 Introduction of fermion operators。$\check\psi_\mu$・$\hat\psi_\mu$ は fermion operators |
| 数演算子 | number operator | | |
| 指数表示 | exponential form | | |
| 帰着 | reduction | | 「〜への帰着」は reduction to 〜 |
| 復元公式 | inversion formula | | $Z_j$, $Y_j$ を $\check Z_\mu$, $\check Y_\mu$ から戻す、離散 Fourier 変換の逆の式 |
| セクター | sector | | $\varepsilon$ の固有値 $\pm 1$ の固有空間 |
| 選択則 | selection rule | | |
| 反転則 | sign-flip rule | | 「符号の反転則」（$\eta_\epsilon$ の符号が $\epsilon_\mu$ の反転で反転すること）は the sign-flip rule |
| 配置基底・配置の基底 | configuration basis | | 転送行列を成分で見るときの、スピン配置で添字を付けた基底 |
| Jordan–Wigner 文字列 | Jordan–Wigner string | | $Z_m$, $Y_m$ の中の $\sigma^x$ の積（$\sigma_1^x\cdots\sigma_{m-1}^x$ など）。「文字列が付いていない」は no string is attached |
| 偶奇 | parity | | |
| Bogoliubov–Valatin 変換 | Bogoliubov–Valatin transformation | | |
| spin 表現 | spin representation | | Kaufman の題の spinor analysis とは別の語 |

## 定義ブロックの題

定義のブロックの題の英語である。数式は日本語版と同じにし、`\text{…}` の中だけを訳す。
「〜の定義」の形の題は「〜」だけにし、Definition の見出しと重ねない（$A(\theta)$ の定義 は $A(\theta)$）。
対応の検査は題の数式（`\text` の外）と `\text` の並びを日本語版と比べるので、日本語の題が数式で始まるときは、英語の題も同じ数式で始める（$\mathbb{R}\to\mathbb{C}$ の包含写像 は「$\mathbb{R}\to\mathbb{C}$: the inclusion map」）。2026-12-11 に、英訳A で訳した題に合わせて、この形でなかった行を直した。
Kaufman・SML の段が足す三章（`eigenvalue_problem_minus_sector_diagonalization.ts`・`eigenvalue_problem_minus_sector_selection_rule.ts`・`eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`）の定義は、英訳E の行で訳した題に合わせてある。

### 計算公式（`000_calculation_formulae_*`）

| label | 日本語 | 英語 |
| --- | --- | --- |
| `set_and_algebra_notation` | 集合と代数構造の記号 | Notation for sets and algebraic structures |
| `def_real_difference` | 実数の差 | Difference of real numbers |
| `def_real_quotient` | 実数の商 | Quotient of real numbers |
| `def_real_two` | 実数の 2 | The real number 2 |
| `definition_of_sqrt_r_positive` | $\sqrt{\cdot}$ | $\sqrt{\cdot}$ |
| `mat_mult` | 行列の積の成分による定義 | Matrix product defined by entries |
| `definition_of_cc` | $\mathbb{C}$ の定義 | $\mathbb{C}$ |
| `def_imaginary_unit` | 虚数単位 | Imaginary unit |
| `inclusion_rr_to_cc` | $\mathbb{R}\to\mathbb{C}$ の包含写像 | $\mathbb{R}\to\mathbb{C}$: the inclusion map |
| `inclusion_zz_to_rr` | $\mathbb{Z}\to\mathbb{R}$ の包含写像 | $\mathbb{Z}\to\mathbb{R}$: the inclusion map |
| `multiply_by_minus_one` | $-1$ 倍 | $-1$ times |
| `def_complex_difference` | 複素数の差 | Difference of complex numbers |
| `def_finite_sum_of_complex_numbers` | 複素数の有限和 | Finite sum of complex numbers |
| `def_finite_sum_of_complex_numbers_from_index_zero` | 添字が 0 から始まる複素数の有限和 | Finite sum of complex numbers with indices starting at 0 |
| `def_finite_sum_of_real_numbers` | 実数の有限和 | Finite sum of real numbers |
| `def_index_skipping_map` | 一つの添字を飛ばす写像 | Map skipping one index |
| `def_bijection_composed_with_index_skipping_map` | 最後の添字へ送られる添字を飛ばしてから全単射で送る写像 | Map that skips the index sent to the last index and then applies the bijection |
| `def_real_absolute_value` | 実数の絶対値 | Absolute value of a real number |
| `def_maximum_value_of_real_family` | 実数の族の最大値 | Maximum of a family of real numbers |
| `def_max_of_real_family` | 実数の族の最大値の記号 max | The symbol max for the maximum of a family of real numbers |
| （ラベル無し） | $\sqrt{-1}$ | $\sqrt{-1}$ |
| `def_real_imag_parts` | $\mathbb{C}$ の実部/虚部 | $\mathbb{C}$: real and imaginary parts |
| `def_unit_circle` | 単位円 | Unit circle |
| `def_arc_length` | 円弧の定義 | Arc |
| `def_arcsin` | $\arcsin$ の定義 | $\arcsin$ |
| `def_sin` | sin の定義 | sin |
| `def_arctan` | arctan の定義 | arctan |
| `def_cos` | cos の定義 | cos |
| `angle_equivalence_class` | 角度表現の同値類 | Equivalence classes of angle representations |
| `section_of_angle_representation` | 角度表現の切断 | Section of the angle representation |
| `polar_equivalence_class` | 極座標表現の同値類 | Equivalence classes of polar representations |
| `def_complex_quotient` | 複素数の商 | Quotient of complex numbers |
| `def_finite_product_of_complex_numbers` | 複素数の有限積 | Finite product of complex numbers |
| `def_finite_product_of_real_numbers` | 実数の有限積 | Finite product of real numbers |
| `def_power_of_complex_number` | 複素数の冪 | Powers of a complex number |
| `def_phi_polar` | 複素数から極座標同値類への写像 | Map from complex numbers to polar equivalence classes |
| `def_phi_cartesian` | 極座標同値類から複素数への写像 | Map from polar equivalence classes to complex numbers |
| `first_and_second_projections` | 第1座標, 第2座標 | First coordinate, second coordinate |
| `def_abs_arg` | 絶対値, 偏角 | Absolute value, argument |
| `def_sqrt_cc` | $\mathbb{C}$ の $\sqrt{\cdot}$ | $\mathbb{C}$: $\sqrt{\cdot}$ |
| `def_matrix_difference` | 行列の差 | Difference of matrices |
| `def_zero_matrix` | 零行列 | Zero matrix |
| `def_matrix_negation` | 行列の符号反転 | Negation of a matrix |
| `def_eigenvector` | 固有ベクトル | Eigenvector |
| `def_eigenvalue` | 固有値 | Eigenvalue |
| `def_det_two_by_two` | $2 \times 2$ 行列の行列式 | $2 \times 2$ matrix determinant |
| `def_adjugate_two_by_two` | $2 \times 2$ 行列の余因子行列 | $2 \times 2$ matrix adjugate |

### 数学的道具立ての章（`002`〜`020`）

| label | 日本語 | 英語 |
| --- | --- | --- |
| `def_kronecker_delta` | クロネッカーのデルタ | Kronecker delta |
| `def_identity_matrix` | 単位行列 | Identity matrix |
| `def_matrix_scalar_multiple` | 行列のスカラー倍 | Scalar multiple of a matrix |
| `def_matrix_sum` | 行列の和 | Sum of matrices |
| `def_finite_sum_of_matrices` | 行列の有限和 | Finite sum of matrices |
| `def_finite_sum_of_matrices_from_index_zero` | 添字が 0 から始まる行列の有限和 | Finite sum of matrices with indices starting at 0 |
| `def_matrix_anticommutator` | 行列の反交換子 | Anticommutator of matrices |
| `def_finite_product_of_matrices` | 行列の有限積 | Finite product of matrices |
| `def_sum_over_binary_words` | $\{0,1\}^{r}$ の上の行列の和 | $\{0,1\}^{r}$: sum of matrices over it |
| `def_sum_over_binary_words_of_complex_numbers` | $\{0,1\}^{r}$ の上の複素数の和 | $\{0,1\}^{r}$: sum of complex numbers over it |
| `def_sum_over_binary_words_of_real_numbers` | $\{0,1\}^{r}$ の上の実数の和 | $\{0,1\}^{r}$: sum of real numbers over it |
| `def_finite_product_of_matrices_omitting_one_index` | 一つの添字を除いた行列の有限積 | Finite product of matrices omitting one index |
| `def_kronecker` | クロネッカー積（2 次の複素行列・2 次元数ベクトルの M 個の積） | Kronecker product (a product of M complex matrices of order 2 or of M two-dimensional column vectors) |
| `def_matrix_transpose` | 行列の転置 | Transpose of a matrix |
| `def_matrix_with_real_entries` | 成分がすべて実数の行列 | Matrices with all entries real |
| `def_real_matrix_of_real_entry_matrix` | 成分がすべて実数の複素行列から実数の行列への写像 | Map from complex matrices with all entries real to real matrices |
| `def_real_matrix_product` | 実数の行列の積 | Product of real matrices |
| `def_real_matrix_vector_product` | 実数の行列と実数のベクトルの積 | Product of a real matrix and a real vector |
| `def_real_vector_inclusion` | 実数のベクトルから複素数のベクトルへの包含 | Inclusion of real vectors into complex vectors |
| `def_real_identity_matrix` | 実数の単位行列 | Real identity matrix |
| `def_matrix_norm` | 数ベクトル・行列のノルムと収束 | Norms of column vectors and matrices, and convergence |
| `def_exp` | exp の定義（行列の場合と、行列への線型写像の場合） | exp (for matrices and for linear maps on matrices) |
| `def_one_by_one_matrix` | 数を成分とする 1 行 1 列の行列 | The matrix with 1 row and 1 column whose entry is a number |
| `def_scalar_exp` | 実数と複素数の exp | exp of real and complex numbers |
| `def_cosh_sinh` | 双曲線余弦と双曲線正弦 | Hyperbolic cosine and hyperbolic sine |
| `def_end_iso` | $\mathbf{end}: \mathrm{Mat}(2^M,\mathbb{C}) \to \mathrm{End}(\mathcal{F})$ | （同じ） |
| `def_diagonal_matrix` | 対角行列 | Diagonal matrix |
| `def_complex_conjugate` | 複素共役 | Complex conjugate |
| `def_ad_X_matrix` | $\mathrm{ad}_X$ と $\mathrm{Ad}_g$ の定義（複素行列） | $\mathrm{ad}_X$ and $\mathrm{Ad}_g$ (complex matrices) |
| `def_pauli_matrices` | Pauli 行列 | Pauli matrices |
| `def_real_factor_of_pauli_y` | $\sigma^y$ の実の因子 $R^y$ | $\sigma^y$: real factor $R^y$ |
| `def_invertible_elements_of_R` | $\mathrm{Mat}(2^M,\mathbb{C})$ の可逆元 | $\mathrm{Mat}(2^M,\mathbb{C})$: invertible elements |
| `def_T_g` | $T_g$ の定義 | $T_g$ |
| `def_trace` | トレース $\mathrm{tr}$ | Trace $\mathrm{tr}$ |
| `def_conjugate_bilinear_value` | 数ベクトルと行列から作る数 $x^*Ay$ | The number built from column vectors and a matrix: $x^*Ay$ |
| `def_hermitian_positive_definite` | 共役転置・エルミート行列・正定値行列 | Conjugate transpose, Hermitian matrices, positive definite matrices |
| `def_real_symmetric_complex_matrix` | 実対称な複素行列 | Real symmetric complex matrices |
| `def_real_bilinear_value` | 実数の数ベクトルと実数の行列から作る数 $x^\top Py$ | The number built from real column vectors and a real matrix: $x^\top Py$ |
| `def_real_symmetric_matrix` | 実数の行列が対称であること | Symmetry of a real matrix |
| `def_arcsinh` | $\mathrm{arcsinh}$ | $\mathrm{arcsinh}$ |
| `def_sine_bound_constant` | $c_0 := 1 - \tfrac{\pi^2}{24}$ | （同じ） |
| `def_power_of_real_number` | 実数の冪 | Powers of a real number |
| `def_power_of_integer` | 整数の冪 | Powers of an integer |
| `def_three_halves_power` | $w^{3/2} := w\sqrt{w}$ | （同じ） |
| `def_sine_integral_constant` | $B := \tfrac{\pi^2}{12\,c_0(1+c_0)}$ | （同じ） |

### 分配関数の章

| label | 日本語 | 英語 |
| --- | --- | --- |
| `def_lattice_size` | 格子サイズ | Lattice size |
| `def_partition_function_2d_ising` | 2次元ising模型の分配関数 | Partition function of the two-dimensional Ising model |
| `def_row_configurations` | 1 行ぶんのスピン配置の全体 | The set of row configurations |
| `def_row_configuration_numbering` | 1 行ぶんのスピン配置の番号付け | Enumeration of row configurations |
| `def_transfer_matrix` | 転送行列 | Transfer matrix |
| `def_site_pauli_matrices` | サイトごとの Pauli 行列族 | Site-wise family of Pauli matrices |
| `def_site_pauli_periodic_extension` | サイトごとの Pauli 行列族の周期的な延長 | Periodic extension of the site-wise family of Pauli matrices |
| `def_config_basis_iso` | スピン配置から多重添字への写像 | Map from spin configurations to multi-indices |
| `def_positive_coupling_tanh` | 正の結合定数上の双曲線正接 | Hyperbolic tangent on positive coupling constants |
| `def_real_logarithm_positive` | 正の実数上の実対数 | Real logarithm on positive real numbers |
| `def_first_dual_coupling_constant` | 第一の双対結合定数 | First dual coupling constant |
| `def_second_dual_coupling_constant` | 第二の双対結合定数 | Second dual coupling constant |
| `def_indexed_hyperbolic_abbreviations` | 双曲線関数の添字つき略記 | Indexed shorthand for hyperbolic functions |
| `def_second_transfer_matrix_prefactor` | 第二の転送行列のパウリ行列表示の前係数 | Prefactor of the Pauli-matrix form of the second transfer matrix |
| `def_jordan_wigner_Z_matrices` | Jordan–Wigner 行列族 Z_m | Jordan–Wigner family of matrices Z_m |
| `def_jordan_wigner_Y_matrices` | Jordan–Wigner 行列族 Y_m | Jordan–Wigner family of matrices Y_m |
| `def_global_spin_flip_matrix` | 全スピン反転行列 | Global spin-flip matrix |
| `def_transfer_matrix_symbols` | 記号の定義 | Notation |
| `def_even_eigenvectors_of_epsilon` | $\varepsilon$ の固有値 $+1$ の固有ベクトル全体 | $\varepsilon$: the set of eigenvectors for the eigenvalue $+1$ |
| `def_V1_plus` | $V_1^{(+)}$ の定義 | $V_1^{(+)}$ |
| `def_H1_plus` | 一般生成子 $H_1^{(+)}$ | Generator $H_1^{(+)}$ |
| `def_H2` | 一般生成子 $H_2$ | Generator $H_2$ |
| `def_epsilon_projectors` | $\mathcal{F}^{(+)}$ への射影子 $P^{(+)}$ | $\mathcal{F}^{(+)}$: the projector onto it, $P^{(+)}$ |
| `def_V1_plus_square_root` | $V_1^{(+)}$ の平方根として用いる行列 | $V_1^{(+)}$: the matrix used as its square root |
| `def_V_plus` | $V^{(+)} := \left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}$ | （同じ） |
| `def_transfer_matrix_square_root` | $V_1^{1/2} := \exp\!\left(\tfrac{1}{2}K_1D\right)$ | （同じ） |
| `def_symmetrized_transfer_matrix` | 対称化転送行列 $W$ | Symmetrized transfer matrix $W$ |

### 固有値問題の章

| label | 日本語 | 英語 |
| --- | --- | --- |
| `def_delta_M` | $\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}$ の定義 | $\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}$ |
| `def_A_theta` | $A(\theta)$ の定義 | $A(\theta)$ |
| `def_theta_tilde` | $\tilde\theta_\mu\ (\mu\in\mathbb{Z})$ の定義 | $\tilde\theta_\mu\ (\mu\in\mathbb{Z})$ |
| `def_half_integer_checkZ` | $\check{Z}_\mu$（$\tilde\theta_\mu$ による $Z_j$ の離散 Fourier 変換） | $\check{Z}_\mu$ (discrete Fourier transform of $Z_j$ by $\tilde\theta_\mu$) |
| `def_half_integer_checkY` | $\check{Y}_\mu$（$\tilde\theta_\mu$ による $Y_j$ の離散 Fourier 変換） | $\check{Y}_\mu$ (discrete Fourier transform of $Y_j$ by $\tilde\theta_\mu$) |
| `def_check_index_set` | 添字集合 $\check{\mathcal{M}} := \{1, \dots, M_{\mathrm{col}}\}$ | Index set $\check{\mathcal{M}} := \{1, \dots, M_{\mathrm{col}}\}$ |
| `def_T_V_plus` | $T_{(V^{(+)})} := T_{\left(V_1^{(+)}\right)^{1/2}} \circ T_{V_2} \circ T_{\left(V_1^{(+)}\right)^{1/2}}$ | （同じ） |
| `def_pair_of_matrices_times_column_of_numbers` | 行列の組と数の列の積 | Product of a pair of matrices and a column of numbers |
| `def_B1_theta_B2` | $B_1(\theta), B_2$ の定義 | $B_1(\theta), B_2$ |
| `def_pair_of_matrices_times_two_by_two_matrix` | 行列の組と $2\times 2$ 行列の積 | Product of a pair of matrices and a $2\times 2$ matrix |
| `def_arccosh` | 逆双曲線余弦 | Inverse hyperbolic cosine |
| `def_gamma1_gamma2_of_theta` | $\gamma_1(\theta), \gamma_2(\theta)\ (\theta \in \mathbb{R})$ | （同じ） |
| `def_gamma_theta` | $\gamma(\theta)\ (\theta \in \mathbb{R})$ の定義 | $\gamma(\theta)\ (\theta \in \mathbb{R})$ |
| `def_check_fermi` | $\check\psi_\mu, \check\psi_\mu^\dagger$（$\check{Z}_\mu, \check{Y}_\mu$ の一次結合） | $\check\psi_\mu, \check\psi_\mu^\dagger$ (linear combinations of $\check{Z}_\mu, \check{Y}_\mu$) |
| `def_check_Vprime` | $\check{V}'$ の定義 | $\check{V}'$ |
| `def_check_number_operator` | $\check{n}_\mu := \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}$ の定義 | $\check{n}_\mu := \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}$ |
| `def_Theta_delta_M` | $\theta^{(\delta)}_{M_{\mathrm{col}},\mu}$ | （同じ） |
| `def_Lambda_delta_M` | $\Lambda^{(\delta)}_{M_{\mathrm{col}}}$ | （同じ） |
| `def_D0_open_chain_operator` | 開鎖項 $D_0$ | Open-chain term $D_0$ |
| `def_G_boundary_operator` | 周期境界項 $G$ | Periodic boundary term $G$ |
| `def_open_chain_spin_energy` | 1 次元開鎖のスピン配置とエネルギー | Spin configurations and energy of the one-dimensional open chain |
| `def_odd_eigenvectors_of_epsilon` | $\varepsilon$ の固有値 $-1$ の固有ベクトル全体 | $\varepsilon$: the set of eigenvectors for the eigenvalue $-1$ |
| `def_H1_minus` | 一般生成子 $H_1^{(-)}$ | Generator $H_1^{(-)}$ |
| `def_V1_minus` | $V_1^{(-)}$ の定義 | $V_1^{(-)}$ |
| `def_epsilon_minus_projector` | $\mathcal{F}^{(-)}$ への射影子 $P^{(-)}$ | $\mathcal{F}^{(-)}$: the projector onto it, $P^{(-)}$ |
| `def_V1_minus_square_root` | $V_1^{(-)}$ の平方根として用いる行列 | $V_1^{(-)}$: the matrix used as its square root |
| `def_V_minus` | $V^{(-)} := \left(V_1^{(-)}\right)^{1/2} V_2 \left(V_1^{(-)}\right)^{1/2}$ | （同じ） |
| `def_theta_integer_momentum` | 整数運動量 $\theta_\mu\ (\mu\in\mathbb{Z})$ の定義 | Integer momentum $\theta_\mu\ (\mu\in\mathbb{Z})$ |
| `def_integer_momentum_hatZ` | $\hat{Z}_\mu$（整数運動量 $\theta_\mu$ による $Z_j$ の離散 Fourier 変換） | $\hat{Z}_\mu$ (the discrete Fourier transform by the integer momentum $\theta_\mu$ of $Z_j$) |
| `def_integer_momentum_hatY` | $\hat{Y}_\mu$（整数運動量 $\theta_\mu$ による $Y_j$ の離散 Fourier 変換） | $\hat{Y}_\mu$ (the discrete Fourier transform by the integer momentum $\theta_\mu$ of $Y_j$) |
| `def_hat_index_set` | 整数運動量の添字集合 $\hat{\mathcal{M}} := \{1, \dots, M_{\mathrm{col}}\}$ と共役添字 $\bar\mu$ | Index set $\hat{\mathcal{M}} := \{1, \dots, M_{\mathrm{col}}\}$ of integer momenta and the conjugate index $\bar\mu$ |
| `def_T_V_minus` | $T_{(V^{(-)})} := T_{\left(V_1^{(-)}\right)^{1/2}} \circ T_{V_2} \circ T_{\left(V_1^{(-)}\right)^{1/2}}$ | （同じ） |
| `def_zero_mode_energy` | 零モードの符号つきエネルギー $e(0) := 2(K_2^* - K_1)$ | Signed energy of the zero mode $e(0) := 2(K_2^* - K_1)$ |
| `def_hat_P` | $\hat{P}_\mu$（$A(\theta_\mu)$ を対角化する $2\times 2$ 行列） | $\hat{P}_\mu$ (the matrix diagonalizing $A(\theta_\mu)$, of size $2\times 2$) |
| `def_hat_fermi` | $\hat\psi_\mu, \hat\psi_\mu^\dagger$（$\hat{Z}_\mu, \hat{Y}_\mu$ の一次結合） | $\hat\psi_\mu, \hat\psi_\mu^\dagger$ (linear combinations of $\hat{Z}_\mu, \hat{Y}_\mu$) |
| `def_hat_epsilon` | $\hat\varepsilon_\mu$（零モードを符号つきの $e(0)$ にした $\gamma(\theta_\mu)$） | $\hat\varepsilon_\mu$ (the signed $e(0)$ at the zero mode, otherwise $\gamma(\theta_\mu)$) |
| `def_hat_Vprime` | $\hat{V}'$ の定義 | $\hat{V}'$ |
| `def_hat_number_operator` | $\hat{n}_\mu := \hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}$ の定義 | $\hat{n}_\mu := \hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}$ |
| `def_odd_sector_eigenvalues_of_V_minus` | $\mathcal{F}^{(-)}$ に固有ベクトルを持つ $V^{(-)}$ の固有値の集合 $\mathcal{E}^{(-)}$ | $\mathcal{F}^{(-)}$: the set of eigenvalues of $V^{(-)}$ with an eigenvector in it, $\mathcal{E}^{(-)}$ |
| `def_plus_sector_weight_of_check_Q` | $\mathrm{im}\,\check{Q}_\epsilon$ の $\mathcal{F}^{(+)}$ の側の重み $\chi^{(+)}_\epsilon$ | $\mathrm{im}\,\check{Q}_\epsilon$: weight on the $\mathcal{F}^{(+)}$ side, $\chi^{(+)}_\epsilon$ |
| `def_minus_sector_weight_of_hat_Q` | $\mathrm{im}\,\hat{Q}_\epsilon$ の $\mathcal{F}^{(-)}$ の側の重み $\chi^{(-)}_\epsilon$ | $\mathrm{im}\,\hat{Q}_\epsilon$: weight on the $\mathcal{F}^{(-)}$ side, $\chi^{(-)}_\epsilon$ |
| `def_indicator_of_complex_value` | 値 $\lambda$ の指示関数 $\delta_\lambda$ | Indicator function of the value $\lambda$, $\delta_\lambda$ |
| `def_eigenprojector_of_W_by_sector_weights` | $W$ の固有値 $\lambda$ への射影 $\Pi_\lambda$ | $W$: projection for the eigenvalue $\lambda$, $\Pi_\lambda$ |
| `def_multiplicity_of_W_eigenvalue_by_sector_weights` | $W$ の固有値 $\lambda$ の重複度 $m_\lambda$ | $W$: multiplicity of the eigenvalue $\lambda$, $m_\lambda$ |

### 熱力学極限と臨界点の章

| label | 日本語 | 英語 |
| --- | --- | --- |
| `def_W_real` | $W$ の実数の行列 $W_{\mathbb{R}}$ | $W$: the real matrix $W_{\mathbb{R}}$ |
| `def_rayleigh_sup` | $c(M_{\mathrm{col}}) := \sup_{\|x\|=1} x^\top W_{\mathbb{R}} x$ | （同じ） |
| `def_epsilon_real` | $\varepsilon$ の実数の行列 $\varepsilon_{\mathbb{R}}$ | $\varepsilon$: the real matrix $\varepsilon_{\mathbb{R}}$ |
| `def_negated_row_configuration` | 符号を反転したスピン配置 $-s$ | The negated spin configuration $-s$ |
| `def_sector_rayleigh_sup` | $c_+(M_{\mathrm{col}}) := \sup \mathcal{R}_+$（$\varepsilon_{\mathbb{R}}x = x$ を満たす単位ベクトルでの上限） | $c_+(M_{\mathrm{col}}) := \sup \mathcal{R}_+$ (supremum over unit vectors with $\varepsilon_{\mathbb{R}}x = x$) |
| `def_kappa` | $\kappa := 2K_1 - 2K_2^*$ | （同じ） |
| `def_critical_sinh_product_A` | $A := \sinh 2K_1\sinh 2K_2^*$ | （同じ） |
| `def_isotropic_dual_coupling` | 等方な場合の双対結合定数 $K^*$ | Dual coupling constant $K^*$ in the isotropic case |
| `def_isotropic_kappa_of_K` | $\kappa(K) := 2K - 2K^*$ | （同じ） |

## 章と節の見出し

| 日本語 | 英語 |
| --- | --- |
| この論文について | About this paper |
| 数学的道具立て | Mathematical tools |
| 計算公式 | Calculation formulas |
| 線型空間の一般論 | General facts on linear spaces |
| 分配関数 | Partition function |
| 転送行列による表示 | Representation by the transfer matrix |
| 固有値問題 | Eigenvalue problem |
| 熱力学極限 | Thermodynamic limit |
| 臨界点 | Critical point |
| Schultz–Mattis–Lieb と Kaufman の方法との対応 | Correspondence with the methods of Schultz–Mattis–Lieb and Kaufman |
| $N\to\infty$ の極限と最大固有値 $c(M)$ | $N\to\infty$: the limit and the largest eigenvalue $c(M)$ |
| $M\to\infty$ の極限と閉形式 | $M\to\infty$: the limit and the closed form |
| 等間隔点の平均の積分への収束 | Convergence of averages over equally spaced points to the integral |
| 半正定値双線型形式の Cauchy–Schwarz の不等式 | Cauchy–Schwarz inequality for positive semidefinite bilinear forms |
| トレース・エルミート行列・正定値性 | Trace, Hermitian matrices, and positive definiteness |
| 行列と線型写像の対応と、対角行列の指数関数 | Correspondence between matrices and linear maps, and the exponential of diagonal matrices |
| Pauli 行列の積と、クロネッカー積の反交換 | Products of Pauli matrices and anticommutation of Kronecker products |
| 離散 Fourier 変換による $2\times2$ 行列 $A(\tilde\theta_\mu)$ への帰着 | Reduction to the $2\times2$ matrix $A(\tilde\theta_\mu)$ by the discrete Fourier transform |
| $A(\tilde\theta_\mu)$ の対角化と $V^{(+)}$ の指数表示 | $A(\tilde\theta_\mu)$: diagonalization, and $V^{(+)}$: exponential form |
| $V^{(+)}$ の最大固有値に属する固有ベクトル | $V^{(+)}$: the eigenvector for the largest eigenvalue |
| $\varepsilon$ の固有値 $-1$ の側の選択則 | $\varepsilon$: selection rule on the eigenvalue $-1$ side |
| 線型写像のexp | exp of linear maps |
| $\exp(X) Y \exp(-X) = \exp(\mathrm{ad}(X))(Y)$ の証明 | $\exp(X) Y \exp(-X) = \exp(\mathrm{ad}(X))(Y)$: proof |
| $\sinh,\cosh$ のテイラー展開、可逆行列と共役写像 $T_g$ | $\sinh,\cosh$: Taylor expansions; invertible matrices and the conjugation map $T_g$ |
| $\cosh,\sinh$ の加法定理と、正弦およびそれを含む積分の評価 | $\cosh,\sinh$: addition formulas, and estimates of the sine and of integrals containing it |
| $\varepsilon$ の固有値 $+1$ の固有空間への射影と Jordan–Wigner 表示 | $\varepsilon$: projection onto the eigenspace for the eigenvalue $+1$, and the Jordan–Wigner representation |
| $V^{(+)}$ の固有値 | $V^{(+)}$: eigenvalues |
| 臨界点 $K_c$ と $\frac{d^2f}{dK^2}$ の対数発散 | The critical point $K_c$ and the logarithmic divergence of $\frac{d^2f}{dK^2}$ |
| $\varepsilon$ の固有値 $-1$ の側の $V^{(-)}$ とその対角化 | $\varepsilon$: on the eigenvalue $-1$ side, $V^{(-)}$ and its diagonalization |
| $W$ の全固有値と有限の格子での $Z$ | $W$: all eigenvalues, and the finite-lattice $Z$ |
