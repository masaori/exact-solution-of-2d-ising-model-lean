import Ising2D
import Lean.Meta.Basic

open Lean Meta

def fieldProjectionUserName (n : Name) : Name := (privateToUserName? n).getD n

def fieldProjectionParent (env : Environment) (p : Name) : Option Name :=
  if env.contains p then some p
  else match privateToUserName? p with
    | some u => if env.contains u then some u else none
    | none => none

def fieldProjectionDigits (s : String) : Bool :=
  !s.isEmpty && s.all (fun c => c.isDigit || c == '_') && s.front.isDigit && s.back.isDigit

def fieldProjectionGenerated (s : String) : Bool :=
  ["eq_", "match_", "proof_"].any fun pre =>
    s.startsWith pre && fieldProjectionDigits (s.drop pre.length).toString

partial def fieldProjectionRoot (env : Environment) (n : Name) : Name :=
  match env.find? n with
  | some (.ctorInfo c) => fieldProjectionRoot env c.induct
  | _ =>
    if let some info := env.getProjectionFnInfo? n then
      match env.find? info.ctorName with
      | some (.ctorInfo c) => fieldProjectionRoot env c.induct
      | _ => n
    else
      match n with
      | .str p s =>
        match fieldProjectionParent env p with
        | none => n
        | some q =>
          let isInductive := match env.find? q with
            | some (.inductInfo _) => true
            | _ => false
          let isCtor := match env.find? q with
            | some (.ctorInfo _) => true
            | _ => false
          let generated := s.startsWith "_" || fieldProjectionGenerated s ||
            s == "eq_def" || s == "eq_unfold" || s == "splitter" || s == "congr_simp" ||
            (isCtor && ["inj", "injEq", "sizeOf_spec", "noConfusion"].contains s) ||
            (isInductive && ["casesOn", "recOn", "rec", "noConfusion", "noConfusionType",
              "ctorIdx", "below", "brecOn", "ibelow", "binductionOn", "ofNat",
              "toCtorIdx", "ctorElim", "ctorElimType", "ofNat_ctorIdx"].contains s)
          if generated then fieldProjectionRoot env q else n
      | _ => n

def complexFieldAxiomProjections : List Name :=
  [``AddSemigroup.add_assoc, ``AddCommMagma.add_comm, ``AddCommMonoid.add_comm,
    ``AddZeroClass.add_zero, ``AddZeroClass.zero_add,
    ``AddMonoid.add_zero, ``AddMonoid.zero_add,
    ``AddGroup.neg_add_cancel, ``Semigroup.mul_assoc,
    ``CommMagma.mul_comm, ``CommRing.mul_comm,
    ``MulOneClass.one_mul, ``MulOneClass.mul_one,
    ``Monoid.one_mul, ``Monoid.mul_one,
    ``Distrib.left_distrib, ``Distrib.right_distrib,
    ``Semiring.left_distrib, ``Semiring.right_distrib,
    ``DivisionRing.mul_inv_cancel, ``Field.mul_inv_cancel]

/-- 複素数の体の主張と同じ等式を返すクラス射影を、通常の演算射影と区別する。 -/
def directComplexFieldAxiom? (e : Expr) : MetaM (Option Name) := do
  let fn := e.getAppFn
  unless fn.isConst do return none
  let env ← getEnv
  let name := fn.constName!
  unless complexFieldAxiomProjections.contains name do return none
  let some info := env.getProjectionFnInfo? name | return none
  unless info.fromClass do return none
  let args := e.getAppArgs
  unless info.numParams < args.size && !args.isEmpty do return none
  let typeArg := args[0]!.getAppFn
  unless typeArg.isConst && typeArg.constName! == ``Complex do return none
  let some ci := env.find? name | return none
  let proof ← forallTelescope ci.type fun _ body => isProp body
  return if proof then some name else none

partial def complexFieldAxiomsAux (e : Expr) :
    StateT (Std.HashSet Expr × Std.HashSet Name) MetaM Unit := do
  if (← get).1.contains e then return
  modify fun (seen, found) => (seen.insert e, found)
  if let some name ← directComplexFieldAxiom? e then
    modify fun (seen, found) => (seen, found.insert name)
  match e with
  | .app f a =>
    if let .lam _ _ b _ := f then
      if !b.hasLooseBVar 0 then
        complexFieldAxiomsAux b
        return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        if !b.hasLooseBVar 0 then
          complexFieldAxiomsAux b
          return
    let fn := e.getAppFn
    if fn.isConst then
      for arg in e.getAppArgs do complexFieldAxiomsAux arg
    else
      complexFieldAxiomsAux f
      complexFieldAxiomsAux a
  | .letE _ t v b _ =>
    if b.hasLooseBVar 0 then
      complexFieldAxiomsAux t
      complexFieldAxiomsAux v
    complexFieldAxiomsAux b
  | .lam _ t b _ | .forallE _ t b _ =>
    complexFieldAxiomsAux t
    complexFieldAxiomsAux b
  | .mdata _ b | .proj _ _ b => complexFieldAxiomsAux b
  | _ => pure ()

def complexFieldAxioms (e : Expr) : MetaM (Std.HashSet Name) := do
  return (← (complexFieldAxiomsAux e).run ({}, {})).2.2

