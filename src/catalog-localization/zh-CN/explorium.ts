import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Explorium",
  description: "企业匹配、商业资料补全与技术栈信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "登录 https://admin.explorium.ai/，在 Access & Authentication > Getting Your API Key 中复制公司的 API 密钥。密钥用于 Explorium AgentSource 请求，调用可能消耗额度。",
    },
  },
};
