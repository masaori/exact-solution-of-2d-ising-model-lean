/**
 * 2026-10-31 に代表が承認した章立て（`docs/tasks/six-chapter-organization-proposal.md`）の機械可読版。
 *
 * 棚卸しの生成器（`build-flat-inventory.ts`）は、ここに書いた章の順に、各章のゴールのブロックから
 * 依存閉包を取り、まだどの章にも入っていないイジング側の項をその章へ割り当てる。
 * 章の題は、本文冒頭の章立ての説明（`content/chapter_organization.ts`）の各章のゴールの概要（overview）の題と
 * 同じにする（生成器が一致を検査する）。本文の章見出しを組み直すときも、この題を見出しに使う。
 *
 * `goalLabels` は、章立て案のその章の「ゴールの式」を構成する主張・定義のブロックのラベルである。ゴールの式を一つの主張にまとめた
 * ブロックは最終定理の証明に使われないので本文に置かず、まとめる前の主張を挙げる。
 * 依存閉包はこれらから取るので、ゴールの式に現れる対象を定める定義もここに挙げる。
 * `proposalEntryCount` は章立て案に書いた項目数で、実際の割り当て数との差の理由は状態台帳に書く。
 *
 * 固有値問題の部の最後の三章（ε の固有値 −1 の側の V^{(−)} とその対角化、その側の選択則、W の全固有値と
 * 有限の格子での Z）は章立て案に無く、部と章の並び（`content/chapter_organization.ts`）に後から足した章である。
 * この三章の `proposalEntryCount` には、章立て案の項目数の代わりに、足したときにこの章立てで割り当てた項目数を書く。
 */
import type { Label } from "../labels.generated.ts";

export type ChapterTitle = { readonly text: string } | { readonly tex: string };

export type PlannedChapter = {
  readonly title: ChapterTitle;
  readonly organizationGoalLabel: Label;
  readonly goalLabels: readonly Label[];
  readonly proposalEntryCount: number;
};

export type PlannedPart = {
  readonly title: string;
  readonly chapters: readonly PlannedChapter[];
};

export const mathematicalToolPartTitle = "数学的道具立て";

export const plannedParts: readonly PlannedPart[] = [
  {
    title: "分配関数",
    chapters: [
      {
        title: { text: "転送行列による表示" },
        organizationGoalLabel: "chapter_organization_goal_transfer_matrix_representation",
        goalLabels: ["partition_function_via_transfer_matrix", "first_transfer_matrix_pauli_form", "second_transfer_matrix_pauli_form"],
        proposalEntryCount: 20,
      },
      {
        title: { tex: String.raw`\varepsilon \text{ の固有値 } +1 \text{ の固有空間への射影と Jordan–Wigner 表示}` },
        organizationGoalLabel: "chapter_organization_goal_projection_and_jordan_wigner",
        goalLabels: ["symmetrized_transfer_matrix_on_sectors", "epsilon_projector_properties"],
        proposalEntryCount: 27,
      },
    ],
  },
  {
    title: "固有値問題",
    chapters: [
      {
        title: { tex: String.raw`\text{離散 Fourier 変換による }2\times2\text{ 行列 }A(\tilde\theta_\mu)\text{ への帰着}` },
        organizationGoalLabel: "chapter_organization_goal_reduction_to_A_theta",
        goalLabels: ["V_plus_factors_invertible", "factorization_of_A_theta_general", "T_V_plus_is_conjugation", "T_V_plus_check_Z_Y"],
        proposalEntryCount: 27,
      },
      {
        title: { tex: String.raw`A(\tilde\theta_\mu)\text{ の対角化と }V^{(+)}\text{ の指数表示}` },
        organizationGoalLabel: "chapter_organization_goal_diagonalization_and_exponential_form",
        goalLabels: ["eigenvector_of_A_theta_tilde", "diagonalization_check_P_D", "lambda_eq_exp_gamma_theta_tilde"],
        proposalEntryCount: 27,
      },
      {
        title: { tex: String.raw`V^{(+)}\text{ の固有値}` },
        organizationGoalLabel: "chapter_organization_goal_eigenvalues_of_V_plus",
        goalLabels: ["check_joint_eigenspace_decomposition", "eigenvalues_of_V_plus", "constant_c_value_even_sector", "max_eigenvalue_of_V_plus_simple"],
        proposalEntryCount: 15,
      },
      {
        title: { tex: String.raw`V^{(+)}\text{ の最大固有値に属する固有ベクトル}` },
        organizationGoalLabel: "chapter_organization_goal_eigenvector_of_max_eigenvalue",
        goalLabels: ["trace_of_epsilon_V_plus", "epsilon_eigenvalue_on_check_Q", "max_eigenvector_in_even_sector", "trace_of_epsilon_V_plus_via_check_eigenvalues"],
        proposalEntryCount: 17,
      },
      {
        title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の側の }V^{(-)}\text{ とその対角化}` },
        organizationGoalLabel: "chapter_organization_goal_minus_sector_diagonalization",
        goalLabels: ["constant_c_value_odd_sector", "hat_X_in_number_operators", "eigenvalues_of_V_minus", "def_hat_epsilon"],
        proposalEntryCount: 68,
      },
      {
        title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の側の選択則}` },
        organizationGoalLabel: "chapter_organization_goal_minus_sector_selection_rule",
        goalLabels: ["def_odd_sector_eigenvalues_of_V_minus", "odd_sector_eigenvalues_of_V_minus", "max_odd_sector_eigenvalue_of_V_minus", "value_of_max_odd_sector_eigenvalue_of_V_minus", "Lambda_zero_via_integer_momentum_energies"],
        proposalEntryCount: 26,
      },
      {
        title: { tex: String.raw`W\text{ の全固有値と有限の格子での } Z` },
        organizationGoalLabel: "chapter_organization_goal_full_spectrum_of_transfer_matrix",
        goalLabels: ["def_plus_sector_weight_of_check_Q", "def_minus_sector_weight_of_hat_Q", "full_spectrum_of_symmetrized_transfer_matrix", "trace_of_eigenprojector_of_W_is_multiplicity", "sum_of_multiplicities_over_distinct_eigenvalues_of_W", "trace_of_W_power_four_term_formula", "partition_function_four_term_formula"],
        proposalEntryCount: 36,
      },
    ],
  },
  {
    title: "熱力学極限",
    chapters: [
      {
        title: { tex: String.raw`N\to\infty\text{ の極限と最大固有値 }c(M)` },
        organizationGoalLabel: "chapter_organization_goal_row_limit_and_max_eigenvalue",
        goalLabels: ["W_is_real_symmetric_positive_definite", "limit_of_log_Z_in_N_row", "partition_function_sandwich"],
        proposalEntryCount: 9,
      },
      {
        title: { tex: String.raw`M\to\infty\text{ の極限と閉形式}` },
        organizationGoalLabel: "chapter_organization_goal_column_limit_and_closed_form",
        goalLabels: ["c_plus_value_c_sandwich_and_double_limit_of_log_Z"],
        proposalEntryCount: 9,
      },
    ],
  },
  {
    title: "臨界点",
    chapters: [
      {
        title: { tex: String.raw`\text{臨界点 }K_c\text{ と }\frac{d^2f}{dK^2}\text{ の対数発散}` },
        organizationGoalLabel: "chapter_organization_goal_critical_point_and_log_divergence",
        goalLabels: ["critical_point_sinh_K_c_and_second_derivative_log_divergence"],
        proposalEntryCount: 10,
      },
    ],
  },
];
