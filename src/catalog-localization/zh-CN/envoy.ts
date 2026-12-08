import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Envoy",
  description: "办公场所访客邀请、登记与员工名录",
  auth: {
    api_key: {
      label: "客户端 API 密钥",
      placeholder: "ENVOY_CLIENT_API_KEY",
      description:
        "Envoy 客户端 API 密钥，用于私有应用的 X-API-Key 请求头。在 Envoy 仪表板中创建私有应用并生成客户端 API 密钥：https://developers.envoy.com/hub/docs/client-api-keys。",
    },
  },
};
