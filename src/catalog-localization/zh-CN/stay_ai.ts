import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stay AI",
  description: "电商订阅管理与周期订单追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "stay_ai_api_key",
      description:
        "随 X-RETEXTION-ACCESS-TOKEN 头发送的 Stay AI API 密钥。使用 Stay AI Open API 认证指南中描述的 API 密钥：https://docs.stay.ai/recipes/authenticate-open-api",
    },
  },
};
