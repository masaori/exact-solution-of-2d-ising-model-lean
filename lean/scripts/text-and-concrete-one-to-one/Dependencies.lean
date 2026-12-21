/-
本文のブロックと具体版の宣言の一対一の検査（`check.sh`）が読む、具体版の宣言の docstring と証明の依存の書き出し。
`check.sh` が `lake env lean` で実行する。ライブラリの一部ではない。突き合わせは `compare.ts` が行う。

書き出すのは Ising2D のモジュールの宣言（自動生成の定数・構成子・射影は、それを生んだ宣言へ戻す。戻し方は
繋がりの検査 `scripts/connection-to-final-theorem/Connection.lean` と同じ）について、次の二種類の行である（タブ区切り）。
- `DECL  <宣言>  <モジュール>  <種類>  <具体版か>  <docstring の先頭の太字>`
  種類は定理なら `theorem`、それ以外は `other`。具体版かは、繋がりの検査と同じ分類（必要十分版・導出・RoutesNotAdopted を除く）で
  具体版なら `1`、そうでなければ `0`。docstring の先頭の太字は、docstring が `**` で始まるときの最初の `**…**` の中身
  （タブと改行は空白に替える）で、無ければ空。
- `USES  <宣言>  <使う宣言>`
  宣言の本体（定理なら証明、定義なら定義の式）が直接使う Ising2D の宣言。
  自動生成の補助（`._proof_1`・`.match_1` など）の本体が使うものも、それを生んだ宣言が使うものに数える。
  存在から一つを選ぶ `Classical.choose`・`Exists.choose`（と `choose_spec`）の述語の引数は数えない（`bodyConstants`）。
  使わない束縛の値（`have _h := 補題; …` の `補題`）も数えない（`bodyConstants`）。
- `TYPE  <宣言>  <型に現れる定数>`
  主張で引く記号の出どころを確かめるため、宣言の型に現れる定数を本体とは別に書き出す。
別の `.lake/text-and-concrete-one-to-one/external.tsv` には、同じ数え方で Ising2D の宣言の本体が直接使う
Ising2D の外の定数を `USES  <宣言>  <定数>` の行で書く。迂回の検査は、具体版から補助宣言をたどって読む。
-/
import Ising2D
import Lean.Meta.Tactic.Delta
open Lean

example {m : Type*} [Fintype m] [DecidableEq m]
    (A B : Matrix m m ℝ) (h : A * B = B * A) :
    NormedSpace.exp A * NormedSpace.exp B = NormedSpace.exp (A + B) :=
  Ising2D.matrix_exp_product A B h

example {m : Type*} [Fintype m] [DecidableEq m]
    (A B : Matrix m m ℂ) (h : A * B = B * A) :
    NormedSpace.exp A * NormedSpace.exp B = NormedSpace.exp (A + B) :=
  Ising2D.matrix_exp_product A B h

example {m : Type*} [Fintype m] [DecidableEq m] (A : Matrix m m ℝ) : True := by
  have h := Ising2D.exp_converges A
  exact True.intro

example {m : Type*} [Fintype m] [DecidableEq m] (A : Matrix m m ℂ) : True := by
  have h := Ising2D.exp_converges A
  exact True.intro

