/-
# 抽象テンソル冪の基底（宣言を持たないファイル）

抽象テンソル冪 `⨂[K] (_ : Fin M), V` の基底 `Ising2D.tensorPowBasis`・`Ising2D.matTensorPowBasis` と、
行列単位の族を mathlib の `Matrix.stdBasis` で述べた `Ising2D.matrixUnitBasis` は、mathlib の `Module.Basis`・
`PiTensorProduct` で述べた宣言で、本文の `tensor_basis`（行列単位のクロネッカー積の族が `Mat(2^M, ℂ)` の基底であるという
具体的な主張）の具体版ではない。具体版は mathlib の線型代数の一般論を直接使わないので、これらは導出のファイル
`TheoremTensorBasisFromNecSuf.lean` に置く。参照用ノート `structured-latex/notes/002_linear_space_general.ts` が
抽象版の置き場としてこのファイルのパスを指すため、このファイルは宣言を持たずに残す。
-/
import Ising2D.Basic
