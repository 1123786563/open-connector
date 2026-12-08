import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Drata",
  description: "安全合规监测、控制措施与供应商风险记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "drata_api_key",
      description:
        "Drata API 密钥，用于 Authorization Bearer 头。按照 https://help.drata.com/en/articles/6695964 中的文档在 Drata 中创建或查看 API 密钥。",
    },
  },
};
