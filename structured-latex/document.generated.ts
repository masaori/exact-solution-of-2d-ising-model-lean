// Generated file — do not edit by hand.
// Generated from: the file lists of content/ and notes/
// Regenerate: node <system>/codegen/structured-text-index/cli.ts --project <this directory>
//
// Concatenates the whole document into one tuple type and asserts **uniqueness across files** at compile time.
// Duplicates within one file are rejected by the type arguments of defineBlocks / defineNotes, but duplicates
// across files can be detected only by this module, which sees both at once. Nothing imports it at runtime
// (it exists only to be included in type checking).

import type {
  Assert,
  AssertNoDuplicate,
  Block,
  BlockIdsOf,
  FindDuplicate,
  LabelsOf,
  Note,
  NoteIdsOf,
} from '../structured-latex-system/domain-model/index.ts'
import type { AnyLocaleLabel, Label, TranslationOnlyLabel } from './labels.generated.ts'
import blocks_000_calculation_formulae_00_09 from './content/000_calculation_formulae_00_09.ts'
import blocks_000_calculation_formulae_10_19 from './content/000_calculation_formulae_10_19.ts'
import blocks_000_calculation_formulae_20_29 from './content/000_calculation_formulae_20_29.ts'
import blocks_000_calculation_formulae_30_44 from './content/000_calculation_formulae_30_44.ts'
import blocks_000_calculation_formulae_45_46 from './content/000_calculation_formulae_45_46.ts'
import blocks_002_linear_space_general from './content/002_linear_space_general.ts'
import blocks_003_exp_linear_map from './content/003_exp_linear_map.ts'
import blocks_004_transfer_matrix from './content/004_transfer_matrix.ts'
import blocks_005_exp_conjugation_proof from './content/005_exp_conjugation_proof.ts'
import blocks_006_Z_Y_anticommutation from './content/006_Z_Y_anticommutation.ts'
import blocks_008_TV1_hatZ_hatY_part1 from './content/008_TV1_hatZ_hatY_part1.ts'
import blocks_009_eigenvalues_of_V from './content/009_eigenvalues_of_V.ts'
import blocks_011_max_eigenvalue from './content/011_max_eigenvalue.ts'
import blocks_012_free_energy from './content/012_free_energy.ts'
import blocks_020_critical_point from './content/020_critical_point.ts'
import blocks_chapter_organization from './content/chapter_organization.ts'
import blocks_critical_point_and_log_divergence from './content/critical_point_and_log_divergence.ts'
import blocks_eigenvalue_problem_diagonalization_and_exponential_form from './content/eigenvalue_problem_diagonalization_and_exponential_form.ts'
import blocks_eigenvalue_problem_eigenvalues_of_V_plus from './content/eigenvalue_problem_eigenvalues_of_V_plus.ts'
import blocks_eigenvalue_problem_eigenvector_of_max_eigenvalue from './content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts'
import blocks_eigenvalue_problem_full_spectrum_of_transfer_matrix from './content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts'
import blocks_eigenvalue_problem_minus_sector_diagonalization from './content/eigenvalue_problem_minus_sector_diagonalization.ts'
import blocks_eigenvalue_problem_minus_sector_selection_rule from './content/eigenvalue_problem_minus_sector_selection_rule.ts'
import blocks_eigenvalue_problem_reduction_to_A_theta from './content/eigenvalue_problem_reduction_to_A_theta.ts'
import blocks_partition_function_projection_and_jordan_wigner from './content/partition_function_projection_and_jordan_wigner.ts'
import blocks_partition_function_transfer_matrix_representation from './content/partition_function_transfer_matrix_representation.ts'
import blocks_thermodynamic_limit_column_limit_and_closed_form from './content/thermodynamic_limit_column_limit_and_closed_form.ts'
import blocks_thermodynamic_limit_row_limit_and_max_eigenvalue from './content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts'
import notes_000_calculation_formulae from './notes/000_calculation_formulae.ts'
import notes_001_partition_function_2d_ising from './notes/001_partition_function_2d_ising.ts'
import notes_002_linear_space_general from './notes/002_linear_space_general.ts'
import notes_003_exp_abstract_normed_space from './notes/003_exp_abstract_normed_space.ts'
import notes_005_exp_conjugation_lie_route from './notes/005_exp_conjugation_lie_route.ts'
import notes_008_TV1_hatZ_hatY from './notes/008_TV1_hatZ_hatY.ts'
import notes_008_group_theory_general from './notes/008_group_theory_general.ts'
import notes_009_clifford_algebra from './notes/009_clifford_algebra.ts'
import notes_blocks_unreached_from_final_theorems from './notes/blocks_unreached_from_final_theorems.ts'
import notes_claim_items_unused_by_final_theorems from './notes/claim_items_unused_by_final_theorems.ts'
import notes_claims_unused_by_chapter_goals_not_adopted from './notes/claims_unused_by_chapter_goals_not_adopted.ts'
import notes_critical_point_physical_specific_heat_not_adopted from './notes/critical_point_physical_specific_heat_not_adopted.ts'
import notes_eigenvalue_problem_full_spectrum_of_transfer_matrix_remarks from './notes/eigenvalue_problem_full_spectrum_of_transfer_matrix_remarks.ts'
import notes_eigenvalue_problem_minus_sector_diagonalization_remarks from './notes/eigenvalue_problem_minus_sector_diagonalization_remarks.ts'
import notes_eigenvalue_problem_minus_sector_selection_rule_remarks from './notes/eigenvalue_problem_minus_sector_selection_rule_remarks.ts'
import notes_exp_matrix_unit_norm_unused from './notes/exp_matrix_unit_norm_unused.ts'
import notes_integer_momentum_route_not_adopted from './notes/integer_momentum_route_not_adopted.ts'
import notes_minus_sector_not_adopted from './notes/minus_sector_not_adopted.ts'
import notes_non_ground_citation_sentences from './notes/non_ground_citation_sentences.ts'
import notes_symmetrized_transfer_matrix_on_sector_exponential_form_not_adopted from './notes/symmetrized_transfer_matrix_on_sector_exponential_form_not_adopted.ts'
import notes_thermodynamic_limit_column_limit_and_closed_form_remarks from './notes/thermodynamic_limit_column_limit_and_closed_form_remarks.ts'
import notes_trigonometry_and_polar_form_replaced_by_imported_properties from './notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts'


