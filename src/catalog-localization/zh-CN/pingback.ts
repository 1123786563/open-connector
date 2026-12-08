import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pingback",
  description: "管理邮件订阅者和分组成员关系",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PINGBACK_API_KEY",
      description:
        "在 https://pingback.com/publish/settings/account/api-key 创建 Pingback API 密钥（需 Pro 或 Ultra 套餐）。密钥通过 x-api-key 发送。连接时仅检查非空，首次 API 调用才会验证访问权限。",
    },
  },
};
