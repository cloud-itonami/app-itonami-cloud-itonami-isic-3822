import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasteShipmentManifest } from './WasteShipmentManifest.js';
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

export namespace TransboundaryMovement {
  export type PropertyKeys =
    | 'baselNotificationNumber'
    | 'consentStatus'
    | 'consentTimestamp'
    | 'createdAt'
    | 'destinationCountryCode'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestId'
    | 'movementId'
    | 'originCountryCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly manifest: $SingleLinkAccessor<WasteShipmentManifest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BaselNotificationNumber'
     */
    readonly baselNotificationNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentStatus'
     */
    readonly consentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentTimestamp'
     */
    readonly consentTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationCountryCode'
     */
    readonly destinationCountryCode: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MovementId'
     */
    readonly movementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OriginCountryCode'
     */
    readonly originCountryCode: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TransboundaryMovement, TransboundaryMovement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransboundaryMovement.Props = keyof TransboundaryMovement.Props,
  > = $Osdk.Instance<TransboundaryMovement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransboundaryMovement.Props = keyof TransboundaryMovement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransboundaryMovement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransboundaryMovement';
  primaryKeyApiName: 'movementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransboundaryMovement.ObjectSet;
    props: TransboundaryMovement.Props;
    linksType: TransboundaryMovement.Links;
    strictProps: TransboundaryMovement.StrictProps;
    requiredProps: 'movementId';
    apiName: 'TransboundaryMovement';
    description: 'A cross-border hazardous-waste shipment requiring notification and consent under the Basel Convention and EU Waste Shipment Regulation.';
    displayName: 'Transboundary Waste Movement';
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
      manifest: $ObjectMetadata.Link<WasteShipmentManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'movementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BaselNotificationNumber'
       */
      baselNotificationNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentStatus'
       */
      consentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentTimestamp'
       */
      consentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationCountryCode'
       */
      destinationCountryCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MovementId'
       */
      movementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginCountryCode'
       */
      originCountryCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.TransboundaryMovement';
    status: 'ACTIVE';
    titleProperty: 'movementId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransboundaryMovement = {
  type: 'object',
  apiName: 'TransboundaryMovement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'movementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransboundaryMovement',
  },
} satisfies TransboundaryMovement & { internalDoNotUseMetadata: { rid: string } } as TransboundaryMovement;
