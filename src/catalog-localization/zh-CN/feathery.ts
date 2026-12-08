import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Feathery",
  description: "自定义数字表单、用户字段与提交流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FEATHERY_API_KEY",
      description:
        "Feathery API 密钥，作为 Authorization: Token <key> 发送。在 Feathery 开发者设置中查看和管理 API 密钥：https://docs.feathery.io/developers/api",
    },
  },
};
