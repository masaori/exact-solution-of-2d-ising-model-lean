/-
具体版の各宣言の本体が直接使う Ising2D の宣言と外部の宣言を書き出す。
主張の対応と、別の本文の主張の具体版に達したところで走査を止める判定は check.ts が行う。
-/
import Ising2D
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TransferMatrixFullSpectrumEndToEnd
open Lean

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

/-- 型の結論が `Coe` の類の型クラスであるインスタンスか。強制はエラボレーションで中身へ展開され、使った側の項に
インスタンスの名前が残らないので、依存をたどっても届かない。数える宣言から外す。 -/
def isCoercionInstance (ci : ConstantInfo) : Bool :=
  match ci.type.getForallBody.getAppFn.constName? with
  | some c => [``Coe, ``CoeOut, ``CoeTail, ``CoeHead, ``CoeHTCT, ``CoeTC, ``CoeOTC, ``CoeHTC,
      ``CoeSort, ``CoeFun, ``CoeDep, ``CoeT].contains c
  | none => false

/-- 存在の証明から選んだ値に対して、選択述語そのものは依存に数えない。 -/
def choicePredicateFns : List Name :=
  [``Classical.choose, ``Classical.choose_spec, ``Exists.choose, ``Exists.choose_spec]

/-- 項が使う定数を集める。ただし、本体が束縛した変数を使わない束縛（`have _h := 補題; …` が作る `let`・`letFun`・
β 簡約できる `(fun _h => …) 補題`）の値と型は数えない。値は項に残るが、証明はそれを使っていない。
共有された部分項を二度たどらないよう、たどった部分項を覚える（束縛の外の文脈に結果が依らないので、覚えてよい）。 -/
partial def liveConstantsAux (e : Expr) : StateM (Std.HashSet Expr × Std.HashSet Name) Unit := do
  if (← get).1.contains e then return
  modify fun (v, s) => (v.insert e, s)
  match e with
  | .const n _ => modify fun (v, s) => (v, s.insert n)
  | .app f a =>
    if let .lam _ _ b _ := f then
      if !b.hasLooseBVar 0 then
        liveConstantsAux b
        return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        if !b.hasLooseBVar 0 then
          liveConstantsAux b
          return
    let fn := e.getAppFn
    let args := e.getAppArgs
    if fn.isConst && choicePredicateFns.contains fn.constName! && args.size ≥ 2 then
      liveConstantsAux fn
      for i in [0:args.size] do
        if i != 1 then liveConstantsAux args[i]!
    else
      liveConstantsAux f
      liveConstantsAux a
  | .letE _ t v b _ =>
    if b.hasLooseBVar 0 then
      liveConstantsAux t
      liveConstantsAux v
    liveConstantsAux b
  | .lam _ t b _ | .forallE _ t b _ =>
    liveConstantsAux t
    liveConstantsAux b
  | .mdata _ b | .proj _ _ b => liveConstantsAux b
  | _ => pure ()

def liveConstants (e : Expr) : Array Name :=
  ((liveConstantsAux e).run ({}, {})).2.2.toArray

def hasComponent (n : Name) (c : String) : Bool :=
  n.components.any fun x => x.toString == c

