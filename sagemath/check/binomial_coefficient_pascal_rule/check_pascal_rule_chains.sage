# 対象ラベル: binomial_coefficient_pascal_rule の証明の鎖（Pascal の法則）を、場合ごとに一行ずつ確かめる。
# 二項係数は def_binomial_coefficient のとおり、0 <= k <= m で m!/(k!(m-k)!)、k < 0 または k > m で 0 と定める。
# 値は QQ（有理数）で厳密に計算する。浮動小数点は使わない。
M_MAX = 40
failures = 0
checks = 0


def binom_def(m, k):
    """def_binomial_coefficient の二項係数。"""
    if 0 <= k <= m:
        return QQ(factorial(m)) / (QQ(factorial(k)) * QQ(factorial(m - k)))
    return QQ(0)


def chain(name, rows):
    """rows: [(値, 根拠)]。隣り合う行が等しいこと。"""
    global failures, checks
    for j in range(len(rows) - 1):
        checks += 1
        if rows[j][0] != rows[j + 1][0]:
            failures += 1
            print(f"FAIL {name} 第 {j+1} 行 != 第 {j+2} 行 ({rows[j+1][1]})")


for m in range(0, M_MAX + 1):
    # 1 <= k <= m の場合の鎖（6 行）
    for k in range(1, m + 1):
        f = lambda n: QQ(factorial(n))
        chain(f"1<=k<=m (m={m}, k={k})", [
            (binom_def(m, k - 1) + binom_def(m, k), "出発"),
            (f(m) / (f(k - 1) * f(m - k + 1)) + f(m) / (f(k) * f(m - k)), "def_binomial_coefficient"),
            (f(m) * k / (f(k) * f(m + 1 - k)) + f(m) * (m + 1 - k) / (f(k) * f(m + 1 - k)), "k! = k (k-1)!, (m+1-k)! = (m+1-k) (m-k)!"),
            (f(m) * (k + (m + 1 - k)) / (f(k) * f(m + 1 - k)), "分配律"),
            (f(m) * (m + 1) / (f(k) * f(m + 1 - k)), "k + (m+1-k) = m+1"),
            (f(m + 1) / (f(k) * f(m + 1 - k)), "(m+1)! = (m+1) m!"),
            (binom_def(m + 1, k), "def_binomial_coefficient"),
        ])
    # k = 0 の場合の鎖（4 行）
    chain(f"k=0 (m={m})", [
        (binom_def(m, -1) + binom_def(m, 0), "出発"),
        (0 + binom_def(m, 0), "k < 0 の約束"),
        (binom_def(m, 0), "零元との和"),
        (QQ(1), "def_binomial_coefficient と 0! = 1"),
        (binom_def(m + 1, 0), "def_binomial_coefficient と 0! = 1"),
    ])
    # k = m+1 の場合の鎖（4 行）
    chain(f"k=m+1 (m={m})", [
        (binom_def(m, m) + binom_def(m, m + 1), "出発"),
        (binom_def(m, m) + 0, "k > m の約束"),
        (binom_def(m, m), "零元との和"),
        (QQ(1), "def_binomial_coefficient と 0! = 1"),
        (binom_def(m + 1, m + 1), "def_binomial_coefficient と 0! = 1"),
    ])
    # k < 0 または k > m+1 の場合: 3 つとも 0
    for k in list(range(-5, 0)) + list(range(m + 2, m + 7)):
        checks += 1
        if not (binom_def(m, k - 1) == 0 and binom_def(m, k) == 0 and binom_def(m + 1, k) == 0):
            failures += 1
            print(f"FAIL 範囲外 (m={m}, k={k}): 3 つの二項係数が 0 でない")
    # 主張そのもの（全ての k）
    for k in range(-5, m + 7):
        checks += 1
        if binom_def(m, k - 1) + binom_def(m, k) != binom_def(m + 1, k):
            failures += 1
            print(f"FAIL 主張 (m={m}, k={k})")
    # 二項係数が整数であること（定義の値域 Z_{>=1}）
    for k in range(0, m + 1):
        checks += 1
        if binom_def(m, k) not in ZZ or binom_def(m, k) < 1:
            failures += 1
            print(f"FAIL 値域 (m={m}, k={k})")

# 否定の対照: 右辺の下の添字を k+1 にずらすと成り立たない場合がある
control = any(binom_def(m, k - 1) + binom_def(m, k) != binom_def(m + 1, k + 1)
              for m in range(0, M_MAX + 1) for k in range(0, m + 2))
print(f"否定の対照（右辺を binom(m+1, k+1) にすると破れる）: {'PASS' if control else 'FAIL'}")
if not control:
    failures += 1

print(f"判定数: {checks}")
if failures == 0:
    print("ALL PASS")
else:
    print(f"FAILURES: {failures}")
    raise SystemExit(1)
