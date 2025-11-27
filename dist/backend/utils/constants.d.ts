export interface MissionPackage {
    title: string;
    objective: string;
    acceptanceCriteria: string[];
    filesAffected: string[];
    constraints: string[];
    rules: string[];
    testsRequired: string[];
    estimation: string;
}
export interface MasterPrompt {
    context: string;
    mission: MissionPackage;
    constraints: string[];
    outputFormat: string;
    forbiddenFiles: string[];
}
export interface FileEntry {
    path: string;
    content: string;
    isDirectory: boolean;
}
export interface ProjectState {
    projectId: string;
    files: FileEntry[];
    summary: string;
    lastUpdated: Date;
}
export interface AgentRequest {
    agentId: string;
    action: string;
    targetFile: string;
    payload?: any;
}
export interface AgentMessage {
    senderId: string;
    recipientId: string;
    action: string;
    payload?: any;
    timestamp: Date;
}
export interface AgentResponse {
    status: string;
    messageId: string;
    payload?: any;
}
export interface Patch {
    targetFile: string;
    changes: string;
    author: string;
    timestamp: Date;
}
export interface Rollback {
    patchId: string;
    appliedAt: Date;
    reverted: boolean;
}
export interface TestResult {
    testId: string;
    status: "pass" | "fail";
    details?: string;
    timestamp: Date;
}
export interface Metric {
    metricId: string;
    value: number;
    description?: string;
    timestamp: Date;
}
export interface Alert {
    alertId: string;
    type: string;
    message: string;
    timestamp: Date;
}
export interface StateSnapshot {
    snapshotId: string;
    state: any;
    timestamp: Date;
}
export interface OptimizationMetric {
    metricId: string;
    value: number;
    description?: string;
    timestamp: Date;
}
//# sourceMappingURL=constants.d.ts.map