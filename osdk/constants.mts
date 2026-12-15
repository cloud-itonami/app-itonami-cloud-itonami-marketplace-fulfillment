export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-fulfillment" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplacewarehousefulfillment" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceFul" as const;
export const ONTOLOGY_DISPLAY_NAME = "Federated Marketplace Warehouse Fulfillment" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing warehouse fulfillment operations across a federated marketplace, with robotics certification gates, physics-based simulation, and policy-driven governance for order processing and d" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-warehouse-fulfillment-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FulfillmentOrder": "entityId",
  "WarehouseZone": "entityId",
  "RoboticsCertification": "entityId",
  "FulfillmentPhase": "entityId",
  "PhysicsSimulation": "entityId",
  "DeliveryRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-order-to-zone": {
    "objectType": "FulfillmentOrder",
    "primaryKey": "entityId"
  },
  "advance-fulfillment-phase": {
    "objectType": "FulfillmentPhase",
    "primaryKey": "entityId"
  },
  "run-physics-validation": {
    "objectType": "PhysicsSimulation",
    "primaryKey": "entityId"
  },
  "renew-robotics-certification": {
    "objectType": "RoboticsCertification",
    "primaryKey": "entityId"
  },
  "trigger-delivery-payout": {
    "objectType": "DeliveryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
