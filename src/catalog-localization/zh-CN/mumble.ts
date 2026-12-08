import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mumble",
  description: "WhatsApp 企业客户档案与受众整理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MUMBLE_API_KEY",
      description:
        "Mumble API 密钥，通过 Mumble-Api-Key 请求头发送。请在 Mumble 账号的 Technical Settings 中生成或查看：https://app.mumble.co.il",
    },
  },
};
