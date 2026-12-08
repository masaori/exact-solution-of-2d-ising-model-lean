# 対象ラベル: hat_joint_eigenspace_decomposition
#  M_col = 2, 3, 4 と e(0) > 0・< 0・= 0 の全ての組で、ψ̂ を def_hat_fermi どおりに作った数体の行列として、全ての ε ∈ {0,1}^{M̂} について
#   冒頭: 因子 ε_μ n̂_μ + (1 − ε_μ)(I − n̂_μ) = R_μ^{(ε_μ)}（二場合の鎖）、Q̂_ε = ∏ R_μ^{(ε_μ)}（左から掛ける）。
#   Step 0: n̂_μ n̂_μ = n̂_μ、R^{(1)}R^{(0)} = R^{(0)}R^{(1)} = O、R^{(1)}R^{(1)} = R^{(1)}、R^{(0)}R^{(0)} = R^{(0)}、R^{(1)} + R^{(0)} = I、
#           μ ≠ ν と全ての e, e' で R_ν^{(e')} R_μ^{(e)} = R_μ^{(e)} R_ν^{(e')}。
#   (1) Q̂_ε Q̂_ε' = O（ε ≠ ε'）、Q̂_ε^2 = Q̂_ε。(2) Σ_ε Q̂_ε = I。(3) n̂_ν Q̂_ε = Q̂_ε n̂_ν = ε_ν Q̂_ε（全 ν ∈ M̂）。
#   (4) tr Q̂_ε = 1、rank Q̂_ε = 1（数体の上の行列の階数。im Q̂_ε の次元）。
#  したがって 2^{M_col} 個の同時固有空間 im Q̂_ε はどれも 1 次元で、各 ν で n̂_ν の固有値は ε_ν（0 か 1）。
#  対照: 零モードを除いた積 ∏_{μ ∈ M̂°} R_μ^{(ε_μ)} は tr = 2・rank = 2 で 1 次元にならない。
load("../def_hat_number_operator/_prelude.sage")
from itertools import product
rep = Report("hat_joint_eigenspace_decomposition")
for (M, name, H) in all_settings():
    I = H.I; O = H.O; nop = H.nop
    Mh = list(range(1, M + 1))
    R = {(mv, e): H.R(mv, e) for mv in Mh for e in [0, 1]}
    ok_fac = all((e*nop[mv] + (1 - e)*(I - nop[mv])) == R[(mv, e)] for mv in Mh for e in [0, 1])
    ok0 = True
    for mv in Mh:
        n = nop[mv]; R1 = R[(mv, 1)]; R0 = R[(mv, 0)]
        ok0 &= chain_ok([n*n, (I*n)*n, (n**0*n)*n, n**1*n, n**2, n])
        ok0 &= chain_ok([R1*R0, n*(I - n), n*(I + (-n)), n*I + n*(-n), n + n*(-n), n + (-(n*n)), n - n*n, n - n, O])
        ok0 &= chain_ok([R0*R1, (I - n)*n, (I + (-n))*n, I*n + (-n)*n, n + (-n)*n, n + (-(n*n)), n - n*n, n - n, O])
        ok0 &= R1*R1 == R1 and R0*R0 == R0 and R1 + R0 == I
        for nv in Mh:
            if nv != mv:
                ok0 &= all(R[(nv, e2)]*R[(mv, e1)] == R[(mv, e1)]*R[(nv, e2)] for e1 in [0, 1] for e2 in [0, 1])
    rep.check(ok_fac, f"M={M}, {name}: 冒頭の因子 ε_μ n̂_μ + (1 − ε_μ)(I − n̂_μ) = R_μ^(ε_μ)（ε_μ = 0, 1）")
    rep.check(ok0, f"M={M}, {name}: Step 0 の積・冪等性・和・異なる添字の因子の可換性")
    Q = {}
    for eps in product([0, 1], repeat=M):
        A = I
        for j, mv in enumerate(Mh):
            A = A * R[(mv, eps[j])]
        Q[eps] = A
    keys = list(Q)
    ok1 = all((Q[a]*Q[b] == O) if a != b else (Q[a]*Q[a] == Q[a] and Q[a]**2 == Q[a]) for a in keys for b in keys)
    ok2 = sum(Q.values(), O) == I
    ok3 = all(nop[mv]*Q[eps] == eps[j]*Q[eps] and Q[eps]*nop[mv] == eps[j]*Q[eps] for eps in keys for j, mv in enumerate(Mh))
    ok4 = all(Q[eps].trace() == 1 and Q[eps].rank() == 1 for eps in keys)
    rep.check(ok1, f"M={M}, {name}: (1) Q̂_ε Q̂_ε' = O（ε ≠ ε'）、Q̂_ε^2 = Q̂_ε（{len(keys)}^2 組）")
    rep.check(ok2, f"M={M}, {name}: (2) Σ_ε Q̂_ε = I")
    rep.check(ok3, f"M={M}, {name}: (3) n̂_ν Q̂_ε = Q̂_ε n̂_ν = ε_ν Q̂_ε（全 ν、全 ε）")
    rep.check(ok4 and len(keys) == 2**M, f"M={M}, {name}: (4) tr Q̂_ε = 1、dim im Q̂_ε = 1（2^{M} 個の ε の全て）")
    ctl = True
    for eps in product([0, 1], repeat=M - 1):
        A = I
        for j, mv in enumerate(range(1, M)):
            A = A * R[(mv, eps[j])]
        ctl &= A.trace() == 2 and A.rank() == 2
    rep.check(ctl, f"対照 M={M}, {name}: 零モードの因子を除いた積は tr = 2、rank = 2")
rep.finish()