example {m : Type*} [Fintype m] (AN : ℕ → Matrix m m ℝ) (A A' : Matrix m m ℝ) : True := by
  have h := Ising2D.matrix_limit_unique AN A A'
  exact True.intro

example {m : Type*} [Fintype m] (AN : ℕ → Matrix m m ℂ) (A A' : Matrix m m ℂ) : True := by
  have h := Ising2D.matrix_limit_unique AN A A'
  exact True.intro

example (z : ℕ → ℝ) : True := by
  have h := Ising2D.matrix_completeness_scalar z
  exact True.intro

example (z : ℕ → ℂ) : True := by
  have h := Ising2D.matrix_completeness_scalar z
  exact True.intro

example (z w : ℝ) : True := by
  have h := Ising2D.absolute_value_of_real_or_complex_basic_properties z w
  exact True.intro

example (z w : ℂ) : True := by
  have h := Ising2D.absolute_value_of_real_or_complex_basic_properties z w
  exact True.intro

example (z : ℝ) : True := by
  have h := Ising2D.matrix_completeness_abs_im_le_norm z
  exact True.intro

example (z : ℂ) : True := by
  have h := Ising2D.matrix_completeness_abs_im_le_norm z
  exact True.intro

example (z : ℝ) : |RCLike.re z| ≤ ‖z‖ :=
  Ising2D.matrix_completeness_abs_re_le_norm z

example (z : ℂ) : |RCLike.re z| ≤ ‖z‖ :=
  Ising2D.matrix_completeness_abs_re_le_norm z

example {m : Type*} [Fintype m] (B : ℕ → Matrix m m ℝ) : True := by
  have h := Ising2D.matrix_completeness_series B
  exact True.intro

example {m : Type*} [Fintype m] (B : ℕ → Matrix m m ℂ) : True := by
  have h := Ising2D.matrix_completeness_series B
  exact True.intro

def userName (n : Name) : Name := (privateToUserName? n).getD n

/-- 親の名前を環境で引く。private の宣言から生まれた match の式などは、親が private の接頭辞付きの名前では
見つからず公開名で在ることがあるので、両方を引く。 -/
def findParent (env : Environment) (p : Name) : Option Name :=
  if env.contains p then some p
  else match privateToUserName? p with
    | some u => if env.contains u then some u else none
    | none => none

/-- 数字と `_` だけからなり、数字で始まり数字で終わるか（`1`・`1_1`）。 -/
def isDigits (s : String) : Bool :=
  !s.isEmpty && s.all (fun c => c.isDigit || c == '_') && s.front.isDigit && s.back.isDigit

/-- `eq_1`・`match_2`・`match_1_1`・`proof_3` のような番号付きの自動生成の名前か。 -/
def numberedGenerated (s : String) : Bool :=
  ["eq_", "match_", "proof_"].any fun pre => s.startsWith pre && isDigits (s.drop pre.length).toString

/-- 自動生成の定数・構成子・射影を、それを生んだ宣言へ戻す。
ユーザーの宣言を畳まないよう、名前の形だけでなく親の種類も見る。帰納型の付属物（`rec` など）は親が帰納型のとき、
`inj`・`injEq`・`sizeOf_spec`・`noConfusion` は親が構成子のときだけ畳む。`ext`・`ext_iff` は手で書いた定理と見分けられないので畳まない。 -/
partial def rootDecl (env : Environment) (n : Name) : Name :=
  match env.find? n with
  | some (.ctorInfo c) => rootDecl env c.induct
  | _ =>
    if let some info := env.getProjectionFnInfo? n then
      match env.find? info.ctorName with
      | some (.ctorInfo c) => rootDecl env c.induct
      | _ => n
    else
      match n with
      | .str p s =>
        match findParent env p with
        | none => n
        | some q =>
          let parentIsInductive := match env.find? q with
            | some (.inductInfo _) => true
            | _ => false
          let parentIsCtor := match env.find? q with
            | some (.ctorInfo _) => true
            | _ => false
          let generated := s.startsWith "_" || numberedGenerated s ||
            s == "eq_def" || s == "eq_unfold" || s == "splitter" || s == "congr_simp" ||
            (parentIsCtor && (s == "inj" || s == "injEq" || s == "sizeOf_spec" || s == "noConfusion")) ||
            (parentIsInductive && ["casesOn", "recOn", "rec", "noConfusion", "noConfusionType",
              "ctorIdx", "below", "brecOn", "ibelow", "binductionOn",
              "ofNat", "toCtorIdx", "ctorElim", "ctorElimType", "ofNat_ctorIdx"].contains s)
          if generated then rootDecl env q else n
      | _ => n

/-- 存在から一つを選ぶ関数とその性質。述語の引数 `p` は、存在の証明 `h : ∃ x, p x` の型（主張）そのものである。 -/
def choicePredicateFns : List Name :=
  [``Classical.choose, ``Classical.choose_spec, ``Exists.choose, ``Exists.choose_spec]

/-- 本体が使う定数を集める。ただし、`choicePredicateFns` に直接渡した述語の引数（第 2 引数）だけはたどらない。
述語は存在の証明の型（主張）で、そこにしか現れない定数は、選んだ値の定義がそれを使ったことにならない（存在の証明はたどる）。
また、本体が束縛した変数を使わない束縛（`have _h := 補題; …` が作る `let`・`letFun`・β 簡約できる `(fun _h => …) 補題`）の
値と型は数えない。値は項に残るが、証明はそれを使っていない。
共有された部分項を二度たどらないよう、たどった部分項を覚える（束縛の外の文脈に結果が依らないので、覚えてよい）。 -/
partial def bodyConstantsAux (e : Expr) : StateM (Std.HashSet Expr × Std.HashSet Name) Unit := do
  if (← get).1.contains e then return
  modify fun (v, s) => (v.insert e, s)
  match e with
  | .const n _ => modify fun (v, s) => (v, s.insert n)
  | .app f a =>
    if let .lam _ _ b _ := f then
      if !b.hasLooseBVar 0 then
        bodyConstantsAux b
        return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        if !b.hasLooseBVar 0 then
          bodyConstantsAux b
          return
    let fn := e.getAppFn
    let args := e.getAppArgs
    if fn.isConst && choicePredicateFns.contains fn.constName! && args.size ≥ 2 then
      bodyConstantsAux fn
      for i in [0:args.size] do
        if i != 1 then bodyConstantsAux args[i]!
    else
      bodyConstantsAux f
      bodyConstantsAux a
  | .letE _ t v b _ =>
    if b.hasLooseBVar 0 then
      bodyConstantsAux t
      bodyConstantsAux v
    bodyConstantsAux b
  | .lam _ t b _ | .forallE _ t b _ =>
    bodyConstantsAux t
    bodyConstantsAux b
  | .mdata _ b | .proj _ _ b => bodyConstantsAux b
  | _ => pure ()

def bodyConstants (e : Expr) : Array Name :=
  ((bodyConstantsAux e).run ({}, {})).2.2.toArray

/-- 定理の仮定と束縛変数を除いた結論。記号の使用は結論だけで確かめる。 -/
partial def conclusion (e : Expr) : Expr :=
  match e with
  | .forallE _ _ body _ => conclusion body
  | _ => e

def rawBodyUses (inIsing : Name → Bool) (constants : Array Name) : Std.HashSet Name := Id.run do
  let mut used : Std.HashSet Name := {}
  for d in constants do
    if inIsing d then used := used.insert d
  return used

def hasComponent (n : Name) (c : String) : Bool :=
  n.components.any fun x => x.toString == c

def isIsingModule (m : Name) : Bool := (`Ising2D).isPrefixOf m

/-- 具体版で、退避した経路の置き場でないモジュールか（繋がりの検査と同じ）。 -/
def countedModule (m : Name) : Bool :=
  isIsingModule m && !hasComponent m "NecSuf" && !m.getString!.endsWith "FromNecSuf" &&
    !hasComponent m "RoutesNotAdopted"

/-- 宣言の名前が必要十分版か導出のものか（繋がりの検査と同じ）。 -/
def necSufOrDerivationName (u : Name) : Bool :=
  hasComponent u "NecSuf" ||
    match u with
    | .str _ last => (last.toLower.splitOn "necsuf").length > 1
    | _ => false

/-- docstring が `**` で始まるとき、最初の `**…**` の中身を返す。 -/
def leadingBold (doc : String) : String :=
  let d := doc.trimAsciiStart.toString
  if d.startsWith "**" then
    let rest := (d.drop 2).toString
    match rest.splitOn "**" with
    | head :: _ :: _ => (head.replace "\t" " ").replace "\n" " "
    | _ => ""
  else ""

/-- 型の β・let・略記を正規化し、対象の数または行列の型を識別する。
型変数や展開できない式は未判定のままにする。 -/
partial def bypassTypeTag (e : Expr) (fuel : Nat := 12) : CoreM String := do
  match e with
  | .mdata _ body =>
    if fuel == 0 then return "UNRESOLVED"
    return ← bypassTypeTag body (fuel - 1)
  | .letE _ _ value body _ =>
    if fuel == 0 then return "UNRESOLVED"
    return ← bypassTypeTag (body.instantiate1 value) (fuel - 1)
  | .forallE _ domain body _ =>
    if fuel == 0 || body.hasLooseBVar 0 then return "UNRESOLVED"
    match body with
    | .forallE _ innerDomain element _ =>
      if element.hasLooseBVar 0 then return "UNRESOLVED"
      let outerIndex := domain.getAppFn.isConst && domain.getAppFn.constName! == ``Fin
      let innerIndex := innerDomain.getAppFn.isConst && innerDomain.getAppFn.constName! == ``Fin
      unless outerIndex && innerIndex do
        let outer ← bypassTypeTag domain (fuel - 1)
        let inner ← bypassTypeTag innerDomain (fuel - 1)
        if ["Int", "Real", "Complex"].contains outer ||
            ["Int", "Real", "Complex"].contains inner then return "Other"
        return "UNRESOLVED"
      let tag ← bypassTypeTag element (fuel - 1)
      if tag == "Complex" then return "MatrixComplex"
      if tag == "Real" then return "MatrixReal"
      if tag == "UNRESOLVED" then return "UNRESOLVED"
      return "Other"
    | _ =>
      let tag ← bypassTypeTag body (fuel - 1)
      if ["Complex", "Real", "Int"].contains tag then return "Other"
      return "UNRESOLVED"
  | _ => pure ()
  let reduced := e.headBeta
  if reduced != e then
    if fuel == 0 then return "UNRESOLVED"
    return ← bypassTypeTag reduced (fuel - 1)
  let head := e.getAppFn
  if !head.isConst then return "UNRESOLVED"
  let name := head.constName!
  if name == ``Int then return "Int"
  if name == ``Real then return "Real"
  if name == ``Complex then return "Complex"
  if name == ``Matrix then
    let args := e.getAppArgs
    if args.size != 3 then return "UNRESOLVED"
    let coefficient ← bypassTypeTag args[2]! fuel
    if coefficient == "Real" then return "MatrixReal"
    if coefficient == "Complex" then return "MatrixComplex"
    if coefficient == "UNRESOLVED" then return "UNRESOLVED"
    return "Other"
  match (← getEnv).find? name with
  | some (.inductInfo _) => return "Other"
  | some (.defnInfo _) =>
    if fuel == 0 then return "UNRESOLVED"
    if let some unfolded ← Lean.Meta.delta? e (fun n => n == name) then
      return ← bypassTypeTag unfolded (fuel - 1)
    return "UNRESOLVED"
  | _ => return "UNRESOLVED"

#eval show CoreM Unit from do
  let real := mkConst ``Real
  let complex := mkConst ``Complex
  let matrix := mkApp3 (mkConst ``Matrix) (mkApp (mkConst ``Fin) (mkNatLit 2))
    (mkApp (mkConst ``Fin) (mkNatLit 2)) complex
  let matrixAlias := mkApp (mkConst ``Ising2D.TensorPow) (mkNatLit 2)
  let betaComplex := mkApp (.lam `T (mkSort .zero) (.bvar 0) .default) complex
  let letComplex := Expr.letE `T (mkSort .zero) complex (.bvar 0) false
  let functionType ← mkArrow complex complex
  let matrixFunctionType ← mkArrow (mkApp (mkConst ``Fin) (mkNatLit 2))
    (← mkArrow (mkApp (mkConst ``Fin) (mkNatLit 2)) complex)
  let matrixRealFunctionType ← mkArrow (mkApp (mkConst ``Fin) (mkNatLit 2))
    (← mkArrow (mkApp (mkConst ``Fin) (mkNatLit 2)) real)
  let unknownFunctionType ← mkArrow complex (.bvar 0)
  let unknownMatrixFunctionType ← mkArrow complex (← mkArrow complex (.bvar 0))
  let complexFunctionType ← mkArrow complex (← mkArrow complex complex)
  for (e, expected) in #[(real, "Real"), (complex, "Complex"), (matrix, "MatrixComplex"),
      (matrixAlias, "MatrixComplex"), (betaComplex, "Complex"), (letComplex, "Complex"),
      (functionType, "Other"), (matrixFunctionType, "MatrixComplex"),
      (matrixRealFunctionType, "MatrixReal"), (unknownFunctionType, "UNRESOLVED"),
      (unknownMatrixFunctionType, "UNRESOLVED"), (complexFunctionType, "Other"),
      (mkConst ``Nat, "Other"),
      (Expr.bvar 0, "UNRESOLVED")] do
    let actual ← bypassTypeTag e
    unless actual == expected do
      throwError "型ガードの負テスト: {expected} と判定すべき式を {actual} と判定した"
  unless (← bypassTypeTag complex 0) == "Complex" do
    throwError "型ガードの負テスト: 展開回数の上限で既知の複素数型を見失った"
  unless (← bypassTypeTag (.bvar 0) 0) == "UNRESOLVED" do
    throwError "型ガードの負テスト: 型変数を確定した型と誤認した"

/-- 汎用宣言の最初の型引数そのもの、またはその型の行列か。 -/
def bypassSourceTypeShape (e : Expr) (sourceType : Option Nat) : String := Id.run do
  let some index := sourceType | return "UNRESOLVED_TYPE"
  if e == .bvar index then return "PARAM"
  if e.isAppOf ``Matrix && e.getAppArgs.size == 3 && e.getAppArgs[2]! == .bvar index then
    return "MATRIX_PARAM"
  match e with
  | .forallE _ _ (.forallE _ _ element _) _ =>
    if element == .bvar (index + 2) then return "MATRIX_PARAM"
  | _ => pure ()
  return "UNRESOLVED_TYPE"

/-- 補題の最大の適用から型引数を読む。部分適用を重ねて記録しない。 -/
partial def matrixSumIndexTag (e : Expr) (fuel : Nat := 12) (twoSensitive : Bool := false) : CoreM String := do
  if e.isBVar || e.isFVar || e.isMVar then return "UNRESOLVED_TYPE"
  if e.isAppOf ``Fin then
    if !twoSensitive then return "FinIndex"
    let dimension := e.getAppArgs[0]!
    if dimension == mkNatLit 2 then return "FinTwoIndex"
    if dimension.isRawNatLit then return "OtherIndex"
    if dimension.isAppOfArity ``OfNat.ofNat 3 &&
        dimension.getAppArgs[0]! == mkConst ``Nat &&
        dimension.getAppArgs[1]!.isRawNatLit then return "OtherIndex"
    return "UNRESOLVED_TYPE"
  match e with
  | .forallE _ domain body _ =>
    if body.hasLooseBVar 0 then return "UNRESOLVED"
    if domain.isAppOf ``Fin && body.isAppOf ``Fin &&
        body.getAppArgs[0]! == mkNatLit 2 then
      return "BinaryWordIndex"
  | _ => pure ()
  if fuel == 0 then return "UNRESOLVED"
  let reduced := e.headBeta
  if reduced != e then return ← matrixSumIndexTag reduced (fuel - 1) twoSensitive
  if e.getAppFn.isConst then
    if let some unfolded ← Lean.Meta.delta? e (fun n => n == e.getAppFn.constName!) then
      return ← matrixSumIndexTag unfolded (fuel - 1) twoSensitive
    return "OtherIndex"
  return "UNRESOLVED_TYPE"

#eval show CoreM Unit from do
  let fin := mkApp (mkConst ``Fin) (mkNatLit 3)
  let binaryWord ← mkArrow fin (mkApp (mkConst ``Fin) (mkNatLit 2))
  unless (← matrixSumIndexTag fin) == "FinIndex" &&
      (← matrixSumIndexTag (mkApp (mkConst ``Fin) (mkNatLit 2)) 12 true) == "FinTwoIndex" &&
      (← matrixSumIndexTag fin 12 true) == "OtherIndex" &&
      (← matrixSumIndexTag (mkApp (mkConst ``Fin) (.bvar 0)) 12 true) == "UNRESOLVED_TYPE" &&
      (← matrixSumIndexTag binaryWord 12 true) == "BinaryWordIndex" &&
      (← matrixSumIndexTag binaryWord) == "BinaryWordIndex" &&
      (← matrixSumIndexTag (mkApp (mkConst ``Ising2D.Conf) (mkNatLit 3))) == "BinaryWordIndex" &&
      (← matrixSumIndexTag (mkConst ``Nat)) == "OtherIndex" &&
      (← matrixSumIndexTag (.bvar 0)) == "UNRESOLVED_TYPE" do
    throwError "行列和の添字型の判定が不正"

partial def typedExternalUsesAux (guards : Std.HashMap Name (Option (Array Nat)))
    (e : Expr) (sourceType : Option Nat) (finiteTypes : List Nat) (allowType : Bool) :
    StateT (Std.HashSet (Expr × Option Nat × List Nat) × Std.HashSet (Name × String)) CoreM Unit := do
  if (← get).1.contains (e, sourceType, finiteTypes) then return
  modify fun (seen, found) => (seen.insert (e, sourceType, finiteTypes), found)
  let reduced := e.headBeta
  if reduced != e then
    typedExternalUsesAux guards reduced sourceType finiteTypes allowType
    return
  match e with
  | .const name _ =>
    if let some guard := guards[name]? then
      let tag := if guard.isNone then "-" else "UNRESOLVED_BARE"
      modify fun (seen, found) => (seen, found.insert (name, tag))
  | .app f a =>
    if let .lam _ _ b _ := f then
      typedExternalUsesAux guards (b.instantiate1 a) sourceType finiteTypes allowType
      return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        typedExternalUsesAux guards (b.instantiate1 (e.getAppArgs[2]!)) sourceType finiteTypes allowType
        return
    let fn := e.getAppFn
    let args := e.getAppArgs
    if fn.isConst then
      let name := fn.constName!
      if let some guard := guards[name]? then
        let tag ← match guard with
          | none => pure "-"
          | some indices =>
            if indices.any (· ≥ args.size) then pure "UNRESOLVED_PARTIAL"
            else do
              let mut tags : Array String := #[]
              for index in indices do
                let classified ← if name == ``Matrix.sum_apply && index == 3 then
                    if let .bvar i := args[index]! then
                      pure (if finiteTypes.contains i then "FiniteTypeParam" else "UNRESOLVED_TYPE")
                    else matrixSumIndexTag args[index]!
                  else if (name == ``Matrix.conjTranspose_one || name == ``Matrix.transpose_one) && index == 0 then
                    matrixSumIndexTag args[index]! 12 true
                  else bypassTypeTag args[index]!
                let classified := if classified == "UNRESOLVED" then
                    bypassSourceTypeShape args[index]! sourceType else classified
                tags := tags.push classified
              pure (if tags.contains "UNRESOLVED" || tags.contains "UNRESOLVED_TYPE" then "UNRESOLVED_TYPE" else
                String.intercalate "," tags.toList)
        modify fun (seen, found) => (seen, found.insert (name, tag))
      if choicePredicateFns.contains name && args.size ≥ 2 then
        for i in [0:args.size] do
          if i != 1 then typedExternalUsesAux guards args[i]! sourceType finiteTypes allowType
        return
    if !fn.isConst then typedExternalUsesAux guards fn sourceType finiteTypes allowType
    for arg in args do typedExternalUsesAux guards arg sourceType finiteTypes allowType
  | .letE _ t v b _ =>
    if b.hasLooseBVar 0 then
      typedExternalUsesAux guards t sourceType finiteTypes allowType
      typedExternalUsesAux guards v sourceType finiteTypes allowType
    typedExternalUsesAux guards b (sourceType.map (· + 1)) (finiteTypes.map (· + 1)) allowType
  | .lam _ t b _ =>
    typedExternalUsesAux guards t sourceType finiteTypes allowType
    let next := if sourceType.isNone && allowType && t.isSort then some 0 else sourceType.map (· + 1)
    let nextFinite := match t with
      | .app (.const ``Fintype _) (.bvar i) => (i + 1) :: finiteTypes.map (· + 1)
      | _ => finiteTypes.map (· + 1)
    typedExternalUsesAux guards b next nextFinite allowType
  | .forallE _ t b _ =>
    typedExternalUsesAux guards t sourceType finiteTypes allowType
    typedExternalUsesAux guards b (sourceType.map (· + 1)) (finiteTypes.map (· + 1)) allowType
  | .mdata _ b | .proj _ _ b => typedExternalUsesAux guards b sourceType finiteTypes allowType
  | _ => pure ()

def typedExternalUses (guards : Std.HashMap Name (Option (Array Nat))) (e : Expr)
    (sourceType : Option Nat := none) (finiteTypes : List Nat := []) : CoreM (Std.HashSet (Name × String)) := do
  let allowType := match e with
    | .lam _ t _ _ => t.isSort
    | _ => false
  return (← (typedExternalUsesAux guards e sourceType finiteTypes allowType).run ({}, {})).2.2

/-- 呼出しで有限型の仮定を持つ型引数。型引数だけから有限性を推測しない。 -/
def finiteTypeArguments (declarationType : Expr) (arguments : Array Expr) : List Nat := Id.run do
  let mut type := declarationType
  let mut finiteTypes := []
  for position in [0:arguments.size] do
    match type with
    | .forallE _ binderType body _ =>
      if let .app (.const ``Fintype _) (.bvar index) := binderType then
        if index < position then
          let argument := arguments[position - index - 1]!
          if argument.isBVar then finiteTypes := argument.bvarIdx! :: finiteTypes
      type := body
    | _ => break
  return finiteTypes

/-- `RCLike` の仮定を伴う型引数。具体型へ特殊化していなければ型変数として追う。 -/
def sourceTypeArgument (declarationType : Expr) (arguments : Array Expr) : Option Nat := Id.run do
  let mut type := declarationType
  let mut candidates := []
  for position in [0:arguments.size] do
    match type with
    | .forallE _ binderType body _ =>
      if let .app (.const ``RCLike _) (.bvar index) := binderType then
        if index < position then
          let argument := arguments[position - index - 1]!
          if argument.isBVar && !candidates.contains argument.bvarIdx! then
            candidates := argument.bvarIdx! :: candidates
      type := body
    | _ => break
  return if candidates.length == 1 then candidates.head? else none

#eval show CoreM Unit from do
  let finiteType := mkForall `α BinderInfo.implicit (mkSort .zero)
    (mkForall `inst BinderInfo.instImplicit (mkApp (mkConst ``Fintype) (.bvar 0))
      (mkConst ``True))
  unless finiteTypeArguments finiteType #[.bvar 4, .bvar 3] == [4] &&
      finiteTypeArguments finiteType #[.bvar 4] == [] do
    throwError "有限型の呼出し引数の判定が不正"
  let scalarType := mkForall `𝕂 BinderInfo.implicit (mkSort .zero)
    (mkForall `inst BinderInfo.instImplicit (mkApp (mkConst ``RCLike) (.bvar 0))
      (mkConst ``True))
  unless sourceTypeArgument scalarType #[.bvar 5, .bvar 4] == some 5 &&
      sourceTypeArgument scalarType #[.bvar 5] == none do
    throwError "係数型の呼出し引数の判定が不正"

#eval show CoreM Unit from do
  let guards : Std.HashMap Name (Option (Array Nat)) :=
    ({} : Std.HashMap Name (Option (Array Nat))).insert ``Matrix.sum_apply (some #[2, 3])
  let application (index : Expr) := mkAppN (mkConst ``Matrix.sum_apply)
    #[mkConst ``Nat, mkConst ``Nat, mkConst ``Complex, index]
  let generic := .lam `ι (mkSort .zero) (application (.bvar 0)) .default
  let finite := .lam `ι (mkSort .zero)
    (.lam `inst (mkApp (mkConst ``Fintype) (.bvar 0))
      (application (.bvar 1)) .default) .default
  unless (← typedExternalUses guards generic).contains (``Matrix.sum_apply, "UNRESOLVED_TYPE") do
    throwError "有限型の根拠がない添字を確定した"
  unless (← typedExternalUses guards finite).contains (``Matrix.sum_apply, "Complex,FiniteTypeParam") do
    throwError "有限型の仮定を持つ添字を見失った"
  for (index, expected) in #[(mkConst ``Nat, "Complex,OtherIndex"),
      (mkApp (mkConst ``Fin) (mkNatLit 3), "Complex,FinIndex")] do
    let actual ← typedExternalUses guards ((mkApp generic index).headBeta)
    unless actual.contains (``Matrix.sum_apply, expected) do
      throwError "呼出側で確定した添字型 {expected} を見失った"

#eval show CoreM Unit from do
  for lemmaName in [``Matrix.conjTranspose_one, ``Matrix.transpose_one] do
    let guards : Std.HashMap Name (Option (Array Nat)) :=
      ({} : Std.HashMap Name (Option (Array Nat))).insert lemmaName (some #[0, 1])
    for (index, expected) in #[(mkApp (mkConst ``Fin) (mkNatLit 2), "FinTwoIndex,Complex"),
        (mkApp (mkConst ``Fin) (mkNatLit 3), "OtherIndex,Complex"),
        (mkApp (mkConst ``Ising2D.Conf) (mkNatLit 3), "BinaryWordIndex,Complex"),
        (mkApp (mkConst ``Fin) (.bvar 0), "UNRESOLVED_TYPE")] do
      let application := mkAppN (mkConst lemmaName) #[index, mkConst ``Complex]
      let found ← typedExternalUses guards application
      unless found.contains (lemmaName, expected) do
        throwError "恒等行列の転置補題 {lemmaName} の添字型 {expected} を見失った"

#eval show CoreM Unit from do
  let guards : Std.HashMap Name (Option (Array Nat)) :=
    ({} : Std.HashMap Name (Option (Array Nat))).insert ``mul_assoc (some #[0])
  let applied := mkApp
    (.lam `T (mkSort .zero) (mkApp (mkConst ``mul_assoc) (.bvar 0)) .default)
    (mkConst ``Complex)
  let found ← typedExternalUses guards applied
  unless found.contains (``mul_assoc, "Complex") &&
      !found.contains (``mul_assoc, "UNRESOLVED_TYPE") do
    throwError "型引数を適用した無名関数を未判定として扱った"
  let further ← typedExternalUses guards (mkApp applied (mkNatLit 0))
  unless further.contains (``mul_assoc, "Complex") &&
      !further.contains (``mul_assoc, "UNRESOLVED_TYPE") do
    throwError "追加の引数を適用した無名関数の型引数を失った"

/-- 補助宣言へ至る経路で、呼出し側の最初の型引数を渡したかを記録する。
判定できない引数は具体型に推測せず UNKNOWN として残す。 -/
def isIsingUserName (n : Name) : Bool := (`Ising2D).isPrefixOf (userName n)

partial def matrixTypeFlowAux (e : Expr) (sourceType : Option Nat) (allowType : Bool) :
    StateT (Std.HashSet (Expr × Option Nat) × Std.HashSet (Name × String)) CoreM Unit := do
  if (← get).1.contains (e, sourceType) then return
  modify fun (seen, found) => (seen.insert (e, sourceType), found)
  let reduced := e.headBeta
  if reduced != e then
    matrixTypeFlowAux reduced sourceType allowType
    return
  match e with
  | .app f a =>
    if let .lam _ _ body _ := f then
      matrixTypeFlowAux (body.instantiate1 a) sourceType allowType
      return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ body _ := e.appArg! then
        matrixTypeFlowAux (body.instantiate1 (e.getAppArgs[2]!)) sourceType allowType
        return
    let fn := e.getAppFn
    let args := e.getAppArgs
    if fn.isConst && isIsingUserName fn.constName! then
      let tag ← if args.isEmpty then pure "UNKNOWN" else do
        let direct ← bypassTypeTag args[0]!
        if ["Real", "Complex", "MatrixReal", "MatrixComplex"].contains direct then pure direct
        else
          match args[0]!, sourceType with
          | .bvar i, some j => pure (if i == j then "SAME" else "UNKNOWN")
          | _, _ => pure "UNKNOWN"
      modify fun (seen, found) => (seen, found.insert (fn.constName!, tag))
    if fn.isConst then
      for i in [0:args.size] do
        if !choicePredicateFns.contains fn.constName! || i != 1 then
          matrixTypeFlowAux args[i]! sourceType allowType
    else
      matrixTypeFlowAux f sourceType allowType
      matrixTypeFlowAux a sourceType allowType
  | .lam _ t body _ =>
    matrixTypeFlowAux t sourceType allowType
    let next := if sourceType.isNone && allowType && t.isSort then some 0 else sourceType.map (· + 1)
    matrixTypeFlowAux body next allowType
  | .forallE _ t body _ =>
    matrixTypeFlowAux t sourceType allowType
    matrixTypeFlowAux body (sourceType.map (· + 1)) allowType
  | .letE _ t value body _ =>
    if body.hasLooseBVar 0 then
      matrixTypeFlowAux t sourceType allowType
      matrixTypeFlowAux value sourceType allowType
    matrixTypeFlowAux body (sourceType.map (· + 1)) allowType
  | .mdata _ body | .proj _ _ body => matrixTypeFlowAux body sourceType allowType
  | _ => pure ()

def matrixTypeFlow (e : Expr) : CoreM (Std.HashSet (Name × String)) := do
  let allowType := match e with
    | .lam _ t _ _ => t.isSort
    | _ => false
  return (← (matrixTypeFlowAux e none allowType).run ({}, {})).2.2

/-- 補助宣言の呼出しを、型引数を含む最大の適用として集める。 -/
partial def generatedCallsAux (targets : Std.HashSet Name) (e : Expr) :
    StateM (Array (Name × Expr)) Unit := do
  match e with
  | .app f a =>
    if let .lam _ _ body _ := f then
      if body.hasLooseBVar 0 then
        generatedCallsAux targets (body.instantiate1 a)
      else
        generatedCallsAux targets body
      return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ body _ := e.appArg! then
        if body.hasLooseBVar 0 then
          generatedCallsAux targets (body.instantiate1 (e.getAppArgs[2]!))
        else
          generatedCallsAux targets body
        return
    let fn := e.getAppFn
    if fn.isConst then
      let name := fn.constName!
      if targets.contains name then modify (·.push (name, e))
      let args := e.getAppArgs
      for i in [0:args.size] do
        if !choicePredicateFns.contains name || i != 1 then
          generatedCallsAux targets args[i]!
    else
      generatedCallsAux targets f
      generatedCallsAux targets a
  | .letE _ t v b _ =>
    if b.hasLooseBVar 0 then
      generatedCallsAux targets t
      generatedCallsAux targets v
    generatedCallsAux targets b
  | .lam _ t b _ | .forallE _ t b _ =>
    generatedCallsAux targets t
    generatedCallsAux targets b
  | .mdata _ b | .proj _ _ b => generatedCallsAux targets b
  | .const name _ =>
    if targets.contains name then modify (·.push (name, e))
  | _ => pure ()

def generatedCalls (targets : Std.HashSet Name) (e : Expr) : Array (Name × Expr) :=
  (generatedCallsAux targets e).run #[] |>.2

#eval show CoreM Unit from do
  let helper := ``Ising2D.matrix_add_pow_of_mul_comm
  let guards : Std.HashMap Name (Option (Array Nat)) :=
    ({} : Std.HashMap Name (Option (Array Nat))).insert ``mul_assoc (some #[0])
  let value := .lam `T (mkSort .zero) (mkApp (mkConst ``mul_assoc) (.bvar 0)) .default
  let call := mkApp (mkConst helper) (mkConst ``Complex)
  let calls := generatedCalls (({} : Std.HashSet Name).insert helper) call
  unless calls.size == 1 do throwError "生成補助の最大の適用を一つとして拾えない"
  let application := calls[0]!.2
  let actual ← typedExternalUses guards ((mkAppN value application.getAppArgs).headBeta)
  unless actual.contains (``mul_assoc, "Complex") do
    throwError "生成補助への実際の型引数を外部補題まで伝えられない"
  let natCall := mkApp (mkConst helper) (mkConst ``Nat)
  let natApplication := (generatedCalls (({} : Std.HashSet Name).insert helper) natCall)[0]!.2
  let natActual ← typedExternalUses guards ((mkAppN value natApplication.getAppArgs).headBeta)
  if natActual.contains (``mul_assoc, "Complex") then
    throwError "別の型の補助宣言を複素数型と誤判定した"
  let bare := generatedCalls (({} : Std.HashSet Name).insert helper) (mkConst helper)
  unless bare.size == 1 && bare[0]!.2.getAppArgs.isEmpty do
    throwError "裸の補助宣言の呼出しを見失った"
  let bareActual ← typedExternalUses guards ((mkAppN value bare[0]!.2.getAppArgs).headBeta)
  unless bareActual.contains (``mul_assoc, "PARAM") do
    throwError "別の呼出しで型が確定しても、裸の補助宣言の未判定を残す必要がある"
  let inSyntheticIsing (n : Name) := n == helper
  unless (rawBodyUses inSyntheticIsing (bodyConstants call)).contains helper &&
      (rawBodyUses inSyntheticIsing (bodyConstants (mkConst helper))).contains helper do
    throwError "自己再帰の型付き・裸の呼出しを raw 依存から失った"

#eval show CoreM Unit from do
  let target := ``Ising2D.matrix_add_pow_of_mul_comm
  let direct ← matrixTypeFlow (mkApp (mkConst target) (mkConst ``Complex))
  unless direct.contains (target, "Complex") do
    throwError "型特殊化の負テスト: 複素数への直接適用を失った"
  let complete ← matrixTypeFlow (mkApp2 (mkConst target) (mkConst ``Real) (mkNatLit 0))
  unless complete.contains (target, "Real") && !complete.contains (target, "UNKNOWN") do
    throwError "型特殊化の負テスト: 部分適用の走査で既知の実数型を未判定にした"
  let matrixAlias := mkApp (mkConst ``Ising2D.TensorPow) (mkNatLit 2)
  let matrixTarget := ``Ising2D.acomm_comm
  let matrixDirect ← matrixTypeFlow (mkApp (mkConst matrixTarget) matrixAlias)
  unless matrixDirect.contains (matrixTarget, "MatrixComplex") &&
      !matrixDirect.contains (matrixTarget, "UNKNOWN") do
    throwError "型特殊化の負テスト: 行列型への直接適用を失った"
  let matrixUnknown ← matrixTypeFlow (.lam `R (mkSort .zero)
    (mkApp (mkConst matrixTarget) (.bvar 0)) .default)
  unless matrixUnknown.contains (matrixTarget, "SAME") &&
      !matrixUnknown.contains (matrixTarget, "MatrixComplex") do
    throwError "型特殊化の負テスト: 未指定の型変数を複素行列型と誤認した"
  let generic ← matrixTypeFlow (.lam `K (mkSort .zero) (mkApp (mkConst target) (.bvar 0)) .default)
  unless generic.contains (target, "SAME") do
    throwError "型特殊化の負テスト: 汎用型引数の伝播を失った"
  let applied := mkApp
    (.lam `K (mkSort .zero) (mkApp (mkConst target) (.bvar 0)) .default)
    (mkConst ``Complex)
  let reduced ← matrixTypeFlow applied
  unless reduced.contains (target, "Complex") && !reduced.contains (target, "UNKNOWN") do
    throwError "型特殊化の負テスト: 適用済みの型引数を追えない"
  let further ← matrixTypeFlow (mkApp applied (mkNatLit 0))
  unless further.contains (target, "Complex") && !further.contains (target, "UNKNOWN") do
    throwError "型特殊化の負テスト: 追加の引数を適用したときに型引数を失った"
  unless bypassSourceTypeShape (.bvar 0) (some 0) == "PARAM" do
    throwError "型特殊化の負テスト: 汎用スカラー型を識別できない"
  let matrixArg := mkApp3 (mkConst ``Matrix) (mkConst ``Nat) (mkConst ``Nat) (.bvar 0)
  unless bypassSourceTypeShape matrixArg (some 0) == "MATRIX_PARAM" do
    throwError "型特殊化の負テスト: 汎用行列型を識別できない"
  let matrixFunction := .forallE `i (mkConst ``Nat)
    (.forallE `j (mkConst ``Nat) (.bvar 2) .default) .default
  unless bypassSourceTypeShape matrixFunction (some 0) == "MATRIX_PARAM" do
    throwError "型特殊化の負テスト: 二引数関数に展開された行列型を失った"
  unless bypassSourceTypeShape (.bvar 1) (some 0) == "UNRESOLVED_TYPE" do
    throwError "型特殊化の負テスト: 別の型変数を具体型と誤認した"

#eval show CoreM Unit from do
  let env ← getEnv
  let mut guards : Std.HashMap Name (Option (Array Nat)) := {}
  let guardLines ← IO.FS.lines "scripts/no-mathlib-bypass/proved-claim-mathlib-lemmas.tsv"
  for raw in guardLines do
    let line := raw.trimAscii.toString
    if line.isEmpty || line.startsWith "#" then continue
    match line.splitOn "\t" with
    | [_label, lemmaName, guard] =>
      let mut indices : Array Nat := #[]
      if guard != "-" then
        for part in guard.splitOn "," do
          let some index := (part.splitOn ":").head!.toNat?
            | throwError "不正な型ガード: {line}"
          indices := indices.push index
      let positions := if guard == "-" then none else some indices
      let name := lemmaName.toName
      if let some old := guards[name]? then
        unless old == positions do throwError "同じ補題の型引数の位置が一致しない: {lemmaName}"
      guards := guards.insert name positions
    | _ => throwError "不正な対応表の行: {line}"
  let moduleNames := env.header.moduleNames
  let isingModules : Array Bool := moduleNames.map isIsingModule
  let countedModules : Array Bool := moduleNames.map countedModule
  let inIsing (n : Name) : Bool :=
    match env.getModuleIdxFor? n with
    | some idx => isingModules[idx.toNat]!
    | none => false
  -- 親の宣言ごとに、証明が使う宣言を集める。
  let mut uses : Std.HashMap Name (Std.HashSet Name) := {}
  let mut externalUses : Std.HashMap Name (Std.HashSet (Name × String)) := {}
  let mut bypassUses : Std.HashMap Name (Std.HashSet Name) := {}
  let mut bypassExternalUses : Std.HashMap Name (Std.HashSet (Name × String)) := {}
  let mut bypassTypeFlow : Std.HashMap Name (Std.HashSet (Name × String)) := {}
  let mut unresolvedGenerated : Std.HashMap Name (Std.HashSet (Name × String)) := {}
  let mut unresolvedIndex : Std.HashMap Name (Std.HashSet (Name × String)) := {}
  let mut indexTypeFlow : Std.HashSet (Name × Name × String) := {}
  let mut typeFlow : Std.HashMap Name (Std.HashSet (Name × String)) := {}
  let mut roots : Std.HashSet Name := {}
  for (n, ci) in env.constants.toList do
    unless inIsing n do continue
    let r := rootDecl env n
    unless inIsing r do continue
    roots := roots.insert r
    -- 定理と定義（とその自動生成の補助）の本体を見る。定義の本体の中の証明（`Units` の構成の逆元の等式など）も、
    -- 定義を開いて使う定理が使うものに数えるため、定義の分も書き出す（たどるかは compare.ts が決める）。
    let some v := ci.value? (allowOpaque := true) | continue
    let mut s := uses.getD r {}
    let constants := bodyConstants v
    let raw := rawBodyUses inIsing constants
    let mut ext := externalUses.getD r {}
    let mut flow := typeFlow.getD r {}
    for d in constants do
      if inIsing d then
        let dr := rootDecl env d
        if dr != r && inIsing dr then s := s.insert dr
      else
        if !guards.contains d then ext := ext.insert (d, "-")
    for tagged in (← typedExternalUses guards v).toList do
      ext := ext.insert tagged
      if n != r && ["UNRESOLVED_TYPE", "PARAM", "MATRIX_PARAM"].contains tagged.2 then
        unresolvedGenerated := unresolvedGenerated.insert n
          ((unresolvedGenerated.getD n {}).insert tagged)
      else
        bypassExternalUses := bypassExternalUses.insert n
          ((bypassExternalUses.getD n {}).insert tagged)
      if n == r && tagged.1 == ``Matrix.sum_apply &&
          (tagged.2 == "UNRESOLVED_TYPE" || tagged.2.endsWith ",FiniteTypeParam") then
        unresolvedIndex := unresolvedIndex.insert n
          ((unresolvedIndex.getD n {}).insert tagged)
    for tagged in (← matrixTypeFlow v).toList do
      flow := flow.insert tagged
      bypassTypeFlow := bypassTypeFlow.insert n
        ((bypassTypeFlow.getD n {}).insert tagged)
    uses := uses.insert r s
    bypassUses := bypassUses.insert n raw
    externalUses := externalUses.insert r ext
    typeFlow := typeFlow.insert r flow
  -- 一対一の書き出しでは生成補助を親へ畳む。迂回の検査では、生成補助の多相型を
  -- 親が実際に渡した型引数で置いてから外部補題を判定する。
  let targets := unresolvedGenerated.toList.foldl
    (fun names (child, _) => names.insert child) ({} : Std.HashSet Name)
  let mut callersByChild : Std.HashMap Name (Std.HashSet Name) := {}
  let mut callsByChild : Std.HashMap Name (Array (Name × Expr)) := {}
  for (caller, used) in bypassUses.toList do
    let relevant := used.toList.filter targets.contains
    if relevant.isEmpty then continue
    for child in relevant do
      callersByChild := callersByChild.insert child
        ((callersByChild.getD child {}).insert caller)
    let some ci := env.find? caller | continue
    let some value := ci.value? (allowOpaque := true) | continue
    for (child, application) in generatedCalls targets value do
      callsByChild := callsByChild.insert child
        ((callsByChild.getD child #[]).push (caller, application))
  for (child, candidates) in unresolvedGenerated.toList do
    let some childValue := (env.find? child).bind (·.value? (allowOpaque := true)) | continue
    let calls := callsByChild.getD child #[]
    let mut actualCallers : Std.HashSet Name := {}
    let mut evaluated : Array (Name × Std.HashSet (Name × String)) := #[]
    for (caller, application) in calls do
      actualCallers := actualCallers.insert caller
      let instantiated := (mkAppN childValue application.getAppArgs).headBeta
      evaluated := evaluated.push (caller, ← typedExternalUses guards instantiated)
    let uncoveredIncoming := (callersByChild.getD child {}).toList.any
      (fun caller => !actualCallers.contains caller)
    for (external, reason) in candidates.toList do
      let mut unresolved := calls.isEmpty || uncoveredIncoming
      for (caller, typed) in evaluated do
        let matchedUses := typed.toList.filter (fun p => p.1 == external)
        if matchedUses.isEmpty then
          unresolved := true
        for tagged in matchedUses do
          if ["UNRESOLVED", "UNRESOLVED_BARE", "UNRESOLVED_PARTIAL", "UNRESOLVED_TYPE",
              "PARAM", "MATRIX_PARAM"].contains tagged.2 then
            unresolved := true
          else
            bypassExternalUses := bypassExternalUses.insert caller
              ((bypassExternalUses.getD caller {}).insert tagged)
      if unresolved then
        bypassExternalUses := bypassExternalUses.insert child
          ((bypassExternalUses.getD child {}).insert (external, reason))
  -- 型変数を添字に持つ有限和は、各呼出しの適用から添字型を確定する。
  let indexTargets := unresolvedIndex.toList.foldl
    (fun names (child, _) => names.insert child) ({} : Std.HashSet Name)
  for (caller, used) in bypassUses.toList do
    if (used.toList.filter indexTargets.contains).isEmpty then continue
    let some ci := env.find? caller | continue
    let some value := ci.value? (allowOpaque := true) | continue
    for (child, application) in generatedCalls indexTargets value do
      let some childInfo := env.find? child | continue
      let some childValue := childInfo.value? (allowOpaque := true) | continue
      let instantiated := (mkAppN childValue application.getAppArgs).headBeta
      let finiteTypes := finiteTypeArguments childInfo.type application.getAppArgs
      let sourceType := sourceTypeArgument childInfo.type application.getAppArgs
      let tagged := (← typedExternalUses guards instantiated sourceType finiteTypes).toList.filter
        (fun p => p.1 == ``Matrix.sum_apply)
      if tagged.isEmpty then
        indexTypeFlow := indexTypeFlow.insert (caller, child, "UNRESOLVED_TYPE")
      for (_, tag) in tagged do
        indexTypeFlow := indexTypeFlow.insert (caller, child, tag)
  let out ← IO.FS.Handle.mk (System.FilePath.mk ".lake/text-and-concrete-one-to-one/lean.tsv") .write
  let externalOut ← IO.FS.Handle.mk (System.FilePath.mk ".lake/text-and-concrete-one-to-one/external.tsv") .write
  let bypassLeanOut ← IO.FS.Handle.mk (System.FilePath.mk ".lake/text-and-concrete-one-to-one/bypass-lean.tsv") .write
  let bypassOut ← IO.FS.Handle.mk (System.FilePath.mk ".lake/text-and-concrete-one-to-one/bypass-external.tsv") .write
  let bypassFlowOut ← IO.FS.Handle.mk (System.FilePath.mk ".lake/text-and-concrete-one-to-one/bypass-type-flow.tsv") .write
  let typeFlowOut ← IO.FS.Handle.mk (System.FilePath.mk ".lake/text-and-concrete-one-to-one/type-flow.tsv") .write
  for r in roots.toList do
    let some ridx := env.getModuleIdxFor? r | continue
    let m := moduleNames[ridx.toNat]!
    let u := userName r
    let kind := match env.find? r with
      | some (.thmInfo _) => "theorem"
      | _ => "other"
    let concrete := countedModules[ridx.toNat]! && !necSufOrDerivationName u
    let doc ← findDocString? env r
    let bold := leadingBold (doc.getD "")
    out.putStrLn s!"DECL\t{u}\t{m}\t{kind}\t{if concrete then 1 else 0}\t{bold}"
    let some info := env.find? r | continue
    for d in bodyConstants (conclusion info.type) do
      out.putStrLn s!"TYPE\t{u}\t{userName d}"
    for d in (uses.getD r {}).toList do
      out.putStrLn s!"USES\t{u}\t{userName d}"
    for (d, tag) in (externalUses.getD r {}).toList do
      externalOut.putStrLn s!"USES\t{u}\t{d}\t{tag}"
    for (d, tag) in (typeFlow.getD r {}).toList do
      let target := rootDecl env d
      if (uses.getD r {}).contains target then
        typeFlowOut.putStrLn s!"FLOW\t{u}\t{userName target}\t{tag}"
  for (n, _) in env.constants.toList do
    unless inIsing n do continue
    let r := rootDecl env n
    unless inIsing r do continue
    let some idx := env.getModuleIdxFor? n | continue
    let m := moduleNames[idx.toNat]!
    let u := userName n
    let kind := match env.find? n with
      | some (.thmInfo _) => "theorem"
      | _ => "other"
    let concrete := n == r && countedModules[idx.toNat]! && !necSufOrDerivationName u
    bypassLeanOut.putStrLn s!"DECL\t{u}\t{m}\t{kind}\t{if concrete then 1 else 0}\t"
    for d in (bypassUses.getD n {}).toList do
      bypassLeanOut.putStrLn s!"USES\t{u}\t{userName d}"
    for (d, tag) in (bypassExternalUses.getD n {}).toList do
      bypassOut.putStrLn s!"USES\t{u}\t{d}\t{tag}"
    for (d, tag) in (bypassTypeFlow.getD n {}).toList do
      if (bypassUses.getD n {}).contains d then
        bypassFlowOut.putStrLn s!"FLOW\t{u}\t{userName d}\t{tag}"
  for (caller, child, tag) in indexTypeFlow.toList do
    bypassFlowOut.putStrLn s!"INDEX_FLOW\t{userName caller}\t{userName child}\t{tag}"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_exp_product\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_exp_product\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.exp_converges\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.exp_converges\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_limit_unique\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_limit_unique\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_scalar\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_scalar\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.absolute_value_of_real_or_complex_basic_properties\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.absolute_value_of_real_or_complex_basic_properties\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_abs_im_le_norm\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_abs_im_le_norm\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_abs_re_le_norm\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_abs_re_le_norm\tComplex"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_series\tReal"
  bypassFlowOut.putStrLn "ROOT\tIsing2D.matrix_completeness_series\tComplex"
