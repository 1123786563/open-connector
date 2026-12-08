import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Modjo AI",
  description: "销售会话分析与商机情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "modjo_api_key",
      description:
        "Modjo API 密钥，作为 Authorization 头中的 Bearer 令牌发送。按照公共 API 文档中的说明，从 Modjo 设置创建 API 密钥：https://api.modjo.ai/v2/docs。",
    },
  },
};
