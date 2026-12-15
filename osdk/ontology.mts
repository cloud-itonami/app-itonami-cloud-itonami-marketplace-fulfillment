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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-fulfillment under ADR-2608130100 and ADR-0093.",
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

export const objFulfillmentOrder = defineObject({
  apiName: "FulfillmentOrder",
  displayName: "Fulfillment Order",
  pluralDisplayName: "Fulfillment Orders",
  description: "A marketplace order entering the warehouse fulfillment pipeline, tracked from receipt through pick-pack-ship lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerDid: str(),
    orderStatus: str(),
    priorityTier: int(),
    isRoboticsGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouseZone = defineObject({
  apiName: "WarehouseZone",
  displayName: "Warehouse Zone",
  pluralDisplayName: "Warehouse Zones",
  description: "A physical or logical zone within the fulfillment warehouse, mapped to specific robotics certifications and throughput constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    capacityUnits: int(),
    roboticsCertificationLevel: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsCertification = defineObject({
  apiName: "RoboticsCertification",
  displayName: "Robotics Certification",
  pluralDisplayName: "Robotics Certifications",
  description: "A registered certification record for a robotics agent, gating which warehouse zones and operations it may perform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentId: str(),
    certificationTier: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfillmentPhase = defineObject({
  apiName: "FulfillmentPhase",
  displayName: "Fulfillment Phase",
  pluralDisplayName: "Fulfillment Phases",
  description: "A discrete phase in the fulfillment pipeline (pick, pack, ship, deliver) governed by the FulfillmentGovernor policy engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    estimatedDurationMs: int(),
    governorPolicyRef: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsSimulation = defineObject({
  apiName: "PhysicsSimulation",
  displayName: "Physics Simulation",
  pluralDisplayName: "Physics Simulations",
  description: "A simulation run using kotoba.robotics process-physics solvers to validate fulfillment operations before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulationType: str(),
    confidenceScore: dbl(),
    passed: bool(),
    ranAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRecord = defineObject({
  apiName: "DeliveryRecord",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "A record of a completed or in-progress delivery, linking an order to its final logistics outcome and payout trigger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingCode: str(),
    deliveredAt: ts(),
    payoutTriggered: bool(),
    carrierName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderAssignedToZone = defineLink({
  apiName: "orderAssignedToZone",
  one: {
    object: objFulfillmentOrder,
    metadata: {
      apiName: "zoneAssignment",
      displayName: "zoneAssignment",
      pluralDisplayName: "zoneAssignment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseZone,
    metadata: {
      apiName: "ordersInZone",
      displayName: "ordersInZone",
      pluralDisplayName: "ordersInZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificationGatesZone = defineLink({
  apiName: "certificationGatesZone",
  one: {
    object: objRoboticsCertification,
    metadata: {
      apiName: "certifiedZones",
      displayName: "certifiedZones",
      pluralDisplayName: "certifiedZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseZone,
    metadata: {
      apiName: "gatingCertifications",
      displayName: "gatingCertifications",
      pluralDisplayName: "gatingCertifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderContainsPhase = defineLink({
  apiName: "orderContainsPhase",
  one: {
    object: objFulfillmentOrder,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentPhase,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseValidatedBySimulation = defineLink({
  apiName: "phaseValidatedBySimulation",
  one: {
    object: objFulfillmentPhase,
    metadata: {
      apiName: "validationSimulations",
      displayName: "validationSimulations",
      pluralDisplayName: "validationSimulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsSimulation,
    metadata: {
      apiName: "validatedPhase",
      displayName: "validatedPhase",
      pluralDisplayName: "validatedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderResultsInDelivery = defineLink({
  apiName: "orderResultsInDelivery",
  one: {
    object: objFulfillmentOrder,
    metadata: {
      apiName: "deliveryRecord",
      displayName: "deliveryRecord",
      pluralDisplayName: "deliveryRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "sourceOrders",
      displayName: "sourceOrders",
      pluralDisplayName: "sourceOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignOrderToZone = defineCreateObjectAction({
  objectType: objFulfillmentOrder,
  apiName: "assign-order-to-zone",
  displayName: "Assign Order to Zone",
  description: "Assigns a fulfillment order to a warehouse zone, validating that the zone has capacity and the assigned robotics agent holds valid certification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerDid: reqStr(),
    orderStatus: reqStr(),
    priorityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceFulfillmentPhase = defineCreateObjectAction({
  objectType: objFulfillmentPhase,
  apiName: "advance-fulfillment-phase",
  displayName: "Advance Fulfillment Phase",
  description: "Transitions a fulfillment phase to its next state, enforcing governor policy checks and requiring a passing physics simulation before progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    estimatedDurationMs: reqInt(),
    governorPolicyRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsValidation = defineCreateObjectAction({
  objectType: objPhysicsSimulation,
  apiName: "run-physics-validation",
  displayName: "Run Physics Validation",
  description: "Executes a physics simulation against a fulfillment phase using kotoba.robotics process-physics solvers to validate operational feasibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulationType: reqStr(),
    confidenceScore: reqDbl(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewRoboticsCertification = defineCreateObjectAction({
  objectType: objRoboticsCertification,
  apiName: "renew-robotics-certification",
  displayName: "Renew Robotics Certification",
  description: "Renews an expiring robotics certification, re-validating the agent against current zone requirements and safety standards.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentId: reqStr(),
    certificationTier: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerDeliveryPayout = defineCreateObjectAction({
  objectType: objDeliveryRecord,
  apiName: "trigger-delivery-payout",
  displayName: "Trigger Delivery Payout",
  description: "Initiates the payout process for a completed delivery, writing the payout event into the shared marketplace kotobase ref.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingCode: reqStr(),
    deliveredAt: reqTs(),
    payoutTriggered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
