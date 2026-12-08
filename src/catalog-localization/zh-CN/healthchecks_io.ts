import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Healthchecks.io",
  description: "定时任务心跳监测与故障告警",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "healthchecks_api_key",
      description:
        "Healthchecks.io Management API 密钥，随 X-Api-Key 头发送。可在 Healthchecks.io 仪表盘的 项目设置 > API 访问 下创建或查看：https://healthchecks.io/docs/api/。",
    },
  },
};
