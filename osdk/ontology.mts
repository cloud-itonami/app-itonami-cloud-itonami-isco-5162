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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5162 under ADR-2608130100 and ADR-0093.",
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

export const objValetServiceEngagement = defineObject({
  apiName: "ValetServiceEngagement",
  displayName: "Service Engagement",
  pluralDisplayName: "Service Engagements",
  description: "A contracted engagement between the practice and a household for companion/valet mobility-support services.",
  primaryKeyPropertyApiName: "engagementId",
  titlePropertyApiName: "engagementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engagementId: str(),
    householdName: str(),
    serviceScope: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMobilitySupportRobot = defineObject({
  apiName: "MobilitySupportRobot",
  displayName: "Mobility Support Robot",
  pluralDisplayName: "Mobility Support Robots",
  description: "A physical robot unit that performs supply setup and light-errand carrying tasks alongside a supervising companion.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    modelDesignation: str(),
    batteryLevel: dbl(),
    lastCalibrationTimestamp: ts(),
    isOperational: bool(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateDecision = defineObject({
  apiName: "GovernorGateDecision",
  displayName: "Governor Gate Decision",
  pluralDisplayName: "Governor Gate Decisions",
  description: "A decision record from the Companion Valet Governor that gates proposed actions before execution.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    actionClassification: str(),
    gateOutcome: str(),
    humanSignOffRequired: bool(),
    decisionTimestamp: ts(),
    taskLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "A consent record maintained by the practice for data handling, robot operation, and service terms.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    consentType: str(),
    grantedTimestamp: ts(),
    revokedTimestamp: ts(),
    isGranted: bool(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objErrandTaskLog = defineObject({
  apiName: "ErrandTaskLog",
  displayName: "Errand Task Log",
  pluralDisplayName: "Errand Task Logs",
  description: "A log entry recording a specific errand or supply-setup task performed by the mobility-support robot.",
  primaryKeyPropertyApiName: "taskLogId",
  titlePropertyApiName: "taskLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskLogId: str(),
    taskDescription: str(),
    durationMinutes: int(),
    completionTimestamp: ts(),
    isCompleted: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the practice's audit ledger recording governance events, actions, and decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorIdentifier: str(),
    eventTimestamp: ts(),
    isImmutable: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementRobotAssignment = defineLink({
  apiName: "engagementRobotAssignment",
  one: {
    object: objValetServiceEngagement,
    metadata: {
      apiName: "assignedRobots",
      displayName: "assignedRobots",
      pluralDisplayName: "assignedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMobilitySupportRobot,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkEngagementConsentRecord = defineLink({
  apiName: "engagementConsentRecord",
  one: {
    object: objValetServiceEngagement,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentRecord,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkRobotTaskLog = defineLink({
  apiName: "robotTaskLog",
  one: {
    object: objMobilitySupportRobot,
    metadata: {
      apiName: "taskLogs",
      displayName: "taskLogs",
      pluralDisplayName: "taskLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objErrandTaskLog,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkGovernorDecisionAudit = defineLink({
  apiName: "governorDecisionAudit",
  one: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkTaskLogGovernorReview = defineLink({
  apiName: "taskLogGovernorReview",
  one: {
    object: objErrandTaskLog,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "taskLogs",
      displayName: "taskLogs",
      pluralDisplayName: "taskLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskLogId",
});

export const actionProposeErrandTask = defineCreateObjectAction({
  objectType: objErrandTaskLog,
  apiName: "propose-errand-task",
  displayName: "Propose Errand Task",
  description: "Creates a new errand task log entry proposed by the actor for governor review before robot execution.",
  status: "active",
  parameterConfiguration: {
    taskLogId: reqStr(),
    taskDescription: reqStr(),
    durationMinutes: reqInt(),
    completionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateActionDecision = defineCreateObjectAction({
  objectType: objGovernorGateDecision,
  apiName: "gate-action-decision",
  displayName: "Gate Action Decision",
  description: "Records a governor gate decision on a proposed action, enforcing that high and safety-critical actions require human sign-off.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    actionClassification: reqStr(),
    gateOutcome: reqStr(),
    humanSignOffRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeConsent = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "revoke-consent",
  displayName: "Revoke Consent",
  description: "Revokes an active consent record, halting associated robot operations or data processing for the affected engagement.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    consentType: reqStr(),
    grantedTimestamp: reqTs(),
    revokedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditEvent = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "log-audit-event",
  displayName: "Log Audit Event",
  description: "Appends an immutable entry to the audit ledger recording a governance event such as action execution or consent change.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorIdentifier: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotEngagement = defineCreateObjectAction({
  objectType: objValetServiceEngagement,
  apiName: "assign-robot-engagement",
  displayName: "Assign Robot to Engagement",
  description: "Links a mobility-support robot to a service engagement, making the robot available for tasks within that engagement's scope.",
  status: "active",
  parameterConfiguration: {
    engagementId: reqStr(),
    householdName: reqStr(),
    serviceScope: reqStr(),
    startTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
