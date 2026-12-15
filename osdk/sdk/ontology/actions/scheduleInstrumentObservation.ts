import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleInstrumentObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationRequired: {
      displayName: 'CalibrationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    instrumentName: {
      displayName: 'InstrumentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationWindowEnd: {
      displayName: 'ObservationWindowEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    observationWindowStart: {
      displayName: 'ObservationWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    priorityTier: {
      displayName: 'PriorityTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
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
   * Books a new observation or calibration window on a telescope or laboratory instrument.
   */
  export interface Params {
    readonly calibrationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentName: ActionParam.PrimitiveType<'string'>;

    readonly observationWindowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly observationWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly priorityTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Books a new observation or calibration window on a telescope or laboratory instrument.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleInstrumentObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleInstrumentObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Books a new observation or calibration window on a telescope or laboratory instrument.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [calibrationRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentName
 * @param {ActionParam.PrimitiveType<"timestamp">} observationWindowEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} observationWindowStart
 * @param {ActionParam.PrimitiveType<"string">} [priorityTier]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleInstrumentObservation extends ActionDefinition<scheduleInstrumentObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleInstrumentObservation';
    description: 'Books a new observation or calibration window on a telescope or laboratory instrument.';
    displayName: 'Schedule Instrument Observation';
    modifiedEntities: {
      InstrumentSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleInstrumentObservation.ParamsDefinition;
    rid: 'ri.action.schedule-instrument-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-instrument-observation';

    signatures: scheduleInstrumentObservation.Signatures;
  };
  apiName: 'scheduleInstrumentObservation';
  type: 'action';
  unsanitizedApiName: 'schedule-instrument-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleInstrumentObservation: scheduleInstrumentObservation = {
  apiName: 'scheduleInstrumentObservation',
  type: 'action',
  unsanitizedApiName: 'schedule-instrument-observation',
  osdkMetadata: $osdkMetadata,
};
