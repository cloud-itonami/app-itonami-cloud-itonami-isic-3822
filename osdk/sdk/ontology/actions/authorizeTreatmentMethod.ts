import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeTreatmentMethod {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableWasteCodes: {
      displayName: 'ApplicableWasteCodes';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    methodCode: {
      displayName: 'MethodCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    methodDescription: {
      displayName: 'MethodDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    methodId: {
      displayName: 'MethodId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    residualHazardLevel: {
      displayName: 'ResidualHazardLevel';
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
   * Adds or renews authorization for a specific treatment method under a facility's operating permit, validating waste-code compatibility.
   */
  export interface Params {
    readonly applicableWasteCodes: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly methodCode: ActionParam.PrimitiveType<'string'>;

    readonly methodDescription: ActionParam.PrimitiveType<'string'>;

    readonly methodId: ActionParam.PrimitiveType<'string'>;

    readonly residualHazardLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds or renews authorization for a specific treatment method under a facility's operating permit, validating waste-code compatibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeTreatmentMethod.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeTreatmentMethod.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds or renews authorization for a specific treatment method under a facility's operating permit, validating waste-code compatibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableWasteCodes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} methodCode
 * @param {ActionParam.PrimitiveType<"string">} methodDescription
 * @param {ActionParam.PrimitiveType<"string">} methodId
 * @param {ActionParam.PrimitiveType<"string">} [residualHazardLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeTreatmentMethod extends ActionDefinition<authorizeTreatmentMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeTreatmentMethod';
    description: "Adds or renews authorization for a specific treatment method under a facility's operating permit, validating waste-code compatibility.";
    displayName: 'Authorize Treatment Method';
    modifiedEntities: {
      TreatmentMethod: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeTreatmentMethod.ParamsDefinition;
    rid: 'ri.action.authorize-treatment-method';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-treatment-method';

    signatures: authorizeTreatmentMethod.Signatures;
  };
  apiName: 'authorizeTreatmentMethod';
  type: 'action';
  unsanitizedApiName: 'authorize-treatment-method';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeTreatmentMethod: authorizeTreatmentMethod = {
  apiName: 'authorizeTreatmentMethod',
  type: 'action',
  unsanitizedApiName: 'authorize-treatment-method',
  osdkMetadata: $osdkMetadata,
};
