import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Freshstatus",
  description: "公开服务状态页与服务分组管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "freshstatus_api_key",
      description:
        "用作 HTTP Basic 用户名的 Freshstatus 组织 API 密钥。可从设置 > 账户中复制：https://support.freshstatus.io/support/solutions/articles/50000003646-freshstatus-api-documentation",
    },
  },
};
