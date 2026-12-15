import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateActionDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionClassification: {
      displayName: 'ActionClassification';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    gateOutcome: {
      displayName: 'GateOutcome';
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
    humanSignOffRequired: {
      displayName: 'HumanSignOffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    taskLogId: {
      displayName: 'TaskLogId';
      multiplicity: false;
      nullable: true;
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
   * Records a governor gate decision on a proposed action, enforcing that high and safety-critical actions require human sign-off.
   */
  export interface Params {
    readonly actionClassification: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateOutcome: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanSignOffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly taskLogId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a governor gate decision on a proposed action, enforcing that high and safety-critical actions require human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateActionDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateActionDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a governor gate decision on a proposed action, enforcing that high and safety-critical actions require human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateOutcome
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} humanSignOffRequired
 * @param {ActionParam.PrimitiveType<"string">} [taskLogId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gateActionDecision extends ActionDefinition<gateActionDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateActionDecision';
    description: 'Records a governor gate decision on a proposed action, enforcing that high and safety-critical actions require human sign-off.';
    displayName: 'Gate Action Decision';
    modifiedEntities: {
      GovernorGateDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: gateActionDecision.ParamsDefinition;
    rid: 'ri.action.gate-action-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-action-decision';

    signatures: gateActionDecision.Signatures;
  };
  apiName: 'gateActionDecision';
  type: 'action';
  unsanitizedApiName: 'gate-action-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateActionDecision: gateActionDecision = {
  apiName: 'gateActionDecision',
  type: 'action',
  unsanitizedApiName: 'gate-action-decision',
  osdkMetadata: $osdkMetadata,
};
