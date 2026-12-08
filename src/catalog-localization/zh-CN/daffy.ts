import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Daffy",
  description: "慈善账户、捐赠记录与非营利组织查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DAFFY_API_KEY",
      description:
        "Daffy API 密钥，随 X-Api-Key 请求头发送。可在 Daffy 个人资料设置中的 API 部分创建或撤销：https://www.daffy.org/settings/api",
    },
  },
};
