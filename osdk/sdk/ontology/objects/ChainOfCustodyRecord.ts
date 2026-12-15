import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasteShipmentManifest } from './WasteShipmentManifest.js';
import type { TreatmentFacility } from './TreatmentFacility.js';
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

export namespace ChainOfCustodyRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'custodyRecordId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestId'
    | 'receivingPartyId'
    | 'receivingPartyRole'
    | 'signatureHash'
    | 'transferTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly facilities: TreatmentFacility.ObjectSet;
    readonly manifest: $SingleLinkAccessor<WasteShipmentManifest>;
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
     *   display name: 'CustodyRecordId'
     */
    readonly custodyRecordId: $PropType['string'];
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
     *   display name: 'ReceivingPartyId'
     */
    readonly receivingPartyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceivingPartyRole'
     */
    readonly receivingPartyRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureHash'
     */
    readonly signatureHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferTimestamp'
     */
    readonly transferTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ChainOfCustodyRecord, ChainOfCustodyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainOfCustodyRecord.Props = keyof ChainOfCustodyRecord.Props,
  > = $Osdk.Instance<ChainOfCustodyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChainOfCustodyRecord.Props = keyof ChainOfCustodyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChainOfCustodyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChainOfCustodyRecord';
  primaryKeyApiName: 'custodyRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChainOfCustodyRecord.ObjectSet;
    props: ChainOfCustodyRecord.Props;
    linksType: ChainOfCustodyRecord.Links;
    strictProps: ChainOfCustodyRecord.StrictProps;
    requiredProps: 'custodyRecordId';
    apiName: 'ChainOfCustodyRecord';
    description: 'An individual custody-transfer event linking a manifest to a specific facility or transporter, recording the handoff timestamp, responsible party, and verification status.';
    displayName: 'Chain-of-Custody Record';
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
      facilities: $ObjectMetadata.Link<TreatmentFacility, true>;
      manifest: $ObjectMetadata.Link<WasteShipmentManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'custodyRecordId';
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
       *   display name: 'CustodyRecordId'
       */
      custodyRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ReceivingPartyId'
       */
      receivingPartyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceivingPartyRole'
       */
      receivingPartyRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureHash'
       */
      signatureHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferTimestamp'
       */
      transferTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ChainOfCustodyRecord';
    status: 'ACTIVE';
    titleProperty: 'custodyRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChainOfCustodyRecord = {
  type: 'object',
  apiName: 'ChainOfCustodyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'custodyRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChainOfCustodyRecord',
  },
} satisfies ChainOfCustodyRecord & { internalDoNotUseMetadata: { rid: string } } as ChainOfCustodyRecord;
