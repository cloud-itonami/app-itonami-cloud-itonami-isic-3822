import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitManifestReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossBorderFlag: {
      displayName: 'CrossBorderFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    generatorEpaId: {
      displayName: 'GeneratorEpaId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatorName: {
      displayName: 'GeneratorName';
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
    manifestStatus: {
      displayName: 'ManifestStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shipmentWeightKg: {
      displayName: 'ShipmentWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    wasteCode: {
      displayName: 'WasteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records that a hazardous-waste shipment has been received at a treatment facility, gated by chain-of-custody completeness and permit-scope validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossBorderFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatorEpaId: ActionParam.PrimitiveType<'string'>;

    readonly generatorName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly manifestStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly shipmentWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasteCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records that a hazardous-waste shipment has been received at a treatment facility, gated by chain-of-custody completeness and permit-scope validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitManifestReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitManifestReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records that a hazardous-waste shipment has been received at a treatment facility, gated by chain-of-custody completeness and permit-scope validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [crossBorderFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} generatorEpaId
 * @param {ActionParam.PrimitiveType<"string">} generatorName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} [manifestStatus]
 * @param {ActionParam.PrimitiveType<"double">} [shipmentWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasteCode
 */
export interface commitManifestReceipt extends ActionDefinition<commitManifestReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitManifestReceipt';
    description: 'Records that a hazardous-waste shipment has been received at a treatment facility, gated by chain-of-custody completeness and permit-scope validation.';
    displayName: 'Commit Manifest Receipt';
    modifiedEntities: {
      WasteShipmentManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: commitManifestReceipt.ParamsDefinition;
    rid: 'ri.action.commit-manifest-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-manifest-receipt';

    signatures: commitManifestReceipt.Signatures;
  };
  apiName: 'commitManifestReceipt';
  type: 'action';
  unsanitizedApiName: 'commit-manifest-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitManifestReceipt: commitManifestReceipt = {
  apiName: 'commitManifestReceipt',
  type: 'action',
  unsanitizedApiName: 'commit-manifest-receipt',
  osdkMetadata: $osdkMetadata,
};
