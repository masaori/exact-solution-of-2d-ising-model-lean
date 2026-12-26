/-
具体版の宣言が使う mathlib・Lean 標準の補題の書き出し。`check.sh` が `lake env lean` で実行する。ライブラリの一部ではない。
突き合わせは `check-assessed-lemmas.ts` が、査定の表 `assessed-mathlib-lemmas.tsv` と行う。

具体版の宣言（自動生成の補助は、それを生んだ宣言へ戻す）の本体に現れる、Ising2D の外の補題（定理）を全て拾い、
`<宣言>  <補題>  <対象>` の行を書く。戦術が証明項に置いた補題も入る。
対象は、補題の型引数を簡約して決める。`C`・`R`・`Z` は複素数・実数・整数、`v` を付けたものはそれを値に取る関数（ベクトル・列）、
`m` を付けたものは二つの添字をもつもの（行列）、`K` は数の代数構造をもつ型変数、`s(…)` はそれらから作った型（単元・線型写像など）、
`?` は型引数が渡されていないことを表す。添字・自然数・集合・フィルターの型引数は書かない。残るものが無ければ `-` である。
使わない束縛の値（`have _h := 補題; …`）と、存在から一つを選ぶ関数の述語は数えない（`Dependencies.lean` と同じ）。

環境変数 `SHARD`（`<何番目>/<いくつ>`）を与えると、宣言をその分だけに分けて書き出す。
-/
import Ising2D
open Lean Meta

namespace MathlibLemmaUses

def userName (n : Name) : Name := (privateToUserName? n).getD n

def hasComponent (n : Name) (c : String) : Bool := n.components.any fun x => x.toString == c

/-- 自動生成の定数を、それを生んだ宣言の名前へ戻す。 -/
partial def rootDecl (env : Environment) (n : Name) : Name :=
  match n with
  | .str p s =>
    let parent := if env.contains p then some p else (privateToUserName? p).filter env.contains
    match parent with
    | none => n
    | some q =>
      if s.startsWith "_" || ["eq_", "match_", "proof_"].any (s.startsWith ·) || s == "eq_def" then rootDecl env q else n
  | .num p _ => if env.contains p then rootDecl env p else n
  | _ => n

def concreteModule (m : Name) : Bool :=
  (`Ising2D).isPrefixOf m && !hasComponent m "NecSuf" && !m.getString!.endsWith "FromNecSuf" &&
    !hasComponent m "RoutesNotAdopted"

def necSufName (u : Name) : Bool :=
  hasComponent u "NecSuf" || match u with
    | .str _ last => (last.toLower.splitOn "necsuf").length > 1
    | _ => false

/-- 型変数に数の代数構造（和か積）を与える仮定があるか。 -/
def isNumberVariable (x : Expr) : MetaM Bool := do
  for d in (← getLCtx) do
    let t := d.type
    if t.getAppFn.isConst && t.getAppArgs.any (· == x) then
      if [``RCLike, ``Field, ``DivisionRing, ``Ring, ``CommRing, ``Semiring, ``CommSemiring, ``NormedField,
          ``NormedRing, ``NormedCommRing, ``AddCommGroup, ``AddCommMonoid, ``Monoid, ``CommMonoid, ``Group, ``AddGroup,
          ``NormedAddCommGroup, ``SeminormedAddCommGroup, ``NontriviallyNormedField, ``Mul, ``Add,
          ``LinearOrder].contains t.getAppFn.constName! then return true
  return false

/-- 型引数が何の型か。数と関わらなければ空。 -/
partial def kindOf (t : Expr) : MetaM String := do
  if ← isProp t then return ""
  let t ← try whnf t catch _ => pure t
  match t with
  | .const ``Real _ => return "R"
  | .const ``Complex _ => return "C"
  | .const ``Int _ => return "Z"
  | .forallE n d b bi =>
    withLocalDecl n bi d fun x => do
      let k ← kindOf (b.instantiate1 x)
      if k == "" then return ""
      if k.length == 1 then return "v" ++ k
      if k.startsWith "v" && k.length == 2 then return "m" ++ (k.drop 1).toString
      return s!"s({k})"
  | .fvar _ => return if ← isNumberVariable t then "K" else ""
  | .mvar _ => return "?"
  | _ =>
    let f := t.getAppFn
    if !f.isConst || [``Filter, ``Finset, ``Multiset, ``List, ``Option].contains f.constName! then return ""
    let mut ks : Array String := #[]
    for a in t.getAppArgs do
      let ty ← try whnf (← inferType a) catch _ => continue
      if let .sort l := ty then
        if l.isZero then continue
        let k ← kindOf a
        if k != "" && !ks.contains k then ks := ks.push k
    return if ks.isEmpty then "" else s!"s({String.intercalate "+" (ks.qsort (· < ·)).toList})"

structure State where
  seen : Std.HashSet Expr := {}
  kinds : Std.HashMap Expr String := {}
  found : Std.HashSet (Name × String) := {}
  /-- 補題ごとの型引数の番号（宣言をまたいで使い回す）。 -/
  arguments : Std.HashMap Name (Option (Array Nat)) := {}

abbrev M := StateT State MetaM

/-- 補題の引数のうち、型を受け取るものの番号。Ising2D の宣言と、定理でないものは `none`。 -/
def typeArguments (n : Name) : CoreM (Option (Array Nat)) := do
  let env ← getEnv
  let some (.thmInfo info) := env.find? n | return none
  if let some i := env.getModuleIdxFor? n then
    if (`Ising2D).isPrefixOf env.header.moduleNames[i.toNat]! then return none
  let mut t := info.type
  let mut out := #[]
  let mut i := 0
  while t.isForall do
    if let .sort l := t.bindingDomain! then
      if !l.isZero then out := out.push i
    t := t.bindingBody!
    i := i + 1
  return some out

