# 対象ラベル: real_finite_sequence_cauchy_schwarz
# 証明: P := Σ u_k²、Q := Σ v_k²、R := Σ u_k v_k。Q = 0 なら各 v_k = 0 で R = 0、R² = 0 = PQ。
# Q > 0 なら 0 ≤ Σ(u_k - t v_k)² = Σ(u_k² - 2t u_k v_k + t² v_k²) = P - 2tR + t²Q、
# t := R/Q で 0 ≤ P - 2(R/Q)R + (R/Q)²Q = P - 2R²/Q + R²/Q = P - R²/Q、R² = (R²/Q)·Q ≤ P·Q。
# 帰属:
# - 鎖の等号の行は、m = 1, …, 5 で u_k・v_k・t を不定元とする QQ[…] と、t = R/Q を入れた分数体で厳密に。
# - 不等号の行は、有理数の列（Q > 0 と Q = 0 の両方）で厳密に確かめる（浮動小数点なし）。
for m in range(1, 6):
    names = [f"u{k}" for k in range(m)] + [f"v{k}" for k in range(m)] + ["t"]
    Rg = PolynomialRing(QQ, names)
    gens = Rg.gens()
    us, vs, t = gens[:m], gens[m:2*m], gens[2*m]
    P = sum(x^2 for x in us); Q = sum(y^2 for y in vs); R = sum(x*y for x, y in zip(us, vs))
    lhs = sum((x - t*y)^2 for x, y in zip(us, vs))
    mid = sum(x^2 - 2*t*x*y + t^2*y^2 for x, y in zip(us, vs))
    assert lhs == mid                                               # 分配律の行
    assert mid == P - 2*t*R + t^2*Q                                 # P, Q, R の置き方と有限和の分解の行
    F = Rg.fraction_field()
    PF, QF, RF = F(P), F(Q), F(R)
    a = PF - 2*(RF/QF)*RF + (RF/QF)^2*QF
    b = PF - 2*RF^2/QF + RF^2/QF
    c = PF - RF^2/QF
    point = [F(g) for g in gens[:2*m]] + [RF/QF]
    assert (P - 2*t*R + t^2*Q)(*point) == a                         # t = R/Q を代入した行
    assert a == b and b == c                                        # 約分の行と同類項をまとめた行
    assert RF^2 == (RF^2/QF)*QF                                     # R² = (R²/Q)·Q の行
print("m = 1..5 で鎖の等号の行が多項式環とその分数体で成り立つ")

import itertools
vals = [QQ(-2), QQ(-1), QQ(0), QQ(1)/2, QQ(1), QQ(3)]
n_pos = 0; n_zero = 0
for m in (1, 2, 3):
    for us in itertools.product(vals, repeat=m):
        for vs in itertools.product(vals, repeat=m):
            P = sum(x^2 for x in us); Q = sum(y^2 for y in vs); R = sum(x*y for x, y in zip(us, vs))
            if Q == 0:
                assert all(y == 0 for y in vs) and R == 0 and R^2 == 0 == P*Q
                n_zero += 1
            else:
                t = R/Q
                assert 0 <= sum((x - t*y)^2 for x, y in zip(us, vs))
                assert 0 <= P - R^2/Q
                assert R^2/Q <= P and R^2 <= P*Q
                n_pos += 1
print(f"有理数の列で Q > 0 の {n_pos} 組と Q = 0 の {n_zero} 組の各行と主張が成り立つ")

# 対照: 向きを逆にした (Σu²)(Σv²) ≤ (Σuv)² は u = (1, 0)、v = (0, 1) で成り立たない。
assert not ((1^2 + 0^2)*(0^2 + 1^2) <= (1*0 + 0*1)^2)
print("対照: 逆向きの不等式は u = (1, 0)、v = (0, 1) で成り立たない")
print("RESULT: PASS")
