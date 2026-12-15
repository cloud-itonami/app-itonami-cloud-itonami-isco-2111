import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResearchProposal } from './ResearchProposal.js';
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

export namespace ManuscriptDraft {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'manuscriptId'
    | 'manuscriptTitle'
    | 'reviewStatus'
    | 'targetJournal'
    | 'updatedAt'
    | 'validationDigest'
    | 'wordCount';

  export interface Links {
    readonly sourceProposals: ResearchProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManuscriptId'
     */
    readonly manuscriptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ManuscriptTitle'
     */
    readonly manuscriptTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewStatus'
     */
    readonly reviewStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetJournal'
     */
    readonly targetJournal: $PropType['string'] | undefined;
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
     *   display name: 'WordCount'
     */
    readonly wordCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManuscriptDraft, ManuscriptDraft.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManuscriptDraft.Props = keyof ManuscriptDraft.Props,
  > = $Osdk.Instance<ManuscriptDraft, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManuscriptDraft.Props = keyof ManuscriptDraft.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManuscriptDraft extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManuscriptDraft';
  primaryKeyApiName: 'manuscriptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManuscriptDraft.ObjectSet;
    props: ManuscriptDraft.Props;
    linksType: ManuscriptDraft.Links;
    strictProps: ManuscriptDraft.StrictProps;
    requiredProps: 'manuscriptId';
    apiName: 'ManuscriptDraft';
    description: 'A draft scientific manuscript prepared by the autonomous advisor for peer review.';
    displayName: 'Manuscript Draft';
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
      sourceProposals: $ObjectMetadata.Link<ResearchProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manuscriptId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManuscriptId'
       */
      manuscriptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManuscriptTitle'
       */
      manuscriptTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewStatus'
       */
      reviewStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetJournal'
       */
      targetJournal: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WordCount'
       */
      wordCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ManuscriptDraft';
    status: 'ACTIVE';
    titleProperty: 'manuscriptId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManuscriptDraft = {
  type: 'object',
  apiName: 'ManuscriptDraft',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manuscriptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManuscriptDraft',
  },
} satisfies ManuscriptDraft & { internalDoNotUseMetadata: { rid: string } } as ManuscriptDraft;
