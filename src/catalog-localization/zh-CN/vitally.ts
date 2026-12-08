import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vitally",
  description: "客户成功管理、账户资料与客户洞察",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "vitally_api_key",
      description:
        "Vitally REST API 密钥，用作 Basic Auth 用户名。在 Vitally 的设置 > 操作 > 集成 > Vitally REST API 中创建并复制密钥：https://docs.vitally.io/en/articles/9880649-rest-api-overview。",
    },
  },
};
