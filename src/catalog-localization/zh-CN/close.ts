import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Close",
  description: "管理线索、联系人、任务与商机的销售 CRM",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "close_api_key",
      description:
        "Close API 密钥，用作 HTTP 基本认证的用户名，密码为空。可在设置 > 开发者 > API 密钥 中创建：https://developer.close.com/api/overview/api-key-authentication。",
    },
  },
};
