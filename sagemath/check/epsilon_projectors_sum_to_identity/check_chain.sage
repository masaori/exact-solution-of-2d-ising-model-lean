# 対象ラベル: epsilon_projectors_sum_to_identity
# 成分の鎖 (P^+ + P^-)_{kl} = (P^+)_{kl} + (P^-)_{kl} = ⋯ = I_{kl} の 10 等号を、M_col = 1..5 の全ての (k, l) で KG（QQ(i)）で厳密に。
# 行列は本文の定め方（def_epsilon_projectors・def_epsilon_minus_projector の成分の式）で組む。
# 対照: P^- を (1/2)(I + ε) に替えると和は I + ε で、I と違う。
load("_prelude.sage")
h = KG(QQ(1) / 2)
for M in range(1, 6):
    n = 2 ** M
    E = epsilon(M)
    I = body_identity(KG, n)
    Pp = projector_plus(M)
    Pm = projector_minus(M)
    S = body_sum(Pp, Pm)
    IpE = body_sum(I, E)
    ImE = body_difference(I, E)
    for k in range(n):
        for l in range(n):
            lines = [
                S[k, l],
                Pp[k, l] + Pm[k, l],
                body_scalar(h, IpE)[k, l] + body_scalar(h, ImE)[k, l],
                h * IpE[k, l] + h * ImE[k, l],
                h * (I[k, l] + E[k, l]) + h * ImE[k, l],
                h * (I[k, l] + E[k, l]) + h * (I[k, l] - E[k, l]),
                h * ((I[k, l] + E[k, l]) + (I[k, l] - E[k, l])),
                h * (I[k, l] + I[k, l]),
                h * (2 * I[k, l]),
                (h * 2) * I[k, l],
                I[k, l],
            ]
            check_chain(lines, f"M={M}, ({k},{l})")
    assert S == identity_matrix(KG, n)
    assert body_sum(Pp, body_scalar(h, IpE)) != identity_matrix(KG, n)
    print(f"  M_col={M}: P^(+) + P^(-) = I（全成分で 10 等号）")
print("RESULT: PASS")
