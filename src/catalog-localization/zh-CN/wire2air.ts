import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wire2Air",
  description: "企业短信发送与入站消息管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WIRE2AIR_API_KEY",
      description:
        "通过 apikey 请求头发送的 Wire2Air API 密钥。登录 https://mzone.wire2air.com 后，可在 Manage Account > Manage API Keys 中生成。",
    },
  },
};
