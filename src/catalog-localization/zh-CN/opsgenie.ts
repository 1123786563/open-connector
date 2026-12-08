import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Opsgenie",
  description: "运维告警、事件响应与值班协同",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OPSGENIE_API_KEY",
      description:
        "Opsgenie API 集成密钥，随 Authorization GenieKey 请求头发送。在 Opsgenie 设置 > 集成中创建 API 集成并复制其 API 密钥：https://docs.opsgenie.com/docs/alert-api",
    },
  },
};
