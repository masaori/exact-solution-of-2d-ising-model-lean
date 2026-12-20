# 基底列行列の両側逆行列の検算

**対象ラベル**: `matrix_of_basis_columns_has_inverse`

`QQ(i)` の 1〜4 次元で可逆な基底列行列を作り、各標準列の基底展開の係数から `C` を構成する。`PC=I` を成分の七段で、`CP=I` を示すための `P((CP)e'_l-e'_l)=0` を七段で確かめる。列を重複させた行列を否定コントロールとする。浮動小数点は使わない。一般の場合は本文と Lean の証明が担う。

`check_two_sided_inverse.sage` を実行し、`RESULT: PASS` を確かめる。
