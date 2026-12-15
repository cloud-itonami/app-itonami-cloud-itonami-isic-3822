import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace TreatmentMethod {
  export type PropertyKeys =
    | 'applicableWasteCodes'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'governanceStatus'
    | 'isAuthorized'
    | 'methodCode'
    | 'methodDescription'
    | 'methodId'
    | 'residualHazardLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly facility: $SingleLinkAccessor<TreatmentFacility>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicableWasteCodes'
     */
    readonly applicableWasteCodes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
    readonly facilityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAuthorized'
     */
    readonly isAuthorized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MethodCode'
     */
    readonly methodCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MethodDescription'
     */
    readonly methodDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MethodId'
     */
    readonly methodId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ResidualHazardLevel'
     */
    readonly residualHazardLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TreatmentMethod, TreatmentMethod.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentMethod.Props = keyof TreatmentMethod.Props,
  > = $Osdk.Instance<TreatmentMethod, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentMethod.Props = keyof TreatmentMethod.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TreatmentMethod extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TreatmentMethod';
  primaryKeyApiName: 'methodId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TreatmentMethod.ObjectSet;
    props: TreatmentMethod.Props;
    linksType: TreatmentMethod.Links;
    strictProps: TreatmentMethod.StrictProps;
    requiredProps: 'methodId';
    apiName: 'TreatmentMethod';
    description: 'A specific hazardous-waste treatment technique (incineration, chemical treatment, stabilization, etc.) authorized under a facility permit, with associated regulatory requirements.';
    displayName: 'Treatment Method';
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
      facility: $ObjectMetadata.Link<TreatmentFacility, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'methodId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicableWasteCodes'
       */
      applicableWasteCodes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      facilityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAuthorized'
       */
      isAuthorized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodCode'
       */
      methodCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodDescription'
       */
      methodDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodId'
       */
      methodId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResidualHazardLevel'
       */
      residualHazardLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TreatmentMethod';
    status: 'ACTIVE';
    titleProperty: 'methodId';
    type: 'object';
    visibility: undefined;
  };
}

export const TreatmentMethod = {
  type: 'object',
  apiName: 'TreatmentMethod',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'methodId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TreatmentMethod',
  },
} satisfies TreatmentMethod & { internalDoNotUseMetadata: { rid: string } } as TreatmentMethod;
