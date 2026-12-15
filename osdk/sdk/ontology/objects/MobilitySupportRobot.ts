import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ValetServiceEngagement } from './ValetServiceEngagement.js';
import type { ErrandTaskLog } from './ErrandTaskLog.js';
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

export namespace MobilitySupportRobot {
  export type PropertyKeys =
    | 'batteryLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastCalibrationTimestamp'
    | 'modelDesignation'
    | 'robotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engagements: $SingleLinkAccessor<ValetServiceEngagement>;
    readonly taskLogs: ErrandTaskLog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatteryLevel'
     */
    readonly batteryLevel: $PropType['double'] | undefined;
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
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibrationTimestamp'
     */
    readonly lastCalibrationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelDesignation'
     */
    readonly modelDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<MobilitySupportRobot, MobilitySupportRobot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MobilitySupportRobot.Props = keyof MobilitySupportRobot.Props,
  > = $Osdk.Instance<MobilitySupportRobot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MobilitySupportRobot.Props = keyof MobilitySupportRobot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MobilitySupportRobot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MobilitySupportRobot';
  primaryKeyApiName: 'robotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MobilitySupportRobot.ObjectSet;
    props: MobilitySupportRobot.Props;
    linksType: MobilitySupportRobot.Links;
    strictProps: MobilitySupportRobot.StrictProps;
    requiredProps: 'robotId';
    apiName: 'MobilitySupportRobot';
    description: 'A physical robot unit that performs supply setup and light-errand carrying tasks alongside a supervising companion.';
    displayName: 'Mobility Support Robot';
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
      taskLogs: $ObjectMetadata.Link<ErrandTaskLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'robotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatteryLevel'
       */
      batteryLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibrationTimestamp'
       */
      lastCalibrationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelDesignation'
       */
      modelDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.MobilitySupportRobot';
    status: 'ACTIVE';
    titleProperty: 'robotId';
    type: 'object';
    visibility: undefined;
  };
}

export const MobilitySupportRobot = {
  type: 'object',
  apiName: 'MobilitySupportRobot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'robotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MobilitySupportRobot',
  },
} satisfies MobilitySupportRobot & { internalDoNotUseMetadata: { rid: string } } as MobilitySupportRobot;