/** All blocks, concatenated in document order (ascending key × array order). */
export type AllBlocks = [
  ...typeof blocks_000_calculation_formulae_00_09,
  ...typeof blocks_000_calculation_formulae_10_19,
  ...typeof blocks_000_calculation_formulae_20_29,
  ...typeof blocks_000_calculation_formulae_30_44,
  ...typeof blocks_000_calculation_formulae_45_46,
  ...typeof blocks_002_linear_space_general,
  ...typeof blocks_003_exp_linear_map,
  ...typeof blocks_004_transfer_matrix,
  ...typeof blocks_005_exp_conjugation_proof,
  ...typeof blocks_006_Z_Y_anticommutation,
  ...typeof blocks_008_TV1_hatZ_hatY_part1,
  ...typeof blocks_009_eigenvalues_of_V,
  ...typeof blocks_011_max_eigenvalue,
  ...typeof blocks_012_free_energy,
  ...typeof blocks_020_critical_point,
  ...typeof blocks_chapter_organization,
  ...typeof blocks_critical_point_and_log_divergence,
  ...typeof blocks_eigenvalue_problem_diagonalization_and_exponential_form,
  ...typeof blocks_eigenvalue_problem_eigenvalues_of_V_plus,
  ...typeof blocks_eigenvalue_problem_eigenvector_of_max_eigenvalue,
  ...typeof blocks_eigenvalue_problem_full_spectrum_of_transfer_matrix,
  ...typeof blocks_eigenvalue_problem_minus_sector_diagonalization,
  ...typeof blocks_eigenvalue_problem_minus_sector_selection_rule,
  ...typeof blocks_eigenvalue_problem_reduction_to_A_theta,
  ...typeof blocks_partition_function_projection_and_jordan_wigner,
  ...typeof blocks_partition_function_transfer_matrix_representation,
  ...typeof blocks_thermodynamic_limit_column_limit_and_closed_form,
  ...typeof blocks_thermodynamic_limit_row_limit_and_max_eigenvalue,
]

