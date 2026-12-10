# 対象ラベル: partition_function_four_term_formula。
# 主張: Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、K_2 = log 2、M_col = 2, 3, 4、N_row = 1, 2, 3 で、
#   Z をスピン配置の和（def_partition_function_2d_ising。行の中の隣接に K_1、行の間の隣接に K_2、どちらも周期境界）で直接数えた値（AA）が、
#   4 項の式 (1/2)c^N(Π2cosh(Nγ(θ̃)/2) + Π2sinh(Nγ(θ̃)/2) + Π2cosh(Nε̂/2) − Π2sinh(Nε̂/2)) に等しい。
#   2cosh(Nx/2) = s^N + s^{−N}、2sinh(Nx/2) = s^N − s^{−N}（s = exp(x/2) は AA の代数的数）。浮動小数点は使わない。
# 証明の段: Step 2 の C_±・S_± が ϵ についての和（Λ̌^N・Λ̂^N とその符号つき）に等しいこと、Step 4 の Σ_ϵ η̂_ϵΛ̂_ϵ^N = S_−（臨界点では両辺 0）、
#   Step 6 の第 1 行 Z = tr(W^N)（M_col = 2, 3、W は数体 F の上）を見る。
# M_col = 4 では主張と否定コントロールの比較を 512 ビットの実数のボールで行い、証明の段（Step 2・4・6）は M_col = 2, 3 で厳密に見る
# （理由は _shared/full_spectrum_of_transfer_matrix.sage の「浮動小数点（ボール）を使う所と理由」）。
# 否定コントロール: 最後の項の符号を + にする（e(0) ≠ 0 で崩れる）、零モードを |e(0)| で持つ（e(0) < 0 で崩れる）、½ を落とす。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("partition_function_four_term_formula")
for M in [2, 3, 4]:
    for Yq in YS:
        S = Sel(M, Yq); cw = check_w(M, Yq); tag = f"M={M}, {y_tag(Yq)}"
        for N in [1, 2, 3]:
            if M == 4:
                Zb = spin_sum_Z_ball(M, N, Yq)
                rep.check(Zb.overlaps(four_term_Z_ball(M, N, Yq)), f"{tag}, N={N}: スピン和の Z ≈ 4 項の式（ボールが重なる）")
                if S.r0 != 1:
                    rep.check(not Zb.overlaps(four_term_Z_ball(M, N, Yq, sign_last=1)), f"{tag}, N={N}: 否定コントロール: 最後の項の符号を + にすると交わらない")
                if S.r0 < 1:
                    rep.check(not Zb.overlaps(four_term_Z_ball(M, N, Yq, abs_zero_mode=True)), f"{tag}, N={N}: 否定コントロール: 零モードを |e(0)| で持つと交わらない")
                rep.check(not Zb.overlaps(four_term_Z_ball(M, N, Yq, half=1)), f"{tag}, N={N}: 否定コントロール: ½ を落とすと交わらない")
                continue
            Zs = spin_sum_Z(M, N, Yq)
            rep.check(Zs == four_term_Z(M, N, Yq), f"{tag}, N={N}: スピン和の Z = 4 項の式")
            c = AA(two_s2())**(QQ(M) / 2); csw = {m: cw[m].sqrt() for m in cw}
            Cp = c**N * prod(csw[m]**N + csw[m]**(-N) for m in csw); Sp = c**N * prod(csw[m]**N - csw[m]**(-N) for m in csw)
            Cm = c**N * prod(S.sw[m]**N + S.sw[m]**(-N) for m in S.sw); Sm = c**N * prod(S.sw[m]**N - S.sw[m]**(-N) for m in S.sw)
            okS2 = sum(check_Lam(M, Yq, e, cw)**N for e in S.words) == Cp and sum(parity(M, e) * check_Lam(M, Yq, e, cw)**N for e in S.words) == Sp \
                and sum(S.Lam(e)**N for e in S.words) == Cm and sum(parity(M, e) * S.Lam(e)**N for e in S.words) == Sm
            rep.check(okS2, f"{tag}, N={N}: Step 2 の C_±・S_± が ϵ の和に等しい")
            rep.check(sum(S.eta[e] * S.Lam(e)**N for e in S.words) == Sm, f"{tag}, N={N}: Step 4 Σ η̂_ϵ Λ̂_ϵ^N = S_−" + ("（両辺 0）" if S.r0 == 1 else ""))
            if S.r0 != 1:
                rep.check(Zs != four_term_Z(M, N, Yq, sign_last=1), f"{tag}, N={N}: 否定コントロール: 最後の項の符号を + にすると一致しない")
            if S.r0 < 1:
                absw = dict(S.sw); absw[M] = 1 / S.sw[M]
                rep.check(Zs != four_term_Z(M, N, Yq, hat_sw=absw), f"{tag}, N={N}: 否定コントロール: 零モードを |e(0)| で持つと一致しない")
            rep.check(Zs != four_term_Z(M, N, Yq, half=1), f"{tag}, N={N}: 否定コントロール: ½ を落とすと一致しない")
            E = ExactV(M, Yq); W = W_over(M, E.yF, E.F)
            rep.check(QQbar(E.embF((W**N).trace())) == QQbar(Zs), f"{tag}, N={N}: Step 6 の第 1 行 Z = tr(W^N)")
rep.finish()
