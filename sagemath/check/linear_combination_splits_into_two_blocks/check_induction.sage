# 対象ラベル: linear_combination_splits_into_two_blocks
load("../trace_of_idempotent/_prelude.sage")

def lc(coeffs, vecs):
    return sum((coeffs[j] * vecs[j] for j in range(len(vecs))), body_zero(K, 2, 1))

for r in range(4):
    for s in range(4):
        vecs = [matrix(K, 2, 1, [K(j + 1) + i_K, K(j * j + 2)]) for j in range(r + s)]
        coeffs = [K(j + 3) - K(j + 1) * i_K for j in range(r + s)]
        first = lc(coeffs[:r], vecs[:r])
        for t in range(s + 1):
            second = lc(coeffs[r:r + t], vecs[r:r + t])
            whole = lc(coeffs[:r + t], vecs[:r + t])
            if t == 0:
                chain = [whole, first + body_zero(K, 2, 1), first + second]
            else:
                last = coeffs[r + t - 1] * vecs[r + t - 1]
                previous = lc(coeffs[:r + t - 1], vecs[:r + t - 1])
                previous_second = lc(coeffs[r:r + t - 1], vecs[r:r + t - 1])
                chain = [whole, previous + last, (first + previous_second) + last,
                         first + (previous_second + last), first + second]
            for step in range(len(chain) - 1):
                assert chain[step] == chain[step + 1], (r, s, t, step)

print("r,s=0..3 の線型結合で空和・末項分離・帰納法の各段が一致")
print("RESULT: PASS")
