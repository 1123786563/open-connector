import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "微信小店",
  description: "微信生态内的商家店铺与电商销售",
  auth: {
    custom_credential: {
      fields: {
        appId: {
          label: "应用 ID",
          placeholder: "微信 App ID",
          description: "与微信小店关联的 App ID。",
        },
        appSecret: {
          label: "应用程序保密",
          placeholder: "微信 App Secret",
          description: "与微信小店关联的 App Secret。",
        },
      },
    },
  },
};
