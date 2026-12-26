# ---------------------------------------------------------
# SageMath: 前係数の対数の鎖を 1 行ずつ確かめる
#   log((2 sinh 2K_2)^{M/2}) = log((√x)^M) = M log √x = (M/2) log((√x)^2) = (M/2) log x   （x := 2 sinh 2K_2）
# 対象: structured-latex onsager_free_energy_expression（log Λ^{(δ)}_M の鎖の第 3〜6 行）、
#       def_second_transfer_matrix_prefactor（x > 0 から √x > 0、(√x)^M > 0）
# 値は 200 ビットの区間演算で囲み、行ごとの差の区間が 0 を含み、その幅が小さいことを確かめる。
# ---------------------------------------------------------
B = RealBallField(200)
all_ok = True
for K2 in [QQ(1)/10, QQ(3)/10, QQ(4)/5, QQ(2)]:
    x = 2 * B(2 * K2).sinh()
    r = x.sqrt()
    all_ok = all_ok and bool(x > 0) and bool(r > 0)
    for M in [2, 3, 4, 7, 20]:
        power = r
        for _ in range(M - 1):          # 1 段ずつ掛けて (√x)^M を作る（各段で正）
            power = power * r
            all_ok = all_ok and bool(power > 0)
        rows = [("前係数の定義の対数", power.log()),
                ("M log √x", M * r.log()),
                ("(M/2) log((√x)^2)", B(M) / 2 * (r * r).log()),
                ("(M/2) log x", B(M) / 2 * x.log())]
        for (_, a), (name, b) in zip(rows, rows[1:]):
            d = a - b
            ok = d.contains_zero() and bool(d.rad() < 1e-40)
            if not ok:
                print(f"  K2={K2}, M={M}: {name} FAIL {d}")
            all_ok = all_ok and ok
print("前係数の対数の鎖:", "PASS" if all_ok else "FAIL")
assert all_ok
