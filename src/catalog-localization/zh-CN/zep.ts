import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zep",
  description: "结合用户与会话信息的持久化对话记忆",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_ZEP_API_KEY",
      description:
        "作为 Authorization: Api-Key <api_key> 发送的 Zep API 密钥。登录 https://app.getzep.com 后从你的 Zep 项目设置中创建或复制密钥。",
    },
  },
};
