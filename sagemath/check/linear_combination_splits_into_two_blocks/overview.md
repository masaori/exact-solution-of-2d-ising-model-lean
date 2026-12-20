# 線型結合を二つの連続した族に分ける検算

**対象ラベル**: `linear_combination_splits_into_two_blocks`

`QQ(i)` 上の 2 行 1 列の行列族で、前半・後半の長さ `r,s=0,\dots,3` を取り、本文の空和、末項分離、帰納法の代入、加法結合律、後半の末項の結合を一行ずつ比べる。浮動小数点は使わない。一般の長さについては本文の帰納法と Lean の具体版が担う。

`check_induction.sage` を実行し、`RESULT: PASS` を確かめる。
