import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Freshservice",
  description: "IT 服务工单、目录申请与支持流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "freshservice_api_key",
      description:
        "用作 HTTP Basic 认证用户名的 Freshservice API 密钥。可在您的 Freshservice 个人资料设置中找到，如 Freshworks 文档所述：https://support.freshservice.com/support/solutions/articles/50000000029-where-do-i-find-my-api-key-。",
    },
  },
};
