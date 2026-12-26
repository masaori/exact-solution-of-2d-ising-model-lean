# 対象ラベル: duality_c2_star_eq_s2_star_c2
# exp(2K_2^*) を exp(-2K_2^*) の逆数として得る鎖: exp(2K_2^*)exp(-2K_2^*) = exp(2K_2^* + (-2K_2^*)) = exp(0) = 1、
# exp(2K_2^*) = (exp(-2K_2^*))^{-1} = (tanh K_2)^{-1} = cosh K_2 / sinh K_2。
# 実数の exp・log の値は有理数にならないので、実数のボール（512 ビット）で両辺が重なることを確かめる。
RB = RealBallField(512)
count = 0
for K2 in (QQ(1) / 20, QQ(1) / 5, QQ(44) / 100, QQ(1), QQ(3)):
    e, em = RB(K2).exp(), RB(-K2).exp()
    ch, sh = (e + em) / 2, (e - em) / 2
    th = sh / ch
    t = -th.log()                      # 2K_2^* = -log(tanh K_2)
    rows = [t.exp() * (-t).exp(), (t + (-t)).exp(), RB(0).exp(), RB(1)]
    assert all(r.overlaps(RB(1)) and r.rad() < 1e-100 for r in rows), K2
    assert (-t).exp() > 0
    rows = [t.exp(), 1 / (-t).exp(), 1 / th, ch / sh]
    assert all(a.overlaps(b) and a.rad() < 1e-100 for a, b in zip(rows, rows[1:])), K2
    assert not t.exp().overlaps(th)    # 対照: 逆数を取らないと一致しない
    count += 1
print(f"PASS: 積が 1 になる鎖と逆数の行を K_2 の {count} 点で確かめた")
