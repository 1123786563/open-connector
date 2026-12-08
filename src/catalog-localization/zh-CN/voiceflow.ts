import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Voiceflow",
  description: "结合对话与知识库设计会话式 AI",
  auth: {
    api_key: {
      label: "Voiceflow API 密钥",
      placeholder: "VF.DM.xxx",
      description:
        "在授权头中发送的 Voiceflow 项目 API 密钥。在“设置 > API 密钥”中创建或查看，或参阅 https://docs.voiceflow.com/api-reference/authentication。",
    },
  },
};
