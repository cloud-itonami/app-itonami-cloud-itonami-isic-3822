import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChainOfCustodyRecord } from './ChainOfCustodyRecord.js';
import type { TransboundaryMovement } from './TransboundaryMovement.js';
import type { GovernorCheckResult } from './GovernorCheckResult.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WasteShipmentManifest {
  export type PropertyKeys =
    | 'createdAt'
    | 'crossBorderFlag'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatorEpaId'
    | 'generatorName'
    | 'governanceStatus'
    | 'manifestId'
    | 'manifestStatus'
    | 'shipmentWeightKg'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasteCode';

  export interface Links {
    readonly custodyRecords: ChainOfCustodyRecord.ObjectSet;
    readonly governorResults: GovernorCheckResult.ObjectSet;
    readonly movements: TransboundaryMovement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrossBorderFlag'
     */
    readonly crossBorderFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratorEpaId'
     */
    readonly generatorEpaId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratorName'
     */
    readonly generatorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ManifestStatus'
     */
    readonly manifestStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentWeightKg'
     */
    readonly shipmentWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WasteCode'
     */
    readonly wasteCode: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WasteShipmentManifest, WasteShipmentManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteShipmentManifest.Props = keyof WasteShipmentManifest.Props,
  > = $Osdk.Instance<WasteShipmentManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteShipmentManifest.Props = keyof WasteShipmentManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasteShipmentManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasteShipmentManifest';
  primaryKeyApiName: 'manifestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasteShipmentManifest.ObjectSet;
    props: WasteShipmentManifest.Props;
    linksType: WasteShipmentManifest.Links;
    strictProps: WasteShipmentManifest.StrictProps;
    requiredProps: 'manifestId';
    apiName: 'WasteShipmentManifest';
    description: 'A regulatory manifest tracking a hazardous-waste shipment from generator through transporter to treatment facility, carrying chain-of-custody state and waste-code classification.';
    displayName: 'Hazardous Waste Shipment Manifest';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      custodyRecords: $ObjectMetadata.Link<ChainOfCustodyRecord, true>;
      governorResults: $ObjectMetadata.Link<GovernorCheckResult, true>;
      movements: $ObjectMetadata.Link<TransboundaryMovement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manifestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrossBorderFlag'
       */
      crossBorderFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratorEpaId'
       */
      generatorEpaId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratorName'
       */
      generatorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestStatus'
       */
      manifestStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentWeightKg'
       */
      shipmentWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WasteCode'
       */
      wasteCode: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WasteShipmentManifest';
    status: 'ACTIVE';
    titleProperty: 'manifestId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasteShipmentManifest = {
  type: 'object',
  apiName: 'WasteShipmentManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manifestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasteShipmentManifest',
  },
} satisfies WasteShipmentManifest & { internalDoNotUseMetadata: { rid: string } } as WasteShipmentManifest;
