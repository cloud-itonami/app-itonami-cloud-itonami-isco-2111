import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDatasetAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyId: {
      displayName: 'AnomalyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anomalyType: {
      displayName: 'AnomalyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
   * Creates an anomaly flag on a research dataset when statistical or spectral irregularities are detected during analysis.
   */
  export interface Params {
    readonly anomalyId: ActionParam.PrimitiveType<'string'>;

    readonly anomalyType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an anomaly flag on a research dataset when statistical or spectral irregularities are detected during analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDatasetAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDatasetAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an anomaly flag on a research dataset when statistical or spectral irregularities are detected during analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anomalyId
 * @param {ActionParam.PrimitiveType<"string">} anomalyType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDatasetAnomaly extends ActionDefinition<flagDatasetAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDatasetAnomaly';
    description: 'Creates an anomaly flag on a research dataset when statistical or spectral irregularities are detected during analysis.';
    displayName: 'Flag Dataset Anomaly';
    modifiedEntities: {
      AnomalyFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDatasetAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-dataset-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-dataset-anomaly';

    signatures: flagDatasetAnomaly.Signatures;
  };
  apiName: 'flagDatasetAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-dataset-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDatasetAnomaly: flagDatasetAnomaly = {
  apiName: 'flagDatasetAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-dataset-anomaly',
  osdkMetadata: $osdkMetadata,
};
