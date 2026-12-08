# 対象ラベル: def_hat_number_operator
#  (a) 証明の (1): σ(μ) := μ̄ が M̂ から M̂ への写像で、σ(σ(μ)) = μ の二つの場合の鎖の各行が成り立つ（M_col = 2..40、ZZ で厳密）。
#      μ ∈ M̂° の鎖の第 1〜第 5 行は ZZ[M, μ] の多項式として隣り合う行が等しいことも確かめる。単射・全射、n̂_μ の個数 M_col。
#      自己共役の添字（μ̄ = μ）は零モード μ = M_col と、M_col が偶数のときの μ = M_col/2 だけ。
#  (b) 定義: M_col = 2, 3, 4 と e(0) > 0・< 0・= 0 で、ψ̂†_μ と ψ̂_{μ̄} を def_hat_fermi どおりに数体の行列として作り、
#      n̂_μ = ψ̂†_μ ψ̂_{μ̄} が O でも I でもないこと。自己共役の添字では n̂_μ = ψ̂†_μ ψ̂_μ。
#  対照: 零モードの例外を置かない μ ↦ M_col − μ は μ = M_col で 0 ∉ M̂ を返す。(+) の側の μ ↦ M_col + 1 − μ は M̂ の上の対合だが μ̄ と異なる。
load("_prelude.sage")
rep = Report("def_hat_number_operator")

# (a) 添字の計算
ok_map = ok_chain = ok_inj = ok_surj = ok_count = ok_self = True
for M in range(2, 41):
    Mh = list(range(1, M + 1))
    sig = {mv: hat_bar(M, mv) for mv in Mh}
    ok_map &= all(sig[mv] in Mh for mv in Mh)
    for mv in Mh:
        if mv < M:
            s = sig[mv]
            assert s < M
            rows = [sig[s], M - s, M - (M - mv), M - M + mv, 0 + mv, mv]
        else:
            rows = [sig[sig[M]], sig[M], M, mv]
        ok_chain &= chain_ok(rows)
    ok_inj &= all((sig[a] != sig[b]) for a in Mh for b in Mh if a != b)
    ok_surj &= sorted(sig[v] for v in Mh) == Mh and all(sig[sig[v]] == v for v in Mh)
    ok_count &= len(Mh) == M
    expect_self = [M] + ([M // 2] if M % 2 == 0 else [])
    ok_self &= sorted(self_conjugate_indices(M)) == sorted(expect_self)
rep.check(ok_map, "(a) M_col = 2..40: μ ∈ M̂ なら μ̄ ∈ M̂（共役添字の閉性）")
rep.check(ok_chain, "(a) M_col = 2..40: σ(σ(μ)) の二つの場合の鎖の各行が等しい（μ ∈ M̂° の 5 等号、零モードの 3 等号）")
P2 = PolynomialRing(ZZ, ['Mc', 'mu']); Mc, mu = P2.gens()
rows = [Mc - (Mc - mu), Mc - Mc + mu, 0 + mu, mu]
rep.check(chain_ok(rows), "(a) μ ∈ M̂° の鎖の第 2〜第 5 行を ZZ[M, μ] の多項式として比べて等しい")
rep.check(ok_inj and ok_surj, "(a) M_col = 2..40: σ は単射かつ全射で、σ(σ(ν)) = ν")
rep.check(ok_count, "(a) n̂_μ の個数は |M̂| = M_col")
rep.check(ok_self, "(a) M_col = 2..40: 自己共役の添字は μ = M_col と（M_col 偶数のとき）μ = M_col/2 だけ")
bad0 = [M for M in range(2, 41) if (M - M) in range(1, M + 1)]
rep.check(bad0 == [], "対照: 零モードの例外を置かない μ ↦ M_col − μ は μ = M_col で 0 ∉ M̂ を返す")
rep.check(all(any(M + 1 - mv != hat_bar(M, mv) for mv in range(1, M + 1)) for M in range(2, 41)),
          "対照: (+) の側の共役 M_col + 1 − μ は μ̄ と異なる添字がある（M_col = 2..40）")

# (b) 定義の行列
for (M, name, H) in all_settings():
    ok = True
    for mv in range(1, M + 1):
        b = H.bar[mv]
        ok &= H.nop[mv] == H.psd[mv] * H.ps[b]
        ok &= H.nop[mv] != H.O and H.nop[mv] != H.I
        ok &= H.psd[mv] != H.O and H.ps[b] != H.O
    rep.check(ok, f"(b) M={M}, {name}: n̂_μ = ψ̂†_μ ψ̂_{{μ̄}} は全 μ ∈ M̂ で定義され、O でも I でもない")
    okself = all(H.nop[mv] == H.psd[mv] * H.ps[mv] for mv in self_conjugate_indices(M))
    rep.check(okself, f"(b) M={M}, {name}: 自己共役の添字 {self_conjugate_indices(M)} で n̂_μ = ψ̂†_μ ψ̂_μ")
rep.finish()
