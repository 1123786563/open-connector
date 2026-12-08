import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fundable",
  description: "企业融资轮次、投资者资料与融资研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "vg_...",
      description:
        "用于查询融资、企业、投资机构和人物数据的 Fundable API 密钥。在 https://www.tryfundable.ai/api-access/ 创建和管理，通过 Bearer 鉴权发送。",
    },
  },
};