def record (n : Name) (args : Array Expr) : M Unit := do
  let known := (← get).arguments[n]?
  let idx? ← match known with
    | some i => pure i
    | none =>
      let i ← typeArguments n
      modify fun s => { s with arguments := s.arguments.insert n i }
      pure i
  let some idx := idx? | return
  let mut ks : Array String := #[]
  for i in idx do
    let k ← match args[i]? with
      | none => pure "?"
      | some a => do
        match (← get).kinds[a]? with
        | some k => pure k
        | none =>
          let k ← kindOf a
          modify fun s => { s with kinds := s.kinds.insert a k }
          pure k
    if k != "" && !ks.contains k then ks := ks.push k
  let tag := if ks.isEmpty then "-" else String.intercalate "," (ks.qsort (· < ·)).toList
  modify fun s => { s with found := s.found.insert (n, tag) }

/-- `simp` が Ising2D の宣言ごとに作る、型について一般の書き換えの補題。使う所の型で数えるため、その場で中身を開く。 -/
def generatedSimpLemma (env : Environment) (n : Name) : Bool :=
  (match n with
    | .str _ s => s.startsWith "_simp_"
    | _ => false) &&
  match env.getModuleIdxFor? n with
    | some i => (`Ising2D).isPrefixOf env.header.moduleNames[i.toNat]!
    | none => false

def choiceFns : List Name :=
  [``Classical.choose, ``Classical.choose_spec, ``Exists.choose, ``Exists.choose_spec]

/-- 展開する補題の中身。展開しないものは `none`。 -/
def inlined? (n : Name) (us : List Level) : M (Option Expr) := do
  let env ← getEnv
  unless generatedSimpLemma env n do return none
  let some ci := env.find? n | return none
  let some v := ci.value? (allowOpaque := true) | return none
  return some (v.instantiateLevelParams ci.levelParams us)

mutual

partial def visit (e : Expr) : M Unit := do
  if (← get).seen.contains e then return
  modify fun s => { s with seen := s.seen.insert e }
  match e with
  | .const n us =>
    if let some v := (← inlined? n us) then visit v else record n #[]
  | .app .. =>
    let r := e.headBeta
    if r != e then return ← visit r
    if e.isAppOfArity ``letFun 4 then
      return ← visit (mkApp e.appArg! (e.getAppArgs[2]!)).headBeta
    let f := e.getAppFn
    let args := e.getAppArgs
    match f with
    | .const n us =>
      if let some v := (← inlined? n us) then return ← visit (v.beta args)
      record n args
      for i in [0:args.size] do
        if i != 1 || !choiceFns.contains n then visit args[i]!
    | _ => visit f; args.forM visit
  | .lam .. | .forallE .. | .letE .. => visitBinders e #[]
  | .mdata _ b | .proj _ _ b => visit b
  | _ => pure ()

/-- 続く束縛をまとめて開く。`e` の外側の束縛変数は `xs` で置き換える。 -/
partial def visitBinders (e : Expr) (xs : Array Expr) : M Unit := do
  match e with
  | .lam n t b bi | .forallE n t b bi =>
    let t := t.instantiateRev xs
    visit t
    withLocalDecl n bi t fun x => visitBinders b (xs.push x)
  | .letE n t v b _ =>
    if b.hasLooseBVar 0 then
      let t := t.instantiateRev xs
      let v := v.instantiateRev xs
      visit t; visit v
      withLetDecl n t v fun x => visitBinders b (xs.push x)
    else visitBinders (b.lowerLooseBVars 1 1) xs
  | _ => visit (e.instantiateRev xs)

end

end MathlibLemmaUses

open MathlibLemmaUses in
#eval show MetaM Unit from do
  let env ← getEnv
  let (shard, count) := match ((← IO.getEnv "SHARD").getD "0/1").splitOn "/" with
    | [a, b] => (a.toNat!, b.toNat!)
    | _ => (0, 1)
  let out ← IO.FS.Handle.mk
    (System.FilePath.mk s!".lake/text-and-concrete-one-to-one/mathlib-lemma-uses-{shard}.tsv") .write
  let mut lines : Std.HashSet String := {}
  let mut arguments := {}
  let concrete := env.header.moduleNames.map concreteModule
  for (n, ci) in env.constants.map₁.toList do
    let some i := env.getModuleIdxFor? n | continue
    unless concrete[i.toNat]! do continue
    let root := userName (rootDecl env n)
    if generatedSimpLemma env n then continue
    if necSufName root || (hash n).toNat % count != shard then continue
    let some v := ci.value? (allowOpaque := true) | continue
    let (_, s) ← withCurrHeartbeats <| (visit v).run { arguments }
    arguments := s.arguments
    for (d, tag) in s.found.toList do lines := lines.insert s!"{root}\t{d}\t{tag}"
  for l in lines.toList do out.putStrLn l
