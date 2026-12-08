# 対象ラベル: trace_V_minus_is_positive。V^{(−)} を F で厳密に作り、tr V^{(−)} を QQbar へ移して ℝ_{>0} の元であることを確かめる。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("trace_V_minus_is_positive")
for (M, Yq) in SETTINGS:
    E = ExactV(M, Yq)
    tr = E.toQ(E.V).trace()
    rep.check(tr.imag() == 0 and tr.real() > 0, f"{E.tag()}: tr V^(−) = {AA(tr.real()).n(30)} ∈ ℝ_(>0)")
rep.finish()
