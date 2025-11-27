import { AgentMessage, AgentResponse } from "../utils/constants";
export interface SupervisorApi {
    observe: (message: AgentMessage) => void;
    arbitrate: (messages: AgentMessage[]) => AgentResponse;
    detectLoop: (history: AgentMessage[]) => boolean;
}
//# sourceMappingURL=supervisor.d.ts.map