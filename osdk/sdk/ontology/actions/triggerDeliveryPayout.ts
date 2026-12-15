import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerDeliveryPayout {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierName: {
      displayName: 'CarrierName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    payoutTriggered: {
      displayName: 'PayoutTriggered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    trackingCode: {
      displayName: 'TrackingCode';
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
   * Initiates the payout process for a completed delivery, writing the payout event into the shared marketplace kotobase ref.
   */
  export interface Params {
    readonly carrierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payoutTriggered: ActionParam.PrimitiveType<'boolean'>;

    readonly trackingCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the payout process for a completed delivery, writing the payout event into the shared marketplace kotobase ref.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerDeliveryPayout.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerDeliveryPayout.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the payout process for a completed delivery, writing the payout event into the shared marketplace kotobase ref.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [carrierName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveredAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} payoutTriggered
 * @param {ActionParam.PrimitiveType<"string">} trackingCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerDeliveryPayout extends ActionDefinition<triggerDeliveryPayout.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerDeliveryPayout';
    description: 'Initiates the payout process for a completed delivery, writing the payout event into the shared marketplace kotobase ref.';
    displayName: 'Trigger Delivery Payout';
    modifiedEntities: {
      DeliveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerDeliveryPayout.ParamsDefinition;
    rid: 'ri.action.trigger-delivery-payout';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-delivery-payout';

    signatures: triggerDeliveryPayout.Signatures;
  };
  apiName: 'triggerDeliveryPayout';
  type: 'action';
  unsanitizedApiName: 'trigger-delivery-payout';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerDeliveryPayout: triggerDeliveryPayout = {
  apiName: 'triggerDeliveryPayout',
  type: 'action',
  unsanitizedApiName: 'trigger-delivery-payout',
  osdkMetadata: $osdkMetadata,
};
