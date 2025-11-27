import { AgentMessage, AgentResponse, MasterPrompt, MissionPackage } from "../utils/constants";
export interface PromptEngineerApi {
    createMissionPackage: (input: string) => MissionPackage;
    createMasterPrompt: (mission: MissionPackage) => MasterPrompt;
    reviewDiff: (summary: string) => AgentResponse;
    communicate: (message: AgentMessage) => AgentResponse;
}
//# sourceMappingURL=prompt_engineer.d.ts.map