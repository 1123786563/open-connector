import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Panjiva",
  description: "全球贸易情报与货运企业研究",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "Client ID",
          description:
            "登录 Panjiva 后，在 myPanjiva > API Settings 中复制 Client ID。官方说明：https://panjiva.com/api-guide/authentication。",
        },
        clientSecret: {
          label: "Client Secret",
          description:
            "在 myPanjiva > API Settings 中复制配套的 Client Secret。Connector 会自动获取和续期访问令牌。官方说明：https://panjiva.com/api-guide/authentication。",
        },
      },
    },
  },
};
