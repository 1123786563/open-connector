import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "incident.io",
  description: "运维故障协同处理与响应跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "INCIDENT_IO_API_KEY",
      description:
        "以 Bearer 令牌形式发送的 incident.io API 密钥。可在 incident.io 控制台创建：https://app.incident.io/settings/api-keys。",
    },
  },
};
