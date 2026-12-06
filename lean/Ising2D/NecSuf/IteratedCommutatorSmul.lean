/-
# 必要十分版: 生成子のスカラー倍と `n` 重交換子 `ad_{αx}^n = α^n ad_x^n`

対応する人手証明のラベル: **`cosh_sinh_coefficient_conversion_for_check`** の準備（生成子のスカラー倍）`(⋆)`。
具体版は `EigenvalueProblem/ReductionToATheta/ClaimCoefficientConversion.lean` の `adPow_smul_left`、
具体版をこのファイルの特殊化として得る定理は `EigenvalueProblem/ReductionToATheta/ClaimCoefficientConversionFromNecSuf.lean` の
`adPow_smul_left_of_necSuf` である。

## 手順の対応

具体版 `adPow_smul_left` と同じく、`n` についての帰納法で `ad_{αx}^n = α^n ad_x^n`（`iterComm_smul_left`）を示す。

- 基底段階: `ad^0_{αx}(w) = w = 1 w = α^0 w = α^0 ad^0_x(w)`（具体版の `n = 0` の `calc` の 4 段と同じ順）。
- 帰納段階: `[αx, βw] = (αβ)[x, w]`（`iterComm_smul_smul`。具体版が引く `commutator_of_scalar_multiples_tensorPow` の
  必要十分版で、手順は具体版の主の宣言 `commutator_of_scalar_multiples` の鎖と同じ）を `β = α^n` で一度当て、
  `α α^n = α^n α` と冪の約束で `α^{n+1}` にする（具体版の `n + 1` の `calc` の 6 段と同じ順）。

## 何が効いているか / 効いていないか

- 効いているのは、台 `A` に引き算（加法群）と積があること、スカラーの作用が積と両立すること
  （`IsScalarTower R A A`: `(αx)w = α(xw)`、`SMulCommClass R A A`: `x(αw) = α(xw)`）、
  作用が引き算と分配すること（`DistribMulAction`）だけである。
- スカラーの積の可換律は、交換子の段で `βα = αβ` を当てる一か所でだけ効く。`iterComm_smul_smul` はこれを
  `α` と `β` が可換であるという仮定 `hαβ` に絞って受け、帰納段階では `β = α^n` が `α` と可換であること
  （`Commute.self_pow`。モノイドで常に成り立つ）を渡す。したがってスカラーの集合 `R` はモノイドで足りる。
- 積の結合律・単位元・積の加法に対する分配律・加法の可換性は効いていない。
  ℂ であること・体であること・スカラーの加法は効いていない。
- 行列であること・ノルム・完備性・`check(Z), check(Y)` の具体形・(A)〜(D) は効いていない。
-/
import Mathlib.Algebra.Group.Action.Defs
import Mathlib.Algebra.GroupWithZero.Action.Defs
import Mathlib.Algebra.Group.Commute.Defs

namespace Ising2D.NecSuf

/-- `n` 重の入れ子交換子 `ad_x^n(w)`（引き算と積があれば定まる）。具体版の `Ising2D.adPow` と同じ再帰。 -/
def iterComm {A : Type*} [Sub A] [Mul A] (x : A) : ℕ → A → A
  | 0, w => w
  | n + 1, w => x * iterComm x n w - iterComm x n w * x

@[simp] theorem iterComm_zero {A : Type*} [Sub A] [Mul A] (x w : A) : iterComm x 0 w = w := rfl

@[simp] theorem iterComm_succ {A : Type*} [Sub A] [Mul A] (x w : A) (n : ℕ) :
    iterComm x (n + 1) w = x * iterComm x n w - iterComm x n w * x := rfl

variable {R A : Type*} [Monoid R] [AddGroup A] [Mul A] [DistribMulAction R A]
  [IsScalarTower R A A] [SMulCommClass R A A]

/-- `[αx, βw] = (αβ)[x, w]`（`α` と `β` が可換のとき）。具体版 `commutator_of_scalar_multiples` の 10 段と同じ順に、
スカラーを積の外へ出し（左因子・右因子）、スカラーの積へまとめ、`βα = αβ` を当て、差へ分配する。 -/
theorem iterComm_smul_smul (α β : R) (hαβ : β * α = α * β) (x w : A) :
    (α • x) * (β • w) - (β • w) * (α • x) = (α * β) • (x * w - w * x) :=
  calc (α • x) * (β • w) - (β • w) * (α • x)
      = α • (x * (β • w)) - (β • w) * (α • x) := by rw [smul_mul_assoc]     -- 左因子のスカラー倍
    _ = α • (β • (x * w)) - (β • w) * (α • x) := by rw [mul_smul_comm]      -- 右因子のスカラー倍
    _ = (α * β) • (x * w) - (β • w) * (α • x) := by rw [smul_smul]          -- スカラー倍の結合
    _ = (α * β) • (x * w) - β • (w * (α • x)) := by rw [smul_mul_assoc]     -- 左因子のスカラー倍
    _ = (α * β) • (x * w) - β • (α • (w * x)) := by rw [mul_smul_comm]      -- 右因子のスカラー倍
    _ = (α * β) • (x * w) - (β * α) • (w * x) := by rw [smul_smul]          -- スカラー倍の結合
    _ = (α * β) • (x * w) - (α * β) • (w * x) := by rw [hαβ]                -- `α` と `β` の可換性
    _ = (α * β) • (x * w - w * x) := (smul_sub _ _ _).symm                  -- スカラー倍の差への分配

/-- `ad_{αx}^n(w) = α^n ad_x^n(w)`（`n` についての帰納法。具体版 `adPow_smul_left` と同じ段）。 -/
theorem iterComm_smul_left (α : R) (x w : A) :
    ∀ n : ℕ, iterComm (α • x) n w = α ^ n • iterComm x n w
  | 0 =>
    calc iterComm (α • x) 0 w
        = w := iterComm_zero _ _                                            -- `ad^0(w) = w`
      _ = (1 : R) • w := (one_smul R w).symm                                -- `1 w = w`
      _ = α ^ 0 • w := by rw [pow_zero]                                     -- 冪の約束 `α^0 = 1`
      _ = α ^ 0 • iterComm x 0 w := by rw [iterComm_zero]                   -- `ad^0(w) = w`
  | n + 1 =>
    calc iterComm (α • x) (n + 1) w
        = (α • x) * iterComm (α • x) n w - iterComm (α • x) n w * (α • x) :=
          iterComm_succ _ _ _                                               -- `ad^{n+1}` の再帰
      _ = (α • x) * (α ^ n • iterComm x n w) - (α ^ n • iterComm x n w) * (α • x) := by
          rw [iterComm_smul_left α x w n]                                   -- 帰納法の仮定
      _ = (α * α ^ n) • (x * iterComm x n w - iterComm x n w * x) :=
          iterComm_smul_smul α (α ^ n) (Commute.self_pow α n).symm.eq x _   -- `[αx, βw] = (αβ)[x, w]` を `β = α^n` で
      _ = (α ^ n * α) • (x * iterComm x n w - iterComm x n w * x) := by
          rw [(Commute.self_pow α n).eq]                                    -- `α α^n = α^n α`
      _ = α ^ (n + 1) • (x * iterComm x n w - iterComm x n w * x) := by
          rw [← pow_succ]                                                   -- 冪の約束 `α^{n+1} = α^n α`
      _ = α ^ (n + 1) • iterComm x (n + 1) w := by rw [iterComm_succ]       -- `ad^{n+1}` の再帰

end Ising2D.NecSuf
