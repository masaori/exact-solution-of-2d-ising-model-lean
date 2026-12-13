# 対象ラベル: binary_word_to_sign_word_is_bijective
# ς : {0,1} → {-1,1}、ς(e) := 2e - 1 について、{0,1}^r → {-1,1}^r、ε ↦ (ς(ε_1),…,ς(ε_r)) が全単射であること。
# 証明の各段（ς の値、ς が全単射、逆写像 τ ↦ (τ+1)/2、成分ごとに当てた写像が全単射でその逆が成分ごとの逆）を
# r = 1..10 の全ての元で厳密（ZZ・QQ）に確かめる。
import itertools

count = 0
neg = 0


def varsigma(e):
    return 2 * e - 1


def varsigma_inv(tau):
    return (QQ(tau) + 1) / 2


# 主張の ς(1) = 1、ς(0) = -1
assert varsigma(1) == 1 and varsigma(0) == -1
count += 2
# 証明の段「ς は全単射」と逆写像 τ ↦ (τ+1)/2
assert sorted(varsigma(e) for e in [0, 1]) == [-1, 1]
count += 1
for e in [0, 1]:
    assert varsigma_inv(varsigma(e)) == e
    count += 1
for tau in [-1, 1]:
    assert varsigma(varsigma_inv(tau)) == tau
    assert varsigma_inv(tau) in [0, 1]
    count += 2

for r in range(1, 11):
    words = [tuple(w) for w in itertools.product([0, 1], repeat=r)]
    signs = [tuple(w) for w in itertools.product([-1, 1], repeat=r)]
    f = lambda w: tuple(varsigma(e) for e in w)
    g = lambda v: tuple(varsigma_inv(tau) for tau in v)
    imgs = [f(w) for w in words]
    # 単射・全射
    assert len(set(imgs)) == len(words) == 2 ^ r
    assert set(imgs) == set(signs)
    count += 2
    # 成分ごとに逆写像を当てたものが左右の逆
    for w in words:
        assert g(f(w)) == w
        count += 1
    for v in signs:
        assert f(g(v)) == v
        count += 1

    # 否定コントロール: ς を恒等 e ↦ e に替えた写像は {-1,1}^r の上へ写らない
    # （像の成分は -1 を一つも含まないので、{-1,1}^r の元で像に入るのは (1,…,1) だけ）
    bad_imgs = set(tuple(e for e in w) for w in words)
    assert set(signs) & bad_imgs == {tuple([1] * r)}
    assert len(set(signs) - bad_imgs) == 2 ^ r - 1
    neg += 1

print(f"binary_word_to_sign_word_is_bijective: PASS ({count} checks, negative controls {neg})")
