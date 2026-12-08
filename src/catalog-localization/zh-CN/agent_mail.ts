import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AgentMail",
  description: "面向自动化助手和应用的电子邮箱服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "am_...",
      description:
        "用于 Authorization Bearer 头的 AgentMail API 密钥。可在 AgentMail 控制台的 API 密钥部分创建：https://www.agentmail.to/docs/knowledge-base/getting-api-key。",
    },
  },
};
