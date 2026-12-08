import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FlowiseAI",
  description: "可视化 AI 工作流与知识关联对话应用",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FLOWISE_API_KEY",
      description:
        "FlowiseAI 聊天流级 API 密钥，通过 Authorization: Bearer <apiKey> 请求头使用。在 FlowiseAI 控制台的 API 密钥部分创建或管理，然后将其分配给目标流程：https://docs.flowiseai.com/configuration/authorization/chatflow-level。",
    },
  },
};
