import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentType: {
      displayName: 'ConsentType';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    grantedTimestamp: {
      displayName: 'GrantedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isGranted: {
      displayName: 'IsGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revokedTimestamp: {
      displayName: 'RevokedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Revokes an active consent record, halting associated robot operations or data processing for the affected engagement.
   */
  export interface Params {
    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revokedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active consent record, halting associated robot operations or data processing for the affected engagement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active consent record, halting associated robot operations or data processing for the affected engagement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"string">} consentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [engagementId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isGranted]
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeConsent extends ActionDefinition<revokeConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeConsent';
    description: 'Revokes an active consent record, halting associated robot operations or data processing for the affected engagement.';
    displayName: 'Revoke Consent';
    modifiedEntities: {
      ConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeConsent.ParamsDefinition;
    rid: 'ri.action.revoke-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-consent';

    signatures: revokeConsent.Signatures;
  };
  apiName: 'revokeConsent';
  type: 'action';
  unsanitizedApiName: 'revoke-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeConsent: revokeConsent = {
  apiName: 'revokeConsent',
  type: 'action',
  unsanitizedApiName: 'revoke-consent',
  osdkMetadata: $osdkMetadata,
};
