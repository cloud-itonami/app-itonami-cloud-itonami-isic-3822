import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagCustodyDispute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyRecordId: {
      displayName: 'CustodyRecordId';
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
    receivingPartyId: {
      displayName: 'ReceivingPartyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivingPartyRole: {
      displayName: 'ReceivingPartyRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureHash: {
      displayName: 'SignatureHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transferTimestamp: {
      displayName: 'TransferTimestamp';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks a custody-transfer record as disputed, triggering an investigation workflow and freezing further manifest progression.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyRecordId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly receivingPartyId: ActionParam.PrimitiveType<'string'>;

    readonly receivingPartyRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly transferTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a custody-transfer record as disputed, triggering an investigation workflow and freezing further manifest progression.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagCustodyDispute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagCustodyDispute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a custody-transfer record as disputed, triggering an investigation workflow and freezing further manifest progression.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} custodyRecordId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} receivingPartyId
 * @param {ActionParam.PrimitiveType<"string">} [receivingPartyRole]
 * @param {ActionParam.PrimitiveType<"string">} [signatureHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} transferTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface flagCustodyDispute extends ActionDefinition<flagCustodyDispute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagCustodyDispute';
    description: 'Marks a custody-transfer record as disputed, triggering an investigation workflow and freezing further manifest progression.';
    displayName: 'Flag Custody Dispute';
    modifiedEntities: {
      ChainOfCustodyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagCustodyDispute.ParamsDefinition;
    rid: 'ri.action.flag-custody-dispute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-custody-dispute';

    signatures: flagCustodyDispute.Signatures;
  };
  apiName: 'flagCustodyDispute';
  type: 'action';
  unsanitizedApiName: 'flag-custody-dispute';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagCustodyDispute: flagCustodyDispute = {
  apiName: 'flagCustodyDispute',
  type: 'action',
  unsanitizedApiName: 'flag-custody-dispute',
  osdkMetadata: $osdkMetadata,
};
