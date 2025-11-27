import { AgentMessage, AgentResponse, MasterPrompt, MissionPackage } from "../utils/constants";
export interface CodeAgentApi {
    executeMission: (mission: MissionPackage) => AgentResponse;
    applyMasterPrompt: (prompt: MasterPrompt) => AgentResponse;
    generateDiffSummary: () => AgentResponse;
    communicate: (message: AgentMessage) => AgentResponse;
}
//# sourceMappingURL=code_agent.d.ts.map