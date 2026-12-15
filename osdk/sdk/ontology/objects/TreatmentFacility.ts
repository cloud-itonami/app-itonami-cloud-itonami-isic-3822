import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChainOfCustodyRecord } from './ChainOfCustodyRecord.js';
import type { TreatmentMethod } from './TreatmentMethod.js';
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

export namespace TreatmentFacility {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentUtilizationPct'
    | 'custodyRecordId'
    | 'dailyCapacityTons'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'facilityName'
    | 'governanceStatus'
    | 'isPermitActive'
    | 'permitExpiryDate'
    | 'permitNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedMethods: TreatmentMethod.ObjectSet;
    readonly custodyRecords: $SingleLinkAccessor<ChainOfCustodyRecord>;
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
     *   display name: 'CurrentUtilizationPct'
     */
    readonly currentUtilizationPct: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustodyRecordId'
     */
    readonly custodyRecordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailyCapacityTons'
     */
    readonly dailyCapacityTons: $PropType['double'] | undefined;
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
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPermitActive'
     */
    readonly isPermitActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitExpiryDate'
     */
    readonly permitExpiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitNumber'
     */
    readonly permitNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TreatmentFacility, TreatmentFacility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentFacility.Props = keyof TreatmentFacility.Props,
  > = $Osdk.Instance<TreatmentFacility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentFacility.Props = keyof TreatmentFacility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TreatmentFacility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TreatmentFacility';
  primaryKeyApiName: 'facilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TreatmentFacility.ObjectSet;
    props: TreatmentFacility.Props;
    linksType: TreatmentFacility.Links;
    strictProps: TreatmentFacility.StrictProps;
    requiredProps: 'facilityId';
    apiName: 'TreatmentFacility';
    description: 'A physical hazardous-waste treatment or disposal facility holding an operating permit, with defined treatment-method scope and capacity limits.';
    displayName: 'Treatment Facility';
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
      authorizedMethods: $ObjectMetadata.Link<TreatmentMethod, true>;
      custodyRecords: $ObjectMetadata.Link<ChainOfCustodyRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'facilityId';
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
       *   display name: 'CurrentUtilizationPct'
       */
      currentUtilizationPct: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustodyRecordId'
       */
      custodyRecordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailyCapacityTons'
       */
      dailyCapacityTons: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPermitActive'
       */
      isPermitActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitExpiryDate'
       */
      permitExpiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitNumber'
       */
      permitNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TreatmentFacility';
    status: 'ACTIVE';
    titleProperty: 'facilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TreatmentFacility = {
  type: 'object',
  apiName: 'TreatmentFacility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'facilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TreatmentFacility',
  },
} satisfies TreatmentFacility & { internalDoNotUseMetadata: { rid: string } } as TreatmentFacility;
