# 対象ラベル: nonnegative_real_square_is_monotone
# 証明の鎖: u² = u·u ≤ v·u ≤ v·v = v²（仮定 0 ≤ u ≤ v）。
# 帰属:
# - 等号の行（u² = u·u、v·v = v²）と、不等号の各行の「右辺 - 左辺」の因数分解は QQ[u, v] で厳密に。
#   v·u - u·u = u(v - u)、v·v - v·u = v(v - u) で、仮定 0 ≤ u ≤ v の下でどちらも ≥ 0 になる。
# - 主張と各行の大小は、AA（実代数的数）の非負の点の組の全てで厳密に確かめる（浮動小数点なし）。
R.<u, v> = QQ[]
assert u^2 == u*u and v*v == v^2                                     # 等号の行
assert v*u - u*u == u*(v - u)                                        # 2 行目（≤）の差: u ≥ 0 と v - u ≥ 0 の積
assert v*v - v*u == v*(v - u)                                        # 3 行目（≤）の差: v ≥ 0 と v - u ≥ 0 の積
print("鎖の等号の行と、不等号の行の差の因数分解が QQ[u, v] で成り立つ")
PTS = [AA(0), AA(1)/3, AA(1)/2, AA(1), AA(2).sqrt(), AA(3)/2, AA(2), AA(5).sqrt(), AA(7)]
n = 0
for u0 in PTS:
    for v0 in PTS:
        if u0 <= v0:                                                 # 仮定が成り立つ組で鎖の各行と主張
            assert u0^2 == u0*u0
            assert u0*u0 <= v0*u0
            assert v0*u0 <= v0*v0
            assert v0*v0 == v0^2
            assert u0^2 <= v0^2
            n += 1
print(f"AA の点の組のうち u ≤ v の {n} 組で鎖の各行と主張が成り立つ")
u0, v0 = AA(-2), AA(1)
assert u0 <= v0 and not (u0^2 <= v0^2)
print("対照: u ≥ 0 を外すと成り立たない（u = -2, v = 1）")
print("RESULT: PASS")
