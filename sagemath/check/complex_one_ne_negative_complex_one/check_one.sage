# 対象ラベル: complex_one_ne_negative_complex_one。
# 1_C ≠ −1_C の証明の鎖: 2_C = 1_C + 1_C（one_plus_one_is_two_in_cc）、(−1_C) + 1_C = 0_C（negation_plus_self_is_zero_in_cc）、
# ι の単射性で 2_C = 0_C なら 2 = 0、2 ≠ 0（real_two_is_nonzero）。
# 仮定 1_C = −1_C を第 1 項へ当てる行は仮定のもとでだけ成り立ち、実際には外れる（否定コントロール）。
# 厳密に QQbar（C の部分体）と QQ（ι の像の元の実部）で比べる。浮動小数点は使わない。
n = 0; fail = 0
def check(ok, label):
    global n, fail
    n += 1
    if not ok:
        fail += 1
    print(("PASS" if ok else "FAIL") + ": " + label)

one_c = QQbar(1); two_c = QQbar(2); zero_c = QQbar(0)
check(two_c == one_c + one_c, "1 行目: 2_C = 1_C + 1_C")
check((-one_c) + one_c == zero_c, "3 行目: (−1_C) + 1_C = 0_C")
check(QQ(2) != QQ(0) and two_c != zero_c and two_c.real() == QQ(2) and zero_c.real() == QQ(0), "2 ≠ 0 と、ι の像 2_C・0_C の実部が 2・0（単射性の当てはめ）")
check(one_c + one_c != (-one_c) + one_c, "否定コントロール: 仮定の行 1_C + 1_C = (−1_C) + 1_C は実際には成り立たない")
check(one_c != -one_c, "結論: 1_C ≠ −1_C")
print(f"\n{n - fail}/{n} PASS")
if fail:
    raise SystemExit(1)
