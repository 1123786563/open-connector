import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "UptimeRobot",
  description: "网站运行状态监控与可用性告警",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "uptimerobot_api_key",
      description:
        "UptimeRobot 主 API 密钥或只读 API 密钥，在旧版 API 请求体中发送。在 UptimeRobot 仪表盘的“集成与 API”中创建：https://help.uptimerobot.com/en/articles/11620152-how-to-use-uptimerobot-s-api",
    },
  },
};
