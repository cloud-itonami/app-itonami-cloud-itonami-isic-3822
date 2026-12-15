import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewFacilityPermit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentUtilizationPct: {
      displayName: 'CurrentUtilizationPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    custodyRecordId: {
      displayName: 'CustodyRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dailyCapacityTons: {
      displayName: 'DailyCapacityTons';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    facilityName: {
      displayName: 'FacilityName';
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
    isPermitActive: {
      displayName: 'IsPermitActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    permitExpiryDate: {
      displayName: 'PermitExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    permitNumber: {
      displayName: 'PermitNumber';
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
   * Initiates the permit-renewal process for a treatment facility, checking inspection history and compliance status before submission.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentUtilizationPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly custodyRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly dailyCapacityTons?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPermitActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitExpiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly permitNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the permit-renewal process for a treatment facility, checking inspection history and compliance status before submission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewFacilityPermit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewFacilityPermit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the permit-renewal process for a treatment facility, checking inspection history and compliance status before submission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [currentUtilizationPct]
 * @param {ActionParam.PrimitiveType<"string">} [custodyRecordId]
 * @param {ActionParam.PrimitiveType<"double">} [dailyCapacityTons]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityId
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPermitActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} permitExpiryDate
 * @param {ActionParam.PrimitiveType<"string">} permitNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewFacilityPermit extends ActionDefinition<renewFacilityPermit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewFacilityPermit';
    description: 'Initiates the permit-renewal process for a treatment facility, checking inspection history and compliance status before submission.';
    displayName: 'Renew Facility Permit';
    modifiedEntities: {
      TreatmentFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: renewFacilityPermit.ParamsDefinition;
    rid: 'ri.action.renew-facility-permit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-facility-permit';

    signatures: renewFacilityPermit.Signatures;
  };
  apiName: 'renewFacilityPermit';
  type: 'action';
  unsanitizedApiName: 'renew-facility-permit';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewFacilityPermit: renewFacilityPermit = {
  apiName: 'renewFacilityPermit',
  type: 'action',
  unsanitizedApiName: 'renew-facility-permit',
  osdkMetadata: $osdkMetadata,
};
