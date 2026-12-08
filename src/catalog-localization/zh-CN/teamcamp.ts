import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Teamcamp",
  description: "团队项目协调与任务进度追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEAMCAMP_API_KEY",
      description:
        "Teamcamp API 密钥随 apiKey 标头发送。在 Teamcamp 账户设置中创建或查看：https://dash.teamcamp.app/settings/apikey。",
    },
  },
};
