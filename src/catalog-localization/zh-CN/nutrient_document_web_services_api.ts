import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nutrient DWS",
  description: "云文档处理与文档工作流服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NUTRIENT_DWS_API_KEY",
      description:
        "Nutrient DWS Processor API 密钥，作为 Bearer 令牌发送。从 Nutrient 仪表盘创建或查看密钥：https://dashboard.nutrient.io/。",
    },
  },
};
