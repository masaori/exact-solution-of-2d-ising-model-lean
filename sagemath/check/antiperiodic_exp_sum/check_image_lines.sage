# 対象ラベル: antiperiodic_exp_sum
# 証明の整数・実数の像の準備の各行を M_col = 2..40 と μ = 1..M_col で厳密に確かめる。
# (M_col)_N は ((M_col)_N)_Z = M_col を満たす一意な自然数。ι_{N→Z} = ZZ、ι_{Z→R} = QQ（ℝ の有理数の部分）。
load("_prelude.sage")
iota_NZ = lambda n: ZZ(n)
iota_ZR = lambda a: QQ(a)
# (2_Z)_R = ((1_Z+1_Z))_R = (1_Z)_R+(1_Z)_R = 1_R+1_R = 2_R
int_two_chain = [
    iota_ZR(ZZ(2)),
    iota_ZR(ZZ(1) + ZZ(1)),
    iota_ZR(ZZ(1)) + iota_ZR(ZZ(1)),
    QQ(1) + QQ(1),
    QQ(2),
]
assert all(u == v for u, v in zip(int_two_chain, int_two_chain[1:]))
for a in range(-40, 41):
    # (2_Z a)_R = (2_Z)_R a_R = 2_R a_R
    product_chain = [iota_ZR(ZZ(2) * ZZ(a)), iota_ZR(ZZ(2)) * iota_ZR(ZZ(a)), QQ(2) * iota_ZR(ZZ(a))]
    assert all(u == v for u, v in zip(product_chain, product_chain[1:]))
for n in range(0, 41):
    # Lean htwoZ と同じ順に (2n)_Z = 2_Z n_Z を一行ずつ確認する。
    natural_double_chain = [
        iota_NZ(2 * n),
        iota_NZ(2) * iota_NZ(n),
        iota_NZ(1 + 1) * iota_NZ(n),
        (iota_NZ(1) + ZZ(1)) * iota_NZ(n),
        (iota_NZ(0 + 1) + ZZ(1)) * iota_NZ(n),
        ((iota_NZ(0) + ZZ(1)) + ZZ(1)) * iota_NZ(n),
        ((ZZ(0) + ZZ(1)) + ZZ(1)) * iota_NZ(n),
        (ZZ(1) + ZZ(1)) * iota_NZ(n),
        ZZ(2) * iota_NZ(n),
    ]
    assert all(u == v for u, v in zip(natural_double_chain, natural_double_chain[1:]))
for M in range(2, 41):
    MN = Integer(M)  # (M_col)_N ∈ N_{≥2}
    assert MN >= 2 and iota_NZ(MN) == M
    # (2(M)_N)_Z = (2_N)_Z (M_N)_Z = 2_Z (M_N)_Z = 2_Z M_col = 2M_col
    image_two_chain = [iota_NZ(2 * MN), iota_NZ(2) * iota_NZ(MN), ZZ(2) * iota_NZ(MN), ZZ(2) * ZZ(M), ZZ(2 * M)]
    assert all(u == v for u, v in zip(image_two_chain, image_two_chain[1:]))
    # ((M)_N)_R = (M)_R
    assert iota_ZR(iota_NZ(MN)) == iota_ZR(M)
    # (2(M)_N)_R = ((2(M)_N)_Z)_R = (2_Z M_col)_R = 2_R(M_col)_R
    image_real_chain = [iota_ZR(iota_NZ(2 * MN)), iota_ZR(iota_NZ(2 * MN)), iota_ZR(ZZ(2) * ZZ(M)), QQ(2) * iota_ZR(ZZ(M))]
    assert all(u == v for u, v in zip(image_real_chain, image_real_chain[1:]))
    # (2M)_R = 2(M)_R
    assert iota_ZR(2 * M) == 2 * iota_ZR(M)
    # ((M)_N)_C = (M)_C
    assert UCF(iota_ZR(iota_NZ(MN))) == to_C(M)
    # (2(M)_N)_C = (2M)_C
    assert UCF(iota_ZR(iota_NZ(2 * MN))) == to_C(2 * M)
    for mu in range(1, M + 1):
        # (2μ−1)_Z: 0 の加算、1+(-1)、結合、後者への successor、積、差の定義。
        odd_int_chain = [
            iota_NZ(2 * mu - 1),
            iota_NZ(2 * mu - 1) + ZZ(0),
            iota_NZ(2 * mu - 1) + (ZZ(1) + (-ZZ(1))),
            (iota_NZ(2 * mu - 1) + ZZ(1)) + (-ZZ(1)),
            iota_NZ((2 * mu - 1) + 1) + (-ZZ(1)),
            iota_NZ(2 * mu) + (-ZZ(1)),
            ZZ(2) * iota_NZ(mu) + (-ZZ(1)),
            ZZ(2) * iota_NZ(mu) - ZZ(1),
        ]
        assert all(u == v for u, v in zip(odd_int_chain, odd_int_chain[1:]))
        # ((2μ−1)_Z)_R: 整数の鎖、差の保存、積の保存、単位元の像。
        odd_real_chain = [
            iota_ZR(iota_NZ(2 * mu - 1)),
            iota_ZR(ZZ(2) * iota_NZ(mu) - ZZ(1)),
            iota_ZR(ZZ(2) * iota_NZ(mu)) - iota_ZR(ZZ(1)),
            QQ(2) * iota_ZR(iota_NZ(mu)) - iota_ZR(ZZ(1)),
            QQ(2) * iota_ZR(iota_NZ(mu)) - QQ(1),
        ]
        assert all(u == v for u, v in zip(odd_real_chain, odd_real_chain[1:]))
        even_real_chain = [iota_ZR(iota_NZ(2 * mu)), iota_ZR(ZZ(2) * iota_NZ(mu)), QQ(2) * iota_ZR(iota_NZ(mu))]
        assert all(u == v for u, v in zip(even_real_chain, even_real_chain[1:]))
    # 主張の前提: (M)_R ≥ 2_R > 0_R、2(M)_R ≠ 0_R
    assert iota_ZR(M) >= 2 and 2 * iota_ZR(M) != 0
print("  M_col = 2..40: 像の準備の各行と (M_col)_R ≥ 2 > 0、2(M_col)_R ≠ 0 が成り立つ")
print("RESULT: PASS")