/** All notes. */
export type AllNotes = [
  ...typeof notes_000_calculation_formulae,
  ...typeof notes_001_partition_function_2d_ising,
  ...typeof notes_002_linear_space_general,
  ...typeof notes_003_exp_abstract_normed_space,
  ...typeof notes_005_exp_conjugation_lie_route,
  ...typeof notes_008_TV1_hatZ_hatY,
  ...typeof notes_008_group_theory_general,
  ...typeof notes_009_clifford_algebra,
  ...typeof notes_blocks_unreached_from_final_theorems,
  ...typeof notes_claim_items_unused_by_final_theorems,
  ...typeof notes_claims_unused_by_chapter_goals_not_adopted,
  ...typeof notes_critical_point_physical_specific_heat_not_adopted,
  ...typeof notes_eigenvalue_problem_full_spectrum_of_transfer_matrix_remarks,
  ...typeof notes_eigenvalue_problem_minus_sector_diagonalization_remarks,
  ...typeof notes_eigenvalue_problem_minus_sector_selection_rule_remarks,
  ...typeof notes_exp_matrix_unit_norm_unused,
  ...typeof notes_integer_momentum_route_not_adopted,
  ...typeof notes_minus_sector_not_adopted,
  ...typeof notes_non_ground_citation_sentences,
  ...typeof notes_symmetrized_transfer_matrix_on_sector_exponential_form_not_adopted,
  ...typeof notes_thermodynamic_limit_column_limit_and_closed_form_remarks,
  ...typeof notes_trigonometry_and_polar_form_replaced_by_imported_properties,
]

type AllBlockIds = BlockIdsOf<AllBlocks>
type AllNoteIds = NoteIdsOf<AllNotes>
type AllLabels = LabelsOf<AllBlocks>

/**
 * Checks that the types are not broken (if this fails, the generated files and the schema are inconsistent).
 * Wrapped in the constraint Assert<T extends true>. An unconstrained "A extends B ? true : never"
 * would not error even when the condition is false; it would "just define an alias for never".
 */
export type _BlocksAreBlocks = Assert<AllBlocks extends readonly Block<Label>[] ? true : never>
export type _NotesAreNotes = Assert<AllNotes extends readonly Note<Label>[] ? true : never>

/** content is not empty (I3; if empty, validation would "pass with 0 items", which is meaningless). */
export type _ContentIsNotEmpty = Assert<AllBlocks extends readonly [] ? never : true>

/** Block ids, note ids, and labels are unique across the whole document (I1). A duplicate shows its value in the type error. */
export type _UniqueBlockIds = AssertNoDuplicate<FindDuplicate<AllBlockIds>>
export type _UniqueNoteIds = AssertNoDuplicate<FindDuplicate<AllNoteIds>>
export type _UniqueLabels = AssertNoDuplicate<FindDuplicate<AllLabels>>

/** Note ids do not collide with block ids either (otherwise anchors would not be uniquely determined). */
export type _NoIdCollision = AssertNoDuplicate<FindDuplicate<[...AllBlockIds, ...AllNoteIds]>>

/** labels.generated.ts matches what content actually contains (both directions). */
export type _NoStaleGeneratedLabel = AssertNoDuplicate<Exclude<Label, AllLabels[number]>>
export type _NoMissingGeneratedLabel = AssertNoDuplicate<Exclude<AllLabels[number], Label>>

/** The label type for translation locales always includes the source-text labels. */
export type _AnyLocaleLabelIncludesLabel = Assert<Label extends AnyLocaleLabel ? true : never>

/** Translation-only labels do not intersect the source-text labels (if they did, it would be undetermined which version a label belongs to). */
export type _TranslationOnlyLabelIsDisjoint = AssertNoDuplicate<Extract<TranslationOnlyLabel, Label>>
