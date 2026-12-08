# 対象ラベル: diagonalization_of_A_theta_zero_mode_signed
#  (a) 一般の点: QQ(i)[σ, h, C, S, E_+, E_-] で、P_0 = [[ih, (-i)h], [h, h]]、R_0 = [[(-i)σ, σ], [iσ, σ]]、
#      A = [[C, iS], [-(iS), C]]、D_0 = diag(E_+, E_-) と置き、根拠の関係 2σh = 1（f6）、C + S = E_+（f7）、C - S = E_-（f8）
#      が生成するイデアル J を法として、Step 1 の P_0R_0 = R_0P_0 = I_2、Step 2 の A P_0 = P_0 D_0、Step 3 の A = (P_0 D_0) R_0 が成り立ち、
#      関係なしでは成り立たないこと。Step 1・2 の成分の鎖の各行の値も J を法として隣と一致すること。f1〜f5 も確かめる。
#  (b) 具体値: 結合定数（e(0) = 0、> 0、< 0）と M_col = 2..6 で、円分体 Q(ζ_{4M})（√M_col もこの体に在る）の中で
#      def_A_theta の定義どおりの A(θ_M) が [[C, iS], [-(iS), C]]（C = cosh e(0)、S = sinh e(0)）に等しく、
#      P_0R_0 = R_0P_0 = I_2、A(θ_M) = P_0 D_0 P_0^{-1}、D_0 = diag(exp e(0), exp(-e(0)))。
#  対照: D_0 の対角成分を入れ替えると成り立たない（e(0) ≠ 0）。e(0) < 0 では diagonalization_of_A_theta_integer_momentum の
#        Q_M = P_A(θ_M) の第 1 列の固有値は exp|e(0)| = exp(-e(0)) で、P_0 の第 1 列の固有値 exp e(0) と異なる（列が入れ替わる）。
load("../gamma_2_theta_integer_momentum_nonzero/_prelude.sage")
rep = Report("diagonalization_of_A_theta_zero_mode_signed")

# (a)
K.<ii> = QuadraticField(-1)
R = PolynomialRing(K, 'sg,h,C,S,Ep,Em')
sg, h, C, S, Ep, Em = R.gens()
J = R.ideal([2*sg*h - 1, C + S - Ep, C - S - Em])
J0 = R.ideal([R(0)])
P0 = matrix(R, [[ii*h, (-ii)*h], [h, h]])
R0 = matrix(R, [[(-ii)*sg, sg], [ii*sg, sg]])
A = matrix(R, [[C, ii*S], [-(ii*S), C]])
D0 = matrix(R, [[Ep, 0], [0, Em]])
I2 = identity_matrix(R, 2)
inJ = lambda Mx, I: all(e in I for e in Mx.list())
rep.check(ii*(-ii) == 1 and (-ii)*ii == 1 and (-ii)*(-ii) == -1 and ii + (-ii) == 0 and 1 + 1 == 2, "(a) f1〜f5")
rep.check(inJ(P0*R0 - I2, J) and not inJ(P0*R0 - I2, J0), "(a) Step 1: P_0R_0 = I_2（J を法として。関係なしでは不成立）")
rep.check(inJ(R0*P0 - I2, J) and not inJ(R0*P0 - I2, J0), "(a) Step 1: R_0P_0 = I_2")
rep.check(inJ(A*P0 - P0*D0, J) and not inJ(A*P0 - P0*D0, J0), "(a) Step 2: A P_0 = P_0 D_0")
rep.check(inJ(A - (P0*D0)*R0, J) and not inJ(A - (P0*D0)*R0, J0), "(a) Step 3: A = (P_0 D_0) R_0")
# Step 1 の (P_0R_0)_{11} の鎖と Step 2 の (AP_0)_{11}, (AP_0)_{21}, (AP_0)_{12}, (AP_0)_{22} の鎖の各行
chains = {
 "(P_0R_0)_11": [(ii*h)*((-ii)*sg) + ((-ii)*h)*(ii*sg), (ii*(-ii))*(h*sg) + ((-ii)*ii)*(h*sg), 1*(h*sg) + 1*(h*sg), (1+1)*(h*sg), 2*(h*sg), R(1)],
 "(P_0R_0)_12": [(ii*h)*sg + ((-ii)*h)*sg, ii*(h*sg) + (-ii)*(h*sg), (ii + (-ii))*(h*sg), 0*(h*sg), R(0)],
 "(P_0R_0)_21": [h*((-ii)*sg) + h*(ii*sg), (-ii)*(h*sg) + ii*(h*sg), ((-ii) + ii)*(h*sg), R(0)],
 "(P_0R_0)_22": [h*sg + h*sg, 1*(h*sg) + 1*(h*sg), 2*(h*sg), R(1)],
 "(R_0P_0)_11": [((-ii)*sg)*(ii*h) + sg*h, ((-ii)*ii)*(h*sg) + h*sg, 1*(h*sg) + 1*(h*sg), R(1)],
 "(R_0P_0)_12": [((-ii)*sg)*((-ii)*h) + sg*h, ((-ii)*(-ii))*(h*sg) + h*sg, (-1)*(h*sg) + 1*(h*sg), ((-1) + 1)*(h*sg), R(0)],
 "(R_0P_0)_21": [(ii*sg)*(ii*h) + sg*h, (ii*ii)*(h*sg) + h*sg, (-1)*(h*sg) + h*sg, R(0)],
 "(R_0P_0)_22": [(ii*sg)*((-ii)*h) + sg*h, (ii*(-ii))*(h*sg) + h*sg, 1*(h*sg) + h*sg, R(1)],
 "(AP_0)_11": [C*(ii*h) + (ii*S)*h, (ii*h)*C + (ii*h)*S, (ii*h)*(C + S), (ii*h)*Ep, (ii*h)*Ep + 0, (ii*h)*Ep + ((-ii)*h)*0, (P0*D0)[0,0]],
 "(AP_0)_21": [(-(ii*S))*(ii*h) + C*h, -((ii*S)*(ii*h)) + C*h, -((ii*ii)*(S*h)) + C*h, -((-1)*(S*h)) + C*h, -(-(S*h)) + C*h, S*h + C*h, C*h + S*h, h*C + h*S, h*(C + S), h*Ep, h*Ep + 0, h*Ep + h*0, (P0*D0)[1,0]],
 "(AP_0)_12": [C*((-ii)*h) + (ii*S)*h, ((-ii)*h)*C + (ii*h)*S, ((-ii)*h)*C + ((-(-ii))*h)*S, ((-ii)*h)*C + (-((-ii)*h))*S, ((-ii)*h)*C + (-(((-ii)*h)*S)), ((-ii)*h)*C + ((-ii)*h)*(-S), ((-ii)*h)*(C + (-S)), ((-ii)*h)*Em, 0 + ((-ii)*h)*Em, (ii*h)*0 + ((-ii)*h)*Em, (P0*D0)[0,1]],
 "(AP_0)_22": [(-(ii*S))*((-ii)*h) + C*h, -((ii*S)*((-ii)*h)) + C*h, -((ii*(-ii))*(S*h)) + C*h, -(1*(S*h)) + C*h, -(S*h) + C*h, C*h + (-(S*h)), h*C + (-(h*S)), h*C + h*(-S), h*(C + (-S)), h*Em, 0 + h*Em, h*0 + h*Em, (P0*D0)[1,1]],
}
for nm, ch in chains.items():
    ok = all((ch[j] - ch[j+1]) in J for j in range(len(ch)-1))
    rep.check(ok, f"(a) {nm} の鎖の各行が J を法として隣と一致（{len(ch)-1} 等号）")
