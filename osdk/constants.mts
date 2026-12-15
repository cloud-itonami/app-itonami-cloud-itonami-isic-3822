export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3822" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-382-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hazwastetreatmentdisposal" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3822" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hazardous Waste Treatment & Disposal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Regulatory chain-of-custody ontology for ISIC Rev.4 3822 hazardous-waste treatment facilities, governing manifest lifecycle, permit scope, and transboundary movement oversight under RCRA Subtitle C, E" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hazwaste-treatment-disposal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasteShipmentManifest": "manifestId",
  "TreatmentFacility": "facilityId",
  "TreatmentMethod": "methodId",
  "ChainOfCustodyRecord": "custodyRecordId",
  "TransboundaryMovement": "movementId",
  "GovernorCheckResult": "checkResultId"
} as const;
export const ACTION_BINDINGS = {
  "commit-manifest-receipt": {
    "objectType": "WasteShipmentManifest",
    "primaryKey": "manifestId"
  },
  "authorize-treatment-method": {
    "objectType": "TreatmentMethod",
    "primaryKey": "methodId"
  },
  "submit-basel-notification": {
    "objectType": "TransboundaryMovement",
    "primaryKey": "movementId"
  },
  "flag-custody-dispute": {
    "objectType": "ChainOfCustodyRecord",
    "primaryKey": "custodyRecordId"
  },
  "renew-facility-permit": {
    "objectType": "TreatmentFacility",
    "primaryKey": "facilityId"
  },
  "escalate-governor-violation": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "checkResultId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
