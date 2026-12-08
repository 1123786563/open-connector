import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Knack",
  description: "无代码业务应用与结构化记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "knack_api_key",
      description:
        "Knack 服务端 REST API 密钥，与 X-Knack-REST-API-Key 请求头一起使用。在 Knack Builder 的“设置 -> API 和代码 -> API”下查看：https://docs.knack.com/v3/reference/api-key-app-id。",
    },
  },
};
