import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GetResponse",
  description: "电子邮件营销与订阅联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GETRESPONSE_API_KEY",
      description:
        "用于访问您账户的 GetResponse API 密钥。请在 https://app.getresponse.com/api 的工具 → 集成和 API → API 下生成专用密钥。",
    },
  },
};
