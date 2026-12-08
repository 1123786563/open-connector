import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ringover",
  description: "企业电话通信、团队号码与通话记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RINGOVER_API_KEY",
      description:
        "Ringover API 密钥，通过 Authorization 头发送。在 Ringover 仪表板的开发者 > API 密钥下创建：https://app.ringover.com。",
    },
  },
};
