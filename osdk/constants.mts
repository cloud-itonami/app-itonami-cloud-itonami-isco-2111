export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-211-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.physicsastronomyresearchsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2111" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-2111 Research Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for autonomous research operations in physics and astronomy, covering advisor proposals, governor oversight, dataset verification, and instrument scheduling under scientific-integrit" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/physics-astronomy-research-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResearchProposal": "proposalId",
  "ResearchDataset": "datasetId",
  "InstrumentSchedule": "scheduleId",
  "GovernorDirective": "directiveId",
  "AnomalyFlag": "anomalyId",
  "ManuscriptDraft": "manuscriptId"
} as const;
export const ACTION_BINDINGS = {
  "submit-proposal-for-governance": {
    "objectType": "ResearchProposal",
    "primaryKey": "proposalId"
  },
  "flag-dataset-anomaly": {
    "objectType": "AnomalyFlag",
    "primaryKey": "anomalyId"
  },
  "approve-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "directiveId"
  },
  "schedule-instrument-observation": {
    "objectType": "InstrumentSchedule",
    "primaryKey": "scheduleId"
  },
  "escalate-novel-claim": {
    "objectType": "AnomalyFlag",
    "primaryKey": "anomalyId"
  },
  "finalize-manuscript-draft": {
    "objectType": "ManuscriptDraft",
    "primaryKey": "manuscriptId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
