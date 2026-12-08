import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hookdeck",
  description: "Webhook 路由与事件投递基础设施",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HOOKDECK_API_KEY",
      description:
        "以 Bearer 令牌形式发送的 Hookdeck API 密钥。可在 Hookdeck 项目密钥设置中查找：https://dashboard.hookdeck.com/settings/project/secrets。",
    },
  },
};
