import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "微信公众号",
  description: "微信公众号文章发布与关注者互动",
  auth: {
    custom_credential: {
      fields: {
        appId: {
          label: "AppID",
          placeholder: "WECHAT_OFFICIAL_ACCOUNT_APP_ID",
          description: "微信公众号的 AppID。",
        },
        appSecret: {
          label: "AppSecret",
          placeholder: "WECHAT_OFFICIAL_ACCOUNT_APP_SECRET",
          description: "与 AppID 配套、用于获取稳定访问令牌的 AppSecret。",
        },
      },
    },
  },
};
