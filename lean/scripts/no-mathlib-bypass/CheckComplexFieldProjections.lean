import Ising2D
import Lean.Meta.Basic
import Lean.Meta.Tactic.Delta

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
    ``DivisionRing.mul_inv_cancel, ``Field.mul_inv_cancel,
    ``GroupWithZero.mul_inv_cancel]

partial def isComplexScalarType (e : Expr) (fuel : Nat := 12) : MetaM Bool := do
  let head := e.getAppFn
  unless head.isConst do return false
  let name := head.constName!
  if name == ``Complex then return true
  if e.hasLooseBVar 0 then return false
  if fuel == 0 then return false
  if let some unfolded ← Lean.Meta.delta? e (fun n => n == name) then
    return ← isComplexScalarType unfolded (fuel - 1)
  return false

partial def isComplexMatrixType (e : Expr) (fuel : Nat := 12) : MetaM Bool := do
  let head := e.getAppFn
  unless head.isConst do return false
  let name := head.constName!
  if name == ``Matrix then
    let args := e.getAppArgs
    if args.size != 3 then return false
    return ← isComplexScalarType args[2]!
  if e.hasLooseBVar 0 then return false
  if fuel == 0 then return false
  if let some unfolded ← Lean.Meta.delta? e (fun n => n == name) then
    return ← isComplexMatrixType unfolded (fuel - 1)
  return false

def complexMatrixLawLabel? (name : Name) : Option String :=
  if name == ``Semigroup.mul_assoc then some "mat_mult_associative"
  else if [``AddCommMagma.add_comm, ``AddCommMonoid.add_comm].contains name then
    some "matrix_sum_is_commutative"
  else if [``AddZeroClass.add_zero, ``AddMonoid.add_zero].contains name then
    some "matrix_plus_zero_matrix"
  else if [``AddZeroClass.zero_add, ``AddMonoid.zero_add].contains name then
    some "zero_matrix_plus_matrix"
  else if [``Distrib.left_distrib, ``Semiring.left_distrib].contains name then
    some "mat_mult_distributes_over_sum_in_right_factor"
  else if [``Distrib.right_distrib, ``Semiring.right_distrib].contains name then
    some "mat_mult_distributes_over_sum_in_left_factor"
  else if [``MulOneClass.one_mul, ``Monoid.one_mul].contains name then
    some "identity_matrix_is_left_unit_of_mat_mult"
  else if [``MulOneClass.mul_one, ``Monoid.mul_one].contains name then
    some "identity_matrix_is_right_unit_of_mat_mult"
  else if name == ``MulZeroClass.zero_mul then some "zero_matrix_is_left_zero_of_mat_mult"
  else if name == ``MulZeroClass.mul_zero then some "zero_matrix_is_right_zero_of_mat_mult"
  else if name == ``SMulWithZero.zero_smul then some "zero_scalar_multiple_is_zero_matrix"
  else if name == ``MulAction.one_smul then some "scalar_multiple_by_one"
  else none