def isIsingModule (m : Name) : Bool := (`Ising2D).isPrefixOf m

/-- 具体版で、退避した経路の置き場でないモジュールか。 -/
def countedModule (m : Name) : Bool :=
  isIsingModule m && !hasComponent m "NecSuf" && !m.getString!.endsWith "FromNecSuf" &&
    !hasComponent m "RoutesNotAdopted"

/-- 宣言の名前が必要十分版か導出のものか。 -/
def necSufOrDerivationName (u : Name) : Bool :=
  hasComponent u "NecSuf" ||
    match u with
    | .str _ last => (last.toLower.splitOn "necsuf").length > 1
    | _ => false

def dottedName (s : String) : Name :=
  (s.splitOn ".").foldl (fun n part => Name.str n part) Name.anonymous

/-- 型に依存する有限和の補題を、適用先の値の型ごとに記録する。未認識の型は OTHER のまま残す。 -/
partial def finiteSumUseTypesAux (e : Expr) : StateM (Std.HashSet Expr × Std.HashSet String) Unit := do
  if (← get).1.contains e then return
  modify fun (v, s) => (v.insert e, s)
  match e with
  | .app f a =>
    if let .lam _ _ b _ := f then
      if !b.hasLooseBVar 0 then
        finiteSumUseTypesAux b
        return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        if !b.hasLooseBVar 0 then
          finiteSumUseTypesAux b
          return
    let fn := e.getAppFn
    let args := e.getAppArgs
    let valueType? := if fn.isConst then
      if (fn.constName! == ``Finset.sum_range_one && args.size >= 3) ||
         (fn.constName! == ``Finset.sum_range_succ && args.size >= 4) then
        some args[0]!
      else if [``Finset.sum_add_distrib, ``Finset.sum_eq_zero, ``Finset.sum_const_zero,
          ``Finset.sum_eq_single, ``Finset.sum_eq_single_of_mem,
          ``Finset.sum_comm, ``Finset.sum_le_sum, ``Finset.sum_const,
          ``Finset.prod_const, ``Finset.prod_const_one, ``Finset.prod_eq_one,
          ``Finset.prod_mul_distrib, ``Finset.sum_mul, ``Finset.mul_sum,
          ``Finset.smul_sum, ``Finset.sum_sub_distrib, ``Finset.sum_neg_distrib,
          ``Finset.abs_sum_le_sum_abs, ``Finset.prod_pos,
          ``Finset.prod_univ_sum, ``Finset.prod_add].contains fn.constName! &&
          args.size >= 2 then
        some args[1]!
      else none
    else none
    if let some valueType := valueType? then
      let kind := if valueType.getAppFn.constName? == some ``Complex then "Complex"
        else if valueType.getAppFn.constName? == some ``Real then "Real"
        else if valueType.getAppFn.constName? == some ``Matrix then
          let scalar := valueType.getAppArgs[2]!
          if scalar.getAppFn.constName? == some ``Complex then "Matrix.Complex"
          else if scalar.getAppFn.constName? == some ``Real then "Matrix.Real"
          else "Matrix.Other"
        else if valueType.getAppFn.constName? == some ``Int then "Int"
        else if valueType.getAppFn.constName? == some ``Nat then "Nat"
        else "OTHER"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst &&
        (([``Matrix.sum_apply, ``Matrix.conjTranspose_sum, ``Matrix.sub_apply,
              ``Matrix.neg_apply].contains fn.constName! && args.size >= 3) ||
         (fn.constName! == ``Matrix.mulVec_smul && args.size >= 4)) then
      let scalar := if [``Matrix.sum_apply, ``Matrix.conjTranspose_sum, ``Matrix.sub_apply,
          ``Matrix.neg_apply].contains fn.constName! then args[2]! else args[3]!
      let kind := if scalar.getAppFn.constName? == some ``Complex then "Matrix.Complex"
        else if scalar.getAppFn.constName? == some ``Real then "Matrix.Real"
        else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst &&
        (([``Matrix.add_apply, ``Matrix.transpose_apply, ``Matrix.zero_apply,
              ``Matrix.smul_apply, ``Matrix.ext, ``Matrix.ext_iff, ``Matrix.of_apply].contains
              fn.constName! && args.size >= 4) ||
         (fn.constName! == ``Matrix.mul_apply && args.size >= 4) ||
         ([``Matrix.one_apply, ``Matrix.one_apply_eq, ``Matrix.one_apply_ne].contains fn.constName! &&
           args.size >= 2)) then
      let scalar := if fn.constName! == ``Matrix.mul_apply then args[3]!
        else if [``Matrix.one_apply, ``Matrix.one_apply_eq, ``Matrix.one_apply_ne].contains fn.constName! then
          args[1]!
        else args[2]!
      let scalarFits := scalar.getAppFn.constName? == some ``Complex &&
        (fn.constName! != ``Matrix.smul_apply || args[3]!.getAppFn.constName? == some ``Complex)
      let kind := if scalarFits then "Matrix.Complex"
        else if scalar.getAppFn.constName? == some ``Real then "Matrix.Real"
        else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst && fn.constName! == ``Matrix.conjTranspose_one && args.size >= 2 then
      let dimension := args[0]!
      let scalar := args[1]!
      let isFin2 := dimension.getAppFn.constName? == some ``Fin &&
        (match dimension.getAppArgs[0]! with
         | .lit (.natVal 2) => true
         | _ => false)
      let kind := if isFin2 && scalar.getAppFn.constName? == some ``Complex then
        "Matrix.Fin2.Complex"
      else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst && [``Matrix.det_fin_two, ``Matrix.det_fin_two_of].contains fn.constName! &&
        args.size >= 1 then
      let kind := if args[0]!.getAppFn.constName? == some ``Complex then
        "Matrix.Fin2.Complex" else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst && fn.constName! == ``Matrix.mulVec_mulVec && args.size >= 4 then
      let scalar := args[3]!
      let kind := if scalar.getAppFn.constName? == some ``Real then "Matrix.Real"
        else if scalar.getAppFn.constName? == some ``Complex then "Matrix.Complex"
        else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst && fn.constName! == ``Matrix.one_mulVec && args.size >= 2 then
      let scalar := args[1]!
      let kind := if scalar.getAppFn.constName? == some ``Real then "Matrix.Real"
        else if scalar.getAppFn.constName? == some ``Complex then "Matrix.Complex"
        else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    if fn.isConst && [``Matrix.mulVec_zero, ``Matrix.zero_mulVec, ``Matrix.neg_mulVec].contains fn.constName! &&
        args.size >= 3 then
      let scalar := args[2]!
      let kind := if scalar.getAppFn.constName? == some ``Complex then "Matrix.Complex"
        else if scalar.getAppFn.constName? == some ``Real then "Matrix.Real"
        else "Matrix.Other"
      modify fun (v, s) => (v, s.insert s!"{fn.constName!}\t{kind}")
    finiteSumUseTypesAux f
    finiteSumUseTypesAux a
  | .letE _ t v b _ =>
    if b.hasLooseBVar 0 then
      finiteSumUseTypesAux t
      finiteSumUseTypesAux v
    finiteSumUseTypesAux b
  | .lam _ t b _ | .forallE _ t b _ =>
    finiteSumUseTypesAux t
    finiteSumUseTypesAux b
  | .mdata _ b | .proj _ _ b => finiteSumUseTypesAux b
  | _ => pure ()

def finiteSumUseTypes (e : Expr) : Array String :=
  ((finiteSumUseTypesAux e).run ({}, {})).2.2.toArray

/- 各宣言の証明項に現れる依存だけを数える。型に現れる定数は代用の証拠にならない。 -/
#eval show CoreM Unit from do
  let env ← getEnv
  let table ← IO.FS.readFile "mathlib-bypass-pairs.tsv"
  let reviewed ← IO.FS.readFile "mathlib-bypass-reviewed.tsv"
  for line in (table ++ "\n" ++ reviewed).splitOn "\n" do
    if line.isEmpty || line.startsWith "#" then continue
    match line.splitOn "\t" with
    | [_label, target] | [_label, target, _type] =>
      let name := dottedName target
      let some (.thmInfo _) := env.find? name
        | throwError "表の対象は Lean の定理ではない: {target}"
      let some idx := env.getModuleIdxFor? name
        | throwError "表の対象のモジュールが分からない: {target}"
      unless (`Mathlib).isPrefixOf env.header.moduleNames[idx.toNat]! do
        throwError "表の対象は mathlib の定理ではない: {target}"
    | [target, category, _paper, _reason] | [target, category, _paper, _reason, _type] =>
      unless category == "PREMISE" || category == "DIFFERENT" do
        throwError "分類が違う: {line}"
      let name := dottedName target
      let some (.thmInfo _) := env.find? name
        | throwError "分類した対象は Lean の定理ではない: {target}"
      let some idx := env.getModuleIdxFor? name
        | throwError "分類した対象のモジュールが分からない: {target}"
      unless (`Mathlib).isPrefixOf env.header.moduleNames[idx.toNat]! do
        throwError "分類した対象は mathlib の定理ではない: {target}"
    | _ => throwError "主張と補題の表の形式が違う: {line}"
  let modules := env.header.moduleNames
  let inIsing (n : Name) : Bool :=
    match env.getModuleIdxFor? n with
    | some idx => isIsingModule modules[idx.toNat]!
    | none => false
  let mut uses : Std.HashMap Name (Std.HashSet Name) := {}
  let mut external : Std.HashMap Name (Std.HashSet Name) := {}
  let mut concrete : Std.HashSet Name := {}
  let mut rootModules : Std.HashMap Name Name := {}
  let mut mathlibTheorems : Std.HashSet Name := {}
  let mut typedUses : Std.HashMap Name (Std.HashSet String) := {}
  for (n, ci) in env.constants.toList do
    unless inIsing n do continue
    let r := rootDecl env n
    let some idx := env.getModuleIdxFor? r | continue
    let m := modules[idx.toNat]!
    rootModules := rootModules.insert r m
    if countedModule m && !necSufOrDerivationName (userName r) && !isCoercionInstance ci then
      concrete := concrete.insert r
    let some value := ci.value? (allowOpaque := true) | continue
    for typed in finiteSumUseTypes value do
      typedUses := typedUses.insert r ((typedUses.getD r {}).insert typed)
    for d in liveConstants value do
      if inIsing d then
        let child := rootDecl env d
        if child != r then
          uses := uses.insert r ((uses.getD r {}).insert child)
      else
        external := external.insert r ((external.getD r {}).insert d)
        if let some (.thmInfo _) := env.find? d then
          if let some idx := env.getModuleIdxFor? d then
            if (`Mathlib).isPrefixOf modules[idx.toNat]! then
              mathlibTheorems := mathlibTheorems.insert d
  let out ← IO.FS.Handle.mk
    (System.FilePath.mk ".lake/mathlib-bypass/dependencies.tsv") .write
  for r in concrete.toList do
    out.putStrLn s!"CONCRETE\t{userName r}"
  for (r, m) in rootModules.toList do
    out.putStrLn s!"MODULE\t{userName r}\t{m}"
  for (r, ds) in uses.toList do
    for d in ds.toList do
      out.putStrLn s!"USES\t{userName r}\t{userName d}"
  for (r, ds) in external.toList do
    for d in ds.toList do
      out.putStrLn s!"EXTERNAL\t{userName r}\t{d}"
  for d in mathlibTheorems.toList do
    out.putStrLn s!"MATHLIB_THEOREM\t{d}"
  for (r, entries) in typedUses.toList do
    for entry in entries.toList do
      out.putStrLn s!"TYPE_USE\t{userName r}\t{entry}"
