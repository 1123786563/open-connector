import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Honeycomb",
  description: "应用可观测性、遥测分析与运维看板",
  auth: {
    api_key: {
      label: "配置 API 密钥",
      placeholder: "HONEYCOMB_API_KEY",
      description:
        "Honeycomb 配置 API 密钥，通过 X-Honeycomb-Team 头发送。在 Honeycomb 环境设置中创建或查看环境 API 密钥：https://docs.honeycomb.io/configure/environments/manage-api-keys/",
    },
  },
};
