import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Aimfox",
  description: "LinkedIn 潜客外联与营销活动管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "aimfox_api_key",
      description:
        "Aimfox API 密钥，随 Authorization Bearer 头发送。可在 Aimfox 仪表板的 Workspace Settings > Integrations 中创建：https://docs.aimfox.com/。",
    },
  },
};
