import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPhysicsValidation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ranAt: {
      displayName: 'RanAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    simulationType: {
      displayName: 'SimulationType';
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
   * Executes a physics simulation against a fulfillment phase using kotoba.robotics process-physics solvers to validate operational feasibility.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly ranAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly simulationType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a physics simulation against a fulfillment phase using kotoba.robotics process-physics solvers to validate operational feasibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPhysicsValidation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPhysicsValidation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a physics simulation against a fulfillment phase using kotoba.robotics process-physics solvers to validate operational feasibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"timestamp">} [ranAt]
 * @param {ActionParam.PrimitiveType<"string">} simulationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPhysicsValidation extends ActionDefinition<runPhysicsValidation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPhysicsValidation';
    description: 'Executes a physics simulation against a fulfillment phase using kotoba.robotics process-physics solvers to validate operational feasibility.';
    displayName: 'Run Physics Validation';
    modifiedEntities: {
      PhysicsSimulation: {
        created: true;
        modified: false;
      };
    };
    parameters: runPhysicsValidation.ParamsDefinition;
    rid: 'ri.action.run-physics-validation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-physics-validation';

    signatures: runPhysicsValidation.Signatures;
  };
  apiName: 'runPhysicsValidation';
  type: 'action';
  unsanitizedApiName: 'run-physics-validation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPhysicsValidation: runPhysicsValidation = {
  apiName: 'runPhysicsValidation',
  type: 'action',
  unsanitizedApiName: 'run-physics-validation',
  osdkMetadata: $osdkMetadata,
};