rep.check(not inJ(A*P0 - P0*matrix(R, [[Em, 0], [0, Ep]]), J), "対照 (a): D_0 の対角を入れ替えると A P_0 = P_0 D_0 は J を法としても不成立")

# (b)
for (Yv, Zv) in ZERO_MODE_COUPLINGS:
    k = couplings(Yv, Zv)
    r = k['r']; Cv = (r + 1/r)/2; Sv = (r - 1/r)/2
    for M in range(2, 7):
        F, I_, Epp, Emm, co, si = integer_angle(M, M)
        roots = [w for w in F(M).sqrt(all=True) if to_QQbar(w, M) > 0]
        assert len(roots) == 1
        sgm = roots[0]
        hh = 1/(2*sgm)
        A_def = A_by_definition(I_, Epp, Emm, co, si, k)
        A_form = matrix(F, [[Cv, I_*Sv], [-(I_*Sv), Cv]])
        rep.check(A_def == A_form, f"(b) (Y,Z)=({Yv},{Zv}), M={M}: 定義どおりの A(θ_M) = [[C, iS], [-(iS), C]]")
        P0v = matrix(F, [[I_*hh, -I_*hh], [hh, hh]])
        R0v = matrix(F, [[-I_*sgm, sgm], [I_*sgm, sgm]])
        D0v = matrix(F, [[r, 0], [0, 1/r]])
        rep.check(P0v*R0v == 1 and R0v*P0v == 1 and P0v.inverse() == R0v, f"(b) (Y,Z)=({Yv},{Zv}), M={M}: P_0R_0 = R_0P_0 = I_2、P_0^{{-1}} = R_0")
        rep.check(A_def == (P0v*D0v)*P0v.inverse(), f"(b) (Y,Z)=({Yv},{Zv}), M={M}: A(θ_M) = P_0 D_0 P_0^{{-1}}（e(0) の符号 {sign(r-1)}）")
        if r != 1:
            rep.check(A_def != (P0v*matrix(F, [[1/r, 0], [0, r]]))*R0v, f"対照 (b) (Y,Z)=({Yv},{Zv}), M={M}: D_0 の対角を入れ替えると不成立")
        if r < 1:
            F2, I2_, Ep2, Em2, co2, si2 = integer_angle(M, -M)
            g2m = gamma2_by_definition(I2_, Ep2, co2, si2, k)
            absg2 = -Sv  # |γ_2(θ_M)| = |sinh e(0)| = -sinh e(0)（e(0) < 0）
            PA = matrix(F, [[-absg2/(2*sgm*g2m), absg2/(2*sgm*g2m)], [hh, hh]])
            col = PA.column(0)
            rep.check(A_def*col == (1/r)*col and (1/r) > 1, f"対照 (b) (Y,Z)=({Yv},{Zv}), M={M}: e(0) < 0 では P_A(θ_M) の第 1 列の固有値は exp(-e(0)) = exp|e(0)|")
rep.finish()
