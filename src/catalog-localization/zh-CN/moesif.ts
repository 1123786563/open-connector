import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Moesif",
  description: "应用 API 分析与用量监控",
  auth: {
    api_key: {
      label: "管理 API 令牌",
      placeholder: "MOESIF_MANAGEMENT_API_TOKEN",
      description:
        "作为 Bearer 令牌发送的 Moesif 管理 API 令牌。在 Moesif 设置中创建或查看管理 API 令牌：https://www.moesif.com/docs/api",
    },
  },
};
