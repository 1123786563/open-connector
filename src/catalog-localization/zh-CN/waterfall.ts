import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Waterfall",
  description: "联系人数据补全与邮箱可投递性验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WATERFALL_API_KEY",
      description:
        "在 x-api-key 头中发送的 Waterfall API 密钥。API 密钥在你的 Waterfall 合同中提供，主密钥可通过官方 API 密钥管理文档管理子密钥：https://docs.waterfall.io/v1/api-keys-overview。",
    },
  },
};
