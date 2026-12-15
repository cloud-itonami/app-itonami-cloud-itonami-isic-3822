import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitBaselNotification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    baselNotificationNumber: {
      displayName: 'BaselNotificationNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentStatus: {
      displayName: 'ConsentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentTimestamp: {
      displayName: 'ConsentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCountryCode: {
      displayName: 'DestinationCountryCode';
      multiplicity: false;
      nullable: false;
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
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    movementId: {
      displayName: 'MovementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originCountryCode: {
      displayName: 'OriginCountryCode';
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
   * Initiates a Basel Convention notification for a cross-border hazardous-waste shipment and routes it to the relevant national authority.
   */
  export interface Params {
    readonly baselNotificationNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly movementId: ActionParam.PrimitiveType<'string'>;

    readonly originCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a Basel Convention notification for a cross-border hazardous-waste shipment and routes it to the relevant national authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitBaselNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitBaselNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a Basel Convention notification for a cross-border hazardous-waste shipment and routes it to the relevant national authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [baselNotificationNumber]
 * @param {ActionParam.PrimitiveType<"string">} [consentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [consentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCountryCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} movementId
 * @param {ActionParam.PrimitiveType<"string">} originCountryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitBaselNotification extends ActionDefinition<submitBaselNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitBaselNotification';
    description: 'Initiates a Basel Convention notification for a cross-border hazardous-waste shipment and routes it to the relevant national authority.';
    displayName: 'Submit Basel Notification';
    modifiedEntities: {
      TransboundaryMovement: {
        created: true;
        modified: false;
      };
    };
    parameters: submitBaselNotification.ParamsDefinition;
    rid: 'ri.action.submit-basel-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-basel-notification';

    signatures: submitBaselNotification.Signatures;
  };
  apiName: 'submitBaselNotification';
  type: 'action';
  unsanitizedApiName: 'submit-basel-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitBaselNotification: submitBaselNotification = {
  apiName: 'submitBaselNotification',
  type: 'action',
  unsanitizedApiName: 'submit-basel-notification',
  osdkMetadata: $osdkMetadata,
};
