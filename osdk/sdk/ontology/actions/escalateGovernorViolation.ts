import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateGovernorViolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkResultId: {
      displayName: 'CheckResultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkType: {
      displayName: 'CheckType';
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
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
    violatedRules: {
      displayName: 'ViolatedRules';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Escalates a failed governor check to human review, pausing automated manifest processing until a qualified operator resolves the violation.
   */
  export interface Params {
    readonly checkResultId: ActionParam.PrimitiveType<'string'>;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violatedRules?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a failed governor check to human review, pausing automated manifest processing until a qualified operator resolves the violation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateGovernorViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateGovernorViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a failed governor check to human review, pausing automated manifest processing until a qualified operator resolves the violation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkResultId
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [violatedRules]
 */
export interface escalateGovernorViolation extends ActionDefinition<escalateGovernorViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateGovernorViolation';
    description: 'Escalates a failed governor check to human review, pausing automated manifest processing until a qualified operator resolves the violation.';
    displayName: 'Escalate Governor Violation';
    modifiedEntities: {
      GovernorCheckResult: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateGovernorViolation.ParamsDefinition;
    rid: 'ri.action.escalate-governor-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-governor-violation';

    signatures: escalateGovernorViolation.Signatures;
  };
  apiName: 'escalateGovernorViolation';
  type: 'action';
  unsanitizedApiName: 'escalate-governor-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateGovernorViolation: escalateGovernorViolation = {
  apiName: 'escalateGovernorViolation',
  type: 'action',
  unsanitizedApiName: 'escalate-governor-violation',
  osdkMetadata: $osdkMetadata,
};
