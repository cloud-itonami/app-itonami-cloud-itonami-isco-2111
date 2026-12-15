import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResearchProposal } from './ResearchProposal.js';
import type { AnomalyFlag } from './AnomalyFlag.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ResearchDataset {
  export type PropertyKeys =
    | 'anomalyId'
    | 'createdAt'
    | 'datasetId'
    | 'datasetName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastVerifiedAt'
    | 'proposalId'
    | 'recordCount'
    | 'sourceObservatory'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly anomalyFlags: $SingleLinkAccessor<AnomalyFlag>;
    readonly referencingProposals: $SingleLinkAccessor<ResearchProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnomalyId'
     */
    readonly anomalyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatasetId'
     */
    readonly datasetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DatasetName'
     */
    readonly datasetName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordCount'
     */
    readonly recordCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceObservatory'
     */
    readonly sourceObservatory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ResearchDataset, ResearchDataset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResearchDataset.Props = keyof ResearchDataset.Props,
  > = $Osdk.Instance<ResearchDataset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResearchDataset.Props = keyof ResearchDataset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResearchDataset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResearchDataset';
  primaryKeyApiName: 'datasetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResearchDataset.ObjectSet;
    props: ResearchDataset.Props;
    linksType: ResearchDataset.Links;
    strictProps: ResearchDataset.StrictProps;
    requiredProps: 'datasetId';
    apiName: 'ResearchDataset';
    description: 'A scientific dataset under governance, tracked through verification and provenance states.';
    displayName: 'Research Dataset';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      anomalyFlags: $ObjectMetadata.Link<AnomalyFlag, false>;
      referencingProposals: $ObjectMetadata.Link<ResearchProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'datasetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnomalyId'
       */
      anomalyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatasetId'
       */
      datasetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatasetName'
       */
      datasetName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordCount'
       */
      recordCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceObservatory'
       */
      sourceObservatory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ResearchDataset';
    status: 'ACTIVE';
    titleProperty: 'datasetId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResearchDataset = {
  type: 'object',
  apiName: 'ResearchDataset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'datasetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResearchDataset',
  },
} satisfies ResearchDataset & { internalDoNotUseMetadata: { rid: string } } as ResearchDataset;
