# 対象ラベル: matrix_power_agrees_on_image_of_commuting_idempotent
# 基底の段 X^0P = IP = Y^0P の 2 等号と、帰納の段 X^{k+1}P = (X^kX)P = ⋯ = Y^{k+1}P の 16 等号を、k = 0..5 で、
# 各行を括弧の形どおりに mat_mult の成分の式で組み、冪を def_exp (1) の A^0 := I、A^{k+1} := A^kA で組んで隣の行と厳密に比べる。
# 仮定 PP = P、PY = YP、XP = YP を満たす一般の組として、P は d 次の対角の射影（先頭 r 個が 1）を可逆行列 G で共役したもの、
# Y := PAP + (I-P)B(I-P)、X := Y + Z(I-P) を取る（A・B・Z・G は QQ(i) の乱数。種を固定）。d = 2..4、r = 1..d-1。
# 帰納法の仮定の行（第 8→9 行）では、左辺の X^kP と右辺の Y^kP が一致することを先に確かめる。
# 対照（仮定を一つずつ外す）: X を独立にすると XP = YP を引く第 2→3 行が、Y を P と可換でなくすると PY = YP を引く第 5→6・11→12 行が崩れる。
load("_prelude.sage")
m = body_product


def power(A, k):
    out = body_identity(A.base_ring(), A.nrows())
    for _ in range(k):
        out = m(out, A)
    return out


def step(X, Y, P, k):
    Xk, Yk = power(X, k), power(Y, k)
    return [
        m(power(X, k + 1), P),            # 0: X^{k+1}P
        m(m(Xk, X), P),                   # 1: (X^kX)P
        m(Xk, m(X, P)),                   # 2: X^k(XP)
        m(Xk, m(Y, P)),                   # 3: X^k(YP)
        m(Xk, m(Y, m(P, P))),             # 4: X^k(Y(PP))
        m(Xk, m(m(Y, P), P)),             # 5
        m(Xk, m(m(P, Y), P)),             # 6
        m(Xk, m(P, m(Y, P))),             # 7
        m(m(Xk, P), m(Y, P)),             # 8
        m(m(Yk, P), m(Y, P)),             # 9: 帰納法の仮定
        m(Yk, m(P, m(Y, P))),             # 10
        m(Yk, m(m(P, Y), P)),             # 11
        m(Yk, m(m(Y, P), P)),             # 12
        m(Yk, m(Y, m(P, P))),             # 13
        m(Yk, m(Y, P)),                   # 14
        m(m(Yk, Y), P),                   # 15
        m(power(Y, k + 1), P),            # 16: Y^{k+1}P
    ]


set_random_seed(20261208)
count = 0
for d in [2, 3, 4]:
    I = body_identity(KG, d)
    for r in range(1, d):
        while True:
            G = random_KG_matrix(d)
            if G.det() != 0:
                break
        D = diagonal_matrix(KG, [1] * r + [0] * (d - r))
        P = G * D * G.inverse()
        A, B, Z, Xf, Yf = [random_KG_matrix(d) for _ in range(5)]
        IP = body_difference(I, P)
        Y = body_sum(m(m(P, A), P), m(m(IP, B), IP))
        X = body_sum(Y, m(Z, IP))
        assert m(P, P) == P and m(P, Y) == m(Y, P) and m(X, P) == m(Y, P)
        check_chain([m(power(X, 0), P), m(I, P), m(power(Y, 0), P)], f"base d={d}")
        for k in range(0, 6):
            assert m(power(X, k), P) == m(power(Y, k), P)
            check_chain(step(X, Y, P, k), f"d={d}, r={r}, k={k}")
            count += 1
        assert 3 in broken_lines(step(Xf, Y, P, 1))
        bl = broken_lines(step(X, Yf, P, 0))
        assert 6 in bl and 12 in bl, bl
    print(f"  d={d}: 基底の 2 等号と帰納の段の 16 等号が k = 0..5 で成り立つ")
print(f"  帰納の段を {count} 組で確かめた")
print("RESULT: PASS")
