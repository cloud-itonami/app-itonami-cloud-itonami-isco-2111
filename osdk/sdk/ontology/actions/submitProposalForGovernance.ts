import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProposalForGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directiveId: {
      displayName: 'DirectiveId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manuscriptId: {
      displayName: 'ManuscriptId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Routes a newly generated research proposal to the Research Governor for integrity review and approval gating.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manuscriptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Routes a newly generated research proposal to the Research Governor for integrity review and approval gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProposalForGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProposalForGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Routes a newly generated research proposal to the Research Governor for integrity review and approval gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [directiveId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [manuscriptId]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProposalForGovernance extends ActionDefinition<submitProposalForGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProposalForGovernance';
    description: 'Routes a newly generated research proposal to the Research Governor for integrity review and approval gating.';
    displayName: 'Submit Proposal for Governance';
    modifiedEntities: {
      ResearchProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProposalForGovernance.ParamsDefinition;
    rid: 'ri.action.submit-proposal-for-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-proposal-for-governance';

    signatures: submitProposalForGovernance.Signatures;
  };
  apiName: 'submitProposalForGovernance';
  type: 'action';
  unsanitizedApiName: 'submit-proposal-for-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProposalForGovernance: submitProposalForGovernance = {
  apiName: 'submitProposalForGovernance',
  type: 'action',
  unsanitizedApiName: 'submit-proposal-for-governance',
  osdkMetadata: $osdkMetadata,
};
