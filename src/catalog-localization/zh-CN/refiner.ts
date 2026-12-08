import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Refiner",
  description: "客户问卷、反馈分析与回复分类",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "refiner_api_key",
      description:
        "Refiner API 密钥，用于 Authorization Bearer 请求头。请在 Refiner 的“集成 > REST API”中找到：https://refiner.io/docs/api/",
    },
  },
};
