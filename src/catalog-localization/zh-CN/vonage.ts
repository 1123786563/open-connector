import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vonage",
  description: "云端通信、消息发送与投递追踪",
  auth: {
    custom_credential: {
      fields: {
        apiKey: {
          label: "API 密钥",
          placeholder: "VONAGE_API_KEY",
          description:
            "Vonage API 密钥，用作 HTTP Basic 用户名。可在 Vonage 控制台的 API 设置下找到：https://dashboard.vonage.com/settings",
        },
        apiSecret: {
          label: "API Secret",
          placeholder: "VONAGE_API_SECRET",
          description:
            "Vonage API Secret，用作 HTTP Basic 密码。可在 Vonage 控制台的 API 设置下查看或轮换：https://dashboard.vonage.com/settings",
        },
      },
    },
  },
};
