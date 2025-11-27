export interface MissionPackage { title: string; objective: string; acceptanceCriteria: string[]; filesAffected: string[]; constraints: string[]; rules: string[]; testsRequired: string[]; estimation: string; }

export interface MasterPrompt { context: string; mission: MissionPackage; constraints: string[]; outputFormat: string; forbiddenFiles: string[]; }

// Phase 2 – Project Manager Layer types
export interface FileEntry { path: string; content: string; isDirectory: boolean; }

export interface ProjectState { projectId: string; files: FileEntry[]; summary: string; lastUpdated: Date; }

export interface AgentRequest { agentId: string; action: string; targetFile: string; payload?: any; }

// Phase 3 – Agents A2A language
export interface AgentMessage { senderId: string; recipientId: string; action: string; payload?: any; timestamp: Date; }

export interface AgentResponse { status: string; messageId: string; payload?: any; }

// Phase 5 – Builder Layer types
export interface Patch { targetFile: string; changes: string; author: string; timestamp: Date; }

export interface Rollback { patchId: string; appliedAt: Date; reverted: boolean; }

// Phase 6 – Quality & Security types
export interface TestResult { testId: string; status: "pass" | "fail"; details?: string; timestamp: Date; }

export interface Metric { metricId: string; value: number; description?: string; timestamp: Date; }

export interface Alert { alertId: string; type: string; message: string; timestamp: Date; }

// Phase 7 – Optimization & Production types
export interface StateSnapshot { snapshotId: string; state: any; timestamp: Date; }

export interface OptimizationMetric { metricId: string; value: number; description?: string; timestamp: Date; }