/-- 構造体のフィールドに Lean が作る補助証明を展開し、具体補題に至るかを確かめる。 -/
partial def fieldIsConcreteProof (field : Expr) (fuel : Nat := 8) : MetaM Bool := do
  if fuel == 0 then return false
  match field with
  | .lam _ _ body _ => return ← fieldIsConcreteProof body (fuel - 1)
  | .letE _ _ value body _ => return ← fieldIsConcreteProof (body.instantiate1 value) (fuel - 1)
  | .mdata _ body => return ← fieldIsConcreteProof body (fuel - 1)
  | _ => pure ()
  let fn := field.getAppFn
  unless fn.isConst do return false
  let name := fn.constName!
  let env ← getEnv
  let generated := match name with
    | .str _ last => last.startsWith "_proof_"
    | _ => false
  if generated then
    let some declaration := env.find? name | return false
    let some value := declaration.value? (allowOpaque := true) | return false
    return ← fieldIsConcreteProof value (fuel - 1)
  let some moduleIndex := env.getModuleIdxFor? name | return false
  let some moduleData := env.header.modules[moduleIndex]? | return false
  return (`Ising2D).isPrefixOf moduleData.module

/-- 射影されたフィールドがこのリポジトリの具体補題そのものである場合は、
その補題の本体の依存を通常の検査でたどる。 -/
def projectionFieldIsConcreteProof (e : Expr) (info : ProjectionFunctionInfo) : MetaM Bool := do
  let args := e.getAppArgs
  unless info.numParams < args.size do return false
  if args[info.numParams]!.hasLooseBVar 0 then return false
  let instExpr ← whnf args[info.numParams]!
  unless instExpr.getAppFn.isConst && instExpr.getAppFn.constName! == info.ctorName do return false
  let fields := instExpr.getAppArgs
  let index := info.numParams + info.i
  unless index < fields.size do return false
  return ← fieldIsConcreteProof (fields[index]!)

/-- 複素正方行列の演算律を、mathlib のインスタンスの射影から直接取り出す経路。 -/
def directComplexMatrixLaw? (e : Expr) : MetaM (Option (String × Name)) := do
  let fn := e.getAppFn
  unless fn.isConst do return none
  let name := fn.constName!
  let some label := complexMatrixLawLabel? name | return none
  let env ← getEnv
  let some info := env.getProjectionFnInfo? name | return none
  unless info.fromClass do return none
  let args := e.getAppArgs
  unless info.numParams < args.size && !args.isEmpty do return none
  let matrixLaw ← isComplexMatrixType args[0]!
  let scalarMatrixLaw ← if [``SMulWithZero.zero_smul, ``MulAction.one_smul].contains name &&
      args.size > 1 then
    pure ((← isComplexScalarType args[0]!) && (← isComplexMatrixType args[1]!))
    else pure false
  if matrixLaw || scalarMatrixLaw then
    if ← projectionFieldIsConcreteProof e info then return none
    return some (label, name)
  return none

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
  unless ← isComplexScalarType args[0]! do return none
  if ← projectionFieldIsConcreteProof e info then return none
  let some ci := env.find? name | return none
  let proof ← forallTelescope ci.type fun _ body => isProp body
  return if proof then some name else none

partial def complexFieldAxiomsAux (e : Expr) :
    StateT (Std.HashSet Expr × Std.HashSet (String × Name)) MetaM Unit := do
  if (← get).1.contains e then return
  modify fun (seen, found) => (seen.insert e, found)
  if let some name ← directComplexFieldAxiom? e then
    modify fun (seen, found) => (seen, found.insert ("complex_numbers_form_a_field", name))
  if let some law ← directComplexMatrixLaw? e then
    modify fun (seen, found) => (seen, found.insert law)
  match e with
  | .app f a =>
    if let .lam _ _ b _ := f then
      complexFieldAxiomsAux (b.instantiate1 a)
      return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        let args := e.getAppArgs
        complexFieldAxiomsAux (b.instantiate1 args[2]!)
        return
    let fn := e.getAppFn
    if fn.isConst then
      for arg in e.getAppArgs do complexFieldAxiomsAux arg
    else
      complexFieldAxiomsAux f
      complexFieldAxiomsAux a
  | .letE _ _ v b _ =>
    complexFieldAxiomsAux (b.instantiate1 v)
  | .lam _ t b _ | .forallE _ t b _ =>
    complexFieldAxiomsAux t
    complexFieldAxiomsAux b
  | .mdata _ b | .proj _ _ b => complexFieldAxiomsAux b
  | _ => pure ()

def complexFieldAxioms (e : Expr) : MetaM (Std.HashSet (String × Name)) := do
  return (← (complexFieldAxiomsAux e).run ({}, {})).2.2

partial def aliasBodyWithoutParameters (e : Expr) : Expr :=
  match e with
  | .lam _ _ body _ => aliasBodyWithoutParameters body
  | .mdata _ body => aliasBodyWithoutParameters body
  | other => other

def fixedAliasBody? (name : Name) : MetaM (Option Expr) := do
  let env ← getEnv
  let some declaration := env.find? name | return none
  let some value := declaration.value? (allowOpaque := true) | return none
  let body := aliasBodyWithoutParameters value
  return if body.hasLooseBVar 0 then none else some body

partial def obviouslyRealType (e : Expr) : Bool :=
  let head := e.getAppFn
  if !head.isConst then false
  else if head.constName! == ``Real then true
  else if head.constName! == ``Matrix && e.getAppArgs.size == 3 then
    obviouslyRealType e.getAppArgs[2]!
  else false

partial def genericProjectionType (e : Expr) (fuel : Nat := 12) : MetaM (Option String) := do
  if e.isBVar || e.isFVar || e.isMVar then return some "Any"
  let head := e.getAppFn
  unless head.isConst do return none
  if head.constName! == ``Matrix then
    let args := e.getAppArgs
    if args.size != 3 then return none
    let some inner ← genericProjectionType args[2]! (fuel - 1) | return none
    return if inner == "Any" then some "Matrix" else some "Unknown"
  if e.hasLooseBVar 0 then
    let some body ← fixedAliasBody? head.constName! | return some "Unknown"
    return if obviouslyRealType body then none else some "Unknown"
  if fuel == 0 then return none
  if let some unfolded ← Lean.Meta.delta? e (fun n => n == head.constName!) then
    return ← genericProjectionType unfolded (fuel - 1)
  return none

def directGenericFieldProjection? (e : Expr) : MetaM (Option (Name × String)) := do
  let fn := e.getAppFn
  unless fn.isConst do return none
  let name := fn.constName!
  unless complexFieldAxiomProjections.contains name || (complexMatrixLawLabel? name).isSome do
    return none
  let env ← getEnv
  let some info := env.getProjectionFnInfo? name | return none
  unless info.fromClass do return none
  let args := e.getAppArgs
  unless info.numParams < args.size && !args.isEmpty do return none
  let some shape ← genericProjectionType args[0]! | return none
  return some (name, shape)

partial def genericFieldProjectionsAux (e : Expr) :
    StateT (Std.HashSet Expr × Std.HashSet (Name × String)) MetaM Unit := do
  if (← get).1.contains e then return
  modify fun (seen, found) => (seen.insert e, found)
  if let some projection ← directGenericFieldProjection? e then
    modify fun (seen, found) => (seen, found.insert projection)
  match e with
  | .app f a =>
    if let .lam _ _ b _ := f then
      genericFieldProjectionsAux (b.instantiate1 a)
      return
    if e.isAppOfArity ``letFun 4 then
      if let .lam _ _ b _ := e.appArg! then
        genericFieldProjectionsAux (b.instantiate1 (e.getAppArgs[2]!))
        return
    let fn := e.getAppFn
    if fn.isConst then
      for arg in e.getAppArgs do genericFieldProjectionsAux arg
    else
      genericFieldProjectionsAux f
      genericFieldProjectionsAux a
  | .letE _ _ v b _ => genericFieldProjectionsAux (b.instantiate1 v)
  | .lam _ t b _ | .forallE _ t b _ =>
    genericFieldProjectionsAux t
    genericFieldProjectionsAux b
  | .mdata _ b | .proj _ _ b => genericFieldProjectionsAux b
  | _ => pure ()

def genericFieldProjections (e : Expr) : MetaM (Std.HashSet (Name × String)) := do
  return (← (genericFieldProjectionsAux e).run ({}, {})).2.2

theorem directFieldAxiomForNegativeTest (a b c : ℂ) :
    (a + b) + c = a + (b + c) :=
  (inferInstance : Field ℂ).add_assoc a b c

theorem inverseFieldAxiomForNegativeTest (z : ℂ) (hz : z ≠ 0) :
    z * z⁻¹ = 1 :=
  (inferInstance : Field ℂ).mul_inv_cancel z hz

theorem inverseGroupWithZeroAxiomForNegativeTest (z : ℂ) (hz : z ≠ 0) :
    z * z⁻¹ = 1 :=
  (inferInstance : GroupWithZero ℂ).mul_inv_cancel z hz

theorem alternateInstanceAxiomForNegativeTest (a b c : ℂ) :
    (a + b) + c = a + (b + c) := by
  let alternate : AddSemigroup ℂ := inferInstance
  exact alternate.add_assoc a b c

private abbrev ComplexFieldAliasForNegativeTest := ℂ

theorem fieldAliasAssocForNegativeTest (a b c : ComplexFieldAliasForNegativeTest) :
    (a + b) + c = a + (b + c) :=
  (inferInstance : Field ComplexFieldAliasForNegativeTest).add_assoc a b c

theorem ordinaryComplexOperationForPositiveTest (z : ℂ) : z + 0 = z :=
  add_zero z

theorem matrixAssocProjectionForNegativeTest (A B C : Ising2D.TensorPow 1) :
    A * B * C = A * (B * C) :=
  (inferInstance : Semigroup (Ising2D.TensorPow 1)).mul_assoc A B C

theorem explicitMatrixAssocProjectionForNegativeTest
    (A B C : Matrix (Fin 2) (Fin 2) ℂ) : A * B * C = A * (B * C) :=
  (inferInstance : Semigroup (Matrix (Fin 2) (Fin 2) ℂ)).mul_assoc A B C

private abbrev ComplexAliasForNegativeTest := ℂ

theorem matrixCoefficientAliasForNegativeTest
    (A B C : Matrix (Fin 2) (Fin 2) ComplexAliasForNegativeTest) :
    A * B * C = A * (B * C) :=
  (inferInstance : Semigroup (Matrix (Fin 2) (Fin 2) ComplexAliasForNegativeTest)).mul_assoc A B C

theorem matrixLeftDistribProjectionForNegativeTest (A B C : Ising2D.TensorPow 1) :
    A * (B + C) = A * B + A * C :=
  (inferInstance : Distrib (Ising2D.TensorPow 1)).left_distrib A B C

theorem matrixRightDistribProjectionForNegativeTest (A B C : Ising2D.TensorPow 1) :
    (A + B) * C = A * C + B * C :=
  (inferInstance : Distrib (Ising2D.TensorPow 1)).right_distrib A B C

theorem matrixSemiringDistribProjectionForNegativeTest (A B C : Ising2D.TensorPow 1) :
    A * (B + C) = A * B + A * C :=
  (inferInstance : Semiring (Ising2D.TensorPow 1)).left_distrib A B C

theorem matrixSemiringRightDistribProjectionForNegativeTest (A B C : Ising2D.TensorPow 1) :
    (A + B) * C = A * C + B * C :=
  (inferInstance : Semiring (Ising2D.TensorPow 1)).right_distrib A B C

theorem matrixMulOneClassLeftUnitProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    1 * A = A :=
  (inferInstance : MulOneClass (Ising2D.TensorPow 1)).one_mul A

theorem matrixMulOneClassRightUnitProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    A * 1 = A :=
  (inferInstance : MulOneClass (Ising2D.TensorPow 1)).mul_one A

theorem matrixMonoidLeftUnitProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    1 * A = A :=
  (inferInstance : Monoid (Ising2D.TensorPow 1)).one_mul A

theorem matrixMonoidRightUnitProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    A * 1 = A :=
  (inferInstance : Monoid (Ising2D.TensorPow 1)).mul_one A

theorem matrixZeroMulProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    (0 : Ising2D.TensorPow 1) * A = 0 :=
  (inferInstance : MulZeroClass (Ising2D.TensorPow 1)).zero_mul A

theorem matrixMulZeroProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    A * (0 : Ising2D.TensorPow 1) = 0 :=
  (inferInstance : MulZeroClass (Ising2D.TensorPow 1)).mul_zero A

theorem matrixZeroSMulProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    (0 : ℂ) • A = 0 :=
  (inferInstance : SMulWithZero ℂ (Ising2D.TensorPow 1)).zero_smul A

theorem matrixOneSMulProjectionForNegativeTest (A : Ising2D.TensorPow 1) :
    (1 : ℂ) • A = A :=
  (inferInstance : MulAction ℂ (Ising2D.TensorPow 1)).one_smul A

private def concreteUnitInstanceForPositiveTest : MulOneClass (Ising2D.TensorPow 1) :=
  { (inferInstance : MulOneClass (Ising2D.TensorPow 1)) with
    one_mul := Ising2D.identity_matrix_mul_tensorPow
    mul_one := Ising2D.mul_identity_matrix_tensorPow }

theorem concreteUnitInstanceForPositiveTest_left (A : Ising2D.TensorPow 1) :
    1 * A = A :=
  concreteUnitInstanceForPositiveTest.one_mul A

theorem concreteUnitInstanceForPositiveTest_right (A : Ising2D.TensorPow 1) :
    A * 1 = A :=
  concreteUnitInstanceForPositiveTest.mul_one A

theorem concreteLocalUnitInstanceForPositiveTest (A : Ising2D.TensorPow 1) :
    1 * A = A := by
  let own : MulOneClass (Ising2D.TensorPow 1) := concreteUnitInstanceForPositiveTest
  exact own.one_mul A

theorem concreteBetaUnitInstanceForPositiveTest (A : Ising2D.TensorPow 1) :
    A * 1 = A :=
  (fun own : MulOneClass (Ising2D.TensorPow 1) => own.mul_one A)
    concreteUnitInstanceForPositiveTest

theorem realAssocProjectionForPositiveTest (a b c : ℝ) :
    a * b * c = a * (b * c) :=
  (inferInstance : Semigroup ℝ).mul_assoc a b c

theorem genericAssocProjectionForNegativeTest {α : Type*} [Semigroup α] (a b c : α) :
    a * b * c = a * (b * c) :=
  (inferInstance : Semigroup α).mul_assoc a b c

theorem genericAddCommProjectionForNegativeTest {α : Type*} [AddCommMagma α] (a b : α) :
    a + b = b + a :=
  (inferInstance : AddCommMagma α).add_comm a b

theorem genericMatrixAddCommProjectionForNegativeTest {α : Type*} [AddCommMagma α]
    (A B : Matrix (Fin 2) (Fin 2) α) : A + B = B + A :=
  (inferInstance : AddCommMagma (Matrix (Fin 2) (Fin 2) α)).add_comm A B

private abbrev IgnoringComplexAliasForNegativeTest (_α : Type*) : Type := ℂ

private abbrev IgnoringRealAliasForPositiveTest (_α : Type*) : Type := ℝ

theorem genericAliasProjectionForNegativeTest {α : Type*}
    (A B : Matrix (Fin 2) (Fin 2) (IgnoringComplexAliasForNegativeTest α)) : A + B = B + A :=
  (inferInstance : AddCommMagma
    (Matrix (Fin 2) (Fin 2) (IgnoringComplexAliasForNegativeTest α))).add_comm A B

theorem genericRealAliasProjectionForPositiveTest {α : Type*}
    (A B : Matrix (Fin 2) (Fin 2) (IgnoringRealAliasForPositiveTest α)) : A + B = B + A :=
  (inferInstance : AddCommMagma
    (Matrix (Fin 2) (Fin 2) (IgnoringRealAliasForPositiveTest α))).add_comm A B

def ordinaryComplexAdditionForPositiveTest (z : ℂ) : ℂ := z + 0

#eval show MetaM Unit from do
  let env ← getEnv
  let some bad := env.find? ``directFieldAxiomForNegativeTest | throwError "負テストが無い"
  let some badValue := bad.value? (allowOpaque := true) | throwError "負テストの証明が無い"
  unless (← complexFieldAxioms badValue).contains ("complex_numbers_form_a_field", ``AddSemigroup.add_assoc) do
    throwError "体公理の直接射影を検出できない"
  let some inverse := env.find? ``inverseFieldAxiomForNegativeTest | throwError "逆元の負テストが無い"
  let some inverseValue := inverse.value? (allowOpaque := true) | throwError "逆元の負テストの証明が無い"
  unless (← complexFieldAxioms inverseValue).contains ("complex_numbers_form_a_field", ``Field.mul_inv_cancel) do
    throwError "逆元の公理の直接射影を検出できない"
  let some groupInverse := env.find? ``inverseGroupWithZeroAxiomForNegativeTest | throwError "零を持つ群の逆元の負テストが無い"
  let some groupInverseValue := groupInverse.value? (allowOpaque := true) | throwError "零を持つ群の逆元の負テストの証明が無い"
  unless (← complexFieldAxioms groupInverseValue).contains ("complex_numbers_form_a_field", ``GroupWithZero.mul_inv_cancel) do
    throwError "零を持つ群の逆元の公理の直接射影を検出できない"
  let some alternate := env.find? ``alternateInstanceAxiomForNegativeTest | throwError "別インスタンスの負テストが無い"
  let some alternateValue := alternate.value? (allowOpaque := true) | throwError "別インスタンスの負テストの証明が無い"
  unless (← complexFieldAxioms alternateValue).contains ("complex_numbers_form_a_field", ``AddSemigroup.add_assoc) do
    throwError "別インスタンスからの体公理の直接射影を検出できない"
  let some fieldAlias := env.find? ``fieldAliasAssocForNegativeTest | throwError "複素数型の略記の負テストが無い"
  let some fieldAliasValue := fieldAlias.value? (allowOpaque := true) | throwError "複素数型の略記の負テストの証明が無い"
  unless (← complexFieldAxioms fieldAliasValue).contains ("complex_numbers_form_a_field", ``AddSemigroup.add_assoc) do
    throwError "複素数型の略記から体公理の射影を検出できない"
  let some matrixAssoc := env.find? ``matrixAssocProjectionForNegativeTest | throwError "行列積の負テストが無い"
  let some matrixAssocValue := matrixAssoc.value? (allowOpaque := true) | throwError "行列積の負テストの証明が無い"
  unless (← complexFieldAxioms matrixAssocValue).contains ("mat_mult_associative", ``Semigroup.mul_assoc) do
    throwError "行列積の結合律の直接射影を検出できない"
  let some explicitMatrixAssoc := env.find? ``explicitMatrixAssocProjectionForNegativeTest | throwError "明示的な行列型の負テストが無い"
  let some explicitMatrixAssocValue := explicitMatrixAssoc.value? (allowOpaque := true) | throwError "明示的な行列型の負テストの証明が無い"
  unless (← complexFieldAxioms explicitMatrixAssocValue).contains ("mat_mult_associative", ``Semigroup.mul_assoc) do
    throwError "明示的な行列型で積の結合律の直接射影を検出できない"
  let some matrixAlias := env.find? ``matrixCoefficientAliasForNegativeTest | throwError "係数型の略記の負テストが無い"
  let some matrixAliasValue := matrixAlias.value? (allowOpaque := true) | throwError "係数型の略記の負テストの証明が無い"
  unless (← complexFieldAxioms matrixAliasValue).contains ("mat_mult_associative", ``Semigroup.mul_assoc) do
    throwError "係数型の略記から行列積の結合律の直接射影を検出できない"
  let some matrixLeftDistrib := env.find? ``matrixLeftDistribProjectionForNegativeTest | throwError "行列積の左分配律の負テストが無い"
  let some matrixLeftDistribValue := matrixLeftDistrib.value? (allowOpaque := true) | throwError "行列積の左分配律の負テストの証明が無い"
  unless (← complexFieldAxioms matrixLeftDistribValue).contains
      ("mat_mult_distributes_over_sum_in_right_factor", ``Distrib.left_distrib) do
    throwError "行列積の左分配律の直接射影を検出できない"
  let some matrixRightDistrib := env.find? ``matrixRightDistribProjectionForNegativeTest | throwError "行列積の右分配律の負テストが無い"
  let some matrixRightDistribValue := matrixRightDistrib.value? (allowOpaque := true) | throwError "行列積の右分配律の負テストの証明が無い"
  unless (← complexFieldAxioms matrixRightDistribValue).contains
      ("mat_mult_distributes_over_sum_in_left_factor", ``Distrib.right_distrib) do
    throwError "行列積の右分配律の直接射影を検出できない"
  let some matrixSemiringDistrib := env.find? ``matrixSemiringDistribProjectionForNegativeTest | throwError "Semiring の分配律の負テストが無い"
  let some matrixSemiringDistribValue := matrixSemiringDistrib.value? (allowOpaque := true) | throwError "Semiring の分配律の負テストの証明が無い"
  unless (← complexFieldAxioms matrixSemiringDistribValue).contains
      ("mat_mult_distributes_over_sum_in_right_factor", ``Semiring.left_distrib) do
    throwError "Semiring から分配律の直接射影を検出できない"
  let some matrixSemiringRightDistrib := env.find? ``matrixSemiringRightDistribProjectionForNegativeTest | throwError "Semiring の右分配律の負テストが無い"
  let some matrixSemiringRightDistribValue := matrixSemiringRightDistrib.value? (allowOpaque := true) | throwError "Semiring の右分配律の負テストの証明が無い"
  unless (← complexFieldAxioms matrixSemiringRightDistribValue).contains
      ("mat_mult_distributes_over_sum_in_left_factor", ``Semiring.right_distrib) do
    throwError "Semiring から右分配律の直接射影を検出できない"
  let unitTests : Array (Name × String × Name) := #[
    (``matrixMulOneClassLeftUnitProjectionForNegativeTest, "identity_matrix_is_left_unit_of_mat_mult", ``MulOneClass.one_mul),
    (``matrixMulOneClassRightUnitProjectionForNegativeTest, "identity_matrix_is_right_unit_of_mat_mult", ``MulOneClass.mul_one),
    (``matrixMonoidLeftUnitProjectionForNegativeTest, "identity_matrix_is_left_unit_of_mat_mult", ``Monoid.one_mul),
    (``matrixMonoidRightUnitProjectionForNegativeTest, "identity_matrix_is_right_unit_of_mat_mult", ``Monoid.mul_one)]
  for (testName, label, projection) in unitTests do
    let some declaration := env.find? testName | throwError "単位行列の負テストが無い: {testName}"
    let some value := declaration.value? (allowOpaque := true) | throwError "単位行列の負テストの証明が無い: {testName}"
    unless (← complexFieldAxioms value).contains (label, projection) do
      throwError "単位行列の直接射影を検出できない: {testName}"
  let zeroTests : Array (Name × String × Name) := #[
    (``matrixZeroMulProjectionForNegativeTest, "zero_matrix_is_left_zero_of_mat_mult", ``MulZeroClass.zero_mul),
    (``matrixMulZeroProjectionForNegativeTest, "zero_matrix_is_right_zero_of_mat_mult", ``MulZeroClass.mul_zero),
    (``matrixZeroSMulProjectionForNegativeTest, "zero_scalar_multiple_is_zero_matrix", ``SMulWithZero.zero_smul),
    (``matrixOneSMulProjectionForNegativeTest, "scalar_multiple_by_one", ``MulAction.one_smul)]
  for (testName, label, projection) in zeroTests do
    let some declaration := env.find? testName | throwError "零行列とスカラー倍の負テストが無い: {testName}"
    let some value := declaration.value? (allowOpaque := true) |
      throwError "零行列とスカラー倍の負テストの証明が無い: {testName}"
    unless (← complexFieldAxioms value).contains (label, projection) do
      throwError "零行列とスカラー倍の直接射影を検出できない: {testName}"
  for testName in [``concreteUnitInstanceForPositiveTest_left,
      ``concreteUnitInstanceForPositiveTest_right,
      ``concreteLocalUnitInstanceForPositiveTest,
      ``concreteBetaUnitInstanceForPositiveTest] do
    let some declaration := env.find? testName | throwError "具体補題による単位行列の正テストが無い: {testName}"
    let some value := declaration.value? (allowOpaque := true) | throwError "具体補題による単位行列の正テストの証明が無い: {testName}"
    unless (← complexFieldAxioms value).isEmpty do
      throwError "具体補題から作ったインスタンスを mathlib の迂回と誤判定した: {testName}"
  let some realAssoc := env.find? ``realAssocProjectionForPositiveTest | throwError "実数の正テストが無い"
  let some realAssocValue := realAssoc.value? (allowOpaque := true) | throwError "実数の正テストの証明が無い"
  unless (← complexFieldAxioms realAssocValue).isEmpty do
    throwError "実数の結合律を行列積と誤判定した"
  unless (← genericFieldProjections realAssocValue).isEmpty do
    throwError "実数の結合律を型未判定と誤判定した"
  let some genericAssoc := env.find? ``genericAssocProjectionForNegativeTest |
    throwError "多相の負テストが無い"
  let some genericAssocValue := genericAssoc.value? (allowOpaque := true) |
    throwError "多相の負テストの証明が無い"
  unless (← genericFieldProjections genericAssocValue).contains (``Semigroup.mul_assoc, "Any") do
    throwError "型変数を介した結合律の射影を検出できない"
  let some genericAddComm := env.find? ``genericAddCommProjectionForNegativeTest |
    throwError "多相の行列和の負テストが無い"
  let some genericAddCommValue := genericAddComm.value? (allowOpaque := true) |
    throwError "多相の行列和の負テストの証明が無い"
  unless (← genericFieldProjections genericAddCommValue).contains (``AddCommMagma.add_comm, "Any") do
    throwError "型変数を介した行列和の交換律の射影を検出できない"
  let some genericMatrixAddComm := env.find? ``genericMatrixAddCommProjectionForNegativeTest |
    throwError "行列係数型の負テストが無い"
  let some genericMatrixAddCommValue := genericMatrixAddComm.value? (allowOpaque := true) |
    throwError "行列係数型の負テストの証明が無い"
  unless (← genericFieldProjections genericMatrixAddCommValue).contains
      (``AddCommMagma.add_comm, "Matrix") do
    throwError "係数型を介した行列和の交換律の射影を検出できない"
  let some genericAlias := env.find? ``genericAliasProjectionForNegativeTest |
    throwError "型別名を介した負テストが無い"
  let some genericAliasValue := genericAlias.value? (allowOpaque := true) |
    throwError "型別名を介した負テストの証明が無い"
  unless (← complexFieldAxioms genericAliasValue).contains
      ("matrix_sum_is_commutative", ``AddCommMagma.add_comm) do
    throwError "型別名を介した複素行列の交換律を検出できない"
  let rawComplexAlias := mkApp
    (mkConst ``IgnoringComplexAliasForNegativeTest [Level.zero]) (.bvar 0)
  unless (← genericProjectionType rawComplexAlias) == some "Unknown" do
    throwError "未簡約の複素数の型別名を型未判定として検出できない"
  let some genericRealAlias := env.find? ``genericRealAliasProjectionForPositiveTest |
    throwError "実数の型別名の正テストが無い"
  let some genericRealAliasValue := genericRealAlias.value? (allowOpaque := true) |
    throwError "実数の型別名の正テストの証明が無い"
  unless (← genericFieldProjections genericRealAliasValue).isEmpty do
    throwError "実数の型別名を複素数の演算律と誤判定した"
  let rawRealAlias := mkApp
    (mkConst ``IgnoringRealAliasForPositiveTest [Level.zero]) (.bvar 0)
  unless (← genericProjectionType rawRealAlias).isNone do
    throwError "未簡約の実数の型別名を複素数の演算律と誤判定した"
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
  let mut links : Std.HashMap Name (Std.HashSet Name) := {}
  let mut concrete : Std.HashSet Name := {}
  let rows ← IO.FS.lines ".lake/text-and-concrete-one-to-one/lean.tsv"
  for row in rows do
    match row.splitOn "\t" with
    | ["DECL", source, _, _, "1", _] =>
      concrete := concrete.insert source.toName
    | ["USES", source, destination] =>
      let name := source.toName
      links := links.insert name ((links.getD name {}).insert destination.toName)
    | _ => pure ()
  if concrete.isEmpty then throwError "具体版の宣言が無い"
  let mut queue := concrete.toArray
  let mut reached := concrete
  let mut inspected : Std.HashSet Name := {}
  let mut i := 0
  while i < queue.size do
    let name := queue[i]!
    i := i + 1
    inspected := inspected.insert name
    for next in (links.getD name {}).toList do
      unless reached.contains next do
        reached := reached.insert next
        queue := queue.push next
  let mut violations : Std.HashSet (String × Name × Name) := {}
  let mut generic : Std.HashSet (Name × String × Name × String × String) := {}
  let moduleNames := env.header.moduleNames
  for (name, ci) in env.constants.toList do
    let some moduleIndex := env.getModuleIdxFor? name | continue
    unless (`Ising2D).isPrefixOf moduleNames[moduleIndex.toNat]! do continue
    let root := fieldProjectionUserName (fieldProjectionRoot env name)
    unless inspected.contains root do continue
    let some value := ci.value? (allowOpaque := true) | continue
    for (label, projection) in (← complexFieldAxioms value).toList do
      violations := violations.insert (label, root, projection)
    for (projection, shape) in (← genericFieldProjections value).toList do
      if (shape == "Any" || shape == "Unknown") &&
          complexFieldAxiomProjections.contains projection then
        generic := generic.insert (root, "complex_numbers_form_a_field", projection,
          "Complex", shape)
      if let some label := complexMatrixLawLabel? projection then
        if shape == "Matrix" || shape == "Unknown" then
          generic := generic.insert (root, label, projection, "Complex", shape)
        if shape == "Any" || shape == "Unknown" then
          generic := generic.insert (root, label, projection, "MatrixComplex", shape)
  for (label, name, projection) in violations.toList do
    IO.eprintln s!"BYPASS\t{label}\t{name}\t{projection}"
  let genericOut ← IO.FS.Handle.mk
    (System.FilePath.mk ".lake/text-and-concrete-one-to-one/bypass-generic-projections.tsv") .write
  for (name, label, projection, desired, shape) in generic.toList do
    genericOut.putStrLn s!"GENERIC\t{name}\t{label}\t{projection}\t{desired}\t{shape}"
  unless violations.isEmpty do
    throwError "具体版が本文で証明する演算律を mathlib のインスタンスから直接取り出した"
  IO.println s!"OK: 具体版から到達する宣言 {inspected.size} 件は本文で証明する演算律を直接引用しない"
