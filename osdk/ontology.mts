import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3822 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWasteShipmentManifest = defineObject({
  apiName: "WasteShipmentManifest",
  displayName: "Hazardous Waste Shipment Manifest",
  pluralDisplayName: "Hazardous Waste Shipment Manifests",
  description: "A regulatory manifest tracking a hazardous-waste shipment from generator through transporter to treatment facility, carrying chain-of-custody state and waste-code classification.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    wasteCode: str(),
    generatorName: str(),
    generatorEpaId: str(),
    shipmentWeightKg: dbl(),
    manifestStatus: str(),
    crossBorderFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentFacility = defineObject({
  apiName: "TreatmentFacility",
  displayName: "Treatment Facility",
  pluralDisplayName: "Treatment Facilitys",
  description: "A physical hazardous-waste treatment or disposal facility holding an operating permit, with defined treatment-method scope and capacity limits.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    permitNumber: str(),
    permitExpiryDate: ts(),
    dailyCapacityTons: dbl(),
    currentUtilizationPct: dbl(),
    isPermitActive: bool(),
    custodyRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentMethod = defineObject({
  apiName: "TreatmentMethod",
  displayName: "Treatment Method",
  pluralDisplayName: "Treatment Methods",
  description: "A specific hazardous-waste treatment technique (incineration, chemical treatment, stabilization, etc.) authorized under a facility permit, with associated regulatory requirements.",
  primaryKeyPropertyApiName: "methodId",
  titlePropertyApiName: "methodId",
  implementsInterfaces: interfaceMapping,
  properties: {
    methodId: str(),
    methodCode: str(),
    methodDescription: str(),
    applicableWasteCodes: str(),
    residualHazardLevel: str(),
    isAuthorized: bool(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainOfCustodyRecord = defineObject({
  apiName: "ChainOfCustodyRecord",
  displayName: "Chain-of-Custody Record",
  pluralDisplayName: "Chain-of-Custody Records",
  description: "An individual custody-transfer event linking a manifest to a specific facility or transporter, recording the handoff timestamp, responsible party, and verification status.",
  primaryKeyPropertyApiName: "custodyRecordId",
  titlePropertyApiName: "custodyRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    custodyRecordId: str(),
    manifestId: str(),
    transferTimestamp: ts(),
    receivingPartyId: str(),
    receivingPartyRole: str(),
    verificationStatus: str(),
    signatureHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransboundaryMovement = defineObject({
  apiName: "TransboundaryMovement",
  displayName: "Transboundary Waste Movement",
  pluralDisplayName: "Transboundary Waste Movements",
  description: "A cross-border hazardous-waste shipment requiring notification and consent under the Basel Convention and EU Waste Shipment Regulation.",
  primaryKeyPropertyApiName: "movementId",
  titlePropertyApiName: "movementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    movementId: str(),
    manifestId: str(),
    originCountryCode: str(),
    destinationCountryCode: str(),
    baselNotificationNumber: str(),
    consentStatus: str(),
    consentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "The outcome of an automated policy-governor evaluation against a manifest or custody event, recording pass/fail status and any violated policy rules.",
  primaryKeyPropertyApiName: "checkResultId",
  titlePropertyApiName: "checkResultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkResultId: str(),
    manifestId: str(),
    checkType: str(),
    passed: bool(),
    violatedRules: str(),
    evaluationTimestamp: ts(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManifestHasCustodyRecords = defineLink({
  apiName: "manifestHasCustodyRecords",
  one: {
    object: objWasteShipmentManifest,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainOfCustodyRecord,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkCustodyRecordAtFacility = defineLink({
  apiName: "custodyRecordAtFacility",
  one: {
    object: objChainOfCustodyRecord,
    metadata: {
      apiName: "facilities",
      displayName: "facilities",
      pluralDisplayName: "facilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentFacility,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "custodyRecordId",
});

export const linkFacilityAuthorizesMethods = defineLink({
  apiName: "facilityAuthorizesMethods",
  one: {
    object: objTreatmentFacility,
    metadata: {
      apiName: "authorizedMethods",
      displayName: "authorizedMethods",
      pluralDisplayName: "authorizedMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentMethod,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkManifestTriggersMovement = defineLink({
  apiName: "manifestTriggersMovement",
  one: {
    object: objWasteShipmentManifest,
    metadata: {
      apiName: "movements",
      displayName: "movements",
      pluralDisplayName: "movements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransboundaryMovement,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkManifestEvaluatedByGovernor = defineLink({
  apiName: "manifestEvaluatedByGovernor",
  one: {
    object: objWasteShipmentManifest,
    metadata: {
      apiName: "governorResults",
      displayName: "governorResults",
      pluralDisplayName: "governorResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const actionCommitManifestReceipt = defineCreateObjectAction({
  objectType: objWasteShipmentManifest,
  apiName: "commit-manifest-receipt",
  displayName: "Commit Manifest Receipt",
  description: "Records that a hazardous-waste shipment has been received at a treatment facility, gated by chain-of-custody completeness and permit-scope validation.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    wasteCode: reqStr(),
    generatorName: reqStr(),
    generatorEpaId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeTreatmentMethod = defineCreateObjectAction({
  objectType: objTreatmentMethod,
  apiName: "authorize-treatment-method",
  displayName: "Authorize Treatment Method",
  description: "Adds or renews authorization for a specific treatment method under a facility's operating permit, validating waste-code compatibility.",
  status: "active",
  parameterConfiguration: {
    methodId: reqStr(),
    methodCode: reqStr(),
    methodDescription: reqStr(),
    applicableWasteCodes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitBaselNotification = defineCreateObjectAction({
  objectType: objTransboundaryMovement,
  apiName: "submit-basel-notification",
  displayName: "Submit Basel Notification",
  description: "Initiates a Basel Convention notification for a cross-border hazardous-waste shipment and routes it to the relevant national authority.",
  status: "active",
  parameterConfiguration: {
    movementId: reqStr(),
    manifestId: reqStr(),
    originCountryCode: reqStr(),
    destinationCountryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCustodyDispute = defineCreateObjectAction({
  objectType: objChainOfCustodyRecord,
  apiName: "flag-custody-dispute",
  displayName: "Flag Custody Dispute",
  description: "Marks a custody-transfer record as disputed, triggering an investigation workflow and freezing further manifest progression.",
  status: "active",
  parameterConfiguration: {
    custodyRecordId: reqStr(),
    manifestId: reqStr(),
    transferTimestamp: reqTs(),
    receivingPartyId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewFacilityPermit = defineCreateObjectAction({
  objectType: objTreatmentFacility,
  apiName: "renew-facility-permit",
  displayName: "Renew Facility Permit",
  description: "Initiates the permit-renewal process for a treatment facility, checking inspection history and compliance status before submission.",
  status: "active",
  parameterConfiguration: {
    facilityId: reqStr(),
    facilityName: reqStr(),
    permitNumber: reqStr(),
    permitExpiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorViolation = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "escalate-governor-violation",
  displayName: "Escalate Governor Violation",
  description: "Escalates a failed governor check to human review, pausing automated manifest processing until a qualified operator resolves the violation.",
  status: "active",
  parameterConfiguration: {
    checkResultId: reqStr(),
    manifestId: reqStr(),
    checkType: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
