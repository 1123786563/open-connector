import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gupshup",
  description: "企业消息服务与 WhatsApp 客户沟通",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GUPSHUP_API_KEY",
      description:
        "Gupshup API 密钥，通过 apikey 请求头发送。在 https://www.gupshup.io/whatsapp/dashboard 打开目标应用，并从应用设置中复制密钥。",
    },
  },
};
