import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dailybot",
  description: "团队沟通、工作汇报与聊天自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "dailybot_api_key",
      description:
        "Dailybot API 密钥，随 X-API-KEY 请求头发送。可在 Dailybot 集成仪表盘创建或撤销：https://app.dailybot.com/settings/integrations/api-keys",
    },
  },
};