theorem directFieldAxiomForNegativeTest (a b c : ℂ) :
    (a + b) + c = a + (b + c) :=
  (inferInstance : Field ℂ).add_assoc a b c

theorem inverseFieldAxiomForNegativeTest (z : ℂ) (hz : z ≠ 0) :
    z * z⁻¹ = 1 :=
  (inferInstance : Field ℂ).mul_inv_cancel z hz

theorem alternateInstanceAxiomForNegativeTest (a b c : ℂ) :
    (a + b) + c = a + (b + c) := by
  let alternate : AddSemigroup ℂ := inferInstance
  exact alternate.add_assoc a b c

theorem ordinaryComplexOperationForPositiveTest (z : ℂ) : z + 0 = z :=
  add_zero z

def ordinaryComplexAdditionForPositiveTest (z : ℂ) : ℂ := z + 0

#eval show MetaM Unit from do
  let env ← getEnv
  let some bad := env.find? ``directFieldAxiomForNegativeTest | throwError "負テストが無い"
  let some badValue := bad.value? (allowOpaque := true) | throwError "負テストの証明が無い"
  unless (← complexFieldAxioms badValue).contains ``AddSemigroup.add_assoc do
    throwError "体公理の直接射影を検出できない"
  let some inverse := env.find? ``inverseFieldAxiomForNegativeTest | throwError "逆元の負テストが無い"
  let some inverseValue := inverse.value? (allowOpaque := true) | throwError "逆元の負テストの証明が無い"
  unless (← complexFieldAxioms inverseValue).contains ``Field.mul_inv_cancel do
    throwError "逆元の公理の直接射影を検出できない"
  let some alternate := env.find? ``alternateInstanceAxiomForNegativeTest | throwError "別インスタンスの負テストが無い"
  let some alternateValue := alternate.value? (allowOpaque := true) | throwError "別インスタンスの負テストの証明が無い"
  unless (← complexFieldAxioms alternateValue).contains ``AddSemigroup.add_assoc do
    throwError "別インスタンスからの体公理の直接射影を検出できない"
  let some good := env.find? ``ordinaryComplexOperationForPositiveTest | throwError "正テストが無い"
  let some goodValue := good.value? (allowOpaque := true) | throwError "正テストの証明が無い"
  unless (← complexFieldAxioms goodValue).isEmpty do
    throwError "通常の複素数演算を体公理の直接射影と誤判定した"
  let some addition := env.find? ``ordinaryComplexAdditionForPositiveTest | throwError "演算の正テストが無い"
  let some additionValue := addition.value? (allowOpaque := true) | throwError "演算の正テストの定義が無い"
  unless (← complexFieldAxioms additionValue).isEmpty do
    throwError "複素数の加法を体公理の直接射影と誤判定した"

#eval show MetaM Unit from do
  let env ← getEnv
  let lines ← IO.FS.lines ".lake/no-mathlib-bypass/complex-field-boundaries.txt"
  let target := lines[0]!.trimAscii.toString.toName
  unless env.contains target do throwError "複素数の体の主張の宣言が無い: {target}"
  let boundaries := (lines.drop 1).foldl (fun s line =>
    let name := line.trimAscii.toString
    if name.isEmpty then s else s.insert name.toName) ({} : Std.HashSet Name)
  let mut links : Std.HashMap Name (Std.HashSet Name) := {}
  let mut targetDeclared := false
  let rows ← IO.FS.lines ".lake/text-and-concrete-one-to-one/lean.tsv"
  for row in rows do
    match row.splitOn "\t" with
    | "DECL" :: source :: _ =>
      if source.toName == target then targetDeclared := true
    | ["USES", source, destination] =>
      let name := source.toName
      links := links.insert name ((links.getD name {}).insert destination.toName)
    | _ => pure ()
  unless targetDeclared do throwError "対応宣言が依存の書き出しに無い: {target}"
  let mut queue := #[target]
  let mut reached : Std.HashSet Name := {target}
  let mut inspected : Std.HashSet Name := {}
  let mut i := 0
  while i < queue.size do
    let name := queue[i]!
    i := i + 1
    if name != target && boundaries.contains name then continue
    inspected := inspected.insert name
    for next in (links.getD name {}).toList do
      unless reached.contains next do
        reached := reached.insert next
        queue := queue.push next
  let mut violations : Std.HashSet (Name × Name) := {}
  let moduleNames := env.header.moduleNames
  for (name, ci) in env.constants.toList do
    let some moduleIndex := env.getModuleIdxFor? name | continue
    unless (`Ising2D).isPrefixOf moduleNames[moduleIndex.toNat]! do continue
    let root := fieldProjectionUserName (fieldProjectionRoot env name)
    unless inspected.contains root do continue
    let some value := ci.value? (allowOpaque := true) | continue
    for projection in (← complexFieldAxioms value).toList do
      violations := violations.insert (root, projection)
  for (name, projection) in violations.toList do
    IO.eprintln s!"BYPASS\tcomplex_numbers_form_a_field\t{name}\t{projection}"
  unless violations.isEmpty do
    throwError "複素数の体の公理を mathlib のインスタンスから直接取り出した"
  IO.println s!"OK: 複素数の体の主張と補助宣言 {inspected.size} 件は体公理の直接射影を使わない"
