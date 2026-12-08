import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Upsales",
  description: "销售流程与企业客户关系管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "upsales_api_key",
      description:
        "Upsales API 密钥，作为 token 查询参数发送。管理员用户可以在 Upsales 设置中管理 API 密钥；参见官方 API 文档：https://api.upsales.com/。",
    },
  },
};
