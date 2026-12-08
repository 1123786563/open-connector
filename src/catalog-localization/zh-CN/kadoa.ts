import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kadoa",
  description: "自动化网页数据提取与结构化工作流",
  auth: {
    api_key: {
      label: "工作区 API 密钥",
      placeholder: "tk-您的-api-密钥",
      description:
        "随 x-api-key 请求头发送的 Kadoa 工作区 API 密钥。可在 Kadoa 应用的“设置 > 常规”中生成，如 https://docs.kadoa.com/api-reference/introduction 所述。",
    },
  },
};
