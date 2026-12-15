export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5162" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-516-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.companionvaletpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5162" as const;
export const ONTOLOGY_DISPLAY_NAME = "Companion Valet Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent companion/valet practice where a mobility-support robot performs supply setup and light-errand tasks under a governor-gated actor, maintaining its own service and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/companion-valet-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ValetServiceEngagement": "engagementId",
  "MobilitySupportRobot": "robotId",
  "GovernorGateDecision": "decisionId",
  "ConsentRecord": "consentId",
  "ErrandTaskLog": "taskLogId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "propose-errand-task": {
    "objectType": "ErrandTaskLog",
    "primaryKey": "taskLogId"
  },
  "gate-action-decision": {
    "objectType": "GovernorGateDecision",
    "primaryKey": "decisionId"
  },
  "revoke-consent": {
    "objectType": "ConsentRecord",
    "primaryKey": "consentId"
  },
  "log-audit-event": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "assign-robot-engagement": {
    "objectType": "ValetServiceEngagement",
    "primaryKey": "engagementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
