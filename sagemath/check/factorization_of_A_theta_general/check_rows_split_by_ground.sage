# 対象ラベル: factorization_of_A_theta_general
# 準備の三本の行: K_1 + K_1 = 2K_1 と 2K_1/2 = K_1（2 ≠ 0 による約分）、
# cosh K_1 cosh K_1 + (-1)(sinh K_1 sinh K_1) = cosh K_1 cosh K_1 + (-(sinh K_1 sinh K_1)) = 1。
# K_1 は QQ 上の不定元、cosh K_1・sinh K_1 は y = exp(K_1) の有理関数（def_cosh_sinh）に置く。厳密等号。
P = PolynomialRing(QQ, "K1")
K1 = P.gen()
assert QQ(2) != QQ(0)
assert K1 + K1 == 2 * K1
assert (2 * K1) / 2 == K1
F = FractionField(PolynomialRing(QQ, "y"))
y = F.gen()
ch, sh = (y + 1 / y) / 2, (y - 1 / y) / 2
rows = [ch * ch + (-1) * (sh * sh), ch * ch + (-(sh * sh)), ch * ch - sh * sh, F(1)]
assert all(r == rows[0] for r in rows)
assert ch * ch + sh * sh != F(1)      # 対照: 符号を落とすと一致しない
print("PASS: 準備の K_1 + K_1、約分、(-1)a = -a の行を厳密等号で確かめた")
