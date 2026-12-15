import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ValetServiceEngagement } from './ValetServiceEngagement.js';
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

export namespace ConsentRecord {
  export type PropertyKeys =
    | 'consentId'
    | 'consentType'
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantedTimestamp'
    | 'isGranted'
    | 'revokedTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engagements: $SingleLinkAccessor<ValetServiceEngagement>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsentId'
     */
    readonly consentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConsentType'
     */
    readonly consentType: $PropType['string'] | undefined;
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
     *   display name: 'EngagementId'
     */
    readonly engagementId: $PropType['string'] | undefined;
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
     *   display name: 'GrantedTimestamp'
     */
    readonly grantedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsGranted'
     */
    readonly isGranted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevokedTimestamp'
     */
    readonly revokedTimestamp: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConsentRecord, ConsentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsentRecord.Props = keyof ConsentRecord.Props,
  > = $Osdk.Instance<ConsentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsentRecord.Props = keyof ConsentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConsentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConsentRecord';
  primaryKeyApiName: 'consentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConsentRecord.ObjectSet;
    props: ConsentRecord.Props;
    linksType: ConsentRecord.Links;
    strictProps: ConsentRecord.StrictProps;
    requiredProps: 'consentId';
    apiName: 'ConsentRecord';
    description: 'A consent record maintained by the practice for data handling, robot operation, and service terms.';
    displayName: 'Consent Record';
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
      engagements: $ObjectMetadata.Link<ValetServiceEngagement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'consentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsentId'
       */
      consentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentType'
       */
      consentType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EngagementId'
       */
      engagementId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GrantedTimestamp'
       */
      grantedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsGranted'
       */
      isGranted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedTimestamp'
       */
      revokedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.ConsentRecord';
    status: 'ACTIVE';
    titleProperty: 'consentId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConsentRecord = {
  type: 'object',
  apiName: 'ConsentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'consentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConsentRecord',
  },
} satisfies ConsentRecord & { internalDoNotUseMetadata: { rid: string } } as ConsentRecord;
