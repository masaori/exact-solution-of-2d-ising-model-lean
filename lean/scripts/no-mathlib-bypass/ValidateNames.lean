import Ising2D
import Mathlib.Algebra.Ring.Identities
import Mathlib.LinearAlgebra.Eigenspace.Minpoly
import Mathlib.LinearAlgebra.Eigenspace.Triangularizable
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.Normed.Module.Normalize
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.BigOperators.Group.List.Basic
import Mathlib.Data.Matrix.Mul
import Mathlib.Topology.Algebra.MulAction
import Mathlib.Algebra.Lie.NonUnitalNonAssocAlgebra
import Mathlib.Topology.Instances.Matrix
import Mathlib.Analysis.Complex.Trigonometric
import Mathlib.Analysis.Real.Sqrt
import Mathlib.LinearAlgebra.Projection
open Lean

#eval show CoreM Unit from do
  let env ← getEnv
  let lines ← IO.FS.lines "scripts/no-mathlib-bypass/proved-claim-mathlib-lemmas.tsv"
  for line in lines do
    let line := line.trimAscii.toString
    if line.isEmpty || line.startsWith "#" then continue
    match line.splitOn "\t" with
    | [_label, lemmaName, guard] =>
      let guardParts := guard.splitOn ","
      let mut positions : List Nat := []
      let mut valid := guard == "-"
      if guard != "-" then
        valid := !guardParts.isEmpty
        for part in guardParts do
          match part.splitOn ":" with
          | [index, kind] =>
            match index.toNat? with
            | some i =>
              if !( ["Int", "Real", "Complex", "MatrixReal", "MatrixComplex", "FinIndex", "FinTwoIndex", "BinaryWordIndex", "OtherIndex", "FiniteTypeParam"].contains kind) ||
                  positions.any (· ≥ i) then valid := false
              positions := positions ++ [i]
            | none => valid := false
          | _ => valid := false
      unless valid do
        throwError "表の型ガードが不正: {line}"
      let name := lemmaName.toName
      unless env.contains name do
        throwError "表の mathlib 補題が Lean の環境に無い: {lemmaName}"
      for index in positions do
        let mut ty := (env.find? name).get!.type
        for _ in [0:index] do
          match ty with
          | .forallE _ _ body _ => ty := body
          | _ => throwError "表の型引数の位置が定理型を超える: {line}"
        match ty with
        | .forallE _ domain _ _ =>
          unless domain.isSort do throwError "表の位置が型引数でない: {line}"
        | _ => throwError "表の型引数の位置が定理型を超える: {line}"
      let some idx := env.getModuleIdxFor? name
        | throwError "表の補題の所属モジュールが分からない: {lemmaName}"
      let moduleName := env.header.moduleNames[idx.toNat]!
      unless (`Mathlib).isPrefixOf moduleName do
        throwError "表の補題が mathlib に属さない: {lemmaName} ({moduleName})"
    | _ => throwError "表の行がタブ区切りの三列でない: {line}"
