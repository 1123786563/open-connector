import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "2Chat",
  description: "企业电话、WhatsApp 与短信通信自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_2CHAT_API_KEY",
      description:
        "2Chat API 密钥，随 X-User-API-Key 请求头发送。从 2Chat 控制台的 API 访问标签页创建或查看：https://app.2chat.io/developers?tab=api-access。",
    },
  },
};
