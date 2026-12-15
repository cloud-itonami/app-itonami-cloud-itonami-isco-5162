import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MobilitySupportRobot } from './MobilitySupportRobot.js';
import type { GovernorGateDecision } from './GovernorGateDecision.js';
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

export namespace ErrandTaskLog {
  export type PropertyKeys =
    | 'completionTimestamp'
    | 'createdAt'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'robotId'
    | 'taskDescription'
    | 'taskLogId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorDecisions: GovernorGateDecision.ObjectSet;
    readonly robot: $SingleLinkAccessor<MobilitySupportRobot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletionTimestamp'
     */
    readonly completionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskLogId'
     */
    readonly taskLogId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ErrandTaskLog, ErrandTaskLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ErrandTaskLog.Props = keyof ErrandTaskLog.Props,
  > = $Osdk.Instance<ErrandTaskLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ErrandTaskLog.Props = keyof ErrandTaskLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ErrandTaskLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ErrandTaskLog';
  primaryKeyApiName: 'taskLogId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ErrandTaskLog.ObjectSet;
    props: ErrandTaskLog.Props;
    linksType: ErrandTaskLog.Links;
    strictProps: ErrandTaskLog.StrictProps;
    requiredProps: 'taskLogId';
    apiName: 'ErrandTaskLog';
    description: 'A log entry recording a specific errand or supply-setup task performed by the mobility-support robot.';
    displayName: 'Errand Task Log';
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
      governorDecisions: $ObjectMetadata.Link<GovernorGateDecision, true>;
      robot: $ObjectMetadata.Link<MobilitySupportRobot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taskLogId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletionTimestamp'
       */
      completionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskLogId'
       */
      taskLogId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ErrandTaskLog';
    status: 'ACTIVE';
    titleProperty: 'taskLogId';
    type: 'object';
    visibility: undefined;
  };
}

export const ErrandTaskLog = {
  type: 'object',
  apiName: 'ErrandTaskLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taskLogId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ErrandTaskLog',
  },
} satisfies ErrandTaskLog & { internalDoNotUseMetadata: { rid: string } } as ErrandTaskLog;
